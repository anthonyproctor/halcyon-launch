/* Picture figures for exam items (Commission, the AFOQT course, 2026-11-07): Instrument Comprehension dials and aircraft, Block Counting piles,
   Table Reading grids. Pure string builders with no DOM, so the engine (engine.js figChart and optHTML), tools/voices.mjs, tools/check_course.mjs
   and the node tests all draw, speak and check them the same way. Every kind is <prop type="chart" kind="..."> with these attributes:
   kind="dials"   bank (degrees, left negative), pitch (degrees, climb positive), heading (0 to 359): an attitude indicator and a compass side by side.
                  The horizon card turns and slides; the aircraft symbol and the bank pointer at the top of the case stay fixed, so in a left bank the
                  pointer sits left of the card's zero index, and in a climb the horizon sits below the aircraft symbol. The compass needle points at the heading.
   kind="plane"   heading, bank, pitch, optional elev (the look down angle, default 4, so wings in level flight show as thin plates rather than a line): a small aircraft for an answer option, seen by an observer
                  who looks north from about the aircraft's altitude (east is on the right), so heading 270 flies left and heading 180 points the nose at the viewer.
                  look="official" (2026-12-24): the plain face the test uses. Light above the horizon and dark below in both themes, no pitch ladder, a white
                  triangle fixed at the top inside the ring and a black one on the turning ring at zero (it moves toward the high wing), a dot on the ring at 45
                  each way, ticks at 15, 30, 60, 75 and 90, a dot and two wings for the airplane. show="attitude" draws that dial alone (the drills).
   kind="blocks"  boxes="x,y,z,w,d,h;..." (corner and size per block, z up) and labels="1:0,2:5" (block number : box index): an isometric pile.
                  Standing, flat and lying blocks mix freely: a box is any size. from="low,high" picks the corner it's seen from (X then Y, each low or high; high,high
                  when it's left out). The view turns, it never mirrors. mark="3,7" tints those boxes. apart="4" draws box 4 with only the boxes that touch it,
                  each slid straight away from the face they share. hit="1" puts data-b="n" on each box's faces, so a tap can find it. Box numbers count from 0.
                  touches(boxes,i) lists the boxes that share part of a face with box i (corner and edge contact don't count).
   kind="xytable" seed (an integer) and n (default 10): a grid with X across from -n to n and Y down from n to -n; xyVal(seed,x,y) is a cell's value.
   kind="scatter" seed and n (5 to 17, default 17), 2026-12-24: the Table Reading grid as the test has it, 35 by 35 scattered numbers from 10 to 99, no two that touch
                  within 3 of each other, so a grid can't be guessed from position (scatterVal). Ruled labels on all four sides. at="x,y" colors a column, a row and
                  where they meet, alt="x,y;x,y" outlines other cells (feedback only). A wide screen shows it whole; a narrow one pans it under the thumb with
                  both label strips in place, and mount() starts it in the middle, or on at. card="rally" n="17" draws the book's own printed card
                  (HALCYON_DATA.rally.card, 35 strings of 35 two digit numbers) the same way, and works on kind="xytable" too.
   kind="road"    2026-12-24: a box off a rally road book. total and since (kilometers in all, and since the last box), turn (one of TURNS: straight, left, right, bear left,
                  bear right, hard left, hard right, keep left, keep right, cross), heading (0 to 359, optional) and marks (0 to 3 danger marks). More than one box:
                  rows="8.04,0.36,left,310,0;8.40,0.36,cross,275,1" (a heading may be left empty). A small arrow map from the ball, the way a road book draws it.
   kind="sketch"  2026-12-24: a plain teaching drawing, picked with show= (one of SKETCHES): "balance" (an airplane on a seesaw), "axes" (roll, pitch, yaw),
                  "parallel" (two level lines and one across), "right" (a 3, 4, 5 triangle on a grid), "cars" (add the speeds, or subtract them), "forces" (lift, weight, thrust, drag),
                  "wing" (chord line, relative wind, angle of attack), "copter" (collective, cyclic, pedals), "lights" (red, green and white, and who sees which),
                  "line" (an inequality on a number line), "machines" (one function inside another), "slopes" (four of them on one grid), "snug" (circle in a square, square in a
                  circle), "cone" (inside its can), "runway" (its paint, from above),
                  "signs" (the four colors), "pattern" (the box and its legs), "airspace" (A to G from the side), "lever" (300 at 1 and 100 at 3),
                  "circuits" (series and parallel, one bulb burned out), "moon" (its eight spots), "table" (chapter 12's road in five pieces),
                  "down" (the helicopter on its side), "test" (every part as wide as its minutes) and "shapes"
                  (the six on the formula sheet and the right triangle that isn't: small drawings that wrap, two across on a phone and three on a wide page). Nothing to set but show and title.
   Project charts (PMP, 2026-12-21), each with a title; docs/QUESTION_TYPES.md has one example of each:
   kind="grid"      items="Mayor:9,8;Vendor:3,2" (power, interest, 0 to 10): the power and interest grid. names="no" leaves out the four strategies
   kind="heat"      items="R1:4,5" (probability, impact, 1 to 5), optional low and high score limits. names="no" leaves out scores and zones
   kind="burndown"  left="40,36,30", optional days, per ("Day") and unit ("points"). kind="burnup" done="0,6,14" scope="40" or one a step
   kind="tree"      tree="Build:-120|Strong demand,0.6,300|Weak demand,0.4,80;Wait:0", optional unit ("$") and scale ("K")
   kind="fishbone"  effect="Late parts" causes="People:New crew,No backup;Tools:Old scanner"
   scan(x) lists the problems in every chart prop found in any text inside x (a chapter, a case).
   draw(a) returns {svg,say} or null for other kinds; say(a) is the reading in words (the svg's aria-label, and what narration speaks);
   mount(root) runs after a figure lands on the page (it only touches scatter grids); check(a,{option}) lists problems with a figure's attributes. */
