// Caution Three's app side (2026-12-24): the scattered table, the race card, the official dials, standing blocks, the roadbook box, the rating item, the three drills,
// the roadbook page, the Test day page, and the lesson sections that are only for the screen.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tableWords, fullSay } from "../tools/voices.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), DIR = "courses/rally/";
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const w = { HALCYON_DATA: {} }; const load = (...L) => L.forEach(f => new Function("window", read(f))(w));
load("order.js", "figs.js", "qtypes.js", DIR + "piles.js", DIR + "drill.js", DIR + "roadbook.js", ...fs.readdirSync(path.join(ROOT, DIR, "mock")).map(f => DIR + "mock/" + f));
const F = w.HalcyonFigs, QT = w.HalcyonQ, D = w.HalcyonDrill, RB = w.HalcyonRoadbook, PILES = w.HALCYON_DATA.rally.piles;
const card = [...Array(35)].map((_, r) => [...Array(35)].map((_, c) => String(10 + (r * 7 + c * 3) % 90)).join("")); w.HALCYON_DATA.testcard = { card };
const chart = (kind, a) => ({ type: "chart", kind, title: "T", ...a });

test("the scattered table: same seed, same numbers, two digits, and its label never gives a value away", () => {
  for (const s of [1, 77, 999999]) for (let x = -17; x <= 17; x += 5) for (let y = -17; y <= 17; y += 5) { const v = F.scatterVal(s, x, y, 17); assert.equal(v, F.scatterVal(s, x, y, 17)); assert.ok(v >= 10 && v <= 99) }
  const f = F.draw(chart("scatter", { seed: 7, n: 17 })).svg; assert.equal((f.match(/<td data-x=/g) || f.match(/<td/g)).length >= 1225, true);
  const said = F.say(chart("scatter", { seed: 7, n: 17 })); assert.match(said, /17/); for (const x of [3, 9]) assert.ok(!said.includes(` ${F.scatterVal(7, x, x + 1, 17)}.`));
  assert.deepEqual(F.check(chart("scatter", { seed: 7, n: 17 })), []); assert.ok(F.check(chart("scatter", { seed: 7, n: 40 })).length); assert.ok(F.check(chart("scatter", { n: 17 })).length);
});
test("the race card: row 17 minus Y, two digits at X plus 17", () => {
  for (const [x, y] of [[-17, 17], [17, -17], [2, -3], [0, 0]]) assert.equal(F.cardVal("testcard", x, y, 17), +card[17 - y].substr(2 * (x + 17), 2));
  const a = chart("xytable", { card: "testcard", n: 17 }); assert.match(F.draw(a).svg, /<table/); assert.deepEqual(F.check(a), []); assert.doesNotMatch(F.say(a), /undefined|NaN/);
});
test("the official dials say and draw the lean, and one dial can stand alone", () => {
  const a = { look: "official", bank: -30, pitch: 10, heading: 90 }; assert.deepEqual(F.check(chart("dials", a)), []);
  assert.notEqual(F.draw(chart("dials", a)).svg, F.draw(chart("dials", { ...a, bank: 30 })).svg); assert.notEqual(F.draw(chart("dials", a)).svg, F.draw(chart("dials", { bank: -30, pitch: 10, heading: 90 })).svg);
  const one = F.draw(chart("dials", { ...a, show: "attitude" })).svg; assert.doesNotMatch(one, />N</); assert.match(F.draw(chart("dials", a)).svg, />N</);
});
test("the block figure: every corner draws, every labeled block shows, and counts match the pile's own", () => {
  for (const p of PILES) { const L = p.labels.split(",").map(s => +s.split(":")[1]); assert.equal(L.length, 10); const see = F.shown(p.boxes);
    L.forEach((i, k) => { const t = F.sides(p.boxes, i).flatMap(([, l]) => l).sort((a, b) => a - b); assert.deepEqual(t, p.touch[k].slice().sort((a, b) => a - b)); assert.ok(see[i], `pile ${p.id || ""} block ${i} is labeled and hidden`) });
    assert.deepEqual(F.check(chart("blocks", { boxes: p.boxes, labels: p.labels })), []) }
  const p = PILES[0], from = ["high,high", "low,high", "low,low", "high,low"].map(f => F.draw(chart("blocks", { boxes: p.boxes, from: f })).svg); assert.equal(new Set(from).size, 4);
  assert.notEqual(F.draw(chart("blocks", { boxes: p.boxes, labels: p.labels, apart: "0" })).svg, F.draw(chart("blocks", { boxes: p.boxes, labels: p.labels })).svg);
});
test("the roadbook box draws every turn, and says its marks", () => {
  for (const turn of F.TURNS) { const a = chart("road", { total: "8.40", since: "0.36", turn, heading: 275, marks: 2 }); assert.deepEqual(F.check(a), [], turn); assert.match(F.say(a), /8\.40/); assert.doesNotMatch(F.say(a), /[\u2013\u2014]|undefined/) }
  assert.ok(F.check(chart("road", { total: "8.40", turn: "spin" })).length); assert.ok(F.check(chart("road", { total: "8.40", turn: "left", marks: 4 })).length);
});

