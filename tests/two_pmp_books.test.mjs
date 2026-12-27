// The first two PMP books (2026-12-21): The Halcyon Launch (pmp) and No Cure, No Pay (salvage) share an exam and nothing else. Both are retired; Two Minutes Dead (heist) is on the shelf (2026-12-27).
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const at = p => new URL("../" + p, import.meta.url), W = {}, run = p => new Function("window", fs.readFileSync(at(p), "utf8"))(W);
["courses.js", "badges.js", "badges/pmp.js", "badges/salvage.js", "courses/salvage/meta.js"].forEach(run);
const { KEY_MAX } = await import("../lib/progress.js");
const C = W.HALCYON_COURSES, heist = C.find(c => c.id === "heist"), pmp = C.find(c => c.id === "pmp"), sal = C.find(c => c.id === "salvage");

test("every course owns its own block of progress keys, clear of the account records at 99990 to 99992", () => {
  const b = C.map(c => c.base); assert.equal(new Set(b).size, C.length);
  b.forEach(x => { assert.equal(x % 10000, 0); assert.ok(x + 999 < 99990 || x > 99992); assert.ok(x + 9999 <= KEY_MAX, x + " fits what the server takes") });
  // a book's records stop at base + 999 (engine.js), so 90000 clears the account records too, and 100000 starts past them. The server takes keys up to KEY_MAX (lib/progress.js)
  assert.equal(sal.base, 80000); assert.equal(heist.base, 100000); assert.equal(KEY_MAX, 109999);
});
test("badge ids don't overlap", () => {
  const ids = id => W.HalcyonBadges.expand(W.HALCYON_BADGES[id], { planned: C.find(c => c.id === id).planned, chapters: [] }).map(x => x.id);
  const a = new Set(ids("pmp")); ids("salvage").forEach(x => { assert.ok(x.startsWith("salvage-"), x); assert.ok(!a.has(x), x) });
});
test("the independence wording is the same as the first book's", () => ["independence", "logFoot", "marks", "certBody"].forEach(k => assert.equal(sal[k], pmp[k], k)));
test("both older PMP books are off the shelf: the first names the second, the second names Two Minutes Dead, and every retired book ends up at a live one", () => {
  assert.equal(pmp.retired, true); assert.equal(pmp.replacedBy, "salvage"); assert.equal(pmp.status, "live"); // its links and saved progress still work
  assert.equal(sal.retired, true); assert.equal(sal.status, "live"); assert.equal(sal.replacedBy, "heist"); assert.equal(sal.keepOpen, true); // its readers land on the new book, which offers them their old place (engine.js oldBookHTML)
  assert.equal(sal.sibling, undefined); assert.equal(sal.siblingNote, undefined);
  for (const [k, v] of Object.entries(sal)) assert.doesNotMatch(JSON.stringify(v) || "", /two PMP|The Halcyon Launch|first (PMP )?book|new PMP book/i, k);
  if (sal.shelfNote) assert.doesNotMatch(sal.shelfNote, /[–—]|\s-\s/);
  const chain = c => { for (let i = 0; c && c.retired && i < C.length; i++) c = C.find(r => r.id === c.replacedBy); return c };
  for (const c of C.filter(c => c.retired && c.replacedBy)) assert.ok(C.some(r => r.id === c.replacedBy), c.id + " names a book that is here");
  for (const c of C.filter(c => c.retired)) assert.ok(chain(c) && chain(c).status === "live", c.id);
  assert.equal(chain(pmp), heist); assert.equal(chain(sal), heist); assert.equal(C.filter(c => !c.retired && c.title === "PMP")[0], heist);
  for (const k of ["independence", "logFoot", "marks", "certBody", "exam"]) assert.equal(heist[k], sal[k], k);
});
test("both books use the same exam tasks", () => {
  const eng = fs.readFileSync(at("engine.js"), "utf8").match(/let TASKNAMES=(\{[^;]*\});/), T = new Function("return " + eng[1])();
  assert.deepEqual(W.HALCYON_DATA.salvage.meta.TASKNAMES, T);
  assert.deepEqual(sal.examWeights, pmp.examWeights); assert.deepEqual(sal.taskDomain, pmp.taskDomain);
});
test("the files it names exist, and it's live only once chapter 1 is in", () => {
  [...sal.scripts, sal.intros, "audio/audiobook.json", "audio/bookmarks.json"].forEach(f => assert.ok(fs.existsSync(at(sal.root + f)), f));
  const out = sal.scripts.includes("full/ch01.js"); assert.equal(sal.status === "live", out); assert.equal(sal.listed !== false, out);
});