(function(W){
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const D=Math.PI/180,r1=x=>Math.round(x*10)/10,P=(x,y)=>r1(x)+","+r1(y),N=v=>v===undefined||String(v).trim()===""?NaN:+v,num=v=>Number.isFinite(N(v))?N(v):0;
const PLANS=["grid","heat","burndown","burnup","tree","fishbone"],KINDS=new Set(["dials","plane","blocks","xytable","scatter","road","sketch",...PLANS]);let uid=0;
const PTS=["north","northeast","east","southeast","south","southwest","west","northwest"];
const norm=h=>((Math.round(h)%360)+360)%360;
function hdgSay(h){h=norm(h);const t=String(h).padStart(3,"0");return h%45===0?`heading ${PTS[h/45]}, ${t}`:`heading ${t}`}
function attSay(b,p){const bs=b?`banked ${Math.abs(b)} degrees ${b<0?"left":"right"}`:"wings level",ps=p>0?`climbing ${p} degrees`:p<0?`diving ${-p} degrees`:"nose level";
  return !b&&!p?"straight and level":`${ps}, ${bs}`}
const svgOf=(cls,vb,say,inner)=>`<svg viewBox="${vb}" role="img" aria-label="${esc(say)}" class="fchart fpic ${cls}">${inner}</svg>`;

/* ---- Instrument Comprehension: the two dials ---- */
// the official looking face: drawn fresh from the list in the header, never traced. ofs, ofg and ofl keep their light and dark in both themes
function dialsPlain(a){const b=num(a.bank),p=num(a.pitch),h=norm(num(a.heading)),only=a.show==="attitude",id="fai"+(++uid),pk=Math.max(-28,Math.min(28,p))*3.2,at=(t,r)=>[Math.sin(t*D)*r,-Math.cos(t*D)*r];
  const say=`Attitude indicator: ${attSay(b,p)}.${only?"":` Compass: ${hdgSay(h)}.`}`,tick=(t,r0,r1,c)=>{const [x1,y1]=at(t,r0),[x2,y2]=at(t,r1);return Ln(x1,y1,x2,y2,c)};
  let ring=`<polygon points="0,-101 -9,-118 9,-118" class="ofk"/>`;[15,30,60,75,90].forEach(t=>[t,-t].forEach(s=>ring+=tick(s,102,s%30?110:115,"oft")));[45,-45].forEach(t=>{const [x,y]=at(t,109);ring+=`<circle cx="${r1(x)}" cy="${r1(y)}" r="4.5" class="ofk"/>`});
  const ai=`<g transform="translate(130,126)"><defs><clipPath id="${id}"><circle r="98"/></clipPath></defs><circle r="122" class="ofr"/><g transform="rotate(${r1(-b)})"><g clip-path="url(#${id})"><g transform="translate(0,${r1(pk)})"><rect x="-240" y="-400" width="480" height="400" class="ofs"/><rect x="-240" y="0" width="480" height="400" class="ofg"/>`+
    `<line x1="-240" x2="240" y1="0" y2="0" class="ofh"/></g></g>${ring}</g><circle r="98" class="ofc"/><polygon points="0,-97 -10,-78 10,-78" class="ofw"/><path d="M-66 0H-20M20 0H66" class="ofaw"/><path d="M-66 0H-20M20 0H66" class="ofa"/><circle r="6" class="ofad"/></g>`;
  let card="";for(let t=0;t<360;t+=45)if(t%90)card+=tick(t,84,98,"oft");["N","E","S","W"].forEach((l,i)=>{const [x,y]=at(i*90,82);card+=T(x,y+9,l,"ofl","middle")});
  const hi=only?"":`<g transform="translate(394,126)"><circle r="122" class="ofr"/><circle r="98" class="off"/>${card}<g transform="rotate(${h})"><path d="M0 58V-34" class="ofn"/><polygon points="0,-62 13,-30 -13,-30" class="ofk"/></g><circle r="6" class="ofk"/></g>`;
  return {svg:svgOf("fk-dials fk-off"+(only?" fk-one":""),only?"0 0 260 252":"0 0 524 252",say,ai+hi),say}}
function dials(a){if(a.look==="official")return dialsPlain(a);const b=num(a.bank),p=num(a.pitch),h=num(a.heading),k=3.2,id="fai"+(++uid),pk=Math.max(-28,Math.min(28,p))*k;
  const say=`Attitude indicator: ${attSay(b,p)}. Compass: ${hdgSay(h)}.`;
  let ladder="";[-20,-10,10,20].forEach(d=>{ladder+=`<line x1="${d%20?-14:-24}" x2="${d%20?14:24}" y1="${-d*k}" y2="${-d*k}" class="fhz fthin"/>`});
  let ring="";[-60,-45,-30,-20,-10,10,20,30,45,60].forEach(t=>{const L=t%30===0?16:9,s=Math.sin(t*D),c=Math.cos(t*D);ring+=`<line x1="${r1(s*98)}" y1="${r1(-c*98)}" x2="${r1(s*(98-L))}" y2="${r1(-c*(98-L))}" class="fhz"/>`});
  let card="";for(let t=0;t<360;t+=10){const L=t%30===0?14:7,s=Math.sin(t*D),c=Math.cos(t*D);card+=`<line x1="${r1(s*98)}" y1="${r1(-c*98)}" x2="${r1(s*(98-L))}" y2="${r1(-c*(98-L))}" class="fhz${t%30?" fthin":""}"/>`}
  ["N","E","S","W"].forEach((l,i)=>{const s=Math.sin(i*90*D),c=Math.cos(i*90*D);card+=`<text x="${r1(s*70)}" y="${r1(-c*70+8)}" text-anchor="middle" class="fdl">${l}</text>`});
  const ai=`<g transform="translate(130,122)"><defs><clipPath id="${id}"><circle r="98"/></clipPath></defs><g clip-path="url(#${id})"><g transform="rotate(${r1(-b)})">`+
    `<g transform="translate(0,${r1(pk)})"><rect x="-240" y="-400" width="480" height="400" class="fsky"/><rect x="-240" y="0" width="480" height="400" class="fgnd"/><line x1="-240" x2="240" y1="0" y2="0" class="fhz fhzl"/>${ladder}</g>`+
    `${ring}<polygon points="0,-97 -8,-82 8,-82" class="fidx"/></g></g><circle r="99" class="fcase"/>`+
    `<polygon points="0,-99 -8,-113 8,-113" class="fptr"/><path d="M-62 0H-20L-10 11L0 0L10 11L20 0H62" class="facs"/><circle r="4" class="facd"/></g>`;
  const hi=`<g transform="translate(390,122)"><circle r="99" class="fcase fcard"/>${card}<g transform="rotate(${r1(norm(h))})"><polygon points="0,-84 10,-60 3.5,-60 3.5,34 -3.5,34 -3.5,-60 -10,-60" class="fndl"/></g><circle r="6" class="facd"/></g>`;
  const lab=`<text x="130" y="254" text-anchor="middle">Attitude</text><text x="390" y="254" text-anchor="middle">Compass</text>`;
  return {svg:svgOf("fk-dials","0 0 520 264",say,ai+hi+lab),say}}

/* ---- Instrument Comprehension: an aircraft picture. Body axes: f forward, r right wing, u up. World: E east, U up, N north.
   The observer looks north from a little above (elev), orthographic, faces sorted far to near (painter's order). ---- */
const SOL=[],PLT=[];
(function model(){const ring=(x,rad)=>[...Array(8)].map((_,i)=>[x,rad*Math.cos((i+.5)*Math.PI/4),rad*Math.sin((i+.5)*Math.PI/4)]);
  const rs=[ring(-4.7,.24),ring(-1.6,.58),ring(2.9,.58),ring(4.3,.27)],tip=[5.0,0,-.03];
  for(let s=0;s<3;s++)for(let i=0;i<8;i++){const j=(i+1)%8,A=rs[s],B=rs[s+1],x=(A[i][0]+B[i][0])/2;SOL.push({p:[A[i],A[j],B[j],B[i]],c:[x,0,0]})}
  for(let i=0;i<8;i++)SOL.push({p:[rs[3][i],rs[3][(i+1)%8],tip],c:[4.4,0,0],nose:1}); // the nose cone is dark (a radome), so a nose toward the viewer reads
  SOL.push({p:rs[0].slice().reverse(),c:[-4.2,0,0],noz:1}); // the tail end is an open nozzle, so a tail toward the viewer reads
  const cp=[[3.3,-.3,.42],[1.0,-.36,.48],[1.5,0,.9],[2.75,0,.98],[3.3,.3,.42],[1.0,.36,.48]],cc=[2.1,0,.5]; // canopy: a small tent on the nose
  [[0,1,2,3],[4,3,2,5],[0,3,4],[1,5,2]].forEach(f=>SOL.push({p:f.map(i=>cp[i]),c:cc,can:1}));
  const half=(sg,root0,root1,tip0,tip1,rr,rt,u)=>PLT.push({p:[[root0,sg*rr,u],[tip0,sg*rt,u],[tip1,sg*rt,u],[root1,sg*rr,u]]});
  [1,-1].forEach(sg=>{half(sg,1.1,-.9,-.5,-1.5,.5,5.1,-.08);half(sg,-3.5,-4.6,-4.25,-4.75,.22,1.95,.08)});
  PLT.push({p:[[-2.9,0,.45],[-4.15,0,2.2],[-4.75,0,2.2],[-4.7,0,.2]],fin:1})})();
function plane(a){const h=num(a.heading)*D,p=num(a.pitch)*D,b=num(a.bank)*D,e=(a.elev===undefined?4:num(a.elev))*D,S=15;
  const sh=Math.sin(h),ch=Math.cos(h),sp=Math.sin(p),cp=Math.cos(p),sb=Math.sin(b),cb=Math.cos(b);
  const F=[sh*cp,sp,ch*cp],R0=[ch,0,-sh],U0=[-sh*sp,cp,-ch*sp],Rv=R0.map((v,i)=>v*cb-U0[i]*sb),Uv=U0.map((v,i)=>v*cb+R0[i]*sb);
  const se=Math.sin(e),ce=Math.cos(e);
  const V=([f,r,u])=>{const E=f*F[0]+r*Rv[0]+u*Uv[0],U=f*F[1]+r*Rv[1]+u*Uv[1],Nn=f*F[2]+r*Rv[2]+u*Uv[2];return [E,U*ce+Nn*se,Nn*ce-U*se]};
  const Lt=(v=>{const m=Math.hypot(...v);return v.map(x=>x/m)})([-.45,.8,-.55]),upV=(()=>{const o=V([0,0,0]),t=V([0,0,1]);return t.map((x,i)=>x-o[i])})();
  const sub=(x,y)=>x.map((v,i)=>v-y[i]),dot=(x,y)=>x[0]*y[0]+x[1]*y[1]+x[2]*y[2];
  const newell=q=>{let n=[0,0,0];q.forEach((c,i)=>{const d=q[(i+1)%q.length];n[0]+=(c[1]-d[1])*(c[2]+d[2]);n[1]+=(c[2]-d[2])*(c[0]+d[0]);n[2]+=(c[0]-d[0])*(c[1]+d[1])});const m=Math.hypot(...n)||1;return n.map(x=>x/m)};
  const out=[];
  SOL.forEach(f=>{const q=f.p.map(V),n=newell(q),ctr=q.reduce((s,c)=>s.map((v,i)=>v+c[i]/q.length),[0,0,0]);let m=n;if(dot(m,sub(ctr,V(f.c)))<0)m=m.map(x=>-x);
    if(m[2]>.02)return;out.push({q,z:ctr[2],l:Math.max(0,dot(m,Lt)),can:f.can||f.nose,noz:f.noz})});
  PLT.forEach(f=>{const q=f.p.map(V);let m=newell(q),under=false;if(m[2]>0)m=m.map(x=>-x);if(!f.fin)under=dot(m,upV)<0;
    out.push({q,z:q.reduce((s,c)=>s+c[2],0)/q.length,l:Math.max(0,dot(m,Lt)),under,fin:f.fin})});
  out.sort((x,y)=>y.z-x.z);
  const g=out.map(o=>{const pct=o.can?0:Math.round(o.under||o.fin?8+30*o.l:30+70*o.l);
    return `<polygon points="${o.q.map(c=>P(c[0]*S,-c[1]*S)).join(" ")}" class="fpl${o.can?" fcan":o.noz?" fnoz":o.fin?" ffin":""}"${o.can||o.noz?"":` style="fill:color-mix(in srgb,var(--plhi) ${pct}%,var(--pllo))"`}/>`}).join("");
  const say=`Aircraft ${attSay(num(a.bank),num(a.pitch))}, ${hdgSay(num(a.heading))}.`;
  return {svg:svgOf("fk-plane","-100 -82 200 164",say,g),say}}

/* ---- Block Counting ---- */
function parseBoxes(s){if(Array.isArray(s))return s;return String(s||"").split(";").map(t=>t.trim()).filter(Boolean).map(t=>t.split(",").map(Number)).map(v=>v.length===6&&v.every(Number.isFinite)?{x:v[0],y:v[1],z:v[2],w:v[3],d:v[4],h:v[5]}:null)}
const ov=(a0,a1,b0,b1)=>Math.min(a1,b1)-Math.max(a0,b0),EPS=1e-9;
const ovs=(A,C)=>[ov(A.x,A.x+A.w,C.x,C.x+C.w),ov(A.y,A.y+A.d,C.y,C.y+C.d),ov(A.z,A.z+A.h,C.z,C.z+C.h)];
// the boxes sharing part of a face with box i: flush on one axis, a positive overlap on the other two
function touches(boxes,i){const B=parseBoxes(boxes),A=B[i];if(!A)return [];return B.map((_,j)=>j).filter(j=>{if(j===i||!B[j])return false;const o=ovs(A,B[j]);return o.filter(v=>Math.abs(v)<EPS).length===1&&o.filter(v=>v>EPS).length===2})}
const floating=boxes=>{const B=parseBoxes(boxes);return B.map((A,i)=>i).filter(i=>{const A=B[i];if(!A||A.z<=EPS)return false;return !B.some(C=>C&&C!==A&&Math.abs(C.z+C.h-A.z)<EPS&&ov(A.x,A.x+A.w,C.x,C.x+C.w)>EPS&&ov(A.y,A.y+A.d,C.y,C.y+C.d)>EPS)})};
const overlapping=boxes=>{const B=parseBoxes(boxes),o=[];B.forEach((A,i)=>B.forEach((C,j)=>{if(j>i&&A&&C&&ovs(A,C).every(v=>v>EPS))o.push([i,j])}));return o};
const parseLabels=s=>String(s||"").split(",").map(t=>t.trim()).filter(Boolean).map(t=>{const [n,i]=t.split(":").map(x=>x.trim());return {n,i:+i}});
// isometric: x runs down to the right, y down to the left, z up. Seen from +x +y +z: the top, +x and +y faces show.
const ISO=(x,y,z)=>[(x-y)*.866,(x+y)*.5-z];
function blockOrder(B){const behind=(A,C)=>A.x+A.w<=C.x+EPS||A.y+A.d<=C.y+EPS||A.z+A.h<=C.z+EPS,left=B.map((_,i)=>i),o=[];
  while(left.length){let k=left.findIndex(i=>left.every(j=>j===i||!behind(B[j],B[i])||behind(B[i],B[j])));if(k<0)k=0;o.push(left.splice(k,1)[0])}return o}
const B0=a=>parseBoxes(a.boxes).filter(Boolean);
const hexOf=A=>{const x1=A.x+A.w,y1=A.y+A.d,z1=A.z+A.h;return [[A.x,A.y,z1],[x1,A.y,z1],[x1,A.y,A.z],[x1,y1,A.z],[A.x,y1,A.z],[A.x,y1,z1]].map(c=>ISO(...c))};
const inside=(pt,poly)=>{let s=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],c=(b[0]-a[0])*(pt[1]-a[1])-(b[1]-a[1])*(pt[0]-a[0]);if(Math.abs(c)<1e-6)return false;if(s&&Math.sign(c)!==s)return false;s=Math.sign(c)}return true};
// from="low,high": the corner a pile is seen from, X then Y. The pile turns until that corner is nearest, so left stays left of right
const cornerOf=s=>{const m=/^\s*(low|high)\s*,\s*(low|high)\s*$/.exec(s??"high,high");return m?[m[1],m[2]]:null};
function turned(B,s){const [x,y]=cornerOf(s)||["high","high"];if(x==="high"&&y==="high")return B;
  return B.map(A=>A&&(x==="low"&&y==="low"?{...A,x:-A.x-A.w,y:-A.y-A.d}:x==="low"?{...A,x:A.y,y:-A.x-A.w,w:A.d,d:A.w}:{...A,x:-A.y-A.d,y:A.x,w:A.d,d:A.w}))}
// where the blocks that touch box i sit, as the picture shows them: [words, box numbers], the way the lessons say it
const SIDES=[["under it",2,-1],["on top",2,1],["at its left front",1,1],["at its right front",0,1],["behind on the left",0,-1],["behind on the right",1,-1]];
function sides(boxes,i,from){const B=turned(parseBoxes(boxes),from),A=B[i],lo=["x","y","z"],sz=["w","d","h"],T=touches(B,i);return SIDES.map(([w,ax,s])=>[w,T.filter(j=>{const C=B[j];return Math.abs(s>0?C[lo[ax]]-A[lo[ax]]-A[sz[ax]]:C[lo[ax]]+C[sz[ax]]-A[lo[ax]])<EPS}),ax,s])}
// which boxes show at all from that corner: a block nobody can see still counts, so the drills ask for it by number
function shown(boxes,from){const B=turned(parseBoxes(boxes),from),ord=blockOrder(B),pos=new Map(ord.map((b,k)=>[b,k])),g=[...Array(9)].map((_,k)=>(k+.5)/9);
  return B.map((A,i)=>{const later=ord.slice(pos.get(i)+1).map(j=>hexOf(B[j])),x1=A.x+A.w,y1=A.y+A.d,z1=A.z+A.h;return [(u,v)=>ISO(A.x+u*A.w,A.y+v*A.d,z1),(u,v)=>ISO(x1,A.y+u*A.d,A.z+v*A.h),(u,v)=>ISO(A.x+u*A.w,y1,A.z+v*A.h)].some(f=>g.some(u=>g.some(v=>{const c=f(u,v);return !later.some(h=>inside(c,h))})))})}
const GAP=.6;
function blockLayout(a){const all=turned(parseBoxes(a.boxes).filter(Boolean),a.from),ap=given(a.apart)&&all[+a.apart]?+a.apart:-1,ids=all.map((_,i)=>i),keep=ap<0?ids:[ap,...touches(all,ap)].sort((p,q)=>p-q);
  const B=all.slice();if(ap>=0)sides(all,ap).forEach(([,L,ax,s])=>L.forEach(j=>{const k=["x","y","z"][ax];B[j]={...B[j],[k]:B[j][k]+s*GAP}}));
  const ord=blockOrder(keep.map(i=>B[i])).map(k=>keep[k]),pos=new Map(ord.map((b,k)=>[b,k])),L=parseLabels(a.labels).filter(l=>ap<0||keep.includes(l.i));
  // a label goes on the numbered block's face that shows the most (the top first): a 7 by 7 sample of each face, minus the points a block drawn
  // later covers, and the visible sample nearest the middle of what shows
  const spots=L.map(({n,i})=>{const A=B[i];if(!A)return {n,i,pt:null,hidden:true};const x1=A.x+A.w,y1=A.y+A.d,z1=A.z+A.h,later=ord.slice(pos.get(i)+1).map(j=>hexOf(B[j])),g=[...Array(7)].map((_,k)=>(k+.5)/7);
    const faces=[(u,v)=>ISO(A.x+u*A.w,A.y+v*A.d,z1),(u,v)=>ISO(x1,A.y+u*A.d,A.z+v*A.h),(u,v)=>ISO(A.x+u*A.w,y1,A.z+v*A.h)].map(f=>g.flatMap(u=>g.map(v=>f(u,v))).filter(c=>!later.some(h=>inside(c,h))));
    const best=faces[0].length>=20?faces[0]:faces.reduce((m,f)=>f.length>m.length?f:m,[]);if(best.length<4)return {n,i,pt:ISO(A.x+A.w/2,A.y+A.d/2,z1),hidden:true};
    const c=[best.reduce((s,p)=>s+p[0],0)/best.length,best.reduce((s,p)=>s+p[1],0)/best.length],pt=best.reduce((m,p)=>Math.hypot(p[0]-c[0],p[1]-c[1])<Math.hypot(m[0]-c[0],m[1]-c[1])?p:m);
    return {n,i,pt,hidden:false}});
  return {B,ord,spots,ap}}
