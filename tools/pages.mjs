// Build per-page narration scripts for a chapter. Page ids match what the engine shows.
// usage: node tools/pages.mjs ref|full N out.json [--story] [--course <id>] [--v2]   (no --course = the PMP course)
// --v2: the PMP v2 draft in full/v2/chNN.js, with the v2 mentor leads from full/v2/preview.js; render_pages.py then writes audio/v2/pages/fN so v1 audio is never overwritten
import fs from 'fs';
import {segments,stripTags,fullSay,moodParts,unmark,carryMoods} from './voices.mjs';
import {arrange} from './passages.mjs';
import {arrangeTalks} from './talks.mjs';
import {introSegs,courseIntroSegs} from './intro_v2.mjs';
const A=process.argv.slice(2);const [track,nArg,outPath]=A;const n=+nArg;const STORY=A.includes('--story');const CID=A.includes('--course')?A[A.indexOf('--course')+1]:null;const V2=A.includes('--v2')&&!CID;
const DRAFT=A.includes('--draft'); // --draft: write the script even when someone has no voice yet (tests/mentors.test.mjs); never for a render
globalThis.window={};
let C,CO={},SRC='';
if(CID){new Function('window',fs.readFileSync('courses.js','utf8'))(globalThis.window);CO=window.HALCYON_COURSES.find(c=>c.id===CID);CO={...CO,...window.HALCYON_MENTOR(CO,n)}; // this chapter's teacher (Payload changes teachers with its story), the same setting engine.js reads
 
  SRC=fs.readFileSync(`courses/${CID}/full/ch${String(n).padStart(2,'0')}.js`,'utf8');new Function('window',SRC)(globalThis.window);C=window.HALCYON_DATA[CID][track].find(c=>c.num===n)}
else{const file=track==='ref'?`chapters/ch${n}.js`:`full/${V2?'v2/':''}ch${String(n).padStart(2,'0')}.js`;
if(V2){new Function('window',fs.readFileSync('full/v2/preview.js','utf8'))(globalThis.window);CO={leads:window.HALCYON_V2.course.leads}}
SRC=fs.readFileSync(file,'utf8');new Function('window',SRC)(globalThis.window);
C=(track==='ref'?window.HALCYON:window.HALCYON_FULL)[0];}
// narrator moods (<!--m:hurt--> at a paragraph's start, tools/voices.mjs, 2026-12-30): each text is spelled out paragraph by paragraph here, before anything picks or drops
// paragraphs below, so a mark on a paragraph an edition leaves out still counts. A mark that isn't right stops the build: it would only be heard once it was recorded
const moodBad=m=>{console.error(`pages.mjs: ${CID||'pmp'} ch${n}: ${m}`);process.exit(2)},CM=a=>carryMoods(a,moodBad);
C={...C,opening:CM(C.opening),scenes:C.scenes.map(sc=>({...sc,text:(...a)=>CM(sc.text(...a))})),...(C.between?{between:C.between.map(b=>({...b,text:CM(b.text)}))}:{})};
{const cl=C.closing,at=C;C.closing=(...a)=>CM(cl.apply(at,a))}
const MV=CID?CO.mentor:'ruth'; // mentor's voice
// course.systemVoice (Hearth and Danny's Logbook, 2026-11-30): a speaker in tools/gemini_voices.json that reads the study edition's
// decision headers, prompts, "Your options." and the options, and the spoken intro (recap and cast list); never the story edition. Unset = the narrator, as before
const SV=CID&&CO.systemVoice||'narrator';
// a prop read by its writer (data-who on a doc, email, text or chat: tools/voices.mjs, 2026-12-03) needs that character cast for this
// course in tools/gemini_voices.json. The renderer's lookup would quietly fall back to default[name] (another book's character) or
// default.woman, so stop here instead and name who needs casting. PMP's cast lives in default, so default counts for pmp only.
const VJ=JSON.parse(fs.readFileSync(new URL('./gemini_voices.json',import.meta.url),'utf8'));
{const ck=CID||'pmp',cast=VJ.courses[ck]||{};
 const who=[...new Set([...SRC.matchAll(/<prop\b(?:[^>"]|"[^"]*")*?\sdata-who=\\?"([^"\\]+)/g)].map(m=>m[1]))];
 const miss=who.filter(w=>!cast[w]&&!(ck==='pmp'&&VJ.default[w]));
 if(miss.length){console.error(`pages.mjs: ${ck} ch${n}: a prop is voiced by ${miss.join(', ')}, with no voice for ${miss.length>1?'them':'that name'} in tools/gemini_voices.json courses.${ck}. Cast ${miss.length>1?'them':'it'} there, or fix the data-who, before building narration. No fallback.`);if(!DRAFT)process.exit(2)}
 // a book whose teacher changes (courses.js mentors): the new teacher needs a voice of their own too
 if(CO.mentors&&!cast[MV]){console.error(`pages.mjs: ${ck} ch${n}: ${MV} teaches this chapter, with no voice in tools/gemini_voices.json courses.${ck}. Cast them there before building narration. No fallback.`);if(!DRAFT)process.exit(2)}}
