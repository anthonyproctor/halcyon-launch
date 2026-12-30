// Two Minutes Dead's coasters (badges/heist.js, 2026-12-29): what earns each one, and that no name, line or requirement a reader can see says what's coming. Made-up facts only.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const W = {}, run = p => new Function("window", fs.readFileSync(new URL("../" + p, import.meta.url), "utf8"))(W);
["courses.js", "badges.js", "badges/heist.js"].forEach(run);
const HB = W.HalcyonBadges, D = W.HALCYON_BADGES.heist, C = W.HALCYON_COURSES.find(c => c.id === "heist"), by = id => D.items.find(x => x.id === "heist-" + id);
const ids = Array.from({ length: 12 }, (_, i) => Array.from({ length: 12 }, (_, k) => `f${i + 1}s${k + 1}`));
const F = o => ({ course: "heist", planned: 12, flags: {}, exams: [], final: false, tasks: {}, doms: ["People", "Process", "Business Environment"], weights: C.examWeights, hasMock: true, listen: {}, today: "2026-12-29",
  chapters: ids.map((L, i) => ({ n: i + 1, title: "x", done: false, picks: {}, ids: L, best: L.map(() => 0), rd: 0, quiz: null })), ...o });
const got = f => Object.keys(HB.evaluate(D, f, C.target).got).map(x => x.slice(6)).sort();

test("nothing done earns nothing", () => assert.deepEqual(got(F()), []));
test("a coaster for every chapter, and one more at six and at twelve", () => {
  for (let n = 1; n <= 12; n++) { const f = F(); f.chapters.forEach(c => { c.done = c.n <= n }); const g = got(f), pad = x => "ch" + String(x).padStart(2, "0");
    assert.deepEqual(g.filter(x => /^ch\d/.test(x)), Array.from({ length: n }, (_, i) => pad(i + 1))); assert.equal(g.includes("half"), n >= 6, "half at " + n); assert.equal(g.includes("book"), n === 12, "book at " + n) }
});
test("a practice exam at 70 earns one, 69 doesn't, and passing the final earns its own", () => {
  const ex = right => [{ at: "2026-12-29T10:00:00Z", mode: "exam", right, total: 100 }];
  assert.ok(!got(F({ exams: ex(69) })).includes("practice-pass")); assert.deepEqual(got(F({ exams: ex(70) })), ["practice-pass"]); assert.deepEqual(got(F({ final: true })), ["final"]);
});
test("a chapter quiz at 70, the streaks, a clean chapter and the readiness meter", () => {
  let f = F(); f.chapters[0].quiz = [13, 20]; assert.ok(!got(f).includes("quiz")); f.chapters[0].quiz = [14, 20]; assert.deepEqual(got(f), ["quiz"]);
  const listen = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [`2026-12-${20 + i}`, 700])); assert.deepEqual(got(F({ listen: listen(2) })), []); assert.deepEqual(got(F({ listen: listen(3) })), ["streak-3"]); assert.deepEqual(got(F({ listen: listen(7) })), ["streak-3", "streak-7"]);
  f = F(); f.chapters[3].done = true; f.chapters[3].picks = Object.fromEntries(ids[3].map((_, i) => [i, 0])); assert.ok(got(f).includes("clean-run")); f.chapters[3].rd = 1; assert.ok(!got(f).includes("clean-run"));
  const tasks = Object.fromEntries(["People", "Process", "Business Environment"].map(d => [d, { got: 15, max: 15, n: 5, d }])); assert.ok(got(F({ tasks })).includes("ready"));
});
test("every hidden one takes its own pick, first time through", () => {
  const hid = D.items.filter(x => x.hidden); assert.ok(hid.length >= 7); assert.equal(new Set(hid.map(x => x.rule.ch)).size, hid.length, "one a chapter at most");
  for (const it of hid) { const f = F(), c = f.chapters[it.rule.ch - 1], i = c.ids.indexOf(it.rule.scene); c.picks[i] = it.rule.opt; assert.ok(got(f).includes(it.id.slice(6)), it.id); c.picks[i] = (it.rule.opt + 1) % 4; assert.ok(!got(f).includes(it.id.slice(6)), it.id); c.picks[i] = it.rule.opt; c.rd = 1; assert.ok(!got(f).includes(it.id.slice(6)), it.id + " after a redo") }
});
test("nothing that shows before it's earned names a person or a thing that happens", () => {
  const plot = /Mia|Gabe|Jesse|Kelly|Junior|Nash|Price|Tommy|Sunshine|Walt|Howie|Ruth|Dot|Backup|Dean|gun|dead|died|die\b|kill|pool|tape|funeral|wake|tower|chair|bow|bottle/i, ctx = { planned: 12, hasMock: true, mockOne: C.mockOneLabel, meter: D.readiness.name, target: C.target };
  for (const it of D.items) { const need = HB.need(it, ctx); assert.doesNotMatch(need, plot, it.id); if (it.hidden) assert.match(need, /^Hidden\./); else if (it.rule.type !== "chapter") assert.doesNotMatch(it.name, plot, it.id) } // a locked chapter shows its number, never its name (engine.js shelfHTML)
  for (const k of ["shelf", "one"]) assert.doesNotMatch(D[k], plot); assert.doesNotMatch(D.readiness.name + D.readiness.explain, plot);
});
test("a chapter's line stays inside its chapter: nobody's named before the reader's met them, and nobody's death or secret is said", () => {
  const met = { Earl: 5, Nash: 2, Kelly: 3 };
  for (const it of D.items.filter(x => x.rule.ch)) { for (const [n, ch] of Object.entries(met)) if (it.rule.ch < ch) assert.doesNotMatch(it.name + " " + it.line, new RegExp("\\b" + n + "\\b"), it.id); assert.doesNotMatch(it.line, /Nash|Sunshine|Gabe|poison|murder|killed|Ruth/, it.id) }
  assert.doesNotMatch(D.items.filter(x => !x.rule.ch && !x.hidden).map(x => x.line).join(" "), /Mia|Gabe|Jesse|Kelly|Nash|Price|Tommy/);
});
test("the readiness wording never sounds like a real pass mark or a chance of passing", () => { const t = [D.readiness.name, D.readiness.explain, by("ready").name, by("ready").line, HB.need(by("ready"), { meter: D.readiness.name, target: C.target })].join(" "); assert.doesNotMatch(t, /\bodds\b|real exam wants|chance|you'll pass/i); assert.match(D.readiness.explain, /PMI doesn't say what it takes to pass/) });
test("the coaster draws in every state, with a mark of its own on every one", () => {
  assert.equal(new Set(D.items.map(x => x.mark)).size, D.items.length);
  for (const it of D.items) for (const st of ["got", "locked", "hidden"]) { const s = HB.art(it, D, st, 56); assert.match(s, /^<svg/); assert.doesNotMatch(s, /undefined|NaN/) }
  const other = { form: "qastamp", color: { paper: "#fff", rim: "#000", ink: "#000" } }, it = { mark: "pen", rule: { type: "book" } }; assert.match(HB.art(it, other, "got", 56), /translate\(20 18\) scale\(1\)/); // the other books' marks haven't moved
});