const SJ = w.HALCYON_DATA.rally.mock.flatMap(p => p.questions).filter(q => q.rate);
test("a rating item pays 2 for the same rating and 1 for a step away", () => {
  const q = { kind: "match", rate: true, reuse: true, left: ["a", "b", "c", "d", "e"], right: ["Very unlikely", "Unlikely", "Unsure", "Likely", "Very likely"], a: [0, 1, 2, 3, 4], q: "How likely?", why: "Ours." };
  assert.deepEqual(QT.points(q, [0, 1, 2, 3, 4]), [10, 10]); assert.deepEqual(QT.points(q, [1, 2, 3, 4, 3]), [5, 10]); assert.deepEqual(QT.points(q, [2, 3, 4, 1, 2]), [0, 10]); assert.deepEqual(QT.points(q, undefined), [0, 10]);
  assert.equal(QT.credit(q, [1, 1, 2, 3, 4]), .9); assert.equal(QT.rate({ ...q, rate: undefined }), false);
});
test("the mock forms: 276 questions a test, every item checks, and every figure draws", () => {
  assert.equal(SJ.length, 48);
  const n = {}; for (const p of w.HALCYON_DATA.rally.mock) { const t = /^Test (\d)/.exec(p.formName)[1]; n[t] = (n[t] || 0) + p.questions.length; p.questions.forEach(q => assert.deepEqual(QT.check(q), [], p.formName + ": " + String(q.q).slice(0, 60))); assert.deepEqual(F.scan(p, []), [], p.formName) }
  assert.deepEqual(n, { 1: 276, 2: 276, 3: 276 });
});

