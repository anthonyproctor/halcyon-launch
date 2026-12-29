// Balanced, unpredictable answer placement. Shared by the app (browser) and the audio builder (node).
(function(G){
  function hash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
  function rng(seed){let a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  function shuffle(arr,r){for(let i=arr.length-1;i>0;i--){const k=Math.floor(r()*(i+1));[arr[i],arr[k]]=[arr[k],arr[i]]}return arr}
  // targets: for n items, each display slot 0..3 used n/4 times (+-1), in shuffled order
  function targets(key,n,mod){mod=mod||4;const t=[],off=hash(key+"#")%mod;for(let i=0;i<n;i++)t.push((i+off)%mod);return shuffle(t,rng(hash(key)))}
  // display order for one item: correct option lands on `target`, others shuffled around it
  function arrange(itemKey,nOpts,correct,target){const others=[...Array(nOpts).keys()].filter(i=>i!==correct);shuffle(others,rng(hash(itemKey)));const out=new Array(nOpts);out[target]=correct;let k=0;for(let p=0;p<nOpts;p++)if(p!==target)out[p]=others[k++];return out}
  const ORD={};
  // groups: [{key, items:[{id, n, correct}]}]
  function build(groups){groups.forEach(g=>{if(!g.items.length)return;const mod=Math.max(2,Math.min(5,...g.items.map(it=>it.n)));/* 5: LSAT quizzes have five choices, so the right one can land on E */const T=targets(g.key,g.items.length,mod);g.items.forEach((it,i)=>{ORD[it.id]=arrange(it.id,it.n,it.correct,T[i]%it.n)})})}
  // perm: a seeded shuffle of 0..n-1 (the final assessment's question order, a new key per attempt)
  // A lesson in two halves (2026-12-24), with story in between. lesson.split = {before: the id of the decision part two comes right before, and which
  // sections part two has: at (the first of them, when it's simply the rest of the lesson) or two (their numbers in lesson.sections, when a section had to
  // change halves so nothing is tested before it's taught)}. one (optional) puts part one's sections in another order. The sections themselves never move in
  // the file, so everything that points at a section by its number still does.
  // The one place that reads it, for the app (engine.js), the narration builder (tools/pages.mjs, book_marks.mjs) and the release gates (tools/coverage/lib.mjs).
  // Gives {one, two (section numbers, in reading order), i (that decision's index), after (the scene the lesson itself follows, -1 = the opening)}, or null: no
  // split, or one that doesn't fit the chapter (every section in exactly one half, and at least one decision in between), and then the lesson plays whole, as before.
  function lessonSplit(c){const L=c&&c.lesson,s=L&&L.split;if(!s)return null;const N=L.sections.length,all=[...Array(N).keys()],after=L.after?c.scenes.findIndex(x=>x.id===L.after):-1,i=c.scenes.findIndex(x=>x.id===s.before);
    const two=s.two||all.filter(k=>k>=s.at),one=s.one||all.filter(k=>!two.includes(k));
    return one.length&&two.length&&[...one,...two].sort((a,b)=>a-b).join()===all.join()&&i>after+1?{one,two,i,after}:null}
  // Story pages between decisions (2026-12-24): chapter.between = [{after: the id of the decision it follows, title, text: [paragraphs]}, ...]. Everyone gets the same page,
  // whatever they picked. A page's id is "b" and that decision's index ("b9"), then "_1", "_2" for more after the same one, so adding a page elsewhere never renames it.
  // The one place that reads it, for the app, tools/pages.mjs and tools/book_marks.mjs. In reading order; a page whose decision isn't in the chapter is left out (check_course names it).
  function placed(c,list,has,letter){const n={};return (list||[]).map(b=>({...b,i:c.scenes.findIndex(x=>x.id===b.after)})).filter(b=>b.i>=0&&Array.isArray(b[has])&&b[has].length).sort((a,b)=>a.i-b.i).map(b=>{const k=n[b.i]=(n[b.i]??-1)+1;return {...b,pid:letter+b.i+(k?"_"+k:"")}})}
  function between(c){return c?placed(c,c.between,"text","b"):[]}
  // Practice sets (2026-12-24): chapter.practice = [{after, title, intro, items: [quiz items]}, ...]. On screen only. Placed like a story page, after it when both follow one decision. Ids "p4", "p4_1"
  function practice(c){return c?placed(c,c.practice,"items","p"):[]}
  // lesson.first:true (2026-12-24): the lesson, or part one of a split one, comes before the chapter's opening. Off by default, and lesson.after wins over it
  function lessonFirst(c){const L=c&&c.lesson;return !!(L&&L.first===true&&!L.after)}
  // Which lesson pages have anything to say: a page of nothing but screen:true sections has no recording, and no mark in the Audiobook. {lesson, lesson2}
  function lessonSpoken(c){const L=c&&c.lesson;if(!L)return {lesson:false,lesson2:false};const S=lessonSplit(c),say=a=>a.some(k=>!L.sections[k].screen);return S?{lesson:say(S.one),lesson2:say(S.two)}:{lesson:!L.sections.length||say(L.sections.map((_,k)=>k)),lesson2:false}}
  // Scene pictures that belong right after one paragraph (2026-12-29, Two Minutes Dead's art-places.js). list: [[picture id, how that paragraph starts, how it ends], ...] for one page.
  // The paragraph is found by its own words, never by counting, so a page whose text changes with the reader's choices can't shift a picture. When no paragraph, or more than one,
  // has those words the picture isn't shown at all, and tests/art_places.test.mjs fails. Gives the same array, same length, with <!--pic:id--> on the end of those paragraphs
  // (engine.js paras draws it), so a hold, a scene break and everything else that counts paragraphs is where it was
  const picPlain=s=>String(s).replace(/<!--.*?-->/g,"").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
  function picSpot(words,start,end){let at=-1;for(let k=0;k<words.length;k++)if(words[k]&&words[k].startsWith(start)&&words[k].endsWith(end)){if(at>=0)return -1;at=k}return at}
  function pictures(text,list){if(!list||!list.length)return text;const W=text.map(picPlain),out=[...text];list.forEach(([id,start,end])=>{const k=picSpot(W,start,end);if(k>=0)out[k]=out[k]+`<!--pic:${id}-->`});return out}
  G.HalcyonOrder={pictures,picPlain,picSpot,lessonSplit,lessonFirst,lessonSpoken,between,practice,build,get:(id,n)=>ORD[id]||[...Array(n).keys()],perm:(key,n)=>shuffle([...Array(n).keys()],rng(hash(key))),_ORD:ORD};
})(typeof window!=="undefined"?window:globalThis);