// must match engine.js order(): balanced placement from order.js
new Function('window',fs.readFileSync('order.js','utf8'))(globalThis.window);
globalThis.window.HalcyonOrder.build([{key:(track==='ref'?'ref':'full')+C.num+'dec',items:C.scenes.map(sc=>({id:sc.id,n:sc.opts.length,correct:sc.opts.findIndex(o=>o.best)}))}]);
const order=(id,len)=>globalThis.window.HalcyonOrder.get(id,len);
const RUTH_LEADS0={3:["That's the move.","Good. That's what I'd want from a flight director.","Exactly right."],1:["Close, but not quite.","Defensible. Not the best answer.","You're in the neighborhood."],0:["That one's going to cost you.","I'd have stopped you there.","Let's talk about that one."]};
// same fallback as engine.js LEADS(): only Ruth gets the flight director line; another mentor without leads says "That's the call."
const RUTH_LEADS=CO.leads||(MV==='ruth'||MV==='Ruth'?RUTH_LEADS0:{...RUTH_LEADS0,3:["That's the move.","Good. That's the call.","Exactly right."]});
// earlier chapters on the best-answer path (picks by chapter, and their flags), the path both Audiobook editions play.
// Pages used to get {} {} here, so a page that recalls an earlier chapter played the wording of a reader who chose nothing (2026-10-22).
const AB={},GB={};if(track==='full'&&(CID||V2)){const ld=k=>{const w={},nn=String(k).padStart(2,'0');
  if(CID){const f=`courses/${CID}/full/ch${nn}.js`;if(!fs.existsSync(f))return null;new Function('window',fs.readFileSync(f,'utf8'))(w);return (w.HALCYON_DATA[CID].full||[]).find(c=>c.num===k)}
  const f=`full/v2/ch${nn}.js`;if(!fs.existsSync(f))return null;new Function('window',fs.readFileSync(f,'utf8'))(w);return w.HALCYON_FULL[0]};
 for(let k=1;k<n;k++){const P=ld(k);if(!P)continue;const picks={},flags={};P.scenes.forEach((sc,i)=>{const j=sc.opts.findIndex(o=>o.best);picks[i]=j;if(sc.opts[j].flag)flags[sc.opts[j].flag]=true});AB[k]={picks,flags};Object.assign(GB,flags)}}
