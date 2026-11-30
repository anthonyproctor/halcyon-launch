/* Halcyon frame (UX step 3, 2026-11-30). DESIGN.md has the brief; css/components.css (the "UX step 3" block) draws it.
   This file runs the parts of the frame that need no course data:
   - the nav buttons: a bottom tab dock on a phone (Library, Book, Listen, Progress, Profile), a left rail on a wider screen. A tab lights
     the moment a finger lands on it and shows a pressed state, so a tap never looks ignored while the next screen draws.
   - the dock hides while the keyboard is open (a focused text field), so it never sits on top of what you're typing.
   - the Settings sheet: Focus mode, Ambience, World, Help, Admin and Sign out. Opened from Settings in the rail or from the Profile page.
   - where the player docks: under the reading column on a wider screen (the column's left edge and width, as CSS variables).
   engine.js calls window.frameSync() after every screen draws (navSync), after it has filled the side panel (ctxSync).
   Breakpoints: phone up to 860px; 861 to 1099px a left rail and one column; 1100px and up three zones. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const PHONE=matchMedia("(max-width:860px)");
const TABS=["liblink","homelink","listenlink","proglink","username"];

/* ---- pressed state, and the tab lights on touch ---- */
function press(e){const b=e.target&&e.target.closest&&e.target.closest(".topnav .navbtn");if(!b||b.id==="contlink")return;b.classList.add("press");
  if(b.id==="setbtn")return;if(!PHONE.matches||TABS.includes(b.id)){document.querySelectorAll(".topnav .navbtn.on").forEach(x=>{if(x!==b)x.classList.remove("on")});b.classList.add("on")}}
function unpress(){document.querySelectorAll(".topnav .navbtn.press").forEach(x=>x.classList.remove("press"))}
document.addEventListener("pointerdown",press,{passive:true});
["pointerup","pointercancel","dragstart"].forEach(t=>document.addEventListener(t,()=>setTimeout(unpress,120),{passive:true}));
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.matches&&e.target.matches(".topnav .navbtn"))press(e)});

/* ---- the keyboard: a focused text field hides the dock ---- */
const TEXTY='input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]):not([type=reset]),textarea,[contenteditable=""],[contenteditable="true"]';
function kbd(){const a=document.activeElement,on=PHONE.matches&&!!(a&&a.matches&&a.matches(TEXTY));if(document.body.classList.contains("kbd")!==on)document.body.classList.toggle("kbd",on)}
// the dock comes back only once the finger is up: a tap on Send with the keyboard open must not land on a dock that slid in under it
let DOWN=false,KT=0;document.addEventListener("pointerdown",()=>{DOWN=true},true);document.addEventListener("pointerup",()=>{DOWN=false;if(KT){clearTimeout(KT);KT=setTimeout(kbdLater,250)}},true);document.addEventListener("pointercancel",()=>{DOWN=false},true);
function kbdLater(){KT=0;if(DOWN){KT=setTimeout(kbdLater,100);return}kbd()}
document.addEventListener("focusin",e=>{clearTimeout(KT);KT=0;if(DOWN&&!(e.target&&e.target.matches&&e.target.matches(TEXTY))){KT=setTimeout(kbdLater,250);return}kbd()});document.addEventListener("focusout",()=>{clearTimeout(KT);KT=setTimeout(kbdLater,250)});
if(window.visualViewport)visualViewport.addEventListener("resize",kbd);

/* ---- the Settings sheet ---- */
let RET=null,INERT=null;
function setOpen(from){const sh=$("setsheet"),bk=$("setback");if(!sh||!sh.hidden)return;RET=from||document.activeElement;
  INERT=[...document.body.children].filter(e=>e!==sh&&e!==bk&&!e.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(e.tagName));INERT.forEach(e=>e.inert=true);
  sh.hidden=false;bk.hidden=false;$("settitle").setAttribute("tabindex","-1");$("settitle").focus()}
function setClose(restore){const sh=$("setsheet"),bk=$("setback");if(!sh||sh.hidden)return;sh.hidden=true;bk.hidden=true;(INERT||[]).forEach(e=>e.inert=false);INERT=null;
  const r=RET;RET=null;if(restore&&r&&r.isConnected&&r.offsetParent!==null)r.focus()}
function setWire(){const sh=$("setsheet");if(!sh)return;
  $("setbtn").onclick=()=>setOpen($("setbtn"));$("setclose").onclick=()=>setClose(true);$("setback").onclick=()=>setClose(true);
  $("setworld").onclick=()=>{setClose(false);$("worldlink").click()};$("sethelp").onclick=()=>{setClose(false);$("guidelink").click()};
  sh.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();setClose(true);return}
    if(e.key!=="Tab")return;const f=[...sh.querySelectorAll("button,a[href],input")].filter(x=>x.offsetParent!==null&&!x.disabled);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&(document.activeElement===a||document.activeElement===$("settitle"))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
  // a sign out or a page change from inside the sheet closes it
  $("signout").addEventListener("click",()=>setClose(false),true)}
window.HalcyonSettings={open:setOpen,close:setClose};

/* ---- the Profile page's Settings button (engine.js renderMe draws it; the dock has no room for a sixth tab) ---- */
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("#mesettings");if(b)setOpen(b)});

/* ---- skip past the rail to the page (the left rail lists every section of the chapter) ---- */
document.addEventListener("click",e=>{if(!(e.target&&e.target.id==="skipmain"))return;const pg=$("page"),h=pg&&(pg.querySelector("#chhead button, h1, h2")||pg);if(!h)return;if(!h.matches("button,a,input"))h.tabIndex=-1;h.focus()});

/* ---- the player docks under the reading column on a wider screen ---- */
let raf=0;
function place(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const p=$("page");if(!p)return;const r=p.getBoundingClientRect(),R=document.documentElement.style;
  let right=r.right;const rail=document.querySelector(".rail");if(document.body.dataset.track==="book"&&rail&&rail.offsetParent&&rail.getBoundingClientRect().left>r.right)right=rail.getBoundingClientRect().right; // the Audiobook's player spans the text and the bookmarks: room for every scene tick
  const l=Math.round(r.left)+"px",w=Math.round(right-r.left)+"px";if(R.getPropertyValue("--pg-l")!==l)R.setProperty("--pg-l",l);if(R.getPropertyValue("--pg-w")!==w)R.setProperty("--pg-w",w)})}
addEventListener("resize",place,{passive:true});

/* ---- after every screen ---- */
let LAST;
window.frameSync=function(){const t=document.body.dataset.track;if(t!==LAST){LAST=t;setClose(false)}unpress();kbd();place()};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setWire);else setWire();
PHONE.addEventListener("change",()=>{kbd();place()});
})();