function blocks(a){const {B,ord,spots,ap}=blockLayout(a),mk=new Set(nums(a.mark)),S=40,X=v=>r1(v*S);let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
  ord.map(i=>B[i]).forEach(A=>hexOf(A).forEach(([x,y])=>{mnx=Math.min(mnx,x);mxx=Math.max(mxx,x);mny=Math.min(mny,y);mxy=Math.max(mxy,y)}));
  let g="";ord.forEach(i=>{const A=B[i],x1=A.x+A.w,y1=A.y+A.d,z1=A.z+A.h,f=(c,cl)=>`<polygon points="${c.map(p=>{const s=ISO(...p);return X(s[0])+","+X(s[1])}).join(" ")}" class="${cl}${mk.has(i)?" fbm":""}"${a.hit?` data-b="${i}"`:""}/>`;
    g+=f([[A.x,A.y,z1],[x1,A.y,z1],[x1,y1,z1],[A.x,y1,z1]],"fbt")+f([[x1,A.y,A.z],[x1,y1,A.z],[x1,y1,z1],[x1,A.y,z1]],"fbr")+f([[A.x,y1,A.z],[x1,y1,A.z],[x1,y1,z1],[A.x,y1,z1]],"fbl")});
  spots.forEach(s=>{if(!s.pt)return;g+=`<circle cx="${X(s.pt[0])}" cy="${X(s.pt[1])}" r="14" class="fbn"/><text x="${X(s.pt[0])}" y="${X(s.pt[1])+7}" text-anchor="middle" class="fbnt">${esc(s.n)}</text>`});
  const pad=20,vb=`${X(mnx)-pad} ${X(mny)-pad} ${r1((mxx-mnx)*S+2*pad)} ${r1((mxy-mny)*S+2*pad)}`;
  const zs=[...new Set(B.map(A=>A.z))].sort((p,q)=>p-q),lay=zs.map(z=>B.filter(A=>A.z===z).length);
  if(ap>=0){const n=(spots.find(s=>s.i===ap)||{}).n,say=`${a.title?a.title+". ":""}Block ${n??""} pulled apart from the ${ord.length-1} it touches: ${sides(B0(a),ap,a.from).filter(([,L])=>L.length).map(([w,L])=>`${L.length} ${w}`).join(", ")}.`;return {svg:svgOf("fk-blocks fk-apart",vb,say,g),say}}
  const say=`${a.title?a.title+". ":""}A pile of ${B.length} blocks${zs.length>1?`, ${lay.map((c,k)=>`${c} ${k?`in layer ${k+1}`:"on the bottom"}`).join(", ")}`:""}. Numbered blocks: ${spots.map(s=>s.n).join(", ")}.`;
  return {svg:svgOf("fk-blocks",vb,say,g),say}}

/* ---- Table Reading ---- */
const mix=(s,x,y)=>{let h=Math.imul(s|0,374761393)^Math.imul(x|0,668265263)^Math.imul(y|0,1274126177);h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return h>>>0};
// a cell's two digit value: a gentle slope across X and down Y (set by the seed) plus a wobble of one, so neighbors look alike
function xyVal(seed,x,y){const s=seed|0,hs=mix(s,977,-31),ax=1+(hs&1),ay=1+((hs>>1)&1),c=53+((hs>>2)%5);return Math.max(10,Math.min(99,c+ax*x-ay*y+(mix(s,x,y)%3)-1))}
// the values next to a cell (eight neighbors), distinct and never the cell's own value: distractors that punish a one row or one column slip
function xyNear(seed,x,y,n=10){const v=xyVal(seed,x,y),o=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const X=x+dx,Y=y+dy;if(Math.abs(X)>n||Math.abs(Y)>n)continue;const w=xyVal(seed,X,Y);if(w!==v&&!o.includes(w))o.push(w)}return o}
function xytable(a){const n=Math.max(1,Math.min(15,Math.round(N(a.n)||10))),sd=num(a.seed),xs=[],ys=[];for(let k=-n;k<=n;k++){xs.push(k);ys.unshift(k)}
  const say=`${a.title?a.title+". ":""}A table of two digit numbers, X across from ${-n} to ${n} and Y down from ${n} to ${-n}. Each answer is the number where a column and a row meet.`;
  const t=`<div class="tablewrap xyt" role="region" tabindex="0" aria-label="${esc(say)}"><table><thead><tr><th scope="col" class="xyc">Y \\ X</th>${xs.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${ys.map(y=>`<tr><th scope="row">${y}</th>${xs.map(x=>`<td>${xyVal(sd,x,y)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="xyhint">Swipe the grid sideways to see every column.</p>`;
  return {svg:t,say}}

/* the test's own kind of grid (2026-12-24): scattered values, filled from the top left so each cell keeps clear of the four already beside it */
const SG={};
function scatterGrid(seed,n=17){const id=seed+"/"+n;if(SG[id])return SG[id];const C={};
  for(let y=n;y>=-n;y--)for(let x=-n;x<=n;x++){const near=[[x-1,y],[x,y+1],[x-1,y+1],[x+1,y+1]].map(p=>C[p]).filter(v=>v!==undefined);
    for(let k=0;;k++){const v=10+mix(seed+101*k,x,y)%90;if(near.every(w=>Math.abs(v-w)>3)){C[[x,y]]=v;break}}}
  return SG[id]=C}
const scatterVal=(seed,x,y,n=17)=>scatterGrid(seed,n)[[x,y]];
const cardOf=c=>((W.HALCYON_DATA||{})[c]||{}).card,cardVal=(c,x,y,n=17)=>{const r=(cardOf(c)||[])[n-y];return r===undefined?undefined:+String(r).substr(2*(x+n),2)};
const spotsOf=s=>list(s).map(nums).filter(p=>p.length===2&&p.every(Number.isInteger));
function scatter(a){const n=Math.max(1,Math.min(17,Math.round(N(a.n)||17))),sd=num(a.seed),val=given(a.card)?(x,y)=>cardVal(a.card,x,y,n)??"":(x,y)=>scatterVal(sd,x,y,n),xs=[],ys=[],at=spotsOf(a.at)[0],alt=new Set(spotsOf(a.alt).map(String));for(let k=-n;k<=n;k++){xs.push(k);ys.unshift(k)}
  const say=`${a.title?a.title+". ":""}A table of two digit numbers, X across from ${-n} to ${n} and Y down from ${n} to ${-n}. Each answer is the number where a column and a row meet.`;
  const cls=(x,y)=>{const c=[z(x,y),at&&x===at[0]&&y===at[1]?"sat":at&&(x===at[0]||y===at[1])?"son":"",alt.has(x+","+y)?"sal":""].filter(Boolean).join(" ");return c?` class="${c}"`:""},hd=(x,y)=>{const c=[z(x,y),at&&(x===at[0]||y===at[1])?"son":""].filter(Boolean).join(" ");return c?` class="${c}"`:""};
  const z=(x,y)=>[x===0?"zx":"",y===0?"zy":""].filter(Boolean).join(" ");
  const row=t=>`<tr><${t} class="sc">Y \\ X</${t}>${xs.map(x=>`<${t}${t==="th"?` scope="col"`:""}${hd(x)}>${x}</${t}>`).join("")}<${t} class="sc"></${t}></tr>`;
  return {say,svg:`<div class="sct" role="region" tabindex="0" aria-label="${esc(say)}" data-sct="${n}"${at?` data-at="${at}"`:""}><table><thead>${row("th")}</thead><tbody>${ys.map(y=>`<tr><th scope="row"${hd(NaN,y)}>${y}</th>${xs.map(x=>`<td${cls(x,y)}>${val(x,y)}</td>`).join("")}<td class="sr2${y===0?" zy":""}${at&&y===at[1]?" son":""}" aria-hidden="true">${y}</td></tr>`).join("")}</tbody><tfoot aria-hidden="true">${row("td")}</tfoot></table></div>`}}
// after a scatter grid lands on the page: one that has to be panned starts in the middle, so any cell is one drag away, or on the cell being shown
function mount(root){if(!root||!root.querySelectorAll)return;root.querySelectorAll(".sct:not([data-on])").forEach(el=>{el.dataset.on="1";if(el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1)return;
  const c=el.querySelector("td.sat")||el.querySelectorAll("tbody tr")[+el.dataset.sct].children[+el.dataset.sct+1],b=c.getBoundingClientRect(),v=el.getBoundingClientRect();el.scrollLeft+=b.left+b.width/2-v.left-v.width/2;el.scrollTop+=b.top+b.height/2-v.top-v.height/2})}

/* ---- a road book box ---- the way in comes up from the ball at the bottom, the way out has the arrow, and any other road is a thin line */
const TURNS={straight:[[0,-1],[],"Straight on"],left:[[-1,0],[[0,-1]],"Turn left"],right:[[1,0],[[0,-1]],"Turn right"],"bear left":[[-.7,-.7],[[0,-1]],"Bear left"],"bear right":[[.7,-.7],[[0,-1]],"Bear right"],
  "hard left":[[-.75,.65],[[0,-1]],"Hard left"],"hard right":[[.75,.65],[[0,-1]],"Hard right"],"keep left":[[-.45,-.9],[[.45,-.9]],"Keep left at the fork"],"keep right":[[.45,-.9],[[-.45,-.9]],"Keep right at the fork"],cross:[[0,-1],[[-1,0],[1,0]],"Straight over the crossing"]};
const roadRows=a=>given(a.rows)?list(a.rows).map(r=>{const [total,since,turn,heading,marks]=r.split(",").map(t=>t.trim());return {total,since,turn,heading,marks}}):[{total:a.total,since:a.since,turn:a.turn,heading:a.heading,marks:a.marks}];
function road(a){const L=roadRows(a),H=112,mw=n=>["","one danger mark","two danger marks","three danger marks"][n]||"";let g="";
  L.forEach((r,i)=>{const y=i*H,t=TURNS[r.turn]||TURNS.straight,cx=190,cy=y+58,R=36,m=Math.max(0,Math.min(3,num(r.marks))),[ex,ey]=[cx+t[0][0]*R,cy+t[0][1]*R],an=Math.atan2(t[0][1],t[0][0]);
    g+=`<rect x="1.5" y="${y+1.5}" width="357" height="${H-3}" class="rbx"/>`+Ln(128,y+2,128,y+H-2,"rbl")+Ln(252,y+2,252,y+H-2,"rbl")+Ln(2,y+66,128,y+66,"rbl");
    g+=`<text x="64" y="${y+46}" text-anchor="middle" class="rbk">${esc(r.total)}</text>`+T(64,y+95,r.since,"","middle");
    t[1].forEach(([x,z])=>g+=Ln(cx,cy,cx+x*R,cy+z*R,"rbo"));
    g+=`<polyline points="${cx},${y+102} ${cx},${r1(cy)} ${r1(ex)},${r1(ey)}" class="rbw"/><circle cx="${cx}" cy="${y+100}" r="5.5" class="rbd"/><polygon points="${[[11,0],[-6,8],[-6,-8]].map(([p,q])=>P(ex+p*Math.cos(an)-q*Math.sin(an),ey+p*Math.sin(an)+q*Math.cos(an))).join(" ")}" class="rbd"/>`;
    if(given(r.heading))g+=T(305,y+(m?42:64),String(Math.round(num(r.heading))).padStart(3,"0")+"\u00b0","","middle");
    if(m)g+=`<text x="305" y="${y+(given(r.heading)?92:72)}" text-anchor="middle" class="rbm">${"!".repeat(m)}</text>`});
  const one=r=>`${r.total} kilometers in all, ${r.since} since the last box. ${(TURNS[r.turn]||TURNS.straight)[2]}.${given(r.heading)?` Heading ${Math.round(num(r.heading))}.`:""}${num(r.marks)?` ${mw(num(r.marks)).replace(/^./,c=>c.toUpperCase())}.`:""}`;
  const say=`${a.title?a.title+". ":""}${L.length>1?L.map((r,i)=>`Box ${i+1}. ${one(r)}`).join(" "):one(L[0])}`;return {svg:svgOf("fk-road",`0 0 360 ${L.length*H}`,say,g),say}}

/* ---- teaching sketches (Caution Three, 2026-12-24): all 360 wide, so 20 px text is at least 16 on a phone. The airplane is the plane figure's own ---- */
const arrow=(x1,y1,x2,y2,c,k=13)=>{const t=Math.atan2(y2-y1,x2-x1),[q,s]=[Math.cos(t),Math.sin(t)],at=(p,o)=>P(x2+p*q-o*s,y2+p*s+o*q);
  return Ln(x1,y1,x2-k*.8*q,y2-k*.8*s,c)+`<polygon points="${at(0,0)} ${at(-k,k*.55)} ${at(-k,-k*.55)}" class="${c}"/>`};
const jet=(x,y,s,a)=>`<g transform="translate(${x},${y}) scale(${s})">${plane(a).svg.replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g>`;
// a windsock on a pole at (x,y), blown to the left, and the word and arrow that go with it
const sock=(x,y)=>Ln(x,y-34,x,y,"skl")+`<polygon points="${x},${y-36} ${x},${y-18} ${x-42},${y-23} ${x-42},${y-31}" class="skwo"/>`+T(x+14,y-8,"wind","skt")+arrow(x+102,y-15,x+66,y-15,"skg",11);
// the outside edge of a cloud of points, for a solid thing seen from one side
const hull=L=>{const S=L.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),run=Z=>{const h=[];Z.forEach(p=>{while(h.length>1){const [a,b]=h.slice(-2);if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)h.pop();else break}h.push(p)});h.pop();return h};return [...run(S),...run(S.slice().reverse())].map(p=>P(...p)).join(" ")};
const TABLE=[[240,1.2],[265,.9],[228,1.6],[250,1.4],[236,1.3]]; // heading and kilometers, off the table in chapter 12
const TEST=[["Verbal Analogies",8,"sentence first"],["Arithmetic Reasoning",29,"first one twice"],["Word Knowledge",5,"know it or guess"],["Math Knowledge",22,"quick ones first"],["Reading Comprehension",24,"finger on the line"],["Situational Judgment",35,"rate all five"],["Break",15,"eat, water, walk"],
  ["Self-Description Inventory",45,"first honest answer"],["Physical Science",10,"know it or guess"],["Table Reading",7,"X, then Y"],["Instrument Comprehension",5,"compass, bank, pitch"],["Block Counting",5,"under, top, sides, ends"],["Aviation Information",8,"it counts"]];
