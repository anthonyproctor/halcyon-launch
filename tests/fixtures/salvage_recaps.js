// A small recaps file for No Cure, No Pay, in the shape of full/v2/recaps.js, for tests/catch_up.spec.mjs. The words are the test's own.
// Every line carries its page (FIX c1 s3 ...), so a test can look for a later page's line that must not be there.
(function(){const pids=["open","lesson",...Array.from({length:12},(_,i)=>"s"+i),"end"],R={version:"fixture",pids,people:{jory:{name:"Jory",lines:[[1,"open","Fixture line for Jory."]]}},ch:{}};
for(const n of [1,2]){R.ch[n]={before:["FIX before one."],previously:()=>["FIX previously "+n+"."],calls:[],notes:{},pages:{}};
  pids.forEach(p=>R.ch[n].pages[p]={here:"FIX here c"+n+" "+p,short:["FIX short c"+n+" "+p+"."],full:["FIX full c"+n+" "+p+"."],who:["jory"]})}
R.here=(n,p)=>R.ch[n].pages[p].here;R.previously=n=>n===1?R.ch[1].before.slice():R.ch[n].previously();
R.recap=(n,p)=>{const g=R.ch[n]&&R.ch[n].pages[p];return g?{pid:p,here:g.here,short:g.short,full:p==="open"?R.previously(n):g.full,who:g.who.map(id=>({id,name:R.people[id].name,line:R.people[id].lines[0][2]})),note:null}:null};
window.HALCYON_RECAPS=R})();
