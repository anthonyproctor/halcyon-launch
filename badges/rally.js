// Caution Three (AFOQT): the stamps a marshal puts on your slip at a checkpoint. Shape and rules: badges.js header. The readiness target is courses.js target (75).
// Spoilers: badges show before they're earned, so nothing here gives away anything past chapter 1. A chapter's line is about what it teaches, never what happens in it.
// Hidden stamps show nothing until they're earned, and they still only name the question. Every hidden pick is the best answer in its scene (tools/check_badges.mjs).
(window.HALCYON_BADGES=window.HALCYON_BADGES||{}).rally={
  form:"qastamp",one:"stamp",shelf:"Checkpoint stamps",
  color:{paper:"#f7efdd",rim:"#c9b38a",ink:"#9a3f22"},
  readiness:{name:"Test ready",explain:"At {target} you're getting about three out of four, across all the parts. That's a good day to go sit for it."},
  idCard:{title:"Your race card",org:"The Azimuth",role:"NAVIGATOR",back:"Stamps"},
  items:[
    {id:"rally-ch01",name:"Caution Two",line:"Across, then down, and you said the minus out loud. The marshal had to put down his radio to stamp you.",mark:"pen",rule:{type:"chapter",ch:1}},
    {id:"rally-ch02",name:"The Dial",line:"Two dials, four airplanes, and only one of them's yours. You know which way is up.",mark:"dial",rule:{type:"chapter",ch:2}},
    {id:"rally-ch03",name:"One Tent",line:"You know what the word means. You also know what goes with what.",mark:"quote",rule:{type:"chapter",ch:3}},
    {id:"rally-ch04",name:"Somebody Else's Hand",line:"You got x all by itself. It likes it there.",mark:"sheet",rule:{type:"chapter",ch:4}},
    {id:"rally-ch05",name:"Clear",line:"Gas, money, miles and time, and you wrote the units next to every one.",mark:"checklist",rule:{type:"chapter",ch:5}},
    {id:"rally-ch06",name:"The Good Day",line:"You can say what holds an airplane up. It isn't luck.",mark:"arc",rule:{type:"chapter",ch:6}},
    {id:"rally-ch07",name:"No Brakes",line:"You read what it said. Most people read what they figured it'd say.",mark:"clipboard",rule:{type:"chapter",ch:7}},
    {id:"rally-ch08",name:"Trust the Print",line:"You worked it out twice and got the same thing both times. That's all careful is.",mark:"grid",rule:{type:"chapter",ch:8}},
    {id:"rally-ch09",name:"Nothing",line:"You counted the blocks. Then you counted the ones you can't see.",mark:"stack",rule:{type:"chapter",ch:9}},
    {id:"rally-ch10",name:"The Runway",line:"Red sign, white letters, and you stopped. You could find the runway in the dark, too, by the colors.",mark:"runways",rule:{type:"chapter",ch:10}},
    {id:"rally-ch11",name:"Mass Start",line:"Levers, sparks and the moon. You can say why, and that's the whole subject.",mark:"bolt",rule:{type:"chapter",ch:11}},
    {id:"rally-ch12",name:"Caution Three",line:"The last page in the book, and it's got your ink on it.",mark:"star",rule:{type:"chapter",ch:12}},
    {id:"rally-book",name:"All in Ink",line:"Every chapter, first box to last. There isn't any pencil left in it.",mark:"logline",rule:{type:"book"}},
    {id:"rally-clean-run",name:"No Detours",line:"Every call in one chapter was the best one, the first time. There's no red on that page.",mark:"path",rule:{type:"clean"}},
    {id:"rally-practice-pass",name:"With the Clock Running",line:"A practice test at 70 or better, on the clock. Look at the ones you missed before you go eat.",mark:"clock",rule:{type:"exam",min:70}},
    {id:"rally-ready",name:"Eleven Lamps",line:"Test ready reads 75 or better. The lamps are on. Go book the real one.",mark:"console",rule:{type:"readiness"}},
    {id:"rally-streak-3",name:"Three Dots",line:"Three days in a row. One dot for each.",mark:"cards",rule:{type:"streak",days:3}},
    {id:"rally-streak-7",name:"Good as Used",line:"Seven days running. You're a little dusty, and you point forward, more or less.",mark:"ribbon",rule:{type:"streak",days:7}},
    {id:"rally-notabike",hidden:true,name:"Not a Bike",line:"Three hours and twelve minutes. You read the right column, with somebody yelling the wrong one at you.",mark:"clock",rule:{type:"pick",ch:1,scene:"f1s6",opt:3}},
    {id:"rally-soap",hidden:true,name:"Double or Nothing",line:"Ninety. She owes you a soap. It has to be a hotel soap, in the paper.",mark:"tag",rule:{type:"pick",ch:1,scene:"f1s12",opt:2}},
    {id:"rally-level",hidden:true,name:"Everybody Thinks They're Level",line:"You looked at the dial first.",mark:"gauge",rule:{type:"pick",ch:2,scene:"f2s1",opt:2}},
    {id:"rally-link",hidden:true,name:"Missing Link",line:"Page is to book as link is to chain. It was the easy one, and you still read it twice.",mark:"relay",rule:{type:"pick",ch:3,scene:"f3s9",opt:3}},
    {id:"rally-shadow",hidden:true,name:"Long Shadow",line:"2.4 meters. All it took was a triangle.",mark:"moons",rule:{type:"pick",ch:5,scene:"f5s7",opt:3}},
    {id:"rally-believe",hidden:true,name:"Second Opinion",line:"Your stomach said one thing and the dial said another. You went with the one that has numbers on it.",mark:"dial",rule:{type:"pick",ch:7,scene:"f7s8",opt:2}},
    {id:"rally-wind",hidden:true,name:"Into the Wind",line:"You checked which way it was blowing first. That's most of it.",mark:"waves",rule:{type:"pick",ch:10,scene:"f10s2",opt:0}},
    {id:"rally-reckoning",hidden:true,name:"Dead Reckoning",line:"Heading, speed and a clock. It's an old trick, and it still works.",mark:"orbit",rule:{type:"pick",ch:11,scene:"f11s5",opt:3}},
    {id:"rally-leftsix",hidden:true,name:"Left Six",line:"It felt straight. You looked, and you said left six anyway.",mark:"headset",rule:{type:"pick",ch:12,scene:"f12s2",opt:3}}
  ]
};