const SKETCH={
  // nose right. A length f along the body lands at 180+30f. The lift is at the pivot, the weight 40 ahead of it
  balance(){return [252,"An airplane from the side, nose to the right, balanced on a triangle under its wing like a seesaw. Lift pushes up right at the triangle. Weight pulls down just ahead of it, toward the nose. At the other end, a small arrow pushes the tail down, and that keeps it level.",
    `<polygon points="170,146 142,200 198,200" class="skf"/>`+Ln(20,200,340,200,"skl")+jet(180,126,2,{heading:90,bank:0,pitch:0})+
    arrow(170,104,170,34,"skg")+arrow(210,126,210,192,"skb")+`<circle cx="210" cy="126" r="6" class="skb skp"/>`+arrow(48,64,48,104,"skb",11)+T(170,24,"Lift","skt","middle")+T(210,226,"Weight","skt","middle")+T(48,52,"Tail push","skt","middle")]},
  // the same view as plane({heading:125,elev:35}), so the three lines run through the drawing's own nose, wingtips and top
  axes(){const h=125*D,e=35*D,k=15*1.5,V=([f,r,u])=>{const E=f*Math.sin(h)+r*Math.cos(h),n=f*Math.cos(h)-r*Math.sin(h);return [172+E*k,132-(u*Math.cos(e)+n*Math.sin(e))*k]};
    const AX=[["ska",0,6.6,4.9,-6.6,-4.6],["skg",1,6.4,5,-6.4,-5],["skb",2,5,1.1,-4.2,-.3]],pt=(i,v)=>V([0,1,2].map(j=>j===i?v:0));let g="";
    const seg=(i,p,q,c)=>Ln(...pt(i,p),...pt(i,q),c),turn=(i,v,c)=>{const o=[0,1,2].filter(j=>j!==i),L=[];for(let t=30;t<=300;t+=15){const w=[0,0,0];w[i]=v;w[o[0]]=.95*Math.cos(t*D);w[o[1]]=.95*Math.sin(t*D);L.push(V(w))}
      const [m,n]=L.slice(-2);return `<polyline points="${L.map(z=>P(...z)).join(" ")}" class="skc ${c}"/>`+arrow(...m,n[0]+(n[0]-m[0])*.6,n[1]+(n[1]-m[1])*.6,c,11)};
    g+=AX.map(([c,i,a,,b])=>seg(i,a,b,c)).join("")+jet(172,132,1.5,{heading:125,bank:0,pitch:0,elev:35})+AX.map(([c,i,a,p,b,q])=>seg(i,p,q,c+" skd")+seg(i,a,p,c)+turn(i,a-.7,c)).join("");
    const at=i=>pt(i,AX[i][2]),[n,w,t]=[at(0),at(1),at(2)];
    return [252,"One airplane, seen from above and to one side, with three lines through its middle. The line from nose to tail is the one it rolls around. The line from wingtip to wingtip is the one it pitches around. The line straight up and down is the one it yaws around.",
      g+T(n[0]+12,n[1]+6,"Roll","skt")+T(w[0]-12,w[1]+4,"Pitch","skt","end")+T(t[0]+30,t[1]+10,"Yaw","skt")]},
  // the slanted line climbs at 70 degrees, drawn true
  parallel(){const c=1/Math.tan(70*D),Y=[84,190],X=y=>180+(137-y)*c,L=[["70",35,46],["110",125,42],["70",215,46],["110",305,42]];let g=Y.map(y=>Ln(24,y,336,y,"skl")).join("")+Ln(X(18),18,X(256),256,"ska");
    Y.forEach(y=>L.forEach(([s,t,r])=>g+=T(X(y)+Math.cos(t*D)*r,y-Math.sin(t*D)*r+7,s+"\u00b0",s==="110"?"skw":"skt","middle")));
    return [274,"Two level lines, one above the other, with one slanted line across both. That makes eight angles, four at each crossing, and only two sizes. Four are 110 degrees and four are 70. At each crossing the two 110s are across from each other, and so are the two 70s. The two crossings match.",g]},
  right(){const x=44,y=20,k=52;let g="";for(let i=0;i<=3;i++)g+=Ln(x+i*k,y,x+i*k,y+4*k,"fgrid");for(let i=0;i<=4;i++)g+=Ln(x,y+i*k,x+3*k,y+i*k,"fgrid");const b=y+4*k;
    return [268,"A right triangle on a grid of squares. It goes three squares across and four squares up, and those two sides meet in a square corner, marked with a small square. The long side is across from that corner. It's 5 long, and it's labeled hypotenuse.",
      g+`<polygon points="${x},${y} ${x},${b} ${x+3*k},${b}" class="skr"/><polyline points="${x},${b-18} ${x+18},${b-18} ${x+18},${b}" class="skq"/>`+Ln(x,y,x+3*k,b,"ska")+
      T(x-12,y+2*k+7,"4","skt","end")+T(x+1.5*k,b+28,"3","skt","middle")+T(x+92,y+76,"5","skw","middle")+Ln(x+101,y+130,x+3*k+10,y+130,"skh")+T(x+3*k+15,y+137,"hypotenuse","skw")]},
  cars(){const car=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s},1)"><polygon points="-32,-8 -32,-22 -18,-24 -9,-37 10,-37 19,-24 32,-20 32,-8" class="skr"/><circle cx="-17" cy="-7" r="7" class="sko"/><circle cx="17" cy="-7" r="7" class="sko"/></g>`;
    const dim=(p,q,y,s)=>Ln(p,y,q,y,"skh")+Ln(p,y-7,p,y+7,"skh")+Ln(q,y-7,q,y+7,"skh")+T((p+q)/2,y+26,s,"","middle"),lane=(y,p,q)=>Ln(12,y,348,y,"skl")+T(52,y-50,p,"skt","middle")+T(q[1],y-50,q[0],"skt","middle");
    return [304,"Two roads. On the first, two cars are coming at each other. They're 250 miles apart, and one's doing 60 miles an hour and the other's doing 65. It's marked add, 125. On the second, two cars are going the same way. The one in back's doing 70, the one in front's doing 50, and there are 50 miles between them. It's marked subtract, 20.",
      lane(82,"60 mph",["65 mph",308])+car(52,82,1)+car(308,82,-1)+arrow(92,64,134,64,"skg")+arrow(268,64,226,64,"skg")+dim(84,276,100,"250 miles")+T(348,126,"add: 125","skw","end")+
      Ln(12,146,348,146,"fgrid")+lane(236,"70 mph",["50 mph",236])+car(52,236,1)+car(236,236,1)+arrow(92,218,142,218,"skg")+arrow(276,218,312,218,"skg")+dim(84,204,254,"50 miles")+T(348,280,"subtract: 20","skw","end")]},
  forces(){const [x,y]=[180,166],V=126,H=106;return [350,"A small airplane from the side, flying level, nose to the right, with four arrows out from its middle. Lift points straight up and weight points straight down, and those two are the same length. Thrust points forward and drag points back, and those two are the same length. Straight, level and steady: they're even.",
    jet(x-1,y,1,{heading:90,bank:0,pitch:0})+arrow(x,y,x,y-V,"ska")+arrow(x,y,x,y+V,"ska")+arrow(x,y,x+H,y,"skg")+arrow(x,y,x-H,y,"skg")+`<circle cx="${x}" cy="${y}" r="5" class="sko"/>`+
    T(x,28,"Lift","skt","middle")+T(x+14,y+V,"Weight","skt")+T(x+H+9,y+7,"Thrust","skt")+T(x-H-9,y+7,"Drag","skt","end")+T(x,y+V+30,"Straight, level and steady:","","middle")+T(x,y+V+54,"they're even.","","middle")]},
  // the front edge is at N. The chord line is tipped up 10 degrees and the wind comes from 4 below level, so the angle of attack is 14, and there's no ground to measure from
  wing(){const N=[190,112],at=(t,q)=>[N[0]+q*Math.cos(t*D),N[1]-q*Math.sin(t*D)],L=165,up=[],lo=[],sec=[];
    for(let i=0;i<=20;i++){const s=(i/20)**2,th=.75*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4),cm=s<.4?.1875*(.8*s-s*s):.0833*(.2+.8*s-s*s),pt=v=>{const [x,z]=at(10,-s*L);return P(x-v*L*Math.sin(10*D),z-v*L*Math.cos(10*D))};up.push(pt(cm+th));lo.unshift(pt(cm-th))}
    for(let t=-4;t<=10;t+=2)sec.push(P(...at(t,118)));const [ex,ey]=at(10,150),[tx,ty]=at(10,-L),wind=o=>{const [p,q]=at(-4,150),[m,n]=at(-4,o?26:8);return arrow(p,q+o,m,n+o,"skg")};
    return [222,"A wing cut across, with its rounded front edge on the right and its thin back edge on the left, tipped nose up. A dashed line runs straight from the front edge to the back edge: the chord line. Three arrows come at the front edge from the right, from a little below: the relative wind. The shaded angle between the two is the angle of attack. There's no ground in the picture, because the ground has nothing to do with it.",
      `<polygon points="${P(...N)} ${sec.join(" ")}" class="skv"/><polygon points="${up.join(" ")} ${lo.join(" ")}" class="skr"/>`+Ln(tx,ty,ex,ey,"skl skd")+[0,28,56].map(wind).join("")+
      Ln(88,58,88,at(10,-104)[1],"skh")+T(88,50,"chord line","skt","middle")+Ln(282,58,282,104,"skh")+T(282,50,"angle of attack","skt","middle")+T(272,208,"relative wind","skt","middle")]},
  copter(){const el=(x,y,p,q,c,o="")=>`<ellipse cx="${x}" cy="${y}" rx="${p}" ry="${q}" class="${c}"${o}/>`,arc=[];for(let t=-110;t<=80;t+=10)arc.push([316+27*Math.cos(t*D),194+10*Math.sin(t*D)]);const [m,n]=arc.slice(-2);
    return [384,"A helicopter from the side, nose to the right, a few feet off the ground. The big rotor disk is tipped a little forward, front edge low. Collective: a lever, in the left hand. It moves all the blades at once, and an arrow beside the rotor points up and down. Cyclic: a stick, in the right hand. It tips the disk, and that's which way you go. Pedals: the feet. A line runs back from them to the tail rotor, and an arrow swings the nose. That's which way the nose points.",
      Ln(12,264,348,264,"skl")+`<polygon points="176,150 40,144 40,156 180,190" class="skr"/><polygon points="56,146 38,112 28,112 36,154" class="skr"/>`+Ln(222,104,222,140,"skl")+
      `<polygon points="190,136 254,136 290,152 316,194 294,222 188,222 170,196 168,156" class="skr"/>`+Ln(200,222,194,244,"skq")+Ln(278,222,284,244,"skq")+`<polyline points="172,244 300,244 310,238" class="skq"/>`+
      el(222,102,124,8,"skf",' transform="rotate(7 222 102)"')+el(36,142,19,19,"skq")+Ln(24,128,48,156,"skq")+`<circle cx="36" cy="142" r="4" class="sko"/>`+T(8,186,"tail rotor")+
      `<polyline points="288,214 184,214 158,168 40,146" class="skc skb skd"/>`+Ln(204,206,236,192,"ska")+`<circle cx="236" cy="192" r="5" class="ska"/>`+Ln(258,208,254,176,"skg")+`<circle cx="254" cy="176" r="5" class="skg"/>`+Ln(284,212,294,196,"skb")+
      Ln(236,190,262,56,"ska skn1")+Ln(258,208,120,274,"skg skn1")+Ln(288,206,268,274,"skb skn1")+
      arrow(74,86,74,62,"ska",11)+arrow(74,86,74,110,"ska",11)+arrow(336,72,336,106,"skg",11)+`<polyline points="${arc.map(z=>P(...z)).join(" ")}" class="skc skb"/>`+arrow(...m,n[0]+(n[0]-m[0])*.6,n[1]+(n[1]-m[1])*.6,"skb",11)+
      T(8,24,"Collective: lever, left hand","skt")+T(8,48,"All the blades at once. Up and down.")+T(8,294,"Cyclic: stick,","skt")+T(8,318,"right hand","skt")+T(8,342,"Tips the disk.")+T(8,366,"Which way.")+T(196,294,"Pedals: feet","skt")+T(196,318,"Which way")+T(196,342,"the nose points.")]},
  // the wedges are the real rule: 110 degrees a side from straight ahead, and 140 behind
  lights(){const [x,y,R]=[245,184,96],at=(t,q)=>[x+q*Math.sin(t*D),y-q*Math.cos(t*D)],wedge=(p,q,c)=>{const L=[P(x,y)];for(let t=p;t<=q;t+=5)L.push(P(...at(t,R)));return `<polygon points="${L.join(" ")}" class="${c}"/>`},eye=(p,q)=>`<path d="M${p-15} ${q}Q${p} ${q-17} ${p+15} ${q}Q${p} ${q+17} ${p-15} ${q}Z" class="skq"/><circle cx="${p}" cy="${q}" r="5" class="sko"/>`,dot=(p,q,c)=>`<circle cx="${p}" cy="${q}" r="6.5" class="${c}"/>`;
    return [374,"One airplane from straight above, nose at the top, with three lights. Red is on its left wingtip, green is on its right wingtip and white is on the tail. Each light shines into its own wedge, and the wedges meet and don't overlap. Red goes from straight ahead around to the left and a little behind the wing. Green does the same on the right. White takes the rest, behind the tail. Three eyes are looking at it. The one in front sees red and green: it's coming at you. The one behind sees only white: it's going away. The one off to its left sees red: you're looking at its left side.",
      wedge(110,250,"skz skzw")+wedge(0,110,"skz skzg")+wedge(250,360,"skz skzr")+jet(x,y,.55,{heading:0,bank:0,pitch:0,elev:90})+dot(x-42,y+8,"skb skz")+dot(x+42,y+8,"skg skz")+dot(x,y+41,"skzl")+
      T(x-51,y-36,"red","skt","middle")+T(x+50,y-36,"green","skt","middle")+T(x,y+78,"white","skt","middle")+
      eye(x,70)+T(x,22,"red and green:","skt","middle")+T(x,46,"it's coming at you","","middle")+eye(x,300)+T(x,336,"only white:","skt","middle")+T(x,360,"it's going away","","middle")+
      eye(124,y-4)+T(8,y+12,"red:","skt")+T(8,y+36,"you're looking")+T(8,y+60,"at its left side")]},
  line(){const X=n=>26+(n+4)*28,y=84,m=n=>n<0?"\u2212"+-n:String(n);let g=arrow(180,y,8,y,"skl",11)+arrow(180,y,352,y,"skl",11);for(let n=-4;n<=7;n++)g+=Ln(X(n),y-(n?7:13),X(n),y+(n?7:13),n?"skq":"skl")+T(X(n)-(n<0?4:0),y+36,m(n),n?"":"skt","middle");
    return [174,"A number line from minus 4 to 7. There's an open circle at minus 2, because minus 2 isn't in. There's a filled circle at 5, because 5 is in. The piece between them is thick. It reads: x is greater than minus 2, and less than or equal to 5.",
      g+Ln(X(-2),y,X(5),y,"ska skk")+`<circle cx="${X(-2)}" cy="${y}" r="8.5" class="ska skop"/><circle cx="${X(5)}" cy="${y}" r="9.5" class="ska"/>`+T(X(-2),y-26,"\u22122 isn't in","skt","middle")+T(X(5),y-26,"5 is in","skt","middle")+T(180,y+76,"\u22122 < x \u2264 5","skw","middle")]},
  machines(){const box=(x,w,L)=>`<rect x="${x}" y="52" width="${w}" height="92" rx="8" class="skr"/>`+L.map((t,i)=>T(x+w/2,98+7+(i-(L.length-1)/2)*25,t,i?"":"skt","middle")).join("");
    return [160,"Two machines in a row. 4 goes into the first one, g, which squares it. 16 comes out, and it goes into the second one, f, which doubles it and adds 3. 35 comes out. That's f of g of 4, and you do the inside first.",
      T(180,26,"f(g(4)). Inside first.","skt","middle")+T(12,105,"4","skw","middle")+arrow(24,98,50,98,"skg",11)+box(54,86,["g:","square it"])+arrow(144,98,188,98,"skg",11)+T(165,86,"16","skw","middle")+box(192,102,["f:","double it,","add 3"])+arrow(298,98,324,98,"skg",11)+T(342,105,"35","skw","middle")]},
  slopes(){const k=28,X=v=>180+v*k,Y=v=>184-v*k,seg=(a,b,c,e,s)=>Ln(X(a),Y(b),X(c),Y(e),s);let g="";for(let i=-5;i<=5;i++)g+=seg(i,-5,i,5,i?"fgrid":"skl")+seg(-5,i,5,i,i?"fgrid":"skl");
    return [356,"One grid with four lines on it, x and y each from minus 5 to 5. Plus goes uphill to the right. Minus goes downhill to the right. Zero is flat. Undefined goes straight up and down, like a wall.",
      g+T(X(-5)-6,Y(0)+7,"\u22125","","end")+T(X(5)+6,Y(0)+7,"5")+T(X(0),Y(5)-8,"5","","middle")+T(X(0),Y(-5)+24,"\u22125","","middle")+
      seg(-5,-4,3.6,4.6,"ska")+seg(-4.4,4.8,.4,-4.8,"skg")+seg(-5,-2,5,-2,"skb")+seg(4,-5,4,5,"sky")+
      T(X(3)-2,Y(4.4)+2,"plus","skt sko2","end")+T(X(-4)+8,Y(4.4)+4,"minus","skt sko2")+T(X(2.4),Y(-2)-9,"zero","skt sko2","middle")+T(X(4),Y(5)-10,"undefined","skt","middle")]},
  snug(){const R=62,y=78,s=R/Math.SQRT2,c=(x)=>`<circle cx="${x}" cy="${y}" r="${R}" class="skr"/>`,q=(x,h,k)=>`<rect x="${r1(x-h)}" y="${r1(y-h)}" width="${r1(2*h)}" height="${r1(2*h)}" class="${k}"/>`,say=(x,L)=>L.map((t,i)=>T(x,172+i*25,t,i?"":"skw","middle")).join("");
    return [234,"Two snug fits, side by side. On the left, a circle inside a square, touching all four sides. A thick line goes across the circle through the middle, and it's as long as the square's side. On the right, a square inside a circle, with its four corners on the circle. A thick line goes from corner to corner through the middle, and it's as long as the circle is wide.",
      q(90,R,"skf")+c(90)+Ln(90-R,y,90+R,y,"ska skk")+`<circle cx="90" cy="${y}" r="5" class="sko"/>`+c(270)+q(270,s,"skf")+Ln(270-s,y+s,270+s,y-s,"ska skk")+`<circle cx="270" cy="${y}" r="5" class="sko"/>`+
      say(90,["diameter =","side of","the square"])+say(270,["diameter =","diagonal of","the square"])]},
  // to scale: 22 to the unit, so the radius is 44 and the height 198
  cone(){const x=112,t=30,b=t+198,p=44,q=10,half=(s,c)=>`<path d="M${x-p} ${b}A${p} ${q} 0 0 ${s} ${x+p} ${b}" class="${c}"/>`;
    return [276,"A see through can with a cone standing inside it. They share the same circle at the bottom, and the cone's point touches the middle of the can's top. The radius is 2 and the height is 9. The can holds 36 pi. The cone holds 12 pi, a third of it.",
      `<rect x="${x-p}" y="${t}" width="${2*p}" height="${b-t}" class="skn"/><ellipse cx="${x}" cy="${b}" rx="${p}" ry="${q}" class="skn"/><ellipse cx="${x}" cy="${t}" rx="${p}" ry="${q}" class="skr"/>`+`<polygon points="${x},${t} ${x-p},${b} ${x-p*.7},${b+q*.71} ${x},${b+q} ${x+p*.7},${b+q*.71} ${x+p},${b}" class="skv"/>`+
      Ln(x-p,t,x-p,b,"skq")+Ln(x+p,t,x+p,b,"skq")+half(1,"skq skd")+half(0,"skq")+Ln(x,t,x-p,b,"skq")+Ln(x,t,x+p,b,"skq")+Ln(x,b,x+p,b,"ska")+`<circle cx="${x}" cy="${b}" r="4" class="sko"/>`+T(x+p/2,b+34,"2","skw","middle")+
      Ln(46,t,46,b,"skh")+Ln(39,t,53,t,"skh")+Ln(39,b,53,b,"skh")+T(36,(t+b)/2+7,"9","skw","end")+
      Ln(x+p,82,192,82,"skh")+T(198,89,"can: 36\u03c0","skt")+Ln(x+16,160,192,160,"skh")+T(198,167,"cone: 12\u03c0,","skt")+T(198,191,"a third of it","skt")]},
  // from above. Each number is read by somebody coming in at its own end, so the 9 has its top to the right and the 27 to the left
  runway(){const y=150,num=(x,n,t)=>`<text transform="translate(${x},${y}) rotate(${t})" y="10" text-anchor="middle" class="pvn">${n}</text>`,two=(a,b,c)=>[a,b].map(v=>Ln(258,v,302,v,c)).join("");let g=`<rect x="8" y="116" width="344" height="68" class="pvr"/>`;
    [14,30,46].forEach(x=>g+=`<polyline points="${x},124 ${x+13},${y} ${x},176" class="pvy"/>`);[72,100].forEach(x=>g+=Ln(x,y,x+14,y,"pvw")+`<polygon points="${x+23},${y} ${x+12},${y-8} ${x+12},${y+8}" class="pvf"/>`);
    g+=Ln(64,120,352,120,"pvw")+Ln(64,180,352,180,"pvw")+Ln(133,120,133,180,"pvw pvb")+Ln(176,y,302,y,"pvw pvd")+num(157,"9",90)+num(327,"27",-90)+jet(214,y,.36,{heading:90,bank:0,pitch:0,elev:90});
    g+=`<polygon points="260,184 300,184 300,262 352,262 352,296 212,296 212,262 260,262" class="pvr"/>`+two(199,206,"pvy pvh")+two(215,222,"pvy")+T(282,286,"taxiway","pvt","middle");
    g+=`<rect x="8" y="316" width="118" height="36" class="pvr"/>`+Ln(48,321,86,347,"pvy pvb")+Ln(48,347,86,321,"pvy pvb");
    return [364,"One runway from above, left to right, with a taxiway below it. From the left end coming in: yellow chevrons, which aren't for you. Then white arrows pointing right, where you can take off but don't land. Then a solid white bar straight across, the displaced threshold, and you land past it. Then the number 9. The number 27 is at the other end, facing the other way. A white dashed line runs down the middle, with white lines down both sides. A small airplane at the left end points right. A windsock by the middle blows to the left, so the airplane's going into the wind. Where the taxiway meets the runway there's a yellow hold line, two solid lines on the taxiway side and two dashed ones on the runway side. You stop on the solid side. Off by itself is a short strip with a big yellow X on it. It's closed.",
      g+T(8,22,"yellow chevrons:","skt")+T(8,46,"not for you")+Ln(34,54,34,118,"skh")+T(168,22,"displaced threshold:","skt")+T(168,46,"land past here")+Ln(164,44,135,114,"skh")+sock(250,106)+
      T(8,212,"white arrows: take off","skt")+T(8,236,"from here, but don't land")+Ln(96,194,96,164,"skh")+T(8,272,"yellow hold line:","skt")+T(8,296,"stop on the solid side")+Ln(160,269,256,224,"skh")+T(138,341,"yellow X: closed","skt")]},
  pattern(){const [p,q,t,b]=[36,324,96,286],leg=(...z)=>arrow(...z,"ska");
    return [330,"The pattern, from above: a runway across the bottom and a box above it, with arrows going around one way. You take off to the right and keep going: departure. Turn left and go up the right side: crosswind. Turn left again and go along the top, the other way from how you took off: downwind, about 1,000 feet up. Left again, down the left side: base. Left once more and you're lined up with the runway: final. The way in is an arrow from the upper right that meets the middle of downwind at 45 degrees and turns the same way as everybody else. The windsock by the runway blows to the left, so you land and take off into the wind.",
      `<rect x="112" y="${b-15}" width="132" height="30" class="pvr"/>`+Ln(120,b,236,b,"pvw pvd")+jet(150,b,.36,{heading:90,bank:0,pitch:0,elev:90})+leg(246,b,q,b)+leg(q,b,q,t)+leg(q,t,p,t)+leg(p,t,p,b)+leg(p,b,110,b)+
      arrow(250,26,182,94,"skg")+T(8,24,"Join halfway along,","skt")+T(8,48,"at 45 degrees")+T(214,88,"45\u00b0")+T(172,122,"Downwind","skt","middle")+T(172,146,"about 1,000 feet up","","middle")+T(p+10,198,"Base","skt")+T(q-10,198,"Crosswind","skt","end")+sock(166,258)+T(8,322,"Final","skt")+T(352,322,"Departure","skt","end")]},
  // heights to scale, 13.8 to the thousand feet: A from 18,000, B to 10,000, C to 4,000, D to 2,500, G to 1,200
  airspace(){const G=300,Y=h=>G-h*13.8,cake=(x,L,c)=>{const l=[],m=[];L.forEach(([w,a,b])=>{l.push(P(x-w,Y(a)),P(x-w,Y(b)));m.push(P(x+w,Y(a)),P(x+w,Y(b)))});return `<polygon points="${l.join(" ")} ${m.reverse().join(" ")}" class="skz ${c}"/>`};
    return [444,"The sky from the side, with the ground at the bottom. A is a band clear across the top, 18,000 feet and up. B is three layers over one of the busiest airports, small at the bottom and wide at the top, like an upside down cake, up to about 10,000 feet. C is the same idea with two layers, smaller, over a busy airport, up to about 4,000 feet above it. D is one plain can around a small tower, up to about 2,500 feet above the airport. None of those reach A. E is most of the rest, the open space around them and above them, under A. G is a thin strip along the ground, away from the airports, and nobody's controlling it.",
      `<rect x="8" y="8" width="344" height="${r1(Y(18)-8)}" class="skz skv"/>`+T(180,36,"A: 18,000 feet and up","skt","middle")+T(240,112,"E: most of the rest","skt","middle")+
      cake(64,[[18,0,3],[36,3,6],[54,6,10]],"skza")+cake(178,[[16,0,1.2],[32,1.2,4]],"skzg")+cake(246,[[17,0,2.5]],"skzr")+`<rect x="280" y="${r1(Y(1.2))}" width="72" height="${r1(1.2*13.8)}" class="skz skzs"/>`+
      Ln(8,G,352,G,"skl")+T(64,Y(8)+7,"B","skt","middle")+T(178,Y(2.6)+7,"C","skt","middle")+T(246,Y(1.25)+7,"D","skt","middle")+T(316,254,"G","skt","middle")+Ln(316,260,316,290,"skh")+
      [[64,"busiest"],[178,"busy"],[246,"tower"]].map(([x,s])=>Ln(x-13,G+3,x+13,G+3,"skl skk")+T(x,G+26,s,"","middle")).join("")+
      ["B: up to about 10,000 feet","C: up to about 4,000 above the airport","D: up to about 2,500 above the airport","G: nobody's controlling it"].map((s,i)=>T(8,358+i*25,s)).join("")]},
  signs(){const cell=(c,tx,wide,n,L)=>`<svg viewBox="0 0 180 196" aria-hidden="true" class="fchart fpic"><rect x="8" y="6" width="${wide}" height="56" rx="4" class="pvs ${c}"/>${tx}${n.map((t,i)=>T(8,88+i*24,t,"skt")).join("")}${L.map((t,i)=>T(8,136+i*24,t)).join("")}</svg>`,big=(x,s,c)=>`<text x="${x}" y="47" text-anchor="middle" class="pvl ${c}">${s}</text>`;
    return [0,"Four signs. A red one with white letters, 9-27: runway ahead, and you don't go past without a clearance. A black one with a yellow letter and a thin yellow border, B: you're on it. A yellow one with a black letter, C, and an arrow pointing right: that way. A black one with a white number, 4: 4,000 feet of runway left.",
      cell("pvsr",big(68,"9-27","pvlw"),120,["Red sign,","white letters:"],["Runway ahead.","Don't go past","without a clearance."])+cell("pvsk",`<rect x="13" y="11" width="62" height="46" rx="2" class="pvsb"/>`+big(44,"B","pvly"),72,["Black sign,","yellow letter:"],["You're on it."])+
      cell("pvsy",big(38,"C","pvlk")+Ln(62,34,100,34,"pvka")+`<polygon points="114,34 98,24 98,44" class="pvlk"/>`,120,["Yellow sign,","black letter:"],["That way."])+cell("pvsk",big(44,"4","pvlw"),72,["Black sign,","white number:"],["4,000 feet of","runway left."])]},
  // 72 to the meter
  lever(){const p=106,u=72,y=118,dim=(a,b,s)=>Ln(a,188,b,188,"skh")+Ln(a,181,a,195,"skh")+Ln(b,181,b,195,"skh")+T((a+b)/2,214,s,"","middle");
    return [260,"A level board on a pivot, balanced. On the left, a big weight of 300 newtons sits 1 meter from the pivot. On the right, a small one of 100 newtons sits 3 meters from the pivot, three times as far out. 300 times 1 is the same as 100 times 3.",
      `<polygon points="${p},${y+5} ${p-26},164 ${p+26},164" class="skf"/>`+Ln(12,164,348,164,"skl")+`<rect x="12" y="${y-5}" width="332" height="10" rx="3" class="skr"/><rect x="${p-u-25}" y="${y-51}" width="50" height="46" rx="3" class="skr"/><rect x="${p+3*u-14}" y="${y-32}" width="28" height="27" rx="3" class="skr"/>`+
      T(8,54,"300 newtons","skt")+T(352,74,"100 newtons","skt","end")+dim(p-u,p,"1 meter")+dim(p,p+3*u,"3 meters")+T(180,248,"300 \u00d7 1 = 100 \u00d7 3","skw","middle")]},
  // both rings of the moon: the inner one is lit on the sun's side, the outer one is what you'd see from the north. k is where the light ends, as a part of the radius
  moon(){const [x,y]=[150,206],lit=(p,q,r,k,m=1)=>{const L=[];for(let t=-90;t<=90;t+=10)L.push(P(p+m*r*Math.cos(t*D),q+r*Math.sin(t*D)));for(let t=90;t>=-90;t-=10)L.push(P(p+m*k*r*Math.cos(t*D),q+r*Math.sin(t*D)));return `<circle cx="${r1(p)}" cy="${r1(q)}" r="${r}" class="skmd"/>`+(k<1?`<polygon points="${L.join(" ")}" class="skml"/>`:"")+`<circle cx="${r1(p)}" cy="${r1(q)}" r="${r}" class="skq skmo"/>`},c=Math.SQRT1_2;
    const at=(t,R)=>[x+R*Math.cos(t*D),y-R*Math.sin(t*D)],M=[["New","moon",1,1,274,34],["Waxing","crescent",c,1,240,-111],["First","quarter",0,1,150,-139],["Waxing","gibbous",-c,1,62,-111],["Full","moon",-1,1,40,34],["Waning","gibbous",-c,-1,62,103],["Last","quarter",0,-1,150,131],["Waning","crescent",c,-1,240,103]];
    return [452,"The moon's eight spots, looking down from above the north pole. Earth's in the middle, and the sun's off to the right, with its light going left. The moon goes around counterclockwise. In every spot, the half toward the sun is lit, and so is that half of the earth. The outside circles are what you'd see from the northern half of the earth. Between us and the sun: new moon, all dark. Then waxing crescent, a thin piece lit on the right. First quarter, the right half lit. Waxing gibbous, all but a thin piece on the left. On the far side from the sun: full moon, all lit. Waning gibbous, all but a thin piece on the right. Last quarter, the left half lit. Waning crescent, a thin piece lit on the left. Then new again. It isn't our shadow. It isn't drawn to scale.",
      `<circle cx="${x}" cy="${y}" r="62" class="skq skmr"/>`+[22.5,202.5].map(t=>{const [p,q]=at(t-4,62),[m,n]=at(t+5,62);return arrow(p,q,m,n,"skl",12)}).join("")+lit(x,y,16,0)+T(x,y+36,"Earth","","middle")+
      M.map(([a,b,k,m,tx,ty],i)=>lit(...at(i*45,62),11,0)+lit(...at(i*45,96),15,k,m)+T(tx,y+ty,a,"skt","middle")+T(tx,y+ty+22,b,"skt","middle")).join("")+
      `<circle cx="329" cy="${y}" r="21" class="skwo"/>`+T(329,y+68,"sun","skt","middle")+[[-42,340,276],[0,303,268],[38,346,308]].map(([v,p,q])=>arrow(p,y+v,q,y+v,"sky",11)).join("")+
      T(8,394,"Inside ring:","skt")+T(120,394,"lit by the sun")+T(8,419,"Outside ring:","skt")+T(132,419,"what you see")+T(8,444,"Not to scale","fax")]},
  circuits(){const bulb=(x,y,s,t=0)=>{let g=`<circle cx="${x}" cy="${y}" r="15" class="skb0${s===1?" sklit":""}"/>`;const z=(L)=>`<polyline points="${L.map(([p,q])=>t?P(x-q,y+p):P(x+p,y+q)).join(" ")}" class="skq"/>`;
      g+=s===2?z([[-15,0],[-9,0],[-6,-7]])+z([[6,7],[9,0],[15,0]]):z([[-15,0],[-8,0],[-4,-7],[0,7],[4,-7],[8,0],[15,0]]);if(s===1)[30,60,120,150,210,240,300,330].forEach(v=>{const [p,q]=[Math.cos(v*D),Math.sin(v*D)];g+=Ln(x+18*p,y+18*q,x+25*p,y+25*q,"sky")});return g};
    const X=(x,y)=>Ln(x-7,y-7,x+7,y+7,"skb")+Ln(x-7,y+7,x+7,y-7,"skb"),one=(n,g,k,w)=>`<svg viewBox="0 0 260 252" aria-hidden="true" class="fchart fpic">${T(130,24,n,"skt","middle")}${g}${X(80,207)}${T(94,214,"burned out")}${T(130,242,k,"skw","middle")}</svg>`;
    return [0,"Two circuits. Each one has a battery and three bulbs, and in each one the middle bulb's burned out, with a break in it and an X next to it. The first is one path, series: the battery and the three bulbs are in a single loop, and all three are dark. One goes out, they all do. The second is side by side, parallel: two long wires from the battery, with each bulb on its own rung between them. The other two are lit. The rest stay on.",
      one("One path (series)",Ln(24,78,55,78,"skl")+Ln(85,78,115,78,"skl")+Ln(145,78,175,78,"skl")+Ln(205,78,236,78,"skl")+`<polyline points="24,78 24,168 123,168" class="skl skn0"/><polyline points="236,78 236,168 137,168" class="skl skn0"/>`+Ln(123,152,123,184,"skl")+Ln(137,160,137,176,"skl skk")+T(130,140,"battery","","middle")+bulb(70,78,0)+bulb(130,78,2)+bulb(190,78,0)+X(130,49),"One goes out, they all do.")+
      one("Side by side (parallel)",Ln(24,58,228,58,"skl")+Ln(24,180,228,180,"skl")+Ln(24,58,24,112,"skl")+Ln(24,126,24,180,"skl")+Ln(8,112,40,112,"skl")+Ln(16,126,32,126,"skl skk")+T(34,166,"battery")+
        [[120,1],[174,2],[228,1]].map(([x,s])=>Ln(x,58,x,101,"skl")+Ln(x,131,x,180,"skl")+bulb(x,116,s,1)).join("")+X(190,146),"The rest stay on.")]},
  // to scale, 54 to the kilometer, north up. Nothing is marked outside the road, and nothing says where they are on it: that's the question
  table(){const k=54,W=7,L=[[322,50]],dir=h=>[Math.sin(h*D),-Math.cos(h*D)],nor=h=>[Math.cos(h*D),Math.sin(h*D)];TABLE.forEach(([h,n])=>{const [x,y]=L[L.length-1],[p,q]=dir(h);L.push([x+p*n*k,y+q*n*k])});
    const curb=s=>`<polyline points="${L.map(([x,y],i)=>{const a=TABLE[Math.max(0,i-1)][0],b=TABLE[Math.min(TABLE.length-1,i)][0],[p,q]=nor((a+b)/2),w=s*W/Math.cos((b-a)/2*D);return P(x+p*w,y+q*w)}).join(" ")}" class="skq skc1"/>`,[ax,ay]=dir(TABLE[0][0]);
    return [236,"The road across the Table from above, north at the top. It starts at the upper right and ends at the lower left, a little south of west the whole way. It's one road in five straight pieces, numbered 1 to 5, and every bend is a small one. Two thin lines, close together, are the stone curb down both sides. There's nothing marked outside it.",
      curb(1)+curb(-1)+TABLE.map(([h],i)=>{const [p,q]=nor(h);return T((L[i][0]+L[i+1][0])/2+p*24,(L[i][1]+L[i+1][1])/2+q*24+7,i+1,"skt","middle")}).join("")+arrow(322-ax*34,50-ay*34,322-ax*9,50-ay*9,"skg",11)+arrow(30,74,30,34,"skl",11)+T(30,24,"N","skt","middle")]},
  // a small solid model: f along the body, r to its right side, u to its top. It's on its left side, so r is up on the page. The nose is toward you, the skids are off to one side and the roof to the other
  down(){const s=25,e=9*D,O=[172,142],V=([a,b,c])=>{const X=-a*.5+c*.866,Y=-a*.866-c*.5;return [O[0]+X*s,O[1]-(b*Math.cos(e)+Y*Math.sin(e))*s]},H=(L,c)=>`<polygon points="${hull(L.map(V))}" class="${c}"/>`,ln=(L,c)=>`<polyline points="${L.map(z=>P(...V(z))).join(" ")}" class="${c}"/>`;
    const egg=t=>{const L=[];for(let f=-1;f<=1.001;f+=.05)if(f>=t)for(let g=0;g<360;g+=15){const w=Math.sqrt(Math.max(0,1-f*f));L.push([.3+1.9*f,1.05*w*Math.sin(g*D),1.05*w*Math.cos(g*D)])}return L},ring=(f,z,p,q)=>[0,45,90,135,180,225,270,315].map(g=>[f,p+z*Math.sin(g*D),q+z*Math.cos(g*D)]),brow=[];for(let t=-65;t<=65;t+=5)brow.push([.3+1.9*Math.cos(t*D),0,1.05*Math.sin(t*D)]);
    const [tx,ty]=V([.3,1.05,0]),gy=O[1]-14;let g=`<rect x="4" y="4" width="352" height="${gy-4}" class="skn"/><rect x="4" y="${gy}" width="352" height="${222-gy}" class="skzs"/>`+Ln(4,gy,356,gy,"skh");
    g+=H([[-4.8,-.35,2.2],[-5.1,-.35,2.3],[-5.2,.3,2.7],[-4.9,.3,2.7]],"skr skc1")+H([...ring(-3.7,.22,-.75,.3),...ring(-5,.15,-.25,2.2)],"skr skc1")+H([...ring(-1.2,.5,0,.2),...ring(-3.7,.24,-.75,.3)],"skr skc1");
    [.8,-.8].forEach(r=>{g+=[-.6,1.1].map(f=>ln([[f,r*.6,-.6],[f,r,-1.9]],"skq skc1")).join("")+ln([[-1.5,r,-1.9],[1.9,r,-1.9],[2.4,r,-1.6]],"skl skn0")});
    g+=H(egg(-1),"skr skc1")+H(egg(.42),"skz skzw skc1")+ln(brow,"skq skc1")+ln([[.3,0,1.04],[.3,0,1.65]],"skl skn0")+ln([[.3,-.35,1.65],[.3,.35,1.65]],"skl skn0");
    return [226,"A helicopter, small and by itself, on flat, empty ground, seen from the road. It's lying over on one side, with its skids out to the side instead of under it. The tail's bent around, and the blades are gone. One light's still on, a green one, on the high side, and it's pointing straight up at the sky. There's nobody in view.",
      g+[-9,0,9].map(v=>Ln(tx+v,ty-13-(v?0:3),tx+v,ty-24-(v?0:6),"skg")).join("")+`<circle cx="${r1(tx)}" cy="${r1(ty-4)}" r="5" class="skg skz"/>`+T(tx+22,ty-14,"green","skt")]},
  // stood on end, 3.4 to the minute. The names keep 48 apart and stay as near their own pieces as they can
  test(){const k=3.4,gap=48,top=14,Z=[];let y=top;const M=TEST.map(([,m])=>{const a=y;y+=m*k;return [a,y]}),end=y;M.forEach(([a,b],i)=>{Z.push([(a+b)/2-i*gap,1]);while(Z.length>1&&Z[Z.length-2][0]>Z[Z.length-1][0]){const [v,n]=Z.pop(),[w,q]=Z.pop();Z.push([(v*n+w*q)/(n+q),n+q])}});const at=Z.flatMap(([v,n])=>Array(n).fill(v)).map((v,i)=>v+i*gap);
    const shift=Math.max(0,24-at[0]),H=Math.ceil(Math.max(end,at[at.length-1]+24)+12);
    return [H,`The whole test as one long bar, first part at the top, each piece as long as its minutes. That's 218 minutes with the break. In order: ${TEST.map(([n,m,s])=>`${n}, ${m} minutes: ${s}`).join(". ")}.`,
      TEST.map(([n,,s],i)=>{const [a,b]=M[i],t=Math.max(at[i]+(i?0:shift),24),mid=(a+b)/2;return `<rect x="8" y="${r1(a)}" width="58" height="${r1(b-a)}" class="${n==="Break"?"skv":"skr"} skz"/>`+(n==="Break"?T(37,mid+7,"break","","middle"):"")+Ln(66,mid,76,mid,"skh")+Ln(76,mid,90,t,"skh")+T(96,t-3,n,"skt")+T(96,t+19,s)}).join("")]},
  // [height, description, drawing] like the rest, but the drawing is its own small svgs in a grid, so the type stays big enough on a phone
  shapes(){const cell=(n,L,g)=>`<svg viewBox="0 0 180 194" aria-hidden="true" class="fchart fpic">${g}${T(8,136,n,"skt")}${L.map((t,i)=>T(8,160+i*24,t,"skw")).join("")}</svg>`;
    const tall=(x,p,q,ty)=>Ln(x,p,x,q,"skh")+Ln(x-6,p,x+6,p,"skh")+Ln(x-6,q,x+6,q,"skh")+T(x+9,ty,"height"),el=(x,y,p,q,c)=>`<ellipse cx="${x}" cy="${y}" rx="${p}" ry="${q}" class="${c}"/>`,rad=Ln(50,52,92,52,"ska")+el(50,52,4,4,"sko")+T(100,59,"radius");
    return [0,"Six shapes with their lengths marked, and a formula under each. Rectangle, the inside: length times width. Triangle, the inside: half of base times height. Circle, the inside: pi times radius squared. Box, the inside: length times width times height. Can, the inside: pi times radius squared times height. Ball, the outside: 4 times pi times radius squared. Off by itself is a right triangle marked not on the sheet: leg squared plus leg squared is the long side squared.",
      cell("Rectangle, inside",["length \u00d7 width"],`<rect x="8" y="16" width="108" height="64" class="skr"/>`+T(62,102,"length","","middle")+T(123,55,"width"))+
      cell("Triangle, inside",["half of","base \u00d7 height"],`<polygon points="8,82 100,82 40,14" class="skr"/>`+Ln(40,16,40,80,"skh skd")+tall(110,14,82,55)+T(54,104,"base","","middle"))+
      cell("Circle, inside",["pi \u00d7 radius\u00b2"],el(50,52,42,42,"skr")+rad)+
      cell("Box, inside",["length \u00d7 width","\u00d7 height"],`<polygon points="8,36 30,16 104,16 104,64 82,84 8,84" class="skr"/><polyline points="8,36 82,36 82,84" class="skq"/>`+Ln(82,36,104,16,"skq")+T(45,106,"length","","middle")+T(98,90,"width")+T(111,46,"height"))+
      cell("Can, inside",["pi \u00d7 radius\u00b2","\u00d7 height"],el(48,92,40,11,"skr")+`<rect x="8" y="36" width="80" height="56" class="skn"/>`+Ln(8,36,8,92,"skq")+Ln(88,36,88,92,"skq")+el(48,36,40,11,"skr")+Ln(48,36,88,36,"ska")+el(48,36,4,4,"sko")+T(52,20,"radius")+tall(104,36,92,71))+
      cell("Ball, outside",["4 \u00d7 pi \u00d7 radius\u00b2"],el(50,52,42,42,"skr")+el(50,52,42,12,"skq skd")+rad)+
      `<svg viewBox="0 0 360 178" aria-hidden="true" class="fchart fpic skoff"><rect x="2" y="2" width="356" height="174" rx="10" class="skq skd"/><polygon points="52,20 52,106 166,106" class="skr"/><polyline points="52,90 68,90 68,106" class="skq"/>${T(44,70,"leg","","end")+T(109,130,"leg","","middle")+T(122,66,"long side")+T(346,32,"Not on the sheet","skt skx","end")+T(180,162,"leg\u00b2 + leg\u00b2 = long side\u00b2","skw","middle")}</svg>`]}
};
function sketch(a){const [h,say,g]=(SKETCH[a.show]||SKETCH.right)();if(!h)return {svg:`<div class="fk-shapes${a.show==="signs"?" fk-signs":a.show==="circuits"?" fk-two":""}" role="img" aria-label="${esc(say)}">${g}</div>`,say};return {svg:svgOf("fk-sketch",`0 0 360 ${h}`,say,g),say}}

