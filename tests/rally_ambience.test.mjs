// Caution Three's background sounds (engine.js AMB_RALLY): what plays on every story page, the mined road, and the voice lines the Cast page is waiting for (2026-12-25).
// A rewrite that moves a page to another sound fails here: read the page, then change the phrase in AMB_RALLY or the list below.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import vm from "node:vm";
const root = new URL("../", import.meta.url), read = p => fs.readFileSync(new URL(p, root), "utf8"), nn = n => String(n).padStart(2, "0");
const w = {}; w.window = w; vm.createContext(w); const run = f => vm.runInContext(read(f), w, { filename: f });
run("courses/rally/cast.js"); for (let n = 1; n <= 12; n++) run(`courses/rally/full/ch${nn(n)}.js`);
const D = w.HALCYON_DATA.rally, FULL = [...D.full].sort((a, b) => a.num - b.num), E = read("engine.js");
// the engine's own lists and ambFor, with the book and the chapter given
vm.runInContext(E.slice(E.indexOf("const AMB_RAIN="), E.indexOf("window.__amb=")).replace(/^const /gm, "var ") + ";var COURSE={id:'rally'},CH=null,PMP2=()=>false;function at(n,t,k){CH=n?{num:n}:null;return ambFor(t,k||'')}", w);
const plain = s => (Array.isArray(s) ? s.map(plain).join(" ") : String(s || "")).replace(/<!--.*?-->/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const st = v => ({ flags: {}, score: v, picks: {}, m: { trust: v * 2, conf: v * 2, health: v * 2 } }), say = (x, v) => plain(typeof x === "function" ? x(st(v), {}, {}) : x);
const pages = c => [[c.num + "open", v => say(c.opening, v)], ...c.scenes.map(s => [s.id, v => say(s.text, v), s]), ...(c.between || []).map((b, k) => [`${c.num}between${k}`, v => say(b.text, v)]), [c.num + "end", v => say(c.closing, v)]];

const PLAYS = {
  rallycar: "1open f1s3 f1s7 f1s8 2open f3s2 f4s5 f4s6 f4s7 f4s10 f4s12 f6s2 f6s5 f6s8 f6s9 f6s11 f7s1 f7s2 f7s3 f7s4 f7s8 f7s9 f7s10 f7s11 f7s12 f9s2 f9s3 f9s4 f9s11 f9s12",
  wind: "f1s1 f1s2 f1s4 f1s5 f1s6 f2s12 3open f3s1 f3s7 f3s8 f3s9 f3s12 f4s8 f4s9 f4s11 4end f5s1 f5s2 f5s3 f5s4 f5s5 5end 6open f6s1 f6s7 f6s10 f7s5 f7s6 f7s7 7end 8open f8s10 f8s11 f8s12 9open f9s9 9end 10open f10s1 f10s2 f10s5 f10s6 f10s8 f10s9 f10s12 10end",
  village: "f1s9 f1s10 f3s3 f3s4", camp: "f1s11 f1s12 2end 3end 5open f5s6 f5s7 f6s12 6end 7open f8s1 f8s2 f8s3 f8s4 f8s5 f8s6 f8s7 8end f9s1",
  tent: "1end f3s10 f3s11 f5s8 f5s9 f5s10 f5s11 f5s12", sandstorm: "f2s1 f2s2 f2s3 f2s4 f2s5 f2s6 f2s7 f2s8 f2s9 f2s10 f2s11", cargo: "4open f4s1 f4s2 f4s3 f4s4",
};
test("chapters 1 to 10: every page has its own place's sound, however the reader has done", () => {
  const want = {}; for (const k in PLAYS) PLAYS[k].split(" ").forEach(p => want[p] = k); const bad = [];
  for (const c of FULL.filter(c => c.num < 11)) for (const [id, text] of pages(c)) { if (/between/.test(id)) continue; for (const v of [0, 24, 36]) { const got = w.at(c.num, text(v)); if (got !== want[id]) bad.push(`${id}: ${got}, not ${want[id]}`) } }
  assert.deepEqual([...new Set(bad)], []);
});
test("the mined road, chapters 11 and 12: wind on every page, whatever's picked, and on the lessons; only the two pages at home in January are let out", () => {
  const out = [];
  for (const c of FULL.filter(c => c.num > 10)) { assert.equal(w.at(c.num, "", "lesson"), "wind"); assert.equal(w.at(c.num, "The engine hummed and we were doing ninety over the gravel in the storm."), "wind"); assert.equal(w.at(c.num, ""), "wind");
    for (const [id, text, s] of pages(c)) for (const v of [0, 24, 36]) for (const after of ["", ...(s ? s.opts.map(o => " " + plain(o.after) + " " + plain(o.why)) : [])]) { const got = w.at(c.num, text(v) + after); if (got !== "wind") out.push(id + " " + got) } }
  assert.deepEqual([...new Set(out)], ["f12s12 morning", "12end morning"]);
});
test("a page that names a mine gets the wind in any chapter, and lessons before the mined road are in the quiet tent", () => {
  for (const n of [1, 8, 10]) { assert.equal(w.at(n, "We were doing ninety. It was a mine."), "wind"); assert.equal(w.at(n, "It's mined on both sides, behind the camp."), "wind"); assert.equal(w.at(n, "", "lesson"), "tent") }
  assert.equal(w.at(3, "Nothing here to go by."), "wind"); // the fallback is the open desert, never the office
});
test("the race's loops are made by tools/ambience.py, and no loop is asked for that isn't", () => {
  const src = read("tools/ambience.py"); for (const [k] of [...w.AMB_RALLY, ...w.AMB_RALLY_MINED, ["tent"], ["wind"]]) assert.match(src, new RegExp(`write\\("${k}"`), k);
});
test("Hear buttons: every person in the cast has a line for tools/cast_samples.py, word for word from the book", () => {
  const M = JSON.parse(read("courses/rally/cast/voice/samples.json")).samples, V = JSON.parse(read("tools/gemini_voices.json")).courses.rally; assert.deepEqual(Object.keys(M).sort(), Array.from(D.cast, p => p.id).sort());
  // the punctuation before "he said" is a comma in the book and the end of the sentence here, so words are compared, in order, inside one paragraph
  const key = s => plain(s).toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim(), paras = {};
  for (let n = 1; n <= 12; n++) paras[n] = read(`courses/rally/full/ch${nn(n)}.js`).split("\n");
  for (const id in M) { const { who, line } = M[id]; assert.ok(V[who], `${id}: ${who} has a voice`); let at = 0;
    for (let n = 1; n <= 12 && !at; n++) for (const p of paras[n]) { const said = who === "narrator" ? p : [...p.matchAll(/data-who=\\?"([^"\\]+)[^>]*>(.*?)<\/span>/g)].filter(m => m[1] === who).map(m => m[2]).join(" "); if (key(said).includes(key(line))) { at = n; break } }
    assert.ok(at, `${id}: "${line}" isn't in the book`); if (id !== "florian") assert.ok(at <= 3, `${id}: chapter ${at}`) } // Florian only counts down before chapter 6
});
test("the alt text of the pictures goes with pictures this book can have", () => {
  run("courses/rally/alt.js"); const ids = new Set(FULL.flatMap(c => [`ch${nn(c.num)}-banner`, ...c.scenes.map(s => s.id)])), A = w.HALCYON_DATA.rally.alt;
  assert.deepEqual([...ids].filter(i => !A[i]), []); for (const i in A) { assert.ok(ids.has(i) || /^f\d+-/.test(i), i); assert.doesNotMatch(A[i], /[\u2013\u2014]/) }
});
