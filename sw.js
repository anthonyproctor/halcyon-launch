// Halcyon service worker: app shell offline, opens from the saved copy and refreshes it behind (v113); JSON network first.
const CACHE="halcyon-v275"; // v275 (12/30): Story so far and Where am I? in No Match (1 to 6), Hearth, The Copilot Rollout, Exception Noted and The Appeal; Hearth's who's who matches its recording
// The PMP chapters load from full/v2/ as full/v2/preview.js lists them; chapters added later are cached on first fetch.
// The labs, recaps and exam week reviews of the books on the shelf are in the shell (2026-12-24); the retired PMP books' own (courses/pmp/, courses/salvage/) aren't, they're saved when one is opened.
// The PMP practice exam bank (mock/) stays in the shell although the page no longer loads it at start (courses.js mockFiles): an exam opens offline.
const SHELL=["/", "/config.js", "/profile.js", "/badges.js", "/badges/pmp.js", "/engine.js", "/frame.js", "/assets.js", "/lab.js", "/css/tokens.css", "/css/components.css", "/fonts/newsreader-latin-opsz-normal.woff2", "/fonts/newsreader-latin-opsz-italic.woff2", "/fonts/source-sans-3-latin-wght-normal.woff2", "/fonts/jetbrains-mono-latin-wght-normal.woff2", "/order.js", "/figs.js", "/qtypes.js", "/courses.js", "/upcoming.js", "/courses/pilot/labs.js", "/courses/pilot/recaps.js", "/courses/pilot/review.js", "/courses/pilot/guide.js", "/courses/cphims/review.js", "/courses/cphims/recaps.js", "/courses/cisa/review.js", "/courses/cisa/recaps.js", "/courses/asep/review.js", "/courses/asep/recaps.js", "/courses/gh300/review.js", "/courses/gh300/recaps.js", "/courses/lsat/review.js", "/courses/lsat/recaps.js", "/courses/afoqt/review.js", "/courses/rally/labs.js", "/courses/rally/recaps.js", "/courses/heist/labs.js", "/courses/heist/recaps.js", "/courses/heist/guide.js", "/courses/rally/review.js", "/courses/heist/review.js", "/courses/rally/guide.js", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/full/v2/preview.js", "/full/v2/cast.js", "/full/v2/ch01.js", "/full/v2/ch02.js", "/full/v2/ch03.js", "/full/v2/ch04.js", "/full/v2/ch05.js", "/full/v2/ch06.js", "/full/v2/ch07.js", "/full/v2/ch08.js", "/full/v2/ch09.js", "/full/v2/ch10.js", "/full/v2/ch11.js", "/full/v2/ch12.js", "/full/v2/ch13.js", "/full/v2/ch14.js", "/full/v2/ch15.js", "/courses/cphims/guide.js", "/courses/cphims/map.js", "/mock/business.js", "/mock/people.js", "/mock/process.js", "/mock/form2_people.js", "/mock/form2_process.js", "/mock/form2_business.js"];
const AUDIO_CACHE="halcyon-offline-audio"; // saved chapters (engine.js "save for offline"): never named by a version, never deleted on activate
const META="/__offline/meta.json";
const EXTRA=["/qa.js","/fonts/source-sans-3-latin-wght-italic.woff2","/audio-manifest.json","/audio/v2/audiobook.json","/audio/v2/bookmarks.json"]; // best effort, so one missing file can't stop an install
let SAVED=null,LAST=null; // SAVED: mp3 URL (no query) -> the saved key, or null until read; LAST: the file being played, so a run of Range requests doesn't reopen it
async function savedIndex(){const c=await caches.open(AUDIO_CACHE),m=new Map();for(const q of await c.keys()){const u=new URL(q.url);if(/\.mp3$/i.test(u.pathname))m.set(u.origin+u.pathname,q.url)}
  try{const r=await c.match(META);if(r){const j=await r.json();Object.values(j.items||{}).forEach(x=>{if(x.alias&&x.url)m.set(x.alias,x.url)})}}catch(e){}SAVED=m;return m}
let SAVED_P=savedIndex().catch(()=>new Map());
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).then(()=>Promise.all(EXTRA.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
// the newest older version stays until warm has refilled this one, so going offline right after an update still finds every book
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>{const old=ks.filter(k=>k!==CACHE&&k!==AUDIO_CACHE).sort((a,b)=>(parseInt(a.replace(/\D/g,""))||0)-(parseInt(b.replace(/\D/g,""))||0)),keep=old[old.length-1];return Promise.all(old.filter(k=>k!==keep).map(k=>caches.delete(k)))}).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{const d=e.data||{};if(d.type==="offline-changed"){LAST=null;e.waitUntil(SAVED_P=savedIndex().catch(()=>new Map()))}else if(d.type==="warm"&&Array.isArray(d.urls))e.waitUntil(warm(d.urls))});
async function warm(urls){const c=await caches.open(CACHE);let i=0,ok=true;const go=async()=>{while(i<urls.length){const u=urls[i++];try{if(new URL(u).origin!==location.origin)continue;const json=/\.json$/.test(u);if(!json&&await c.match(u))continue;const r=await fetch(u,{cache:json?"no-cache":"default"});if(fits({url:u},r))await c.put(u,r);else if(r.status>=500)ok=false}catch(x){ok=false}}};
  await Promise.all([go(),go(),go(),go()]);if(ok){const ks=await caches.keys(),v=k=>parseInt(k.replace(/\D/g,""))||0;await Promise.all(ks.filter(k=>k!==CACHE&&k!==AUDIO_CACHE&&v(k)<v(CACHE)).map(k=>caches.delete(k)))}} // only older versions: a newer one may be installing right now