/* ---- project charts (PMP, 2026-12-21): all 480 wide, so 20 px text stays readable on a phone. names="no" leaves out whatever would give a question away ---- */
const PW=480,list=s=>String(s??"").split(";").map(t=>t.trim()).filter(Boolean),nums=s=>String(s??"").split(",").map(t=>t.trim()===""?NaN:+t),given=v=>v!==undefined&&String(v).trim()!=="";
const T=(x,y,s,c="",an="")=>`<text x="${r1(x)}" y="${r1(y)}"${an?` text-anchor="${an}"`:""}${c?` class="${c}"`:""}>${esc(s)}</text>`,Ln=(x1,y1,x2,y2,c)=>`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${c}"/>`;
const up=(x,y,s)=>`<text transform="translate(${x},${y}) rotate(-90)" text-anchor="middle" class="fax">${esc(s)}</text>`,wide=s=>String(s).length*10; // wide: a generous guess at a label's width
const plan=(kind,h,say,g,legend="")=>({svg:svgOf("fk-plan fk-"+kind,`0 0 ${PW} ${h}`,say,g),say,legend}),hide=a=>a.names==="no",and=L=>L.length>1?L.slice(0,-1).join(", ")+" and "+L[L.length-1]:L.join("");
// "Name:4,9" entries, for the grid (power, interest) and the heat map (probability, impact)
const marks=s=>list(s).map(t=>{const m=/^(.*):\s*([\d.]+)\s*,\s*([\d.]+)$/.exec(t);return m?{n:m[1].trim(),v:+m[2],h:+m[3]}:{n:t,v:NaN,h:NaN}});
const QUADS=[["Keep satisfied",0,1],["Manage closely",1,1],["Monitor",0,0],["Keep informed",1,0]]; // name, high interest, high power
// a label goes right of its dot, or left, above or below, wherever it's inside its own box of the grid and clear of the headings, the edges and the other labels
function gridLay(a){const X=v=>44+v/10*424,Y=v=>388-v/10*376,M=marks(a.items).map(m=>({...m,x:X(m.h),y:Y(m.v)}));
  const box=M.map(m=>[m.x-9,m.y-9,m.x+9,m.y+9]);if(!hide(a))QUADS.forEach(([n,h,v])=>box.push([44+h*212+8,12+(1-v)*188+6,44+h*212+8+wide(n)+6,12+(1-v)*188+30]));
  M.forEach((m,i)=>{const w=wide(m.n),at=[[m.x+13,m.y+7,"",m.x+13],[m.x-13,m.y+7,"end",m.x-13-w],[m.x,m.y-14,"middle",m.x-w/2],[m.x,m.y+28,"middle",m.x-w/2]].map(([x,y,an,l])=>({x,y,an,b:[l,y-16,l+w,y+4]}));
    m.at=at.find(({b})=>b[0]>=(m.h>5?258:46)&&b[2]<=(m.h>5?468:254)&&b[1]>=(m.v>5?12:202)&&b[3]<=(m.v>5?198:388)&&!box.some((c,k)=>k!==i&&b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]));m.ok=!!m.at;m.at=m.at||at[0];box.push(m.at.b)});return M}