test("the drills: every step makes items with one right answer, and the answer's place moves around", () => {
  const R = D.mulberry(11), data = { piles: PILES }; w.HALCYON_DATA.rally = { ...w.HALCYON_DATA.rally, card };
  for (const d in D.DRILLS) D.DRILLS[d].steps.forEach((s, k) => { if (!s) return; for (let t = 0; t < 6; t++) { const { items } = D.make(d, k, s.sizes[0], R, data); assert.equal(items.length, s.sizes[0], d + k);
    for (const it of items) { if (s.tap) { const got = { tap: it.touch.filter(j => !it.hid.includes(j)), unseen: it.hid.length }; assert.equal(D.mark(d, k, it, got).ok, true); assert.equal(D.mark(d, k, it, { ...got, unseen: got.unseen + 1 }).miss, "hidden"); continue }
      if (s.stage === "A" || s.stage === "B") { assert.equal(D.mark(d, k, it, it.a).ok, true); continue }
      const ok = it.opts.map((_, q) => D.mark(d, k, it, q).ok); assert.equal(ok.filter(Boolean).length, 1); assert.equal(ok[it.a], true);
      if (d === "page") { assert.equal(new Set(it.opts.map(o => o.v)).size, 5); assert.deepEqual(it.opts.map(o => o.k).sort(), ["guess", "ok", "sign", "slip", "swap"]) }
      if (s.stage === "C") for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) { const A = it.opts[i], B = it.opts[j]; assert.ok(D.apartBy([A.heading, A.pitch, A.bank], [B.heading, B.pitch, B.bank]) >= 32) } }
    if (s.sizes[0] >= 20 && d !== "stack" && it4(s)) { const c = {}; items.forEach(i => c[i.a] = (c[i.a] || 0) + 1); assert.ok(Math.max(...Object.values(c)) - Math.min(...Object.values(c)) <= 1) } } });
  function it4(s) { return !s.stage || s.stage === "C" }
});
test("the saved record: bests, the next step, and what counts", () => {
  const row = (o = {}) => ({ at: 1, d: "page", step: 1, n: 10, right: 10, reached: 10, ms: 9e4, miss: {}, ...o }); let r = null;
  assert.equal(D.nextStep(null, "page"), 0); r = D.record(r, row({ step: 0, n: 5, learn: 1 })); assert.equal(D.nextStep(r, "page"), 1); assert.deepEqual(r.best, {});
  r = D.record(r, row({ at: 2 })); assert.equal(D.nextStep(r, "page"), 1); r = D.record(r, row({ at: 3, right: 9 })); assert.equal(D.nextStep(r, "page"), 2); assert.equal(r.best["page/1/10"].right, 10);
  r = D.record(r, row({ at: 4, w: "phone", right: 7 })); assert.equal(r.best["page/1/10/phone"].right, 7);
  assert.deepEqual(D.recent(r, "page"), { right: 26, n: 30 }); let big = null; for (let i = 0; i < 260; i++) big = D.record(big, row({ at: i, d: "dial", step: 4, n: 25, right: 20 })); assert.equal(big.log.length, 200); assert.equal(D.recent(big, "dial").n, 120);
  const m = { TR: { got: 0, max: 0, n: 0 }, IC: { got: 3, max: 6, n: 2 }, BC: { got: 0, max: 0, n: 0 } }; D.mastery(m, r); assert.deepEqual(m.TR, { got: 78, max: 90, n: 30 }); assert.deepEqual(m.IC, { got: 3, max: 6, n: 2 });
  assert.equal(D.worst("page", row({ right: 5, reached: 6, miss: { swap: 1 } })).k, "late"); assert.equal(D.worst("page", row({ right: 7, miss: { swap: 3 } })).k, "swap"); assert.equal(D.worst("page", row()), null);
});
test("two devices' rounds add up when they sync", () => {
  const m = /function drillMerge[\s\S]*?\n[^\n]*\}\}/.exec(read("engine.js"))[0], merge = new Function("recTime", m + ";return drillMerge")(r => r._t || r.upd || 0);
  const a = { upd: 5, log: [{ at: 1, d: "page" }, { at: 5, d: "page" }], best: { "page/2/20": { right: 15, ms: 9 } } }, b = { upd: 4, log: [{ at: 1, d: "page" }, { at: 4, d: "dial" }], best: { "page/2/20": { right: 15, ms: 8 }, x: { right: 1, ms: 1 } } }, r = merge(a, b);
  assert.deepEqual(r.log.map(x => x.at), [1, 4, 5]); assert.equal(r.best["page/2/20"].ms, 8); assert.ok(r.best.x); assert.equal(r.upd, 5);
});