// a saved mp3, whole or in part. iOS asks for bytes=0-1 first and won't play without a true 206 and Content-Range.
async function ranged(res,url,range){const blob=LAST&&LAST.url===url?LAST.blob:await res.blob();LAST={url,blob};const size=blob.size,H={"Content-Type":"audio/mpeg","Accept-Ranges":"bytes","Cache-Control":"no-store"},m=/^bytes=(\d*)-(\d*)$/.exec((range||"").trim());
  if(!m||(!m[1]&&!m[2]))return new Response(blob,{status:200,headers:{...H,"Content-Length":String(size)}});
  let a,b;if(!m[1]){a=Math.max(0,size-(+m[2]));b=size-1}else{a=+m[1];b=m[2]?Math.min(+m[2],size-1):size-1}
  if(a>=size||a>b)return new Response(null,{status:416,headers:{...H,"Content-Range":`bytes */${size}`}});
  return new Response(blob.slice(a,b+1,"audio/mpeg"),{status:206,headers:{...H,"Content-Length":String(b-a+1),"Content-Range":`bytes ${a}-${b}/${size}`}})}
async function savedAudio(req,key){const idx=SAVED||await SAVED_P,hit=idx.get(key),c=hit&&await caches.open(AUDIO_CACHE),r=c&&await c.match(hit);return r?ranged(r,hit,req.headers.get("range")):fetch(req)}
// offline: this version, then anything older
async function fromCache(req){const opt={ignoreVary:true},c=await caches.open(CACHE);return (await c.match(req,opt))||(await caches.match(req,opt))||null}
// a copy only goes in the cache if it is what was asked for: a script must be JavaScript, a page HTML. A captive portal answers every
// address with its own web page and a 200, and that page saved as engine.js would break the next open.
function fits(req,r){if(!r||!r.ok||r.status!==200||r.redirected)return false;const p=new URL(req.url).pathname,t=(r.headers.get("content-type")||"").toLowerCase();
  if(/\.m?js$/.test(p))return /javascript|ecmascript/.test(t);if(/\.css$/.test(p))return t.includes("css");if(/\.json$/.test(p))return t.includes("json");if(req.mode==="navigate"||p==="/")return t.includes("html");return !t.includes("html")}
