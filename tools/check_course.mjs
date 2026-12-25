// Validates a non-PMP course's chapter files: node tools/check_course.mjs <courseId> [chapter files...]
// Reads task codes from courses/<id>/meta.js and domain mapping from courses.js taskDomain.
import fs from 'fs';
import { checkLabs } from './check_labs.mjs';
import { withOffShelf } from './course_entry.mjs';
globalThis.window={};
const id=process.argv[2];const files=process.argv.slice(3);
new Function('window',fs.readFileSync('courses.js','utf8'))(window);withOffShelf(window);
const course=window.HALCYON_COURSES.find(c=>c.id===id);if(!course){console.log("unknown course "+id);process.exit(1)}
const root=course.root;
new Function('window',fs.readFileSync(root+'meta.js','utf8'))(window);
for(const f of (files.length?files:(fs.existsSync(root+'full')?fs.readdirSync(root+'full'):[]).filter(x=>/^ch\d+\.js$/.test(x)).map(x=>root+'full/'+x))) new Function('window',fs.readFileSync(f,'utf8'))(window);
new Function('window',fs.readFileSync('qtypes.js','utf8'))(window);const QT=window.HalcyonQ; // question types beyond single answer: QT.check holds their rules
const data=window.HALCYON_DATA[id];const meta=data.meta;
const TASKS=new Set(Object.keys(meta.TASKNAMES));const DOMS=new Set(meta.DOMS);
const TD=course.taskDomain;const domOf=t=>TD[t]||TD[t.split(".")[0]]||TD[t[0]];
const FLAGS=new Set(course.flags||[]);const WHO=new Set([...(course.speakers||[]),"man","woman"]);
const NOPT=course.options||4;
let bad=0;const err=m=>{console.log("  ERROR "+m);bad++};
const dash=t=>/[–—]/.test(t);
const SCENE_MARK=/^\s*<!--(?:scene|sfx:[a-z0-9-]+|hold:\d+(?:\.\d+)?)-->\s*$/;  // a scene break or sound effect marker paragraph (tools/pages.mjs) is not prose: engine.js does not show it, and it is left out of the prose checks
// <!--hold:5.5--> (tools/pages.mjs): written exactly, 1 to 12 seconds, between two paragraphs, no marker beside it, one to a page
const holdErr=(label,a,many)=>{const H=(a||[]).map((p,k)=>/^\s*<!--\s*hold\b/.test(String(p))?k:-1).filter(k=>k>=0);if(H.length>1&&!many)err(`${label}: ${H.length} hold markers (one to a page)`);
  H.forEach(k=>{const m=/^\s*<!--hold:(\d+(?:\.\d+)?)-->\s*$/.exec(a[k]);if(!m||+m[1]<1||+m[1]>12)err(`${label}: hold marker ${String(a[k]).trim()} (write <!--hold:5.5-->, 1 to 12 seconds)`);
    if(!k||k===a.length-1||SCENE_MARK.test(a[k-1])||SCENE_MARK.test(a[k+1]))err(`${label}: a hold marker goes between two paragraphs, with no other marker beside it`)})};
