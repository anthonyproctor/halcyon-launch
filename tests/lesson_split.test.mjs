// A long lesson in two halves with story in between (2026-12-24): lesson.split, read by order.js lessonSplit, planned in tools/lesson_splits.json and switched on
// per chapter by tools/lesson_split.mjs. These check the plan, the narration script, the saved places (engine.js relayout) and the audio gate. The plan is applied
// in memory, so they hold whichever chapters are on.
import { test } from "node:test"; import assert from "node:assert"; import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { loadCourse, planSplits, lessonSplit, splitPlan, wc, isTaughtBefore, items } from "../tools/coverage/lib.mjs";
const ROOT = fileURLToPath(new URL("..", import.meta.url)), OW = {}, lessonSpoken = (new Function("window", fs.readFileSync(new URL("../order.js", import.meta.url), "utf8"))(OW), OW.HalcyonOrder.lessonSpoken), PLAN = splitPlan(), BOOKS = Object.keys(PLAN), planned = Object.fromEntries(BOOKS.map(c => [c, planSplits(loadCourse(c)).chapters]));
const each = f => { for (const c of BOOKS) for (const ch of planned[c]) if (PLAN[c][ch.num]) f(c, ch, lessonSplit(ch)) };

test("the plan: every split fits its chapter, the halves are 40 to 60 percent give or take a point or two, and there's story in between", () => {
  let n = 0; each((c, ch, S) => { n++; assert.ok(S, `${c} ${ch.num}`); const w = ch.lesson.sections.map(s => wc(s.h) + s.body.reduce((a, p) => a + wc(p), 0) + wc(s.exam || "")), T = w.reduce((a, b) => a + b, 0), one = S.one.reduce((a, i) => a + w[i], 0) / T;
    assert.ok(one > .39 && one < .62, `${c} ${ch.num}: ${Math.round(one * 100)}%`); assert.ok(S.i - S.after - 1 >= 2, `${c} ${ch.num}: two decisions or more between the halves`); assert.deepEqual([...S.one, ...S.two].sort((a, b) => a - b), w.map((_, i) => i)) }); assert.ok(n >= 20);
});
test("a chapter's own line, where it's on, is the planned one", () => {
  for (const c of BOOKS) for (const ch of loadCourse(c).chapters) if (ch.lesson.split) { const { scenery, ...p } = PLAN[c][ch.num] || {}; assert.deepEqual({ ...ch.lesson.split }, p, `${c} ${ch.num}`) }
});
test("a split that doesn't fit leaves the lesson whole", () => {
  const ch = s => ({ scenes: ["a", "b", "c", "d"].map(id => ({ id })), lesson: { after: "a", sections: [1, 2, 3], split: s } });
  assert.deepEqual(lessonSplit(ch({ at: 2, before: "d" })), { one: [0, 1], two: [2], i: 3, after: 0 }); assert.deepEqual(lessonSplit(ch({ one: [2, 0], two: [1], before: "c" })).one, [2, 0]);
  for (const s of [undefined, { at: 2, before: "zz" }, { at: 2, before: "b" }, { at: 2, before: "a" }, { at: 0, before: "d" }, { at: 3, before: "d" }, { two: [1, 7], before: "d" }, { one: [0], two: [1], before: "d" }]) assert.equal(lessonSplit(ch(s)), null, JSON.stringify(s));
});
test("the gate knows what's been taught between the halves", () => {
  const course = { chapters: [{ num: 3, scenes: ["a", "b", "c", "d"].map(id => ({ id })), lesson: { after: "a", sections: [1, 2, 3], split: { at: 2, before: "d" } } }] }, it = at => ({ ch: 3, at });
  assert.ok(isTaughtBefore(course, 3, 1, it(1))); for (const at of [1, 2]) assert.ok(!isTaughtBefore(course, 3, 2, it(at)), "part two isn't taught yet"); for (const at of [0, 3, undefined]) assert.ok(isTaughtBefore(course, 3, 2, it(at)));
  assert.ok(isTaughtBefore(course, 2, 2, it(1))); assert.ok(!isTaughtBefore(course, 4, 0, it(1)));
  for (const x of items(loadCourse("salvage")).filter(x => ["decision", "drill", "exercise"].includes(x.kind))) assert.ok(x.at >= 0, x.id);
  const r = spawnSync(process.execPath, ["tools/check_taught_before_tested.mjs", ...BOOKS, "--planned"], { cwd: ROOT, encoding: "utf8" }); assert.equal(r.status, 0, r.stdout.slice(-3000));
});

