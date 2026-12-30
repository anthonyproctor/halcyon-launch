(function(){
"use strict";
/* sw.js refreshes the saved files one at a time, so on a weak signal this file can run beside an older index.html that has no tag for
   qtypes.js. Then load it and this file again, in order, before the scripts that follow. If it can't be had, single answer questions still work. */
if(!window.HalcyonQ){
  if(document.readyState==="loading"&&!window.HALCYON_QT_ASKED){window.HALCYON_QT_ASKED=1;document.write('<script src="qtypes.js"><\/script><script src="engine.js"><\/script>');return}
  window.HalcyonQ={kind:()=>"",done:(q,v)=>typeof v==="number"&&v>=0,right:(q,v)=>v===q.a,prune:a=>a||{},askHTML:()=>""};
}
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* PMP Full Course = The Halcyon Launch v2 (2026-10-11), read in place: chapters from full/v2/ (full/v2/preview.js lists them), art, portraits, and audio from art/v2/, cast/v2/, audio/v2/.
   At the later file move (full/v2/README.md) these paths go back to full/, art/, cast/, audio/ and V2 becomes the identity. */
const SP="halcyon.";
const PMP2=()=>!!(COURSE&&COURSE.id==="pmp");
const V2=p=>PMP2()&&!/^(art|cast|audio)\/v2\//.test(p)?p.replace(/^(art|cast|audio)\//,"$1/v2/"):p;
const NOAUD=()=>PMP2()?!(window.HALCYON_V2||{}).audio:!!(COURSE&&COURSE.textOnly); // v2 narration not switched on in preview.js, or a book with nothing recorded yet (courses.js textOnly): don't fetch audio that isn't there
/* the test profile (profile.js, QA only) moves every progress key to its own namespace; display preferences stay shared. Without profile.js it's "halcyon."+k */
const PROF=window.HalcyonProfile||{test:false,key:k=>SP+k};
const TESTP=!!PROF.test;
let TAB_USER=null,TAB_ACCT=null;let SIGNING_OUT=false; // from the moment sign out commits, nothing may write progress again: late player events and timers would put this account's data back after clearLocal
const store={get(k,d){try{const v=localStorage.getItem(PROF.key(k));return v?JSON.parse(v):d}catch(e){return d}},set(k,v){if(PROF.frozen||SIGNING_OUT)return;if(acctOff()){acctLeave();return}try{localStorage.setItem(PROF.key(k),JSON.stringify(v))}catch(e){}}};
const clamp=v=>Math.max(0,Math.min(100,v));
let DOMS=["People","Process","Business Environment"];
const PMP_METERS=[["trust","Team trust"],["conf","Stakeholder confidence"],["health","Delivery health"]];
const METERS_OF=()=>{const L=(COURSE&&COURSE.meters)||PMP_METERS,t=COURSE&&COURSE.mentors&&MENTOR_SET().trust;return t?L.map(([k,l])=>[k,k==="trust"?t:l]):L}; // per course labels for the three meters
const RUTH_LEADS={3:["That's the move.","Good. That's what I'd want from a flight director.","Exactly right."],1:["Close, but not quite.","Defensible. Not the best answer.","You're in the neighborhood."],0:["That one's going to cost you.","I'd have stopped you there.","Let's talk about that one."]};
let TASKNAMES={P1:"Develop a common vision",P2:"Manage conflicts",P3:"Lead the project team",P4:"Engage stakeholders",P5:"Align stakeholder expectations",P6:"Manage stakeholder expectations",P7:"Help ensure knowledge transfer",P8:"Plan and manage communication",R1:"Integrated plan and plan delivery",R2:"Develop and manage scope",R3:"Value-based delivery",R4:"Plan and manage resources",R5:"Plan and manage procurement",R6:"Plan and manage finance",R7:"Plan and optimize quality",R8:"Plan and manage schedule",R9:"Evaluate project status",R10:"Manage project closure",B1:"Project governance",B2:"Project compliance",B3:"Manage and control changes",B4:"Remove impediments, manage issues",B5:"Plan and manage risk",B6:"Continuous improvement",B7:"Support organizational change",B8:"External business environment"};
let BASE_CAST=[["Sam Okafor","You. Tallgrass integration operations manager, former Air Force F-16 crew chief."],["Ruth Calder","Retired ARA flight director on the Independent Readiness Board."],["Ada Okafor","Sam's daughter. Hydroponics engineer on Ares Station. Speaks only in recorded logs."],["Imogen Hale","Director of the Ares Relief Authority. The program's sponsor."],["Garrett Lyle","Founder and CEO of Tallgrass Aerospace."],["Hana Iwasaki","Propulsion lead. Owns the departure stage."],["Rafa Quintero","Flight software lead. Runs the agile side."]];
let FULL_CAST_EXTRA=[["Ray Mendez","Sam's old flight chief, retired, in Tucson."],["Quinn Abernathy","Scheduler, now Sam's deputy."],["Wendell Price","Test conductor. Reads stand data by feel."]];

const TRACKS={
  /* the PMP Refresher (v1 hospital story) was deleted on 2026-10-12; the ref track stays generic and is empty for PMP. */
  ref:{id:"ref",name:"Refresher",blurb:"6 chapters, about 2.5 hours. Ten decisions per chapter with mentor debriefs. Best for a quick review.",list:()=> (DATA().ref||[]).filter(c=>c&&c.scenes).sort((a,b)=>a.num-b.num),key:n=>n},
  full:{id:"full",name:"Full Course",get blurb(){if(!COURSE||COURSE.id==="pmp")return "15 chapters, about 15 to 20 hours. Lessons, decisions, math drills, exercises, and a quiz every chapter. Learn the PMP from the ground up.";const n=COURSE.planned||chNums(COURSE).length;return `${n} chapters, ${COURSE.fullHours||""}. Lessons, decisions, drills, exercises, and a quiz every chapter.`},list:()=> (DATA().full||[]).filter((c,i,a)=>c&&c.scenes&&a.findIndex(x=>x&&x.num===c.num)===i).sort((a,b)=>a.num-b.num),key:n=>FULL_BASE()+n},
  mock:{id:"mock",name:"Practice Exam",blurb:"180 questions in 240 minutes with two breaks, weighted like the real exam. Practice mode gives feedback as you go.",key:()=>900}
};
/* saved progress: Full Course chapter n is key base+100+n, except PMP v2, which uses 201 to 215 so v1 picks (101 to 115) never land on v2 scenes. v1 rows stay on the server, unread. */
function FULL_BASE(){return PMP2()?200:100}
const PMP_META={DOMS,TASKNAMES,BASE_CAST,FULL_CAST_EXTRA};
/* ===== courses ===== */
window.HALCYON_FULL=window.HALCYON_FULL||[];
const COURSES=window.HALCYON_COURSES||[{id:"pmp",title:"PMP",base:0,root:"",status:"live",taskDomain:{P:"People",R:"Process",B:"Business Environment"}}];
/* a retired book (courses.js retired) is off every list, but its data, its progress and a direct link to it still work. SHELF: every book a list may show */
const SHELF=()=>COURSES.filter(c=>c.status==="live"&&!c.retired);
const HOMEBOOK=SHELF()[0]||COURSES[0]; // the book the app stands in before the reader has opened one
let COURSE=HOMEBOOK;
function courseById(id){return COURSES.find(c=>c.id===id)}
/* A saved place in a retired book opens the book that replaced it (12/22), or the Library when nothing on the shelf has yet (12/26). Asked at boot only, once the account's copy is in. A place the app
   saved itself (the stored route, the account's cur) always moves. An address (#pmp/full/3) moves only when this reader was in the book before it
   was retired: an entry in the Library record, or this device's stored route. That's an installed app putting its last page back. With neither
   it's a link somebody followed, and it opens. With no replacement only the stored route counts: a reader of a book that was taken down has nowhere
   else to go on with it, so once their place has moved to the Library a link opens it for them too. useCourse marks a retired book opened by this version (kept.<id>), and a marked book stays put
   (with no replacement, only at its own address: a plain open goes to the Library). A book its readers may finish (courses.js keepOpen, 12/27) goes by the stored route
   alone too: their first open moves them to the new book, whose home offers their old place (oldBookHTML), and after that a link opens it.
   A mark and not a date, because the first open after an update can still run the old engine from the service worker's copy, and that writes a fresh visit. */
function successor(c){for(let i=0;c&&c.retired&&i<COURSES.length;i++)c=courseById(c.replacedBy);return c&&c.status==="live"&&!c.retired?c:null} // the listed book at the end of the replacedBy chain, or null
function retiredTo(c,link){if(!c||!c.retired)return null;const to=successor(c);if(store.get("kept."+c.id,false)&&(link||to))return null;
  if(link&&!(to&&!c.keepOpen&&libget().last[c.id])&&String(store.get("route","")).split("/")[0]!==c.id)return null;return to?to.id+"/home":"library"}
async function openPlace(cur){const link=location.hash,r=link||store.get("route",""),to=retiredTo(courseById(String(r).replace(/^#/,"").split("/")[0]),!!link);
  if(to)return routeTo(to);if(await routeTo(r))return true;
  const on=retiredTo(courseOfKey(cur||0),false);return on?routeTo(on):resumeFrom(cur)} // a brand new reader has no place: key 0 is the first PMP book's, so they go where it goes
/* two books for one exam (courses.js sibling): the other one, once both are live. The Library card and the About page then say which is which */
function siblingOf(c){const s=c&&c.sibling&&courseById(c.sibling);return s&&s.status==="live"&&c.status==="live"&&!s.retired&&!c.retired?s:null}
/* not affiliated: each course names its certifying body (certBody) and the marks it uses (marks) in courses.js */
function bodiesOf(c){return [].concat(c.certBody||[]).filter(Boolean)}
function orList(a){return a.length>1?a.slice(0,-1).join(", ")+(a.length>2?",":"")+" or "+a[a.length-1]:a[0]||""}
function marksLine(c){const b=bodiesOf(c);return `${c.full_title||c.title} is an independent study story, not affiliated with or endorsed by ${b.length?orList(b):"the certifying body"}.${c.marks?" "+c.marks:""}`}
function siteFooter(){const f=$("sitefoot");if(!f)return;const b=[...new Set(COURSES.flatMap(bodiesOf))],m=[...new Set(COURSES.map(c=>c.marks).filter(Boolean))];
  f.innerHTML=`<p>These courses are independent study stories. They aren't affiliated with or endorsed by ${esc(b.length?orList(b):"the certifying bodies whose exams they cover")}. ${esc(m.join(" "))}</p>`}
siteFooter();
function courseOfKey(k){return COURSES.filter(c=>k>=c.base).sort((a,b)=>b.base-a.base)[0]||COURSES[0]}
function DATA(){if(COURSE.id==="pmp")return{ref:[],full:window.HALCYON_FULL,mock:window.HALCYON_MOCK,cast:window.HALCYON_CAST};return (window.HALCYON_DATA||{})[COURSE.id]||{}}
function labsOf(c){return (c&&c.scenes&&((window.HALCYON_LABS||{})[COURSE.id]||{})[c.num])||[]} // optional hands-on labs, registered per course by chapter number
/* who teaches: courses.js HALCYON_MENTOR, by chapter (Payload changes teachers with its story). On a chapter's own pages it's that chapter's teacher, everywhere
   else the teacher of the furthest chapter opened. A new teacher is story too: until the reader reaches a lesson of theirs (its place in the chapter, or
   the Audiobook past it, or spoilers on) every label is plain: "Your mentor", "The lesson", "Trust", and the lesson's title loses their name */
function mentorAt(){if((TRACK==="full"||TRACK==="ref")&&CH)return CH.num;let n=1;if(!COURSE.mentors)return n;const lp=store.get("lastplace."+COURSE.id,null);if(lp&&lp.t==="full")n=Math.max(n,lp.n);
  for(let k=n+1;k<=(COURSE.planned||30);k++)if(store.get("c"+keyOf("full",k),null))n=k;return n}
function heardPast(c,pid){if(["story","study"].some(ed=>store.get(`bookdone.${BID()}.${ed}.${c.num}`,false)))return true;const LB=lget().book;if(!LB)return false;
  return LB.n>c.num||LB.n===c.num&&PIDS(c).indexOf(pidAt(LB.n,LB.ed,LB.t))>PIDS(c).indexOf(pid)} // the Audiobook has finished the chapter, moved on from it, or is past this page
function lessonReached(n){const c=TRACKS.full.list().find(x=>x.num===n);if(!c||!c.lesson)return false;const st=TRACK==="full"&&CH&&CH.num===n?S:load("full",n);
  return !!st&&(!!st.doneAt||(st.max||0)>0&&c.scenes.slice(0,lessonAfter(c)+1).every((_,i)=>(st.picks||{})[i]!==undefined))||heardPast(c,"open")&&heardPast(c,lessonAfter(c)<0?"open":"s"+lessonAfter(c))}
function teacherMet(n){const M=COURSE.mentors;if(!M||store.get("spoilers",false))return true;const i=M.reduce((a,m,k)=>m.from<=n?k:a,0);if(i<1)return true;const to=(M[i+1]||{from:(COURSE.planned||30)+1}).from;
  for(let k=M[i].from;k<to;k++)if(lessonReached(k))return true;return false}
function MENTOR_SET(n){const at=n||mentorAt(),m=window.HALCYON_MENTOR(COURSE,at);return teacherMet(at)?m:{...m,mentor:"Your mentor",mentorFull:"Your mentor",mentorRole:"You'll meet them in the story",lessonName:"The lesson",trust:"Trust",lessonIntro:"What you need to know for this chapter, in one place."}}
const midMentor=t=>t.replace(/^Your mentor/,"your mentor"); // inside a sentence
function lessonTitle(c){const t=(c.lesson&&c.lesson.title)||"";return teacherMet(c.num)?t:t.replace(/^[^:]*:\s*(.)/,(_,x)=>x.toUpperCase())} // "Sasha's Ground School: after dark" is "After dark" till then
function MENTOR(){return MENTOR_SET().mentor||"Ruth"}
function MENTOR_FULL(){return MENTOR_SET().mentorFull||(MENTOR()==="Ruth"?"Ruth Calder":MENTOR())}
function LEADS(){return MENTOR_SET().leads||(MENTOR()==="Ruth"?RUTH_LEADS:{...RUTH_LEADS,3:["That's the move.","Good. That's the call.","Exactly right."]})}
function LESSON(n){return MENTOR_SET(n).lessonName||"Ruth's whiteboard"} // n: another chapter's lesson
function R(p){return /^(https?:|\/)/.test(p)?p:COURSE.root+p}
/* ===== where the mp3s come from (docs/AUDIO_HOSTING.md) =====
   AU(p) is the one place an mp3 URL is made: p is the path the engine has always used (after R() and V2(), relative to the site root).
   config.js HALCYON_AUDIO_BASE empty: p comes back unchanged, so the site plays exactly what it always has. Set: an mp3 that audio-manifest.json lists
   (tools/r2_sync.py writes an entry only after it has uploaded that take and checked the copy) comes back as AUDIO_BASE/<same path with the take's
   hash before .mp3>, e.g. audio/v2/pages/f1/open.0123456789ab.mp3. Each take has its own key and is never overwritten, so a re-render can't change
   what an older deploy (or a rollback) plays, and every cache may keep a file forever. An mp3 the manifest doesn't list plays from this site.
   audioGuard(el) sends an element back to this site, once per file per visit, if the remote copy fails to load (a 404 from a partial upload, a network error).
   HALCYON_AUDIO_REMOTE_ONLY (set once the mp3s have left git, step 5 of the doc): the manifest is waited for, since this site has no copy to fall back to.
   The recap clips (rcvLoad) aren't in the manifest, which every start loads: the book's own audio/recaps/clips.json has their takes, and AUD.recs is that list once the book is open.
   JSON (timings, audiobook.json, bookmarks.json, episodes, clips.json) never goes through AU: it stays on this site with the code. */
const AUDIO_BASE=(()=>{const b=String(window.HALCYON_AUDIO_BASE||"").trim();if(!b)return "";try{const u=new URL(b);return /^https?:$/.test(u.protocol)?u.href.replace(/\/+$/,""):""}catch(e){return ""}})(); // normalized the way the browser writes el.src
const AUDIO_REMOTE_ONLY=!!AUDIO_BASE&&window.HALCYON_AUDIO_REMOTE_ONLY===true;
const AUD={map:null,recs:{},bad:new Set(),log:null,at:0,mirror:false};
/* some networks block the audio host by name. /audio-mirror on this site (vercel.json) passes through to the same files, used only after the host fails with a connection up, until the app next opens. A saved chapter keeps the host's address as its key whichever way it came. */
const AUDIO_MIRROR=AUDIO_BASE?new URL("audio-mirror",document.baseURI).href:"";
const audCanon=u=>AUDIO_MIRROR&&String(u||"").startsWith(AUDIO_MIRROR+"/")?AUDIO_BASE+String(u).slice(AUDIO_MIRROR.length):u;
const audVia=u=>AUD.mirror&&AUDIO_BASE&&String(u||"").startsWith(AUDIO_BASE+"/")?AUDIO_MIRROR+String(u).slice(AUDIO_BASE.length):u;
const SW_OK=("serviceWorker" in navigator)&&(location.protocol==="https:"||/\.localhost$/.test(location.hostname)); // *.localhost is how tests/offline.spec.mjs reaches a real service worker; plain localhost keeps none, so dev and the other tests see no cache
const offNet=()=>navigator.onLine!==false;
const audRel=p=>String(p||"").replace(/[?#].*$/,"").replace(/^\/+/,"");
const audKey=(rel,h)=>rel.replace(/\.mp3$/i,`.${h}.mp3`); // R2 key of one take: tools/r2_sync.py key_of() builds the same
function AU(p){if(!AUDIO_BASE||typeof p!=="string"||/^[a-z][a-z0-9+.-]*:/i.test(p))return p;const rel=audRel(p),h=AUD.recs[rel]||(AUD.map||{})[rel];
  if(typeof h!=="string"||!/^[0-9a-f]{12}$/.test(h)||!/\.mp3$/i.test(rel)||AUD.bad.has(rel))return p;return audVia(`${AUDIO_BASE}/${encodeURI(audKey(rel,h))}`)}
const audRemote=u=>!!AUDIO_BASE&&(String(u||"").startsWith(AUDIO_BASE+"/")||String(u||"").startsWith(AUDIO_MIRROR+"/"));
const audLocalRel=u=>{let r=audRel(String(audCanon(u)).slice(AUDIO_BASE.length+1));try{r=decodeURI(r)}catch(e){}return r.replace(/\.[0-9a-f]{12}\.mp3$/i,".mp3")}; // the take's key back to its repo path
function audioLocal(u){return audRemote(u)?new URL(audLocalRel(u),document.baseURI).href:u} // the same file's address on this site (QA reports, comparisons)
function audioGuard(el){if(!el||el.__aud)return el;el.__aud=true;const P=HTMLMediaElement.prototype;
  el.addEventListener("error",e=>{const s=el.currentSrc||el.src;if(!audRemote(s))return;e.stopImmediatePropagation(); // the page never sees a remote failure it can recover from
    const rel=audLocalRel(s),t=el.currentTime,rate=el.playbackRate,was=!el.paused,host=s===audCanon(s),viaM=host&&offNet();if(viaM)AUD.mirror=true;else AUD.bad.add(rel);
    el.__fb=viaM?audVia(s):new URL(rel,document.baseURI).href;el.src=el.__fb;el.playbackRate=rate; // a new src resets the rate; keep the reader's
    if(t>1)el.addEventListener("loadedmetadata",()=>{try{el.currentTime=t}catch(x){}},{once:true}); // failed mid-file: pick up where it stopped
    if(AUD.log)AUD.log("audio fallback "+rel);if(was)P.play.call(el).catch(()=>{})});
  // a play() that the failed remote load rejected is retried once on this site's copy, so callers see one promise that plays
  el.play=function(){return P.play.call(el).catch(err=>{if(el.__fb&&el.__fb===el.src){el.__fb=null;return P.play.call(el)}throw err})};
  return el}
// a saved copy from the worker (the network gave nothing in 1.5 s, x-halcyon-cache) counts as old: audFresh fetches it again before a page plays
function audLoad(){AUD.at=Date.now();return fetch("audio-manifest.json",{cache:"no-cache"}).then(r=>{if(r.headers.get("x-halcyon-cache"))AUD.at=0;return r.ok?r.json():null}).then(j=>{if(j&&j.files&&typeof j.files==="object")AUD.map=j.files}).catch(()=>{})}
const audWait=(p,ms)=>Promise.race([p,new Promise(ok=>setTimeout(ok,ms))]);
// boot waits at most 1 s for the manifest (until it lands, mp3s play from this site); remote-only waits up to 10 s, since there's nothing else to play
AUD.ready=!AUDIO_BASE?Promise.resolve():audWait(audLoad(),AUDIO_REMOTE_ONLY?10000:1000);
// a tab left open across a deploy re-reads the manifest (at most once a minute) before it fetches a page's timings, so take and timings match
function audFresh(){return offNet()&&AUDIO_BASE&&Date.now()-AUD.at>60000?audWait(audLoad(),AUDIO_REMOTE_ONLY?10000:1000):Promise.resolve()}
function taskDomain(t){const TD=COURSE.taskDomain||{};return TD[t]||TD[t.split(".")[0]]||TD[t[0]]||DOMS[0]}
/* ===== a book's files, first screen first (UX step 5, 2026-11-30) =====
   A book comes in three groups (bookFiles): its core (PMP: full/v2/preview.js, cast.js and labs; the others: meta.js, cast.js and labs),
   its chapters (full/chNN.js; PMP full/v2/chNN.js), and the rest (the recaps, the practice exam bank, review, writing, a guide.js: PMP's, and any book whose courses.js entry has guide).
   A chapter page needs the core, its own chapter and the recaps (bookOpen). The Library needs only courses.js and PMP's preview.js.
   Everything else that reads the book (the course home, About, Progress, the Audiobook, World, the field guide, a practice exam, a
   chapter's debrief, badges, readiness, the profile) waits until the whole book is in (bookWhole), behind a short loading page (bookWait).
   The whole book starts loading once the first screen is up. Until it's in, a chapter page shows the parts that count the whole book
   (the rail's chapter list, exam areas and cast, the progress card) as loading, and badges aren't checked or written, so no number on
   screen or on the server is ever made from part of a book. TRACKS.full.list() is the chapters that have arrived; chNums(c) is every
   chapter the book has, from its file list. Files run as they arrive (each chapter pushes itself and the list sorts by number), except a
   practice exam bank's parts, which keep their order, since the mock option shuffle follows the order the parts arrive (2026-11-07).
   Those are the only scripts in the browser's one ordered queue, so a slow file of one book never holds up another book's files. */
const LS_P=new Map(); // src -> its load: a second ask for a file on its way waits for that one, and a failed file can be asked for again
/* a file that hangs (the connection opens and nothing comes) counts as not loaded after LOAD_CAP, so the page says it didn't load and offers
   Try again instead of loading forever. A retry drops the hung tag and asks again under ?retry=n (the browser would otherwise wait on the
   same hung request); a chapter that still runs late from the old tag is
   in the list once (TRACKS.full.list keeps one per number). HALCYON_LOAD_CAP: tests set a short one. */
const LOAD_CAP=+window.HALCYON_LOAD_CAP||30000,LS_EL=new Map(); // LS_EL: src -> its tag while it's still on its way
function loadScript(src,ordered){if(LS_P.has(src))return LS_P.get(src);let el=LS_EL.get(src),again=0;if(el&&el.__capped){again=(el.__again||0)+1;el.remove();LS_EL.delete(src);el=null}if(!el&&document.querySelector(`script[data-c="${src}"]`))return Promise.resolve(true);
  if(!el){el=document.createElement("script");el.async=!ordered;el.src=again?src+(src.includes("?")?"&":"?")+"retry="+again:src;el.__again=again;el.dataset.c=src;const tag=el;LS_EL.set(src,tag);
    tag.addEventListener("load",()=>LS_EL.delete(src));tag.addEventListener("error",()=>{tag.remove();LS_EL.delete(src)});/* a script that failed (offline) can be tried again later */document.head.appendChild(tag)}
  const tag=el,p=new Promise(ok=>{const t=setTimeout(()=>{tag.__capped=true;if(LS_P.get(src)===p)LS_P.delete(src);ok(false)},LOAD_CAP);
    tag.addEventListener("load",()=>{clearTimeout(t);ok(true)},{once:true});tag.addEventListener("error",()=>{clearTimeout(t);if(LS_P.get(src)===p)LS_P.delete(src);ok(false)},{once:true})});
  LS_P.set(src,p);return p}
function loadScripts(list,any){return Promise.all(list.map(src=>loadScript(src,!any)))} // in list order, unless any
function scriptForget(src){LS_P.delete(src);LS_EL.delete(src);const el=document.querySelector(`script[data-c="${src}"]`);if(el)el.remove()}
const MOCK_FILE=/(^|\/)mock(\d*|\/[^/]+)\.js$/; // a practice exam bank part: mock.js, mock2.js, mock/<part>.js
const chOf=p=>{const m=/(^|\/)ch(\d+)\.js$/.exec(p);return m?+m[2]:0};
function bookFiles(c){if(c._files)return c._files;const core=[],ch=[],later=[],intros=c.intros?c.root+c.intros:null;let recaps=c.recaps?c.root+c.recaps:null;
  if(c.id==="pmp"){const P=window.HALCYON_V2;if(!P)return {core,ch,later,recaps,intros};
    (P.files||[]).forEach(f=>{const p="full/v2/"+f;if(/^ch\d+\.js$/.test(f))ch.push(p);else if(f==="cast.js")core.push(p);else if(f==="recaps.js")recaps=p;else later.push(p)});later.push("courses/pmp/guide.js","courses/pmp/review.js")}
  else (c.scripts||[]).forEach(x=>{const p=c.root+x;if(/(^|\/)full\/ch\d+\.js$/.test(x))ch.push(p);else if(/(^|\/)(meta|cast|alt|art-places)\.js$/.test(x))core.push(p);else later.push(p)});
  if(c.guide&&c.id!=="pmp")later.push(c.root+c.guide); // a book's field guide or Glossary (courses.js guide: "guide.js"), with the rest of the book like PMP's
  if(c.map&&c.id!=="pmp")later.push(c.root+c.map); // a book's network map (courses.js map: "map.js", World > Map), the same way
  if(c.labs)core.push(c.root+c.labs);
  ch.sort((a,b)=>chOf(a)-chOf(b));return c._files={core,ch,later,recaps,intros}}
function chNums(c){return bookFiles(c||COURSE).ch.map(chOf)}
function whole(c){c=c||COURSE;return !!(c&&c._whole)}
function bookPre(c){return c.id==="pmp"&&!window.HALCYON_V2?loadScript("full/v2/preview.js",false).then(()=>!!window.HALCYON_V2):Promise.resolve(true)} // PMP's file list
// the core also waits for the audio manifest (AUD.ready, at most 1 s, or 10 s remote only), which any page with narration needs first
function bookCore(c){if(c._core)return Promise.resolve(true);
  return c._coreP||(c._coreP=(async()=>{let ok=await bookPre(c);if(ok)ok=(await Promise.all([loadScripts(bookFiles(c).core,true),AUD.ready]))[0].every(Boolean);c._coreP=null;if(ok){c._core=true;if(COURSE===c)courseMeta(c)}return ok})())} // courseMeta: the book the app starts in never goes through useCourse
// a course's recaps set window.HALCYON_RECAPS; it's kept as that course's own (c._recaps), one book at a time, so two books never share recaps.
// The global stays PMP's, as it always was
let RECAPS_Q=Promise.resolve(true);
function recapsLoad(c,src){return RECAPS_Q=RECAPS_Q.then(()=>{if(c._recaps!==undefined)return true;const keep=window.HALCYON_RECAPS;window.HALCYON_RECAPS=undefined;
  return loadScript(src,false).then(ok=>{if(ok)c._recaps=window.HALCYON_RECAPS||null;window.HALCYON_RECAPS=c.id==="pmp"&&ok?c._recaps:keep;if(!ok&&c.id!=="pmp"){c._recaps=null;return true}return ok})})} // a course's recaps that didn't come never hold up the page: Where am I? falls back to the chapter's intro (whereData)
function bookRecaps(c){const src=bookFiles(c).recaps;if(!src||c._recaps!==undefined)return Promise.resolve(true);return recapsLoad(c,src)}
// a course's spoken intros (intros.js, courses.js intros) set window.HALCYON_INTROS[id], one key per course, so books never share them.
// They're only the opening page's card (introCh), so a file that didn't come never holds up the page: the card just isn't there
function bookIntros(c){const src=bookFiles(c).intros;if(!src||c._intros||(window.HALCYON_INTROS||{})[c.id])return Promise.resolve(true);return loadScript(src,false).then(()=>{c._intros=true;return true})} // c._intros: tried once, so a missing file never reopens the book
function bookChapter(c,n){const p=bookFiles(c).ch.find(x=>chOf(x)===n);if(!p)return Promise.resolve(false);return loadScript(p,false).then(ok=>{if(ok&&COURSE===c)buildOrders();return ok})}
function bookOpen(c,n){return bookPre(c).then(ok=>ok&&Promise.all([bookCore(c),bookChapter(c,n),bookRecaps(c),bookIntros(c),rcvLoad(c)&&true]).then(r=>r.every(Boolean)))} // what one chapter page needs, all at once
function bookWhole(c){if(c._whole)return Promise.resolve(true);
  return c._wholeP||(c._wholeP=(async()=>{c._wholeBad=false;let ok=await bookCore(c);if(ok){const F=bookFiles(c);const mk=F.later.filter(x=>MOCK_FILE.test(x));ok=(await Promise.all([loadScripts(F.ch,true),loadScripts(mk),loadScripts(F.later.filter(x=>!mk.includes(x)),true),bookRecaps(c),bookIntros(c)])).flat().every(Boolean)}
    c._wholeP=null;if(ok){c._whole=true;wholeArrived(c)}else{c._wholeBad=true;wholeMissed(c)}return ok})())}
/* the address asked for last wins: every page the reader opens takes a new number (navNext), and anything that waited for files (a book's
   core, a chapter, the whole book) draws only if no newer page was asked for meanwhile. #cphims, then #pmp/home, then #pmp/mock lands on the mock. */
let NAV=0;const navNext=()=>{RETRY=null;return ++NAV}; // a new page ends any Try again focus hand-off (retryFocus)
function courseMeta(c){const meta=c.id==="pmp"?PMP_META:(((window.HALCYON_DATA||{})[c.id]||{}).meta||{});
  DOMS=meta.DOMS||PMP_META.DOMS;TASKNAMES=meta.TASKNAMES||{};BASE_CAST=meta.BASE_CAST||[];FULL_CAST_EXTRA=meta.FULL_CAST_EXTRA||[]}
async function useCourse(id,tok){const c=courseById(id);if(!c||c.status!=="live")return false;if(!(await bookCore(c)))return false;
  if(tok!=null&&tok!==NAV)return false; // a newer address was asked for while this book's files came: that one wins
  const changed=COURSE.id!==c.id;if(changed&&!NAR.audio.paused)narSavePos(true); /* the old book's place, while it's still the open book */COURSE=c;store.set("course",id);if(c.retired)store.set("kept."+id,true);
  courseMeta(c);
  if(changed){MS=null;MOCK_FORM=1;clearInterval(mockTimer);BOOK=null;MARKS=null;MARKS_NET=null;CHST.tries=0;{const cl=$("chlisten");if(cl){cl.hidden=true;cl.onclick=null;delete cl.dataset.story}const nb=$("narbar");if(nb&&!nb.hidden){narSheet(false);nb.hidden=true;document.body.classList.remove("withbar","withmini")}}/* the last book's Listen and player bar go with it, however slow this book's files are: left up, the bar put a Listen on the new header that played the old book. narUI brings it back */BP_BOOK=null;BP_WAIT=false;NAR.timings={};try{NAR.audio.pause()}catch(e){}NAR.page=null;NAR.listening=false;buildOrders();BDG.queue=[];badgeSoon()}return true}
/* the loading page while a book's files come, and the page when they didn't (offline and never saved) */
const BOOK_WAIT="Loading the rest of the book";
/* the line that stands where a whole book number goes until the book is in: loading, or (it didn't come, or drawing it threw) didn't load
   with Try again. data-bookwait marks each one, so wholeArrived can replace any that a failed redraw left behind */
const BOOK_FAIL=`<span>The rest of the book didn't load. Check your signal and <button class="linkbtn" type="button" data-bookretry>try again</button>.</span>`; // one span, so a flex line (the home's) keeps it one sentence
function bookWaitLine(c){c=c||COURSE;return c&&c._wholeBad?BOOK_FAIL:BOOK_WAIT}
function bookWaitFail(){document.querySelectorAll("[data-bookwait]").forEach(el=>{el.innerHTML=BOOK_FAIL;el.querySelectorAll(".spin").forEach(x=>x.remove())})}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-bookretry]");if(!b||!COURSE)return;const c=COURSE;c._wholeBad=false;
  RETRY={at:b.closest("#bookbar")?"bookbar":b.closest("#chapters")?"rail":"home",course:c.id,track:TRACK,moved:false};
  if(TRACK===null&&HOME_PART&&homeRaw){homeRaw();return retryFocus("wait")} // the home again, loading (it starts the whole book)
  document.querySelectorAll("[data-bookwait]").forEach(el=>el.textContent=BOOK_WAIT);retryFocus("wait");bookWhole(c)});
/* focus after Try again (5c, 5d): the link it was on is replaced, so focus would drop to the page. It moves to the loading line that took its
   place, then, when the book is in, to what filled it (the home's first chapter tile or its Full Course heading, the progress card's heading,
   the rail's current chapter), or back to Try again if it failed again, and the hand-off ends there. Never with a scroll. It belongs to the
   book and page it was pressed on (RETRY), ends with any new page (navNext), and ends the moment the reader taps, clicks or presses a key. */
let RETRY=null;
addEventListener("pointerdown",()=>{if(RETRY)RETRY.moved=true},true);addEventListener("keydown",()=>{if(RETRY)RETRY.moved=true},true);
function retryFocus(stage){const R=RETRY;if(!R)return;const at=R.at;if(stage!=="wait"&&(R.moved||!COURSE||COURSE.id!==R.course||TRACK!==R.track))return RETRY=null;
  const q=sel=>document.querySelector(sel);let el=null;
  if(stage==="wait")el=q(at==="home"?"#page .homewait":at==="bookbar"?"#bookbar [data-bookwait]":"#chapters [data-bookwait]");
  else if(stage==="fail"){RETRY=null;el=q(at==="home"?"#page .homewait [data-bookretry]":at==="bookbar"?"#bookbar [data-bookretry]":"#chapters [data-bookretry]")}
  else{RETRY=null;el=at==="home"?q("#page .ctile")||q("#page .ctiles")&&q("#page .ctiles").previousElementSibling:at==="bookbar"?q("#bookbar h3"):q("#chapters .chap.cur")}
  if(!el)return;if(!el.matches("button,a,input,[tabindex]"))el.tabIndex=-1;el.focus({preventScroll:true})}
// the whole book didn't come (a file failed or hung past LOAD_CAP): a chapter page's loading lines become didn't load, with Try again
function wholeMissed(c){if(COURSE===c&&TRACK===null&&HOME_PART){bookWaitFail();return retryFocus("fail")}if(COURSE!==c||!(TRACK==="full"||TRACK==="ref")||!CH||!S)return;try{if(PART_PAGE)render();else{renderRail();bookBarSync()}}catch(e){console.error(e)}bookWaitFail();retryFocus("fail")}
function bookWait(c,what){TRACK="wait";clearInterval(mockTimer);try{fgClose(false);whereClose(false)}catch(e){}$("railgame").hidden=true;$("mockcard").hidden=true;
  $("page").innerHTML=`<div class="kicker">${esc(c.full_title||c.title)}</div><h1>${esc(what||"Opening the book")}</h1><p class="mockwait" role="status"><span class="spin" aria-hidden="true"></span>${what?"Loading the chapter":"Loading the book"}</p>`;
  try{bookBarSync();ctxSync();if(window.frameSync)window.frameSync()}catch(e){console.error(e)}}
function bookFail(c,again){TRACK="wait";$("railgame").hidden=true;$("mockcard").hidden=true;
  $("page").innerHTML=`<div class="kicker">${esc(c.full_title||c.title)}</div><h1>${esc(c.full_title||c.title)}</h1><div class="story"><p>This book didn't load. Check your signal and try again.</p></div><div class="bar"><button class="btn" id="bookretry" type="button">Try again</button><button class="btn ghost" id="booklib" type="button">Library</button></div>`;
  $("bookretry").onclick=()=>again();$("booklib").onclick=()=>{renderLibrary();top()}}
/* the whole book came: whatever was drawn without it is drawn again with it, and badges are checked for the first time */
let PART_PAGE=false; // a chapter page drawn with a part only the whole book can fill (its debrief)
function wholeArrived(c){try{if(TRACK==="library"){libBpFill(c);navSync()}if(COURSE!==c)return;buildOrders();
  if(TRACK===null&&HOME_PART){const f=document.activeElement&&document.activeElement.id;homeRaw();bookBarSync();if(f&&$(f))$(f).focus({preventScroll:true})} // the course home drawn again, whole
  if((TRACK==="full"||TRACK==="ref")&&CH&&S){if(PART_PAGE)render();else{ctxBack();fgLink();castStrip();renderRail();navSync()}} // as render() does, without redrawing the page
  badgeSoon();retryFocus("done")}catch(e){console.error("Halcyon: drawing the whole book failed",e)}
  if(COURSE===c&&document.querySelector("[data-bookwait]"))bookWaitFail()} // a redraw that threw leaves no loading line behind: it says didn't load, with Try again

/* ===== state ===== */
let TRACK=null,CH=null,S=null,SYNC=null,syncTimer=null;
/* debounced progress writes still waiting to go (chapter, mock, final, listen state): a reload or a closed tab sends them right away with
   keepalive, so leaving the page (or switching to the test profile, which reloads) never drops a real change */
const SPEND=new Proxy({},{set(t,k,v){t[k]=v;if(SYNC)obHold(k,v[1]);return true}});function syncPending(){const L=Object.values(SPEND);Object.keys(SPEND).forEach(k=>delete SPEND[k]);if(SYNC)L.forEach(([k,c])=>SYNC(k,c,true))}addEventListener("pagehide",syncPending);
/* ===== writes that wait for a connection =====
   Every progress record goes into a small outbox in localStorage before it's sent, and leaves only when the server says ok. So a write made in
   airplane mode, or one an app kill cut off, survives until the next chance to send: the online event, opening the app, coming back to it, or a
   one minute retry. Each record sent up carries _t, the time its content last changed on a device. On the way back the newest wins (obMerge), so an
   older server copy can't drag a device back, and an offline device with an older copy can't overwrite a newer one: netBack reads the server first.
   Records that can be joined are joined: the listening record field by field, the study log, badges, and bookmarks (deletes leave a mark in gone). */
const OB={key:"halcyon.outbox",sum:{},t:{},busy:false};let OFFMODE=false;
function obGet(){try{return JSON.parse(localStorage.getItem(OB.key)||"{}")||{}}catch(e){return {}}}
function obSet(q){if(SIGNING_OUT)return;try{if(Object.keys(q).length)localStorage.setItem(OB.key,JSON.stringify(q));else localStorage.removeItem(OB.key)}catch(e){}}
function obStrip(st){if(!st||typeof st!=="object"||Array.isArray(st))return st;const {_t,...r}=st;return r}
const canon=v=>Array.isArray(v)?v.map(canon):v&&typeof v==="object"?Object.keys(v).sort().reduce((o,k)=>(o[k]=canon(v[k]),o),{}):v; // the server (jsonb) reorders keys
function obHash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h+":"+s.length}
const recTime=r=>Math.max(+(r&&r._t)||0,+(r&&r.at)||0,+(r&&r.upd)||0);
const recHash=r=>obHash(JSON.stringify(canon(obStrip(r))));
const recSame=(a,b)=>recHash(a)===recHash(b);
const recEmpty=r=>!r||typeof r!=="object"||!Object.keys(obStrip(r)).length;
function obAdopt(n,rec){OB.sum[n]=recHash(rec);OB.t[n]=recTime(rec)}
function obSeed(){try{Object.keys(localStorage).forEach(k=>{const m=k.match(/^halcyon\.c(\d+)$/);if(m)obAdopt(m[1],JSON.parse(localStorage.getItem(k)||"null"))})}catch(e){}}
/* the record to send: _t moves only when the content really changed, so saving an untouched page can't make an old copy look new */
function obHold(n,st){if(acctOff())acctLeave();const h=recHash(st),was=OB.sum[n],same=was===h,t=same?(OB.t[n]||recTime(st)):Date.now();const rec=Array.isArray(st)?st:{...obStrip(st),_t:t};if(SIGNING_OUT)return {rec,h};OB.sum[n]=h;OB.t[n]=t;
  const q=obGet();if(!same||q[n]){q[n]={st:rec,h,base:q[n]?q[n].base:was,a:TAB_ACCT||undefined};obSet(q)}return {rec,h}} // base: the copy this edit started from, for a server record too old to carry a time. a: the account it was written for, so it never goes up under another one
function obDone(n,h){if(SIGNING_OUT)return;const q=obGet();if(q[n]&&(!h||q[n].h===h)){delete q[n];obSet(q)}}
function obSend(n,rec,ka,h){if(!offNet()||acctBusy())return Promise.resolve({ok:false});
  return api("/api/progress",{method:"PUT",body:JSON.stringify({chapter:+n,state:rec}),keepalive:!!ka}).then(r=>{if(r.ok||r.status===400||r.status===413)obDone(n,h);return r}).catch(()=>({ok:false}))} // 400: the server will never take this one, don't retry it forever
function obSync(n,st,ka){const {rec,h}=obHold(n,st);return obSend(n,rec,ka,h)}
function listenMerge(a,b){if(!a||!a.at&&!a.book)return b||a;if(!b||!b.at&&!b.book)return a;const N=(a.at||0)>=(b.at||0)?a:b,O=N===a?b:a,M={...N};
  const sp=L=>L.book?(L.book.at||L.at||0):(L.bookAt||0);if(sp(O)>sp(N)){M.book=O.book||null;if(O.bookAt)M.bookAt=O.bookAt;else delete M.bookAt}
  if(O.page&&(O.page.at||0)>((N.page&&N.page.at)||0))M.page=O.page;if(O.prefs&&(O.prefs.at||0)>((N.prefs&&N.prefs.at)||0))M.prefs=O.prefs;M.at=Math.max(a.at||0,b.at||0);return M}
function bmMerge(a,b){const N=(a.at||0)>=(b.at||0)?a:b,O=N===a?b:a,gone={...(O.gone||{}),...(N.gone||{})},by=new Map();
  (N.list||[]).forEach(x=>by.set(x.id,x));(O.list||[]).forEach(x=>{if(!by.has(x.id))by.set(x.id,x)});
  return {...N,list:[...by.values()].filter(x=>!((gone[x.id]||0)>(x.c||0))),gone,at:Math.max(a.at||0,b.at||0)}}
/* timed drill rounds (base+980): rounds from two devices add up, one row for each start time, the newest 200, and the better of two bests */
function drillMerge(a,b){const by=new Map();[...a.log,...b.log].forEach(x=>{if(x&&x.at)by.set(x.at+"|"+x.d,x)});const best={...(b.best||{})};Object.entries(a.best||{}).forEach(([k,x])=>{const y=best[k];if(!y||x.right>y.right||x.right===y.right&&x.ms<y.ms)best[k]=x});
  const upd=Math.max(+a.upd||0,+b.upd||0);return {upd,log:[...by.values()].sort((x,y)=>x.at-y.at).slice(-200),best,_t:Math.max(recTime(a),recTime(b))}}
/* practice deck cards (base+981): each card's newer answer wins, and a miss wins a tie on the same day */
function deckMerge(a,b){const cards={...b.cards};Object.entries(a.cards).forEach(([k,x])=>{const y=cards[k];if(!y||x[1]>y[1]||x[1]===y[1]&&x[0]<y[0])cards[k]=x});return {upd:Math.max(+a.upd||0,+b.upd||0),cards,_t:Math.max(recTime(a),recTime(b))}}
function obMerge(n,mine,srv,base){if(!srv||recEmpty(srv)&&!recTime(srv))return mine;if(!mine)return srv;const kind=+n%10000;
  if(kind===903||kind===904)return listenMerge(mine,srv);
  if(kind===905&&mine.days&&srv.days)return {...logMerge(mine,srv),at:Math.max(mine.at||0,srv.at||0),_t:Math.max(recTime(mine),recTime(srv))};
  if(kind===907&&Array.isArray(mine.list)&&Array.isArray(srv.list))return bmMerge(mine,srv);
  if(kind===980&&Array.isArray(mine.log)&&Array.isArray(srv.log))return drillMerge(mine,srv);
  if(kind===981&&mine.cards&&srv.cards)return deckMerge(mine,srv);
  if(kind===908&&window.HalcyonBadges&&mine.got&&srv.got){const M=window.HalcyonBadges.merge(mine,srv);if(M)return M}
  const ts=recTime(srv);if(!ts)return base&&base===recHash(srv)?mine:srv; // written by an older app, so no time on it: the server's copy counts as newer, unless it's the very copy this device's edit started from
  return recTime(mine)>=ts?mine:srv} // ties stay with this device
/* one localStorage and one cookie per browser, so another tab can change the account under this one. This tab remembers whose it is (TAB_USER); the mark says
   whose the device is now. They differ: stop the player, write nothing, send nothing, and reload into the current account. Sign in sets halcyon.signingin before its
   request goes out, because the cookie changes before that tab can write the new mark: for that moment writes wait in the outbox.
   The server closes what's left (lib/acct.js): every write to /api/progress and /api/me carries this tab's account (TAB_ACCT, an opaque id from
   /api/auth?action=me, never the email) in X-Halcyon-Account, and a write whose cookie is someone else's gets 409 and lands nowhere. That covers a
   write already on the wire when the switch happens, and one that leaves before this tab has seen the busy mark. A 409 is the switch seen: leave.
   What of A's was still waiting is dropped, as when another account opens the app (boot): outbox entries carry their account (a) and only this
   account's go up. */
function acctOff(){if(TAB_USER===null||SIGNING_OUT)return false;const m=meMark();return !m||String(m.email)!==TAB_USER}
function acctBusy(){try{const t=+localStorage.getItem("halcyon.signingin")||0;return t>0&&Date.now()-t<30000}catch(e){return false}}
function acctLeave(){if(SIGNING_OUT)return;SIGNING_OUT=true;SYNC=()=>Promise.resolve();try{NAR.listening=false;NAR.audio.pause()}catch(e){}Object.keys(SPEND).forEach(k=>delete SPEND[k]);location.reload()}
addEventListener("storage",e=>{if((e.key==="halcyon.signedin"||e.key===null)&&acctOff())acctLeave()});
const meMark=()=>{try{return JSON.parse(localStorage.getItem("halcyon.signedin")||"null")}catch(e){return null}};
function meMarkSet(u){if(SIGNING_OUT)return;try{localStorage.setItem("halcyon.signedin",JSON.stringify({email:u.email,acct:u.acct||undefined,name:u.name,admin:!!u.admin,tester:!!u.tester,cur:u.cur||0}))}catch(e){}}
/* back in touch: read the server first, join what's waiting, send what's newer. A first read after an offline open also takes what other devices wrote. */
async function netBack(){if(SIGNING_OUT||!ONLINE||TESTP||!SYNC||!offNet()||OB.busy)return;const q0=obGet();if(!OFFMODE&&!Object.keys(q0).length)return listenPull();OB.busy=true;let told=false;
  try{const me=await api("/api/auth?action=me");if(me.user===null||me.status===401){offSay("Your session ran out. Sign in again and we'll send up what's waiting.");told=true;return}if(!me.user)return;if(TAB_USER!==null&&String(me.user.email)!==TAB_USER){acctLeave();return}if(TAB_ACCT===null&&me.user.acct)TAB_ACCT=String(me.user.acct);meMarkSet(me.user);if(resetNewer(me.progress)){resetElsewhere();return} // another account signed in elsewhere: boot sorts it out, nothing of this one goes to that one
    const P=me.progress||{},open=(TRACK==="full"||TRACK==="ref")&&CH&&S?String(keyOf(TRACK,CH.num)):TRACK==="mock"&&MS?String(MS.sitting?sitKey():mockKey(MOCK_FORM||1)):TRACK==="final"&&FS?String(FINAL_KEY()):null,q=obGet(); // the record on screen, an open exam too: another device's copy never swaps it out under the reader (12/30)
   
    if(OFFMODE){OFFMODE=false;USERNAME=me.user.name||USERNAME;Object.entries(P).forEach(([n,st])=>{if(q[n]||n===open)return;const loc=store.get("c"+n,null);const M=loc?obMerge(n,loc,st):st;if(!recSame(M,loc)){store.set("c"+n,recEmpty(M)?null:M);obAdopt(n,M||{})}});try{applyPrefs(lget().prefs);settingsPull()}catch(e){}}
    for(const n of Object.keys(q)){const e=q[n];if(e.a&&e.a!==TAB_ACCT)continue;const srv=P[n],M=obMerge(n,e.st,srv,e.base);if(obGet()[n]&&obGet()[n].h!==e.h)continue;
      if(srv&&recSame(M,srv)){if(n!==open)store.set("c"+n,recEmpty(M)?null:M);obAdopt(n,M);obDone(n,e.h);continue}
      if(n!==open&&M!==e.st)store.set("c"+n,recEmpty(M)?null:M);obAdopt(n,M);const h=recHash(M);const r=await obSend(n,{...obStrip(M),_t:recTime(M)},false,h);if(r.ok&&h!==e.h)obDone(n,e.h);if(!r.ok&&r.status!==400&&r.status!==413)break}
  }catch(e){}finally{OB.busy=false}
  if(!told){await listenPull();if(TRACK==="book"&&NAR.audio.paused&&!OFF.active)renderBook()}}
function netWatch(){if(netWatch.on)return;netWatch.on=true;addEventListener("online",()=>{marksAgain();offAuto();offPaint(true);offPump();netBack()});addEventListener("offline",()=>{marksAgain();offPaint()});setInterval(()=>{if(OFFMODE||Object.keys(obGet()).length)netBack()},60000)}if(PROF.onLeave)PROF.onLeave.push(syncPending);
/* two tabs on one record (12/29, made simpler and safer 12/30). Every record here is saved whole, so a tab with an old copy used to put it back over what the other tab had saved.
   A record on screen keeps, out of sight and never saved, the exact text that was in storage when this tab last read it or last got it written (_r), and what it said then (_b).
   - Same text still there: nobody else has written, and the record goes out as it is, whole, the way it did before any of this. That's every save with one tab open, and it's also what happens when a
     write fails (storage full or blocked): the text is the old one, so nothing is put together with anything. _r and _b only move after the text has been read back from storage (recLand).
   - Other text there: somebody else wrote it. What changed here since _b goes on top of it (recOne, recMap): changed only there, theirs; only here, ours; in both, ours, it's later.
     Something that's just missing there stays, unless a redo or a replay there says why. In doubt an answer is kept.
   Chapters: chJoin. Practice exams: mockJoin. Full sittings: sitJoin. The final: finalJoin. The essay: wrJoin */
const exJ=x=>JSON.stringify(x),recNone=x=>x===undefined||x===null,recHide=(H,k,v)=>Object.defineProperty(H,k,{value:v,writable:true,configurable:true,enumerable:false});
const recRaw=key=>{try{return localStorage.getItem(key)}catch(e){return null}};
function recBase(H,key,b){if(H){recHide(H,"_r",recRaw(key));recHide(H,"_b",b)}return H}
function recLand(H,key,text,b){if(H&&recRaw(key)===text){recBase(H,key,b);recHide(H,"_t",null);recHide(H,"_l",1)}} // after a write: only if it's really there
const recMoved=(H,key)=>{if(!H||H._r===undefined)return false;const r=recRaw(key);return r!==null&&r!==H._r};
const recCarry=(st,from)=>{if(from)["_r","_b","_t"].forEach(k=>recHide(st,k,from[k]));if(from&&from.rs)st.rs=from.rs;return st}; // the same record, built again (redo, replay)
function recOne(b,m,s,gone){if(exJ(m)===exJ(b))return recNone(s)&&!gone?m:s;if(exJ(s)===exJ(b))return m;return recNone(m)?s:m}
function recMap(b,m,s,gone){b=b||{};m=m||{};s=s||{};const o={};new Set([...Object.keys(s),...Object.keys(m)]).forEach(k=>{const v=recOne(b[k],m[k],s[k],gone);if(v!==undefined)o[k]=v});return o}
function recInto(to,from){Object.keys(to).forEach(k=>{if(!(k in from))delete to[k]});return Object.assign(to,from)}
/* one lab from two tabs. What counts as a change here is a press the reader made (S._t, set by labsMount's save), never the blanks that opening a lab fills in. A finished lab stays finished, whichever tab
   finished it, and answers to different numbers (seed) never mix */
function labJoin(l,b,m,s,mine){if(!s)return m;if(!m)return s;const HL=window.HalcyonLab,now=x=>!!HL&&!!l&&HL.done(l,{...x,was:false}),fin=x=>x.was===true||now(x);if(mine&&exJ(s)===exJ(b))return m;
  const rank=x=>x?(x.ok||x.shown?1000:0)+(x.t||0)+(x.h||0):0,sum=x=>Object.values(x.q||{}).reduce((t,q)=>t+rank(q),0);let r;
  if(m.seed===s.seed){const p=mine&&sum(m)>=sum(s)?m:s,o=p===m?s:m;r=JSON.parse(exJ(p));r.q=r.q||{};Object.entries(o.q||{}).forEach(([k,x])=>{if(rank(x)>rank(r.q[k])){r.q[k]=JSON.parse(exJ(x));const q=l&&(l.questions||[]).find(q=>q.id===k);if(q&&q.type==="sort"&&o.arr!==undefined)r.arr=JSON.parse(exJ(o.arr))}})}
  else r=JSON.parse(exJ(!mine?s:now(m)?m:now(s)?s:m));
  if(!fin(r)&&(fin(m)||fin(s)))r.was=true;return r}
/* the chapter on screen. The score, the meters, the flags and the exam areas come from the decisions and the quiz, so if those changed here they're worked out again the way "redo" does it. The page this tab
   is on stays. Returns the labs that changed under the reader, for labsMount */
function chJoin(){const key=S&&CH&&PROF.key("c"+keyOf(TRACK,CH.num));if(!key||!recMoved(S,key))return [];const sv=load(TRACK,CH.num);if(!sv||typeof sv!=="object")return [];
  const b=JSON.parse(S._b),o={},T=S._t||{},rs=(sv.rs||0)>(b.rs||0),rd=rs||(sv.rd||0)>(b.rd||0),again=rs||rd&&(sv.max||0)<(b.max||0); // rd counts redos and replays; a replay also starts max over
  new Set([...Object.keys(sv),...Object.keys(S)]).forEach(k=>{const v=recOne(b[k],S[k],sv[k],again);if(v!==undefined)o[k]=v});
  o.picks=recMap(b.picks,S.picks,sv.picks,rd);if(S.drills||sv.drills)o.drills=recMap(b.drills,S.drills,sv.drills,again);
  if(S.prac||sv.prac){const P=[b.prac||{},S.prac||{},sv.prac||{}],r={};new Set([...Object.keys(P[2]),...Object.keys(P[1])]).forEach(p=>{const [x,y,z]=P.map(q=>q[p]||{});r[p]={...z,...y,v:recMap(x.v,y.v,z.v,again),f:recMap(x.f,y.f,z.f,again)}});o.prac=r}
  const moved=[];if(S.labs||sv.labs){const A=S.labs||{},B=sv.labs||{},r={};new Set([...Object.keys(B),...Object.keys(A)]).forEach(id=>{const was=exJ(A[id]),n=labJoin(labsOf(CH).find(l=>l.id===id),(b.labs||{})[id],A[id],B[id],!!T[id]);if(exJ(n)!==was)moved.push(id);r[id]=A[id]?recInto(A[id],n):n});o.labs=r} // into the object lab.js is holding
  if(S.pos!==undefined)o.pos=S.pos;if(S.step!==undefined)o.step=S.step;if(rs){const n=(sv.rd||0)+Math.max(0,(S.rd||0)-(b.rd||0));if(n)o.rd=n;else delete o.rd}else if(S.rd||sv.rd)o.rd=Math.max(S.rd||0,sv.rd||0);if(S.rs||sv.rs)o.rs=Math.max(S.rs||0,sv.rs||0);["lx","sx","bx"].forEach(k=>{if(k in S)o[k]=S[k];else delete o[k]});
  if(S.max!==undefined){const mx=sv.max||0;o.max=again?Math.max(mx,S.pos||0):S.max<(b.max||0)?(mx!==(b.max||0)?Math.max(mx,S.max):S.max):Math.max(S.max,mx)}
  const same=x=>exJ([x.picks,x.quiz||null])===exJ([o.picks,o.quiz||null]),from=same(S)?S:same(sv)?sv:null,st=from||(TRACK==="ref"?freshRef():freshFull());
  if(!from){Object.keys(o.picks).map(Number).sort((x,y)=>x-y).forEach(k=>{const sc=CH.scenes[k];if(sc&&sc.opts[o.picks[k]])applyPick(st,sc,k,o.picks[k])});
    if(o.quiz&&Array.isArray(o.quiz.v)&&CH.quiz)o.quiz.v.forEach((v,qi)=>{const x=CH.quiz[qi];if(!x||!st.dom[x.domain])return;st.dom[x.domain][1]+=3;st.dom[x.domain][0]+=3*qCred(x,v)})}
  ["score","m","flags","dom"].forEach(k=>{if(st[k]!==undefined)o[k]=st[k]});
  const base=exJ(load(TRACK,CH.num));recInto(S,o);recBase(S,key,base);return moved}
function freshRef(){return{step:-1,picks:{},m:{trust:50,conf:50,health:50},score:0,flags:{},dom:Object.fromEntries(DOMS.map(d=>[d,[0,0]]))}}
function freshFull(){return{pos:0,max:0,picks:{},m:{trust:50,conf:50,health:50},score:0,flags:{},dom:Object.fromEntries(DOMS.map(d=>[d,[0,0]])),drills:{},ex:null,quiz:null}}
function keyOf(tr,n){return COURSE.base+TRACKS[tr].key(n)}
function load(tr,n){const st=store.get("c"+keyOf(tr,n),null);if(st&&tr==="full")relayout(n,st);return st}
function persist(tr,n,st){store.set("c"+keyOf(tr,n),st);if(st===S)recLand(S,PROF.key("c"+keyOf(tr,n)),exJ(S),exJ(S));if(SYNC){const k=keyOf(tr,n),copy=JSON.parse(JSON.stringify(st));clearTimeout(syncTimer);syncTimer=setTimeout(()=>{delete SPEND[k];SYNC(k,copy)},400);SPEND[k]=[k,copy]}}
/* A quiz retake opened from the network map is a side visit: it keeps your Continue place where it was (2026-12-20). */
let REVISIT=null;
function revisiting(n){return !!REVISIT&&!REVISIT.arm&&REVISIT.co===COURSE.id&&TRACK==="full"&&n===REVISIT.n}
function save(){if(TRACK==="mock"){persistMock();return}const moved=chJoin();if(TRACK==="full"&&CH&&S){S.lx=labsOf(CH).length?1:0;const sx=splitMark(CH,S);if(sx)S.sx=sx;else delete S.sx;const bx=betweenMark(CH,S);if(bx)S.bx=bx;else delete S.bx}persist(TRACK,CH.num,S);if(!revisiting(CH.num)){store.set("cur",keyOf(TRACK,CH.num));store.set("lastplace."+COURSE.id,{t:TRACK,n:CH.num})}badgeSoon();return moved}
function chapters(){return TRACKS[TRACK].list()}
function globalFlags(){const G={};if(TRACK!=="full")return G;chNums(COURSE).forEach(n=>{if(n<CH.num){const st=load("full",n);if(st)Object.assign(G,st.flags||{})}});if(S&&S.flags)Object.assign(G,S.flags);return G}
function allStates(){const o={};(TRACK==="full"?chNums(COURSE):chapters().map(c=>c.num)).forEach(n=>{o[n]=n===CH.num?S:load(TRACK,n)});return o} // every chapter the book has (UX step 5): a chapter page can be up before the others arrive

/* ===== shared render helpers ===== */
function order(id,n){return window.HalcyonOrder.get(id,n)}
/* question types beyond single answer (qtypes.js, 2026-12-21). Every place that shows, scores or counts an item goes through these; for an item
   with no kind they are the old comparisons. MS.part and FS.part hold a pick that isn't finished (one of two chosen), and in practice mode one
   that isn't checked yet, so ans only ever holds whole answers and every count of answered questions stays true. */
const QT=window.HalcyonQ,qDone=QT.done,qOk=QT.right;
/* credit (Situational Judgment ratings, qtypes.js rate, 2026-12-24): an item counts from 0 to 1. Every type but a rating item is 0 or 1, so for them these sums
   are the old counts, whole numbers and all. A form that's all rating items (one judgment subtest) shows its points, 10 a situation; anywhere it's mixed with other
   items a situation counts as one question, with part credit. */
const qCred=QT.credit||((q,v)=>qOk(q,v)?1:0),qRate=QT.rate||(()=>false),qPts=QT.points||((q,v)=>[qOk(q,v)?1:0,1]),r1=x=>Math.round(x*10)/10;
const qSum=(qs,ans)=>r1(qs.reduce((t,q)=>t+qCred(q,ans(q)),0));
function qTally(qs,ans){return qs.length&&qs.every(qRate)?qs.reduce((t,q)=>{const [g,n]=qPts(q,ans(q));return {right:t.right+g,total:t.total+n,pts:true}},{right:0,total:0}):{right:qSum(qs,ans),total:qs.length,pts:false}}
const qSaid=(q,v)=>{if(!qRate(q))return qOk(q,v)?"Correct.":"Not quite.";const [g,n]=qPts(q,v);return `${g} of ${n} points.`};
const qLegend=q=>q.q+QT.askHTML(q),qBody=(q,name,key,val,show)=>QT.html(q,{name,key,val,show,draw:propHTML0});
const qPart=(H,id)=>(H.part||{})[id],qVal=(H,id)=>H.ans[id]!==undefined?H.ans[id]:qPart(H,id);
function qPut(H,q,v,hold){const P=H.part||{};delete P[q.id];if(qDone(q,v)&&!hold)H.ans[q.id]=v;else{delete H.ans[q.id];if(v!==-1)P[q.id]=v}if(Object.keys(P).length)H.part=P;else delete H.part}
function qPrune(H,byId){H.ans=QT.prune(H.ans,byId);if(H.part){H.part=QT.prune(H.part,byId);if(!Object.keys(H.part).length)delete H.part}return H}
const qBoxDone=it=>{const k=it.querySelector("[data-qk]");return k?k.dataset.done==="1":!!it.querySelector("input:checked")}; // an item on the page: is it answered
// a review's answer lines: yours, then the right one when yours wasn't
function qReview(q,H,key){const v=H.ans[q.id],ok=qOk(q,v);if(!QT.kind(q))return `<p class="${ok?"qright":"qwrong"}">Your answer: ${v!==undefined?optHTML(q.opts[v]):"none"}</p>${ok?"":`<p class="qright">Correct: ${optHTML(q.opts[q.a])}</p>`}`;
  const part=qPart(H,q.id);return `<p class="${ok?"qright":"qwrong"}">Your answer: ${v!==undefined?(qRate(q)?qPts(q,v).join(" of ")+" points":ok?"right":"not right"):part!==undefined?"not finished":"none"}</p>${qBody(q,"rv"+q.id,key,qVal(H,q.id),true)}`}
function buildOrders(){const groups=[],one=q=>!QT.kind(q); // the other kinds seed their own order (qtypes.js)

  (DATA().ref||[]).forEach(c=>groups.push({key:"ref"+c.num+"dec",items:c.scenes.map(sc=>({id:sc.id,n:sc.opts.length,correct:sc.opts.findIndex(o=>o.best)}))}));
  (DATA().full||[]).forEach(c=>{groups.push({key:"full"+c.num+"dec",items:c.scenes.map(sc=>({id:sc.id,n:sc.opts.length,correct:sc.opts.findIndex(o=>o.best)}))});groups.push({key:"full"+c.num+"quiz",items:c.quiz.map((q,qi)=>one(q)&&{id:"q"+c.num+"_"+qi,n:q.opts.length,correct:q.a}).filter(Boolean)});
    (window.HalcyonOrder.practice?window.HalcyonOrder.practice(c):[]).forEach(s=>groups.push({key:"full"+c.num+s.pid,items:s.items.map((q,i)=>one(q)&&{id:`${s.pid}q${c.num}_${i}`,n:q.opts.length,correct:q.a}).filter(Boolean)}))});
  const mq=[];(DATA().mock||[]).forEach(p=>p.questions.forEach((q,i)=>one(q)&&mq.push({id:"mq"+p.part.slice(0,3)+i,n:q.opts.length,correct:q.a})));groups.push({key:"mockbank",items:mq});
  window.HalcyonOrder.build(groups)}
buildOrders();
/* The header the narration speaks before a prop's body, built exactly as tools/voices.mjs propSpeech builds it ("A text from Maisie.", "An email from X. Subject: Y.", a doc's title).
   Some of those words aren't on the screen ("A text from"), so narAttach must not count them as words another reader would see. */
const PSAY_MON={JAN:"January",FEB:"February",MAR:"March",APR:"April",MAY:"May",JUN:"June",JUL:"July",AUG:"August",SEP:"September",SEPT:"September",OCT:"October",NOV:"November",DEC:"December"};
// full="table" reads a small table row by row, the same words tools/voices.mjs fullSay makes; full="other words" reads those
function fullWords(a,p){if(a.full!=="table"){const d=document.createElement("textarea");d.innerHTML=a.full;return d.value.trim()}
  const d=document.createElement("div");d.innerHTML=(/^<prop\s+(?:[^>"]|"[^"]*")*>([\s\S]*)<\/prop>$/.exec(p)||[])[1]||"";const R=[...d.querySelectorAll("tr")].map(r=>[...r.children].map(c=>c.textContent.replace(/\s+/g," ").trim()));return tableWords(R)}
const DMARK=["","one danger mark","two danger marks","three danger marks"];
function tableWords([H,...R]){return R.map(r=>r.map((c,i)=>!c?"":/^!{1,3}$/.test(c)?DMARK[c.length]:/^what$/i.test(H[i])||!H[i]?c:`${H[i]} ${c}`).filter(Boolean).join(", ")+".").join(" ")}
function propSay(a,p){const tc=x=>String(x||"").toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),units=x=>String(x||"").replace(/(\d+)\s*min\b/gi,(m,n)=>n+(n==="1"?" minute":" minutes")).replace(/(\d+)\s*s\b/gi,(m,n)=>n+(n==="1"?" second":" seconds"));
  if(a.full!==undefined)return fullWords(a,p||""); // full="...": the Full edition reads this, or the table itself; the Story edition reads say (tools/voices.mjs fullSay)
  if(a.say!==undefined){const d=document.createElement("textarea");d.innerHTML=a.say;return d.value.trim()} // say="...": the listener hears this instead of the prop (tools/voices.mjs, 2026-10-22)
  if(a.type==="doc"&&a.kind==="vlog"){const tp=(a.title||"").split(/\s*·\s*/),who=a.name||(tp[0]?tc(tp[0]):a.from||"someone"),where=a.station||(tp[1]?tc(tp[1]):"");
    return [`A log from ${who}${where?`, ${where}`:""}.`,a.sol?`Sol ${a.sol}.`:"",a.delay?`One way, ${units(a.delay)}.`:"",a.margin?`Margin, ${a.margin}.`:""].filter(Boolean).join(" ")}
  if(a.type==="doc"&&a.kind==="consolelog"){const T=a.title||"",mi=T.match(/L MINUS (\d+) DAYS/),pl=T.match(/L PLUS (\d+) DAYS/); // same heading as tools/voices.mjs (2026-10-22)
    const when=/LAUNCH DAY|L MINUS 0\b/.test(T)?"launch day":mi?`${mi[1]} days before launch`:pl?`${pl[1]} days after launch`:/PAGE 15\b/.test(T)?"the last page":null;
    if(when)return a.bare?when[0].toUpperCase()+when.slice(1)+".":`Ruth's console log, ${when}.`;
    return `Ruth's console log. ${T.split(/\s*·\s*/).map(x=>tc(x).replace(/\b[A-Z][a-z]{2,3}\b/g,w=>PSAY_MON[w.toUpperCase()]||w)).join(". ")}.`}
  if(a.type==="email")return `An email from ${a.from||"someone"}${a.subject?`. Subject: ${a.subject}`:""}.`;
  if(a.type==="chat")return `A message from ${a.from||"someone"}.`;
  if(a.type==="text")return `A text from ${a.from||"someone"}.`;
  if(a.type==="chart"&&window.HalcyonFigs&&HalcyonFigs.KINDS.includes(a.kind))return `${a.title?a.title+". ":""}${HalcyonFigs.say(a)}`; // picture figures speak their readings (figs.js, tools/voices.mjs)
  if(a.type==="doc"||a.type==="chart")return a.title?a.title+".":"";
  if(a.type==="img"){const t=String(a.alt||a.title||"").trim();return t?t.replace(/[.\s]*$/,"")+".":""} // an image figure speaks its alt text, else its title, never its markup (tools/voices.mjs)
  return ""}
// the open tag match is quote aware, so an attribute value may hold ">" (a network figure's edges="A>B")
// data-who="Walt" on a doc, email, text or chat (2026-12-03): its writer reads the body in the narration (tools/voices.mjs), so the body
// carries data-who and "Show who's speaking" puts the name on it (qa.js, components.css). The spoken header is the same as before
function propHTML(p){let h=propHTML0(p);const m=p.match(/^<prop\s+((?:[^>"]|"[^"]*")*)>/);if(!m)return h;const a={};m[1].replace(/(\w+)="([^"]*)"/g,(_,k,v)=>a[k]=v);const say=propSay(a,p);
  const W=(m[1].match(/(?:^|\s)data-who="([^"]+)"/)||[])[1];if(W&&/^(doc|email|text|chat)$/.test(a.type)&&a.kind!=="vlog"&&a.kind!=="consolelog")h=h.replace(/ class="(pb|bubble)"/,` class="$1" data-who="${esc(W)}"`);
  return say?h.replace(/^<(div|figure) class="prop/,(m,t)=>`<${t} data-say="${esc(say)}" class="prop`):h}
function propHTML0(p){const m=p.match(/^<prop\s+((?:[^>"]|"[^"]*")*)>([\s\S]*)<\/prop>$/);if(!m)return `<p>${p}</p>`;const a={};m[1].replace(/(\w+)="([^"]*)"/g,(_,k,v)=>a[k]=v);const body=m[2];
  if(a.type==="email")return `<div class="prop pemail"><div class="ph"><b>${esc(a.subject||"(no subject)")}</b><span>${esc(a.time||"")}</span></div><div class="pm"><span>From: ${esc(a.from||"")}</span>${a.to?`<span>To: ${esc(a.to)}</span>`:""}</div><div class="pb">${body}</div></div>`;
  if(a.type==="chat")return `<div class="prop pchat"><div class="pav">${esc((a.from||"?")[0])}</div><div><div class="pm"><b>${esc(a.from||"")}</b> <span>${esc(a.time||"")}</span></div><div class="pb">${body}</div></div></div>`;
  if(a.type==="text")return `<div class="prop ptext"><div class="pm">${esc(a.from||"")} · ${esc(a.time||"")}</div><div class="bubble">${body}</div></div>`;
  if(a.type==="doc"&&a.kind==="vlog"){const tp=(a.title||"").split(/\s*·\s*/),tc=x=>String(x||"").toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());const who=a.name||(tp[0]?tc(tp[0]):a.from||"Log"),where=a.station||(tp[1]?tc(tp[1]):"");
    const meta=[a.sol?`Sol ${esc(a.sol)}`:"",a.delay?`One way ${esc(a.delay)}`:""].filter(Boolean);
    return `<div class="prop pvlog" role="group" aria-label="${esc(who)}, recorded log"><div class="vh"><span class="vrec" aria-hidden="true"></span><span class="vwho"><b>${esc(who)}</b>${where?`<span>${esc(where)}</span>`:""}</span><span class="vtag">Recorded</span></div>${meta.length||a.margin?`<div class="vm">${meta.map(x=>`<span>${x}</span>`).join("")}${a.margin?`<span class="vmargin">Margin <b>${esc(a.margin)}</b></span>`:""}</div>`:""}<div class="pb">${body.split(/(?:<br\s*\/?>\s*){2,}/).map(x=>`<p>${x}</p>`).join("")}</div></div>`}
  if(a.type==="doc"&&a.kind==="consolelog")return `<div class="prop pconsole"><div class="ph"><b>${esc(a.title||"Console log")}</b></div><div class="pb">${body}</div></div>`;
  if(a.type==="doc")return `<div class="prop pdoc"><div class="ph"><b>${esc(a.title||"Document")}</b></div><div class="pb">${body}</div></div>`;
  if(a.type==="chart"){const num=x=>(x||"").split(",").map(Number).filter(v=>!isNaN(v));
    const fc=figChart(a,num);if(fc)return `<div class="prop pchart"><div class="ph"><b>${esc(a.title||"Chart")}</b></div>${fc.svg}${fc.legend?`<div class="legend">${fc.legend}</div>`:""}${body?`<div class="pb">${body}</div>`:""}</div>`;
    if(a.kind==="evm"){const pv=num(a.pv),ev=num(a.ev),ac=num(a.ac);const all=[...pv,...ev,...ac];const mx=Math.max(...all,1),n=Math.max(pv.length,ev.length,ac.length,2);
      const path=(arr)=>arr.map((v,i)=>`${i?"L":"M"}${40+i*(520/(n-1))} ${210-v/mx*180}`).join(" ");
      return `<div class="prop pchart"><div class="ph"><b>${esc(a.title||"Earned value")}</b></div><svg viewBox="0 0 600 240" role="img" aria-label="${esc(`${a.title||"chart"}. Planned value: ${pv.join(", ")}. Earned value: ${ev.join(", ")}. Actual cost: ${ac.join(", ")}.`)}"><path d="M40 210H580M40 20V210" stroke="currentColor" opacity=".3"/><path d="${path(pv)}" class="lpv"/><path d="${path(ev)}" class="lev"/><path d="${path(ac)}" class="lac"/></svg><div class="legend"><span class="kpv">Planned value</span><span class="kev">Earned value</span><span class="kac">Actual cost</span></div>${body?`<div class="pb">${body}</div>`:""}</div>`}
    const labels=(a.labels||"").split(","),vals=num(a.values),mx=Math.max(...vals,1);
    return `<div class="prop pchart"><div class="ph"><b>${esc(a.title||"Chart")}</b></div><div class="bars">${vals.map((v,i)=>`<div class="barrow"><span>${esc(labels[i]||"")}</span><span class="bt"><span style="width:${v/mx*100}%"></span></span><span class="num">${v}</span></div>`).join("")}</div>${body?`<div class="pb">${body}</div>`:""}</div>`}
  /* an image figure (pilot book, FAA-CT-8080-2H, 2026-11-07): <prop type="img" src="courses/pilot/figs/x.webp" title="..." alt="..." w="1400" h="1374"></prop>.
     The picture sits in a frame that follows the theme; a tap opens it full size to zoom (figZoom). alt is the reading for a screen reader.
     pause="0" (with say="", tools/pages.mjs) is a drawing put into a lesson that was already recorded: its title isn't in the words Listen follows, so none of them light up. */
  if(a.type==="img"){const t=a.title||"Figure",alt=a.alt||t,wh=+a.w>0&&+a.h>0?` width="${+a.w}" height="${+a.h}"`:"";
    return `<figure class="prop pimg${a.pause==="0"?" phush":""}"><div class="ph"><b>${esc(t)}</b><span class="pzhint" aria-hidden="true">Tap to zoom</span></div><button type="button" class="pzoom" data-zsrc="${esc(a.src||"")}" data-ztitle="${esc(t)}" data-zalt="${esc(alt)}" aria-label="${esc(t)}. Open full size"><img src="${esc(a.src||"")}" alt="${esc(alt)}" aria-label="${esc(alt)}" loading="lazy" decoding="async"${wh}></button>${body?`<figcaption class="pb">${body}</figcaption>`:""}</figure>`}
  return `<p>${body}</p>`}
/* figure charts for exam items (PMP mock, 2026-10-25). kind="cfd": every attribute other than type, kind, title and labels is one state,
   its values the band widths, stacked bottom up in the order written (done, testing, doing, backlog), so the top line is the total.
   kind="control": values plotted in order against mean, ucl and lcl lines. kind="network": nodes="A:3,B:5" (activity:duration) in columns
   by dependency depth, edges="A>B" as arrows. Every value is in the svg's aria-label for a screen reader. Returns null for other kinds. */
function figChart(a,num){const hf=window.HalcyonFigs&&HalcyonFigs.draw(a);if(hf)return {svg:hf.svg,legend:hf.legend||""}; // dials, plane, blocks, xytable (figs.js, AFOQT 2026-11-07)
  const tx=(x,y,s,o="")=>`<text x="${x}" y="${y}"${o?" "+o:""}>${esc(String(s))}</text>`,mid='text-anchor="middle"';
  const svg=(w,h,say,inner)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(say)}" class="fchart">${inner}</svg>`;
  if(a.kind==="cfd"){const L=(a.labels||"").split(","),skip=new Set(["type","kind","title","labels","say"]),S=Object.keys(a).filter(k=>!skip.has(k)).map(k=>({name:k[0].toUpperCase()+k.slice(1),v:num(a[k])}));
    const tot=L.map((_,i)=>S.reduce((s,x)=>s+(x.v[i]||0),0)),mx=Math.max(...tot,1),p=10**Math.floor(Math.log10(Math.max(mx/4,1))),st=[1,2,5,10].map(x=>x*p).find(x=>mx/x<=5),top=Math.ceil(mx/st)*st;
    const X=i=>60+i*(520/Math.max(L.length-1,1)),Y=v=>250-v/top*220;let base=L.map(()=>0),g="";
    for(let v=0;v<=top;v+=st)g+=`<line x1="60" x2="580" y1="${Y(v)}" y2="${Y(v)}" class="fgrid"/>`+tx(50,Y(v)+7,v,'text-anchor="end"');
    S.forEach((s,j)=>{const hi=base.map((b,i)=>b+(s.v[i]||0));g+=`<polygon class="cf${j%4}" points="${[...hi.map((v,i)=>X(i)+","+Y(v)),...base.map((v,i)=>X(i)+","+Y(v)).reverse()].join(" ")}"/>`;base=hi});
    L.forEach((l,i)=>g+=tx(X(i),280,l,mid));
    const say=`${a.title||"Cumulative flow"}. Stacked bands, bottom to top: ${S.map(s=>s.name).join(", ")}. `+L.map((l,i)=>`${l}: ${S.map(s=>`${s.name} ${s.v[i]}`).join(", ")}, total ${tot[i]}`).join(". ")+".";
    return {svg:svg(600,292,say,g),legend:S.map((s,j)=>`<span class="cf${j%4}">${esc(s.name)}</span>`).reverse().join("")}}
  if(a.kind==="control"){const v=num(a.values),m=+a.mean,u=+a.ucl,l=+a.lcl,lo=Math.min(l,...v),hi=Math.max(u,...v),pad=(hi-lo)*.12||1,n=v.length;
    const X=i=>40+i*(440/Math.max(n-1,1)),Y=y=>236-(y-lo+pad)/(hi-lo+2*pad)*216;let g=`<line x1="40" x2="480" y1="240" y2="240" class="fgrid"/>`;
    [["UCL",u,"flim"],["Mean",m,"fmean"],["LCL",l,"flim"]].forEach(([k,y,c])=>g+=`<line x1="40" x2="480" y1="${Y(y)}" y2="${Y(y)}" class="${c}"/>`+tx(490,Y(y)+7,`${k} ${y}`));
    g+=`<polyline class="fline" points="${v.map((y,i)=>X(i)+","+Y(y)).join(" ")}"/>`+v.map((y,i)=>`<circle cx="${X(i)}" cy="${Y(y)}" r="5.5" class="fdot"/>`).join("");
    v.forEach((_,i)=>{const big=i===0||(i+1)%5===0;g+=`<line x1="${X(i)}" x2="${X(i)}" y1="240" y2="${big?252:247}" class="fgrid"/>`+(big?tx(X(i),276,i+1,mid):"")});
    return {svg:svg(600,286,`${a.title||"Control chart"}. Mean ${m}, upper control limit ${u}, lower control limit ${l}. Samples 1 to ${n} in order: ${v.join(", ")}.`,g),legend:""}}
  if(a.kind==="network"){const N=(a.nodes||"").split(",").map(s=>{const [id,d]=s.split(":");return {id:id.trim(),d:(d||"").trim()}}).filter(x=>x.id),E=(a.edges||"").split(",").map(s=>s.split(">").map(x=>x.trim())).filter(e=>e.length===2&&e[0]&&e[1]);
    const dep={},depth=id=>{if(dep[id]==null){dep[id]=0;dep[id]=Math.max(0,...E.filter(e=>e[1]===id).map(e=>depth(e[0])+1))}return dep[id]};
    const rows={};N.forEach(x=>{x.c=depth(x.id);x.r=(rows[x.c]=(rows[x.c]||0)+1)-1});const cols=Math.max(0,...N.map(x=>x.c))+1,R=Math.max(1,...Object.values(rows)),W=96,H=60,h=R*96+12;
    const P={};N.forEach(x=>P[x.id]=[12+W/2+x.c*((600-24-W)/Math.max(cols-1,1)),h/2+(x.r-(rows[x.c]-1)/2)*96]);let g="";
    E.forEach(([s,t])=>{if(!P[s]||!P[t])return;const ax=P[s][0]+W/2,ay=P[s][1],bx=P[t][0]-W/2,by=P[t][1],t0=Math.atan2(by-ay,bx-ax),c=Math.cos(t0),sn=Math.sin(t0),hx=bx-13*c,hy=by-13*sn;
      g+=`<line x1="${ax}" y1="${ay}" x2="${hx}" y2="${hy}" class="farrow"/><polygon class="fhead" points="${bx},${by} ${hx-7*sn},${hy+7*c} ${hx+7*sn},${hy-7*c}"/>`});
    N.forEach(x=>{const [cx,cy]=P[x.id];g+=`<rect x="${cx-W/2}" y="${cy-H/2}" width="${W}" height="${H}" rx="9" class="fnode"/>`+tx(cx,cy-5,x.id,mid+' class="fnid"')+tx(cx,cy+21,x.d,mid)});
    return {svg:svg(600,h,`${a.title||"Network diagram"}. Activities and durations: ${N.map(x=>`${x.id} ${x.d}`).join(", ")}. Each arrow means the first activity finishes before the next starts: ${E.map(e=>`${e[0]} to ${e[1]}`).join(", ")}.`,g),legend:""}}
  return null}
function caseHTML(cs){return `<div class="qcase"><div class="kicker">${esc(cs.label||COURSE.caseLabel||"Case study")}</div><h3>${esc(cs.title||"Case")}</h3>${paras([].concat(cs.text||[]))}</div>`}
/* shared reading passages (LSAT Reading Comprehension, 2026-10-15): a chapter may define passages:{p1:{title,text:[paragraphs]}} and a
   quiz item may carry passage:"p1". The passage shows once above its run of consecutive items (again whenever the passage changes),
   as an open <details> so a phone reader can fold it away. Same in the review after checking, and in practice sets. */
function passageBefore(passages,x,prev){if(!x.passage||!passages)return "";if(prev&&prev.passage===x.passage&&prev.passages===x.passages)return "";const p=passages[x.passage];if(!p)return "";
  return `<details class="qpass" open><summary><span class="kicker">Passage</span> <b>${esc(p.title||"Read the passage")}</b></summary>${paras([].concat(p.text||[]))}</details>`}
function caseBefore(cases,x,seen,tag){if(!x.case||!cases)return "";const k=(tag||"")+x.case;if(seen.has(k))return "";const cs=cases.find(c=>c.id===x.case);if(!cs)return "";seen.add(k);return caseHTML(cs)} // a case cluster's scenario, once, before its first question
/* a quiz option may be a picture (AFOQT, 2026-11-07): an option string that starts with <prop draws through figChart at option size, inside
   span.qpic; a text option comes back untouched, so its markup is byte for byte what it was. Used at every place an option is shown. */
function optHTML(o){if(typeof o!=="string"||!/^<prop\s/.test(o))return o;const m=o.match(/^<prop\s+((?:[^>"]|"[^"]*")*)>/),a={};if(m)m[1].replace(/(\w+)="([^"]*)"/g,(_,k,v)=>a[k]=v);
  const fc=a.type==="chart"&&figChart(a,x=>(x||"").split(",").map(Number).filter(v=>!isNaN(v)));return `<span class="qpic">${fc?fc.svg:propHTML0(o)}</span>`}
/* a picture drill field (AFOQT Instrument Comprehension, 2026-12-04): {label, fig:"<prop dials>", pics:[four "<prop plane>"], answer:1 to 4}.
   The dials draw above four aircraft pictures, each a radio in one group per card (arrow keys move, Space picks), numbered 1 to 4 and
   named for a screen reader by the picture's reading in figs.js ("2. Aircraft climbing 10 degrees, ..."). The pick is stored as its number,
   a string, in the same vals array a typed field uses, so grading (answer and tol), saving and restoring work as before. */
/* a typed number (drills). A phone's number keypad may have no minus key (the iPhone's has only digits and a point), so on a touch screen every box gets a plus and minus button.
   Every box, not only the ones with a negative answer, or the button would give the sign away. A lab question sets its own keypad (lab.js kb:"text") */
function numBox(id,label,got,done){const v=got!==undefined&&got!==null?esc(got):"";if(done)return `<input id="${id}" inputmode="decimal" disabled value="${v}">`;
  const name=String(label||"").replace(/<[^>]*>/g,"").replace(/"/g,"&quot;").trim();return `<span class="numbox"><input id="${id}" inputmode="decimal" autocomplete="off" aria-label="${name}" value="${v}"><button type="button" class="numneg" data-neg="${id}" aria-label="Plus or minus, ${name}" aria-pressed="${/^[-\u2212]/.test(v)}">±</button></span>`}
const numFlip=v=>/^\s*[-\u2212\u2013]/.test(v)?v.replace(/^\s*[-\u2212\u2013]\s*/,""):"-"+v.trim(),numText=v=>String(v).replace(/[$,%\s]/g,"").replace(/[\u2212\u2013]/g,"-"); // a pasted minus sign or a phone's long dash is a minus too
document.addEventListener("pointerdown",e=>{if(e.target.closest&&e.target.closest("[data-neg]"))e.preventDefault()}); // the box keeps the focus, so the keypad stays up
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-neg]"),i=b&&$(b.dataset.neg);if(!i)return;e.preventDefault();i.value=numFlip(i.value);b.setAttribute("aria-pressed",String(i.value[0]==="-"));i.focus({preventScroll:true});i.setSelectionRange(i.value.length,i.value.length)});
document.addEventListener("input",e=>{const b=e.target.id&&document.querySelector(`[data-neg="${CSS.escape(e.target.id)}"]`);if(b)b.setAttribute("aria-pressed",String(/^\s*[-\u2212\u2013]/.test(e.target.value)))});
function drillPicsHTML(f,fi,got,ok){const done=ok!==null&&ok!==undefined,attrs=o=>{const a={},m=String(o).match(/^<prop\s+((?:[^>"]|"[^"]*")*)>/);if(m)m[1].replace(/(\w+)="([^"]*)"/g,(_,k,v)=>a[k]=v);return a};
  return `<fieldset class="qitem dpics" id="df${fi}"><legend>${f.label}</legend>${figHTML(f.fig)}<div class="dpicrow">${f.pics.map((p,pi)=>{const n=pi+1,say=window.HalcyonFigs?HalcyonFigs.say(attrs(p)):"",chosen=String(got??"")===String(n),right=n===f.answer;
    return `<label class="qopt dpic ${done?(right?"qright":chosen?"qwrong":""):""}"><input type="radio" name="dp${fi}" value="${n}" aria-label="${esc(n+". "+(say||"Aircraft "+n))}" ${done?"disabled":""} ${chosen?"checked":""}><span class="k">${n}</span><span aria-hidden="true">${optHTML(p)}</span></label>`}).join("")}</div>${done?`<span class="pill ${ok?"p-ok":"p-bad"}">${ok?"Correct":"Answer: "+f.answer}</span>`:""}</fieldset>`}
function drillPick(fi){const c=document.querySelector(`#df${fi} input[name="dp${fi}"]:checked`);return c?c.value:""}
function figHTML(p){return p?`<div class="qfig">${propHTML0(p)}</div>`:""} // an exam item's figure, fig:"<prop ...>", above its stem (mock, review, practice sets, chapter quizzes)
/* tap an image figure to see it full size (2026-11-07): a dialog over the page in the page's own colors, the picture fit to the width first;
   Zoom in shows it at its own pixel size to drag around, and pinch works too. Close, Escape or a route change shuts it and focus goes back. */
function figZoomClose(){const el=$("fzoom");if(!el)return;el.remove();document.documentElement.classList.remove("fzopen");const b=figZoom.back;figZoom.back=null;if(b&&b.isConnected)b.focus({preventScroll:true})}
function figZoom(btn){figZoomClose();const t=btn.dataset.ztitle||"Figure",alt=btn.dataset.zalt||t,el=document.createElement("div");
  el.className="fzoom";el.id="fzoom";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",t);
  el.innerHTML=`<div class="fzbar"><b>${esc(t)}</b><button type="button" class="btn small ghost" id="fzsize" aria-pressed="false">Zoom in</button><button type="button" class="btn small" id="fzclose">Close</button></div><div class="fzbody" id="fzbody"><img src="${esc(btn.dataset.zsrc||"")}" alt="${esc(alt)}" aria-label="${esc(alt)}"></div><p class="fzhelp">Pinch or tap Zoom in, then drag to look around.</p>`;
  document.body.appendChild(el);document.documentElement.classList.add("fzopen");figZoom.back=btn;
  const size=$("fzsize"),body=$("fzbody"),img=body.querySelector("img");
  body.tabIndex=-1;el.addEventListener("pointerup",()=>{if(!el.contains(document.activeElement))body.focus({preventScroll:true})}); // a click or drag on the picture keeps focus inside, so Escape still closes (QA 2026-11-07)
  const set=big=>{const fx=body.scrollLeft/Math.max(1,body.scrollWidth-body.clientWidth)||.5,fy=body.scrollTop/Math.max(1,body.scrollHeight-body.clientHeight)||0;
    el.classList.toggle("fzbig",big);size.setAttribute("aria-pressed",String(big));size.textContent=big?"Fit to screen":"Zoom in";
    if(big){body.scrollLeft=(body.scrollWidth-body.clientWidth)*fx;body.scrollTop=(body.scrollHeight-body.clientHeight)*fy}};
  size.onclick=()=>set(!el.classList.contains("fzbig"));img.ondblclick=()=>set(!el.classList.contains("fzbig"));$("fzclose").onclick=figZoomClose;
  el.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();figZoomClose()}else if(e.key==="Tab"){const f=[size,$("fzclose")],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?f.length-1:1))%f.length].focus()}});
  $("fzclose").focus()}
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest(".pzoom");if(b){e.preventDefault();figZoom(b)}});
window.addEventListener("hashchange",figZoomClose);
const SCENE_MARK=/^\s*<!--(?:scene|sfx:[a-z0-9-]+)-->\s*$/,HOLD_MARK=/^\s*<!--hold:[\d.]+-->\s*$/,PIC_MARKS=/(?:<!--pic:[a-z0-9]+-->)+$/;  // PIC_MARKS: the scene pictures that come right after this paragraph (artIn). The other two: a scene break or sound effect marker (tools/pages.mjs, docs/NARRATION_GATES.md AUDIO_V3, tools/sfx.py): narration only, never a paragraph on screen
function paras(arr,brk){arr=arr.map(p=>typeof p==="string"?p.replace(/<!--m:[a-z]+-->/g,""):p);/* MOOD_MARK: how the narrator sounds from here on (tools/voices.mjs), a note to the recorder, taken out before anything looks at the paragraph */const one=p=>brk&&SCENE_MARK.test(String(p))?`<div class="scbreak" role="presentation"></div>`:/^<prop\s/.test(p)?propHTML(p):HOLD_MARK.test(p)?`<div class="holdgap" aria-hidden="true"></div>`:`<p>${p}</p>`;return `<div class="story">${arr.filter(p=>!SCENE_MARK.test(String(p))||brk&&/<!--scene-->/.test(p)).map(p=>{const m=PIC_MARKS.exec(p);return m?one(p.slice(0,m.index))+m[0].replace(/<!--pic:([a-z0-9]+)-->/g,(_,id)=>sceneArt(id,"inpic")):one(p)}).join("")}</div>`}
/* pictures that sit after a paragraph, not at the top of the page (2026-12-29): a book's art-places.js says which, by chapter and page ("open", a decision's id, a story page's id, "end") */
function artIn(page,text){const P=TRACK==="full"&&CH&&DATA().places,L=P&&P[CH.num]&&P[CH.num][page];return L?HalcyonOrder.pictures(text,L):text}
/* a page that stops (<!--hold:5.5--> between two paragraphs of a scene's text, tools/pages.mjs, 2026-12-21): the paragraph before the marker is the
   last thing on its page, with blank space and one small wordless arrow under it; the tap opens the rest, and nothing sits above it. Both sides are in
   the page the whole time, one hidden, so it isn't a step (saved spots, step counts and bookmarks don't change) and the narration still maps every word.
   A decision that's already made shows the whole text with a wide gap, and so does a marker anywhere but a scene or a story page between decisions (holdPage). */
const HOLD={k:null,n:0,ahead:false}; // k: the scene whose second side is open
function holdK(id){return `${BID()}.${CH.num}.${id}`}
function holdAt(text,picked){const k=TRACK==="full"&&picked===undefined?text.findIndex(p=>HOLD_MARK.test(String(p))):-1;return k>0&&k<text.length-1?k:-1}
function holdSplit(top,text,rest,k,id){return `<div class="holda" data-hold="${esc(id)}">${top}${paras(text.slice(0,k))}</div><button type="button" class="holdgo" id="holdgo" aria-label="Continue"><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button><div class="holdb" tabindex="-1">${paras(text.slice(k+1))}${rest}</div>`}
/* a story page between decisions (chapter.between) can stop more than once. The sides are the same .holda, .holdgo and .holdb, with a .holdb for each stop, and .holdn on the
   page shows only the one that's open. With one stop this is the scene's page, class for class. HOLD.n: the open side, 0 the first */
const HOLD_GO=`<button type="button" class="holdgo" aria-label="Continue"><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button>`;
function holdPage(top,text,rest,id,past){const at=past?[]:text.map((p,k)=>HOLD_MARK.test(String(p))&&k>0&&k<text.length-1?k:-1).filter(k=>k>=0);if(!at.length)return top+paras(text,true)+rest;
  const part=n=>paras(text.slice(n?at[n-1]+1:0,at[n]),true);return `<div class="holda" data-hold="${esc(id)}">${top}${part(0)}</div>`+at.map((_,n)=>`${n?HOLD_GO:HOLD_GO.replace('class="holdgo"','class="holdgo" id="holdgo"')}<div class="holdb" tabindex="-1">${part(n+1)}${n===at.length-1?rest:""}</div>`).join("")}
const holdSides=()=>[...$("page").querySelectorAll(".holda,.holdb")];
function holdShow(n){const pg=$("page"),L=holdSides(),many=L.length>2;pg.classList.toggle("holdon",n>0);pg.classList.toggle("holdn",many);if(many){const go=pg.querySelectorAll(".holdgo");L.forEach((x,k)=>{x.classList.toggle("on",k===n);if(go[k])go[k].classList.toggle("on",k===n)})}}
function holdTurn(to,auto){const L=holdSides(),was=HOLD.n||0,n=to===true?was+1:+to;if(L.length<2||!L[n]||n===was)return;const a=L[was],b=L[n];HOLD.k=n?holdK(L[0].dataset.hold):null;HOLD.n=n;holdShow(n);
  if(!n){if(!auto)turnTo();return}
  if(!auto){const w=NAR.lastw,ws=a.querySelectorAll(".story .w");HOLD.ahead=!NAR.audio.paused&&!!w&&!b.contains(w)&&w!==ws[ws.length-1];if(HOLD.ahead)NAR.free=true;b.focus({preventScroll:true})} // read on ahead of the voice: it catches up by itself. During the silence the voice is right there
  pageScroll(()=>{if(!b.isConnected)return;scrMine(150);window.scrollTo({top:Math.max(0,Math.round(b.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(b).scrollMarginTop)||0))),behavior:"auto"})},auto)}
function holdWire(){const L=holdSides(),same=!!L.length&&HOLD.k===holdK(L[0].dataset.hold);HOLD.n=same?Math.min(HOLD.n||0,L.length-1):0;holdShow(HOLD.n);$("page").querySelectorAll(".holdgo").forEach(g=>g.onclick=()=>holdTurn(true))}
// the voice reached a word: show the side it's on, unless the reader has gone their own way (force: they asked to follow it)
function holdFollow(w,force){const x=w.closest(".holda,.holdb"),n=x?holdSides().indexOf(x):-1;if(n<0)return;if(NAR.want!=null&&!force)return;/* a seek hasn't landed yet: this word isn't where the voice is going */if(n>0&&n>=(HOLD.n||0)&&HOLD.ahead){HOLD.ahead=false;NAR.free=false}if(force)HOLD.ahead=false;if(force||!NAR.free)holdTurn(n,true)}
function videoCard(v,label){if(!v||!v[0])return "";return `<div class="video"><div class="vhead"><span class="tag dom">${label}</span><b>${esc(v[1])}</b><span class="prog">${esc(v[2])} · ${esc(v[3])}</span></div><div class="vframe"><button type="button" data-vid="${esc(v[0])}" aria-label="Play video: ${esc(v[1])}" style="background-image:url('https://i.ytimg.com/vi/${esc(v[0])}/hqdefault.jpg')"><span class="play">▶ Play here</span></button></div></div>`}
function wireVideos(){$("page").querySelectorAll("[data-vid]").forEach(b=>b.onclick=()=>{const f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+b.dataset.vid+"?autoplay=1&rel=0";f.title=b.getAttribute("aria-label");f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;b.replaceWith(f)})}
function episodeCard(c){return ""}  // whole-chapter file now lives on the Listen page as a download link (10/10)
function episodeCardOld(c){if(!c.episode)return "";return `<div class="episode"><div class="prog">Whole chapter as one audio file · ${esc(c.episode.len)}</div><p class="prog mt1">For the car or the gym. In the app, use the Listen button at the bottom of the screen instead.</p><audio controls preload="metadata" src="${esc(AU(R(c.episode.src)))}" onerror="this.closest('.episode').hidden=true"></audio></div>`}
/* Page scrolls the app starts itself (page turn to the top, the narration's follow-the-reading) wait while the reader is scrolling by hand.
   On iOS a window scroll started from script during a finger or momentum scroll, or one long smooth scroll cut off by another, can leave
   position:fixed layers (the player bar) drawn at a stale offset, mid-screen, until the scroll settles (2026-10-12 bug report). */
const SCR={touch:false,tAt:0,user:0,mine:0,later:null,timer:0,auto:false};
function scrHand(){const n=performance.now();if(SCR.touch&&n-SCR.tAt>5000)SCR.touch=false;return SCR.touch||n-SCR.user<400} // a lost touchend never blocks for good
function scrBusy(){return scrHand()||!!SCR.later||performance.now()<SCR.mine} // a page turn still waiting goes first
function scrMine(ms){SCR.mine=performance.now()+ms}
function scrIdle(){clearTimeout(SCR.timer);if(!SCR.later)return;if(scrHand()){SCR.timer=setTimeout(scrIdle,150);return}const f=SCR.later;SCR.later=null;f()}
function pageScroll(f,wait){if(wait&&scrHand()){SCR.later=f;scrIdle();return false}SCR.later=null;f();return true}
addEventListener("touchstart",()=>{SCR.touch=true;SCR.tAt=performance.now()},{passive:true,capture:true});
["touchend","touchcancel"].forEach(ev=>addEventListener(ev,e=>{SCR.touch=!!(e.touches&&e.touches.length);scrIdle()},{passive:true,capture:true}));
["touchmove","wheel"].forEach(ev=>addEventListener(ev,()=>{SCR.tAt=performance.now();SCR.mine=0},{passive:true,capture:true})); // the reader took over: the scrolls that follow are theirs
// only a real window scroll under a finger (and the momentum after it) counts as a hand scroll: a tap, or a scroll inside the rail or a panel, never does
addEventListener("scroll",()=>{const n=performance.now();if(n>=SCR.mine&&(SCR.touch||n-SCR.user<1500))SCR.user=n},{passive:true});
addEventListener("hashchange",()=>{SCR.later=null});
window.__scr=SCR; // for the iPhone tests
// a page turn: a short hop glides, a long one jumps (a long smooth scroll to the top is the kind iOS can leave the bar behind on)
function top(){const auto=SCR.auto;SCR.auto=false;pageScroll(()=>{const far=scrollY>innerHeight*1.5;scrMine(far?150:700);window.scrollTo({top:0,behavior:far?"auto":"smooth"})},auto)} // only a Keep going turn waits for the hand; a tapped Next scrolls at once
/* a turn inside a chapter lands where the new step starts (#stepstart, just under the chapter's step bar; its scroll-margin-top clears the
   status bar), not at the page top under the nav. The nav and the step bar sit just above, one flick away. */
function turnTo(){const a=$("stepstart");if(!a)return top();const auto=SCR.auto;SCR.auto=false;pageScroll(()=>{const y=Math.max(0,Math.round(a.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(a).scrollMarginTop)||0))),far=Math.abs(scrollY-y)>innerHeight*1.5;scrMine(far?150:700);window.scrollTo({top:y,behavior:far?"auto":"smooth"})},auto)} // window.scrollTo like top(): a far turn jumps, never a long smooth scroll iOS can leave the bar behind on
function applyPick(st,sc,i,j){const o=sc.opts[j];st.picks[i]=j;st.score+=o.s;for(const k in (o.d||{}))st.m[k]=clamp(st.m[k]+o.d[k]);st.dom[sc.domain][0]+=o.s;st.dom[sc.domain][1]+=3;if(o.flag)st.flags[o.flag]=true;if(TRACK==="ref"&&CH.num===1&&i===0&&j===1)st.flags.allhands=true}
function sceneHTML(sc,i,n,picked,stateForText){
  const SM=TRACK==="full"&&STORY();let h=sceneArt(sc.id)+`<div class="kicker">Chapter ${CH.num} · ${SM?"What do you do?":`Decision ${i+1} of ${n}${sc.task&&TASKNAMES[sc.task]?` · ${sc.task} ${TASKNAMES[sc.task]}`:""}`}</div><h2>${esc(sc.title||sc.task)}</h2>`;const text=artIn(sc.id,sc.text(stateForText,allStates(),globalFlags())),q=sc.q?[`<b class="dq">${esc(sc.q)}</b>`]:[],hk=holdAt(text,picked),top=h;
  h=(hk<0?h+paras([...text,...q]):"")+`<div class="choices" role="group" aria-label="Choices">`;
  order(sc.id,sc.opts.length).forEach((j,pos)=>{const o=sc.opts[j];const cls=picked===undefined?"":(j===picked?"picked":"")+(o.best&&picked!==undefined?" best":"");h+=`<button class="choice ${cls}" data-j="${j}" type="button"${picked!==undefined?" disabled":""}><span class="k">${"ABCDE"[pos]}</span><span>${optHTML(o.t)}</span></button>`});
  h+=`</div>`;if(hk>=0)return holdSplit(top,[...text,...q],h,hk,sc.id);
  if(picked!==undefined){const o=sc.opts[picked],best=sc.opts.find(x=>x.best),lead=LEADS()[o.s][i%3];
    const ruth=`<div class="mentor"><div class="who">${MENTOR_FULL()}</div>${paras([lead+" "+o.why])}${o.best?"":paras(["<b>The best answer:</b> "+optHTML(best.t)+" "+best.why])}<div class="tags"><span class="tag dom">${sc.domain}</span><span class="tag">${esc(sc.task&&TASKNAMES[sc.task]?sc.task+" "+TASKNAMES[sc.task]:sc.task)}</span></div></div>`;
    h+=`<div class="outcome">${SM?"":`<span class="verdict v${o.s}">${o.s===3?"Best answer · +3":o.s===1?"Partial · +1":"Missed · +0"}</span>`}${paras([o.after])}${SM?`<details class="ruthtake"><summary>${MENTOR()}'s take</summary>${ruth}</details>`:ruth}${SM?"":videoCard((CH.videos||{})[sc.id],"Watch")}<div class="bar"><button class="btn" id="next" type="button">Next</button><button class="linkbtn redo" id="redo" type="button">Redo this decision</button></div></div>`}
  return h;
}

/* ===== refresher track ===== */
function refRender(){
  const n=CH.scenes.length;
  if(S.step<0){
    $("page").innerHTML=chapterArt()+`<div class="kicker">Refresher · Chapter ${CH.num}</div><h1>${CH.title}</h1>${paras(CH.opening)}${episodeCard(CH)}<div class="bar"><button class="btn" id="go" type="button">Begin</button></div>`;
    $("go").onclick=()=>{S.step=0;save();render()};return}
  if(S.step>=n)return refEnd();
  const i=S.step,sc=CH.scenes[i];$("page").innerHTML=sceneHTML(sc,i,n,S.picks[i],S);wireVideos();
  if(S.picks[i]===undefined)$("page").querySelectorAll(".choice").forEach(b=>b.onclick=()=>{applyPick(S,sc,i,+b.dataset.j);save();render();const o=document.querySelector(".outcome");if(o&&$("page").contains(o)){scrMine(700);o.scrollIntoView({behavior:"smooth",block:"start"})}});
  else{$("next").textContent=i+1<n?"Next":"Finish the chapter";$("next").onclick=()=>{S.step=i+1;save();render();top()};$("redo").onclick=()=>{const p={...S.picks};delete p[i];const st=freshRef();Object.keys(p).map(Number).sort((a,b)=>a-b).forEach(k=>applyPick(st,CH.scenes[k],k,p[k]));st.step=i;st.rd=(S.rd||0)+1;if(S.doneAt)st.doneAt=S.doneAt;S=recCarry(st,S);save();render();top()}}
}
function refEnd(){
  const n=CH.scenes.length,weak=DOMS.map(d=>[d,S.dom[d][1]?S.dom[d][0]/S.dom[d][1]:1]).sort((a,b)=>a[1]-b[1])[0];
  const missed=CH.scenes.map((sc,i)=>[sc,S.picks[i]]).filter(([sc,p])=>p!==undefined&&sc.opts[p].s<3);const nxt=chapters().find(c=>c.num===CH.num+1);
  $("page").innerHTML=`<div class="kicker">Refresher · Chapter ${CH.num} · Debrief</div><h1>${CH.title}</h1>${paras(CH.closing(S,allStates(),globalFlags()))}
   <div class="end-grid"><div class="card"><h3>Score</h3><div class="big">${S.score}/${n*3}</div></div>${METERS_OF().map(([k,l])=>`<div class="card"><h3>${l}</h3><div class="big">${S.m[k]}</div></div>`).join("")}</div>
   <h2>What to study next</h2><div class="story"><p>${weak[1]<1?`Your weakest area this chapter was <b>${weak[0]}</b> at ${Math.round(weak[1]*100)} percent.`:"You got every question right in every area this chapter."}${missed.length?" The decisions to revisit:":" You found the best answer every time."}</p></div>
   ${missed.length?`<ul class="story listin">${missed.map(([sc])=>`<li>${sc.task} (${sc.domain})</li>`).join("")}</ul>`:""}
   ${videoCard(CH.deeper,"Go deeper")}${episodeCard(CH)}
   <div class="bar">${nxt?`<button class="btn" id="nextch" type="button">Chapter ${nxt.num}: ${nxt.title}</button>`:""}<button class="btn ghost" id="replay" type="button">Replay chapter ${CH.num}</button></div>`;
  wireVideos();$("replay").onclick=()=>{S=recCarry(freshRef(),S);save();render();top()};if(nxt)$("nextch").onclick=()=>openChapter("ref",nxt.num);
}

/* ===== full course track ===== */
const STORY=()=>store.get("storymode",false);
/* a lesson in two halves (lesson.split, read by HalcyonOrder.lessonSplit in order.js, 2026-12-24): part two is a page of its own, "lesson2", right before the
   decision it names (Focus mode keeps the halves together at the end). A chapter without the field has one lesson page, exactly as before */
const lessonSplit=c=>window.HalcyonOrder.lessonSplit?window.HalcyonOrder.lessonSplit(c):null,isLesson=k=>k==="lesson"||k==="lesson2";
const lessonSecs=(c,k)=>{const S2=lessonSplit(c);return S2?(k==="lesson2"?S2.two:S2.one):c.lesson.sections.map((_,i)=>i)}; // the section numbers on a lesson page
const lessonHalf=(c,k)=>lessonSplit(c)?(k==="lesson2"?", part two":", part one"):"";
/* a story page between two decisions (chapter.between, read by HalcyonOrder.between in order.js, 2026-12-24): {k:"between",i (the decision it follows),p (its page id, "b9")}. It comes
   right after that decision, before a drill, an exercise or a lesson that follows the same one, and it opens once the decision's answered. st.bx is st.sx again for these: the
   page ids the place was saved with, then the place, so a chapter that gains a page keeps everyone where they were */
/* lesson.first (order.js lessonFirst): the lesson, or its part one, is the chapter's first page and the opening follows. Focus mode keeps its own order, story first.
   headPid is the chapter's first page: the "Previously" card sits there and Listen reads it first, as in the Audiobook */
const lessonFirst=c=>!!(window.HalcyonOrder.lessonFirst&&window.HalcyonOrder.lessonFirst(c)),headPid=()=>CH&&TRACK==="full"&&!STORY()&&lessonFirst(CH)?"lesson":"open";
const betweens=c=>window.HalcyonOrder.between?window.HalcyonOrder.between(c):[],betweenOf=(c,p)=>betweens(c).find(b=>b.pid===p);
/* a practice set (chapter.practice, order.js practice): {k:"practice",i,p:"p4"}. A study page, so it's always open, and in Focus mode it waits with the drills. It's in st.bx too */
const practices=c=>window.HalcyonOrder.practice?window.HalcyonOrder.practice(c):[],practiceOf=(c,p)=>practices(c).find(x=>x.pid===p),placedPids=c=>[...betweens(c),...practices(c)].map(x=>x.pid);
const betweenMark=(c,st)=>{const B=placedPids(c);return B.length?`${B.join()}:${st.pos||0}.${st.max||0}`:undefined},stepKey=x=>x?x.p?x.p:x.k+(x.i??x.j??""):"";
function steps(c,lx,sx,bx){const out=stepsBase(c);(bx||placedPids(c)).slice().reverse().forEach(p=>{const i=parseInt(p.slice(1),10),set=p[0]==="p",at=set&&STORY()?out.findIndex(x=>["practice","exercise","quiz"].includes(x.k))-1:out.findIndex(x=>x.k==="scene"&&x.i===i);if(at>=0)out.splice(at+1,0,{k:set?"practice":"between",i,p})});{const S2=sx===undefined?lessonSplit(c):sx==null?null:{i:sx};if(S2){const l=out.findIndex(x=>x.k==="lesson");out.splice(STORY()?l+1:out.findIndex(x=>x.k==="scene"&&x.i===S2.i),0,{k:"lesson2"})}}if(lx===undefined?labsOf(c).length:lx){const e=out.findIndex(x=>x.k==="exercise");out.splice(e>=0?e+1:out.findIndex(x=>x.k==="quiz"),0,{k:"labs"})}return out}
function stepsBase(c){if(STORY()){const out=[{k:"open"}];c.scenes.forEach((sc,i)=>out.push({k:"scene",i}));out.push({k:"end"},{k:"lesson"});(c.drills||[]).forEach((d,j)=>out.push({k:"drill",j}));if(c.exercise)out.push({k:"exercise"});out.push({k:"quiz"});return out}
  // lesson.after (a scene id): the lesson plays after that scene and its drills, so a chapter that opens on a crisis doesn't stop for it (Hearth, 2026-12-14)
  const LA=c.lesson&&c.lesson.after&&c.scenes.some(sc=>sc.id===c.lesson.after)?c.lesson.after:null;
  const out=LA?[{k:"open"}]:lessonFirst(c)?[{k:"lesson"},{k:"open"}]:[{k:"open"},{k:"lesson"}];c.scenes.forEach((sc,i)=>{out.push({k:"scene",i});(c.drills||[]).forEach((d,j)=>{if(d.after===sc.id)out.push({k:"drill",j})});if(c.exercise&&c.exercise.after===sc.id)out.push({k:"exercise"});if(LA===sc.id)out.push({k:"lesson"})});out.push({k:"quiz"},{k:"end"});return out}
/* saved places are step indexes; when a chapter gains (or loses) its Labs step, map the old index to the same step in the new list (st.lx records which list it was saved with) */
/* the same for a lesson split in two (st.sx = "<index of the decision part two comes before>:<pos>.<max>", missing = one lesson page). The place is in it
   because an app from before the split keeps the field but saves its own page numbers: a place that doesn't match was written by one, on the old list.
   Whoever had read the lesson has read both halves, so its tick carries over to part two, and so does an Undo */
const splitMark=(c,st)=>{const S2=lessonSplit(c);return S2?`${S2.i}:${st.pos||0}.${st.max||0}`:undefined};
function relayout(n,st){const c=TRACKS.full.list().find(x=>x.num===n);if(!c)return;const want=labsOf(c).length?1:0,S2=lessonSplit(c),m=/^(\d+):(\d+)\.(\d+)$/.exec(st.sx||""),old=m&&+m[2]===(st.pos||0)&&+m[3]===(st.max||0)&&+m[1]<c.scenes.length?+m[1]:null,now=S2?S2.i:null,mb=/^([bp\d_,]+):(\d+)\.(\d+)$/.exec(st.bx||""),nowB=placedPids(c),oldB=mb&&+mb[2]===(st.pos||0)&&+mb[3]===(st.max||0)?mb[1].split(","):[];
  if((st.lx||0)===want&&old===now&&oldB.join()===nowB.join())return;
  if(now!==null&&old===null&&typeof st.lr2!=="boolean"){const p=steps(c,!!st.lx,null,oldB).findIndex(x=>x.k==="lesson");if(typeof st.lr==="boolean")st.lr2=st.lr;else if(p<(st.max||0))st.lr2=true}if(now===null)delete st.lr2;
  const kf=stepKey,a=steps(c,!!st.lx,old,oldB),b=steps(c,!!want,now,nowB),ix=k=>b.findIndex(x=>kf(x)===k),mp=p=>{const k=kf(a[Math.min(p||0,a.length-1)]);return Math.max(0,k==="lesson2"&&ix(k)<0?ix("lesson"):/^[bp]\d/.test(k)&&ix(k)<0?ix("scene"+parseInt(k.slice(1),10)):ix(k))};st.pos=mp(st.pos);st.max=mp(st.max);st.lx=want;if(now===null)delete st.sx;else st.sx=splitMark(c,st);const bx=betweenMark(c,st);if(bx)st.bx=bx;else delete st.bx}
function prefsNow(){return {story:!!STORY(),amb:!!AMB.on,ambvol:AMB.vol,at:Date.now()}}
function savePrefs(){lput({prefs:prefsNow()})}
/* the account's reader settings at boot, from the book the app starts in, or a retired one it stands in for (its replacement, or no book has replaced it yet) when those are newer: the settings are kept per book, and retiring one shouldn't lose them */
function bootPrefs(){let p=lget().prefs;COURSES.filter(c=>c.retired&&(successor(c)||COURSE)===COURSE).forEach(c=>{const q=withCourse(c,()=>lget().prefs);if(q&&(!p||(q.at||0)>(p.at||0)))p=q});return p}
function applyPrefs(p){if(!p)return;if(p.amb!==undefined){AMB.on=!!p.amb;store.set("amb",AMB.on)}if(p.ambvol){AMB.vol=p.ambvol;store.set("ambvol",AMB.vol)}ambUI();if(p.story!==undefined&&!!p.story!==!!STORY())setStoryMode(!!p.story,true);const t=$("storytoggle");if(t)t.checked=STORY()}
function setStoryMode(on,fromSync){const keyOf=stepKey;let cur=null;if(TRACK==="full"&&CH&&S)cur=keyOf(steps(CH)[S.pos]);store.set("storymode",on);
  if(cur!==null){const ns=steps(CH);const idx=ns.findIndex(x=>keyOf(x)===cur);S.pos=Math.max(0,idx);S.max=Math.max(S.max||0,S.pos);save()}if(!fromSync)savePrefs();if(TRACK==="full"||TRACK==="ref")render()}
function fullGo(p,jump){const L=steps(CH);if(p>S.pos){const k=(L[S.pos]||{}).k;if(k==="lesson"&&S.lr===false)delete S.lr;if(k==="lesson2"&&S.lr2===false)delete S.lr2}store.set(`readat.${BID()}.${CH.num}`,Date.now());if(p>=L.length)p=L.findIndex(x=>x.k==="end");S.pos=p;HOLD.k=null;S.max=Math.max(S.max||0,p);if(p>=L.length-1&&!S.doneAt)S.doneAt=new Date().toISOString();save();if(jump)recapResumeMark();render();turnTo()} // doneAt: the chapter's completion date, shown on the certificate
/* chapter sections: names, the lock rule (study items always open, story in order), and the list used by Contents, the side menu and ⏭ */
function secName(c,pid){if(pid==="open")return "Opening";if(pid==="labs")return "Labs";if(isLesson(pid))return LESSON(c&&c.num)+(c?lessonHalf(c,pid):"");if(pid==="end")return "Chapter ending";if(/^b\d/.test(pid)){const b=c&&betweenOf(c,pid);return b&&b.title||"The story"}const i=+String(pid).slice(1),sc=c&&c.scenes[i];return `Decision ${i+1}${sc?": "+(sc.title||sc.task):""}`}
function secLabel(c,x){return x.k==="scene"?secName(c,"s"+x.i):x.k==="drill"?`Drill: ${c.drills[x.j].title}`:x.k==="exercise"?`Exercise: ${c.exercise.title}`:x.k==="practice"?`Practice: ${(practiceOf(c,x.p)||{}).title}`:x.k==="quiz"?"Quiz":x.k==="labs"?`Labs (${labsOf(c).length}, optional)`:secName(c,x.p||x.k)}
function secOpen(p){const x=steps(CH)[p];if(!x)return false;if(["open","lesson","lesson2","drill","exercise","practice","quiz","labs"].includes(x.k))return true;
  let f=CH.scenes.findIndex((_,i)=>S.picks[i]===undefined);if(f<0)f=CH.scenes.length; // first decision not yet answered
  return x.k==="scene"?x.i<=f:x.k==="between"?x.i<f:(f>=CH.scenes.length||p===S.pos)}
function secDone(x,p){return x.k==="scene"?S.picks[x.i]!==undefined:x.k==="drill"?!!(S.drills&&S.drills[x.j]):x.k==="exercise"?!!S.ex:x.k==="quiz"?!!S.quiz:x.k==="labs"?labsDone(CH,S):x.k==="end"?CH.scenes.every((_,i)=>S.picks[i]!==undefined)&&(p<(S.max||0)||!!S.doneAt&&(S.max||0)>=p):bpPageDone(CH,S,x,p)} // the opening, the lesson and the ending: once the reader has moved past them, as the book's progress counts them. The ending also needs every decision answered (until then it's locked), and where it's the last page, reaching it with the chapter finished (doneAt) counts; a replay starts it over
/* "Mark as read" on the lesson (12/24): S.lr in the chapter's saved state, so it syncs with it and a chapter reset or replay clears it. true: read.
   false: the reader took it back, which holds until they go on from the lesson again. Missing (every state saved before this): moved past it or not.
   It ticks the section and counts in the book's progress and time left. It never touches the locks, the score, S.max or the study log. */
/* a lesson in two halves has a tick for each: S.lr for part one, S.lr2 for part two, both for the lesson page on screen */
function lessonHere(){const L=steps(CH),x=L[Math.min(S.pos,L.length-1)];return x&&x.k==="lesson2"?"lesson2":"lesson"}
function lessonRead(){const k=lessonHere(),p=steps(CH).findIndex(x=>x.k===k);return p>=0&&secDone({k},p)}
function lessonReadHTML(){const on=lessonRead();return on?`<span class="lread" id="lread"><svg class="nic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Marked as read</span><button class="btn ghost" id="lreadbtn" type="button" data-on="1" aria-label="Undo, mark the lesson as not read">Undo</button>`:`<button class="btn ghost" id="lreadbtn" type="button">Mark as read</button>`}
function lessonReadWire(){const b=$("lreadbtn");if(!b)return;b.onclick=()=>{const on=!b.dataset.on;S[lessonHere()==="lesson2"?"lr2":"lr"]=on;save();const w=$("lreadw");w.innerHTML=lessonReadHTML();lessonReadWire();$("lreadbtn").focus({preventScroll:true});$("lreadsay").textContent=on?"Lesson marked as read":"Lesson marked as not read";renderRail();try{bookBarSync()}catch(e){console.error(e)}}}
/* the chapter header (UX step 3): one row in place of the phase strip, the step dots, Contents, Where am I and Story so far */
function chHeadHTML(st){const n=Math.min(S.pos,st.length-1)+1,lab=recapCh()?"Where am I, story so far and contents":"Contents",wh=!!whereData();
  return `<div class="chhead" id="chhead"><p class="chtitle"><span class="chn">Ch ${CH.num}</span> <span class="cht">${CH.title}</span></p><button type="button" class="chsheetbtn" id="chsheetbtn" aria-haspopup="dialog" aria-label="Page ${n} of ${st.length}. ${lab}"><span class="chpos">${n} of ${st.length}</span><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button><button type="button" class="chlisten" id="chlisten" data-bk="${COURSE.id}" hidden><svg class="nic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>Listen</button>${bmBtnHTML("bmbtn",false,"Bookmark this page")}${wh?`<button type="button" class="wherebtn" id="wherebtn" aria-haspopup="dialog"><svg class="nic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>Where am I?</button>`:""}</div>`}
function secListHTML(){return `<ol class="secs">${steps(CH).map((x,p)=>{const open=secOpen(p);return `<li><button type="button" class="sec${p===S.pos?" now":""}" data-sec="${p}" ${open?"":"disabled"}><span>${esc(secLabel(CH,x))}</span><span class="prog">${p===S.pos?"here":secDone(x,p)?`<span aria-hidden="true">✓</span><span class="sr">done</span>`:open?"":`<svg class="nic lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span class="sr">locked</span>`}</span></button></li>`}).join("")}</ol>`}
/* quiz Check with blanks: name them, mark each one, and take the reader to the first. "Check anyway" still scores it as is. */
function quizBlank(f,blank,anyway){const items=[...f.querySelectorAll("fieldset.qitem")];
  items.forEach(x=>{x.classList.remove("qblank");const n=x.querySelector(".qblanknote");if(n)n.remove()});
  blank.forEach(qi=>{const it=items[qi];if(!it)return;it.classList.add("qblank");const n=document.createElement("p");n.className="qblanknote";n.textContent=`Question ${qi+1} isn't ${it.querySelector("[data-qk]")?"finished":"answered"} yet.`;it.querySelector("legend").after(n)});
  const N=blank.map(i=>i+1),msg=N.length===1?`Question ${N[0]} isn't answered.`:N.length<=4?`Questions ${N.slice(0,-1).join(", ")} and ${N[N.length-1]} aren't answered.`:`${N.length} questions aren't answered, starting with question ${N[0]}.`;
  $("qerr").innerHTML=`<div class="qerrmsg" role="alert">${msg}<button type="button" class="linkbtn" id="qanyway">Check anyway</button></div>`;$("qanyway").onclick=anyway;
  const first=items[blank[0]];if(!first)return;scrMine(700);first.scrollIntoView({block:"center",behavior:"smooth"});const r=first.querySelector("input,select");if(r)r.focus({preventScroll:true})}
/* after a Check the score sits under all the answers: go to it, not to the top */
function quizScoreShow(){const c=$("qscore");if(!c)return top();scrMine(150);c.scrollIntoView({block:"center"});c.focus({preventScroll:true})}
/* one practice set, an item at a time, each one drawn like a quiz item. S.prac[page id] = {v:{item:answer on screen}, f:{item:first answer}, c:item on screen}. Trying again
   clears v and keeps f: Progress counts the first answer (mastery) */
const pracGet=p=>({v:{},f:{},c:0,...((S.prac||{})[p]||{})}),pracAll=(st,c,p)=>{const x=practiceOf(c,p),P=((st&&st.prac)||{})[p];return !!x&&!!P&&x.items.every((q,i)=>(P.f||{})[i]!==undefined)};
function practiceHTML(set,p){const P=pracGet(p),n=set.items.length,i=Math.min(P.c,n-1),x=set.items[i],v=P.v[i],done=v!==undefined,kind=QT.kind(x),key=`${p}q${CH.num}_${i}`,ok=done&&qOk(x,v),all=pracAll(S,CH,p),last=i===n-1;
  return `<div class="kicker">Chapter ${CH.num} · Practice · ${i+1} of ${n}</div><h2>${esc(set.title)}</h2>${i||!set.intro?"":paras([].concat(set.intro))}${passageBefore(CH.passages,x,null)}${caseBefore(CH.cases,x,new Set())}<form id="pracform" novalidate>${figHTML(x.fig)}<fieldset class="qitem"><legend><span class="qn">${i+1}.</span> ${qLegend(x)}</legend>${kind?qBody(x,"pq",key,done?v:-1,done):order(key,x.opts.length).map((oi,pos)=>`<label class="qopt ${done?(oi===x.a?"qright":oi===v?"qwrong":""):""}"><input type="radio" name="pq" value="${oi}" ${done?"disabled":""} ${v===oi?"checked":""}><span class="k">${"ABCDE"[pos]}</span> ${optHTML(x.opts[oi])}</label>`).join("")}${done?`<p class="qwhy" role="status"><b>${qSaid(x,v)}</b> ${x.why} <span class="tag">${x.task} ${TASKNAMES[x.task]||""}</span></p>`:""}</fieldset>
    <div id="qerr"></div><div class="bar">${done?`<button class="btn" type="button" id="pnext">${last?"Continue":"Next question"}</button><button class="btn ghost" type="button" id="pagain">Try again</button>`:`<button class="btn" type="submit">Check</button>`}${i?`<button class="btn ghost" type="button" id="pback">Back</button>`:""}${all?"":`<button class="linkbtn" type="button" id="pskip">Skip this set</button>`}</div></form>${last&&all&&done?`<p class="prog">${set.items.filter((q,k)=>qOk(q,P.f[k])).length} of ${n} right the first time.</p>`:""}`}
function practiceWire(set,p){const P=pracGet(p),n=set.items.length,i=Math.min(P.c,n-1),x=set.items[i],f=$("pracform"),put=(o,turn)=>{S.prac={...(S.prac||{}),[p]:{...P,...o}};save();render();if(turn)turnTo()};if(!f)return;
  if(P.v[i]===undefined&&QT.kind(x))QT.wire(f,x,"pq");
  f.onsubmit=e=>{e.preventDefault();const c=f.querySelector("input[name=pq]:checked"),v=QT.kind(x)?QT.read(f,x,"pq"):c?+c.value:-1;if(!qDone(x,v)){$("qerr").innerHTML=`<div class="qerrmsg" role="alert">${QT.kind(x)?"Finish your answer first.":"Pick one first."}</div>`;return}
    put({v:{...P.v,[i]:v},f:P.f[i]===undefined?{...P.f,[i]:v}:P.f});const b=$("pnext");if(b)b.focus({preventScroll:true});const w=$("page").querySelector(".qwhy");if(w){scrMine(700);w.scrollIntoView({block:"nearest"})}};
  const on=(id,fn)=>{const b=$(id);if(b)b.onclick=fn};on("pnext",()=>i<n-1?put({c:i+1},true):fullGo(S.pos+1));on("pback",()=>put({c:i-1},true));on("pskip",()=>fullGo(S.pos+1));on("pagain",()=>{const v={...P.v};delete v[i];put({v})})}
function fullRender(){PART_PAGE=false;
  const st=steps(CH),cur=st[Math.min(S.pos,st.length-1)];
  const nav=`<div id="stepstart"></div>`+chHeadHTML(st); // one row: the chapter, where you are in it, and the sheet with Where am I, Story so far and Contents (UX step 3)
  let h=nav+recapCatchHTML()+recapBackHTML()+recapNotesHTML(); // #stepstart: where a page turn lands (turnTo)
  if(cur.k==="open"){
    h+=(headPid()==="open"?recapCardHTML():"")+chapterArt()+`<div class="kicker">${esc(CH.part)} · Chapter ${CH.num} · ${esc(CH.weeks)}</div><h1>${CH.title}</h1>${STORY()?"":`<div class="tags mb3">${(CH.tasks||[]).map(t=>`<span class="tag dom">${t} ${TASKNAMES[t]||""}</span>`).join("")}</div>`}${paras(artIn("open",CH.opening))}${episodeCard(CH)}<div class="bar"><button class="btn" id="fnext" type="button">${STORY()||lessonFirst(CH)?"Continue the story":"Next: the lesson"}</button></div>`;
  }else if(isLesson(cur.k)){const two=cur.k==="lesson2",half=lessonHalf(CH,cur.k); // part two shows no picture (the lesson's own was on part one)
    const L=CH.lesson;h+=(cur.k===headPid()?recapCardHTML():"")+(two?"":sceneArt(`f${CH.num}-lesson`))+`<div class="kicker">Chapter ${CH.num} · The lesson${half}${LESSON()==="The lesson"?"":" · "+LESSON()}</div><h1>${esc(lessonTitle(CH))}</h1><p class="lessonintro">${two?"Part two of the lesson. The rest of the chapter uses it.":MENTOR_SET().lessonIntro||`${esc(LESSON())} is the lesson: the ideas behind this chapter, before you make the decisions.`}</p>`+lessonSecs(CH,cur.k).map(i=>[L.sections[i],i]).map(([s,i])=>`<section class="lesson${s.screen?" scr":""}" data-sec="${i}">${s.screen?`<p class="scrnote">On screen only. The Audiobook skips this part.</p>`:""}<h2>${esc(s.h)}</h2>${paras(s.body)}${s.terms&&s.terms.length?`<dl class="terms">${s.terms.map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl>`:""}${s.exam?`<div class="examtip"><b>How the exam asks it.</b> ${s.exam}</div>`:""}</section>`).join("")+(half&&!two?"":videoCard(L.video,"Lesson video"))+`<div class="bar"><button class="btn" id="fnext" type="button">${STORY()&&half&&!two?"Next: part two of the lesson":two&&!STORY()?"Back to the story":cur.k===headPid()?"Start the story":"Next: the decisions"}</button><span class="lreadw" id="lreadw">${lessonReadHTML()}</span><span class="sr" role="status" id="lreadsay"></span></div>`+xpHTML("chapter",CH.num,"lesson");
  }else if(cur.k==="between"){const b=betweenOf(CH,cur.p)||{title:"",text:[]},nk=(st[S.pos+1]||{}).k;
    h+=holdPage(sceneArt(`f${CH.num}-${cur.p}`)+`<div class="kicker">Chapter ${CH.num} · The story</div>${b.title?`<h1>${esc(b.title)}</h1>`:""}`,artIn(cur.p,b.text),`<div class="bar"><button class="btn" id="fnext" type="button">${isLesson(nk)?`Next: ${nk==="lesson2"?"part two of the lesson":"the lesson"}`:nk==="scene"||nk==="between"||nk==="end"?"Continue the story":"Continue"}</button></div>`,`f${CH.num}-${cur.p}`,(S.max||0)>S.pos); // a hold stops it until the reader's been past the page, then it's a wide gap, like a decided scene
  }else if(cur.k==="scene"){
    const i=cur.i,sc=CH.scenes[i];h+=sceneHTML(sc,i,CH.scenes.length,S.picks[i],S);
  }else if(cur.k==="practice"){h+=practiceHTML(practiceOf(CH,cur.p),cur.p);
  }else if(cur.k==="drill"){
    const d=CH.drills[cur.j],ans=S.drills[cur.j];
    h+=`<div class="kicker">Chapter ${CH.num} · Math drill</div><h2>${esc(d.title)}</h2>${paras(d.setup)}${d.table?`<div class="tablewrap"><table>${d.table.map((r,ri)=>`<tr>${r.map(c=>ri?`<td>${c}</td>`:`<th>${c}</th>`).join("")}</tr>`).join("")}</table></div>`:""}
     <form class="drill" id="drillform" novalidate>${d.fields.map((f,fi)=>{const got=ans&&ans.vals[fi];const ok=ans?ans.ok[fi]:null;if(f.pics)return drillPicsHTML(f,fi,got,ans?ok:null);return `<label for="df${fi}">${f.label}${numBox(`df${fi}`,f.label,got,!!ans)}${ans?`<span class="pill ${ok?"p-ok":"p-bad"}">${ok?"Correct":"Answer: "+f.answer}</span>`:""}</label>`}).join("")}
     ${ans?"":`<button class="btn" type="submit">Check</button>`}</form>
     ${ans?`<div class="mentor"><div class="who">Worked solution</div>${paras(d.solution)}</div><div class="bar"><button class="btn" id="fnext" type="button">Continue</button><button class="btn ghost" id="dretry" type="button">Try again</button></div>`:""}`;
  }else if(cur.k==="exercise"){
    const e=CH.exercise,ans=S.ex;
    h+=`<div class="kicker">Chapter ${CH.num} · Exercise</div><h2>${esc(e.title)}</h2>${paras([e.intro])}<form id="exform" novalidate>${e.items.map((it,ii)=>`<div class="exitem"><p>${it.prompt}</p><select id="ex${ii}" ${ans?"disabled":""}><option value="">Choose</option>${it.choices.map((c,ci)=>`<option value="${ci}" ${ans&&ans.v[ii]===ci?"selected":""}>${esc(c)}</option>`).join("")}</select>${ans?`<span class="pill ${ans.v[ii]===it.answer?"p-ok":"p-bad"}">${ans.v[ii]===it.answer?"Correct":"Answer: "+esc(it.choices[it.answer])}</span><p class="prog">${it.why}</p>`:""}</div>`).join("")}${ans?"":`<button class="btn" type="submit">Check my answers</button>`}</form>${ans?`<div class="bar"><button class="btn" id="fnext" type="button">Continue</button><button class="btn ghost" id="exretry" type="button">Try again</button></div>`:""}`;
  }else if(cur.k==="labs"){
    h+=`<div class="kicker">Chapter ${CH.num} · Labs · optional</div><h1>Hands-on labs</h1><p class="labsintro">Practice by doing it yourself. It's optional: nothing here locks the story or counts toward your score. Get it right, or miss three times, and you'll see the worked answer.</p>${labsOf(CH).map(l=>{return labLocked(CH,S,l)?`<section class="lab"><p class="prog m0">This lab opens when you've read as far as it goes in this chapter.</p></section>`:`<section class="lab" id="lab-${esc(l.id)}"></section>`}).join("")}<div class="bar"><button class="btn" id="fnext" type="button">Continue</button></div>`;
  }else if(cur.k==="quiz"){
    const q=CH.quiz,ans=S.quiz,cseen=new Set();
    h+=`<div class="kicker">Chapter ${CH.num} · Exam-style quiz</div><h2>${q.length} questions</h2><p class="prog">Answer them all, then check. Written like the real exam.</p><form id="quizform" novalidate>${q.map((x,qi)=>{const qk="q"+CH.num+"_"+qi,ord=QT.kind(x)?[]:order(qk,x.opts.length);return `${passageBefore(CH.passages,x,q[qi-1])}${caseBefore(CH.cases,x,cseen)}${figHTML(x.fig)}<fieldset class="qitem"><legend><span class="qn">${qi+1}.</span> ${qLegend(x)}</legend>${QT.kind(x)?qBody(x,"q"+qi,qk,ans?ans.v[qi]:-1,!!ans):ord.map((oi,pos)=>{const chosen=ans&&ans.v[qi]===oi;const right=ans&&oi===x.a;return `<label class="qopt ${ans?(right?"qright":chosen?"qwrong":""):""}"><input type="radio" name="q${qi}" value="${oi}" ${ans?"disabled":""} ${chosen?"checked":""}><span class="k">${"ABCDE"[pos]}</span> ${optHTML(x.opts[oi])}</label>`}).join("")}${ans?`<p class="qwhy"><b>${qSaid(x,ans.v[qi])}</b> ${x.why} <span class="tag">${x.task} ${TASKNAMES[x.task]||""}</span></p>`:""}</fieldset>`}).join("")}${ans?"":`<div class="qbar" id="qbar"><span class="qbcount" id="qbcount"></span><button type="button" class="btn small" id="qbgo"></button></div><div id="qerr"></div><button class="btn" type="submit">Check my answers</button>`}</form>${ans?`<div class="callout" id="qscore" tabindex="-1"><b>Quiz score: ${ans.right} of ${q.length}</b> (${Math.round(ans.right/q.length*100)} percent).</div><div class="bar"><button class="btn" id="fnext" type="button">Finish the chapter</button><button class="btn ghost" id="qretry" type="button">Retake the quiz</button></div>${mapLinkHTML()}`:""}`;
  }else if(!whole(COURSE)){PART_PAGE=true;if(!COURSE._wholeBad)bookWhole(COURSE);
    h+=`<div class="kicker">${esc(CH.part)} · Chapter ${CH.num} · Debrief</div><h1>${CH.title}</h1><p class="mockwait" role="status" data-bookwait>${COURSE._wholeBad?"":`<span class="spin" aria-hidden="true"></span>`}${bookWaitLine()}</p>`;
  }else{
    const n=CH.scenes.length,nxt=chapters().find(c=>c.num===CH.num+1);
    const dr=(CH.drills||[]).length,drOk=Object.values(S.drills||{}).reduce((a,x)=>a+(x.ok.every(Boolean)?1:0),0);
    const weak=DOMS.map(d=>[d,S.dom[d][1]?S.dom[d][0]/S.dom[d][1]:1]).sort((a,b)=>a[1]-b[1])[0];
    h+=sceneArt(`f${CH.num}-end`)+`<div class="kicker">${esc(CH.part)} · Chapter ${CH.num} · Debrief</div><h1>${CH.title}</h1>${paras(artIn("end",CH.closing(S,allStates(),globalFlags())))}
     <div class="end-grid"><div class="card"><h3>Decisions</h3><div class="big">${S.score}/${n*3}</div></div><div class="card"><h3>Quiz</h3><div class="big">${S.quiz?S.quiz.right+"/"+CH.quiz.length:"·"}</div></div>${dr?`<div class="card"><h3>Drills</h3><div class="big">${drOk}/${dr}</div></div>`:""}${METERS_OF().map(([k,l])=>`<div class="card"><h3>${l}</h3><div class="big">${S.m[k]}</div></div>`).join("")}</div>
     <div class="story"><p>${weak[1]<1?`Weakest area this chapter: <b>${weak[0]}</b> at ${Math.round(weak[1]*100)} percent, counting decisions and quiz together.`:"Every area this chapter came in at 100 percent, counting decisions and quiz together."}</p></div>
     ${!nxt&&(COURSE.planned||0)>CH.num?`<p class="prog" id="nextsoon">Chapter ${CH.num+1} isn't out yet. It's on its way.</p>`:""}${episodeCard(CH)}<div class="bar">${STORY()&&S.pos<steps(CH).length-1?`<button class="btn ghost" id="fnext" type="button">${MENTOR()}'s notes (optional)</button>`:""}${nxt?`<button class="btn" id="nextch" type="button">Chapter ${nxt.num}: ${nxt.title}</button>`:`${COURSE.final?`<button class="btn" id="tofinal" type="button">Take the final assessment</button>`:""}${hasMock()?`<button class="btn${COURSE.final?" ghost":""}" id="tomock" type="button">Take the practice exam</button>`:""}`}<button class="btn ghost" id="replay" type="button">Replay chapter ${CH.num}</button></div>${mapLinkHTML()}${xpHTML("chapter",CH.num,"end")}`;
  }
  $("page").innerHTML=h;holdWire();wireVideos();if(cur.k==="labs")labsMount();recapWire();lessonReadWire();bmWireChapter();
  {const cb=$("chsheetbtn");if(cb)cb.onclick=()=>whereOpen(cb,recapCh()?"where":"contents")}
  const nx=$("fnext");if(nx)nx.onclick=()=>fullGo(S.pos+1);
  if(cur.k==="scene"){const i=cur.i,sc=CH.scenes[i];
    if(S.picks[i]===undefined)$("page").querySelectorAll(".choice").forEach(b=>b.onclick=()=>{applyPick(S,sc,i,+b.dataset.j);save();render();const o=document.querySelector(".outcome");if(o&&$("page").contains(o)){scrMine(700);o.scrollIntoView({behavior:"smooth",block:"start"})}});
    else{$("next").onclick=()=>fullGo(S.pos+1);$("redo").onclick=()=>{const p={...S.picks};delete p[i];const keep={pos:S.pos,max:S.max,drills:S.drills,ex:S.ex,quiz:S.quiz,labs:S.labs,lx:S.lx,rd:(S.rd||0)+1};if(S.doneAt)keep.doneAt=S.doneAt;if(typeof S.lr==="boolean")keep.lr=S.lr;if(typeof S.lr2==="boolean")keep.lr2=S.lr2;if(S.prac)keep.prac=S.prac;const st=freshFull();Object.keys(p).map(Number).sort((a,b)=>a-b).forEach(k=>applyPick(st,CH.scenes[k],k,p[k]));Object.assign(st,keep);if(st.quiz)st.quiz.v.forEach((v,qi)=>{const x=CH.quiz[qi];st.dom[x.domain][1]+=3;st.dom[x.domain][0]+=3*qCred(x,v)});S=recCarry(st,S);save();render();turnTo()}}}
  if(cur.k==="practice")practiceWire(practiceOf(CH,cur.p),cur.p);
  if(cur.k==="drill"){const d=CH.drills[cur.j];const f=$("drillform");if(f)f.onsubmit=e=>{e.preventDefault();const vals=d.fields.map((fl,fi)=>fl.pics?drillPick(fi):numText($("df"+fi).value));const ok=d.fields.map((fl,fi)=>{const v=parseFloat(vals[fi]);return !isNaN(v)&&Math.abs(v-fl.answer)<=(fl.tol??0.01)});S.drills[cur.j]={vals,ok};save();render()};const r=$("dretry");if(r)r.onclick=()=>{delete S.drills[cur.j];save();render()}}
  if(cur.k==="exercise"){const e=CH.exercise;const f=$("exform");if(f)f.onsubmit=ev=>{ev.preventDefault();const v=e.items.map((_,ii)=>{const x=$("ex"+ii).value;return x===""?-1:+x});S.ex={v,right:v.filter((x,ii)=>x===e.items[ii].answer).length};save();render()};const r=$("exretry");if(r)r.onclick=()=>{S.ex=null;save();render()}}
  if(cur.k==="quiz"){const q=CH.quiz;const f=$("quizform");
    const check=v=>{S.quiz={v,right:qSum(q,x=>v[q.indexOf(x)])};v.forEach((x,qi)=>{const d=q[qi].domain;S.dom[d][1]+=3;S.dom[d][0]+=3*qCred(q[qi],x)});save();render();quizScoreShow()};
    const pick=()=>q.map((x,qi)=>{if(QT.kind(x))return QT.read(f,x,"q"+qi);const c=f.querySelector(`input[name=q${qi}]:checked`);return c?+c.value:-1});
    if(f){f.onsubmit=ev=>{ev.preventDefault();const v=pick(),blank=v.map((x,qi)=>qDone(q[qi],x)?-1:qi).filter(x=>x>=0);if(blank.length)return quizBlank(f,blank,()=>check(pick()));check(v)};
      const its=f.querySelectorAll("fieldset.qitem");q.forEach((x,qi)=>{if(QT.kind(x))QT.wire(its[qi],x,"q"+qi)});
      qbarSync(f,q.length);f.addEventListener("change",()=>qbarSync(f,q.length));
      f.addEventListener("change",e=>{const it=e.target.closest&&e.target.closest(".qitem.qblank");if(!it||!qBoxDone(it))return;it.classList.remove("qblank");const n=it.querySelector(".qblanknote");if(n)n.remove();if(!f.querySelector(".qitem.qblank"))$("qerr").innerHTML=""})}
    const r=$("qretry");if(r)r.onclick=()=>{const st=freshFull();Object.keys(S.picks).forEach(k=>applyPick(st,CH.scenes[k],k,S.picks[k]));S.dom=st.dom;S.quiz=null;save();render();turnTo()}}
  const nc=$("nextch");if(nc){const nxt=chapters().find(c=>c.num===CH.num+1);nc.onclick=()=>openChapter("full",nxt.num)}
  const tmap=$("tomap");if(tmap)tmap.onclick=()=>{save();openMap()};
  const tm=$("tomock");if(tm)tm.onclick=()=>openMock();const tf=$("tofinal");if(tf)tf.onclick=()=>openFinal();
  const rp=$("replay");if(rp)rp.onclick=()=>{if(confirm(`Replay chapter ${CH.num} from the start? This clears its decisions, drills, and quiz. Labs you finished stay finished.`)){const lb=S.labs,da=S.doneAt,rd=(S.rd||0)+1;S=recCarry(freshFull(),S);if(lb)S.labs=lb;if(da)S.doneAt=da;S.rd=rd;save();render();top()}}; // a replay keeps the completion date (the certificate reads it) and counts as a redo (rd)
}

/* the phone quiz bar (UX step 4): on a phone (860px and under, CSS) a bar stuck above the dock says how many are answered and jumps to the
   first one that isn't; with all of them answered it's the Check button. Wide screens have the answered grid in the side panel (#ctx). */
function qbarSync(f,n){const c=$("qbcount"),b=$("qbgo");if(!f||!c||!b)return;const its=[...f.querySelectorAll("fieldset.qitem")],miss=its.findIndex(it=>!qBoxDone(it)),got=its.filter(qBoxDone).length;
  c.innerHTML=`<b>${got} of ${n}</b> answered`;
  if(miss<0){b.textContent="Check my answers";b.onclick=()=>f.requestSubmit();return}
  b.textContent=`Go to question ${miss+1}`;b.onclick=()=>{const it=its[miss];scrMine(700);it.scrollIntoView({block:"center",behavior:"smooth"});const r=it.querySelector("input:not(:disabled),select");if(r)r.focus({preventScroll:true})}}
/* ===== Story so far (approved 2026-10-12): "Previously on", "Where am I?", and orientation notes =====
   For readers who lose the thread, mostly at the start of a book or after time away. The words come from a course's recaps file
   (PMP: full/v2/recaps.js, one of the v2 files in full/v2/preview.js, which sets window.HALCYON_RECAPS; see its header for the shape).
   Another course adds one with recaps:"full/recaps.js" (relative to its root) in courses.js: useCourse loads it and keeps its
   window.HALCYON_RECAPS as that course's own (c._recaps), so two books never share recaps. A course without one shows none of this.
   What shows where (Full Course chapter pages only):
   - the opening page starts with a "Previously on <book>" card (chapter 1: "Before you start"), one line when collapsed. It opens by
     itself the first time a chapter's card is shown, and when the reader comes back after 3 or more days away (the newest of this
     course's readat times, its Library "last played" time, and its study log days, read once at boot before this visit touches them);
     otherwise it keeps the reader's own open or closed choice for that chapter. Study log days count only when there's no exact time.
     A tab brought back after 3 or more days hidden counts as a return too.
   - back after 3 or more days on any other chapter page: a one line "Been a while?" prompt with a Where am I? button, once per visit.
   - "Where am I?" (next to Contents, and in the rail) opens a panel: the "you are here" line, the short recap with More for the full one,
     and who's in the scene. On the opening page, where the full recap is the card's text, More is swapped for a button that opens the
     card instead, so the same text never shows twice in a row.
   - resume catch-up (added 2026-10-16): opening a chapter (Library, Continue, the chapter list, a reload) onto a saved page that isn't
     its opening or ending shows a "Story so far" card at the top of that page: the short recap, and More for the "you are here" line and
     the rest of the full recap. It stays while that page is on screen, goes on Got it or when the reader moves on, and comes back on the
     next return. Picking a page shows it too, from the contents list, My notes, the exam week review, a lab or the Audiobook (12/29: it was only there after a refresh, which looked like a fault);
     Next and Back don't. It takes the place of the "Been a while?" line when both would show (that line is then only for a tab brought back).
   - "Story so far" (next to Where am I?) opens the same panel with the full recap for the current page, already expanded.
   - orientation notes (chapters 1 to 3) show once, at the top of the page the reader reaches after the page they name, until Got it or
     the reader moves on. One note per page: a reader who skipped past several gets the next one on the following page.
   Spoiler safety: every recap is keyed to a page id (PIDS) and the recaps file only uses what was seen before that page starts. The
   page used is the furthest story page (opening, lesson, decision, ending) at or before the reader's current step that the reader has
   actually read: a decision once answered (or while it's the page on screen), the ending once every decision is answered and it has been
   opened. A lesson that plays after a decision (lesson.after) counts once the decisions before it are
   answered. So a drill, the quiz or the lesson opened early from Contents never borrows a page (its here line or cast) not yet read.
   Orientation notes for a decision wait until it's answered.
   Nothing for a page the reader hasn't reached is ever put in the DOM.
   Saved state, all through store (so the test profile keeps its own, and frozen pages write nothing), local to this device and never sent
   to the server: recap.<edition>.<n> {open, seen} per chapter card, and recapnote.<edition> {"<n>.<pid>": time} for notes shown. The
   "halcyon.recap" keys survive sign in like readat (clearLocal keep), so a device doesn't replay notes after signing in again.
   Read aloud (12/29): see "recaps read aloud" below. */
const RECAP={t0:Date.now(),last:{},auto:new Set(),shown:{},gone:new Set(),view:"",open:false,at:"",ret:null,inert:null,back:false,resume:null};
function recapsOf(c){c=c||COURSE;if(!c)return null;const r=c._recaps||(c.id==="pmp"?window.HALCYON_RECAPS:null);return r&&r.ch&&typeof r.recap==="function"?r:null}
function recapCh(){if(TRACK!=="full"||!CH||!S)return null;const RC=recapsOf();return RC&&RC.ch[CH.num]?RC:null}
/* the last time this reader was in each course before this visit (0 = never), read once at boot after the server's copy lands */
function recapSnap(){const now=Date.now();RECAP.t0=now;COURSES.forEach(c=>{let t=0;const bid=c.id==="pmp"?"pmp2":c.id,see=v=>{v=+v;if(v>t&&v<=now)t=v};
  try{const pre=PROF.key(`readat.${bid}.`);Object.keys(localStorage).forEach(k=>{if(k.startsWith(pre))try{see(JSON.parse(localStorage.getItem(k)))}catch(e){}})}catch(e){}
  try{const l=libget().last[c.id];if(l)see(l.at)}catch(e){}
  if(!t)try{Object.keys(logGet(c).days||{}).forEach(d=>{const [y,m,x]=d.split("-").map(Number);if(y&&m&&x)see(new Date(y,m-1,x,12).getTime())})}catch(e){} // the log only has days: used (as midday) when there's no exact time
  RECAP.last[c.id]=t})}
function recapAwayDays(){const t=RECAP.last[COURSE.id]||0;return t?(RECAP.t0-t)/864e5:0}
/* page ids: the furthest story page at or before the current step that the reader has reached */
function recapPidOf(x){return x.k==="open"||isLesson(x.k)||x.k==="end"?x.k:x.k==="scene"?"s"+x.i:x.k==="between"?x.p:null}
function recapReached(pid){if(pid==="open")return true;if(/^b\d/.test(pid))return S.picks[parseInt(pid.slice(1),10)]!==undefined;if(pid==="lesson"&&CH.scenes.slice(0,lessonAfter(CH)+1).some((_,i)=>S.picks[i]===undefined))return false; /* a lesson that plays after a decision, opened early from Contents, hasn't been reached in the story */if(pid==="lesson")return true;if(pid==="lesson2")return !CH.scenes.slice(0,lessonSplit(CH).i).some((_,i)=>S.picks[i]===undefined);const L=steps(CH),cur=recapPidOf(L[Math.min(S.pos||0,L.length-1)]||{});if(pid===cur)return true;
  if(pid==="end")return CH.scenes.every((_,i)=>S.picks[i]!==undefined)&&(S.max||0)>=L.findIndex(x=>x.k==="end");return S.picks[+pid.slice(1)]!==undefined}
/* a note shows after its page is finished: a decision once answered, the ending once the reader has moved past it */
function recapDone(pid){return pid==="open"||isLesson(pid)||pid==="end"||/^b\d/.test(pid)?recapReached(pid):S.picks[+pid.slice(1)]!==undefined}
function recapPid(){const L=steps(CH),order=PIDS(CH);let best=order[0],bi=0;
  for(let p=0;p<=Math.min(S.pos||0,L.length-1);p++){const pid=recapPidOf(L[p]);if(!pid||!recapReached(pid))continue;const o=order.indexOf(pid);if(o>bi){bi=o;best=pid}}
  if(best==="lesson2"){const RC=recapsOf(),c=RC&&RC.ch[CH.num];if(!c||!c.pages||!c.pages.lesson2)return "lesson"} // a recaps file with no words for part two yet: the lesson's own
  if(/^b\d/.test(best)){const RC=recapsOf(),c=RC&&RC.ch[CH.num];if(!c||!c.pages||!c.pages[best])return "s"+parseInt(best.slice(1),10)} // the same for a story page between decisions: the decision's
  return best}
function recapArgs(){return [S,allStates(),globalFlags()]}
/* The line about the reader's last choice follows straight on from the story, so on its own it can read as something that just happened. In a book that reads its recaps aloud it has a small label over it
   on the screen (12/29). The label isn't in the line's own p: the clips go by the words in the p (rcvList, rcvHash), so it isn't read and no clip changes. Only a choice the reader really made gets it */
const RECAP_LAST="Your last choice";
function recapLast(){const RC=COURSE.recapVoice&&recapCh(),C=RC&&RC.ch[CH.num].calls;if(!C)return null;const i=C.reduce((b,_,k)=>S.picks[k]!==undefined?k:b,-1);return i<0?null:(C[i]||[])[S.picks[i]]||null}
const recapP=(a,last)=>a.map(t=>`${last&&t===last?`<span class="rclast">${RECAP_LAST}</span>`:""}<p>${esc(t)}</p>`).join("");
function recapTitle(n){return n===1?"Before you start":`Previously on ${COURSE.full_title||COURSE.title}`}
/* the opening page card */
/* a course with spoken intros (intros.js) gets the same card from them: the chapter's prev lines, then who's who, the words the Audiobook's
   intro reads (tools/intro_v2.mjs courseIntroSegs). They win over a recaps file here, since Listen reads this card aloud and lights its words
   (12/24). Story so far, the resume card and the orientation notes need a recaps file; Where am I? falls back to the intro (whereData).
   The first PMP book has no intros.js, so its card still comes from its recaps */
function introCh(){if(TRACK!=="full"||!CH||!S)return null;const x=((window.HALCYON_INTROS||{})[COURSE.id]||{})[CH.num];if(!x)return null;
  const prev=(x.prev||[]).filter(Boolean),who=(x.who||[]).filter(w=>w&&w[0]),fresh=(x.fresh||[]).filter(Boolean);return prev.length||who.length?{prev,who,fresh}:null}
const introList=a=>a.length<2?a.join(""):`${a.slice(0,-1).join(", ")} and ${a[a.length-1]}`;
function introWhoHTML(I,n){if(!I.who.length&&!I.fresh.length)return "";
  return `<p class="rcwhoh">${n===1?"The people you'll hear from first":"Who's who in this chapter"}</p><ul class="rcwho">${I.who.map(([nm,l])=>`<li><b>${esc(nm)}.</b> ${esc(l||"")}</li>`).join("")}</ul>${I.fresh.length&&I.fresh.length<=5?`<p class="rcnew">New in this chapter: ${esc(introList(I.fresh))}.</p>`:""}`}
function recapCardHTML(){const I=introCh(),RC=I?null:recapCh();if(!RC&&!I)return "";const n=CH.num,lines=RC?RC.previously(n,...recapArgs()):I.prev;
  if(RC&&(!lines||!lines.length))return "";const pre=lines.length?lines[0]:I.who.map(w=>w[0]).join(", ");
  const k=`recap.${BID()}.${n}`,rec=store.get(k,null);let open;
  if(RECAP.auto.has(n))open=true;
  else if(!rec||(recapAwayDays()>=3&&(rec.seen||0)<RECAP.t0)){open=true;RECAP.auto.add(n);store.set(k,{open:rec?rec.open:null,seen:Date.now()})}
  else open=!!rec.open;
  return `<div class="recap${open?" open":""}" id="recapcard" data-from="${I?"intro":"recaps"}"><button type="button" class="rchead" id="rctoggle" aria-expanded="${open}" aria-controls="rcbody" aria-label="${esc(recapTitle(n))}"><span class="rct">${esc(recapTitle(n))}</span><span class="rcpre">${esc(pre)}</span><span class="rcact" aria-hidden="true">${open?"Hide":"Show"}</span></button><div class="rcbody" id="rcbody"${open?"":" hidden"}>${recapP(lines)}${I?introWhoHTML(I,n):rcvBtn("the story so far")}</div></div>`}
function recapCardShow(open){const c=$("recapcard"),b=$("rctoggle");if(!c||!b)return;if(!open&&RCV.box===c)rcvStop();c.classList.toggle("open",open);b.setAttribute("aria-expanded",String(open));$("rcbody").hidden=!open;b.querySelector(".rcact").textContent=open?"Hide":"Show"}
function recapCardSet(open,focus){const c=$("recapcard");if(!c)return;const b=$("rctoggle");recapCardShow(open);
  RECAP.auto.delete(CH.num);store.set(`recap.${BID()}.${CH.num}`,{open,seen:Date.now()});
  if(open&&NAR.audio.paused&&TRACK==="full"&&NAR.page===headPid()&&!(NAR.audio.currentTime>0.5))narAttach({want:"intro"}) /* Listen reads the intro first from the top of the opening, card open or closed (narAttach, 2026-12-08). Opening the card at the top of the opening queues the intro again even after it's been heard; closing it changes nothing */
  if(focus){b.focus();scrMine(700);c.scrollIntoView({block:"start",behavior:"smooth"})}}
/* orientation notes: shown at the top of the page after the one they name, once */
/* back after 3 or more days and not on the opening page (where the card does this job): one line pointing at Where am I?, once per visit */
function recapBackHTML(){if(!whereData()||RECAP.back===true||recapAwayDays()<3)return "";const L=steps(CH);if((L[Math.min(S.pos||0,L.length-1)]||{}).k===headPid()){RECAP.back=true;return ""}
  if(RECAP.back!==CH.num+":"+S.pos){if(RECAP.back)return (RECAP.back=true,"");RECAP.back=CH.num+":"+S.pos}
  return `<div class="rback" id="rback"><span>Been a while? Here's where you are in the story.</span><button type="button" class="btn ghost small" id="rbackgo" aria-haspopup="dialog">Where am I?</button></div>`}
/* resume catch-up: openChapter marks the page it opens on; the card shows only while that page is on screen */
function recapResumeMark(){RECAP.resume=null;if(TRACK!=="full"||!CH||!S||!recapCh())return;const L=steps(CH),x=L[Math.min(S.pos||0,L.length-1)]||{};
  if(x.k!==headPid()&&x.k!=="end")RECAP.resume=CH.num+":"+S.pos}
function recapCatchHTML(){const RC=recapCh();if(!RC||!RECAP.resume)return "";if(RECAP.resume!==CH.num+":"+S.pos){RECAP.resume=null;return ""}
  const x=RC.recap(CH.num,recapPid(),...recapArgs());if(!x||!x.short.length&&!x.full.length){RECAP.resume=null;return ""}
  RECAP.back=true; // this card does the "Been a while?" line's job
  const lc=recapLast(),short=x.short.length?x.short:x.full.slice(-1),rest=x.full.filter(t=>!short.includes(t));
  return `<section class="recap open rcatch" id="rcatch" aria-labelledby="rcatcht"><div class="rcatchhead"><h3 class="rct" id="rcatcht">Story so far</h3>${rcvBtn("the story so far")}<button type="button" class="btn ghost small" id="rcatchx" aria-label="Got it, hide the story so far">Got it</button></div><div class="rcbody">${recapP(short,lc)}<button type="button" class="linkbtn wmore" id="rcatchmore" aria-expanded="false" aria-controls="rcatchfull">More</button><div class="rcatchfull" id="rcatchfull" hidden><p class="where">${esc(x.here)}</p>${recapP(rest,lc)}</div></div></section>`}
function recapNotesHTML(){const RC=recapCh();if(!RC)return "";const v=CH.num+":"+S.pos;if(RECAP.view!==v){RECAP.view=v;Object.keys(RECAP.shown).forEach(k=>RECAP.shown[k]=false)} // a note stays only while its page is on screen
  const N=RC.ch[CH.num].notes;if(!N)return "";const L=steps(CH),k0=`recapnote.${BID()}`;let seen=null,out="";
  RC.pids.filter(pid=>N[pid]).forEach(pid=>{const key=CH.num+"."+pid,nt=N[pid];
    if(RECAP.shown[key]===undefined){if(out||Object.keys(RECAP.shown).some(k=>RECAP.shown[k]===true))return; // one note per page: a reader who skipped ahead gets the rest on the pages after
      const idx=L.findIndex(x=>recapPidOf(x)===pid);seen=seen||store.get(k0,{});if(seen[key]||idx<0||idx>=(S.pos||0)||!recapDone(pid))return;
      seen[key]=Date.now();store.set(k0,seen);RECAP.shown[key]=true}
    if(!RECAP.shown[key]||RECAP.gone.has(key))return;
    out+=`<aside class="rnote" aria-labelledby="rn-${esc(key.replace(".","-"))}"><div class="rnk">Getting your bearings</div><h3 class="rnh" id="rn-${esc(key.replace(".","-"))}">${esc(nt.title)}</h3>${recapP(nt.text||[])}<button type="button" class="btn ghost small" data-rngo="${esc(key)}" aria-label="Got it, hide this note">Got it</button></aside>`});
  return out}
function recapWire(){rcvLoad(COURSE);rcvSync();const t=$("rctoggle");if(t)t.onclick=()=>recapCardSet(t.getAttribute("aria-expanded")!=="true");
  const w=$("wherebtn");if(w)w.onclick=()=>whereOpen(w);const sb=$("storybtn");if(sb)sb.onclick=()=>whereOpen(sb,"story");
  const cm=$("rcatchmore");if(cm)cm.onclick=()=>{rcvStop();const f=$("rcatchfull"),on=f.hidden;f.hidden=!on;cm.setAttribute("aria-expanded",String(on));cm.textContent=on?"Less":"More"};
  const cx=$("rcatchx");if(cx)cx.onclick=()=>{RECAP.resume=null;const c=$("rcatch"),nx=c&&c.nextElementSibling;if(c)c.remove();rcvSync();
    const f=nx&&nx.matches(".rnote,.rback")?nx.querySelector("button"):$("page").querySelector("h1, h2");if(f){if(!f.matches("button"))f.tabIndex=-1;f.focus({preventScroll:true})}};const bk=$("rbackgo");if(bk)bk.onclick=()=>whereOpen(bk);
  $("page").querySelectorAll("[data-rngo]").forEach(b=>b.onclick=()=>{RECAP.gone.add(b.dataset.rngo);const a=b.closest(".rnote"),nx=a.nextElementSibling;a.remove();
    const f=nx&&nx.matches(".rnote")?nx.querySelector("button"):$("page").querySelector("h1, h2");if(f){if(!f.matches("button"))f.tabIndex=-1;f.focus({preventScroll:true})}})}
function recapRail(){const el=$("wherecard");if(!el)return;const RC=recapCh();el.hidden=!RC;if(!RC){el.innerHTML="";return}
  el.innerHTML=`<button type="button" class="btn ghost small" id="railwhere" aria-haspopup="dialog">Where am I?</button><p class="prog whereline">${esc(RC.here(CH.num,recapPid(),...recapArgs()))}</p>`;
  $("railwhere").onclick=()=>whereOpen($("railwhere"))}
/* the chapter sheet (UX step 3): one modal sheet over the page with three tabs, Where am I?, Story so far and Contents
   (a side panel on desktop, a bottom sheet on a phone). A book without recaps gets Where am I? from its intros, and Contents. */
/* what Where am I? shows: the recaps' words for the page, or, for a book (or a chapter) without them, the chapter's own intro: what came
   before it and who's in it (12/24). The intro is the opening page's text, so it never says more than the reader has reached. null: neither */
function whereData(){if(TRACK!=="full"||!CH||!S)return null;const RC=recapCh();if(RC){const pid=recapPid(),A=recapArgs(),x=RC.recap(CH.num,pid,...A);if(x)return {RC,pid,A,x}}
  const I=introCh();if(!I)return null;const L=steps(CH),cast=castList(),find=nm=>cast.find(c=>c.name===nm)||cast.find(c=>castShort(c.name)===castShort(nm));
  return {RC:null,pid:null,A:null,x:{here:`Chapter ${CH.num} · ${secLabel(CH,L[Math.min(S.pos||0,L.length-1)])}`,short:I.prev,full:[],who:I.who.map(([name,line])=>({id:(find(name)||{}).id||name,name,line:line||""}))}}}
function whereBody(mode,RC,x,pid,A){const n=CH.num;
  if(mode==="contents"){const L=steps(CH);return `<p class="where" id="wherehere">${esc(secLabel(CH,L[Math.min(S.pos,L.length-1)]))} · page ${Math.min(S.pos,L.length-1)+1} of ${L.length}</p>${secListHTML()}`}
  if(mode==="story")return `<p class="where" id="wherehere">${esc(x.here)}</p><div class="wshort wstory" id="wstory">${recapP(x.full.length?x.full:x.short,recapLast())}</div>`;
  const dup=!!RC&&pid===headPid()&&!!document.querySelector('#recapcard[data-from="recaps"]')&&JSON.stringify(x.full)===JSON.stringify(RC.previously(n,...A));
  const byId={};castList().forEach(c=>byId[c.id]=c);
  const who=x.who.map(o=>`<li>${avatar(byId[o.id]||{id:o.id,name:o.name.replace(/ and /g," ")},40)}<span><b>${esc(o.name)}</b><span class="wwl">${esc(o.line)}</span></span></li>`).join("");
  return `<p class="where" id="wherehere">${esc(x.here)}</p>
    ${x.short.length?`<h3 class="wsub">The story so far</h3><div class="wshort" id="wshort">${recapP(x.short,recapLast())}</div>`:""}
    ${dup?`<button type="button" class="linkbtn wmore" id="wcard">Read the full recap at the top of this page</button>`
      :x.full.length?`<button type="button" class="linkbtn wmore" id="wmore" aria-expanded="false" aria-controls="wfull">More</button><div class="wfull" id="wfull" hidden>${recapP(x.full,recapLast())}</div>`:""}
    ${who?`<h3 class="wsub">${RC?"Who's in this scene":"Who's in this chapter"}</h3><ul class="wwho" id="wwho">${who}</ul>`:""}`}
function whereOpen(from,mode){if(!CH||TRACK!=="full")return;rcvStop();const ret=from&&from.id||RECAP.ret||null;whereClose(false);
  const n=CH.num,D=whereData(),{RC=null,pid=null,A=null,x=null}=D||{};mode=mode||"where";if(!x||mode==="story"&&!RC)mode=x?"where":"contents";
  const TABS=[...(x?[["where","Where am I?"]]:[]),...(RC?[["story","Story so far"]]:[]),["contents","Contents"]],title=TABS.find(t=>t[0]===mode)[1];
  const back=document.createElement("div");back.className="wback";back.id="wback";back.onclick=()=>whereClose(true);
  const el=document.createElement("section");el.className="wpanel";el.id="wpanel";if(pid)el.dataset.pid=pid;el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","wtitle");el.tabIndex=-1;
  el.dataset.mode=mode;
  el.innerHTML=`<div class="whead"><h2 id="wtitle" tabindex="-1">${title}</h2>${mode==="contents"?"":rcvBtn(mode==="story"?"the story so far":"where you are in the story")}<button type="button" class="btn ghost small" id="wclose">Close</button></div>
    ${TABS.length>1?`<div class="wtabs" role="tablist" aria-label="Chapter ${n}">${TABS.map(([k,l])=>`<button type="button" role="tab" class="wtab" id="wtab-${k}" data-wtab="${k}" aria-selected="${k===mode}" aria-controls="wbody" tabindex="${k===mode?0:-1}">${l}</button>`).join("")}</div>`:""}
    <div class="wbody" id="wbody" role="tabpanel"${TABS.length>1?` aria-labelledby="wtab-${mode}"`:""}>${whereBody(mode,RC,x,pid,A)}</div>`;
  RECAP.inert=[...document.body.children].filter(e=>!e.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(e.tagName));RECAP.inert.forEach(e=>e.inert=true);
  document.body.append(back,el);rcvSync();RECAP.open=true;RECAP.at=n+":"+S.pos;RECAP.ret=ret;
  $("wclose").onclick=()=>whereClose(true);
  el.querySelectorAll("[data-wtab]").forEach((b,i,all)=>{b.onclick=()=>{if(b.dataset.wtab===mode)return;whereOpen(null,b.dataset.wtab);const t=$("wtab-"+b.dataset.wtab);if(t)t.focus()};
    b.onkeydown=e=>{const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;e.preventDefault();all[(i+d+all.length)%all.length].click()}}); // arrow keys move between tabs
  el.querySelectorAll(".secs [data-sec]").forEach(b=>b.onclick=()=>{const p=+b.dataset.sec;whereClose(false);if(p!==S.pos)fullGo(p,true);const c=$("chsheetbtn");if(c)c.focus({preventScroll:true})});
  const m=$("wmore");if(m)m.onclick=()=>{rcvStop();const f=$("wfull"),on=f.hidden;f.hidden=!on;m.setAttribute("aria-expanded",String(on));m.textContent=on?"Less":"More"};
  const cd=$("wcard");if(cd)cd.onclick=()=>{whereClose(false);recapCardSet(true,true)};
  el.addEventListener("keydown",e=>{if(e.key==="Tab"){const f=[...el.querySelectorAll("button:not([hidden]):not([tabindex='-1']),a[href]")].filter(b=>b.offsetParent!==null&&!b.disabled);if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(e.shiftKey&&(document.activeElement===a||document.activeElement===$("wtitle"))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
  $("wtitle").focus()}
function whereClose(restore){const p=$("wpanel"),b=$("wback");if(!p&&!b)return;if(p)p.remove();if(b)b.remove();rcvSync();RECAP.open=false;
  (RECAP.inert||[]).forEach(e=>e.inert=false);RECAP.inert=null;
  const r=RECAP.ret;RECAP.ret=null;if(restore){const t=(r&&$(r))||$("chsheetbtn")||$("railwhere");if(t)t.focus()}}
/* a redraw for another page (or leaving the chapter) closes the panel, so it never describes a page the reader has left */
function whereSync(){if(RECAP.open&&(TRACK!=="full"||!CH||RECAP.at!==CH.num+":"+S.pos))whereClose(false)}
addEventListener("hashchange",()=>{whereClose(false);rcvStop()});
/* ===== recaps read aloud (12/29) =====
   A Listen button on the resume card (#rcatch), on Where am I? and Story so far (#wpanel), and on a Previously card whose words come from the recaps file.
   A book has it once its courses.js entry says recapVoice:true. Every line a recap can show is its own clip, audio/recaps/<hash of its words>.mp3, made by
   tools/recap_voice.mjs in the voice that narrates the book, and audio/recaps/clips.json lists them, {hash: [seconds, take]} (the take is what audio-manifest.json has
   for every other mp3: see AU. tools/r2_sync.py writes it; no take means it isn't uploaded yet). So the reader's own mix of choices is a
   list of clips, and a line whose words changed has no clip until it's recorded.
   What's read is what's on the screen (rcvList): the "you are here" line, the recap in the order the story happened (the line about the last choice comes last), and in
   Where am I? who's in the scene. With More open, the longer recap is read in place of the short one: it has the same lines in it, so nothing is said twice.
   There's no button at all unless every line the card could show has a clip and there's a connection: never half a card.
   The pauses are in the clips. iOS lets a page start the next sound from "ended", on the element that a tap started, with the phone locked too, but a page that waits
   on a timer in silence is put to sleep. So there's one element, no timer between clips, and the next clip starts inside the ended handler.
   A host that takes the request and never answers gives no error, so a clip that hasn't made a sound after RCV_WAIT is asked for once from the mirror, and after that the card goes back to Listen (rcvWait).
   Only one thing talks: starting this pauses the narration (which keeps its place, as any pause does), and the narration starting stops this. It keeps no place of its
   own. The time counts as listening (logHear). */
const RCV={audio:audioGuard(new Audio()),clips:{},miss:new Set(),hash:new Map(),box:null,list:[],i:-1,on:false,wait:0,stuck:false,mir:false};
const RCV_WAIT=8000;
RCV.audio.preload="auto";
const rcvHash=t=>{t=String(t).replace(/\s+/g," ").trim();let h=RCV.hash.get(t);if(!h)RCV.hash.set(t,h=sha256(t).slice(0,10));return h}; // tools/recap_voice.mjs hashOf makes the same one
const rcvSrc=h=>R(V2(`audio/recaps/${h}.mp3`));
/* the book's clip list, once a visit; a failed try is asked for again by the next page or when the signal's back. Never waited for */
function rcvLoad(c){if(!c.recapVoice||RCV.clips[c.id]||!offNet())return true;RCV.clips[c.id]="asked";
  audFresh().then(()=>fetch(c.root+(c.id==="pmp"?"audio/v2/recaps/clips.json":"audio/recaps/clips.json"),{cache:"no-cache"})).then(r=>r.ok?r.json():r.status===404?{}:null).catch(()=>null).then(j=>{if(j&&typeof j==="object"){RCV.clips[c.id]=j;const dir=c.root+(c.id==="pmp"?"audio/v2/recaps/":"audio/recaps/");Object.keys(j).forEach(h=>{if(j[h]&&j[h][1])AUD.recs[dir+h+".mp3"]=j[h][1]})}else delete RCV.clips[c.id];rcvSync()});return true}
const rcvBtn=what=>COURSE.recapVoice?`<button type="button" class="btn ghost small rcv" data-what="${esc(what)}" hidden></button>`:"";
const rcvBoxes=()=>[$("rcatch"),$("recapcard"),$("wpanel")].filter(b=>b&&b.querySelector(".rcv"));
const rcvHas=t=>{const C=RCV.clips[COURSE.id],h=rcvHash(t),x=C&&C[h];return !!x&&(Array.isArray(x)?x[0]:x)>0&&!(AUDIO_REMOTE_ONLY&&AU(rcvSrc(h))===rcvSrc(h))&&!RCV.miss.has(COURSE.id+h)}; // no take, and no copy on this site: nothing to play. A plain number is a list saved before 12/29, whose takes are in the old manifest
/* a card's lines and the elements they're in: {t, h, el}. shown: only what's on the screen, in the order it's read */
function rcvList(box,shown){const at=(q,f)=>[...box.querySelectorAll(q)].filter(e=>!shown||e.getClientRects().length).map(el=>{const t=f?f(el):el.textContent.trim();return {t,h:rcvHash(t),el}});
  const here=at(".where"),who=at(".wwho li",el=>`${el.querySelector("b").textContent}. ${el.querySelector(".wwl").textContent}`),head=who.length?at(".wsub").slice(-1):[];
  const L=at(box.id==="wpanel"?".wshort p,.wfull p":".rcbody p:not(.where)"),D=box.id==="recapcard"?null:whereData(),full=D?D.x.full:[],by=new Map();
  L.forEach(x=>by.set(x.t,x)); // a line that's in the short recap and in the long one is read once, where the long one has it
  const n=t=>full.findIndex(f=>f.trim()===t);return [...here,...[...by.values()].sort((a,b)=>n(a.t)-n(b.t)),...head,...who]}
/* draws the buttons: hidden unless the whole card can be read. A card that's gone from the page stops being read */
function rcvSync(){if(RCV.box&&!RCV.box.isConnected){rcvStop();return}
  rcvBoxes().forEach(box=>{const b=box.querySelector(".rcv"),L=rcvList(box),ok=offNet()&&L.length>0&&L.every(x=>rcvHas(x.t))||RCV.box===box&&RCV.on,on=RCV.on&&RCV.box===box,s=on?"Pause":"Listen",had=document.activeElement===b;
    b.onclick=()=>rcvTap(box);if(b.dataset.s!==s){b.dataset.s=s;b.innerHTML=`<span aria-hidden="true">${on?"❚❚":"▶"}</span> ${s}`;b.setAttribute("aria-label",`${s}${on?"":" to"} ${b.dataset.what}`)}
    if(b.hidden===ok){b.hidden=!ok;if(!ok&&had){const f=box.querySelector("#wtitle,#rcatchx,#rctoggle");if(f)f.focus({preventScroll:true})}}})}
function rcvMark(){const x=RCV.list[RCV.i];document.querySelectorAll(".rcvon").forEach(e=>{if(!x||e!==x.el)e.classList.remove("rcvon")});if(!x||!x.el.isConnected)return;x.el.classList.add("rcvon");
  if(RCV.box.id==="wpanel")x.el.scrollIntoView({block:"nearest"})} // the sheet scrolls to the line; the page itself is left where the reader has it
function rcvTap(box){const a=RCV.audio;if(RCV.on&&RCV.box===box){rcvPause();return}
  const L=rcvList(box,true);if(!L.length)return;const cur=RCV.box===box&&RCV.list[RCV.i],k=cur?L.findIndex(x=>x.h===cur.h):-1; // paused: on from there, with More open or closed since
  if(NAR.soft)softEnd("recap");NAR.listening=false;if(!NAR.audio.paused)NAR.audio.pause(); // its pause handler saves the place
  RCV.box=box;RCV.list=L;RCV.on=true;if(k>=0&&RCV.stuck)rcvClip(k);else if(k>=0&&!a.ended){RCV.i=k;rcvGo()}else rcvClip(k>=0?k+1:0)}
/* play the clip at i, from the tap or from the last one's ended: src and play() in the same turn */
function rcvClip(i){const x=RCV.list[i],a=RCV.audio;if(!x){rcvStop();return}RCV.i=i;RCV.stuck=RCV.mir=false;a.src=AU(rcvSrc(x.h));rcvGo();
  const nx=RCV.list[i+1];if(nx)try{fetch(AU(rcvSrc(nx.h)),{mode:"no-cors",priority:"low"}).catch(()=>{})}catch(e){}} // the next one is on its way while this one plays
function rcvGo(){const a=RCV.audio,i=RCV.i,box=RCV.box;a.playbackRate=NAR.rate;const p=a.play();if(p)p.catch(e=>{if(e&&e.name==="NotAllowedError"&&RCV.on&&RCV.box===box&&RCV.i===i)rcvPause()});rcvMark();rcvSync();rcvMedia();rcvWait()}
/* no sound for RCV_WAIT while it should be playing: the mirror, once a clip, and then Listen again, with the place kept. A mirror that didn't answer either isn't kept for the rest of the visit */
function rcvWait(){clearTimeout(RCV.wait);RCV.wait=setTimeout(()=>{const a=RCV.audio,s=a.src;if(!RCV.on||!a.paused&&a.readyState>2&&a.currentTime>0)return; /* it's playing after all */if(AUD.log)AUD.log("recap clip stuck "+audLocalRel(s));
  if(audRemote(s)&&s===audCanon(s)&&!RCV.mir&&offNet()){RCV.mir=AUD.mirror=true;a.src=audVia(s);rcvGo();return}
  if(RCV.mir)AUD.mirror=false;RCV.stuck=true;rcvPause()},RCV_WAIT)}
function rcvPause(){RCV.on=false;clearTimeout(RCV.wait);RCV.audio.pause();rcvSync();rcvMedia()}
function rcvStop(){if(!RCV.box)return;const was=RCV.on;RCV.on=RCV.stuck=false;clearTimeout(RCV.wait);RCV.box=null;RCV.list=[];RCV.i=-1;if(was||!RCV.audio.paused)RCV.audio.pause();rcvMark();rcvSync();narMedia();narMsState()}
/* the lock screen: its buttons work this while it's the last thing that played (narration's handlers, below, ask RCV.box first) */
function rcvMedia(){if(!("mediaSession" in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:"Story so far",artist:COURSE.full_title||COURSE.title,album:CH?`Chapter ${CH.num}`:"",artwork:[{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png"}]});navigator.mediaSession.playbackState=RCV.on?"playing":"paused";navigator.mediaSession.setPositionState()}catch(e){}}
function rcvKey(k){if(k==="play"){if(!RCV.on){RCV.on=true;RCV.stuck?rcvClip(RCV.i):RCV.audio.ended?rcvClip(RCV.i+1):rcvGo()}}else if(k==="pause")rcvPause();else if(k==="stop")rcvStop()} // the rest (skips, the scrubber) have nothing to do here
{const a=RCV.audio;a.addEventListener("playing",()=>logHear());["pause","ended"].forEach(ev=>a.addEventListener(ev,()=>logHear())); // settled before the next clip takes the element
  a.addEventListener("ended",()=>{if(RCV.on)rcvClip(RCV.i+1)});
  a.addEventListener("pause",()=>{if(RCV.on&&a.paused&&!a.ended)rcvPause()}); // a call, or the headphones came out
  a.addEventListener("waiting",()=>{if(RCV.on)rcvWait()});
  a.addEventListener("timeupdate",()=>{if(a.currentTime>0&&!a.paused)clearTimeout(RCV.wait);if(RCV.box&&!RCV.box.isConnected)rcvStop()}); // whatever took the card off the page
  a.addEventListener("error",()=>{const x=RCV.list[RCV.i];if(!x)return;if(offNet())RCV.miss.add(COURSE.id+x.h);rcvStop()}); // audioGuard has tried the mirror and this site: no clip, so no button
  addEventListener("online",()=>{RCV.miss.clear();if(COURSE)rcvLoad(COURSE);rcvSync()});addEventListener("offline",rcvSync)}
/* a phone tab left in memory and brought back days later counts as a return too */
let recapHid=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){recapHid=Date.now();return}
  if(recapHid&&Date.now()-recapHid>=3*864e5&&COURSE){RECAP.t0=Date.now();RECAP.last[COURSE.id]=recapHid;RECAP.auto.clear();RECAP.back=false;if(TRACK==="full"&&CH&&S&&!RECAP.open)render()}recapHid=0});
addEventListener("keydown",e=>{if(RECAP.open&&e.key==="Escape"){e.preventDefault();whereClose(true)}});

/* ===== labs: the Labs step's lab cards (lab.js draws them), completion, and the Labs waiting list ===== */
function labsDone(c,st){const L=labsOf(c);return !L.length||(!!window.HalcyonLab&&L.every(l=>HalcyonLab.done(l,((st||{}).labs||{})[l.id])))}
/* a lab with after:"<scene id>" waits for that decision, so a reader who opens Labs early doesn't meet its teacher or its story first. Open once every
   decision up to it is answered, the chapter is finished, the Audiobook has played past it, the lab's already done, or spoilers are on. An id that isn't
   in the chapter never locks */
function labLocked(c,st,l){const i=l.after?c.scenes.findIndex(s=>s.id===l.after):-1;if(i<0||store.get("spoilers",false)||(st||{}).doneAt||window.HalcyonLab&&HalcyonLab.done(l,((st||{}).labs||{})[l.id])||c.scenes.slice(0,i+1).every((_,k)=>((st||{}).picks||{})[k]!==undefined))return false;
  return !heardPast(c,"s"+i)}
function labsMount(only){const L=labsOf(CH);S.labs=S.labs||{};if(!window.HalcyonLab)return;L.forEach((l,k)=>{if(only&&!only.includes(l.id))return;const el=document.getElementById("lab-"+l.id);if(el)HalcyonLab.mount(el,l,S.labs[l.id]||(S.labs[l.id]={q:{}}),{R,paras,mentor:l.mentor||MENTOR_FULL(),k,n:L.length,
  save:(lab,st,justDone)=>{recHide(S,"_t",{...(S._t||{}),[l.id]:1}); /* the reader did this one: labJoin */const moved=(save()||[]).filter(id=>id!==l.id);if(moved.length)labsMount(moved);if(labsDone(CH,S))labUnqueue(CH.num);if(justDone){renderRail();const ct=$("page").querySelector(".contents .secs");if(ct)ct.outerHTML=secListHTML()}}})})}
/* the Audiobook can't do a lab, so listening to a chapter that has one saves it here (in the synced listening record) until it's done */
function labsWaiting(){const q=lget().labq||[];return TRACKS.full.list().filter(c=>q.includes(c.num)&&labsOf(c).length&&!labsDone(c,c.num===(TRACK==="full"&&CH?CH.num:-1)?S:load("full",c.num)))}
function labQueue(n){const c=TRACKS.full.list().find(x=>x.num===n);if(!c||!labsOf(c).length||labsDone(c,load("full",n)))return;const q=lget().labq||[];if(!q.includes(n))lput({labq:[...q,n].sort((a,b)=>a-b)},true)}
function labUnqueue(n){const q=lget().labq||[];if(q.includes(n))lput({labq:q.filter(x=>x!==n)},true)}
function openLabs(n){openChapter("full",n);const p=steps(CH).findIndex(x=>x.k==="labs");if(p>=0)fullGo(p,true)}
function labWaitHTML(){const W=labsWaiting();if(!W.length)return "";return `<div class="nextstep labwait"><span class="prog">🧪 Labs waiting</span><p>Hands-on labs from chapters you listened to. They need a screen and a few taps, so they wait here until you're ready.</p>${W.map(c=>{const n=labsOf(c).length;return `<button class="btn small" type="button" data-labs="${c.num}">Ch ${c.num} · ${esc(c.title)} · ${n} lab${n>1?"s":""}</button>`}).join("")}</div>`}
function wireLabWait(){$("page").querySelectorAll("[data-labs]").forEach(b=>b.onclick=()=>openLabs(+b.dataset.labs))}
function labMention(c){const n=labsOf(c).length;if(!n)return "";const L=`${n} lab${n>1?"s":""}`;return `<p class="prog blab">${labsDone(c,load("full",c.num))?L+", done":(lget().labq||[]).includes(c.num)?L+" waiting in Labs. Not read aloud.":`${L} to try yourself. Not read aloud; ${n>1?"they wait":"it waits"} in Labs.`}</p>`}

/* ===== mock exam =====
   Forms: a course can carry more than one full practice exam. A mock part belongs to form n when it has form:n, or when its part name
   starts "Mn:" (CPHIMS "M1: Practice exam 1", "M2: Practice exam 2"). A part with neither is form 1, so a bank split into parts by
   domain (PMP's People, Process and Business Environment, CISA's five domains) stays one exam. A form's name is the part's formName,
   or the text after "Mn:", and the picker appears only when there are two or more forms.
   Saved state: form 1 keeps the keys every course has always used (base+900 the attempt in progress, base+901 finished attempts), so
   progress saved before forms existed needs no migration. Form n from 2 up uses base+910+2(n-2) and the key after it (form 2: 910 and 911).
   The server records 901 and up as side records, never as a place to resume, so resume reads lastplace.<course> {t:"mock",f}.
   Pretest items: an item with scored:false is mixed in unmarked. It doesn't count toward the score, the domain and subdomain breakdown,
   the task history or readiness, and the results page tags it. Handbook mode, offered only when a form has unscored items, runs just the
   scored items in the course's mockMinutes, with no breaks. Old history rows have no f (form 1) and no pre. For most courses their total is
   already the scored count, but CPHIMS rows saved before 2026-10-12 counted all 115 items, pretest included; they stay as saved, and
   mastery() leaves out the byTask of any row with no pre whose total is above its form's scored count. */
let MS=null,mockTimer=null,MOCK_FORM=1;
/* the practice exam bank on demand (UX step 4, 2026-11-30). PMP's bank (mock/, about 330 KB, six parts pushed to window.HALCYON_MOCK) used to
   load with the page; courses.js mockFiles now names it, and it loads only when something needs the questions: the practice exam (openMock,
   with a short "Loading the practice exam" page) or a practice set. Until then mockForms() reads the course's mockForms list and hasMock()
   is true, so the Library, labels, badges and readiness come out exactly as with the bank in (none of them reads a question; PMP has no
   unscored items). tests/ux_step4.spec.mjs holds the list to the bank. The worker keeps the files, so it opens offline too. */
function mockIn(c){c=c||COURSE;return !(c&&c.mockFiles)||!!c._mock}
function mockLoad(c){c=c||COURSE;if(mockIn(c))return Promise.resolve(true);
  return c._mockP||(c._mockP=loadScripts(c.mockFiles.map(x=>c.root+x)).then(r=>{c._mockP=null;if(r.every(Boolean)){c._mock=true;if(COURSE===c)buildOrders();return true}
    // a part didn't come (offline, never saved): all of it goes again next time, in file order, because the option shuffle follows the order the parts arrive
    if(c.id==="pmp")window.HALCYON_MOCK=undefined;else ((window.HALCYON_DATA||{})[c.id]||{}).mock=[];c.mockFiles.forEach(x=>scriptForget(c.root+x));return false}))}
function mockWait(then){const c=COURSE;$("mockcard").hidden=true;$("railgame").hidden=true;
  $("page").innerHTML=`<div class="kicker">Practice Exam</div><h1>${esc(c.mockTitle||"Practice exam")}</h1><p class="mockwait" role="status"><span class="spin" aria-hidden="true"></span>Loading the practice exam</p>`;
  setTimeout(navSync,0);mockLoad(c).then(ok=>{if(COURSE!==c||TRACK!=="mock")return;if(ok)return then();
    $("page").innerHTML=`<div class="kicker">Practice Exam</div><h1>${esc(c.mockTitle||"Practice exam")}</h1><div class="story"><p>The practice exam didn't load. Check your signal and try again.</p></div><div class="bar"><button class="btn" id="mockretry" type="button">Try again</button><button class="btn ghost" id="mockhome" type="button">Back to the course</button></div>`;
    $("mockretry").onclick=()=>mockWait(then);$("mockhome").onclick=()=>{TRACK=null;renderHome();renderRail();top()}})}
/* a course's mockBlurb is plain text, or a function of what's in the exam (PMP): how many questions, unscored ones, each domain, agile or hybrid,
   the size of each case, chart questions and question kinds, with home when the online box left some out */
const NWORD=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
function mockFacts(qs,home){const n=f=>qs.filter(f).length,by=f=>qs.reduce((o,q)=>{const k=f(q);if(k)o[k]=(o[k]||0)+1;return o},{}),kinds=by(q=>QT.kind(q));
  return {n:qs.length,pre:n(q=>!scoredQ(q)),dom:by(q=>q.domain),agile:n(q=>q.approach&&q.approach!=="predictive"),cases:Object.values(by(q=>q.case)),charts:n(q=>q.fig||q.kind==="point"),kinds,single:n(q=>!QT.kind(q)),home:!!home,
    word:x=>NWORD[x]||String(x),and:(L,last)=>L.length<2?L.join(""):L.length===2?L.join(last||" and "):L.slice(0,-1).join(", ")+", and "+L[L.length-1]}}
const mockAbout=(qs,home)=>{const b=COURSE.mockBlurb;return typeof b==="function"?b.call(COURSE,mockFacts(qs,home)):b||""};
function mockAboutAll(forms){const b=COURSE.mockBlurb;if(typeof b!=="function")return b||"";const L=new Set(forms.map(x=>{const all=mockQuestions(x.f),qs=homeQs(all);return mockAbout(qs,qs.length<all.length)}));return L.size===1?[...L][0]:b.call(COURSE,null)} // the picker speaks for every form at once
const homeSecs=(qs,all)=>Math.round(MOCK_LIMIT()/60*qs.length/all.length)*60;
const MOCK_WEAK=70; // results: an area below this percent gets a reread pointer
function MOCK_LIMIT(){if(MS&&MS.home&&MS.limit)return MS.limit;const fm=COURSE.formMinutes;return ((fm&&fm[MOCK_FORM])||COURSE.mockMinutes||240)*60} // formMinutes:{form:minutes} gives each form its own clock (AFOQT subtests run 5 to 35 minutes, 2026-11-07)
function partForm(p){if(p&&p.form!=null&&Number.isInteger(+p.form)&&+p.form>=1)return +p.form;const m=/^M(\d+):/.exec((p&&p.part)||"");return m&&+m[1]>=1?+m[1]:1}
function mockQuestions(f){const all=[],cases=[];(DATA().mock||[]).forEach(p=>{if(!p||!p.questions)return;const pf=partForm(p);if(f!=null&&pf!==f)return;(p.cases||[]).forEach(c=>cases.push({...c,form:pf}));p.questions.forEach((q,i)=>all.push({...q,id:p.part.slice(0,3)+i,form:pf}))});all.forEach(q=>{if(q.case)q.cases=cases.filter(c=>c.form===q.form)});return all}
function mockForms(){if(!mockIn())return (COURSE.mockForms||[]).map(([f,label])=>({f,label}));const m=new Map();(DATA().mock||[]).forEach(p=>{if(!p||!p.questions||!p.questions.length)return;const f=partForm(p);if(!m.has(f))m.set(f,{f,label:p.formName||(/^M\d+:\s*(.+)$/.exec(p.part||"")||[])[1]||`Practice exam ${f}`})});return [...m.values()].sort((a,b)=>a.f-b.f)}
function formLabel(f){const x=mockForms().find(x=>x.f===f);return x?x.label:`Practice exam ${f}`}
function multiForm(){return mockForms().length>1}
function mockKey(f){f=f||MOCK_FORM||1;return COURSE.base+(f===1?900:910+2*(f-2))}
function mockHistKey(f){return mockKey(f)+1}
function mockHist(f){const H=store.get("c"+mockHistKey(f),null);return H&&Array.isArray(H.list)?H.list:[]}
function mockHistAll(withUns){const fs=[1,...mockForms().map(x=>x.f).filter(f=>f!==1)];const out=[];fs.forEach(f=>mockHist(f).forEach(a=>{if(a.unscored&&!withUns)return;out.push({...a,f:a.f||f})}));return out.sort((a,b)=>String(a.at).localeCompare(String(b.at)))}
const scoredQ=q=>q.scored!==false;
const MODE_NAME={exam:"Exam mode",practice:"Practice mode",handbook:"Handbook mode"};
// whether hasMock() can be trusted yet: PMP's bank is named in courses.js (mockFiles); another book's is in its later files, in once it's whole
function mockKnown(c){c=c||COURSE;return !!(c.mockFiles||whole(c))}
function hasMock(){return !mockIn()||mockQuestions().length>0} // a course whose bank is still being written offers no mock anywhere: no card button, no chapter end button, no plan line, no readiness card
const MOCK_SOON="Coming soon. The practice exam for this course is still being written.";
/* test center only types (2026-12-21): a course lists the question kinds its real exam uses only at a test center (testCenterOnly in courses.js,
   from PMI's outline of 11 August 2026: matching, point and click and pull-down are "Only available on CBT"). When a form has any, its start
   page offers a box for people who'll take the exam online. Ticked, a new attempt leaves those items out and its clock shrinks in step, so the
   pace per question stays the same. The attempt keeps home:true and limit; the box is remembered on this device, and a started attempt never changes. */
const tcOnly=q=>(COURSE.testCenterOnly||[]).includes(QT.kind(q)),TC_NAMES={multi:"multiple response",match:"matching",point:"pick a spot on a chart",pull:"pull-down"};
const homeOn=()=>!!COURSE.testCenterOnly&&store.get("examhome."+COURSE.id,false)===true;
function homeQs(qs){const L=qs.filter(q=>!tcOnly(q));return homeOn()&&L.length?L:qs}
function homeBox(qs){const L=qs.filter(tcOnly);if(!L.length||L.length===qs.length)return "";const N=COURSE.testCenterOnly.filter(k=>L.some(q=>QT.kind(q)===k)).map(k=>TC_NAMES[k]);
  return `<div class="card homebox"><label class="chk"><input type="checkbox" id="examhome" ${homeOn()?"checked":""}><span>I'm taking the real exam online, not at a test center</span></label><p>${esc(COURSE.certBody||"The exam body")} uses some question types only at test centers. Tick this to leave out the ${L.length} here (${N.length>1?N.slice(0,-1).join(", ")+" and "+N[N.length-1]:N[0]}). The time drops to match.</p></div>`}
function freshMock(mode){const all=mockQuestions(MOCK_FORM).filter(q=>mode!=="handbook"||scoredQ(q)),qs=homeQs(all),home=qs.length<all.length?{home:true,limit:homeSecs(qs,all)}:{};const seed=Date.now()%100000;
  const B=[],at={};qs.forEach(q=>{if(!q.case)return B.push([q]);if(!at[q.case])B.push(at[q.case]=[]);at[q.case].push(q)});B.forEach(b=>b.sort((x,y)=>(x.cq||0)-(y.cq||0))); // a bank with no cases: one block per item, the same order as before
  const ord=window.HalcyonOrder.perm("mock"+seed,B.length).flatMap(i=>B[i].map(q=>q.id));return{mode,form:MOCK_FORM,...home,order:ord,ans:{},flagged:{},cur:0,elapsed:0,breaksTaken:[],onBreak:null,submitted:false,startedAt:new Date().toISOString()}}
// a saved attempt, with any question the bank no longer has dropped (an attempt with none left is no attempt)
/* a rewritten exam gets new question ids (its parts get a new name), so an answer to an old question is never read as an answer to a new one:
   loadMock then finds none of the saved ids and gives no attempt. The start page says why. Finished scores are in the history, on their own key. */
function mockGone(f){const st=store.get("c"+mockKey(f),null);if(!st||!Array.isArray(st.order)||!st.order.length||loadMock(f))return "";
  return st.submitted?"This exam has new questions since you last took it. Your score is still on your Progress page.":"This exam has new questions now, so the attempt you'd started is closed. Any scores you've finished are still on your Progress page."}
function loadMock(f){const st=store.get("c"+mockKey(f),null);if(!st||!Array.isArray(st.order))return null;const ids=new Set(mockQuestions(f).map(q=>q.id));const order=st.order.filter(id=>ids.has(id));if(!order.length)return null;if(order.length!==st.order.length){const keep=new Set(order),prune=o=>Object.fromEntries(Object.entries(o||{}).filter(([k])=>keep.has(k)));st.order=order;st.ans=prune(st.ans);st.flagged=prune(st.flagged);st.part=prune(st.part);st.cur=Math.min(st.cur||0,order.length-1)}return exBase(qPrune(st,Object.fromEntries(mockQuestions(f).map(q=>[q.id,q]))),mockKey(f))}
/* case studies (PMP, 2026-10-25): a mock part may carry cases:[{id,title,text[]}] for its whole form, an item points at one with case:"id",
   and cq is its place in the case. freshMock keeps a case's items together in cq order as one block wherever the shuffle puts it, the
   scenario shows above each of them (open or folded as the reader last left it), the review shows it once above the run, and a break
   that would fall inside a case waits for the case's last item. Attempts saved before cases existed load as saved. */
let MCASE_OPEN=true;
function mqOrd(q,byId){if(QT.kind(q))return [];if(q.fixedOrder)return [...Array(q.opts.length).keys()];let o=q;if(COURSE.caseOneOrder&&q.case&&(q.cq||1)>1)o=Object.values(byId).find(x=>x.form===q.form&&x.case===q.case&&(x.cq||1)===1)||q;return order("mq"+o.id,q.opts.length)} // caseOneOrder (AFOQT Situational Judgment, 2026-11-07): a case's later items show its first item's option order, so MOST and LEAST read off one list
function mockCaseOf(q){return q&&q.case?(q.cases||[]).find(c=>c.id===q.case)||null:null}
function mockCase(q,qs){const cs=mockCaseOf(q);if(!cs)return "";const L=qs.filter(x=>x.case===q.case).sort((x,y)=>(x.cq||0)-(y.cq||0)),k=L.indexOf(q)+1;
  return `<details class="qpass qmcase"${MCASE_OPEN?" open":""}><summary><span class="kicker">${esc(cs.label||COURSE.caseLabel||"Case study")}${k&&L.length>1?`, question ${k} of ${L.length}`:""}</span> <b>${esc(cs.title||"Case")}</b></summary>${paras([].concat(cs.text||[]))}</details>`}
function mockBreaks(byId){const o=MS.order,cs=k=>(byId[o[k]]||{}).case;return (COURSE.mockBreaks||[]).map(b=>{while(b>0&&b<o.length&&cs(b)&&cs(b)===cs(b-1))b++;return b})}
/* one exam in two tabs: see recBase. An answer is one thing with its unfinished pick (part). The joins return false when this tab's page is out of date (handed in, or begun again, in the other tab): the saved
   copy is taken and drawn, and the write is off */
const exSnap=H=>exJ([H.ans||{},H.part||{},H.flagged||{}]);
const exBase=(H,k)=>{if(H){recBase(H,PROF.key("c"+k),exSnap(H));recHide(H,"_l",1)}return H},exLand=(H,k,rec)=>recLand(H,PROF.key("c"+k),exJ(rec||H),exSnap(H)),exMoved=(H,k)=>recMoved(H,PROF.key("c"+k));
// another attempt is saved. The newer one is the one to be on, except when this tab's never got written at all (_l: storage was full) and has more answers in it: then nobody handed it in, and it stays
const exTake=(m,sv)=>String(sv.startedAt)>String(m.startedAt)&&(!!m._l||Object.keys(m.ans||{}).length<=Object.keys(sv.ans||{}).length);
function exJoin(m,sv){const [a0,p0,f0]=JSON.parse(m._b||"[{},{},{}]"),pack=(a,p)=>{const o={};[[a,"a"],[p,"p"]].forEach(([x,n])=>Object.entries(x||{}).forEach(([id,v])=>{(o[id]=o[id]||{})[n]=v}));return o},r=recMap(pack(a0,p0),pack(m.ans,m.part),pack(sv.ans,sv.part));
  m.ans={};const P={};Object.entries(r).forEach(([id,x])=>{if(x.a!==undefined)m.ans[id]=x.a;if(x.p!==undefined)P[id]=x.p});if(Object.keys(P).length)m.part=P;else delete m.part;m.flagged=recMap(f0,m.flagged,sv.flagged)}
function mockJoin(){const k=mockKey(MOCK_FORM||1);if(!MS||!exMoved(MS,k))return true;const sv=loadMock(MOCK_FORM||1);if(!sv)return true;const other=sv.startedAt!==MS.startedAt;
  if(other?exTake(MS,sv):sv.submitted&&!MS.submitted){MS=sv;render();return false}
  if(other||MS.submitted)return true;
  exJoin(MS,sv);MS.elapsed=Math.max(+MS.elapsed||0,+sv.elapsed||0);MS.breaksTaken=[...new Set([...(sv.breaksTaken||[]),...(MS.breaksTaken||[])])];recBase(MS,PROF.key("c"+k),exSnap(sv));return true}
addEventListener("storage",e=>{try{if(!COURSE||TRACK!=="mock"||!MOCK_FORM||!mockIn()||e.key!==PROF.key("c"+mockKey()))return;
  if(!MS){const sv=loadMock(MOCK_FORM);if(sv&&!sv.submitted){MS=sv;render()}return} // the start page is up and the other tab has started
  const was=exSnap(MS);if(mockJoin()&&exSnap(MS)!==was)render()}catch(err){console.error(err)}});
function persistMock(){if(MOCK_FORM===SIT_F&&MS&&MS.sitting)return sitPersist();if(!MS)return true;if(!mockJoin())return false;const f=MOCK_FORM||1,k=mockKey(f);if(MS&&MS.order&&!MS.submitted)store.set("lastplace."+COURSE.id,{t:"mock",f});store.set("c"+k,MS);exLand(MS,k);store.set("cur",COURSE.base+900);if(SYNC){const copy=JSON.parse(JSON.stringify(MS));clearTimeout(syncTimer);syncTimer=setTimeout(()=>{delete SPEND[k];SYNC(k,copy)},600);SPEND[k]=[k,copy]}return true}
// f: the form to open. Left out with two or more forms, it opens the picker; with one form, that form.
function openMock(f,n){clearInterval(mockTimer);TRACK="mock";if(!mockIn()){MOCK_FORM=f===undefined?null:f;MS=null;mockWait(()=>openMock(f,n));top();return} /* MOCK_FORM now, so the address the page writes while it loads is the one asked for */if(f===SIT_F)SIT_N=Math.max(0,Math.min(n|0,SITS().length-1));const forms=mockForms();
  if(!(f===SIT_F&&SIT())&&!forms.some(x=>x.f===f))f=forms.length>1?null:(forms[0]?forms[0].f:1);if(hasMock()){libTouch(f==null?{t:"mock"}:f===SIT_F?{t:"mock",f,s:SIT_N}:{t:"mock",f});store.set("track","mock")}MOCK_FORM=f;MS=f==null?null:f===SIT_F?loadSit():loadMock(f);render();top()}
function fmtTime(s){s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return `${h}:${String(m).padStart(2,"0")}:${String(x).padStart(2,"0")}`}
function mockTick(){clearInterval(mockTimer);if(!MS||MS.submitted||MS.mode==="practice")return;mockTimer=setInterval(()=>{if(document.hidden||MS.onBreak!==null)return;MS.elapsed++;const t=$("mocktime");if(t)t.textContent=fmtTime(MOCK_LIMIT()-MS.elapsed);if(MS.elapsed%15===0)persistMock();if(MS.elapsed>=MOCK_LIMIT()){mockSubmit()}},1000)}
function lastLine(last){return last?`Last attempt: <b>${last.right} of ${last.total}</b> (${last.total?Math.round(last.right/last.total*100):0}%) on ${new Date(last.at).toLocaleDateString("en-US",{month:"short",day:"numeric"})}.`:""}
function mockPicker(forms){
  $("page").innerHTML=`<div class="kicker">Practice Exam</div><h1>${esc(COURSE.mockTitle||"Practice exam")}</h1><div class="story"><p>${["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve"][forms.length]||forms.length} ${esc(COURSE.mockFormsLabel||"full practice exams")}. Each one has its own questions and keeps its own history. ${esc(mockAboutAll(forms))}</p></div>
   <div class="grid2">${forms.map(x=>{const st=loadMock(x.f),inprog=!!(st&&!st.submitted),last=mockHist(x.f).slice(-1)[0];
     return `<div class="card mockform" data-formcard="${x.f}"><h3>${esc(x.label)}</h3><p>${inprog?"In progress. ":""}${last?lastLine(last):"You haven't taken this one yet."}</p><button class="btn" type="button" data-form="${x.f}">${inprog?"Continue":"Open"} ${esc(x.label)}</button></div>`}).join("")}${sitCards()}${wrCardHTML()}</div>`;
  $("page").querySelectorAll("[data-form]").forEach(b=>b.onclick=()=>openMock(+b.dataset.form));$("page").querySelectorAll("[data-sit]").forEach(b=>b.onclick=()=>openMock(SIT_F,+b.dataset.sit));if($("wropen"))$("wropen").onclick=()=>openWriting(null)}
function mockRender(){if(!mockIn())return mockWait(render);
  const forms=mockForms(),multi=forms.length>1;
  if(!forms.length){$("page").innerHTML=`<div class="kicker">Practice Exam</div><h1>${esc(COURSE.mockTitle||"Practice exam")}</h1><div class="story"><p>${MOCK_SOON}</p></div><div class="bar"><button class="btn ghost" id="mockhome" type="button">Back to the course</button></div>`;$("mockhome").onclick=()=>{TRACK=null;renderHome();renderRail();top()};return}
  if(MOCK_FORM===SIT_F&&SIT())return sitRender(); // the full sitting (courses with mockSitting)
  if(!forms.some(x=>x.f===MOCK_FORM)){if(multi){MOCK_FORM=null;MS=null;return mockPicker(forms)}MOCK_FORM=forms[0].f;MS=loadMock(MOCK_FORM)}
  const qs=mockQuestions(MOCK_FORM);const byId={};qs.forEach(q=>byId[q.id]=q);
  const label=formLabel(MOCK_FORM),back=multi?`<button class="linkbtn" type="button" id="allforms">All practice exams</button> › `:"";
  if(!MS){const bank=qs;{const qs=homeQs(bank),cut=qs.length<bank.length;const sc=qs.filter(scoredQ).length,pre=qs.length-sc,minsOf=(q,a)=>Math.round((cut?homeSecs(q,a):MOCK_LIMIT())/60),mins=minsOf(qs,bank),hmins=minsOf(qs.filter(scoredQ),bank.filter(scoredQ)),brk=(COURSE.mockBreaks||[]).length?`, optional breaks after ${qs.some(q=>q.case)?"about ":""}questions ${COURSE.mockBreaks.join(" and ")}`:"";
    $("page").innerHTML=`<div class="kicker">${back}Practice Exam</div><h1>${esc(multi?label:(COURSE.mockTitle||"Practice exam"))}</h1><div class="story"><p>${qs.length} questions${pre?`, ${sc} of them scored`:""}. ${esc(mockAbout(qs,cut))}</p></div>${(t=>t?`<div class="callout" id="mockgone"><p>${esc(t)}</p></div>`:"")(mockGone(MOCK_FORM))}${homeBox(bank)}
    <div class="grid2"><div class="card"><h3>Exam mode</h3><p>${mins} minutes, the timer runs${brk}, results and explanations at the end.${pre?` All ${qs.length} questions. ${pre} of them are unscored pretest items mixed in like the ones on the real exam, and the results show which.`:""}</p><button class="btn" id="exam" type="button">Start exam mode</button></div>${pre&&sc?`<div class="card"><h3>Handbook mode</h3><p>Only the ${sc} scored questions in ${hmins} minutes, the timer runs. The ${pre} pretest items are left out.</p><button class="btn ghost" id="handbook" type="button">Start handbook mode</button></div>`:""}<div class="card"><h3>Practice mode</h3><p>No timer. See the answer and ${midMentor(MENTOR())}'s explanation after each question.</p><button class="btn ghost" id="practice" type="button">Start practice mode</button></div></div>`;
    const go=mode=>()=>{const sv=loadMock(MOCK_FORM);MS=sv&&!sv.submitted?sv:recBase(freshMock(mode),PROF.key("c"+mockKey(MOCK_FORM)),exSnap({}));persistMock();render()}; // the other tab may have started it since this page was drawn
    $("exam").onclick=go("exam");$("practice").onclick=go("practice");if($("handbook"))$("handbook").onclick=go("handbook");if($("allforms"))$("allforms").onclick=()=>openMock();
    if($("examhome"))$("examhome").onchange=e=>{store.set("examhome."+COURSE.id,e.target.checked);render();$("examhome").focus()};return}}
  if(MS.submitted)return mockResults(byId);
  if(MS.onBreak!==null){$("page").innerHTML=`<h1>Break</h1><div class="story"><p>You've finished question ${MS.onBreak}. Take up to 10 minutes. The exam timer is paused. On the real exam you can't go back to earlier questions after a break.</p></div><div class="bar"><button class="btn" id="resume" type="button">Resume the exam</button></div>`;$("resume").onclick=()=>{MS.breaksTaken.push(MS.onBreak);MS.onBreak=null;persistMock();render()};return}
  const i=Math.min(MS.cur||0,MS.order.length-1),q=byId[MS.order[i]],chosen=MS.ans[q.id],prac=MS.mode==="practice",showAns=prac&&chosen!==undefined;
  const ord=mqOrd(q,byId);
  $("page").innerHTML=`<div class="kicker">Practice exam · ${multi?esc(label)+" · ":""}${MODE_NAME[MS.mode]||"Exam mode"} · Question ${i+1} of ${MS.order.length}</div>
   ${mockCase(q,qs)}${xpHTML("aid",q)}${figHTML(q.fig)}<fieldset class="qitem" data-qid="${esc(q.id)}"><legend>${qLegend(q)}</legend>${QT.kind(q)?qBody(q,"mq","mq"+q.id,qVal(MS,q.id),showAns)+(prac&&!showAns?`<button class="btn" type="button" id="qcheck">Check my answer</button>`:""):ord.map((oi,pos)=>`<label class="qopt ${showAns?(oi===q.a?"qright":oi===chosen?"qwrong":""):""}"><input type="radio" name="mq" value="${oi}" ${chosen===oi?"checked":""} ${showAns?"disabled":""}><span class="k">${"ABCDE"[pos]}</span> ${optHTML(q.opts[oi])}</label>`).join("")}
   ${showAns?`<p class="qwhy"${QT.kind(q)?` id="qwhy" tabindex="-1"`:""}><b>${qSaid(q,chosen)}</b> ${q.why} <span class="tag">${q.task} ${TASKNAMES[q.task]||""}</span></p>`:""}</fieldset>
   <div class="bar"><button class="btn ghost" id="prev" type="button" ${i===0?"disabled":""}>Back</button><button class="btn" id="nextq" type="button">${i+1<MS.order.length?"Next":"Review and submit"}</button><label class="chk"><input type="checkbox" id="flagq" ${MS.flagged[q.id]?"checked":""}> Flag for review</label></div>
   <details class="navgrid"><summary>All questions (${Object.keys(MS.ans).length} answered, ${Object.values(MS.flagged).filter(Boolean).length} flagged)</summary><div>${MS.order.map((id,k)=>`<button type="button" data-q="${k}" class="nq ${MS.ans[id]!==undefined?"done":""} ${MS.flagged[id]?"flag":""} ${k===i?"now":""}">${k+1}</button>`).join("")}</div></details>
   <div class="bar"><button class="btn ghost" id="submitnow" type="button">Submit exam</button></div>`;
  $("page").querySelectorAll("input[name=mq]").forEach(r=>r.onchange=()=>{MS.ans[q.id]=+r.value;persistMock();if(MS.mode==="practice")render()});
  if(QT.kind(q)&&!showAns){QT.wire($("page"),q,"mq",v=>{qPut(MS,q,v,prac);persistMock()});
    const ck=$("qcheck");if(ck)ck.onclick=()=>{const v=qPart(MS,q.id);if(!qDone(q,v)){$("page").querySelector(".qst").textContent=QT.need(q);return}qPut(MS,q,v);persistMock();render();const w=$("qwhy");w.scrollIntoView({block:"nearest"});w.focus({preventScroll:true})}}
  $("flagq").onchange=e=>{MS.flagged[q.id]=e.target.checked;persistMock()};const mc=$("page").querySelector(".qmcase");if(mc)mc.ontoggle=()=>{MCASE_OPEN=mc.open};
  $("prev").onclick=()=>{MS.cur=Math.max(0,i-1);persistMock();render()};
  $("nextq").onclick=()=>{if(i+1>=MS.order.length){if(confirm(`Submit the exam? ${mockBlank(byId)} unanswered.`))mockSubmit();return}MS.cur=i+1;if(MS.mode==="exam"&&mockBreaks(byId).includes(i+1)&&!MS.breaksTaken.includes(i+1))MS.onBreak=i+1;persistMock();render();top()};
  $("page").querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{MS.cur=+b.dataset.q;persistMock();render()});
  $("submitnow").onclick=()=>{if(confirm(`Submit now? ${mockBlank(byId)} unanswered.`))mockSubmit()};
  mockTick();
}
// practice mode: an answer that's whole but never checked still counts at the end
const mockHeld=byId=>Object.entries(MS.part||{}).filter(([id,v])=>byId[id]&&qDone(byId[id],v));
function mockBlank(byId){return MS.order.length-Object.keys(MS.ans).length-mockHeld(byId).length}
function mockSubmit(){if(!MS||MS.submitted||!mockJoin())return;clearInterval(mockTimer);const byId={};mockQuestions(MOCK_FORM).forEach(q=>byId[q.id]=q);mockHeld(byId).forEach(([id,v])=>qPut(MS,byId[id],v));MS.submitted=true;MS.finishedAt=new Date().toISOString();persistMock();
  const byTask={},sc=[];let ans=0,pre=0;
  MS.order.forEach(id=>{const q=byId[id];if(!q)return;if(!scoredQ(q)){pre++;return}sc.push(q);if(MS.ans[id]===undefined)return;ans++;byTask[q.task]=byTask[q.task]||[0,0];byTask[q.task][1]++;byTask[q.task][0]=r1(byTask[q.task][0]+qCred(q,MS.ans[id]))});
  const {right,total}=qTally(sc,q=>MS.ans[q.id]);
  const k=mockHistKey(),H=store.get("c"+k,null)||{list:[]};if(!Array.isArray(H.list))H.list=[];H.list.push({at:MS.finishedAt,mode:MS.mode,f:MOCK_FORM||1,right,answered:ans,total,pre,byTask,secs:MS.elapsed});store.set("c"+k,H);if(SYNC)SYNC(k,H);badgeSoon();
  render();top()}
/* subdomains and reread pointers. An item's subdomain is its sub field, or meta.SUBDOMS keyed by its task code without the trailing number
   (CPHIMS "SA4" is "SA", Analysis). The chapters for a task are meta.TASK_CHAPTERS[task] when the course lists them (a list can name
   chapters not written yet), or else the written chapters that teach it (taughtIn: a chapter's tasks list or a decision's task, the way PMP
   is tagged). */
function subOf(q){return q.sub||((COURSE_META().SUBDOMS||{})[String(q.task||"").replace(/\d+$/,"")])||null}
function COURSE_META(){return COURSE.id==="pmp"?PMP_META:(((window.HALCYON_DATA||{})[COURSE.id]||{}).meta||{})}
function chaptersFor(t){const M=COURSE_META().TASK_CHAPTERS;if(M&&Array.isArray(M[t]))return M[t].slice();return taughtIn(t).map(x=>x.c.num)}
function rereadFor(missed){const n={};missed.forEach(q=>chaptersFor(q.task).forEach(c=>n[c]=(n[c]||0)+1));return Object.entries(n).map(([c,k])=>[+c,k]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,3).map(([c])=>c)}
function mockResults(byId){
  const all=MS.order.map(id=>byId[id]).filter(Boolean),qs=all.filter(scoredQ),pre=all.length-qs.length,ok=q=>qOk(q,MS.ans[q.id]);const tally=qTally(qs,q=>MS.ans[q.id]),right=tally.right,part=q=>{const [g,n]=qPts(q,MS.ans[q.id]);return tally.pts?[g,n]:[g/n,1]}; // a judgment form is scored in points
  const dom={},task={},sub={};qs.forEach(q=>{const s=subOf(q),sk=q.domain+"\u0000"+s;dom[q.domain]=dom[q.domain]||[0,0];task[q.task]=task[q.task]||[0,0];const [g,n]=part(q),put=x=>{x[0]=r1(x[0]+g);x[1]+=n};put(dom[q.domain]);put(task[q.task]);if(s){sub[sk]=sub[sk]||[0,0];put(sub[sk])}});
  const pct=x=>x[1]?Math.round(x[0]/x[1]*100):0;
  const weakTasks=Object.entries(task).sort((a,b)=>pct(a[1])-pct(b[1])).slice(0,5);
  // subdomains in the order meta.SUBDOMS lists them, then any others in the order they appear
  const subOrder=Object.values(COURSE_META().SUBDOMS||{});const subsOf=d=>Object.keys(sub).filter(k=>k.split("\u0000")[0]===d).map(k=>k.split("\u0000")[1]).sort((a,b)=>{const ia=subOrder.indexOf(a),ib=subOrder.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)});
  const subDoms=DOMS.filter(d=>subsOf(d).length);
  const areas=[];DOMS.forEach(d=>{if(!dom[d])return;if(subsOf(d).length)subsOf(d).forEach(s=>areas.push({name:s,dom:d,x:sub[d+"\u0000"+s],has:q=>q.domain===d&&subOf(q)===s}));else areas.push({name:d,x:dom[d],has:q=>q.domain===d})});
  const weak=areas.filter(a=>a.x[1]&&pct(a.x)<MOCK_WEAK).sort((a,b)=>pct(a.x)-pct(b.x));
  const written=n=>TRACKS.full.list().find(c=>c.num===n);
  const reread=a=>{const chs=rereadFor(qs.filter(q=>a.has(q)&&!ok(q)));return chs.length?chs.map(n=>{const c=written(n);return c?`<button class="linkbtn" type="button" data-lesson="${n}">Reread chapter ${n}, ${esc(c.title)}</button>`:`<span class="soon">coming in chapter ${n}</span>`}).join("; "):"no chapter covers these tasks yet"};
  const multi=multiForm(),label=formLabel(MOCK_FORM);
  $("page").innerHTML=`<div class="kicker">${multi?`<button class="linkbtn" type="button" id="allforms">All practice exams</button> › `:""}Practice exam · ${multi?esc(label)+" · ":""}Results</div><h1>${right} of ${tally.total}${tally.pts?" points":""} (${tally.total?Math.round(right/tally.total*100):0} percent)</h1>
   <div class="story"><p>${esc(COURSE.mockPassNote||(COURSE.id==="pmp"?"PMI doesn't publish a passing score. Many instructors treat 75 percent or better on full-length practice exams as a sign you're ready.":"Aim for a comfortable margin on full-length practice exams before you book the real one."))} ${MS.mode!=="practice"?`Time used: ${fmtTime(MS.elapsed)}.`:""}</p>
   ${pre?`<p id="prenote">Your score and the breakdown below count the ${qs.length} scored questions. The other ${pre} were unscored pretest items, tagged in the review below.</p>`:MS.mode==="handbook"?`<p id="prenote">Handbook mode: the ${qs.length} scored questions only.</p>`:""}${MS.home?`<p id="homenote">This attempt left out the question types used only at test centers.</p>`:""}</div>
   <div class="end-grid">${DOMS.map(d=>`<div class="card"><h3>${d}</h3><div class="big">${dom[d]?pct(dom[d]):0}%</div><p class="prog">${dom[d]?dom[d][0]+" of "+dom[d][1]:""}</p></div>`).join("")}</div>
   ${subDoms.map(d=>`<h2>${esc(d)} by subdomain</h2><div class="end-grid subgrid">${subsOf(d).map(s=>{const x=sub[d+"\u0000"+s];return `<div class="card"><h3>${esc(s)}</h3><div class="big">${pct(x)}%</div><p class="prog">${x[0]} of ${x[1]}</p></div>`}).join("")}</div>`).join("")}
   <h2>What to reread</h2>${weak.length?`<ul class="story reread listin">${weak.map(a=>`<li><b>${esc(a.name)}</b>${a.dom?` (${esc(a.dom)})`:""}, ${pct(a.x)} percent: ${reread(a)}.</li>`).join("")}</ul>`:`<div class="story reread"><p>Every area is at ${MOCK_WEAK} percent or better. Keep taking full practice exams to hold it there.</p></div>`}
   <h2>Weakest tasks</h2><ul class="story listin">${weakTasks.map(([t,x])=>`<li>${t} ${TASKNAMES[t]||""}: ${x[0]} of ${x[1]}</li>`).join("")}</ul>
   <h2>Review</h2><details><summary>Show every question with explanations</summary>${all.map((q,k)=>`${mockCaseOf(q)&&(k===0||all[k-1].case!==q.case)?caseHTML(mockCaseOf(q)):""}<div class="qitem${scoredQ(q)?"":" unscored"}">${figHTML(q.fig)}<p><b>${k+1}.</b> ${scoredQ(q)?"":`<span class="tag pre">Unscored pretest item</span> `}${q.q}</p>${qReview(q,MS,"mq"+q.id)}<p class="qwhy">${q.why} <span class="tag">${q.task}</span></p></div>`).join("")}</details>
   <div class="bar"><button class="btn" id="again" type="button">Take ${multi?esc(label)+" again":"a new practice exam"}</button>${multi?`<button class="btn ghost" id="allforms2" type="button">All practice exams</button>`:""}</div>`;
  const pg=$("page");
  pg.querySelectorAll("[data-lesson]").forEach(b=>b.onclick=()=>openLesson(+b.dataset.lesson));
  [$("allforms"),$("allforms2")].forEach(b=>{if(b)b.onclick=()=>openMock()});
  $("again").onclick=()=>{if(!mockJoin())return;if(confirm("Start a new practice exam? Your results above will be replaced.")){const k=mockKey();MS=null;store.set("c"+k,null);if(SYNC)SYNC(k,{});render()}};
}
/* ===== full sitting (LSAT, 2026-10-25) =====
   A course whose courses.js entry has mockSitting:{sections:[form numbers, in order],minutes,breakAfter,breakMinutes} also offers
   those forms back to back as one timed sitting, with a card beside the single forms in the picker. With no mockSitting, or fewer than
   two of its sections in the bank, nothing here runs and the course's mock is unchanged. The sitting is MOCK_FORM 0 (no real form is 0),
   routed #<course>/mock/sitting. Exam mode only.
   Clocks: each section has its own clock of minutes (default the course's mockMinutes), and the break after section breakAfter has
   one of breakMinutes. Unlike the single forms, these run on time stamps (a section's t0, the break's breakAt), so time keeps going
   while the tab is hidden, closed or asleep, like the real test. On return sitAdvance plays out whatever ran out while away: a section
   whose time is up closes at its end time and the next one (or the break) starts at that moment. A closed section is closed for good:
   Back and the question grid reach only the open one. The reader can end a section early or skip the break.
   Saved state: base+990 holds the sitting {sitting:true,secs:[{f,order,t0,elapsed,ended}],sec,cur,ans,flagged,onBreak,breakAt,breakUsed,
   breakDone,submitted,upd}, written on every answer and move and synced the way persistMock does. upd stamps each write: a tab never
   overwrites a copy newer than the one it holds (it takes that copy instead), and a storage event from another tab reloads it. Starting
   over writes {reset:true,upd} so a stale tab can't bring an old sitting back. base+991 keeps finished sittings. A finished sitting also
   adds one row per section to that form's own history (sit:true, sec), so mastery and readiness count the sections like single ones and
   the Progress table labels them "Full sitting, section n". Saves from before t0 existed load with t0 set from their elapsed.
   More than one sitting (2026-11-06): mockSitting may be an array of these objects, each with an optional label (default "Full sitting",
   then "Full sitting 2", "Full sitting 3"). SIT_N says which one is open. The first keeps base+990 and 991 and the route /sitting; sitting
   n+1 uses base+990+2n and the next key, routes as /sitting2, /sitting3, and tags its history rows sn. Each gets its own picker card. */
const SIT_F=0;let SIT_NOTE="",sitSyncT=null,SIT_N=0; // SIT_N: which sitting is open, 0 based
function SITS(){const c=COURSE&&COURSE.mockSitting;return !c?[]:Array.isArray(c)?c:[c]}
function sitAt(n){const k=SIT_N;SIT_N=n|0;const C=SIT();SIT_N=k;return C}
function SIT(){const c=SITS()[SIT_N];if(!c||!Array.isArray(c.sections))return null;const have=new Set(mockForms().map(x=>x.f)),secs=c.sections.map(Number).filter(f=>have.has(f));
  const limF=f=>(((COURSE.formMinutes||{})[f])||+c.minutes||COURSE.mockMinutes||35)*60,uns=(Array.isArray(c.unscored)?c.unscored:[]).map(Number).filter(f=>secs.includes(f));
  return secs.length>1?{label:c.label||(SIT_N?`Full sitting ${SIT_N+1}`:"Full sitting"),secs,uns,limit:(+c.minutes||COURSE.mockMinutes||35)*60,limF,lim:i=>limF(secs[i]),after:+c.breakAfter||0,brk:(+c.breakMinutes||10)*60}:null}
/* Unscored section (LSAT, 2026-11-08): a sitting may name unscored:[form numbers]. Like the real test through June 2027, that section runs
   with the others and the reader isn't told which it is: while the sitting runs, the plan and the section header show the section's type
   (the form label without its number, "Logical Reasoning"), never the form. The results leave it out of the raw score, the section cards
   and the weakest tasks, then name it and show its result and review apart. Its row in the form's own history carries unscored:true, so
   mastery, readiness and the home page's last score leave it out (the Progress table still lists it, marked). The same form taken on its
   own is scored as usual. The run keeps its own copy (MS.uns), so a sitting started before a course added the field stays all scored,
   and a three section sitting saved before LSAT went to four keeps running as it was (sitClean). Courses without the field are unchanged. */
const sitType=f=>formLabel(f).replace(/\s+\d+$/,"");
const sitUns=f=>!!(MS&&Array.isArray(MS.uns)&&MS.uns.includes(f));
const sitHide=()=>!!(MS&&Array.isArray(MS.uns)&&MS.uns.length);
function sitKey(){return COURSE.base+990+2*SIT_N} // 990 and 991 for the first sitting, then 992 and 993, 994 and 995
function sitHistKey(){return sitKey()+1}
function sitHist(){const H=store.get("c"+sitHistKey(),null);return H&&Array.isArray(H.list)?H.list:[]}
function sitOn(){return TRACK==="mock"&&MOCK_FORM===SIT_F&&!!SIT()}
// one section's order: shuffled, with a passage's items kept together in cq order (as freshMock does)
function sitOrder(f,seed){const B=[],at={};mockQuestions(f).forEach(q=>{if(!q.case)return B.push([q]);if(!at[q.case])B.push(at[q.case]=[]);at[q.case].push(q)});B.forEach(b=>b.sort((x,y)=>(x.cq||0)-(y.cq||0)));
  return window.HalcyonOrder.perm("sit"+f+"."+seed,B.length).flatMap(i=>B[i].map(q=>q.id))}
function freshSit(){const C=SIT(),seed=Date.now()%100000,now=Date.now();return{sitting:true,mode:"exam",form:SIT_F,secs:C.secs.map((f,k)=>({f,order:sitOrder(f,seed),t0:k?null:now,elapsed:0,ended:false})),sec:0,cur:0,ans:{},flagged:{},onBreak:false,breakAt:null,breakUsed:0,breakDone:false,submitted:false,startedAt:new Date(now).toISOString(),upd:now,...(C.uns.length?{uns:C.uns.slice()}:{})}}
// a saved sitting checked against the bank, with any question it no longer has dropped; one whose sections no longer match is no sitting
// (a save from before the course's sitting gained an unscored section, which has no uns, keeps its own sections as long as the bank has them)
function sitClean(st){const C=SIT();if(!C||!st||!st.sitting||!Array.isArray(st.secs)||st.secs.length<2)return null;const now=Date.now();
  const same=st.secs.length===C.secs.length&&st.secs.every((s,k)=>s&&s.f===C.secs[k]),have=new Set(mockForms().map(x=>x.f)),legacy=!same&&C.uns.length&&!st.uns&&st.secs.every(s=>s&&have.has(s.f));
  if(!same&&!legacy)return null;
  for(let k=0;k<st.secs.length;k++){const s=st.secs[k];if(!s||!Array.isArray(s.order))return null;const ids=new Set(mockQuestions(s.f).map(q=>q.id));s.order=s.order.filter(id=>ids.has(id));if(!s.order.length)return null;s.elapsed=Math.max(0,+s.elapsed||0)}
  st.sec=Math.min(Math.max(0,st.sec|0),st.secs.length-1);st.cur=Math.min(Math.max(0,st.cur|0),st.secs[st.sec].order.length-1);st.ans=st.ans||{};qPrune(st,Object.fromEntries(st.secs.flatMap(s=>mockQuestions(s.f)).map(q=>[q.id,q])));st.flagged=st.flagged||{};st.breakUsed=Math.max(0,+st.breakUsed||0);
  if(!st.submitted){const s=st.secs[st.sec];if(st.onBreak){if(!st.breakAt)st.breakAt=now-st.breakUsed*1000}else if(!s.t0)s.t0=now-s.elapsed*1000}
  return st}
function loadSit(){return exBase(sitClean(store.get("c"+sitKey(),null)),sitKey())}
// another tab's copy is newer than the one this tab holds
function sitStale(){const saved=store.get("c"+sitKey(),null);return !!(saved&&(saved.upd||0)>((MS&&MS.upd)||0))}
/* the clocks and the section are those of whichever copy has got further. An answer given here before this tab knew a section was closed is kept. False when this page isn't the one to be on any more; it's
   been drawn again by then */
const sitFar=x=>x.sec*2+(x.onBreak?0:1);
function sitJoin(){const k=sitKey();if(!MS){if(!sitStale())return true;MS=loadSit();render();return false}if(!exMoved(MS,k))return true;
  const raw=store.get("c"+k,null),sv=loadSit(),take=x=>{MS=x;render();return false};if(!sv)return MS.submitted&&raw&&raw.reset?take(null):true;
  if(sv.startedAt!==MS.startedAt)return exTake(MS,sv)?take(sv):true;if(MS.submitted)return true;if(sv.submitted)return take(sv);
  const was=[MS.sec,!!MS.onBreak],far=sitFar(sv)>=sitFar(MS);exJoin(MS,sv);if(far){["secs","sec","onBreak","breakAt","breakUsed","breakDone"].forEach(x=>MS[x]=sv[x]);if(was[0]!==sv.sec)MS.cur=sv.cur}
  MS.upd=Math.max(MS.upd||0,sv.upd||0);recBase(MS,PROF.key("c"+k),exSnap(sv));if(was[0]===MS.sec&&was[1]===!!MS.onBreak)return true;sitPersist();render();return false}
// what the other tab wrote, on this tab's page; false when nothing changed
function sitHear(){if(!MS)return !sitJoin();if(!exMoved(MS,sitKey()))return false;const was=exSnap(MS);if(!sitJoin())return true;if(exSnap(MS)===was)return false;render();return true}
function sitPersist(){const k=sitKey();if(!sitJoin())return false;
  if(MS)MS.upd=Math.max(Date.now(),(MS.upd||0)+1);if(MS&&MS.secs&&!MS.submitted)store.set("lastplace."+COURSE.id,{t:"mock",f:SIT_F,s:SIT_N});store.set("c"+k,MS);exLand(MS,k);store.set("cur",COURSE.base+900);
  if(SYNC){const copy=JSON.parse(JSON.stringify(MS));clearTimeout(sitSyncT);sitSyncT=setTimeout(()=>{delete SPEND[k];SYNC(k,copy)},600);SPEND[k]=[k,copy]}return true}
addEventListener("storage",e=>{try{if(!COURSE||!sitOn()||e.key!==PROF.key("c"+sitKey()))return;sitHear()}catch(err){console.error(err)}});
function sitById(){const m={};(MS&&MS.secs||[]).forEach(s=>mockQuestions(s.f).forEach(q=>m[q.id]=q));return m}
const SIT_WORDS=["","One","Two","Three","Four","Five","Six"];
// seconds left on the clock that's running now (the open section's or the break's)
function sitLeft(now){const C=SIT();if(MS.onBreak)return C.brk-Math.floor((now-MS.breakAt)/1000);const s=MS.secs[MS.sec];return C.limF(MS.secs[MS.sec].f)-Math.floor((now-s.t0)/1000)}
// the section after the one that just closed starts at moment at, or the break does
function sitAfter(at){const C=SIT();MS.sec++;MS.cur=0;if(C.after&&MS.sec===C.after&&!MS.breakDone){MS.onBreak=true;MS.breakAt=at}else MS.secs[MS.sec].t0=at}
function sitBreakEnd(at){MS.onBreak=false;MS.breakDone=true;MS.breakUsed=Math.max(0,Math.round((at-MS.breakAt)/1000));MS.secs[MS.sec].t0=at}
// plays out every clock that has run out by now; true when anything moved
function sitAdvance(now){const C=SIT();if(!C||!MS||!MS.secs||MS.submitted)return false;let moved=false;
  for(let guard=0;guard<20;guard++){
    if(MS.onBreak){const end=MS.breakAt+C.brk*1000;if(now<end)break;sitBreakEnd(end);moved=true;continue}
    const s=MS.secs[MS.sec],end=s.t0+C.limF(MS.secs[MS.sec].f)*1000;if(now<end)break;s.elapsed=C.limF(MS.secs[MS.sec].f);s.ended=true;SIT_NOTE=`Time's up for section ${MS.sec+1}.`;moved=true;
    if(MS.sec+1>=MS.secs.length){sitFinish();break}sitAfter(end)}
  return moved}
function sitStep(){if(!sitOn()||!MS||!MS.sitting||MS.submitted){clearInterval(mockTimer);return}
  if(sitHear())return;
  const now=Date.now();if(sitAdvance(now)){sitPersist();render();top();return}
  const t=fmtTime(sitLeft(now));["sittime","breaktime","mocktime"].forEach(id=>{const e=$(id);if(e)e.textContent=t})}
function sitTick(){clearInterval(mockTimer);if(!MS||!MS.sitting||MS.submitted)return;mockTimer=setInterval(sitStep,1000)}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&MS&&MS.sitting&&!MS.submitted&&sitOn())sitStep()}); // back from away: catch up at once
// the reader closes the open section early
function sitEndSection(){if(!sitJoin())return;clearInterval(mockTimer);const C=SIT(),now=Date.now(),s=MS.secs[MS.sec];s.elapsed=Math.min(C.limF(MS.secs[MS.sec].f),Math.max(0,Math.floor((now-s.t0)/1000)));s.ended=true;
  if(MS.sec+1>=MS.secs.length)sitFinish();else sitAfter(now);sitPersist();render();top()}
function sitSkipBreak(){if(!sitJoin())return;clearInterval(mockTimer);sitBreakEnd(Date.now());sitPersist();render();top()}
function sitScore(byId){return MS.secs.map(s=>{const byTask={};const sc=[];let answered=0,pre=0;s.order.forEach(id=>{const q=byId[id];if(!q)return;if(!scoredQ(q)){pre++;return}sc.push(q);byTask[q.task]=byTask[q.task]||[0,0];byTask[q.task][1]++;if(MS.ans[id]===undefined)return;answered++;byTask[q.task][0]=r1(byTask[q.task][0]+qCred(q,MS.ans[id]))});const {right,total,pts}=qTally(sc,q=>MS.ans[q.id]);return{f:s.f,right,answered,total,pts,qr:qSum(sc,q=>MS.ans[q.id]),qn:sc.length,pre,byTask,secs:s.elapsed,uns:sitUns(s.f)}})} // qr of qn: the section in questions, what the whole test adds up (a judgment section shows points)
// closes the sitting and records it once (a second tab that gets here late finds it recorded and takes that copy)
function sitFinish(){const saved=store.get("c"+sitKey(),null);if(saved&&saved.submitted&&saved.startedAt===MS.startedAt){MS=loadSit();return}
  MS.submitted=true;MS.onBreak=false;MS.finishedAt=new Date().toISOString();MS.secs.forEach(s=>s.ended=true);
  const rows=sitScore(sitById()),sum=x=>rows.reduce((t,r)=>t+(r.uns?0:r[x]),0); // the unscored section stays out of the sitting's totals
  rows.forEach((r,j)=>{const k=mockHistKey(r.f),H=store.get("c"+k,null)||{list:[]};if(!Array.isArray(H.list))H.list=[];H.list.push({at:MS.finishedAt,mode:"exam",f:r.f,right:r.right,answered:r.answered,total:r.total,pre:r.pre,byTask:r.byTask,secs:r.secs,sit:true,sec:j+1,...(SIT_N?{sn:SIT_N+1}:{}),...(r.uns?{unscored:true}:{})});store.set("c"+k,H);if(SYNC)SYNC(k,H)});
  const hk=sitHistKey(),SH=store.get("c"+hk,null)||{list:[]};if(!Array.isArray(SH.list))SH.list=[];SH.list.push({at:MS.finishedAt,right:Math.round(sum("qr")),answered:sum("answered"),total:sum("qn"),secs:rows.reduce((t,r)=>t+r.secs,0),sections:rows.map(r=>({f:r.f,right:r.right,answered:r.answered,total:r.total,secs:r.secs,...(r.uns?{unscored:true}:{})}))});store.set("c"+hk,SH);if(SYNC)SYNC(hk,SH);
  badgeSoon()}
// the picker's card for the sitting ("" when the course has none)
function sitCard(){const C=SIT();if(!C)return "";const st=loadSit(),inprog=!!(st&&!st.submitted),last=sitHist().slice(-1)[0],m=Math.round(C.limit/60);
  return `<div class="card mockform sitcard" data-formcard="sitting${SIT_N?SIT_N+1:""}"><h3>${esc(C.label)}</h3><p>${inprog?`In progress, section ${st.sec+1} of ${st.secs.length}. `:""}${last?lastLine(last).replace("Last attempt","Last sitting"):`All ${C.secs.length} back to back, ${C.secs.some((_,k)=>C.lim(k)!==C.limit)?`${Math.round(C.secs.reduce((t,_,k)=>t+C.lim(k),0)/60)} minutes of testing in all`:`${m} minutes a pop`}.${C.uns.length?` ${C.uns.length>1?`${SIT_WORDS[C.uns.length]} of them don't`:"One of them doesn't"} count, and you won't know which.`:""}${C.after&&C.after<C.secs.length?` You can take ${Math.round(C.brk/60)} minutes off after section ${C.after}.`:""}`}</p><button class="btn" type="button" id="sitopen${SIT_N?SIT_N+1:""}" data-sit="${SIT_N}">${inprog?"Continue":"Open"} ${SIT_N||(SITS()[0]||{}).label?esc(C.label.toLowerCase()):"the full sitting"}</button></div>`}
function sitCards(){const k=SIT_N;let h="";SITS().forEach((_,n)=>{SIT_N=n;h+=sitCard()});SIT_N=k;return h}
function sitRail(){const C=SIT(),N=MS&&MS.secs?MS.secs.length:C.secs.length;if(!MS||!MS.secs||MS.submitted)return `<h3>${esc(C.label)}</h3><p class="prog">${MS&&MS.submitted?"Finished. Your scores are on the page.":"Start when you're ready."}</p>`;
  const left=fmtTime(sitLeft(Date.now()));if(MS.onBreak)return `<h3>Break</h3><p class="big" id="mocktime">${left}</p><p class="prog">Section ${MS.sec+1} of ${N} is next</p>`;
  const s=MS.secs[MS.sec];return `<h3>Section ${MS.sec+1} of ${N}</h3><p class="big" id="mocktime">${left}</p><p class="prog">${s.order.filter(id=>MS.ans[id]!==undefined).length} of ${s.order.length} answered</p>`}
const sitList=n=>{const a=Array.from({length:n},(_,k)=>k+1);return a.length<2?String(a[0]):a.slice(0,-1).join(", ")+" and "+a[a.length-1]};
function sitRender(){const C=SIT(),N=MS&&MS.secs?MS.secs.length:C.secs.length,mins=Math.round(C.limit/60),bm=Math.round(C.brk/60),lab=f=>esc(formLabel(f)),back=`<button class="linkbtn" type="button" id="allforms">All practice exams</button> › `;
  if(MS&&!MS.submitted&&sitAdvance(Date.now()))sitPersist(); // whatever ran out while the reader was away
  const brkOn=C.after&&C.after<N,note=SIT_NOTE;SIT_NOTE="";
  if(!MS){const last=sitHist().slice(-1)[0];
    $("page").innerHTML=`<div class="kicker">${back}Practice Exam</div><h1>${esc(C.label)}</h1><div class="story"><p>This is the whole test in one go, in the order you'll get on test day. ${C.secs.some((_,k)=>C.lim(k)!==C.limit)?"Each section has its own clock, the same as test day.":`You get ${mins} minutes a section.`} Time's up? On you go, ready or not, and that section's closed. No pausing, even if you close the tab.${brkOn?` Want a breather? There's a ${bm} minute break after section ${C.after}.`:""} You'll see your total raw score at the end, plus how you did on each part.${C.uns.length?` ${C.uns.length>1?`${SIT_WORDS[C.uns.length]} sections don't`:"One section doesn't"} count toward it, the same as test day, and you won't know which until you're done. So treat every section as if it counts.`:""}</p></div>
     <ol class="story sitplan listin">${C.secs.map((f,k)=>`<li>${C.uns.length?esc(sitType(f)):lab(f)}: ${mockQuestions(f).length} questions, ${Math.round(C.lim(k)/60)} minutes.${brkOn&&C.after===k+1?` Then ${bm} minutes off, if you want it.`:""}</li>`).join("")}</ol>
     ${last?`<p class="prog">${lastLine(last).replace("Last attempt","Last sitting")}</p>`:""}<div class="bar"><button class="btn" id="sitstart" type="button">Start the full sitting</button></div>`;
    $("sitstart").onclick=()=>{MS=recBase(freshSit(),PROF.key("c"+sitKey()),exSnap({}));sitPersist();render();top()};$("allforms").onclick=()=>openMock();return}
  if(MS.submitted)return sitResults();
  if(MS.onBreak){const d=MS.sec;
    $("page").innerHTML=`<div class="kicker">Practice exam · ${esc(C.label)} · Break</div><h1>Break</h1><div class="story"><p>${note?esc(note)+" ":`Section ${d} is done. `}Stretch, grab some water, you've got ${bm} minutes. Section ${d+1} kicks off by itself when this hits zero, or tap below if you're ready now. ${d<2?"Section 1 is":`Sections ${sitList(d)} are`} locked, same as test day.</p></div>
     <div class="card sitbreak"><p class="big" id="breaktime" role="timer">${fmtTime(sitLeft(Date.now()))}</p><p class="prog">left in the break</p></div><div class="bar"><button class="btn" id="sitskip" type="button">I'm ready, start section ${d+1}</button></div>`;
    $("sitskip").onclick=()=>sitSkipBreak();sitTick();return}
  const byId=sitById(),s=MS.secs[MS.sec],n=MS.sec+1,i=Math.min(MS.cur||0,s.order.length-1),q=byId[s.order[i]],qs=s.order.map(id=>byId[id]).filter(Boolean),chosen=MS.ans[q.id],ord=mqOrd(q,byId);
  const un=()=>s.order.filter(id=>MS.ans[id]===undefined).length,end=()=>{const u=un();if(confirm(u?`You still have ${u} blank. Leave section ${n} anyway? There's no coming back.`:`Leave section ${n}? There's no coming back.`))sitEndSection()};
  $("page").innerHTML=`<div class="kicker">Practice exam · ${esc(C.label)} · Section ${n} of ${N} · Question ${i+1} of ${s.order.length}</div>
   <div class="sithead" id="sithead"><div><div class="kicker m0">Section ${n} of ${N}</div><b>${sitHide()?esc(sitType(s.f)):lab(s.f)}</b></div><div class="sitclock"><span class="big" id="sittime" role="timer">${fmtTime(sitLeft(Date.now()))}</span><div class="prog">left in this section</div></div></div>
   ${note?`<p class="prog" id="sitnote" role="status">${esc(note)} You're in section ${n} now.</p>`:""}
   ${mockCase(q,qs)}${xpHTML("aid",q)}${figHTML(q.fig)}<fieldset class="qitem" data-qid="${esc(q.id)}"><legend>${qLegend(q)}</legend>${QT.kind(q)?qBody(q,"mq","mq"+q.id,qVal(MS,q.id)):ord.map((oi,pos)=>`<label class="qopt"><input type="radio" name="mq" value="${oi}" ${chosen===oi?"checked":""}><span class="k">${"ABCDE"[pos]}</span> ${optHTML(q.opts[oi])}</label>`).join("")}</fieldset>
   <div class="bar"><button class="btn ghost" id="prev" type="button" ${i===0?"disabled":""}>Back</button><button class="btn" id="nextq" type="button">${i+1<s.order.length?"Next":`Finish section ${n}`}</button><label class="chk"><input type="checkbox" id="flagq" ${MS.flagged[q.id]?"checked":""}> Flag for review</label></div>
   <details class="navgrid"><summary>Section ${n} questions (${s.order.length-un()} answered, ${s.order.filter(id=>MS.flagged[id]).length} flagged)</summary><div>${s.order.map((id,k)=>`<button type="button" data-q="${k}" class="nq ${MS.ans[id]!==undefined?"done":""} ${MS.flagged[id]?"flag":""} ${k===i?"now":""}">${k+1}</button>`).join("")}</div></details>
   <div class="bar"><button class="btn ghost" id="sitend" type="button">End section ${n} now</button></div>`;
  const pg=$("page");pg.querySelectorAll("input[name=mq]").forEach(r=>r.onchange=()=>{MS.ans[q.id]=+r.value;sitPersist();navSync()});
  if(QT.kind(q))QT.wire(pg,q,"mq",v=>{qPut(MS,q,v);sitPersist();navSync()});
  $("flagq").onchange=e=>{MS.flagged[q.id]=e.target.checked;sitPersist()};const mc=pg.querySelector(".qmcase");if(mc)mc.ontoggle=()=>{MCASE_OPEN=mc.open};
  $("prev").onclick=()=>{MS.cur=Math.max(0,i-1);if(sitPersist())render()};
  $("nextq").onclick=()=>{if(i+1>=s.order.length)return end();MS.cur=i+1;if(sitPersist()){render();top()}};
  pg.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{MS.cur=+b.dataset.q;if(sitPersist())render()});
  $("sitend").onclick=end;sitTick()}
function sitResults(){const byId=sitById(),all=sitScore(byId).map((r,k)=>({...r,k})),rows=all.filter(r=>!r.uns),un=all.filter(r=>r.uns),N=rows.length,R=Math.round(rows.reduce((t,r)=>t+r.qr,0)),T=rows.reduce((t,r)=>t+r.qn,0),pct=(a,b)=>b?Math.round(a/b*100):0,ok=q=>qOk(q,MS.ans[q.id]);
  const task={};rows.forEach(r=>Object.entries(r.byTask).forEach(([t,[g,n]])=>{task[t]=task[t]||[0,0];task[t][0]=r1(task[t][0]+g);task[t][1]+=n}));const weak=Object.entries(task).sort((a,b)=>pct(...a[1])-pct(...b[1])).slice(0,5);
  const review=(s,k)=>{const all=s.order.map(id=>byId[id]).filter(Boolean);return `<details class="sitreview${sitUns(s.f)?" situnsrev":""}"><summary>Section ${k+1}, ${esc(formLabel(s.f))}${sitUns(s.f)?" (unscored)":""}: every question with explanations</summary>${all.map((q,j)=>`${mockCaseOf(q)&&(j===0||all[j-1].case!==q.case)?caseHTML(mockCaseOf(q)):""}<div class="qitem${scoredQ(q)?"":" unscored"}">${figHTML(q.fig)}<p><b>${j+1}.</b> ${scoredQ(q)?"":`<span class="tag pre">Unscored pretest item</span> `}${q.q}</p>${qReview(q,MS,"mq"+q.id)}<p class="qwhy">${q.why} <span class="tag">${q.task}</span></p></div>`).join("")}</details>`};
  const secCard=r=>`<div class="card" data-sec="${r.k+1}"><h3>Section ${r.k+1}: ${esc(formLabel(r.f))}</h3><div class="big">${pct(r.right,r.total)}%</div><p class="prog">${r.right} of ${r.total}${r.pts?" points":""}</p><p class="prog">Time used: ${fmtTime(r.secs)}</p></div>`;
  const unLine=un.length?`${un.map(r=>`Section ${r.k+1}, ${esc(formLabel(r.f))},`).join(" and ")} ${un.length>1?"were the unscored ones":"was the unscored one"}, so it isn't in this score.`:"";
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" type="button" id="allforms">All practice exams</button> › Practice exam · ${esc(SIT().label)} · Results</div><h1>${R} of ${T} (${pct(R,T)} percent)</h1>
   <div class="story"><p>${un.length?`That's your raw score across the ${N} scored sections. ${unLine}`:`That's your raw score across all ${N} sections.`} ${esc(COURSE.mockPassNote||"Aim for a comfortable margin on full-length practice exams before you book the real one.")}</p></div>
   <h2>By section</h2><div class="end-grid sitsecs">${rows.map(secCard).join("")}</div>
   ${un.length?`<h2 id="situnsh">The unscored section</h2><div class="story"><p>${un.length>1?"These sections didn't":"This section didn't"} count. On test day you won't know which one it is either, which is why every section gets your full effort. Here's how you did on it anyway. It's left out of your score, your section scores and your weakest tasks.</p></div><div class="end-grid situnsecs">${un.map(r=>secCard(r).replace('class="card"','class="card situns"').replace("</h3>","</h3><p><span class=\"tag\">Not in your score</span></p>")).join("")}</div>`:""}
   <h2>Weakest tasks</h2><ul class="story listin">${weak.map(([t,x])=>`<li>${esc(t)} ${TASKNAMES[t]||""}: ${x[0]} of ${x[1]}</li>`).join("")}</ul>
   <h2>Review</h2>${MS.secs.map(review).join("")}
   <div class="bar"><button class="btn" id="sitagain" type="button">Take a new full sitting</button><button class="btn ghost" id="allforms2" type="button">All practice exams</button></div>`;
  [$("allforms"),$("allforms2")].forEach(b=>{if(b)b.onclick=()=>openMock()});
  $("sitagain").onclick=()=>{if(!sitJoin())return;if(confirm("Start over with a new sitting? These results go away.")){MS=null;store.set("c"+sitKey(),{reset:true,upd:Date.now()});if(SYNC)SYNC(sitKey(),{});render()}}}


/* ===== timed Argumentative Writing (LSAT, 2026-11-08) =====
   A course with window.HALCYON_WRITING[id] (courses/lsat/writing.js: intro, prompts, rubric, sample) gets a writing screen, routed
   #<course>/writing (the picker), #<course>/writing/<prompt id> and #<course>/writing/sample. It's linked from the course home's practice
   exam card, the practice exam picker and the exam week review. A run goes: 15 minutes of prewriting (the prompt, its perspectives and the
   prewrite questions, with a notes box; Move on opens after 5 minutes, and at zero it moves on by itself), then 35 minutes of writing (the
   prompt stays up, the notes stay readable but locked, the essay box has a live word count and locks at zero), then a self check against
   the course's rubric with the worked sample a tap away. Clocks run on time stamps (t0, w0), so a reload or a closed tab doesn't stop them.
   Saved only on this device, never synced or sent: localStorage key PROF.key("<course>.writing.<prompt id>") (halcyon.lsat.writing.parks)
   holds {cur: the run in progress or null, list: finished attempts}. Every read and write is wrapped, and a copy is kept in memory, so with
   storage blocked the screen still works for the visit. Typing saves about 2 seconds after the last key, and on a phase change or pagehide. */
const WR_PRE=15*60,WR_MIN=5*60,WR_WRITE=35*60,WR_MEM={};let WR_VIEW=null,wrTimer=null,wrSaveT=null,WR_NOTE="";
function wrData(){const W=window.HALCYON_WRITING;return COURSE&&W&&W[COURSE.id]||null}
function wrPrompt(id){const D=wrData();return D&&(D.prompts||[]).find(p=>p.id===id)||null}
function wrKey(id){return PROF.key(COURSE.id+".writing."+id)}
function wrGet(id){const k=wrKey(id);let raw=null;try{raw=localStorage.getItem(k)}catch(e){raw=null}if(raw==null)raw=WR_MEM[k]||null;let v=null;try{v=raw?JSON.parse(raw):null}catch(e){v=null}
  return v&&typeof v==="object"?{cur:v.cur&&typeof v.cur==="object"?v.cur:null,list:Array.isArray(v.list)?v.list:[]}:{cur:null,list:[]}}
function wrPut(id,v){const k=wrKey(id),raw=JSON.stringify(v);WR_MEM[k]=raw;if(PROF.frozen||SIGNING_OUT)return;try{localStorage.setItem(k,raw)}catch(e){}}
const wrWords=t=>(String(t||"").trim().match(/\S+/g)||[]).length;
const wrDay=at=>new Date(at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
const WR_PICKS=[["strong","Strong"],["mid","In between"],["weak","Weak"]];
// plays out whatever clock ran out by now; true when the phase or the lock changed
function wrAdvance(c,now){let moved=false;if(c.phase==="pre"&&now-c.t0>=WR_PRE*1000){c.phase="write";c.w0=c.t0+WR_PRE*1000;moved=true;WR_NOTE="Fifteen minutes are up. Time to write."}
  if(c.phase==="write"&&!c.locked&&now-c.w0>=WR_WRITE*1000){c.locked=true;moved=true;WR_NOTE="Time's up. Your essay is saved and locked."}return moved}
function wrLeft(c,now){return c.phase==="pre"?WR_PRE-Math.floor((now-c.t0)/1000):c.phase==="write"&&!c.locked?WR_WRITE-Math.floor((now-c.w0)/1000):0}
/* the run on screen and the saved one: see recBase. The words typed here win over the words typed there. Finished, or begun again, in the other tab: this run is over, and if something was typed here that
   the other tab never had it goes in with the past attempts. False: the page has to be drawn again */
function wrJoin(id){const c=WR_CUR;if(!recMoved(c,wrKey(id)))return true;const v=wrGet(id),sv=v.cur,b=JSON.parse(c._b);
  if(sv&&sv.startedAt===c.startedAt){const o={};new Set([...Object.keys(sv),...Object.keys(c)]).forEach(k=>{const x=recOne(b[k],c[k],sv[k]);if(x!==undefined)o[k]=x});["picks","checks"].forEach(k=>o[k]=recMap(b[k],c[k],sv[k]));o.locked=!!(c.locked||sv.locked);
    const P=["pre","write","check"];o.phase=P[Math.max(P.indexOf(c.phase),P.indexOf(sv.phase))]||c.phase;const said0=c.essay+"\n"+c.notes,same=o.phase===c.phase&&o.locked===!!c.locked&&said0===o.essay+"\n"+o.notes;recInto(c,o);recBase(c,wrKey(id),exJ(sv));return same}
  const over=v.list.find(a=>a.startedAt===c.startedAt);if(!over&&!(sv&&String(sv.startedAt)>String(c.startedAt)))return true;
  const said=x=>(x.essay||"")+"\n"+(x.notes||"");if(said(c)!==said(b)&&!v.list.some(a=>said(a)===said(c))){wrFile(v,c);wrPut(id,v)}WR_CUR=null;return false}
function wrFile(v,c){v.list.push({at:new Date().toISOString(),startedAt:c.startedAt,words:wrWords(c.essay),notes:c.notes||"",essay:c.essay||"",picks:c.picks||{},checks:c.checks||{}});if(v.list.length>20)v.list=v.list.slice(-20)}
function wrSaveNow(quiet){clearTimeout(wrSaveT);wrSaveT=null;const id=WR_VIEW,p=id&&wrPrompt(id);if(!p||!WR_CUR)return;const same=wrJoin(id);
  if(WR_CUR){const v=wrGet(id);v.cur=WR_CUR;wrPut(id,v);recLand(WR_CUR,wrKey(id),exJ(v),exJ(WR_CUR))}
  if(!same&&quiet!==true&&TRACK==="writing"&&WR_VIEW===id)renderWriting(id)}
let WR_CUR=null; // the run on screen, kept in step with every keystroke
function wrSoon(){clearTimeout(wrSaveT);wrSaveT=setTimeout(wrSaveNow,2000)}
addEventListener("pagehide",()=>{try{if(TRACK==="writing"&&WR_CUR)wrSaveNow()}catch(e){}});
function wrStep(){if(TRACK!=="writing"||!WR_CUR){clearInterval(wrTimer);return}const c=WR_CUR,now=Date.now();
  if(wrAdvance(c,now)){wrSaveNow();renderWriting(WR_VIEW);return}
  const t=$("wrtime");if(t)t.textContent=fmtTime(wrLeft(c,now)).replace(/^0:/,"");
  const nx=$("wrnext");if(nx&&c.phase==="pre"){const ok=now-c.t0>=WR_MIN*1000;if(nx.disabled===ok){nx.disabled=!ok;const h=$("wrnexthint");if(h)h.textContent=ok?"You can move on whenever you're ready.":"You can move on after the first five minutes."}}}
function wrTick(){clearInterval(wrTimer);wrTimer=setInterval(wrStep,1000)}
function wrPromptHTML(p){return `<div class="wrprompt"><p class="kicker">The issue</p><p>${esc(p.issue)}</p><p class="kicker">The question</p><p class="wrq"><b>${esc(p.question)}</b></p><p class="kicker">Perspectives</p>${(p.perspectives||[]).map(([l,t])=>`<div class="card wrpersp"><h3>${esc(l)}</h3><p>${esc(t)}</p></div>`).join("")}</div>`}
function wrHistHTML(p,list,openFirst){if(!list.length)return "";const D=wrData(),traits=(D.rubric&&D.rubric.traits)||[];
  return `<h2>Your past attempts</h2>${list.slice().reverse().map((a,i)=>`<details class="wrpast"${i===0&&openFirst?" open":""}><summary>${esc(wrDay(a.at))}, ${a.words} words</summary>
    ${traits.length?`<ul class="wrpicks">${traits.map((t,k)=>{const v=(a.picks||{})[k],w=WR_PICKS.find(x=>x[0]===v);return `<li>${esc(t.name)}: <b>${w?w[1]:"not picked"}</b></li>`}).join("")}</ul>`:""}
    <p class="prog">Self check: ${Object.values(a.checks||{}).filter(Boolean).length} of ${((D.rubric&&D.rubric.check)||[]).length} ticked.</p>
    <div class="story wressayout">${String(a.essay||"").split(/\n\s*\n|\n/).filter(x=>x.trim()).map(x=>`<p>${esc(x)}</p>`).join("")||`<p class="prog">No essay.</p>`}</div>
    ${a.notes&&a.notes.trim()?`<details class="wrnotesout"><summary>Your prewriting notes</summary><pre class="wrpre">${esc(a.notes)}</pre></details>`:""}</details>`).join("")}`}
function wrCardHTML(){const D=wrData();if(!D)return "";return `<div class="card mockform wrcard" data-formcard="writing"><h3>Argumentative Writing</h3><p>The essay part of the test: 15 minutes to plan, 35 to write, then a self check. It isn't scored, and it stays on this device.</p><button class="btn" type="button" id="wropen">Open Argumentative Writing</button></div>`}
function openWriting(view){clearInterval(mockTimer);renderWriting(view);top()}
function renderWriting(view){const D=wrData();if(!D){renderHome();return}setTimeout(ambSync,0);clearInterval(wrTimer);
  if(WR_CUR&&WR_VIEW)wrSaveNow(true); // flush what was typed before this screen redraws or another opens
  TRACK="writing";CH=null;WR_VIEW=view&&(view==="sample"||wrPrompt(view))?view:null;WR_CUR=null;setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;
  const pg=$("page"),crumb=`<div class="kicker"><button class="linkbtn" type="button" id="wrhome">${esc(COURSE.title)}</button> › ${WR_VIEW?`<button class="linkbtn" type="button" id="wrall">Argumentative Writing</button>`:"Argumentative Writing"}</div>`,
    wire=()=>{$("wrhome").onclick=()=>{renderHome();top()};if($("wrall"))$("wrall").onclick=()=>openWriting(null)};
  const note=WR_NOTE;WR_NOTE="";
  if(!WR_VIEW){
    pg.innerHTML=`${crumb}<h1>Argumentative Writing</h1><div class="story">${(D.intro||[]).map(x=>`<p>${esc(x)}</p>`).join("")}<p>This page runs the clocks for you. LSAC doesn't score the essay, and the rubric here is this book's own, not LSAC's. Nothing you write is sent anywhere. It stays in this browser.</p></div>
     <div class="grid2">${D.prompts.map(p=>{const v=wrGet(p.id),last=v.list.slice(-1)[0];return `<div class="card wrpcard" data-wrcard="${esc(p.id)}"><h3>${esc(p.title)}</h3><p>${esc(p.question)}</p><p class="prog">${v.cur?"In progress. ":""}${last?`Last attempt: ${esc(wrDay(last.at))}, ${last.words} words.`:"You haven't tried this one yet."}</p><button class="btn" type="button" data-wr="${esc(p.id)}">${v.cur?"Continue":"Open"}</button></div>`}).join("")}
      ${D.sample?`<div class="card wrpcard" data-wrcard="sample"><h3>Worked sample</h3><p>A plan and a full essay for ${esc((wrPrompt(D.sample.prompt)||{}).title||"one of the prompts")}, with notes on what it does well and what it could do better.</p><button class="btn ghost" type="button" data-wr="sample">Read the worked sample</button></div>`:""}</div>`;
    wire();pg.querySelectorAll("[data-wr]").forEach(b=>b.onclick=()=>openWriting(b.dataset.wr));return}
  if(WR_VIEW==="sample"){const S=D.sample,p=wrPrompt(S.prompt);
    pg.innerHTML=`${crumb}<h1>Worked sample</h1>${p?`<h2>${esc(p.title)}</h2>${wrPromptHTML(p)}`:""}
     <h2>The plan</h2><p class="prog">What fifteen minutes of prewriting can look like.</p><ul class="story wrplan">${(S.plan||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
     <h2>The essay</h2><div class="story wrsample">${(S.essay||[]).map(x=>`<p>${esc(x)}</p>`).join("")}</div>
     <h2>What it does well, and what it could do better</h2><div class="story">${(S.notes||[]).map(x=>`<p>${esc(x)}</p>`).join("")}</div>
     <div class="bar">${p?`<button class="btn" type="button" id="wrtry">Try this prompt yourself</button>`:""}<button class="btn ghost" type="button" id="wrback">All prompts</button></div>`;
    wire();if($("wrtry"))$("wrtry").onclick=()=>openWriting(p.id);$("wrback").onclick=()=>openWriting(null);return}
  const p=wrPrompt(WR_VIEW),V=wrGet(p.id);let c=V.cur;
  if(c&&c.phase!=="check"&&wrAdvance(c,Date.now())){V.cur=c;wrPut(p.id,V)} // whatever ran out while away
  WR_CUR=c?recBase(c,wrKey(p.id),exJ(c)):null;
  const head=(lab,sub)=>`<div class="wrhead" id="wrhead"><div><div class="kicker m0">${lab}</div><b>${esc(p.title)}</b></div><div class="wrclock"><span class="big" id="wrtime" role="timer">${fmtTime(wrLeft(c,Date.now())).replace(/^0:/,"")}</span><div class="prog">${sub}</div></div></div>`;
  if(!c){
    pg.innerHTML=`${crumb}<h1>${esc(p.title)}</h1><div class="story"><p>${esc(p.question)}</p><p>You get 15 minutes to read the prompt and plan in a notes box, the same as test day. You can move on to writing after five of them. Then you get 35 minutes to write. The clocks keep running if you leave the page, so start when you've got the full fifty minutes.</p></div>
     ${note==="saved"?`<p class="prog" id="wrsaved" role="status">Saved. Your attempt is below.</p>`:""}
     <div class="bar"><button class="btn" type="button" id="wrstart">Start the 15 minutes</button>${D.sample&&D.sample.prompt===p.id?`<button class="btn ghost" type="button" id="wrsamp">Read the worked sample first</button>`:""}</div>
     ${wrHistHTML(p,V.list,note==="saved")}`;
    wire();$("wrstart").onclick=()=>{const v=wrGet(p.id);v.cur={phase:"pre",t0:Date.now(),w0:null,locked:false,notes:"",essay:"",picks:{},checks:{},startedAt:new Date().toISOString()};wrPut(p.id,v);renderWriting(p.id);top()};
    if($("wrsamp"))$("wrsamp").onclick=()=>openWriting("sample");return}
  if(c.phase==="pre"){const ok=Date.now()-c.t0>=WR_MIN*1000;
    pg.innerHTML=`${crumb}${head("Prewriting","left to plan")}
     <div class="wrgrid"><div>${wrPromptHTML(p)}</div><div class="wrside"><p class="kicker">Questions to plan with</p><ol class="story wrq2">${(p.prewrite||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
      <label class="kicker" for="wrnotes">Your notes</label><textarea id="wrnotes" class="wrbox wrnotes" spellcheck="true" placeholder="Your position, your best reason, the strongest view against you and your answer to it.">${esc(c.notes||"")}</textarea>
      <div class="bar"><button class="btn" type="button" id="wrnext" ${ok?"":"disabled"}>Move on to writing</button></div><p class="prog" id="wrnexthint">${ok?"You can move on whenever you're ready.":"You can move on after the first five minutes."}</p></div></div>`;
    wire();$("wrnotes").oninput=e=>{c.notes=e.target.value;wrSoon()};
    $("wrnext").onclick=()=>{if(Date.now()-c.t0<WR_MIN*1000)return;c.notes=$("wrnotes").value;c.phase="write";c.w0=Date.now();wrSaveNow();renderWriting(p.id);top()};wrTick();return}
  if(c.phase==="write"){const n=wrWords(c.essay);
    pg.innerHTML=`${crumb}${head("Writing",c.locked?"time's up":"left to write")}
     ${note?`<p class="prog" id="wrnote" role="status">${esc(note)}</p>`:""}
     <div class="wrgrid wrgridw"><div>${wrPromptHTML(p)}<label class="kicker" for="wrnotes">Your notes (locked)</label><textarea id="wrnotes" class="wrbox wrnotes" readonly>${esc(c.notes||"")}</textarea></div>
      <div class="wrside"><label class="kicker" for="wressay">Your essay</label><textarea id="wressay" class="wrbox wressay" spellcheck="true" ${c.locked?"readonly":""}>${esc(c.essay||"")}</textarea>
      <p class="prog wrcount"><span id="wrwords">${n}</span> ${n===1?"word":"words"}</p>
      <div class="bar">${c.locked?`<button class="btn" type="button" id="wrcheck">Check your essay</button>`:`<button class="btn ghost" type="button" id="wrdone">I'm done, check it now</button>`}</div></div></div>`;
    wire();const ta=$("wressay");ta.oninput=e=>{c.essay=e.target.value;const k=wrWords(c.essay),w=$("wrwords");if(w){w.textContent=k;w.nextSibling.textContent=k===1?" word":" words"}wrSoon()};
    const toCheck=()=>{if(!c.locked)c.essay=ta.value;c.phase="check";c.locked=true;wrSaveNow();renderWriting(p.id);top()};
    if($("wrcheck"))$("wrcheck").onclick=toCheck;if($("wrdone"))$("wrdone").onclick=()=>{if(confirm("Stop writing and check your essay? You can't add to it after this."))toCheck()};
    if(!c.locked)wrTick();return}
  // the self check
  const R=D.rubric||{},traits=R.traits||[],checks=R.check||[],n=wrWords(c.essay);
  pg.innerHTML=`${crumb}<h1>Check your essay</h1><div class="story"><p>${esc(R.intro||"")}</p><p>No score and no grade. Read your essay, then be honest with yourself on each line.</p></div>
   <h2>Your essay <span class="prog">${n} ${n===1?"word":"words"}</span></h2><div class="story wressayout card">${String(c.essay||"").split(/\n\s*\n|\n/).filter(x=>x.trim()).map(x=>`<p>${esc(x)}</p>`).join("")||`<p class="prog">You didn't write anything this time.</p>`}</div>
   <h2>The rubric</h2>${traits.map((t,k)=>`<fieldset class="card wrtrait" data-trait="${k}"><legend><b>${esc(t.name)}</b></legend><p><span class="tag">Strong</span> ${esc(t.strong)}</p><p><span class="tag">Weak</span> ${esc(t.weak)}</p>
     <div class="wrpick">${WR_PICKS.map(([v,l])=>`<label class="chk"><input type="radio" name="wrt${k}" value="${v}" ${(c.picks||{})[k]===v?"checked":""}> ${l}</label>`).join("")}</div></fieldset>`).join("")}
   ${checks.length?`<h2>Before you call it done</h2><div class="wrchecks">${checks.map((q,k)=>`<label class="chk wrchk"><input type="checkbox" data-chk="${k}" ${(c.checks||{})[k]?"checked":""}> ${esc(q)}</label>`).join("")}</div>`:""}
   <div class="bar"><button class="btn" type="button" id="wrsave">Save my self check</button>${D.sample?`<button class="btn ghost" type="button" id="wrsamp">Compare with the worked sample</button>`:""}</div>`;
  wire();pg.querySelectorAll(".wrtrait input").forEach(r=>r.onchange=()=>{c.picks=c.picks||{};c.picks[r.closest("[data-trait]").dataset.trait]=r.value;wrSaveNow()});
  pg.querySelectorAll("[data-chk]").forEach(b=>b.onchange=()=>{c.checks=c.checks||{};c.checks[b.dataset.chk]=b.checked;wrSaveNow()});
  if($("wrsamp"))$("wrsamp").onclick=()=>openWriting("sample");
  $("wrsave").onclick=()=>{if(!wrJoin(p.id)&&!WR_CUR){renderWriting(p.id);return}const v=wrGet(p.id);wrFile(v,c);v.cur=null;wrPut(p.id,v);WR_CUR=null;WR_NOTE="saved";renderWriting(p.id);top()}}

/* ===== final assessment and certificate of completion (PMP, 2026-10-11) =====
   The end-of-course assessment rides the mock exam's code path: the same question shape (final/pmp.js, like mock/*.js), one question per
   screen with Back, Next, flags and the question grid, and results by domain with a full review. What's different: no timer, a pass mark
   (COURSE.finalPass, 70 percent), and a fresh question order and option order for every attempt (order.js perm and build, keyed by the
   attempt id, so answer positions stay balanced). It opens once every Full Course chapter is done. "Preview it anyway" lets a tester in
   early, and a preview attempt never earns a certificate.
   Stored like other progress, at base+906 and synced: {cur: the attempt in progress or null, list: finished attempts (newest last), name}.
   Each finished attempt keeps the study log total at the moment it was submitted (hours are read from the log at base+905, rounded down to
   a tenth, never estimated), and a verification code: the first 16 hex digits of SHA-256 over "attempt id|date|hours". */
let FS=null,FINAL_SHOW=null;
function FINAL_KEY(){return COURSE.base+906}
function finalGet(){const F=store.get("c"+FINAL_KEY(),null);return F&&typeof F==="object"?{cur:F.cur||null,list:Array.isArray(F.list)?F.list:[],name:F.name||""}:{cur:null,list:[],name:""}}
function finalPut(F,now){F.at=Date.now();if(F.list.length>30)F.list=F.list.slice(-30);F.list.forEach((a,i)=>{if(i<F.list.length-3){delete a.order;delete a.ans;delete a.part}}); // the server takes 60000 characters: only the last 3 attempts keep their answers for review
  store.set("c"+FINAL_KEY(),F);if(SYNC){const k=FINAL_KEY(),c=JSON.parse(JSON.stringify(F));clearTimeout(finalPut.t);finalPut.t=setTimeout(()=>{delete SPEND[k];SYNC(k,c,!!now)},now?0:600);SPEND[k]=[k,c]}}
// PMP's bank is window.HALCYON_FINAL; another book's is its own (HALCYON_DATA[id].final), so two books never share questions
function finalBank(c){return (c.id==="pmp"?window.HALCYON_FINAL:((window.HALCYON_DATA||{})[c.id]||{}).final)||null}
function finalQuestions(){const all=[];(finalBank(COURSE)||[]).forEach(p=>p.questions.forEach((q,i)=>all.push({...q,id:p.part.slice(0,3)+i})));return all}
function finalById(){const m={};finalQuestions().forEach(q=>m[q.id]=q);return m}
function courseDone(){const L=TRACKS.full.list(),n=Math.max(L.length,COURSE.planned||0),done=L.filter(c=>chapterProgress("full",c)==="done").length;return {done,n,all:n>0&&done===n}}
async function finalLoad(){const c=COURSE;if(!c.final)return false;if(!finalBank(c))await loadScripts([R(c.final)]);return !!finalBank(c)}
async function openFinal(){clearInterval(mockTimer);TRACK="final";store.set("track","final");const c=COURSE;await finalLoad();if(COURSE!==c)return;FS=finalGet().cur;if(FS&&FS.ans)exBase(qPrune(FS,finalById()),FINAL_KEY());FINAL_SHOW=null;render();top()}
async function openCert(){clearInterval(mockTimer);TRACK="cert";const c=COURSE;await finalLoad();if(COURSE!==c)return;render();top()}
function finalId(){return "HL-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,5).toUpperCase().padEnd(3,"0")}
function freshFinal(preview){const qs=finalQuestions(),id=finalId(),O=window.HalcyonOrder;
  O.build([{key:"final"+id,items:qs.filter(q=>!QT.kind(q)).map(q=>({id:"fo"+id+q.id,n:q.opts.length,correct:q.a}))}]);const opt={};qs.forEach(q=>{if(!QT.kind(q))opt[q.id]=O.get("fo"+id+q.id,q.opts.length)});
  return {id,order:O.perm("final"+id,qs.length).map(i=>qs[i].id),opt,ans:{},flagged:{},cur:0,preview:!!preview,startedAt:new Date().toISOString()}}
/* the attempt on screen and the saved one: see recBase. False: it was handed in, or another was begun, in the other tab, and that's what's drawn */
function finalJoin(){if(!FS||!exMoved(FS,FINAL_KEY()))return true;const F=finalGet(),sv=F.cur;if(F.list.some(a=>a.id===FS.id)){FINAL_SHOW=FS.id;FS=null;render();return false}
  if(!sv||!sv.ans)return true;if(sv.id!==FS.id){if(!exTake(FS,sv))return true;FS=exBase(sv,FINAL_KEY());render();return false}
  exJoin(FS,sv);recBase(FS,PROF.key("c"+FINAL_KEY()),exSnap(sv));return true}
/* start: the attempt the other tab has begun since this page was drawn (was: the one saved then), or a new one */
function finalStart(preview,was){const c=finalGet().cur;FS=c&&c.id!==was?exBase(c,FINAL_KEY()):recBase(freshFinal(preview),PROF.key("c"+FINAL_KEY()),exSnap({}));finalSaveCur();render();top()}
addEventListener("storage",e=>{try{if(!COURSE||TRACK!=="final"||!FS||e.key!==PROF.key("c"+FINAL_KEY()))return;const was=exSnap(FS);if(finalJoin()&&exSnap(FS)!==was)render()}catch(err){console.error(err)}});
function finalSaveCur(){if(!finalJoin())return false;const F=finalGet();F.cur=FS;finalPut(F);exLand(FS,FINAL_KEY(),F);return true}
/* SHA-256 (FIPS 180-4), small and synchronous so the certificate and the #verify page compute the same code anywhere */
function sha256(str){const rr=(x,n)=>(x>>>n)|(x<<(32-n)),P=[];for(let c=2;P.length<64;c++)if(P.every(p=>c%p))P.push(c);
  const frac=x=>((x-Math.floor(x))*4294967296)>>>0,K=P.map(p=>frac(Math.cbrt(p)));let H=P.slice(0,8).map(p=>frac(Math.sqrt(p)));
  const b=new TextEncoder().encode(str),l=b.length,n=((l+9+63)>>6)<<6,m=new Uint8Array(n);m.set(b);m[l]=0x80;const dv=new DataView(m.buffer);dv.setUint32(n-4,(l*8)>>>0);dv.setUint32(n-8,Math.floor(l*8/4294967296));
  const w=new Uint32Array(64);for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=(w[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+w[i-7]+(rr(c,17)^rr(c,19)^(c>>>10)))>>>0}
    let [A,B,C,D,E,F,G,J]=H;for(let i=0;i<64;i++){const t1=(J+(rr(E,6)^rr(E,11)^rr(E,25))+((E&F)^(~E&G))+K[i]+w[i])>>>0,t2=((rr(A,2)^rr(A,13)^rr(A,22))+((A&B)^(A&C)^(B&C)))>>>0;J=G;G=F;F=E;E=(D+t1)>>>0;D=C;C=B;B=A;A=(t1+t2)>>>0}
    H=[A,B,C,D,E,F,G,J].map((x,i)=>(x+H[i])>>>0)}return H.map(x=>x.toString(16).padStart(8,"0")).join("")}
function finalCode(id,date,hours){return sha256(`${String(id).trim().toUpperCase()}|${date}|${hours}`).slice(0,16).toUpperCase().match(/.{4}/g).join("-")}
function logHoursNow(){const R=logRows(COURSE),secs=R.length?R[R.length-1].run:0;return {secs,hours:(Math.floor(secs/360)/10).toFixed(1),from:R.length?R[0].d:"",to:R.length?R[R.length-1].d:""}} // rounded down to a tenth of an hour
function longDay(d){const [y,m,x]=String(d).split("-").map(Number);return new Date(y,m-1,x).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}
function finalSubmit(){if(!finalJoin())return;const byId=finalById(),F=finalGet(),pass=COURSE.finalPass||70;let right=0;const dom={},task={};
  FS.order.forEach(id=>{const q=byId[id];if(!q)return;dom[q.domain]=dom[q.domain]||[0,0];task[q.task]=task[q.task]||[0,0];dom[q.domain][1]++;task[q.task][1]++;const g=qCred(q,FS.ans[id]);right=r1(right+g);dom[q.domain][0]=r1(dom[q.domain][0]+g);task[q.task][0]=r1(task[q.task][0]+g)}); // a rating item counts from 0 to 1, like the practice exam
  const total=FS.order.length,date=dayKey(Date.now()),L=logHoursNow();
  const a={id:FS.id,at:new Date().toISOString(),date,right,total,pass:right*100>=pass*total,preview:!!FS.preview,dom,task,secs:L.secs,hours:L.hours,logFrom:L.from,logTo:L.to,code:finalCode(FS.id,date,L.hours),order:FS.order,ans:FS.ans,...(FS.part?{part:FS.part}:{})};
  F.list.push(a);F.cur=null;finalPut(F,true);FS=null;FINAL_SHOW=a.id;badgeSoon();render();top()}
function finalPct(x){return x&&x[1]?Math.round(x[0]/x[1]*100):0}
/* chapters to revisit: each missed question's task, mapped to the chapters that teach it (taughtIn), most misses first */
function finalRevisit(a){const miss={};Object.entries(a.task||{}).forEach(([t,[g,n]])=>{if(n>g)miss[t]=n-g});const ch={};
  Object.entries(miss).forEach(([t,k])=>taughtIn(t).forEach(({c})=>{const e=ch[c.num]||(ch[c.num]={c,n:0,tasks:[]});e.n=r1(e.n+k);e.tasks.push(t)}));
  return Object.values(ch).sort((x,y)=>y.n-x.n||x.c.num-y.c.num).slice(0,5)}
function openLesson(n,sec){openChapter("full",n);const S2=sec>=0&&lessonSplit(CH),k=S2&&S2.two.includes(sec)?"lesson2":"lesson",p=steps(CH).findIndex(x=>x.k===k); // sec: a section, on whichever half has it
  if(p>=0){S.max=Math.max(S.max||0,p);fullGo(p,true)}}
function finalRender(){setTimeout(ambSync,0); // render() runs navSync; a deferred one here could undo a hash change made right after a confirm dialog
  $("railgame").hidden=true;$("mockcard").hidden=true;
  const qs=finalQuestions(),byId=finalById(),F=finalGet(),cd=courseDone(),pass=COURSE.finalPass||70;
  if(!COURSE.final||!qs.length){$("page").innerHTML=`<div class="kicker">Final assessment</div><h1>Final assessment</h1><div class="story"><p>${finalSoon()?FINAL_SOON:"This course doesn't have a final assessment yet."}</p></div>`;return}
  if(FINAL_SHOW){const a=F.list.find(x=>x.id===FINAL_SHOW);if(a)return finalResults(a,byId);FINAL_SHOW=null}
  if(!FS){const last=F.list[F.list.length-1],was=(F.cur||{}).id,cert=certAttempt();
    $("page").innerHTML=`<div class="kicker">${esc(COURSE.full_title||COURSE.title)} · Final assessment</div><h1>Final assessment</h1>
     <div class="story"><p>${qs.length} questions, weighted like the PMP exam outline: People, Process, and Business Environment, with predictive, agile, and hybrid situations mixed in. You need ${pass} percent to pass.</p><p>No timer. Retake it as many times as you want, and every attempt mixes up the question order and the answer order. At the end you get a score for each exam area, a list of chapters to go back to, and the reasoning behind every answer.</p></div>
     ${cd.all?"":`<div class="callout finallock"><b>It opens when you've finished all ${cd.n} chapters.</b> You've finished ${cd.done} so far. <button class="linkbtn" type="button" id="fpreview">Preview it anyway</button> <span class="prog">(a preview attempt doesn't count toward the certificate)</span></div>`}
     ${cd.all?`<div class="bar"><button class="btn" type="button" id="fstart">${F.list.length?"Take it again":"Start the final assessment"}</button>${last?`<button class="btn ghost" type="button" id="flast">See your last results</button>`:""}${cert?`<button class="btn ghost" type="button" id="fcert">Your certificate</button>`:""}</div>`:last?`<div class="bar"><button class="btn ghost" type="button" id="flast">See your last results</button></div>`:""}
     ${finalHistHTML(F.list)}`;
    const st=$("fstart");if(st)st.onclick=()=>finalStart(false,was);
    const pv=$("fpreview");if(pv)pv.onclick=()=>finalStart(true,was);
    const fl=$("flast");if(fl)fl.onclick=()=>{FINAL_SHOW=last.id;render();top()};const fc=$("fcert");if(fc)fc.onclick=()=>openCert();return}
  const i=Math.min(FS.cur||0,FS.order.length-1),q=byId[FS.order[i]];if(!q){FS=null;finalSaveCur();return finalRender()}
  const chosen=FS.ans[q.id],ord=QT.kind(q)?[]:FS.opt[q.id]||[...Array(q.opts.length).keys()];
  $("page").innerHTML=`<div class="kicker">Final assessment${FS.preview?" · Preview":""} · Question ${i+1} of ${FS.order.length}</div>
   ${figHTML(q.fig)}<fieldset class="qitem" data-qid="${esc(q.id)}"><legend>${qLegend(q)}</legend>${QT.kind(q)?qBody(q,"fq","fo"+FS.id+q.id,qVal(FS,q.id)):ord.map((oi,pos)=>`<label class="qopt"><input type="radio" name="fq" value="${oi}" ${chosen===oi?"checked":""}><span class="k">${"ABCDE"[pos]}</span> ${optHTML(q.opts[oi])}</label>`).join("")}</fieldset>
   <div class="bar"><button class="btn ghost" id="fprev" type="button" ${i===0?"disabled":""}>Back</button><button class="btn" id="fnextq" type="button">${i+1<FS.order.length?"Next":"Review and submit"}</button><label class="chk"><input type="checkbox" id="fflag" ${FS.flagged[q.id]?"checked":""}> Flag for review</label></div>
   <details class="navgrid"><summary>All questions (${Object.keys(FS.ans).length} answered, ${Object.values(FS.flagged).filter(Boolean).length} flagged)</summary><div>${FS.order.map((id,k)=>`<button type="button" data-fq="${k}" class="nq ${FS.ans[id]!==undefined?"done":""} ${FS.flagged[id]?"flag":""} ${k===i?"now":""}">${k+1}</button>`).join("")}</div></details>
   <div class="bar"><button class="btn ghost" id="fsubmit" type="button">Submit the assessment</button><button class="linkbtn" id="fquit" type="button">Save and leave</button></div>`;
  const left=()=>FS.order.length-Object.keys(FS.ans).length;
  $("page").querySelectorAll("input[name=fq]").forEach(r=>r.onchange=()=>{FS.ans[q.id]=+r.value;finalSaveCur()});
  if(QT.kind(q))QT.wire($("page"),q,"fq",v=>{qPut(FS,q,v);finalSaveCur()});
  $("fflag").onchange=e=>{FS.flagged[q.id]=e.target.checked;finalSaveCur()};
  $("fprev").onclick=()=>{FS.cur=Math.max(0,i-1);finalSaveCur();render()};
  $("fnextq").onclick=()=>{if(!finalJoin())return;if(i+1>=FS.order.length){if(confirm(left()?`Submit now? ${left()} unanswered.`:"Submit the assessment?"))finalSubmit();return}FS.cur=i+1;finalSaveCur();render();top()};
  $("page").querySelectorAll("[data-fq]").forEach(b=>b.onclick=()=>{FS.cur=+b.dataset.fq;finalSaveCur();render()});
  $("fsubmit").onclick=()=>{if(!finalJoin())return;if(confirm(left()?`Submit now? ${left()} unanswered.`:"Submit the assessment?"))finalSubmit()};
  $("fquit").onclick=()=>{finalSaveCur();FS=null;render();top()}}
function finalHistHTML(list){if(!list.length)return "";return `<h2>Your attempts</h2><div class="tablewrap"><table><tr><th>Date</th><th>Score</th><th>Result</th></tr>${list.slice().reverse().map(a=>`<tr><td>${esc(logDay(a.date))}</td><td class="num">${a.right}/${a.total} (${Math.round(a.right/a.total*100)}%)</td><td>${a.pass?"Passed":"Not yet"}${a.preview?" · preview":""}</td></tr>`).join("")}</table></div>`}
function finalResults(a,byId){const pct=Math.round(a.right/a.total*100),pass=COURSE.finalPass||70,rv=finalRevisit(a),qs=(a.order||[]).map(id=>byId[id]).filter(Boolean),cert=a.pass&&!a.preview,mine=qPrune({ans:a.ans,part:a.part},byId);
  $("page").innerHTML=`<div class="kicker">Final assessment · Results${a.preview?" · Preview":""}</div><h1>${a.pass?"You passed":"Not this time"}: ${a.right} of ${a.total} (${pct} percent)</h1>
   <div class="story"><p>${a.pass?(cert?`That's at or above the ${pass} percent pass mark. Your certificate of completion is ready.`:`That's at or above the ${pass} percent pass mark. This was a preview attempt, so it doesn't earn the certificate. Finish all the chapters, then take it for real.`):`You need ${pass} percent. Reread the chapters listed below and try again. Next time the questions come in a different order, and so do the answers.`}</p></div>
   <div class="end-grid">${DOMS.map(d=>`<div class="card"><h3>${esc(d)}</h3><div class="big">${finalPct(a.dom[d])}%</div><p class="prog">${a.dom[d]?a.dom[d][0]+" of "+a.dom[d][1]:""}</p></div>`).join("")}</div>
   <h2>Chapters to revisit</h2>${rv.length?`<ul class="story finalrv">${rv.map(e=>`<li><button class="linkbtn" type="button" data-flesson="${e.c.num}">Chapter ${e.c.num}, ${esc(e.c.title)}</button>: ${Math.ceil(e.n)} missed on ${esc([...new Set(e.tasks)].map(t=>t+" "+(TASKNAMES[t]||"")).join(", "))}</li>`).join("")}</ul>`:`<div class="story"><p>You didn't miss anything. Nothing to revisit.</p></div>`}
   <div class="bar">${cert?`<button class="btn" type="button" id="fcert">See your certificate</button>`:""}<button class="btn${cert?" ghost":""}" type="button" id="fagain">Take it again</button><button class="btn ghost" type="button" id="fback">Back</button></div>
   ${qs.length?`<h2>Review</h2><details class="finalreview"><summary>Show every question with explanations</summary>${qs.map((q,k)=>`<div class="qitem">${figHTML(q.fig)}<p><b>${k+1}.</b> ${q.q}</p>${qReview(q,mine,"fo"+a.id+q.id)}<p class="qwhy">${q.why} <span class="tag">${q.task} ${esc(TASKNAMES[q.task]||"")}</span></p></div>`).join("")}</details>`:""}`;
  $("page").querySelectorAll("[data-flesson]").forEach(b=>b.onclick=()=>openLesson(+b.dataset.flesson));
  const fc=$("fcert");if(fc)fc.onclick=()=>openCert();
  const was=(finalGet().cur||{}).id;$("fagain").onclick=()=>{FINAL_SHOW=null;finalStart(a.preview&&!courseDone().all,was)};
  $("fback").onclick=()=>{FINAL_SHOW=null;render();top()}}
function certAttempt(){const L=finalGet().list.filter(a=>a.pass&&!a.preview);return L[L.length-1]||null}
function certNameGet(F){return store.get("certname."+COURSE.id,"")||F.name||USERNAME||""}
function renderCert(){setTimeout(ambSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;
  const c=COURSE,a=certAttempt(),F=finalGet();
  if(!a){$("page").innerHTML=`<div class="kicker">Certificate of completion</div><h1>No certificate yet</h1><div class="story"><p>The certificate comes from passing the final assessment after you've finished every chapter. ${courseDone().all?"You've finished them all, so you're ready.":`You've finished ${courseDone().done} of ${courseDone().n} chapters.`}</p></div><div class="bar"><button class="btn" type="button" id="tofinal">Open the final assessment</button></div>`;$("tofinal").onclick=()=>openFinal();return}
  const name=certNameGet(F),ver=location.origin+"/#verify",H=+a.hours,noH=!(H>0),noHText=(a.secs>0?"Less than a tenth of an hour was recorded in this course's study log":"Hours weren't recorded in this course's study log"); // an empty study log certifies no hours: say so, never "0.0 hours"
  const chs=TRACKS.full.list().map(ch=>{const st=load("full",ch.num);return `<li><span>${ch.num}. ${esc(ch.title)}</span><span class="certdate">${st&&st.doneAt?esc(logDay(dayKey(st.doneAt))):"date not recorded"}</span></li>`}).join("");
  $("page").innerHTML=`<div class="bar noprint mt0"><button class="btn ghost small" type="button" id="certback">Back to progress</button><button class="btn" type="button" id="certprint">Print or save as PDF</button></div>
   <div class="certform noprint"><label for="certname">Your name, as it should appear on the certificate<input id="certname" autocomplete="name" maxlength="80" value="${esc(name)}"></label>
    ${SYNC?`<label class="chk"><input type="checkbox" id="certsave" ${F.name?"checked":""}> Save this name with my account</label>`:""}
    <p class="prog">We save it on this device${SYNC?" (and to your account, if you check the box)":""}. Put the same name you'll use on your PMI application.</p>
    <p class="prog">PMI's PMP application asks for 35 hours of project management training. ${noH?`${noHText}, so the certificate shows no study hours.`:`Your study log showed <b>${esc(a.hours)} hours</b> when you passed.`} The hours here come only from that log and are never rounded up. Whether this course counts is PMI's call.</p></div>
   <article class="certdoc" aria-label="Certificate of completion">
    <p class="certkick">Halcyon</p><h1 class="certh">Certificate of Completion</h1>
    <p class="certlead">This documents that</p><p class="certname" id="certnameout">${name?esc(name):`<span class="logblank"></span>`}</p>
    <p class="certlead">completed the self-paced course</p><p class="certcourse">${esc(c.certCourse||c.full_title||c.title)}</p>
    <dl class="facts certfacts"><dt>Completed</dt><dd>${esc(longDay(a.date))}, the date of the passing final assessment</dd>
     <dt>Study hours</dt><dd>${noH?noHText:`${esc(a.hours)} ${H===1?"hour":"hours"}, as recorded in the course's study log${a.logFrom?` (${esc(logDay(a.logFrom))} to ${esc(logDay(a.logTo))})`:""}`}</dd>
     <dt>Final assessment</dt><dd>Passed, ${a.right} of ${a.total} (${Math.round(a.right/a.total*100)} percent). The pass mark is ${COURSE.finalPass||70} percent.</dd>
     ${c.certFormat?`<dt>Format</dt><dd>${esc(c.certFormat)}</dd>`:""}${c.certPrepares?`<dt>Prepares for</dt><dd>${esc(c.certPrepares)}</dd>`:""}<dt>Provider</dt><dd>Halcyon, ${esc(location.host||"halcyon-launch.vercel.app")}</dd></dl>
    <p class="certstate">${esc(c.certStatement||"This certificate documents completion of a self-paced course, with hours as recorded in the course's study log.")}</p>
    <h2 class="certh2">Chapters completed</h2><ol class="certch">${chs}</ol>
    <div class="certver"><p><b>Verification code</b> <span class="certcode">${esc(a.code)}</span></p><p>Attempt ${esc(a.id)} · ${esc(a.date)} · ${noH?`Hours (for the check): ${esc(a.hours)}`:`${esc(a.hours)} hours`}</p><p>To check it, enter those three values and the code at ${esc(ver)}. A changed date, hours figure or attempt ID won't match.</p></div>
    <p class="certfine">${esc(c.certIndependence||"")} ${esc(c.certMarks||c.marks||"")}</p>
   </article>`;
  const inp=$("certname"),out=$("certnameout");inp.oninput=()=>{const v=inp.value.trim();store.set("certname."+c.id,v);out.innerHTML=v?esc(v):`<span class="logblank"></span>`;const sv=$("certsave");if(sv&&sv.checked){const G=finalGet();G.name=v;finalPut(G)}};
  const sv=$("certsave");if(sv)sv.onchange=()=>{const G=finalGet();G.name=sv.checked?inp.value.trim():"";finalPut(G,true)};
  $("certback").onclick=()=>{renderDash();top()};$("certprint").onclick=()=>window.print()}
/* #verify: anyone with the link can check a certificate's code, signed in or not. It recomputes the hash in the browser, so it catches an
   edited date, hours figure or attempt ID. It isn't a signature: it can't prove who took the course. */
function renderVerify(){setTimeout(ambSync,0);TRACK="verify";$("railgame").hidden=true;$("mockcard").hidden=true;
  $("page").innerHTML=`<div class="kicker">Halcyon</div><h1>Check a certificate</h1><div class="story"><p>Type the attempt ID, the date, the hours, and the verification code exactly as the certificate shows them.</p></div>
   <form class="certform" id="verform" novalidate><label for="v-id">Attempt ID<input id="v-id" autocomplete="off" placeholder="HL-..."></label><label for="v-date">Date (year-month-day)<input id="v-date" autocomplete="off" placeholder="2026-10-11"></label><label for="v-hours">Hours<input id="v-hours" inputmode="decimal" autocomplete="off"></label><label for="v-code">Verification code<input id="v-code" autocomplete="off"></label><button class="btn" type="submit">Check</button></form>
   <div id="verout" aria-live="polite"></div><p class="prog">This check catches a changed date, hours figure, or attempt ID. It can't prove who took the course, so it isn't a signature.</p>`;
  $("verform").onsubmit=e=>{e.preventDefault();const id=$("v-id").value.trim(),d=$("v-date").value.trim(),h=$("v-hours").value.trim(),code=$("v-code").value.trim().toUpperCase().replace(/[^0-9A-F]/g,"");
    const ok=!!(id&&d&&h&&code)&&finalCode(id,d,(+h).toFixed(1)).replace(/-/g,"")===code;
    $("verout").innerHTML=ok?`<div class="callout verok"><b>It matches.</b> The code fits that attempt, date, and hours.</div>`:`<div class="callout verbad"><b>It doesn't match.</b> At least one of the four values isn't what was issued. Check for typos first.</div>`};navSync()}
// a book whose practice exams are out and whose final is still being written says so wherever the final would be
function finalSoon(c){c=c||COURSE;return !c.final&&!!c.finalPass&&!!c.mockForms}
const FINAL_SOON="The final assessment isn't out yet.";
function finalHomeHTML(){if(finalSoon())return `<h2>Final assessment</h2><div class="card mockhome"><p id="finalsoon">${FINAL_SOON}</p></div>`;if(!COURSE.final)return "";const cd=courseDone(),F=finalGet(),last=F.list[F.list.length-1],cert=certAttempt();
  return `<h2>Final assessment</h2><div class="card mockhome"><p>100 questions, ${COURSE.finalPass||70} percent to pass. Pass it to get your certificate of completion. ${cd.all?"":`It opens when you've finished all ${cd.n} chapters (${cd.done} done).`} ${last?`Last attempt: <b>${last.right} of ${last.total}</b>, ${last.pass?"passed":"not yet"}.`:""}</p><button class="btn" type="button" id="finalbtn">Open the final assessment</button>${cert?` <button class="btn ghost" type="button" id="certbtn">Your certificate</button>`:""}</div>`}
function wireFinalHome(){const b=$("finalbtn");if(b)b.onclick=()=>openFinal();const c=$("certbtn");if(c)c.onclick=()=>openCert()}
function finalDashHTML(){if(finalSoon())return `<h2>Final assessment</h2><p class="prog">${FINAL_SOON}</p>`;if(!COURSE.final)return "";const F=finalGet(),cd=courseDone(),cert=certAttempt();
  const rows=F.list.slice().reverse().map(a=>`<tr><td>${esc(logDay(a.date))}</td><td class="num">${a.right}/${a.total} (${Math.round(a.right/a.total*100)}%)</td><td>${a.pass?"Passed":"Not yet"}${a.preview?" · preview":""}</td><td class="num">${esc(a.hours)}</td></tr>`).join("");
  return `<h2>Final assessment</h2><p class="prog">${cd.all?`All ${cd.n} chapters done, so it's unlocked. Pass it and you'll get the certificate of completion.`:`It opens when you've finished all ${cd.n} chapters. You've finished ${cd.done}. Pass it and you'll get the certificate of completion.`}</p>${rows?`<div class="tablewrap"><table><tr><th>Date</th><th>Score</th><th>Result</th><th>Logged hours</th></tr>${rows}</table></div>`:""}<div class="bar"><button class="btn small" type="button" id="finalbtn">Open the final assessment</button>${cert?`<button class="btn small ghost" type="button" id="certbtn">Your certificate</button>`:""}</div>`}

/* ===== progress dashboard, practice sets, study plan ===== */
function ALLT(){return Object.keys(TASKNAMES)}
function mastery(){
  const m={};ALLT().forEach(t=>m[t]={got:0,max:0,n:0});
  const add=(t,g,mx)=>{if(!m[t])return;m[t].got+=g;m[t].max+=mx;m[t].n++};
  TRACKS.full.list().forEach(c=>{const st=c.num===(CH&&TRACK==="full"?CH.num:-1)?S:load("full",c.num);if(!st)return;
    c.scenes.forEach((sc,i)=>{const p=(st.picks||{})[i];if(p!==undefined)add(sc.task,sc.opts[p].s,3)});
    if(st.quiz)c.quiz.forEach((q,qi)=>{if(qDone(q,st.quiz.v[qi]))add(q.task,3*qCred(q,st.quiz.v[qi]),3)});
    if(st.prac)practices(c).forEach(s=>{const P=st.prac[s.pid];if(P&&P.f)s.items.forEach((q,i)=>{if(qDone(q,P.f[i]))add(q.task,3*qCred(q,P.f[i]),3)})})}); // practice sets: the first answer to each
  mockHistAll().filter(a=>a.pre!==undefined||!(a.total>mockQuestions(a.f).filter(scoredQ).length&&mockQuestions(a.f).some(q=>!scoredQ(q)))).forEach(a=>Object.entries(a.byTask||{}).forEach(([t,[g,n]])=>{if(m[t]){m[t].got+=g*3;m[t].max+=n*3;m[t].n+=n}}));
  const P=store.get("c"+(COURSE.base+902),null);Object.entries((P&&P.tasks)||{}).forEach(([t,[g,n]])=>{if(m[t]){m[t].got+=g*3;m[t].max+=n*3;m[t].n+=n}});
  {const P=xpOf();if(P&&P.mastery)try{P.mastery(m,xpEnv())}catch(e){console.error(e)}}
  return m;
}
const pctOf=x=>x.max?Math.round(x.got/x.max*100):null;
function taughtIn(t){const out=[];TRACKS.full.list().forEach(c=>{const sc=c.scenes.map((x,i)=>[x,i]).filter(([x])=>x.task===t);if((c.tasks||[]).includes(t)||sc.length)out.push({c,scenes:sc.map(([,i])=>i)})});return out}
function videosFor(t){const v=[];taughtIn(t).forEach(({c})=>{if(c.lesson&&c.lesson.video&&c.lesson.video[0])v.push([c.lesson.video,c])});return v}
function weakTasks(m,k){return ALLT().filter(t=>m[t].n>=2).map(t=>[t,pctOf(m[t])]).sort((a,b)=>a[1]-b[1]).slice(0,k)}
function studyPlan(m){
  const weak=weakTasks(m,3).filter(([,p])=>p<80),plan=[];
  const nextCh=TRACKS.full.list().find(c=>{const st=load("full",c.num);return !st||(!st.doneAt&&(st.pos||0)<steps(c).length-1)});
  if(nextCh)plan.push(["Keep the story moving",`Full Course chapter ${nextCh.num}, ${nextCh.title}. Read ${LESSON(nextCh.num).replace(/^The lesson$/,"the lesson")} and play the decisions.`,{open:nextCh.num}]);
  weak.forEach(([t,p])=>{const where=taughtIn(t)[0];plan.push([`Shore up ${t} ${TASKNAMES[t]} (${p}%)`,where?`Re-read the chapter ${where.c.num} lesson, then do 10 practice questions on this task.`:`Do 10 practice questions on this task.`,{task:t}])});
  const H={list:mockHistAll()},done5=()=>TRACKS.full.list().filter(c=>{const st=load("full",c.num);return st&&(st.doneAt||(st.pos||0)>=steps(c).length-1)}).length>=5;
  if(hasMock()&&(!H||!H.list.length)){if(done5()){const n=TRACKS.full.list().filter(c=>{const st=load("full",c.num);return st&&(st.doneAt||(st.pos||0)>=steps(c).length-1)}).length,all=n>=TRACKS.full.list().length;plan.push(["Take a practice exam",`${all?"You've finished every chapter.":`You've finished ${n} chapters.`} A full timed practice exam now shows where you really stand.`,{mock:1}])}}
  else if(hasMock()||done5())plan.push(["Mixed practice","Do 10 mixed practice questions to keep everything warm.",{task:"mixed"}]);
  if(!plan.length)plan.push(["Start here","Open the Full Course and play chapter 1.",{open:1}]);
  const out=plan.slice(0,5);
  // bookmarks marked "Review this" (bookmarks and notes, 2026-10-12): after the plan's own items, so its first step never changes
  bmReviews().slice(0,3).forEach(b=>out.push([b.tr==="book"?`Review chapter ${b.n} in the Audiobook at ${fmtT(b.t)}`:`Review ${b.x}`,`${b.tr==="book"?`${bmTitle(b)} Chapter ${b.n}`:`Chapter ${b.n}`}${b.ct?", "+b.ct:""}.${b.note?" Your note: "+b.note:" You marked it to review."}`,{bm:b.id}]));
  return out;
}
/* Progress page: the finish line as steps, from existing state only (no scoring changes). Chapters = bookProgress's percent. Practice exam =
   the best score over every mock attempt, right over total as the history table shows it. Final assessment (courses with one) =
   locked until every planned chapter is done (courseDone), then unlocked, then passed once a non-preview attempt passes (certAttempt). */
function finishHTML(){const P=bookProgress(false),H=mockHistAll().filter(a=>a.total>0),rows=[];
  const partial=P.planned>P.pub;
  rows.push([P.all&&!partial?"done":P.done?"now":"todo","Chapters",`${bpPctText(P)}${partial?` of what's written (${P.pub} of ${P.planned} chapters written)`:""}`,bpBarHTML(P)]);
  if(hasMock()||H.length){const best=H.reduce((m,a)=>{const v=a.right/a.total*100;return !m||v>m.v?{v,a}:m},null);
    rows.push([best?"now":"todo","Practice exam",best?`best score ${Math.round(best.v)}%${best.a.mode==="practice"?" (practice mode)":""}`:"not started",""])}
  if(COURSE.final){const cd=courseDone(),cert=certAttempt();rows.push([cert?"done":cd.all?"now":"todo","Final assessment",cert?"passed":cd.all?"unlocked":"locked",""])}
  else if(finalSoon())rows.push(["todo","Final assessment","not out yet",""]);
  return `<h2 class="finishh">Finish line</h2><ol class="finish" aria-label="Finish line">${rows.map(([st,h,v,bar])=>`<li class="${st}"><span class="ft"><span class="fh">${h}</span> <span class="fv">${esc(v)}</span></span>${bar}</li>`).join("")}</ol>`}
function renderDash(){setTimeout(ambSync,0);setTimeout(navSync,0);
  TRACK="dash";$("railgame").hidden=true;$("mockcard").hidden=true;
  const m=mastery(),H=mockHistAll(true),multi=multiForm(); // the table lists a sitting's unscored section too, marked
  const fullL=TRACKS.full.list(),refL=TRACKS.ref.list();
  const rows=(tr,L)=>L.map(c=>{const st=load(tr,c.num);if(!st)return `<tr><td>${c.num}</td><td>${c.title}</td><td class="prog" colspan="3">not started</td></tr>`;const n=c.scenes.length,dec=`${st.score}/${n*3}`;
    const quiz=tr==="full"&&st.quiz?`${st.quiz.right}/${c.quiz.length}`:"·";const drills=tr==="full"&&(c.drills||[]).length?`${Object.values(st.drills||{}).filter(x=>x.ok.every(Boolean)).length}/${c.drills.length}`:"·";
    return `<tr><td>${c.num}</td><td><button class="linkbtn" data-open="${tr}:${c.num}">${c.title}</button></td><td class="num">${dec}</td><td class="num">${quiz}</td><td class="num">${drills}</td></tr>`}).join("");
  const domPct=d=>{const ts=ALLT().filter(t=>taskDomain(t)===d);const g=ts.reduce((a,t)=>a+m[t].got,0),x=ts.reduce((a,t)=>a+m[t].max,0);return x?Math.round(g/x*100):null};
  const plan=studyPlan(m),weak=weakTasks(m,5);
  $("page").innerHTML=`<div class="kicker">My progress</div><h1>Scoreboard</h1>${finishHTML()}${readyCardHTML()}
   <div class="end-grid">${DOMS.map(d=>`<div class="card"><h3>${d}</h3><div class="big">${domPct(d)!==null?domPct(d)+"%":"·"}</div></div>`).join("")}</div>
   <h2>${MENTOR()}'s study plan</h2><div class="story"><p>Built from your weakest tasks and where you are in the course. It updates as you play.</p></div>
   <ol class="plan">${plan.map(([h,b,a],i)=>`<li><b>${esc(h)}.</b> ${esc(b)} <button class="btn small" data-plan="${i}" type="button"${a.bm?` aria-label="Open the bookmark to review"`:""}>${a.mock?"Open practice exam":a.task?"Practice":"Open"}</button></li>`).join("")}</ol>${bmLinkHTML("dashnotes")}${shelfHTML()}
   ${xpHTML("progress")}<h2>Where you need help</h2>${weak.length?weak.map(([t,p])=>{const ti=taughtIn(t),vids=videosFor(t);return `<div class="card helpcard"><div class="row"><b>${t} ${TASKNAMES[t]}</b><span class="pill ${p>=75?"p-ok":p>=50?"p-warn":"p-bad"}">${p}%</span></div>
     <p class="prog">Taught in: ${ti.map(({c,scenes})=>`<button class="linkbtn" data-lesson="${c.num}">Ch ${c.num} lesson</button>${scenes.map(i=>` · <button class="linkbtn" data-scene="${c.num}:${i}">decision ${i+1}</button>`).join("")}`).join(" | ")||(hasMock()?"the practice exam only":"no chapter yet")}</p>
     ${vids.slice(0,2).map(([v,c])=>`<p class="prog">Video: <a href="https://www.youtube.com/watch?v=${esc(v[0])}" target="_blank" rel="noopener">${esc(v[1])}</a> (${esc(v[2])}, ${esc(v[3])})</p>`).join("")}
     <button class="btn small" data-task="${t}" type="button">10 practice questions</button></div>`}).join(""):`<div class="story"><p>Play a few chapters and quizzes first. This fills in once there's enough to judge.</p></div>`}
   <h2>All ${ALLT().length} exam tasks</h2><div class="taskgrid">${ALLT().map(t=>{const p=pctOf(m[t]);return `<button class="taskcell" data-task="${t}" type="button" title="${TASKNAMES[t]}"><span class="tc">${t}</span><span class="tn">${TASKNAMES[t]}</span><span class="mbar"><span style="width:${p||0}%;background:${p===null?"var(--soft)":p>=75?"var(--good)":p>=50?"var(--mid)":"var(--bad)"}"></span></span><span class="prog">${p===null?"no data":p+"% · "+m[t].n+" items"}</span></button>`}).join("")}</div>
   <h2>Full Course</h2><div class="tablewrap"><table><tr><th>Ch</th><th>Title</th><th>Decisions</th><th>Quiz</th><th>Drills</th></tr>${rows("full",fullL)}</table></div>
   ${refL.length?`<h2>Refresher</h2><div class="tablewrap"><table><tr><th>Ch</th><th>Title</th><th>Decisions</th><th>Quiz</th><th>Drills</th></tr>${rows("ref",refL)}</table></div>`:""}
   ${hasMock()||H.length?`<h2>Practice exams</h2>`:""}${!hasMock()&&!H.length?"":H.length?`<div class="tablewrap"><table><tr><th>Date</th>${multi?"<th>Exam</th>":""}<th>Mode</th><th>Score</th><th>Time</th></tr>${H.slice().reverse().map(a=>`<tr><td>${new Date(a.at).toLocaleDateString("en-US",{month:"short",day:"numeric"})}</td>${multi?`<td>${a.sit?`Full sitting${a.sn?" "+a.sn:""}, section ${a.sec||a.f}${a.unscored?" (unscored)":""}`:a.f}</td>`:""}<td>${esc((MODE_NAME[a.mode]||a.mode).replace(" mode",""))}</td><td class="num">${a.right}/${a.total} (${a.total?Math.round(a.right/a.total*100):0}%)</td><td class="num">${a.mode!=="practice"?fmtTime(a.secs):"·"}</td></tr>`).join("")}</table></div>`:`<p class="prog">No practice exams yet.</p>`}
   ${finalDashHTML()}${logSection()}`;
  const pg=$("page");wireLog();wireFinalHome();bdgDashLater();
  pg.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{const [tr,n]=b.dataset.open.split(":");openChapter(tr,+n)});
  pg.querySelectorAll("[data-lesson]").forEach(b=>b.onclick=()=>openLesson(+b.dataset.lesson));
  pg.querySelectorAll("[data-scene]").forEach(b=>b.onclick=()=>{const [n,i]=b.dataset.scene.split(":").map(Number);openChapter("full",n);const p=steps(CH).findIndex(x=>x.k==="scene"&&x.i===i);S.max=Math.max(S.max||0,p);fullGo(p,true)});
  pg.querySelectorAll("[data-task]").forEach(b=>b.onclick=()=>startPractice(b.dataset.task));
  if($("dashnotes"))$("dashnotes").onclick=()=>openNotes();
  pg.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{const a=plan[+b.dataset.plan][2];if(a.bm)return bmJump(bmFind(a.bm));if(a.mock)return openMock();if(a.task)return startPractice(a.task);openChapter("full",a.open)});
}
/* ===== bookmarks and notes (approved 2026-10-12, a light feature: most readers follow the study plan, friends may want notes) =====
   What shows where:
   - chapter pages (Full Course: opening, lesson, decisions, drills, exercise, labs, quiz, ending): a small bookmark toggle at the end of the
     Contents row (#bmbtn, aria-pressed). Tapping it on adds the page and offers "Add a note" in one line under the row (#bmrow); the note
     form is in the page, never a browser dialog: a one line note (200 characters at most) and "Review this in my study plan". Tapping it
     off removes the bookmark with an in-page Undo. A bookmarked page with a note shows the note in that line.
   - the Audiobook follow-along: the same toggle in the text panel's header (#bfbm) bookmarks the paragraph being read, at its start time.
   - My notes (route <course>/notes, TRACK "notes"): every book's bookmarks, the open book first, grouped by chapter in reading order. Each
     has a jump link (opens the page, or plays the Audiobook from the saved time), its note (edited in place), a review switch, and Delete
     with an in-page Undo. Export downloads Markdown or plain text, built in the browser.
   - links to My notes only once the reader has a bookmark: a one line card in the rail (#notescard), a line under the study plan on
     Progress, and a button in the Help page's "Bookmarks and notes" entry (the entry itself always shows).
   - "Review this" bookmarks of the open book join the study plan as review items (after the plan's own items, at most 3), with an Open
     button back to the page; clearing the switch drops them.
   Saved state: one small record per course at base+907, through store (the test profile keeps its own, frozen pages write nothing) and
   synced like other progress (the server keeps 901 and up as side records, never a place to resume): {v:1, at, list:[{id, co (course),
   tr ("full" or "book"), n (chapter), p (page id: open, lesson, sN decision, dN drill, ex, labs, quiz, end; for the Audiobook the section
   being read), x (title or opening words, 90 characters), ct (chapter title), c (created, ms), note?, r? (1 = review), ed? and t? (the
   Audiobook edition and time in seconds)}]}. At most BM_MAX bookmarks per course, so the record stays well under the server's 60 KB. */
const BM_MAX=120,BM_NOTE=200;
const bmClip=(s,n)=>{s=String(s||"").replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,"")+"…":s};
function BMKEY(c){return (c||COURSE).base+907}
function bmGet(c){const B=store.get("c"+BMKEY(c),null);return B&&Array.isArray(B.list)?B:{v:1,list:[]}}
const BMT={};
function bmPut(B,c,now){c=c||COURSE;B.v=1;B.at=Date.now();if(B.gone){const old=B.at-15552000000;Object.keys(B.gone).forEach(i=>{if(B.gone[i]<old)delete B.gone[i]})}const k=BMKEY(c);store.set("c"+k,B);
  if(SYNC){const copy=JSON.parse(JSON.stringify(B));clearTimeout(BMT[k]);BMT[k]=setTimeout(()=>{delete SPEND[k];SYNC(k,copy)},now?0:800);SPEND[k]=[k,copy]}bmRail()}
function bmCourses(){return COURSES.filter(c=>c.status==="live"&&(!c.retired||c===COURSE))} // a retired book's bookmarks show only inside it
function bmTotal(){return bmCourses().reduce((a,c)=>a+bmGet(c).list.length,0)}
function bmCourseOf(id){return courseById(id)||COURSE}
function bmFind(id,co){const c=bmCourseOf(co),B=bmGet(c);return B.list.find(b=>b.id===id)||null}
/* page ids for chapter steps, stable across Focus mode (which reorders the steps) */
function bmPid(x){return x.k==="scene"?"s"+x.i:x.k==="drill"?"d"+x.j:x.k==="exercise"?"ex":x.p||x.k}
function bmStep(c,pid){return steps(c).findIndex(x=>bmPid(x)===pid)}
/* reading order inside a chapter, the same for every reader: opening, lesson, decisions (an Audiobook outcome sits with its decision), drills, exercise, labs, quiz, ending */
function bmRank(b){const p=String(b.p||"");const m=/^[so](\d+)/.exec(p);const r=p==="open"?0:p==="lesson"?((!b.co||b.co===COURSE.id)&&lessonFirst(TRACKS.full.list().find(x=>x.num===b.n))?-1:1):p==="lesson2"?1.5:/^b\d/.test(p)?2+parseInt(p.slice(1),10)/100+.002+(+(p.split("_")[1]||0))/1e4:m?2+(+m[1])/100+(p[0]==="o"?.001:0):p[0]==="d"?3+(+p.slice(1)||0)/100:p==="ex"?4:/^p\d/.test(p)?3+parseInt(p.slice(1),10)/100+.005:p==="labs"?5:p==="quiz"?6:p==="end"?7:8;return r}
function bmSort(L){return L.slice().sort((a,b)=>a.n-b.n||bmRank(a)-bmRank(b)||(a.tr==="book")-(b.tr==="book")||(a.t||0)-(b.t||0)||a.c-b.c)}
function bmEdName(ed){return ed==="study"?"Story + lessons":"Story only"}
function bmWhere(b){return b.tr==="book"?`Audiobook, ${bmEdName(b.ed)}, at ${fmtT(b.t)}`:""}
function bmTitle(b){return b.tr==="book"?`“${b.x}”`:b.x}
const BM_ICON=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6.5 3.5h11v17l-5.5-4.2-5.5 4.2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
function bmBtnHTML(id,on,label){return `<button type="button" class="bmbtn" id="${id}" aria-pressed="${on?"true":"false"}" aria-label="${esc(label)}" title="${esc(label)}">${BM_ICON}</button>`}
/* add, remove (with undo) and edit, for the page in front of the reader */
const BM_BYTES=50000; // the server refuses a record over 60000 characters, and a refused write would be lost at the next sign in
const bmFits=B=>JSON.stringify(B).length<=BM_BYTES;
function bmAdd(b){const B=bmGet();if(B.list.some(x=>x.id===b.id))return true;if(B.list.length>=BM_MAX)return false;B.list.push({...b,c:Date.now()});if(!bmFits(B))return false;bmPut(B);return true}
function bmRemove(id,co){const c=bmCourseOf(co),B=bmGet(c),i=B.list.findIndex(x=>x.id===id);if(i<0)return null;const [b]=B.list.splice(i,1);B.gone=B.gone||{};B.gone[b.id]=Date.now();bmPut(B,c);return {b,i,co:c.id}}
function bmRestore(u){if(!u)return;const c=bmCourseOf(u.co),B=bmGet(c);if(!B.list.some(x=>x.id===u.b.id))B.list.splice(Math.min(u.i,B.list.length),0,u.b);if(B.gone)delete B.gone[u.b.id];bmPut(B,c)}
function bmEdit(id,co,patch,now){const c=bmCourseOf(co),B=bmGet(c),b=B.list.find(x=>x.id===id);if(!b)return;
  if("note" in patch){const v=String(patch.note||"").replace(/\s+/g," ").trim().slice(0,BM_NOTE);if(v)b.note=v;else delete b.note}
  if("r" in patch){if(patch.r)b.r=1;else delete b.r}if(!bmFits(B))return false;bmPut(B,c,now);return true}
/* the one line under the Contents row (chapter pages) or under the Audiobook text header: states added, note, removed, full, shown */
function bmRowHTML(st,b){
  if(st==="added")return `<span>Bookmarked.</span> <button type="button" class="linkbtn" data-bm="note">Add a note</button> <span class="prog" aria-hidden="true">·</span> <button type="button" class="linkbtn" data-bm="list">My notes</button>`;
  if(st==="saved")return `<span>Saved.</span> <button type="button" class="linkbtn" data-bm="list">My notes</button>`;
  if(st==="removed")return `<span>Bookmark removed.</span> <button type="button" class="linkbtn" data-bm="undo">Undo</button>`;
  if(st==="full")return `<span>This book has as many bookmarks and notes as it can keep. Delete a few on</span> <button type="button" class="linkbtn" data-bm="list">My notes</button>`;
  if(st==="note")return `<form class="bmform" data-bm="form" novalidate><label class="sr" for="${b.fid}">Note for this bookmark</label><input type="text" id="${b.fid}" class="bminput" maxlength="${BM_NOTE}" placeholder="A one line note (optional)" value="${esc(b.note||"")}" autocomplete="off"><label class="chk prog bmrev"><input type="checkbox" data-bm="rev" ${b.r?"checked":""}> Review this in my study plan</label><span class="bmformbtns"><button class="btn small" type="submit">Save</button><button class="linkbtn" type="button" data-bm="cancel">Cancel</button></span></form>`;
  if(st==="shown"&&b&&b.note)return `<span class="bmnoteline"><span class="prog">Your note:</span> ${esc(b.note)}</span> <button type="button" class="linkbtn" data-bm="note" aria-label="Edit your note">Edit</button>`;
  return ""}
/* one controller for both places: here() describes the bookmark for what is on screen now, btn and row are its elements */
/* one polite live region for short confirmations, so the line under the toggle (which can hold the note form) isn't announced whole */
function bmSay(msg){let el=$("bmlive");if(!el){el=document.createElement("div");el.id="bmlive";el.className="sr";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent="";setTimeout(()=>{el.textContent=msg},50)}
const BM_SAY={added:"Bookmarked.",saved:"Note saved.",removed:"Bookmark removed.",full:"This book can't keep more bookmarks."};
function bmControl(btn,row,here){if(!btn||!row)return;let undo=null,pin=null; // pin: the bookmark the line is about, so Add a note and Undo act on it even after the Audiobook moves on
  const sync=st=>{if(!st)pin=null;const h=pin||here();const b=h&&bmFind(h.id,h.co);btn.setAttribute("aria-pressed",b?"true":"false");
    if(st==="note"&&b){row.innerHTML=bmRowHTML("note",{...b,fid:row.id+"in"});row.hidden=false;row.dataset.st="note";const inp=row.querySelector("input[type=text]");inp.focus();wireForm(b,inp);return}
    const s=st||(b?"shown":"");row.innerHTML=bmRowHTML(s,b);row.hidden=!row.innerHTML;row.dataset.st=s;row.dataset.at=Date.now();if(BM_SAY[s])bmSay(BM_SAY[s]);
    row.querySelectorAll("[data-bm]").forEach(e=>{const a=e.dataset.bm;if(e.tagName!=="BUTTON")return;e.onclick=()=>{
      if(a==="note")sync("note");else if(a==="list"){openNotes()}else if(a==="undo"){bmRestore(undo);undo=null;sync("");bmSay("Bookmark restored.");btn.focus()}}})};
  const wireForm=(b,inp)=>{const f=row.querySelector("form"),rev=row.querySelector("[data-bm=rev]");
    f.onsubmit=e=>{e.preventDefault();sync(bmEdit(b.id,b.co,{note:inp.value,r:rev.checked},true)===false?"full":"saved");btn.focus()};
    row.querySelector("[data-bm=cancel]").onclick=()=>{sync("");btn.focus()};
    f.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();sync("");btn.focus()}})};
  btn.onclick=()=>{const h=here();if(!h)return;pin=h;const b=bmFind(h.id,h.co);
    if(b){undo=bmRemove(h.id,h.co);sync("removed")}else if(bmAdd(h))sync("added");else sync("full")};
  btn._bmsync=sync;sync("")}
/* chapter pages */
function bmChapterHere(){if(TRACK!=="full"||!CH||!S)return null;const st=steps(CH),x=st[Math.min(S.pos,st.length-1)];if(!x)return null;const p=bmPid(x);
  const title=isLesson(x.k)?`${LESSON()}${lessonHalf(CH,x.k)}: ${lessonTitle(CH)}`:x.k==="labs"?"Labs":secLabel(CH,x);
  return {id:`full:${CH.num}:${p}`,co:COURSE.id,tr:"full",n:CH.num,p,x:bmClip(title,90),ct:bmClip(CH.title,60)}}
function bmWireChapter(){const tools=$("page").querySelector(".chhead"),btn=$("bmbtn");if(!tools||!btn)return;
  const row=document.createElement("div");row.className="bmrow";row.id="bmrow";row.hidden=true;tools.after(row);bmControl(btn,row,bmChapterHere)}
/* the Audiobook follow-along: the paragraph being read (or the saved spot when nothing plays), at the paragraph's start time */
function bfPara(){if(!BF.box)return null;const w=BF.words[Math.max(0,BF.cur)];return (w&&w.closest(".bfp"))||BF.box.querySelector(".bfp")}
function bmBookHere(){const ch=bfChapter(),p=bfPara();if(!ch||!p)return null;const t=+(+p.dataset.t||0).toFixed(1);const c=TRACKS.full.list().find(x=>x.num===ch.n);
  return {id:`book:${ch.ed}:${ch.n}:${t}`,co:COURSE.id,tr:"book",n:ch.n,ed:ch.ed,t,p:pidAt(ch.n,ch.ed,t)||"open",x:bmClip(p.textContent,90),ct:bmClip(c?c.title:"",60)}}
function bmWireBook(){if(!BF.el)return;bmControl(BF.el.querySelector("#bfbm"),BF.el.querySelector("#bfbmrow"),bmBookHere)}
function bmBookSync(){const p=bfPara();if(p===BF.bmp)return;const btn=BF.el&&BF.el.querySelector("#bfbm"),row=BF.el&&BF.el.querySelector("#bfbmrow");if(!btn)return;
  // the line just confirmed a tap (Bookmarked, Saved, Removed with its Undo) or holds the note form: leave it, and the toggle, for 10 seconds
  // after the tap (the form until it closes), so the reading moving on doesn't make the bookmark look like it failed
  if(row&&(row.dataset.st==="note"||(["added","saved","removed","full"].includes(row.dataset.st)&&Date.now()-(+row.dataset.at||0)<10000)))return;BF.bmp=p;const h=bmBookHere();btn.setAttribute("aria-pressed",h&&bmFind(h.id,h.co)?"true":"false");
  if(row&&btn._bmsync)btn._bmsync("")} // a new paragraph: the line shows that paragraph's own note, unless a note is being typed
/* go back to a bookmark: the chapter page, or the Audiobook from the saved time */
async function bmJump(b){if(!b)return;if(b.co&&b.co!==COURSE.id){const t=navNext();if(!(await useCourse(b.co,t)))return}
  if(b.tr==="book"){store.set("bookEd."+COURSE.id,b.ed);const B=await bookManifest();await renderBook();top();if(B.full[b.n]&&B.full[b.n][b.ed])bookPlay(b.ed,b.n,Math.max(0.01,b.t||0));return}
  if(!chNums(COURSE).includes(b.n)){await renderNotes();if($("bmstatus"))$("bmstatus").textContent="That chapter isn't in this book anymore.";return}await openChapter("full",b.n);if(TRACK!=="full"||!CH||CH.num!==b.n)return;const p=bmStep(CH,b.p);if(p>=0&&p!==S.pos){S.max=Math.max(S.max||0,p);fullGo(p,true)}}
function bmReviews(){return bmSort(bmGet().list.filter(b=>b.r))}
function bmRail(){const el=$("notescard");if(!el)return;const n=bmTotal();const on=n>0&&TRACK!=="notes"&&!document.querySelector(".rail").hidden;el.hidden=!on;if(!on){el.innerHTML="";return}
  el.innerHTML=`<button type="button" class="linkbtn" id="railnotes">My notes</button> <span class="prog">${n} bookmark${n>1?"s":""}</span>`;$("railnotes").onclick=()=>openNotes()}
function bmLinkHTML(id){const n=bmGet().list.length;if(!n)return "";const r=bmReviews().length;return `<p class="bmlink"><button type="button" class="linkbtn" id="${id}">My notes</button> <span class="prog">${n} bookmark${n>1?"s":""}${r?`, ${r} to review`:""}</span></p>`}
function openNotes(){if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderNotes();top()}
/* My notes */
const BMN={undo:null};
function bmGroups(){const out=[];const cs=[COURSE,...bmCourses().filter(c=>c.id!==COURSE.id)];cs.forEach(c=>{const L=bmSort(bmGet(c).list);if(L.length)out.push({c,L})});return out}
function bmItemHTML(b,k){const w=bmWhere(b),d=new Date(b.c||Date.now()).toLocaleDateString("en-US",{month:"short",day:"numeric"});
  return `<li class="bmitem" data-id="${esc(b.id)}" data-co="${esc(b.co)}"><div class="bmtop"><button type="button" class="linkbtn bmjump" data-bm="jump" id="bmj${k}">${esc(bmTitle(b))}</button><span class="prog">${w?esc(w)+" · ":""}${esc(d)}</span></div>
   <label class="sr" for="bmn${k}">Note for ${esc(b.x)}</label><input type="text" class="bminput" id="bmn${k}" data-bm="note" maxlength="${BM_NOTE}" placeholder="Add a note" value="${esc(b.note||"")}" autocomplete="off">
   <div class="bmacts"><label class="chk prog"><input type="checkbox" data-bm="rev" aria-describedby="bmj${k}" ${b.r?"checked":""}> Review in my study plan</label><button type="button" class="linkbtn bmdel" data-bm="del" aria-label="Delete bookmark: ${esc(b.x)}">Delete</button></div></li>`}
function bmListHTML(){const G=bmGroups();if(!G.length)return `<div class="story"><p>No bookmarks yet. On any chapter page, tap the bookmark at the top of the page. In the Audiobook, tap the one above the text to save the spot you're hearing.</p></div>`;let k=0;
  return G.map(({c,L})=>{const by=new Map();L.forEach(b=>{if(!by.has(b.n))by.set(b.n,[]);by.get(b.n).push(b)});
    return `<section class="bmbook"><h2>${esc(c.full_title||c.title)}${c.full_title&&c.title?` <span class="prog">${esc(c.title)}</span>`:""}</h2>${[...by].map(([n,l])=>`<h3 class="bmch">Chapter ${n}${l[0].ct?": "+esc(l[0].ct):""}</h3><ul class="bmlist">${l.map(b=>bmItemHTML(b,k++)).join("")}</ul>`).join("")}</section>`}).join("")}
function bmExport(kind){const G=bmGroups();if(!G.length)return;const md=kind==="md",day=new Date(),L=[];const q=v=>md?String(v).replace(/[\\`*_[\]#<>|]/g,"\\$&").replace(/^([-+]|\d+\.)(\s)/,"\\$1$2"):String(v);
  L.push(md?"# My notes":"MY NOTES",`Exported ${day.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}`,"");
  G.forEach(({c,L:list})=>{L.push(md?`## ${c.full_title||c.title}${c.full_title&&c.title?` (${c.title})`:""}`:`${(c.full_title||c.title).toUpperCase()}${c.full_title&&c.title?` (${c.title})`:""}`,"");let ch=null;
    list.forEach(b=>{if(b.n!==ch){ch=b.n;L.push(md?`### Chapter ${b.n}${b.ct?": "+b.ct:""}`:`Chapter ${b.n}${b.ct?": "+b.ct:""}`,"")}
      L.push(`${md?"- ":"* "}${q(b.tr==="book"?`${bmWhere(b)}: ${bmTitle(b)}`:b.x)}${b.r?" (review)":""}`);if(b.note)L.push(md?`    - Note: ${q(b.note)}`:`    Note: ${b.note}`)});L.push("")});
  const blob=new Blob([L.join("\n")],{type:md?"text/markdown":"text/plain"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=`halcyon-notes-${day.toISOString().slice(0,10)}.${md?"md":"txt"}`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function renderNotes(){setTimeout(ambSync,0);TRACK="notes";setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;BMN.undo=null;
  $("page").innerHTML=`<div class="kicker">My notes</div><h1>Bookmarks and notes</h1><p class="lead">Pages you bookmarked, in reading order. Tap one to go back to it. Mark one to review and it joins the study plan on your Progress page.</p>
   <div class="bmstatus" id="bmstatus" role="status"></div><div id="bmbody">${bmListHTML()}</div>
   <h2>Export</h2><div class="bar"><button class="btn small" type="button" id="bmexmd">Download as Markdown</button><button class="btn small ghost" type="button" id="bmextxt">Download as text</button></div>`;
  $("bmexmd").onclick=()=>bmExport("md");$("bmextxt").onclick=()=>bmExport("txt");bmNotesWire()}
function bmNotesSync(){const n=bmTotal();["bmexmd","bmextxt"].forEach(id=>{const b=$(id);if(b)b.disabled=!n})}
function bmNotesWire(){const body=$("bmbody");if(!body)return;bmNotesSync();const status=$("bmstatus");
  const itemOf=e=>{const li=e.closest(".bmitem");return li?{li,id:li.dataset.id,co:li.dataset.co}:null};
  body.querySelectorAll("[data-bm=jump]").forEach(e=>e.onclick=()=>{const it=itemOf(e);bmJump(bmFind(it.id,it.co))});
  body.querySelectorAll("[data-bm=note]").forEach(e=>{const it=itemOf(e);let last=e.value;const put=now=>{if(bmEdit(it.id,it.co,{note:e.value},now)===false){e.value=last;status.textContent="This book has as many notes as it can keep. Shorten or delete a few."}else last=e.value};
    e.oninput=()=>put(false);e.onchange=()=>put(true); // saved locally on every keystroke (bmPut debounces the sync and a closing tab sends it)
    e.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();put(true);status.textContent="Note saved."}}});
  body.querySelectorAll("[data-bm=rev]").forEach(e=>e.onchange=()=>{const it=itemOf(e);bmEdit(it.id,it.co,{r:e.checked},true);status.textContent=e.checked?"Added to your study plan.":"Taken off your study plan."});
  body.querySelectorAll("[data-bm=del]").forEach(e=>e.onclick=()=>{const it=itemOf(e),b=bmFind(it.id,it.co);if(!b)return;BMN.undo=bmRemove(it.id,it.co);body.innerHTML=bmListHTML();bmNotesWire();
    status.innerHTML=`<span>Deleted ${esc(b.x.length>40?b.x.slice(0,39)+"…":b.x)}.</span> <button type="button" class="linkbtn" id="bmundo">Undo</button>`;
    $("bmundo").onclick=()=>{const u=BMN.undo;BMN.undo=null;bmRestore(u);body.innerHTML=bmListHTML();bmNotesWire();status.textContent="Bookmark restored.";const li=u&&[...body.querySelectorAll(".bmitem")].find(x=>x.dataset.id===u.b.id&&x.dataset.co===u.co);if(li)li.querySelector("[data-bm=jump]").focus()};$("bmundo").focus()})}
let PR=null;
function practicePool(t){const pool=[];TRACKS.full.list().forEach(c=>c.quiz.forEach((q,i)=>pool.push({...q,src:`Chapter ${c.num} quiz`,pid:`f${c.num}q${i}`,cases:c.cases,passages:c.passages})));mockQuestions().forEach(q=>pool.push({...q,src:"Practice exam bank",pid:"m"+q.id}));return t==="mixed"?pool:pool.filter(q=>q.task===t)}
function startPractice(t,tried){if(!mockIn()&&!tried){mockLoad().then(()=>startPractice(t,true));return} // the bank is half the pool; a set still starts from the chapter quizzes if it can't load
  const pool=practicePool(t);if(!pool.length)return;const seed=Date.now()%9973;const pick=window.HalcyonOrder.perm("pr"+t+seed,pool.length).slice(0,10).map(i=>pool[i]);PR={task:t,qs:pick,v:null};TRACK="practice";renderPractice();top()}
function renderPractice(){setTimeout(navSync,0);
  $("railgame").hidden=true;$("mockcard").hidden=true;const {task,qs,v}=PR;
  $("page").innerHTML=`<div class="kicker">Practice set</div><h1>${task==="mixed"?"Mixed practice":`${task} ${TASKNAMES[task]}`}</h1><p class="prog">${qs.length} questions from the chapter quizzes and the practice exam bank. Results feed your progress map.</p>${xpHTML("aid",{task})}
   <form id="prform" novalidate>${(()=>{const pseen=new Set();return qs.map((x,qi)=>{const qk=x.pid.startsWith("m")?"mq"+x.pid.slice(1):x.pid.replace(/^f(\d+)q(\d+)$/,"q$1_$2"),ord=QT.kind(x)?[]:order(qk,x.opts.length);return `${passageBefore(x.passages,x,qs[qi-1])}${caseBefore(x.cases,x,pseen,x.src)}${figHTML(x.fig)}<fieldset class="qitem"><legend><span class="qn">${qi+1}.</span> ${qLegend(x)}</legend>${QT.kind(x)?qBody(x,"p"+qi,qk,v?v[qi]:-1,!!v):ord.map((oi,pos)=>`<label class="qopt ${v?(oi===x.a?"qright":v[qi]===oi?"qwrong":""):""}"><input type="radio" name="p${qi}" value="${oi}" ${v?"disabled":""} ${v&&v[qi]===oi?"checked":""}><span class="k">${"ABCDE"[pos]}</span> ${optHTML(x.opts[oi])}</label>`).join("")}${v?`<p class="qwhy"><b>${qSaid(x,v[qi])}</b> ${x.why} <span class="tag">${x.task} · ${x.src}</span></p>`:""}</fieldset>`}).join("")})()}${v?"":`<button class="btn" type="submit">Check my answers</button>`}</form>
   ${v?`<div class="callout"><b>${qSum(qs,q=>v[qs.indexOf(q)])} of ${qs.length} correct.</b></div><div class="bar"><button class="btn" id="again" type="button">Another set</button><button class="btn ghost" id="todash" type="button">Back to progress</button></div>`:""}`;
  const f=$("prform");if(f){const its=f.querySelectorAll("fieldset.qitem");qs.forEach((x,qi)=>{if(QT.kind(x))QT.wire(its[qi],x,"p"+qi)})}figMount();
  if(f)f.onsubmit=e=>{e.preventDefault();PR.v=qs.map((x,qi)=>{if(QT.kind(x))return QT.read(f,x,"p"+qi);const c=document.querySelector(`input[name=p${qi}]:checked`);return c?+c.value:-1});
    const P=store.get("c"+(COURSE.base+902),null)||{tasks:{}};qs.forEach((x,qi)=>{if(!qDone(x,PR.v[qi]))return;P.tasks[x.task]=P.tasks[x.task]||[0,0];P.tasks[x.task][1]++;P.tasks[x.task][0]=r1(P.tasks[x.task][0]+qCred(x,PR.v[qi]))});store.set("c"+(COURSE.base+902),P);if(SYNC)SYNC(COURSE.base+902,P);badgeSoon();renderPractice();top()};
  const a=$("again");if(a)a.onclick=()=>startPractice(task);const d=$("todash");if(d)d.onclick=()=>renderDash();
}

/* ===== study log: real study time per day, per course ===== */
/* Stored as one small record per course at base+905, synced like every other progress record. Daily totals only, never raw events:
   {v:1,days:{"2026-10-11":{t:{<device id>:[reading secs, listening secs]},a:["l3","q3","b4","m"]}},at}
   Each device writes only its own seconds, so merging two copies is a per device max (a day studied on two devices adds up).
   Reading counts on a study screen (chapter, mock exam, practice set) while the tab is visible and the reader has touched, typed,
   scrolled or moved the mouse in the last 2 minutes. Listening counts while audio really plays, by the wall clock, checked against how far
   the audio moved (so 1.5x speed or a seek ahead can't add time). A tick never credits more than 15 seconds of reading, a listening span
   that can't be checked is capped at 20 minutes, and a device can't log more than 16 hours in a day. When audio plays, that time is
   listening, never reading too. Activity codes: c story, l lesson, s decisions, d drills, e exercise, q quiz, x labs (each + chapter),
   b + chapter Audiobook, m mock exam, p practice set. */
const LOG={idle:120000,tick:5000,last:Date.now(),act:Date.now(),lm:null,lp:0,heard:false,range:{from:"",to:""},timers:{},pend:{}};
let USERNAME="";
function ALOGKEY(c){return (c||COURSE).base+905}
function devId(){let d=store.get("devid",null);if(!d){d=Math.random().toString(36).slice(2,8);store.set("devid",d)}return d}
function dayKey(t){const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function logGet(c){const L=store.get("c"+ALOGKEY(c),null);return L&&L.days?L:{v:1,days:{}}}
function logSave(L,now){L.at=Date.now();const k=ALOGKEY();let j=JSON.stringify(L);
  if(j.length>50000){Object.keys(L.days).sort().some(d=>{L.days[d].a=[];j=JSON.stringify(L);return j.length<=50000})} // the server takes 60000; drop the oldest activity notes first, never the time
  store.set("c"+k,L);if(!SYNC)return;LOG.pend[k]=JSON.parse(j);obHold(k,LOG.pend[k]); // at most one write every 20 seconds while studying, and right away when the tab hides
  if(now){clearTimeout(LOG.timers[k]);LOG.timers[k]=0;SYNC(k,LOG.pend[k],true)}else if(!LOG.timers[k])LOG.timers[k]=setTimeout(()=>{LOG.timers[k]=0;SYNC(k,LOG.pend[k])},20000)}
function logMerge(a,b){const out={v:1,days:{}},A=(a&&a.days)||{},B=(b&&b.days)||{};
  new Set([...Object.keys(A),...Object.keys(B)]).forEach(k=>{const x=A[k]||{},y=B[k]||{},t={};
    new Set([...Object.keys(x.t||{}),...Object.keys(y.t||{})]).forEach(d=>{const p=(x.t||{})[d]||[0,0],q=(y.t||{})[d]||[0,0];t[d]=[Math.max(p[0],q[0]),Math.max(p[1],q[1])]});
    out.days[k]={t,a:[...new Set([...(x.a||[]),...(y.a||[])])]}});return out}
function logWhat(){if(NAR.page==="book"&&NAR.book&&!NAR.audio.paused)return "b"+NAR.book.n;
  if(TRACK==="ref"&&CH)return "c"+CH.num;
  if(TRACK==="full"&&CH&&S){const L=steps(CH),x=L[Math.min(S.pos||0,L.length-1)];return (({open:"c",end:"c",between:"c",lesson:"l",lesson2:"l",scene:"s",drill:"d",practice:"d",exercise:"e",quiz:"q",labs:"x"})[x.k]||"c")+CH.num}
  if(TRACK==="mock")return hasMock()?"m":null;if(TRACK==="practice"||TRACK==="xp"&&XP.at[0]==="drill")return "p";if(TRACK==="final")return "f";return null}
function logAdd(sec,kind,what){sec=Math.round(sec);if(!(sec>0)||!COURSE)return;const L=logGet(),k=dayKey(Date.now()),D=L.days[k]||(L.days[k]={t:{},a:[]}),id=devId(),T=D.t[id]||(D.t[id]=[0,0]);
  sec=Math.min(sec,16*3600-T[0]-T[1]);if(sec<=0)return;T[kind==="l"?1:0]+=sec;if(what&&!D.a.includes(what)&&D.a.length<40)D.a.push(what);logSave(L);if(kind==="l"&&Date.now()-BDG.heard>60000){BDG.heard=Date.now();badgeSoon()}}
/* listening: settle the span since the last mark, then mark again if the audio is still playing */
function logHear(pos){if(NAR.soft){LOG.lm=null;return} // soft paused: muted, so not listening
  const now=Date.now(),m=LOG.lm;
  if(m){const a=m.a,wall=(now-m.t)/1000,p=pos!=null&&a===NAR.audio?pos:a.currentTime;let s;
    if(a.src===m.src){const dp=p-m.p;s=dp>=0?Math.min(wall,dp/(a.playbackRate||1)+2):Math.min(wall,10)}else s=Math.min(wall,1200);
    if(s>0){logAdd(s,"l",m.what);LOG.heard=true}}
  const a=RCV.on?RCV.audio:NAR.audio;LOG.lm=!a.paused&&!a.ended&&a.src?{a,t:now,p:a.currentTime,src:a.src,what:logWhat()}:null} // whichever is talking: the narration, or a recap (RCV)
function logInit(){ // called once NAR exists (page narration section below)
  NAR.audio.addEventListener("playing",()=>{if(!LOG.lm)logHear()});
  ["pause","ended"].forEach(ev=>NAR.audio.addEventListener(ev,()=>logHear()));
  NAR.audio.addEventListener("seeking",()=>logHear(LOG.lp));
  NAR.audio.addEventListener("timeupdate",()=>{if(!NAR.audio.seeking)LOG.lp=NAR.audio.currentTime})}
function logTick(){const now=Date.now(),dt=Math.min(15,(now-LOG.last)/1000);LOG.last=now;LOG.heard=false;
  if(LOG.lm)logHear();
  if(LOG.heard||LOG.lm||document.hidden||now-LOG.act>LOG.idle)return;const w=logWhat();if(w&&dt>0)logAdd(dt,"r",w)}
setInterval(logTick,LOG.tick);
["pointerdown","pointermove","keydown","wheel","touchstart","scroll"].forEach(ev=>addEventListener(ev,()=>{LOG.act=Date.now()},{passive:true,capture:true}));
function logFlush(){if(LOG.lm)logHear();const L=store.get("c"+ALOGKEY(),null);if(L&&L.days&&SYNC)logSave(L,true)}
document.addEventListener("visibilitychange",()=>{if(document.hidden)logFlush();else{LOG.last=Date.now();LOG.act=Date.now()}});
addEventListener("pagehide",logFlush);
/* reading the log */
function logRows(c,from,to){const L=logGet(c);let run=0;return Object.keys(L.days).sort().filter(d=>(!from||d>=from)&&(!to||d<=to)).map(d=>{const D=L.days[d];let r=0,l=0;Object.values(D.t||{}).forEach(([x,y])=>{r+=x||0;l+=y||0});run+=r+l;return {d,r,l,a:D.a||[],run}}).filter(x=>x.r+x.l>0)}
function logActText(a){const kinds=[["c","story"],["l","lesson"],["s","decisions"],["d","drills"],["e","exercise"],["q","quiz"],["x","labs"]],ch={},book=[],out=[];
  a.forEach(code=>{const m=/^([clsdeqxb])(\d+)$/.exec(code);if(!m)return;if(m[1]==="b"){if(!book.includes(+m[2]))book.push(+m[2])}else(ch[m[2]]=ch[m[2]]||new Set()).add(m[1])});
  Object.keys(ch).map(Number).sort((x,y)=>x-y).forEach(n=>out.push(`Chapter ${n}: ${kinds.filter(([k])=>ch[n].has(k)).map(([,w])=>w).join(", ")}`));
  if(book.length)out.push(`Audiobook, chapter${book.length>1?"s":""} ${book.sort((x,y)=>x-y).join(", ")}`);
  if(a.includes("m"))out.push("Practice exam");if(a.includes("p"))out.push("Practice set");if(a.includes("f"))out.push("Final assessment");return out.join("; ")}
const hrs=s=>(s/3600).toFixed(1),mins=s=>Math.round(s/60);
function logDay(d){const [y,m,x]=d.split("-").map(Number);return new Date(y,m-1,x).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}
function logRangeText(R){if(!R.length)return "No study time logged yet";return R[0].d===R[R.length-1].d?logDay(R[0].d):`${logDay(R[0].d)} to ${logDay(R[R.length-1].d)}`}
function logTableHTML(R){if(!R.length)return `<p class="prog">Nothing logged for these dates yet. Time you spend reading a chapter, taking a quiz or the practice exam, or listening shows up here.</p>`;
  const tot=R[R.length-1].run-(R[0].run-R[0].r-R[0].l);
  return `<div class="tablewrap"><table class="logtable"><tr><th>Date</th><th>Minutes</th><th>What you did</th><th>Total hours</th></tr>${R.map(x=>`<tr><td>${esc(logDay(x.d))}</td><td class="num">${mins(x.r+x.l)}${x.l>=60?` <span class="logl">(${mins(x.l)} listening)</span>`:""}</td><td>${esc(logActText(x.a))}</td><td class="num">${hrs(x.run-(R[0].run-R[0].r-R[0].l))}</td></tr>`).join("")}</table></div><p class="logtotal"><b>Total for these dates: ${hrs(tot)} hours</b> (${mins(tot)} minutes)</p>`}
function logSection(){const {from,to}=LOG.range;const R=logRows(COURSE,from,to);
  return `<h2 id="studylog">Study log</h2><p class="prog">The time you've actually spent on this course, day by day. Reading counts while you're active on a chapter, quiz, practice set or practice exam. Listening counts while the audio plays.</p>
   <div class="logrange"><label for="logfrom">From <input type="date" id="logfrom" value="${esc(from)}"></label><label for="logto">To <input type="date" id="logto" value="${esc(to)}"></label><button class="linkbtn" type="button" id="logall">All time</button></div>
   <div id="logbody">${logTableHTML(R)}</div>
   <div class="bar"><button class="btn small" type="button" id="logcsv" ${R.length?"":"disabled"}>Download study log</button><button class="btn small ghost" type="button" id="logprint" ${R.length?"":"disabled"}>Printable page</button></div>`}
function wireLog(){const f=$("logfrom"),t=$("logto");if(!f)return;const upd=()=>{LOG.range={from:f.value,to:t.value};const R=logRows(COURSE,f.value,t.value);$("logbody").innerHTML=logTableHTML(R);$("logcsv").disabled=$("logprint").disabled=!R.length};
  f.onchange=upd;t.onchange=upd;$("logall").onclick=()=>{f.value="";t.value="";upd()};$("logcsv").onclick=logCSV;$("logprint").onclick=()=>{renderLogPrint();top()}}
function logCSV(){const R=logRows(COURSE,LOG.range.from,LOG.range.to);if(!R.length)return;const base=R[0].run-R[0].r-R[0].l,q=v=>{v=String(v);return /[",\n]/.test(v)?`"${v.replace(/"/g,'""')}"`:v};
  const lines=[["Date","Course","Minutes reading","Minutes listening","Total minutes","What you did","Running total hours"].join(",")];
  R.forEach(x=>lines.push([x.d,COURSE.full_title||COURSE.title,mins(x.r),mins(x.l),mins(x.r+x.l),logActText(x.a),hrs(x.run-base)].map(q).join(",")));
  const blob=new Blob([lines.join("\r\n")+"\r\n"],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`halcyon-study-log-${COURSE.id}-${R[0].d}-to-${R[R.length-1].d}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function renderLogPrint(){setTimeout(ambSync,0);TRACK="logprint";setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;const c=COURSE,R=logRows(c,LOG.range.from,LOG.range.to),tot=R.length?R[R.length-1].run-(R[0].run-R[0].r-R[0].l):0;
  $("page").innerHTML=`<div class="bar noprint mt0"><button class="btn ghost small" type="button" id="logback">Back to progress</button><button class="btn" type="button" id="logdoprint">Print or save as PDF</button></div>
   <div class="logdoc"><h1>Study log</h1><dl class="facts"><dt>Course</dt><dd>${esc(c.full_title||c.title)}</dd><dt>Exam it prepares for</dt><dd>${esc(c.exam||"")}</dd><dt>Provider</dt><dd>Halcyon</dd><dt>Format</dt><dd>Self-paced online course, read and listened to</dd><dt>Name</dt><dd>${USERNAME?esc(USERNAME):`<span class="logblank"></span>`}</dd><dt>Dates</dt><dd>${esc(logRangeText(R))}</dd><dt>Total time</dt><dd>${hrs(tot)} hours (${mins(tot)} minutes)</dd></dl>
   ${logTableHTML(R)}<p class="logfoot">${esc(c.logFoot||"Self-reported study record generated by Halcyon, an independent study course.")}</p></div>`;
  $("logback").onclick=()=>{renderDash();setTimeout(()=>{const e=$("studylog");if(e)e.scrollIntoView()},0)};$("logdoprint").onclick=()=>window.print()}
function openLog(){renderDash();setTimeout(()=>{const e=$("studylog");if(e)e.scrollIntoView({block:"start"})},30)}


/* ===== badges and readiness (Phase 1, 2026-10-13) =====
   badges.js (window.HalcyonBadges) holds the rules and the art; badges/<course>.js holds each book's badges (courses.js badges). Here:
   - courseFacts(): one course's facts from what's already stored (chapters, picks, redos, quizzes, mock history, mastery, final, study log).
   - badgeCheck(): evaluates the open course, adds what's newly earned to the badges record and queues a toast for it. Triggers: save()
     (every chapter step, pick, quiz, redo), a practice exam submit, a practice set, the final assessment, listening time (at most once a
     minute), a course switch, and boot. The first check for a course with no record on this device (and none from the server) is a silent
     backfill: everything already earned is marked back:1 and never toasted.
   - the record: base+908, through store (the test profile keeps its own, frozen pages write nothing) and synced like other progress
     (the server keeps 901 and up as side records, never a place to resume). listenPull merges the server's copy in as a union (HalcyonBadges.merge).
   - toasts: one at a time in #toast (role=status, polite), 6 seconds each, no sound, never in the way of a tap (pointer-events none). They wait
     anywhere in the practice exam flow until it is submitted or left and while Focus mode is on a chapter page, and show on the next screen that isn't. A toast that
     has shown is marked seen in the record, so another device doesn't show it again.
   - the Progress page: the readiness card (replacing the old Readiness card, which was the last timed exam alone) and the shelf: earned
     badges in color, locked ones as an outline with what earns them, hidden ones as a blank shape with a question mark. Pending badges never show. */
const BDG={ready:false,timer:0,heard:0,loading:{},items:{},queue:[],showing:null,put:{}};
function BKEY(c){return (c||COURSE).base+908}
function bdgDefs(c){c=c||COURSE;return c&&(window.HALCYON_BADGES||{})[c.id]||null}
function bdgLoad(c){c=c||COURSE;if(!c||!c.badges||!window.HalcyonBadges)return Promise.resolve(null);const d=bdgDefs(c);if(d)return Promise.resolve(d);
  return BDG.loading[c.id]||(BDG.loading[c.id]=loadScripts([c.badges]).then(()=>bdgDefs(c)))}
function bdgGet(c){const r=store.get("c"+BKEY(c),null);return r&&typeof r==="object"&&r.got&&typeof r.got==="object"?r:null}
function bdgPut(r,c,now){c=c||COURSE;const k=BKEY(c);store.set("c"+k,r);
  if(SYNC){const copy=JSON.parse(JSON.stringify(r));clearTimeout(BDG.put[k]);BDG.put[k]=setTimeout(()=>{delete SPEND[k];SYNC(k,copy)},now?0:800);SPEND[k]=[k,copy]}}
function courseFacts(){const L=TRACKS.full.list(),cur=TRACK==="full"&&CH&&S?CH.num:-1,flags={};
  const chapters=L.map(c=>{const st=c.num===cur?S:load("full",c.num);if(st&&st.flags)Object.assign(flags,st.flags);
    return {n:c.num,title:c.title,done:!!st&&(!!st.doneAt||(st.pos||0)>=steps(c).length-1),picks:(st&&st.picks)||{},ids:c.scenes.map(x=>x.id),
      best:c.scenes.map(x=>x.opts.findIndex(o=>o.best)),rd:(st&&st.rd)||0,quiz:st&&st.quiz?[st.quiz.right,c.quiz.length]:null}});
  const m=mastery(),tasks={};Object.entries(m).forEach(([t,x])=>tasks[t]={got:x.got,max:x.max,n:x.n,d:taskDomain(t)});
  const listen={};Object.entries(logGet().days||{}).forEach(([d,D])=>{let l=0;Object.values((D&&D.t)||{}).forEach(x=>{l+=(x&&x[1])||0});listen[d]=l});
  return {course:COURSE.id,planned:Math.max(COURSE.planned||0,L.length),chapters,flags,exams:mockHistAll().map(a=>({at:a.at,mode:a.mode,right:a.right,total:a.total})),
    final:!!(COURSE.final&&certAttempt()),tasks,doms:DOMS.slice(),weights:COURSE.examWeights||{},hasMock:hasMock(),listen,today:dayKey(Date.now())}}
function badgeSoon(){if(!BDG.ready)return;clearTimeout(BDG.timer);BDG.timer=setTimeout(()=>{badgeCheck().catch(e=>console.error(e))},300)}
function bdgBoot(){BDG.ready=true;badgeSoon()}
async function badgeCheck(){const c=COURSE,HB=window.HalcyonBadges;if(!BDG.ready||!c||!HB||!c.badges)return;
  if(!whole(c))return; // its chapters aren't all in yet: the facts would read as part of a book (wholeArrived checks again)
  const def=await bdgLoad(c);if(!def||COURSE!==c||!TRACKS.full.list().length)return;
  const F=courseFacts(),ev=HB.evaluate(def,F,c.target),now=Date.now();BDG.items[c.id]=ev.items;
  const res=HB.apply(bdgGet(c),ev.got,now),rec=res.rec;let changed=res.changed;
  const snap={ready:ev.ready.value,parts:HB.parts(ev.ready),ch:[F.chapters.filter(x=>x.done).length,F.planned]},was=rec.snap||{};
  if(!HB.same({ready:was.ready,parts:was.parts,ch:was.ch},snap)){rec.snap={...snap,at:now};changed=true} // only a real change is written, so a visit that earns nothing sends nothing
  if(changed){bdgPut(rec,c);if(TRACK==="dash")bdgDashFill()}
  bdgQueue()}
/* the toast queue: badges earned live and not shown on any device yet, for the open course */
function bdgQueue(){const c=COURSE,HB=window.HalcyonBadges;if(!c||!HB)return;const rec=bdgGet(c);
  BDG.queue=HB.unseen(rec,BDG.items[c.id]||[]).filter(id=>id!==BDG.showing).map(id=>({c:c.id,id}));bdgToastNext()}
function bdgHold(){return (TRACK==="mock"&&!(MS&&MS.submitted))||((TRACK==="full"||TRACK==="ref")&&!!STORY())}
function bdgToastNext(){const el=$("toast"),HB=window.HalcyonBadges;if(!el||!HB||BDG.showing||!BDG.queue.length||bdgHold())return;
  {const nb=$("narbar"),r=nb&&!nb.hidden&&document.body.classList.contains("withbar")?nb.getBoundingClientRect():null;el.style.bottom=r&&r.height?`calc(${Math.ceil(window.innerHeight-r.top)+12}px + 0px)`:""} // sit above the player bar whatever its height (it wraps to two rows on a phone)
  const q=BDG.queue.shift(),def=bdgDefs(),it=(BDG.items[q.c]||[]).find(x=>x.id===q.id);if(!def||q.c!==COURSE.id||!it)return bdgToastNext();
  const rec=bdgGet();if(!rec||!rec.got[q.id]||rec.got[q.id].seen)return bdgToastNext();
  rec.got[q.id].seen=1;rec.at=Date.now();bdgPut(rec);BDG.showing=q.id;
  const d=document.createElement("div");d.className="tcard";d.dataset.id=q.id;
  d.innerHTML=`${HB.art(it,def,"got",44)}<span class="ttxt"><span class="tkick">${it.hidden?`Hidden ${esc(def.one)} found`:`New ${esc(def.one)}`}</span><b class="tname">${esc(it.name)}</b><span class="tline">${esc(it.line)}</span></span>`;
  el.appendChild(d);requestAnimationFrame(()=>d.classList.add("on"));
  setTimeout(()=>{d.classList.remove("on");setTimeout(()=>{d.remove();BDG.showing=null;bdgToastNext()},300)},6000)}
/* listenPull: the server's copy (another device) merged in as a union; this copy goes back up if it has something the server's lacks */
function bdgPull(P){const HB=window.HalcyonBadges;if(!HB)return;let mine=false;
  COURSES.filter(c=>c.status==="live").forEach(c=>{const k=BKEY(c),r=P[k];if(!r||!r.got)return;const loc=bdgGet(c),M=HB.merge(loc,r);if(!M)return;
    if(!HB.same(M,loc)){store.set("c"+k,M);if(c===COURSE)mine=true}
    if(!HB.same(M,r)&&!SPEND[k])bdgPut(M,c)});
  if(mine){bdgQueue();if(TRACK==="dash")bdgDashFill()}}
/* the Progress page */
function bdgPct(v){return v==null?"·":v+"%"}
function readyCardHTML(){const HB=window.HalcyonBadges;if(!HB)return "";const def=bdgDefs(),F=courseFacts(),r=HB.readiness(F),t=COURSE.target||75;
  const name=def&&def.readiness?def.readiness.name:"Readiness",explain=def&&def.readiness?def.readiness.explain.replace(/\{target\}/g,t):"";
  const how=r.basis==="exam"?"It blends your last three timed practice exams with how much of the exam you've covered and how often you get it right."
    :r.basis==="study"?"It comes from how much of the exam you've covered and how often you get it right. Until you take a timed practice exam, it tops out at 80."
    :"It comes from how much of the exam you've covered and how often you get it right.";
  const v=r.value,fill=v==null?0:v;
  return `<section class="card readycard" id="readycard" aria-labelledby="readyh"><div class="rdtop"><h2 id="readyh">${esc(name)}</h2><span class="rdval${v==null?" none":""}" id="rdval">${v==null?"Not enough yet":v}</span></div>
   <div class="rdbar" role="img" aria-label="${esc(name)} ${v==null?"not enough yet":v+" of 100"}, target ${t}"><span style="width:${fill}%"></span><i style="left:${t}%"></i></div>
   <p class="rdtarget"><b>Target ${t}.</b> ${esc(explain)}</p>
   ${v==null?`<p class="rdhow">Answer at least 15 decisions and questions, or take a timed practice exam, and this fills in. You've answered ${r.items} so far.</p>`:`<p class="rdhow">${esc(how)}</p>`}
   <dl class="rdparts">${F.hasMock?`<div><dt>Timed practice exams</dt><dd>${r.timed?bdgPct(Math.round(r.X*100)):"none yet"}</dd></div>`:""}<div><dt>Tasks covered</dt><dd>${bdgPct(Math.round(r.K*100))}</dd></div><div><dt>Accuracy</dt><dd>${r.items?bdgPct(Math.round(r.A*100)):"·"}</dd></div></dl>
   <p class="rdfoot">A study meter built from your own answers in this course. It doesn't predict your exam score.</p></section>`}
function shelfHTML(){const HB=window.HalcyonBadges,def=bdgDefs();if(!HB||!def)return `<div id="shelf"></div>`;
  const F=courseFacts(),items=HB.expand(def,F),rec=bdgGet()||{got:{}},got=rec.got,day=t=>new Date(t).toLocaleDateString("en-US",{month:"short",day:"numeric"});
  const ctx={planned:F.planned,hasMock:F.hasMock,mockOne:COURSE.mockOneLabel,meter:def.readiness&&def.readiness.name,target:COURSE.target||75};
  const tile=it=>{const g=got[it.id],k=HB.kind(it),n=it.rule&&it.rule.ch;
    if(g){const many=g.ch&&g.ch.length>1?` · ${g.ch.length} chapters`:"";
      return `<li class="bdg got${k==="hidden"?" hid":""}" data-badge="${esc(it.id)}">${HB.art(it,def,"got",56)}<span class="btxt"><b class="bname">${esc(it.name)}</b><span class="bline">${esc(it.line)}</span><span class="bdate">${k==="hidden"?"Hidden · ":""}Earned ${esc(day(g.at))}${many}</span></span></li>`}
    if(k==="hidden")return `<li class="bdg hidden" data-badge="hidden">${HB.art(it,def,"hidden",56)}<span class="btxt"><b class="bname">Hidden</b><span class="bline">It shows up when you earn it.</span></span></li>`;
    if(k==="chapter")return `<li class="bdg locked chl" data-badge="${esc(it.id)}" title="${esc(HB.need(it,ctx))}">${HB.art(it,def,"locked",40)}<span class="sr"><b class="bname">Chapter ${n}</b>, locked. ${esc(HB.need(it,ctx))}</span></li>`; // a locked chapter badge: its frame and number only
    return `<li class="bdg locked" data-badge="${esc(it.id)}">${HB.art(it,def,"locked",56)}<span class="btxt"><b class="bname">${esc(it.name)}</b><span class="bline">${esc(HB.need(it,ctx))}</span></span></li>`};
  const grp=(h,L)=>L.length?`<h3 class="shsub">${h}</h3><ul class="shgrid">${L.map(tile).join("")}</ul>`:"";
  const chs=items.filter(it=>HB.kind(it)==="chapter"),chOn=chs.filter(it=>got[it.id]),chOff=chs.filter(it=>!got[it.id]);
  const chGrp=chs.length?`<h3 class="shsub">Chapters</h3>${chOn.length?`<ul class="shgrid">${chOn.map(tile).join("")}</ul>`:""}${chOff.length?`<ul class="shchips" aria-label="Chapters still to earn">${chOff.map(tile).join("")}</ul>`:""}`:"";
  const earned=items.filter(it=>got[it.id]).length;
  return `<section class="shelf" id="shelf" aria-labelledby="shelfh"><h2 id="shelfh">${esc(def.shelf)} <span class="prog">${earned} of ${items.length}</span></h2>
   ${chGrp}${grp("Milestones",items.filter(it=>HB.kind(it)==="milestone"))}${grp("Hidden",items.filter(it=>HB.kind(it)==="hidden"))}</section>`}
function bdgDashFill(){if(TRACK!=="dash")return;const a=$("readycard"),b=$("shelf");if(a)a.outerHTML=readyCardHTML();if(b)b.outerHTML=shelfHTML()}
function bdgDashLater(){if(bdgDefs())return;const c=COURSE;bdgLoad(c).then(d=>{if(d&&COURSE===c&&TRACK==="dash")bdgDashFill()}).catch(()=>{})} // offline first visit: the shelf just stays empty

/* ===== the player's profile (#me, Phase 2 of badges and profiles, 2026-10-14) =====
   Private: only the player and the site admin see it. No public URL, no share links, no leaderboard.
   - The header is the player's in-world ID card (badges/<course>.js idCard) for the book with the most progress (share of its chapters
     finished, then badges earned, then the last one played), or for the book whose card they picked.
   - The picture is that card's photo slot: their initials, or a main cast portrait (someone met in chapter 1 of a book they've started,
     so nothing spoils). Picking another book's ID card makes that card the header. No photo uploads.
   - Online in the real profile, the name (users.name) and the picture (user_profiles.avatar) live on the server: GET and POST /api/me
     (lib/me.js). On localhost and in the test profile they stay on this device in store "me" ({name, avatar}), which the test profile
     keeps apart; api() refuses any write to /api/me from the test profile.
   - Stats come from every book's study log (905: hours read and listened, the listening streak, a day counts at 10 minutes of audio across
     books) and badges record (908). Readiness is live for the open book and the record's snapshot ("as of" its date) for the others. */
const ME={srv:null,asked:false,pick:false,edit:false,err:"",busy:false,reset:false};
const ME_SERVER=()=>ONLINE&&!TESTP;
function meLocal(){const m=store.get("me",null);return m&&typeof m==="object"?m:{}}
function meName(){return (ME_SERVER()?(ME.srv&&ME.srv.name):meLocal().name)||USERNAME||""}
function meAvatar(){const a=ME_SERVER()?(ME.srv&&ME.srv.avatar):meLocal().avatar;return a&&typeof a==="object"&&(a.kind==="card"||a.kind==="cast")&&courseById(a.course)&&!courseById(a.course).retired?a:null} // a picture from a retired book reads as none picked; the choice stays saved
function meNav(){const b=$("unm"),n=meName();if(b)b.textContent=n||"Profile";const u=$("username");if(u)u.toggleAttribute("data-named",!!n)} // the dock shows "Profile" under the icon; the name stays the button's text (frame.js, UX step 3)
// the same rule as lib/me.js cleanName: control characters out, invisible format characters dropped, spaces folded, 1 to 60 characters
function meCleanName(v){const n=String(v||"").replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu," ").replace(/\p{Cf}/gu,"").replace(/\s+/g," ").trim();
  if(!n)return {error:"Type a name."};if([...n].length>60)return {error:"Keep it to 60 characters or fewer."};return {name:n}}
function meStarted(c){if(libStarted(c))return true;const r=bdgGet(c);if(r&&Object.keys(r.got).length)return true;return logRows(c).length>0}
function meLoad(c){const jobs=[bdgLoad(c).catch(()=>null)];
  if(!whole(c))jobs.push(bookWhole(c));
  return Promise.all(jobs)}
/* a started book with no badges record at all was read before it had badges (12/29). badgeCheck only looks at the open book, so the profile said "0 of 30" until the reader went back to it. What they've
   earned is worked out here the same way, and goes in as the first check does: all of it a backfill (back:1), so nothing ever toasts for it */
function meBadges(c){const HB=window.HalcyonBadges,def=bdgDefs(c);if(!HB||!def||!whole(c)||bdgGet(c))return;const was=COURSE;
  try{withCourse(c,()=>{courseMeta(c);if(!TRACKS.full.list().length)return;const F=courseFacts(),ev=HB.evaluate(def,F,c.target),now=Date.now(),{rec}=HB.apply(null,ev.got,now);
    rec.snap={ready:ev.ready.value,parts:HB.parts(ev.ready),ch:[F.chapters.filter(x=>x.done).length,F.planned],at:now};bdgPut(rec,c)})}catch(e){console.error(e)}finally{courseMeta(was)}}
/* one started book: chapters finished, readiness, badges earned, time spent */
function meBook(c,cur){const HB=window.HalcyonBadges,rec=bdgGet(c),got=(rec&&rec.got)||{},def=bdgDefs(c);
  return withCourse(c,()=>{const L=whole(c)?TRACKS.full.list():[],planned=Math.max(c.planned||0,L.length); // part of a book counts as none: the snapshot below stands in
    let done=L.filter(ch=>{const st=load("full",ch.num);return !!st&&(!!st.doneAt||(st.pos||0)>=steps(ch).length-1)}).length;
    if(!L.length&&rec&&rec.snap&&Array.isArray(rec.snap.ch))done=rec.snap.ch[0]||0; // its chapters didn't load (offline): the last snapshot
    const items=def&&HB?HB.expand(def,{planned,chapters:L.map(ch=>({n:ch.num,title:ch.title}))}):[];
    const earned=items.filter(it=>got[it.id]).sort((a,b)=>(got[b.id].at||0)-(got[a.id].at||0));
    let ready=null,asOf=null;
    if(c===cur&&def&&HB&&L.length)ready=HB.readiness(courseFacts()).value;else if(rec&&rec.snap){ready=rec.snap.ready??null;asOf=rec.snap.at||null}
    let read=0,listen=0;logRows(c).forEach(x=>{read+=x.r;listen+=x.l});
    return {c,def,planned,done,pct:planned?done/planned:0,items,earned,got,ready,asOf,read,listen,last:(libget().last[c.id]||{}).at||0,since:rec&&rec.since}})}
/* main cast for the picture picker: people met in chapter 1 who have a portrait, at most 6 a book */
function meCast(c){const d=c.id==="pmp"?window.HALCYON_CAST:((window.HALCYON_DATA||{})[c.id]||{}).cast,seen=new Set();
  return (Array.isArray(d)?d:[]).filter(x=>x&&x.firstChapter===1&&/^[a-z][a-z0-9_-]{0,39}$/.test(x.id)&&!seen.has(x.id)&&seen.add(x.id)&&withCourse(c,()=>!!imgOf("cast/"+x.id))).slice(0,6)}
/* the ID card's badge number: the book and the account's opaque id (acct, from /api/auth), the same on every load and every device.
   It used to come from the badges record's start date, which doesn't exist until the first badge check has run and can move when
   another device's copy merges in, so the number changed between loads (UX step 4 fix). No account (localhost): one fixed number per book. */
function meNoSeed(){const m=meMark();return (m&&m.acct)||TAB_ACCT||"halcyon"}
function meHash(s){let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.codePointAt(0),16777619)>>>0;return h}
function meInitials(n){return String(n||"").split(/\s+/).filter(Boolean).map(w=>[...w][0]).slice(0,2).join("").toUpperCase()}
function mePhoto(av,name){let img="";if(av&&av.kind==="cast"){const c=courseById(av.course);if(c&&/^[a-z][a-z0-9_-]{0,39}$/.test(av.id))img=withCourse(c,()=>imgTag("cast/"+av.id,'alt="" class="idimg"',"this.remove()"))}
  const ini=meInitials(name);return `<span class="idphoto">${ini?`<span class="idini">${esc(ini)}</span>`:`<svg class="idsil" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4.2"/><path d="M3.5 22c1-5 4.4-7.5 8.5-7.5s7.5 2.5 8.5 7.5z"/></svg>`}${img}</span>`}
const ME_LOGO={
  heist:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 21.5V3.2L17 1.5l4.5 1.7v18.3z" fill="currentColor" stroke="none"/><path d="M2.5 21.5V9.5h7v12M1 21.5h22"/><path d="M5 12.5h2M5 15.5h2M5 18.5h2" opacity=".55"/></svg>',
  salvage:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14.5l15.5-6 2.5 4.5c-2 4-6 6-10.5 6-3 0-5.5-1.5-7.5-4.5z" fill="currentColor" stroke="none"/><path d="M10 11.5L7.5 4.5M1.5 21c1.8 0 1.8-1.2 3.5-1.2S6.8 21 8.5 21s1.8-1.2 3.5-1.2 1.8 1.2 3.5 1.2 1.8-1.2 3.5-1.2 1.8 1.2 3.5 1.2"/></svg>',
  pmp:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 22V2.5" stroke-width="1.8"/><path d="M4.6 4.2l15.4 2.6v5.4L4.6 14.8z" fill="currentColor" fill-opacity=".18"/><path d="M9.6 5.1v8.8M14.6 6v7.1"/></svg>',
  cisa:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l8.4 3v6.4c0 5.4-3.6 9.3-8.4 11-4.8-1.7-8.4-5.6-8.4-11V4.8z"/><path d="M8 7.5l4 9 4-9" stroke-width="1.6"/><path d="M5.6 6.4h12.8" opacity=".55"/></svg>',
  pilot:'<svg class="idlogo" viewBox="0 0 48 24" aria-hidden="true"><circle cx="24" cy="11" r="3.6"/><path d="M20 10H3M28 10h17M6 13.5h14M28 13.5h14M10 17h11M27 17h11"/><path d="M24 14.6v6"/></svg>',
  cphims:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 19.5l6.5-10 4 5.5 3.2-4.2 7.3 8.7z" fill="currentColor" stroke="none"/><path d="M8 9.5l1.6 2.4M15.2 10.8l1.4 1.7" stroke="#ffffff" stroke-width="1.2" opacity=".85"/></svg>',
  asep:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10.5" ry="4.2" transform="rotate(-24 12 12)"/><circle cx="20.6" cy="8.2" r="1.3" fill="currentColor"/></svg>',
  gh300:'<svg class="idlogo" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.2 6.8 6.8 2.7-6.8 2.7L12 21.5l-2.2-6.8L3 12l6.8-2.7z" fill="currentColor" stroke="none"/></svg>'};
/* the ID card itself. Drawn in HTML so the name is real text; sized in container units (cqw), so the same card works as the header, at
   390 and 1280, and as a picker thumbnail. Each card keeps its own colors in dark mode too (it's an object, like the badge art). */
function meCardHTML(b,name,av,thumb){const c=b.c,id=c.id,nm=name?esc(name):`<span class="idblank">Your name</span>`,ph=mePhoto(av,name),no=meHash(id+"|"+meNoSeed());
  const slots=(n,on,cls)=>`<span class="${cls}" aria-hidden="true">${Array.from({length:Math.max(0,n)},(_,i)=>`<i${i<on?' class="on"':""}></i>`).join("")}</span>`;
  const chGot=b.items.filter(it=>it.rule&&it.rule.type==="chapter"&&b.got[it.id]).length,t=c.full_title||c.title,card=(b.def&&b.def.idCard)||{};
  let inner="";
  if(id==="pmp")inner=`<div class="idtop">${ME_LOGO.pmp}<span>Tallgrass Aerospace</span><span class="iddot"></span><span>Ares Relief Authority</span></div>
    <div class="idmain">${ph}<div class="idtxt"><span class="idprog">Halcyon Program</span><b class="idname">${nm}</b><span class="idrole">Program Team</span><span class="idno">Badge HX ${String(no%9000+1000)}</span></div></div>
    <div class="idfoot"><span class="idcount">Logs from Ares: ${b.done}</span>${slots(b.planned,chGot,"idslots")}</div>`;
  else if(id==="cisa")inner=`<div class="idtop">${ME_LOGO.cisa}<span class="idorg">Vellacott</span>${av&&av.kind==="cast"?ph:""}</div>
    <div class="idmain"><div class="idtxt"><b class="idname">${nm}</b><span class="idrole">Claims Investigator</span></div></div>
    <div class="idfoot"><span class="idaddr"><span>One Lime Street, London</span><span>Wazee Street, Denver</span></span>${slots(b.planned,b.done,"idticks")}</div>`;
  else if(id==="pilot")inner=`<div class="idtop"><span class="idfoil">Pilot Logbook</span>${ME_LOGO.pilot}</div>
    <div class="idmain">${av&&av.kind==="cast"?ph:""}<div class="idplate"><span class="idlbl">Name</span><b class="idname">${nm}</b><span class="idrule"></span>
     <span class="idrow"><span><span class="idlbl">First entry</span> <b>N4791E</b></span><span><span class="idlbl">Total time</span> <b>${hrs(b.listen)}</b></span></span></div></div>
    <div class="idfoot"><span class="idlbl">Remarks</span><span class="idremark"></span></div>`;
  else if(id==="salvage")inner=`<div class="idtop">${ME_LOGO.salvage}<span>The Halcyon Salvage</span></div>
    <div class="idmain">${ph}<div class="idtxt"><b class="idname">${nm}</b><span class="idrole">Salvage Crew</span><span class="idno">Hull pass ${String(no%900+100)}</span></div></div>
    <div class="idfoot"><span class="idcount">Tide book: ${b.done} of ${b.planned}</span>${slots(b.planned,chGot,"idslots")}</div>`;
  else if(id==="cphims")inner=`<div class="idtop">${ME_LOGO.cphims}<span>Highline Health Exchange</span></div>
    <div class="idmain">${ph}<div class="idtxt"><b class="idname">${nm}</b><span class="idrole">Identity Team</span><span class="idno">ID ${String(no%900000+100000)}</span></div></div>
    <div class="idfoot"><span class="idbuddy">HIE</span><span class="idbtxt"><span>${esc((b.def&&b.def.readiness&&b.def.readiness.name)||"Survey ready")}</span><b>${b.ready==null?"Not yet":b.ready}</b></span></div>`;
  else if(id==="asep")inner=`<div class="idtop">${ME_LOGO.asep}<span>Front Range Orbital</span></div>
    <div class="idmain">${ph}<div class="idtxt"><b class="idname">${nm}</b><span class="idrole">Systems Engineer</span><span class="idno">Traveler stamps: ${chGot}</span></div></div>
    <div class="idfoot"><span class="idhb">High bay access</span></div><span class="idqa" aria-hidden="true"><span>QA</span><b>${String(no%900+100)}</b></span>`;
  else if(id==="heist")inner=`<div class="idtop">${ME_LOGO.heist}<span>The Solitaire</span></div>
    <div class="idmain">${ph}<div class="idtxt"><b class="idname">${nm}</b><span class="idrole">On the crew</span><span class="idno">Guest ${String(no%900+100)}</span></div></div>
    <div class="idfoot"><span class="idcount">Napkins: ${b.done} of ${b.planned}</span>${slots(b.planned,chGot,"idslots")}</div>`;
  else inner=`<div class="idtop">${ME_LOGO.gh300}<span class="idorg">Halcyon</span></div>
    <div class="idmain">${ph}<div class="idtxt"><b class="idname">${nm}</b><span class="idrole">Rollout Lead</span></div></div>
    <div class="idfoot"><span class="idcount">Good catch cards</span></div><span class="idclip" aria-hidden="true"><b>${b.earned.length}</b><span>${b.earned.length===1?"card":"cards"}</span></span>`;
  return `<div class="idwrap"${thumb?' aria-hidden="true"':` role="group" aria-label="${esc((card.title||"ID card")+", "+t)}"`}><div class="idcard id-${id}">${inner}</div></div>`}
function meStatsHTML(books){const HB=window.HalcyonBadges,listen={};let read=0,heard=0,first="";
  COURSES.filter(c=>c.status==="live").forEach(c=>Object.entries(logGet(c).days||{}).forEach(([d,D])=>{let r=0,l=0;Object.values((D&&D.t)||{}).forEach(x=>{r+=(x&&x[0])||0;l+=(x&&x[1])||0});
    if(r+l>0&&(!first||d<first))first=d;listen[d]=(listen[d]||0)+l;read+=r;heard+=l}));
  const st=HB?HB.streak(listen,dayKey(Date.now())):{current:0,best:0},days=n=>`${n} day${n===1?"":"s"}`;
  const joined=ME.srv&&ME.srv.joined?["Joined",new Date(ME.srv.joined).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})]:first?["Studying since",logDay(first)]:null;
  return `<dl class="mestats">${joined?`<div><dt>${joined[0]}</dt><dd class="medate">${esc(joined[1])}</dd></div>`:""}
   <div><dt>Listening streak</dt><dd>${days(st.current)}</dd><dd class="msub">Best ${days(st.best)}</dd></div>
   <div><dt>Hours listened</dt><dd>${hrs(heard)}</dd></div><div><dt>Hours read</dt><dd>${hrs(read)}</dd></div></dl>
   <p class="medim mehint">A listening day is 10 minutes or more of audio, every book added up.</p>`}
function meBookHTML(b){const HB=window.HalcyonBadges,c=b.c,def=b.def,t=c.full_title||c.title,day=x=>new Date(x).toLocaleDateString("en-US",{month:"short",day:"numeric"});
  const meter=(def&&def.readiness&&def.readiness.name)||"Readiness";
  return `<article class="mbook" data-book="${esc(c.id)}"><div class="mbhead"><span class="prog">${esc(c.exam||"")}</span><h3>${esc(t)}</h3></div>
   <div class="mbrow"><span>Chapters done</span><span class="num">${b.done} of ${b.planned}</span></div>${bpBarHTML({pct:b.pct*100},"thin",true)}
   <div class="mbrow"><span>${esc(meter)}</span><span class="num">${b.ready==null?"Not enough yet":`${b.ready} <span class="msub">target ${c.target||75}</span>`}</span></div>
   ${b.asOf?`<p class="mbasof">Last updated ${esc(day(b.asOf))}</p>`:""}
   ${def&&HB?`<div class="mbshelf"><div class="mbrow"><span>${esc(def.shelf)}</span><span class="num">${b.earned.length} of ${b.items.length}</span></div>
    ${b.earned.length?`<ul class="mbmini">${b.earned.slice(0,6).map(it=>`<li title="${esc(it.name)}">${HB.art(it,def,"got",40)}<span class="sr">${esc(it.name)}</span></li>`).join("")}</ul>`:`<p class="medim mbnone">None yet. Finish a chapter for your first.</p>`}
    <button class="linkbtn" type="button" data-seeall="${esc(c.id)}">See all<span class="sr"> ${esc(def.shelf.toLowerCase())} in ${esc(t)}</span></button></div>`:""}</article>`}
function mePickHTML(books,name,av){const opt=(key,on,body,label)=>`<button class="pkopt" type="button" data-av="${esc(key)}" aria-pressed="${on}"${label?` aria-label="${esc(label)}"`:""}>${body}</button>`;
  const auto=!av,lead=books[0];
  const cards=books.map(b=>opt("card:"+b.c.id,!!av&&av.kind==="card"&&av.course===b.c.id,`<span class="pkthumb">${meCardHTML(b,name,null,true)}</span><span class="pkname">${esc((b.def&&b.def.idCard&&b.def.idCard.title)||"ID card")}</span><span class="medim">${esc(b.c.full_title||b.c.title)}</span>`)).join("");
  const casts=books.map(b=>{const L=meCast(b.c);if(!L.length)return "";return `<div class="pkbook"><span class="medim">${esc(b.c.full_title||b.c.title)}</span><div class="pkfaces">${L.map(x=>opt(`cast:${b.c.id}:${x.id}`,!!av&&av.kind==="cast"&&av.course===b.c.id&&av.id===x.id,`${withCourse(b.c,()=>avatar(x,64))}<span class="pkname">${esc(x.name.split(" ")[0])}</span>`,x.name)).join("")}</div></div>`}).join("");
  return `<section class="mepick" id="mepick" aria-labelledby="mepickh"><h2 id="mepickh">Your picture</h2>
   <p class="medim">Pick the ID card from any book you've started, or someone from its main cast. Nobody from later chapters shows up here.</p>
   <h3 class="shsub">ID cards</h3><div class="pkcards">${opt("auto",auto,`<span class="pkname">The book you're furthest in</span><span class="medim">${lead?esc(((lead.def&&lead.def.idCard&&lead.def.idCard.title)||"ID card")+" for now. It changes as you go."):"It changes as you go."}</span>`)}${cards}</div>
   ${casts?`<h3 class="shsub">Main cast</h3>${casts}`:""}
   <p class="meerr" id="mepickerr" role="alert">${esc(ME.pick&&ME.err||"")}</p>
   <div class="bar"><button class="btn small" type="button" id="mepickdone">Done</button></div></section>`}
async function meSave(patch){if(ME.busy)return false;ME.err="";
  if(!ME_SERVER()){const m={...meLocal(),...patch};if(m.avatar===null)delete m.avatar;store.set("me",m);meNav();return true}
  ME.busy=true;let r;try{r=await api("/api/me",{method:"POST",body:JSON.stringify(patch)})}catch(e){r={ok:false}}ME.busy=false;
  if(!r.ok||!r.me){ME.err=r.error||"That didn't save. Give it a minute and try again.";return false}
  ME.srv=r.me;USERNAME=r.me.name||USERNAME;meNav();return true}
async function renderMe(){setTimeout(ambSync,0);TRACK="me";CH=null;$("railgame").hidden=true;$("mockcard").hidden=true;setTimeout(navSync,0);
  const cur=COURSE,started=SHELF().filter(meStarted);
  if(!$("mepage"))$("page").innerHTML=`<div id="mepage"><div class="kicker">Profile</div><h1>${esc(meName()||"Your profile")}</h1><p class="medim">Loading your books.</p></div>`;
  const ask=ONLINE&&!ME.asked?(ME.asked=true,api("/api/me").then(r=>{if(r&&r.ok&&r.me)ME.srv=r.me}).catch(()=>{})):null;
  await Promise.all([...(started.length?started.map(meLoad):[bdgLoad(HOMEBOOK).catch(()=>null)]),ask]);
  if(TRACK!=="me")return;
  started.forEach(meBadges);
  const books=started.map(c=>meBook(c,cur)).sort((a,b)=>(b.pct-a.pct)||(b.earned.length-a.earned.length)||(b.last-a.last));
  const name=meName(),av=meAvatar(),pickB=av&&av.kind==="card"&&books.find(b=>b.c.id===av.course),head=pickB||books[0]||meBook(HOMEBOOK,cur);
  const t=head.c.full_title||head.c.title,card=(head.def&&head.def.idCard)||{};
  $("page").innerHTML=`<div id="mepage"><div class="mehead"><div class="mecard">${meCardHTML(head,name,av)}<p class="mecap">${esc(card.title||"ID card")}, ${esc(t)}${pickB?"":books.length>1?". The book you're furthest in.":""}</p></div>
   <div class="metxt"><div class="kicker">Profile</div>
    ${ME.edit?`<form class="meform" id="meform" novalidate><label for="mename">Your name</label><div class="merow"><input id="mename" maxlength="60" autocomplete="name" value="${esc(name)}" aria-describedby="menote meerr"><button class="btn small" type="submit">Save</button><button class="btn small ghost" type="button" id="mecancel">Cancel</button></div>
      <p class="meerr" id="meerr" role="alert">${esc(ME.err)}</p><p class="medim" id="menote">It goes on every ID card here${ME_SERVER()?" and on your account":""}.</p></form>`
     :`<h1 class="mename">${esc(name||"Your profile")}</h1><div class="meacts"><button class="btn small ghost" type="button" id="meedit">${name?"Edit name":"Add your name"}</button><button class="btn small ghost" type="button" id="mepickbtn" aria-expanded="${ME.pick}" aria-controls="mepick">Change picture</button><button class="btn small ghost" type="button" id="mesettings" aria-haspopup="dialog" aria-controls="setsheet">Settings</button></div>`}
    <p class="mepriv"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>Only you and the site admin can see this page.</p></div></div>
   ${ME.pick?mePickHTML(books,name,av):""}
   ${meStatsHTML(books)}
   <section class="mebooks" aria-labelledby="mebooksh"><h2 id="mebooksh">Your books</h2>${books.length?`<div class="mbgrid">${books.map(meBookHTML).join("")}</div>`:`<p class="medim">You haven't started a book yet. <button class="linkbtn" type="button" id="melib">Open the Library</button></p>`}</section>
   ${TESTP?"":meResetHTML()}</div>`;
  const P=$("page"),again=()=>renderMe();
  if($("meedit"))$("meedit").onclick=()=>{ME.edit=true;ME.pick=false;ME.err="";again().then(()=>{const i=$("mename");if(i){i.focus();i.select()}})};
  if($("mepickbtn"))$("mepickbtn").onclick=()=>{ME.pick=!ME.pick;ME.err="";again().then(()=>{const s=$("mepick");if(s)s.scrollIntoView({block:"nearest"})})};
  const f=$("meform");if(f){const close=()=>{ME.edit=false;ME.err="";again().then(()=>{const b=$("meedit");if(b)b.focus()})};
    f.onsubmit=async e=>{e.preventDefault();const v=meCleanName($("mename").value);if(v.error){$("meerr").textContent=v.error;$("mename").focus();return}
      if(await meSave({name:v.name}))close();else $("meerr").textContent=ME.err};
    $("mecancel").onclick=close;f.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault();close()}}}
  P.querySelectorAll("#mepick [data-av]").forEach(b=>b.onclick=async()=>{const k=b.dataset.av.split(":"),a=k[0]==="auto"?null:k[0]==="card"?{kind:"card",course:k[1]}:{kind:"cast",course:k[1],id:k[2]};
    const ok=await meSave({avatar:a});await again();if(!ok){const e=$("mepickerr");if(e)e.textContent=ME.err}const n=document.querySelector(`#mepick [data-av="${CSS.escape(b.dataset.av)}"]`);if(n)n.focus()});
  if($("mepickdone"))$("mepickdone").onclick=()=>{ME.pick=false;ME.err="";again().then(()=>{const b=$("mepickbtn");if(b)b.focus()})};
  P.querySelectorAll("[data-seeall]").forEach(b=>b.onclick=async()=>{if(!(await useCourse(b.dataset.seeall)))return;renderDash();setTimeout(()=>{const e=$("shelf");if(e)e.scrollIntoView({block:"start"})},40)});
  if($("melib"))$("melib").onclick=()=>{renderLibrary();top()};
  meResetWire()}
/* ===== Start over (2026-12-20): erase all of this player's progress in every book =====
   A two step control at the foot of #me: the button opens an in page form, and only typing START there erases anything (no browser
   dialogs). Online it asks the server first (DELETE /api/progress?confirm=start-over, lib/progress.js), which clears this account's rows
   and leaves a reset mark at 99992; only once that says ok does this device clear its own progress keys and its outbox, so nothing old goes
   back up. Then the page reloads to the Library and says so. Other devices see the newer mark at their next sign in check or sync and drop
   what they held (resetNewer). On localhost (no account) it clears this device only. Hidden in the test profile, which has its own reset. */
function meResetHTML(){return `<section class="mereset" id="mereset" aria-labelledby="meresetH"><h2 id="meresetH">Start over</h2>
   <p class="medim">This erases your chapters, quiz and exam scores, badges, bookmarks, listening spots and study time in every book${ME_SERVER()?", on this device and on your account":" on this device"}. Your name, picture and settings stay. You can't undo it.</p>
   ${ME.reset?`<form class="meform meresetform" id="meresetform" novalidate><label for="meresetword">Type START to erase all your progress</label><div class="merow"><input id="meresetword" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="meseterr"><button class="btn small danger" type="submit" id="meresetgo">Erase everything</button><button class="btn small ghost" type="button" id="meresetno">Cancel</button></div><p class="meerr" id="meseterr" role="alert"></p></form>`
    :`<button class="btn small ghost danger" type="button" id="meresetbtn">Start over: erase all my progress in every book</button>`}</section>`}
function meResetWire(){const b=$("meresetbtn"),f=$("meresetform"),again=focus=>renderMe().then(()=>{const e=$(focus);if(e)e.focus()});
  if(b)b.onclick=()=>{ME.reset=true;ME.edit=false;ME.pick=false;again("meresetword")};
  if(f){const no=()=>{ME.reset=false;again("meresetbtn")};$("meresetno").onclick=no;f.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault();no()}};
    f.onsubmit=e=>{e.preventDefault();if($("meresetword").value.trim()!=="START"){$("meseterr").textContent="Type START in capitals to erase everything, or Cancel to keep it.";$("meresetword").focus();return}meReset()}}}
async function meReset(){if(ME.busy||SIGNING_OUT)return;const go=$("meresetgo"),fail=m=>{ME.busy=false;if(go)go.disabled=false;const e=$("meseterr");if(e)e.textContent=m};
  if(ME_SERVER()&&(!offNet()||OFFMODE))return fail("You need a signal to start over. Try again once you're back online.");
  ME.busy=true;if(go)go.disabled=true;
  // nothing of the old progress may leave from here on: the player stops, timers and waiting writes are dropped, SYNC sends nothing
  const keep=SYNC;SYNC=()=>Promise.resolve();try{NAR.listening=false;NAR.audio.pause()}catch(e){}clearTimeout(lsyncT);clearTimeout(syncTimer);clearInterval(mockTimer);Object.keys(SPEND).forEach(k=>delete SPEND[k]);
  let mark=0;
  if(ME_SERVER()){for(let i=0;i<25&&OB.busy;i++)await new Promise(ok=>setTimeout(ok,200));OB.busy=true; // an outbox send already under way finishes first; netBack can't start another
    let r;try{r=await api("/api/progress?confirm=start-over",{method:"DELETE"})}catch(e){r={ok:false}}
    if(!r.ok){OB.busy=false;SYNC=keep;return fail(r.status>=400&&r.status<500&&r.error&&r.status!==409?r.error:"That didn't go through. Nothing was erased. Try again.")}
    mark=+r.reset||Date.now()}
  SIGNING_OUT=true;resetLocal(); // from here no write lands on this device either (store.set, obSet), then its progress keys and outbox go
  try{if(mark)localStorage.setItem("halcyon.c"+RESET_KEY,JSON.stringify({reset:mark}));sessionStorage.setItem("halcyon.resetdone","1")}catch(e){}
  try{history.replaceState(null,"",location.pathname+location.search+"#library");scrollTo(0,0)}catch(e){}location.reload()} // to the top first: a reload puts the page back where it was scrolled
/* after the reload: a short note over the Library */
function resetSay(){const el=$("toast");if(!el)return;const d=document.createElement("div");d.className="tcard resetnote";d.innerHTML=`<span class="ttxt"><b class="tname">You're starting fresh</b><span class="tline">All your progress is erased in every book. Your settings stayed.</span></span>`;
  el.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add("on")));setTimeout(()=>d.remove(),7000)}
function resetSayOnce(){try{if(sessionStorage.getItem("halcyon.resetdone")){sessionStorage.removeItem("halcyon.resetdone");resetSay()}}catch(e){}}

/* ===== page narration: sticky player, per-page clips, word highlight ===== */
const NAR={seekTok:0,want:null,car:false,audio:audioGuard(new Audio()),timings:{},key:null,page:null,listening:false,auto:store.get("auto2",false),rate:store.get("rate",1),map:[],words:[],raf:0,cur:-1};
NAR.audio.preload="auto";
/* story sound effects (2026-12-08, tools/sfx.py): a page's timings entry lists them as "fx": [[name, seconds into the page]]. The page mp3
   holds a silent pause there (the renderer lays it long enough), and narFx plays audio/sfx/<name>.mp3 once as the narration crosses that
   second, at the reader's speed. A seek or a resume past it doesn't play it. The Audiobook and car mode mp3s have it mixed in already. */
NAR.fx=audioGuard(new Audio());NAR.fxT=null;NAR.fxN=0;
function narFx(){const t=NAR.audio.currentTime,l=NAR.fxT;NAR.fxT=t;const T=NAR.timings[NAR.key],P=T&&NAR.page&&T[NAR.page];if(!P||!P.fx||l==null||NAR.audio.paused||!(t>l))return;
  for(const [n,at] of P.fx)if(l<at&&at<=t&&t-at<1.5){const a=NAR.fx;a.src=AU(`audio/sfx/${n}.mp3`);a.playbackRate=NAR.rate;a.play().catch(()=>{});NAR.fxN++}}
NAR.audio.addEventListener("timeupdate",narFx); // about 4 times a second, and in a background tab too, where the highlight's frames stop
NAR.audio.addEventListener("seeking",()=>{NAR.fxT=null});NAR.audio.addEventListener("pause",()=>{try{NAR.fx.pause()}catch(e){}});
/* listening position: per course, saved to the account so any device picks up where you stopped */
/* PMP v2 keeps its Audiobook and page positions and Labs waiting under 904 (v1's were 903); its prefs carry over once */
function LKEY(){return COURSE.base+(PMP2()?904:903)}
function BID(){return PMP2()?"pmp2":COURSE.id} // local Audiobook keys (bookpos, bookdone, readat) for this edition
function lget(){const L=store.get("c"+LKEY(),null);if(!L&&PMP2()){const o=store.get("c"+(COURSE.base+903),null);if(o&&o.prefs)return {prefs:o.prefs}}return L||{}}
let lsyncT=0,lsaveAt=0;
/* every course's listening record on this device (key base+903, or PMP v2's 904), read before sign in replaces local progress with the account's */
function listenLocal(){const out={};try{Object.keys(localStorage).forEach(k=>{const m=k.match(/^halcyon\.c(\d+)$/);if(m&&[903,904].includes(+m[1]%10000)){const v=JSON.parse(localStorage.getItem(k)||"null");if(v&&v.at)out[m[1]]=v}})}catch(e){}return out}
function lput(patch,now){const L=Object.assign(lget(),patch,{at:Date.now()});store.set("c"+LKEY(),L);if(SYNC){clearTimeout(lsyncT);const k=LKEY(),c=JSON.parse(JSON.stringify(L));if(now){delete SPEND[k];SYNC(k,c,true)}else{lsyncT=setTimeout(()=>{delete SPEND[k];SYNC(k,c)},1500);SPEND[k]=[k,c]}}} // a save on pause, pagehide or a seek goes out at once with keepalive: an iPhone home-screen app freezes timers as it leaves
/* ⏮ ⏭: scene to scene in the Audiobook (then chapter to chapter), page to page while reading */
async function narSkip(dir){const a=NAR.audio;
  if(NAR.page==="book"&&NAR.book){await bookMarks();const {ed,n}=NAR.book;const L=(MARKS.full[n]&&MARKS.full[n][ed]||[]).map(x=>x[1]);const t=a.currentTime||0;
    if(dir>0){const s=L.find(x=>x>t+1);if(s!=null&&s<(a.duration||1e9)-2){seekTo(s,"next");narSavePos(true);return}const nx=Object.keys(BOOK.full).map(Number).filter(k=>k>n&&BOOK.full[k][ed]).sort((x,y)=>x-y)[0];if(nx)bookPlay(ed,nx,0);return}
    const s=L.filter(x=>x<t-3).pop();if(s!=null||t>3){seekTo(s!=null?s:0,"prev");narSavePos(true);return}
    const pv=Object.keys(BOOK.full).map(Number).filter(k=>k<n&&BOOK.full[k][ed]).sort((x,y)=>y-x)[0];if(pv)bookPlay(ed,pv,0);else seekTo(0,"prev");return}
  if(TRACK==="full"&&CH&&S){const L=steps(CH),cur=L[S.pos];if(dir>0&&cur&&cur.k==="scene"&&S.picks[cur.i]===undefined)return;const p=S.pos+dir;if(p>=0&&p<L.length&&secOpen(p))fullGo(p);return}
  if(TRACK==="ref"&&CH&&S){if(dir>0){const b=$("next")||$("go");if(b)b.click()}else if(S.step>=0){S.step--;save();render();top()}}}
/* whose clip is in the element: book, chapter and page. A page is named before its clip is loaded, and a pause from the page (or the book) before it can arrive in between, late in WebKit (12/29).
   Without this the old clip's second was saved as the new page's place, and as chapter 2 has the same key in every book, as the new book's */
const narOwn=()=>NAR.page==="book"&&NAR.book?`${COURSE.id}|book|${NAR.book.ed}|${NAR.book.n}`:`${COURSE.id}|${NAR.key}|${NAR.page}`;
function narSavePos(now){const a=NAR.audio,ct=NAR.soft?NAR.soft.t:a.currentTime;if(!a.src||!(ct>0)||NAR.own!==narOwn())return;const t=+ct.toFixed(1),dur=a.duration||0;
  if(NAR.page==="book"&&NAR.book)lput({book:{ed:NAR.book.ed,n:NAR.book.n,t,dur,at:Date.now()}},now);
  else if(NAR.page&&NAR.key&&NAR.page!=="car")lput({page:{key:NAR.key,pid:NAR.page,t,at:Date.now()}},now);}
function narTick(){if(Date.now()-lsaveAt>5000){lsaveAt=Date.now();narSavePos(false)}}
NAR.audio.addEventListener("timeupdate",()=>{if(!NAR.audio.seeking)narTick()}); // animation frames stop on a locked phone; timeupdate keeps going, so the five second save does too
/* player diagnostics (Help page toggle): logs what the audio element does, for debugging on phones */
const PDBG={on:store.get("pdbg",false),lines:[]};
function plog(m){if(!PDBG.on)return;const a=NAR.audio;const s=`${new Date().toISOString().slice(14,23)} ${m} | t=${(a.currentTime||0).toFixed(1)} rs=${a.readyState} ns=${a.networkState} p=${a.paused?1:0} sk=${a.seekable&&a.seekable.length?a.seekable.end(0).toFixed(0):"-"}`;PDBG.lines.push(s);PDBG.lines=PDBG.lines.slice(-40);let el=$("pdbg");if(!el){el=document.createElement("pre");el.id="pdbg";el.style.cssText="position:fixed;top:0;left:0;right:0;max-height:25vh;overflow:auto;z-index:99;margin:0;padding:calc(6px + env(safe-area-inset-top)) 6px 6px;font:10px/1.3 monospace;background:rgba(0,0,0,.85);color:#9f9;white-space:pre-wrap;cursor:pointer";el.title="Tap to turn player diagnostics off";el.onclick=()=>{PDBG.on=false;store.set("pdbg",false);el.remove();const t=$("pdbgt");if(t)t.checked=false};document.body.appendChild(el)}el.textContent="Player diagnostics. Tap here to turn them off.\n"+PDBG.lines.join("\n");el.scrollTop=1e9}
["loadstart","loadedmetadata","loadeddata","canplay","canplaythrough","play","playing","pause","waiting","stalled","suspend","seeking","seeked","ended","error","abort","emptied"].forEach(ev=>NAR.audio.addEventListener(ev,()=>plog(ev+(ev==="error"&&NAR.audio.error?" code="+NAR.audio.error.code:""))));
AUD.log=plog; // a remote mp3 that fell back to this site shows in the player diagnostics
/* player telemetry (2026-10-14): with "Show player diagnostics" on, what the audio element and the lock screen really did is buffered and
   sent in batches to /api/qa-report?action=diag (admins and testers only; the server keeps the signed in user's id, nothing else personal).
   tools/diag_pull.mjs reads it back. Off by default; nothing is buffered or sent while the switch is off. */
const DIAG={buf:[],sid:Math.random().toString(36).slice(2,10),sent:0};
/* which clip an address is, whichever host it plays from and whichever take it is: a retry on this site's copy is still the same clip */
function audClip(u){try{return new URL(audCanon(u),location.href).pathname.replace(/\.[0-9a-f]{12}(?=\.mp3$)/,"")}catch(e){return ""}}
function audTail(u){return String(u||"").split("?")[0].split("/").slice(-2).join("/").slice(-80)}
function dlog(ev,data){if(!PDBG.on)return;const a=NAR.audio;let sk="";try{sk=a.seekable&&a.seekable.length?+a.seekable.end(a.seekable.length-1).toFixed(1):""}catch(e){}
  DIAG.buf.push({t:Date.now(),ev:String(ev).slice(0,40),ct:+(a.currentTime||0).toFixed(2),dur:a.duration&&isFinite(a.duration)?+a.duration.toFixed(1):null,rs:a.readyState,ns:a.networkState,p:a.paused?1:0,sk,page:String(NAR.page||""),vis:document.visibilityState,d:data||null});
  if(DIAG.buf.length>500)DIAG.buf.splice(0,DIAG.buf.length-500)}
function dflush(){if(!PDBG.on||DIAG.off||!DIAG.buf.length)return; // DIAG.off: the server said this account can't send (not a tester or admin), so stop trying
  const events=DIAG.buf.splice(0,150);DIAG.sent++;
  const body=JSON.stringify({events,sid:DIAG.sid,ua:navigator.userAgent,standalone:!!(navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)),route:String(location.hash).slice(0,80)});
  try{fetch("/api/qa-report?action=diag",{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true,credentials:"same-origin"}).then(r=>{if(r.status===401||r.status===403)DIAG.off=true}).catch(()=>{})}catch(e){}}
setInterval(dflush,15000);
["loadstart","loadedmetadata","durationchange","canplay","play","playing","pause","waiting","stalled","seeking","seeked","ended","error","abort","emptied"].forEach(ev=>NAR.audio.addEventListener(ev,()=>dlog(ev,ev==="error"&&NAR.audio.error?{code:NAR.audio.error.code}:(ev==="loadstart"||ev==="emptied")?{src:audTail(NAR.audio.currentSrc||NAR.audio.src)}:null)));
document.addEventListener("visibilitychange",()=>{dlog("vis:"+document.visibilityState);if(document.hidden)dflush()});
addEventListener("pagehide",()=>{dlog("pagehide");dflush()});
window.__diag=DIAG;window.__player={seekTo:(p,w)=>seekTo(p,w),dflush:()=>dflush(),dlog:(e,d)=>dlog(e,d),pdbg:PDBG}; // for the WebKit iPhone tests
/* the one seek path (2026-10-14, iPhone: the text moved but the audio kept playing from the top). A newer seek cancels every older one,
   so a resume retry can't drag the audio back after the reader scrubs. Before the element has metadata, iOS ignores currentTime, so the
   target is held and applied on loadedmetadata, canplay and playing, then re-checked on seeked and a few times after, until it sticks.
   A seek belongs to the clip it was made on (12/29): one left waiting used to fire on the next page's clip, and start it in the middle or at its end. */
/* It's over once the clock has reached it. What's left of its listeners only puts the clock back if the element drops it (iOS, within a few seconds, and only back toward the top), never after the
   reader has listened on: in WebKit a skip's last listener could wait for the next play, minutes later, and throw a finished chapter played again to the last skip (12/29) */
function seekDrop(){NAR.seekTok++;NAR.want=null}
function seekTo(pos,why){const a=NAR.audio;pos=+pos;if(NAR.soft&&why!=="stall"&&pos>=0)NAR.soft.t=pos; // a skip or scrub while soft paused moves the remembered spot
  dlog("seek",{why:why||"",to:+(pos||0).toFixed(2),src:audTail(a.src)});plog("seekTo "+(+pos).toFixed(1)+" src="+audTail(a.src));if(!(pos>=0))return;
  const tok=++NAR.seekTok,clip=a.src?audClip(a.src):"",mine=()=>{if(tok!==NAR.seekTok)return false;if(!clip||audClip(a.src)===clip)return true;NAR.want=null;NAR.seekTok++;return false};NAR.want=pos;const near=()=>Math.abs((a.currentTime||0)-pos)<1.5;let tries=0,got=0;const over=()=>got&&(Date.now()-got>5000||a.currentTime>pos-1.5);
  const apply=()=>{if(!mine())return;if(a.readyState<1||!a.duration)return;const t=Math.min(pos,Math.max(0,a.duration-0.5));if(Math.abs(a.currentTime-t)>0.4){const b=a.currentTime;try{a.currentTime=t}catch(e){}dlog("seek:set",{from:+b.toFixed(2),to:+t.toFixed(2),now:+(a.currentTime||0).toFixed(2)})}};
  const check=()=>{if(!mine())return;if(near()){NAR.want=null;got=Date.now();dlog("seek:ok",{at:+a.currentTime.toFixed(2)});return}if(++tries>8){dlog("seek:gave_up",{want:pos,at:+(a.currentTime||0).toFixed(2)});NAR.want=null;return}apply();setTimeout(check,350)};
  ["loadedmetadata","canplay","playing","seeked"].forEach(ev=>a.addEventListener(ev,()=>{if(mine()&&!over()&&!near())apply()},{once:true}));
  if(a.readyState>=1)apply();else if(a.src&&a.networkState!==2){try{a.load()}catch(e){}} // iOS fetches nothing for a paused, never played element until asked
  setTimeout(check,350)}
/* the playing file's length, or before its metadata loads (iOS loads nothing until play), the length the Audiobook or the saved spot recorded */
function narDur(){const a=NAR.audio;if(a.duration&&isFinite(a.duration))return a.duration;if(NAR.page==="book"&&NAR.book){if(BF.dur&&BF.id===`${COURSE.id}|${NAR.book.ed}|${NAR.book.n}`)return BF.dur;const B=lget().book;if(B&&B.n===NAR.book.n&&B.ed===NAR.book.ed&&B.dur)return B.dur}return 0}
function fmtT(s){s=Math.max(0,Math.round(s||0));return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}
function bookResumePos(ed,n,dur){const L=lget(),B=L.book;if(B&&B.n===n){if(B.ed===ed)return B.t;if(B.dur&&dur)return Math.max(0,B.t/B.dur*dur-15)}const old=store.get(`bookpos.${BID()}.${ed}.${n}`,0);return old||0}
function narKey(){if(!CH||(TRACK!=="full"&&TRACK!=="ref"))return null;return (TRACK==="ref"?"r":"f")+CH.num}
async function narTimings(key){if(NAR.timings[key]&&offNet())return NAR.timings[key];if(NOAUD()||!offNet())return null;/* page narration isn't saved for offline: no player bar that can't play */const cid=COURSE.id;await audFresh();if(COURSE.id!==cid)return null;try{const r=await fetch(R(V2(`audio/pages/${key}/timings.json`)),{cache:"no-cache"});if(r.ok){const T=await r.json();if(COURSE.id!==cid)return null;NAR.timings[key]=T}}catch(e){}return COURSE.id===cid&&NAR.timings[key]||null} // a reply that lands after a book switch belongs to the old book (keys are the same in every book)
// the narration also reads props (vlog cards, emails, console logs): their headers and bodies are highlight targets too
const PROPSEL=pre=>[".vh",".vm",".ph",".pm",".pb",".bubble"].map(x=>`${pre}.story .prop:not(.phush) ${x}`).join(", "); // .phush: a drawing added after the recording
function narPageId(){
  if(TRACK==="ref"){if(S.step<0)return["open",".story p, "+PROPSEL("")];if(S.step>=CH.scenes.length)return["end",".story p, "+PROPSEL("")];const i=S.step,p=S.picks[i];return p===undefined?["s"+i,".story p, .choice span:not(.k), "+PROPSEL("")]:[`o${i}_${p}`,".outcome .story p, "+PROPSEL(".outcome ")]}
  const st=steps(CH)[Math.min(S.pos,steps(CH).length-1)];
  if(st.k==="open")return["open","h1, .story p, "+PROPSEL("")];if(st.k==="lesson2")return["lesson2",".lesson:not(.scr) h2, .lesson:not(.scr) .story p, .lesson:not(.scr) .examtip, "+PROPSEL(".lesson:not(.scr) ")];if(st.k==="lesson")return["lesson","h1, .lesson:not(.scr) h2, .lesson:not(.scr) .story p, .lesson:not(.scr) .examtip, "+PROPSEL(".lesson:not(.scr) ")];if(st.k==="end"||st.k==="between")return[st.p||"end",".story p, "+PROPSEL("")];
  if(st.k==="scene"){const p=S.picks[st.i];return p===undefined?["s"+st.i,"h2, .story p, .choice span:not(.k), "+PROPSEL("")]:[`o${st.i}_${p}`,".outcome .story p, "+PROPSEL(".outcome ")]}
  return[null,null];
}
const norm=w=>w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g,"");
function readAll(sel){const c=$("ctx");return [...$("page").querySelectorAll(sel),...(c&&!c.hidden?c.querySelectorAll(sel):[])]} // the page, then the side panel
const outermost=all=>all.filter(e=>!all.some(o=>o!==e&&o.contains(e)));
function wrapWords(sel){const words=[];outermost(readAll(sel)).forEach(el=>wrapIn(el,words));return words} // outermost only: a prop body's <p>s are wrapped once
// wrap an element's words in span.w, in text order. A word already wrapped (an earlier attach, or a tap: narJump) is kept as it is, so
// wrapping twice never nests spans and a span found under the finger before an attach is the same span the attach maps
function wrapIn(el,words){const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(nd=>{if(!nd.nodeValue.trim())return;const up=nd.parentNode;if(up.classList&&up.classList.contains("w")&&up.childNodes.length===1&&!/\s/.test(nd.nodeValue)){words.push(up);return}
    const frag=document.createDocumentFragment();nd.nodeValue.split(/(\s+)/).forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return}const sp=document.createElement("span");sp.className="w";sp.textContent=part;frag.appendChild(sp);words.push(sp)});up.replaceChild(frag,nd)});
  return words}
// Map each narrated word (timings) to a word on the page. A global, order-keeping alignment (weighted LCS): words read aloud
// but not shown (the "Chapter one" heading, "A log from", spelled-out times) stay unmapped instead of pulling every later word off
// by one, which the old greedy look-ahead did. Then a run of unmapped narrated words that sits across from a run of unmapped page
// words (a number read as words, a respelled name) is spread over those page words in order.
// Prop headers on this page, as word lists: what the narration says before each prop it shows (propSay)
function propHeaders(){return readAll(".prop[data-say]").map(e=>e.dataset.say.split(/\s+/).map(norm).filter(Boolean)).filter(h=>h.length)}
// A narration's unmatched words, not counting a run of unmatched words that reads a header of a prop on this page: the header is
// spoken but only partly shown ("A text from" over Maisie's bubble), so it says nothing that isn't on the screen.
function narMiss(tw,map,hdr){const un=new Set(map.un||[]);let miss=un.size;if(!miss||!hdr.length)return miss;const a=tw.map(([t])=>norm(t));
  const left=hdr.slice(); // each prop's header is spoken once, so it forgives one run at most
  for(let i=0;i<a.length&&left.length;i++){if(!a[i])continue;for(let q=0;q<left.length;q++){const h=left[q];if(a[i]!==h[0])continue;let k=0,j=i,hit=0;while(k<h.length&&j<a.length){if(!a[j]){j++;continue}if(a[j]!==h[k])break;if(un.has(j))hit++;k++;j++}
    if(k===h.length&&hit){miss-=hit;for(let x=i;x<j;x++)un.delete(x);left.splice(q,1);i=j-1;break}}}
  return miss}
function alignWords(tw,dom){const n=tw.length,m=dom.length,map=new Array(n).fill(null);if(!n||!m)return map;
  const a=tw.map(([t])=>norm(t)),b=dom.map(d=>norm(d.textContent)); // choice letters ("B. Call Hale") aren't page words: they stay unmapped
  const sc=(x,y)=>!x||!y?0:x===y?3:(x.length>=3&&y.length>=3&&(x.startsWith(y)||y.startsWith(x)))?2:0;
  const W=m+1;let prev=new Int32Array(W),cur=new Int32Array(W);const tb=new Uint8Array((n+1)*W);
  for(let i=1;i<=n;i++){cur[0]=0;const ai=a[i-1];for(let j=1;j<=m;j++){let best=prev[j],d=1;if(cur[j-1]>best){best=cur[j-1];d=2}if(ai){const s=sc(ai,b[j-1]);if(s&&prev[j-1]+s>best){best=prev[j-1]+s;d=3}}cur[j]=best;tb[i*W+j]=d}const t=prev;prev=cur;cur=t}
  for(let i=n,j=m;i>0&&j>0;){const d=tb[i*W+j];if(d===3){map[i-1]=j-1;i--;j--}else if(d===1)i--;else j--}
  map.exact=map.filter(x=>x!=null).length;map.un=map.reduce((u,x,i)=>{if(x==null)u.push(i);return u},[]); // words that really matched, before the gap fill below (choosing between two narrations must not count filled words)
  const anc=[[-1,-1]];map.forEach((d,i)=>{if(d!=null)anc.push([i,d])});anc.push([n,m]);
  for(let k=1;k<anc.length;k++){const [i0,d0]=anc[k-1],[i1,d1]=anc[k],ti=i1-i0-1,dj=d1-d0-1;if(ti<=0||dj<=0||(k===1||k===anc.length-1)&&dj>ti*2+2)continue;
    if(dj>ti*4+4||ti>dj*4+4)continue; // not the same stretch of text read two ways
    for(let i=i0+1;i<i1;i++)if(a[i])map[i]=d0+1+Math.min(dj-1,Math.floor((i-i0-1)*dj/ti))}
  return map}
function bookSec(){if(NAR.page!=="book"||!NAR.book)return;const pid=pidAt(NAR.book.n,NAR.book.ed,NAR.audio.currentTime||0);if(pid&&pid!==NAR.bsec){NAR.bsec=pid;const l=$("narlabel");if(l)l.textContent=`Ch ${NAR.book.n} · ${pidLabel(pid,NAR.book.n)}`;narMedia()}}
["seeked","timeupdate"].forEach(ev=>NAR.audio.addEventListener(ev,()=>{bookSec();if(NAR.audio.paused||document.hidden)bfTick()})); // the follow-along text keeps up with lock screen and car seeks too
function narHighlight(){if(NAR.page==="book"){bookSec();bfTick();const pr=$("narprog");if(pr&&NAR.audio.duration)pr.style.width=(NAR.audio.currentTime/NAR.audio.duration*100)+"%";narTick();if(!NAR.audio.paused)NAR.raf=requestAnimationFrame(narHighlight);return}if(NAR.page==="car"){const pr=$("narprog");if(pr&&NAR.audio.duration)pr.style.width=(NAR.audio.currentTime/NAR.audio.duration*100)+"%";if(Math.round(NAR.audio.currentTime)%5===0)store.set("carpos."+NAR.key,NAR.audio.currentTime);narTick();if(!NAR.audio.paused)NAR.raf=requestAnimationFrame(narHighlight);return}const T=NAR.timings[NAR.key];const t=NAR.audio.currentTime;const W=T&&T[NAR.page]?T[NAR.page].w:[];
  let lo=0,hi=W.length-1,idx=-1;while(lo<=hi){const mid=(lo+hi)>>1;if(W[mid][1]<=t){idx=mid;lo=mid+1}else hi=mid-1}
  const di=idx>=0?NAR.map[idx]:null;if(di!==NAR.cur){if(NAR.cur!=null&&NAR.words[NAR.cur])NAR.words[NAR.cur].classList.remove("hl");if(di!=null&&NAR.words[di]){const w=NAR.words[di];NAR.lastw=w;w.classList.add("hl");holdFollow(w);const r=w.getBoundingClientRect(),off=r.top<70||r.bottom>innerHeight-110;if(off&&!NAR.free&&!scrBusy()){scrMine(700);w.scrollIntoView({block:"center",behavior:"smooth"})}narFollowUI(off,r.top<70)}NAR.cur=di}
  narFx();const pr=$("narprog");if(pr&&NAR.audio.duration)pr.style.width=(NAR.audio.currentTime/NAR.audio.duration*100)+"%";narTick();
  if(!NAR.audio.paused)NAR.raf=requestAnimationFrame(narHighlight)}
// Scrolling by hand while a page reads stops the auto follow; "Follow the reading" brings it back.
function narFollowUI(off,up){const p=$("narfollow");if(!p)return;const h=!(NAR.free&&off),t=(up?"↑":"↓")+" Follow the reading";if(p.hidden!==h)p.hidden=h;if(!h&&p.textContent!==t)p.textContent=t} // write only on a change: no churn on the bar during a scroll
addEventListener("scroll",()=>{const w=NAR.lastw;if(NAR.page==="book"||!NAR.free||!w||!w.isConnected)return;const r=w.getBoundingClientRect();narFollowUI(r.top<70||r.bottom>innerHeight-110,r.top<70)},{passive:true});
function narFree(e){if(e&&e.target&&e.target.closest&&e.target.closest("#narbar"))return;if(NAR.page&&NAR.page!=="book"&&NAR.page!=="car"&&!NAR.audio.paused)NAR.free=true}
addEventListener("wheel",narFree,{passive:true});addEventListener("touchmove",narFree,{passive:true});
addEventListener("keydown",e=>{if(["PageUp","PageDown","ArrowUp","ArrowDown","Home","End"].includes(e.key))narFree()});
addEventListener("mousedown",e=>{if(e.clientX>=document.documentElement.clientWidth)narFree()});
/* the mini player (UX step 3): a 56px row with play, the title and a thin progress line. It stays a small Listen button until
   Listen is tapped or audio plays this session. Tapping the row opens the full player sheet; the Audiobook page shows the full player inline. */
function narInline(){return TRACK==="book"&&NAR.page==="book"}
function narTitle(){const t=$("nartitle");if(!t)return;const tx=h=>{const d=document.createElement("div");d.innerHTML=h;return d.textContent};let x="";
  if(NAR.page==="book"&&NAR.book){const c=TRACKS.full.list().find(c=>c.num===NAR.book.n);x=c?`Ch ${c.num} · ${tx(c.title)}`:`Chapter ${NAR.book.n}`}else if(CH)x=`Ch ${CH.num} · ${tx(CH.title)}`;
  if(t.textContent!==x)t.textContent=x;const h=$("narsheett");if(h&&h.textContent!==x)h.textContent=x}
function narSlot(){const b=$("narbar"),p=$("narplay");if(!b||!p)return;const big=b.classList.contains("open")||narInline();b.classList.toggle("inline",narInline());
  if(big&&p.parentNode!==$("narslot"))$("narslot").appendChild(p);else if(!big&&p.parentNode!==$("narmini"))$("narmini").insertBefore(p,$("narexp"))}
function narSheet(on,focus){const b=$("narbar");if(!b)return;on=!!on&&!b.hidden&&!narInline();const was=b.classList.contains("open");b.classList.toggle("open",on);document.body.classList.toggle("narsheet",on);
  const x=$("narexp");if(x)x.setAttribute("aria-expanded",String(on));let sc=$("narscrim");
  if(on&&!sc){sc=document.createElement("div");sc.id="narscrim";sc.className="narscrim";sc.onclick=()=>narSheet(false,true);document.body.insertBefore(sc,b)}else if(!on&&sc)sc.remove();
  narSlot();if(on&&!was&&focus)$("narplay").focus();else if(!on&&was&&focus&&x)x.focus()}
function narUI(){const b=$("narbar");if(!b)return;const has=NAR.page==="car"||NAR.page==="book"||!!(NAR.key&&NAR.timings[NAR.key]&&NAR.page&&NAR.timings[NAR.key][NAR.page]);b.hidden=!has;document.body.classList.toggle("withbar",has);if(!has){narSheet(false);const cl=$("chlisten");if(cl&&!cl.dataset.story&&!(NAR.key&&!NAR.timings[NAR.key]))cl.hidden=true;chStory();return} /* while the page's timings load, the header's Listen stays as it was: no flicker */
  if(NAR.page==="book"||!NAR.audio.paused)NAR.seen=true;b.classList.toggle("dormant",!NAR.seen);{const cl=$("chlisten");if(cl){cl.hidden=!!NAR.seen||cl.dataset.bk!==COURSE.id;cl.onclick=()=>$("narplay").click()}} /* before Listen, the chapter header carries it */document.body.classList.toggle("withmini",!!NAR.seen);narSlot();const gh=$("gohf");if(gh)gh.hidden=TRACK==="book"; // no "Audiobook" button while already on the Audiobook page
  $("narplay").textContent=NAR.audio.paused?"▶ Listen":"❚❚ Pause";b.classList.toggle("book",NAR.page==="book");$("narlabel").textContent=NAR.page==="book"?`Ch ${NAR.book.n} · ${NAR.bsec?pidLabel(NAR.bsec,NAR.book.n):(NAR.book.ed==="story"?"Story only":"Story + lessons")}`:NAR.page==="car"?"Car mode · whole chapter":({intro:CH&&CH.num===1?"Before you start":"Previously",open:"Opening",lesson:LESSON()+(CH&&TRACK==="full"?lessonHalf(CH,"lesson"):""),lesson2:LESSON()+", part two",end:"Chapter ending"}[NAR.page.replace(/_(alt|fixed|v\d+)$/,"")]||(NAR.page[0]==="s"?"Decision":/^b\d/.test(NAR.page)&&CH?secName(CH,NAR.page):"Outcome"));narTitle();}
const INTROSEL="#recapcard .rct, #rcbody p, #rcbody li";
// past the intro: this chapter's saved spot is in the opening (a real spot, as narAttach resumes it) or on a later page
function narPastIntro(key){const P=lget().page;if(!P||P.key!==key||!P.pid||P.pid==="intro")return false;return P.pid.replace(/_(alt|fixed|v\d+)$/,"")!==headPid()||P.t>2}
/* tap to listen (Anthony, 2026-12-08: "i wish i could click on a word or section and would take me there"). On a chapter page with audio,
   narMarks marks each narrated block (.ntap: the outermost elements narAttach reads, and on the opening page the intros card's text too).
   A click or tap on a word plays the page from that word; anywhere else in the block, from the block's start. The word's time comes from
   the same alignment the highlight uses (NAR.map: narrated word -> page word), read backwards. Never on links, buttons, form controls,
   glossary links, the cast strip, props and figures (a figure still zooms), decision options, quiz and drill items, a text selection or a drag. */
const NTAP_NO="a,button,input,select,textarea,label,summary,option,[role=button],[contenteditable],.prop,figure,.pzoom,.choice,.choices,.xray,.qitem,.qopt,.drill,.exitem,.terms,#fgsheet,.episode";
function narMarks(T,pid,sel){const roots=[$("page"),$("ctx")].filter(Boolean);roots.forEach(r=>r.querySelectorAll(".ntap").forEach(e=>e.classList.remove("ntap")));if(!T||!pid||!T[pid])return;
  const mark=s=>outermost(readAll(s)).forEach(e=>{if(!e.closest(NTAP_NO))e.classList.add("ntap")});
  mark(sel);if(pid===headPid()&&T.intro&&introCh()&&$("recapcard"))mark(INTROSEL)}
// the time of a tapped word (or the block's first word): the earliest narrated word mapped to it, else to the next mapped word in the block, else the one before
function narTapTime(blk,word){const T=NAR.timings[NAR.key],W=T&&T[NAR.page]&&T[NAR.page].w;if(!W)return null;
  const rev=new Map();NAR.map.forEach((d,i)=>{if(d!=null&&!rev.has(d))rev.set(d,i)});
  const ds=[];NAR.words.forEach((w,d)=>{if(blk.contains(w))ds.push(d)});if(!ds.length)return null;
  let k=word?ds.indexOf(NAR.words.indexOf(word)):0;if(k<0)k=0;const at=d=>Math.max(0,W[rev.get(d)][1]-0.05); // a hair early: the word's first sound isn't clipped
  for(let j=k;j<ds.length;j++)if(rev.has(ds[j]))return at(ds[j]);
  for(let j=k-1;j>=0;j--)if(rev.has(ds[j]))return at(ds[j]);return null}
function narJump(blk,x,y){const intro=!!blk.closest("#recapcard");
  wrapIn(blk,[]); // the block's words in spans now, before anything can move: the hit test below finds the word, and narAttach keeps these spans
  const hit=document.elementFromPoint(x,y),w=hit&&hit.closest&&hit.closest(".w"),word=w&&blk.contains(w)?w:null;
  if(NAR.soft)softEnd("tap");dlog("tap:jump",{intro,word:word?word.textContent.slice(0,20):""});
  NAR.seen=true;NAR.free=false;narFollowUI(false);
  const base=(NAR.page||"").replace(/_(alt|fixed|v\d+)$/,""),first=blk.querySelector(".w");
  const here=NAR.key===narKey()&&(intro?NAR.page==="intro":base===narPageId()[0])&&first&&NAR.words.includes(first)&&!!NAR.audio.src;
  if(!here){NAR.listening=true;narAttach({want:intro?"intro":"page",at:()=>narTapTime(blk,word)});return} // the Listen bar's path: the page loads and plays from the word
  const t=narTapTime(blk,word);if(t==null)return;seekTo(t,"tap");NAR.listening=true;
  if(NAR.audio.paused)NAR.audio.play().then(()=>{narUI();narHighlight()}).catch(()=>{NAR.listening=false;narUI()});
  narSavePos(true);narHighlight()}
const NTAP={x:0,y:0,sy:0};
document.addEventListener("pointerdown",e=>{NTAP.x=e.clientX;NTAP.y=e.clientY;NTAP.sy=scrollY},{passive:true,capture:true});
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const tg=e.target;if(!tg||!tg.closest)return;
  const blk=tg.closest(".ntap");if(!blk||tg.closest(NTAP_NO)||!(TRACK==="full"||TRACK==="ref"))return;
  if(e.detail&&(Math.hypot(e.clientX-NTAP.x,e.clientY-NTAP.y)>10||Math.abs(scrollY-NTAP.sy)>10))return; // a drag or a scroll, not a tap
  const sel=getSelection&&getSelection();if(sel&&!sel.isCollapsed&&String(sel).trim())return; // selecting text, not jumping
  if(NAR.car||NAR.page==="book"&&!NAR.audio.paused)return; // car mode and a playing Audiobook keep going
  narJump(blk,e.clientX,e.clientY)});
/* narAttach(o): load the page's narration. o.want "intro" reads the intros card on the opening page, "page" the page itself (a tap: narJump);
   o.at(), when given, is where to start (called once the words are mapped) instead of the saved spot */
async function narAttach(o){o=o||{};
  if(NAR.page==="book"&&!NAR.audio.paused){narUI();return}
  const key0=narKey();
  if(NAR.car&&key0&&CH.episode){ // car mode: one continuous track per chapter, page changes don't interrupt it
    NAR.key=key0;NAR.page="car";const src=new URL(AU(R(CH.episode.src)),location.href).href;
    if(NAR.audio.src!==src){NAR.audio.pause();NAR.audio.src=src;NAR.audio.playbackRate=NAR.rate;const pos=store.get("carpos."+key0,0);NAR.audio.addEventListener("loadedmetadata",()=>{if(pos>5)NAR.audio.currentTime=pos},{once:true});if(NAR.listening)NAR.audio.play().then(narUI).catch(()=>{})}
    $("page").querySelectorAll(".episode").forEach(e=>e.hidden=true);narUI();return}
  NAR.audio.pause();cancelAnimationFrame(NAR.raf);NAR.cur=-1;NAR.fxT=null;
  const key=narKey();NAR.key=key;if(!key){NAR.page=null;narUI();return}
  let [pid,sel]=narPageId();NAR.page=pid;if(pid!==headPid())NAR.introFor=null;else if(o.want==="intro")NAR.introFor=null;else if(o.want==="page")NAR.introFor=key;
  const T=o.at&&NAR.timings[key]&&offNet()?NAR.timings[key]:await narTimings(key);if(!T||!pid||!T[pid]||!T[pid].w.length&&T[pid].d<2){NAR.page=null;narMarks(null);narUI();return} /* no words and no length: a page meant to be read in silence (Two Minutes Dead's last one) has no Listen */ // a tap (o.at) with the timings in doesn't wait: its play() stays inside the tap (iOS). A page turn does, so its scroll isn't held up by the word mapping
  if(NAR.key!==key||NAR.page!==pid)return;
  narMarks(T,pid,sel);
  /* the intros card ("Before you start", "Previously"): Listen reads it first from the top of the opening page, as the Audiobook does, then the
     opening (the ended handler). Open or closed, the card doesn't matter (Anthony, 2026-12-08: he'd closed it once and Listen skipped it).
     A reader with a saved spot inside the opening or later in this chapter has heard it: they resume where they were (narPastIntro) */
  if(pid===headPid()&&T.intro&&introCh()&&$("recapcard")&&NAR.introFor!==key&&(o.want==="intro"||!narPastIntro(key))){pid="intro";sel=INTROSEL;NAR.page=pid}
  $("page").querySelectorAll(".episode").forEach(e=>e.hidden=true);NAR.free=false;NAR.lastw=null;narFollowUI(false);NAR.words=wrapWords(sel);NAR.map=alignWords(T[pid].w,NAR.words);
  {const alts=Object.keys(T).filter(k=>k===pid+"_alt"||k===pid+"_fixed"||k.startsWith(pid+"_v"));if(alts.length){ // several narrations of a page whose wording depends on the reader (tools/pages.mjs): play one that says nothing that isn't on the screen, and of those the one that covers the most of the page. Every narration of a page shares the spoken header and option letters (never page words), so the fewest unmatched words among them is that baseline; a narration with more than one word over it is reading another reader's text
    const hdr=propHeaders(),c=[[pid,NAR.map],...alts.map(k=>[k,alignWords(T[k].w,NAR.words)])],miss=([k,m])=>narMiss(T[k].w,m,hdr),base=Math.min(...c.map(miss));
    const [k,m]=c.filter(x=>miss(x)<=base+1).reduce((a,b)=>b[1].exact>a[1].exact?b:a);NAR.cands=c.map(x=>[x[0],miss(x),x[1].exact]);NAR.cands_for=k;NAR.page=k;NAR.map=m}}
  seekDrop();NAR.audio.src=AU(R(V2(`audio/pages/${key}/${NAR.page}.mp3`)));NAR.own=narOwn();NAR.audio.playbackRate=NAR.rate;
  {const at=o.at?o.at():null,P=lget().page;if(at!=null)seekTo(at,"tap");else if(P&&P.key===key&&P.pid===NAR.page&&P.t>2)seekTo(Math.max(0,P.t-2))}
  narUI();
  if(NAR.listening){NAR.audio.play().then(()=>{narUI();narHighlight()}).catch(()=>{NAR.listening=false;narUI()})}
}
NAR.audio.addEventListener("ended",()=>{seekDrop();if(NAR.soft){softEnd("ended");return}if(NAR.page==="book"){const {ed,n}=NAR.book;store.set(`bookdone.${BID()}.${ed}.${n}`,true);store.set(`bookpos.${BID()}.${ed}.${n}`,0);{const L=lget();if(L.book&&L.book.n===n)lput({book:null,bookAt:Date.now()},true)}const nx=Object.keys(BOOK.full).map(Number).filter(k=>k>n&&BOOK.full[k][ed]).sort((a,b)=>a-b)[0];const slept=sleepChapterEnd();if(nx&&!slept)bookPlay(ed,nx);else{NAR.listening=false;narUI()}if(TRACK==="book")renderBook();return}if(NAR.page==="car"){sleepChapterEnd();NAR.listening=false;narUI();return}cancelAnimationFrame(NAR.raf);if(NAR.cur!=null&&NAR.words[NAR.cur])NAR.words[NAR.cur].classList.remove("hl");narUI();
  if((NAR.page||"").replace(/_(alt|fixed|v\d+)$/,"")==="end"&&sleepChapterEnd()){NAR.listening=false;narUI();return} // the sleep timer's "End of chapter": the chapter's last page finished
  if(NAR.page==="intro"){NAR.introFor=NAR.key;narAttach();return} // the card's intro is done: on to the opening, still playing if it was
  if(!NAR.auto)return;const pid=NAR.page||"";
  if(pid==="open"||isLesson(pid)||/^b\d/.test(pid)){const b=$("fnext")||$("go");if(b)setTimeout(()=>{SCR.auto=true;b.click();SCR.auto=false},700)}
  else if(pid[0]==="o"){const b=$("next");if(b)setTimeout(()=>{SCR.auto=true;b.click();SCR.auto=false},900)}
  else NAR.listening=pid[0]==="s"?NAR.listening:false;});
function foldInit(){document.querySelectorAll("details.fold").forEach(d=>{const k="fold."+d.id;const v=store.get(k,null);if(v!==null)d.open=v;d.addEventListener("toggle",()=>store.set(k,d.open))})}
foldInit();
/* sleep timer (2026-10-22, for listening at night): the moon button on the player bar. Off, 15, 30, 45 or 60 minutes, or the end of the chapter.
   A timed stop fades the volume out over its last 10 seconds, pauses (the pause handler saves the spot like any pause), then puts the volume back
   for the next play. iOS ignores audio.volume (and this player has no Web Audio graph), so on an iPhone it just pauses when time's up.
   The clock is checked from a timer and from timeupdate, which keeps firing with the screen locked while audio plays.
   "End of chapter" stops when the chapter finishes: the Audiobook doesn't roll into the next one, and neither does Keep going (the ended handler). */
const SLEEP_OPTS=[["off","Off"],["15","15 minutes"],["30","30 minutes"],["45","45 minutes"],["60","60 minutes"],["chapter","End of chapter"]];
const SLEEP={mode:"off",end:0,fadeMs:10000,fade:null,shown:""}; // fade: {vol} while the volume is being lowered
function sleepVolWorks(){const a=NAR.audio,v=a.volume;try{a.volume=v>0.5?v-0.05:v+0.05}catch(e){return false}const ok=Math.abs(a.volume-v)>0.01;try{a.volume=v}catch(e){}return ok} // iOS reads back 1 whatever you set
function sleepUnfade(){const f=SLEEP.fade;if(!f)return;SLEEP.fade=null;try{NAR.audio.volume=f.vol}catch(e){}}
function sleepSet(mode,ms){sleepUnfade();mode=String(mode||"off");SLEEP.mode=mode;SLEEP.end=mode==="off"||mode==="chapter"?0:Date.now()+(ms!=null?+ms:+mode*60000);dlog("sleep:set",{mode});sleepUI()}
function sleepFire(){rcvStop();const a=NAR.audio,f=SLEEP.fade;SLEEP.mode="off";SLEEP.end=0;SLEEP.fade=null;dlog("sleep:fire",{playing:!a.paused});
  if(!a.paused||NAR.soft){NAR.listening=false;if(!softEnd("sleep"))try{a.pause()}catch(e){}narSavePos(true);narUI()}
  if(f)try{a.volume=f.vol}catch(e){} // back to where it was for the next play
  sleepUI()}
function sleepChapterEnd(){if(SLEEP.mode!=="chapter")return false;SLEEP.mode="off";dlog("sleep:chapter");sleepUI();return true} // the ended handler asks: stop here instead of going on?
function sleepTick(){const m=SLEEP.mode;if(m==="off"||m==="chapter")return;const left=SLEEP.end-Date.now(),a=NAR.audio;
  if(left<=0){sleepFire();return}
  if(left<=SLEEP.fadeMs&&!a.paused){if(!SLEEP.fade&&sleepVolWorks())SLEEP.fade={vol:a.volume};if(SLEEP.fade)try{a.volume=Math.max(0,Math.min(1,SLEEP.fade.vol*left/SLEEP.fadeMs))}catch(e){}}
  else if(SLEEP.fade&&a.paused)sleepUnfade(); // paused by hand mid fade: the volume goes back now
  sleepUI()}
function sleepLeft(){const m=SLEEP.mode;if(m==="off")return "";if(m==="chapter")return "Ch end";const s=Math.max(0,Math.ceil((SLEEP.end-Date.now())/1000));return s>=60?Math.ceil(s/60)+"m":s+"s"}
function sleepUI(){const b=$("narsleep");if(!b)return;const t=sleepLeft(),m=SLEEP.mode;if(t===SLEEP.shown&&b.dataset.sl===m)return;SLEEP.shown=t;b.dataset.sl=m;
  $("narsleept").textContent=t;b.classList.toggle("slon",m!=="off");
  b.setAttribute("aria-label",m==="off"?"Sleep timer, off":m==="chapter"?"Sleep timer, stops at the end of the chapter":`Sleep timer, ${t.endsWith("m")?t.slice(0,-1)+" min":t.slice(0,-1)+" sec"} left`);
  $("narsleepmenu").querySelectorAll("[data-sl]").forEach(x=>x.setAttribute("aria-checked",String(x.dataset.sl===m)))}
function sleepInit(){const b=$("narsleep"),menu=$("narsleepmenu");if(!b||!menu)return;const items=()=>[...menu.querySelectorAll("[data-sl]")];
  const close=focus=>{if(menu.hidden)return;menu.hidden=true;b.setAttribute("aria-expanded","false");if(focus)b.focus()};
  const open=()=>{menu.hidden=false;b.setAttribute("aria-expanded","true");{menu.style.setProperty("--sll","0px");const r=menu.getBoundingClientRect(),W=document.documentElement.clientWidth;menu.style.setProperty("--sll",Math.round(Math.max(8-r.left,Math.min(0,W-8-r.right)))+"px")} // keep the menu on screen
    const c=items().find(x=>x.dataset.sl===SLEEP.mode)||items()[0];c.focus()};
  b.onclick=()=>menu.hidden?open():close(true);
  b.addEventListener("keydown",e=>{if((e.key==="ArrowUp"||e.key==="ArrowDown")&&menu.hidden){e.preventDefault();open()}});
  menu.addEventListener("click",e=>{const x=e.target.closest("[data-sl]");if(!x)return;sleepSet(x.dataset.sl);close(true)});
  menu.addEventListener("keydown",e=>{const L=items(),i=L.indexOf(document.activeElement);
    if(e.key==="Escape"){e.preventDefault();close(true)}else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();L[(i+(e.key==="ArrowDown"?1:L.length-1))%L.length].focus()}
    else if(e.key==="Home"||e.key==="End"){e.preventDefault();L[e.key==="Home"?0:L.length-1].focus()}else if(e.key==="Tab")close(false)});
  document.addEventListener("pointerdown",e=>{if(!menu.hidden&&!e.target.closest(".slwrap"))close(false)},true);
  NAR.audio.addEventListener("timeupdate",sleepTick);NAR.audio.addEventListener("pause",()=>{if(SLEEP.fade)sleepUnfade()});
  setInterval(sleepTick,250);sleepUI();
  window.__sleep={set:(mode,ms,fadeMs)=>{if(fadeMs!=null)SLEEP.fadeMs=+fadeMs;sleepSet(mode,ms)},state:()=>({mode:SLEEP.mode,left:SLEEP.end?SLEEP.end-Date.now():null,fading:!!SLEEP.fade,fadeMs:SLEEP.fadeMs})}} // for the tests: a timer in milliseconds and a short fade
function narInit(){
  const bar=document.createElement("div");bar.id="narbar";bar.hidden=true;bar.classList.add("dormant");bar.innerHTML=`<div class="narhead"><span class="narhandle" aria-hidden="true"></span><span class="nartt" id="narsheett"></span><button class="btn ghost small" id="narclose" type="button">Close</button></div><button class="btn small" id="narfollow" type="button" hidden>↓ Follow the reading</button><div class="narfull" id="narfull"><div class="narseekrow"><span class="prog nartime" id="narcur">0:00</span><div class="narseekwrap"><div class="narticks" id="narticks" aria-label="Scenes"></div><span class="narbubble" id="narbubble" hidden></span><input type="range" id="narseek" min="0" max="1000" value="0" step="1" aria-label="Seek"></div><span class="prog nartime" id="nardur">0:00</span><span id="narprog" hidden></span></div><div class="narrow narctl"><button class="btn small ghost" id="narprev" type="button" aria-label="Previous section" data-tip="Previous scene in the Audiobook, or previous page while reading.">⏮</button><button class="btn small ghost" id="narback" type="button" aria-label="Back 10 seconds" data-tip="Jump back 10 seconds for a quick refresher.">⟲ 10</button><span class="narslot" id="narslot"></span><button class="btn small ghost" id="narfwd" type="button" aria-label="Forward 30 seconds" data-tip="Skip ahead 30 seconds.">30 ⟳</button><button class="btn small ghost" id="narnext" type="button" aria-label="Next section" data-tip="Next scene in the Audiobook, or next page while reading.">⏭</button><span class="slwrap"><button class="btn small ghost" id="narsleep" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="narsleepmenu" aria-label="Sleep timer, off" title="Sleep timer"><span class="slm" aria-hidden="true">☾</span><span class="slt" id="narsleept" aria-hidden="true"></span></button><div class="slmenu" id="narsleepmenu" role="menu" aria-label="Sleep timer" hidden><p class="slhead" aria-hidden="true">Sleep timer</p>${SLEEP_OPTS.map(([v,l])=>`<button type="button" role="menuitemradio" aria-checked="${v==="off"?"true":"false"}" data-sl="${v}">${l}</button>`).join("")}</div></span></div><div class="narrow naropt"><label class="prog" for="narrate" data-tip="Reading speed. Your choice is remembered.">Speed <select id="narrate">${[0.8,0.9,1,1.1,1.25,1.5].map(r=>`<option value="${r}" ${r==NAR.rate?"selected":""}>${r}x</option>`).join("")}</select></label><label class="chk prog" for="narauto" data-tip="When a page finishes reading, turn to the next page by itself. Decisions still wait for you to choose."><input type="checkbox" id="narauto" ${NAR.auto?"checked":""}> Keep going</label><button class="btn small ghost" id="gohf" type="button" data-tip="Switch to the audiobook. It starts at the part you're reading and plays straight through, chapter after chapter.">Open audiobook</button></div></div><div class="narmini" id="narmini"><span class="narline" aria-hidden="true"><span id="narlinefill"></span></span><button class="btn" id="narplay" type="button">▶ Listen</button><button class="narexp" id="narexp" type="button" aria-expanded="false" aria-controls="narfull"><span class="nartxt"><b class="nartitle" id="nartitle"></b><span class="prog" id="narlabel"></span></span><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4"/></svg><span class="sr">Open the player</span></button></div>`;
  document.body.appendChild(bar);
  $("narexp").onclick=()=>narSheet(!$("narbar").classList.contains("open"),true);$("narclose").onclick=()=>narSheet(false,true);
  addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.defaultPrevented&&$("narbar").classList.contains("open")){e.preventDefault();narSheet(false,true)}});
  NAR.audio.addEventListener("play",()=>{rcvStop();if(!NAR.seen){NAR.seen=true;narUI()}}); // the narration started: a recap being read stops
  // the intro playing with its card closed: the card opens on screen so the highlight shows. Not remembered: the next visit it's closed as
  // before, unless the reader closes it while it plays (recapCardSet stores that)
  NAR.audio.addEventListener("play",()=>{if(NAR.page==="intro"&&$("rcbody")&&$("rcbody").hidden)recapCardShow(true)});
  NAR.audio.addEventListener("timeupdate",()=>{const f=$("narlinefill"),d=NAR.audio.duration;if(f&&d)f.style.transform=`scaleX(${Math.min(1,NAR.audio.currentTime/d).toFixed(4)})`});
  $("narfollow").onclick=()=>{NAR.free=false;$("narfollow").hidden=true;const w=NAR.lastw;if(!w||!w.isConnected)return;if(NAR.page==="book"&&BF.box&&BF.box.contains(w)){const r=BF.box.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)BF.box.scrollIntoView({block:"nearest",behavior:"smooth"});bfScrollTo(w)}else{holdFollow(w,true);scrMine(700);w.scrollIntoView({block:"center",behavior:"smooth"})}};
  $("narplay").onclick=()=>{plog("tap Listen");NAR.seen=true;dlog(NAR.audio.paused?"tap:play":"tap:pause");if(NAR.soft){softEnd("tap");return}if(NAR.audio.paused){NAR.listening=true;NAR.free=false;if(NAR.audio.ended)NAR.audio.currentTime=0;NAR.audio.play().then(()=>{plog("play() ok");narUI();narHighlight()}).catch(e=>{plog("play() REJECTED "+e.name+": "+e.message);dlog("play:rejected",{name:e.name,where:"bar"})})}else{NAR.listening=false;NAR.audio.pause();narUI()}};
  {const sk=$("narseek");let drag=false;
   const show=()=>{const a=NAR.audio,d=a.duration||0;$("narcur").textContent=fmtT(drag?(+sk.value/1000*d):a.currentTime);$("nardur").textContent=d?fmtT(d):"0:00";if(!drag&&d)sk.value=Math.round(a.currentTime/d*1000)};
   ["timeupdate","loadedmetadata","durationchange","seeked","emptied"].forEach(ev=>NAR.audio.addEventListener(ev,show));
   const bub=$("narbubble");
   const bubble=()=>{const d=NAR.audio.duration||0;if(!drag||!d){bub.hidden=true;return}const t=+sk.value/1000*d,W=sk.clientWidth,x=8+(W-16)*(+sk.value/1000);
     const pid=NAR.page==="book"&&NAR.book?pidAt(NAR.book.n,NAR.book.ed,t):null;bub.textContent=fmtT(t)+(pid?" · "+pidLabel(pid,NAR.book.n).replace(/^(Decision \d+):.*/,"$1"):"");bub.hidden=false;
     bub.style.left=Math.max(bub.offsetWidth/2,Math.min(W-bub.offsetWidth/2,x)).toFixed(1)+"px"}; // the time (and scene) under the thumb while dragging
   let v0=null;
   const commit=()=>{const a=NAR.audio,d=narDur(),moved=v0==null||+sk.value!==v0;drag=false;v0=null;bubble();if(!d||!moved){show();return}const t=+sk.value/1000*d;
     seekTo(t,"bar");if(NAR.page==="book"&&NAR.book)lput({book:{ed:NAR.book.ed,n:NAR.book.n,t:+t.toFixed(1),dur:d,at:Date.now()}},true);else narSavePos(true)
     if(NAR.page==="book")NAR.free=false;show();if(a.paused)narHighlight()};
   const fromX=x=>{const r=sk.getBoundingClientRect();if(!r.width)return;if(v0==null)v0=+sk.value;sk.value=Math.round(Math.min(1,Math.max(0,(x-r.left-8)/Math.max(1,r.width-16)))*1000);drag=true;show();bubble()}; // iOS range inputs only drag the thumb: a tap or a drag anywhere on the track moves it here
   sk.addEventListener("touchstart",e=>{if(e.touches.length===1)fromX(e.touches[0].clientX)},{passive:true});
   sk.addEventListener("touchmove",e=>{if(e.touches.length===1)fromX(e.touches[0].clientX)},{passive:true});
   sk.addEventListener("touchend",()=>{if(drag)commit()});
   sk.addEventListener("pointerdown",()=>{if(v0==null)v0=+sk.value});
   sk.addEventListener("input",()=>{if(v0==null)v0=+sk.value;drag=true;show();bubble()});
   sk.addEventListener("change",()=>{if(drag||v0!=null)commit()});
   ["pointerup","pointercancel"].forEach(ev=>sk.addEventListener(ev,()=>setTimeout(()=>{if(drag)commit();else{v0=null;bubble()}},60)))} // a drag that ends where it began seeks nowhere
  $("narprev").onclick=()=>narSkip(-1);$("narnext").onclick=()=>narSkip(1);
  $("narback").onclick=()=>{seekTo(Math.max(0,NAR.audio.currentTime-10),"back10");narSavePos(true);if(NAR.audio.paused)narHighlight()};
  $("narfwd").onclick=()=>{seekTo(Math.min((NAR.audio.duration||narDur()||0)-0.5,NAR.audio.currentTime+30),"fwd30");narSavePos(true);if(NAR.audio.paused)narHighlight()};
  $("narrate").onchange=e=>{NAR.rate=+e.target.value;NAR.audio.playbackRate=NAR.rate;RCV.audio.playbackRate=NAR.rate;store.set("rate",NAR.rate)};
  $("narauto").onchange=e=>{NAR.auto=e.target.checked;store.set("auto2",NAR.auto)};
  $("gohf").onclick=async()=>{if(TRACK==="full"||TRACK==="ref")save();const LB=lget().book;const n=LB&&!(TRACK==="full"&&CH)?LB.n:(TRACK==="full"&&CH?CH.num:1);const B=await bookManifest();await bookMarks();const ed=store.get("bookEd."+COURSE.id,"story");const have=Object.keys(B.full).map(Number).filter(k=>B.full[k][ed]).sort((a,b)=>a-b);let at=null;if(TRACK==="full"&&CH&&have.includes(CH.num)&&!(LB&&LB.n===CH.num&&LB.ed===ed&&(LB.at||0)>readAt(CH.num)))at=markTime(CH.num,ed,readPid());renderBook();top();if(have.length)bookPlay(ed,have.includes(n)?n:(have.find(k=>k>=n)||have[have.length-1]),at)};
  NAR.audio.addEventListener("pause",()=>{narUI();narSavePos(true)});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)narSavePos(true);else netBack()});
  addEventListener("pagehide",()=>narSavePos(true));
}
narInit();sleepInit();logInit();window.__nar=NAR;
/* soft pause (2026-10-14, from Anthony's phone diagnostics): an iOS home-screen app that pauses while hidden loses its audio session, and a later
   lock screen play() resolves but stays silent with currentTime frozen. So a lock screen, headphone or car pause while the page is hidden mutes the
   element and keeps it playing (the session stays alive), shows "paused" on the lock screen at the remembered spot, and a lock screen play unmutes
   and seeks back there. Coming back to the app, a stop, the chapter ending, or 10 minutes soft paused turns it into a real pause at that spot. */
NAR.soft=null;
const SOFT_PAUSE=false; // 2026-10-14: off. On a real iPhone home-screen app, iOS paused the muted audio about 2 s later and handed the lock screen to Music/Spotify (device diagnostics). Kept for reference.
function softPause(){const a=NAR.audio;if(!SOFT_PAUSE||NAR.soft||a.paused||!a.src)return false;logHear();const t=a.currentTime||0;NAR.soft={t,at:Date.now(),muted:a.muted};a.muted=true;LOG.lm=null;
  dlog("soft:pause",{t:+t.toFixed(2)});narSavePos(true);narMsState();clearTimeout(NAR.softT);NAR.softT=setTimeout(()=>softEnd("timeout"),600000);return true}
function softResume(why){const a=NAR.audio,s=NAR.soft;if(!s)return false;NAR.soft=null;clearTimeout(NAR.softT);a.muted=s.muted;dlog("soft:resume",{t:+s.t.toFixed(2),why});
  seekTo(s.t,"soft:"+why);narMsState();logHear();return true}
function softEnd(why){const a=NAR.audio,s=NAR.soft;if(!s)return false;NAR.soft=null;clearTimeout(NAR.softT);NAR.listening=false;try{a.pause()}catch(e){}a.muted=s.muted;
  dlog("soft:end",{t:+s.t.toFixed(2),why});seekTo(s.t,"soft:end");narSavePos(true);narUI();narMsState();return true}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&NAR.soft)softEnd("visible")});
NAR.audio.addEventListener("loadstart",()=>{if(NAR.soft){NAR.soft.t=0;dlog("soft:newsrc",{src:audTail(NAR.audio.src)});narMsState()}}); // next/previous track while soft paused: stay soft paused at the start of the new item
/* stall guard: the element says playing but the clock hasn't moved for 3 s (not seeking, not buffering): log it, and once per 30 s try pause, seek to the same spot, play */
NAR.stall={t:-1,at:0,fixed:0};
setInterval(()=>{const a=NAR.audio,S=NAR.stall;if(a.paused||a.ended||a.seeking||!a.src||a.readyState<3||NAR.want!=null){S.at=0;S.t=a.currentTime;return}
  const t=a.currentTime;if(Math.abs(t-S.t)>0.05||!S.at){S.t=t;S.at=Date.now();return}if(Date.now()-S.at<3000)return;S.at=Date.now();
  dlog("stall",{t:+t.toFixed(2),hidden:document.hidden,soft:!!NAR.soft});if(Date.now()-S.fixed<30000)return;S.fixed=Date.now();
  try{a.pause()}catch(e){}seekTo(NAR.soft?NAR.soft.t:t,"stall");Promise.resolve(a.play()).then(()=>dlog("stall:recovered")).catch(e=>dlog("stall:play_rejected",{name:e&&e.name}))},1000);
/* lock screen and car controls */
function narMedia(){if(!("mediaSession" in navigator))return;if(NAR.page==="book"){const c=TRACKS.full.list().find(x=>x.num===NAR.book.n);try{navigator.mediaSession.metadata=new MediaMetadata({title:NAR.bsec?`Ch ${NAR.book.n} · ${pidLabel(NAR.bsec,NAR.book.n)}`:`Chapter ${NAR.book.n}: ${c?c.title:""}`,artist:COURSE.full_title||"The Halcyon Launch",album:NAR.book.ed==="story"?"Audiobook, story only":"Audiobook, story + lessons",artwork:[{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png"}]})}catch(e){}return}if(!CH)return;try{navigator.mediaSession.metadata=new MediaMetadata({title:`${CH.title}: ${$("narlabel")?$("narlabel").textContent:""}`,artist:COURSE.full_title||"The Halcyon Launch",album:TRACK==="full"?"Full Course":"Refresher",artwork:[{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png"}]})}catch(e){}}
if("mediaSession" in navigator){try{
  const ok=()=>{narUI();narHighlight()};
  // play from the lock screen or the car: call play() right here (iOS only honors it inside the handler); an element iOS unloaded while paused is reloaded at the saved spot first
  // 2026-10-16: on Anthony's iPhone a lock screen play after a pause made while the app was hidden resolves but the clock never moves (iOS ended
  // the audio session). So when the pause happened while hidden more than 2 s ago, reload the element and play in this same handler call,
  // then seek back to the paused spot (seekTo holds it until the file loads). A pause made with the app open plays as before.
  const msPlay=()=>{const a=NAR.audio,hp=NAR.hidPause;
    if(!NAR.soft&&hp&&document.hidden&&a.src&&Date.now()-hp.at>2000){NAR.hidPause=null;dlog("ms:play:reload",{t:+hp.t.toFixed(2),away:Math.round((Date.now()-hp.at)/1000)});
      seekTo(hp.t,"ms:reload");try{a.load()}catch(e){}let p;try{p=a.play()}catch(e){p=Promise.reject(e)}NAR.listening=true; // seek first: seekTo on an unloaded element calls load() itself, which would abort this play
      Promise.resolve(p).then(()=>{dlog("ms:play:ok",{reload:1});ok()}).catch(e=>dlog("ms:play:rejected",{name:e&&e.name,reload:1}));return}
    if(NAR.soft){let q;if(a.paused){try{q=a.play()}catch(e){}}NAR.listening=true;softResume("ms:play");Promise.resolve(q).then(ok).catch(()=>{});return}
    let p;try{p=a.play()}catch(e){p=Promise.reject(e)} // play() first, synchronously, before anything else (iOS only honors it inside the handler)
    NAR.listening=true;const t=a.currentTime;dlog("ms:play:called",{rs:a.readyState,src:audTail(a.src)});
    Promise.resolve(p).then(()=>{dlog("ms:play:ok");ok()}).catch(e=>{dlog("ms:play:rejected",{name:e&&e.name,msg:String(e&&e.message||"").slice(0,80)});
      if(e&&e.name==="NotAllowedError")return; // iOS refused this one; reloading would only lose the spot
      try{if(a.readyState===0||a.error){if(t>0)seekTo(t,"ms:reload");a.load()}Promise.resolve(a.play()).then(ok).catch(x=>dlog("ms:play:retry_rejected",{name:x&&x.name}))}catch(x){}})};
  const H={play:msPlay,pause:()=>{if(document.hidden&&softPause())return;NAR.listening=false;NAR.audio.pause();narUI()},stop:()=>{if(softEnd("ms:stop"))return;NAR.listening=false;NAR.audio.pause();narUI()},
    nexttrack:()=>narSkip(1),previoustrack:()=>narSkip(-1),
    seekbackward:d=>{const a=NAR.audio;seekTo(Math.max(0,a.currentTime-((d&&d.seekOffset)||10)),"ms:back");narSavePos(true)},
    seekforward:d=>{const a=NAR.audio;seekTo(Math.min((a.duration||0)-0.5,a.currentTime+((d&&d.seekOffset)||10)),"ms:fwd");narSavePos(true)},
    seekto:d=>{const a=NAR.audio;if(!d||!(d.seekTime>=0))return;seekTo(d.seekTime,"ms:seekto");narSavePos(true);if(a.paused)narHighlight()}}; // the lock screen scrubber
  Object.entries(H).forEach(([k,f])=>{try{navigator.mediaSession.setActionHandler(k,k==="play"?d=>RCV.box?rcvKey(k):f(d):d=>{if(RCV.box)return rcvKey(k);dlog("ms:"+k,d&&d.seekTime!=null?{seekTime:+(+d.seekTime).toFixed(2)}:d&&d.seekOffset!=null?{seekOffset:d.seekOffset}:null);return f(d)})}catch(e){}});
}catch(e){}}
/* the lock screen's play or pause button and its scrubber follow the element (iOS shows a slider it can't move without seekto and a position) */
function narMsState(){if(!("mediaSession" in navigator)||RCV.box)return;const a=NAR.audio,sp=NAR.soft;try{navigator.mediaSession.playbackState=a.src?(sp||a.paused?"paused":"playing"):"none"}catch(e){}
  try{if(navigator.mediaSession.setPositionState&&a.duration&&isFinite(a.duration))navigator.mediaSession.setPositionState({duration:a.duration,playbackRate:a.playbackRate||1,position:Math.min(a.duration,Math.max(0,sp?sp.t:(a.currentTime||0)))})}catch(e){}}
let msAt=0;["play","pause","loadedmetadata","seeked","ratechange","ended"].forEach(ev=>NAR.audio.addEventListener(ev,narMsState));NAR.audio.addEventListener("timeupdate",()=>{if(Date.now()-msAt>5000){msAt=Date.now();narMsState()}});
NAR.audio.addEventListener("play",narMedia);
NAR.hidPause=null; // where and when the audio was paused while the app was hidden (lock screen, headphones, car)
NAR.audio.addEventListener("pause",()=>{NAR.hidPause=document.hidden?{t:NAR.audio.currentTime||0,at:Date.now()}:null});
NAR.audio.addEventListener("playing",()=>{NAR.hidPause=null});document.addEventListener("visibilitychange",()=>{if(!document.hidden)NAR.hidPause=null});
/* the worker registers once the first screen is up and its book is in (afterFirst), or 20 seconds after boot: its first install fetches every
   PMP file, which on a slow phone used to queue in front of the files the first screen needed (UX step 5) */
function swRegister(){if(!SW_OK||swRegister.done)return;swRegister.done=true;navigator.serviceWorker.register("/sw.js").catch(()=>{})}



/* ===== cast wiki ===== */
function castList(){return DATA().cast||[]}
// "The quiet diver" is somebody the story never names: the short form is "Quiet diver", never "The"
// "Kelly's mother" isn't Kelly: a name that starts with somebody else's keeps all of it (castPoss, and the strip asks for their own voice)
const castPoss=name=>/^\S+'s /.test(name);
function castShort(name){if(castPoss(name))return name;const n=name.replace(/^The /,"");return n===name?name.split(" ")[0]:n.charAt(0).toUpperCase()+n.slice(1)}
function storyReach(){let done=0;TRACKS.full.list().forEach(c=>{const st=c.num===(TRACK==="full"&&CH?CH.num:-1)?S:load("full",c.num);if(st&&(st.pos||0)>=steps(c).length-1)done=Math.max(done,c.num)});return done}
/* image files: assets.js (tools/asset_manifest.mjs) lists the portraits and chapter art that exist, so a page asks only for a file
   that's there, .jpg before .svg. Without the list, fall back to trying the .jpg, then the .svg. */
const ASSETS=Array.isArray(window.HALCYON_ASSETS)?new Set(window.HALCYON_ASSETS):null;
function imgOf(stem){const c=[".jpg",".svg"].map(x=>R(V2(stem+x)));if(!ASSETS)return {src:c[0],alt:c[1]};const p=c.find(x=>ASSETS.has(x.replace(/^\//,"")));return p?{src:p}:null}
function imgTag(stem,attrs,gone){const f=imgOf(stem);if(!f)return "";return `<img src="${f.src}" ${attrs} onerror="${f.alt?`if(!this.dataset.f){this.dataset.f=1;this.src='${f.alt}'}else `:""}${gone}">`}
/* noface: just the initials, for somebody the reader hasn't met (courses.js lateFaces) */
function avatar(c,size,noface){const ini=c.name.replace(/^The /,"").split(" ").map(w=>c.name.startsWith("The ")?w[0].toUpperCase():w[0]).slice(0,2).join("");let h=0;for(const ch of c.id)h=(h*31+ch.charCodeAt(0))>>>0;const hue=h%360;
  return `<span class="av" style="width:${size}px;height:${size}px;--avh:${hue}">${noface?"":imgTag("cast/"+c.id,'alt="" loading="lazy"',"this.remove()")}<span>${esc(ini)}</span></span>`}
/* World page (nav button #worldlink): the People tab is the cast page (#<course>/cast) and Places and things is the field guide
   (#<course>/guide, #<course>/guide/<id>); a guide of terms only is named Glossary (fgName). The tab bar shows only when the book has a field guide (fgList()); otherwise World is just People.
   Each tab is its own route, so chapter links, the sheet's full page button and old #<course>/cast links land on the right tab. */
function worldHead(tab){const k=`<div class="kicker">${esc(COURSE.full_title||COURSE.title)}</div><h1>World</h1>`;if(!worldTabs())return k;
  const t=(id,label)=>`<button class="wtab" type="button" role="tab" id="wtab-${id}" data-wtab="${id}" aria-selected="${tab===id}" aria-controls="wpanel" tabindex="${tab===id?0:-1}">${label}</button>`;
  return k+`<div class="wtabs" role="tablist" aria-label="World">${t("people","People")}${fgList().length?t("places",fgName()):""}${COURSE.map?t("map","Map"):""}</div>`}
function worldTabs(){return fgList().length>0||!!(COURSE&&COURSE.map)} // World has tabs when the book has a field guide or a network map
function worldPanel(tab,html){return worldTabs()?`<div id="wpanel" role="tabpanel" aria-labelledby="wtab-${tab}">${html}</div>`:html}
function worldWire(){const tabs=[...$("page").querySelectorAll("[data-wtab]")];if(!tabs.length)return;
  const go=async(id,focus)=>{if(id==="people")renderCast();else if(id==="map")await openMap();else renderFieldGuide();if(focus){const b=$("wtab-"+id);if(b)b.focus()}};
  tabs.forEach((b,i)=>{b.onclick=()=>{if(b.getAttribute("aria-selected")!=="true")go(b.dataset.wtab,true)};
    b.onkeydown=ev=>{const j=ev.key==="ArrowRight"?(i+1)%tabs.length:ev.key==="ArrowLeft"?(i-1+tabs.length)%tabs.length:ev.key==="Home"?0:ev.key==="End"?tabs.length-1:-1;if(j<0)return;ev.preventDefault();go(tabs[j].dataset.wtab,true)}})}
function renderCast(id){setTimeout(ambSync,0);setTimeout(navSync,0);
  TRACK="cast";$("railgame").hidden=true;$("mockcard").hidden=true;const L=castList();const reach=store.get("spoilers",false)?99:storyReach();
  if(!L.length){$("page").innerHTML=worldHead("people")+worldPanel("people",`<p class="prog">Profiles of the people are on their way.</p>`);worldWire();return}
  if(!id){$("page").innerHTML=worldHead("people")+worldPanel("people",`<div class="story"><p>Profiles fill in as you play the Full Course, so nothing gets spoiled. You've finished ${reach>=99?"everything (spoilers on)":reach?`chapter ${reach}`:"no chapters yet"}.</p></div>
    <div class="castgrid">${L.map(c=>{const seen=c.firstChapter<=Math.max(1,reach+1);return `<button class="castcard" type="button" data-c="${c.id}" ${seen?"":"disabled"}>${avatar(c,64,!seen&&COURSE.lateFaces)}<span><b>${seen?esc(c.name):"Not met yet"}</b><span class="prog">${seen?esc(c.role):`Appears in chapter ${c.firstChapter}`}</span></span></button>`}).join("")}</div>
    <label class="chk prog mt4"><input type="checkbox" id="spoil" ${store.get("spoilers",false)?"checked":""}> Show everything, including spoilers</label>`);worldWire();
    $("page").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{renderCast(b.dataset.c);top()});$("spoil").onchange=e=>{store.set("spoilers",e.target.checked);renderCast()};return}
  const c=L.find(x=>x.id===id);const byId={};L.forEach(x=>byId[x.id]=x);
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" id="castback" type="button">People</button> · ${esc(c.role)}</div><div class="casthead">${avatar(c,112)}<div><h1>${esc(c.name)}</h1><p class="prog">First appears in chapter ${c.firstChapter}</p>${c.intro&&!COURSE.textOnly?`<button class="btn small" id="hear" type="button">▶ Hear ${esc(c.name.split(" ")[0])}</button>`:""}</div></div>
    ${c.quote&&c.quote.unlock<=reach+1?`<blockquote class="castquote">${c.quote.text}</blockquote>`:""}
    ${c.sections.map(sec=>sec.unlock<=Math.max(1,reach)||(sec.unlock===1)?`<section class="lesson"><h2>${esc(sec.title)}</h2>${paras(sec.body)}</section>`:`<section class="locked"><h2>${esc(sec.title)}</h2><p class="prog">Unlocks after chapter ${sec.unlock}.</p></section>`).join("")}
    ${(c.ties||[]).filter(t=>t.unlock<=Math.max(1,reach)).length?`<h2>Connections</h2><ul class="ties">${c.ties.filter(t=>t.unlock<=Math.max(1,reach)).map(t=>`<li><button class="linkbtn" data-c="${t.id}" type="button">${esc((byId[t.id]||{}).name||t.id)}</button>: ${esc(t.text)}</li>`).join("")}</ul>`:""}`;
  if(window.__castAudio)window.__castAudio.pause();const h=$("hear");if(h){const a=audioGuard(new Audio(AU(R(V2(`cast/voice/${c.id}.mp3`)))));window.__castAudio=a;a.onended=()=>h.textContent=`▶ Hear ${castShort(c.name)}`;a.onerror=()=>h.remove();h.onclick=()=>{if(a.paused){a.play().catch(()=>{});h.textContent="❚❚ Pause"}else{a.pause();h.textContent=`▶ Hear ${castShort(c.name)}`}}}
  $("castback").onclick=()=>{if(window.__castAudio)window.__castAudio.pause();renderCast();top()};$("page").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{renderCast(b.dataset.c);top()});
}


/* ===== network map (2026-12-20; the CPHIMS "Islands" map, concept 1 of the gamify pitch, Anthony's pick) =====
   World > Map (#<course>/map) for a book whose courses.js entry has map:"map.js": courses/<id>/map.js sets window.HALCYON_MAP[id] (its header
   has the shape) and loads with the rest of the book (bookFiles). Read only: every number comes from what the app already keeps, and the map
   stores nothing of its own.
   - Nodes are places, all named by chapter 1. An island (kind "island") is joined once a lit link touches it.
   - A link is dark ("Opens in chapter N", no name) until its chapter is reached (mapReach: as far as the reader has opened, at least 1),
     named but unlit until that chapter is finished (courseFacts, the same test the badges use), then lit. Lit, its color is its exam domain's
     accuracy, the same number the Progress page shows per domain (courseFacts tasks, from mastery(): decisions, chapter quizzes, practice
     exams and practice sets): 80 and up good, 60 to 79 the accent, under 60 frayed and red.
   - A link or a domain chip opens a panel: the domain's accuracy, and the chapter quiz questions missed in that domain, each chapter with a
     button to its quiz (bmJump, as a bookmark would).
   - The gold route: Maria's place (map.here) for each chapter with a decision made, in order, and a marker per chapter there, filled when
     every decision made was the best one. "You are here": the place of the chapter open last (lastplace), else the furthest reached.
   - Fading (phase 2, from the sky concept): the study log (base+905) notes, per day, which chapters' quizzes (q) and decisions (s) were
     worked, and practice exams (m) touch every domain. A lit link whose domain hasn't been worked in 7 days dims, and more after 14. Days
     before the log existed say nothing, so with no log entry for a domain nothing fades. */
const MAPLINE="The hospitals cut off, and the links you've rebuilt";
const MAP={sel:null};
function mapData(c){c=c||COURSE;const M=window.HALCYON_MAP;return c&&c.map&&M&&M[c.id]&&Array.isArray(M[c.id].nodes)?M[c.id]:null}
function mapLinkHTML(){return COURSE&&COURSE.map?`<p class="maplink"><button class="linkbtn" type="button" id="tomap">See it on the network map</button></p>`:""}
async function openMap(tok){const c=COURSE;if(tok==null)tok=navNext();if(TRACK==="full"||TRACK==="ref")save();
  if(!whole(c)){bookWait(c);if(!(await bookWhole(c))){if(tok===NAV)bookFail(c,()=>openMap());return}if(tok!==NAV||COURSE!==c)return}
  clearInterval(mockTimer);MAP.sel=null;renderMap();top()}
function mapState(n){return store.get("c"+keyOf("full",n),null)}
function mapReach(){let r=Math.max(1,storyReach());TRACKS.full.list().forEach(c=>{if(mapState(c.num))r=Math.max(r,c.num)});return r}
function mapHere(reach){const lp=store.get("lastplace."+COURSE.id,null);return lp&&lp.t==="full"&&lp.n<=reach?lp.n:reach}
function mapDoms(F){const out={};DOMS.forEach(d=>out[d]={got:0,max:0,n:0,pct:null});Object.values(F.tasks||{}).forEach(x=>{const o=out[x.d];if(!o)return;o.got+=x.got;o.max+=x.max;o.n+=x.n});
  DOMS.forEach(d=>{const o=out[d];if(o.max)o.pct=Math.round(o.got/o.max*100)});return out}
const mapBand=p=>p==null?"none":p<60?"weak":p<80?"fair":"good";
function mapMissed(d,reach){const out=[];TRACKS.full.list().forEach(c=>{if(c.num>reach)return;const st=mapState(c.num);if(!st||!st.quiz||!Array.isArray(st.quiz.v))return;
  const qs=c.quiz.map((q,qi)=>[q,qi]).filter(([q,qi])=>q.domain===d&&qDone(q,st.quiz.v[qi])&&!qOk(q,st.quiz.v[qi]));if(qs.length)out.push({n:c.num,title:c.title,qs})});return out}
/* the newest study log day each domain was worked: "YYYY-MM-DD", or nothing */
function mapLast(){const by={};TRACKS.full.list().forEach(c=>{by["q"+c.num]=[...new Set(c.quiz.map(q=>q.domain))];by["s"+c.num]=[...new Set(c.scenes.map(x=>x.domain||taskDomain(x.task)))]});by.m=DOMS.slice();
  const last={};Object.entries(logGet().days||{}).forEach(([day,D])=>((D&&D.a)||[]).forEach(code=>(by[code]||[]).forEach(d=>{if(!last[d]||day>last[d])last[d]=day})));return last}
function mapAge(day){const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(day||""),t=/^(\d{4})-(\d\d)-(\d\d)$/.exec(dayKey(Date.now()));if(!m||!t)return null;return Math.round((Date.UTC(+t[1],+t[2]-1,+t[3])-Date.UTC(+m[1],+m[2]-1,+m[3]))/864e5)}
const mapFade=age=>age==null?0:age>=14?2:age>=7?1:0;
/* a link's curve: a quadratic from a to b, bent off the straight line by bend units */
function mapCurve(A,B,bend){const mx=(A.x+B.x)/2,my=(A.y+B.y)/2,dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,cx=mx-dy/L*(bend||0),cy=my+dx/L*(bend||0);
  return {d:`M${A.x} ${A.y}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${B.x} ${B.y}`,at:t=>({x:(1-t)*(1-t)*A.x+2*(1-t)*t*cx+t*t*B.x,y:(1-t)*(1-t)*A.y+2*(1-t)*t*cy+t*t*B.y})}}
/* frayed: the same curve as a zigzag, its points pushed off the line by turns */
function mapFray(cv){const P=[];const n=28;for(let i=0;i<=n;i++){const t=i/n,p=cv.at(t),q=cv.at(Math.min(1,t+0.01)),r=cv.at(Math.max(0,t-0.01)),dx=q.x-r.x,dy=q.y-r.y,L=Math.hypot(dx,dy)||1,o=i===0||i===n?0:(i%2?3.2:-3.2);
  P.push(`${(p.x-dy/L*o).toFixed(1)} ${(p.y+dx/L*o).toFixed(1)}`)}return "M"+P.join("L")}
/* everything the page draws, worked out once */
function mapModel(){const M=mapData(),F=courseFacts(),reach=mapReach(),hereN=mapHere(reach),doms=mapDoms(F),last=mapLast(),N={};M.nodes.forEach(x=>N[x.id]=x);
  const ch=n=>F.chapters.find(x=>x.n===n);
  const links=M.links.map(l=>{const c=ch(l.ch),state=l.ch>reach?"dark":c&&c.done?"lit":"open",D=doms[l.domain]||{pct:null},age=mapAge(last[l.domain]);
    return {...l,A:N[l.a],B:N[l.b],state,pct:D.pct,band:state==="lit"?mapBand(D.pct):null,age,fade:state==="lit"?mapFade(age):0}});
  const joined=new Set();links.filter(l=>l.state==="lit").forEach(l=>{joined.add(l.a);joined.add(l.b)});
  const route=F.chapters.filter(c=>c.n<=reach&&Object.keys(c.picks||{}).length&&M.here[c.n]).sort((a,b)=>a.n-b.n).map(c=>{const made=Object.entries(c.picks).filter(([,p])=>p!=null);
    return {n:c.n,title:c.title,node:M.here[c.n],made:made.length,best:made.filter(([i,p])=>c.best[+i]===p).length,of:c.ids.length,calls:made.map(([i,p])=>({i:+i,best:c.best[+i]===p}))}});
  const first={};DOMS.forEach(d=>{const ls=M.links.filter(l=>l.domain===d).map(l=>l.ch);first[d]=ls.length?Math.min(...ls):null});
  return {M,F,reach,hereN,here:M.here[hereN]?N[M.here[hereN]]:null,doms,last,N,links,joined,route,first}}
function mapLinkLabel(l){const ends=`${l.A.name} to ${l.B.name}`;
  if(l.state==="dark")return `${ends}. Dark. Opens in chapter ${l.ch}.`;
  if(l.state==="open")return `${l.name}, ${ends}. ${l.domain}. Heals when you finish chapter ${l.ch}.`;
  return `${l.name}, ${ends}. ${l.domain}, ${l.pct==null?"no answers yet":l.pct+" percent"}${l.band==="weak"?", frayed":""}${l.fade?`, fading: last worked ${l.age} days ago`:""}.`}
function mapSVG(m){const [W,H]=m.M.view,M=m.M;let s="";
  s+=(M.regions||[]).map(r=>`<text class="mreg" font-size="12" x="${r.x}" y="${r.y}">${esc(r.name)}</text>`).join("");
  if(M.border)s+=`<path class="mborder" d="${M.border}"/>`;
  // the gold route, under the links
  const pts=[];m.route.forEach(r=>{const p=m.N[r.node];if(p&&(!pts.length||pts[pts.length-1]!==p))pts.push(p)});
  const segs=new Set();s+=pts.slice(1).map((p,i)=>{const a=pts[i],k=[a.id,p.id].sort().join("|");if(segs.has(k))return "";segs.add(k);return `<path class="mroute" d="${mapCurve(a,p,16).d}" aria-hidden="true"/>`}).join(""); // each leg once, however often she travels it
  s+=m.links.map(l=>{const cv=mapCurve(l.A,l.B,l.bend);const cls=`mlink s-${l.state}${l.band?" b-"+l.band:""}${l.fade?" fade"+l.fade:""}${MAP.sel&&MAP.sel.dom&&MAP.sel.dom!==l.domain?" mute":""}${MAP.sel&&MAP.sel.link===l.id?" sel":""}`;
    const line=l.band==="weak"?`<path class="mline" d="${mapFray(cv)}"/>`:`<path class="mline" d="${cv.d}"/>`;
    return `<g class="${cls}" data-link="${esc(l.id)}" data-dom="${esc(l.domain)}" tabindex="0" role="button" aria-label="${esc(mapLinkLabel(l))}"><path class="mhit" d="${cv.d}"/>${line}</g>`}).join("");
  s+=M.nodes.map(x=>{const [dx,dy,an]=x.label||[0,24,"middle"],cut=x.kind==="island"&&!m.joined.has(x.id);
    return `<g class="mnode k-${esc(x.kind)}${cut?" cut":""}${m.joined.has(x.id)?" joined":""}" aria-hidden="true">${cut?`<circle class="mcoast" cx="${x.x}" cy="${x.y}" r="15"/>`:""}<circle class="mdot" cx="${x.x}" cy="${x.y}" r="${x.kind==="clinic"?6:8.5}"/><text class="mname" font-size="14" x="${x.x+dx}" y="${x.y+dy}" text-anchor="${an}">${esc(x.name)}</text></g>`}).join("");
  // a marker per chapter on the route, around its place
  const at={};m.route.forEach(r=>{const p=m.N[r.node];if(!p)return;const k=at[r.node]=(at[r.node]||0)+1,a=(205+(k-1)*32)*Math.PI/180,x=p.x+Math.cos(a)*19,y=p.y+Math.sin(a)*19;
    s+=`<path class="mmark${r.made&&r.best===r.made?" best":""}" d="M${x.toFixed(1)} ${(y-4.5).toFixed(1)}l4.5 4.5-4.5 4.5-4.5-4.5z" aria-hidden="true"/>`});
  if(m.here){const h=m.here,busy=[];m.route.forEach(r=>{const p=m.N[r.node];if(p)busy.push(p)});
    const near=[];for(let i=1;i<pts.length;i++){const cv=mapCurve(pts[i-1],pts[i],16);for(let t=0;t<=1;t+=0.1)near.push(cv.at(t))}
    m.links.filter(l=>l.state!=="dark").forEach(l=>{const cv=mapCurve(l.A,l.B,l.bend);for(let t=0;t<=1;t+=0.1)near.push(cv.at(t))});
    // node names as boxes (about 8 units a letter, 16 tall), so the label never lands on a place's name
    const box=(x,y,w,an)=>{const x0=an==="end"?x-w:an==="middle"?x-w/2:x;return {x0,x1:x0+w,y0:y-13,y1:y+3}},hit=(a,b)=>a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1;
    const names=M.nodes.map(x=>{const [dx,dy,an]=x.label||[0,24,"middle"];const n=box(x.x+dx,x.y+dy,x.name.length*8,an);return {x0:n.x0-6,x1:n.x1+6,y0:n.y0-12,y1:n.y1+12}}); // padded: a label that only grazes a name still reads as one two line label on a phone (2026-12-20)
    // seven spots around the ring (four corners, straight right, and a lower pair that clears a name below the place); score each by its clearance from the route and lit links, and drop any that sits on a name
    const C=[[1,-1],[-1,-1],[1,1],[-1,1],[1,0],[-1,2],[1,2]].map(([sx,sy])=>{const tx=h.x+sx*(sy?18:20),ty=h.y+(sy<0?-18:sy>1?48:sy>0?32:5),an=sx>0?"start":"end",b=box(tx,ty,84,an),mx=(b.x0+b.x1)/2,my=ty-5;if(b.x0<4||b.x1>W-4||b.y0<4||b.y1>H-4)return null;
      const d=near.length?Math.min(...near.map(p=>Math.hypot(Math.max(0,Math.abs(p.x-mx)-38),(p.y-my)*1.6))):99;return {tx,ty,an,d:d-(names.some(n=>hit(n,b))?1000:0)}}).filter(Boolean).sort((a,b)=>b.d-a.d);
    const P=C[0]||{tx:h.x+18,ty:h.y-18,an:"start"},tx=P.tx,ty=P.ty,right=P.an==="start";
    s+=`<g class="mhere" aria-hidden="true"><circle class="mring" cx="${h.x}" cy="${h.y}" r="14"/><text class="mhtext" font-size="13" x="${tx}" y="${ty}" text-anchor="${right?"start":"end"}">Maria · Ch ${m.hereN}</text></g>`}
  return `<svg class="mapsvg" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(M.title||"Network map")}. ${m.links.filter(l=>l.state==="lit").length} of ${m.links.length} links healed.">${s}</svg>`}
function mapDomChips(m){return `<div class="mapdoms" role="group" aria-label="Exam domains">${DOMS.map(d=>{const D=m.doms[d],locked=mapLocked(m,d),b=locked?"none":mapBand(D.pct),on=!!(MAP.sel&&MAP.sel.dom===d),fd=mapFade(mapAge(m.last[d]));
  const val=locked?`Opens in chapter ${m.first[d]}`:D.pct==null?"No answers yet":D.pct+"%"+(b==="weak"?" · frayed":"");
  const note=locked?(D.pct!=null?`${D.pct}% so far from your calls`:""):fd&&D.pct!=null?`Fading, ${mapAge(m.last[d])} days`:"";
  return `<button type="button" class="mapdom b-${b}${locked?" locked":""}" data-mdom="${esc(d)}" aria-pressed="${on}"><span class="mdname">${esc(d)}</span><span class="mdval">${val}</span>${note?`<span class="mdnote">${note}</span>`:""}</button>`}).join("")}</div>`}
const mapLocked=(m,d)=>m.first[d]!=null&&m.first[d]>m.reach; // none of the domain's links reached yet: no band, no frayed
function mapDomPanel(m,d){const D=m.doms[d],b=mapBand(D.pct),miss=mapMissed(d,m.reach),age=mapAge(m.last[d]);
  if(mapLocked(m,d))return `<p>Its links open in chapter ${m.first[d]}.${D.pct!=null?` So far you're at ${D.pct} percent from ${D.n} answer${D.n===1?"":"s"} in your calls and quizzes. It colors the links once they open.`:""}</p>`;
  const line=D.pct==null?"No answers in this domain yet.":`${D.pct} percent right, from ${D.n} answer${D.n===1?"":"s"} across decisions, quizzes and practice.`+(b==="weak"?" Under 60, so its links show frayed.":b==="fair"?" Close. 80 makes its links run clean.":"");
  const fade=age==null?"":age>=7?` Last worked ${age} days ago, so its links are fading. A quiz retake or a practice set brings them back.`:` Last worked ${age===0?"today":age===1?"yesterday":age+" days ago"}.`;
  return `<p>${line}${fade}</p>${b==="weak"&&miss.length?`<p class="mdsub">Questions you missed</p>${miss.map(g=>`<div class="mapmiss"><p class="prog">Chapter ${g.n}, ${esc(g.title)}</p><ol>${g.qs.map(([q])=>`<li>${q.q}</li>`).join("")}</ol><button type="button" class="btn small ghost" data-mquiz="${g.n}">Go to the chapter ${g.n} quiz</button></div>`).join("")}`:b==="weak"?`<p class="prog">No missed chapter quiz questions here. The misses are in decisions or practice. Practice sets on the Progress page cover them.</p>`:""}`}
function mapDetail(m){const sel=MAP.sel;
  if(sel&&sel.link){const l=m.links.find(x=>x.id===sel.link);if(!l)return "";
    if(l.state==="dark")return `<h3 tabindex="-1" id="mdhead">Not reached yet</h3><p>${esc(l.A.name)} to ${esc(l.B.name)}. Opens in chapter ${l.ch}.</p>`;
    return `<h3 tabindex="-1" id="mdhead">${esc(l.name)}</h3><p class="prog">${esc(l.A.name)} to ${esc(l.B.name)} · ${esc(l.domain)} · chapter ${l.ch}</p><p>${esc(l.note)}</p><p>${l.state==="open"?`Heals when you finish chapter ${l.ch}.`:"Healed."}</p><p class="mdsub">${esc(l.domain)}</p>${mapDomPanel(m,l.domain)}`}
  if(sel&&sel.dom)return `<h3 tabindex="-1" id="mdhead">${esc(sel.dom)}</h3>${mapDomPanel(m,sel.dom)}<p class="prog">Its links: ${m.links.filter(l=>l.domain===sel.dom).map(l=>l.state==="dark"?`one opens in chapter ${l.ch}`:esc(l.name)+(l.state==="lit"?", healed":", not healed yet")).join("; ")}.</p>`;
  const lit=m.links.filter(l=>l.state==="lit").length;
  return `<h3 tabindex="-1" id="mdhead">${m.here?`Maria is in ${esc(m.here.name)}, chapter ${m.hereN}`:"The network"}</h3><p>${lit} of ${m.links.length} links healed. Finish a chapter to heal its link. Its color is how you're doing in that exam domain. Tap a link or a domain for more.</p>`}
function mapList(m){return `<h2>The map in words</h2><ul class="maplist">${m.links.map(l=>`<li class="ms-${l.state}${l.band?" b-"+l.band:""}"><button type="button" class="linkbtn" data-mlink="${esc(l.id)}">${l.state==="dark"?`${esc(l.A.name)} to ${esc(l.B.name)}`:esc(l.name)}</button> <span class="prog">${l.state==="dark"?`Opens in chapter ${l.ch}`:`${esc(l.A.name)} to ${esc(l.B.name)}, ${esc(l.domain)}. `+(l.state==="open"?`Heals when you finish chapter ${l.ch}`:`Healed, ${l.pct==null?"no answers yet":l.pct+"%"}${l.band==="weak"?", frayed":""}${l.fade?`, fading (${l.age} days)`:""}`)}</span></li>`).join("")}</ul>
  ${m.route.length?`<h2>Your route</h2><ol class="maproute">${m.route.map(r=>{const c=TRACKS.full.list().find(x=>x.num===r.n),N=m.N[r.node];
    return `<li><details><summary>Chapter ${r.n}, ${esc(r.title)}, in ${esc(N?N.name:"")}: ${r.best} of ${r.made} best calls</summary><ul>${r.calls.map(x=>`<li>${esc(c&&c.scenes[x.i]?c.scenes[x.i].title:"Decision "+(x.i+1))}: <span class="pill ${x.best?"mbest":"mown"}">${x.best?"Best call":"Your call"}</span></li>`).join("")}</ul></details></li>`}).join("")}</ol>`:""}`}
function renderMap(){setTimeout(ambSync,0);setTimeout(navSync,0);
  TRACK="map";$("railgame").hidden=true;$("mockcard").hidden=true;
  if(!mapData()){renderCast();return}
  const m=mapModel();
  $("page").innerHTML=worldHead("map")+worldPanel("map",`<div class="story"><p>Every hospital starts the book cut off. Finish a chapter and its link heals. Its color is how you're doing in that exam domain, and your calls leave a gold route.</p></div>
    <div class="mapwrap"><div class="mapfig">${mapSVG(m)}
      <ul class="mapkey" aria-label="Key"><li><svg class="mk" viewBox="0 0 28 12" aria-hidden="true"><path class="mk-lit" d="M2 6H26"/></svg>Healed</li><li><svg class="mk" viewBox="0 0 28 12" aria-hidden="true"><path class="mk-weak" d="M2 6L5 3L8 9L11 3L14 9L17 3L20 9L23 3L26 6"/></svg>Frayed, under 60%</li><li><svg class="mk" viewBox="0 0 28 12" aria-hidden="true"><path class="mk-dark" d="M2 6H26"/></svg>Not reached</li><li><svg class="mk" viewBox="0 0 28 12" aria-hidden="true"><path class="mk-route" d="M2 6H26"/><path class="mk-mark" d="M14 1.5l4.5 4.5-4.5 4.5-4.5-4.5z"/></svg>Your route and calls</li><li><svg class="mk" viewBox="0 0 28 12" aria-hidden="true"><circle class="mk-here" cx="14" cy="6" r="4.5"/></svg>Maria, you are here</li></ul></div>
      <div class="mapside">${mapDomChips(m)}<section class="card mapdetail" id="mapdetail" aria-live="polite">${mapDetail(m)}</section></div></div>
    ${mapList(m)}`);
  worldWire();
  const pg=$("page"),pick=(sel,focus)=>{MAP.sel=sel;renderMap();const h=$("mdhead");if(focus&&h)h.focus({preventScroll:false})};
  pg.querySelectorAll("g.mlink").forEach(g=>{const go=()=>pick(MAP.sel&&MAP.sel.link===g.dataset.link?null:{link:g.dataset.link});g.onclick=go;
    g.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();const id=g.dataset.link;go();const again=$("page").querySelector(`g.mlink[data-link="${id}"]`);if(again)again.focus()}}});
  pg.querySelectorAll("[data-mdom]").forEach(b=>b.onclick=()=>{const d=b.dataset.mdom;pick(MAP.sel&&MAP.sel.dom===d?null:{dom:d});const nb=$("page").querySelector(`[data-mdom="${d}"]`);if(nb)nb.focus()});
  pg.querySelectorAll("[data-mlink]").forEach(b=>b.onclick=()=>pick({link:b.dataset.mlink},true));
  pg.querySelectorAll("[data-mquiz]").forEach(b=>b.onclick=()=>{const n=+b.dataset.mquiz;REVISIT={co:COURSE.id,n,arm:true};bmJump({tr:"full",n,p:"quiz"})});
}

/* ===== field guide (prototype 2026-10-17) =====
   Pictures of the places and machines a book keeps naming, to glance at while listening. A course's guide file sets
   window.HALCYON_GUIDE[course id] (PMP: courses/pmp/guide.js, loaded by pmpLoad; its header has the entry shape). #<course>/guide lists the
   entries and #<course>/guide/<id> opens one. A level shows once the reader has reached its chapter (fgReach: the furthest Full Course
   chapter finished, started or open now, at least 1; everything with the cast page's spoilers switch on). An svg part marked data-from="N"
   is dropped until chapter N. An entry with nothing reached shows only "Unlocks in chapter N".
   On a chapter page, fgLink links the first mention of each unlocked entry's alias to a sheet (fgSheet). The link wraps whole words (it
   grows to the spaces around the match), so the page's text and its word boundaries are unchanged: wrapWords and the
   narration alignment see the same words, and the narration itself is built from the chapter files (tools/pages.mjs), never the page.
   Glossary (2026-12-20): an entry {kind:"term"} with no svg, photo or scene is a term (fgTerm): a text sheet, its kicker, what, and its
   levels under "On the exam", no picture box, no thumbnail in the list. A guide of terms only is the book's Glossary (World tab, back link).
   Any book loads courses/<id>/guide.js once its courses.js entry has guide:"guide.js" (bookFiles, the later batch); CPHIMS does. */
const FG={id:null,inert:null,ret:null};
function fgList(){const G=window.HALCYON_GUIDE;return COURSE&&G&&Array.isArray(G[COURSE.id])?G[COURSE.id]:[]}
function fgReach(){if(store.get("spoilers",false))return 99;let r=Math.max(1,storyReach());if(TRACKS.full)TRACKS.full.list().forEach(c=>{if(store.get("c"+keyOf("full",c.num),null))r=Math.max(r,c.num)});if(TRACK==="full"&&CH)r=Math.max(r,CH.num);return r}
const fgFirst=e=>Math.min(...e.levels.map(l=>l.from));
const fgTerm=e=>e.kind==="term"&&!e.svg&&!(e.photo&&e.photo.src)&&!(e.scene&&e.scene.src);
const fgName=()=>{const L=fgList();return L.length&&L.every(fgTerm)?"Glossary":"Places and things"};
const fgFig=(e,r)=>e.svg?`<figure class="fgfig">${fgSvg(e,r)}</figure>`:""; // no svg, no empty picture box
const fgLevels=(e,r)=>e.levels.filter(l=>l.from<=r);
function fgSvg(e,r){if(!e.svg)return "";const d=document.createElement("div");d.innerHTML=e.svg;d.querySelectorAll("[data-from]").forEach(x=>{if(+x.dataset.from>r)x.remove()});return d.innerHTML}
/* Field guide media (2026-10-17; sources, licenses and credits in art/guide/sources.json). An entry may carry a painted scene (e.scene,
   shown only from chapter e.scene.from, its svg labels laid over it in the picture's own viewBox) and a real world photo (e.photo,
   "In real life": caption and credit under it). Both are optional; width and height are set so nothing shifts while they load. */
/* a picture entry with no drawing of its own (Two Minutes Dead, 2026-12-29): the painting stands in, on the list's small card (scene.at is the part it shows) and in the sheet */
const fgThumb=(e,r)=>{const s=e.scene;return fgSvg(e,r)||(s&&s.src&&r>=(+s.from||1)?`<img src="${esc(s.src)}" alt="" ${fgDim(s)} loading="lazy" decoding="async"${s.at?` style="object-position:${esc(s.at)}"`:""}>`:"")};
const fgDim=m=>`width="${+m.w||0}" height="${+m.h||0}"`;
const fgCredit=(m,lead)=>m.credit?`<span class="fgcredit">${lead?esc(lead)+" ":""}${esc(m.credit)}</span>`:"";
function fgScene(e,r){const s=e.scene;if(!s||!s.src||r<(+s.from||1))return "";const d=document.createElement("div");d.innerHTML=s.overlay||"";d.querySelectorAll("[data-from]").forEach(x=>{if(+x.dataset.from>r)x.remove()});
  return `<figure class="fgscene" data-fgscene="${esc(e.id)}"><div class="fgscenebox" style="aspect-ratio:${+s.w||16}/${+s.h||9}"><img src="${esc(s.src)}" alt="${esc(s.alt||"")}" ${fgDim(s)} loading="lazy" decoding="async"><div class="fgover">${d.innerHTML}</div></div>
    <figcaption>${s.caption?`<span>${esc(s.caption)}</span> `:""}${fgCredit(s)}</figcaption></figure>`}
function fgPhoto(e){const p=e.photo;if(!p||!p.src)return "";
  return `<h2>In real life</h2><figure class="fgphoto" data-fgphoto="${esc(e.id)}"><img src="${esc(p.src)}" alt="${esc(p.alt||"")}" ${fgDim(p)} loading="lazy" decoding="async">
    <figcaption>${p.caption?`<span>${esc(p.caption)}</span> `:""}${fgCredit(p,"Photo:")}</figcaption></figure>`}
function fgPhotoThumb(e){const p=e.photo;if(!p||!p.src)return "";
  return `<figure class="fgpthumb" data-fgphoto="${esc(e.id)}"><img src="${esc(p.src)}" alt="${esc(p.alt||"")}" width="96" height="72" loading="lazy" decoding="async"><figcaption><b>In real life.</b> ${esc(p.caption||"")} ${fgCredit(p,"Photo:")}</figcaption></figure>`}
function fgLevelsHTML(e,r){if(fgTerm(e))return `<div class="story">${fgLevels(e,r).map(l=>`<p>${esc(l.text)}</p>`).join("")}</div>`;const by=new Map();fgLevels(e,r).forEach(l=>{if(!by.has(l.from))by.set(l.from,[]);by.get(l.from).push(l.text)});
  return [...by].map(([n,t])=>`<h3 class="fgch">Chapter ${n}</h3><div class="story">${t.map(x=>`<p>${esc(x)}</p>`).join("")}</div>`).join("")}
function renderFieldGuide(id){setTimeout(ambSync,0);setTimeout(navSync,0);fgClose(false);
  TRACK="fguide";$("railgame").hidden=true;$("mockcard").hidden=true;const L=fgList(),r=fgReach(),e=id?L.find(x=>x.id===id):null;FG.id=e?e.id:null;
  if(!L.length){renderCast();return} // no field guide: World is just People
  if(!e){const done=store.get("spoilers",false)?"everything (spoilers on)":`chapter ${r}`,gl=fgName()==="Glossary";
    $("page").innerHTML=worldHead("places")+worldPanel("places",`<div class="story"><p>${gl?"The terms the exam uses, in plain words, and what each one means on the exam.":"Pictures of the places and machines the story keeps naming, to look at while you "+(COURSE.textOnly?"read.":"listen.")} Entries fill in as you read, so nothing gets spoiled. You've reached ${done}.</p></div>
    <div class="fggrid" id="fggrid">${L.map(x=>{const lv=fgLevels(x,r);return lv.length?`<button class="fgcard${fgTerm(x)?" fgterm":""}" type="button" data-fg="${esc(x.id)}">${fgTerm(x)?"":`<span class="fgthumb" aria-hidden="true"${x.bg?` style="background:${esc(x.bg)}"`:""}>${fgThumb(x,r)}</span>`}<span class="fgtext"><b>${esc(x.title)}</b><span class="prog">${esc(x.kicker||"")}</span></span></button>`
      :`<button class="fgcard fglocked" type="button" disabled data-fglocked="${esc(x.id)}"><span class="fgtext"><b>Not reached yet</b><span class="prog">Unlocks in chapter ${fgFirst(x)}</span></span></button>`}).join("")}</div>
    <label class="chk prog mt4"><input type="checkbox" id="spoil" ${store.get("spoilers",false)?"checked":""}> Show everything, including spoilers</label>`);worldWire();
    $("page").querySelectorAll("[data-fg]").forEach(b=>b.onclick=()=>{renderFieldGuide(b.dataset.fg);top()});$("spoil").onchange=ev=>{store.set("spoilers",ev.target.checked);renderFieldGuide()};return}
  const lv=fgLevels(e,r),nx=e.levels.map(l=>l.from).filter(n=>n>r).sort((a,b)=>a-b)[0];
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" id="fgback" type="button">${fgName()}</button>${lv.length&&e.kicker?` · ${esc(e.kicker)}`:""}</div>`+(!lv.length?"":fgTerm(e)
    ?`<h1>${esc(e.title)}</h1><div class="story"><p>${esc(e.what)}</p></div><h2>On the exam</h2>${fgLevelsHTML(e,r)}${nx?`<p class="prog">More unlocks in chapter ${nx}.</p>`:""}`
    :`<h1>${esc(e.title)}</h1>${fgFig(e,r)}${fgScene(e,r)}<h2>What it is</h2><div class="story"><p>${esc(e.what)}</p></div>${fgPhoto(e)}<h2>So far in the story</h2>${fgLevelsHTML(e,r)}${nx?`<p class="prog">More unlocks in chapter ${nx}.</p>`:""}`)+(lv.length?""
    :`<h1>Not reached yet</h1><p class="prog">Unlocks in chapter ${fgFirst(e)}.</p>`);
  $("fgback").onclick=()=>{renderFieldGuide();top()}}
function fgSheet(id,from){const e=fgList().find(x=>x.id===id);if(!e)return;const r=fgReach();if(!fgLevels(e,r).length)return;fgClose(false);
  const back=document.createElement("div");back.className="wback";back.id="fgshade";back.onclick=()=>fgClose(true);
  const el=document.createElement("section");el.className="wpanel fgsheet";el.id="fgsheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","fgtitle");el.tabIndex=-1;
  el.innerHTML=`<div class="whead"><h2 id="fgtitle" tabindex="-1">${esc(e.title)}</h2><button type="button" class="btn ghost small" id="fgclose">Close</button></div>
    ${fgTerm(e)?`${e.kicker?`<div class="kicker">${esc(e.kicker)}</div>`:""}<p class="fgwhat">${esc(e.what)}</p><h3 class="wsub">On the exam</h3>`
      :`${fgFig(e,r)||fgScene(e,r)}<p class="fgwhat">${esc(e.what)}</p>${fgPhotoThumb(e)}<h3 class="wsub">So far in the story</h3>`}${fgLevelsHTML(e,r)}
    <div class="bar"><button type="button" class="btn small" id="fgfull">Open the full page</button></div>`;
  FG.inert=[...document.body.children].filter(x=>!x.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(x.tagName));FG.inert.forEach(x=>x.inert=true);
  document.body.append(back,el);FG.ret=from||null;
  $("fgclose").onclick=()=>fgClose(true);
  $("fgfull").onclick=()=>{fgClose(false);if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderFieldGuide(e.id);top()};
  el.addEventListener("keydown",ev=>{if(ev.key==="Escape"){ev.preventDefault();fgClose(true);return}if(ev.key==="Tab"){const f=[...el.querySelectorAll("button")].filter(b=>b.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(ev.shiftKey&&(document.activeElement===a||document.activeElement===$("fgtitle"))){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus()}}});
  $("fgtitle").focus()}
function fgClose(restore){const p=$("fgsheet"),b=$("fgshade");if(!p&&!b)return;if(p)p.remove();if(b)b.remove();(FG.inert||[]).forEach(x=>x.inert=false);FG.inert=null;
  const t=FG.ret;FG.ret=null;if(restore&&t&&t.isConnected)t.focus()}
/* fgLink is run again when the whole book arrives (wholeArrived), often after the narration has wrapped the page's words in span.w: an entry
   already linked is skipped, and a match is found in the paragraph's whole text, so a link can hold whole word spans (it never splits one,
   so wrapIn finds the same words). A match that runs into or out of a speaker tag (span.said) or a link is left alone; one wholly inside a
   speaker tag is linked inside it, the tag kept. */
function fgLink(){const pg=$("page");if(!pg||!(TRACK==="full"||TRACK==="ref")||!CH)return;const r=fgReach(),on=new Set([...pg.querySelectorAll("a.fglink")].map(a=>a.dataset.fg)),
    ents=fgList().filter(e=>!on.has(e.id)&&fgLevels(e,r).length&&(e.aliases||[]).length);
  if(ents.length){const ps=[...pg.querySelectorAll(".story p")].filter(p=>!p.closest(".prop,.choice,button,a,.recap,.rcatch,.rnote,.wpanel"));
    const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    ents.forEach(e=>{const re=new RegExp(`(^|[^A-Za-z0-9])(${e.aliases.map(rx).join("|")})(?![A-Za-z0-9])`,"gi");for(const p of ps)if(fgLinkIn(p,e,re))break})}
  pg.querySelectorAll("a.fglink").forEach(a=>a.onclick=ev=>{ev.preventDefault();ev.stopPropagation();fgSheet(a.dataset.fg,a)})}
function fgLinkIn(p,e,re){const tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),seg=[];let v="",nd,m;
  while((nd=tw.nextNode())){const no=!!nd.parentNode.closest("a,button");seg.push([nd,v.length,no]);v+=no?"\0".repeat(nd.nodeValue.length):nd.nodeValue} // a link's text can't match
  const at=(i,end)=>seg.find(([n,o])=>end?i>o&&i<=o+n.nodeValue.length:i>=o&&i<o+n.nodeValue.length);
  const w=(n,first)=>{const u=n.parentNode;return u.classList&&u.classList.contains("w")&&(first?u.firstChild:u.lastChild)===n};
  re.lastIndex=0;while((m=re.exec(v))){let s=m.index+m[1].length,t=s+m[2].length;while(s>0&&!/[\s\0]/.test(v[s-1]))s--;while(t<v.length&&!/[\s\0]/.test(v[t]))t++; // whole words only
    const A=at(s),Z=at(t,true);if(!A||!Z||A[2]||Z[2])continue;const g=document.createRange();g.setStart(A[0],s-A[1]);g.setEnd(Z[0],t-Z[1]);
    if(s===A[1]&&w(A[0],true))g.setStartBefore(A[0].parentNode);if(t===Z[1]+Z[0].nodeValue.length&&w(Z[0],false))g.setEndAfter(Z[0].parentNode); // whole word spans
    if(g.cloneContents().querySelector(".said,a,button"))continue; // across a speaker tag's edge (or holding one): leave it
    const a=document.createElement("a");a.className="fglink";a.href=`#${COURSE.id}/guide/${e.id}`;a.dataset.fg=e.id;a.setAttribute("aria-haspopup","dialog");
    try{g.surroundContents(a)}catch(x){continue}return true}
  return false}
window.__fg={link:()=>fgLink(),wrap:sel=>wrapWords(sel).length}; // for tests/glossary.spec.mjs


/* #labtest: every fixture lab in tools/lab_fixture.js on one page, for checking lab kinds no course uses yet. Saved on this device only. */
/* ===== exam week review (2026-10-25) =====
   One on screen page for the last days before the exam (never narrated): formulas, key terms, what the exam wants, agile vs predictive.
   A course's review file sets window.HALCYON_REVIEW[course id] (PMP: courses/pmp/review.js, loaded by pmpLoad; its header has the shape).
   Other books load courses/<id>/review.js from their scripts list in courses.js (Hearth and The Copilot Rollout, 2026-10-25). A book's
   sections default to PMP's four; D.sections ([[id, title, kind]], data in D[id]) sets its own. Kinds: formulas, terms, rules, contrasts
   (labels from it.l, else D.vs, else Predictive and Agile; text from it.a and it.b, else it.pred and it.agile) and list (groups of
   {name, where?, d} items, like formulas without the formula line).
   #<course>/review opens it, from the button in the home page's Practice exam card; a book without an entry has neither.
   Each item links to the lesson that teaches it (rvGo: openLesson, then the lesson section), labeled with that section's own heading. */
/* ===== a book's own pages (Caution Three's drills, test day page and roadbook, 2026-12-24) =====
   A book whose courses.js entry has pages:["drill",...] may set window.HALCYON_PAGES[course id] in its later files: {pages:{name:{draw(root,args,env),wide}}, and
   any of home(env), progress(env), chapter(n,where,env), aid(q,env) (HTML for the course home, the Progress page, a chapter's lesson and ending, and under an
   exam item) and mastery(m,env)}. #<course>/<name>/<args> opens one. Any button with data-xp="name/arg" goes there. With no pages field, nothing here runs.
   env is all a page gets: it never touches the engine's state. get and put read and write the book's own records (base + a number from 901 up), synced like
   every other one. */
const XP={at:[],busy:false};
function xpOf(){return COURSE&&Array.isArray(COURSE.pages)&&(window.HALCYON_PAGES||{})[COURSE.id]||null}
function xpEnv(){const c=COURSE;return {course:c,esc,paras,fig:figHTML,pic:optHTML,mount:el=>{if(window.HalcyonFigs&&HalcyonFigs.mount)HalcyonFigs.mount(el)},order:window.HalcyonOrder,tasks:TASKNAMES,mastery:()=>mastery(),pct:pctOf,
  get:k=>store.get("c"+(c.base+k),null),put:(k,rec)=>{store.set("c"+(c.base+k),rec);if(SYNC)SYNC(c.base+k,rec);badgeSoon()},
  chapters:()=>TRACKS.full.list().map(ch=>{const st=load("full",ch.num);return {num:ch.num,title:ch.title,done:!!st&&(!!st.doneAt||(st.pos||0)>=steps(ch).length-1),scenes:ch.scenes.map((sc,i)=>{const p=st&&st.picks?st.picks[i]:undefined;return {id:sc.id,title:sc.title||sc.task,task:sc.task,s:p===undefined?null:sc.opts[p].s}})}}),
  open:openXp,chapter:n=>openChapter("full",n),scene:(n,i)=>{openChapter("full",n);const p=steps(CH).findIndex(x=>x.k==="scene"&&x.i===i);S.max=Math.max(S.max||0,p);fullGo(p,true)},practice:t=>startPractice(t),progress:()=>{renderDash();top()},top}}
function xpHTML(k,...a){const P=xpOf();if(!P||typeof P[k]!=="function")return "";try{return P[k](...a,xpEnv())||""}catch(e){console.error(e);return ""}}
function openXp(name,...args){if((TRACK==="full"||TRACK==="ref")&&CH&&S)save();clearInterval(mockTimer);TRACK="xp";XP.at=[name,...args.filter(x=>x!==undefined&&x!=="")];render();top()}
function renderXp(){const P=xpOf(),pg=P&&P.pages&&P.pages[XP.at[0]];if(!pg){TRACK=null;renderHome();return}CH=null;$("railgame").hidden=true;$("mockcard").hidden=true;setTimeout(ambSync,0);const root=document.createElement("div");root.className="xpg xpg-"+XP.at[0];$("page").replaceChildren(root);
  pg.draw(root,XP.at.slice(1),xpEnv());xpEnv().mount(root)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-xp]");if(!b||!xpOf())return;e.preventDefault();openXp(...b.dataset.xp.split("/"))});

const RV={y:0};
function rvData(){const R=window.HALCYON_REVIEW;return COURSE&&R&&R[COURSE.id]||null}
function rvLink(it){if(it.mock)return hasMock()?`<button class="linkbtn rvgo" type="button" data-rvmock="1">Taught in the practice exam</button>`:"";
  const c=TRACKS.full.list().find(x=>x.num===it.ch);if(!c)return "";const s=c.lesson&&c.lesson.sections[it.sec];
  return `<button class="linkbtn rvgo" type="button" data-rvch="${c.num}" data-rvsec="${s?+it.sec:-1}">Chapter ${c.num}${s?": "+esc(s.h):", the lesson"}</button>`}
function rvGo(n,sec){RV.y=scrollY;openLesson(n,sec);const pg=$("page");if(!pg)return;
  const d=document.createElement("p");d.className="backlink";d.innerHTML=`<button class="linkbtn" type="button" id="rvback">← Back to the exam week review</button>`;pg.prepend(d);$("rvback").onclick=()=>{renderReview();scrMine(700);window.scrollTo(0,RV.y)};
  const el=sec>=0?pg.querySelector(`section.lesson[data-sec="${sec}"]`):null;if(el){const t0=performance.now(),go=()=>{scrMine(700);el.scrollIntoView({block:"start"})};go();
    /* the page above it can still grow for a moment (fonts, pictures, the card at the top): hold the heading in place until it settles or the reader touches something */
    const t=setInterval(()=>{if(performance.now()-t0>2000||SWU.touch>t0||!el.isConnected)return clearInterval(t);const m=parseFloat(getComputedStyle(el).scrollMarginTop)||0;if(Math.abs(el.getBoundingClientRect().top-m)>3&&scrollY+innerHeight<document.documentElement.scrollHeight-3)go()},150)}}
function renderReview(){setTimeout(ambSync,0);const D=rvData();if(!D){renderHome();return}TRACK="review";CH=null;setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;
  const sec=(id,title,html)=>`<section class="rvsec" id="rv-${id}" aria-labelledby="rvh-${id}"><h2 id="rvh-${id}">${title}</h2>${html}</section>`;
  const S=D.sections||[["formulas","The formulas","formulas"],["terms","Key terms","terms"],["rules","What the exam wants","rules"],["contrasts","Agile vs. predictive","contrasts"]];
  const K={
    formulas:L=>L.map(g=>`<h3 class="rvgroup">${esc(g.group)}</h3>${g.note?`<p class="rvnote">${esc(g.note)}</p>`:""}<div class="rvlist">${g.items.map(it=>`<div class="rvitem" data-rvitem="formula"><b>${esc(it.name)}</b><code class="rvf">${esc(it.f)}</code><p>${esc(it.means)}</p><p class="rvex"><span class="prog">Example:</span> ${esc(it.ex)}</p>${rvLink(it)}</div>`).join("")}</div>`).join(""),
    list:L=>L.map(g=>`<h3 class="rvgroup">${esc(g.group)}</h3>${g.note?`<p class="rvnote">${esc(g.note)}</p>`:""}<div class="rvlist">${g.items.map(it=>`<div class="rvitem" data-rvitem="list"><b>${esc(it.name)}</b>${it.where?`<span class="prog rvwhere">${esc(it.where)}</span>`:""}<p>${esc(it.d)}</p>${rvLink(it)}</div>`).join("")}</div>`).join(""),
    terms:L=>L.map(g=>`<h3 class="rvgroup">${esc(g.group)}</h3><dl class="terms rvterms">${g.items.map(it=>`<dt data-rvitem="term">${esc(it.t)}</dt><dd>${esc(it.d)} ${rvLink(it)}</dd>`).join("")}</dl>`).join(""),
    rules:L=>`<ol class="rvrules">${L.map(it=>`<li data-rvitem="rule"><b>${esc(it.r)}</b> ${esc(it.why)} ${rvLink(it)}</li>`).join("")}</ol>`,
    contrasts:L=>`<div class="rvlist">${L.map(it=>{const l=it.l||D.vs||["Predictive","Agile"];return `<div class="rvitem rvvs" data-rvitem="contrast"><b>${esc(it.topic)}</b><div class="rvcols"><div><span class="kicker">${esc(l[0])}</span><p>${esc(it.a!==undefined?it.a:it.pred)}</p></div><div><span class="kicker">${esc(l[1])}</span><p>${esc(it.b!==undefined?it.b:it.agile)}</p></div></div>${rvLink(it)}</div>`}).join("")}</div>`};
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" type="button" id="rvhome">${esc(COURSE.title)}</button> · Practice exam</div><h1>Exam week review</h1>
    <div class="story">${D.intro.map(p=>`<p>${esc(p)}</p>`).join("")}</div>
    <nav class="rvjump" aria-label="On this page">${S.map(([id,t])=>`<button class="btn small ghost" type="button" data-rvjump="${id}">${t}</button>`).join("")}</nav>
    ${S.map(([id,t,k])=>sec(id,t,K[k||id](D[id]))).join("")}
    ${hasMock()||wrData()?`<div class="bar">${hasMock()?`<button class="btn" type="button" id="rvmock">Open the practice exam</button>`:""}${wrData()?`<button class="btn ghost" type="button" id="rvwrite">Practice Argumentative Writing</button>`:""}</div>`:""}`;
  const pg=$("page");$("rvhome").onclick=()=>{renderHome();top()};if($("rvmock"))$("rvmock").onclick=()=>openMock();if($("rvwrite"))$("rvwrite").onclick=()=>openWriting(null);
  pg.querySelectorAll("[data-rvjump]").forEach(b=>b.onclick=()=>{const el=$("rv-"+b.dataset.rvjump);if(el){scrMine(700);el.scrollIntoView({block:"start",behavior:"smooth"})}});
  pg.querySelectorAll("[data-rvch]").forEach(b=>b.onclick=()=>rvGo(+b.dataset.rvch,+b.dataset.rvsec));pg.querySelectorAll("[data-rvmock]").forEach(b=>b.onclick=()=>openMock())}
function renderLabTest(){TRACK="labtest";$("railgame").hidden=true;$("mockcard").hidden=true;const L=(window.HALCYON_LABS||{}).__fixture||[];const st=store.get("labtest",{});
  $("page").innerHTML=`<div class="kicker">Lab test page</div><h1>Lab fixtures</h1><p class="lead">Test data for lab kinds. Answers save on this device only.</p>${L.map(l=>`<section class="lab" id="lab-${esc(l.id)}"></section>`).join("")}`;
  L.forEach((l,k)=>HalcyonLab.mount($("lab-"+l.id),l,st[l.id]||(st[l.id]={q:{}}),{R:x=>x,paras,mentor:"Fixture",k,n:L.length,save:()=>store.set("labtest",st)}))}
/* how long a chapter runs in this book, from its own audiobook.json: "In No Cure, No Pay, a chapter runs 35 to 37 minutes. " Nothing recorded: says so */
function edLen(B,ed){const L=Object.values((B&&B.full)||{}).map(x=>x&&x[ed]&&x[ed].min).filter(x=>x>0).map(Math.round),t=COURSE.full_title||COURSE.title;if(!L.length)return ed==="story"?`${t} isn't recorded yet. `:"";
  const a=Math.min(...L),b=Math.max(...L);return `In ${t}, a chapter runs ${a===b?a:`${a} to ${b}`} minutes. `}
async function edLenFill(){const c=COURSE,B=await bookManifest();if(TRACK!=="guide"||COURSE!==c)return;$("page").querySelectorAll("[data-edlen]").forEach(e=>{e.textContent=edLen(B,e.dataset.edlen)})}
function renderGuide(){setTimeout(ambSync,0);TRACK="guide";setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;
  $("page").innerHTML=`<div class="kicker">Help</div><h1>How to use it</h1><div class="story guide"><p>Two ways to take in each chapter: read it and play it yourself, or let it play like an audiobook. Your place is saved to your account, so you can stop on your desktop and pick up on your phone.</p>
  <h2>How the stories work</h2><dl>
   <dt>Choose your path</dt><dd>Every course is a novel with an exam hidden inside it. You play the lead. When a decision comes up, you pick what they do, and the story goes where you sent it. People react to your call, later scenes can change, and so can the way the chapter ends. Then your mentor tells you what the best answer was and why, the way the exam would see it.</dd>
   <dt>Your path and the best path</dt><dd>Reading, you get your own path, good calls and bad ones. The Audiobook plays the best path, the version where the lead gets every call right, and it always has the good ending.</dd>
   <dt>Ways to take it in</dt><dd>Most people <b>read and decide</b>. Tap ▶ Listen on any page if you'd rather hear it. Turn on <b>Focus mode</b> if the scores pull you out of the story; it hides them and saves the lesson for the end. In the car, use the <b>Audiobook</b>. <b>Story only</b> is just the novel. <b>Story + lessons</b> adds the teaching and pauses at each decision so you can guess before you hear the answer.</dd>
   <dt>A good way to use it</dt><dd>Read and decide the first time through, so your own calls get tested. Use the Audiobook in the car to hear the story again with the right answers. Before the exam, work the quizzes, the practice exam, and the study plan on the Progress page.</dd>
   <dt>About this book</dt><dd>Not sure which book to start? Each one has an About page that reads like the back cover. Tap "About this book" on its Library card or at the top of its home page.</dd>
   <dt>Coming next</dt><dd>New chapters and new books. We won't spoil any of it. <button class="linkbtn" type="button" id="guideup">See what's coming</button></dd>
  </dl>
  <h2>Reading a chapter</h2><dl>
   <dt>▶ Listen (bar at the bottom)</dt><dd>Reads the page you're on aloud and highlights each word as it goes. Pausing, switching pages or switching devices keeps your spot. Tap any word to listen from there.</dd>
   <dt><span class="key">⟲ 10</span> and <span class="key">30 ⟳</span></dt><dd>Back 10 seconds for a quick refresher, or ahead 30. Your lock screen and car controls skip too.</dd>
   <dt>Speed</dt><dd>0.8x to 1.5x. Remembered for next time.</dd>
   <dt>Where am I?</dt><dd>The button at the top of every page. It tells you what's happened so far and who's who, and never gives away what's ahead.</dd>
   <dt>Contents</dt><dd>Tap the page count at the top (like 2 of 19) and pick Contents, or use the list under the chapter in the side menu, to jump to any part. A check mark means you've finished it. On a lesson, Mark as read checks it off. The lesson, drills and quiz are always open. Decisions open in order as you answer them, so the story doesn't spoil. A lab that uses a big moment waits until you've read that far.</dd>
   <dt>⏮ and ⏭</dt><dd>Previous and next page. In the Audiobook they jump scene to scene.</dd>
   <dt>Keep going</dt><dd>When a page finishes, it turns to the next one on its own. Decisions still wait for you to pick.</dd>
   <dt>Bookmarks and notes</dt><dd>Tap the bookmark at the end of the Contents row to save a page, or the one above the text in the Audiobook to save the spot you're hearing. Add a one line note if you like, or mark it to review and it shows up in the study plan on the Progress page. Your bookmarks follow your account. ${bmTotal()?`<button class="linkbtn" type="button" id="guidenotes">Open My notes</button>`:"My notes appears once you have one."}</dd>
  </dl>
  <h2>Labs</h2><dl>
   <dt>What they are</dt><dd>Some chapters have labs after the exercise, where you try it yourself: a real chart, a live weather report, a calculator, or cards to sort. They're optional. They never lock the story and they don't change your score.</dd>
   <dt>Checking your answer</dt><dd>Type or tap your answer and press Check. Numbers get a little room for rounding. You get three tries. After a right answer or the third miss, you see the worked solution.</dd>
   <dt>Hints</dt><dd>Tap Hint for a nudge, one at a time. They don't cost you anything.</dd>
   <dt>Labs waiting</dt><dd>The Audiobook doesn't read labs aloud. It just mentions them. When you listen to a chapter that has one, it's saved to Labs waiting on the Audiobook page and your course home, so you can do it later with a screen in front of you.</dd>
   <dt>Live data</dt><dd>Some labs pull a real report as it is right now. If the feed doesn't answer, you get a sample report instead, and the lab works the same way.</dd>
  </dl>
  <h2>Audiobook</h2><dl>
   <dt>What it is</dt><dd>The audiobook version. No tapping. It plays the whole chapter, then the next, with your phone locked. Made for the car or the gym.</dd>
   <dt>Story only</dt><dd>Just the novel. <span data-edlen="story"></span>The lead makes the right calls and you hear what happens.</dd>
   <dt>Story + lessons</dt><dd>The story plus ${midMentor(MENTOR())}'s lesson, with each decision read aloud, a pause to think, then the answer and why. <span data-edlen="study"></span></dd>
   <dt>Resume</dt><dd>The Audiobook page shows a Resume button with where you stopped. Switch editions and it picks up near the same point in the chapter.</dd>
   <dt>Switching between reading and listening</dt><dd>Tap 🎧 Audiobook on a chapter and it starts at the part you're reading. Open a chapter after listening and it offers to jump to the scene you were hearing. The Audiobook page has a 📖 Read from here button too. Works across devices.</dd>
   <dt>Sections</dt><dd>Tap Sections under a chapter on the Audiobook page to start from any scene. The player shows which scene you're hearing.</dd>
   <dt>Save for offline</dt><dd>Want a chapter for a flight or a dead zone? Hit Save next to it, or Save whole book on the Audiobook page. Story only and Story + lessons save separately. Leave the app open till it's done. No signal later? It still plays, and your spot catches up with your other devices when you reconnect. If two devices disagree, the latest spot wins.</dd>
   <dt>⬇ Plain file</dt><dd>Tap ⬇ if you want the mp3 for some other player. We can't see what happens in there, so your spot won't move. Use Save if you care about that.</dd>
  </dl>
  <h2>Settings at the top</h2><dl>
   <dt>Focus mode</dt><dd>Hides scores and meters and moves the lesson to the end of the chapter, so it reads like a novel. You still make every decision. Turn it off to see your scores as you go. Only changes reading; the Audiobook is the same either way.</dd>
   <dt>Ambience</dt><dd>Quiet background sound that fits each scene, like an office or a data center. The slider sets the volume. It plays under the reading narration, not the Audiobook (that has its own opening and closing music).</dd>
   <dt>Your settings</dt><dd>Focus mode and Ambience follow your account, so they match on every device.</dd>
  </dl>
  <h2>Your study log</h2><dl>
   <dt>What counts</dt><dd>Each course keeps a log of the time you spend studying it, day by day. Reading counts while a chapter, quiz, practice set or practice exam is on screen and you've tapped, typed, scrolled or moved the mouse in the last 2 minutes, so a tab left open doesn't add up. Listening counts while the audio is really playing, by the clock, so a faster speed doesn't stretch it. Time on pages like Progress, Cast and this Guide doesn't count.</dd>
   <dt>Where it is</dt><dd>Open Progress in a course and scroll to Study log. Each day shows minutes and what you worked on, with a running total in hours. Pick From and To dates to total a stretch.</dd>
   <dt>Export</dt><dd><b>Download study log</b> saves a CSV file for a spreadsheet. <b>Printable page</b> opens a clean copy with the course, your name, the dates and the total. Print it, or save it as a PDF from the print screen.</dd>
  </dl>
  <h2>Put it on your iPhone</h2><dl>
   <dt>Install</dt><dd>Open the site in <b>Safari</b>, tap the <b>Share</b> button, then <b>Add to Home Screen</b>. It opens full screen like an app.</dd>
   <dt>Sign in once</dt><dd>The home screen app keeps its own sign-in, so sign in again the first time you open it. After that your progress and listening spot follow you.</dd>
   <dt>Lock screen</dt><dd>Start the Audiobook, lock the phone, and use the lock screen or CarPlay controls to pause and skip.</dd>
  </dl>
  <h2>Privacy</h2><p>The site counts anonymous page views, without cookies, to learn which chapters people read. No personal data.</p><p>Your study log is stored with your progress in your account, like your saved place. It holds dates, minutes and the parts you studied, nothing more.</p><p>If you join the list, we store your email to tell you about new books. Ask to be removed anytime. Each email has a leave link at the bottom too.</p>
  <h2>Troubleshooting</h2><label class="chk prog"><input type="checkbox" id="pdbgt" ${PDBG.on?"checked":""}> Show player diagnostics (a log at the top of the screen; screenshot it and send it to Anthony)</label></div>`;
  edLenFill();if($("guideup"))$("guideup").onclick=()=>{renderUpcoming();top()};if($("guidenotes"))$("guidenotes").onclick=()=>openNotes();$("pdbgt").onchange=e=>{PDBG.on=e.target.checked;store.set("pdbg",PDBG.on);if(!PDBG.on){const el=$("pdbg");if(el)el.remove()}else plog("diagnostics on")}}
/* the practice exam a reader was in, by name (5c): "Practice exam 1", not "Practice exam · Practice exam 1"; a form named otherwise keeps the
   prefix ("Practice exam · Logical Reasoning 2"), and a sitting is "Practice exam · Full sitting". forms: mockForms(), or before the bank is in,
   courses.js mockForms, which tests/mock_forms_list.test.mjs holds to the bank, so the name is the same before and after */
function mockPlaceName(f,s,forms){const keep=t=>t.replace(/ (\d+)$/,"\u00a0$1"); // "Logical Reasoning 2" never leaves its 2 alone on a line
  if(f===SIT_F){const n=s|0,c=SITS()[n],have=new Set(forms.map(x=>x.f)),secs=c&&Array.isArray(c.sections)?c.sections.map(Number).filter(x=>have.has(x)):[]; // as SIT() names it, from these forms
    if(secs.length>1)return "Practice exam · "+keep(c.label||(n?`Full sitting ${n+1}`:"Full sitting"))}
  const x=forms.length>1&&forms.find(y=>y.f===f);return !x?"Practice exam":/^Practice (exam|test)\b/i.test(x.label)?keep(x.label):`Practice exam · ${keep(x.label)}`}
function lastPlaceLabel(){const lp=store.get("lastplace."+COURSE.id,null);if(!lp)return null;if(lp.t==="mock")return hasMock()?[mockPlaceName(lp.f,lp.s,mockForms()),()=>openMock(lp.f,lp.s)]:null;const c=TRACKS[lp.t]&&TRACKS[lp.t].list().find(x=>x.num===lp.n);if(!c)return null;return[`${lp.t==="ref"?"Refresher":"Ch"} ${c.num} · ${c.title}`,()=>openChapter(lp.t,c.num)]}
/* where you are lives in the address (#pmp/full/3, #guide), so a reload reopens the same screen */
/* HASH_KNOWN: the address as the engine last saw it (routed or wrote). One that differs was just typed or tapped and its hashchange hasn't
   run yet: a page drawn before it doesn't write its own route over it (UX step 5, A then B then straight back to A) */
let HASH_KNOWN=null;
function noteRoute(){if(!COURSE||TRACK==="wait")return;if(HASH_KNOWN!==null&&location.hash!==HASH_KNOWN)return;const c=COURSE.id;const r=TRACK==="me"?"me":TRACK==="library"?"library":TRACK==="guide"?"guide":TRACK==="upcoming"?"upcoming":TRACK==="about"?c+"/about":TRACK==="book"?c+"/listen":TRACK==="notes"?c+"/notes":TRACK==="cast"?c+"/cast":TRACK==="review"?c+"/review":TRACK==="writing"?c+"/writing"+(WR_VIEW?"/"+WR_VIEW:""):TRACK==="fguide"?c+"/guide"+(FG.id?"/"+FG.id:""):TRACK==="map"?c+"/map":TRACK==="xp"?c+"/"+XP.at.map(encodeURIComponent).join("/"):(TRACK==="dash"||TRACK==="practice"||TRACK==="logprint")?c+"/progress":TRACK==="final"?c+"/final":TRACK==="cert"?c+"/certificate":TRACK==="verify"?"verify":TRACK==="mock"?c+"/mock"+(MOCK_FORM===SIT_F&&SIT()?"/sitting"+(SIT_N?SIT_N+1:""):multiForm()&&MOCK_FORM?"/"+MOCK_FORM:""):(TRACK==="full"||TRACK==="ref")&&CH?`${c}/${TRACK}/${CH.num}`:c+"/home";
  store.set("route",r);if(location.hash!=="#"+r)try{history.replaceState(null,"","#"+r)}catch(e){}HASH_KNOWN=location.hash;pageview(r)}
/* anonymous page views (Vercel Web Analytics, loaded in index.html): the route only, as a path. Never a name, email, id, or progress. */
let LASTPV="";function pageview(r){if(TESTP||!r||r===LASTPV)return;LASTPV=r;try{if(window.va)window.va("pageview",{path:"/"+r})}catch(e){}}
async function routeTo(h){HASH_KNOWN=location.hash;const tok=navNext(),p=String(h||"").replace(/^#/,"").split("/").filter(Boolean);if(!p.length)return false;if(p[1]!=="mock")clearInterval(mockTimer); // the back button or an edited address leaves a timed mock: stop its clock
  if(p[0]==="verify"){renderVerify();return true}
  if(p[0]==="me"){ME.edit=false;ME.pick=false;ME.reset=false;await renderMe();return true}if(p[0]==="library"){renderLibrary();return true}if(p[0]==="guide"){renderGuide();return true}if(p[0]==="upcoming"){renderUpcoming();return true}if(p[0]==="labtest"){await loadScripts(["tools/lab_fixture.js"]);renderLabTest();return true}
  const c=courseById(p[0]);if(!c||c.status!=="live")return false;const v=p[1]||"home",n=+p[2];
  if(c.id!==COURSE.id){if(v==="full"&&n)bookOpen(c,n);if(!(await useCourse(c.id,tok)))return tok!==NAV} // superseded: the newer address is drawing
  if(tok!==NAV)return true;
  const xp=Array.isArray(c.pages)&&c.pages.includes(v);if((v==="review"||v==="writing"||xp)&&!whole(c)){bookWait(c);if(!(await bookWhole(c))&&tok===NAV)return bookFail(c,()=>routeTo(h)),true;if(tok!==NAV)return true} // whether the book has one is in its later files
  if(v==="full"&&chNums(c).includes(n)||v==="ref"&&TRACKS.ref.list().find(x=>x.num===n)){await openChapter(v,n);return true}
  if(v==="listen"){renderBook();return true}if(v==="notes"){renderNotes();return true}if(v==="about"){renderAbout();return true}if(v==="cast"||v==="world"){renderCast();return true}if(v==="map"&&c.map){await openMap(tok);return true}if(v==="guide"){renderFieldGuide(p[2]);return true}if(xp&&xpOf()){openXp(v,...p.slice(2).map(decodeURIComponent));return true}if(v==="review"&&rvData()){renderReview();return true}if(v==="writing"&&wrData()){renderWriting(p[2]);return true}if(v==="progress"){if(p[2]==="log")openLog();else renderDash();return true}if(v==="mock"){const sm=/^sitting(\d*)$/.exec(p[2]||"");openMock(sm?SIT_F:p[2]?n:undefined,sm&&sm[1]?+sm[1]-1:0);return true}if((v==="final"||v==="certificate")&&finalSoon(c)||v==="final"&&c.final){await openFinal();return true}if(v==="certificate"&&c.final){await openCert();return true}
  renderHome();renderRail();return true}
/* a hash change is always a new address: the engine itself only ever writes the address with replaceState (noteRoute), which fires no event.
   It used to skip a hash equal to the saved route, but that route lags a page that's still loading (and the render after a quick A, B, A),
   so going back to it was dropped and the last address asked for lost (UX step 5) */
window.addEventListener("hashchange",()=>{const r=String(location.hash).replace(/^#/,"");if(r)routeTo(location.hash)});
function navSync(){noteRoute();{const w=TRACK==="xp"&&!!((xpOf()||{pages:{}}).pages[XP.at[0]]||{}).wide;if(w!==document.body.classList.contains("xpwide"))document.body.classList.toggle("xpwide",w)}setTimeout(bdgToastNext,0);setTimeout(swuNav,0);try{bookBarSync()}catch(e){console.error(e)}bmRail();const map={home:"homelink",library:"liblink",upcoming:"liblink",dash:"proglink",practice:"proglink",logprint:"proglink",final:"proglink",cert:"proglink",cast:"worldlink",fguide:"worldlink",map:"worldlink",book:"listenlink",guide:"guidelink",notes:"proglink",me:"username"};["liblink","homelink","proglink","worldlink","listenlink","guidelink","username"].forEach(id=>{const b=$(id);if(b)b.classList.remove("on")});
  const onId=!TRACK?"homelink":map[TRACK];if(onId&&$(onId))$(onId).classList.add("on");
  try{ctxSync()}catch(e){console.error(e)}try{if(window.frameSync)window.frameSync()}catch(e){console.error(e)} // the side panel for this page, then frame.js: dock and zones
  const cb=$("contlink");if(!cb)return;const lp=lastPlaceLabel();const inPlace=(TRACK==="full"||TRACK==="ref"||TRACK==="mock");
  if(lp&&!inPlace&&TRACK!==null){cb.hidden=false;cb.textContent="Continue: "+lp[0];cb.onclick=()=>{lp[1]();}}else cb.hidden=true;
  if(!inPlace&&lp&&(TRACK==="cast"||TRACK==="fguide"||TRACK==="map"||TRACK==="review"||TRACK==="xp"&&!(xpOf()||{}).noBack||TRACK==="dash"||TRACK==="practice"||TRACK==="book"||TRACK==="guide"||TRACK==="notes")){const pg=$("page");if(pg&&!pg.querySelector(".backlink")){const d=document.createElement("p");d.className="backlink";d.innerHTML=`<button class="linkbtn" type="button">← Back to ${esc(lp[0])}</button>`;d.firstChild.onclick=()=>lp[1]();pg.prepend(d)}}}


/* ===== audiobook ===== */
/* ===== save for offline (2026-10-30) =====
   A saved chapter's mp3 lives in the Cache Storage cache "halcyon-offline-audio" under the same URL the player uses, with its episode JSON and the book's
   audiobook.json and bookmarks.json. sw.js keeps that cache across CACHE version bumps and answers saved mp3s with 200 or 206. Nothing else changes:
   an mp3 that isn't saved never touches the service worker, so streaming stays as it was. What's saved is listed in /__offline/meta.json in that same cache,
   read at boot so a tap can still call play() right away. A new take (the manifest names a new hash) streams when online and offers Update;
   offline the saved take plays, with its own saved text. */
const OFF={name:"halcyon-offline-audio",metaUrl:"/__offline/meta.json",meta:{v:1,items:{}},jobs:{},queue:[],active:0,max:2,can:SW_OK&&("caches" in window),free:null,asked:false,paintAt:0};
const offK=(cid,ed,n)=>`${cid}|${ed}|${n}`;
const offAbs=u=>new URL(u,document.baseURI).href;
function offItem(ed,n,cid){return OFF.meta.items[offK(cid||COURSE.id,ed,n)]||null}
const offMB=b=>b>=1e9?(b/1e9).toFixed(1)+" GB":Math.max(1,Math.round(b/1e6))+" MB";
const offEdName=ed=>ed==="study"?"Story + lessons":"Story only";
function bookSrc(ed,n,M){const cur=AU(R(M.src)),it=offItem(ed,n);if(!it)return cur;const a=audCanon(offAbs(cur));if(a===it.url)return it.url;if(a===it.alias)return cur;return offNet()?cur:it.url}
function offTell(){try{const c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(c)c.postMessage({type:"offline-changed"})}catch(e){}}
async function offInit(){if(!OFF.can||offInit.done)return;offInit.done=true;try{const c=await caches.open(OFF.name),r=await c.match(OFF.metaUrl);if(r){const j=await r.json();if(j&&j.items)OFF.meta=j;
    const have=new Set((await c.keys()).map(q=>q.url));let lost=false;Object.keys(OFF.meta.items).forEach(k=>{if(!have.has(OFF.meta.items[k].url)){delete OFF.meta.items[k];lost=true}});if(lost)await offMetaPut()}offTell()}catch(e){}}
async function offMetaPut(){const c=await caches.open(OFF.name);await c.put(OFF.metaUrl,new Response(JSON.stringify(OFF.meta),{headers:{"Content-Type":"application/json"}}));offTell()}
function offWant(){if(SIGNING_OUT)return;try{const L=[...Object.values(OFF.jobs)].filter(j=>!j.cancel).map(({k,cid,ed,n,urls,alias,text,marks,src,min})=>({k,cid,ed,n,urls,alias,text,marks,src,min}));if(L.length)localStorage.setItem("halcyon.offwant",JSON.stringify(L));else localStorage.removeItem("halcyon.offwant")}catch(e){}}
/* a chapter asked for and not finished comes back when the app does; iOS stops downloads when the app closes */
function offResume(){if(!OFF.can||!offNet())return;let L=[];try{L=JSON.parse(localStorage.getItem("halcyon.offwant")||"[]")}catch(e){}L.forEach(j=>{if((courseById(j.cid)||{}).retired)return;if(!OFF.jobs[j.k]&&!OFF.meta.items[j.k]){OFF.jobs[j.k]={...j,state:"queued",got:0,total:0};OFF.queue.push(OFF.jobs[j.k])}});offPump();offPaint()}
function offEnqueue(ed,n,M){if(!OFF.can)return;const k=offK(COURSE.id,ed,n),old=OFF.jobs[k];if(old&&(old.state==="saving"||old.state==="queued"))return;
  const j=old||{k,cid:COURSE.id,ed,n,urls:[...new Set([audCanon(offAbs(AU(R(M.src)))),...(AUDIO_REMOTE_ONLY?[]:[offAbs(R(M.src))])])],alias:offAbs(R(M.src)),text:offAbs(btextUrl(n,ed)),marks:offAbs(R(V2("audio/bookmarks.json"))),src:M.src,min:M.min,got:0,total:0};
  j.state="queued";j.err=null;j.cancel=false;OFF.jobs[k]=j;OFF.queue.push(j);offWant();
  if(!OFF.asked){OFF.asked=true;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}}
  offPump();offPaint()}
function offPump(){while(OFF.active<OFF.max&&OFF.queue.length&&offNet()){const j=OFF.queue.shift();if(j.cancel)continue;OFF.active++;offRun(j).catch(e=>{j.state="failed";j.err="store";offReport(j,"store",e)}).then(()=>{OFF.active--;offPump();offWant();offPaint(true);offWake()})}}
/* one file: read it in pieces, pick up with a Range request after a dropped connection, check the length before it counts */
async function offPull(j,url){j.ctl=new AbortController();if(!j.chunks||!j.chunks.length){j.chunks=[];j.got=0}const from=j.got,h=from?{Range:`bytes=${from}-`}:{};j.lastByte=j.pullAt=Date.now();j.pullFrom=from;
  const r=await fetch(audVia(url),{headers:h,cache:"no-store",signal:j.ctl.signal}); // no-store is also how sw.js knows this is a save and stays out of it
  if(r.status===404||r.status===403){const e=new Error("gone");e.gone=true;throw e}if(!r.ok&&r.status!==206){if(from){j.chunks=[];j.got=0}throw new Error("status "+r.status)}
  if(from&&r.status!==206){j.chunks=[];j.got=0}
  if(r.status===206){const m=/bytes (\d+)-(\d*)\/(\d+|\*)/.exec(r.headers.get("Content-Range")||"");if(!m||+m[1]!==j.got){j.chunks=[];j.got=0;throw new Error("bad range")}if(m[3]!=="*")j.total=+m[3]}else j.total=+r.headers.get("Content-Length")||0;j.hdrMs=Date.now()-j.pullAt;
  offPaint(true);const rd=r.body.getReader();for(;;){const {done,value}=await rd.read();if(done)break;j.chunks.push(value);j.got+=value.length;j.lastByte=Date.now();j.tryNo=0;offPaint()}
  if(j.total?j.got!==j.total:j.got<1024){if(j.got>j.total){j.chunks=[];j.got=0}throw new Error("short")}}
/* iOS freezes a hidden app and its downloads: a retry made while hidden doesn't count, it waits until the app is back. A stream that froze without an error gets cut and resumed. */
const offVisible=()=>document.hidden?new Promise(ok=>{const f=()=>{if(!document.hidden){document.removeEventListener("visibilitychange",f);ok()}};document.addEventListener("visibilitychange",f)}):Promise.resolve();
function offStall(limit){const t=Date.now();Object.values(OFF.jobs).forEach(j=>{if(j.state==="saving"&&!j.pulled&&j.ctl&&j.lastByte&&t-j.lastByte>(j.got?limit:Math.min(limit,20000))){j.lastByte=t;try{j.ctl.abort()}catch(e){}}})}
setInterval(()=>{if(!document.hidden)offStall(45000)},5000);
/* a clock on screen while saving, and one record if the first bytes never come */
setInterval(()=>{if(!OFF.active||document.hidden)return;offPaint(true);const t=Date.now();Object.values(OFF.jobs).forEach(j=>{if(j.state==="saving"&&!j.got&&!j.slowSent&&t-j.startAt>30000){j.slowSent=true;offReport(j,"slow",new Error("no bytes, try "+(j.tryNo||0)))}})},1000);
function offWake(){try{if(!OFF.can||!navigator.wakeLock)return;const want=OFF.active>0&&!document.hidden;if(want&&!OFF.lock&&!OFF.lockAsk){OFF.lockAsk=true;navigator.wakeLock.request("screen").then(l=>{OFF.lock=l;l.addEventListener("release",()=>{OFF.lock=null});if(!(OFF.active>0))l.release().catch(()=>{})}).catch(()=>{}).then(()=>{OFF.lockAsk=false})}else if(!want&&OFF.lock&&!document.hidden){OFF.lock.release().catch(()=>{})}}catch(e){}}
/* one small record when a save fails, without the diagnostics switch. Kept until it can be sent, since the usual cause is no connection. Nothing personal: the book, chapter, numbers and error. The endpoint takes admins and testers only. */
function offReport(j,err,e){try{if(TESTP||!ONLINE)return;const q=JSON.parse(localStorage.getItem("halcyon.offreport")||"[]");if(q.length>=5)return;
    q.push({t:Date.now(),ev:"offline:save_failed",p:1,page:`${j.cid}-${j.ed}-${j.n}`,vis:document.hidden?"hidden":"visible",d:{err:String(err),name:String(e&&e.name||"").slice(0,40),msg:String(e&&e.message||"").slice(0,120),got:j.got||0,total:j.total||0,hdr:j.hdrMs||0,tries:j.tryNo||0,hidden:document.hidden?1:0,online:navigator.onLine?1:0,sw:navigator.serviceWorker&&navigator.serviceWorker.controller?1:0}});localStorage.setItem("halcyon.offreport",JSON.stringify(q));offReportSend()}catch(x){}}
function offReportSend(){try{if(!offNet()||SIGNING_OUT)return;const q=JSON.parse(localStorage.getItem("halcyon.offreport")||"[]");if(!q.length)return;const body=JSON.stringify({events:q,sid:DIAG.sid,ua:navigator.userAgent,standalone:!!(navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)),route:"offline-save"});
    fetch("/api/qa-report?action=diag",{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true,credentials:"same-origin"}).then(r=>{if(r.ok||r.status===401||r.status===403||r.status===400)localStorage.removeItem("halcyon.offreport")}).catch(()=>{})}catch(x){}}
/* back in the app or back online: failed saves pick up on their own, from what's in memory */
function offAuto(){offReportSend();offWake();if(!OFF.can||!offNet())return;offStall(8000);let any=false;Object.values(OFF.jobs).forEach(j=>{if(j.state==="failed"&&(j.err==="net"||j.err==="text")){j.state="queued";j.err=null;OFF.queue.push(j);any=true}});if(any){offPaint(true);offPump()}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)offAuto()});addEventListener("pageshow",offAuto);
async function offRun(j){j.state="saving";j.err=null;j.startAt=Date.now();j.tryNo=0;j.slowSent=false;offWake();offPaint(true);let ui=j.ui||0,tries=0,stuck=0;
  while(!j.pulled){if(j.cancel)return;const before=j.got||0;try{await offPull(j,j.urls[ui]);j.pulled=true}catch(e){if(j.cancel)return;
      if(e.gone){if(++ui<j.urls.length){j.ui=ui;j.chunks=[];j.got=0;continue}j.state="failed";j.err="missing";offReport(j,"missing",e);j.chunks=null;j.got=0;return}
      if(!offNet()){j.state="failed";j.err="net";offReport(j,"net",e);return}
      if(!AUD.mirror&&AUDIO_BASE&&String(j.urls[ui]).startsWith(AUDIO_BASE+"/")&&(!j.got||tries>=2)){AUD.mirror=true;tries=0;continue} // the host looks blocked here: same file, this site's route
      if(j.got>before){tries=0;stuck=0}else if(before&&++stuck>=2){j.chunks=[];j.got=0;stuck=0} // Range isn't getting anywhere: start this file clean
      if(document.hidden){await offVisible();continue} // doesn't count against the tries
      if(++tries>8){j.state="failed";j.err=offNet()?"blocked":"net";offReport(j,j.err,e);return}j.tryNo=tries;offPaint(true); // what's read stays in memory; offAuto or Retry continues from there
      await new Promise(ok=>setTimeout(ok,Math.min(30000,tries*tries*400)))}}
  /* the take and its text are one unit: both are fetched and stored under this take's own keys, and meta moves to them only when both are safe. Until then the old take stays whole. */
  const url=j.urls[ui],textKey=`/__offline/text/${j.cid}-${j.ed}-${j.n}-${obHash(url).replace(":","-")}.json`;let c,text=null,marks;
  try{const r=await fetch(j.text,{cache:"no-cache",signal:j.ctl.signal});if(r.ok){text=await r.text();const J=JSON.parse(text);if(!(J.v===1&&J.n===j.n&&J.ed===j.ed&&Array.isArray(J.p)))throw new Error("bad text")}else if(r.status!==404)throw new Error("text "+r.status);
    const m=await fetch(j.marks,{cache:"no-cache",signal:j.ctl.signal});if(m.ok){const A=await m.json();marks=(A.full&&A.full[j.n]&&A.full[j.n][j.ed])||[]}else if(m.status===404)marks=[];else throw new Error("marks "+m.status);
    if(/\.[0-9a-f]{12}\.mp3$/.test(url)){const fm=await fetch("audio-manifest.json",{cache:"no-cache",signal:j.ctl.signal});if(fm.ok){const F=await fm.json(),rel=audRel(new URL(j.alias).pathname),h=F.files&&F.files[rel];if(h&&!url.endsWith(`.${h}.mp3`)){AUD.map=F.files;delete OFF.jobs[j.k];offSay("We've got a new recording of this one. Tap Update to grab it.");return}}} // a deploy landed mid save: this text belongs to a newer take
  }catch(e){if(j.cancel)return;j.state="failed";j.err="text";offReport(j,"text",e);return}
  const old=OFF.meta.items[j.k];
  try{c=await caches.open(OFF.name);await c.put(url,new Response(new Blob(j.chunks,{type:"audio/mpeg"}),{headers:{"Content-Type":"audio/mpeg","Content-Length":String(j.got),"Accept-Ranges":"bytes"}}));if(text!=null)await c.put(textKey,new Response(text,{headers:{"Content-Type":"application/json"}}));
    if(!(await c.match(url))||(text!=null&&!(await c.match(textKey))))throw new Error("not stored");
    OFF.meta.items[j.k]={url,alias:j.alias,textKey:text!=null?textKey:null,marks,src:j.src,min:j.min,size:j.got,at:Date.now(),cid:j.cid,ed:j.ed,n:j.n};await offMetaPut();
    if(old&&old.url!==url)await c.delete(old.url);if(old&&old.textKey&&old.textKey!==textKey)await c.delete(old.textKey);
    j.chunks=null;delete OFF.jobs[j.k];offRoom()
  }catch(e){if(old)OFF.meta.items[j.k]=old;else delete OFF.meta.items[j.k];try{if(c&&(!old||old.url!==url))await c.delete(url);if(c&&(!old||old.textKey!==textKey))await c.delete(textKey)}catch(x){}j.chunks=null;j.got=0;j.pulled=false;j.state="failed";j.err=e&&e.name==="QuotaExceededError"?"space":"store";offReport(j,j.err,e)}}
async function offRemove(ed,n,cid){const k=offK(cid||COURSE.id,ed,n),it=OFF.meta.items[k];if(!it)return;delete OFF.meta.items[k];try{const c=await caches.open(OFF.name);await c.delete(it.url);if(it.textKey)await c.delete(it.textKey);await offMetaPut()}catch(e){}offRoom();offPaint(true);if(TRACK==="book"&&NAR.page!=="book")setTimeout(()=>{if(TRACK==="book")renderBook()},0)}
/* offline, a saved chapter uses what was saved with its take, whatever the shared files say by now */
function offBook(M){Object.values(OFF.meta.items).forEach(x=>{if(x.cid!==COURSE.id)return;M.full=M.full||{};const r=M.full[x.n]=M.full[x.n]||{};r[x.ed]={...(r[x.ed]||{}),src:x.src||(r[x.ed]||{}).src,min:x.min!=null?x.min:(r[x.ed]||{}).min}})}
function offMarks(M){Object.values(OFF.meta.items).forEach(x=>{if(x.cid!==COURSE.id||!x.marks)return;M.full=M.full||{};(M.full[x.n]=M.full[x.n]||{})[x.ed]=x.marks})}
function offStop(k){const j=OFF.jobs[k];if(!j)return;j.cancel=true;try{if(j.ctl)j.ctl.abort()}catch(e){}j.chunks=null;delete OFF.jobs[k];OFF.queue=OFF.queue.filter(x=>x!==j);offWant();offPaint(true)}
function offRoom(){try{if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(e=>{OFF.free=e&&e.quota!=null?Math.max(0,e.quota-(e.usage||0)):null;offPaint(true)}).catch(()=>{})}catch(e){}}
let offMsgT=0;
function offSay(msg){let el=$("offmsg");if(!el){el=document.createElement("div");el.id="offmsg";el.className="offmsg";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent=msg;el.hidden=false;clearTimeout(offMsgT);offMsgT=setTimeout(()=>{el.hidden=true},9000)}
NAR.audio.addEventListener("error",()=>{if(NAR.page!=="book"||!NAR.book||offItem(NAR.book.ed,NAR.book.n))return;NAR.listening=false;narUI();offSay(offNet()?`Chapter ${NAR.book.n} won't play here. Your Wi-Fi might be blocking our audio, so try cell. Saved chapters still work.`:`Chapter ${NAR.book.n} won't load. You're offline, and only saved chapters play without a connection.`)});
function offWhy(j){const c=`Chapter ${j.n}`;return {net:`Lost the signal on chapter ${j.n}. Come back to the app and it'll keep going.`,blocked:`Chapter ${j.n} didn't save. Your Wi-Fi might be blocking our audio, so try cell and tap Retry.`,text:`Got the audio for chapter ${j.n} but not the words. Tap Retry to try again.`,store:`Your phone wouldn't store chapter ${j.n}. Tap Retry.`,space:`${c} didn't fit. This phone's out of room for it.`,missing:`Can't find chapter ${j.n} on our end. Try again later.`}[j.err]||`${c} stopped. Tap Retry.`}
/* how far along: real size when the server gives it, the length of the chapter when it doesn't, and a running clock until the first bytes show up */
function offProg(j){const got=j.got||0,tot=j.total||(+j.min||0)*6e5,c=`Chapter ${j.n}`;
  if(j.pulled)return {t:"99%",sub:"Finishing",pct:99,say:`${c}: audio's in, storing it now.`};
  if(!got){const sec=Math.max(0,Math.round((Date.now()-(j.startAt||Date.now()))/1000));return {t:`${sec}s`,sub:"Connecting",pct:0,say:j.tryNo?`${c}: no answer yet after ${sec} seconds. Trying again, ${j.tryNo} of 8.`:`${c}: connecting, ${sec} seconds so far. Nothing's come in yet.`}}
  const pct=tot?Math.min(99,Math.floor(got/tot*100)):0,mb=Math.round(got/1e6),sz=j.total?`${mb} of ${Math.round(j.total/1e6)} MB`:tot?`${mb} of about ${Math.round(tot/1e6)} MB`:`${mb} MB`;
  const ran=Date.now()-(j.pullAt||Date.now()),rate=ran>2000?(got-(j.pullFrom||0))/ran:0,ms=tot&&rate>0?(tot-got)/rate:0,left=!ms?"":ms<60000?`, about ${Math.max(5,Math.round(ms/5000)*5)} seconds left`:`, about ${Math.round(ms/60000)} min left`;
  return {t:`${pct}%`,sub:j.total?sz:`${mb} MB`,pct,say:j.tryNo?`${c}: ${pct}%, ${sz}. Connection dropped, trying again, ${j.tryNo} of 8.`:`${c}: ${pct}%, ${sz}${left}.`}}
function offBtnState(n,ed){const it=offItem(ed,n),j=OFF.jobs[offK(COURSE.id,ed,n)],M=BOOK&&BOOK.full[n]&&BOOK.full[n][ed];
  if(j&&j.state==="saving"){const P=offProg(j);return {s:"saving",t:P.t,sub:P.sub,bar:P.pct,a:`Saving chapter ${n}. ${P.say} Tap to stop.`}}
  if(j&&j.state==="queued")return {s:"queued",t:"Waiting",a:`Chapter ${n} is waiting to save. Tap to stop.`};
  if(j&&j.state==="failed")return {s:"failed",t:"Retry",sub:{space:"No room",missing:"Not found",net:"No signal",blocked:"Can't reach",text:"No text",store:"Can't store"}[j.err]||"Stopped",a:`${offWhy(j)} Tap to try again.`,off:!offNet()};
  if(it&&M&&offNet()){const a=audCanon(offAbs(AU(R(M.src))));if(a!==it.url&&a!==it.alias)return {s:"stale",t:"Update",sub:offMB(it.size),a:`A newer recording of chapter ${n} is out. Tap to save it.`}}
  if(it)return {s:"saved",t:"✓ Saved",sub:offMB(it.size),a:`Chapter ${n} is saved, ${offMB(it.size)}. Tap to remove it.`};
  if(!offNet())return {s:"none",t:"Not saved",a:`Chapter ${n} isn't saved. Connect to save it.`,off:true};
  return {s:"new",t:"Save",a:`Save chapter ${n} for offline`}}
function offBtnHTML(n,ed){if(!OFF.can)return "";const b=offBtnState(n,ed);return `<button type="button" class="osave ${b.s}" data-osave="${n}" data-off="${b.s}" aria-label="${esc(b.a)}" ${b.off?"disabled":""}><span class="ot">${esc(b.t)}</span>${b.sub?`<span class="os">${esc(b.sub)}</span>`:""}${b.bar!=null?`<span class="ob"><i style="width:${b.bar}%"></i></span>`:""}</button>`}
function offPanelHTML(){return OFF.can?`<div class="offcard" id="offpanel"></div>`:`<p class="prog">Tap ⬇ if you want the mp3 for some other player. We can't see what happens in there, so your spot won't move. Use Save if you care about that.</p>`}
function offPanelInner(){const ed=store.get("bookEd."+COURSE.id,"story"),B=BOOK||{full:{}},L=TRACKS.full.list().filter(c=>B.full[c.num]&&B.full[c.num][ed]),items=Object.values(OFF.meta.items),used=items.reduce((a,x)=>a+(x.size||0),0);
  const saved=L.filter(c=>offItem(ed,c.num)).length,left=L.filter(c=>!offItem(ed,c.num)),busy=L.filter(c=>{const j=OFF.jobs[offK(COURSE.id,ed,c.num)];return j&&(j.state==="saving"||j.state==="queued")}),fails=L.map(c=>OFF.jobs[offK(COURSE.id,ed,c.num)]).filter(j=>j&&j.state==="failed");
  const leftMin=left.reduce((a,c)=>a+(+B.full[c.num][ed].min||0),0),net=offNet();
  const room=OFF.free!=null?` About ${offMB(OFF.free)} of room left.`:"";
  return `<h3>Save for offline</h3>${net?"":`<p class="offline-note"><b>Offline right now.</b> Saved chapters will play, and your spot catches up later.</p>`}
   <p class="prog" id="offused">${saved} of ${L.length} chapters saved in ${offEdName(ed)}. All saved audio on this device: ${used?offMB(used):"nothing yet"}.${room}</p>
   <p class="offnow" id="offnow"></p><div class="offbtns">${busy.length?`<button class="btn small ghost" type="button" id="offstop">Stop saving (${busy.length} left)</button>`:left.length&&net?`<button class="btn small" type="button" id="offall">Save whole book, about ${offMB(leftMin*6e5)}</button>`:""}${saved?`<button class="btn small ghost" type="button" id="offrm">Remove saved chapters</button>`:""}</div>
   <p class="prog">Save keeps your spot, signal or not. Tap ⬇ if you want the mp3 for some other player, but we can't see what happens in there, so your spot won't move.</p>${busy.length?`<p class="prog">Stay on this screen with your phone awake till it's done. Close Halcyon and saving stops. It'll start back up next time.</p>`:""}${fails.map(j=>`<p class="offline-note" id="offwhy">${esc(offWhy(j))}</p>`).join("")}`}
function offPaint(now){if(!OFF.can||TRACK!=="book"||!$("offpanel"))return;const t=Date.now();if(!now&&t-OFF.paintAt<250)return;OFF.paintAt=t;const ed=store.get("bookEd."+COURSE.id,"story");
  const p=$("offpanel"),html=offPanelInner();if(p.__h!==html){p.innerHTML=html;p.__h=html;
    const a=$("offall");if(a)a.onclick=()=>{TRACKS.full.list().forEach(c=>{const M=BOOK.full[c.num]&&BOOK.full[c.num][ed];if(M&&!offItem(ed,c.num))offEnqueue(ed,c.num,M)})};
    const st=$("offstop");if(st)st.onclick=()=>Object.keys(OFF.jobs).forEach(k=>{if(k.startsWith(COURSE.id+"|"+ed+"|")&&OFF.jobs[k].state!=="failed")offStop(k)});
    const r=$("offrm");if(r)r.onclick=async()=>{if(!confirm(`Remove every saved ${offEdName(ed)} chapter of this book from this device?`))return;for(const c of TRACKS.full.list())await offRemove(ed,c.num)}}
  const nowEl=$("offnow");if(nowEl){const L=Object.values(OFF.jobs).filter(j=>j.state==="saving"&&j.cid===COURSE.id&&j.ed===ed).map(j=>offProg(j).say).join("\n");if(nowEl.textContent!==L)nowEl.textContent=L;nowEl.hidden=!L}
  $("page").querySelectorAll("[data-osave]").forEach(el=>{const n=+el.dataset.osave,w=document.createElement("div");w.innerHTML=offBtnHTML(n,ed);const f=w.firstChild;if(f&&(f.innerHTML!==el.innerHTML||f.dataset.off!==el.dataset.off||f.disabled!==el.disabled)){el.innerHTML=f.innerHTML;el.className=f.className;el.dataset.off=f.dataset.off;el.disabled=f.disabled;el.setAttribute("aria-label",f.getAttribute("aria-label"))}})}
function offWire(){if(!OFF.can)return;const ed=store.get("bookEd."+COURSE.id,"story");$("page").querySelectorAll("[data-osave]").forEach(el=>el.onclick=()=>{const n=+el.dataset.osave,k=offK(COURSE.id,ed,n),s=el.dataset.off,M=BOOK.full[n]&&BOOK.full[n][ed];
    if(s==="saving"||s==="queued")return offStop(k);if(s==="saved"){const it=offItem(ed,n);if(confirm(`Remove chapter ${n} from this device? That frees ${offMB(it.size)}.`))offRemove(ed,n);return}if(M)offEnqueue(ed,n,M)});offRoom();offPaint(true)}
/* every book's scripts, not only PMP's shell, so any book opens offline. sw.js fetches what its cache doesn't have yet. */
if(SW_OK)navigator.serviceWorker.addEventListener("controllerchange",()=>{offWarm.done=false;offWarm();offTell();const up=SWU.had;SWU.had=true;if(up)swuFound()}); // a new worker took over: its cache starts with the shell only
/* ===== a new version, on the same open (12/24) =====
   The worker opens the page from the version it has saved, so the first open after a deploy draws the old one while the new worker installs
   and takes over (controllerchange). When it replaces an older worker (never on the first install) the page reloads once by itself, if that
   costs the reader nothing: on the Library, or in the first seconds of an open they haven't touched. Anywhere else a small notice offers it,
   and coming back to the Library does it. swuBusy lists what a reload never interrupts. One automatic reload per version (sessionStorage):
   without storage to remember that, there is only the notice. */
const SWU={had:SW_OK&&!!navigator.serviceWorker.controller,ver:null,off:false,going:false,touch:0,t0:performance.now(),at:Date.now(),last:null,t:0,ro:null};
const SWU_EARLY=10000,SWU_EVERY=5*60000; // an open counts as untouched and new this long; how often an open page asks for a new version
["pointerdown","touchstart","keydown","wheel","input"].forEach(ev=>addEventListener(ev,()=>{SWU.touch=performance.now()},{passive:true,capture:true}));
const swuShown=e=>e.getClientRects().length>0;
function swuTest(){return TRACK==="mock"&&!!MS&&!MS.submitted||["practice","final","writing","verify"].includes(TRACK)||!!$("quizform")&&!(S&&S.quiz)} // a quiz, an exam or an essay is open
function swuTyped(){const T="textarea,input:not([type]),input[type=text],input[type=email],input[type=password],input[type=search],input[type=number],[contenteditable=true]",a=document.activeElement;
  return !!(a&&a.matches&&a.matches(T))||[...document.querySelectorAll(T)].some(e=>swuShown(e)&&e.value!==undefined&&e.value!==e.defaultValue)}
function swuBusy(){return SIGNING_OUT||OFF.active>0||NAR.listening||!!NAR.soft||[NAR.audio,NAR.fx,RCV.audio,...AMB.els,AMB.sting,window.__castAudio].some(a=>a&&!a.paused&&!a.ended)||swuTest()||swuTyped()||[...document.querySelectorAll('[role="dialog"],.qaover,.fzoom')].some(swuShown)}
async function swuFound(){let v="";try{v=(await caches.keys()).filter(k=>/^halcyon-v\d/.test(k)).sort((a,b)=>parseInt(a.slice(9))-parseInt(b.slice(9))).pop()||""}catch(e){}SWU.ver=v||"new";SWU.off=false;swuSettle()}
function swuSettle(arrived){if(!SWU.ver||SWU.going)return;clearTimeout(SWU.t);const now=performance.now(),lib=TRACK==="library";let tried=true;try{tried=sessionStorage.getItem("halcyon.swreload")===SWU.ver}catch(e){}
  if(!tried&&!document.hidden&&offNet()&&(lib||!SWU.touch&&now-SWU.t0<SWU_EARLY)&&!swuBusy()){
    if(arrived!==true&&SWU.touch&&now-SWU.touch<1000){SWU.t=setTimeout(swuSettle,1000);return} // a finger is on the Library right now
    try{sessionStorage.setItem("halcyon.swreload",SWU.ver);SWU.going=true;swuKeep();location.reload();return}catch(e){}}
  swuNote()}
function swuNav(){const arrived=TRACK==="library"&&SWU.last!=="library";SWU.last=TRACK;if(SWU.ver)swuSettle(arrived)} // every page change (navSync)
function swuNote(){let d=$("swnew");if(SWU.off||swuTest()){if(d)d.hidden=true;return}
  if(!d){d=document.createElement("div");d.id="swnew";d.className="swnew";d.setAttribute("role","region");d.setAttribute("aria-label","New version");
    d.innerHTML=`<span role="status"></span><button class="btn small" type="button" id="swgo">Refresh</button><button class="btn small ghost" type="button" id="swx" aria-label="Dismiss">✕</button>`;document.body.appendChild(d);
    $("swgo").onclick=()=>{if(swuTyped()&&!confirm("What you typed here isn't saved yet. Refresh anyway?"))return;SWU.going=true;try{if((TRACK==="full"||TRACK==="ref")&&CH&&S)save()}catch(e){}swuKeep();location.reload()}; // the player's spot and waiting syncs go out on pagehide
    $("swx").onclick=()=>{SWU.off=true;d.hidden=true};
    if(window.ResizeObserver&&$("narbar")){SWU.ro=new ResizeObserver(swuPlace);SWU.ro.observe($("narbar"))}addEventListener("resize",swuPlace)}
  d.hidden=false;swuPlace();const m=d.firstChild;if(!m.textContent)setTimeout(()=>{m.textContent="A new version is ready."},50)}
/* the scroll goes with the reload: the browser's own restore gives up when the page is still short, so it's set again as the page fills in (up to 4 s, and never once the reader has touched anything) */
function swuKeep(){try{sessionStorage.setItem("halcyon.swy",JSON.stringify([location.hash,Math.round(scrollY)]))}catch(e){}}
(()=>{let k=null;try{k=JSON.parse(sessionStorage.getItem("halcyon.swy"));sessionStorage.removeItem("halcyon.swy")}catch(e){}if(!k||!(k[1]>0))return;let n=0,ok=0;
  const t=setInterval(()=>{if(++n>40||ok>5||SWU.touch||location.hash!==k[0])return clearInterval(t);if(Math.abs(scrollY-k[1])<40){ok++;return}ok=0;if(document.documentElement.scrollHeight-innerHeight>=k[1]-40){scrMine(150);window.scrollTo({top:k[1],behavior:"instant"})}},100)})();
function swuPlace(){const d=$("swnew"),nb=$("narbar"),r=nb&&!nb.hidden?nb.getBoundingClientRect():null;if(d)d.style.bottom=r&&r.height?Math.ceil(innerHeight-r.top)+12+"px":""} // above the player whatever its height; without one, the stylesheet's spot above the dock
function swuCheck(){if(!SW_OK||document.hidden||!offNet()||Date.now()-SWU.at<SWU_EVERY)return;SWU.at=Date.now();navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{SWU.at=0})} // an installed app left open never navigates, so it asks when it's back in front
document.addEventListener("visibilitychange",()=>{if(!document.hidden){swuSettle();swuCheck()}});addEventListener("online",swuCheck);addEventListener("focus",swuCheck);setInterval(swuCheck,60000); // a tab left open in front never hides, so it also asks by the clock (12/29); swuCheck keeps it to SWU_EVERY
function offWarm(){if(!SW_OK||!offNet()||offWarm.done||(navigator.connection&&navigator.connection.saveData))return;offWarm.done=true;const urls=["qa.js","audio-manifest.json"];
  SHELF().forEach(c=>{(c.scripts||[]).forEach(x=>urls.push(c.root+x));if(c.id==="pmp"){const F=bookFiles(c);[...F.core,...F.ch,...F.later,...(F.recaps?[F.recaps]:[])].forEach(x=>urls.push(x))}["labs","recaps","intros","guide"].forEach(f=>{if(c[f])urls.push(c.root+c[f])});if(c.final)urls.push(c.root+c.final);(c.mockFiles||[]).forEach(x=>urls.push(c.root+x));if(c.badges)urls.push(c.badges);
    const a=c.id==="pmp"?"audio/v2/":c.root+"audio/";urls.push(a+"audiobook.json",a+"bookmarks.json");
    (window.HALCYON_FIGS||[]).forEach(f=>{if(f.startsWith(c.root+"figs/"))urls.push(f)})}); // exam figure pictures (assets.js), so a quiz or mock opens offline with them
  navigator.serviceWorker.ready.then(reg=>{if(reg.active)reg.active.postMessage({type:"warm",urls:urls.map(offAbs)})}).catch(()=>{})}
let BOOK=null;
/* where each part starts in each recording (bookmarks.json). When the connection drops or comes back they're asked for again (marksAgain), and the ones already here stay in use
   till the new ones land, so a Listen tap never has to wait for them or start from 0. miss: the last try failed. MARKS_NET: the last good answer, as text */
let MARKS=null,MARKS_NET=null,MARKS_G=0,MARKS_OLD=false,MARKS_Q={k:"",p:null};
function marksAgain(){MARKS_G++;MARKS_OLD=true;CHST.at={};CHST.busy="";CHST.tries=0;chStory()}
/* a chapter recorded only as the Audiobook's story, with no lessons edition and so no page by page reading (Two Minutes Dead, 12/29): its pages still
   offer Listen, which plays the story recording from the part you're reading. Without it the chapter looked like it had no audio at all.
   This runs on every redraw, so one question is out at a time, and a list that came back empty (none, or a failed request) is asked for again on a redraw after 30 seconds
   at the soonest, or by itself up to five times while the page is up: a stream of requests would also hold up a new version's worker */
const CHST={busy:"",at:{},tries:0,t:0},CHST_WAIT=[2,5,15,30,60];
const chHas=()=>!!BOOK&&Object.keys(BOOK.full||{}).length>0,chNeed=()=>!chHas()||!MARKS||!!MARKS.miss||MARKS_OLD;
const chOn=()=>TRACK==="full"&&!!CH&&!NOAUD()&&!!$("chlisten")&&$("narbar").hidden&&$("chlisten").dataset.bk===COURSE.id; // the header on screen is this book's, not one still up from the last book
function chDraw(){if(!chOn()||!chHas()||!MARKS)return;const cid=COURSE.id,n=CH.num,M=BOOK.full[n],cl=$("chlisten");if(!M||!M.story||M.study)return;
  cl.dataset.story="1";cl.hidden=false;cl.onclick=()=>{if(COURSE.id!==cid||!BOOK)return;delete cl.dataset.story;const L=steps(CH),e=L.findIndex(x=>x.k==="end"),pid=e>=0&&S.pos>=e?"end":readPid(),at=markTime(n,"story",pid); // past the ending (focus mode puts the lesson and the quiz there), it plays the ending
    bookPlay("story",n,at);if(at==null)bookMarks().then(()=>{const t=markTime(n,"story",pid),B=NAR.book;if(t>1&&COURSE.id===cid&&NAR.page==="book"&&B&&B.n===n&&B.ed==="story"&&NAR.want==null&&(NAR.audio.currentTime||0)<20)seekTo(t)})}} // the play goes out inside the tap (an iPhone blocks it otherwise); marks that weren't here yet move it to the page when they land
async function chStory(again){if(!chOn())return;chDraw();const cid=COURSE.id;if(!chNeed()||CHST.busy===cid||!again&&Date.now()-(CHST.at[cid]||0)<30000)return;
  CHST.busy=cid;CHST.at[cid]=Date.now();try{if(!chHas())await bookManifest();if(COURSE.id===cid)await bookMarks()}finally{if(CHST.busy===cid)CHST.busy=""}
  if(COURSE.id!==cid)return;clearTimeout(CHST.t);if(!chNeed()){delete CHST.at[cid];CHST.tries=0}else if(offNet()&&CHST.tries<CHST_WAIT.length)CHST.t=setTimeout(()=>{if(COURSE.id===cid)chStory(true)},CHST_WAIT[CHST.tries++]*1000);
  chDraw()}
async function bookMarks(){if(MARKS&&!MARKS_OLD&&!(MARKS.miss&&offNet()))return MARKS;if(NOAUD())return MARKS={full:{}};const k=COURSE.id+" "+MARKS_G;if(MARKS_Q.k!==k){const p=marksGet().finally(()=>{if(MARKS_Q.p===p)MARKS_Q={k:"",p:null}});MARKS_Q={k,p}}return MARKS_Q.p}
async function marksGet(){const cid=COURSE.id,g=MARKS_G;let M,net=null;try{const r=await fetch(R(V2("audio/bookmarks.json")),{cache:"no-store"});if(r.ok){net=await r.text();M=JSON.parse(net)}else M={full:{},miss:true}}catch(e){net=null;M={full:{},miss:true}}
  if(COURSE.id!==cid)return {full:{}};if(g!==MARKS_G&&MARKS)return MARKS; // a reply that lands after a course switch belongs to the old course, and one from before the connection changed never takes the place of what's here
  if(net!==null)MARKS_NET=net;else if(MARKS_NET)M={...JSON.parse(MARKS_NET),miss:true};if(!offNet())offMarks(M);MARKS_OLD=g!==MARKS_G;return MARKS=M}
const lessonAfter=c=>c.lesson&&c.lesson.after?c.scenes.findIndex(sc=>sc.id===c.lesson.after):-1; // the decision the lesson plays after, or -1: right after the opening
const PIDS=c=>{const P=["open",...c.scenes.map((_,i)=>"s"+i),"end"];if(c.lesson)P.splice(lessonFirst(c)?0:lessonAfter(c)+2,0,"lesson");const S2=lessonSplit(c);if(S2)P.splice(P.indexOf("s"+S2.i),0,"lesson2");betweens(c).reverse().forEach(b=>P.splice(P.indexOf("s"+b.i)+1,0,b.pid));return P}; // the chapter's story pages in the order they're read (stepsBase, focus mode off) and played
function pidAt(n,ed,t){const L=MARKS&&MARKS.full[n]&&MARKS.full[n][ed];if(!L||!L.length)return null;let p=L[0][0];for(const [id,s] of L)if(s<=t+1)p=id;return p}
function pidLabel(pid,n){const c=TRACKS.full.list().find(x=>x.num===n);return secName(c,pid)}
function stepOfPid(c,pid){const L=steps(c);const k=pid==="open"||isLesson(pid)||pid==="end"?L.findIndex(x=>x.k===pid):/^b\d/.test(pid)?L.findIndex(x=>x.p===pid):L.findIndex(x=>x.k==="scene"&&x.i===+pid.slice(1));return Math.max(0,k)}
function readPid(){const L=steps(CH);for(let p=Math.min(S.pos,L.length-1);p>=0;p--){const x=L[p];if(x.k==="open"||isLesson(x.k)||x.k==="end")return x.k;if(x.k==="between")return x.p;if(x.k==="scene")return "s"+x.i}return "open"}
function markTime(n,ed,pid){const L=MARKS&&MARKS.full[n]&&MARKS.full[n][ed];if(!L)return null;const order=PIDS(TRACKS.full.list().find(x=>x.num===n)||CH);for(let k=order.indexOf(pid);k>=0&&k<order.length;k++){const m=L.find(x=>x[0]===order[k]);if(m)return m[1]}return null}
const readAt=n=>store.get(`readat.${BID()}.${n}`,0);
function readFromBook(){const LB=lget().book;if(!LB)return;const pid=pidAt(LB.n,LB.ed,LB.t)||"open";if(NAR.page==="book")NAR.audio.pause();store.set("handoff.seen",LB.at||0);openChapter("full",LB.n);if(TRACK==="full"&&CH&&CH.num===LB.n)fullGo(stepOfPid(CH,pid),true)}
async function handoffOffer(){if(TRACK!=="full"||!CH||!S)return;const LB=lget().book;if(!LB||LB.n!==CH.num||!LB.at||LB.at<=readAt(CH.num)||LB.at<=store.get("handoff.seen",0))return;await bookMarks();if(TRACK!=="full"||!CH||CH.num!==LB.n)return;
  const pid=pidAt(LB.n,LB.ed,LB.t);if(!pid)return;const k=stepOfPid(CH,pid);if(k===S.pos||$("handoff"))return;
  const d=document.createElement("div");d.id="handoff";d.className="handoff";d.innerHTML=`<span>🎧 You were listening at <b>${esc(pidLabel(pid,LB.n))}</b> in the Audiobook (${fmtT(LB.t)}).</span><button class="btn small" type="button" id="hojump">Pick up there</button><button class="btn small ghost" type="button" id="hox" aria-label="Dismiss">✕</button>`;
  $("page").prepend(d);$("hojump").onclick=()=>{store.set("handoff.seen",LB.at);if(NAR.page==="book")NAR.audio.pause();fullGo(k,true)};$("hox").onclick=()=>{store.set("handoff.seen",LB.at);d.remove()}}
async function bookManifest(){bookMarks();if(BOOK&&Object.keys(BOOK.full||{}).length){if(!offNet())offBook(BOOK);return BOOK}if(NOAUD())return BOOK={full:{}};const cid=COURSE.id;await audFresh();let M;try{const r=await fetch(R(V2("audio/audiobook.json")),{cache:"no-store"});M=r.ok?await r.json():{full:{}}}catch(e){M={full:{}}}if(COURSE.id!==cid)return BOOK||{full:{}};if(!offNet())offBook(M);return BOOK=M}
function bookPlay(ed,n,at){const M=BOOK.full[n]&&BOOK.full[n][ed];if(!M)return;if(!offNet()&&!offItem(ed,n)){NAR.listening=false;narUI();offSay(`Chapter ${n} isn't saved here and you've got no signal. Tap Save next time you're connected.`);return}libTouch({t:"book",n});labQueue(n);NAR.bsec=null;NAR.free=false;bookMarks().then(()=>narTicks());NAR.page="book";NAR.book={ed,n};NAR.key="book";NAR.audio.pause();seekDrop();NAR.audio.src=bookSrc(ed,n,M);NAR.own=narOwn();NAR.audio.playbackRate=NAR.rate;
  if(at!=null){if(at>1)seekTo(at)}else{const LB=lget().book;const sameEd=LB&&LB.n===n&&LB.ed===ed;const pos0=sameEd?LB.t:0;
   if(pos0>5)seekTo(pos0);else NAR.audio.addEventListener("loadedmetadata",()=>{const pos=bookResumePos(ed,n,NAR.audio.duration);if(pos>5&&pos<(NAR.audio.duration-5))seekTo(pos)},{once:true})}
  NAR.listening=true;NAR.audio.play().then(()=>{narUI();narHighlight();narMedia()}).catch(()=>{});narUI();if(TRACK==="book")renderBook()}
async function renderBook(){setTimeout(ambSync,0);
  TRACK="book";setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;const B=await bookManifest();await bookMarks();if(TRACK!=="book")return;
  if(!offNet()&&!Object.keys(B.full||{}).length&&!TRACKS.full.list().length){$("page").innerHTML=`<h1>Audiobook</h1><p class="lead">No copy of this book here yet. Open it once with a signal and it'll be waiting next time.</p>`;return}
  const ed=store.get("bookEd."+COURSE.id,"story");const full=TRACKS.full.list();
  const playingAny=NAR.page==="book"&&!!NAR.book&&NAR.book.ed===ed,LB0=lget().book,LP0=store.get("lastplace."+COURSE.id,null),hereN=LB0&&LB0.ed===ed?LB0.n:LP0&&LP0.t==="full"?LP0.n:1; // the chapter you're on, marked as now when nothing plays
  const row=c=>{const M=B.full[c.num]&&B.full[c.num][ed];const done=store.get(`bookdone.${BID()}.${ed}.${c.num}`,false);const now=NAR.page==="book"&&NAR.book&&NAR.book.n===c.num&&NAR.book.ed===ed,here=!now&&!playingAny&&c.num===hereN;
    const dl=M?`<a class="dl prog" href="${esc(AU(R(M.src)))}" download title="Plain file of chapter ${c.num}. It won't track your place." aria-label="Plain file of chapter ${c.num}. It won't track your place.">⬇</a>`:"";
    const mk=(MARKS&&MARKS.full[c.num]&&MARKS.full[c.num][ed])||[];
    const secs=M&&mk.length?`<details class="bsecs"><summary class="prog">Sections</summary><div class="bsecl">${mk.map(([pid,t])=>`<button type="button" class="bsec" data-bn="${c.num}" data-bt="${t}"><span>${esc(secName(c,pid))}</span><span class="prog">${fmtT(t)}</span></button>`).join("")}</div></details>`:"";
    return `<div class="browwrap"><button class="brow ${now?"now":here?"here":""}" type="button" data-b="${c.num}" ${M?"":"disabled"}${now||here?` aria-current="true"`:""}><span class="cn">${c.num}</span><span class="ct">${esc(c.title)}</span><span class="cs">${M?`${Math.round(M.min)} min`:"not recorded yet"}${done?" · ✓":""}${now?(NAR.audio.paused?" · paused":" · playing"):here?" · now":""}</span></button>${M?offBtnHTML(c.num,ed):""}${dl}</div>${labMention(c)}${secs}`};
  if(COURSE.textOnly){$("page").innerHTML=`<h1>Audiobook</h1><div class="story"><p>${esc(COURSE.full_title||COURSE.title)} isn't recorded yet, so there's nothing to play. You can read every chapter that's out.</p></div><div class="bar"><button class="btn" type="button" id="bookread">Read the book</button></div>`;$("bookread").onclick=()=>{renderHome();renderRail();top()};return}
  $("page").innerHTML=`<h1>Audiobook</h1>${bfChapter()?`<div id="bfslot"></div>`:""}<p class="lead">No tapping needed. It plays the story with every decision made the best way, chapter after chapter, and keeps going with your phone locked. Pause or skip from your car or your lock screen.</p>
   <div class="edtoggle" role="radiogroup" aria-label="Edition"><button type="button" class="${ed==="story"?"on":""}" data-ed="story"><b>Story only</b><span class="prog">Just the novel. ${esc(COURSE.hero||"The lead")} makes the right calls and you hear what happens.</span></button><button type="button" class="${ed==="study"?"on":""}" data-ed="study"><b>Story + lessons</b><span class="prog">The story plus ${midMentor(MENTOR())}'s lesson, and each decision read aloud with a pause, then the answer and why. About twice as long.</span></button></div>
   ${(()=>{const LB=lget().book;if(!LB||!(B.full[LB.n]&&B.full[LB.n][ed]))return "";const same=LB.ed===ed;const c=full.find(x=>x.num===LB.n);return `<button class="handsfree" type="button" id="bresume"><span>▶</span><span><b>Resume chapter ${LB.n}${c?": "+esc(c.title):""}</b><span class="prog">${same?`at ${fmtT(LB.t)}`:`near where you stopped in ${LB.ed==="story"?"Story only":"Story + lessons"}`} · picks up on any device</span></span></button><button class="btn small ghost" type="button" id="bread">📖 Read from here${pidAt(LB.n,LB.ed,LB.t)?": "+esc(pidLabel(pidAt(LB.n,LB.ed,LB.t),LB.n)):""}</button>`})()}
   ${offPanelHTML()}${labWaitHTML()}<section class="bklist" id="bklist" aria-labelledby="bklisth"><h2 id="bklisth">Chapters</h2>${(()=>{const L=COURSE.bookRecordedOnly?full.filter(c=>B.full[c.num]&&B.full[c.num][ed]):full;return L.length?`<div class="brows">${L.map(row).join("")}</div>`:`<p class="prog">The narration for this edition is being recorded. Chapters show up here as they're ready.</p>`})()}</section>
   <p class="prog bknote">Plays chapter to chapter on its own and remembers where you stopped, on any device. Use ⟲ 10 for a quick refresher. Works with the lock screen and car controls.${full.some(c=>!(B.full[c.num]&&B.full[c.num][ed]))?" Chapters are recorded as you reach them.":""}</p>`;wireLabWait();
  bfMount();offWire();
  $("page").querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>{store.set("bookEd."+COURSE.id,b.dataset.ed);renderBook()});
  {const r=$("bresume");if(r)r.onclick=()=>{const LB=lget().book;if(LB)bookPlay(ed,LB.n)}}
  {const r=$("bread");if(r)r.onclick=()=>{readFromBook();top()}}
  $("page").querySelectorAll("[data-bn]").forEach(b=>b.onclick=()=>bookPlay(ed,+b.dataset.bn,+b.dataset.bt));
  $("page").querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{const n=+b.dataset.b;if(NAR.page==="book"&&NAR.book&&NAR.book.n===n&&NAR.book.ed===ed){if(NAR.audio.paused){NAR.audio.play();narHighlight()}else NAR.audio.pause();setTimeout(renderBook,50);return}bookPlay(ed,n)});
  try{ctxSync();if(window.frameSync)window.frameSync()}catch(e){console.error(e)} // the page drew after its manifest arrived: lay out the chapter list and the bookmarks now
}


/* ===== audiobook follow-along (approved 2026-10-12) =====
   While a chapter plays on the Audiobook page, its text shows with the word being read highlighted. The words and their times come from
   <audio>/episodes/chNN-<ed>.json (tools/book_text.mjs builds them from the page word timings, laid out the way the mp3 was assembled),
   so what shows is what is read: the right-answer path, and in Story + lessons the lesson, the decisions read aloud and the debriefs.
   Scene headings come from bookmarks.json. Tap a paragraph or a heading to jump the audio there. Scrolling the text by hand stops the
   auto follow and "Follow the reading" brings it back, as on chapter pages. The seek bar gets a tick at each scene start. Nothing here
   writes anywhere but the listening position the player already saves. */
const BTX={}; // index url -> index, or null when there is none
function btextUrl(n,ed){const M=BOOK&&BOOK.full[n]&&BOOK.full[n][ed];return M?R(M.src.replace(/(?:story\/)?full-ch(\d+)\.mp3$/,`episodes/ch$1-${ed}.json`)):null}
function bookText(n,ed){const it=!offNet()&&offItem(ed,n),u=it&&it.textKey?it.textKey:btextUrl(n,ed);if(!u||NOAUD())return Promise.resolve(null);if(u in BTX)return BTX[u]; // null: no index for this chapter; undefined: couldn't load it (offline), asked again next time
  return BTX[u]=(async()=>{let J,keep=false;try{const r=await fetch(u);if(r.ok){J=await r.json();keep=true}else if(r.status===404){J=null;keep=true}}catch(e){}
    if(J&&!(J.v===1&&J.n===n&&J.ed===ed&&Array.isArray(J.p)))J=null;if(!keep)delete BTX[u];return J})()}
const BF={id:null,el:null,box:null,words:[],times:null,cur:-1,scroll:0}; // the panel built for one chapter and edition, kept across renderBook
function bfChapter(){if(NAR.page==="book"&&NAR.book)return {n:NAR.book.n,ed:NAR.book.ed,live:true};const LB=lget().book;return LB&&BOOK&&BOOK.full[LB.n]&&BOOK.full[LB.n][LB.ed]?{n:LB.n,ed:LB.ed,t:LB.t,live:false}:null}
function bfBuild(J,c,ed){const L=(MARKS&&MARKS.full[J.n]&&MARKS.full[J.n][ed])||[];const at={};let k=0;
  for(const [pid,t] of L){while(k<J.p.length&&J.p[k][2][0]<t-0.05)k++;if(k<J.p.length)(at[k]=at[k]||[]).push([pid,t])}
  if(L.length&&J.p.length&&!at[0]){const f=Object.keys(at).map(Number).sort((a,b)=>a-b)[0];if(f!=null&&f<=2){at[0]=at[f];delete at[f]}} // the chapter title line comes just before the opening mark
  const html=J.p.map(([pid,words,ts],i)=>{const h=(at[i]||[]).map(([p,t])=>`<button type="button" class="bfh" data-t="${t}">${esc(secName(c,p))}</button>`).join("");
    const ws=words.split(" ");const cls=isLesson(pid)?" les":pid[0]==="o"?" deb":"";
    return `${h}<p class="bfp${cls}" data-t="${ts[0]}">${ws.map(w=>`<span class="bw">${esc(w)}</span>`).join(" ")}</p>`}).join("");
  const sec=document.createElement("section");sec.className="bfollow";sec.id="bfollow";sec.setAttribute("aria-label","Follow along");
  sec.innerHTML=`<div class="bfhead"><div><b>Chapter ${J.n}${c?": "+esc(c.title):""}</b><span class="prog">Playing ${ed==="story"?"Story only":"Story + lessons"} · Tap a paragraph to jump there</span></div>${bmBtnHTML("bfbm",false,"Bookmark this spot")}</div><div class="bmrow" id="bfbmrow" hidden></div><div class="bftext story" id="bftext" tabindex="0" aria-label="Chapter text">${html}</div>`;
  return sec}
function bfNote(msg){const s=document.createElement("section");s.className="bfollow";s.id="bfollow";s.innerHTML=`<p class="prog bfnote">${esc(msg)}</p>`;return s}
async function bfMount(){const slot=$("bfslot");if(!slot)return;const ch=bfChapter();if(!ch){slot.remove();return}
  const id=`${COURSE.id}|${ch.ed}|${ch.n}`;
  if(BF.id!==id||!BF.el){const J=await bookText(ch.n,ch.ed);if(!$("bfslot")||TRACK!=="book")return;const now=bfChapter();if(!now||`${COURSE.id}|${now.ed}|${now.n}`!==id)return;
    const c=TRACKS.full.list().find(x=>x.num===ch.n);
    if(!J){BF.id=J===null?id:null;BF.el=bfNote(J===null?`The follow-along text for chapter ${ch.n} isn't ready yet. The audio plays as usual.`:`The follow-along text couldn't load. Check your connection; the audio plays as usual.`);BF.box=null;BF.words=[];BF.times=null}
    else{BF.id=id;BF.el=bfBuild(J,c,ch.ed);BF.dur=J.dur;BF.box=BF.el.querySelector("#bftext");BF.words=[...BF.el.querySelectorAll(".bw")];BF.times=Float64Array.from(J.p.flatMap(p=>p[2]));BF.cur=-1;BF.scroll=0;bfWire();bmWireBook()}}
  const s=$("bfslot");if(!s)return;const fresh=!BF.el.isConnected&&BF.shown!==id;BF.shown=id;s.replaceWith(BF.el);
  if(fresh&&ch.live){const r=BF.el.getBoundingClientRect();const nb=$("narbar"),bar=nb&&!nb.hidden?nb.getBoundingClientRect().top:innerHeight;if(r.top<0||r.bottom>bar)pageScroll(()=>{if(!BF.el.isConnected)return;const q=BF.el.getBoundingClientRect(),t=nb&&!nb.hidden?nb.getBoundingClientRect().top:innerHeight;if(q.top<0||q.bottom>t){scrMine(700);BF.el.scrollIntoView({block:"start",behavior:"smooth"})}},true)} // a chapter just started: bring its text into view
  if(BF.box){BF.box.scrollTop=BF.scroll;BF.box.querySelectorAll(".bw.hl").forEach(e=>e.classList.remove("hl"));BF.cur=-1;
    if(!ch.live&&ch.t!=null){bfShow(ch.t,true)}else bfTick(true);BF.bmp=undefined;bmBookSync()}}
function bfWire(){const box=BF.box,a=NAR.audio;
  box.addEventListener("scroll",()=>{BF.scroll=box.scrollTop;const w=NAR.lastw;if(NAR.page==="book"&&NAR.free&&w&&w.isConnected&&box.contains(w)){const o=bfOff(w);narFollowUI(o.off,o.up)}},{passive:true});
  const free=()=>{if(NAR.page==="book"&&!a.paused)NAR.free=true};
  box.addEventListener("wheel",free,{passive:true});box.addEventListener("touchmove",free,{passive:true});
  box.addEventListener("keydown",e=>{if(["PageUp","PageDown","ArrowUp","ArrowDown","Home","End"," "].includes(e.key))free()});
  box.addEventListener("mousedown",e=>{if(e.offsetX>=box.clientWidth)free()}); // dragging the scrollbar
  BF.el.addEventListener("click",e=>{const p=e.target.closest("[data-t]");if(!p||!BF.el.contains(p))return;const sel=getSelection&&getSelection();if(sel&&!sel.isCollapsed&&String(sel).trim())return; // selecting text, not jumping
    bfJump(+p.dataset.t)})}
function bfJump(t){const ch=bfChapter();if(!ch)return;NAR.free=false;narFollowUI(false);
  if(ch.live){seekTo(Math.max(0,t),"para");narSavePos(true);bookSec();bfTick(true)}
  else bookPlay(ch.ed,ch.n,Math.max(0.01,t))}
// the part of the text box you can see: inside the box, on screen, and above the player bar
function bfView(){const b=BF.box.getBoundingClientRect(),nb=$("narbar"),bar=nb&&!nb.hidden?nb.getBoundingClientRect().top:innerHeight;const top=Math.max(b.top,0),bot=Math.min(b.bottom,bar);return bot-top<80?{top:b.top,bot:b.bottom,b}:{top,bot,b}}
function bfOff(w){const r=w.getBoundingClientRect(),v=bfView();return {off:r.top<v.top+4||r.bottom>v.bot-4,up:r.top<v.top+4}}
function bfScrollTo(w,instant){const box=BF.box;if(!box||!w)return;const r=w.getBoundingClientRect(),v=bfView();const want=box.scrollTop+(r.top-v.top)-(v.bot-v.top)*0.3;
  box.scrollTo({top:Math.max(0,want),behavior:instant||Math.abs(want-box.scrollTop)>box.clientHeight*2?"auto":"smooth"})}
// highlight the word at time t (binary search on the word start times), and follow it unless the reader scrolled away
function bfShow(t,instant){if(!BF.times||!BF.box||!BF.box.isConnected)return;const T=BF.times;let lo=0,hi=T.length-1,i=-1;while(lo<=hi){const m=(lo+hi)>>1;if(T[m]<=t+0.02){i=m;lo=m+1}else hi=m-1}
  if(i===BF.cur&&!instant)return;if(BF.cur>=0&&BF.words[BF.cur])BF.words[BF.cur].classList.remove("hl");BF.cur=i;const w=BF.words[Math.max(0,i)];if(!w)return;if(i>=0)w.classList.add("hl");NAR.lastw=w;bmBookSync();
  const o=bfOff(w);if(o.off&&(!NAR.free||instant))bfScrollTo(w,instant);if(NAR.page==="book")narFollowUI(o.off&&NAR.free&&!instant,o.up)}
function bfTick(instant){if(NAR.page!=="book"||!NAR.book||TRACK!=="book"||BF.id!==`${COURSE.id}|${NAR.book.ed}|${NAR.book.n}`)return;
  const d=NAR.audio.duration;if(BF.box&&d&&BF.dur&&Math.abs(d-BF.dur)>0.5){BF.el.replaceWith(BF.el=bfNote(`The follow-along text for chapter ${NAR.book.n} is being updated to match new audio. The audio plays as usual.`));BF.box=null;BF.times=null;return} // the mp3 was re-rendered after the index was built
  bfShow(NAR.audio.currentTime||0,instant)}
/* scene ticks on the seek bar (Audiobook only): one tappable mark per bookmark, dropped where it would crowd the one before it */
function narTicks(){const box=$("narticks");if(!box)return;const a=NAR.audio,d=a.duration;
  if(NAR.page!=="book"||!NAR.book||!d||!MARKS){box.innerHTML="";return}
  const {n,ed}=NAR.book,L=(MARKS.full[n]&&MARKS.full[n][ed])||[],c=TRACKS.full.list().find(x=>x.num===n),W=box.clientWidth||300,TH=8; // TH: half the range thumb, where the track starts and ends
  let last=-1e9;box.innerHTML=L.filter(([,t])=>t<d).map(([pid,t])=>{const x=TH+(W-2*TH)*t/d;if(x-last<26)return "";last=x;const lab=secName(c,pid);
    return `<button type="button" class="ntick" style="left:calc(${TH}px + (100% - ${2*TH}px) * ${(t/d).toFixed(5)})" data-t="${t}" aria-label="${esc(lab)}, ${fmtT(t)}" data-tip="${esc(lab)} · ${fmtT(t)}"><i></i></button>`}).join("");
  box.querySelectorAll(".ntick").forEach(b=>b.onclick=()=>{if(NAR.page!=="book")return;seekTo(+b.dataset.t,"tick");NAR.free=false;narSavePos(true);bookSec();if(NAR.audio.paused)narHighlight()})}
["loadedmetadata","durationchange"].forEach(ev=>NAR.audio.addEventListener(ev,()=>{narTicks();bfTick(true)}));
addEventListener("resize",()=>narTicks());


/* ===== chapter art + "In this scene" cast strip ===== */
function REF_ART(){return COURSE.refArt||{}}
function chapterArt(){if(!CH)return "";const n=TRACK==="full"?CH.num:REF_ART()[CH.num];if(!n)return "";const nn=String(n).padStart(2,"0");
  const img=imgTag("art/full-ch"+nn,artAlt("ch"+nn+"-banner"),"this.parentNode.remove()");return img?`<div class="chart">${img}</div>`:""}
/* scene pictures (2026-12-08): courses/<id>/art/scenes/<key>.svg, key f<n>-lesson, the decision's id (f1s5) or f<n>-end for the debrief; only drawn when assets.js lists the file */
/* what a banner or scene picture shows, for a reader who can't see it: a book that has courses/<id>/alt.js (Caution Three). The others' pictures stay unannounced, as they were */
function artAlt(key){const D=(window.HALCYON_DATA||{})[COURSE.id];return `alt="${esc((D&&D.alt&&D.alt[key])||"")}"`}
function sceneArt(key,cls){if(TRACK!=="full"||!CH||!key)return "";const img=imgTag("art/scenes/"+key,artAlt(key)+' loading="lazy"',"this.parentNode.remove()");return img?`<div class="chart scenepic${cls?" "+cls:""}">${img}</div>`:""}
function castStrip(){
  const pg=$("page");if(!pg||!(TRACK==="full"||TRACK==="ref")||!castList().length)return;const old=pg.querySelector(".xray");if(old)old.remove();
  const scope=[...pg.querySelectorAll(".outcome").length?pg.querySelectorAll(".story p, .outcome .story p"):pg.querySelectorAll(".story p, .lesson .story p, .choice span")];
  const text=scope.map(e=>e.textContent).join(" ");const speakers=new Set([...pg.querySelectorAll("[data-who]")].map(e=>e.dataset.who));
  const reach=store.get("spoilers",false)?99:Math.max(storyReach(),TRACK==="full"?CH.num:0);
  const who=castList().filter(c=>{if(c.firstChapter>Math.max(1,reach))return false;const first=c.name.split(" ")[0],last=c.name.split(" ").slice(-1)[0];
    if(castPoss(c.name))return speakers.has(c.speaker||"");
    if(first==="The")return c.speaker?speakers.has(c.speaker):new RegExp(`\\b[Tt]${c.name.slice(1)}\\b`).test(text); // no name to look for, so "the" can't count as one
    return speakers.has(c.speaker||"")||new RegExp(`\\b(${first}|${last})\\b`).test(text)});
  const tutor=pg.querySelector(".lesson")&&castList().find(c=>c.name===MENTOR_FULL()||c.name.split(" ").includes(MENTOR())); // each book's lesson is taught by its mentor (Ruth, Abby, Colleen, Vern...)
  if(!teacherMet(CH?CH.num:1)&&pg.querySelector(".lesson")){const real=window.HALCYON_MENTOR(COURSE,CH.num).mentorFull,k=who.findIndex(c=>c.name===real);if(k>=0)who.splice(k,1)} // their lesson, opened before the story gets there
  if(tutor&&!(tutor.firstChapter>Math.max(1,reach))&&!who.find(c=>c.id===tutor.id))who.unshift(tutor)
  if(!who.length)return;const el=document.createElement("div");el.className="xray";
  el.innerHTML=`<span class="prog">In this scene</span>${who.slice(0,8).map(c=>`<button type="button" class="xp" data-x="${c.id}" title="${esc(c.name)}">${avatar(c,34)}<span>${esc(castShort(c.name))}</span></button>`).join("")}`;
  const h=pg.querySelector("h1,h2");if(h)h.after(el);else pg.prepend(el);
  el.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{save();renderCast(b.dataset.x);top()});
}


/* ===== soundscapes and stings ===== */
const AMB={on:store.get("amb",false),vol:store.get("ambvol",0.25),cur:null,els:[audioGuard(new Audio()),audioGuard(new Audio())],i:0,sting:audioGuard(new Audio()),lastSting:""};
AMB.els.forEach(a=>{a.loop=true;a.volume=0});
/* every word is matched whole: "toward" isn't a ward, "crack" isn't a rack, "struck" isn't a truck and a brainstorm isn't weather (2026-12-24) */
const AMB_RAIN=/\b(rain(s|ed|ing|y)?|(thunder)?storms?|stormy|thunder|downpours?)\b/i,AMB_MORNING=/\b(kitchens?|mornings?|breakfast|sunrise|dawn)\b/i,AMB_CAR=/\b(drove|drive|cars?|trucks?|traffic|highway|I-25)\b/i;
const AMB_RULES=[["jet",/\b(flight line|F-16|crew chief|jet engines?|afterburners?|jets?)\b/i],["servers",/\b(data cent(er|re)s?|servers?|server room|racks?|GPUs?|IronPeak|clusters?|burn-in)\b/i],["hospital",/\b(hospitals?|ICU|nurses?|clinicians?|wards?|Cheyenne|Greeley|Fort Collins|bedside)\b/i],["rain",AMB_RAIN],["night",/\b(midnight|night|dark|stars|11:\d\d PM)\b/i],["morning",/\b(kitchens?|6:12|mornings?|breakfast|sunrise|dawn)\b/i],["coffee",/\b(coffee shop|café|cafe|baristas?)(?!\w)/i],["car",AMB_CAR],["boardroom",/\b(board meeting|boardroom|the board|conference room)\b/i]];
/* PMP v2 settings: mission control and the readiness board, the test stand and the pad, wind on the plains, rain and surf at the Cape. No servers or hospital. */
const AMB_PMP=[["launch",/hot fire|test stand|\bthe pad\b|launch pad|liftoff|ignition|countdown|\bT minus\b/i],["surf",/\bthe Cape\b|\bsurf\b|\bocean\b|\bbeach\b|Atlantic|Cocoa/i],["mission",/mission control|flight control|blockhouse|\bconsoles?\b|\bon the loop\b|readiness board/i],["jet",/flight line|F-16|crew chief|jet engine|afterburner|\bjets?\b/i],["rain",/\b(rain(s|ed|ing|y)?|(thunder)?storms?|stormy|thunder|downpours?|hurricanes?)\b/i],["wind",/\bwind\b|\bgusts?\b|plains|prairie|Limon/i],["night",/midnight|\bnight\b|\bdark\b|stars/i],["morning",AMB_MORNING],["coffee",/coffee shop|café|cafe|barista/i],["car",/\b(drove|drive|cars?|trucks?|traffic|highway|I-70|I-25)\b/i],["boardroom",/boardroom|conference room/i]];
/* Danny's Logbook (2026-12-08): a small airport on the Front Range by day. In the air first, then the engine on the ground, the hangar,
   the field, then the everyday places; lessons are Abby's briefing room. */
const AMB_PILOT=[["cockpit",/\b(cruise|cruising|climb(ed|ing)?|descen(t|ding)|downwind|base leg|on final|short final|the pattern|clearing turns?|stall|slow flight|steep turn|level off|trim(med)?|yoke|rudder|altimeter|feet on the|[0-9],?[0-9]00 feet|in the air|airborne|aloft|windshield|side window|o.clock|the horizon|the nose)\b/i],["ramp",/\b(run.?up|mags?|magnetos?|start(ed)? the engine|engine (start|running|idling)|propeller|the prop|taxi(ed|ing)?|throttle|mixture|primer)\b/i],["hangar",/\bhangar\b/i],["airfield",/\b(ramp|tie.?downs?|tiedown|runway|windsock|airport|airfield|the field|walkaround|preflight|fuel (sample|cup|tank)|sumps?|chocks|Erie|FBO|tower)\b/i],["rain",AMB_RAIN],["night",/midnight|\bnight\b|\bdark\b|stars/i],["morning",AMB_MORNING],["coffee",/coffee shop|café|cafe|barista/i],["car",AMB_CAR]];
// Hearth (ASEP): aboard the station (the cabin, 12/13 Commissioning frame), then the Centennial plant in the flashbacks: the pressure test cell, the clean room, the high bay; the rest falls back to the shared rules
const AMB_ASEP=[["cabin",/\b(aboard|the Keel|the house|quarter (one|two|three|four)|bunk|floated|floating|float|weightless|the lifeboat|capsule|in orbit|orbit)\b/i],["testcell",/test cell|\bchamber\b|pressure test|proof test|leak (test|check|rate)|\bpumps?\b|\bpsi\b/i],["cleanroom",/clean ?room|bunny suit|cleanroom/i],["highbay",/high bay|mockup|overhead crane|\bcrane\b|forklift|shop floor|the floor of the plant/i],...AMB_RULES.filter(([k])=>k!=="jet"&&k!=="servers"&&k!=="hospital")];
/* No Cure, No Pay: the wreck on the Anvil and the island beside it. Weather first, then a pump room, inside the hull (the big metal room, "hangar"),
   a van, a kitchen, the pub, a meeting; everything else, the lessons too, is the sea. No office, hospital or server room, and no crickets (night) */
const AMB_SALVAGE=[["rain",/\b(rain(s|ed|ing)?|the storm|thunder|downpours?|squalls?|hail)\b/i],["wind",/\b(gales?|gusts?|gusting|the wind|windy|helicopters?)\b/i],["testcell",/\b(pump room|generators?|compressors?|pumps (ran|running|were running|going))\b/i],["hangar",/\b(engine room|below decks?|passageways?|corridors?|companionway|(cargo|number (one|two|three|four|five)) holds?|the hold|inside (the|her) (hull|wreck|ship)|air pocket|cofferdam|accommodation block)\b/i],["car",/\b(drove|driving|in the (van|car|truck|lorry)|the road)\b/i],["morning",/\b(kitchens?|kettle|sunrise)\b/i],["coffee",/\b(the pub|pub|café|cafe|canteen|hotel bar)(?!\w)/i],["briefing",/\b(courtroom|boardroom|conference room|meeting room|village hall|church hall)\b/i]];
/* Caution Three: a desert race. Bare wind is the fallback and the first rule: anything about a mine, and the pages round the coffin, get wind and nothing else. Then the
   cargo plane, the dust storm, a wedding and a village, inside a tent, inside Barbara, the camp. The phrases are the book's own (tests/rally_ambience.test.mjs holds every page). */
const AMB_RALLY=[["wind",/\b(a mine|mined|the coffin|side of the airplane|I typed it again|the ramp up|get out of your cars|we hit the water)\b/i],["cargo",/\b(floor of an airplane|down that airplane|inside an airplane|whole airplane|loadmaster)\b/i],["sandstorm",/\b(the light went orange|all brown|there was brown|in the brown|through the brown|the brown opened|brown (wall|light)|(a|the) gust|gust sheet|getting worse by three|hit us from the side|over our roof|headlights behind us)\b/i],["village",/\b(a wedding|the bride('s)?|left in the village|the jack (was|went))\b/i],["tent",/\b((the|a|somebody's) cot|(one|foot of) sleeping bag|(under|around) the lantern|the tool chest|call Barcelona)\b/i],["rallycar",/\b(we were doing (sixty|seventy|ninety|eighty)|(he was|we're) doing ninety|(got|had) her up to|foot flat|foot on the brake|he pumped it|looked at the dash|third gear|ninety at|hairpin|two wheels|had (both hands on the wheel, up|the one hand|it in second)|foot off the gas|the last one, for a while|all four of them hit|cat off a counter|calling them by|passed seventeen|honked back|he turned her around|miles without a word|old gravel road|one word, Noa)\b|brake!/i],["camp",/\b((the|this|in|to|of|a) camp|Sully (said|was crying)|knocked over the chair|on Barbara's hood|the loudspeaker|behind the generator|gas line|a fire that night|the (cook tent|fire|cook)|that crooked three|the water truck|Florian waited|Sully's truck|chalk)\b/i]];
/* Chapters 11 and 12 are the mined road, and what the road sounds like tells you nothing. So no page or lesson there gets anything but the wind, whatever its words say:
   no engine, no gravel, no hum. Only the two pages at home in January, after the race, are let out. */
const AMB_RALLY_MINED=[["morning",/\b(the one with the rooster on it|the feed store)\b/i]];
/* Two Minutes Dead: a list of pages (chapter.page, the ids steps() gives them), not of words: these pages share their words (every place has a door, a phone and a glass in it), and a
   list of what to look for would say in the code what a page doesn't say yet. Everywhere that isn't named here, the lessons too, is a quiet room (boardroom). hush: no sound at all, for the grave pages. A page that turns
   partway keeps its place's sound to the end, and the quiet starts on the next one, so the sound never knows more than the reader. party is the book's own loop (tools/ambience.py);
   hangar is the bare concrete, testcell the cold store, coffee a kitchen or a small bar with people in it. tests/heist_ambience.test.mjs holds every page */
const AMB_HEIST={
  party:"1.s4 1.s5 1.b5 1.b11_3 2.s3 2.s4 2.b4_1 2.s5 2.s8 2.b8 2.s9 2.s10 2.s11 2.b11 2.end 3.b1 3.s4 3.s5 3.b5 3.s7 3.s9 6.s3 6.b3 6.s4 6.s5 6.b5 6.s6 6.b6 6.s7 6.b7 6.s8 6.s9 6.s10 6.b10 6.b10_1 6.b10_2 6.s11 6.end 7.open 7.s6 7.b6 7.s7 7.b10_1 7.b10_2 7.b10_3 7.s11 7.b11 7.b11_1 8.s6 8.s7 8.b7 8.s8 8.s9 8.s11 8.b11 8.b11_1 8.b11_2 8.b11_3 8.b11_4 9.open 9.s0 9.s1 10.b6 11.s3 11.s4 11.s5 11.s6",
  car:"1.s3 1.b3 1.b11_4 2.s1 3.b9 3.s10 4.s4 4.b4 6.b1 6.s2 6.b2 8.s10 10.s5 10.b5 10.s6 10.s7 10.b7 10.s8 10.s9 10.b9 10.s10 10.b10",
  wind:"2.s7 3.s6 3.b6 3.b6_1 3.b6_2 3.b6_3 3.b6_4 4.end 5.s10 5.s11 5.end 8.b5 8.end 11.b9_1 11.b9_2 11.s10 11.s11 11.end",
  hangar:"2.s2 4.s5 5.s2 5.s3 5.b3 5.s4 5.s5 5.s6 5.s7 5.b7 5.s8 5.b8 5.s9 5.b9 5.b9_2 10.open 10.s0 10.s1 10.s2 10.s3 10.s4 10.b4 11.s9 11.b9",
  morning:"1.end 7.b2 7.s3 7.s4 7.s5",testcell:"5.s1",coffee:"5.open 5.s0 11.s8 12.s3 12.b3 12.s4 12.s5 12.b5 12.s6 12.s7 12.s8 12.s9 12.s10 12.s11 12.end",
  hush:"1.b11_1 1.b11_2 2.b4 3.b11 4.b10_4 5.b9_1 7.end 8.open 9.end 10.s11 10.b11_1 10.b11_2 10.end 12.b2_3 12.b2_4 12.b2_5 12.b2_6"};
const AMB_PAGES={heist:Object.fromEntries(Object.entries(AMB_HEIST).flatMap(([k,L])=>L.split(" ").map(p=>[p,k==="hush"?"":k])))};
const AMB_BOOK={pilot:AMB_PILOT,asep:AMB_ASEP,salvage:AMB_SALVAGE,rally:AMB_RALLY,heist:AMB_HEIST}; // a book's own list; the rest share AMB_RULES (tests/book_features.test.mjs reads these keys)
function ambFor(text,kind,pid){const id=COURSE&&COURSE.id,P=AMB_PAGES[id];if(P)return P[(CH?CH.num:0)+"."+pid]??"boardroom";const brief=id==="pilot"||id==="asep",rally=id==="rally",mined=rally&&CH&&CH.num>10;if(kind==="lesson")return PMP2()?"mission":id==="salvage"?"surf":rally?(mined?"wind":"tent"):brief?"briefing":"boardroom";for(const [k,re] of (PMP2()?AMB_PMP:mined?AMB_RALLY_MINED:AMB_BOOK[id]||AMB_RULES))if(re.test(text))return k;return id==="pilot"?"briefing":id==="salvage"?"surf":rally?"wind":"office"}
window.__amb=(t,k,p)=>ambFor(t,k,p); window.__steps=c=>stepsBase(c); // for tests/scene_extras.spec.mjs
window.__ambcur=()=>AMB.cur; // for tests/rally_media.spec.mjs
window.__ambq=()=>({hush:!!AMB.hush,loud:AMB.els.filter(a=>!a.paused&&a.volume>0).length}); // for tests/hold.spec.mjs
// one fade at a time on an element: a new one takes over, so a fade out that was still running can't pause the next page's sound, or bring one up over a hold
function fade(a,to,ms){const from=a.volume,t0=performance.now(),id=a.__fade=(a.__fade||0)+1;const step=()=>{if(a.__fade!==id)return;const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(step);else if(to===0)a.pause()};requestAnimationFrame(step)}
function ambSync(){
  const inChapter=(TRACK==="full"||TRACK==="ref")&&CH;if(!AMB.on||!inChapter){AMB.els.forEach(a=>fade(a,0,800));AMB.cur=null;return}
  const pg=$("page");const text=[...pg.querySelectorAll(".story p, .prop")].map(e=>e.textContent).join(" ");const kind=pg.querySelector(".lesson")?"lesson":"";
  const st=TRACK==="full"&&S?steps(CH)[Math.min(S.pos,steps(CH).length-1)]:null,want=ambFor(text,kind,st&&recapPidOf(st));if(!want){if(AMB.cur!=="")AMB.els.forEach(a=>fade(a,0,1500));AMB.cur=""}else if(want!==AMB.cur||AMB.shut){AMB.shut=false;const old=AMB.els[AMB.i];AMB.i=1-AMB.i;const nw=AMB.els[AMB.i];nw.__fade=(nw.__fade||0)+1;nw.src=AU(`audio/amb/${want}.mp3?v=2`);nw.volume=0;nw.play().then(()=>{if(AMB.els[AMB.i]!==nw||AMB.cur!==want)return;if(AMB.hush)nw.pause();else fade(nw,AMB.vol,1500)}).catch(e=>{if(e&&e.name==="NotAllowedError"&&AMB.els[AMB.i]===nw&&AMB.cur===want)AMB.shut=true});/* no sound before the reader's first tap: asked again on the next page, even if it's the same place */fade(old,0,1500);AMB.cur=want}
  // chapter stings
  const isOpen=!!pg.querySelector(".chart")&&(TRACK==="full"?S.pos===0:S.step<0);const isEnd=pg.querySelector(".end-grid");const tag=`${TRACK}${CH.num}${isOpen?"o":isEnd?"e":""}`;
  if((isOpen||isEnd)&&AMB.lastSting!==tag){AMB.lastSting=tag;if(!want)return;/* a page with no sound has no sting either */AMB.sting.src=AU(isOpen?"audio/sting-open.mp3":"audio/sting-close.mp3");AMB.sting.volume=Math.min(1,AMB.vol*2.4);AMB.sting.play().catch(()=>{})}
}
/* a held silence on the page (timings "hold": [[start s, seconds]], tools/render_pages_gemini.py) is silent all the way: the background sound is gone
   before it starts and comes back after it. iOS ignores volume, so there it stops at the end of the fade */
function ambHold(){const T=NAR.timings[NAR.key],P=T&&NAR.page&&T[NAR.page],a=NAR.audio,t=a.currentTime||0,q=!!(P&&P.hold&&!a.paused&&P.hold.some(([s,d])=>t>=s-1.2&&t<s+d))||NAR.page==="book"&&!a.paused&&!!AMB_PAGES[COURSE&&COURSE.id]; // the Audiobook reads on past the page that's up, holds and all: in a book whose sounds go by the page, they wait till it stops
  if(q===!!AMB.hush)return;AMB.hush=q;const el=AMB.els[AMB.i];if(!AMB.on||!AMB.cur)return;if(q){fade(el,0,600);return}
  setTimeout(()=>{if(AMB.on&&AMB.cur&&!AMB.hush&&AMB.els[AMB.i]===el)el.play().then(()=>fade(el,AMB.vol,1500)).catch(()=>{})},a.paused?700:0)}
["timeupdate","pause","seeked"].forEach(ev=>NAR.audio.addEventListener(ev,ambHold));
function ambUI(){const t=$("ambtoggle");if(t)t.checked=AMB.on;const v=$("ambvol");if(v)v.value=AMB.vol}

/* ===== home and rail ===== */
function chapterProgress(tr,c){const st=load(tr,c.num);if(!st)return "";if(tr==="ref")return st.step>=c.scenes.length?`${st.score}/${c.scenes.length*3}`:(st.step>=0?"in progress":"");const total=steps(c).length;return st.doneAt||(st.pos||0)>=total-1?"done":((st.max||0)>0?"in progress":"")}
/* ===== book progress (approved 2026-10-12): how far through the Full Course, and about how long is left =====
   Pages are the chapter's steps (steps(c)) minus the optional Labs step, counted over every published chapter. A finished chapter counts
   all its pages. Otherwise a decision, drill, exercise or quiz page counts once it's answered (the same test as the ✓ in Contents), and
   the opening, the lesson and the ending count once the reader has moved past them (index below st.max). Read only: every state comes
   from load() (the store, so the test profile shows its own), nothing is written.
   Time left, per page not yet done: a page the reader's audiobook edition narrates (bookEd, "story" by default: opening, decisions, ending;
   "study" adds the lesson, as in PIDS) gets an equal share of that chapter's real narration minutes from audiobook.json. Every other page
   (drills, exercise, quiz, a lesson the story edition skips, any chapter without narration) is its on-screen word count at READ_WPM. */
const READ_WPM=200;
const BP_WORDS=new WeakMap();
function bpWords(v){if(v==null||typeof v==="number"||typeof v==="boolean")return 0;if(typeof v==="string")return v.replace(/<[^>]*>/g," ").split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
  if(typeof v==="function"){try{return bpWords(v(freshFull(),{},{}))}catch(e){return 0}} // scene text and chapter endings are functions of the reader's state: count a fresh run
  if(Array.isArray(v))return v.reduce((a,x)=>a+bpWords(x),0);return Object.entries(v).reduce((a,[k,x])=>a+(BP_SKIP.has(k)?0:bpWords(x)),0)}
const BP_SKIP=new Set(["id","after","task","domain","approach","video","src","a","s","d","best","flag"]); // ids, tags and links, not words on the page
function bpPageWords(c,x){let m=BP_WORDS.get(c);if(!m){m={};BP_WORDS.set(c,m)}const k=stepKey(x);if(m[k]!==undefined)return m[k];let w=0;
  if(x.k==="open")w=bpWords(c.opening);else if(isLesson(x.k))w=c.lesson?bpWords([c.lesson.title,lessonSecs(c,x.k).map(i=>c.lesson.sections[i])]):0;else if(x.k==="end")w=bpWords(c.closing);else if(x.k==="between"){const b=betweenOf(c,x.p);w=b?bpWords([b.title,b.text]):0}
  else if(x.k==="scene"){const sc=c.scenes[x.i],o=sc.opts||[];w=bpWords(sc.text)+bpWords(o.map(y=>y.t))+(o.length?Math.round(o.reduce((a,y)=>a+bpWords([y.after,y.why]),0)/o.length):0)} // the scene, its choices, and one outcome with the mentor's reasoning
  else if(x.k==="drill")w=bpWords(c.drills[x.j]);else if(x.k==="exercise")w=bpWords(c.exercise);else if(x.k==="practice"){const s=practiceOf(c,x.p);w=s?bpWords([s.title,s.intro,s.items]):0}else if(x.k==="quiz")w=bpWords([c.quiz,c.cases]);
  return m[k]=w}
function bpPageDone(c,st,x,p){if(!st)return false;if(x.k==="scene")return (st.picks||{})[x.i]!==undefined;if(x.k==="between")return (st.picks||{})[x.i]!==undefined&&p<(st.max||0);if(x.k==="drill")return !!(st.drills&&st.drills[x.j]);if(x.k==="exercise")return !!st.ex;if(x.k==="practice")return pracAll(st,c,x.p);if(x.k==="quiz")return !!st.quiz;if(x.k==="lesson"&&typeof st.lr==="boolean")return st.lr;if(x.k==="lesson2"&&typeof st.lr2==="boolean")return st.lr2;return p<(st.max||0)}
function bookEdition(){return store.get("bookEd."+COURSE.id,"story")}
/* {pct (0 to 100, unrounded), done, total pages, pub (published chapters), planned, cur (chapter to show), all (every published chapter done), mins left (null without timing)} */
function bookProgress(withTime){const L=TRACKS.full.list(),ed=bookEdition(),B=withTime&&BOOK&&BOOK.full||{};let done=0,total=0,mins=0;const doneCh=[];
  L.forEach(c=>{const st=TRACK==="full"&&CH&&S&&CH.num===c.num?S:load("full",c.num);const pg=steps(c).map((x,p)=>[x,p]).filter(([x])=>x.k!=="labs");
    const fin=!!st&&(!!st.doneAt||(st.pos||0)>=steps(c).length-1);if(fin)doneCh.push(c.num);
    const A=B[c.num]&&B[c.num][ed],narr=x=>!!A&&(x.k==="open"||x.k==="scene"||x.k==="between"||x.k==="end"||(isLesson(x.k)&&ed!=="story"&&!!c.lesson&&(!window.HalcyonOrder.lessonSpoken||window.HalcyonOrder.lessonSpoken(c)[x.k])));const nn=pg.filter(([x])=>narr(x)).length;
    pg.forEach(([x,p])=>{total++;if(fin||bpPageDone(c,st,x,p)){done++;return}if(withTime)mins+=narr(x)?A.min/nn:bpPageWords(c,x)/READ_WPM})});
  // the chapter named: the open one on a chapter page; elsewhere the last chapter played, or when that one's finished the next unfinished one after it
  const lp=store.get("lastplace."+COURSE.id,null),lpn=lp&&lp.t==="full"&&L.some(c=>c.num===lp.n)?lp.n:0,here=TRACK==="full"&&CH&&!revisiting(CH.num)?CH.num:lpn&&!doneCh.includes(lpn)?lpn:null;
  const left=L.filter(c=>!doneCh.includes(c.num)),next=((left.find(c=>c.num>lpn)||left[0])||{}).num??null;
  return {pct:total?done/total*100:0,done,total,pub:L.length,planned:Math.max(COURSE.planned||0,L.length),cur:here??next,all:L.length>0&&doneCh.length===L.length,mins:withTime?mins:null}}
function fmtLeft(m){if(m==null)return "";if(m<0.5)return "less than a minute left";if(m<10){const r=Math.max(1,Math.round(m));return `about ${r} minute${r>1?"s":""} left`}
  if(m<57.5)return `about ${Math.round(m/5)*5} minutes left`;if(m<600){const h=Math.round(m/30)/2;return `about ${h} hour${h>1?"s":""} left`}return `about ${Math.round(m/60)} hours left`}
function bpPctText(P){const p=Math.floor(P.pct);return P.done&&!p?"under 1%":p+"%"}
function bpLabel(P){const partial=P.planned>P.pub;return `${bpPctText(P)} ${partial?"of what's written":"complete"}`}
function bpLine(P){const partial=P.planned>P.pub,parts=[bpLabel(P)];
  if(P.all)parts.push(partial?`Every written chapter done (${P.pub} of ${P.planned}), ${P.planned-P.pub} more coming`:`All ${P.pub} chapters done`);
  else{if(P.cur)parts.push(`Chapter ${P.cur} of ${P.planned}`);if(partial)parts.push(`${P.pub} written so far`);if(P.mins!=null&&P.mins>0)parts.push(fmtLeft(P.mins))}
  return parts.join(" · ")}
function bpBarHTML(P,cls,deco){const w=Math.max(0,Math.min(100,P.pct));return `<span class="bpbar${cls?" "+cls:""}" ${deco?`aria-hidden="true"`:`role="progressbar" aria-label="${esc(bpLabel(P))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.floor(w)}"`}><span style="width:${w.toFixed(2)}%"></span></span>`} // deco: inside a button, where the text beside it says the same thing
/* the rail card: on the book's home page and its chapter pages, hidden everywhere else */
let BP_BOOK=null,BP_WAIT=false; // the course whose audiobook manifest this page has asked for (once per course), and whether that request is still out
function bookBarSync(){const el=$("bookbar");if(!el)return;const on=!!COURSE&&(TRACK===null||TRACK==="full"||TRACK==="ref")&&!!$("page")&&!document.querySelector(".rail").hidden&&TRACKS.full.list().length>0;
  el.hidden=!on||TRACK===null&&!whole(COURSE);if(el.hidden){if(on)el.innerHTML=`<span hidden data-bookwait></span>`;return} // the course home's one loading line is under Full Course
  if(BP_BOOK!==COURSE.id&&!(BOOK&&Object.keys(BOOK.full||{}).length)){const cid=BP_BOOK=COURSE.id;BP_WAIT=true;bookManifest().then(()=>{if(COURSE.id!==cid)return;BP_WAIT=false;if(!$("bookbar").hidden)bookBarSync()})}
  if(!whole(COURSE)){el.innerHTML=`<h3>Your progress</h3><p class="prog bpline" role="status" data-bookwait>${bookWaitLine()}</p>`;return} // the percent counts every chapter
  const P=bookProgress(true);if(BP_WAIT)P.mins=null;/* no time until the narration minutes are in, so the number doesn't jump on first paint */const parts=bpLine(P).split(" · ");el.innerHTML=`<h3>Your progress</h3>${bpBarHTML(P)}<p class="bpline">${parts.map((x,i)=>`<span class="bpp">${i?"":"<b>"}${esc(x)}${i?"":"</b>"}</span>`).join(" · ")}</p>`} // each part stays whole; lines break only at the separators
/* the course home (UX step 5b, 2026-12-01). With the whole book in it's drawn as always. Before that (a brand new reader's first open, a deep
   link, a Library card) it's drawn from what's already here: the course entry, its meta, and the one chapter its button names (homeOpen
   loads it); everything that counts the whole book (chapters done, the tiles, the next step, the final, the review and writing buttons,
   another book's practice exam) is a loading line (data-bookwait), and wholeArrived draws the page again with the whole book. */
let HOME_PART=false,homeRaw=null;
/* one loading line, where the chapter tiles go (5b polish, 12/01); every other part that waits draws nothing but keeps a hidden data-bookwait
   hook, so wholeMissed and the fail path still reach it. On a hang the one line says didn't load, with Try again. homeSlot keeps the next
   step's room above the fold, so the page doesn't jump down when it fills in. */
const homeWait=()=>`<p class="mockwait homewait" role="status" data-bookwait>${COURSE._wholeBad?"":`<span class="spin" aria-hidden="true"></span>`}${bookWaitLine()}</p>`;
const homeHold=()=>`<span hidden data-bookwait></span>`;
/* the next step a returning reader's whole book will give (studyPlan's first item): the first chapter with nothing saved or not finished. A
   chapter saved but without doneAt needs its steps to tell, so homeGate loads it (homeProbe). null: every chapter finished. */
function homeProbe(c){const out=[];for(const n of chNums(c)){const st=withCourse(c,()=>store.get("c"+keyOf("full",n),null));if(!st)break;if(!st.doneAt)out.push(n)}return out} // every one it may need: old saves finished without doneAt too
function homeNext(){const L=TRACKS.full.list();for(const n of chNums(COURSE)){const st=store.get("c"+keyOf("full",n),null);if(!st)return n;if(st.doneAt)continue;const c=L.find(x=>x.num===n);if(!c||(st.pos||0)<steps(c).length-1)return n}return null}
// the placeholder's shape, as renderHome will decide the box: no Go button only when it names the chapter the reader is on (""), with one
// ("go"). Every chapter finished ("all") never draws partly: homeGate waits for the whole book then
function slotKind(lp,nowN){const n=homeNext();return n==null?"all":!lp||nowN&&nowN.t==="full"&&nowN.n===n?"":"go"}
function homeFirst(c){const L=store.get("lastplace."+c.id,null),ns=chNums(c);return L&&L.t==="full"&&ns.includes(L.n)?L.n:ns[0]} // the chapter the home's button names
/* a retired book this one replaced, that its readers may still finish (courses.js keepOpen): offered on this book's home to anyone with a place in it */
function oldBook(){return COURSES.find(c=>c.retired&&c.keepOpen&&successor(c)===COURSE&&(libget().last[c.id]||libStarted(c)))}
function oldBookHTML(c){return c?`<div class="nextstep" id="oldbook"><p>You were reading <b>${esc(c.full_title)}</b>. It's off the shelf now, but your place is saved and you can still finish it.</p><button class="btn small ghost" type="button" id="oldbookgo">Go on with ${esc(c.full_title)}</button></div>`:""}
function renderHome(){setTimeout(ambSync,0);setTimeout(navSync,0);
  TRACK=null;CH=null;$("railgame").hidden=true;$("mockcard").hidden=true;const part=HOME_PART=!whole(COURSE),mk=mockKnown(),old=oldBook();
  const lpv0=store.get("lastplace."+COURSE.id,null);
  const lp=part&&lpv0&&lpv0.t==="mock"&&!mk?[mockPlaceName(lpv0.f,lpv0.s,(COURSE.mockForms||[]).map(([f,label])=>({f,label}))),()=>openMock(lpv0.f,lpv0.s)]:lastPlaceLabel();const m=part?null:mastery();
  /* the next step before the book is whole: a reader with no chapter saved gets the box studyPlan would give them (its first item is always
     the first chapter, word for word), so nothing appears later; a returning reader's needs every chapter, so its room is held by a quiet
     placeholder of the same shape (.homeslot), never a blank gap */
  const c1=TRACKS.full.list().find(c=>c.num===chNums(COURSE)[0]),newReader=part&&!chNums(COURSE).some(n=>store.get("c"+keyOf("full",n),null));
  const plan=!part?studyPlan(m):newReader&&c1?[["Keep the story moving",`Full Course chapter ${c1.num}, ${c1.title}. Read ${LESSON()} and play the decisions.`,{open:c1.num}]]:[];const H=mockHistAll();const last=H.slice(-1)[0];
  const first=TRACKS.full.list().find(c=>c.num===chNums(COURSE)[0]);
  const lpv=store.get("lastplace."+COURSE.id,null),nowN=lpv&&lpv.t?lpv:null; // the chapter you're on (UX step 3: marked as now)
  const tile=(tr,c)=>{const st=load(tr,c.num);const lab=chapterProgress(tr,c);const state=lab==="done"||/\d+\/\d+/.test(lab)?"done":lab==="in progress"?"prog":"new";
    const sc=st&&st.score!==undefined&&Object.keys(st.picks||{}).length?`${st.score}/${c.scenes.length*3}`:"",now=!!nowN&&nowN.t===tr&&nowN.n===c.num;
    return `<button class="ctile ${state}${now?" now":""}" type="button" data-open="${tr}:${c.num}"${now?` aria-current="step"`:""}><span class="cn">${c.num}</span><span class="ct">${esc(c.title)}</span><span class="cs">${now?"Now"+(state==="done"?" · Done":""):state==="done"?"Done"+(sc?" · "+sc:""):state==="prog"?"In progress":"Start"}</span></button>`};
  const full=part?[]:TRACKS.full.list(),ref=part?[]:TRACKS.ref.list();
  const fullDone=full.filter(c=>chapterProgress("full",c)==="done").length;
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" type="button" id="tolib">Library</button> › ${esc(COURSE.title)} · <button class="linkbtn" type="button" id="toabout">About this book</button></div><h1>${esc(COURSE.full_title||COURSE.title)}</h1>
   ${lp?`<button class="hero" type="button" id="resume"><span class="prog">Pick up where you left off</span><b>${esc(lp[0])}</b><span class="go">Continue ›</span></button>`:`<button class="hero" type="button" id="resume"><span class="prog">New here?</span><b>Start the ${esc(COURSE.fullName||"Full Course")}: Chapter 1${first?", "+esc(first.title):""}</b><span class="go">Begin ›</span></button>`}
   ${COURSE.textOnly?`<p class="homealt" id="textonly"><span class="prog">This book's text only for now. The audiobook comes later.</span></p>`:`<p class="homealt"><button class="linkbtn" type="button" id="hfree">Listen instead</button> <span class="prog">The audiobook starts at your current chapter. No tapping while you drive.</span></p>`}
   ${oldBookHTML(old)}${part&&!plan[0]?`<div class="nextstep homeslot ${slotKind(lp,nowN)}" aria-hidden="true"><span class="slotline"></span></div>`:""}${plan[0]?`<div class="nextstep"><span class="prog">${MENTOR()}'s next step for you</span><p><b>${esc(plan[0][0])}.</b> ${esc(plan[0][1])}</p>${plan[0][2].open&&!plan[0][2].task&&!plan[0][2].mock&&!plan[0][2].bm&&(!lp||nowN&&nowN.t==="full"&&nowN.n===plan[0][2].open)?"":`<button class="btn small ghost" type="button" id="planbtn">${plan[0][2].task?"Practice now":plan[0][2].mock?"Open practice exam":"Go"}</button> `}<button class="linkbtn" type="button" id="seeplan">See the full study plan</button></div>`:""}
   ${part?"":labWaitHTML()}${part?`<h2>${esc(COURSE.fullName||"Full Course")}${COURSE.fullHours?` <span class="prog">${esc(COURSE.fullHours)}</span>`:""}</h2>${homeWait()}`:`<h2>${esc(COURSE.fullName||"Full Course")} <span class="prog">${fullDone} of ${full.length} chapters done${COURSE.planned&&COURSE.planned>full.length?` (${COURSE.planned} planned, more on the way)`:""}${COURSE.fullHours?" · "+COURSE.fullHours:""}</span></h2>
   <div class="ctiles">${full.map(c=>tile("full",c)).join("")}</div>`}
   ${!part&&ref.length?`<h2>Refresher <span class="prog">${ref.length} chapters · a fast review</span></h2><div class="ctiles">${ref.map(c=>tile("ref",c)).join("")}</div>`:""}
   ${!mk?homeHold():`<h2>Practice exam</h2><div class="card mockhome">${!hasMock()?`<p id="mocksoon">${MOCK_SOON}</p>`:`<p>${COURSE.mockShort||"A full practice exam."} ${last?(multiForm()?`${esc(formLabel(last.f))}. `:"")+lastLine(last):"You haven't taken one yet."}</p><button class="btn" type="button" id="mockbtn">Open the practice exam</button>`}${mk&&part&&(COURSE.id==="pmp"||COURSE.review||COURSE.writing||(COURSE.scripts||[]).some(x=>/(^|\/)(review|writing)\.js$/.test(x)))?homeHold():""}${rvData()?`<button class="btn ghost" type="button" id="rvbtn">Exam week review</button>`:""}${wrData()?`<button class="btn ghost" type="button" id="wrbtn">Argumentative Writing</button>`:""}</div>`}
   ${part&&!finalSoon()?(COURSE.final?homeHold():""):finalHomeHTML()}${COURSE.pages?(part?homeHold():xpHTML("home")):""}
   <div class="quick"><button class="card qlink" type="button" id="qprog"><b>Progress</b><span class="prog">Scores, the ${ALLT().length}-task map, practice sets</span></button><button class="card qlink" type="button" id="qcast"><b>World</b><span class="prog">The people, and the places they work</span></button>${COURSE.map?`<button class="card qlink" type="button" id="qmap"><b>Network map</b><span class="prog">${esc(MAPLINE)}</span></button>`:""}</div>`;
  if(old)$("oldbookgo").onclick=()=>{libGo(old.id);top()};const pg=$("page");if(!part){wireLabWait();wireFinalHome()}if(part)bookWhole(COURSE);
  $("resume").onclick=()=>lp?lp[1]():openChapter("full",1);
  if($("hfree"))$("hfree").onclick=async()=>{const B=await bookManifest();const lpv=store.get("lastplace."+COURSE.id,null);const ed=store.get("bookEd."+COURSE.id,"story");let n=lpv&&lpv.t==="full"?lpv.n:1;const have=Object.keys(B.full).map(Number).filter(k=>B.full[k][ed]).sort((a,b)=>a-b);if(!have.length)return renderBook();if(!have.includes(n))n=have.find(k=>k>=n)||have[have.length-1];renderBook();bookPlay(ed,n)};
  pg.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{const [tr,n]=b.dataset.open.split(":");openChapter(tr,+n)});
  $("tolib").onclick=()=>renderLibrary();$("toabout").onclick=()=>{renderAbout();top()};if($("mockbtn"))$("mockbtn").onclick=()=>openMock();if($("rvbtn"))$("rvbtn").onclick=()=>{renderReview();top()};if($("wrbtn"))$("wrbtn").onclick=()=>openWriting(null);$("qprog").onclick=()=>{renderDash();top()};$("qcast").onclick=()=>{renderCast();top()};if($("qmap"))$("qmap").onclick=()=>openMap();
  if($("planbtn")){const a=plan[0][2];$("planbtn").onclick=()=>{if(a.bm)return bmJump(bmFind(a.bm));if(a.mock)return openMock();if(a.task)return startPractice(a.task);openChapter("full",a.open)}}if($("seeplan"))$("seeplan").onclick=()=>{renderDash();top()};
}
function openChapter(tr,n){const tok=navNext(),c=COURSE;if(REVISIT){if(REVISIT.arm&&REVISIT.co===c.id&&tr==="full"&&REVISIT.n===n)REVISIT.arm=false;else REVISIT=null}
  if(tr==="full"&&(!c._core||!TRACKS.full.list().find(x=>x.num===n)||c._recaps===undefined&&bookFiles(c).recaps||!c._intros&&bookFiles(c).intros&&!(window.HALCYON_INTROS||{})[c.id])){if(!chNums(c).includes(n))return;bookWait(c,`Chapter ${n}`);
    return bookOpen(c,n).then(ok=>{if(tok!==NAV||COURSE!==c)return;if(!ok||!TRACKS.full.list().find(x=>x.num===n))return bookFail(c,()=>openChapter(tr,n));buildOrders();chapterOpen(tr,n)})}
  chapterOpen(tr,n)}
function chapterOpen(tr,n){const side=!!REVISIT&&!REVISIT.arm&&REVISIT.co===COURSE.id&&tr==="full"&&n===REVISIT.n;if(!side)libTouch({t:tr,n});if(!side)store.set("lastplace."+COURSE.id,{t:tr,n});TRACK=tr;store.set("track",tr);if(!side)store.set("lastch."+COURSE.id+"."+tr,n);CH=chapters().find(c=>c.num===n);S=load(tr,n)||(tr==="ref"?freshRef():freshFull());recBase(S,PROF.key("c"+keyOf(tr,n)),exJ(S));if(!side)store.set("cur",keyOf(tr,n));recapResumeMark();render();top();if(FIRST)bookWhole(COURSE)}
function resetChapter(n){if(!confirm(`Reset chapter ${n}? Your progress in this chapter will be cleared.`))return;const st=TRACK==="ref"?freshRef():freshFull(),old=n===CH.num?S:store.get("c"+keyOf(TRACK,n),null);st.rs=((old&&old.rs)||0)+1; /* counted in its own field, so another tab's save doesn't bring the old answers back, and a clean run after a reset still earns its badge (that needs rd at 0) */if(n===CH.num){const rs=st.rs;S=recCarry(st,S);S.rs=rs;save();render();top()}else{persist(TRACK,n,st);renderRail()}}
function renderRail(){if(TRACK==="wait"){$("railgame").hidden=true;$("mockcard").hidden=true;return}
  const rg=$("railgame");if(!TRACK||["mock","dash","practice","cast","fguide","map","review","writing","xp","book","library","about","guide","upcoming","logprint","notes"].includes(TRACK)){rg.hidden=true}else rg.hidden=false;
  $("trackname").textContent=TRACK?TRACKS[TRACK].name:"";
  if(TRACK==="mock"){if(!hasMock()||!mockIn()){$("mockcard").hidden=true;return}$("mockcard").hidden=false;$("mockcard").innerHTML=MOCK_FORM===SIT_F&&SIT()?sitRail():MS&&!MS.submitted&&MS.order?`<h3>Practice exam</h3><p class="big" id="mocktime">${MS.mode!=="practice"?fmtTime(MOCK_LIMIT()-MS.elapsed):"Practice"}</p><p class="prog">${Object.keys(MS.ans).length} of ${MS.order.length} answered</p>`:`<h3>Practice exam</h3><p class="prog">${MOCK_FORM==null?"Pick a practice exam.":"Pick a mode to start."}</p>`;return}
  $("mockcard").hidden=true;if(!TRACK)return;
  if($("statetitle"))$("statetitle").textContent=COURSE.stateTitle||"Project state";$("meters").innerHTML=METERS_OF().map(([k,l])=>{const v=S.m[k];const col=v>=60?"var(--good)":v>=45?"var(--muted)":v>=30?"var(--mid)":"var(--bad)";return `<div class="meter"><div class="row"><span>${l}</span><span class="num">${v}</span></div><div class="track" role="img" aria-label="${l} ${v} of 100"><span style="width:${v}%;background:${col}"></span></div></div>`}).join("");
  const n=CH.scenes.length,dn=Object.keys(S.picks).length;
  $("prog").textContent=`Chapter ${CH.num} · ${dn} of ${n} decisions · Score ${S.score}/${n*3}`;
  $("dots").innerHTML=CH.scenes.map((sc,i)=>{const p=S.picks[i];return `<span class="dot ${p!==undefined?"s"+sc.opts[p].s:""}" title="Decision ${i+1}"></span>`}).join("");
  {const part=TRACK==="full"&&!whole(COURSE);$("fold-areas").hidden=part;$("fold-cast").hidden=part; // exam areas and the cast count the whole book
   if(part){$("chapters").innerHTML=`<p class="prog railwait" role="status" data-bookwait>${bookWaitLine()}</p><div class="railsecs">${secListHTML()}</div>`;if($("chnote"))$("chnote").textContent=`Ch ${CH.num}: ${CH.title}`;$("domains").innerHTML="";$("cast").innerHTML="";recapRail();return}}
  const tot=Object.fromEntries(DOMS.map(d=>[d,[0,0]]));chapters().forEach(c=>{const st=c.num===CH.num?S:load(TRACK,c.num);if(st)DOMS.forEach(d=>{tot[d][0]+=st.dom[d][0];tot[d][1]+=st.dom[d][1]})});
  const fmtd=([g,t])=>t?`${Math.round(g/t*100)}%`:"";
  const domTxt=d=>{const a=fmtd(S.dom[d]),b=fmtd(tot[d]);return !a&&!b?"Not yet":!a?`${b} overall`:a===b?a:`${a} here, ${b} overall`};
  $("domains").innerHTML=DOMS.map(d=>`<div class="dom-row"><span>${d}</span><span class="prog">${domTxt(d)}</span></div>`).join("");
  $("chapters").innerHTML=chapters().map(c=>{const lab=chapterProgress(TRACK,c);const started=!!load(TRACK,c.num)||c.num===CH.num&&(Object.keys(S.picks).length||(S.pos||0)>0||S.step>=0);return `<div class="chaprow${lab==="done"?" done":""}"><button class="chap${c.num===CH.num?" cur":""}" data-n="${c.num}" type="button"${c.num===CH.num?` aria-current="page"`:""}><span class="n">${c.num}</span><span>${c.title}</span><span class="prog">${c.num===CH.num?"now":lab==="done"?"✓ done":lab}</span></button>${started?`<button class="linkbtn reset" data-r="${c.num}" type="button" aria-label="Reset chapter ${c.num}">Reset</button>`:""}</div>`}).join("");
  {const pub=chapters().length,pl=TRACK==="full"?Math.max(COURSE.planned||0,pub):pub;if(pl>pub)$("chapters").insertAdjacentHTML("beforeend",Array.from({length:pl-pub},(_,i)=>`<div class="chaprow locked"><span class="chap" aria-disabled="true"><span class="n">${pub+i+1}</span><span>Not out yet</span><span class="prog"><svg class="nic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span class="sr">locked</span></span></span></div>`).join(""))} // chapters still being written: listed, locked
  if(TRACK==="full"){const cur=$("chapters").querySelector(".chap.cur");if(cur){const d=document.createElement("div");d.className="railsecs";d.innerHTML=secListHTML();cur.closest(".chaprow").after(d)}}
  $("chapters").querySelectorAll(".chap").forEach(b=>b.onclick=()=>{save();openChapter(TRACK,+b.dataset.n)});if($("chnote"))$("chnote").textContent=`Ch ${CH.num}: ${CH.title}`;
  $("chapters").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>resetChapter(+b.dataset.r));
  const cast=[...BASE_CAST,...(TRACK==="full"?FULL_CAST_EXTRA:[])];chapters().filter(c=>c.num<=CH.num&&c.cast).forEach(c=>c.cast.forEach(x=>cast.push(x)));const seen=new Map();cast.forEach(([n,d])=>seen.set(n,d));
  $("cast").innerHTML=[...seen].map(([n,d])=>{const w=castList().find(c=>c.name===n)||castList().find(c=>castShort(c.name)===castShort(n));return `<dt>${w?`<button class="linkbtn" data-castid="${w.id}" type="button">${n}</button>`:n}</dt><dd>${d}</dd>`}).join("");$("cast").querySelectorAll("[data-castid]").forEach(b=>b.onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();renderCast(b.dataset.castid);top()});
  recapRail();
}
function figMount(){const F=window.HalcyonFigs;if(F&&F.mount)F.mount($("page"))} // a scatter grid that has to be panned starts in the middle (figs.js)
function render(){if(TRACK==="wait")return;fgClose(false);_render();figMount();try{fgLink()}catch(e){console.error(e)}castStrip();rcvSync();narAttach();navSync();ambSync();handoffOffer();whereSync();bdgToastNext()}
function _render(){if(TRACK==="me")return renderMe();if(TRACK==="library")return renderLibrary();if(TRACK==="upcoming")return renderUpcoming();if(TRACK==="book")return renderBook();if(TRACK==="guide")return renderGuide();if(TRACK==="about")return renderAbout();if(TRACK==="cast")return renderCast();if(TRACK==="fguide")return renderFieldGuide(FG.id);if(TRACK==="map")return renderMap();if(TRACK==="review")return renderReview();if(TRACK==="xp")return renderXp();if(TRACK==="writing")return renderWriting(WR_VIEW);if(TRACK==="dash")return renderDash();if(TRACK==="notes")return renderNotes();if(TRACK==="practice")return renderPractice();if(TRACK==="logprint")return renderLogPrint();if(TRACK==="final")return finalRender();if(TRACK==="cert")return renderCert();if(TRACK==="verify")return renderVerify();renderRail();if(!TRACK)return renderHome();if(TRACK==="mock")return mockRender();if(TRACK==="ref")return refRender();return fullRender()}

/* ===== accounts ===== */
const ONLINE=location.protocol.startsWith("http")&&location.hostname!=="localhost";
async function api(path,opts={}){const acctW=/^\/api\/(progress|me)\b/.test(path)&&String(opts.method||"GET").toUpperCase()!=="GET";if(acctW&&(SIGNING_OUT||acctOff()||acctBusy())){if(acctOff())acctLeave();return {ok:false,status:0,error:"another account"}} // the one door every progress write goes through. Checked as each one leaves, so a flush or timer already running when this tab saw the switch (or a sign out) sends nothing more: acctOff reads false once SIGNING_OUT is set, so that has to shut the door by itself
  if(TESTP&&/^\/api\/progress\b/.test(path))return {ok:false,status:0,error:"test profile"}; // belt and braces: SYNC is never set in the test profile
  if(TESTP&&/^\/api\/me\b/.test(path)&&String(opts.method||"GET").toUpperCase()!=="GET")return {ok:false,status:0,error:"test profile"}; // the test profile keeps its name and picture on this device (renderMe)
  const r=await fetch(path,{credentials:"same-origin",...opts,headers:{"Content-Type":"application/json",...(acctW&&TAB_ACCT?{"X-Halcyon-Account":TAB_ACCT}:{}),...(opts.headers||{})}});let j={};try{j=await r.json()}catch(e){}
  if(acctW&&r.status===409&&j.error==="account changed")acctLeave(); // the server says the cookie is another account's now (another tab signed in): this tab's write landed nowhere, and nothing more of it goes. Not retried: boot drops it with the rest of this account's outbox
  return {ok:r.ok,status:r.status,...j}}
async function listenPull(){if(SIGNING_OUT||TESTP||!ONLINE||!SYNC||!COURSE||!offNet())return;try{const me=await api("/api/auth?action=me");if(me.user&&TAB_USER!==null&&String(me.user.email)!==TAB_USER){acctLeave();return}if(me.user&&resetNewer(me.progress)){resetElsewhere();return}
  // bookmarks: a newer record from another device replaces this one unless a write from here is still waiting (newest record wins)
  bdgPull(me.progress||{});COURSES.filter(c=>c.status==="live").forEach(c=>{const k=BMKEY(c),r=me.progress&&me.progress[k];if(r&&Array.isArray(r.list)&&(r.at||0)>(bmGet(c).at||0)&&!SPEND[k]&&!obGet()[k]){store.set("c"+k,r);bmRail();if(TRACK==="notes"&&$("bmbody")&&!$("bmbody").contains(document.activeElement)){$("bmbody").innerHTML=bmListHTML();bmNotesWire()}}});{const g=me.progress&&me.progress[ALOGKEY()];if(g&&g.days){const loc=store.get("c"+ALOGKEY(),null),M=logMerge(loc,g);if(JSON.stringify(M.days)!==JSON.stringify((loc||{}).days)){M.at=Date.now();store.set("c"+ALOGKEY(),M);if(TRACK==="dash"&&$("logbody"))$("logbody").innerHTML=logTableHTML(logRows(COURSE,LOG.range.from,LOG.range.to))}}}const r=me.progress&&me.progress[LKEY()];if(r&&(r.at||0)>(lget().at||0)&&NAR.audio.paused&&!obGet()[LKEY()]){const LM=listenMerge(lget(),r);store.set("c"+LKEY(),LM);obAdopt(LKEY(),LM);if(!recSame(LM,r))SYNC(LKEY(),LM);applyPrefs(r.prefs);if(TRACK==="book")renderBook();else handoffOffer()}else if(r&&r.prefs&&(r.prefs.at||0)>((lget().prefs||{}).at||0)){lput({prefs:r.prefs});applyPrefs(r.prefs)}}catch(e){}}
const DEVICE_KEYS=["halcyon.qa","halcyon.showwho","halcyon.qa.tester","halcyon.testprofile","halcyon.qa.ok","halcyon.devid","halcyon.route","halcyon.rate","halcyon.auto2","halcyon.pdbg","halcyon.handoff.seen","halcyon.spoilers","halcyon.outbox","halcyon.signedin","halcyon.offwant","halcyon.signingin","halcyon.offreport"];
/* Start over clears every "halcyon." key on this device except these: the sign in mark and the sign in in progress flag, this device's id,
   the QA and test profile flags, display and reading preferences (profile.js SHARED: speed, auto advance, ambience and its volume, spoilers,
   diagnostics, open rail sections, audiobook edition; plus Show who's speaking, Focus mode, the certificate name), offline download choices
   and their report, the local profile name and picture, the account settings record (99991) and the reset mark (99992). Everything else,
   chapters, mock exams, the final, study logs, badges, bookmarks, listening and car positions, last place, readat, recap, bookdone, LSAT
   essays and the outbox, goes. The test profile's own keys ("halcyon-qa-test:") are left alone. */
const RESET_KEY=99992;
const RESET_KEEP=["halcyon.signedin","halcyon.signingin","halcyon.devid","halcyon.qa","halcyon.qa.ok","halcyon.qa.tester","halcyon.testprofile","halcyon.showwho","halcyon.rate","halcyon.auto2","halcyon.amb","halcyon.ambvol","halcyon.storymode","halcyon.spoilers","halcyon.pdbg","halcyon.offwant","halcyon.offreport","halcyon.me","halcyon.c99991","halcyon.c"+RESET_KEY],RESET_KEEP_PRE=["halcyon.examhome.","halcyon.fold.","halcyon.bookEd.","halcyon.certname."];
function resetLocal(){try{Object.keys(localStorage).filter(k=>k.startsWith("halcyon.")&&!RESET_KEEP.includes(k)&&!RESET_KEEP_PRE.some(p=>k.startsWith(p))).forEach(k=>localStorage.removeItem(k))}catch(e){}}
/* the account was reset (on any device) after this device last synced: what it holds is from before, and must not go back up */
function resetMark(){try{const v=JSON.parse(localStorage.getItem("halcyon.c"+RESET_KEY)||"null");return +(v&&v.reset)||0}catch(e){return 0}}
function resetNewer(P){const s=P&&P[RESET_KEY];return !!(s&&+s.reset>resetMark())}
function resetElsewhere(){if(SIGNING_OUT)return;SIGNING_OUT=true;SYNC=()=>Promise.resolve();try{NAR.listening=false;NAR.audio.pause()}catch(e){}Object.keys(SPEND).forEach(k=>delete SPEND[k]);resetLocal();location.reload()}
function clearLocal(keep){try{Object.keys(localStorage).filter(k=>k.startsWith("halcyon.")&&!(keep&&(DEVICE_KEYS.includes(k)||k.startsWith("halcyon.readat.")||k.startsWith("halcyon.kept.")||k.startsWith("halcyon.recap")||k.startsWith("halcyon.bookEd.")||k.startsWith("halcyon.bookdone.")))).forEach(k=>localStorage.removeItem(k))}catch(e){}}
/* index.html starts <html class="booting">, which keeps the nav, the rail and the footer out of sight until boot knows who's here:
   a signed out visitor sees only the sign in card, never the app's empty frame first (UX cleanup step 1, 2026-11-30) */
function bootShow(){document.documentElement.classList.remove("booting")}
setTimeout(()=>{if(!document.documentElement.classList.contains("booting"))return;const pg=document.getElementById("page");if(pg&&!pg.textContent.trim()){const r=document.querySelector(".rail");if(r)r.hidden=true;pg.innerHTML=`<h1>Can't reach Halcyon</h1><div class="story"><p>The connection is taking too long. Check your signal, then try again.</p><p><button class="btn" onclick="location.reload()">Try again</button></p></div>`}bootShow()},12000); // never leave a blank page if something upstream hangs
async function signedOutView(){if(PROF.signedOut)PROF.signedOut();if(/^#verify\b/.test(location.hash)){document.querySelector(".rail").hidden=true;bootShow();return renderVerify()}const inv=new URLSearchParams(location.search).get("invite");
    if(inv){const v=await api("/api/auth?action=invite&token="+encodeURIComponent(inv));if(v.valid)return renderAuth("signup",inv);
      document.querySelector(".rail").hidden=true;$("page").innerHTML=`<h1>This invite has expired</h1><div class="story"><p>Invite links work once. Ask Anthony for a new one, or <a href="/">sign in</a> if you already have an account.</p></div>`;bootShow();return}
    return renderAuth("login")}
function renderAuth(mode,invite){pageview(mode==="signup"?"signup":"signin");
  document.querySelector(".rail").hidden=true;$("usercard").hidden=true;bootShow();const signup=mode==="signup";
  $("page").innerHTML=`<div class="kicker">The Halcyon Launch</div><h1>${signup?"Create your account":"Sign in"}</h1><div class="story"><p>${signup?"You've been invited to The Halcyon Launch, a library of choose-your-path certification courses. Your progress saves to your account so you can pick up anywhere.":"Invite only. Sign in to pick up where you left off."}</p></div>
   <form class="auth" id="authform" novalidate><div id="autherr"></div>${signup?'<label for="a-name">Name<input id="a-name" autocomplete="name" required></label>':""}<label for="a-email">Email<input id="a-email" type="email" autocomplete="email" required></label><label for="a-pw">Password${signup?" (10 characters or more)":""}<input id="a-pw" type="password" autocomplete="${signup?"new-password":"current-password"}" required></label><button class="btn" type="submit">${signup?"Create account":"Sign in"}</button></form>
   ${signup?'<p class="prog">Already have an account? <a href="/">Sign in</a></p>':'<p class="prog">No account? You need an invite link from Anthony.</p>'}`;
  $("authform").onsubmit=async e=>{e.preventDefault();$("autherr").innerHTML="";const b={email:$("a-email").value,password:$("a-pw").value};if(signup){b.name=$("a-name").value;b.token=invite}
    try{localStorage.setItem("halcyon.signingin",String(Date.now()))}catch(e){}let r;try{r=await api("/api/auth?action="+(signup?"signup":"login"),{method:"POST",body:JSON.stringify(b)})}catch(e){r={ok:false}}if(!r.ok){try{localStorage.removeItem("halcyon.signingin")}catch(e){}$("autherr").innerHTML=`<div class="err">${esc(r.error||"That didn't work. Try again.")}</div>`;return}if(signup)history.replaceState(null,"","/");boot()};
}
const LIBKEY=99990;
function libget(){const L=store.get("c"+LIBKEY,null)||{};return {pins:L.pins||[],last:L.last||{}}}
function libput(L){L.at=Date.now();store.set("c"+LIBKEY,L);if(SYNC)SYNC(LIBKEY,JSON.parse(JSON.stringify(L)))}
/* account settings (99991, approved 2026-10-13): reader settings that follow the player to every device, like the Library record above.
   Today just showwho ("Show who's speaking", on by default). qa.js keeps the device copy (halcyon.showwho) and calls HalcyonSetting on a change;
   at sign in the account's value wins and qa.js hears about it through the "halcyon-settings" event. The test profile never syncs (SYNC stays null). */
const SETKEY=99991;
window.HalcyonSetting=function(k,v){const S=store.get("c"+SETKEY,null)||{};S[k]=v;S.at=Date.now();store.set("c"+SETKEY,S);if(SYNC)SYNC(SETKEY,JSON.parse(JSON.stringify(S)))};
function settingsPull(){const S=store.get("c"+SETKEY,null);if(S&&typeof S.showwho==="boolean"){try{localStorage.setItem("halcyon.showwho",JSON.stringify(S.showwho))}catch(e){}}
  try{document.dispatchEvent(new CustomEvent("halcyon-settings"))}catch(e){}}
function libTouch(where){if(!COURSE)return;const L=libget();L.last[COURSE.id]={...where,at:Date.now()};libput(L)}
// a course whose script is loaded and whose mock bank is empty: an old "last played: Mock exam" entry reads as the course home
function noMockKnown(id){const c=courseById(id);if(c&&!mockIn(c))return false;const d=id==="pmp"?{mock:window.HALCYON_MOCK}:(window.HALCYON_DATA||{})[id];return !!(d&&Array.isArray(d.mock)&&!d.mock.some(p=>p&&p.questions&&p.questions.length))}
function libWhere(w,id){return !w?"":w.t==="mock"?(id&&noMockKnown(id)?"Course home":"Practice exam"):w.t==="book"?`Audiobook, chapter ${w.n}`:`${w.t==="ref"?"Refresher":"Chapter"} ${w.n}`}
async function libGo(id){const w=libget().last[id],t=navNext();if(!(await useCourse(id,t))){if(t===NAV&&COURSE.id!==id)bookFail(courseById(id)||COURSE,()=>libGo(id));return}if(!w){const lp=store.get("lastplace."+id,null);if(lp&&lp.t==="full"&&chNums(COURSE).includes(lp.n))return openChapter("full",lp.n);renderHome();renderRail();return}if(w.t==="mock"){if(!mockKnown()){const c=COURSE;bookWait(c);await bookWhole(c);if(t!==NAV||COURSE!==c)return}if(hasMock())return openMock(w.f,w.s);renderHome();renderRail();return}if(w.t==="book"){renderBook();return top()}
  if(w.t==="full"?chNums(COURSE).includes(w.n):TRACKS[w.t]&&TRACKS[w.t].list().find(c=>c.num===w.n)){openChapter(w.t,w.n);return top()}renderHome();renderRail()}
/* "Tell me when new books land": one email field. The server answers the same whether or not the email is already on the list. */
function signupBox(src){return `<form class="signup" data-src="${esc(src)}" novalidate><h2>Tell me when new books land</h2><div class="sgrow"><label class="sr" for="sg-${esc(src)}">Email</label><input id="sg-${esc(src)}" type="email" autocomplete="email" placeholder="you@example.com" required maxlength="254"><button class="btn" type="submit">Tell me</button></div><p class="sgnote">We'll email you when new books or chapters land. Nothing else, and you can leave anytime.</p><p class="sgmsg" role="status" aria-live="polite"></p></form>`}
function wireSignup(){document.querySelectorAll("#page form.signup").forEach(f=>{const inp=f.querySelector("input"),btn=f.querySelector("button"),msg=f.querySelector(".sgmsg");
  f.onsubmit=async e=>{e.preventDefault();const v=inp.value.trim();msg.className="sgmsg";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){msg.classList.add("bad");msg.textContent="Hmm, that email doesn't look right. Mind checking it?";inp.focus();return}
    btn.disabled=true;let r;try{r=await api("/api/subscribe",{method:"POST",body:JSON.stringify({email:v,source:f.dataset.src})})}catch(err){r={ok:false}}btn.disabled=false;
    if(r.ok){f.querySelector(".sgrow").hidden=true;msg.classList.add("ok");msg.textContent="Got it, you're on the list."}
    else{msg.classList.add("bad");msg.textContent=r.error||"That didn't go through. Give it a minute and retry."}}})}
async function renderAbout(id){setTimeout(ambSync,0);if(id&&id!==COURSE.id&&!(await useCourse(id)))return;const c=COURSE;TRACK="about";setTimeout(navSync,0);$("railgame").hidden=true;$("mockcard").hidden=true;
  const ready=TRACKS.full.list().length,hero=c.hero||"the lead",w=libget().last[c.id];
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" type="button" id="tolib2">Library</button> › About this book</div><h1>${esc(c.full_title||c.title)}</h1>
   ${(s=>s&&c.siblingNote?`<div class="callout" id="sibnote"><p>${esc(c.siblingNote)}</p><button class="linkbtn" type="button" id="aboutsib">About ${esc(s.full_title||s.title)}</button></div>`:"")(siblingOf(c))}
   <div class="story">${(c.about||[c.story||""]).map(p=>`<p>${esc(p)}</p>`).join("")}</div>
   <div class="howbox"><h2>Your choices change the story</h2><p>This is a choose-your-path story. You play ${esc(hero)}, and at each decision you make the call. What happens next, how people react, some later scenes, and how each chapter ends all follow from what you choose. After every decision, ${esc(midMentor(MENTOR_FULL()))} tells you the best answer and why, the way the exam sees it.</p>${c.textOnly?"":`<p>Want just the story? The Audiobook plays the best path from start to finish.</p>`}</div>
   <dl class="facts"><dt>The exam</dt><dd>${esc(c.exam||"")}</dd><dt>Your mentor</dt><dd>${esc(MENTOR_SET().mentorRole||MENTOR())}</dd><dt>Length</dt><dd>${esc((c.fullHours||"").replace(/^./,x=>x.toUpperCase()))}, ${c.planned||ready} chapters${c.planned&&ready<c.planned?` (${ready} ready now, more as they're written)`:""}</dd><dt>Each chapter</dt><dd>The story, ${esc(LESSON().replace(/^The lesson$/,"the lesson"))}, the decisions, drills, and a quiz</dd>${c.mockShort?`<dt>Practice exam</dt><dd>${esc(hasMock()?c.mockShort:MOCK_SOON)}</dd>`:""}${c.has?`<dt>Also in it</dt><dd><ul class="abouthas">${c.has.map(x=>`<li>${esc(x)}.</li>`).join("")}</ul></dd>`:""}</dl>
   <div class="bar"><button class="btn" id="aboutgo" type="button">${w?"Continue":"Start chapter 1"}</button>${c.textOnly?"":`<button class="btn ghost" id="aboutbook" type="button">🎧 Audiobook</button>`}</div>
   ${signupBox("about:"+c.id)}
   <p class="prog marks">${c.independence?esc(c.independence+(c.marks?" "+c.marks:"")).replace("study log",`<button class="linkbtn" type="button" id="aboutlog">study log</button>`):esc(marksLine(c))}</p>`;wireSignup();if($("aboutlog"))$("aboutlog").onclick=()=>openLog();
  $("tolib2").onclick=()=>{renderLibrary();top()};$("aboutgo").onclick=()=>{if(w)libGo(c.id);else{openChapter("full",(TRACKS.full.list()[0]||{num:1}).num);top()}};if($("aboutbook"))$("aboutbook").onclick=()=>{renderBook();top()};if($("aboutsib"))$("aboutsib").onclick=()=>{renderAbout(siblingOf(c).id);top()}}
/* #upcoming: what's coming next. Copy lives in upcoming.js; chapter counts come from the course registry. */
function readyCount(c){if(c&&c.id==="pmp")return ((window.HALCYON_V2||{}).files||[]).filter(x=>/^ch\d+\.js$/.test(x)).length;return c?(c.scripts||[]).filter(x=>/full\/ch\d+\.js$/.test(x)).length:0}
function upCover(cv,title,cls){return `<div class="upcover ${cls||""}" aria-hidden="true"><span class="upline">${esc(cv.line)}</span><b>${esc(title)}</b><span class="upplace">${esc(cv.place)}</span><span class="upexam">${esc(cv.exam)}</span></div>`}
function upBook(b,cls){const c=courseById(b.course),live=c&&c.status==="live",n=readyCount(c);const soon=b.soon&&live&&n?(n===1?"Chapter 1 is out now":b.ofPlanned&&c.planned?`${n} of ${c.planned} chapters out now`:`${n} chapters out now`):b.soon;
  return `<article class="upbook ${cls||""}">${upCover(b.cover,b.title,cls)}<div class="uptxt"><div class="kicker">${esc(b.kicker)}</div><h2>${esc(b.title)}</h2><p class="upstat"><span class="pill">${esc(b.status)}</span>${soon?`<span class="prog">${esc(soon)}</span>`:""}</p>
   <div class="story">${b.paras.map(p=>`<p>${esc(p)}</p>`).join("")}</div><dl class="facts">${b.facts.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${b.note?`<p class="prog">${esc(b.note)}</p>`:""}
   ${live&&n&&b.soon?`<div class="bar"><button class="btn" type="button" data-upabout="${c.id}">About this book</button></div>`:""}</div></article>`}
function renderUpcoming(){setTimeout(ambSync,0);TRACK="upcoming";CH=null;$("railgame").hidden=true;$("mockcard").hidden=true;setTimeout(navSync,0);
  const U=window.HALCYON_UPCOMING;if(!U){$("page").innerHTML=`<h1>Coming next</h1><p class="prog">Nothing to show yet.</p>`;return}
  const S2=U.series,F=U.finale,redo=U.rewrite&&!(courseById(U.rewrite.course)||{}).retired?U.rewrite:null,fc=courseById(F.course),fn=readyCount(fc);
  const shelf=U.shelf.ids.map(courseById).filter(c=>c&&c.status==="live"&&!c.retired).map(c=>{const n=readyCount(c),left=Math.max(0,(c.planned||n)-n);
    return `<div class="upshelf"><span class="prog">${esc(c.exam||"")}</span><b>${esc(c.full_title||c.title)}</b><p>${esc((c.about||[c.story||""])[0])}</p><p class="upstat"><span class="pill">${(U.shelf.done||[]).includes(c.id)&&!left?"Finished":(U.shelf.written||[]).includes(c.id)&&!left?"Fully written":"In production"}</span><span class="prog">${(U.shelf.done||[]).includes(c.id)&&!left?esc(c.shelfNote||`All ${n} chapters are out and recorded.`):(U.shelf.written||[]).includes(c.id)&&!left?`All ${n} chapters out to read. ${c.textOnly?"The audiobook comes later.":"The audiobook is being recorded, a chapter at a time."}`:`${n===1?"Chapter 1 is out":`${n} chapters out`}${left?`, ${left} more coming`:""}`}</span></p><button class="linkbtn" type="button" data-upabout="${c.id}">About this book</button></div>`}).join("");
  $("page").innerHTML=`<div class="kicker"><button class="linkbtn" type="button" id="uplib">Library</button> › Coming next</div><h1>Coming next</h1><div class="story"><p>${esc(U.intro)}</p></div>
   ${upBook(U.featured,"feat")}
   <section class="upseries"><h2>${esc(S2.title)}</h2><p class="lead">${esc(S2.intro)}</p><ol class="route">${S2.books.map(b=>`<li class="${b.n===1?"now":""}"><span class="rn">${b.n}</span><span class="rt"><span class="rk"><b>${esc(b.place)}</b><span class="tag${b.n===1?" dom":""}">${esc(b.exam)}</span><span class="prog">${esc(b.status)}</span></span><span class="rl">${esc(b.line)}</span></span></li>`).join("")}</ol></section>
   ${redo?upBook(redo,"redo"):""}
   ${shelf?`<section class="upsec"><h2>${esc(U.shelf.title)}</h2><p class="lead">${esc(U.shelf.intro)}</p><div class="upgrid">${shelf}</div></section>`:""}
   <section class="upsec upfinale">${F.art?`<img src="${esc(F.art)}" alt="" loading="lazy">`:F.cover?upCover(F.cover,F.title):""}<div class="uptxt"><div class="kicker">${esc((fc&&fc.exam)||"")}</div><h2>${esc(F.title)}</h2><p class="upstat"><span class="pill">${esc(F.status)}</span>${fc&&fc.planned?`<span class="prog">${fn} of ${fc.planned} chapters out</span>`:""}</p><div class="story">${F.paras.map(p=>`<p>${esc(p)}</p>`).join("")}</div>${fc&&fc.status==="live"?`<button class="btn ghost" type="button" data-upgo="${fc.id}">Open ${esc(F.title)}</button>`:""}</div></section>
   ${signupBox("upcoming")}`;wireSignup();
  $("uplib").onclick=()=>{renderLibrary();top()};
  $("page").querySelectorAll("[data-upabout]").forEach(b=>b.onclick=()=>{renderAbout(b.dataset.upabout);top()});
  $("page").querySelectorAll("[data-upgo]").forEach(b=>b.onclick=()=>{libGo(b.dataset.upgo);top()})}
/* Library cards: each live book's percent. PMP's chapters are always loaded. Another book's chapters load only when it's opened, so a book
   with saved Full Course progress loads its scripts (as useCourse does, without switching to it) and the Library redraws; a book with no
   saved chapter is 0% without loading anything. COURSE is swapped only for the length of one synchronous call. */
/* Library covers (UX step 3): the book's chapter art where it exists, otherwise a typeset cover on the book's own ground
   (Payload has none of its own yet: its art is still the old book's, tools/asset_manifest.mjs RETIRED) */
const COVER_ART={heist:()=>"courses/heist/art/cover.jpg",rally:()=>"courses/rally/art/cover.jpg",salvage:()=>"courses/salvage/art/cover.jpg",pilot:()=>"courses/pilot/art/cover.jpg",pmp:n=>`art/v2/full-ch${String(n).padStart(2,"0")}.svg`,cisa:()=>"courses/cisa/art/full-ch01.svg",asep:n=>`courses/asep/art/full-ch${String(n).padStart(2,"0")}.svg`};
function libCover(c,n){const own=COVER_ART[c.id],art=own&&(!ASSETS||ASSETS.has(own(1)))?own:null, // a cover that isn't painted yet is the typeset one, not a broken picture
  first=art&&art(1),src=art&&art(n||1);
  return `<span class="libcover cv-${esc(c.id)}" aria-hidden="true">${art?`<img src="${esc(src)}" alt="" loading="lazy" decoding="async"${src!==first?` onerror="this.onerror=null;this.src='${esc(first)}'"`:""}>`:`<span class="cvtype"><span class="cvexam">${esc(c.title||"")}</span><b>${esc(c.full_title||c.title)}</b></span>`}</span>`}
function libBpHTML(bp,c,kind){if(bp.wait)return `<span class="libbp libwait" data-bpwait="${esc(c.id)}" data-bpkind="${kind||"card"}">${bpBarHTML({pct:0},"thin",true)}<span class="prog">Counting your progress</span></span>`;
  return kind==="cont"?`<span class="libbp">${bpBarHTML(bp,"thin",true)}</span>`:`<span class="libbp">${bpBarHTML(bp,"thin",true)}<span class="prog">${esc(bpLabel(bp))}</span></span>`}
function libBpFill(c){document.querySelectorAll(`#page [data-bpwait="${c.id}"]`).forEach(el=>{const bp=whole(c)?libProgress(c):null;if(bp&&!bp.wait)el.outerHTML=libBpHTML(bp,c,el.dataset.bpkind);else el.remove()})}
function withCourse(c,f){const was=COURSE;COURSE=c;try{return f()}finally{COURSE=was}}
function libStarted(c){return withCourse(c,()=>{for(let n=1;n<=Math.max(c.planned||0,30);n++)if(store.get("c"+keyOf("full",n),null))return true;return false})}
function libProgress(c){if(c.status!=="live")return null;
  if(!whole(c)){if(libStarted(c)){bookWhole(c).then(()=>{if(TRACK==="library")libBpFill(c)});return {wait:true}}
    return {pct:0,done:0,total:0,pub:readyCount(c),planned:Math.max(c.planned||0,readyCount(c))}}
  return withCourse(c,()=>TRACKS.full.list().length?bookProgress(false):null)}
function renderLibrary(){setTimeout(ambSync,0);TRACK="library";CH=null;$("railgame").hidden=true;$("mockcard").hidden=true;setTimeout(navSync,0);
  const L=libget(),day=t=>new Date(t).toLocaleDateString("en-US",{month:"short",day:"numeric"});
  const card=c=>{const live=c.status==="live",w=L.last[c.id],pinned=L.pins.includes(c.id);let pr="";const lq=live?((store.get("c"+(c.base+903),null)||{}).labq||[]).length:0;const bp=live?libProgress(c):null;
    const started=!!w||!!(bp&&(bp.pct>0||bp.done>0))||live&&libStarted(c); // a book with progress but no "last played" record is started, not "Not started"
    if(live)pr=w?`${pinned?"Pinned · ":""}Last played ${day(w.at)} · ${libWhere(w,c.id)}`:started?`${pinned?"Pinned · ":""}In progress`:(pinned?"Pinned · Not started":"Not started");
    return `<div class="libwrap">${live?`<button class="pin${pinned?" on":""}" type="button" data-pin="${c.id}" aria-pressed="${pinned}" aria-label="${pinned?"Unpin":"Pin"} ${esc(c.full_title||c.title)}" data-tip="${pinned?"Unpin":"Pin to the top of your library"}">${pinned?"★":"☆"}</button>`:""}${live?`<button class="linkbtn libabout" type="button" data-about="${c.id}">About this book</button>`:""}<button class="libcard ${live?"live":"soon"}" type="button" data-course="${c.id}" ${live?"":"disabled"}>${libCover(c)}<span class="libtxt"><span class="prog libexam">${esc(c.exam||"")}</span><b>${esc(c.full_title||c.title)}</b><span class="libstory">${esc(c.story||"")}</span>${c.shelfNote?`<span class="libnote">${esc(c.shelfNote)}${(n=>c.planned&&n<c.planned?` ${n} of ${c.planned} chapters ${n===1?"is":"are"} out.`:"")(readyCount(c))}</span>`:""}<span class="libstate">${live?esc(pr):"In production"}${lq?`<span class="lw"> · Labs waiting in ${lq} chapter${lq>1?"s":""}</span>`:""}</span>${bp?libBpHTML(bp,c):""}</span></button></div>`};
  const shown=c=>c.listed!==false&&!c.retired; // retired: off every list. listed:false (courses.js) keeps a book off the Library; its routes and Coming next card still work
  const order=COURSES.filter(shown).sort((a,b)=>{const pa=L.pins.indexOf(a.id),pb=L.pins.indexOf(b.id);if(pa>=0||pb>=0)return (pa<0?1e9:pa)-(pb<0?1e9:pb);return ((L.last[b.id]||{}).at||0)-((L.last[a.id]||{}).at||0)});
  const recents=Object.entries(L.last).filter(([id])=>{const c=courseById(id);return c&&c.status==="live"&&shown(c)}).sort((a,b)=>b[1].at-a[1].at),recent=recents[0];
  COURSES.filter(c=>c.status==="live"&&shown(c)&&!L.last[c.id]&&libStarted(c)).forEach(c=>{const lp=store.get("lastplace."+c.id,null);if(lp&&lp.t==="full")recents.push([c.id,{t:"full",n:lp.n,at:0}])}); // progress with no "last played" record still belongs in Continue
  const contCard=([id,w],i)=>{const c=courseById(id),bp=libProgress(c);return `<button class="contcard" type="button" ${i?`data-cont="${id}"`:`id="libcont"`}>${libCover(c,w&&w.t==="full"?w.n:1)}<span class="conttxt"><span class="prog">${i?"Continue":"Pick up where you left off"}</span><b>${esc(c.full_title||c.title)}</b><span class="prog">${libWhere(w,id)}${w.at?` · last played ${day(w.at)}`:""}</span>${bp?libBpHTML(bp,c,"cont"):""}</span><span class="go" aria-hidden="true">${i?"Open":"Continue"} ›</span></button>`};
  // a started book whose newer edition (courses.js newer:true on its sibling) hasn't been opened yet: offer the new one above Continue (12/22).
  // Otherwise any book marked newer:true that a returning reader (even one whose only book is off the shelf now) hasn't started, so a new book is never found only at the bottom of the shelf (12/29)
  const fresh=recents.map(([id])=>siblingOf(courseById(id))).find(s=>s&&s.newer&&shown(s)&&!recents.some(([id])=>id===s.id))||(Object.keys(L.last).length?COURSES.find(c=>c.newer&&c.status==="live"&&shown(c)&&!recents.some(([id])=>id===c.id)&&!libStarted(c)):null);
  const newCard=fresh?`<section class="controw" aria-labelledby="newbh"><h2 id="newbh">New ${esc(fresh.title)} book</h2><div class="contlist"><button class="contcard" type="button" id="libnew">${libCover(fresh,1)}<span class="conttxt"><b>${esc(fresh.full_title||fresh.title)}</b><span class="prog">${esc(fresh.story||"")}</span></span><span class="go" aria-hidden="true">Start ›</span></button></div></section>`:"";
  const cont=newCard+(recents.length?`<section class="controw" aria-labelledby="conth"><h2 id="conth">Continue</h2><div class="contlist">${recents.slice(0,3).map(contCard).join("")}</div></section>`:"");
  $("page").innerHTML=`<div class="kicker">Library</div><h1>Your courses</h1><p class="libintro">Each book is a story where your calls change what happens, with an exam's worth of lessons and quizzes inside.</p>${cont}<section aria-labelledby="allh"><h2 id="allh">${recents.length?"All books":"Pick a book"}</h2><div class="libgrid">${order.map(card).join("")}</div></section>${window.HALCYON_UPCOMING?`<button class="upnext" type="button" id="libup"><span class="prog">Coming next</span><b>A seven book cyber thriller series, and more</b><span>New stories, rewrites, and the chapters on their way. No spoilers.</span><span class="go">See what's coming ›</span></button>`:""}`;
  $("page").querySelectorAll("[data-cont]").forEach(b=>b.onclick=()=>libGo(b.dataset.cont));
  if($("libup"))$("libup").onclick=()=>{renderUpcoming();top()};
  if($("libnew"))$("libnew").onclick=()=>{bookHome(fresh.id);top()};
  if($("libcont"))$("libcont").onclick=()=>libGo(recents[0][0]);
  $("page").querySelectorAll("[data-about]").forEach(b=>b.onclick=e=>{e.stopPropagation();renderAbout(b.dataset.about);top()});
  $("page").querySelectorAll("[data-pin]").forEach(b=>b.onclick=e=>{e.stopPropagation();const L2=libget(),id=b.dataset.pin;L2.pins=L2.pins.includes(id)?L2.pins.filter(x=>x!==id):[...L2.pins,id];libput(L2);renderLibrary()});
  $("page").querySelectorAll("[data-course]").forEach(b=>b.onclick=()=>bookHome(b.dataset.course))}
function resumeFrom(cur){const c=courseOfKey(cur||0);if(c.status==="live"&&c.id!==COURSE.id){const t=navNext(),k=(cur||0)-c.base-100;if(k>0&&k<100&&c.id!=="pmp")bookOpen(c,k);return useCourse(c.id,t).then(ok=>{if(t!==NAV)return;if(ok)return resumeFrom(cur);bookFail(c,()=>resumeFrom(cur))})}const key=cur;cur=(cur||0)-COURSE.base;const FB=FULL_BASE();if(cur>=900&&!mockKnown()){const t=navNext(),c=COURSE;bookWait(c);return bookWhole(c).then(()=>{if(t===NAV&&COURSE===c)resumeFrom(key)})}if(cur>=900&&hasMock()){const lp=store.get("lastplace."+COURSE.id,null);return openMock(lp&&lp.t==="mock"?lp.f:undefined,lp&&lp.s)}if(cur>FB&&cur<FB+100){if(chNums(COURSE).includes(cur-FB))return openChapter("full",cur-FB)}else if(cur>=1&&cur<100){const L=TRACKS.ref.list();if(L.find(c=>c.num===cur))return openChapter("ref",cur)}renderHome()}
/* PMP Full Course: full/v2/preview.js lists the live v2 files (cast.js and each chapter as it's written); they load in place from full/v2/ */
/* after the first screen: its book loads whole behind it (a chapter page; the Library loads only the started books it shows), then the worker registers */
let FIRST=false;
function afterFirst(){if(FIRST)return;FIRST=true;const w=(TRACK==="full"||TRACK==="ref")&&COURSE?bookWhole(COURSE):Promise.all(COURSES.map(c=>c._wholeP).filter(Boolean));
  w.finally(()=>setTimeout(swRegister,0))}
async function boot(){
  /* a device that has signed in asks the server who's here right away, alongside loading the books, not after them: on a slow or hung
     connection the 4 second wait below then overlaps the loading instead of following it (UX step 4) */
  const authAt=Date.now(),authEarly=ONLINE&&meMark()?api("/api/auth?action=me"):null;if(authEarly)authEarly.catch(()=>{});
  /* a device that has never signed in here (no halcyon.signedin mark) asks the server first: when it says signed out, the sign in card shows
     straight away instead of after the course scripts load. A certificate link (#verify) needs the course data, so it takes the long way. */
  let pre=null;if(ONLINE&&!meMark()&&!/^#verify\b/.test(location.hash)){let me,noNet=false;try{me=await api("/api/auth?action=me")}catch(e){noNet=true;me={user:null}}pre={me,noNet};if(!me.user&&!(noNet&&!offNet()))return signedOutView()}
  /* the first book's cast and labs (HOMEBOOK) start now, beside the sign in check and the audio manifest. The manifest isn't waited for here: the Library plays
     nothing, and every page that can (a chapter, the Audiobook, a book's home) opens through bookCore, which waits for it */
  bookCore(HOMEBOOK);await bookPre(HOMEBOOK);
  if($("ambtoggle")){ambUI();$("ambtoggle").onchange=e=>{AMB.on=e.target.checked;store.set("amb",AMB.on);AMB.cur=null;AMB.lastSting="";ambSync();savePrefs()};$("ambvol").oninput=e=>{AMB.vol=+e.target.value;store.set("ambvol",AMB.vol);AMB.els[AMB.i].volume=AMB.vol;savePrefs()}}
  if($("storytoggle")){$("storytoggle").checked=STORY();$("storytoggle").onchange=e=>setStoryMode(e.target.checked)}
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".secs button[data-sec]"); /* the contents list only: a lesson's sections carry data-sec too, and a tap in one plays from there (12/27) */if(b&&!b.disabled&&TRACK==="full"&&CH){const p=+b.dataset.sec;if(p!==S.pos)fullGo(p,true)}});
  if($("listenlink"))$("listenlink").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderBook();top()};
  if($("guidelink"))$("guidelink").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderGuide();top()};
  /* info bubbles: hover on desktop, tap-and-hold-free toggle on touch */
  // keep the bubble inside the viewport (16px gutter): centred under its element when it fits, slid sideways when it doesn't, so a
  // tip near the edge of a 390px phone neither runs off screen nor widens the page into a sideways scroll
  const placeTip=el=>{if(!el||!el.dataset||el.dataset.tip===undefined)return;const r=el.getBoundingClientRect(),vw=document.documentElement.clientWidth,g=16;
    const w=Math.min(parseFloat(getComputedStyle(el,"::after").width)||260,260,vw-2*g),x=Math.max(g,Math.min(vw-g-w,r.left+r.width/2-w/2));
    el.style.setProperty("--tipl",Math.round(x-r.left-el.clientLeft)+"px");el.style.setProperty("--tipr","auto");el.style.setProperty("--tipt","none")};
  for(const ev of ["mouseover","focusin"])document.addEventListener(ev,e=>placeTip(e.target.closest&&e.target.closest("[data-tip]")),true);
  document.addEventListener("click",e=>{const el=e.target.closest&&e.target.closest("[data-tip]");document.querySelectorAll(".tipopen").forEach(x=>{if(x!==el)x.classList.remove("tipopen")});if(el&&matchMedia("(hover: none)").matches){if(!el.classList.contains("tipopen")){el.classList.add("tipopen");placeTip(el);setTimeout(()=>el.classList.remove("tipopen"),3500)}}},true);
  if($("worldlink"))$("worldlink").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderCast();top()}; // World opens on People
  $("proglink").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderDash();top()};
  if($("liblink"))$("liblink").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderLibrary();top()};
  $("homelink").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);renderHome();renderRail()};
  if($("username"))$("username").onclick=()=>{if(TRACK==="full"||TRACK==="ref")save();clearInterval(mockTimer);ME.edit=false;ME.pick=false;ME.reset=false;renderMe();top()}; // the player's own name opens their private profile (#me)
  await offInit();netWatch();
  if(!ONLINE){$("usercard").hidden=false;$("signout").hidden=true;bootShow();meNav();recapSnap();bdgBoot();await openPlace(store.get("cur",0));afterFirst();resetSayOnce();return}
  /* signed out only when the server says so ({user:null} or a 401). No answer, a server error, or a captive portal's web page means offline: a device that has signed in before opens on what it has */
  const mark=meMark();let me,noNet=false;if(pre&&!mark)({me,noNet}=pre);else try{me=await(mark?Promise.race([authEarly||api("/api/auth?action=me"),new Promise((_,no)=>setTimeout(()=>no(new Error("slow")),authEarly?Math.max(0,4000-(Date.now()-authAt)):4000))]):api("/api/auth?action=me"))}catch(e){noNet=true;me={user:null}}
  if(!noNet&&mark&&!me.user&&me.user!==null&&me.status!==401)noNet=true;
  if(noNet&&mark){me={user:mark,offline:true};OFFMODE=true}
  else if(noNet&&!offNet()){document.querySelector(".rail").hidden=true;bootShow();$("page").innerHTML=`<h1>No signal</h1><div class="story"><p>First sign in needs a signal. After that, Halcyon opens without one.</p></div>`;addEventListener("online",()=>location.reload(),{once:true});return}
  if(!me.user)return signedOutView();
  /* QA mode and the test profile are for admins and testers (profile.js authorize, approved 2026-10-12). Checked before anything is written:
     a user who may not use QA has the QA flags cleared, and a page that opened in the test profile reloads into the real one untouched. */
  if(PROF.authorize&&PROF.authorize(!!(me.user.admin||me.user.tester)))return;
  /* test profile (QA): signed in so Flag still works, but the server's progress never lands in local storage and SYNC stays off, so
     nothing reaches /api/progress; the real namespace is left exactly as it was. */
  if(!TESTP&&me.offline){TAB_USER=String(mark.email);TAB_ACCT=mark.acct?String(mark.acct):null;SYNC=obSync;obSeed();applyPrefs(bootPrefs())} // offline: this device's copy stands, nothing is cleared, and writes wait in the outbox
  else if(!TESTP){if(mark&&mark.email===me.user.email&&resetNewer(me.progress))resetLocal(); // Start over ran on another device since this one last synced: drop what this one holds (and its outbox) before any of it is sent
    const sameUser=!!mark&&mark.email===me.user.email,keepL=sameUser?listenLocal():{},q=sameUser?Object.fromEntries(Object.entries(obGet()).filter(([,e])=>!(e&&e.a)||e.a===me.user.acct)):{},localCur=store.get("cur",0);if(!sameUser){obSet({});if(mark)try{Object.keys(localStorage).filter(k=>k.startsWith("halcyon.bookdone.")||k==="halcyon.offwant").forEach(k=>localStorage.removeItem(k))}catch(e){}}/* no mark, or another account's: nothing on this device is known to be this user's, so nothing of it is sent (a first open after the update keeps its chapter checks) */meMarkSet(me.user);TAB_USER=String(me.user.email);TAB_ACCT=me.user.acct?String(me.user.acct):null;try{localStorage.removeItem("halcyon.signingin")}catch(e){}clearLocal(true);Object.entries(me.progress||{}).forEach(([n,st])=>store.set("c"+n,recEmpty(st)?null:st));
    SYNC=obSync;obSeed();
    Object.entries(keepL).forEach(([n,L])=>{if(!q[n])q[n]={st:L}}); // the last spot this device heard counts even if the outbox never got it (an iPhone app closed mid-save)
    obSet(q);
    let held=false;Object.entries(q).forEach(([n,e])=>{const srv=(me.progress||{})[n],M=obMerge(n,e.st,srv,e.base);store.set("c"+n,recEmpty(M)?null:M);obAdopt(n,M);if(srv&&recSame(M,srv)){obDone(n);return}if(+n%10000<901&&M===e.st)held=true;SYNC(+n,M)}); // what this device did while out of touch goes up; an older copy doesn't
    if(held&&localCur){me.user.cur=localCur}
    applyPrefs(bootPrefs());settingsPull()}
  USERNAME=me.user.name||"";
  document.querySelector(".rail").hidden=false;$("usercard").hidden=false;bootShow();meNav();$("adminlink").hidden=!me.user.admin;
  $("signout").onclick=async()=>{if(!offNet()||OFFMODE){alert("No signal right now. Sign out once you're back, or you could lose what's waiting to sync.");return}NAR.listening=false;softEnd("signout");NAR.audio.pause();narSavePos(true);if(TRACK==="full"||TRACK==="ref")save();syncPending();logFlush();for(let i=0;i<25&&OB.busy;i++)await new Promise(ok=>setTimeout(ok,200));await netBack();syncPending(); // the last spot and everything waiting go up while still signed in
    if(Object.keys(obGet()).length&&!confirm("Some progress hasn't reached your account yet. Sign out anyway and lose it?"))return;
    const keepSync=SYNC;SIGNING_OUT=true;SYNC=()=>Promise.resolve();clearTimeout(lsyncT);clearTimeout(syncTimer);clearInterval(mockTimer);Object.keys(SPEND).forEach(k=>delete SPEND[k]);Object.keys(OFF.jobs).forEach(offStop);
    try{await api("/api/auth?action=logout",{method:"POST"})}catch(e){SIGNING_OUT=false;SYNC=keepSync;alert("That didn't go through. Try again once you've got a signal.");return}clearLocal();if(PROF.testKeys)PROF.testKeys().forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});location.href="/"}; // test profile data goes with the account that made it
  recapSnap();bdgBoot();await openPlace(TESTP||me.offline?store.get("cur",me.user.cur||0):(me.user.cur||0));afterFirst();resetSayOnce();
  offWarm();if(!me.offline)offResume();if(OFFMODE&&offNet())setTimeout(netBack,1500);
}
/* ===== QA mode hook: qa.js (speaker chips, the QA bar, Flag a problem) reads where the reader and the player are. Read only. ===== */
window.HalcyonState=function(){const a=NAR.audio,bk=NAR.page==="book"&&NAR.book,ch=(TRACK==="full"||TRACK==="ref")&&CH?CH:null;
  return {course:COURSE?COURSE.id:"",book:COURSE?(COURSE.full_title||COURSE.title||""):"",track:TRACK,story:!!STORY(),
    chapter:bk?NAR.book.n:ch?ch.num:null,chTitle:ch?ch.title||"":"",key:NAR.key||"",page:bk?(NAR.bsec||""):(NAR.page||""),
    mode:bk?"audiobook":NAR.page==="car"?"car":NAR.page?"page":"read",ed:bk?NAR.book.ed:"",src:audioLocal(a.currentSrc||a.src||""),t:a.currentTime||0,
    paused:a.paused,listening:!!NAR.listening,timings:NAR.key&&NAR.timings[NAR.key]||null}};
/* ===== the side panel (UX step 3) =====
   On a wide screen (1100px and up) the rail beside the reader changes with the page: who's in the scene and the chapter's terms on a
   story page, a decision's outcome beside its options, notes on a lesson, the answered list and the score on a quiz, bookmarks on the
   Audiobook (whose chapter list moves to the left rail). Under 1100px everything stays in the page where it was. Moved nodes leave a
   hidden slot behind, so a resize puts them back; a redrawn page has no slot, and the old copy goes with the panel. frame.js does the rest. */
const WIDE=matchMedia("(min-width:1100px)");
const PANEL_PAGES=[null,"full","ref","book","mock"]; // pages with the right rail; the others use its width for themselves
function ctxBack(){const cx=$("ctx"),lb=$("lbook");if(!cx)return;
  for(const [sel,slot] of [[".outcome","outslot"],[".xray","xrayslot"]]){const n=cx.querySelector(sel),s=$(slot);if(n&&s)s.replaceWith(n);else if(s)s.remove()}
  if(lb){const l=lb.querySelector("#bklist"),s=$("bkslot");if(l&&s)s.replaceWith(l);lb.innerHTML="";lb.hidden=true}
  cx.innerHTML="";cx.hidden=true;cx.removeAttribute("data-kind")}
function ctxMove(node,slot,into){if(!node)return;const s=document.createElement("span");s.id=slot;s.hidden=true;node.replaceWith(s);into.appendChild(node)}
function ctxTermsHTML(){const T=[];((CH.lesson||{}).sections||[]).forEach(s=>(s.terms||[]).forEach(t=>T.push(t)));if(!T.length)return "";
  return `<details class="ctxterms"><summary>Terms in this chapter <span class="prog">${T.length}</span></summary><dl class="ctxdl">${T.map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl></details>`}
function ctxBmHTML(list,empty){return list.length?`<ul class="ctxbms">${list.slice(0,12).map(b=>`<li><button type="button" class="linkbtn" data-ctxbm="${esc(b.id)}">${esc(bmTitle(b))}</button>${bmWhere(b)?`<span class="prog">${esc(bmWhere(b))}</span>`:""}</li>`).join("")}</ul>`:`<p class="prog">${empty}</p>`}
function ctxQuizHTML(){const q=CH.quiz,ans=S.quiz,f=$("quizform");const got=qi=>{if(ans)return ans.v[qi];if(QT.kind(q[qi]))return f?QT.read(f,q[qi],"q"+qi):-1;const c=f&&f.querySelector(`input[name=q${qi}]:checked`);return c?+c.value:-1};
  const n=q.filter((x,qi)=>qDone(x,got(qi))).length;
  return `<p class="ctxsum" id="qnavsum">${ans?`Score <b>${ans.right} of ${q.length}</b>, ${Math.round(ans.right/q.length*100)} percent`:`<b>${n} of ${q.length}</b> answered`}</p><div class="qnav" role="list">${q.map((x,qi)=>{const v=got(qi),st=ans?(qOk(x,v)?"right":"wrong"):qDone(x,v)?"done":"";
    return `<button type="button" role="listitem" class="qnb ${st}" data-qn="${qi}" aria-label="Question ${qi+1}, ${ans?(qOk(x,v)?"right":"wrong"):qDone(x,v)?"answered":"not answered"}">${qi+1}</button>`}).join("")}</div>`}
function ctxWireQuiz(cx){const go=qi=>{const it=$("page").querySelectorAll("fieldset.qitem")[qi];if(!it)return;scrMine(700);it.scrollIntoView({block:"center",behavior:"smooth"});const r=it.querySelector("input:not(:disabled),select");if(r)r.focus({preventScroll:true})};
  cx.querySelectorAll("[data-qn]").forEach(b=>b.onclick=()=>go(+b.dataset.qn));
  const f=$("quizform");if(f&&!f.dataset.qnav){f.dataset.qnav="1";f.addEventListener("change",()=>{const c=$("ctx");if(c&&c.dataset.kind==="quiz"){c.querySelector(".ctxbody").innerHTML=ctxQuizHTML();ctxWireQuiz(c)}})}}
function ctxSync(){const cx=$("ctx");if(!cx)return;ctxBack();if($("narbar")){narSlot();narTitle();const cl=$("chlisten");if(cl){cl.hidden=!!NAR.seen||$("narbar").hidden||cl.dataset.bk!==COURSE.id;cl.onclick=()=>$("narplay").click()}chStory()} /* a redrawn header keeps its Listen button */const b=document.body;b.dataset.track=TRACK||"home";b.classList.toggle("nopanel",!PANEL_PAGES.includes(TRACK));
  const lc=$("lchap");if(lc)lc.hidden=!(TRACK==="full"||TRACK==="ref")||$("railgame").hidden;
  if(!WIDE.matches||document.querySelector(".rail").hidden)return;const pg=$("page");let kind="",head="",body="";
  if(TRACK==="book"){const lb=$("lbook"),l=$("bklist");if(lb&&l){ctxMove(l,"bkslot",lb);lb.hidden=false}
    kind="bookmarks";head="Bookmarks";body=ctxBmHTML(bmSort(bmGet().list),"Tap the bookmark above the text to save the spot you're hearing.")}
  else if(TRACK==="full"&&CH&&S){const st=steps(CH),cur=st[Math.min(S.pos,st.length-1)];
    if(cur.k==="scene"&&S.picks[cur.i]!==undefined&&pg.querySelector(".outcome")){kind="outcome";head="What happened"}
    else if(cur.k==="quiz"&&CH.quiz){kind="quiz";head="Quiz";body=ctxQuizHTML()}
    else if(["open","scene","between","end"].includes(cur.k)){kind="story";head="In this scene";body=ctxTermsHTML()}
    else{kind="notes";head="Your notes";body=ctxBmHTML(bmGet().list.filter(b=>b.tr!=="book"&&b.n===CH.num),"Nothing saved in this chapter yet. The bookmark at the top of the page saves it with a note.")}}
  if(!kind)return;
  cx.dataset.kind=kind;cx.innerHTML=`<h3 class="ctxh">${head}</h3><div class="ctxbody">${body}</div>`;cx.hidden=false;const cb=cx.querySelector(".ctxbody");
  if(kind==="outcome")ctxMove(pg.querySelector(".outcome"),"outslot",cb);
  if(kind==="story"||kind==="outcome"){const x=pg.querySelector(".xray");if(x)ctxMove(x,"xrayslot",kind==="story"?(cb.insertBefore(document.createElement("div"),cb.firstChild)):cb)}
  if(kind==="story"&&!cb.textContent.trim()){cx.querySelector(".ctxh").textContent="This chapter";cb.innerHTML=`<p class="prog">Who's in each scene and the chapter's terms show here as you read.</p>`}
  if(kind==="quiz")ctxWireQuiz(cx);
  cx.querySelectorAll("[data-ctxbm]").forEach(e=>e.onclick=()=>{const m=bmFind(e.dataset.ctxbm);if(m)bmJump(m)})}
WIDE.addEventListener("change",()=>{try{ctxSync()}catch(e){console.error(e)}});
/* every page is a new address (navNext); the pages that read the whole book wait for it (UX step 5). gate's of names the book a page is for
   when it isn't the open one (About this book from the Library). */
function gate(fn,of){const g=function(...a){const tok=navNext(),c=(of&&of(...a))||COURSE;if(c===COURSE&&whole(c))return fn.apply(this,a);
    bookWait(c);return (async()=>{if(c!==COURSE&&!(await useCourse(c.id,tok)))return tok===NAV?bookFail(c,()=>g.apply(this,a)):undefined;const ok=await bookWhole(c);
      if(tok!==NAV||COURSE!==c)return;if(!ok)return bookFail(c,()=>g.apply(this,a));return fn.apply(this,a)})()};return g}
/* the course home needs its core and the one chapter its button names (homeOpen), and draws the rest as loading lines until the book is whole */
function homeGate(fn){const g=function(...a){const tok=navNext(),c=COURSE,ns=[...new Set([homeFirst(c),...homeProbe(c),...(withCourse(c,()=>chNums(c).some(n=>store.get("c"+keyOf("full",n),null)))?[]:[chNums(c)[0]])])].filter(Boolean),L=TRACKS.full.list(); // the button's chapter, and for a new reader (no chapter saved) chapter 1, which names their next step
    if(whole(c)||c._core&&ns.every(n=>L.some(x=>x.num===n))&&homeNext()!==null)return fn.apply(this,a);
    bookWait(c);return Promise.all([bookCore(c),...ns.map(n=>bookChapter(c,n))]).then(async r=>{if(tok!==NAV||COURSE!==c)return;if(!r.every(Boolean))return bookFail(c,()=>g.apply(this,a));buildOrders();
      /* every chapter finished: the next step is then a weak task, the practice exam or mixed practice, which only the whole book can say
         (and each is a different height), so a finisher's home waits for the book rather than draw a box that would jump (5d) */
      if(!whole(c)&&homeNext()===null){if(!(await bookWhole(c))){if(tok===NAV&&COURSE===c)bookFail(c,()=>g.apply(this,a));return}if(tok!==NAV||COURSE!==c)return}
      return fn.apply(this,a)})};return g}
const navOnly=fn=>function(...a){navNext();return fn.apply(this,a)};
homeRaw=renderHome;renderHome=homeGate(renderHome);renderAbout=gate(renderAbout,id=>id&&courseById(id));renderBook=gate(renderBook);renderCast=gate(renderCast);renderFieldGuide=gate(renderFieldGuide);
renderReview=gate(renderReview);renderWriting=gate(renderWriting);renderDash=gate(renderDash);renderNotes=gate(renderNotes);renderPractice=gate(renderPractice);startPractice=gate(startPractice);
renderLogPrint=gate(renderLogPrint);openMock=gate(openMock);openFinal=gate(openFinal);openCert=gate(openCert);
renderLibrary=navOnly(renderLibrary);renderUpcoming=navOnly(renderUpcoming);renderGuide=navOnly(renderGuide);renderMe=navOnly(renderMe);renderVerify=navOnly(renderVerify);
const bookHome=async id=>{const c=courseById(id),t=navNext();if(c&&c!==COURSE){bookWait(c);if(!(await useCourse(id,t))){if(t===NAV)bookFail(c,()=>bookHome(id));return}}if(t!==NAV)return;renderHome();renderRail();top()}; // a Library card
if(SHELF().some(c=>c.id==="pmp"))bookPre(courseById("pmp")); // PMP's chapter list (2 KB) comes beside the sign in check: the Library counts from it
boot().finally(()=>{bootShow();if(!FIRST)swRegister();else setTimeout(swRegister,20000)}); // signed out or no signal: nothing is loading, so the worker registers now
})();