const TELLS=/\b(delve|tapestry|it's worth noting|in today's fast.paced)\b/i;
// a figure or picture option (engine.js figChart, figs.js): one <prop>; the picture kinds (dials, plane, blocks, xytable) checked by figs.js
new Function('window',fs.readFileSync('figs.js','utf8'))(window);
function figErr(label,f,option){const m=/^<prop\s+((?:[^>"]|"[^"]*")*)>([\s\S]*)<\/prop>$/.exec(f||"");if(!m)return err(`${label} is not one <prop>`);const a={};m[1].replace(/(\w+)="([^"]*)"/g,(_,k,v)=>a[k]=v);
  // an image figure (engine.js type="img", 2026-11-07): a file in this course's figs/ folder, a title, and alt text a screen reader and the narration can say
  if(a.type==="img"){if(option)return err(`${label}: an image can't be an option`);if(!/^courses\/[\w-]+\/figs\/[\w.-]+\.(webp|png|jpg)$/.test(a.src||"")||!a.src.startsWith(`courses/${id}/figs/`))return err(`${label}: img src ${a.src} is not in courses/${id}/figs/`);
    if(!fs.existsSync(a.src))err(`${label}: ${a.src} is missing`);if(!a.title)err(`${label}: img needs a title`);if(!a.alt||a.alt.length<20)err(`${label}: img needs alt text that says what the picture shows`);if(/[<>]/.test(a.alt||""))err(`${label}: no < or > in alt`);if(dash(a.alt||"")||dash(a.title||""))err(`${label}: dash in img text`);return}
  if(a.type==="chart"&&window.HalcyonFigs.KINDS.includes(a.kind))window.HalcyonFigs.check(a,{option}).forEach(e=>err(`${label}: ${e}`));else if(option)err(`${label}: a picture option is a chart of kind ${window.HalcyonFigs.KINDS.join(", ")}`)}
function lenCheck(label,texts,right){const L=texts.map(t=>t.length);const others=L.filter((_,k)=>k!==right);
  if(L[right]>1.12*Math.max(...others))err(`${label}: right answer much longer (${L.join("/")})`);
  return {longest:L[right]>Math.max(...others),shortest:L[right]<Math.min(...others)}}
// a decision or a quiz item whose choices are all numbers (Table Reading, a heading, a clock time) has no wording to give it away, so its lengths aren't read
const numeric=L=>L.every(t=>{const s=String(t).replace(/<[^>]+>/g,'').replace(/\b(?:minus|plus)\b/gi,'');return /\d/.test(s)&&/^[\d\s.,:\/%$°+−×=()-]+$/.test(s)});
for(const c of data.full){
  console.log(`${id} ch${c.num} ${c.title}`);
  for(const k of ["num","part","title","weeks","tasks","opening","lesson","scenes","quiz","closing","episode"]) if(c[k]===undefined)err("missing "+k);
  (c.tasks||[]).forEach(t=>{if(!TASKS.has(t))err("bad task "+t)});
  const NSC=(course.scenesIn||{})[c.num]||course.scenes||12; // scenesIn (courses.js): a chapter with its own number of decisions, {6:9}
  if((c.scenes||[]).length!==NSC)err(`scenes=${(c.scenes||[]).length} (want ${NSC})`);
  let lb=0,sb=0,worded=0;const G={};FLAGS.forEach(x=>G[x]=true);
  const st={flags:{},score:20,m:{trust:50,conf:50,health:50}},stHi={flags:{},score:36,m:{trust:50,conf:50,health:50}};
  let prose=[...c.opening];const domCount={};holdErr("opening",c.opening);
  (c.scenes||[]).forEach((sc,i)=>{
    // a chapter with its own count (scenesIn) may keep the ids it had before some decisions were cut, as long as they still go up
    {const no=x=>+((new RegExp(`^f${c.num}s(\\d+)$`).exec(x||"")||[])[1]||0),cut=(course.scenesIn||{})[c.num];if(cut?!(no(sc.id)>(i?no(c.scenes[i-1].id):0)):sc.id!==`f${c.num}s${i+1}`)err(`scene id ${sc.id}`)}
    if(!TASKS.has(sc.task))err(`${sc.id} task ${sc.task}`); else if(domOf(sc.task)!==sc.domain)err(`${sc.id} domain ${sc.domain} vs task ${sc.task}`);
    domCount[sc.domain]=(domCount[sc.domain]||0)+1;
    if(sc.opts.length!==4)err(`${sc.id} opts`);
    const b=sc.opts.findIndex(o=>o.best);if(sc.opts.filter(o=>o.best).length!==1||sc.opts[b].s!==3)err(`${sc.id} best`);
    if(!sc.opts.some(o=>o.s===1))err(`${sc.id} needs a partial`);
    sc.opts.forEach(o=>{if(o.flag&&!FLAGS.has(o.flag))err(`${sc.id} unknown flag ${o.flag}`);if(o.flag&&o.s>1)err(`${sc.id} flag on a good option`);for(const k in o.d||{})if(Math.abs(o.d[k])>8)err(`${sc.id} delta ${k}`);prose.push(o.t,o.after,o.why)});
    const num=numeric(sc.opts.map(o=>o.t));if(!num)worded++;const r=num?{}:lenCheck(sc.id,sc.opts.map(o=>o.t),b);if(r.longest)lb++;if(r.shortest)sb++;
    try{holdErr(sc.id,sc.text(st,{},{}));prose.push(...sc.text(st,{},G),...sc.text(st,{},{}))}catch(e){err(`${sc.id} text() threw ${e.message}`)}
  });
  if(worded>=8){/* the tallies need enough worded decisions to mean anything */if(lb>4)err(`best answer longest in ${lb}/${(c.scenes||[]).length}`); if(lb<1)err(`best answer never longest`); if(sb<2)err(`best answer shortest in only ${sb}/${(c.scenes||[]).length}`);if(sb>4)err(`best answer shortest in ${sb}/${(c.scenes||[]).length} (reverse tell)`)}
  if(c.lesson&&c.lesson.first!==undefined){if(c.lesson.first!==true)err("lesson.first is true or left out");if(c.lesson.after)err("lesson.first and lesson.after can't both be set")}
  // story pages between decisions (chapter.between, order.js): one after a decision that's here, with a title and plain paragraphs
  if(c.between!==undefined&&!Array.isArray(c.between))err("between is a list of pages: [{after, title, text:[...]}]");else (c.between||[]).forEach((b,k)=>{if(!(c.scenes||[]).some(s=>s.id===b.after))err(`between ${k}: after ${b.after} isn't a decision in this chapter`);if(!b.title)err(`between ${k}: no title`);if(!Array.isArray(b.text)||!b.text.length||b.text.some(p=>typeof p!=="string"))return err(`between ${k}: text is a list of paragraphs`);holdErr(`between ${k}`,b.text,true);prose.push(...b.text,b.title||"")});
  // practice sets (chapter.practice, order.js): quiz shaped items after a decision that's here. Four or five choices
  if(c.practice!==undefined&&!Array.isArray(c.practice))err("practice is a list of sets: [{after, title, intro, items:[...]}]");else (c.practice||[]).forEach((s,k)=>{const L=`practice ${k}`;if(!(c.scenes||[]).some(x=>x.id===s.after))err(`${L}: after ${s.after} isn't a decision in this chapter`);if(!s.title)err(`${L}: no title`);if(!Array.isArray(s.items)||!s.items.length)return err(`${L}: no items`);prose.push(s.title||"",...[].concat(s.intro||[]));
    s.items.forEach((x,i)=>{const at=`${L} item ${i}`,qt=QT.kind(x);QT.check(x).forEach(e=>err(`${at}: ${e}`));if(!x.why)err(`${at}: no why`);if(!TASKS.has(x.task))err(`${at} task ${x.task}`);else if(domOf(x.task)!==x.domain)err(`${at} domain ${x.domain} vs task ${x.task}`);if(x.fig!==undefined)figErr(`${at} fig`,x.fig,false);
      if(!qt){const O=x.opts||[],pic=O.length>0&&O.every(o=>/^<prop\s/.test(o));if(O.length!==4&&O.length!==NOPT||!(x.a>=0&&x.a<O.length))err(`${at}: ${O.length} choices, right ${x.a}`);else if(pic)O.forEach((o,j)=>figErr(`${at} choice ${j}`,o,true));else if(!numeric(O))lenCheck(at,O,x.a)}prose.push(...QT.texts(x))})});
  const q=c.quiz||[];const NQ=q.length;if(NQ<15||NQ>20)err(`quiz=${NQ} (want 15 to 20)`);
  const pos=new Array(NOPT).fill(0),N1=q.filter(x=>!QT.kind(x)).length;/* the answer position rules read single answer items only */let ql=0,qs=0,qworded=0;const lv={RE:0,AP:0,AN:0};const qd={};
  q.forEach((x,i)=>{const qt=QT.kind(x);QT.check(x).forEach(e=>err(`quiz ${i}: ${e}`));const pic=!qt&&x.opts.every(o=>/^<prop\s/.test(o)); // picture options (figs.js): Instrument Comprehension has four, and lengths mean nothing
    if(!qt&&((x.opts.length!==NOPT&&!(pic&&x.opts.length===4))||x.a<0||x.a>=x.opts.length))err(`quiz ${i}`);if(x.fig!==undefined)figErr(`quiz ${i} fig`,x.fig,false);if(pic)x.opts.forEach((o,k)=>figErr(`quiz ${i} option ${k}`,o,true));if(!qt)pos[x.a]++;if(!TASKS.has(x.task))err(`quiz ${i} task ${x.task}`);else if(domOf(x.task)!==x.domain)err(`quiz ${i} domain`);
    if(course.levels){if(!lv.hasOwnProperty(x.level))err(`quiz ${i} level`);else lv[x.level]++}qd[x.domain]=(qd[x.domain]||0)+1;
    const num=!pic&&!qt&&numeric(x.opts);if(!pic&&!qt&&!num)qworded++;const r=pic||qt||num?{}:lenCheck(`quiz ${i}`,x.opts,x.a);if(r.longest)ql++;if(r.shortest)qs++;prose.push(...QT.texts(x))});
  if(Math.max(...pos)>Math.ceil(N1/NOPT)+2||Math.min(...pos)<Math.floor(N1/NOPT)-2)err(`quiz answer positions ${pos}`); if(qworded>=8){if(ql>Math.ceil(qworded/3))err(`quiz right answer longest in ${ql}/${qworded}`);if(qs>Math.floor(qworded*0.4))err(`quiz right answer shortest in ${qs}/${qworded}`)}
  // shared passages: every passage id a quiz item names exists, each passage's items are consecutive, and every passage is used
  {const P=c.passages||{};const runs={};let last=null;q.forEach((x,i)=>{if(x.passage!==undefined){if(!P[x.passage])err(`quiz ${i} passage ${x.passage} not defined`);
    if(runs[x.passage]&&last!==x.passage)err(`quiz ${i} passage ${x.passage} items not consecutive`);runs[x.passage]=(runs[x.passage]||0)+1}last=x.passage});
   Object.keys(P).forEach(k=>{if(!runs[k])err(`passage ${k} not used by any quiz item`);const t=[].concat(P[k].text||[]);if(!t.length)err(`passage ${k} has no text`);prose.push(P[k].title||"",...t)})}
  const offDom=Object.keys(qd).filter(d=>!domCount[d]).reduce((a,d)=>a+qd[d],0);/* only an area an earlier chapter has taught can be reviewed; with an earlier chapter's file missing, every area counts */const before=data.full.filter(x=>x.num<c.num),taught=before.length===c.num-1?new Set(before.flatMap(x=>(x.scenes||[]).map(s=>s.domain))):null;
  if(c.num!==1/* nothing to review yet */&&meta.DOMS.some(d=>!domCount[d]&&(!taught||taught.has(d)))&&offDom<2)err(`spaced review: only ${offDom} quiz items from domains not in this chapter`);
  (c.drills||[]).forEach((d,i)=>{if(!d.fields||!d.fields.every(f=>typeof f.answer==="number"))err(`drill ${i} fields`);(d.fields||[]).forEach((f,fi)=>{if(!f.pics)return;const L=`drill ${i} field ${fi}`;if(!Array.isArray(f.pics)||f.pics.length!==4)err(`${L}: pics needs four pictures`);else f.pics.forEach((p,pi)=>figErr(`${L} pic ${pi+1}`,p,true));if(f.fig)figErr(`${L} fig`,f.fig,false);if(!(Number.isInteger(f.answer)&&f.answer>=1&&f.answer<=(f.pics.length||0)))err(`${L}: answer is a picture number, 1 to ${f.pics.length}`)}); // picture drill fields (engine.js drillPicsHTML, 2026-12-04)
  if(!(c.scenes||[]).some(s=>s.id===d.after))err(`drill ${i} after`);prose.push(...d.setup,...d.solution)});
  if(c.exercise){const e=c.exercise;if(!(c.scenes||[]).some(s=>s.id===e.after))err("exercise after");e.items.forEach((it,i)=>{if(it.answer<0||it.answer>=it.choices.length)err(`exercise ${i}`);prose.push(it.prompt,it.why)})}
  const L=c.lesson||{};(L.sections||[]).forEach(s=>prose.push(...s.body,s.exam||""));
  const lw=(L.sections||[]).reduce((a,s)=>a+s.body.join(" ").replace(/<[^>]+>/g,"").split(/\s+/).length,0);if(lw<600)err(`lesson only ${lw} words`);
  try{holdErr("closing",c.closing(st,{},{}));prose.push(...c.closing(st,{},{}),...c.closing(stHi,{},G))}catch(e){err("closing threw "+e.message)}
  window.HalcyonFigs.scan([...prose.filter(p=>!(c.quiz||[]).some(x=>x.fig===p||x.chart===p)),c.debrief]).forEach(e=>err("chart: "+e));
  const all=prose.filter(p=>!SCENE_MARK.test(String(p))).join("\n");if(dash(all))err("contains em/en dash");const tm=all.match(TELLS);if(tm)err("AI tell: "+tm[0]);
  if(WHO.size>2){const spans=all.match(/<span class="said"[^>]*>/g)||[];spans.forEach(t=>{const m=t.match(/data-who="([^"]+)"/);if(!m)err("untagged quote");else if(!WHO.has(m[1]))err("unknown speaker "+m[1])})}
  const words=all.replace(/<[^>]+>/g,"").split(/\s+/).length;
  console.log(`  scenes ${JSON.stringify(domCount)}, best longest ${lb}, shortest ${sb}, quiz pos ${pos}, quiz right longest ${ql} shortest ${qs}, levels ${JSON.stringify(lv)}, quiz domains ${JSON.stringify(qd)}, drills ${(c.drills||[]).length}, exercise ${c.exercise?c.exercise.items.length:0}, lesson ${lw}w, total ${words}w`);
  if(process.env.DUMP)fs.writeFileSync(process.env.DUMP,all.replace(/<[^>]+>/g,""));
}
// this course's practice exam items: every one has a sound shape and key for its type (qtypes.js)
if(!files.length){[...(course.scripts||[]),...(course.mockFiles||[])].filter(f=>/^mock/.test(f)&&fs.existsSync(root+f)).forEach(f=>new Function('window',fs.readFileSync(root+f,'utf8'))(window));
  if(typeof course.mockBlurb==="string"&&/single answer/i.test(course.mockBlurb)&&(data.mock||[]).some(p=>(p.questions||[]).some(x=>QT.kind(x))))err("mockBlurb in courses.js says single answer, but the practice exam has other question types");
  (data.mock||[]).forEach(p=>window.HalcyonFigs.scan(p.cases).forEach(e=>err(`mock ${p.part} case chart: ${e}`)));
  (data.mock||[]).forEach(p=>(p.questions||[]).forEach((x,i)=>{QT.check(x).forEach(e=>err(`mock ${p.part} q${i}: ${e}`));if(QT.kind(x)&&dash(QT.texts(x).join(" ")))err(`mock ${p.part} q${i}: dash`)}))}
if(course.labs){console.log(`${id} labs`);bad+=checkLabs([id])}
process.exit(bad?1:0);
