// No Cure, No Pay (PMP): tide marks. Shape and rules: badges.js header. Its own ids (salvage-), so nothing here touches the first PMP book's patches.
// Shared chapter pattern until the book is finished: chapter marks take each published chapter's title, the rest read "Chapter N".
// Streak marks count listening days, so they wait for the first recording: nobody can earn one from a text only book.
// Hidden marks get wired when their scenes exist.
(window.HALCYON_BADGES=window.HALCYON_BADGES||{}).salvage={
  form:"signoff",one:"tide mark",shelf:"Tide marks",
  color:{paper:"#eef3f1",rim:"#c8713a",ink:"#1c4450"},
  readiness:{name:"Float check",explain:"At {target} you're answering the way the real exam wants, most of the time."},
  idCard:{title:"Salvage crew pass",org:"The Halcyon salvage",role:"SALVAGE CREW",back:"tide book"},
  chapters:{prefix:"salvage-ch",line:"Written up. Chapter {n} is in the tide book.",mark:"num"},
  items:[
    {id:"salvage-book",name:"The Whole Tide Book",line:"Every page written up, front and back.",mark:"ring",rule:{type:"book"}},
    {id:"salvage-clean-run",name:"Nothing Dropped",line:"Every call in this chapter held.",mark:"tickbar",rule:{type:"clean"}},
    {id:"salvage-practice-pass",name:"Trial Lift",line:"A whole practice exam, and she came up above the line.",mark:"checklist",rule:{type:"exam",min:70}},
    {id:"salvage-ready",name:"Ready to Float",line:"Float check reads 75 or better. Book the real one.",mark:"dial",rule:{type:"readiness"}}
  ]
};
