// Scene pictures that sit right after a paragraph (courses/heist/art-places.js, 2026-12-29). The paragraph is named by its first and last words. This fails when a text edit
// changes them, so a picture can't quietly go missing or land somewhere else: put the new words in art-places.js (and in the picture folder's placements.json).
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import vm from "node:vm";
const read = p => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8"), w = {}; w.window = w; vm.createContext(w); const run = f => vm.runInContext(read(f), w, { filename: f });
run("order.js"); run("courses.js"); const O = w.HalcyonOrder, c = w.HALCYON_COURSES.find(x => x.id === "heist"); c.scripts.forEach(s => run(c.root + s)); const D = w.HALCYON_DATA.heist;
const ALL = Object.entries(D.places).flatMap(([n, P]) => Object.entries(P).flatMap(([page, L]) => L.map(([id, start, end]) => ({ n: +n, page, id, start, end }))));
const blank = () => ({ picks: {}, flags: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, dom: {}, quiz: null });
// the ways a reader can have played a chapter: nothing decided, every best answer, every worst one
const plays = ch => [blank(), ...["best", "worst"].map(how => { const s = blank(); ch.scenes.forEach((sc, i) => { const j = how === "best" ? sc.opts.findIndex(o => o.best) : sc.opts.reduce((a, o, k) => o.s < sc.opts[a].s ? k : a, 0), o = sc.opts[j]; s.picks[i] = j; s.score += o.s; for (const k in o.d || {}) s.m[k] += o.d[k]; if (o.flag) s.flags[o.flag] = true }); return s })];
const texts = p => { const ch = D.full.find(x => x.num === p.n); assert.ok(ch, `${p.id}: chapter ${p.n}`); if (p.page === "open") return [ch.opening];
  if (/^b\d/.test(p.page)) { const b = O.between(ch).find(x => x.pid === p.page); assert.ok(b, `${p.id}: no page ${p.page} in chapter ${p.n}`); return [b.text] }
  const sc = p.page === "end" ? null : ch.scenes.find(s => s.id === p.page); assert.ok(p.page === "end" || sc, `${p.id}: no page ${p.page} in chapter ${p.n}`); return plays(ch).map(s => sc ? sc.text(s, {}, s.flags) : ch.closing(s, {}, s.flags)) };

test("every picture's paragraph is on its page, once, however the reader played", () => {
  const bad = []; for (const p of ALL) texts(p).forEach(T => { const n = T.map(O.picPlain).filter(t => t && t.startsWith(p.start) && t.endsWith(p.end)).length; if (n !== 1) bad.push(`${p.id} (chapter ${p.n}, ${p.page}): ${n} paragraphs have its words`) }); assert.deepEqual([...new Set(bad)], []); assert.equal(ALL.length, 120);
});
test("ids are used once, belong to their chapter, are in reading order and have alt text, and only heist's own scripts carry them", () => {
  assert.equal(new Set(ALL.map(p => p.id)).size, ALL.length); for (const p of ALL) { assert.match(p.id, new RegExp(`^f${p.n}p\\d+$`)); assert.ok((D.alt[p.id] || "").length > 20, p.id) } for (const t of Object.values(D.alt)) assert.doesNotMatch(t, /[\u2013\u2014]| - /);
  assert.ok(c.scripts.indexOf("art-places.js") < c.scripts.indexOf("full/ch01.js")); assert.match(read("engine.js"), /\(meta\|cast\|alt\|art-places\)/); // loaded with the book's core, before any page is drawn
});
test("order.js pictures: marks go on the paragraph, nothing else moves, and unclear words show nothing", () => {
  const T = ["One two three.", "<!--hold:2-->", '<span class="said">"Four</span> five six."', "One two three.", "Seven."];
  const L = (...x) => O.pictures(T, x); assert.deepEqual([...L(["a1", '"Four five', 'six."'])], [T[0], T[1], T[2] + "<!--pic:a1-->", T[3], T[4]]);
  assert.deepEqual([...L(["a1", "One", "three."])], T); assert.deepEqual([...L(["a1", "Nobody", "wrote this."])], T); assert.equal(O.pictures(T, undefined), T);
  assert.deepEqual([...O.pictures(["New first line.", ...T], [["a2", "Seven", "."]])].at(-1), "Seven.<!--pic:a2-->"); // a paragraph added above doesn't shift it
});
