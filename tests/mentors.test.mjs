// Who teaches each chapter (courses.js mentors, HALCYON_MENTOR). Payload changes teachers with its story: Abby Strand for chapters 1 to 8, Sasha Lennox for
// 9 to 11, Callum Brody for 12. One setting names the teacher, the lesson, its intro and the trust meter for the page (engine.js), and the voice
// for the narration script (tools/pages.mjs). Nothing is recorded here: pages.mjs only writes the script. Run: node --test tests/mentors.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), W = {};
new Function("window", fs.readFileSync(path.join(ROOT, "courses.js"), "utf8"))(W);
const course = id => W.HALCYON_COURSES.find(c => c.id === id), who = n => n < 9 ? "Abby" : n < 12 ? "Sasha" : "Callum";
const FULL = { Abby: "Abby Strand", Sasha: "Sasha Lennox", Callum: "Callum Brody" }, LESSON = { Abby: "Abby's Ground School", Sasha: "Sasha's Ground School", Callum: "My own ground school" }, TRUST = { Abby: "Abby's trust", Sasha: "Sasha's trust", Callum: "Trust" };

// the engine's own functions, cut out of engine.js. n: the chapter open (none = a page that isn't a chapter); saved: { chapter: its saved state }; last: the last place
const src = fs.readFileSync(path.join(ROOT, "engine.js"), "utf8"), cut = src.slice(src.indexOf("function mentorAt()"), src.indexOf("function R(p)")), meters = /const METERS_OF=.*?;(?= \/\/)/.exec(src)[0], order = src.slice(src.indexOf("const lessonAfter="), src.indexOf("function pidAt("));
["order.js", "qtypes.js"].forEach(f => new Function("window", fs.readFileSync(path.join(ROOT, f), "utf8"))(W)); for (let n = 1; n <= 12; n++) new Function("window", fs.readFileSync(path.join(ROOT, `courses/pilot/full/ch${String(n).padStart(2, "0")}.js`), "utf8"))(W);
const list = id => id === "pilot" ? W.HALCYON_DATA.pilot.full : [], after = n => { const c = list("pilot").find(x => x.num === n); return c.lesson.after ? c.scenes.findIndex(s => s.id === c.lesson.after) : -1 };
const past = n => ({ max: 1, picks: Object.fromEntries(Array.from({ length: after(n) + 1 }, (_, i) => [i, 0])) }), fresh = { max: 0, picks: {} };
const engine = (id, { n = null, saved = {}, last = null, on = {} } = {}) => new Function("window", "COURSE", "TRACK", "CH", "S", "store", "keyOf", "load", "TRACKS", "lget", "BID", "pidAt", "PMP_METERS", "RUTH_LEADS", `${order}\n${cut}\n${meters}\nreturn {MENTOR:MENTOR(),FULL:MENTOR_FULL(),LEADS:LEADS(),LESSON,title:lessonTitle,intro:MENTOR_SET().lessonIntro,role:MENTOR_SET().mentorRole,trust:METERS_OF()[0][1]}`)(
  W, course(id), n ? "full" : "home", n ? (list(id).find(c => c.num === n) || { num: n }) : null, saved[n] || fresh, { get: (k, d) => k.startsWith("lastplace.") ? (last ? { t: "full", n: last } : d) : k in on ? on[k] : saved[+k.slice(1)] && /^c\d+$/.test(k) ? {} : d }, (t, k) => k, (t, k) => saved[k] || null, { full: { list: () => list(id) } }, () => ({}), () => id, () => null, [["trust", "Team trust"]], { 3: [], 1: [], 0: [] });
const script = n => { const f = path.join(os.tmpdir(), `mentors-${process.pid}-${n}.json`); try { execFileSync(process.execPath, ["tools/pages.mjs", "full", String(n), f, "--course", "pilot", "--draft"], { cwd: ROOT, env: { ...process.env, VARIANT_RUNS: "20" }, stdio: "pipe" }); return JSON.parse(fs.readFileSync(f, "utf8")).pages } finally { fs.rmSync(f, { force: true }) } };

