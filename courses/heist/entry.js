// Two Minutes Dead's entry, the same one as at the end of courses.js but with no status: change both. Now that the book is in courses.js this file does nothing (it checks first).
// scripts names only the chapters that are finished, so a chapter still being written never reaches a reader.
(function(){const W=window,by=id=>W.HALCYON_COURSES.find(c=>c.id===id),s=by("salvage");if(by("heist"))return;
W.HALCYON_COURSES.splice(W.HALCYON_COURSES.indexOf(s)+1,0,{id:"heist",textOnly:true,base:100000,root:"courses/heist/",title:"PMP",full_title:"Two Minutes Dead",exam:s.exam,certBody:"PMI",marks:s.marks,independence:s.independence,logFoot:s.logFoot,hero:"Dean",examWeights:s.examWeights,target:s.target,taskDomain:s.taskDomain,testCenterOnly:s.testCenterOnly,
  story:"Dean Cade gets out of prison, and by three o'clock a very happy man on the phone has his little brother and a casino for him to rob.",
  about:["Three years ago, Dean Cade robbed the Solitaire with his best friend Tommy and Tommy's sister Mia. He died that night, for two minutes, on a bathroom floor. They got him back. They didn't get Tommy.",
   "He got out of prison this morning, and at three o'clock his phone rang. A very happy man has his little brother. On New Year's Eve there's going to be eleven million dollars in one room at the Solitaire, for one hour, and Dean's going to steal it for him.",
   "He's got thirty days, and he needs four people. The first one's Mia, the best safecracker in Nevada. She thinks he kept the money from the last job. He thought she did."],
  planned:12,fullName:"Full Course",fullHours:s.fullHours,mentor:"Dean",mentorFull:"Dean Cade",mentorRole:"Dean Cade, on the next stool, with a pen",lessonName:"Bar Napkins",options:4,scenes:12,levels:false,flags:[],
  stateTitle:"How the job's going",meters:[["trust","The crew's trust"],["conf","Confidence in you"],["health","Ready for the job"]],mockShort:s.mockShort,
  speakers:["Dean","Mia","Gabe","Sunshine","Jesse","Junior","Widow","Guard","Dancer","Price","Nash","Senator","Bartender","Bandleader","Kelly","Priest","Clerk","Walt","Howie","Demolition","Officer","Mother","Nightclerk","Vanman","Dispatcher","Groom"],
  scripts:["meta.js","cast.js","full/ch01.js","full/ch02.js","full/ch03.js","full/ch04.js","full/ch05.js","full/ch06.js","full/ch07.js","full/ch08.js","full/ch09.js","full/ch10.js","full/ch11.js","full/ch12.js"]})})();
