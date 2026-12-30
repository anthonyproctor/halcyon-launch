// Two Minutes Dead (PMP): coasters off the wall of Tommy's bar. It's one job, one coaster, and you take it down when it's done. Shape and rules: badges.js header.
// The readiness target is courses.js target (75), never set here. Dean's the one talking.
// Spoilers: a chapter's coaster shows only its number until it's earned, and its line says nothing about a later chapter. Hidden ones show nothing.
// Milestone names show while they're still locked, so not one of them names anything that happens. tests/heist_badges.test.mjs holds the rules about who's named when.
// Every hidden pick is the best answer in its scene (tools/check_badges.mjs).
(window.HALCYON_BADGES=window.HALCYON_BADGES||{}).heist={
  form:"coaster",one:"coaster",shelf:"Your coasters",
  color:{paper:"#f6ead2",rim:"#8c2a40",ink:"#23305c",stain:"#a8743a"},
  readiness:{name:"Hand strength",explain:"At {target} you're getting about three out of four. PMI doesn't say what it takes to pass, so it isn't a promise. I'd still put money on you."},
  idCard:{title:"Your guest card",org:"The Solitaire",role:"ON THE CREW",back:"coasters"},
  items:[
    {id:"heist-ch01",name:"Two Minutes",line:"You did a very good job of being dead. And then your phone rang.",mark:"tub",rule:{type:"chapter",ch:1}},
    {id:"heist-ch02",name:"Four in the Morning",line:"You asked everybody on that roof the same question, and one of them went down saluting.",mark:"swan",rule:{type:"chapter",ch:2}},
    {id:"heist-ch03",name:"Forty Floors",line:"It was only a card. You came down forty floors with it, and you had the wrong shoe on.",mark:"heartcard",rule:{type:"chapter",ch:3}},
    {id:"heist-ch04",name:"The Pulse",line:"It was turkey. You took the blame, and you said it was the best one you ever had.",mark:"sandwich",rule:{type:"chapter",ch:4}},
    {id:"heist-ch05",name:"A Very Nice Bathroom",line:"Nineteen minutes, with Earl. And you turned out that light yourself.",mark:"tower",rule:{type:"chapter",ch:5}},
    {id:"heist-ch06",name:"Are You Having Fun?",line:"Blat, went the room. So you turned all the way around, nice and slow.",mark:"tuba",rule:{type:"chapter",ch:6}},
    {id:"heist-ch07",name:"The Last Chair",line:"Everybody who'd ever told her no was standing up. She was the only one sitting down.",mark:"chair",rule:{type:"chapter",ch:7}},
    {id:"heist-ch08",name:"The Wrong Funeral",line:"Fifty card players said yes, ma'am. And Kelly got her boat.",mark:"cherries",rule:{type:"chapter",ch:8}},
    {id:"heist-ch09",name:"So I Picked",line:"You knew all five seconds of it by heart. You'd never asked if there was any more.",mark:"cassette",rule:{type:"chapter",ch:9}},
    {id:"heist-ch10",name:"Eleven",line:"You took your thumb off the watch, and you looked at it.",mark:"stopwatch",rule:{type:"chapter",ch:10}},
    {id:"heist-ch11",name:"Somebody's Going to Try Something",line:"It's the cake. You knew it was the cake. You said it with a straight face anyway.",mark:"cake",rule:{type:"chapter",ch:11}},
    {id:"heist-ch12",name:"Midnight",line:"You had your coat on. This time, you went home.",mark:"coat",rule:{type:"chapter",ch:12}},
    {id:"heist-half",name:"Halfway Down the Wall",line:"That's six chapters, and half the wall. Set your drink on something else.",mark:"halfstack",rule:{type:"chapters",list:[1,2,3,4,5,6]}},
    {id:"heist-book",name:"Nothing Left on the Wall",line:"All twelve chapters. Every coaster's come down, and every one of them says done.",mark:"coasters",rule:{type:"book"}},
    {id:"heist-clean-run",name:"The Best Hands in Nevada",line:"Every call in one chapter was the best one, on the first try. You listened before you touched anything.",mark:"safe",rule:{type:"clean"}},
    {id:"heist-quiz",name:"Read It Twice",line:"A chapter quiz at 70 or better. Go back and look at the ones you missed. They'll be back, in a different hat.",mark:"quizcards",rule:{type:"quiz",min:70}},
    {id:"heist-practice-pass",name:"The Dry Run",line:"A whole practice exam at 70 or better. Nobody got hurt, and now you know how long it takes.",mark:"clipboard",rule:{type:"exam",min:70}},
    {id:"heist-final",name:"Get It in Writing",line:"You passed the final. It's signed, and it's got the date on it. A handshake doesn't count.",mark:"signed",rule:{type:"final"}},
    {id:"heist-ready",name:"A Strong Hand",line:"Your hand strength is 75 or better. I'd bet on you, and I'm particular. Go book the real one.",mark:"chip",rule:{type:"readiness"}},
    {id:"heist-streak-3",name:"Three of a Kind",line:"Three days in a row. Two big ones beat two little ones, and three the same beats all of that.",mark:"threes",rule:{type:"streak",days:3}},
    {id:"heist-streak-7",name:"The Band's Still Playing",line:"Seven days running. They've been at it since Wednesday, too, and somebody ought to feed them.",mark:"moonglass",rule:{type:"streak",days:7}},
    {id:"heist-stop",hidden:true,name:"Say It, Then",line:"You said stop, so you'd both know what it sounds like. You've never been so sorry you said a word.",mark:"halt",rule:{type:"pick",ch:1,scene:"f1s3",opt:3}},
    {id:"heist-shrimp",hidden:true,name:"Four Up Each Arm",line:"Eight shrimp cocktails, and you didn't drop one. You fed him first, and you asked him after.",mark:"shrimp",rule:{type:"pick",ch:2,scene:"f2s9",opt:1}},
    {id:"heist-newlyweds",hidden:true,name:"The Honeymoon Suite",line:"You kicked the door open, and you sang. There was rice in your ears.",mark:"rice",rule:{type:"pick",ch:4,scene:"f4s12",opt:2}},
    {id:"heist-gloves",hidden:true,name:"I'll Get the Gloves",line:"You called it a night, and nobody argued. Then somebody looked at his hands.",mark:"gloves",rule:{type:"pick",ch:5,scene:"f5s11",opt:1}},
    {id:"heist-iknow",hidden:true,name:"I Know",line:"You told her before she had to ask. She'd known for six minutes.",mark:"confess",rule:{type:"pick",ch:6,scene:"f6s11",opt:3}},
    {id:"heist-getthedoor",hidden:true,name:"Could You Get the Door?",line:"You couldn't talk, so you asked. He took off his hat, and he held it for you.",mark:"holddoor",rule:{type:"pick",ch:8,scene:"f8s10",opt:2}},
    {id:"heist-letsparty",hidden:true,name:"That's His Teeth",line:"White, no windows, and nothing written on it. You went out there in your socks and read him the paper.",mark:"clown",rule:{type:"pick",ch:9,scene:"f9s12",opt:3}},
    {id:"heist-saidright",hidden:true,name:"Hold the Horse",line:"You didn't guess. You called her up, and you asked her what she'd like.",mark:"nametag",rule:{type:"pick",ch:11,scene:"f11s5",opt:1}},
    {id:"heist-mouthshut",hidden:true,name:"Mouth Shut",line:"You stood there, and you let him do the whole thing himself. You've got the marks to prove it.",mark:"zipped",rule:{type:"pick",ch:12,scene:"f12s6",opt:3}}
  ]
};
