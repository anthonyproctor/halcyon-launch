// The Cascade Chair (CPHIMS) glossary (2026-12-20): tap-a-term pop-ups for the technical words the book keeps using, so you can
// listen and read without getting lost. engine.js (renderFieldGuide, fgSheet, fgLink) reads window.HALCYON_GUIDE[course id].
// Each entry: id, kind:"term" (a glossary term, not a pictured place, so it carries no svg, photo or scene), title (the term as the
// exam says it), kicker (a short category), aliases (words in the chapters that link to it, matched as whole words, case blind; every
// one appears in a chapter at or after its level), what (three plain sentences: what it is, how it works, why it matters in a hospital),
// levels [{from, text}]. A level shows once the reader has reached chapter `from`, the first chapter that uses the term; its text is the
// exam angle plus one tie to the story, with nothing from later chapters. Canon: story facts are from full/ch*.js only; never copy bible
// text here. Definitions follow the HIMSS CPHIMS outline and US law, written fresh; cite rules by CFR section, never quote a source.
// Not affiliated with or endorsed by HIMSS. Copy rules: plain words, contractions, no dashes.
(function(){
const G=window.HALCYON_GUIDE=window.HALCYON_GUIDE||{};
G.cphims=[

// Interoperability
  {id:"hl7v2",kind:"term",title:"HL7 v2",kicker:"Interoperability",aliases:["HL7 v2","HL7"],
   what:"HL7 version 2 is the messaging standard most hospital systems use to talk to each other. Each message is a block of text split into segments, like MSH for the header, PID for the patient and OBX for a result, and the receiving system sends back an acknowledgment so the sender knows it landed. It's old and a little loose, but it carries almost every admission, order and lab result inside a hospital.",
   levels:[{from:3,text:"Expect to match message types to jobs: ADT for patient movement, orders out, results back as ORU, and an ACK for every message. In chapter 3 Marcus has thirty seven hours of results to get into two islands, and Nate's rule is that nothing goes in that can come back out."}]},

  {id:"fhir",kind:"term",title:"FHIR",kicker:"Interoperability",aliases:["FHIR"],
   what:"FHIR, said fire, stands for Fast Healthcare Interoperability Resources, and it's HL7's newer standard. It breaks health data into small pieces called resources, like Patient, Observation or MedicationRequest, and moves them over the same kind of web APIs that phone apps use. It's how patient apps pull records, and US rules now require certified EHRs to offer a standard FHIR API.",
   levels:[{from:3,text:"The exam asks you to pick the right standard for the job, and FHIR is the answer when the question is about apps, APIs or patient access. On Ochoa's board in chapter 3 it sits apart from the HL7 v2 feeds the islands run on."}]},

  {id:"engine",kind:"term",title:"Interface engine",kicker:"Interoperability",aliases:["interface engine","Relay"],
   what:"An interface engine is a hub that sits in the middle of a hospital's systems and passes messages between them. Each system sends to the engine once, and the engine translates the format, routes each message to whoever needs it, queues it if the receiver is down, and logs it. Without one, every pair of systems needs its own connection, and fifty systems turn into a tangle nobody can watch.",
   levels:[{from:1,text:"Questions test hub against point to point, and why a queue that stops moving is an early warning. In this book the engine is Relay. Marcus runs it, and in chapter 1 he says it has given him heartburn for twenty years."}]},

  {id:"adt",kind:"term",title:"ADT",kicker:"Interoperability",aliases:["ADT"],
   what:"ADT stands for admit, discharge, transfer, the registration events that say where a patient is. When someone is admitted, moved to another bed or sent home, registration sends an ADT message, like an A01 for an admission or an A03 for a discharge. Lab, pharmacy, billing and the bed board all key off it, so a broken ADT feed leaves every other system guessing.",
   levels:[{from:1,text:"Know the common event codes and that ADT usually has to flow first, because orders and results need to know where the patient is. Chapter 1's inventory finds that at the three Wyoming hospitals MedaLink is the registration system too, so their ADT starts there."}]},

  {id:"pacs",kind:"term",title:"PACS and DICOM",kicker:"Interoperability",aliases:["PACS","DICOM"],
   what:"PACS, the picture archiving and communication system, stores medical images like CT scans and X rays and puts them in front of the radiologist. DICOM is the standard those images are saved and sent in, and each file carries the patient's details along with the picture. A real DICOM study can be read and filed by any other hospital's PACS, but a plain photo or JPEG of a scan can't.",
   levels:[{from:1,text:"The exam's shortcut is that images are DICOM, while the order and the report around them usually travel as HL7 messages. Rawlins's scans are read by a group in another state over the network, and on day one teleradiology is one of the outside lines that goes quiet when the three hospitals are cut off."}]},

  {id:"mpi",kind:"term",title:"Master patient index (MPI)",kicker:"Interoperability",aliases:["master patient index","MPI"],
   what:"A master patient index is the list that ties one person to all the record numbers different systems have given them. A medical record number only means something inside the system that issued it, so the index matches people on several details, like name, birth date and address, to link their records. When it misses you get a duplicate chart, and when it matches the wrong person you get an overlay, which is worse.",
   levels:[{from:3,text:"Expect questions on duplicates against overlays, and on matching with several identifiers rather than a name. In chapter 3 Dee's faxed page carries her Laramie record number, which Greeley's system has never seen, and Greeley has two women with her name."}]},

  {id:"hie",kind:"term",title:"Health information exchange (HIE)",kicker:"Interoperability",aliases:["HIE","health information exchange"],
   what:"A health information exchange moves clinical records between organizations that don't share a system. It might keep the data in one central place, leave it at each hospital and fetch it on request, or mix the two, often using a record locator service to find where a patient's records live. It's how an ER in Colorado can see the medication list a clinic in Wyoming wrote.",
   levels:[{from:1,text:"Know the centralized, federated and hybrid models, and that patient consent rules, opt in or opt out, vary by exchange and by state. On day one the HIE is one of the outside lines that breaks quietly when three hospitals get cut off."}]},

  {id:"ccda",kind:"term",title:"C-CDA",kicker:"Interoperability",aliases:["C-CDA","continuity of care document"],
   what:"C-CDA, the Consolidated Clinical Document Architecture, is a set of templates for whole clinical documents, built on HL7's document standard. The best known is the Continuity of Care Document, a summary with problems, medications, allergies and results that follows a patient to the next place of care. Because it's a structured document with a known shape, the receiving system can check it and file it.",
   levels:[{from:3,text:"Questions turn on documents against messages: a C-CDA is a summary at a transfer or referral, while HL7 v2 messages are events inside one hospital. Chapter 3 puts it on Ochoa's board while the summaries that should follow patients like Dee are still going by fax."}]},

// Clinical vocabularies
  {id:"loinc",kind:"term",title:"LOINC",kicker:"Clinical vocabulary",aliases:["LOINC"],
   what:"LOINC gives every lab test and clinical observation its own code. Two hospitals can call the same test by different local names, but if both map it to the same LOINC code, a computer can tell they're the same thing. That's what lets a lab result from one system feed a chart, a graph or an alert in another.",
   levels:[{from:3,text:"The exam asks which vocabulary covers what, and lab tests are LOINC. Chapter 3's lesson uses a lactate as the example, the same test whether it's drawn in Laramie or Fort Collins."}]},

  {id:"snomed",kind:"term",title:"SNOMED CT",kicker:"Clinical vocabulary",aliases:["SNOMED CT","SNOMED"],
   what:"SNOMED CT is a very large clinical vocabulary for findings, problems, procedures and other things clinicians record. Its terms are linked to each other, so software knows, say, that one kind of pneumonia is a lung infection. Problem lists and clinical documentation use it so the meaning survives when data moves between systems.",
   levels:[{from:3,text:"Know that SNOMED CT is for clinical meaning at the bedside, while ICD-10-CM is for coding diagnoses for billing and reporting. It shows up in chapter 3 as part of the move from data that arrives to data that both sides understand."}]},

  {id:"rxnorm",kind:"term",title:"RxNorm",kicker:"Clinical vocabulary",aliases:["RxNorm"],
   what:"RxNorm is the National Library of Medicine's standard naming system for clinical drugs. It gives one name and code to each drug, strength and form, and links it to the many product codes and brand names that point to the same thing. Medication lists, e-prescribing and drug checks use it so a drug means the same thing in every system.",
   levels:[{from:3,text:"Drugs are RxNorm on the exam, and it's the vocabulary that makes medication reconciliation across systems possible. In chapter 3 it sits on the board beside home med lists arriving by fax, where nothing is coded at all."}]},

  {id:"icdcpt",kind:"term",title:"ICD-10-CM and CPT",kicker:"Clinical vocabulary",aliases:["ICD-10-CM","ICD-10","CPT"],
   what:"ICD-10-CM codes diagnoses, ICD-10-PCS codes procedures done in the hospital, and CPT codes the services doctors and outpatient settings bill for. Coders pull these codes from the chart after care, and the claim to the payer is built on them. They're mainly for billing and reporting, not for running care at the bedside.",
   levels:[{from:3,text:"Expect a question that tests whether you know ICD is diagnoses, PCS is inpatient procedures, and CPT, owned by the American Medical Association, is billed services. Chapter 3 lists them with the other vocabularies, the billing side of the same record."}]},

// Clinical systems
  {id:"cpoe",kind:"term",title:"CPOE",kicker:"Clinical systems",aliases:["CPOE"],
   what:"CPOE, computerized provider order entry, means the doctor or other prescriber types orders straight into the system instead of writing them on paper. Because they enter it themselves, decision support can check allergies, interactions and doses while they can still change the order. It removes the handwriting and the transcription step, two of the oldest sources of medication errors.",
   levels:[{from:1,text:"The exam cares who entered the order: it's only CPOE if the prescriber entered it and saw the checks. It leads chapter 1's list of clinical systems, the first family of applications Maria has to know."}]},

  {id:"emar",kind:"term",title:"eMAR",kicker:"Clinical systems",aliases:["eMAR","MAR","MARs"],
   what:"The MAR, medication administration record, is where every dose a patient gets is listed and signed off, and the eMAR is the electronic version. It shows the nurse what's due and when, and records who gave what at what time. When the system is down, the floor goes back to paper MARs, and somebody has to enter them later.",
   levels:[{from:1,text:"Know that the eMAR is the last link in the medication loop, the record a bar code scan is checked against. Chapter 1 lists it beside CPOE and BCMA among the clinical systems that support care."}]},

  {id:"bcma",kind:"term",title:"Bar code medication administration (BCMA)",kicker:"Clinical systems",aliases:["BCMA","bar code medication administration"],
   what:"With BCMA, the nurse scans the patient's wristband and then the medication before giving a dose. The system checks both against the eMAR and warns if it's the wrong patient, wrong drug, wrong dose or wrong time. It catches errors at the last possible moment, but only if people actually scan instead of working around it.",
   levels:[{from:1,text:"Questions test the closed loop and the workarounds, like overriding a scan or scanning a copy of a wristband, and how to measure real scan compliance. Chapter 1 puts it on the list of clinical systems that make care safer at the bedside."}]},

  {id:"cds",kind:"term",title:"Clinical decision support (CDS)",kicker:"Clinical systems",aliases:["decision support","CDS"],
   what:"Clinical decision support is anything in the system that helps a clinician make a better choice at the moment of care. A pop-up alert is the loudest kind, but order sets, dose calculators, reminders and a flag on a unit board count too. Good CDS follows the five rights: the right information, to the right person, in the right format, through the right channel, at the right time in the work.",
   levels:[{from:1,text:"Expect the five rights, interruptive against passive support, and who governs the content. Chapter 1 names the CMIO, a physician, as the leader of decision support."}]},

  {id:"alertfatigue",kind:"term",title:"Alert fatigue",kicker:"Clinical systems",aliases:["alert fatigue","interruptive","hard stop"],
   what:"Alert fatigue is what happens when clinicians see so many warnings, most of them not useful, that they start clicking past all of them. An interruptive alert makes the user answer before going on, and a hard stop blocks the action with no way past, so both cost time on every chart they fire on. The fix is fewer, better alerts, with the loud kinds kept for real danger.",
   levels:[{from:5,text:"The exam tests override rates, when a hard stop is justified, and why every alert needs an owner and a review date. In chapter 5 Ochoa tells Aisha she'll read the sensitivity, but Brooke reads the alert, and nine times in ten it fires on someone who's fine."}]},

  {id:"downtime",kind:"term",title:"Downtime procedures",kicker:"Clinical systems",aliases:["downtime procedures","downtime"],
   what:"Downtime procedures are the plan for keeping care going when a clinical system is down, planned or not. They cover paper forms, read only copies of key reports, how orders and results move by phone and fax, and who calls whom. They also cover recovery, when everything done on paper has to be entered back into the system without losing or doubling anything.",
   levels:[{from:1,text:"Questions test whether the plan is current, practiced, and owned, and how downtime data gets entered back in afterward. On day one Maria writes down the seven outside lines that go quiet at once when the three hospitals are cut off at 3:40, from teleradiology to Casper's transfer center."}]},

  {id:"cah",kind:"term",title:"Critical access hospital",kicker:"Healthcare organizations",aliases:["critical access hospital"],
   what:"A critical access hospital is a small rural hospital with a special Medicare designation. It can have no more than 25 inpatient beds, must keep its average stay at 96 hours or less, runs an ER around the clock, and usually sits more than a 35 mile drive from the next hospital, or 15 miles on mountain or back roads. In return Medicare pays it based on its costs, which keeps care open in places that couldn't support a full hospital.",
   levels:[{from:1,text:"Know the bed limit and why these hospitals often run outpatient clinics and swing beds, where a patient who's done with acute care can stay for skilled nursing, as well as an ER. Rawlins, with twenty two beds and the only ER for a long way, is one."}]},

  {id:"adc",kind:"term",title:"Automated dispensing cabinet",kicker:"Clinical systems",aliases:["dispensing cabinet","automated dispensing"],
   what:"An automated dispensing cabinet is a locked, computer controlled drug cabinet on a nursing unit. In profiled mode it opens only the drawers for medicines a pharmacist has already verified for that patient, which it learns from the pharmacy system through an interface. Nurses can override it in an emergency, which skips the pharmacist's check, so overrides get watched closely.",
   levels:[{from:2,text:"Expect questions on profiled against override use, and on the cabinet as one step in closed loop medication safety. In chapter 2 every dispensing cabinet in Laramie gets its orders through one server Marcus built in 2019, and without it the cabinets lose their profiles."}]},

  {id:"senspec",kind:"term",title:"Sensitivity and specificity",kicker:"Clinical metrics",aliases:["sensitivity","specificity","positive predictive"],
   what:"Sensitivity is how many of the people who really have a condition a test or alert catches. Specificity is how many of the people who don't have it the alert correctly leaves alone, and positive predictive value is how often the alert is right when it fires. Push one up and the others usually move, so you judge an alert on the whole table, not one number.",
   levels:[{from:5,text:"Be ready to work them from a two by two table: sensitivity is TP over TP plus FN, specificity is TN over TN plus FP, PPV is TP over TP plus FP. In chapter 5 the alert catches thirty eight of forty septic patients, 95 percent sensitivity, but fires on 342 who weren't, so it's right only one time in ten."}]},

// Laws, regulators and accreditors
  {id:"cms",kind:"term",title:"CMS and The Joint Commission",kicker:"Regulation and accreditation",aliases:["Joint Commission","conditions of participation","CMS"],
   what:"CMS, the Centers for Medicare and Medicaid Services, runs Medicare and writes the Conditions of Participation, the rules a hospital has to meet to be paid for Medicare and Medicaid patients. The Joint Commission is a private group that accredits hospitals by surveying them against its standards. A hospital it accredits is deemed to meet the Medicare rules, so a bad survey can put real money at risk.",
   levels:[{from:1,text:"Know regulator from accreditor, and that deemed status links the two. Chapter 1 lists them among the organizations that never touch a patient but shape everything a hospital does."}]},

// Privacy law
  {id:"phi",kind:"term",title:"Protected health information (PHI)",kicker:"Privacy law",aliases:["PHI","protected health information"],
   what:"PHI is health information that can identify a person and is held by a covered entity, like a hospital or health plan, or by a business associate working for one. It covers anything tying a person to their health, care or payment, in any form: on screen, on paper or said out loud. Strip out the identifiers properly and it's no longer PHI, but taking off just the name isn't enough.",
   levels:[{from:2,text:"Expect questions on what makes data identifiable and when de-identified data stops being PHI. In chapter 2 a sample marked de-identified has no names in it, but its ZIP codes, visit dates and ages are enough to point to one person in a town Rawlins's size."}]},

  {id:"hipaa",kind:"term",title:"HIPAA Privacy and Security Rules",kicker:"Privacy law",aliases:["HIPAA","Privacy Rule","Security Rule"],
   what:"The HIPAA Privacy Rule, at 45 CFR Part 164 Subpart E, sets when PHI in any form may be used or shared, and gives patients rights over their records. The Security Rule, Subpart C, covers electronic PHI only and requires a risk analysis plus administrative, physical and technical safeguards. Together they aim at keeping patient data confidential, accurate and available when care needs it.",
   levels:[{from:2,text:"Know which rule a question is about: Privacy covers all PHI and patient rights, Security covers electronic PHI and safeguards. In chapter 2 Ochoa reminds Maria that availability counts too: a chart nobody can open at 3 AM is a security failure."}]},

  {id:"minnec",kind:"term",title:"Minimum necessary",kicker:"Privacy law",aliases:["minimum necessary"],
   what:"The minimum necessary standard, at 45 CFR 164.502(b), says to use or share only the PHI a task actually needs. A billing clerk doesn't need the whole chart, and a request from outside gets only what its purpose calls for. It doesn't apply to sharing with another provider for treatment, so it doesn't stand between two clinicians caring for the same patient.",
   levels:[{from:2,text:"Questions test the exceptions, mainly treatment, and whether a request asks for more than its purpose needs. In chapter 2 the FBI asks for a sample of the stolen data to match the attackers' posts, and the question is how little of it that job really needs."}]},

  {id:"breach",kind:"term",title:"Breach notification",kicker:"Privacy law",aliases:["breach notification","HITECH"],
   what:"The HITECH Act added a rule, at 45 CFR 164.400 to 414, that makes covered entities tell people when their unsecured PHI is breached. Notice has to go out without unreasonable delay and no later than 60 days after the breach is discovered, meaning the day it was known or should have been. A breach of more than 500 people in one state also goes to local media, and any breach of 500 or more goes to HHS on the same clock.",
   levels:[{from:2,text:"Expect the 60 day clock, the 500 person threshold, and that a breach is presumed unless a risk assessment shows a low chance the data was compromised. In chapter 2 Joan needs facts from Maria to set her sixty days."}]},

  {id:"baa",kind:"term",title:"Business associate agreement (BAA)",kicker:"Privacy law",aliases:["business associate agreement","BAA","business associate"],
   what:"A business associate is a person or company that creates, stores or sends PHI for a covered entity, like a cloud host, a billing service or a shredding company. HIPAA requires a written business associate agreement first, under 45 CFR 164.504(e), saying how they'll protect the data and report problems. Another provider who's treating the patient isn't a business associate, so treatment doesn't need one.",
   levels:[{from:2,text:"Questions test who needs a BAA and who doesn't. In chapter 2 the Rawlins tech offers a personal file share to get a CT to the reading group, which puts the question of who's a business associate on the table."}]},

  {id:"part2",kind:"term",title:"42 CFR Part 2",kicker:"Privacy law",aliases:["42 CFR Part 2"],
   what:"42 CFR Part 2 is a federal rule that protects records from federally assisted substance use disorder treatment programs more tightly than HIPAA does. Sharing them generally takes the patient's written consent, and they can't be used against the patient in court without consent or a court order. A 2024 update lets one consent cover treatment, payment and operations, which makes the rule work more like HIPAA.",
   levels:[{from:2,text:"Know it's stricter than HIPAA, covers addiction treatment records, and travels with the record when it's shared. Chapter 2 sets it beside HIPAA among the rules deciding what can leave the islands and who can see it."}]},

  {id:"lds",kind:"term",title:"Limited data set",kicker:"Privacy law",aliases:["limited data set","data use agreement"],
   what:"A limited data set, under 45 CFR 164.514(e), is PHI with direct identifiers like names, addresses and record numbers removed, but dates, town and ZIP code kept. It's still PHI. It can be shared only for research, public health or health care operations, and only under a data use agreement that limits what the receiver does with it.",
   levels:[{from:2,text:"Expect a question that tells limited data sets apart from fully de-identified data. In chapter 2 Nate's sample for the FBI is labeled de-identified, but it keeps ZIP codes and visit dates, which is the shape of a limited data set, so it's still PHI."}]},

  {id:"infoblock",kind:"term",title:"Information blocking",kicker:"Privacy law",aliases:["information blocking","Cures Act"],
   what:"The 21st Century Cures Act bans information blocking: practices likely to get in the way of access to, exchange of, or use of electronic health information. It applies to providers, certified health IT developers, and health information networks and exchanges, under rules at 45 CFR Part 171. There are named exceptions, like preventing harm, privacy, security and infeasibility, so a good reason to hold data back has to fit one.",
   levels:[{from:2,text:"Know who the rule covers and that a delay or a fee can count as blocking if no exception fits. Chapter 2 is where the worry turns around, from data getting out to data not getting where it needs to go."}]},

// Security
  {id:"mfa",kind:"term",title:"Multifactor authentication (MFA)",kicker:"Security",aliases:["two-factor","two factor"],
   what:"Multifactor authentication makes you prove who you are with two or more different kinds of proof: something you know, like a password, something you have, like a phone, or something you are, like a fingerprint. A stolen password alone won't get anyone in. It's only as strong as the process for resetting it, so a help desk that resets it for a caller has to verify who that caller is.",
   levels:[{from:2,text:"Expect MFA for remote access, vendor access and admin accounts, and questions on proving identity before a reset. In chapter 2 it shows up in pharmacy rules, where the DEA requires two factor sign-in to e-prescribe controlled substances."}]},

  {id:"leastpriv",kind:"term",title:"Least privilege",kicker:"Security",aliases:["least privilege"],
   what:"Least privilege means every person and account gets only the access its job needs, for only as long as it needs it. Most of the time that's done through roles, so a nurse's login reaches the charts a nurse works with and nothing else. It shrinks what a stolen login or a careless click can reach.",
   levels:[{from:1,text:"Questions test role based access, vendor access limited by ticket and time, and pulling access when people leave or change jobs. On day one the account Nate finds signing in at all three Wyoming hospitals is mlvendor-wy, one vendor support login baked into every MedaLink server since 2014."}]},

  {id:"auditlog",kind:"term",title:"Audit log",kicker:"Security",aliases:["audit log","audit logs"],
   what:"An audit log is the system's record of who did what and when: who signed in, which charts they opened, what they changed. The HIPAA Security Rule requires audit controls at 45 CFR 164.312(b), and the logs have to be reviewed, not just kept. They only mean something if every person has their own login, because a shared account can't tell you who it was.",
   levels:[{from:2,text:"Expect questions on unique user IDs, regular log review, and keeping logs long enough to investigate. Chapter 2 lists audit logs among the Security Rule's technical safeguards, next to access controls and encryption."}]},

  {id:"btg",kind:"term",title:"Break the glass",kicker:"Security",aliases:["break-the-glass","break the glass"],
   what:"Break the glass lets a clinician open a chart outside their normal access in an emergency. The system asks for a reason, lets them in, and flags the access. Every use gets reviewed afterward, which is what keeps it from becoming an easy way around the rules.",
   levels:[{from:10,text:"The exam pairs it with unique logins and audit review as the safe answer to emergency access, never a shared account. In chapter 10 the break the glass screen asks why, and whoever is on the other end types one word: care."}]},

// Continuity and emergency management
  {id:"hics",kind:"term",title:"Incident command (HICS)",kicker:"Emergency management",aliases:["HICS","Hospital Incident Command System","incident command"],
   what:"The Hospital Incident Command System is how most US hospitals organize a disaster response, built on the same incident command model fire and police use. One incident commander runs it, with command staff like a public information officer, a safety officer and a liaison to outside agencies, and section chiefs for operations, planning, logistics and finance. During the emergency those roles replace the normal org chart, so everyone knows who decides what.",
   levels:[{from:1,text:"Expect questions on who owns a decision under HICS and how outside groups come in through command. On day one Nate's text sets it up: the COO is incident commander, Nate has cyber, Maria has clinical operations, Joan has privacy."}]},

  {id:"rtorpo",kind:"term",title:"RTO and RPO",kicker:"Continuity",aliases:["RTO","RPO","recovery time objective","recovery point objective"],
   what:"The recovery time objective, RTO, is the longest a system may be down before it has to be back. The recovery point objective, RPO, is the most data you can afford to lose, measured in time, like the last fifteen minutes. The business owners set both through a business impact analysis, and IT designs and pays for the backups and failover to meet them.",
   levels:[{from:7,text:"Know which is time and which is data, and that owners set the targets, not IT. In chapter 7 Tributary's exhibit gives clinical notifications a recovery point of zero, and its failover is back in thirty eight minutes against a sixty minute target."}]},

  {id:"failover",kind:"term",title:"Failover",kicker:"Continuity",aliases:["failover"],
   what:"Failover is switching a system over to a backup copy, often at another site, when the main one fails. It can be automatic or done by hand, and the goal is to keep the service running with as little gap and data loss as possible. A failover nobody has tested is a hope, not a plan, so hospitals test it and check that everything rode across, not just the main screen.",
   levels:[{from:7,text:"The exam tests failover against the recovery targets and the contract that promised them. In chapter 7 Tributary's failover comes back on time, but 212 notifications made in its queue at the first site never reach the second, seven of them critical results."}]},

  {id:"sites",kind:"term",title:"Hot, warm and cold sites",kicker:"Continuity",aliases:["hot site","warm site","cold site"],
   what:"These are three levels of backup data center. A hot site has equipment and current data and can take over in minutes to hours, a warm site has some equipment and needs data restored from backup, and a cold site is just space, power and network that takes days or weeks to bring up. Faster costs more, so each system gets the cheapest option that meets its recovery targets.",
   levels:[{from:8,text:"Expect to match a system's RTO and RPO to the cheapest design that meets both. Chapter 8's drill does exactly that, system by system, for Corvane, the lab, billing, the portal and the data warehouse."}]},

// Project and change
  {id:"change",kind:"term",title:"Change control",kicker:"Project and change",aliases:["change control","emergency change","change freeze"],
   what:"Change control is the process every change to a live system goes through: a request, a review of the risk, testing, approval by a change board, a way to back it out, and a check afterward. Before a big go-live there's often a freeze, when only urgent changes are allowed. Even then a safety fix can go in by the emergency path, which shortens the steps but keeps the approval, the back out plan and the review.",
   levels:[{from:4,text:"Questions test what an emergency change still needs and why a good reason doesn't skip the process. In chapter 4 the pharmacist finds MedaLink's old verify screen, never turned off since 2016, and turning it back on to get the scanners working is a change to a live system."}]},

  {id:"cutover",kind:"term",title:"Cutover",kicker:"Project and change",aliases:["cutover"],
   what:"Cutover is the stretch of hours when a hospital stops using the old system and starts using the new one. It runs from a step by step runbook: stop the old system, move and check the data, switch the interfaces, validate, and decide go or no go. There's usually a point after which going back costs more than pushing forward.",
   levels:[{from:6,text:"Expect questions on validating converted data, go and no go criteria, and the last point where rolling back is still safe. In chapter 6 the eight days to the early date only fit if the final mock goes, so Maria has to decide what that test was really protecting."}]},

  {id:"hypercare",kind:"term",title:"Hypercare",kicker:"Project and change",aliases:["hypercare"],
   what:"Hypercare is the period of extra support right after a go-live, usually a few weeks. The command center stays staffed, superusers and vendor experts are on the floors, and problems get triaged and fixed fast. It ends when issue counts and other measures say the system is stable, not on a date picked in advance.",
   levels:[{from:9,text:"The exam asks how to staff it, how to triage issues by patient risk, and when it can end. By the end of chapter 9 hypercare is one of nine projects on Kiran's page with Marcus's name on it, and Relay has one analyst."}]},

  {id:"uat",kind:"term",title:"User acceptance testing (UAT)",kicker:"Project and change",aliases:["user acceptance testing","UAT"],
   what:"User acceptance testing is the last test before a system goes live, done by the people who'll actually use it. They run their own real scenarios and decide whether it works for their jobs, and the owners sign off. It comes after the technical tests, like unit, integration and regression testing, which prove the build works but not that it fits the work.",
   levels:[{from:9,text:"Know the order of test types and who signs UAT: the users and owners, not IT. Chapter 9 lays out the whole family, from a quick smoke test to UAT, while cutover is running fifty one minutes behind."}]},

  {id:"superuser",kind:"term",title:"Superuser",kicker:"Project and change",aliases:["superuser","superusers"],
   what:"A superuser is a front line staff member, often a nurse, who gets extra training on a new system so they can help coworkers use it. They test workflows before go-live, help teach, and then work at the elbow on their units, answering questions in the moment. Clinicians tend to trust a peer on their own unit more than a trainer they've never met.",
   levels:[{from:1,text:"Expect questions on where superusers belong during go-live, which is supporting peers, not taking a patient load. Chapter 1 lists them with the other roles Maria has to know, with One Chart three weeks from going live."}]},

  {id:"benefits",kind:"term",title:"Benefits realization",kicker:"Project and change",aliases:["benefits realization"],
   what:"Benefits realization is checking, after a project goes live, whether it delivered what the business case promised. Each benefit gets a measure, a baseline taken before the change, an owner in the operation, and set review dates. Without it, nobody knows if the money bought what it was supposed to.",
   levels:[{from:6,text:"Know that the owner sits in the operation, not IT, and that the baseline has to be measured before go-live. In chapter 6 Kiran's table lists every risk and benefit of the ninth down the left, with owner, baseline, measure and check date across the top."}]},

  {id:"npv",kind:"term",title:"NPV and payback",kicker:"Project and change",aliases:["net present value","NPV","payback"],
   what:"Net present value adds up a project's future cash flows, shrinks each year's by a discount rate to account for the time value of money, and subtracts what it costs up front. If the result is above zero, the project earns more than that rate. Payback is simpler: how many years until the cash coming in covers what went out, though it ignores both timing and everything after.",
   levels:[{from:6,text:"Expect to compute both from a table, and to know NPV is the stronger test because it values time and the whole life of the project. In chapter 6 Glenn, the CFO, runs the numbers at an 8 percent discount rate."}]},

  {id:"adkar",kind:"term",title:"ADKAR",kicker:"Project and change",aliases:["ADKAR"],
   what:"ADKAR is a model for the people side of change, from the company Prosci. It names five things each person needs in order: awareness of why the change is happening, desire to take part, knowledge of how, the ability to do it in real work, and reinforcement so it sticks. If someone's stuck, you find the first step they're missing and work on that one.",
   levels:[{from:11,text:"Know the five steps in order, and that resistance is information about which step is missing. In chapter 11 Ochoa draws it as a staircase: a system goes live in one night, but people go live one at a time."}]}
];
})();
