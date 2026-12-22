// The two PMP books (2026-12-21): The Halcyon Launch (pmp) and No Cure, No Pay (salvage) share an exam and nothing else.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const at = p => new URL("../" + p, import.meta.url), W = {}, run = p => new Function("window", fs.readFileSync(at(p), "utf8"))(W);
["courses.js", "badges.js", "badges/pmp.js", "badges/salvage.js", "courses/salvage/meta.js"].forEach(run);
const C = W.HALCYON_COURSES, pmp = C.find(c => c.id === "pmp"), sal = C.find(c => c.id === "salvage");

test("every course owns its own block of progress keys, clear of the account records at 99990 to 99992", () => {
  const b = C.map(c => c.base); assert.equal(new Set(b).size, C.length);
  b.forEach(x => { assert.equal(x % 10000, 0); assert.ok(x + 9999 < 99990 || x < 90000) });
  assert.equal(sal.base, 80000);
});
test("badge ids don't overlap", () => {
  const ids = id => W.HalcyonBadges.expand(W.HALCYON_BADGES[id], { planned: C.find(c => c.id === id).planned, chapters: [] }).map(x => x.id);
  const a = new Set(ids("pmp")); ids("salvage").forEach(x => { assert.ok(x.startsWith("salvage-"), x); assert.ok(!a.has(x), x) });
});
test("the independence wording is the same as the first book's", () => ["independence", "logFoot", "marks", "certBody"].forEach(k => assert.equal(sal[k], pmp[k], k)));
test("each entry says which book it is, in plain copy", () => {
  assert.equal(pmp.sibling, "salvage"); assert.equal(sal.sibling, "pmp");
  assert.match(pmp.shelfNote, /finished/); assert.match(sal.shelfNote, /Chapter 1 is recorded, and the rest are text for now/);
  for (const c of [pmp, sal]) for (const k of ["shelfNote", "siblingNote"]) assert.doesNotMatch(c[k], /[–—]|\s-\s/, k);
});
test("both books use the same exam tasks", () => {
  const eng = fs.readFileSync(at("engine.js"), "utf8").match(/let TASKNAMES=(\{[^;]*\});/), T = new Function("return " + eng[1])();
  assert.deepEqual(W.HALCYON_DATA.salvage.meta.TASKNAMES, T);
  assert.deepEqual(sal.examWeights, pmp.examWeights); assert.deepEqual(sal.taskDomain, pmp.taskDomain);
});
test("the files it names exist, and it's on the shelf only once chapter 1 is in", () => {
  [...sal.scripts, sal.intros, "audio/audiobook.json", "audio/bookmarks.json"].forEach(f => assert.ok(fs.existsSync(at(sal.root + f)), f));
  const out = sal.scripts.includes("full/ch01.js"); assert.equal(sal.status === "live", out); assert.equal(sal.listed !== false, out);
});
