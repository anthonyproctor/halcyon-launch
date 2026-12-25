/* Exam question types beyond one right answer (2026-12-21), after the item types in PMI's August 2026 PMP outline. An item with no kind is
   the single answer question it always was, and nothing here touches it. An item with a kind keeps q, why, task, domain and approach, plus:
   kind:"multi"  choose:2, opts:[...], a:[1,3]            pick exactly choose options
   kind:"match"  left:[...], right:[...], a:[2,0,1]       a[i] is the right entry for left i; spare right entries are fine; reuse:true lets one entry serve twice
   kind:"point"  chart:`<prop type="chart" kind="..." say="the chart in words"></prop>`, spots:[{x,y,say}], a:2
                 x and y are percent of the drawing from its top left; say names the place and never judges it
   kind:"pull"   line:`The project is {1} budget and {2} schedule.`, blanks:[{opts:[...],a:0},...]    a native select in each blank
   rate:true on a match (2026-12-24, Situational Judgment): left is the actions, right is one scale in order, and reuse is on. It shows as a row of the
                 scale's words under each action, always in the written order, and it's the one type with partial credit: 2 points for the key's rating, 1 for
                 one step away, 0 otherwise (points and credit below; right still means every rating matches)
   Scoring is all or nothing for the rest. A saved answer is a sorted array of picks (multi), an array with -1 for a gap (match, pull) or a number (point);
   -1 alone means untouched, the same as a blank single answer. Pure strings and rules plus one wire() for the page, so engine.js, the checkers
   in tools/ and the node tests all read an item the same way. docs/QUESTION_TYPES.md has an example of each and how it reads aloud. */
