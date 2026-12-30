// Two Minutes Dead's background sounds (engine.js AMB_HEIST): what plays on every page. The sounds go by the page, not by its words, so a rewrite can't move one by accident, but a new page
// or one that moved has to be placed here by hand: read it, then list it in the engine and below.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import vm from "node:vm";
const root = new URL("../", import.meta.url), read = p => fs.readFileSync(new URL(p, root), "utf8"), E = read("engine.js"), W = {}, run = p => new Function("window", read(p))(W);
run("order.js"); for (let n = 1; n <= 12; n++) run(`courses/heist/full/ch${String(n).padStart(2, "0")}.js`);
const FULL = [...W.HALCYON_DATA.heist.full].sort((a, b) => a.num - b.num), O = W.HalcyonOrder;
const pages = FULL.flatMap(c => ["open", ...c.scenes.map((_, i) => "s" + i), ...O.between(c).map(b => b.pid), "end"].map(p => `${c.num}.${p}`));
const w = {}; vm.createContext(w); vm.runInContext(E.slice(E.indexOf("const AMB_RAIN="), E.indexOf("window.__amb=")).replace(/^const /gm, "var ") + ";var COURSE={id:'heist'},CH=null,PMP2=()=>false;function at(n,p,t,k){CH={num:n};return ambFor(t||'',k||'',p)}", w);
const at = (page, ...a) => { const i = page.indexOf("."); return w.at(+page.slice(0, i), page.slice(i + 1), ...a) };
// the quiet rooms, the only ones the engine doesn't name
const ROOM = "1.open 1.s0 1.s1 1.b1 1.s2 1.b2 1.s6 1.b6 1.s7 1.b7 1.s8 1.s9 1.s10 1.s11 1.b11 2.open 2.s0 2.b0 2.b2 2.s6 3.open 3.s0 3.s1 3.s2 3.s3 3.b7 3.s8 3.s11 3.end 4.open 4.s0 4.s1 4.s2 4.s3 4.s6 4.s7 4.s8 4.b8 4.s9 4.s10 4.b10 4.b10_1 4.b10_2 4.b10_3 4.s11 4.b11 4.b11_1 6.open 6.s0 6.s1 7.s0 7.s1 7.s2 7.s8 7.s9 7.b9 7.s10 7.b10 8.s0 8.s1 8.s2 8.s3 8.s4 8.s5 9.b1 9.b1_1 9.b1_2 9.s2 9.s3 9.s4 9.s5 9.s6 9.s7 9.s8 9.s9 9.s10 9.b10 9.b10_1 9.b10_2 9.s11 10.b8 10.b11 11.open 11.s0 11.s1 11.s2 11.b2 11.b2_1 11.b6 11.b6_1 11.b6_2 11.s7 11.b7 12.open 12.s0 12.s1 12.s2 12.b2 12.b2_1 12.b2_2 12.b5_1".split(" ");
const LISTED = Object.entries(w.AMB_HEIST).flatMap(([k, L]) => L.split(" ").map(p => [p, k === "hush" ? "" : k]));

test("every page of the book is placed, once, and no place is left for a page that's gone", () => {
  const all = [...LISTED.map(x => x[0]), ...ROOM]; assert.equal(new Set(all).size, all.length, "a page is listed twice"); assert.deepEqual([...all].sort(), [...pages].sort());
});
test("each page gets its own sound, whatever words are on it, and everything else is the quiet room", () => {
  const storm = "The rain came down on the flight line, and the servers hummed at midnight in the kitchen.";
  for (const [p, k] of LISTED) { assert.equal(at(p), k, p); assert.equal(at(p, storm), k, p) } for (const p of ROOM) assert.equal(at(p, storm), "boardroom", p);
  for (const c of FULL) for (const p of ["lesson", "lesson2", null, undefined]) assert.equal(w.at(c.num, p, storm, p && /lesson/.test(p) ? "lesson" : ""), "boardroom");
});
test("only loops this workspace makes, and none with a phone, a bell or a clock in it", () => {
  const src = read("tools/ambience.py"), used = new Set([...LISTED.map(x => x[1]).filter(Boolean), "boardroom"]); for (const k of used) assert.match(src, new RegExp(`write\\("${k}"`), k);
  for (const k of ["hospital", "mission", "briefing", "highbay", "village", "servers", "launch"]) assert.ok(!used.has(k), k);
});
test("the other books' sounds don't look at the page", () => { for (const id of ["pilot", "asep", "salvage", "rally", "cisa", "lsat"]) { vm.runInContext(`COURSE={id:"${id}"}`, w); for (const t of ["", "We drove all night.", "The wind got up."]) assert.equal(w.at(1, "b11_1", t), w.at(1, undefined, t), id) } vm.runInContext(`COURSE={id:"heist"}`, w) });
