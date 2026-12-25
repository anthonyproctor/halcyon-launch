/* Caution Three's practice decks (2026-12-24): #rally/drill lists them under the drills, #rally/deck/words opens one. The cards are courses/rally/decks/*.js, each pushing
   {id, title, cards:[{id, level, q, opts, a, why, task, fam?, case?}], cases?} to HALCYON_DATA.rally.decks, and a deck shows up here as soon as its file is in the course's
   scripts. Ten or twenty cards, no clock. Answer one and it says why. A miss comes back later in the same round (another of its fam when there is one), and it's first in line next time.
   Saved at base+981 after every answer: {upd, cards:{id:[streak, day]}}, streak 0 for a miss, day counted from 1970. A deck doesn't move the Progress page: it repeats itself on purpose. */
(function(W){
const KEY=981,DAY=864e5,AGAIN=2,GAP=3;
const SAY={words:"One word, five choices. Pick the one that means the same.",math:"No calculator. Use paper.",problems:"Write the units next to every number. The formula sheet's under each one.",analogies:"Say how the first two go together, then find the pair that does the same.",passages:"One long passage, five questions.",aviation:"Forces, instruments, airports, weather and the rules."};
const mix=(R,L)=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const today=now=>Math.floor(now/DAY),seen=(rec,id)=>rec&&rec.cards&&rec.cards[id]||null;
const missed=(deck,rec)=>deck.cards.filter(c=>{const s=seen(rec,c.id);return s&&!s[0]});
const known=(deck,rec)=>deck.cards.filter(c=>{const s=seen(rec,c.id);return s&&s[0]>0});
// what to deal: old misses first, up to half the round, then new cards with the easy ones first, then the rest of the misses, then the ones right the fewest times and longest ago.
// A deck with passages is dealt a passage at a time, its five questions together and in order; a miss there comes back at the end.
function deal(deck,n,rec,R){if(deck.cases){const by=mix(R,deck.cases).map(cs=>deck.cards.filter(c=>c.case===cs.id).sort((a,b)=>(a.cq||0)-(b.cq||0))).filter(L=>L.length),score=L=>L.some(c=>{const s=seen(rec,c.id);return s&&!s[0]})?0:L.some(c=>!seen(rec,c.id))?1:2;const out=[];by.map((L,i)=>[score(L),i,L]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(([,,L])=>{if(out.length+L.length<=n||!out.length)out.push(...L)});return out}
  const m=mix(R,missed(deck,rec)),fresh=mix(R,deck.cards.filter(c=>!seen(rec,c.id))).sort((a,b)=>(a.level||1)-(b.level||1)),old=mix(R,known(deck,rec)).sort((a,b)=>seen(rec,a.id)[0]-seen(rec,b.id)[0]||seen(rec,a.id)[1]-seen(rec,b.id)[1]);
  const half=Math.ceil(n/2),out=[],fam=new Set(),late=[];const take=(L,k)=>L.forEach(c=>{if(k<=0||out.length>=n||out.includes(c))return;if(c.fam&&fam.has(c.fam)){late.push(c);return}out.push(c);if(c.fam)fam.add(c.fam);k--});
  take(m,half);take(fresh,n);take(m,n);take(old,n);late.forEach(c=>{if(out.length<n&&!out.includes(c))out.push(c)});return mix(R,out.slice(0,n))} // one of a kind while there are kinds left
// the card that stands in for a miss: another of the same kind this round hasn't used, else the same card
function again(deck,c,used,R){const L=c.fam?deck.cards.filter(x=>x.fam===c.fam&&!used.has(x.id)):[];return L.length?mix(R,L)[0]:c}
const mark=(rec,id,ok,now)=>{const s=seen(rec,id);return {...(rec||{}),upd:now,cards:{...((rec&&rec.cards)||{}),[id]:[ok?Math.min(9,(s?s[0]:0)+1):0,today(now)]}}};
// the order the choices show in: mixed for words, as written when they're numbers
const order=(c,R)=>{const L=c.opts.map((_,i)=>i);return c.opts.some(o=>/\d/.test(o))?L:mix(R,L)};
W.HalcyonDecks={KEY,deal,again,mark,missed,known,order,AGAIN};
if(typeof document==="undefined")return;

const at=d=>{const i=Object.keys(SAY).indexOf(d.id);return i<0?99:i},all=env=>(((W.HALCYON_DATA||{})[env.course.id]||{}).decks||[]).slice().sort((a,b)=>at(a)-at(b)); // the files can load in any order
function cards(env){const L=all(env),rec=env.get(KEY);return L.length?`<h2 class="kdecks">Practice decks</h2><div class="story"><p>No clock here. What you miss comes back.</p></div><div class="grid2">${L.map(d=>{const k=known(d,rec).length,m=missed(d,rec).length;
  return `<div class="card xpcard"><h3>${env.esc(d.title)}</h3><p class="prog">${d.cards.length} cards</p><p>${SAY[d.id]||""}</p><p class="prog">${k||m?`${k} right so far.${m?` ${m} to do again.`:""}`:"You haven't started this one yet."}</p><button class="btn" type="button" data-xp="deck/${d.id}">Open ${env.esc(d.title[0].toLowerCase()+d.title.slice(1))}</button></div>`}).join("")}</div>`:""}
function draw(root,[id],env){const deck=all(env).find(d=>d.id===id);if(!deck){root.innerHTML=`<div class="kicker"><button class="linkbtn" type="button" data-xp="drill">All the practice</button></div><h1>Practice decks</h1>${cards(env)}`;return}
  const rec=env.get(KEY),m=missed(deck,rec).length,k=known(deck,rec).length;
  root.innerHTML=`<div class="kicker"><button class="linkbtn" type="button" data-xp="drill">All the practice</button> › Practice decks</div><h1>${env.esc(deck.title)}</h1><div class="story"><p>${SAY[deck.id]||""} It tells you why after each one, and what you miss comes back.</p></div>
    <p class="prog">${deck.cards.length} cards. ${k} right so far${m?`, ${m} to do again`:""}.</p><div class="bar">${[10,20].map((n,i)=>`<button class="btn${i?" ghost":""}" type="button" data-n="${n}">${deck.cases?`${n/5} passages, ${n} questions`:`${n} cards`}</button>`).join("")}</div>`;
  root.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{round(root,deck,+b.dataset.n,env);env.top()})}
function round(root,deck,n,env){const R=Math.random,first=deal(deck,n,env.get(KEY),R),N=first.length,q=first.map(c=>({c,t:0})),used=new Set(first.map(c=>c.id)),miss=[];let right=0,done=0,wide=true,last="";
  const top=()=>`<div class="kicker"><button class="linkbtn" type="button" id="kstop">Stop</button> · ${env.esc(deck.title)}</div>`;
  const next=()=>{if(!q.length)return end();const it=q.shift(),c=it.c,same=c.case&&c.case===last,ord=order(c,R),cs=c.case&&(deck.cases||[]).find(x=>x.id===c.case),P=((W.HALCYON_PAGES||{})[env.course.id])||{};
    root.innerHTML=`${top()}<p class="prog kcount">${it.t?"Again":`${done+1} of ${N}`}</p>${cs?`<details class="kcase" ${same?wide?"open":"":"open"}><summary>${env.esc(cs.title)}</summary><div class="story">${[].concat(cs.text).map(p=>`<p>${env.esc(p)}</p>`).join("")}</div></details>`:""}
      <h1 class="kq" id="kq" tabindex="-1">${env.esc(c.q)}</h1><div class="kans" role="group" aria-labelledby="kq">${ord.map((o,i)=>`<button type="button" class="dbtn" data-o="${o}"><span class="k">${i+1}</span> ${env.esc(c.opts[o])}</button>`).join("")}</div><div class="dfix" role="status"></div>${P.aid?P.aid(c):""}`;
    last=c.case||"";if(!same)wide=true;if(!it.t)done++;root.querySelector("#kstop").onclick=()=>{draw(root,[deck.id],env);env.top()};const B=[...root.querySelectorAll("[data-o]")],fix=root.querySelector(".dfix"),K=root.querySelector(".kcase");if(K)K.ontoggle=()=>{wide=K.open};
    B.forEach(b=>b.onclick=()=>{const got=+b.dataset.o,ok=got===c.a;if(!it.t&&ok)right++;env.put(KEY,mark(env.get(KEY),c.id,ok,Date.now()));
      if(!ok){if(!it.t)miss.push(c);if(it.t<AGAIN){const x=again(deck,c,used,R);used.add(x.id);q.splice(c.case?q.length:Math.min(GAP,q.length),0,{c:x,t:it.t+1})}}
      B.forEach(x=>{const o=+x.dataset.o;x.disabled=true;x.classList.toggle("dok",o===c.a);x.classList.toggle("dno",o===got&&!ok)});
      fix.innerHTML=`<div class="${ok?"dgood":"dbad"}"><p><b>${ok?"Right.":`It's ${env.esc(c.opts[c.a])}.`}</b> ${env.esc(c.why)}</p><button class="btn" type="button" id="knext">${q.length?"Next":"See how you did"}</button></div>`;
      const nx=fix.querySelector("#knext");nx.onclick=()=>{const was=last;next();env.top();const h=root.querySelector("#kq");if(!h)return;h.focus({preventScroll:true});if(was&&was===last)h.scrollIntoView({block:"start"})};nx.focus({preventScroll:true});fix.scrollIntoView({block:"nearest"})})};
  const end=()=>{root.innerHTML=`<div class="kicker"><button class="linkbtn" type="button" data-xp="drill">All the practice</button> › ${env.esc(deck.title)}</div><h1 class="kdone" tabindex="-1">${right} of ${N}</h1><div class="story"><p>${miss.length?`That's the first time through. The ${miss.length===1?"one":miss.length} you missed will be first in line next time.`:"Not one wrong."}</p></div>
      <div class="bar"><button class="btn" type="button" id="kagain">${N} more</button><button class="btn ghost" type="button" data-xp="drill">All the practice</button></div>${miss.length?`<h2>What you missed</h2><ul class="story listin">${miss.map(c=>`<li><b>${env.esc(c.q)}</b> ${env.esc(c.opts[c.a])}. ${env.esc(c.why)}</li>`).join("")}</ul>`:""}`;
    root.querySelector("#kagain").onclick=()=>{round(root,deck,n,env);env.top()};root.querySelector("h1").focus({preventScroll:true})};
  const key=e=>{if(!root.isConnected)return removeEventListener("keydown",key);if(e.metaKey||e.ctrlKey||e.altKey)return;const b=root.querySelectorAll("[data-o]")[+e.key-1];if(b&&!b.disabled){e.preventDefault();b.click()}};
  if(root.__key)removeEventListener("keydown",root.__key);root.__key=key;addEventListener("keydown",key);next()}
const PAGES=W.HALCYON_PAGES=W.HALCYON_PAGES||{},P=PAGES.rally=PAGES.rally||{pages:{}};P.pages.deck={draw};P.decks=cards;
})(typeof window!=="undefined"?window:globalThis);