(function(W){
const KINDS=["multi","match","point","pull"],LET="ABCDEFGH",NUM=["zero","one","two","three","four","five","six"];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plain=s=>String(s??"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
const int=(v,n)=>Number.isInteger(v)&&v>=0&&v<n,stop=s=>/[.?!]$/.test(s)?s:s+".";
const kind=q=>q&&KINDS.includes(q.kind)?q.kind:"";
const slots=q=>q.kind==="match"?q.left.map(()=>q.right.length):q.blanks.map(b=>b.opts.length); // match and pull: how many choices each gap has

/* ---- answers ---- */
// whether a saved answer has the shape this item needs. A bank can change under a saved attempt, so a pick that no longer fits counts as blank
function fits(q,v){const k=kind(q);if(!k)return typeof v==="number";if(k==="point")return int(v,q.spots.length);if(!Array.isArray(v))return false;
  if(k==="multi")return v.length>0&&v.length<=q.choose&&new Set(v).size===v.length&&v.every(i=>int(i,q.opts.length));
  const S=slots(q);return v.length===S.length&&v.every((i,s)=>i===-1||int(i,S[s]))}
function done(q,v){const k=kind(q);if(!k)return typeof v==="number"&&v>=0;return fits(q,v)&&(k==="multi"?v.length===q.choose:k==="point"||!v.includes(-1))}
const keyOf=q=>q.kind==="pull"?q.blanks.map(b=>b.a):q.a;
function right(q,v){const k=kind(q);if(!k)return v===q.a;if(!done(q,v))return false;if(k==="point")return v===q.a;const K=keyOf(q);return k==="multi"?v.every(i=>K.includes(i)):v.every((x,i)=>x===K[i])}
const rate=q=>!!q&&q.kind==="match"&&q.rate===true;
const ratePt=(q,v,i)=>{const x=Array.isArray(v)?v[i]:-1;return x===undefined||x<0?0:Math.max(0,2-Math.abs(x-q.a[i]))};
// [points, out of]: ten or so for a rating item, one for everything else. credit is the same thing from 0 to 1, so totals can add any mix of items
function points(q,v){return rate(q)?[fits(q,v)?q.a.reduce((s,_,i)=>s+ratePt(q,v,i),0):0,2*q.left.length]:[right(q,v)?1:0,1]}
const credit=(q,v)=>{const [g,n]=points(q,v);return g/n};
// a saved {id:answer} map without the answers that don't fit their item; single answers are left alone unless the item used to be another kind
function prune(ans,byId){return Object.fromEntries(Object.entries(ans||{}).filter(([id,v])=>{const q=byId[id];return !q||fits(q,v)}))}

/* ---- display order: seeded by the item's own key, so a reload, the results and the narration agree ---- */
const perm=(key,n,fixed)=>fixed||!W.HalcyonOrder?[...Array(n).keys()]:W.HalcyonOrder.perm(key,n);
function lay(q,key){return q.kind==="multi"?perm(key,q.opts.length,q.fixedOrder):q.kind==="match"?perm(key,q.right.length,q.fixedOrder||rate(q)):q.kind==="pull"?q.blanks.map((b,i)=>perm(key+"."+i,b.opts.length,b.fixedOrder||q.fixedOrder)):[]}

/* ---- words ---- */
function ask(q){const k=kind(q);if(!k)return "";if(k==="multi")return `Choose ${NUM[q.choose]}.`;if(k==="point")return "Pick one spot on the chart.";
  if(k==="pull")return q.blanks.length>1?"Choose a term for each blank.":"Choose the term that fits the blank.";
  if(rate(q))return "Rate every action. You can use the same rating more than once.";
  return "Give each numbered item a letter. "+(q.reuse?"You can use a letter more than once.":q.right.length>q.left.length?"Use a letter once at most. Not every letter is used.":"Each letter is used once.")}
const askHTML=q=>kind(q)?` <span class="qdo">${ask(q)}</span>`:"";
function status(q,v){const k=kind(q),n=Array.isArray(v)?v.filter(x=>x>=0).length:0;
  if(k==="multi")return `${n} of ${q.choose} picked.`;if(k==="point")return v>=0?`Spot ${LET[v]} picked.`:"No spot picked yet.";
  if(k==="pull")return `${n} of ${q.blanks.length} filled.`;return `${n} of ${q.left.length} ${rate(q)?"rated":"matched"}.`}
const need=q=>rate(q)?"Rate every action, then check.":({multi:`Pick ${NUM[q.choose]} answers, then check.`,match:"Give every item a letter, then check.",point:"Pick a spot, then check.",pull:"Fill every blank, then check."}[q.kind]);
const attrs=p=>{const a={},m=/^<prop\s+((?:[^>"]|"[^"]*")*)>/.exec(p||"");if(m)m[1].replace(/([\w-]+)="([^"]*)"/g,(_,k,v)=>a[k]=v);return a};
// the line with something in each blank: fn(i) gives the words or the control for blank i
const fill=(q,fn)=>String(q.line).split(/(\{\d+\})/).map(t=>{const m=/^\{(\d+)\}$/.exec(t);return m?fn(m[1]-1):t}).join("");
// every piece of text an item shows, for the checkers' prose rules
function texts(q){const k=kind(q);if(!k)return [q.q,...(q.opts||[]),q.why];return [q.q,...(k==="multi"?q.opts:k==="match"?[...q.left,...q.right]:k==="point"?[q.chart,...q.spots.map(s=>s.say)]:[q.line,...q.blanks.flatMap(b=>b.opts)]),q.why]}
// the right answer in words (coverage tools, narration)
function keyText(q){const k=kind(q);if(!k)return (q.opts||[])[q.a];return k==="multi"?q.a.map(i=>q.opts[i]).join("; "):k==="match"?q.left.map((l,i)=>`${l}: ${q.right[q.a[i]]}`).join("; "):k==="point"?q.spots[q.a].say:fill(q,i=>q.blanks[i].opts[q.blanks[i].a])}
/* how a listener hears an item: say() asks it and sayKey() answers it, as short lines with a pause after each. Letters follow the screen's order. */
function say(q,key){const k=kind(q),T=[stop(plain(q.q)),ask(q)],L=lay(q,key);if(!k)return [];
  if(k==="multi")L.forEach((oi,p)=>T.push(`${LET[p]}. ${stop(plain(q.opts[oi]))}`));
  if(rate(q)){T.push("The actions.");q.left.forEach((l,i)=>T.push(`${i+1}. ${stop(plain(l))}`));T.push(`The ratings: ${q.right.map(plain).join(", ")}.`)}
  else if(k==="match"){T.push("The items.");q.left.forEach((l,i)=>T.push(`${i+1}. ${stop(plain(l))}`));T.push("The letters.");L.forEach((ri,p)=>T.push(`${LET[p]}. ${stop(plain(q.right[ri]))}`))}
  if(k==="point"){T.push(`The chart. ${stop(plain(attrs(q.chart).say))}`);q.spots.forEach((s,i)=>T.push(`Spot ${LET[i]}. ${stop(plain(s.say))}`))}
  if(k==="pull"){const one=q.blanks.length===1;T.push(stop(plain(fill(q,i=>one?"blank":`blank ${NUM[i+1]}`))));q.blanks.forEach((b,i)=>{const o=L[i].map(j=>plain(b.opts[j]));T.push(`${one?"The choices":`For blank ${NUM[i+1]}`}: ${o.slice(0,-1).join(", ")}${o.length>2?",":""} or ${o[o.length-1]}.`)})}
  return T}
function sayKey(q,key){const k=kind(q),L=lay(q,key),at=i=>LET[L.indexOf(i)];
  if(k==="multi")return [`The answers are ${q.a.map(at).sort().join(" and ").replace(/ and (?=.* and )/g,", ")}.`,...L.filter(i=>q.a.includes(i)).map(i=>`${at(i)}. ${stop(plain(q.opts[i]))}`)];
  if(rate(q))return q.left.map((l,i)=>`${i+1}. ${stop(plain(l))} ${stop(plain(q.right[q.a[i]]))}`);
  if(k==="match")return q.left.map((l,i)=>`${i+1} goes with ${at(q.a[i])}. ${stop(plain(l))} ${stop(plain(q.right[q.a[i]]))}`);
  if(k==="point")return [`The answer is spot ${LET[q.a]}. ${stop(plain(q.spots[q.a].say))}`];
  return k==="pull"?[`The full line. ${stop(plain(keyText(q)))}`]:[]}

/* ---- markup. o: {name, key, val, show, draw}. name makes the inputs' names and ids, key seeds the order, show is the marked, read only
   form (after a check, in results and reviews), and draw turns a <prop> into markup (engine.js propHTML0) ---- */
const low=t=>plain(t).toLowerCase();
function html(q,o){const k=kind(q),v=fits(q,o.val)?o.val:-1,L=lay(q,o.key),nm=esc(o.name),S=!!o.show;
  const box=(cls,inner)=>`<div class="qk ${cls}${S?" shown":""}" data-qk="${k}" data-done="${done(q,v)?1:0}">${inner}${S?"":`<p class="qst" role="status">${status(q,v)}</p>`}</div>`;
  const tag=(ok,t)=>`<span class="qtag ${ok?"ok":"no"}">${t}</span>`,missed=`<span class="qtag ok">Right, and you missed it</span>`;
  if(k==="multi"){const P=Array.isArray(v)?v:[];return box("qmulti",L.map((oi,p)=>{const on=P.includes(oi),ok=q.a.includes(oi),t=`<span class="k">${LET[p]}</span>`;
      return S?`<div class="qopt ${on?(ok?"qright":"qwrong"):ok?"qmissed":""}${on?" on":""}">${t}<span>${q.opts[oi]}${on?tag(ok,ok?"Your pick, right":"Your pick, wrong"):ok?missed:""}</span></div>`
        :`<label class="qopt"><input type="checkbox" name="${nm}-m" value="${oi}" ${on?"checked":""}>${t}<span>${q.opts[oi]}</span></label>`}).join(""))}
  if(rate(q))return box("qrate",q.left.map((l,i)=>{const x=Array.isArray(v)?v[i]:-1,a=q.a[i],p=ratePt(q,v,i),head=`<p class="mleft" id="${nm}-l${i}"><span class="k">${i+1}</span><span>${l}</span></p>`;
    if(!S)return `<div class="mrow" role="radiogroup" aria-labelledby="${nm}-l${i}">${head}<div class="rscale">${q.right.map((t,ri)=>`<label class="rcell"><input type="radio" name="${nm}-r${i}" value="${ri}" ${x===ri?"checked":""}><span>${t}</span></label>`).join("")}</div></div>`;
    return `<div class="mrow rgot${p}">${head}<div class="rscale" aria-hidden="true">${q.right.map((t,ri)=>`<span class="rcell${ri===a?" rkey":""}${ri===x?" rme":""}"><span>${t}</span></span>`).join("")}</div>
      <p class="mgot">${x<0?"You left this one blank.":x===a?`Same as ours: ${low(q.right[a])}.`:`You said ${low(q.right[x])}. We'd say ${low(q.right[a])}.`}${x<0?` We'd say ${low(q.right[a])}.`:""} <span class="qtag ${p?"ok":"no"}">${p} of 2</span></p></div>`}).join("")
    +(S?`<p class="rkeyline" aria-hidden="true"><span class="rcell rme"><span>You</span></span> <span class="rcell rkey"><span>Us</span></span></p>`:""));
  if(k==="match"){const at=ri=>L.indexOf(ri),got=ri=>ri>=0?`${LET[at(ri)]}. ${q.right[ri]}`:"";
    return box("qmatch",`<ul class="mkey" aria-label="The letters">${L.map((ri,p)=>`<li><span class="k">${LET[p]}</span><span>${q.right[ri]}</span></li>`).join("")}</ul>`+q.left.map((l,i)=>{const x=Array.isArray(v)?v[i]:-1,ok=x===q.a[i],head=`<p class="mleft" id="${nm}-l${i}"><span class="k">${i+1}</span><span>${l}</span></p>`;
      return S?`<div class="mrow ${ok?"qright":"qwrong"}">${head}<p class="mgot">${x>=0?got(x):"No match picked"}${tag(ok,ok?"Right":"Wrong")}</p>${ok?"":`<p class="mgot mans">Right match: ${got(q.a[i])}</p>`}</div>`
        :`<div class="mrow" role="radiogroup" aria-labelledby="${nm}-l${i}">${head}<div class="mlets">${L.map((ri,p)=>`<label class="mlet"><input type="radio" name="${nm}-r${i}" value="${ri}" aria-label="${LET[p]}. ${esc(plain(q.right[ri]))}" ${x===ri?"checked":""}><span aria-hidden="true">${LET[p]}</span></label>`).join("")}</div><p class="mgot" data-row="${i}">${got(x)}</p></div>`}).join(""))}
  if(k==="point"){let read="";const spot=(s,i)=>{const on=v===i,ok=i===q.a,at=`style="left:${+s.x}%;top:${+s.y}%"`;
      return S?`<span class="qspot ${ok?"qright":on?"qwrong":""}${on?" on":""}" ${at} aria-hidden="true"><span>${LET[i]}</span></span>`:`<label class="qspot" ${at}><input type="radio" name="${nm}-p" value="${i}" aria-label="Spot ${LET[i]}. ${esc(plain(s.say))}" ${on?"checked":""}><span aria-hidden="true">${LET[i]}</span></label>`};
    const pic=o.draw(q.chart).replace(/<svg[\s\S]*?<\/svg>/,m=>{read=(/aria-label="([^"]*)"/.exec(m)||[])[1]||"";return `<div class="qspots">${m}${q.spots.map(spot).join("")}</div>`});
    const list=`<ul class="spotlist">${q.spots.map((s,i)=>{const on=v===i,ok=i===q.a;return `<li><b>Spot ${LET[i]}.</b> ${s.say}${!S?"":on?tag(ok,ok?"Your pick, right":"Your pick, wrong"):ok?missed:""}</li>`}).join("")}</ul>`;
    return box("qpoint",`<div class="qfig">${pic}</div>`+(S?list:`<details class="chartwords"><summary>The chart in words</summary><p>${esc(plain(attrs(q.chart).say))}</p>${read?`<p>${read}</p>`:""}${list}</details>`))}
  const V=Array.isArray(v)?v:q.blanks.map(()=>-1),many=q.blanks.length>1;
  return box("qpull",`<p class="qline">${fill(q,i=>{const b=q.blanks[i],x=V[i],ok=x===b.a;
    return S?`<span class="qfill ${ok?"ok":"no"}">${x>=0?esc(plain(b.opts[x])):"left blank"}</span>${tag(ok,ok?"Right":"Wrong")}`
      :`<select name="${nm}-s${i}" aria-label="Blank${many?` ${i+1} of ${q.blanks.length}`:""}"><option value="">Choose</option>${L[i].map(j=>`<option value="${j}" ${x===j?"selected":""}>${esc(plain(b.opts[j]))}</option>`).join("")}</select>`})}</p>`+(S&&!right(q,v)?`<p class="qline mans">Right line: ${fill(q,i=>`<b>${esc(plain(q.blanks[i].opts[q.blanks[i].a]))}</b>`)}</p>`:""))}

/* ---- the page ---- */
// what's picked in root right now, in the saved shape; -1 when nothing is
function read(root,q,name){const k=kind(q),on=n=>[...root.querySelectorAll(`input[name="${name}-${n}"]:checked`)].map(x=>+x.value);
  if(k==="point")return on("p")[0]??-1;if(k==="multi"){const v=on("m").sort((a,b)=>a-b);return v.length?v:-1}
  const v=slots(q).map((_,i)=>{if(k==="match")return on("r"+i)[0]??-1;const s=root.querySelector(`select[name="${name}-s${i}"]`);return s&&s.value!==""?+s.value:-1});return v.some(x=>x>=0)?v:-1}
// keeps the counts, the matched words and data-done current, stops a pick past the limit, then calls cb(answer). It runs before a listener on the form
function wire(root,q,name,cb){const box=root.querySelector("[data-qk]");if(!box)return;const st=box.querySelector(".qst");
  box.addEventListener("change",e=>{let v=read(box,q,name);
    if(q.kind==="multi"&&v.length>q.choose){e.target.checked=false;st.textContent=`You already have ${NUM[q.choose]}. Clear one first.`;e.stopPropagation();return}
    let more="";if(q.kind==="match"&&!rate(q)){const at=[...box.querySelectorAll(".mkey li")].map(li=>li.lastElementChild.innerHTML);
      box.querySelectorAll(".mgot").forEach(p=>{const i=+p.dataset.row,x=Array.isArray(v)?v[i]:-1;if(x<0)return;const c=box.querySelector(`input[name="${name}-r${i}"]:checked`),n=[...c.closest(".mlets").querySelectorAll("input")].indexOf(c);p.innerHTML=`${LET[n]}. ${at[n]}`});
      if(!q.reuse&&Array.isArray(v)){const twice=v.filter((x,i)=>x>=0&&v.indexOf(x)!==i);if(twice.length){const c=box.querySelector(`input[name="${name}-r${v.indexOf(twice[0])}"]:checked`);more=` You've used ${c.nextElementSibling.textContent} twice.`}}}
    box.dataset.done=done(q,v)?1:0;st.textContent=status(q,v)+more;if(cb)cb(v)})}

/* ---- the rules a written item must meet: a list of problems, empty when it's fine. Every checker in tools/ runs it on every item ---- */
const FG=()=>W.HalcyonFigs,SVG_KINDS=["evm","cfd","control","network","grid","heat","burndown","burnup","tree","fishbone"];
function check(q){const E=[],str=s=>typeof s==="string"&&plain(s)!=="",uniq=(n,L)=>{if(!Array.isArray(L)||!L.every(str))return E.push(`${n} needs text in every entry`);if(new Set(L.map(s=>plain(s).toLowerCase())).size!==L.length)E.push(`${n} has two entries alike`)};
  const size=(n,L,a,b)=>{const c=Array.isArray(L)?L.length:0;if(c<a||c>b)E.push(`${n} has ${c} entries (want ${a} to ${b})`);return c};
  if(q.kind!==undefined&&!kind(q))return [`unknown kind ${q.kind} (want ${KINDS.join(", ")})`];
  if(!kind(q)){if(!Number.isInteger(q.a))E.push("a single answer item needs one number for a");if(q.choose!==undefined||q.blanks||q.spots||q.left)E.push("has the fields of another question type but no kind");return E}
  if(!str(q.q))E.push("no question text");if(!str(q.why))E.push("no explanation");
  if(q.kind==="multi"){const n=size("opts",q.opts,4,6);uniq("opts",q.opts);if(![2,3].includes(q.choose))E.push(`choose is ${q.choose} (want 2 or 3)`);else if(n-q.choose<2)E.push("needs at least two wrong options");
    if(!Array.isArray(q.a)||!q.a.length)E.push("no key: a needs the list of right options");else{if(q.a.length!==q.choose)E.push(`says choose ${q.choose} but has ${q.a.length} right`);if(new Set(q.a).size!==q.a.length||!q.a.every(i=>int(i,n)))E.push(`key ${q.a} doesn't fit the options`);
      else if(n>q.a.length&&q.opts.every(str)){const l=i=>plain(q.opts[i]).length,W=[...Array(n).keys()].filter(i=>!q.a.includes(i)).map(l);if(Math.min(...q.a.map(l))>1.12*Math.max(...W))E.push("every right answer is much longer than every wrong one")}}
    const m=/\b(?:choose|select|pick|which)\s+(two|three|four|2|3|4)\b/i.exec(plain(q.q));if(m&&({two:2,three:3,four:4}[m[1].toLowerCase()]||+m[1])!==q.choose)E.push(`the question says ${m[1]} but choose is ${q.choose}`)}
  if(q.kind==="match"){const n=size("left",q.left,3,6),r=size("right",q.right,q.reuse?2:Math.max(n,3),6);uniq("left",q.left);uniq("right",q.right);
    if(!Array.isArray(q.a)||q.a.length!==n)E.push(`key has ${Array.isArray(q.a)?q.a.length:0} matches for ${n} items`);else{if(!q.a.every(i=>int(i,r)))E.push(`key ${q.a} doesn't fit the right side`);if(!q.reuse&&new Set(q.a).size!==q.a.length)E.push("a right entry is used twice (reuse:true allows it)")}
    if(q.rate!==undefined&&!(q.rate===true&&q.reuse&&r>=3))E.push("rate:true needs reuse:true and a scale of three or more words")}
  if(q.kind==="point"){const a=attrs(q.chart),n=size("spots",q.spots,3,6);if(a.type!=="chart"||!SVG_KINDS.includes(a.kind))E.push(`chart needs a drawn kind (${SVG_KINDS.join(", ")})`);
    else if(FG()&&FG().PLANS.includes(a.kind))FG().check(a).forEach(e=>E.push("chart: "+e));
    if(!a.title)E.push("chart needs a title");if(plain(a.say).length<20)E.push('chart has no text alternative (say="...", 20 characters or more)');if(!int(q.a,n))E.push(`key ${q.a} isn't one of the ${n} spots`);
    if(Array.isArray(q.spots)){q.spots.forEach((s,i)=>{if(!s||plain(s.say).length<8)E.push(`spot ${LET[i]} has no text alternative (say)`);if(!s||!(s.x>=4&&s.x<=96&&s.y>=6&&s.y<=94))E.push(`spot ${LET[i]} is off the chart (x 4 to 96, y 6 to 94)`)});if(q.spots.every(s=>s&&s.say))uniq("spots",q.spots.map(s=>s.say));
      const w=300,h=w*aspect(a);q.spots.forEach((s,i)=>q.spots.slice(0,i).forEach((t,j)=>{if(s&&t&&Math.hypot((s.x-t.x)/100*w,(s.y-t.y)/100*h)<44)E.push(`spots ${LET[j]} and ${LET[i]} are too close to tap on a phone`)}))}}
  if(q.kind==="pull"){const n=size("blanks",q.blanks,1,4),at=[...String(q.line??"").matchAll(/\{(\d+)\}/g)].map(m=>+m[1]);if(!str(q.line))E.push("no line");if(at.join()!==[...Array(n).keys()].map(i=>i+1).join())E.push(`the line has blanks ${at.join(", ")||"none"} for ${n} lists (want {1} to {${n}} in order)`);
    (q.blanks||[]).forEach((b,i)=>{const c=size(`blank ${i+1}`,b&&b.opts,2,6);uniq(`blank ${i+1}`,b&&b.opts);if(!b||!int(b.a,c))E.push(`blank ${i+1} has no key among its choices`)})}
  return E}
// height over width of each drawing (engine.js figChart and evm), to judge how far apart spots land on a phone
function aspect(a){const d=FG()&&FG().draw(a),vb=d&&/viewBox="0 0 (\S+) (\S+)"/.exec(d.svg);if(vb)return vb[2]/vb[1];if(a.kind==="network"){const E=(a.edges||"").split(",").map(s=>s.split(">").map(x=>x.trim())),ids=(a.nodes||"").split(",").map(s=>s.split(":")[0].trim()).filter(Boolean),dep=(id,n)=>n>12?0:Math.max(0,...E.filter(e=>e[1]===id).map(e=>dep(e[0],n+1)+1)),c={};ids.forEach(id=>{const d=dep(id,0);c[d]=(c[d]||0)+1});return (Math.max(1,...Object.values(c))*96+12)/600}
  return {evm:.4,cfd:.487,control:.477}[a.kind]||.4}
W.HalcyonQ={KINDS,kind,fits,done,right,rate,points,credit,prune,ask,askHTML,need,status,texts,keyText,say,sayKey,html,read,wire,check};
})(typeof window!=="undefined"?window:globalThis);
