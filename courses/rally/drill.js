/* Caution Three's three timed drills (2026-12-24): the Page (Table Reading), the Dial (Instrument Comprehension) and the Stack (Block Counting).
   #rally/drill lists them, #rally/drill/page, /dial and /stack open one. engine.js draws this page through window.HALCYON_PAGES (its "a book's own pages" note)
   and hands it env. The first half is plain logic (window.HalcyonDrill), so node tests make the same items a reader gets.
   A round: pick a step and a size, a three second count, then one item at a time. A tap (or the keys 1 to 8) answers and moves on; there's no going back.
   Timed says nothing until the end, like the test. Learn has no clock, says why after each one, and never counts.
   Saved at base+980, once, when a round ends: {upd, log:[{at,d,step,n,right,reached,ms,miss:{swap:2},w:"phone",learn:1}], best:{"page/2/40":{right,ms}}}. The newest
   200 rounds stay. An unfinished round isn't saved. */
(function(W){
const KEY=980,KEEP=200,LAST=120;
const mulberry=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const int=(R,a,b)=>a+Math.floor(R()*(b-a+1)),pick=(R,L)=>L[Math.floor(R()*L.length)],mix=(R,L)=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const evenly=(R,n,k)=>mix(R,[...Array(n)].map((_,i)=>i%k)); // where the right answer sits, spread over the set
const F=()=>W.HalcyonFigs;
const prop=(kind,a)=>`<prop type="chart" kind="${kind}" ${Object.entries(a).filter(([,v])=>v!==undefined&&v!=="").map(([k,v])=>`${k}="${v}"`).join(" ")}></prop>`;

/* ---- the steps. sec: seconds an item. counts: these rounds count toward the Progress page (they're items the test has) ---- */
const DRILLS={
  page:{task:"TR",name:"The Page",sub:"Table Reading",ch:1,test:10.5,line:"Two numbers, one table. Find where the column and the row meet, and tap what's there.",
    steps:[{t:"The race's own card",d:"Five reads off the card from the story. No clock.",learn:true,sizes:[5],card:"rally",grid:17,lo:0},
      {t:"A small table",d:"X and Y from minus 10 to 10.",sizes:[10],sec:10.5,grid:10,lo:0,counts:true},
      {t:"The full table",d:"35 by 35, the size the test uses.",sizes:[20,10],sec:10.5,grid:17,lo:0,counts:true},
      {t:"A whole test",d:"40 reads in 7 minutes. No easy ones near the middle.",sizes:[40,20,10],sec:10.5,grid:17,lo:3,counts:true},
      {t:"Faster than the test",d:"40 in 6 minutes, all of them out near the edges.",sizes:[40,20,10],sec:9,grid:17,lo:6,counts:true}]},
  dial:{task:"IC",name:"The Dial",sub:"Instrument Comprehension",ch:2,test:12,line:"Two dials say what an airplane's doing. Find the picture that's doing the same thing.",
    steps:[null,{t:"The dial by itself",d:"Which way is it leaning, and is it climbing or diving?",stage:"A",sizes:[20,10],sec:4,banks:[0,30,45,60]},
      {t:"The picture by itself",d:"Which way is it headed, and which wing is low?",stage:"B",sizes:[12,6],sec:6,banks:[0,45,60]},
      {t:"Both, slowly",d:"Two dials and four airplanes. 15 seconds each.",stage:"C",sizes:[10],sec:15,banks:[0,30,45],pit:[0,15,20],counts:true},
      {t:"A whole test",d:"25 in 5 minutes.",stage:"C",sizes:[25,10],sec:12,banks:[0,20,30,45,60],pit:[0,10,15,20],counts:true},
      {t:"Steep ones too",d:"25 in 5 minutes. Some bank past 60, and headings come between the eight points.",stage:"C",sizes:[25,10],sec:12,banks:[0,20,30,45,60],steep:true,pit:[0,10,15,20,25],counts:true}]},
  stack:{task:"BC",name:"The Stack",sub:"Block Counting",ch:9,test:10,line:"A pile of blocks, all one size. Count the ones that touch the numbered block, face to face.",
    steps:[{t:"Tap what touches",d:"Tap every block that touches the numbered one. No clock.",learn:true,tap:true,sizes:[5],pile:1},
      {t:"A small pile",d:"One pile, ten questions, 15 seconds each.",sizes:[10],sec:15,pile:1,counts:true},
      {t:"A bigger pile",d:"One pile, ten questions, test speed.",sizes:[10],sec:10,pile:2,counts:true},
      {t:"A whole test",d:"Three piles, 30 questions, 5 minutes.",sizes:[30,10],sec:10,pile:3,counts:true}]}};
const ADVICE={swap:["You swapped X and Y","Say X first, every time. Across, then down."],sign:["You lost a minus","Say the minus out loud."],slip:["You slid one over","Put a finger on the row and leave it there."],guess:["You took one from somewhere else","Read the cell before you look at the choices."],
  heading:["The heading was wrong","Compass first. You're looking north."],flip:["It was coming at you","Its right is your left."],mirror:["The lean was wrong","The white arrow's still. Is it left or right of the black one?"],pitch:["The nose was wrong","More dark, nose down."],
  hidden:["You missed the ones you can't see","What's it sitting on? What's behind it?"],edge:["You counted an edge","A line isn't a face."],off:["You were off by a block or two","Same order every time: under, on top, sides, ends."]};
const LATE={page:"Halfway through the time you want half the reads. Look at the choices less.",dial:"Compass, lean, nose, tap. Don't check it twice.",stack:"Learn the pile on the first question."};

/* ---- the Page ---- */
function pageItem(R,o){const {grid:n,lo,val,seen}=o;for(let t=0;t<4000;t++){const sx=R()<.5?1:-1,sy=R()<.5?1:-1,x=sx*int(R,lo,n)||0,y=sy*int(R,lo,n)||0;if(Math.abs(x)===Math.abs(y)||seen.has(x+","+y))continue;
    const sg=pick(R,[[-x||0,y,"X"],[x,-y||0,"Y"]]);if(sg[0]===x&&sg[1]===y)continue;const nb=pick(R,[[x-1,y,"one column left"],[x+1,y,"one column right"],[x,y+1,"one row up"],[x,y-1,"one row down"]].filter(p=>Math.abs(p[0])<=n&&Math.abs(p[1])<=n));
    const far=[int(R,-n,n),int(R,-n,n)];if(Math.abs(far[0]-x)<=6||Math.abs(far[1]-y)<=6||far[0]===y&&far[1]===x||far[0]===-x&&far[1]===-y)continue;
    const L=[["ok",x,y],["swap",y,x],["sign",sg[0],sg[1]],["slip",nb[0],nb[1]],["guess",far[0],far[1]]].map(([k,a,b])=>({k,x:a,y:b,v:val(a,b)}));if(new Set(L.map(c=>c.v)).size<5)continue;
    seen.add(x+","+y);const w=mix(R,L.slice(1));w.splice(o.slot%5,0,L[0]);
    return {x,y,opts:w,a:w.indexOf(L[0]),why:`It's ${L[0].v}. Swap X and Y and you get ${L[1].v}. ${(sg[2]==="X"?x:y)<0?"Lose the minus":"Put a minus"} on ${sg[2]} and you get ${L[2].v}. ${nb[2][0].toUpperCase()+nb[2].slice(1)} is ${L[3].v}.`}}
  throw new Error("no item")}

/* ---- the Dial ---- */
const H8=[0,45,90,135,180,225,270,315],PT=["north","northeast","east","southeast","south","southwest","west","northwest"],rad=Math.PI/180,wrap=h=>((h%360)+360)%360;
function turn(h,p,b){const [sh,ch,sp,cp,sb,cb]=[Math.sin(h*rad),Math.cos(h*rad),Math.sin(p*rad),Math.cos(p*rad),Math.sin(b*rad),Math.cos(b*rad)],R0=[ch,-sh,0],U0=[-sh*sp,-ch*sp,cp];return [[sh*cp,ch*cp,sp],R0.map((v,i)=>v*cb-U0[i]*sb),U0.map((v,i)=>v*cb+R0[i]*sb)]}
function apartBy(a,b){const A=turn(...a),B=turn(...b);let t=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)t+=A[i][j]*B[i][j];return Math.acos(Math.max(-1,Math.min(1,(t-1)/2)))/rad}
const near8=h=>H8.reduce((m,k)=>Math.min(wrap(h-k),wrap(k-h))<Math.min(wrap(h-m),wrap(m-h))?k:m,0);
// how the pictures vote, cue by cue: a set where the odd ones out give the answer away is thrown back
function vote(L){const sc=[0,0,0,0];for(let c=0;c<3;c++){const n={};L.forEach(o=>n[o[c]]=(n[o[c]]||0)+1);const m=Math.max(...Object.values(n));L.forEach((o,i)=>{if(n[o[c]]===m&&m>1)sc[i]++})}const t=Math.max(...sc);return sc.map((v,i)=>v===t?i:-1).filter(i=>i>=0)}
function dialSet(R,k){for(let t=0;t<4000;t++){const [h,p,b]=k,h2=wrap(h+pick(R,[180,90,-90,45,-45])),b2=pick(R,[b?-b:pick(R,[45,-45]),b?0:60,b>0?b-45:b+45]),p2=pick(R,[p?-p:pick(R,[20,-20]),p?0:25]);
    const pool=[];[h,h2].forEach(H=>[p,p2].forEach(P=>[b,b2].forEach(B=>{if(!(H===h&&P===p&&B===b))pool.push([H,P,B])})));const w=mix(R,pool).slice(0,3),all=[k,...w];
    if(all.some((a,i)=>all.slice(i+1).some(c=>apartBy(a,c)<32)))continue;const one=w.filter(o=>o.filter((v,i)=>v!==k[i]).length===1);if(one.length>1||one.length&&one[0][1]!==p&&[0,180].includes(near8(h)))continue;
    const v=vote(all);if(v.includes(0)&&v.length<3)continue;return w}return null}
const sgn=(R,v)=>v?(R()<.5?v:-v):0;
function dialItem(R,s,o){const h8=()=>pick(R,H8);if(s.stage==="A"){const b=sgn(R,pick(R,s.banks)),p=pick(R,[0,0,15,20,-15,-20]);return {bank:b,pitch:p,a:[b<0?0:b>0?2:1,p>0?0:p<0?2:1]}}
  if(s.stage==="B"){const h=h8(),b=sgn(R,pick(R,s.banks));return {bank:b,pitch:0,heading:h,a:[H8.indexOf(h),b<0?0:b>0?2:1]}}
  for(let t=0;t<400;t++){const steep=s.steep&&o.i%6===4,b=sgn(R,steep?pick(R,[75,90]):pick(R,s.banks)),p=sgn(R,pick(R,s.pit)),h=s.steep&&o.i%3===1?pick(R,[30,60,120,150,210,240,300,330]):h8(),k=[h,p,b];if(o.seen.has(k+""))continue;
    const w=dialSet(R,k);if(!w)continue;o.seen.add(k+"");const L=mix(R,w);L.splice(o.slot%4,0,k);return {heading:h,pitch:p,bank:b,opts:L.map(([H,P,B])=>({heading:H,pitch:P,bank:B})),a:L.indexOf(k)}}
  throw new Error("no item")}
const leans=b=>b?`leaning ${b<0?"left":"right"}`:"wings level",noses=p=>p>0?"climbing":p<0?"diving":"nose level",way=h=>h%45?`heading ${String(h).padStart(3,"0")}`:`heading ${PT[h/45]}`;
// what a pick got wrong, first thing first: heading, then a lean on a plane that's coming at you, then the lean, then the nose
function dialMiss(it,o){if(o.heading!==it.heading)return "heading";if(o.bank!==it.bank)return it.heading>=135&&it.heading<=225?"flip":"mirror";return "pitch"}
const dialWrong=(it,o)=>[o.heading!==it.heading?"heading":"",o.bank!==it.bank?"lean":"",o.pitch!==it.pitch?"nose":""].filter(Boolean);

/* ---- the Stack ---- */
const labelsOf=p=>p.labels.split(",").map(s=>{const [n,i]=s.split(":");return {n:+n,i:+i}});
function stackItems(R,s,n,piles){const P=mix(R,piles.filter(p=>p.step===s.pile)),out=[];for(const p of P){const L=labelsOf(p),see=F().shown(p.boxes),Q=s.tap?mix(R,L.map((l,k)=>[l,k])).slice(0,n):L.map((l,k)=>[l,k]);
    Q.forEach(([l,k])=>{const T=p.touch[k],hid=T.filter(j=>!see[j]);const c=T.length;let sl=Math.min(int(R,0,4),c);out.push({pile:p,n:l.n,box:l.i,touch:T,hid,right:c,opts:[0,1,2,3,4].map(q=>c-sl+q),a:sl})});if(out.length>=n)break}return out.slice(0,n)}
const stackWhy=it=>`${it.right} in all: ${F().sides(it.pile.boxes,it.box).filter(([,L])=>L.length).map(([w,L])=>`${L.length} ${w}`).join(", ")}.`;

/* ---- rounds ---- */
function make(d,step,n,R,data){const s=DRILLS[d].steps[step];if(d==="page"){const seed=int(R,1,999999),fg=F(),val=s.card?(x,y)=>fg.cardVal(s.card,x,y,s.grid):(x,y)=>fg.scatterVal(seed,x,y,s.grid),seen=new Set(),slots=evenly(R,n,5);
    return {fig:s.card?{card:s.card,n:s.grid}:{seed,n:s.grid},items:slots.map(slot=>pageItem(R,{grid:s.grid,lo:s.lo,val,seen,slot}))}}
  if(d==="dial"){const seen=new Set(),slots=evenly(R,n,4);return {items:slots.map((slot,i)=>dialItem(R,s,{seen,slot,i}))}}
  return {items:stackItems(R,s,n,data.piles||[])}}
// one answer marked: {ok, miss}. got: an option's place, two places (the Dial's first two steps), or {tap:[boxes], unseen:n}
function mark(d,step,it,got){const s=DRILLS[d].steps[step];if(d==="page"){const k=it.opts[got].k;return {ok:k==="ok",miss:k==="ok"?null:k}}
  if(d==="dial"){if(s.stage==="C"){const ok=got===it.a;return {ok,miss:ok?null:dialMiss(it,it.opts[got])}}const x=got[0]===it.a[0],y=got[1]===it.a[1];if(x&&y)return {ok:true,miss:null};
    return {ok:false,miss:s.stage==="A"?(x?"pitch":"mirror"):x?(it.heading>=135&&it.heading<=225?"flip":"mirror"):"heading"}}
  if(s.tap){const want=it.touch.filter(j=>!it.hid.includes(j)),extra=got.tap.filter(j=>!want.includes(j)),miss=want.filter(j=>!got.tap.includes(j));const ok=!extra.length&&!miss.length&&got.unseen===it.hid.length;return {ok,miss:ok?null:extra.length?"edge":!miss.length?"hidden":"off"}}
  const g=it.opts[got];if(g===it.right)return {ok:true,miss:null};return {ok:false,miss:it.hid.length&&g===it.right-it.hid.length?"hidden":"off"}}
const secsOf=(d,step,n)=>Math.round((DRILLS[d].steps[step].sec||0)*n);
function rowOf(d,step,n,res,ms,phone,learn,at){const miss={};res.forEach(r=>{if(r.miss)miss[r.miss]=(miss[r.miss]||0)+1});return {at,d,step,n,right:res.filter(r=>r.ok).length,reached:res.length,ms,miss,...(phone?{w:"phone"}:{}),...(learn?{learn:1}:{})}}
const bestKey=r=>`${r.d}/${r.step}/${r.n}${r.w&&r.d==="page"?"/"+r.w:""}`; // a phone is slower on the table, so it keeps its own best there
const better=(a,b)=>!b||a.right>b.right||a.right===b.right&&a.ms<b.ms;
function record(rec,row){const r={upd:row.at,log:[...((rec&&rec.log)||[]),row].slice(-KEEP),best:{...((rec&&rec.best)||{})}};if(!row.learn&&better(row,r.best[bestKey(row)]))r.best[bestKey(row)]={right:row.right,ms:row.ms};return r}
const timedOf=(rec,d)=>((rec&&rec.log)||[]).filter(r=>r.d===d&&!r.learn);
const clean=r=>r.reached===r.n&&r.right/r.n>=.9;
// the step to do next: past every step whose last two rounds were both at 90 percent with nothing left over
function nextStep(rec,d){const S=DRILLS[d].steps,L=timedOf(rec,d);if(S[0]&&!((rec&&rec.log)||[]).some(r=>r.d===d))return 0;let k=S.findIndex(s=>s&&!s.learn);while(k<S.length-1){const two=L.filter(r=>r.step===k).slice(-2);if(two.length<2||!two.every(clean))break;k++}return k}
// the last 120 items of rounds that look like the test, right out of all of them: one not reached is one wrong
function recent(rec,d){let right=0,n=0;const L=timedOf(rec,d).filter(r=>DRILLS[d].steps[r.step]&&DRILLS[d].steps[r.step].counts);for(let i=L.length-1;i>=0&&n<LAST;i--){const take=Math.min(L[i].n,LAST-n);right+=L[i].right*take/L[i].n;n+=take}return {right:Math.round(right),n}}
function mastery(m,rec){Object.keys(DRILLS).forEach(d=>{const x=m[DRILLS[d].task],r=recent(rec,d);if(!x||!r.n)return;x.got+=r.right*3;x.max+=r.n*3;x.n+=r.n})}
// days since the last round of a drill, or null
const stale=(rec,d,now)=>{const L=((rec&&rec.log)||[]).filter(r=>r.d===d);return L.length?Math.floor((now-L[L.length-1].at)/864e5):null};
function worst(d,row){const L=Object.entries(row.miss).sort((a,b)=>b[1]-a[1]),late=row.n-row.reached;if(late&&(!L.length||late>=L[0][1]))return {k:"late",n:late,head:`You didn't get to ${late}`,say:LATE[d]};return L.length?{k:L[0][0],n:L[0][1],head:ADVICE[L[0][0]][0],say:ADVICE[L[0][0]][1]}:null}
W.HalcyonDrill={KEY,DRILLS,ADVICE,LATE,mulberry,make,mark,secsOf,rowOf,record,bestKey,nextStep,recent,mastery,stale,worst,pageItem,dialItem,dialMiss,apartBy,vote,stackItems,stackWhy,timedOf};
if(typeof document==="undefined")return;

/* ================= the page ================= */
const pct=r=>Math.round(r.right/r.n*100),clock=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`},per=ms=>(ms/1000).toFixed(1);
const words=["none","one","two","three","four","five"],capt=t=>t[0].toUpperCase()+t.slice(1),andList=L=>L.length>1?L.slice(0,-1).join(", ")+" and "+L[L.length-1]:L[0];
const phone=()=>matchMedia("(max-width:700px)").matches;
const day=at=>new Date(at).toLocaleDateString("en-US",{month:"short",day:"numeric"});
function draw(root,[d],env){if(!DRILLS[d])return list(root,env);setup(root,d,env)}
function list(root,env){const rec=env.get(KEY);root.innerHTML=`<div class="kicker">Practice</div><h1>Three drills, on the clock</h1><div class="story"><p>Three parts of this test aren't hard. They're fast. You get about ten seconds a question, and the only way to get quick is to do a lot of them.</p></div>
  <div class="grid2">${Object.entries(DRILLS).map(([d,D])=>card(d,D,rec)).join("")}</div>${P.decks?P.decks(env):""}`}
function card(d,D,rec){const L=timedOf(rec,d),l=L[L.length-1];return `<div class="card xpcard"><h3>${D.name}</h3><p class="prog">${D.sub}</p><p>${D.line}</p><p class="prog">${l?`Last round: ${l.right} of ${l.n}, ${day(l.at)}.`:"You haven't tried this one yet."}</p><button class="btn" type="button" data-xp="drill/${d}">Open ${D.name.replace("The","the")}</button></div>`}

function setup(root,d,env,at){const D=DRILLS[d],rec=env.get(KEY),up=nextStep(rec,d);let step=at===undefined?up:at,size=0;
  const paint=focus=>{const s=D.steps[step];root.innerHTML=`<div class="kicker"><button class="linkbtn" type="button" data-xp="drill">All three drills</button> › ${D.sub}</div><h1>${D.name}</h1><div class="story"><p>${D.line}</p></div>
    <fieldset class="dsteps"><legend>Pick a step</legend>${D.steps.map((x,k)=>{if(!x)return "";const b=((rec&&rec.best)||{})[bestKey({d,step:k,n:x.sizes[0],w:phone()?"phone":""})];
      return `<label class="dstep"><input type="radio" name="dstep" value="${k}" ${k===step?"checked":""}><span><b>${k}. ${x.t}</b>${k===up?` <span class="pill">Do this one next</span>`:""}<span class="prog">${x.d}${b?` Best so far: ${b.right} of ${x.sizes[0]}.`:""}</span></span></label>`}).join("")}</fieldset>
    ${s.sizes.length>1?`<fieldset class="dsizes"><legend>How many?</legend>${s.sizes.map((n,k)=>`<label class="chk"><input type="radio" name="dsize" value="${k}" ${k===size?"checked":""}> ${n} in ${clock(secsOf(d,step,n)*1000)}</label>`).join("")}</fieldset>`:""}
    <div class="bar">${s.learn?"":`<button class="btn" type="button" id="dtimed">Start the clock: ${s.sizes[size]} in ${clock(secsOf(d,step,s.sizes[size])*1000)}</button>`}<button class="btn${s.learn?"":" ghost"}" type="button" id="dlearn">${s.learn?`Start, ${s.sizes[0]} with no clock`:"Learn it, no clock"}</button></div>
    ${d==="page"?`<p class="prog dphone">This is slower on a phone than on the test. Use a bigger screen for your timed rounds. Your phone rounds keep their own best.</p>`:""}
    <p class="prog">Timed rounds need to be seen. If you use a screen reader, use Learn: every picture's described, and nothing's scored. On a keyboard, the numbers from 1 up answer.</p>`;
    root.querySelectorAll("[name=dstep]").forEach(r=>r.onchange=()=>{step=+r.value;size=0;paint("dstep")});root.querySelectorAll("[name=dsize]").forEach(r=>r.onchange=()=>{size=+r.value;paint("dsize")});
    const go=learn=>()=>round(root,d,step,s.sizes[size],learn,env);if(root.querySelector("#dtimed"))root.querySelector("#dtimed").onclick=go(false);root.querySelector("#dlearn").onclick=go(true);
    if(focus)root.querySelector(`[name=${focus}]:checked`).focus()};paint()}

/* one round. The frame stays put and only the parts that change are redrawn, so the table keeps its place and a focused button stays focused */
function round(root,d,step,n,learn,env){const D=DRILLS[d],s=D.steps[step],data=(W.HALCYON_DATA||{})[env.course.id]||{},R=mulberry((Date.now()^(Math.random()*2**31))|0),set=make(d,step,n,R,data),N=set.items.length,limit=learn?0:secsOf(d,step,N)*1000,res=[],gots=[];let i=0,t0=0,tick=null,over=false,halt=0,half=[],tap=[],unseen=0;
  root.innerHTML=`<div class="drun drun-${d}" aria-live="off"><div class="dhead"><button class="btn ghost small" type="button" id="dstop">Stop</button><span class="dcount"></span><span class="dclock" role="timer" aria-label="Time left">${learn?"":clock(limit)}</span></div><div class="dfig"></div><div class="dask"><p class="dq" id="dq"></p><div class="dans" role="group" aria-labelledby="dq"></div><div class="dfix"></div></div><p class="sr" role="status" id="dsay"></p></div>`;
  const $=q=>root.querySelector(q),run=$(".drun"),live=()=>run.isConnected,figEl=$(".dfig"),ans=$(".dans"),fix=$(".dfix");document.body.classList.add("indrill");
  const off=()=>{over=true;clearInterval(tick);removeEventListener("keydown",key);document.body.classList.remove("indrill")};
  $("#dstop").onclick=()=>{off();setup(root,d,env,step);env.top()};
  const say=t=>{$("#dsay").textContent=t},isDone=()=>run.classList.contains("done");
  const btns=(L,cls,label)=>{const f=document.activeElement,k=f&&ans.contains(f)?[...ans.querySelectorAll("button")].indexOf(f):-1;ans.className="dans "+cls;ans.innerHTML=L.map((h,q)=>`<button type="button" class="dbtn" data-k="${q}"${label?` aria-label="${env.esc(label(q))}"`:""}>${h}</button>`).join("");if(k>=0){const b=ans.querySelectorAll("button")[Math.min(k,L.length-1)];if(b)b.focus({preventScroll:true})}};
  function show(){const it=set.items[i];half=[];fix.innerHTML="";run.classList.remove("done");$(".dcount").textContent=`${i+1} of ${N}`;halt=Date.now()+(i?140:0);
    if(d==="page"){if(!figEl.firstChild||learn){figEl.innerHTML=env.pic(prop("scatter",set.fig));env.mount(figEl)}else{const g=figEl.querySelector(".sct");if(g){delete g.dataset.on;env.mount(figEl)}} // each read starts from the middle
      $("#dq").innerHTML=`<span class="dxy">X = ${it.x}, Y = ${it.y}</span>`;btns(it.opts.map(o=>o.v),"d5");say(`${i+1} of ${N}. X ${it.x}, Y ${it.y}.`)}
    else if(d==="dial"&&s.stage==="C"){figEl.innerHTML=env.pic(prop("dials",{look:"official",bank:it.bank,pitch:it.pitch,heading:it.heading}));$("#dq").textContent="Which airplane matches?";btns(it.opts.map((o,q)=>`<span class="k">${q+1}</span>${env.pic(prop("plane",o))}`),"dpics4",q=>`${q+1}. ${F().say({type:"chart",kind:"plane",...it.opts[q]})}`);say(`${i+1} of ${N}. ${F().say({type:"chart",kind:"dials",bank:it.bank,pitch:it.pitch,heading:it.heading})}`)}
    else if(d==="dial")dialTwo(it);else stack(it)}
  function dialTwo(it){const A=s.stage==="A",k=half.length;if(!k)figEl.innerHTML=A?env.pic(prop("dials",{look:"official",show:"attitude",bank:it.bank,pitch:it.pitch})):env.pic(prop("plane",{heading:it.heading,bank:it.bank,pitch:0}));
    const q=A?["Which way is it leaning?","Climb, level or dive?"][k]:["Which way is it headed?","Which wing is low?"][k],L=k===0&&!A?PT.map(capt):k===0?["Left","Level","Right"]:A?["Climb","Level","Dive"]:["Left wing","Neither","Right wing"];
    $("#dq").textContent=q;btns(L,k===0&&!A?"drose":"d3");say(`${k?"":`${i+1} of ${N}. ${F().say(A?{type:"chart",kind:"dials",look:"official",show:"attitude",bank:it.bank,pitch:it.pitch}:{type:"chart",kind:"plane",heading:it.heading,bank:it.bank,pitch:0})} `}${q}`)}
  const stackFig=(it,o={})=>env.pic(prop("blocks",{boxes:it.pile.boxes,labels:s.tap&&!o.apart?`${it.n}:${it.box}`:it.pile.labels,...o}));
  function stack(it){if(s.tap)return tapItem(it);if(!i||set.items[i-1].pile!==it.pile||learn)figEl.innerHTML=stackFig(it);$("#dq").innerHTML=`How many blocks does <b>block ${it.n}</b> touch?`;btns(it.opts,"d5");say(`${i+1} of ${N}. Block ${it.n}.`)}
  function tapItem(it){tap=[];unseen=0;$("#dq").innerHTML=`Tap every block that touches <b>block ${it.n}</b>.`;const boxes=F().parseBoxes(it.pile.boxes);
    const paint=f=>{figEl.innerHTML=stackFig(it,{hit:1,mark:tap.join(",")});const had=new Set();[...figEl.querySelectorAll("polygon[data-b]")].forEach(p=>{const b=+p.dataset.b;p.onclick=()=>flip(b);if(had.has(b)||b===it.box)return;had.add(b);p.setAttribute("tabindex","0");p.setAttribute("role","checkbox");p.setAttribute("aria-checked",String(tap.includes(b)));p.setAttribute("aria-label",`Block ${b+1} in the pile, layer ${boxes[b].z+1}, ${boxes[b].h>1?"standing":"lying"}`);p.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();flip(b)}}});
      figEl.querySelector("svg").setAttribute("role","group");if(f!==undefined){const p=figEl.querySelector(`polygon[data-b="${f}"][tabindex]`);if(p)p.focus({preventScroll:true})}};
    const flip=b=>{if(b===it.box||isDone())return;tap=tap.includes(b)?tap.filter(x=>x!==b):[...tap,b];paint(b);say(`${tap.length} picked.`)};
    ans.className="dans dtap";ans.innerHTML=`<div class="dstepper"><span>And</span> <button type="button" class="dbtn" id="dless" aria-label="One fewer I can't see">−</button><b id="dun" aria-live="polite">0</b><button type="button" class="dbtn" id="dmore" aria-label="One more I can't see">+</button> <span>I can't see</span></div><button type="button" class="btn" id="ddone">Done</button>`;
    const put=v=>{unseen=Math.max(0,Math.min(9,v));$("#dun").textContent=unseen};$("#dless").onclick=()=>put(unseen-1);$("#dmore").onclick=()=>put(unseen+1);$("#ddone").onclick=()=>answer({tap:tap.slice(),unseen});paint();say(`${i+1} of ${N}. Block ${it.n}.`)}
  function choose(k){const it=set.items[i];if(over||!t0||Date.now()<halt||isDone()||s.tap)return;if(k>=ans.querySelectorAll(".dbtn").length)return;
    if(d==="dial"&&s.stage!=="C"){half.push(k);if(half.length<2){halt=Date.now()+140;return dialTwo(it)}return answer(half.slice())}answer(k)}
  function answer(got){if(over||isDone())return;const it=set.items[i],m=mark(d,step,it,got);res.push(m);gots.push(got);if(learn)return teach(it,got,m);i++;if(i>=N)return finish();show()}
  function teach(it,got,m){const L=ans.querySelectorAll(".dbtn"),light=()=>L.forEach((b,k)=>{b.classList.toggle("dok",k===it.a);b.classList.toggle("dno",k===got&&!m.ok)});run.classList.add("done");let h=`<b>${m.ok?"Right.":ADVICE[m.miss][0]+"."}</b> `;
    if(d==="page"){const o=it.opts[got];figEl.innerHTML=env.pic(prop("scatter",{...set.fig,at:`${it.x},${it.y}`,alt:m.ok?"":`${o.x},${o.y}`}));env.mount(figEl);light();h+=it.why}
    else if(d==="dial"&&s.stage==="C"){h+=`<span class="dcues"><span><b>1. Compass.</b> ${capt(way(it.heading))}.</span> <span><b>2. Arrows.</b> ${capt(leans(it.bank))}${it.bank?`, ${Math.abs(it.bank)} degrees`:""}.</span> <span><b>3. Horizon.</b> ${capt(noses(it.pitch))}.</span></span>`;light();L.forEach((b,k)=>{if(k!==it.a){b.classList.add("dx");b.insertAdjacentHTML("beforeend",`<span class="dwhy">Wrong ${andList(dialWrong(it,it.opts[k]))}</span>`)}})}
    else if(d==="dial")h+=saidTwo(s,it);
    else{figEl.innerHTML=stackFig(it,{apart:String(it.box),mark:it.touch.join(",")});h+="It touches "+stackWhy(it)+(it.hid.length?` You can't see ${words[it.hid.length]||it.hid.length} of them in the pile.`:"");if(!s.tap)light()}
    if(!m.ok)h+=` <span class="dadv">${ADVICE[m.miss][1]}</span>`;ans.querySelectorAll("button").forEach(b=>b.disabled=true);fix.innerHTML=`<div class="${m.ok?"dgood":"dbad"}"><p>${h}</p><button class="btn" type="button" id="dnext">${i+1<N?"Next":"See how you did"}</button></div>`;say(fix.querySelector("p").textContent);$("#dnext").onclick=()=>{i++;if(i>=N)return finish();show();const b=ans.querySelector("button");if(b)b.focus({preventScroll:true})};$("#dnext").focus({preventScroll:true});fix.scrollIntoView({block:"nearest"});const g=figEl.querySelector(".sct");if(g){delete g.dataset.on;env.mount(figEl)}} // the note took room from the table: put the cell back in the middle
  function key(e){if(!live())return off();if(e.metaKey||e.ctrlKey||e.altKey)return;const k=+e.key;if(k>=1&&k<=8&&!(e.target&&/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))){e.preventDefault();choose(k-1)}}
  ans.addEventListener("click",e=>{const b=e.target.closest(".dbtn");if(b&&b.dataset.k!==undefined)choose(+b.dataset.k)});addEventListener("keydown",key);
  function finish(){if(over)return;const now=Date.now(),ms=learn?now-t0:Math.min(limit,now-t0);off();const row=rowOf(d,step,N,res,ms,phone(),learn,now),before=env.get(KEY),was=before&&before.best&&before.best[bestKey(row)];env.put(KEY,record(before,row));results(root,d,step,set,res,gots,row,was,env);env.top()}
  const begin=()=>{if(over||!live())return off();t0=Date.now();show();if(learn)return;tick=setInterval(()=>{if(!live())return off();const left=limit-(Date.now()-t0),c=$(".dclock");c.textContent=clock(left);c.classList.toggle("last",left<=20000);if(left<=0)finish()},200)};
  if(learn)return begin();let c=3;figEl.innerHTML=`<p class="dready" id="dready">${c}</p>`;$("#dq").textContent=`${N} to do. Tap one and you're on to the next.`;say("Starting in three seconds.");
  const cd=setInterval(()=>{if(over||!live()){clearInterval(cd);return off()}c--;if(c>0){$("#dready").textContent=c;return}clearInterval(cd);figEl.innerHTML="";begin()},1000);env.top()}

