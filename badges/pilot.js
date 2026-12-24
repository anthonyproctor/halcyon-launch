// Payload (Private Pilot): logbook endorsements. Shape and rules: badges.js header. In world and decorative: never laid out like a real FAA
// endorsement, no regulation numbers. The readiness target is courses.js target (80), never set here.
// 2026-12-24: rewritten for the finished book. The old story's badges are gone: seven hidden ones sit on Callum's real calls now, and none are pending.
// Chapter, milestone and streak ids haven't changed, so anything already earned stays earned.
// Spoilers: a chapter badge shows only its number until it's earned, and its line says nothing about a later chapter. Hidden badges show nothing.
// Milestone names show while they're still locked, so they don't name anything that happens. The instructor isn't named in them either.
// Scene ids and options are checked by tools/check_badges.mjs, and every hidden pick is the best answer in its scene.
(window.HALCYON_BADGES=window.HALCYON_BADGES||{}).pilot={
  form:"endorsement",one:"endorsement",shelf:"Logbook endorsements",
  color:{paper:"#f2ead6",rim:"#b9a57e",ink:"#24508f"},
  readiness:{name:"Written ready",explain:"The real test passes at 70. Get this to {target} and you've got some room. This isn't an FAA endorsement. You still need one from an authorized instructor before you test."},
  // the reader's own logbook, N4791E beside the first entry, TOTAL TIME = listening hours
  idCard:{title:"Your logbook",tail:"N4791E",total:"listening hours",back:"Remarks"},
  items:[
    {id:"pilot-ch01",name:"Control Route",line:"First line in the book. 0.8 hours, and her signature after it, small and square.",mark:"headset",rule:{type:"chapter",ch:1}},
    {id:"pilot-ch02",name:"Pressure",line:"You packed a wound on a hangar floor, and later on you read the ice.",mark:"gauge",rule:{type:"chapter",ch:2}},
    {id:"pilot-ch03",name:"Right Seat",line:"Weather, read in Zulu. Somebody on a ridge was reading you.",mark:"telescope",rule:{type:"chapter",ch:3}},
    {id:"pilot-ch04",name:"Bravo",line:"A dead radio, a snowstorm, and one steady green light.",mark:"board",rule:{type:"chapter",ch:4}},
    {id:"pilot-ch05",name:"Probe",line:"You wrote your own limits on a card and taped it where you'd have to move it.",mark:"sheet",rule:{type:"chapter",ch:5}},
    {id:"pilot-ch06",name:"First Solo",line:"Three laps with nobody in the other seat. The shirt tail's on the wall.",mark:"runways",rule:{type:"chapter",ch:6}},
    {id:"pilot-ch07",name:"The Pass",line:"She said my airplane. You know what you're supposed to say back.",mark:"arc",rule:{type:"chapter",ch:7}},
    {id:"pilot-ch08",name:"Walkout",line:"You counted her breaths, and after that you counted steps.",mark:"path",rule:{type:"chapter",ch:8}},
    {id:"pilot-ch09",name:"Owned",line:"You fixed one line in your logbook. The other ones are still in there.",mark:"pen",rule:{type:"chapter",ch:9}},
    {id:"pilot-ch10",name:"Ghost Route",line:"You planned it on paper, flew it lit, and there was a phone ringing in the back seat.",mark:"dial",rule:{type:"chapter",ch:10}},
    {id:"pilot-ch11",name:"Checkride",line:"It weighed nothing, and you held it with both hands. You clicked that box too.",mark:"cert",rule:{type:"chapter",ch:11}},
    {id:"pilot-ch12",name:"Payload",line:"You counted to nine, and you stopped. Go back and read page one again.",mark:"bag",rule:{type:"chapter",ch:12}},
    {id:"pilot-book",name:"The Remarks Column",line:"Every chapter, first page to last. There's a wide column at the end of the line for what you want to say about it.",mark:"logline",rule:{type:"book"}},
    {id:"pilot-clean-run",name:"No Squawks",line:"Every call in this chapter was the safe one. Nothing for Marisol to write down.",mark:"checklist",rule:{type:"clean"}},
    {id:"pilot-practice-pass",name:"Practice Written",line:"A full practice test at 70 or better. Look up the ones you missed before you do anything else.",mark:"clipboard",rule:{type:"exam",min:70}},
    {id:"pilot-ready",name:"Signed Off for the Written",line:"Written ready reads 80 or better. Go book it. The real endorsement still comes from your instructor.",mark:"stamp",rule:{type:"readiness"}},
    {id:"pilot-streak-3",name:"Current",line:"Three days in a row. Pilots call that staying current.",mark:"cards",rule:{type:"streak",days:3}},
    {id:"pilot-streak-7",name:"Seven Clicks",line:"Seven days running. That's how many it takes to turn the lights all the way up.",mark:"clock",rule:{type:"streak",days:7}},
    {id:"pilot-anything",hidden:true,name:"I Ask Everybody",line:"She asked, and you told her about the alarm and the woman in the snow. So she kept it short.",mark:"clipboard",rule:{type:"pick",ch:1,scene:"f1s2",opt:0}},
    {id:"pilot-goodcall",hidden:true,name:"Good Call",line:"Lesson terminated by student. She wrote it in green.",mark:"pen",rule:{type:"pick",ch:5,scene:"f5s3",opt:2}},
    {id:"pilot-rightdoor",hidden:true,name:"The Right Door",line:"It banged the whole way around, and you left it alone and flew.",mark:"door",rule:{type:"pick",ch:6,scene:"f6s10",opt:2}},
    {id:"pilot-readback",hidden:true,name:"Read Back",line:"You told her all of it, while she could still hear you.",mark:"headset",rule:{type:"pick",ch:8,scene:"f8s7",opt:2}},
    {id:"pilot-tapit",hidden:true,name:"Tap It",line:"One new bulb out of the coffee can. Steady red.",mark:"keys",rule:{type:"pick",ch:9,scene:"f9s7",opt:2}},
    {id:"pilot-awayfirst",hidden:true,name:"Away First",line:"You saw the ring and turned, and you did the arithmetic after.",mark:"orbit",rule:{type:"pick",ch:10,scene:"f10s7",opt:3}},
    {id:"pilot-propeller",hidden:true,name:"You Had a Propeller",line:"She had the shot. You pulled the red knob anyway.",mark:"valve",rule:{type:"pick",ch:11,scene:"f11s3",opt:0}}
  ]
};