test("engine: from its lesson on, every Payload chapter names its own teacher, lesson, intro and trust meter", () => {
  for (let n = 1; n <= 12; n++) { const e = engine("pilot", { n, saved: { [n]: past(n) } }), w = who(n); assert.equal(e.MENTOR, w, `ch${n}`); assert.equal(e.FULL, FULL[w]); assert.equal(e.LESSON(), LESSON[w]); assert.equal(e.trust, TRUST[w]); assert.ok(e.intro && e.role); assert.equal(e.title(list("pilot")[n - 1]), list("pilot")[n - 1].lesson.title);
    if (n > 8) assert.doesNotMatch(JSON.stringify([e.intro, e.role, e.LEADS, e.trust, e.LESSON()]), /Abby/, `ch${n}`); else assert.doesNotMatch(JSON.stringify([e.intro, e.role, e.LEADS, e.LESSON()]), /Sasha|Callum/, `ch${n}`) }
});
test("engine: a new teacher isn't named before their first lesson's place, and the last one isn't either", () => {
  for (const n of [9, 10, 11, 12]) { const e = engine("pilot", { n, saved: { [n]: fresh } }); assert.deepEqual([e.MENTOR, e.FULL, e.LESSON(), e.trust], ["Your mentor", "Your mentor", "The lesson", "Trust"], `ch${n}`); assert.doesNotMatch(JSON.stringify([e.title(list("pilot")[n - 1]), e.intro, e.role]), /Sasha|Abby|Callum|ground school/i, `ch${n}`) }
  const early = past(9); delete early.picks[after(9)]; if (after(9) >= 0) assert.equal(engine("pilot", { n: 9, saved: { 9: { ...early, max: 12 } } }).MENTOR, "Your mentor"); // jumped to the lesson from Contents
  assert.equal(engine("pilot", { n: 10, saved: { 9: past(9), 10: fresh } }).MENTOR, "Sasha"); // known since chapter 9
  assert.equal(engine("pilot", { n: 9, on: { spoilers: true } }).MENTOR, "Sasha"); assert.equal(engine("pilot", { n: 9, on: { "bookdone.pilot.story.9": true } }).MENTOR, "Sasha");
});
test("engine: away from a chapter, the furthest chapter opened decides, and a later teacher is never named early", () => {
  for (const [o, w] of [[{}, "Abby"], [{ saved: { 1: past(1), 8: past(8) }, last: 8 }, "Abby"], [{ saved: { 9: past(9) }, last: 9 }, "Sasha"], [{ saved: { 9: past(9) }, last: 3 }, "Sasha"], [{ saved: { 12: past(12) } }, "Callum"], [{ saved: { 8: past(8), 9: fresh }, last: 9 }, "Your mentor"]]) assert.equal(engine("pilot", o).MENTOR, w, JSON.stringify(o));
  const e = engine("pilot", { saved: { 8: past(8) }, last: 8 }); assert.equal(e.LESSON(5), LESSON.Abby); assert.equal(e.LESSON(9), "The lesson"); assert.equal(e.LESSON(12), "The lesson"); assert.equal(engine("pilot", { saved: { 9: past(9) } }).LESSON(9), LESSON.Sasha); assert.equal(engine("pilot", { n: 3 }).LESSON(10), "The lesson");
});
test("tools/pages.mjs: the lesson and the takes are in that chapter's teacher's voice", () => {
  for (const n of [1, 8, 9, 11, 12]) { const P = script(n), w = who(n), V = pid => new Set(P[pid].filter(x => x.v).map(x => x.v)); assert.ok(P.lesson.length > 4); assert.equal(P.lesson[0].v, w, `ch${n} lesson title`); assert.ok(V("lesson").has(w)); assert.ok(V("o0_0").has(w), `ch${n} take`);
    for (const x of ["Abby", "Sasha", "Callum"]) if (x !== w) assert.ok(!P.lesson.some(s => s.v === x && !s.t.includes('"')) || x === "Callum", `ch${n}: ${x} reads the lesson`);
    if (n === 12) { const L = course("pilot").mentors[2].leads, said = P.o0_0.map(s => s.t || "").join(" "); assert.ok(Object.values(L).flat().some(t => said.includes(t)), "ch12 leads") } }
});
test("both readers use one setting, and every other book keeps its one teacher in every chapter", () => {
  assert.match(fs.readFileSync(path.join(ROOT, "tools/pages.mjs"), "utf8"), /HALCYON_MENTOR\(CO,n\)/); assert.doesNotMatch(src, /COURSE\.(mentor|mentorFull|lessonName|lessonIntro|leads)\b/);
  for (const c of W.HALCYON_COURSES.filter(c => !c.mentors && c.id !== "pmp")) { assert.equal(engine(c.id, { n: 1 }).MENTOR, c.mentor); assert.equal(engine(c.id, { n: 12 }).LESSON(), c.lessonName); assert.equal(engine(c.id, { saved: { 1: fresh } }).LESSON(12), c.lessonName) }
  assert.equal(course("pilot").mentor, "Abby"); assert.equal(course("pilot").lessonName, LESSON.Abby); assert.deepEqual(course("pilot").mentors.map(m => m.from), [1, 9, 12]);
});
