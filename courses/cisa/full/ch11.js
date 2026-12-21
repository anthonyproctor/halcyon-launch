// Chapter 11, "Eleven Twenty Nine." Exception Noted, rebuilt (bible v2, 2026-12-20): Nico Vaughn narrates, first person, past tense.
// Replaces the old Henry Ashby chapter 11, "The Red Folder" (git keeps it). Written 2026-12-21.
// Exam sources, CARRIED from the old chapter 10 and chapter 11 headers with the lesson sections they back (verified there 2026-10-16
//   and 2026-10-17, not re-read today; the exam checker re-verifies):
// ISACA Certification Exam Candidate Guide, version 1.26 (2026), Appendix A, CISA Examination Content Outline (effective August
//   2024): topics 4A3 IT operations and job scheduling; 4A4 interfaces; 4A10 IT service level management; 5A2 physical and
//   environmental controls; 5A4 network and endpoint security; 5A6 data encryption; 5A7 public key infrastructure; 5B4 security
//   monitoring logs, tools, and techniques; 5B5 security incident response management:
//   https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/exam-candidate-guides/2026/exam-candidate-guide.pdf
//   https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline
// Hardware security module (keys kept and used inside the device; tamper evidence; multi part authorization; logs):
//   https://en.wikipedia.org/wiki/Hardware_security_module ; key management and cryptoperiod: https://en.wikipedia.org/wiki/Key_management ,
//   https://en.wikipedia.org/wiki/Cryptoperiod ; threshold (m of n) schemes and split knowledge: https://en.wikipedia.org/wiki/Secret_sharing ;
//   key escrow: https://en.wikipedia.org/wiki/Key_escrow ; NIST SP 800-57 Part 1 Rev. 5 (private signature keys generally not backed
//   up): https://doi.org/10.6028/NIST.SP.800-57pt1r5 ; key ceremony (witnesses and key holders present):
//   https://en.wikipedia.org/wiki/Key_ceremony
// Digital signature (private key signs, public key verifies; integrity and origin; non-repudiation depends on exclusive control):
//   https://en.wikipedia.org/wiki/Digital_signature ; public key infrastructure, registration and certificate authorities,
//   revocation, CRL and OCSP: https://en.wikipedia.org/wiki/Public_key_infrastructure ,
//   https://en.wikipedia.org/wiki/Certificate_revocation_list , https://en.wikipedia.org/wiki/Online_Certificate_Status_Protocol ;
//   relying party (the party that relies on a certificate and decides whether to trust it): https://en.wikipedia.org/wiki/Relying_party
// Incident response phases (preparation; detection and analysis; containment, eradication and recovery; post-incident activity):
//   https://en.wikipedia.org/wiki/Computer_security_incident_management ; NIST SP 800-61 Rev. 3 (April 2025):
//   https://csrc.nist.gov/pubs/sp/800/61/r3/final ; SIEM (collection, correlation, alerting):
//   https://en.wikipedia.org/wiki/Security_information_and_event_management ; file integrity monitoring:
//   https://en.wikipedia.org/wiki/File_integrity_monitoring
// Mantrap (two interlocked doors; one person at a time; stops tailgating and piggybacking): https://en.wikipedia.org/wiki/Mantrap_(access_control)
// Lesson sections moved whole (bible v2, Lessons table): "Locks", "Keys", "Who vouches for you" from old chapter 10; "Backward" and
//   "Who's watching" from old chapter 11. Teaching paragraphs word for word; persona lines only: "Memo eleven, Vaughn." opens
//   "Locks", and "Lime Street" becomes "Vaughn" in "Locks" and "Backward". Section indexes (for review.js): 0 encryption, 1 key
//   management, 2 signatures and PKI, 3 incident response, 4 monitoring.
// Lesson placement: lesson.after f11s1. Scene 1 (4A10, the bank's file window) was taught in chapter 8; every new task (5A4 with
//   certificates, 5A6, 5A7, 5B4, 5B5) comes after. storyAt 1: no memo beat paragraphs; Harper's two Story memo lines play inline,
//   on the relying party (f11s2 best path, on the jet) and on quorum (f11s3 text, on the drive up, before the threat arrives).
// Scene order follows the clock; task codes and counts match the bible's ch11 row (D4 3, D5 9). Order: 4A10 cutoff, 5A4 gateway,
//   5A2 mantrap, 5A6 next to the lock, 5A7 ten years, 5A6 three of five, 5A7 whose hand, 4A4 under the limits, 4A3 held to 7:27,
//   5B4 what it was given, 5A7 the witness (flag hesitated), 5B5 pull it first.
// Quiz (16, word for word, zero based index in the old chapter's quiz): old chapter 10 idx 0 to 7 (5A6, 5A7); old chapter 11 idx 0
//   (incident response phase order, reserved for this chapter) and 11, 12, 13 (5B4); old chapter 2 idx 15 (1A4) and old chapter 9
//   idx 17 (2A2) for the spaced review (chapter 11 has no D1, D2 or D3 scenes); two NEW D4 items written today (4A4, an aggregate
//   limit across files; 4A10, a cutoff with no time zone), both taught in chapter 8's "Where two systems meet" and "Enough room,
//   and promises about it". Still free after this: old ch9 idx 0, 1, 2, 9, 11, 19; old ch12 idx 0 to 4, 7, 8, 13 to 15, 17, 18.
// Drill: old chapter 10's "Old keys", carried, re-anchored to Wednesday, March 31, 2027 (bible: numbers re-anchor where the story
//   moved). 2019-09-14 to 2026-09-14 is 2,557 days; to 2027-03-31 adds 198 (16 + 31 + 30 + 31 + 31 + 28 + 31): 2,755. First rotation
//   due 2021-09-14: 1,826 + 198 = 2,024 days. Rotations missed: 2021, 2023, 2025. Ten years over two: 5. Computed 2026-12-21.
// Exercise: old chapter 10's "Whose key?"; intro reskinned to Harper. Items carry word for word.
// Dates computed 2026-12-21: Wednesday, March 31, 2027; Thursday, April 1; Tuesday, March 23 (the cover sheet). Denver is UTC minus
//   6 and Switzerland UTC plus 2 from March 28, so the bunker is eight hours ahead: 9:00 PM Wednesday in Denver is 5:00 AM Thursday
//   in the bunker; 11:27 PM is 7:27 AM; 11:30 PM (the bank's last window) is 7:30 AM; 11:35 PM is 7:35 AM at Geneva. Malta keeps
//   Swiss time. The chapter keeps the bank's clock from f11s1 on (bible: "I kept the bank's time").
// Places (bible): Bern's airport for Varga's jet; the Kluftwerk bunker above a valley in the Bernese Oberland (fictional, unplaced);
//   Geneva for Kade's 7:40 flight; Main Street, Aspen (a law firm, unnamed). Kluftwerk AG and Cordillera National Bank are the
//   bible's fictional names (search before audio, per the realism checklist).
// Story facts set here: the house on the water locked from outside, unlocked at six by Ivo; one of Varga's dogs has her own seat on
//   the jet ("She doesn't fly commercial."); Sienna on the jet in a long gray coat, at the back, never looks at him until the cot
//   room; Varga drops the prepaid in the ice bucket ("Clean phones tell me something too.") and names the leash: whatever he told
//   Agent Obi, the money has his name on it (the lab thread released, unread); balance asked on the jet, on the drive, and at the
//   blast door (three times, matches the cold open); the weighing mantrap: two on the scale locks both doors ("Everybody asks.");
//   the spare HSM from Xewkija racked in Varga's cage at Kluftwerk, freight label still on; Sienna on the cot: she had her hand on
//   the notebook in Valletta and didn't take it, "Nobody asked me to."; certificate valid 2019 to 2029, key never rotated; Kade at
//   8:50 PM bank's time, card at 9:00, out to Geneva before Marisa is brought in (he isn't told the other holders, even here);
//   Varga to Kade: "Then your insurer had better pay quickly. You owe me the difference." (the claim was written to pay Varga);
//   Varga tells Marisa that Nico chose her (the reversal); Marisa: "The little one hasn't stopped screaming since Tuesday."; key
//   restored 9:09 PM bank's time; 412 files, each under the per file limit, $400,000,000.00 to Calypso; release job HOLD under
//   PDS_OPS, no reason, release 23:27 MT; Varga: at 7:30 Swiss Ivo phones Lou with an address in Lakewood; the bank's bridge opens
//   11:00 PM, the key officer (woman, unnamed) never told he's suspended; Cordillera's monitoring takes the gateway log and the
//   ledger, nothing from key custody; gun at his ear 11:25; 07 typed, Varga checks his ledger and nods; Marisa watches and says
//   nothing; sent 11:28; "Received. Code zero seven." and Henry, "Code seven. Read it now."; 11:29 trust withdrawn, every file
//   refused; the title said; Ivo's first round through his right hand; "Ms. Brandt too. She brought him."; the mantrap at 11:31;
//   the fire door behind Ivo; Varga taken at the blast door, Ivo face down in the corridor ("Lasch, Ivo." "The left one, Mr.
//   Vaughn."); Mireille's phone bagged by a Swiss officer from his left boot; Marisa out in a foil blanket, doesn't look at him;
//   Clare on the police helicopter with a paper cup of tea: Kade at the Geneva gate at 7:35 with his boarding pass, Wade Corrigan's
//   first name, "You were never alone. You were deniable. We had a car for either answer." (toldnoone: "You told Agent Obi in
//   writing. You didn't even tell me."), "What you gave him, you gave him yourself.", "Agent Obi rang us on the twenty third.",
//   his yes and the notebook text forwarded by Nkechi with nothing added, the notebook's seal intact (Nkechi signs for it in
//   Denver, ch12); the cover sheet: a law firm on Main Street in Aspen, dated Tuesday, March 23.
// Story level only (bible, Content approach): nothing on how the files were built, how the account was opened, or how the key was
//   moved beyond the bible's three cards; the form and codes only as the bible states them. Reveal levels: Conrad isn't named (the
//   Aspen cover sheet only); the 1994 page isn't mentioned; who chose the witness isn't touched; intent is never stated before he
//   types. HOUSE's balance is never stated. Carried to chapter 12 (open): the three uncovered payments and the five second UTC
//   match from chapter 8 (his report); why Ivo said "the left one" (Ivo's phone).
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).cisa=window.HALCYON_DATA.cisa||{}).full=window.HALCYON_DATA.cisa.full||[]).push({
  num: 11, part: `Part Four: Exception Noted`, title: `Eleven Twenty Nine`, weeks: `Wednesday, March 31, to Thursday, April 1`,
  tasks: [`4A3`,`4A4`,`4A10`,`5A2`,`5A4`,`5A6`,`5A7`,`5B4`,`5B5`],
  cast: [],
  opening: [
    `Varga's jet had eight cream leather seats, and one of the dogs had her own. Somebody had buckled her in. She sat up straight with the belt across her chest like a passenger who'd paid full fare, and watched Malta drop away under the wing.`,
    `<span class="said" data-who="Nico">"Does she get the miles?"</span> I said.`,
    `<span class="said" data-who="Ivo">"She doesn't fly commercial,"</span> Ivo said, from the seat behind mine.`,
    `The lock on the outside of my door in the house on the water had turned at six that morning. Ivo, with coffee. I'd slept in my jeans, with the Zug card in my jacket and Mireille's phone still in my left boot, and I hadn't dreamed at all.`,
    `Sienna had come aboard last, at Luqa, in a long gray coat I'd never seen. She took the seat at the very back beside the other dog and put her bag on her knees. She didn't look at me. Not when she passed my seat, and not once in the two hours after that. I know, because I checked.`,
    `Over the Alps Varga leaned across the aisle with his tablet. <span class="said" data-who="Varga">"You'll want to look,"</span> he said. I looked. Four million dollars, one credit, my name. That was once.`,
    `Then he took my prepaid out of his cardigan, the one Ivo had taken at the gate, and turned it over in his gray fingers.`,
    `<span class="said" data-who="Varga">"Your phone was very clean, Mr. Vaughn,"</span> he said. <span class="said" data-who="Varga">"Clean phones tell me something too."</span>`,
    `<span class="said" data-who="Nico">"What do they tell you?"</span>`,
    `<span class="said" data-who="Varga">"That you expected someone to look. I could send it to a laboratory. I won't."</span> He dropped it into the ice bucket by his elbow, and it went down between the cubes. <span class="said" data-who="Varga">"You talked to Agent Obi. Everybody talks to Agent Obi. Whatever you told her, the money has your name on it. A bribe is very hard to explain to someone you've already confessed to."</span>`,
    `She had it in writing. Four million, the frame gone, a car tonight. I'd said yes. My words, from my own thumb, on Easter morning. I looked at the phone in the ice and didn't say anything, and he took that as an answer.`,
    `Then he read me the night like a train timetable. Bern by five. The mountain by dark. Simon's card at five in the morning, Swiss time. Then the other two. Then the form, and a night's files, and the bank's last window.`,
    `My right hand wouldn't keep still on the armrest, so I sat on it.`
  ],
  lesson: {
    title: `Harper's Memos: whose key`,
    after: `f11s1`, // Full: the memos play after the cutoff scene on the jet; every new task (5A4 certificates, 5A6, 5A7, 5B4, 5B5) comes after
    storyAt: 1, // Story: no memo beat paragraphs; Harper's two lines play inline in f11s2's best path and f11s3's text
    sections: [
      {h:`Locks`, body:[`Memo eleven, Vaughn. Encryption is a lock, and I've never yet met a lock that was better than the arrangements for its key. Keep that in your pocket and you'll do fine on this whole subject.`,`There are two kinds. Symmetric encryption uses one key to lock and unlock. It's fast, so it does the heavy work, whole databases and whole files. The one you'll meet everywhere is AES. The weakness of any symmetric kind is getting the key to the other end without anybody else seeing it. Asymmetric encryption, public key encryption, uses a pair. The public key can go to anyone. The private key stays with one holder. Lock something with my public key and only my private key opens it, so that's how you send me a secret. Real systems use both: the slow pair agrees a one time symmetric key, and the quick key carries the data.`,`Then a hash, which isn't encryption at all. It's a fingerprint. Run a file through it and you get a short string; change one comma and the string changes completely, and nobody can work back from the string to the file. Hashes are how you show, a year later in a courtroom, that the evidence you took is the evidence you've got. It's also how a system should keep passwords. It never needs to read one back, only to check it, so it keeps the hash. Each password gets a salt first, a random value added before hashing, so two people with the same password don't end up with the same string. And the hashing method should be a slow one, so every guess costs an attacker time.`,`Know where the data is when you protect it. At rest means stored: disks, databases, backups. In transit means crossing a network. Encrypting a laptop's disk protects it when it's switched off and left on a train. It does very little while it's running and signed in, because by then the key is in use.`], terms:[[`Symmetric encryption`,`One shared key encrypts and decrypts. Fast; suited to bulk data; the key must reach both ends securely.`],[`Asymmetric (public key) encryption`,`A key pair: anyone may hold the public key, one holder keeps the private key. Encrypt with the recipient's public key for confidentiality.`],[`Hash`,`A fixed length fingerprint of data. Any change to the data changes the hash; it can't be reversed.`],[`Data at rest and in transit`,`Stored data (disks, databases, backups) and data moving across a network, each needing its own protection.`]], exam:`Symmetric encryption is fast and suits bulk data; asymmetric encryption solves key distribution. To keep a message confidential, encrypt it with the recipient's public key. A hash detects change. Encryption at rest and in transit protect against different exposures.`},
      {h:`Keys`, body:[`A key has a life, and you audit all of it. It's generated properly, from a good source of randomness, not typed in by a tired engineer. It's handed out safely. It's stored apart from what it protects, used for one purpose, and replaced at the end of its cryptoperiod, the length of time the company has decided one key may be trusted. It's revoked the moment anyone thinks it's been exposed. When it's finished, it's destroyed, with a record saying so.`,`Stored apart is the one people fail. A key kept in a file on the same server as the database it encrypts is a key left in the lock. It protects you from a burglar who carries the disk out of the building, and from nobody who can sign in. The keys that matter belong in a hardware security module, a tamper resistant box that keeps them inside itself and does the encrypting and signing in there, so the key never comes out in the clear.`,`Then the people. Dual control means no one person can use a critical key alone: it takes two, each with their own card or code. Split knowledge means nobody ever holds the whole secret. The usual way is so many cards out of so many, two of three, three of five, held by different people. A company's most important key held by one person is a single point of failure in a good suit.`,`Keys get lost, and an encryption key you've lost takes the data with it. So encryption keys are backed up, under the same dual control; that's what backup and escrow are for. Signing keys are another matter. A private signing key generally isn't backed up, because a copy weakens the proof that only its holder signed. The exception is a key the business can't replace quickly, like a certificate authority's, and then any backup stays under the owner's split custody. Either way, a module that only one card in one pocket can wake is one resignation away from a dead key.`,`When a key that matters is made, it's made in a ceremony: a written script, named roles, witnesses who aren't the people who'll use it, and a signed record of every step. No script and no witness, and what you've got is an evening with a card in it.`], terms:[[`Cryptoperiod`,`The period a key is authorized for use before it must be replaced.`],[`Hardware security module (HSM)`,`A tamper resistant device that stores keys and performs cryptographic operations inside itself.`],[`Dual control`,`A control requiring two or more people to act together, such as two cards to activate a key.`],[`Split knowledge`,`No single person knows or holds a whole key or secret; it's divided among custodians.`],[`Key escrow`,`Holding copies of decryption keys under control so encrypted data can be recovered.`]], exam:`Generate keys securely, store them apart from the data (ideally in an HSM), rotate them on a defined cryptoperiod, revoke them when compromised, and destroy them when retired. Critical keys need dual control and split knowledge. Back up encryption keys under the same controls so data can be recovered.`},
      {h:`Who vouches for you`, body:[`A digital signature runs the other way round from secrecy. The signer uses their private key, and anyone can check it with the matching public key. If it checks, you know two things: the file was signed with that key, and not one character has changed since. That's integrity and proof of origin. People will tell you it's also non-repudiation, that the signer can't later deny it, and that holds only as far as one person, and nobody else, controls the private key. A signature proves a key. It proves a person only when the key and the person can't be separated.`,`It proves nothing about permission. A signed payment is a payment somebody's key signed. Whether anybody approved it is a different control, further up the line, and you test it separately.`,`So how do you know a public key really belongs to the company it names, and not to somebody pretending? A certificate. It binds a public key to a name, and it's signed by a certificate authority that everyone relying on it has agreed to trust. A registration authority checks who's asking before the authority issues anything. Each certificate has a validity period, and if its key is exposed before then, the authority revokes it and publishes the fact, in a certificate revocation list or through a service that answers one question at a time, OCSP. A revocation list nobody publishes means nobody can be told to stop trusting.`,`Put all of that together, the authorities, the certificates, and the rules for issuing and revoking them, and you have a public key infrastructure, a PKI. Audit it like any other chain of trust. Who decides what the registration authority checks before a certificate goes out? Who can issue? How fast does a revocation reach the people relying on it? A PKI is only as good as its weakest vouching.`,`The authority's own root key is the crown jewel. It's kept offline, in a module in a locked room, and woken only to sign for the subordinate authorities that do the daily work. If you find a company's root running online, on a server its vendor administers, then the vendor can vouch for anybody in the company's name, and you'll want to know who decided that was all right.`], terms:[[`Digital signature`,`A value made with the signer's private key and verified with the public key, showing integrity and the origin key.`],[`Non-repudiation`,`Assurance that a signer can't credibly deny signing, which depends on exclusive control of the private key.`],[`Certificate authority (CA)`,`The trusted party that issues, signs, and revokes certificates binding public keys to identities.`],[`Registration authority (RA)`,`The function that verifies an applicant's identity before the CA issues a certificate.`],[`CRL and OCSP`,`Ways to publish revocation: a signed list of revoked certificates, or a service answering status queries one at a time.`]], exam:`A digital signature, made with the private key and verified with the public key, provides integrity, authentication of origin, and non-repudiation, provided the private key is exclusively controlled. It doesn't show authorization. The RA verifies identity; the CA issues and revokes. Keep the root CA offline, and keep revocation status current.`},
      {h:`Backward`, body:[`An incident is anything that threatens what a system is for, Vaughn: keeping data private, keeping it right, keeping it there when you need it. Every company that holds money or data should have a written incident response plan, with a team named in it, a list of phone numbers, a lawyer, and somebody senior who can say yes at four in the morning.`,`The plan runs in phases, and the exam likes them in order. Some guides cut it finer, as preparation, identification, containment, eradication, recovery and lessons learned. The order's the same. Preparation: the plan, the team, the tools and the training, all done before anything happens. Detection and analysis: noticing, then deciding what it is and how bad. Containment, eradication and recovery: stopping the spread, removing the cause, and bringing systems back from clean sources, watched closely for a while. Then post-incident activity: a lessons learned meeting within days, while people still remember, and changes to the plan. NIST's newer guidance hangs the same work on its Cybersecurity Framework functions. The work itself hasn't changed.`,`Classification is where plans fail without making a sound. The plan says what counts as an incident and how severe each kind is, and the help desk follows it. If the definition leaves out the odd little reports from the people who use the system every morning, those reports get closed as faults, politely, by people doing exactly what they were told.`,`So when I read an incident file I start where the company started, at the moment somebody declared it, and I walk backward. The declared time is when they knew. It's almost never when it began. The distance between the two is the time to detect, and that's the number I want, because the money goes out in that gap.`], terms:[[`Security incident`,`An event that threatens the confidentiality, integrity, or availability of systems or data.`],[`Incident response plan`,`The documented approach to incidents: roles, classification, escalation, communication, and the steps of each phase.`],[`Triage and classification`,`Deciding whether an event is an incident, how severe it is, and who handles it.`],[`Time to detect (dwell time)`,`The time between the first sign of an incident and its detection or declaration.`]], exam:`Know the phases in order: preparation; detection and analysis; containment, eradication and recovery; post-incident review. A plan needs defined roles, classification and escalation criteria, and regular testing. The incident starts at the first indicator, not at the declaration.`},
      {h:`Who's watching`, body:[`Logs are a system's memory, and monitoring is somebody reading them while it still matters. A security information and event management system, a SIEM, gathers logs from many sources onto one clock and looks for patterns. A use case is a question written as a rule. Correlation joins events from different systems, so a failed sign in on one and an odd transfer on another arrive as one story.`,`It can only hear what's plugged into it. So the first thing I ask for is the list of sources, and the second is the list of systems that aren't on it.`,`Around it sit narrower tools. Intrusion detection watches traffic. File integrity monitoring compares important files with a known good copy and complains when one changes. Behavior analytics notices when an account starts acting unlike itself.`,`Then the people. Alert triage, deciding which alerts are real and how urgent, belongs to a security operations team, which escalates and closes them, and every step leaves a record. The watchers should be independent of the people they watch, and an administrator's own activity should be reviewed by someone who isn't one. Count how long alerts wait and how many turn out false. A monitoring desk staffed by the people the alerts are about is a mirror.`], terms:[[`SIEM`,`A system that collects, normalizes, correlates, and alerts on log data from many sources.`],[`Use case`,`A defined detection rule or scenario a monitoring system checks for.`],[`Correlation`,`Linking related events from different sources into one picture of activity.`],[`File integrity monitoring (FIM)`,`Comparing critical files with a known good baseline and alerting on change.`],[`Security operations center (SOC)`,`The team that monitors, triages, and responds to security alerts.`]], exam:`A SIEM correlates logs from defined sources against use cases, so missing sources are blind spots. Monitoring of privileged users must be independent of them. Alerts need triage, escalation records, and performance metrics.`}
    ]
  },
  scenes: [
    { id:`f11s1`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A10`, title:`Cutoff`, q:`Cordillera's schedule closes the last file window at 11:30 PM Mountain. The box is in Switzerland and so is the jet. Whose eleven thirty is it?`,
      text:(s,all,G)=>[`<span class="said" data-who="Varga">"Cordillera closes its window at eleven thirty,"</span> Varga said. He turned the tablet around so I could read the page, a schedule from Meridian's agreement with its sponsor bank that I'd tested once, two summers ago, and filed.`,
        `<prop type="doc" title="Cordillera National Bank, schedule of file windows">Final window, each business date: closes 11:30 PM Mountain Time. Files received after the close settle on the next business date.</prop>`,
        `<span class="said" data-who="Varga">"My pilots keep Swiss time,"</span> he said. <span class="said" data-who="Varga">"My bank in Zug keeps Swiss time. Whose eleven thirty, Mr. Vaughn?"</span>`,
        `Out of my window the Alps were white and sharp and close enough to touch. My watch still said Malta.`],
      opts:[
        {t:`Ours, wherever the files are sent from.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Where the files left from meant nothing to the bank. Its schedule said Mountain, and its clock was the one that shut. I set my watch back eight hours.`,
          why:`A service level means what the agreement defines, measured the way it says. Where the sender happens to be doesn't change the terms.`},
        {t:`The gateway's own clock, whatever it says.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The gateway enforced the time, and somebody ought to check it kept the right one. The schedule set it, though. Mountain. I set my watch back eight hours.`,
          why:`A system's clock enforces the terms. It doesn't define them. Check the system against the definition, not the definition against the system.`},
        {t:`The bank's, the way its schedule defines it.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"The bank's,"</span> I said. <span class="said" data-who="Nico">"Mountain. It's in the schedule. Eleven thirty in Denver is seven thirty tomorrow morning wherever we're going."</span> Varga nodded as if I'd passed something. I set my watch back eight hours, to Denver, and after that I kept the bank's time. Everybody did. Kade's card at nine. The window shut at eleven thirty. And under both of them, Lou's judge, Thursday morning.`,
          why:`Service levels are defined in the agreement in measurable terms, time zone included, and performance is measured against those definitions. Read the definitions before you read the report or the system's clock.`},
        {t:`Whenever Cordillera's batch actually runs.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`The batch ran when it ran. The window closed when the schedule said, Mountain. I set my watch back eight hours.`,
          why:`Operating times vary. The agreement's defined cutoff is the commitment, and it's what both sides measure against.`}
      ]},
    { id:`f11s2`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A4`, title:`The gateway`, q:`Varga wants to know what Cordillera's gateway lets in. What do I tell him?`,
      text:(s,all,G)=>[`An hour later he had his reading glasses on their cord, not on his nose, and Meridian's interface pack open on the table between us. I'd signed its last review. He'd marked a page with a strip of blotting paper.`,
        `<span class="said" data-who="Varga">"Your bank's gateway reads every file before it opens the door,"</span> he said. <span class="said" data-who="Varga">"Tell me what it lets in."</span>`,
        `At the back of the plane Sienna turned a page of a magazine she wasn't reading.`],
      opts:[
        {t:`Files that come in from Meridian's addresses.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Addresses can be borrowed. The gateway didn't care where a file came from. It cared what had signed it, and whether that was on its list. <span class="said" data-who="Varga">"Then nobody will touch the list,"</span> Varga said.`,
          why:`Network location isn't proof of origin. A relying party accepts a file by verifying its signature against certificates it has chosen to trust.`},
        {t:`Files signed by a key that's on its trust list.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"Files signed by a certificate on its trust list,"</span> I said. <span class="said" data-who="Nico">"Nothing else."</span> <span class="said" data-who="Varga">"And who takes a certificate off the list?"</span> <span class="said" data-who="Nico">"The bank. If anybody ever tells it to."</span> <span class="said" data-who="Varga">"Then nobody will tell it,"</span> he said, and went back to his page. Harper had a memo on the bank's side of that, one she'd recorded in a parking garage with the engine running. <span class="said" data-who="Harper">"The relying party is whoever acts on the signature, Vaughn. Usually a bank. It can stop trusting all by itself, in a second, without asking anybody."</span>`,
          why:`A gateway that verifies signatures admits only what was signed by a key whose certificate it trusts. The relying party keeps that trust list and can take a certificate off it at once, which stops every file signed with that key.`},
        {t:`Files that fit under the bank's per file limit.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The limit was a second check. The first was simpler. If the bank didn't trust the signature, nothing got as far as the limit. <span class="said" data-who="Varga">"Then nobody will touch the list,"</span> Varga said.`,
          why:`Limits are a further control. The gateway's first decision is whether the signature verifies against a trusted certificate.`},
        {t:`Files with two approvals on them at Meridian.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`The bank couldn't see Meridian's approvals. It saw a signature, and a list. <span class="said" data-who="Varga">"Then nobody will touch the list,"</span> Varga said.`,
          why:`A relying party can't see the sender's internal approvals. It trusts the signature, so the sender's own controls have to work before anything is signed.`}
      ]},
    { id:`f11s3`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A2`, title:`Two on the scale`, q:`The glass box weighs whoever stands in it and passes one at a time. What's it for?`,
      text:(s,all,G)=>[`At Bern a car took us up a valley that got narrower every few miles until the road was a shelf and the river was only a sound below it. Ivo drove. The dog sat between Varga and me. Sienna came in a second car, and every time the road bent I could see her headlights, and then I stopped looking.`,
        `On a switchback near the top the back of the car stepped out on a patch of ice, and for a second the headlights were full of nothing but air and the valley a long way down. Ivo caught it with one hand and didn't slow down. The dog didn't wake. I counted it the way I count exits anyway. One road. One door at the top. A drop on my side of the car.`,
        `Halfway up I asked to see the balance again. Varga passed me the tablet and didn't say anything. Same number. That was twice.`,
        `I thought about the cards. Five cards. Three to wake the key. Harper had done a memo on that too, a short one, laughing at the end. <span class="said" data-who="Harper">"Three of five means no one of you can do it alone, Vaughn. It doesn't mean three of you can't be made to. Write that bit down."</span>`,
        `The road stopped at a cliff. There was a steel door in the rock the size of a garage, painted the gray of the stone, and a small sign that said KLUFTWERK, as if it didn't want to be read. It was nearly dark. The air smelled of snow. At the door I asked for the balance a third time. Varga showed me. Neither of us said anything.`,
        `Inside was a guard in a booth. <span class="said" data-who="man">"Anything in the pockets?"</span> he said. <span class="said" data-who="Nico">"A bank card,"</span> I said. <span class="said" data-who="man">"Me too,"</span> he said. <span class="said" data-who="man">"Mine's empty."</span> He laughed at his own joke. I laughed with him. It was the first time I'd laughed at anything since the terrace.`,
        `Past him was a glass box with a steel floor. One at a time, he said. Ivo went first. The outer door shut behind him. A light went green. The inner door opened, and he was through. Then me. The door closed at my back with the sound a fridge makes. The floor gave a little under my boots, a scale settling. Red. Then green.`],
      opts:[
        {t:`Logging everyone who comes into the mountain.`, s:1, d:{trust:0,conf:0,health:1},
          after:`It logged, I was sure. That wasn't what the glass was for. One person through, then the next. <span class="said" data-who="Ivo">"Two, and it locks both,"</span> Ivo said from the far side. <span class="said" data-who="Ivo">"Everybody asks."</span>`,
          why:`A mantrap's records help afterward, but its purpose is to stop a second person following the first through. Logging is a detective control; the mantrap is preventive.`},
        {t:`Catching anyone carrying more than they should.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The weight wasn't about bags. It was counting bodies. One person through, then the next. <span class="said" data-who="Ivo">"Two, and it locks both,"</span> Ivo said from the far side. <span class="said" data-who="Ivo">"Everybody asks."</span>`,
          why:`The scale counts people. Screening what they carry is a different control with different equipment.`},
        {t:`Making sure nobody walks in behind anybody else.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"One body per door,"</span> I said, to nobody. <span class="said" data-who="Ivo">"Two, and it locks both,"</span> Ivo said from the far side of the glass. <span class="said" data-who="Ivo">"Everybody asks."</span> I filed it where I file exits.`,
          why:`A mantrap holds one person between two doors and won't open the inner door until it's satisfied only one is inside. That stops tailgating and piggybacking. Weight is one way of counting, and a mantrap that counts two fails closed, holding both doors shut.`},
        {t:`Checking that each badge matches its holder.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Nobody had asked for a badge. The floor wasn't checking who I was. It was counting. <span class="said" data-who="Ivo">"Two, and it locks both,"</span> Ivo said from the far side. <span class="said" data-who="Ivo">"Everybody asks."</span>`,
          why:`Matching a badge to a person is authentication, done by a guard or a biometric. A mantrap's job is to pass one person at a time.`}
      ]},
    { id:`f11s4`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A6`, title:`Next to the lock`, q:`By morning Meridian's signing key will live in this box. Kluftwerk and Ivo can badge into its cage, and nobody from Meridian can. What's the finding?`,
      text:(s,all,G)=>[`The mountain was one long corridor with doors off it, cold and dry, lit like a parking garage. Varga's room was at the far end. A console table with chairs around it. A screen. A fire door at the back with a bar across it. And a rack in a cage of its own, and in the rack the gray box from the pallet in Xewkija, with the freight label still tied to its handle. Wednesday.`,
        `A Kluftwerk man in a fleece badged the cage open for Varga, and Ivo had a badge of his own. Varga didn't need one. Nobody from Meridian had ever stood in this room. The dogs went under the console table and lay down as if they'd been there before.`],
      opts:[
        {t:`It's an HSM. The key can't ever leave it.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The key couldn't leave. It didn't need to. Whoever stood at that cage could use it.`,
          why:`An HSM stops a key being copied out. It doesn't stop whoever controls the module from using the key. Custody of the module is the control.`},
        {t:`Its seals still match what I saw in Xewkija.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Intact seals told me nobody had opened it. They didn't tell me who'd be using it.`,
          why:`Tamper evidence shows the device wasn't opened. It says nothing about who's authorized to operate it.`},
        {t:`I'd want to see Kluftwerk's certification scope.`, s:1, d:{trust:0,conf:0,health:1},
          after:`I'd want it. The scope wouldn't change whose box this was.`,
          why:`A provider's certification is useful evidence, but it covers the provider's controls. The question is whether the key's owner has custody.`},
        {t:`Meridian's key in a box Meridian can't reach.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"It's Meridian's key in somebody else's box,"</span> I said. Varga took off his reading glasses and let them hang. <span class="said" data-who="Varga">"Yes,"</span> he said. <span class="said" data-who="Varga">"That's what a key is for."</span>`,
          why:`Keys belong in hardware security modules under the owner's custody, with dual control, restricted and logged access, and named custodians. A module run by others puts the key in their hands, whatever its seals and certificates say.`}
      ]},
    { id:`f11s5`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A7`, title:`Ten years`, q:`Meridian's signing certificate runs ten years against a two year standard. What does that term mean tonight?`,
      text:(s,all,G)=>[`They gave me a cot in a room off the corridor and a blanket that smelled of the army. I didn't sleep. At twenty to eight, bank's time, Sienna came in and sat on the other cot in her coat with her bag on her knees. For a while neither of us said anything. The mountain hummed.`,
        `My ribs had stopped hurting on Gozo and started again on the drive. I'd lain there an hour before she came, counting. Five cards. Three people. One box. Two doors, and a floor that counted. Once I'd taken my left boot off in the dark and put my fingers on the phone inside it and put the boot back on, and I couldn't have told you what I was checking for.`,
        `<span class="said" data-who="Sienna">"I saw the notebook,"</span> she said. <span class="said" data-who="Sienna">"In your jacket, in Valletta. I had my hand on it."</span>`,
        `<span class="said" data-who="Nico">"Why didn't you take it?"</span>`,
        `<span class="said" data-who="Sienna">"Nobody asked me to."</span> She looked at me then, for the first time since Luqa, and then at the wall. A minute later she was gone, and the cot she'd sat on still had the shape of her in the blanket.`,
        `Lying still was worse, so I went out to the console room. Varga's operator, a young man with a cold, had Meridian's signing certificate up on the screen, ready for the morning.`,
        `<prop type="doc" title="Meridian Clearing, settlement signing certificate">Valid from September 14, 2019, to September 14, 2029. Key generated September 14, 2019. Rotated: never.</prop>`,
        `Meridian's own standard said two years. I'd quoted it in a finding last spring. Varga came and stood behind me in his cardigan. <span class="said" data-who="Varga">"Good until 2029,"</span> he said, pleased, the way you'd talk about a lease.`],
      opts:[
        {t:`Nothing urgent. It's valid until 2029.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Valid until 2029 was the trouble. Whoever held the key held Meridian until then, unless somebody took the certificate back.`,
          why:`A validity period is only half of trust. The longer the term, the longer a compromised key stays trusted, so revocation has to work.`},
        {t:`The key's already missed three rotations.`, s:1, d:{trust:0,conf:0,health:1},
          after:`It had. That was last spring's finding. Tonight's was the date at the bottom. Whoever held the key held Meridian until 2029.`,
          why:`Missed rotations are a finding. The term is the larger exposure here: trust that runs for years.`},
        {t:`Meridian's standard is stricter than most.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Stricter, and ignored. Whoever held the key held Meridian until 2029.`,
          why:`A standard isn't too strict because nobody follows it. Test the practice against it.`},
        {t:`Whoever holds the key is trusted to 2029.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"Whoever holds the key is Meridian till 2029,"</span> I said. <span class="said" data-who="Varga">"Next quarter,"</span> Varga said. <span class="said" data-who="Varga">"And the one after."</span> He patted my shoulder the way you'd pat a car you'd just bought.`,
          why:`Certificate validity should follow policy. A long term stretches the time a compromised key stays trusted, so revocation has to work and relying parties have to act on it.`}
      ]},
    { id:`f11s6`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A6`, title:`Three of five`, q:`Three cards went in: the chairman's, Pellridge's escrow card in Sienna's hand, and Marisa's, after Varga told her who'd chosen her. What did three of five protect against?`,
      text:(s,all,G)=>[`Simon Kade came in at ten to nine, bank's time, in a suit and a down jacket, with the cold still on him. Silver at the temples, a cyclist's build. He saw me and stopped.`,
        `<span class="said" data-who="Kade">"Nico,"</span> he said. <span class="said" data-who="Kade">"They told me you'd be here. I didn't believe them."</span>`,
        `<span class="said" data-who="Varga">"Mr. Vaughn says a day of Meridian is worth six point eight million, Simon,"</span> Varga said. <span class="said" data-who="Varga">"Not twenty."</span>`,
        `<span class="said" data-who="Kade">"Mr. Vaughn is suspended."</span>`,
        `<span class="said" data-who="Varga">"Then your insurer had better pay quickly. You owe me the difference."</span>`,
        `Four hundred pages in four days. Nobody writes that fast. Now I knew who it had been written for.`,
        `At nine exactly Kade put his card in the reader on the gray box, typed his number with his back to the room, and took the card out again. He looked at his watch, not at the box. <span class="said" data-who="Kade">"Geneva's two and a half hours,"</span> he said, and Ivo walked him out, and I heard the mantrap cycle once behind them. Simon isn't told who holds the others. Even here.`,
        `Sienna's card was next. Pellridge's escrow card, the one for disaster recovery. I'd watched it go into a safe in Aurora in January. She put it in, stepped back, and put her hands in her coat pockets.`,
        `Then they brought Marisa in. A man in a good coat walked behind her, and her reading glasses were pushed up into her hair, the way they'd been in the photograph. She'd flown all night. There was still a visitor's sticker from some airport on her coat, and she'd been crying at some point and had stopped. She saw me, and I watched her work out what I was doing there.`,
        `<span class="said" data-who="Varga">"Ms. Torres,"</span> Varga said. <span class="said" data-who="Varga">"Your card."</span>`,
        `<span class="said" data-who="Marisa">"No."</span>`,
        `<span class="said" data-who="Varga">"Mr. Vaughn chose you,"</span> he said, very kindly. <span class="said" data-who="Varga">"Over the two engineers. He said you'd sat beside him in January."</span>`,
        `She looked at me. I didn't look away. There wasn't anything else I could give her.`,
        `<span class="said" data-who="Marisa">"The little one hasn't stopped screaming since Tuesday,"</span> she said. To me. Not to him.`,
        `Then she put the card in and typed her number with a hand that didn't shake. At 9:09, bank's time, the gray box chimed once, like a microwave, and the operator sniffed and said, <span class="said" data-who="man">"Restored."</span>`],
      opts:[
        {t:`Three holders being made to act together by force.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`It couldn't. Three people can always be made to. It only ever stopped one.`,
          why:`Dual control and split knowledge stop a single custodian. They don't stop collusion or coercion of enough holders, which other controls have to answer.`},
        {t:`A card that's lost, or a holder who can't make it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`It did that too, and it was useful. What it was for was smaller and plainer. One holder, alone.`,
          why:`Spare shares keep the key recoverable when a card is lost. The security purpose of a quorum is that no one person can act alone.`},
        {t:`Anyone who didn't know who held the other cards.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Not knowing kept Kade in the dark. It didn't stop the one person who'd watched all five sign. That was me.`,
          why:`Keeping custodians apart supports split knowledge, but anyone who knows every holder becomes a way around it. The quorum itself stops one person acting alone.`},
        {t:`Fewer than three holders acting without a third.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`One person alone. That was all it was ever for. Tonight there were three of them, and a fourth person standing by the wall who'd picked the third. Marisa folded her arms and watched the box, not me.`,
          why:`Dual control and split knowledge stop any one custodian from using or restoring a key alone. They don't stop collusion or coercion of enough holders, which is why ceremonies add independent witnesses, scripts, and a way to signal duress.`}
      ]},
    { id:`f11s7`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A7`, title:`Whose hand`, q:`Varga's box holds Meridian's key now. He says whatever it signs, the bank reads as Meridian. What does one of its signatures prove?`,
      text:(s,all,G)=>[`Varga laid his hand flat on top of the gray box, the way you'd feel a radiator to see if it's on.`,
        `<span class="said" data-who="Varga">"So now this is Meridian,"</span> he said. <span class="said" data-who="Varga">"Whatever it signs, your bank reads as Meridian. Yes?"</span>`],
      opts:[
        {t:`Yes. It's Meridian's signature, wherever it's made.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`It was Meridian's key. That was all a signature could swear to. Not who, and not whether anybody said yes.`,
          why:`Non-repudiation depends on exclusive control of the private key. A signature made by a module someone else controls proves the key signed, not who caused it.`},
        {t:`It shows the file came from Meridian's systems.`, s:1, d:{trust:0,conf:0,health:1},
          after:`It would look that way to the bank. What it proved was smaller. This key signed it, and nothing changed after. Not who.`,
          why:`A signature shows origin and integrity. Knowing its limits matters as much as knowing what it proves.`},
        {t:`It proves this key signed it, not who did.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"It proves this key signed it, and nothing changed after,"</span> I said. <span class="said" data-who="Nico">"Not who. Not whether anybody at Meridian said yes."</span> <span class="said" data-who="Varga">"Nobody at Meridian will be asked,"</span> Varga said.`,
          why:`A digital signature verified with the public key shows the file came from that key and hasn't changed since. It identifies a person only as far as one person exclusively controls the key, and it says nothing about whether the payment was authorized.`},
        {t:`Only once two people at Meridian approve.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Approval happens before a signature, or it doesn't happen. The box didn't ask. It proved the key, not who.`,
          why:`Signing isn't authorization. Approval controls sit before the signature and are tested separately.`}
      ]},
    { id:`f11s8`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A4`, title:`Under the limits`, q:`Every file in the queue sits under Cordillera's per file limit. What does a limit like that miss?`,
      text:(s,all,G)=>[`At ten, bank's time, the files came up on the operator's screen. A night's worth, built somewhere I'd never see, queued for Cordillera. I read down the column of amounts the way I'd read the nines at my kitchen table in March.`,
        `<prop type="doc" title="Release queue, business date March 31">Files queued: 412. Each file under the bank's per file limit. Beneficiary institution: Calypso Payments Ltd, Valletta. Total: 400,000,000.00 USD.</prop>`,
        `<span class="said" data-who="Varga">"Your bank checks each one,"</span> Varga said. <span class="said" data-who="Varga">"Like a good clerk."</span>`],
      opts:[
        {t:`Nothing much. Every file passes its own check.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Every file passed. Four hundred and twelve of them, and four hundred million together. Nobody added them up.`,
          why:`A check on each item says nothing about the whole. Interfaces need totals and limits across the transfer too.`},
        {t:`A file count against an ordinary night's.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A count would help. The total was the louder thing. Four hundred million in one night, and nobody added it up.`,
          why:`Record counts are a sound interface control. Control totals and an aggregate limit go further, since value is what's at risk.`},
        {t:`What all of them come to in a single night.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"A limit on each file is a limit on nothing,"</span> I said, <span class="said" data-who="Nico">"if nobody adds them up."</span> I thought of Leah at Fulton Street, and eleven pages that were one night. <span class="said" data-who="Varga">"Nobody adds them up,"</span> Varga said. <span class="said" data-who="Varga">"I've checked."</span>`,
          why:`Interface controls cover the whole transfer as well as each record: counts and control totals agreed between sender and receiver, and limits on the total as well as the item. A per item limit alone lets volume through in pieces.`},
        {t:`Whose names sit on the receiving accounts.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Owners don't ride in payment files. Banks find them in due diligence, not in a queue. The total was right there, and nobody added it up.`,
          why:`Beneficial ownership comes from customer due diligence, not from payment messages. The interface weakness here is the missing total.`}
      ]},
    { id:`f11s9`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A3`, title:`Held to 7:27`, q:`The release job is on hold under PDS_OPS, with no reason given, set to go three minutes before the window shuts. What's the finding?`,
      text:(s,all,G)=>[
        `At half past ten Ivo peeled an orange at the end of the table, in one long curl. He didn't offer me any this time. Sienna sat by the wall in her coat with her hands in her pockets, looking at the floor in front of her boots, and Marisa sat across from me and looked at nothing at all.`,
        `Varga pulled a chair up beside mine and sat with his ledger on his knee. <span class="said" data-who="Varga">"Your mother keeps books for a bakery,"</span> he said. <span class="said" data-who="Varga">"After tonight she can buy the bakery."</span> He said it kindly, the way he'd said everything since Gozo, and I didn't answer, and he didn't seem to need me to.`,
        `The release job sat at the top of the scheduler with a yellow word beside it.`,
        `<prop type="doc" title="Scheduler, release job">RELEASE-CORDILLERA. Status: HOLD. Held by: PDS_OPS. Reason: none given. Release at: 23:27 MT.</prop>`,
        `PDS_OPS. Pellridge's shared account, six engineers and nobody. It had followed me all the way from the ninth floor.`,
        `<span class="said" data-who="Varga">"Eleven twenty seven,"</span> Varga said. <span class="said" data-who="Varga">"Three minutes is enough to send. It isn't enough to wonder. At half past, Ivo telephones your detective with an address in Lakewood. A garage."</span>`],
      opts:[
        {t:`An operator hold. Every night desk uses them.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`They did, and every one should carry a name and a reason. This one had neither. <span class="said" data-who="Varga">"By morning there's nothing to look at,"</span> Varga said.`,
          why:`Holds can be legitimate. They still have to be attributable to a person, carry a reason, and be reviewed.`},
        {t:`It should be on Pellridge's change calendar.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Schedule changes belong in change control, and this was one. The worse thing was whose hold it was. Nobody's. <span class="said" data-who="Varga">"By morning there's nothing to look at,"</span> Varga said.`,
          why:`Changes to the job schedule go through change management. The larger weakness is a hold that names nobody and gives no reason.`},
        {t:`Three minutes cuts the window far too fine.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Fine for him. The timing wasn't the control failure. The hold had no name and no reason. <span class="said" data-who="Varga">"By morning there's nothing to look at,"</span> Varga said.`,
          why:`Timing risk is real, but the control finding is the unattributed, unexplained, unreviewed hold.`},
        {t:`A hold in nobody's name, with no reason.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"A hold nobody owns,"</span> I said. <span class="said" data-who="Nico">"No reason on it, and nobody to look at it before morning."</span> <span class="said" data-who="Varga">"By morning there's nothing to look at,"</span> Varga said.`,
          why:`Holds and overrides on scheduled jobs should be logged to a named person with a reason and reviewed independently, and changes to the schedule go through change management. A shared account makes every override nobody's.`}
      ]},
    { id:`f11s10`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B4`, title:`What it was given`, q:`Cordillera's monitoring reads the gateway log and the ledger, and nothing from the key room. What can it see of tonight?`,
      text:(s,all,G)=>[`At eleven the bank's bridge opened on a speaker in the middle of the console table, a gray triangle with a green light.`,
        `<span class="said" data-who="woman">"Cordillera key operations,"</span> a woman said. Tired and kind, a Denver voice. <span class="said" data-who="woman">"I have Pellridge disaster recovery at the Kluftwerk site. Witness of record?"</span>`,
        `<span class="said" data-who="Nico">"Nico Vaughn,"</span> I said.`,
        `<span class="said" data-who="woman">"Got you,"</span> she said, and her side went to mute. Her roster had never been fed by Meridian's HR system. Nobody had told it I was suspended.`,
        `I listened behind her for anybody else. A keyboard, a cough. There was nothing. Either Henry was on that line and quiet, or he wasn't on it at all.`,
        `At ten past eleven Sienna took her hands out of her coat pockets and put them flat on her knees, and looked at Ivo's back, and then at the glass box by the door, and then at the floor again. I saw her do the sum. I didn't know yet what it came to.`,
        `At 11:20 the woman came off mute. <span class="said" data-who="woman">"Any other parties on the bridge?"</span> <span class="said" data-who="Varga">"None,"</span> Varga said, and she said thank you, and went back to mute. She didn't say whether there were any on hers.`,
        `I knew what Cordillera watched. I'd tested Meridian's side of the feed in 2025. The bank's monitoring took the gateway's file log and the settlement ledger, and nothing from wherever the key lived. Nobody had ever imagined the key would move.`],
      opts:[
        {t:`All of it. Every file crosses the gateway.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Every file would cross it, signed by Meridian. Nothing would say Meridian's key was in a mountain.`,
          why:`A monitoring system only sees the sources connected to it. Silence about something it was never fed means nothing.`},
        {t:`A rule for big overnight totals is missing.`, s:1, d:{trust:0,conf:0,health:1},
          after:`It was. A rule needs something to read first. Nothing would say Meridian's key was in a mountain.`,
          why:`Use cases matter, but they depend on the log sources feeding the system. Coverage comes first.`},
        {t:`The files, and nothing of where the key went.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`It would see four hundred and twelve files signed by Meridian. It had never been told where Meridian's key slept. I sat back and watched the green light. At the end of the table Ivo wiped his fingers on a napkin, one at a time.`,
          why:`A monitoring system can only see the sources connected to it. If the systems where the risk changes, like key custody, don't feed it, that's a blind spot, whatever its rules say.`},
        {t:`That gap is the bank's to fix, not Meridian's.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Whoever fixed it, the gap was there tonight. Nothing would say Meridian's key was in a mountain.`,
          why:`A monitoring gap is a finding whoever owns the fix. Report it, and let the owners decide.`}
      ]},
    { id:`f11s11`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A7`, title:`A witness`, q:`The cursor is in the code box. Blank is clean to Varga, and so is 07. What goes in?`,
      text:(s,all,G)=>[`At 11:25 Ivo stood behind my chair. I didn't hear him come. I felt the gun before I saw it, the cold of the muzzle on the skin behind my right ear, and the small weight of it resting there.`,
        `<span class="said" data-who="Varga">"Read it to them,"</span> Varga said, and unmuted the speaker.`,
        `The form was on the screen. The sponsor bank's witness attestation, the same one I'd signed in January. A box for a code. A line for a signature. The cursor was in the box, blinking.`,
        `I put on the voice.`,
        `<span class="said" data-who="Nico">"Witness attestation, Pellridge disaster recovery, Kluftwerk site,"</span> I said, slow and bored, a man reading a parking ticket. <span class="said" data-who="Nico">"Three custodians of five present. Seals intact. Procedure followed."</span>`,
        `<span class="said" data-who="woman">"Go ahead with your code, witness,"</span> the woman said.`,
        `Varga had his ledger open beside the keyboard. <b>Blank, or 07.</b> Across the table Marisa sat with her hands flat on the wood.`,
        `Blank, and four million dollars stayed in Zug with my name on it. Ivo rang Lou at half past with a garage in Lakewood, and by Thursday I was a man somebody had framed. 07, and none of it.`,
        `I thought about my mother's back step, the one that rocks when you stand on it. I thought about the card in my jacket, flat against my ribs, where the notebook used to be. I thought about Harper on the bus at eight years old, calling nines. The cursor blinked. The woman on the speaker breathed. Behind my ear the gun didn't move at all.`],
      opts:[
        {t:`Blank, and I tell the bank all of it from Bern.`, s:0, flag:`hesitated`, d:{trust:-2,conf:0,health:-4},
          after:`My finger hung over the keys. Varga said my name once, softly, and the woman on the speaker said, <span class="said" data-who="woman">"Witness?"</span> Blank sent four hundred million tonight and the truth tomorrow, when it couldn't stop anything. I typed 07. Varga checked it against his ledger and nodded. Across the table Marisa watched it go in, and her eyes met mine, and she said nothing.`,
          why:`A witness who knows a ceremony isn't clean can't attest that it is and report later. The exception goes to the relying party now, through the channel it agreed to act on.`},
        {t:`Nothing. I refuse to sign, whatever the gun does.`, s:1, flag:`hesitated`, d:{trust:0,conf:0,health:1},
          after:`I took my hand off the keys. The gun pressed once, a little harder, and Varga said my name. Refusing kept my name off tonight and left the key trusted in his box for next quarter. I put my hand back and typed 07. Varga checked it against his ledger and nodded. Across the table Marisa watched it go in, and her eyes met mine, and she said nothing.`,
          why:`Refusing stops one attestation but leaves the relying party trusting a compromised key. Reporting the exception to the relying party lets it withdraw trust.`},
        {t:`07. The exception goes to the bank.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I typed 07. Varga leaned over and checked it against his ledger, the way I'd watched him check a column. One of the two answers he'd been promised. He nodded. Across the table Marisa watched the zero and the seven go in. She'd joked about those codes in January, in the cage at Aurora, next to me. She knew. Her children had had a visitor on Tuesday, and one word from her would have saved them. Her eyes met mine. What I'd said out loud was for Varga. The box was for the bank, and the box was the only thing I'd signed. She said nothing. I signed with my right hand, my name, the way I sign everything.`,
          why:`When a witness knows a ceremony isn't clean, the exception goes to the relying party at once, through the channel it agreed to act on. Here that's the duress code on the bank's own form. A blank box would attest to a ceremony the witness knows was compromised.`},
        {t:`Blank, and then I pull the box's power cord.`, s:0, flag:`hesitated`, d:{trust:-2,conf:0,health:-3},
          after:`I looked at the cord running down to the gray box. Ivo looked at it too. Pulling it stopped nothing the bank couldn't restart, and it stopped me. I typed 07. Varga checked it against his ledger and nodded. Across the table Marisa watched it go in, and her eyes met mine, and she said nothing.`,
          why:`An auditor reports; he doesn't operate the system, and pulling power doesn't withdraw trust in the key. The relying party has to be told.`}
      ]},
    { id:`f11s12`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B5`, title:`Pull it first`, q:`Cordillera has my code. What do I need the key officer to do in the next two minutes?`,
      text:(s,all,G)=>[`I sent it at 11:28.`,
        `The green light on the speaker blinked. <span class="said" data-who="woman">"Received,"</span> the woman said. <span class="said" data-who="woman">"Code zero seven."</span>`,
        `And behind her, low and dry as paper, a London voice I'd last heard on a roof in Gozo. <span class="said" data-who="Henry">"Code seven. Read it now."</span>`,
        `Varga heard a bank reading a sequence number back, and smiled, and closed his ledger.`,
        `I had two minutes, and nothing in them was mine to do. It was hers. I counted the seconds the way I count stairs, and lost count somewhere in the forties, and started again.`],
      opts:[
        {t:`Hold the files, and call Marisa to confirm it.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Marisa was the custodian under duress. She was sitting across from me. A call to her came to this room. The certificate had to come off first.`,
          why:`Never confirm a duress signal through a channel that may be compromised. Contain first, then verify.`},
        {t:`Hold every file in the queue until morning.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Holding the files saved tonight. It left the key trusted in Varga's box for every night after. The certificate had to come off.`,
          why:`Stopping one batch contains part of the incident. While the compromised key stays trusted, the exposure stays open.`},
        {t:`Pull the certificate now. Ask questions after.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Pull it, and then find out. I sat with my hands on the table and the gun against my ear and watched the green light.`,
          why:`Incident response contains first. A relying party that learns a signing key is compromised removes trust in it at once, which stops every file signed with that key, and investigates after. The certificate authority doesn't need to act first.`},
        {t:`Let tonight settle, and claw it back tomorrow.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Four hundred million in Valletta by breakfast. Nobody claws that back. The certificate had to come off.`,
          why:`Recovering money after a loss is far weaker than containing it before. Withdraw trust first.`}
      ]}
  ],
  drills:[
    {after:`f11s5`, title:`Old keys`, setup:[`Meridian's settlement signing key was generated on Saturday, September 14, 2019, and has never been rotated. Meridian's cryptographic standard says keys are rotated at least every two years. The signing certificate runs from September 14, 2019 to September 14, 2029, and Meridian's certificate standard allows two years at most. Count to Wednesday, March 31, 2027.`], fields:[{label:`Days since the key was generated`, answer:2755, tol:0},{label:`Rotations due and missed by March 31, 2027`, answer:3, tol:0},{label:`Days since the first rotation was due`, answer:2024, tol:0},{label:`Certificate term as a multiple of the allowed maximum`, answer:5, tol:0}], solution:[`September 14, 2019 to September 14, 2026 is seven years: 7 × 365 = 2,555, plus the leap days of February 2020 and February 2024, so 2,557. Then to March 31, 2027: 16 (to September 30) + 31 + 30 + 31 + 31 + 28 + 31 = 198. Total 2,755 days on one key.`,`Rotations were due on September 14 of 2021, 2023, and 2025. The next falls in September 2027. So 3 missed.`,`September 14, 2021 to September 14, 2026 is five years: 5 × 365 = 1,825, plus February 29, 2024, so 1,826. Add the same 198 days: 2,024 days overdue on the first one alone.`,`Ten years against a two year limit: 10 ÷ 2 = 5 times the term the standard allows.`]}
  ],
  exercise: { after:`f11s7`, title:`Whose key?`, intro:`<span class="said" data-who="Harper">"Lock it, or sign it, Vaughn?"</span> Harper said on the memo. <span class="said" data-who="Harper">"Ask yourself that first, every time."</span> A sender and a recipient each have a key pair. For each job or question, pick the key.`,
    items:[
      {prompt:`Encrypt a file so only the recipient can read it.`, choices:[`Sender's private key`,`Sender's public key`,`Recipient's public key`,`Recipient's private key`], answer:2, why:`Anyone can lock with the recipient's public key. Only the recipient's private key unlocks it.`},
      {prompt:`Decrypt that file when it arrives.`, choices:[`Sender's private key`,`Sender's public key`,`Recipient's public key`,`Recipient's private key`], answer:3, why:`The recipient's private key, which only the recipient holds.`},
      {prompt:`Sign a settlement file so the bank knows it came from the sender.`, choices:[`Sender's private key`,`Sender's public key`,`Recipient's public key`,`Recipient's private key`], answer:0, why:`A signature is made with the signer's private key.`},
      {prompt:`Check the signature on a file that claims to come from the sender.`, choices:[`Sender's private key`,`Sender's public key`,`Recipient's public key`,`Recipient's private key`], answer:1, why:`Anyone can verify with the signer's public key, usually taken from the certificate.`},
      {prompt:`A sender denies sending a signed file. Whose key's custody decides how much the signature proves?`, choices:[`Sender's private key`,`Sender's public key`,`Recipient's public key`,`Recipient's private key`], answer:0, why:`Non-repudiation rests on exclusive control of the signer's private key. If others could use it, the signature proves the key, not the person.`},
      {prompt:`Wrap a one time session key so only the bank can unwrap it.`, choices:[`Sender's private key`,`Sender's public key`,`Recipient's public key`,`Recipient's private key`], answer:2, why:`The session key is a secret for the recipient, so it's locked with the recipient's public key. The fast symmetric session key then carries the data.`}
    ]},
  quiz: [
    {q:`Where should the key that encrypts a production database BEST be kept?`, opts:[`On the same server as the data`,`In an HSM, apart from the data`,`In the application's source code`,`In a folder all the DBAs share`], a:1, why:`A key stored with the data it protects gives little protection. Dedicated hardware, separate from the data and under named custody, protects the key even from people with access to the server.`, task:`5A6`, domain:`Protection of Information Assets`},
    {q:`A signing key can only be used when two custodians each present a card. Which principle does this BEST illustrate?`, opts:[`Least privilege`,`Need to know`,`Defense in depth`,`Dual control`], a:3, why:`Dual control requires two or more people to act together, so no single person can use the key alone.`, task:`5A6`, domain:`Protection of Information Assets`},
    {q:`A sender wants a file that only the recipient can read. Which key should encrypt it?`, opts:[`The recipient's public key`,`The sender's public key`,`The sender's private key`,`The recipient's private key`], a:0, why:`Anything encrypted with the recipient's public key can be decrypted only with the recipient's private key.`, task:`5A6`, domain:`Protection of Information Assets`},
    {q:`Full disk encryption on a laptop BEST protects against which risk?`, opts:[`Malware while the user is signed in`,`Phishing emails sent to the user`,`Data exposure if it's lost while off`,`A weak password on the user's account`], a:2, why:`Disk encryption protects data at rest. Once the machine is running and signed in, the key is in use and the data is readable to anyone using it.`, task:`5A6`, domain:`Protection of Information Assets`},
    {q:`Which sequence of incident response phases is correct?`, opts:[`Detect, prepare, contain, review`,`Prepare, detect, contain, review`,`Contain, detect, prepare, review`,`Prepare, contain, detect, review`], a:1, why:`Preparation comes first, then detection and analysis, then containment, eradication and recovery, and finally post-incident review.`, task:`5B5`, domain:`Protection of Information Assets`},
    {q:`What does a verified digital signature PRIMARILY provide?`, opts:[`Confidentiality of the message`,`Integrity and proof of origin`,`Proof the payment was approved`,`Faster transmission of the file`], a:1, why:`A signature made with the private key and verified with the public key shows the content is unchanged and which key signed it. It doesn't encrypt the message or show authorization.`, task:`5A7`, domain:`Protection of Information Assets`},
    {q:`A company's certificate revocation list hasn't been published for years. What is the GREATEST risk?`, opts:[`Certificates may expire early`,`No new certificates can be issued`,`Encryption may run more slowly`,`Revoked ones may still be trusted`], a:3, why:`Relying parties check revocation to stop trusting compromised certificates. A stale list means revoked certificates can go on being accepted until they expire.`, task:`5A7`, domain:`Protection of Information Assets`},
    {q:`A receiving bank checks each incoming payment file against a per file limit. Which control would BEST catch a night when the total is far above normal?`, opts:[`A lower limit for each file`,`A check of each file's format`,`A limit on the night's total`,`A second signature on each file`], a:2, why:`A per file limit tests each file on its own, so a large total split across many files passes it. Control totals agreed between the two sides, and a limit on the total across the night, catch what checks on single files can't. Format checks and signatures say nothing about volume. Review of chapter 8.`, task:`4A4`, domain:`Operations and Resilience`},
    {q:`Which practice BEST protects a certificate authority's root key?`, opts:[`Keeping it offline in an HSM`,`Renewing it every single month`,`Storing it on the issuing server`,`Sharing it with the vendor`], a:0, why:`Root keys are kept offline in secure hardware and used only to sign subordinate CAs, which do the daily issuing.`, task:`5A7`, domain:`Protection of Information Assets`},
    {q:`In a PKI, which function verifies an applicant's identity before a certificate is issued?`, opts:[`The certificate revocation list`,`The relying party`,`The registration authority`,`The hardware security module`], a:2, why:`The registration authority identifies and authenticates applicants; the certificate authority then issues and signs the certificate.`, task:`5A7`, domain:`Protection of Information Assets`},
    {q:`What is the PRIMARY purpose of correlation in a SIEM?`, opts:[`Linking events across sources`,`Compressing stored log files`,`Encrypting log traffic in transit`,`Deleting duplicate log entries`], a:0, why:`Correlation joins related events from different systems so a pattern that no single log shows becomes visible.`, task:`5B4`, domain:`Protection of Information Assets`},
    {q:`A badge reader that refuses entry to anyone without a valid badge is which type of control?`, opts:[`Detective`,`Corrective`,`Preventive`,`Compensating`], a:2, why:`It stops unauthorized entry before it happens, so it's preventive. The log it keeps is detective. Review of chapter 1.`, task:`1A4`, domain:`Auditing Process`},
    {q:`A SIEM raised no alert when an expired account signed in to an application that doesn't send it logs. What should the auditor conclude?`, opts:[`The sign in was authorized`,`The SIEM's rules were tuned well`,`No sign in really happened`,`The SIEM couldn't see it`], a:3, why:`A SIEM can only detect events in the logs it receives. Applications not connected to it are blind spots, whatever its rules say.`, task:`5B4`, domain:`Protection of Information Assets`},
    {q:`A service agreement says files received after 11:30 PM settle the next business day, and names no time zone. What should the IS auditor recommend?`, opts:[`Use the clock on the sending system`,`Measure from the gateway's own log`,`Let each side keep its local time`,`State the time zone in the agreement`], a:3, why:`Service levels have to be defined in measurable terms that both sides read the same way, and a cutoff without a time zone can't be measured. Systems enforce the definition; they don't replace it. Review of chapter 8.`, task:`4A10`, domain:`Operations and Resilience`},
    {q:`What does file integrity monitoring detect?`, opts:[`Unusual network traffic volumes`,`Changes to critical files`,`Failed sign ins at the firewall`,`Malware in email attachments`], a:1, why:`File integrity monitoring compares critical files with a known good baseline and alerts when they change.`, task:`5B4`, domain:`Protection of Information Assets`},
    {q:`A company uses a model to decide which payment alerts staff review. Nobody is named as its owner. What is the GREATEST concern?`, opts:[`No one answers for its decisions`,`Its results may arrive more slowly`,`Licensing costs could rise`,`Staff may need more training`], a:0, why:`Governance of an automated decision system starts with accountability. Each model needs an owner in the business who answers for its decisions, approves its changes, and decides when its results aren't acceptable. Review of chapter 8.`, task:`2A2`, domain:`Governance and Management of IT`}
  ],
  closing:(s,all,G)=>[
    `At 11:29 the operator said something in German that didn't need translating.`,
    `The queue on his screen went red. One line at a time, from the top down, like somebody walking down a hallway turning off the lights. Refused. Refused. Refused. Four hundred and twelve of them, and the last one went red while I was still counting.`,
    `<span class="said" data-who="woman">"Trust withdrawn,"</span> the woman said on the speaker, in a different voice. <span class="said" data-who="woman">"All files refused."</span>`,
    `For one second it was the best thing that had ever happened to me, and I knew it was one second long. Across the table Marisa put her face in her hands.`,
    `Varga turned his head from the screen to me. Slowly. The dogs under the table lifted theirs.`,
    `<span class="said" data-who="Nico">"Seven isn't a sequence number,"</span> I said. My own voice. Not the drawl. <span class="said" data-who="Nico">"It means exception noted. Custodian under duress."</span>`,
    `It was Harper's line. I'd never once said it out loud.`,
    `Ivo moved the gun from my ear to my hand on the table and fired.`,
    `The sound in that room was enormous. My right hand was on the table and then it was something I didn't recognize, and the pen went somewhere, and I was on the floor beside my chair without ever deciding to be.`,
    `<span class="said" data-who="Varga">"Ms. Brandt too,"</span> Varga said. Quiet. Courteous. <span class="said" data-who="Varga">"She brought him."</span>`,
    `Sienna was already moving. Not toward me. For the glass. The fire door was behind Ivo. The mantrap was behind me. She ran for the one she could reach. Then a second shot, louder. She went down across the sill of the outer door, half in.`,
    `I got my left hand in her collar. I don't remember deciding that either. I pulled. She came across the steel, heavy. The outer door slid shut behind her boots and sealed.`,
    `The floor read two. Both lights over the doors went red. Through the glass the clock on the console turned to 11:30, and the bank's window shut on nothing.`,
    `A minute later Ivo came to the glass with the gun down along his leg. <span class="said" data-who="Ivo">"Mr. Vaughn. It's finished. Open the door,"</span> he said.`,
    `I couldn't have opened it if I'd wanted to. Two on the scale, and it locks both.`,
    `I had my good hand flat on her coat. Every breath came late, like it had to be talked into coming. Her pen was still through her hair.`,
    `<span class="said" data-who="Sienna">"I told him you'd take the money,"</span> Sienna said.`,
    `<span class="said" data-who="Nico">"I did,"</span> I said.`,
    `She laughed. Once, low, the way she'd laughed in her kitchen the night I told her I'd checked her on cameras. Then she didn't take another breath. I left my hand where it was. Ivo watched through the glass like a man waiting on a kettle.`,
    `Far down the corridor something heavy boomed. Then voices. German, French, English. The same few words, over and over. Ivo looked toward the sound and back at me, and stepped away from the glass. Through it I watched him and Varga go out by the fire door, not hurrying. Marisa stayed on the floor by her chair with her arms over her head.`,
    `They took Varga at the blast door. I heard more than I saw. A dog barking and then not. A man's voice saying his name, all of it, Elias Varga, the way it reads off a warrant.`,
    `It was the Kluftwerk man in the fleece who finally opened the mantrap, with a police officer behind him holding a rifle pointed at the floor. Nobody asked me to let go of her. After a while somebody did it for me.`,
    `In the corridor Ivo lay face down on the concrete with his hands cuffed behind him and his glasses beside his head. An officer read a card from his wallet. <span class="said" data-who="man">"Lasch, Ivo."</span> As they walked me past, Ivo turned his face toward my boots.`,
    `<span class="said" data-who="Ivo">"The left one, Mr. Vaughn,"</span> he said.`,
    `On Sunday at the gate he'd looked at my boots for a long time.`,
    `I sat down against the wall and took off my left boot with one hand, and held Mireille's phone out to the first officer who'd take it in a glove. I told him whose name was on it. He wrote that down.`,
    `They brought Marisa out in a foil blanket. She passed close enough to touch. She didn't look at me.`,
    `They flew me down the valley in a police helicopter in the first real light, with my hand in a bandage the size of a boxing glove and blood to the elbow, not all of it mine. Below us I could see the shelf of the road and the switchback where the car had stepped out.`,
    `Clare Ashdown was already aboard, in her navy coat, holding a paper cup of tea. Where she'd found tea on a mountain at eight in the morning I didn't ask.`,
    `<span class="said" data-who="Clare">"Simon Kade was arrested at his gate in Geneva at twenty five to eight,"</span> she said. <span class="said" data-who="Clare">"Holding his boarding pass. Mr. Varga at the blast door. Ivo Lasch in the corridor."</span>`,
    `Eleven thirty five, bank's time. I did the sum without wanting to.`,
    `<span class="said" data-who="Nico">"What was Corrigan's first name?"</span> I said.`,
    `She looked at me over the tea. <span class="said" data-who="Clare">"Wade,"</span> she said. <span class="said" data-who="Clare">"Wade Corrigan. He still wore his ring."</span>`,
    `<span class="said" data-who="Nico">"You said I was done."</span>`,
    ...((s.flags.toldnoone||G.toldnoone)?[`<span class="said" data-who="Clare">"You told Agent Obi in writing,"</span> she said. <span class="said" data-who="Clare">"You didn't even tell me."</span> She drank some tea. <span class="said" data-who="Clare">"You were never alone. You were deniable. We had a car for either answer."</span>`]:[`<span class="said" data-who="Clare">"You were never alone,"</span> she said. <span class="said" data-who="Clare">"You were deniable. We had a car for either answer."</span>`]),
    `In Brooklyn she'd put her coat over my cuff and let a patrol officer walk past a witness to a shooting. I'd let her. I'd thought she was being kind.`,
    `<span class="said" data-who="Clare">"What you gave him,"</span> she said, <span class="said" data-who="Clare">"you gave him yourself."</span>`,
    `I looked at the bandage. I didn't argue.`,
    `<span class="said" data-who="Nico">"Marisa's kids,"</span> I said.`,
    `<span class="said" data-who="Clare">"With their grandmother,"</span> she said. <span class="said" data-who="Clare">"There's a car outside the house."</span> There was always a car, with Clare. I'd started to wonder who was in all of them.`,
    `<span class="said" data-who="Clare">"Agent Obi rang us on the twenty third,"</span> she said. <span class="said" data-who="Clare">"Before your plane left Denver. She had your yes in writing on Sunday, and your note about the notebook, and she sent me both with nothing added. Your seal's intact. She signs for it in Denver."</span>`,
    `Then she took a folded page out of her coat. <span class="said" data-who="Clare">"Police never tell a witness where a request came from,"</span> she said, and unfolded it on her knee anyway.`,
    `It was the cover sheet of an evidence package to the United States Attorney in Denver. The sender was a law firm, and its address was on Main Street in Aspen. I knew the building. Red brick, a bench out front. I'd sat on that bench at seventeen, waiting, while a man I called sir signed something inside.`,
    `It was dated Tuesday, March 23.`,
    `The morning after Harper died. The morning I woke on Sienna's couch to fourteen missed calls. The morning somebody typed my name onto a jet's manifest at 6:10, before anybody had offered me anything.`
  ],
  episode:{src:`audio/full-ch11.mp3`, len:`about 70 minutes`},
  next:`Exception Noted`
});
