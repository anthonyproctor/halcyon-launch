// No Match (CPHIMS; was One Chart until the 2026-12-21 rebuild): competency sign offs. Copy from halcyon-writer's badges proposal
// (2026-10-13), approved by Anthony 2026-10-13 (the shared chapter pattern until the book is finished). Shape and rules: badges.js header.
// Chapter badges take each published chapter's title (chapter 1 is "Transfer"); the rest read "Chapter N" until they're written.
// 2026-12-21, No Match rebuild (Declan Briggs): lines that named the old cast lost those words, and the three old story hidden picks went
// pending, so none is shown or earned until new picks are written for the new chapters.
(window.HALCYON_BADGES=window.HALCYON_BADGES||{}).cphims={
  form:"signoff",one:"sign off",shelf:"Competency sign offs",
  color:{paper:"#f2f8f8",rim:"#7fb1b5",ink:"#1d6a72"},
  readiness:{name:"Survey ready",explain:"At {target} you're ready for them to walk in unannounced."},
  // Phase 2 draws this: a Highline Health Exchange ID with a badge buddy card that shows the readiness number
  idCard:{title:"Highline badge",org:"Highline Health Exchange",role:"IDENTITY TEAM",credential:"HIE",buddy:"readiness",back:"competency checklist"},
  chapters:{prefix:"cphims-ch",line:"Signed off. Chapter {n} is initialed.",mark:"num"},
  items:[
    {id:"cphims-book",name:"Independent",line:"Twelve lines, all initialed. Validated, independent.",mark:"tick",rule:{type:"book"}},
    {id:"cphims-clean-run",name:"No Variance",line:"Every call in this chapter was the safe one. Nothing to write up.",mark:"sheet",rule:{type:"clean"}},
    {id:"cphims-practice-pass",name:"Mock Survey",line:"You passed a full mock survey. The real one won't be a surprise.",mark:"checklist",rule:{type:"exam",min:70}},
    {id:"cphims-ready",name:"Ready for the Surveyor",line:"Survey ready reads 75 or better. Let them walk in.",mark:"door",rule:{type:"readiness"}},
    {id:"cphims-streak-3",name:"Three Twelves",line:"Three days in a row. Most nurses call that a week.",mark:"grid",rule:{type:"streak",days:3}},
    {id:"cphims-streak-7",name:"Seven On",line:"Seven days running.",mark:"calendar",rule:{type:"streak",days:7}},
    {id:"cphims-kid",hidden:true,pending:true,name:"Kid",line:"You let Bev answer, then owned the gap yourself.",mark:"clipboard",rule:{type:"pick",ch:2,scene:"f2s1",opt:1},
     plan:"Old story (Islands). Pending since the No Match rebuild of 2026-12-21, until the new ch2 is written and gets its own pick."},
    {id:"cphims-called-irene",hidden:true,pending:true,name:"Called Irene",line:"Four years, and you made the call.",mark:"cups",rule:{type:"pick",ch:8,scene:"f8s1"},
     plan:"Old story (Islands). Pending since the No Match rebuild of 2026-12-21, until the new ch8 is written."},
    {id:"cphims-page-two",hidden:true,pending:true,name:"Page Two",line:"You told Lucia all of it, the missing page and the luck.",mark:"sheet",rule:{type:"pick",ch:11,scene:"f11s8"},
     plan:"Old story (Islands). Pending since the No Match rebuild of 2026-12-21, until the new ch11 is written."}
  ]
};