function grid(a){const M=gridLay(a),q=(m)=>QUADS.find(([,h,v])=>h===+(m.h>5)&&v===+(m.v>5))[0];
  const g=(hide(a)?"":`<rect x="256" y="12" width="212" height="188" class="fqhi"/>`)+`<rect x="44" y="12" width="424" height="376" class="fbox"/>`+Ln(256,12,256,388,"fmid")+Ln(44,200,468,200,"fmid")+
    (hide(a)?"":QUADS.map(([n,h,v])=>T(44+h*212+10,12+(1-v)*188+24,n,"fqh")).join(""))+M.map(m=>`<circle cx="${r1(m.x)}" cy="${r1(m.y)}" r="7" class="fdot"/>`+T(m.at.x,m.at.y,m.n,"",m.at.an)).join("")+
    T(44,414,"Low","fax")+T(256,414,"Interest","fax","middle")+T(468,414,"High","fax","end")+up(26,200,"Power")+up(26,366,"Low")+up(26,34,"High");
  return plan("grid",426,`Power and interest grid. Power runs up and interest runs to the right, each from 0 to 10. ${M.length?M.map(m=>`${m.n}: power ${m.v}, interest ${m.h}${hide(a)?"":`, ${q(m).toLowerCase()}`}`).join(". ")+".":hide(a)?"Four empty boxes.":"High power, low interest: keep satisfied. High power, high interest: manage closely. Low power, low interest: monitor. Low power, high interest: keep informed."}`,g)}
