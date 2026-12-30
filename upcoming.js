// "Coming next" page (#upcoming): what readers can look forward to. Reader facing and spoiler free:
// premise, setting, people, the exam in plain words, and status. No endings, twists, flag names, or production notes.
// engine.js renders it (renderUpcoming). Courses already in courses.js are linked by id, and their chapter counts
// come from the registry, so this file doesn't need editing when a chapter goes live.
window.HALCYON_UPCOMING={
  intro:"What's on the desk right now. We don't give away endings here, so read every word.",

  featured:{
    course:"cisa", title:"Exception Noted", kicker:"Book one of a new cyber thriller series", status:"In production",
    soon:"Chapter 1 coming", cover:{line:"Book one", place:"Denver", exam:"CISA"},
    paras:[
      "Nico Vaughn is 28, a housekeeper's son from Aspen, and the IT auditor at Meridian Clearing, a Denver company that pays forty eight thousand merchants every night.",
      "At 4:31 on a Friday morning in March he's the only auditor on the floor when the wall of screens goes red, one tile at a time. A man in a vendor fleece walks away from a console that's still signed in, and Nico chases him down nine flights of stairs.",
      "By Tuesday the chairman's 300 million dollar insurance claim leans on backups Nico signed off in January. And one page of it shows his best friend's examiner login, signed in at 3:12 that morning, from his own floor."
    ],
    facts:[
      ["Where","Denver and Aspen, and the real places in them."],
      ["You play","Nico Vaughn, 28, IT auditor."],
      ["Your teacher","Harper Delaney, a federal IT examiner and his best friend, through the voice memos she recorded for him."],
      ["Around him","Sienna, who runs the vendor's night desk. His boss, Leonard. Meridian's CFO and CIO. Harper's father, Conrad, in Aspen. An FBI agent on the cyber squad."],
      ["What you'll learn","The CISA exam from ISACA. How IT audits work, start to finish, plus IT governance, building and changing systems, keeping them running, and protecting information."]
    ]
  },

  series:{
    title:"A new cyber thriller series",
    intro:"Each book is one certification. Nico Vaughn leads the series, and book one starts in Denver. The later books are being planned now.",
    books:[
      {n:1,place:"Denver",exam:"CISA",line:"A payments company goes dark, and the auditor on the floor finds his own initials in the claim.",status:"In production"}
    ]
  },

  rewrite:{ // off the page while its book is retired (courses.js)
    course:"pmp", title:"The Halcyon Launch", kicker:"The new edition, from the ground up", status:"New edition live", soon:"New chapters on the way", ofPlanned:true,
    cover:{line:"2061", place:"Ares Station, Mars", exam:"PMP"},
    paras:[
      "It's 2061, and the oxygen plant on Ares Station is failing. That's 212 people on Mars. Earth has one rescue ship, the Halcyon, and one launch window, a bit over two years out. Miss it and the next one's too late.",
      "Sam Okafor used to be an Air Force crew chief. For nineteen years he's kept an aerospace plant east of Denver running. He's never run a project. Now he's got this one.",
      "His daughter Ada is one of the 212. She's 24. Her messages take up to twenty two minutes to get home, and his take just as long to get back.",
      "Ruth Calder ran flights once, and lost one. She teaches Sam out of her old console log, page by page."
    ],
    facts:[
      ["You play","Sam Okafor. He's never run a project."],
      ["Your teacher","Ruth Calder, through her console log."],
      ["What you'll learn","The PMI PMP exam: leading people, running the work, and keeping a project tied to what it's for, with predictive, agile, and hybrid ways of working."]
    ]
  },

  shelf:{
    title:"Books you can start today",
    intro:"Each one shows how many chapters are out, and what's still being made.",
    written:["salvage"], // every chapter is out to read and the audiobook is still being recorded, or hasn't been started (textOnly): the pill says Fully written
    done:[], // every chapter is out and recorded: the pill says Finished, and the line is the book's shelfNote (courses.js)
    ids:["salvage","cphims","lsat","asep","gh300"] // cphims: rebuilt as No Match, 2026-12-21
  },

  finale:{
    course:"pilot", title:"Payload", status:"Fully written", cover:{line:"Eagle", place:"Eagle, Colorado", exam:"Private pilot"}, // a title card until the book has its own art
    paras:[
      "Callum Brody is a big mountain skier still paying for the fall in Alaska that nearly ended his career. He takes his first flying lesson at Eagle, and that night, asleep in his truck by the airport fence, he watches a stranger read his name off the door.",
      "All 12 chapters are out to read now. The audiobook is on the way."
    ]
  }
};