test("the roadbook fills in: blank, pencil, then ink, and eleven lamps", () => {
  const sc = (s, i) => ({ id: "s" + i, title: "T" + i, s }), B = RB.boxes([{ num: 1, title: "A", done: true, scenes: [sc(3, 0), sc(1, 1)] }, { num: 2, title: "B", done: false, scenes: [sc(3, 0), sc(null, 1)] }], 12);
  assert.equal(B.length, 12); assert.deepEqual(B[0].boxes.map(b => b.state), ["ink", "ink"]); assert.deepEqual(B[1].boxes.map(b => b.state), ["pencil", "blank"]); assert.equal(B[5].boxes.length, 12); assert.equal(B[5].out, false);
  const tasks = Object.fromEntries(["VA", "AR", "WK", "MK", "RC", "SJ", "SDI", "PS", "TR", "IC", "BC", "AI"].map(t => [t, t])), now = 1e12, L = RB.lamps({ TR: { got: 90, max: 100, n: 33 }, VA: { got: 10, max: 100, n: 33 } }, tasks, { log: [{ d: "page", at: now - 9 * 864e5 }] }, now);
  assert.equal(L.length, 11); const by = t => L.find(l => l.t === t); assert.equal(by("TR").level, 3); assert.equal(by("TR").dim, true); assert.equal(by("VA").level, 1); assert.equal(by("AR").level, 0);
});

test("the copy: no long dashes, and the Test day page has the facts it's for", () => {
  for (const f of ["drill.js", "decks.js", "roadbook.js", "testday.js", "piles.js", "entry.js", "decks/words.js", "decks/math.js", "decks/problems.js", "decks/analogies.js", "decks/passages.js", "decks/aviation.js"]) assert.doesNotMatch(read(DIR + f), /[\u2013\u2014]/, f);
  const T = read(DIR + "testday.js"); for (const s of ["Table Reading", "Situational Judgment", "Pilot", "90 days", "2.2 pounds", "3.78 liters"]) assert.ok(T.includes(s), s);
});

const TABLE = '<table><tr><th></th><th>Questions</th><th>Minutes</th></tr><tr><td>Table Reading</td><td>40</td><td>7</td></tr><tr><td>Break</td><td></td><td>15</td></tr></table>';
test("full= reads a table in the Full edition and leaves the Story edition silent", () => {
  assert.equal(tableWords([["", "Questions", "Minutes"], ["Table Reading", "40", "7"], ["Break", "", "15"]]), "Table Reading, Questions 40, Minutes 7. Break, Minutes 15.");
  const p = `<p>Before.</p><prop title="T" say="" full="table">${TABLE}</prop>`; assert.match(fullSay(p, false), /say="Table Reading, Questions 40, Minutes 7\. Break, Minutes 15\."/); assert.match(fullSay(p, true), /say=""/);
  assert.match(fullSay('<prop title="T" say="" full="Two boxes."></prop>', false), /say="Two boxes\."/); const plain = '<prop title="T" say="Hi."></prop>'; assert.equal(fullSay(plain, false), plain); // everything without full= stays byte for byte
  assert.match(read("tools/pages.mjs"), /if\(s\.screen\)return/);
});

