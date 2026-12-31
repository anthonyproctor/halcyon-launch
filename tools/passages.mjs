// Passages (2026-12-30): a hero who tells their own story is recorded a passage at a time, not a paragraph at a time.
// Chapter 1 of Two Minutes Dead, its moods sent paragraph by paragraph, jumped 7.8 semitones down at "My best friend was on the floor" and 5.8 back up: two people. The same words as one
// request, with a direction that says how the telling moves, stepped 2.2, 0.9 and 3.2: one man. So in a book whose tools/narrator_moods.json entry has "passages", a text's narration
// goes out as one performance, its paragraphs in order, the said lines between them left out, and is cut back into its pieces by forced alignment, the way a character's run is.
//   one text   a scene, an outcome, the opening, a story page, the closing; a decision's title, question and choices (its "menu"); a lesson section the hero teaches that has marks in it
//   split      into passages of about LO to HI words, best at a scene break, a hold or a long stretch of talk, never where the mood turns
//   shared     the same words of the same text use the same passage, in both editions and on every version of a page. A paragraph only one version has gets a passage of its own
// tools/pages.mjs tags the narrator's segments with their text (tk) and calls arrange(): a segment gets psg:[passage id, first piece, last piece] and the script gets
// passages:{id:{style, blocks:[[piece, ...], ...]}}. render_pages_gemini.py sends them; it decides nothing. A book without "passages" gets neither, and sends what it always sent.
import crypto from 'crypto';
export const LO=60,HI=200,TOP=260;
const words=t=>t.split(/\s+/).filter(w=>/\w/.test(w)).length;
/** a page's tagged segments -> runs of blocks, one list per text. A block is a paragraph's narration (with the said lines in it left out); gap: what lies before it */
function blocksOf(segs){const texts=[];let cur=null,b=null,gap={said:0,scene:false};
  segs.forEach((s,i)=>{if('pause' in s){b=null;if(s.scene||s.hold)gap.scene=true;return}
    if(!s.tk){gap.said+=words(s.t);return}
    if(!cur||cur.key!==s.tk){cur=texts.find(x=>x.key===s.tk);if(!cur){cur={key:s.tk,blocks:[]};texts.push(cur)}b=null;gap={said:0,scene:false}}
    if(!b){b={mood:s.mood||'easy',segs:[],gap};cur.blocks.push(b)}b.segs.push(i);gap={said:0,scene:false}});
  return texts}
/** where a text's blocks are cut: indexes that start a passage */
export function cuts(B){const n=B.length,W=B.map(b=>b.words),best=[0],from=[0];
  const size=w=>w<LO?3*((LO-w)/LO)**2:w>HI?4*((w-HI)/60)**2:0,cut=k=>(B[k].mood!==B[k-1].mood?45:0)+(B[k].gap.scene?0.2:4-Math.min(3.4,B[k].gap.said/10));
  for(let j=1;j<=n;j++){best[j]=Infinity;let w=0;for(let i=j-1;i>=0;i--){w+=W[i];const c=best[i]+size(w)+(i?cut(i):0);if(c<best[j]){best[j]=c;from[j]=i}if(w>TOP*4)break}}
  const out=[];for(let j=n;j>0;j=from[j])out.unshift(from[j]);return out}