const W=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen'];
const st={flags:{},score:24,m:{trust:60,conf:60,health:60}}; // a middling run: kept as the _alt version of any page whose text depends on how you've played
// the Audiobook plays the best-answer path, so pages are narrated with that path's state (state before each decision, and at the end)
const clamp=v=>Math.max(0,Math.min(100,v));const BEST=[{flags:{},score:0,m:{trust:50,conf:50,health:50},picks:{}}];
C.scenes.forEach((sc,i)=>{const p=BEST[BEST.length-1],o=sc.opts.find(x=>x.best),n={flags:{...p.flags},score:p.score+o.s,m:{...p.m},picks:{...p.picks,[i]:sc.opts.indexOf(o)}};for(const k in (o.d||{}))n.m[k]=clamp(n.m[k]+o.d[k]);if(o.flag)n.flags[o.flag]=true;BEST.push(n)});
const FINAL=BEST[BEST.length-1];const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const pages={};
// a paragraph that is exactly <!--scene--> (proposed 2026-11-29, docs/NARRATION_GATES.md AUDIO_V3) says nothing: it marks the pause before it as a scene break and drops the pause after it; Hearth and Danny's Logbook ch1 carry them (2026-11-30)
// a paragraph that is exactly <!--sfx:NAME--> (2026-12-08, tools/sfx.py) says nothing either: it puts the effect audio/sfx/NAME.mp3 on the pause
// before it ({"pause": s, "sfx": NAME}, laid long enough to hold it: tools/audio_v3.py sfx_gap) and drops the pause after it. With no pause
// before it (the first thing on a page), it adds a zero pause to carry the effect
// a paragraph that is exactly <!--hold:5.5--> (2026-12-21) says nothing: the page stops there. It replaces the pause before it with that many seconds
// of true silence ({"pause": 5.5, "hold": true}: no gate, stretch, effect or room tone touches it) and drops the pause after it. It goes between two spoken
// paragraphs, never beside another marker; anything else stops here, because a quiet miss would only be heard once the chapter was recorded
const HOLD=/^\s*<!--hold:(\d+(?:\.\d+)?)-->\s*$/,holdBad=m=>{console.error(`pages.mjs: ch${n}: ${m}`);process.exit(2)};
// the narrator, and the hero the narrator speaks as (a lesson the hero teaches is their own voice too), are who a mood is for; nobody else's reading changes
const NAS=CID&&((VJ.courses[CID]||{}).narrator)||{},HEROV=NAS.as||null;
// a book recorded by passage (tools/passages.mjs, tools/narrator_moods.json "passages"): tk names the text being laid, so its narration can go out as one performance. Any other book: null, and nothing is tagged
const PASS=CID&&HEROV&&(JSON.parse(fs.readFileSync(new URL('./narrator_moods.json',import.meta.url),'utf8'))[CID]||{}).passages?JSON.parse(fs.readFileSync(new URL('./narrator_moods.json',import.meta.url),'utf8'))[CID]:null;
let TK=null;const tk=k=>{TK=PASS?k:null};
const SCENE=/^\s*<!--scene-->\s*$/,SFX=/^\s*<!--sfx:([a-z0-9-]+)-->\s*$/;const mk=()=>{const segs=[];let skip=false;const say=(v,t)=>{const hd=String(t).match(HOLD),kh=segs.length-1;
  if(/^\s*<!--hold\b/.test(String(t))&&!(hd&&+hd[1]>0))holdBad(`${String(t).trim()} isn't a hold marker. Write it as <!--hold:5.5-->, the seconds in digits`);
  if((hd||SCENE.test(String(t))||SFX.test(String(t)))&&kh>=0&&segs[kh].hold||hd&&!(kh>0&&'pause' in segs[kh]&&!segs[kh].scene&&!segs[kh].sfx))holdBad('a <!--hold--> marker goes between two spoken paragraphs, with no other marker beside it');
  if(hd){segs[kh]={pause:+hd[1],hold:true};skip=true;return}
  if(SCENE.test(String(t))){const k=segs.length-1;if(k>=0&&'pause' in segs[k])segs[k]={...segs[k],scene:true};skip=true;return}
  const fx=String(t).match(SFX);if(fx){const k=segs.length-1;if(k>=0&&'pause' in segs[k])segs[k]={...segs[k],sfx:fx[1]};else segs.push({pause:0,sfx:fx[1]});skip=true;return}
  // a string is cut only where a mark is, and a mark is always a new paragraph, so the pause a paragraph gets goes there
  moodParts(t,moodBad).forEach(([words,mood],k)=>{const S=segments(fullSay(words,STORY),v,v==='narrator'||v===HEROV?mood:null);if(k&&S.length&&segs.length&&!('pause' in segs[segs.length-1]))segs.push({pause:0.45});S.forEach(x=>{if(TK&&(x.v==='narrator'||v===HEROV&&x.v===HEROV&&!x.tone&&TK!=='intro'))x.tk=TK;else if(TK&&x.tone&&!/menu|^L|intro/.test(TK))x.sk=TK;segs.push(x)})})};const pause=s=>{if(skip){skip=false;return}segs.push({pause:s})};return {segs,say,pause}};