// ---- the narration script: a copy of the book's files with a chapter's line on and off
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "split-")); process.on("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));
for (const f of ["courses.js", "order.js", "figs.js"]) fs.copyFileSync(path.join(ROOT, f), path.join(tmp, f)); fs.cpSync(path.join(ROOT, "tools"), path.join(tmp, "tools"), { recursive: true, filter: s => !/__pycache__|\/pron(\/|$)/.test(s) });
for (const c of BOOKS) { fs.cpSync(path.join(ROOT, `courses/${c}/full`), path.join(tmp, `courses/${c}/full`), { recursive: true }); fs.copyFileSync(path.join(ROOT, `courses/${c}/intros.js`), path.join(tmp, `courses/${c}/intros.js`)) }
const run = (...a) => { const r = spawnSync(process.execPath, a, { cwd: tmp, encoding: "utf8", env: { ...process.env, VARIANT_RUNS: "50" } }); assert.equal(r.status, 0, a.join(" ") + "\n" + r.stderr.slice(-800)); return r.stdout };
const turn = (c, n, on) => run("tools/lesson_split.mjs", c, String(n), on ? "--on" : "--off"), script = (c, n, story) => { const f = path.join(tmp, "o.json"); run("tools/pages.mjs", "full", String(n), f, "--course", c, "--draft", ...(story ? ["--story"] : [])); return fs.readFileSync(f, "utf8") };
for (const [c, n] of [["salvage", 1], ["salvage", 3], ["salvage", 12], ["pilot", 6], ["pilot", 9]]) test(`tools/pages.mjs, ${c} ${n}: the same words in the same recordings, on two pages; the Story edition doesn't change`, () => {
  turn(c, n, false); const a = JSON.parse(script(c, n)), as = script(c, n, true); turn(c, n, true); const b = JSON.parse(script(c, n)), S = lessonSplit(planned[c].find(x => x.num === n)); assert.equal(script(c, n, true), as);
  assert.ok(!a.pages.lesson2 && !a.lesson_order); assert.deepEqual(b.lesson_order.map(([p, i]) => b.pages[p][i]), a.pages.lesson); assert.equal(b.pages.lesson.length + b.pages.lesson2.length, a.pages.lesson.length);
  for (const k in a.pages) if (k !== "lesson") assert.deepEqual(b.pages[k], a.pages[k], k);
  assert.deepEqual(b.plan.filter(p => p !== "lesson2"), a.plan); assert.equal(b.plan[b.plan.indexOf("lesson2") + 1], "s" + S.i); assert.ok(b.plan.indexOf("lesson") < b.plan.indexOf("lesson2"));
  const L = planned[c].find(x => x.num === n).lesson.sections; assert.equal(b.pages.lesson2.find(s => s.t).t, L[S.two[0]].h + "."); assert.equal(b.pages.lesson[0].t, a.pages.lesson[0].t);
  turn(c, n, false); assert.equal(fs.readFileSync(path.join(tmp, `courses/${c}/full/ch${String(n).padStart(2, "0")}.js`), "utf8").includes("two halves with story"), false);
});
test("tools/render_pages_gemini.py: a voice's lines are joined into the requests the whole lesson sent", () => {
  const src = fs.readFileSync(path.join(ROOT, "tools/render_pages_gemini.py"), "utf8"), cut = (a, b) => src.slice(src.indexOf(a), src.indexOf(b));
  const py = `import os,re,json,sys\nMENTORS=("narrator","ruth")\nsay=lambda t:t\nruns_on=lambda w:w=="M"\n${cut("def gem_text(seg):", "def q16(")}${cut("RUN_MAX = int(", "# ---- incremental render")}`;
  const run = spec => { const r = spawnSync("python3", ["-c", `import json,sys\nspec=json.loads(sys.stdin.read())\n${py}\nprint(json.dumps(sorted({(s.get("ctx",""),request_text(p,i,s)) for p,S in spec["pages"].items() for i,s in enumerate(S) if "t" in s})))`], { input: JSON.stringify(spec), encoding: "utf8" }); assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout) };
  const seg = (v, t) => ({ v, t }), body = Array.from({ length: 24 }, (_, i) => [seg("M", `Heading ${i}.`), { pause: .3 }, seg("M", `Line ${i} ` + "words and more words ".repeat(9)), { pause: .3 }, ...(i % 5 === 2 ? [seg("X", "Is it?"), seg("M", "It is.")] : [])]).flat(), whole = { pages: { lesson: body, s1: [seg("M", "Other page.")] } };
  const two = new Set(body.map((_, i) => i).filter(i => i > 20 && i < 50 || i > 80)), at = [], pages = { lesson: [], lesson2: [], s1: whole.pages.s1 }; body.forEach((s, i) => { const p = two.has(i) ? "lesson2" : "lesson"; at.push([p, pages[p].length]); pages[p].push(s) });
  const base = run(whole); assert.ok(base.length > 3); assert.deepEqual(run({ pages, lesson_order: at }), base); assert.notDeepEqual(run({ pages }), base); // without the order, the runs would be cut anew: new requests to pay for
});

