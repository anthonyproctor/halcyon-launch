// Question types beyond single answer (qtypes.js): scoring, saved answer shapes, how each reads aloud, and the rules the checkers hold items to.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const w = {}; for (const f of ["order.js", "figs.js", "qtypes.js", "tests/fixtures/qtypes.js"]) new Function("window", read(f))(w);
const C = w.HALCYON_QT_CHARTS, QT = w.HalcyonQ, F = w.HALCYON_QT_FIXTURE, KINDS = ["multi", "match", "point", "pull"];
const KEY = { multi: [0, 2], match: [2, 0, 1], point: 1, pull: [0, 0] };

test("scoring is all or nothing", () => {
  for (const k of KINDS) { assert.equal(QT.right(F[k], KEY[k]), true, k); assert.equal(QT.done(F[k], KEY[k]), true, k); assert.equal(QT.right(F[k], -1), false); assert.equal(QT.done(F[k], -1), false) }
  assert.equal(QT.right(F.multi, [0]), false); assert.equal(QT.done(F.multi, [0]), false); // half right is unfinished, never part credit
  assert.equal(QT.right(F.multi, [0, 1]), false); assert.equal(QT.done(F.multi, [0, 1]), true);
  assert.equal(QT.right(F.match, [2, 0, 3]), false); assert.equal(QT.done(F.match, [2, 0, -1]), false);
  assert.equal(QT.right(F.pull, [0, 1]), false); assert.equal(QT.right(F.point, 2), false);
});

test("a single answer item scores as it always did", () => {
  assert.equal(QT.kind(F.single), ""); assert.equal(QT.right(F.single, 1), true); assert.equal(QT.right(F.single, 0), false); assert.equal(QT.right(F.single, undefined), false);
  assert.equal(QT.done(F.single, 0), true); assert.equal(QT.done(F.single, -1), false); assert.equal(QT.askHTML(F.single), "");
});

test("a saved answer that no longer fits its item is dropped, and the rest stay", () => {
  const byId = { a: F.single, b: F.multi, c: F.single, d: F.match, e: F.point, f: F.pull };
  assert.deepEqual(QT.prune({ a: 2, b: 2, c: [0, 1], d: [2, 0], e: 9, f: [0, 0], gone: 1 }, byId), { a: 2, f: [0, 0], gone: 1 });
  assert.equal(QT.fits(F.multi, [0, 0]), false); assert.equal(QT.fits(F.multi, [0, 1, 2]), false);
});

test("every fixture item passes", () => { for (const k in F) assert.deepEqual(QT.check(F[k]), [], k) });