const ORD='first second third fourth fifth sixth seventh eighth ninth tenth'.split(' ');
/** the direction for one passage: who's talking and how, then how the telling moves, from its marks. book: the tools/narrator_moods.json entry */
export function direct(B,book){const p=book.passages,he=p.he,him=he==='she'?'her':'him',his=he==='she'?'her':'his',He=he[0].toUpperCase()+he.slice(1),n=B.length,runs=[];
  B.forEach((b,i)=>{const r=runs[runs.length-1];if(r&&r.mood===b.mood)r.to=i;else runs.push({mood:b.mood,from:i,to:i})});
  const start={easy:'starts easy, dry, with a small smile',plain:'starts plain, saying it straight, no smile',tense:'starts low and careful, as if it could still go wrong',hurt:'starts quieter, holding something in',grave:'starts very simply, quiet and flat',close:'starts warm and low, close by',angry:'starts level, with an edge '+he+' keeps down'};
  const all={easy:'All of it is easy and dry, a small smile, never bouncy.',plain:`${He} says all of it straight, no smile, no gloom either.`,tense:`${He} keeps all of it low and careful, a touch quicker, as if it could still go wrong.`,hurt:`All of it is a little quieter and slower: it still hurts, and ${he} holds it in, no drama.`,grave:`${He} says all of it very simply, quiet and flat, no drama.`,close:`All of it is warm and low, close by, with a real smile.`,angry:`All of it is level, with an edge ${he} keeps down.`};
  const warm=m=>m==='easy'||m==='close',low=m=>m==='hurt'||m==='grave';
  const turn=(a,b)=>b==='hurt'?(warm(a)?'the smile just goes, simply, no drama':`it gets to ${him} a little, and ${he} goes quieter`):b==='grave'?`${he} says it very simply, quiet and flat, no drama`:b==='plain'?(low(a)?`${he} takes a breath and says it flat`:a==='tense'?`${he} lets go of it and says it plainly`:`${he} drops the smile and just says it`)
    :b==='easy'?(low(a)||a==='angry'?'the dry humor comes back, a little at a time':a==='plain'?'a little of the smile comes back':a==='tense'?`${he} lets go of it, and the dry humor is back`:`${he}'s easy again, a small smile`):b==='tense'?`${he} leans in, a touch lower and quicker`:b==='close'?`${he} warms up, lower and closer`:'an edge comes in, kept down';
  const at=r=>n<=ORD.length?(r.to===n-1&&r.from===r.to&&n>2?'In the last paragraph':`In the ${ORD[r.from]} paragraph`):`At "${B[r.from].text.split(/\s+/).slice(0,5).join(' ').replace(/["“”]/g,'').replace(/[.,;:?!]+$/,'')}"`;
  const arc=runs.length===1?all[runs[0].mood]:`${He} ${start[runs[0].mood]}. `+runs.slice(1).map((r,k)=>`${at(r)} ${turn(runs[k].mood,r.mood)}.`).join(' ')+` The same voice all the way through, small changes, nothing acted.`;
  return `${p.voice} ${arc} ${p.pace}`}
/** base: pages in reading order, the lessons edition's own. more: other pages to point at them (versions of a page, or the Story edition's one page). Changes both in place; -> passages */
export function arrange(base,more,book,show=[...base,...more]){ // show: the pages that go in the script
  const out={},reg={};
  const make=(key,segs,B)=>{B.forEach(b=>{b.pieces=b.segs.map(i=>segs[i].t);b.text=b.pieces.join(' ');b.words=words(b.text)});const C=cuts(B);
    C.forEach((a,c)=>{const P=B.slice(a,C[c+1]??B.length),fix=(book.passages.fixed||[]).find(f=>P[0].text.startsWith(f.starts)&&P.length===f.paragraphs),style=fix?fix.style:direct(P,book),blocks=P.map(b=>b.pieces);
      const id=key+'.'+crypto.createHash('sha1').update(JSON.stringify([style,blocks])).digest('hex').slice(0,8);out[id]={style,blocks,moods:P.map(b=>b.mood),apart:P.map((b,i)=>!i||b.gap.said>0||b.gap.scene),...(fix&&fix.take!=null?{take:fix.take}:{})};let k=0;P.forEach(b=>b.segs.forEach(i=>{segs[i].psg=[id,k,k];(reg[key]=reg[key]||[]).push({t:segs[i].t,mood:segs[i].mood,psg:segs[i].psg});k++}))})};
  const forced=T=>{const f=(book.passages.fixed||[]).find(f=>T.blocks.length>f.paragraphs&&T.first.startsWith(f.starts));return f?[T.blocks.slice(0,f.paragraphs),T.blocks.slice(f.paragraphs)]:[T.blocks]};
  const each=(segs,f)=>blocksOf(segs).forEach(T=>{T.first=T.blocks[0].segs.map(i=>segs[i].t).join(' ');f(T)});
  for(const segs of base)each(segs,T=>{if(!reg[T.key]){forced(T).forEach(B=>B.length&&make(T.key,segs,B));return}find(T,segs)});
  function find(T,segs){const R=reg[T.key]||[];let at=0,left=[];const flush=()=>{if(left.length)make(T.key,segs,left);left=[]};
    for(const b of T.blocks){const hit=[];let p=at;for(const i of b.segs){const s=segs[i],ok=q=>q>=0&&R[q].t===s.t;let q=-1;for(let z=p;z<R.length;z++)if(ok(z)&&R[z].mood===s.mood){q=z;break}if(q<0)q=R.findIndex(x=>x.t===s.t);if(q<0)break;hit.push(q);p=q+1}
      if(hit.length===b.segs.length){flush();b.segs.forEach((i,z)=>{segs[i].psg=R[hit[z]].psg});at=p}else left.push(b)}flush()}
  more.forEach(segs=>each(segs,T=>find(T,segs)));
  const used=new Set(show.flat().filter(s=>s.psg).map(s=>s.psg[0]));for(const segs of [...base,...more])segs.forEach(s=>{delete s.tk});
  return Object.fromEntries(Object.entries(out).filter(([id])=>used.has(id)))}