load(DIR + "decks/words.js", DIR + "decks/math.js", DIR + "decks/problems.js", DIR + "decks/analogies.js", DIR + "decks/passages.js", DIR + "decks/aviation.js", DIR + "decks.js");
const K = w.HalcyonDecks, DECKS = w.HALCYON_DATA.rally.decks;
test("the decks: every card has five choices, one key and a why, and no id is used twice", () => {
  assert.deepEqual(DECKS.map(d => [d.id, d.cards.length]), [["words", 500], ["math", 123], ["problems", 120], ["analogies", 150], ["passages", 40], ["aviation", 158]]); const ids = DECKS.flatMap(d => d.cards.map(c => c.id)); assert.equal(new Set(ids).size, ids.length);
  for (const d of DECKS) for (const c of d.cards) { assert.equal(new Set(c.opts).size, 5, c.id); assert.ok(c.a >= 0 && c.a < 5 && c.why && c.q, c.id) }
});
test("dealing: new cards easy first, one of a kind, misses back first, and a right one rests", () => {
  const R = D.mulberry(5), [W5, M] = DECKS, now = 20000 * 864e5; let rec = null; const a = K.deal(M, 20, rec, R); assert.equal(a.length, 20); assert.equal(new Set(a.map(c => c.id)).size, 20); assert.equal(new Set(a.map(c => c.fam)).size, Math.min(20, new Set(M.cards.map(c => c.fam)).size));
  const b = K.deal(W5, 10, rec, R); assert.ok(b.every(c => c.level === 1)); b.forEach((c, i) => rec = K.mark(rec, c.id, i > 2, now)); assert.equal(K.missed(W5, rec).length, 3); assert.equal(K.known(W5, rec).length, 7);
  const n = K.deal(W5, 10, rec, R).map(c => c.id); b.slice(0, 3).forEach(c => assert.ok(n.includes(c.id))); b.slice(3).forEach(c => assert.ok(!n.includes(c.id)));
  const c = M.cards[0], x = K.again(M, c, new Set([c.id]), R); assert.equal(x.fam, c.fam); assert.notEqual(x.id, c.id); assert.equal(K.again(W5, b[0], new Set([b[0].id]), R), b[0]);
  assert.deepEqual(K.order({ opts: ["1", "2", "3", "4", "5"] }, R), [0, 1, 2, 3, 4]); assert.deepEqual(K.order(b[0], R).sort(), [0, 1, 2, 3, 4]);
  let full = null; for (const id of DECKS.flatMap(d => d.cards.map(c => c.id))) full = K.mark(full, id, true, now); assert.ok(JSON.stringify(full).length < 30000); // the server takes 60,000
  const P = DECKS.find(d => d.id === "passages"); assert.equal(P.cases.length, 8);
  for (const n of [10, 20]) { const p = K.deal(P, n, null, R); assert.equal(p.length, n); for (let i = 0; i < n; i += 5) { const g = p.slice(i, i + 5); assert.equal(new Set(g.map(c => c.case)).size, 1); assert.deepEqual(g.map(c => c.cq), [1, 2, 3, 4, 5]) } }
  const bad = P.cards.find(c => c.cq === 3), pr = K.mark(null, bad.id, false, now); assert.equal(K.deal(P, 10, pr, R)[0].case, bad.case); // a passage with a miss comes first
});
test("two devices' deck cards merge card by card", () => { const m = /function deckMerge[^\n]*/.exec(read("engine.js"))[0], merge = new Function("recTime", m + ";return deckMerge")(r => r.upd || 0);
  assert.deepEqual(merge({ upd: 2, cards: { a: [1, 5], b: [0, 6] } }, { upd: 3, cards: { a: [0, 5], b: [2, 4], c: [1, 1] } }).cards, { a: [0, 5], b: [0, 6], c: [1, 1] }) });
test("the course entry can't reach the shelf by accident", () => { const ww = {}; for (const f of ["courses.js", DIR + "entry.js"]) new Function("window", read(f))(ww); const E = ww.HALCYON_COURSES.filter(c => c.id === "rally"); assert.equal(E.length, 1);
  if (!/id:"rally"/.test(read("courses.js"))) assert.equal(E[0].status, undefined); const full = path.join(ROOT, DIR, "full"); if (fs.existsSync(full)) assert.deepEqual(E[0].scripts.filter(s => s.startsWith("full/")), fs.readdirSync(full).filter(f => /^ch\d+\.js$/.test(f)).sort().map(f => "full/" + f), "entry.js lists every chapter that's written"); E[0].scripts.forEach(s => { if (!/^(meta|cast|full)/.test(s)) assert.ok(fs.existsSync(path.join(ROOT, DIR, s)), s) }) });

