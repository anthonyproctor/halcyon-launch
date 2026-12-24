// No Cure, No Pay (PMP): tide marks. Shape and rules: badges.js header. Its own ids (salvage-), so nothing here touches the first PMP book's patches.
// 2026-12-24: finished book, so one mark a chapter with its own line, two listening streaks, and hidden marks on seven of Tamsin's calls.
// Chapter ids are the ones the shared pattern used to make (salvage-ch01), so anything already earned stays earned.
// Spoilers: a chapter mark shows only its number until it's earned, and its line says nothing about a later chapter. Hidden marks show nothing.
// Milestone names show while they're still locked, so they don't name anything that happens. Scene ids and options are checked by tools/check_badges.mjs.
(window.HALCYON_BADGES=window.HALCYON_BADGES||{}).salvage={
  form:"signoff",one:"tide mark",shelf:"Tide marks",
  color:{paper:"#eef3f1",rim:"#c8713a",ink:"#1c4450"},
  readiness:{name:"Float check",explain:"At {target} you're answering the way the real exam wants, most of the time."},
  idCard:{title:"Salvage crew pass",org:"The Halcyon salvage",role:"SALVAGE CREW",back:"tide book"},
  items:[
    {id:"salvage-ch01",name:"The Anvil",line:"You counted fifty four tides with her. Then a light came on.",mark:"waves",rule:{type:"chapter",ch:1}},
    {id:"salvage-ch02",name:"Air",line:"Six coat hooks, and you know how many were dry.",mark:"bubble",rule:{type:"chapter",ch:2}},
    {id:"salvage-ch03",name:"What She's Worth",line:"It was a hole shaped like a pear, and she came out of it.",mark:"chart",rule:{type:"chapter",ch:3}},
    {id:"salvage-ch04",name:"The Door",line:"Ninety seconds, and she had to pick a side of it.",mark:"door",rule:{type:"chapter",ch:4}},
    {id:"salvage-ch05",name:"Slack Water",line:"You got ninety tons out, and you kept it to three jobs at once.",mark:"burndown",rule:{type:"chapter",ch:5}},
    {id:"salvage-ch06",name:"The List of Nine",line:"The two of them finally said it, down there, on one bottle of air.",mark:"sheet",rule:{type:"chapter",ch:6}},
    {id:"salvage-ch07",name:"Four Degrees",line:"One boat gone, and one boat swapped, and she moved.",mark:"gauge",rule:{type:"chapter",ch:7}},
    {id:"salvage-ch08",name:"The Wire",line:"He counted to thirty eight. Everybody got up the ladder.",mark:"rope",rule:{type:"chapter",ch:8}},
    {id:"salvage-ch09",name:"What It Costs",line:"Una had the only key, and she put it down.",mark:"keys",rule:{type:"chapter",ch:9}},
    {id:"salvage-ch10",name:"Upright",line:"Somebody stood a bottle on the hatch, and it stayed where it was.",mark:"arc",rule:{type:"chapter",ch:10}},
    {id:"salvage-ch11",name:"The Order",line:"It's all in the book, with the time on it and her name.",mark:"tag",rule:{type:"chapter",ch:11}},
    {id:"salvage-ch12",name:"Low Tide",line:"The slates went back to the school. Robbie counted them.",mark:"logline",rule:{type:"chapter",ch:12}},
    {id:"salvage-book",name:"The Whole Tide Book",line:"Every page written up, front and back.",mark:"ring",rule:{type:"book"}},
    {id:"salvage-clean-run",name:"Nothing Dropped",line:"Every call in this chapter held.",mark:"tickbar",rule:{type:"clean"}},
    {id:"salvage-practice-pass",name:"Trial Lift",line:"A whole practice exam, and she came up above the line.",mark:"checklist",rule:{type:"exam",min:70}},
    {id:"salvage-ready",name:"Ready to Float",line:"Float check reads 75 or better. Book the real one.",mark:"dial",rule:{type:"readiness"}},
    {id:"salvage-streak-3",name:"Ninety Seconds",line:"Three days running. What's done, what's next, what's stuck.",mark:"cards",rule:{type:"streak",days:3}},
    {id:"salvage-streak-7",name:"Springs to Neaps",line:"You've listened every day for a week. That's how long it takes the big tides to turn into small ones.",mark:"clock",rule:{type:"streak",days:7}},
    {id:"salvage-fifties",hidden:true,name:"Eighty Fifties",line:"You counted it back on to his knee, and you wrote it in the log.",mark:"sheet",rule:{type:"pick",ch:1,scene:"f1s10",opt:1}},
    {id:"salvage-hat",hidden:true,name:"The Little Hat",line:"She put the hat back on her name, and after that you kept it short.",mark:"pen",rule:{type:"pick",ch:2,scene:"f2s4",opt:1}},
    {id:"salvage-leftfoot",hidden:true,name:"Left Foot",line:"You used a few seconds you hadn't got, to be sure he knew the way.",mark:"door",rule:{type:"pick",ch:4,scene:"f4s11",opt:1}},
    {id:"salvage-threes",hidden:true,name:"Eyes Shut, Fingers Up",line:"You asked the low ones why, and then you put it right.",mark:"crew",rule:{type:"pick",ch:8,scene:"f8s7",opt:0}},
    {id:"salvage-hands",hidden:true,name:"Nothing in Your Hands",line:"You went with nothing to ask for.",mark:"tag",rule:{type:"pick",ch:9,scene:"f9s2",opt:0}},
    {id:"salvage-sigh",hidden:true,name:"Don't Sigh",line:"Somebody new had to say stop, and you made it easy.",mark:"bubble",rule:{type:"pick",ch:10,scene:"f10s9",opt:1}},
    {id:"salvage-inch",hidden:true,name:"A Line Each",line:"They all wrote one, and nobody touched anybody else's.",mark:"logline",rule:{type:"pick",ch:12,scene:"f12s12",opt:2}}
  ]
};
