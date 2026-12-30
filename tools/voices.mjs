// Split a story paragraph into narrator and character segments using <span class="said" data-who="X">.
// v2 props: a doc prop with kind="vlog" is read as a short header in the paragraph's voice, then the transcript in the voice of its `from`
// (Ada); kind="consolelog" is a short header, then the log in Ruth's voice. Every other prop reads exactly as before.
import {readFileSync} from 'fs';
// picture figures (figs.js, AFOQT 2026-11-07: dials, plane, blocks, xytable) speak their readings, the same words as the svg's aria-label, never the markup.
// figs.js loads only when such a figure shows up, so other books read exactly as before
let FIGS=null;const figSay=a=>{if(!/^(dials|plane|blocks|xytable|scatter|road|sketch|grid|heat|burndown|burnup|tree|fishbone)$/.test(a.kind||''))return null;if(!FIGS){const w={};new Function('window',readFileSync(new URL('../figs.js',import.meta.url),'utf8'))(w);FIGS=w.HalcyonFigs}return FIGS.say(a)};
const MON={JAN:'January',FEB:'February',MAR:'March',APR:'April',MAY:'May',JUN:'June',JUL:'July',AUG:'August',SEP:'September',SEPT:'September',OCT:'October',NOV:'November',DEC:'December'};
const KEEP=new Set(['FD','AR','ARA','LOS','UNR','VLV','PM','PMI','PMO','ECO','EVM','CPI','SPI','TCPI','EAC','ETC','AI','CEO','ISS','NASA','SOW','WBS','RACI']); // acronyms Kokoro should spell
const tc=x=>String(x||'').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
const units=x=>String(x||'').replace(/(\d+)\s*min\b/gi,(m,n)=>n+(n==='1'?' minute':' minutes')).replace(/(\d+)\s*s\b/gi,(m,n)=>n+(n==='1'?' second':' seconds'));
// all caps shorthand: Kokoro spells unfamiliar capitalized words letter by letter, so lower everything but the acronyms, and say months in full
const NAMES=new Set(['LISE','MORI','TATE','WENDELL','GARRITY','ARNAUD','ALDERGROVE','WATKINS','PETREL','PUEBLO','RUTHIE','RUTH','OKAFOR','CALDER','HALE','MARS','CAPE']); // console log names stay names, not words (2026-10-23)
const uncaps=x=>x.replace(/\b[A-Z][A-Z']*\b/g,w=>MON[w]||(KEEP.has(w)||(w.length<2&&w!=='A')?w:NAMES.has(w.replace(/'S$/,''))?w[0]+w.slice(1).toLowerCase():w.toLowerCase()));
const NUM=['oh','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty one','twenty two','twenty three'];
const TENS={2:'twenty',3:'thirty',4:'forty',5:'fifty'};
const mm=m=>m===0?'hundred':m<10?'oh '+NUM[m]:m<20?NUM[m]:TENS[Math.floor(m/10)]+(m%10?' '+NUM[m%10]:'');
const hhmm=t=>{const h=+t.slice(0,2),m=+t.slice(2);return (h<10?'oh ':'')+NUM[h]+' '+mm(m)}; // 0600 oh six hundred, 1730 seventeen thirty
const ENT={nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'",mdash:'—',ndash:'–',hellip:'…',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',deg:'°'};
const unent=s=>s.replace(/&(#?\w+);/g,(m,k)=>k in ENT?ENT[k]:/^#\d+$/.test(k)?String.fromCharCode(+k.slice(1)):m); // HTML entities in cards (&nbsp; in METAR/TAF columns) are spacing, never words to send to the voice
const lines=b=>b.split(/(?:<br\s*\/?>\s*)+/).map(x=>unent(x.replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim()).filter(Boolean).map(x=>/[.!?:"”']$/.test(x)?x:x+'.').join(' ');
const said=(who,t,tone)=>`<span class="said" data-who="${who}"${tone?` data-tone="${tone}"`:''}>${t}</span>`;
// a voiced prop's delivery when it carries no data-tone of its own (2026-12-03): a document or email read aloud by the one who wrote it,
// a text or chat said the way its sender would say it. Short, and no volume words (audio_v3 tone_db), so the level stays the character's.
// A toned line swaps the character's delivery words for these (render_pages_gemini tone_style), so a prop that should keep a
// character's manner (Walt's dry care) carries its own data-tone
const PROP_TONE={doc:'Reading their own words aloud, measured, unhurried.',email:'Reading their own email aloud, plain, unhurried.',text:'Saying their own text out loud, natural, conversational.',chat:'Saying their own message out loud, natural, conversational.'};
const APOS={ILL:"I'll",DONT:"don't",CANT:"can't",WONT:"won't",ISNT:"isn't",ARENT:"aren't",WASNT:"wasn't",WERENT:"weren't",DOESNT:"doesn't",DIDNT:"didn't",HAVENT:"haven't",HASNT:"hasn't",HADNT:"hadn't",COULDNT:"couldn't",WOULDNT:"wouldn't",SHOULDNT:"shouldn't",IM:"I'm",IVE:"I've",YOURE:"you're",THEYRE:"they're",THATS:"that's",WHATS:"what's"};
// a body that is mostly capitals (at least 12 letters, 80% of them upper case); a normal message is returned as is
const capsSpeech=h=>{const tx=h.replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' '),L=(tx.match(/[A-Za-z]/g)||[]).length,U=(tx.match(/[A-Z]/g)||[]).length;if(L<12||U/L<0.8)return h;
  return h.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:uncaps(x.replace(/\b[A-Z]+\b/g,w=>APOS[w]||w)).replace(/\bi\b/g,'I').replace(/\bI'm\b/gi,"I'm")).join('')
    .replace(/(^|[.!?]\s+|<br\s*\/?>\s*)([a-z])/g,(m,p,c)=>p+c.toUpperCase())};
const qa=t=>!/(^|<br\s*\/?>\s*|>\s*)Q\. /.test(t)?t:t.replace(/(^|<br\s*\/?>\s*|>\s*)Q\. /g,'$1Question. ').replace(/(^|<br\s*\/?>\s*|>\s*)A\. (?=<span|[A-Z"“])/g,'$1Answer. ');
// a quoted attribute can hold a ">" (a network chart's edges="Survey>Heat,Heat>Fit"), so a tag ends at the first ">" outside quotes, as in engine.js (2026-12-22)
export const stripTags=(s,to='')=>String(s).replace(/<(?:[^>"]|"[^"]*")+>/g,to);
/* How the narrator sounds, passage by passage (2026-12-30, docs/NARRATION_GATES.md "Narrator moods"). <!--m:hurt--> at the very start of a paragraph holds for the narration
   until the next mark or the end of that text (a scene, an outcome, an opening, a lesson, a story page, a closing); every text starts at easy. A string that holds several paragraphs
   ("...</p><p>...", most outcomes) can carry one at the start of each. A mark before a prop covers the narrator's reading of the prop. It's a delivery note only: never said, never shown.
   The narration segments after it carry mood:"hurt"; easy carries nothing, so a book with no marks gives the segments it always did.
   The style for each mood is the book's own, in tools/narrator_moods.json. */
export const MOODS=['easy','plain','tense','hurt','grave','close','angry'];
const LEAD=/^\s*(?:<!--story-->)?(?:<!--full-->)?\s*/,ANYMARK=/<!--\s*m\b/i,SILENT=/^\s*<!--(?:scene|sfx:[a-z0-9-]+|hold\b[^>]*)-->\s*$/;
export const unmark=p=>typeof p==='string'?p.replace(/<!--m:[a-z]+-->/g,''):p;
/** a paragraph string -> [[words, mood or null], ...], cut only where a mark is. The first piece has null when nothing is marked at its start.
    bad(why) is called for a mark that isn't one of the seven, or isn't at the start of a paragraph */
export function moodParts(p,bad=m=>{throw new Error(m)}){const t=String(p);if(!ANYMARK.test(t))return [[t,null]];
  const out=[],re=/<!--m:([a-z]+)-->/g,lead=LEAD.exec(t)[0].length;let at=0,mood=null,m;
  while((m=re.exec(t))){if(!MOODS.includes(m[1]))bad(`<!--m:${m[1]}--> isn't a mood (${MOODS.join(', ')})`);
    const pre=t.slice(0,m.index),first=m.index===lead;if(!first&&!/<p>\s*$/.test(pre))bad(`a mood mark goes at the very start of a paragraph: ...${t.slice(Math.max(0,m.index-50),m.index+50)}`);
    if(first)at=0;else{out.push([t.slice(at,m.index),mood]);at=re.lastIndex}
    if(first){out.length=0;mood=m[1];continue}mood=m[1]}
  out.push([t.slice(at),mood]);const R=out.map(([x,k])=>[unmark(x),k]);
  if(R.some(([x])=>ANYMARK.test(x)))bad(`write a mood mark exactly as <!--m:hurt-->: ${(/<!--\s*m\b.{0,30}/i.exec(R.map(x=>x[0]).join(' '))||[''])[0]}`);
  if(R.some(([x,k])=>k&&!x.replace(/<!--.*?-->/g,'').trim()))bad('a mood mark with no words after it');
  return R}
/** one text's paragraphs with the mood spelled out at the start of every string it holds for. No mark in it: the same array, untouched */
export function carryMoods(list,bad){if(!Array.isArray(list)||!list.some(p=>typeof p==='string'&&ANYMARK.test(p)))return list;let now='easy';
  return list.map(p=>{if(typeof p!=='string'||SILENT.test(p))return p;const P=moodParts(p,bad),start=P[0][1]||now;now=P[P.length-1][1]||now;
    if(P[0][1]||start==='easy')return p;const k=LEAD.exec(p)[0].length;return p.slice(0,k)+`<!--m:${start}-->`+p.slice(k)})}
function propSpeech(html){return qa(html).replace(/<prop\s+((?:[^>"]|"[^"]*")*)>([\s\S]*?)<\/prop>/g,(_,attrs,body)=>{const a={};attrs.replace(/([\w-]+)="([^"]*)"/g,(m,k,v)=>a[k]=v);const W=a['data-who']||a.by,WT=a['data-tone']?unent(a['data-tone']).trim():'';
  // say="...": what a listener hears instead of the prop's text (a nav log, METAR, code, a table); the screen still shows the prop.
  // by="Who" voices it as that speaker. Write quotes inside it as &quot; (2026-10-22)
  // data-who (2026-12-03) is the same name as by, one mechanism (W above): on a say prop the writer voices the whole say text, which
  // usually opens with its own header, so there is nothing to split off. by alone reads exactly as it always did (no cue); data-who
  // adds the type's delivery cue or the prop's data-tone
  if(a.say!==undefined){const t=unent(a.say).trim();return !W||!t?t:a['data-who']?said(W,t,WT||PROP_TONE[a.type]):said(W,t)}
  // an image figure (engine.js propHTML0 type="img", 2026-11-07): the listener hears its alt text, else its title, never the markup or the file name
  if(a.type==='img'){const t=unent(a.alt||a.title||'').trim();return t?t.replace(/[.\s]*$/,'')+'.':''}
  if(a.type==='doc'&&a.kind==='vlog'){const tp=(a.title||'').split(/\s*·\s*/),who=a.name||(tp[0]?tc(tp[0]):a.from||'someone'),where=a.station||(tp[1]?tc(tp[1]):'');
    const head=[`A log from ${who}${where?`, ${where}`:''}.`,a.sol?`Sol ${a.sol}.`:'',a.delay?`One way, ${units(a.delay)}.`:'',a.margin?`Margin, ${a.margin}.`:''].filter(Boolean).join(' ');
    return `${head} ${said(a.from||'narrator',lines(body))}`}
  if(a.type==='doc'&&a.kind==='consolelog'){const T=a.title||'',mi=T.match(/L MINUS (\d+) DAYS/),pl=T.match(/L PLUS (\d+) DAYS/);
    // the heading says only when it is, in plain words (2026-10-22): the date and flow name were four facts in one breath
    const when=/LAUNCH DAY|L MINUS 0\b/.test(T)?'launch day':mi?`${mi[1]} days before launch`:pl?`${pl[1]} days after launch`:/PAGE 15\b/.test(T)?'the last page':null;
    const old=`Ruth's console log. ${T.split(/\s*·\s*/).map(x=>tc(x).replace(/\b[A-Z][a-z]{2,3}\b/g,w=>MON[w.toUpperCase()]||w)).join('. ')}.`.replace(/\.\.$/,'.');
    const head=!when?old:a.bare?when[0].toUpperCase()+when.slice(1)+'.':`Ruth's console log, ${when}.`;
    return `${head} ${said('Ruth',uncaps(lines(body.replace(/(^|<br\s*\/?>\s*)(\d{4})\b/g,(m,p,t)=>p+hhmm(t)+',').replace(/(?<![\d:.,$])\b(0\d[0-5]\d)\b(?![\d,])/g,(m,t)=>hhmm(t)))))}`}
  // a text or chat typed in all capitals (Hearth's Dad, 2026-12-03) is spoken in ordinary case, the same lowering console logs get
  // (uncaps), with sentence capitals, "I", and the dropped apostrophes put back (DONT, HAVENT); the screen still shows the capitals
  if(/^(text|chat)$/.test(a.type))body=capsSpeech(body);
  // a line that already ends in punctuation gets no extra period ("flan.. TAF" read as an odd pause, 2026-10-22; "Team,." 2026-10-23)
  const b0=body.replace(/_{3,}/g,'blank').replace(/([.!?:;,"”'])?((?:<\/[^>]+>)*)\s*<br\s*\/?>\s*/g,(m,p,t)=>p?p+t+' ':t+'. ');
  // a message signed with the sender's initial ("G.", "K.") says the sender's first name: a lone letter sounds like a word (2026-10-23)
  const nm=String(a.from||'').replace(/^(Dr|Ms|Mr|Mrs)\.?\s+/,'').split(/[\s,]+/).filter(w=>/^[A-Z][a-z]/.test(w));
  const b=nm.length&&/^(email|text|chat)$/.test(a.type)&&/(<br\s*\/?>\s*[A-Z]\.?|[.!?]\s+[A-Z]\.)\s*$/.test(body)?b0.replace(/(^|[.!?]\s+|\s)([A-Z])\.?\s*$/,(m,p,l)=>{const w=nm.find(x=>x[0]===l);return w?p+w+'.':m}):b0;
  // data-who="Walt" (2026-12-03): a doc, email, text or chat read by its writer. The header ("A text from Walt Herrera.", a doc's
  // title) stays in the paragraph's voice, the same words engine.js propSay forgives as spoken but not shown; the body becomes a said
  // line in the writer's voice, the name looked up in tools/gemini_voices.json exactly like a said span's. data-tone on the prop is its
  // cue, else PROP_TONE. tools/pages.mjs fails when the course has no voice for the name. A prop without data-who reads exactly as before.
  const hd=a.type==='email'?`An email from ${a.from||'someone'}${a.subject?`. Subject: ${a.subject}`:''}.`:a.type==='chat'?`A message from ${a.from||'someone'}.`:a.type==='text'?`A text from ${a.from||'someone'}.`:a.type==='doc'?(a.title?a.title+'.':''):null;
  // a body that already marks its writer's words with said spans (Danny's logbook page in Danny's Logbook ch6: a narrated cartoon
  // description between his lines, 2026-12-04) keeps them when there's plain text between them: the spans speak in their voices and that text stays the narrator's (a body that is all
  // said spans reads as one line in the writer's voice, as before)
  if(W&&hd!==null&&/class="said"/.test(body)&&body.replace(/<span class="said"[\s\S]*?<\/span>/g,'').replace(/<[^>]+>/g,'').trim())return `${hd?hd+' ':''}${b}`;
  if(W&&hd!==null){const t=unent(b.replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();return t?`${hd?hd+' ':''}${said(W,t,WT||PROP_TONE[a.type])}`:hd}
  if(a.type==='email')return `An email from ${a.from||'someone'}${a.subject?`. Subject: ${a.subject}`:''}. ${b}`;
  if(a.type==='chat')return `A message from ${a.from||'someone'}. ${b}`;
  if(a.type==='text')return `A text from ${a.from||'someone'}. ${b}`;
  if(a.type==='doc')return `${a.title?a.title+'. ':''}${b}`;
  if(a.type==='chart'){const fs=figSay(a);if(fs!==null)return `${a.title&&!fs.startsWith(a.title)&&!fs.startsWith(unent(a.title))?a.title+'. ':''}${fs}${b.trim()?' '+b:''}`} // figs.js may already open with the title (a blocks pile: "Graham's wall. Graham's wall.", 2026-12-04)
  if(a.type==='chart')return `${a.title?a.title+'. ':''}${b}`;
  return b})}
const SIGN_STOP=new Set('The Then That This There They Their She Her His Over After And But When Where What Sent Subject Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December Mrs Miss'.split(' '));
/* full="..." on a prop (2026-12-24): a small table the Full edition reads aloud and the Story edition passes over. Put it beside say="", which stays what the Story
   edition hears. full="table" reads the table itself, row by row, each cell after its column's name (a What column goes without, and ! marks are read as danger
   marks); full="any other words" reads those. The screen shows the prop either way. engine.js fullWords makes the same words, so Listen can light them */
const DMARK=['','one danger mark','two danger marks','three danger marks'];
export function tableWords([H,...R]){return R.map(r=>r.map((c,i)=>!c?'':/^!{1,3}$/.test(c)?DMARK[c.length]:/^what$/i.test(H[i])||!H[i]?c:`${H[i]} ${c}`).filter(Boolean).join(', ')+'.').join(' ')}
const rowsOf=b=>[...b.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(r=>[...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c=>unent(stripTags(c[1],' ')).replace(/\s+/g,' ').trim()));
export function fullSay(html,story){return html.replace(/<prop\s+((?:[^>"]|"[^"]*")*)>([\s\S]*?)<\/prop>/g,(m,at,body)=>{const f=/(?:^|\s)full="([^"]*)"/.exec(at);if(!f)return m;const rest=at.replace(/(^|\s)(?:full|say)="[^"]*"/g,'$1'),was=(/(?:^|\s)say="([^"]*)"/.exec(at)||[])[1]||'';
  return `<prop ${rest.trim()} say="${story?was:f[1]==='table'?tableWords(rowsOf(body)).replace(/"/g,'&quot;'):f[1]}">${body}</prop>`})}
export function segments(html, base, mood){ // mood: on the base voice's own words only, never on a said span
  const own=t=>mood&&mood!=='easy'?{v:base,t,mood}:{v:base,t};
  html=propSpeech(html);
  // a message quoted in bold in the narration and signed with an initial ("...Let's talk Monday. G.</b>") says the name the
  // narration gave that sender just before it ("Garrett's email came in"): a lone letter sounds like a word (2026-10-25)
  html=html.replace(/([.!?]\s+)([A-Z])\.(\s*<\/b>)/g,(m,p,l,e,off)=>{const pre=html.slice(0,off),o=pre.lastIndexOf('<b>');if(o<0)return m;
    const ws=[...pre.slice(0,o).replace(/<[^>]+>/g,' ').matchAll(/\b([A-Z][a-z]{2,})(?:['’]s)?\b/g)].map(x=>x[1]).filter(w=>w[0]===l&&!SIGN_STOP.has(w));
    return ws.length?p+ws[ws.length-1]+'.'+e:m});
  // optional data-tone="Angry, clipped, controlled." on a said span: a per-line delivery cue (never spoken or shown; the engine
  // ignores the attribute). The segment carries it as `tone`; a span without one gives exactly the segment it always did.
  const out=[];const re=/<span class="said"(?: data-who="([^"]+)")?(?: data-tone="([^"]+)")?>([\s\S]*?)<\/span>/g;let last=0,m;
  const clean=s=>unent(s.replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
  while((m=re.exec(html))){const before=clean(html.slice(last,m.index));if(before)out.push(own(before));
    const q=clean(m[3]).replace(/^["“]|["”]$/g,'');if(q)out.push(m[2]?{v:m[1]||base,t:q,tone:unent(m[2]).trim()}:{v:m[1]||base,t:q});last=re.lastIndex}
  const rest=clean(html.slice(last));if(rest)out.push(own(rest));return out;
}