test("bad items are named", () => {
  const bad = (k, o, re) => assert.match(QT.check({ ...F[k], ...o }).join("\n"), re);
  bad("multi", { a: [0] }, /says choose 2 but has 1 right/); bad("multi", { a: undefined }, /no key/); bad("multi", { a: [0, 9] }, /doesn't fit/); bad("multi", { a: [0, 0] }, /doesn't fit/); bad("multi", { choose: undefined }, /choose is/);
  bad("multi", { q: "Which three come first?" }, /says three but choose is 2/); bad("multi", { opts: F.multi.opts.slice(0, 3) }, /3 entries/);
  bad("match", { a: [2, 0] }, /2 matches for 3 items/); bad("match", { a: [2, 0, 0] }, /used twice/); bad("match", { a: undefined }, /0 matches/); assert.deepEqual(QT.check({ ...F.match, a: [2, 0, 0], reuse: true }), []);
  bad("point", { chart: F.point.chart.replace(/ say="[^"]*"/, "") }, /no text alternative/); bad("point", { a: 7 }, /isn't one of/); bad("point", { chart: "" }, /drawn kind/);
  bad("point", { spots: F.point.spots.map((s, i) => i ? s : { x: 7, y: 75 }) }, /spot A has no text alternative/); bad("point", { spots: F.point.spots.map((s, i) => i ? s : { ...s, x: 26, y: 64 }) }, /too close/); bad("point", { spots: F.point.spots.map((s, i) => i ? s : { ...s, x: 120 }) }, /off the chart/);
  bad("pull", { line: "The project is {1} budget." }, /blanks 1 for 2 lists/); bad("pull", { blanks: [{ opts: ["over", "under"] }, F.pull.blanks[1]] }, /blank 1 has no key/); bad("pull", { blanks: undefined }, /blanks has 0/);
  bad("single", { a: [0, 1] }, /one number/); bad("single", { kind: "mutli" }, /unknown kind/); bad("single", { choose: 2 }, /no kind/); bad("multi", { why: "" }, /no explanation/);
});

test("each type reads aloud in the screen's order, with no markup or dashes", () => {
  for (const k of KINDS) { const T = [...QT.say(F[k], "mqX1"), ...QT.sayKey(F[k], "mqX1")]; assert.ok(T.length > 2); T.forEach(t => { assert.doesNotMatch(t, /[<>{}\u2013\u2014]|undefined/); assert.match(t, /[.?!]$/) }) }
  assert.deepEqual(QT.say(F.pull, "k").slice(1, 3), ["Choose a term for each blank.", "The project is blank one budget and blank two schedule."]);
  assert.deepEqual(QT.sayKey(F.pull, "k"), ["The full line. The project is over budget and ahead of schedule."]);
  assert.match(QT.say(F.point, "k")[2], /^The chart\. Three lines/); assert.match(QT.sayKey(F.point, "k")[0], /^The answer is spot B\./);
  const o = w.HalcyonOrder.perm("mqX1", 5), L = o.map((i, p) => F.multi.a.includes(i) ? "ABCDE"[p] : "").filter(Boolean);
  assert.equal(QT.sayKey(F.multi, "mqX1")[0], `The answers are ${L.join(" and ")}.`);
});

// the real checkers, run on a copy of the repo's text files with an item slipped in
test("check_full, check_final and check_course fail on a bad item and take a good one", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "qtypes-")), cp = f => { const to = path.join(tmp, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.cpSync(path.join(ROOT, f), to, { recursive: true, filter: s => !/\.(mp3|webp|png|jpg)$/.test(s) }) };
  ["tools", "full/v2", "mock", "final", "qtypes.js", "figs.js", "order.js", "courses.js", "lab.js", "courses/cisa/full", "courses/cisa/mock.js", "courses/cisa/mock2.js", "courses/cisa/meta.js", "courses/cisa/labs.js"].forEach(cp);
  fs.writeFileSync(path.join(tmp, "full/BIBLE.md"), "`speakers`: Ruth, Walt, Maisie\n## Flags table\n| `stub` |\n"); // the real one is private and not in git; its lists only add errors that are there either way
  const run = (...a) => { const r = spawnSync(process.execPath, a, { cwd: tmp, encoding: "utf8" }); return r.stdout + r.stderr }, errs = s => s.split("\n").filter(l => /ERROR|Error:/.test(l)).sort();
  const JOBS = [
    ["mock/people.js", ["tools/check_full.mjs", "mock/people.js"], "window.HALCYON_MOCK.find(p=>p.part==='People').questions"],
    ["full/v2/ch03.js", ["tools/check_full.mjs", "full/v2/ch03.js"], "window.HALCYON_FULL.find(c=>c.num===3).quiz"],
    ["final/pmp.js", ["tools/check_final.mjs"], "window.HALCYON_FINAL[0].questions"],
    ["courses/cisa/full/ch02.js", ["tools/check_course.mjs", "cisa", "courses/cisa/full/ch02.js"], "window.HALCYON_DATA.cisa.full.find(c=>c.num===2).quiz"],
    ["courses/cisa/mock.js", ["tools/check_course.mjs", "cisa"], "window.HALCYON_DATA.cisa.mock[0].questions"]];
  try {
    for (const [file, cmd, list] of JOBS) {
      const src = read(file), clean = errs(run(...cmd)), swap = it => { fs.writeFileSync(path.join(tmp, file), `${src}\n;{const L=${list},k=L.findIndex(x=>x.case===undefined&&x.passage===undefined),b=L[k];L[k]={...${JSON.stringify(it)},task:b.task,domain:b.domain,approach:b.approach,level:b.level}}`); return errs(run(...cmd)).filter(l => !clean.includes(l) && !/answer positions|answer longest|answer shortest|quiz right|mockBlurb/.test(l)) };
      for (const k of KINDS) assert.deepEqual(swap(F[k]), [], `${file}: a good ${k} item`);
      assert.match(swap({ ...F.multi, a: [0] }).join(), /choose 2 but has 1/, file); assert.match(swap({ ...F.match, a: undefined }).join(), /0 matches/, file);
      assert.match(swap({ ...F.point, chart: F.point.chart.replace(/ say="[^"]*"/, "") }).join(), /no text alternative/, file);
      assert.match(swap({ ...F.pull, why: F.pull.why + " \u2014 " }).join(), /dash/, file);
      fs.writeFileSync(path.join(tmp, file), src);
    }
    // a chart in a chapter's lesson and in a case set
    const bad = C.tree.replace("0.6,400", "0.7,400"), add = (file, cmd, code) => { const src = read(file), clean = errs(run(...cmd)); fs.writeFileSync(path.join(tmp, file), `${src}\n;${code}`); const out = errs(run(...cmd)).filter(l => !clean.includes(l)).join(); fs.writeFileSync(path.join(tmp, file), src); return out };
    assert.match(add("courses/cisa/mock.js", JOBS[4][1], `Object.assign(${JOBS[4][2]}[0],${JSON.stringify(F.multi)})`), /mockBlurb in courses\.js says single answer/); // the intro has to change with the bank
    for (const [file, cmd, ch] of [["full/v2/ch03.js", JOBS[1][1], "window.HALCYON_FULL.find(c=>c.num===3)"], ["courses/cisa/full/ch02.js", JOBS[3][1], "window.HALCYON_DATA.cisa.full.find(c=>c.num===2)"]]) {
      assert.equal(add(file, cmd, `${ch}.lesson.sections[0].body.push(...${JSON.stringify(Object.values(C))})`), "", file); assert.match(add(file, cmd, `${ch}.lesson.sections[0].body.push(${JSON.stringify(bad)})`), /chart: tree Build it probabilities don't add to 1/, file) }
    assert.match(add("mock/process.js", ["tools/check_full.mjs", "mock/people.js", "mock/process.js"], `window.HALCYON_MOCK.flatMap(p=>p.cases||[])[0].text.push(${JSON.stringify(bad)})`), /case \w+ chart: tree Build it/);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }) }
});

const FG = w.HalcyonFigs, attrs = p => { const a = {}; p.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => a[k] = v); return a };
test("project charts: the samples pass, draw cleanly and say every value", () => {
  assert.deepEqual(FG.scan(C), []); assert.deepEqual(QT.check(w.HALCYON_QT_GRIDPOINT), []);
  for (const k in C) { const d = FG.draw(attrs(C[k])); assert.doesNotMatch(d.svg + d.say + d.legend, /NaN|undefined|Infinity|[\u2013\u2014]/, k); assert.match(d.say, /\.$/) }
  const say = k => FG.say(attrs(C[k]));
  assert.match(say("grid"), /Mayor: power 9, interest 8, manage closely\./); assert.match(say("burndown"), /Day 5: 22 left, 20 planned\./); assert.match(say("burnup"), /Sprint 4: 78 done of 120\./);
  assert.match(say("tree"), /Buy it, a cost of \$60K up front\. Strong demand: 60 percent, \$250K\. Weak demand: 40 percent, a cost of \$20K\./); assert.match(say("heat"), /R1: probability 4, impact 5, score 20, high\./); assert.match(say("fishbone"), /The problem: Parts arrive late\..*Tools: Old scanner\./);
  assert.doesNotMatch(FG.draw(attrs(w.HALCYON_QT_GRIDPOINT.chart)).say, /manage closely|satisfied/i); assert.doesNotMatch(FG.draw({ ...attrs(C.heat), names: "no" }).say, /score|high\./);
});
test("bad project charts are named", () => {
  const bad = (k, o, re) => assert.match(FG.check({ ...attrs(C[k]), ...o }).join("\n"), re, k);
  bad("grid", { title: "" }, /needs a title/); bad("grid", { items: "Mayor:5,8" }, /on the line/); bad("grid", { items: "Mayor" }, /needs power/); bad("grid", { items: "Mayor:8,8;Governor:8,8;Council:8,8;Sponsor:8,8;Senator:8,8;Chair:8,8" }, /no clear room/);
  bad("burndown", { left: "40,x" }, /needs left/); bad("burndown", { days: "3" }, /days needs/); bad("burnup", { scope: "100,120" }, /needs scope/);
  bad("tree", { tree: "A:-1|x,0.5,3|y,0.4,1;B" }, /don't add to 1/); bad("tree", { tree: "A" }, /1 choices/); bad("heat", { items: "R1:6,2" }, /whole numbers/); bad("heat", { items: "R1:2,2;R2:2,2;R3:2,2" }, /cell label/);
  bad("fishbone", { causes: "People:New" }, /1 groups/); bad("fishbone", { causes: "People:A cause that runs on and on;Tools:Old" }, /14 at most/); bad("fishbone", { effect: "" }, /effect needs/);
  assert.match(FG.scan([C.heat.replace("heat", "heet")]).join(), /unknown chart kind heet/); assert.match(FG.check(attrs(C.tree), { option: true }).join(), /too small/);
  assert.match(QT.check({ ...w.HALCYON_QT_GRIDPOINT, chart: C.grid.replace("9,8", "5,8") }).join(), /chart: grid Mayor/);
});
test("a listener hears a project chart's values", async () => {
  const { segments } = await import(path.join(ROOT, "tools/voices.mjs")); assert.match(segments(C.burndown, "narrator").map(s => s.t).join(" "), /^Sprint 4 burndown\. Burndown of points left by day\./);
});