const saidTwo=(s,it)=>s.stage==="A"?`It's ${leans(it.bank)}, ${noses(it.pitch)}.`:`It's ${way(it.heading)}, ${it.bank?`with its ${it.bank<0?"left":"right"} wing low`:"wings level"}.`;
function results(root,d,step,set,res,gots,row,was,env){const D=DRILLS[d],s=D.steps[step],w=worst(d,row),late=row.n-row.reached,miss=set.items.map((it,k)=>[it,k]).filter(([,k])=>res[k]&&!res[k].ok),rec=env.get(KEY),up=nextStep(rec,d),nb=!row.learn&&better(row,was);
  root.innerHTML=`<div class="kicker"><button class="linkbtn" type="button" data-xp="drill">All three drills</button> › ${D.name}, step ${step}${row.learn?", no clock":""}</div><h1>${row.right} of ${row.n}</h1>
    <div class="end-grid dres"><div class="card"><h3>Not reached</h3><div class="big">${late}</div></div><div class="card"><h3>Seconds each</h3><div class="big">${per(row.ms/Math.max(1,row.reached))}</div><p class="prog">${D.test} on the test</p></div><div class="card"><h3>Best here</h3><div class="big">${row.learn?"·":nb?row.right:was.right}</div><p class="prog">${row.learn?"Learn rounds don't count":nb?(was?(was.right<row.right?`Up from ${was.right}`:"Same score, faster"):"Your first at this size"):`of ${row.n}`}</p></div></div>
    ${w?`<div class="callout"><p><b>${w.head}${w.k==="late"?"":w.n>1?`, ${w.n} times`:""}.</b> ${w.say}</p></div>`:`<div class="callout"><p><b>Not one wrong.</b> Do it again tomorrow.</p></div>`}
    ${Object.keys(row.miss).length>1?`<h2>What went wrong</h2><ul class="story listin">${Object.entries(row.miss).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<li>${ADVICE[k][0]}: ${n}</li>`).join("")}</ul>`:""}
    <div class="bar"><button class="btn" type="button" id="dagain">Go again</button>${!row.learn&&up>step?`<button class="btn ghost" type="button" id="dup">Try step ${up}</button>`:""}<button class="btn ghost" type="button" id="dback">Change the step</button></div>
    ${miss.length?`<h2>${miss.length>1?`The ${miss.length} you missed`:"The one you missed"}</h2>${miss.map(([it,k],q)=>`<details class="dmiss" data-k="${k}" ${q?"":"open"}><summary>${k+1}. ${d==="page"?`X = ${it.x}, Y = ${it.y}`:d==="stack"?`Block ${it.n}`:s.stage==="B"?"An airplane":"The dials"}</summary><div class="dmissb"></div></details>`).join("")}`:""}`;
  root.querySelectorAll(".dmiss").forEach(el=>{const fill=()=>{const b=el.querySelector(".dmissb");if(!el.open||b.firstChild)return;const k=+el.dataset.k;b.innerHTML=missHTML(d,s,set,set.items[k],gots[k],res[k],env);env.mount(b)};el.addEventListener("toggle",fill);fill()});
  root.querySelector("#dagain").onclick=()=>round(root,d,step,row.n,!!row.learn,env);root.querySelector("#dback").onclick=()=>{setup(root,d,env,step);env.top()};if(root.querySelector("#dup"))root.querySelector("#dup").onclick=()=>round(root,d,up,D.steps[up].sizes[0],false,env);const h=root.querySelector("h1");h.tabIndex=-1;h.focus({preventScroll:true})}
function missHTML(d,s,set,it,got,m,env){const adv=`<p class="dadv">${ADVICE[m.miss][1]}</p>`;if(d==="page"){const o=it.opts[got];return `<p>You tapped ${o.v}. ${it.why}</p>${adv}${env.pic(prop("scatter",{...set.fig,at:`${it.x},${it.y}`,alt:`${o.x},${o.y}`}))}`}
  if(d==="dial"){if(s.stage==="C"){const o=it.opts[got];return `<div class="dmdial">${env.pic(prop("dials",{look:"official",bank:it.bank,pitch:it.pitch,heading:it.heading}))}</div><p>${capt(way(it.heading))}, ${leans(it.bank)}${it.bank?` ${Math.abs(it.bank)} degrees`:""}, ${noses(it.pitch)}. Your pick had the wrong ${andList(dialWrong(it,o))}.</p>${adv}<div class="dpair"><figure>${env.pic(prop("plane",it.opts[it.a]))}<figcaption>The match</figcaption></figure><figure>${env.pic(prop("plane",o))}<figcaption>Your pick</figcaption></figure></div>`}
    return `<div class="dmdial">${env.pic(s.stage==="A"?prop("dials",{look:"official",show:"attitude",bank:it.bank,pitch:it.pitch}):prop("plane",{heading:it.heading,bank:it.bank,pitch:0}))}</div><p>${saidTwo(s,it)}</p>${adv}`}
  return `<p>${s.tap?"":`You said ${it.opts[got]}. `}It touches ${stackWhy(it)}${it.hid.length?` You can't see ${words[it.hid.length]||it.hid.length} of them.`:""}</p>${adv}<div class="dpair dpile"><figure>${env.pic(prop("blocks",{boxes:it.pile.boxes,labels:it.pile.labels,mark:it.touch.join(",")}))}<figcaption>The pile</figcaption></figure><figure>${env.pic(prop("blocks",{boxes:it.pile.boxes,labels:it.pile.labels,apart:String(it.box)}))}<figcaption>Pulled apart</figcaption></figure></div>`}

/* the Speed card on the Progress page */
function spark(L){const P=L.slice(-10).map(pct);if(P.length<2)return "";const X=i=>4+i*(112/(P.length-1)),Y=v=>36-v/100*32;return `<svg class="dspark" viewBox="0 0 120 40" role="img" aria-label="Your last ${P.length} rounds: ${P.map(v=>v+" percent").join(", ")}"><polyline points="${P.map((v,i)=>X(i).toFixed(1)+","+Y(v).toFixed(1)).join(" ")}"/><circle cx="${X(P.length-1).toFixed(1)}" cy="${Y(P[P.length-1]).toFixed(1)}" r="3.5"/></svg>`}
function speedCard(env){const rec=env.get(KEY);return `<h2>Speed</h2><div class="card dspeed">${Object.entries(DRILLS).map(([d,D])=>{const L=timedOf(rec,d),l=L[L.length-1],C=L.filter(r=>D.steps[r.step]&&D.steps[r.step].counts),b=C.reduce((m,r)=>!m||pct(r)>pct(m)||pct(r)===pct(m)&&r.n>m.n?r:m,null),old=stale(rec,d,Date.now());
  return `<div class="dsrow"><div><b>${D.name}</b> <span class="prog">${D.sub}</span></div>${l?`<div class="dsn"><span>Last: <b>${l.right} of ${l.n}</b></span>${b?`<span>Best: <b>${b.right} of ${b.n}</b></span>`:""}<span><b>${per(l.ms/Math.max(1,l.reached))}</b> seconds each${D.steps[l.step].counts?`, ${D.test} on the test`:""}</span></div>${spark(L)}`:`<p class="prog dsn">No timed rounds yet.</p>`}${l&&old>=7?`<p class="prog dsold">It's been ${old} days.</p>`:""}<button class="btn small${l&&old<7?" ghost":""}" type="button" data-xp="drill/${d}" aria-label="${l?"Practice":"Start"} ${D.name}">${l?"Practice":"Start"}</button></div>`}).join("")}</div>`}

const PAGES=W.HALCYON_PAGES=W.HALCYON_PAGES||{},P=PAGES.rally=PAGES.rally||{pages:{}};P.pages.drill={draw,wide:true};
P.mastery=(m,env)=>mastery(m,env.get(KEY));P.progress=env=>speedCard(env);
P.drillCard=(d,env)=>card(d,DRILLS[d],env.get(KEY));
})(typeof window!=="undefined"?window:globalThis);