/* burndown: left, the work left at the start and after each step. burnup: done, and scope (one number, or one a step). days: the plan's length */
function burn(a){const dn=a.kind==="burndown",v=nums(dn?a.left:a.done),end=Math.max(1,given(a.days)?num(a.days):v.length-1),per=a.per||"Day",unit=a.unit||"points";
  const sc=nums(a.scope),s=dn?[]:v.map((_,i)=>sc.length>1?sc[i]:sc[0]),goal=dn?v[0]:s[s.length-1],P=dn?i=>r1(goal*(1-i/end)):()=>goal,mx=Math.max(1,...v,...s),p=10**Math.floor(Math.log10(Math.max(mx/4,1))),st=[1,2,5,10].map(x=>x*p).find(x=>mx/x<=5)||10*p,top=Math.ceil(mx/st)*st;
  const X=i=>54+i/end*406,Y=n=>250-n/top*232,pts=L=>L.map((n,i)=>P2(X(i),Y(n))).join(" ");let g="";
  for(let n=0;n<=top;n+=st)g+=Ln(54,Y(n),466,Y(n),"fgrid")+T(46,Y(n)+7,n,"","end");const k=Math.max(1,Math.ceil(end/7));for(let i=0;i<=end;i+=k)g+=T(X(i),276,i,"","middle");
  g+=dn?Ln(X(0),Y(goal),X(end),Y(0),"lplan"):`<polyline points="${pts(s)}" class="lplan"/>`+(v.length-1<end?Ln(X(v.length-1),Y(goal),X(end),Y(goal),"lplan"):"");
  g+=`<polyline points="${pts(v)}" class="lact"/>`+v.map((n,i)=>`<circle cx="${r1(X(i))}" cy="${r1(Y(n))}" r="5" class="fdot"/>`).join("")+T(260,304,per,"fax","middle");
  const lo=per.toLowerCase(),U=unit[0].toUpperCase()+unit.slice(1);
  return plan(a.kind,314,dn?`Burndown of ${unit} left by ${lo}. The plan falls in a straight line from ${goal} to 0 at ${lo} ${end}. ${v.map((n,i)=>`${per} ${i}: ${n} left, ${P(i)} planned`).join(". ")}.`
    :`Burnup of ${unit} done by ${lo}, against the total scope, out to ${lo} ${end}. ${v.map((n,i)=>`${per} ${i}: ${n} done of ${s[i]}`).join(". ")}.`,g,`<span class="kact">${esc(U)} ${dn?"left":"done"}</span><span class="kplan">${dn?"Plan":"Total scope"}</span>`)}
const P2=(x,y)=>r1(x)+","+r1(y);
/* tree: "Build:-120|Strong demand,0.6,300|Weak demand,0.4,80;Wait:0": an option and its cost, then each chance with its probability and result. The expected value is left for the reader */
const treeOf=s=>list(s).map(t=>{const [o,...C]=t.split("|"),m=/^(.*?)(?::\s*(-?[\d.]+))?$/.exec(o.trim());return {n:m[1].trim(),v:m[2]===undefined?0:+m[2],c:C.map(x=>{const q=x.split(",");return {n:(q[0]||"").trim(),p:N(q[1]),v:N(q[2])}})}});
const cash=(a,v)=>`${v<0?"-":""}${a.unit===undefined?"$":a.unit}${Math.abs(v)}${a.scale||""}`,pct=p=>`${r1(p*100)}%`;
function tree(a){const O=treeOf(a.tree),R=66;let y=8,g="";O.forEach(o=>{const n=Math.max(1,o.c.length);o.r=[...Array(n)].map((_,i)=>y+i*R+R/2);o.y=(o.r[0]+o.r[n-1])/2;y+=n*R+12});
  const mid=O.length?(O[0].y+O[O.length-1].y)/2:40;O.forEach(o=>{g+=Ln(32,mid,64,o.y,"fbr1")+Ln(64,o.y,206,o.y,"fbr1")+T(68,o.y-9,o.n,"fqh")+(o.v?T(68,o.y+23,cash(a,o.v)):"");
    if(!o.c.length)g+=`<polygon points="206,${o.y} 222,${o.y-10} 222,${o.y+10}" class="fnode"/>`;
    o.c.forEach((c,i)=>{const Y=o.r[i];g+=Ln(218,o.y,250,Y,"fbr1")+Ln(250,Y,472,Y,"fbr1")+T(254,Y-9,c.n)+T(254,Y+23,`${pct(c.p)}, ${cash(a,c.v)}`)});if(o.c.length)g+=`<circle cx="218" cy="${o.y}" r="12" class="fnode"/>`});
  g+=`<rect x="8" y="${mid-12}" width="24" height="24" class="fnode"/>`;const W2=v=>v<0?`a cost of ${cash(a,-v)}`:cash(a,v);
  return plan("tree",y,`Decision tree with ${O.length} choices: ${and(O.map(o=>o.n))}. ${O.map(o=>`${o.n}${o.v?`, ${W2(o.v)} up front`:", nothing up front"}. ${o.c.length?o.c.map(c=>`${c.n}: ${r1(c.p*100)} percent, ${W2(c.v)}`).join(". ")+".":"No chance step."}`).join(" ")}`,g)}