async function miss(req){if(req.mode==="navigate"){const c=await caches.open(CACHE);return (await c.match("/"))||(await caches.match("/"))||new Response("Offline",{status:503})}return new Response("",{status:503,statusText:"Offline"})} // never the app's HTML in place of a script or JSON
/* a weak signal: the connection opens and nothing comes back. After one request has had to fall back, the next ones show what's on the phone at once for a while and still try the network behind it. */
let SLOW_UNTIL=0;
// a saved copy handed out because the network didn't answer says so (x-halcyon-cache), so the engine can ask again later (audio-manifest.json)
function saved(r){const h=new Headers(r.headers);h.set("x-halcyon-cache","saved");return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})}
function netFirst(req,wait){return new Promise(ok=>{let done=false;const slow=Date.now()<SLOW_UNTIL,t=setTimeout(async()=>{const c=await fromCache(req);if(c&&!done){done=true;SLOW_UNTIL=Date.now()+30000;ok(saved(c))}},slow?0:(wait||4000)); // a connection that hangs counts as offline once there's a copy to show
  fetch(req).then(r=>{clearTimeout(t);SLOW_UNTIL=0;if(fits(req,r)){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c)).catch(()=>{})}if(!done){done=true;ok(r)}}).catch(async()=>{clearTimeout(t);if(done)return;done=true;const c=await fromCache(req);ok(c?saved(c):await miss(req))})})}
/* v109: open from the saved copy. The page, scripts, styles, fonts and pictures this version has saved are answered from it at once, and
   fetched again behind it (at most once a minute per file, given up after 30 seconds on a connection that hangs). The fresh copy
   replaces the saved one and takes effect on the next open, so a weak signal never means a slow open. A file this version hasn't saved
   yet goes network first as before (netFirst, with the hung connection fallback). A new sw.js still installs, takes over and refills as
   before, and its new cache starts from fresh copies; a file changed without a new CACHE version arrives one open later. */
const REVAL=new Map(),REVAL_AT=new Map(); // a file checked in the last minute isn't checked again: a burst of opens doesn't refetch the shell each time or crowd out warm
function revalidate(req){const k=req.url;if(REVAL.has(k))return REVAL.get(k);if(Date.now()-(REVAL_AT.get(k)||0)<60000)return Promise.resolve();REVAL_AT.set(k,Date.now());const ac=new AbortController(),t=setTimeout(()=>ac.abort(),30000);
  const p=fetch(new Request(k,{credentials:"same-origin",cache:"no-cache",signal:ac.signal})).then(async r=>{if(fits(req,r))await (await caches.open(CACHE)).put(req,r)}).catch(()=>{}).finally(()=>{clearTimeout(t);REVAL.delete(k)});
  REVAL.set(k,p);return p}
function fromThis(req){return caches.open(CACHE).then(c=>c.match(req,{ignoreVary:true})).catch(()=>null)} // this version's copy only: an older version's file may not fit this version's code
self.addEventListener("fetch",e=>{
  const req=e.request,u=new URL(req.url);if(req.method!=="GET")return;
  if(/\.mp3$/i.test(u.pathname)){const key=u.origin+u.pathname;if(req.cache==="no-store")return; /* a save (engine.js offPull): decided right here, even in the moment after a restart before SAVED is read, so a long download never runs through this worker */ if(SAVED&&!SAVED.has(key))return;e.respondWith(savedAudio(req,key));return} // not saved: straight to the network, on this site or the audio host, exactly as streaming always worked
  if(u.origin!==location.origin||u.pathname.startsWith("/api/"))return;
  if(u.pathname.startsWith("/__offline/")){e.respondWith(caches.open(AUDIO_CACHE).then(c=>c.match(req)).then(r=>r||new Response("",{status:404})));return} // a saved chapter's own text
  if(/(^|\/)audio\//.test(u.pathname)&&!/\/(audiobook|bookmarks)\.json$/.test(u.pathname))return; // timings and episodes stay out of this cache: a saved chapter keeps its own copy
  // JSON stays network first: audio-manifest.json, audiobook.json and bookmarks.json have to match the audio. The manifest holds up the
  // app's start, so it waits 1.5 seconds before the saved copy (marked saved, so the engine fetches it again before it plays anything)
  if(/\.json$/i.test(u.pathname)){e.respondWith(netFirst(req,u.pathname==="/audio-manifest.json"?1500:4000));return}
  const hit=fromThis(req);e.respondWith(hit.then(r=>r||netFirst(req)));e.waitUntil(hit.then(r=>r?revalidate(req):null));
});
