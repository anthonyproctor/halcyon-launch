// The PMP practice exam's intro is written from the questions in it (courses.js mockBlurb, engine.js mockFacts). With today's banks it reads
// word for word as it did when it was fixed text; other courses' intros are still plain text.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const w = {}; for (const f of ["order.js", "figs.js", "qtypes.js", "courses.js"]) new Function("window", read(f))(w);
const pmp = w.HALCYON_COURSES.find(c => c.id === "pmp"); pmp.mockFiles.forEach(f => new Function("window", read(f))(w));
const src = read("engine.js"), cut = src.slice(src.indexOf("const NWORD="), src.indexOf("const mockAbout=")), mockFacts = new Function("QT", "scoredQ", cut + ";return mockFacts")(w.HalcyonQ, q => q.scored !== false);
const say = (qs, home) => pmp.mockBlurb(mockFacts(qs, home)), form = f => w.HALCYON_MOCK.filter(p => (p.form || 1) === f).flatMap(p => p.questions);
const WAS = "Weighted like the July 2026 exam: People 33 percent, Process 41 percent, Business Environment 26 percent, about 60 percent agile or hybrid. It has two case studies, each one scenario with five questions, and six questions built on a chart or diagram. Every question is single answer, and all 180 count toward your score. The real exam scores 170 of its 180 and mixes in 10 unscored pretest items you can't pick out. It also has multiple response, matching, and point and click items.";
// form 1 with the first n plain items of a domain turned into a kind
const mix = plan => { const Q = form(1).map(q => ({ ...q })); for (const [k, d, n] of plan) Q.filter(q => q.domain === d && !q.case && !q.fig && !q.kind).slice(0, n).forEach(q => q.kind = k); return Q };
const PLAN = [["multi", "Process", 14], ["match", "People", 3], ["match", "Process", 3], ["pull", "People", 2], ["pull", "Business Environment", 2], ["point", "Process", 3], ["point", "Business Environment", 1]], TC = q => pmp.testCenterOnly.includes(q.kind);

test("an all single answer exam reads word for word as before", () => { if (form(1).concat(form(2)).some(q => q.kind)) return; for (const f of [1, 2]) assert.equal(say(form(f)), WAS, `form ${f}`) });
test("with other types it counts them, and stops saying they're missing", () => {
  const t = say(mix(PLAN)); assert.match(t, /^Weighted like the July 2026 exam/); assert.match(t, /152 questions are single answer, 14 are multiple response, 6 are matching, 4 are point and click, and 4 are pull-down, and all 180 count toward your score\./); assert.match(t, /ten questions built on a chart/); assert.doesNotMatch(t, /Every question|also has/);
  assert.match(say(mix([["multi", "People", 1]])), /179 questions are single answer, 1 is multiple response, and all 180 .*It also has matching, point and click, and pull-down items\.$/);
});
test("the online version counts what's left, and the balance in the docs holds", () => {
  const Q = mix(PLAN).filter(q => !TC(q)), t = say(Q, true); assert.equal(Q.length, 166); assert.match(t, /^Weighted like the July 2026 exam/); assert.match(t, /152 questions are single answer, 14 are multiple response, and all 166 count/); assert.doesNotMatch(t, /matching|point and click|pull-down|180 count/);
  assert.match(say(mix([["match", "People", 20]]).filter(q => !TC(q)), true), /^People 24 percent, Process 46 percent, Business Environment 29 percent \(the July 2026 exam is 33, 41, and 26\)/);
});
test("pretest items, no cases and no dashes", () => {
  const Q = form(1).map((q, i) => ({ ...q, case: undefined, scored: i % 18 !== 0 })), t = say(Q); assert.match(t, /170 of the 180 count toward your score\./); assert.doesNotMatch(t, /case stud|It has two/); assert.match(t, /The real exam also has multiple response/);
  for (const x of [t, say(mix(PLAN)), pmp.mockBlurb(null)]) assert.doesNotMatch(x, /[\u2013\u2014]|undefined|NaN|  /);
});
test("other courses keep plain text", () => w.HALCYON_COURSES.filter(c => !["pmp", "salvage", "heist"].includes(c.id)).forEach(c => assert.ok(c.mockBlurb === undefined || typeof c.mockBlurb === "string", c.id)));