// ---- saved places
const eng = fs.readFileSync(path.join(ROOT, "engine.js"), "utf8"), part = eng.slice(eng.indexOf('const STORY=()=>store.get("storymode",false);'), eng.indexOf("function prefsNow()"));
const W = {}; new Function("window", fs.readFileSync(path.join(ROOT, "order.js"), "utf8"))(W);
const app = (chs, { labs = 0, story = false } = {}) => new Function("window", "store", "labsOf", "TRACKS", `${part}\nreturn {steps,relayout,splitMark}`)(W, { get: (k, d) => k === "storymode" ? story : d }, () => Array(labs), { full: { list: () => chs } });
const id = x => x.k + (x.i ?? x.j ?? ""), whole = ch => ({ ...ch, lesson: { ...ch.lesson, split: undefined } });
for (const labs of [0, 1]) for (const story of [false, true]) test(`saved places: every page of every split chapter lands on itself after the split${labs ? ", with labs" : ""}${story ? ", in Focus mode" : ""}`, () => {
  each((c, ch) => { const A = app([whole(ch)], { labs, story }), B = app([ch], { labs, story }), a = A.steps(whole(ch)), b = B.steps(ch); assert.equal(b.length, a.length + 1); const les = a.findIndex(x => x.k === "lesson");
    for (let pos = 0; pos < a.length; pos++) for (const max of new Set([pos, a.length - 1])) { const st = { pos, max, lx: labs, picks: {} }; B.relayout(ch.num, st); const at = `${c} ${ch.num} page ${pos + 1}`;
      assert.equal(id(b[st.pos]), id(a[pos]), at); assert.equal(id(b[st.max]), id(a[max]), at);
      a.forEach((x, p) => { if (x.k !== "lesson") assert.equal(b.findIndex(y => id(y) === id(x)) < st.max, p < max, `${at}: ${id(x)} keeps its tick`) }); assert.equal(!!st.lr2, les < max, `${at}: whoever read the lesson has read part two`);
      const again = { ...st }; B.relayout(ch.num, again); assert.deepEqual(again, st, "once is enough"); const back = { ...st }; A.relayout(ch.num, back); assert.deepEqual([back.pos, back.max, back.sx, back.lr2], [pos, max, undefined, undefined]) } }) });
test("saved places: Mark as read and Undo carry over to part two, and a chapter without a split isn't touched", () => {
  const ch = planned.salvage[0], B = app([ch]), st = o => { const s = { pos: 1, max: 1, lx: 0, picks: {}, ...o }; B.relayout(1, s); return s }; assert.equal(st({ lr: true }).lr2, true); assert.equal(st({ lr: false, pos: 9, max: 9 }).lr2, false); assert.equal(st({}).lr2, undefined);
  const w = whole(ch), s = { pos: 7, max: 9, picks: {} }; app([w]).relayout(1, s); assert.deepEqual(s, { pos: 7, max: 9, picks: {} });
});
test("saved places: a place an older copy of the app saved over the new one is read on the old page list", () => {
  const ch = planned.salvage[0], A = app([whole(ch)]), B = app([ch]), a = A.steps(whole(ch)), b = B.steps(ch), st = { pos: 11, max: 11, lx: 0, picks: {} }; B.relayout(1, st); const mark = st.sx;
  const old = { ...st, pos: 13, max: 13, sx: mark }; B.relayout(1, old); assert.equal(id(b[old.pos]), id(a[13])); // the old app turned to its own page 14 and kept our field
  const moved = { ...ch, lesson: { ...ch.lesson, split: { at: 5, before: "f1s8" } } }, m = { ...st }; app([moved]).relayout(1, m); assert.equal(id(app([moved]).steps(moved)[m.pos]), id(b[st.pos])); // the split moves to another decision later
});

// ---- the audio gate
test("a recorded chapter's lesson is in two halves in the app exactly when its audio is", () => {
  for (const c of BOOKS) for (const ch of loadCourse(c).chapters) { const f = path.join(ROOT, `courses/${c}/audio/pages/f${ch.num}/timings.json`); if (!fs.existsSync(f)) continue; const T = JSON.parse(fs.readFileSync(f, "utf8"));
    if (T.lesson) assert.equal(!!T.lesson2, !!lessonSplit(ch) && lessonSpoken(ch).lesson2, `${c} ${ch.num}: ${lessonSplit(ch) ? "the chapter is split but its audio isn't: rebuild it (tools/narrate_course.sh), or turn the split off (tools/lesson_split.mjs --off)" : "the audio is split but the chapter isn't: tools/lesson_split.mjs --on"}`) }
});
