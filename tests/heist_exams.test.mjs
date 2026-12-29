// Two Minutes Dead's practice exams, final and exam week review (2026-12-29). The questions came from No Cure, No Pay's bank, so this checks what has to hold for a copy:
// ids of its own, the outline's weights, every task, nothing that names a retired book or gives away this one, and a review whose links land on real lesson sections.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const at = p => new URL("../" + p, import.meta.url), W = {}, run = p => new Function("window", fs.readFileSync(at(p), "utf8"))(W);
["courses.js", "figs.js", "qtypes.js", "mock/people.js", "mock/process.js", "mock/business.js", "mock/form2_people.js", "mock/form2_process.js", "mock/form2_business.js", "final/pmp.js"].forEach(run);
const by = id => W.HALCYON_COURSES.find(c => c.id === id), heist = by("heist"), sal = by("salvage");
for (const c of [heist, sal]) [...c.scripts, ...c.mockFiles, c.final].forEach(f => run(c.root + f));
const H = W.HALCYON_DATA.heist, S = W.HALCYON_DATA.salvage, ids = P => P.flatMap(p => p.questions.map((q, i) => p.part.slice(0, 3) + i)), qs = P => P.flatMap(p => p.questions), REVIEW = W.HALCYON_REVIEW.heist;
const items = REVIEW.sections.flatMap(([id, , kind]) => ["terms", "list", "formulas"].includes(kind) ? REVIEW[id].flatMap(g => g.items) : REVIEW[id]);

test("two exams of 180 and a final of 100, each cut to the outline's weights, with every task in each", () => {
  const T = Object.keys(H.meta.TASKNAMES);
  for (const [name, Q, n] of [["exam 1", qs(H.mock.filter(p => p.form === 1)), 180], ["exam 2", qs(H.mock.filter(p => p.form === 2)), 180], ["final", qs(H.final), 100]]) {
    assert.equal(Q.length, n, name);
    for (const [d, w] of Object.entries(heist.examWeights)) assert.ok(Math.abs(Q.filter(q => q.domain === d).length / n * 100 - w) < 1, `${name} ${d}`);
    for (const t of T) assert.ok(Q.some(q => q.task === t), `${name} ${t}`);
    for (const q of Q) { assert.equal(q.domain, heist.taskDomain[q.task[0]], q.q); assert.deepEqual(W.HalcyonQ.check(q), [], q.q) }
  }
});
test("no question id, case id or saved record is one of the retired books'", () => {
  const mine = [...ids(H.mock), ...ids(H.final)], old = new Set([...ids(S.mock), ...ids(S.final), ...ids(W.HALCYON_MOCK), ...ids(W.HALCYON_FINAL)]);
  assert.equal(new Set(mine).size, 460); assert.deepEqual(mine.filter(x => old.has(x)), []);
  const cases = B => B.flatMap(p => (p.cases || []).map(c => c.id)), was = new Set(cases([...S.mock, ...W.HALCYON_MOCK])); assert.equal(cases(H.mock).length, 10); assert.deepEqual(cases(H.mock).filter(x => was.has(x)), []);
  for (const f of [1, 2]) { const P = H.mock.filter(p => p.form === f), have = new Set(cases(P)); qs(P).filter(q => q.case).forEach(q => assert.ok(have.has(q.case), q.q)) }
  assert.equal(heist.base, 100000);
});
test("the exams and the review name no retired book, nobody in any PMP book, and nothing from this one's story", () => {
  const people = [...H.cast, ...S.cast].flatMap(p => p.name.replace(/["“”.,]/g, "").split(/\s+/)).filter(x => /^[A-Z][a-z]{2,}$/.test(x) && !/^(The|Captain|Officer|Guard|Man|New|Old|Tug|Wire|Barge|Ferry|Cook|Mother|Father|Senator|Night|Bartender|Dancer|Price|Clerk|Priest|Groom|Widow|Junior|Sunshine)$/.test(x));
  assert.ok(people.includes("Dean") && people.includes("Tamsin"));
  const no = new RegExp(`\\b(${[...new Set([...people, "Tommy", "Vera", "Ruth", "Sam", "Ada", "Halcyon Launch", "No Cure", "Petrel", "Solitaire", "Vegas", "Nevada", "casino", "vault", "heist", "tide", "tides", "wreck", "salvor", "salvage"])].join("|")})\\b`);
  for (const [k, v] of Object.entries({ mock: H.mock, final: H.final, review: REVIEW })) { const m = no.exec(JSON.stringify(v)); assert.equal(m && m[0], null, k + " " + (m && JSON.stringify(v).slice(m.index - 60, m.index + 60))) }
});
test("copy rules: no dashes, no spaced hyphens, no spellings from abroad, and nobody says approved by PMI", () => {
  const text = JSON.stringify([H.mock, H.final, REVIEW]).replace(/isn't affiliated with or endorsed by PMI/g, "");
  for (const re of [/[\u2013\u2014]/, /[a-z] - [a-z]/i, /\b(cancell(ed|ing)|tills|haulage|cupboard|corridor|colour|organis\w*|programme)\b/i, /(approved|accredited|endorsed) by (the )?PMI/i]) { const m = re.exec(text); assert.equal(m && text.slice(m.index - 40, m.index + 40), null) }
});
test("no exam question repeats one of this book's own quiz questions", () => {
  const words = s => String(s).toLowerCase().replace(/<[^>]+>/g, " ").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean), grams = s => { const t = words(s), g = []; for (let i = 0; i + 14 <= t.length; i++) g.push(t.slice(i, i + 14).join(" ")); return g };
  const quiz = new Set(H.full.flatMap(c => [...(c.quiz || []), ...(c.practice || [])]).flatMap(q => grams(q.q)));
  for (const q of [...qs(H.mock), ...qs(H.final)]) assert.equal(grams(q.q).find(g => quiz.has(g)), undefined, q.q);
});
test("every review item has a task and links to a lesson section that's there, and an extra says New here", () => {
  assert.ok(items.length > 200);
  for (const it of items) { const name = it.r || it.name || it.t || it.topic, c = H.full.find(c => c.num === it.ch); assert.ok(H.meta.TASKNAMES[it.task], name); assert.ok(c && c.lesson.sections[it.sec], `${name}: ${it.ch}.${it.sec}`); assert.equal(!!it.extra, /New here/.test(JSON.stringify(it)), name) }
});
test("every task an exam can send a reader back for is taught in a chapter", () => { for (const t of Object.keys(H.meta.TASKNAMES)) assert.ok(H.full.some(c => c.tasks.includes(t) || c.scenes.some(s => s.task === t)), t) });