// opening
{const {segs,say,pause}=mk();say('narrator',`Chapter ${W[C.num]}. ${C.title}.`);pause(0.8);tk('open');C.opening.forEach(p=>{say('narrator',p);pause(0.5)});tk(null);pages.open=segs}
// a lesson drawing with say="" and pause="0" (Two Minutes Dead, 2026-12-29) says nothing and takes no pause, so one put into a lesson that's already recorded changes nothing here.
// (say="" alone still leaves the paragraph's own pause, as in every book recorded with its drawings in)
const QUIET=/^<prop\s(?:[^>"]|"[^"]*")*\spause="0"/;
// lesson (full only)
// course.lessonVoice (GH-300, 2026-10-22): a lesson written as narration about the mentor reads in that voice; the mentor's own tagged lines keep hers
// 2026-12-03: in a first-person chapter (narrator "as" the hero, this chapter in as_chapters) a lesson's <!--story--> paragraph is the
// hero telling it ("I told her about Wes"), so it reads in the narrator voice, not the mentor's; the mentor's tagged lines keep hers. A decision's question there ("I've found three copies...") is the hero thinking too: narrator voice, options stay in the system voice
const FP=!!NAS.as&&(!NAS.as_chapters||NAS.as_chapters.map(Number).includes(Number(n)));
// a section marked screen:true (2026-12-24, "On screen only" in the app) is never read: a table or a list a listener can't use. It keeps its number, so a split still counts it
// a lesson in two halves (lesson.split, order.js lessonSplit, 2026-12-24): part two is a page of its own, "lesson2". Nothing new is said: the lesson is built whole,
// then its sections are dealt to the two pages, so every paragraph is the one already recorded. spec.lesson_order lists the lesson's segments as they were on the
// one page, [page, index] each: tools/render_pages_gemini.py joins a voice's lines into requests in that order, so a split sends the requests the whole lesson sent
const SPLIT=track==='full'?globalThis.window.HalcyonOrder.lessonSplit(C):null;let LORDER=null;
// a mood holds across a lesson page's sections, in the order that page reads them; part two of a split lesson is a page of its own
if(C.lesson){const secs=C.lesson.sections.map(s=>({...s}));(SPLIT?[SPLIT.one,SPLIT.two]:[secs.map((_,k)=>k)]).forEach(ks=>{const all=CM(ks.flatMap(k=>secs[k].body));let at=0;ks.forEach(k=>{const m=secs[k].body.length;secs[k].body=all.slice(at,at+m);at+=m})});C.lesson={...C.lesson,sections:secs}}
if(C.lesson){const LV=CO.lessonVoice||MV;const {segs,say,pause}=mk();const cut=[];say(LV,CID||V2?`${C.lesson.title}.`:`Ruth's whiteboard. ${C.lesson.title}.`);pause(0.6);C.lesson.sections.forEach(s=>{cut.push(segs.length);if(s.screen)return;tk(LV===HEROV&&s.body.some(p=>/<!--m:/.test(String(p)))?'L'+cut.length:null);say(LV,s.h+'.');pause(0.3);s.body.forEach(p=>{if(QUIET.test(unmark(String(p))))return;const st=String(p).startsWith('<!--story-->');say(FP&&st?'narrator':LV,String(p).replace('<!--story-->','').replace('<!--full-->',''));pause(0.35)});if(s.exam){say(LV,'How the exam asks it. '+s.exam);pause(0.5)}});tk(null);
  if(!SPLIT)pages.lesson=segs;else{cut.push(segs.length);const ix=k=>Array.from({length:cut[k+1]-cut[k]},(_,j)=>cut[k]+j),one=[...Array.from({length:cut[0]},(_,j)=>j),...SPLIT.one.flatMap(ix)],two=SPLIT.two.flatMap(ix);
    pages.lesson=one.map(i=>segs[i]);pages.lesson2=two.map(i=>segs[i]);const at=new Map([...one.map((i,j)=>[i,['lesson',j]]),...two.map((i,j)=>[i,['lesson2',j]])]);LORDER=segs.map((_,i)=>at.get(i))}
  // a lesson page of nothing but screen sections says nothing: no page, no recording, no place in the plan (order.js lessonSpoken, 2026-12-25)
  const SP=globalThis.window.HalcyonOrder.lessonSpoken(C);for(const p of ['lesson','lesson2'])if(pages[p]&&!SP[p]){delete pages[p];if(LORDER)LORDER=LORDER.filter(x=>x[0]!==p)}}
// scenes and outcomes
C.scenes.forEach((sc,i)=>{
  {const {segs,say,pause}=mk();tk(`s${i}.menu`);say(SV,`Decision ${W[i+1]}. ${sc.title||sc.task}.`);pause(0.5);tk('s'+i);sc.text(BEST[i],AB,GB).forEach(p=>{say('narrator',p);pause(0.35)});tk(`s${i}.menu`);
   if(sc.q){say(FP?'narrator':SV,sc.q);pause(0.45)}say(SV,'Your options.');pause(0.25);order(sc.id,sc.opts.length).forEach((j,pos)=>{say(SV,`${'ABCD'[pos]}. ${sc.opts[j].t}`);pause(0.3)});tk(null);pages['s'+i]=segs}
  sc.opts.forEach((o,j)=>{const {segs,say,pause}=mk();tk(`o${i}_${j}`);say('narrator',o.after);tk(null);pause(0.5);say(MV,RUTH_LEADS[o.s][i%3]+' '+o.why);
    if(!o.best){const b=sc.opts.find(x=>x.best);pause(0.3);say(MV,'The best answer: '+b.t+' '+b.why)}pages[`o${i}_${j}`]=segs});
});
// story pages between decisions (chapter.between, order.js between, 2026-12-24): the same for every reader, so one page each. The title is on the screen only: the story just goes on
const BET=track==='full'?globalThis.window.HalcyonOrder.between(C):[];
BET.forEach(b=>{const {segs,say,pause}=mk();tk(b.pid);b.text.forEach(p=>{say('narrator',p);pause(0.5)});tk(null);pages[b.pid]=segs});
// closing
{const {segs,say,pause}=mk();tk('end');C.closing(FINAL,AB,GB).forEach(p=>{say('narrator',p);pause(0.5)});tk(null);pages.end=segs}
// alternates: same page as a middling run would see it, when the wording differs
C.scenes.forEach((sc,i)=>{if(!same(sc.text(BEST[i],AB,GB),sc.text(st,{},{}))){const {segs,say,pause}=mk();tk(`s${i}.menu`);say(SV,`Decision ${W[i+1]}. ${sc.title||sc.task}.`);pause(0.5);tk('s'+i);sc.text(st,{},{}).forEach(p=>{say('narrator',p);pause(0.35)});tk(`s${i}.menu`);
  if(sc.q){say(FP?'narrator':SV,sc.q);pause(0.45)}say(SV,'Your options.');pause(0.25);order(sc.id,sc.opts.length).forEach((j,pos)=>{say(SV,`${'ABCD'[pos]}. ${sc.opts[j].t}`);pause(0.3)});tk(null);pages['s'+i+'_alt']=segs}});
if(!same(C.closing(FINAL,AB,GB),C.closing(st,{},{}))){const {segs,say,pause}=mk();tk('end');C.closing(st,{},{}).forEach(p=>{say('narrator',p);pause(0.5)});tk(null);pages.end_alt=segs}
// variants: a decision or closing page can read differently for every reader (picks, flags, score, meters, and flags carried over
// from earlier chapters as G). The best path and the middling run above cover two readers. Playing the chapter through VARIANT_RUNS
// times (from random picks to nearly all best, earlier-chapter flags set at random) finds the other wordings, and:
//  - a page with at most VARIANT_MAX wordings gets one narrated page per wording, <pid>_v<k>
//  - every page that varies also gets <pid>_fixed: only the paragraphs every reader sees, so whatever the picks, there is a
//    narration that says nothing that isn't on the screen (the branching paragraphs then just aren't voiced or highlighted)
// The engine plays the narration with no words missing from the screen that covers the most of it (engine.js narAttach).
// Shared paragraphs are the same segments, so they come from the cache; only the differing wording is new audio. A Halcyon
// closing page can have 60 to 80 wordings, too many to narrate one by one, so those readers get the full page or _fixed.
{const GN=[...new Set((SRC.match(/\bG\.([A-Za-z_]\w*)/g)||[]).map(x=>x.slice(2)))],RUNS=+(process.env.VARIANT_RUNS||4000),MAXV=+(process.env.VARIANT_MAX||8);
 let seed=20261011;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
 const seen={};const key=t=>JSON.stringify(t);
 const add=(pid,txt)=>{(seen[pid]=seen[pid]||new Map()).set(key(txt),txt)};
 for(let r=0;r<RUNS;r++){const pb=[0,0.3,0.6,0.85,0.95][r%5];const prev={};GN.forEach(g=>{if(rnd()<0.5)prev[g]=true});
   let s={flags:{},score:0,m:{trust:50,conf:50,health:50},picks:{}};
   C.scenes.forEach((sc,i)=>{add('s'+i,sc.text(s,{},{...prev,...s.flags}));
     const bi=sc.opts.findIndex(o=>o.best),j=rnd()<pb?bi:Math.floor(rnd()*sc.opts.length),o=sc.opts[j];
     const nx={flags:{...s.flags},score:s.score+o.s,m:{...s.m},picks:{...s.picks,[i]:j}};for(const k in (o.d||{}))nx.m[k]=clamp(nx.m[k]+o.d[k]);if(o.flag)nx.flags[o.flag]=true;s=nx});
   add('end',C.closing(s,{},{...prev,...s.flags}))}
 const textOf=(pid,state,a={},g={})=>pid==='end'?C.closing(state,a,g):C.scenes[+pid.slice(1)].text(state,a,g);
 const build=(pid,paras)=>{const {segs,say,pause}=mk();
   if(pid==='end'){tk('end');paras.forEach(p=>{say('narrator',p);pause(0.5)})}
   else{const i=+pid.slice(1),sc=C.scenes[i];tk(`s${i}.menu`);say(SV,`Decision ${W[i+1]}. ${sc.title||sc.task}.`);pause(0.5);tk(pid);paras.forEach(p=>{say('narrator',p);pause(0.35)});tk(`s${i}.menu`);
     if(sc.q){say(FP?'narrator':SV,sc.q);pause(0.45)}say(SV,'Your options.');pause(0.25);order(sc.id,sc.opts.length).forEach((j,pos)=>{say(SV,`${'ABCD'[pos]}. ${sc.opts[j].t}`);pause(0.3)})}
   tk(null);return segs};
 let nv=0,nf=0;
 for(const pid in seen){
   const best=textOf(pid,pid==='end'?FINAL:BEST[+pid.slice(1)],AB,GB);(seen[pid]).set(key(best),best);(seen[pid]).set(key(textOf(pid,st)),textOf(pid,st));
   const all=[...seen[pid].values()];if(all.length<2)continue;
   const known=new Set([key(best),...(pages[pid+'_alt']?[key(textOf(pid,st))]:[])]),extra=all.filter(t=>!known.has(key(t)));
   if(all.length<=MAXV)extra.forEach((t,v)=>{pages[`${pid}_v${v+1}`]=build(pid,t);nv++});
   const fixed=best.filter(p=>all.every(t=>t.some(x=>unmark(x)===unmark(p))));pages[`${pid}_fixed`]=build(pid,fixed);nf++;
   if(all.length>MAXV)console.error(`${pid}: ${all.length} wordings, narrated as best path, middling run and fixed paragraphs only (${fixed.length} of ${best.length})`)}
 if(nv||nf)console.error(`${nv} variant pages, ${nf} fixed pages`)}
// whole-episode plan: page ids in order, with the best outcome after each decision
// a first-person book's hero reads a first-person recap (tools/intro_v2.mjs, tools/casting.py narrator "as"), in every chapter: ch2's recap of ch1 is in the first person too
const HERO=CID&&((VJ.courses[CID]||{}).narrator||{}).as||null;
if(track==='full'){tk('intro');const I=V2?introSegs(n,false,mk):CID?courseIntroSegs(CID,n,false,mk,SV,HERO):null;tk(null);if(I)pages.intro=I}
// lesson.after (a scene id): the Full edition plays the lesson after that scene's outcome, matching engine.js stepsBase (Hearth, 2026-12-14)
const LA=C.lesson&&C.lesson.after&&C.scenes.some(sc=>sc.id===C.lesson.after)?C.lesson.after:null;
// lesson.first: the lesson, or its part one, plays before the opening (order.js lessonFirst, 2026-12-24)
const LF=globalThis.window.HalcyonOrder.lessonFirst(C);
const plan=[...(pages.intro?['intro']:[]),...(LF?['lesson']:[]),'open',...(C.lesson&&!LA&&!LF?['lesson']:[]),...C.scenes.flatMap((sc,i)=>[...(SPLIT&&SPLIT.i===i?['lesson2']:[]),'s'+i,`o${i}_${sc.opts.findIndex(o=>o.best)}`,...BET.filter(b=>b.i===i).map(b=>b.pid),...(LA===sc.id?['lesson']:[])]),'end'].filter(p=>pages[p]);
// the pages in reading order make the passages; other versions of a page, and the Story edition, point at them
const lay=more=>{if(!PASS)return null;const V=/_(?:alt|fixed|v\d+)$/,ids=Object.keys(pages);const base=ids.filter(p=>!V.test(p)).map(p=>pages[p]),rest=[...(STORY?[]:ids.filter(p=>V.test(p)).map(p=>pages[p])),...more],show=STORY?more:undefined;
  const talks=arrangeTalks(base,rest,show);return {passages:arrange(base,rest,PASS,show),talks}};
if(STORY){ // novel edition: story only, best path, no options, no lesson, no debriefs
  const {segs,say,pause}=mk();if(track==='full'){tk('intro');const I=V2?introSegs(n,true,mk):CID?courseIntroSegs(CID,n,true,mk,'narrator',HERO):null;tk(null);if(I){segs.push(...I)}}say('narrator',`Chapter ${W[C.num]}. ${C.title}.`);pause(1);
  const beats=L=>{L=L.filter(s=>!s.screen).flatMap(s=>s.body).filter(p=>typeof p==='string'&&p.startsWith('<!--story-->')&&!p.includes('<!--full-->'));L.forEach(p=>{say('narrator',p.replace('<!--story-->',''));pause(0.5)});if(L.length)pause(0.8)};
  const EARLY=CID&&LF&&!Number.isInteger(C.lesson.storyAt)?(SPLIT?SPLIT.one:C.lesson.sections.map((_,k)=>k)):[];beats(EARLY.map(k=>C.lesson.sections[k])); // lesson.first: its story paragraphs come before the opening here too, unless storyAt places them
  tk('open');C.opening.forEach(p=>{say('narrator',p);pause(0.5)});tk(null);pause(1.2);
  // Ruth's console page (PMP v2): the story leans on its lines, so the novel edition plays the page alone where the lesson sits, no teaching (2026-10-20)
  // 2026-10-22: a longer beat on each side, and Ruth's lesson.storyBridge first so a listener knows whose words these are and when
  // 2026-10-25: lesson.storyAtClosing ("At 10:40 the mail came.") plays the page in the closing, right before the paragraph that starts
  // with it, instead of here (ch13: the page would otherwise tell the hearing's turn before the hearing)
  const consolePage=()=>{const L=C.lesson.sections.flatMap(s=>s.body).filter(p=>/kind="consolelog"/.test(p)),BR=C.lesson.storyBridge;
    if(L.length){pause(1.8);if(BR){say(MV,BR);pause(0.8)}L.forEach(p=>{say(MV,BR?p.replace(/<prop /,'<prop bare="1" '):p);pause(0.6)});pause(2.4)}};
  const atClose=V2&&C.lesson&&C.lesson.storyAtClosing;
  if(V2&&C.lesson&&!atClose)consolePage();
  // course books: the lesson's story paragraphs (marked <!--story--> at the start) play where the lesson sits, no teaching (Hearth, 2026-10-20).
  // <!--story--><!--full--> marks a story paragraph for the Full edition only: the Story edition skips it, so the mentor's sayings don't stack (Hearth, 2026-12-13)
  // the narrator reads them and Colleen voices her own tagged lines; lesson.storyAt (a scene index) plays them before that scene, on her Saturday
  const mentorBeat=()=>beats(C.lesson.sections.filter((_,k)=>!EARLY.includes(k)));
  const AT=CID&&C.lesson?(Number.isInteger(C.lesson.storyAt)?C.lesson.storyAt:0):-1;
  C.scenes.forEach((sc,i)=>{if(i===AT)mentorBeat();
    // short game prompts go; in course books a short question someone actually says (a data-who line) stays
    let paras=sc.text(BEST[i],AB,GB).filter(p=>!(/\?\s*$/.test(stripTags(p).trim())&&stripTags(p).split(/\s+/).length<14&&!(CID&&/data-who=/.test(p))&&!/<prop\b/.test(p))); // a text or note that ends in a question is story, not a prompt (2026-10-22)
    // course books: a short narrator question ending the scene's last paragraph ("What does Nadia do?") is the game's prompt, not the novel's (2026-10-20)
    if(CID&&paras.length){const k=paras.length-1,q=paras[k].match(/^([\s\S]*[.!"”])\s+([^.!?"“”<>]{3,80}\?)\s*$/);if(q&&q[2].split(/\s+/).length<14)paras=[...paras.slice(0,k),q[1]]}tk('s'+i);paras.forEach(p=>{say('narrator',p);pause(0.45)});tk(null);pause(0.6);
    const b=sc.opts.find(o=>o.best);
    // course.voiceBest (The Appeal, 2026-10-22): when the best choice is a line the hero says, Story only says it in their voice first,
    // so the after answers something the listener heard
    if(CO.voiceBest&&!b.typed){const t=String(b.t).trim();if(b.say||/^["“]/.test(t)){ // option.say:true: the hero says an unquoted best answer too (2026-10-23)
      say(CO.voiceBest,t.replace(/^["“]/,'').replace(/["”]$/,''));pause(0.6)}}
    // 2026-10-23 (Anthony): the mentor's take after each call stays in Story only, the best-answer line the full edition already voices
    // (same text and voice, so it comes from the cache)
    // Story only drops the stock lead ("That's the move." played 28 to 48 times a book and put the mentor in scenes she isn't in) and keeps
    // the take itself after a longer beat; scene.storyQuiet:true holds it entirely where it would land inside a big moment (2026-10-23 listener pass)
    tk(`o${i}_${sc.opts.indexOf(b)}`);say('narrator',b.after);tk(null);if(!sc.storyQuiet&&b.why){pause(1.0);say(MV,b.why)}pause(1.4);
    BET.filter(x=>x.i===i).forEach(x=>{tk(x.pid);x.text.forEach(p=>{say('narrator',p);pause(0.5)});tk(null);pause(0.9)})});
  // the novel ends on the story, not the game's ending card or readiness meter (2026-10-20)
  tk('end');{let placed=false;C.closing(FINAL,AB,GB).filter(p=>!/^(<b>)?Your ending:|readiness in this chapter ended at/.test(unmark(p).trim())).forEach(p=>{
    if(atClose&&!placed&&stripTags(p).trim().startsWith(atClose)){consolePage();placed=true}say('narrator',p);pause(0.5)});
   if(atClose&&!placed)throw new Error(`ch${n}: lesson.storyAtClosing "${atClose}" matches no closing paragraph`)}
  tk(null);const recorded=lay([segs]);fs.writeFileSync(outPath,JSON.stringify({track,num:n,title:C.title,pages:{story:segs},...(recorded||{}),plan:['story'],outkey:(track==='ref'?'r':'f')+n+'s',...(V2?{audio:'audio/v2'}:{}),narrator:CO&&CO.narratorVoice||undefined}));console.log('story edition');process.exit(0)}
const recorded=lay([]);fs.writeFileSync(outPath,JSON.stringify({track,num:n,title:C.title,pages,plan,...(recorded||{}),...(LORDER?{lesson_order:LORDER}:{}),narrator:CO&&CO.narratorVoice||undefined,...(V2?{audio:'audio/v2'}:{})}));
console.log(Object.keys(pages).length,'pages');
