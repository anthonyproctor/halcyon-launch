// Talk (2026-12-30): what people say to each other is recorded as a conversation, not line by line. In Two Minutes Dead's "Who's the gun for?" / "It isn't for you." / "For you, I'd have
// dressed up." every line was its own clip: the two halves of Mia's answer were 0.14 s apart with the second read 45% faster, and every other gap was the same half second.
// So in a book whose tools/narrator_moods.json entry has "passages":
//   a speech   everything one person says before anybody else speaks or the narration comes back, whatever its data-tones: one performance. A speech that turns gets one direction that says so
//   a talk     the speeches of two people in one text, in order, the narration between them left out, up to about MAX words: one request with two voices (tools/gemini_tts.py). A third
//              person, a scene break or a hold ends it. A speech with nobody to answer it is a request of its own
// tools/pages.mjs tags the said segments of a text (sk); this gives each talk:[id, line] and the script talks:{id:{turns:[{who, lines:[{t, tone}], near, before}]}}. near: it answers the
// speech before it, with nothing between, so the gap that was performed is kept. before: the last thing the narrator said, for the direction only. render_pages_gemini.py does the rest.
import crypto from 'crypto';
export const MAX=170;
const words=t=>t.split(/\s+/).filter(w=>/\w/.test(w)).length,last=t=>{const S=t.split(/(?<=[.!?])\s+/);return S[S.length-1].split(/\s+/).slice(-22).join(' ')};
/** a page's segments -> for each text, its speeches in order */
function speeches(segs){const T=new Map();let near=false,before=null,brk=false,open=null;
  segs.forEach((s,i)=>{if('pause' in s){if(s.scene||s.hold||s.sfx){near=false;open=null;brk=brk||!!(s.scene||s.hold)}return}
    if(!s.sk){near=false;open=null;if(s.tk)before=last(s.t);return}
    if(!T.has(s.sk)){T.set(s.sk,[]);near=false;open=null;if(!before)brk=false}
    if(open&&open.who===s.v&&open.key===s.sk){open.segs.push(i);return}
    open={key:s.sk,who:s.v,segs:[i],near,before:near?null:before,brk};T.get(s.sk).push(open);near=true;before=null;brk=false});
  return T}
/** speeches -> talks: at most two people, about MAX words, broken at a scene break, and between speeches the narration parts when it can be */
export function group(L){const out=[];let g=null,who=new Set(),n=0;
  for(const s of L){const third=!who.has(s.who)&&who.size===2;if(!g||third||s.brk||n+s.words>MAX&&!s.near||n>MAX*1.6){g=[];out.push(g);who=new Set();n=0}g.push(s);who.add(s.who);n+=s.words}
  return out}
export function arrangeTalks(base,more,show=[...base,...more]){const out={},reg={};
  const make=(key,segs,L)=>{L.forEach(s=>{s.lines=s.segs.map(i=>({t:segs[i].t,tone:segs[i].tone}));s.words=s.lines.reduce((n,l)=>n+words(l.t),0)});
    for(const g of group(L))for(const part of new Set(g.map(s=>s.who)).size===2?[g]:g.map(s=>[s])){
      const turns=part.map((s,k)=>({who:s.who,lines:s.lines,near:k>0&&s.near,...(s.before?{before:s.before}:{})})),id=key+'.t'+crypto.createHash('sha1').update(JSON.stringify(turns)).digest('hex').slice(0,8);out[id]={turns};let k=0;
      part.forEach(s=>s.segs.forEach(i=>{segs[i].talk=[id,k++];(reg[key]=reg[key]||[]).push({v:segs[i].v,t:segs[i].t,tone:segs[i].tone,talk:segs[i].talk})}))}};
  function find(key,segs,L){const R=reg[key]||[];let at=0,left=[];const flush=()=>{if(left.length)make(key,segs,left);left=[]};
    for(const s of L){const hit=[];let p=at;for(const i of s.segs){const x=segs[i],ok=r=>r.v===x.v&&r.t===x.t&&r.tone===x.tone;let q=R.findIndex((r,z)=>z>=p&&ok(r));if(q<0)q=R.findIndex(ok);if(q<0)break;hit.push(q);p=q+1}
      if(hit.length===s.segs.length){flush();s.segs.forEach((i,z)=>{segs[i].talk=R[hit[z]].talk});at=p}else left.push(s)}flush()}
  for(const segs of base)for(const [key,L] of speeches(segs))reg[key]?find(key,segs,L):make(key,segs,L);
  for(const segs of more)for(const [key,L] of speeches(segs))find(key,segs,L);
  const used=new Set(show.flat().filter(s=>s.talk).map(s=>s.talk[0]));for(const segs of [...base,...more])segs.forEach(s=>{delete s.sk});
  return Object.fromEntries(Object.entries(out).filter(([id])=>used.has(id)))}