/* heat: five by five, a cell's score is probability times impact. low (default 5) is the top low score and high (default 15) the first high one */
const zone=(a,s)=>s<=(given(a.low)?num(a.low):5)?0:s>=(given(a.high)?num(a.high):15)?2:1,ZN=["low","medium","high"];
function heat(a){const M=marks(a.items),off=hide(a),lo=given(a.low)?num(a.low):5,hi=given(a.high)?num(a.high):15;let g="";
  for(let p=5;p>=1;p--){const y=8+(5-p)*74;g+=T(46,y+44,p,"","end");for(let i=1;i<=5;i++){const x=54+(i-1)*83,s=p*i,L=M.filter(m=>m.v===p&&m.h===i).map(m=>m.n).join(", ");
    g+=`<rect x="${x}" y="${y}" width="83" height="74" class="hz${off?"n":zone(a,s)} fcell"/>`+(off?"":T(x+7,y+21,s,"fscore"))+(L?T(x+41.5,y+(off?44:54),L,"fqh","middle"):"")}}
  for(let i=1;i<=5;i++)g+=T(54+(i-1)*83+41.5,402,i,"","middle");g+=T(261,430,"Impact","fax","middle")+up(18,193,"Probability");
  return plan("heat",440,`Risk heat map, five by five. Probability runs up and impact runs to the right, each from 1 to 5.${off?"":` Score is probability times impact: low to ${lo}, medium to ${hi-1}, high from ${hi}.`} ${M.map(m=>`${m.n}: probability ${m.v}, impact ${m.h}${off?"":`, score ${m.v*m.h}, ${ZN[zone(a,m.v*m.h)]}`}`).join(". ")}${M.length?".":""}`.trim(),g,
    off?"":`<span class="hz0">Low, 1 to ${lo}</span><span class="hz1">Medium, ${lo+1} to ${hi-1}</span><span class="hz2">High, ${hi} to 25</span>`)}
/* fishbone: effect, and causes="People:New crew,No backup;Tools:..." with two to four groups */
const bones=s=>list(s).map(t=>{const i=t.indexOf(":");return {n:(i<0?t:t.slice(0,i)).trim(),c:i<0?[]:t.slice(i+1).split(",").map(x=>x.trim()).filter(Boolean)}});
const wrap=(s,n)=>String(s??"").split(/\s+/).reduce((L,w)=>{const k=L.length-1;if(k>=0&&(L[k]+" "+w).length<=n)L[k]+=" "+w;else L.push(w);return L},[]);
function fishbone(a){const B=bones(a.causes),E=wrap(a.effect,9),n=Math.max(1,...B.map(b=>b.c.length)),H=n*32+18,mid=H+34;let g=Ln(8,mid,374,mid,"fspine")+`<polygon points="376,${mid} 362,${mid-8} 362,${mid+8}" class="fhead"/>`;
  B.forEach((b,i)=>{const col=i>>1,dn=i%2,x0=182+col*172,sg=dn?1:-1,ex=x0-22,ey=mid+sg*H,xa=y=>x0-22*Math.abs(y-mid)/H;g+=Ln(ex,ey,x0,mid,"fbr1")+T(ex+8,dn?ey+20:ey-8,b.n,"fqh","end");
    b.c.forEach((c,k)=>{const y=dn?mid+30+k*32:mid-H+24+k*32;g+=T(xa(y)-8,y,c,"","end")+Ln(xa(y+5)-Math.min(150,wide(c)+8),y+5,xa(y+5),y+5,"fgrid")})});
  g+=`<rect x="376" y="${mid-14-E.length*12}" width="98" height="${28+E.length*24}" rx="6" class="fnode"/>`+E.map((t,i)=>T(425,mid+7+(i-(E.length-1)/2)*24,t,"","middle")).join("");
  return plan("fishbone",2*mid,`Fishbone diagram. The problem: ${String(a.effect||"").trim()}. Possible causes. ${B.map(b=>`${b.n}: ${b.c.join(", ")}.`).join(" ")}`,g)}
function checkPlan(a){const e=[],k=a.kind,say=m=>e.push(`${k} ${m}`),long=(s,n,w)=>{if(!s)say(`has a ${w} with no name`);else if(s.length>n)say(`${w} "${s}" is ${s.length} characters (${n} at most)`)},all=L=>L.length>0&&L.every(Number.isFinite);
  if(a.names!==undefined&&!(["grid","heat"].includes(k)&&["yes","no"].includes(a.names)))say('names is only for grid and heat, "yes" or "no"');
  if(k==="grid"){marks(a.items).forEach(m=>{long(m.n,16,"label");if(![m.v,m.h].every(v=>v>=.5&&v<=9.5&&v!==5))say(`${m.n} needs power and interest from 0.5 to 9.5, and not 5, which is on the line`)});if(!e.length)gridLay(a).forEach(m=>{if(!m.ok)say(`${m.n} has no clear room for its label`)})}
  if(k==="heat"){const lo=given(a.low)?N(a.low):5,hi=given(a.high)?N(a.high):15,at={};if(!(lo>=1&&hi>lo+1&&hi<=25))say("wants low, then at least one medium score, then high, up to 25");
    marks(a.items).forEach(m=>{if(![m.v,m.h].every(v=>Number.isInteger(v)&&v>=1&&v<=5))say(`${m.n} needs whole numbers from 1 to 5 for probability and impact`);const c=m.v+","+m.h;at[c]=at[c]?at[c]+", "+m.n:m.n});Object.values(at).forEach(s=>long(s,7,"cell label"))}
  if(k==="burndown"||k==="burnup"){const v=nums(k==="burndown"?a.left:a.done),w=k==="burndown"?"left":"done";if(!all(v)||v.length<2||v.some(n=>n<0))say(`needs ${w}, two or more numbers`);if(given(a.days)&&!(Number.isInteger(N(a.days))&&N(a.days)>=v.length-1&&N(a.days)<=60))say(`days needs a whole number from ${v.length-1} to 60`);
    if(k==="burndown"&&!(v[0]>0))say("starts with no work left");if(k==="burnup"){const s=nums(a.scope);if(!all(s)||s.some(n=>n<=0)||![1,v.length].includes(s.length))say(`needs scope, one number or ${v.length}`)}}
  if(k==="tree"){const O=treeOf(a.tree);if(O.length<2||O.length>4)say(`has ${O.length} choices (want 2 to 4)`);O.forEach(o=>{long(o.n,13,"choice");if(!Number.isFinite(o.v))say(`${o.n} has a bad cost`);if(o.c.length===1||o.c.length>3)say(`${o.n} has ${o.c.length} chances (want none, 2 or 3)`);o.c.forEach(c=>{long(c.n,21,"chance");if(!(c.p>0&&c.p<1)||!Number.isFinite(c.v))say(`${o.n}, ${c.n} needs a probability between 0 and 1 and a result`)});
    if(o.c.length&&Math.abs(o.c.reduce((s,c)=>s+c.p,0)-1)>1e-6)say(`${o.n} probabilities don't add to 1`)})}
  if(k==="fishbone"){const B=bones(a.causes),E=wrap(a.effect,9);if(!given(a.effect)||E.length>4||E.some(w=>w.length>9))say("effect needs one to four short lines, 9 characters each");if(B.length<2||B.length>4)say(`has ${B.length} groups (want 2 to 4)`);B.forEach(b=>{long(b.n,14,"group");if(b.c.length<1||b.c.length>3)say(`${b.n} has ${b.c.length} causes (want 1 to 3)`);b.c.forEach(c=>long(c,14,"cause"))})}
  return e}
const PLAN={grid,heat,burndown:burn,burnup:burn,tree,fishbone};

function draw(a){if(!a||a.type!=="chart"||!KINDS.has(a.kind))return null;if(a.kind==="xytable"&&given(a.card))return scatter(a);return ({dials,plane,blocks,xytable,scatter,road,sketch,...PLAN})[a.kind](a)}
// what a listener hears for the figure (its aria-label): the readings, never the markup
function say(a){const d=a&&a.type==="chart"&&KINDS.has(a.kind)?draw(a):null;return d?d.say:""}
function check(a,o={}){const e=[];if(!a||!KINDS.has(a.kind))return e;const need=(k,lo,hi)=>{const v=N(a[k]);if(!Number.isFinite(v))e.push(`${a.kind} needs ${k}`);else if(v<lo||v>hi)e.push(`${a.kind} ${k} ${v} outside ${lo} to ${hi}`)};
  if(!o.option&&!a.title)e.push(`${a.kind} figure needs a title`);
  if(PLAN[a.kind]){if(o.option)e.push(`${a.kind} is too small to read as an answer option`);e.push(...checkPlan(a))}
  if(a.kind==="dials"||a.kind==="plane"){need("bank",-90,90);need("pitch",-45,45);need("heading",0,359)}
  if(a.kind==="blocks"){const B=parseBoxes(a.boxes);if(!B.length)e.push("blocks needs boxes");B.forEach((b,i)=>{if(!b)e.push(`blocks box ${i} needs six numbers x,y,z,w,d,h`);else if(b.w<=0||b.d<=0||b.h<=0)e.push(`blocks box ${i} needs a positive size`)});
    if(B.every(Boolean)){overlapping(B).forEach(([i,j])=>e.push(`blocks boxes ${i} and ${j} overlap`));floating(B).forEach(i=>e.push(`blocks box ${i} floats (nothing under it)`));
      const L=parseLabels(a.labels);if(!L.length)e.push("blocks needs labels");L.forEach(({n,i})=>{if(!B[i])e.push(`blocks label ${n} names box ${i}, which isn't there`)});
      if(new Set(L.map(l=>l.n)).size!==L.length)e.push("blocks label numbers repeat");if(L.every(l=>B[l.i]))blockLayout(a).spots.forEach(s=>{if(s.hidden)e.push(`blocks label ${s.n} has no face in view`)})}}
  if(a.kind==="blocks"){const n=parseBoxes(a.boxes).length;if(!cornerOf(a.from))e.push(`blocks from is "low,high" and the like, not ${a.from}`);["mark","apart"].forEach(k=>{if(given(a[k])&&!nums(a[k]).every(i=>Number.isInteger(i)&&i>=0&&i<n))e.push(`blocks ${k} names a box that isn't there`)})}
  if(a.kind==="road")roadRows(a).forEach((r,i)=>{const w=`road box ${i+1}`;if(!(N(r.total)>=0)||!(N(r.since)>=0))e.push(`${w} needs total and since in kilometers`);if(!TURNS[r.turn])e.push(`${w} turn is one of ${Object.keys(TURNS).join(", ")}, not ${r.turn}`);if(given(r.heading)&&!(N(r.heading)>=0&&N(r.heading)<360))e.push(`${w} heading ${r.heading} outside 0 to 359`);if(given(r.marks)&&![0,1,2,3].includes(N(r.marks)))e.push(`${w} has 0 to 3 marks`);if(i&&Math.abs(N(r.total)-N(roadRows(a)[i-1].total)-N(r.since))>.006)e.push(`${w}: ${r.total} isn't ${r.since} past the box before`)});
  if(a.kind==="sketch"){if(!SKETCH[a.show])e.push(`sketch show is one of ${Object.keys(SKETCH).join(", ")}, not ${a.show}`);if(o.option)e.push("sketch is too small to read as an answer option")}
  if(a.kind==="dials"&&a.look!==undefined&&a.look!=="official")e.push(`dials look is "official" or left out, not ${a.look}`);
  if(a.kind==="scatter"||a.kind==="xytable"&&given(a.card)){const n=given(a.n)?N(a.n):17,c=cardOf(a.card);if(!(Number.isInteger(n)&&n>=5&&n<=17))e.push(`${a.kind} n is 5 to 17`);if(!given(a.card)&&!Number.isInteger(N(a.seed)))e.push("scatter needs an integer seed");
    if(c&&(c.length!==2*n+1||c.some(r=>!/^\d+$/.test(r)||r.length!==2*(2*n+1))))e.push(`${a.kind} card ${a.card} isn't ${2*n+1} rows of ${2*n+1} two digit numbers`)}
  else if(a.kind==="xytable"){if(!Number.isInteger(N(a.seed)))e.push("xytable needs an integer seed");if(a.n!==undefined&&!(Number.isInteger(N(a.n))&&N(a.n)>=2&&N(a.n)<=15))e.push("xytable n is 2 to 15")}
  return e}
// every chart prop in any string inside x: the attributes its kind needs, and a kind the app can draw at all
function scan(x,o=[]){if(typeof x==="string"){for(const m of x.matchAll(/<prop\s+((?:[^>"]|"[^"]*")*)>/g)){const a={};m[1].replace(/([\w-]+)="([^"]*)"/g,(_,k,v)=>a[k]=v);if(a.type!=="chart")continue;
    if(a.kind&&!KINDS.has(a.kind)&&!["bars","evm","cfd","control","network"].includes(a.kind))o.push(`unknown chart kind ${a.kind}`);else if(PLAN[a.kind]||a.kind==="sketch")o.push(...check(a))}}
  else if(x&&typeof x==="object")Object.values(x).forEach(v=>scan(v,o));return o}
W.HalcyonFigs={KINDS:[...KINDS],PLANS,SKETCHES:Object.keys(SKETCH),TURNS:Object.keys(TURNS),draw,say,check,scan,mount,xyVal,xyNear,scatterVal,cardVal,sides,shown,parseBoxes,touches,floating,overlapping};
})(typeof window!=="undefined"?window:globalThis);