test("a chapter can have fewer decisions: its boxes, its pages, and its count on the admin page", () => {
  const B = RB.boxes([{ num: 1, title: "A", done: true, scenes: Array.from({ length: 9 }, (_, i) => ({ id: "s" + i, title: "T", s: 3 })) }], 3, n => ({ 2: 8 })[n] || 12); assert.deepEqual(B.map(c => c.boxes.length), [9, 8, 12]);
  const eng = read("engine.js"), part = eng.slice(eng.indexOf('const STORY=()=>store.get("storymode",false);'), eng.indexOf("function prefsNow()")), adm = /function stepCount[^\n]*?\n/.exec(read("admin.html"))[0].replace(/\/\/.*/, ""), count = new Function(adm + ";return stepCount")();
  for (const n of [8, 9, 10, 12]) { const scenes = Array.from({ length: n }, (_, i) => ({ id: "f1s" + (i + 1) })), c = { num: 1, scenes, lesson: { sections: [{}, {}], split: { at: 1, before: "f1s6" } }, drills: [{ after: "f1s2" }, { after: "f1s2" }, { after: "f1s7" }], exercise: { after: "f1s8" }, quiz: [], between: [{ after: "f1s4", title: "T", text: ["x"] }, { after: "f1s8", title: "U", text: ["y"] }] };
    const A = new Function("window", "store", "labsOf", "TRACKS", part + "\nreturn {steps,relayout}")(w, { get: (k, d) => d }, () => [], { full: { list: () => [c] } }), L = A.steps(c); assert.equal(L.filter(x => x.k === "scene").length, n); assert.equal(L.at(-1).k, "end"); const st = { pos: 0, max: 0, lx: 0, picks: {} }; A.relayout(1, st); assert.equal(count(c, st.lx, st.sx, st.bx), L.length, `${n} decisions`) }
});

test("the note at the end of the book: its exact words, on the last chapter's ending, and only when every decision there is made", () => { const w2 = {}, src = read(DIR + "testday.js"); new Function("window", "document", src)(w2, {}); const P = w2.HALCYON_PAGES.rally, env = (left, n = 12) => ({ course: { planned: 12 }, esc: s => s, get: () => null, chapters: () => [{ num: n, scenes: [{ s: 3 }, { s: left ? null : 1 }] }] });
  const h = P.chapter(12, "end", env(false)); assert.match(h, /<h2[^>]*>What's real<\/h2>/); assert.ok(h.includes("Azalai isn't a real place, and neither is the Table. But mines left over from old wars still hurt people in many real countries, long after the fighting is over. If you ever think you're near one, stop, stay where you are, call for help, and wait for the people whose job it is."));
  for (const x of [P.chapter(12, "end", env(true)), P.chapter(12, "lesson", env(false)), P.chapter(11, "end", env(false, 11)), P.home(env(false))]) assert.doesNotMatch(x, /What's real|Azalai/) });
test("the review links to lesson sections that are there, and the service worker's list has the book's side files", () => { const w3 = {}; new Function("window", read(DIR + "review.js"))(w3); if (!fs.existsSync(path.join(ROOT, DIR, "full/ch12.js"))) return; for (const f of fs.readdirSync(path.join(ROOT, DIR, "full"))) new Function("window", read(DIR + "full/" + f))(w3); const F2 = w3.HALCYON_DATA.rally.full; let n = 0;
  (function walk(x) { if (Array.isArray(x)) return x.forEach(walk); if (!x || typeof x !== "object") return; if (x.ch && x.sec !== undefined) { n++; const c = F2.find(c => c.num === x.ch); assert.ok(c && c.lesson.sections[x.sec], `chapter ${x.ch} section ${x.sec}`) } Object.values(x).forEach(walk) })(w3.HALCYON_REVIEW.rally); assert.ok(n > 50); for (const f of ["labs", "recaps", "review", "guide"]) assert.ok(read("sw.js").includes(`"/${DIR}${f}.js"`), f) });
