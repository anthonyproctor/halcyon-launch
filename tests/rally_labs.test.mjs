// Every answer in Caution Three's labs worked out again a second way, and the chapters checked for what the labs lean on.
// Run: node --test tests/rally_labs.test.mjs   (REPO=path or LABS=file to point at another copy)
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = process.env.REPO || path.join(HERE, ".."), W = {}; globalThis.window = W;
const run = f => new Function("window", fs.readFileSync(f, "utf8"))(W); run(path.join(REPO, "lab.js")); globalThis.HalcyonLab = W.HalcyonLab; run(process.env.LABS || path.join(REPO, "courses/rally/labs.js"));
for (const n of [1, 4, 5, 7, 11]) run(path.join(REPO, `courses/rally/full/ch${String(n).padStart(2, "0")}.js`));
const R = W.HALCYON_LABS.rally, H = W.HalcyonLab, F = W.HALCYON_DATA.rally.full, chap = n => F.find(c => c.num === n), lab = n => R[n][0], q = (l, id) => l.questions.find(x => x.id === id), near = (x, y, t, m) => assert.ok(Math.abs(x - y) <= t, `${m}: ${x} against ${y}`);
const plain = s => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " "), story = n => { const o = []; const walk = x => { if (typeof x === "string") o.push(plain(x)); else if (Array.isArray(x)) x.forEach(walk); else if (typeof x === "function") { try { walk(x({}, [], {})) } catch {} } else if (x && typeof x === "object") Object.values(x).forEach(walk) }; walk(chap(n)); return o.join("\n") };
const ok = (l, id, v) => H.check(l, q(l, id), v, {}, {}), row = (l, v, k) => l.compute(v).rows.find(r => r[0] === k)[1], def = l => Object.fromEntries(l.inputs.map(i => [i.id, i.value]));
const words = l => { const o = []; const walk = x => { if (typeof x === "string") o.push(x); else if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object") Object.values(x).forEach(walk) }; walk(l); return o.join("\n") };

test("each lab waits for the decision its chapter's Labs page follows, and Noa's over every one", () => {
  for (const [n, [l]] of Object.entries(R)) { assert.equal(l.mentor, "Noa Winslow"); assert.ok(l.after ? l.after === chap(+n).exercise.after : n === "1", l.id); if (l.after) assert.ok(chap(+n).scenes.some(s => s.id === l.after)); assert.doesNotMatch(words(l), /[–—]|\s-\s/) }
});
test("ch1, the page", () => {
  const l = lab(1), [hd, ...rows] = H.parseCSV(l.files[0].text), [, ...back] = H.parseCSV(l.files[1].text), km = rows.map(r => Math.round(+r[1] * 100)); assert.equal(hd[1], "Total km");
  rows.forEach((r, i) => { if (i && r[0] !== "68") assert.equal(Math.round(+r[2] * 100), km[i] - km[i - 1], "box " + r[0]) });
  rows.forEach((r, i) => { const m = r[4].match(/^(?:Fork\. Keep )?(left|right)\b/i); if (i && m) assert.equal(+r[3] > +rows[i - 1][3] ? "right" : "left", m[1].toLowerCase(), "the heading turns the way box " + r[0] + " says") });
  assert.equal(rows.find(r => r[1] === "74.15")[0], "65"); assert.match(q(l, "box").opts[q(l, "box").a], /Top of a hill.*caution two/);
  assert.equal(q(l, "juice").a, (km[7] - km[6]) / 100); assert.equal(q(l, "left").a, (km[8] - km[3]) / 100); near(1.2 + .36 + .9 + .5 + 1.6, q(l, "left").a, 1e-9, "the long way");
  assert.equal(q(l, "turn").a, +rows[4][3] - +rows[5][3]); assert.match(rows[5][4], /^Left/); assert.ok(+rows[3][3] > +rows[2][3] && /^Right/.test(rows[3][4])); assert.equal(q(l, "brake").a, rows.filter(r => r[5] === "!!").length); assert.ok(!rows.some(r => r[5] === "!!!"));
  const add = (a, b) => { const m = [a, b].map(t => { const [h, x] = t.split(":").map(Number); return h * 60 + x }).reduce((x, y) => x + y); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}` };
  assert.equal(add("3:10", back[1][2]), q(l, "out").a); assert.equal(add("3:10", back[1][1]), "6:08"); assert.equal(add("3:10", back[0][2]), "6:22"); assert.ok(ok(l, "out", "6:30")); for (const v of ["6:08", "6:22", "6:58", "3:20"]) assert.ok(!ok(l, "out", v), v);
  for (const [r] of [["2:503:123:40"], ["2:583:203:48"], ["3:063:283:56"]]) assert.ok(story(1).includes(r), "f1s6's table"); assert.match(story(1), /One mark means lift\. Two means brake\./);
});
test("ch4, the load", () => {
  const l = lab(4), lb = 175 * 40; assert.equal(q(l, "car").a, 5000 * 40 / 2000); assert.equal(q(l, "ppl").a, lb / 2000); assert.equal(q(l, "both").a, (5000 * 40 + lb * 36) / 2000); near(q(l, "even").a, 5000 * 40 / lb, .5, "even"); assert.equal(q(l, "last").a, (5000 * 10 - lb * 10) / 2000);
  assert.equal(row(l, def(l), "All of it, in ton feet"), "226.0"); const v = { car: 2.5, cd: 10, n: 40, pd: -10 }; assert.equal(row(l, v, "All of it, in ton feet"), "minus 10.0"); assert.match(l.compute(v).note, /Nose heavy/); assert.match(l.compute(def(l)).note, /nose wants to come up/);
  assert.ok(ok(l, "last", "-10")); assert.ok(!ok(l, "last", "10")); assert.ok(!ok(l, "last", "60")); assert.ok(ok(l, "even", "28.6") && ok(l, "even", "29") && !ok(l, "even", "28"));
  assert.match(story(4), /Barbara's two and a half/); assert.match(story(4), /all forty of us/); assert.match(story(4), /It was thirty\./); assert.match(story(4), /You want the weight just a little in front of the lift/);
  for (const car of [0, 5]) for (const cd of [-40, 50]) for (const n of [0, 60]) for (const pd of [-40, 50]) assert.doesNotMatch(JSON.stringify(l.compute({ car, cd, n, pd })), /NaN|null|Infinity/);
});
test("ch5, the plan, driven one hundredth of a kilometer at a time", () => {
  const l = lab(5), v = def(l); let gas = 0, t = 0, stop = null; for (let i = 0; i < 26800; i++) { const soft = i >= 20000; gas += (soft ? 70 : 45) / 10000; t += .01 / (soft ? 34 : 80); if (stop === null && gas > 125) stop = i / 100 }
  near(q(l, "hard").a + q(l, "soft").a, gas, 1e-6, "gas"); near(q(l, "spare").a, 125 - gas, 1e-6, "spare"); near(q(l, "quit").a, 268 - stop, .02, "quit"); near(q(l, "time").a, t, 1e-6, "time"); near(q(l, "avg").a, 268 / t, .5, "average");
  assert.deepEqual(["Gas, all of it", "Left at the finish", "Time", "Average speed"].map(k => row(l, v, k)), ["137.6 L", "minus 12.6 L", "4 h 30 min", "59.6 km/h"]); assert.match(l.compute(v).note, /last 18\.0 kilometers/); assert.equal(row(l, { ...v, ...l.presets[1].v }, "Left at the finish"), "4.4 L");
  assert.ok(ok(l, "spare", "-12.6") && !ok(l, "spare", "12.6")); assert.ok(!ok(l, "avg", "57")); assert.ok(!ok(l, "quit", "28")); for (const a of ["4.5", "4:30", "4.5 hours", "4 1/2"]) assert.ok(ok(l, "time", a), a); assert.ok(!ok(l, "time", "4.3"));
  assert.match(story(5), /It was 268 kilometers\. Barbara drinks forty five liters for every hundred/); assert.match(story(5), /He put in a hundred and twenty five/);
  for (const h of [0, 400]) for (const s of [0, 400]) for (const g of [10, 400]) assert.doesNotMatch(JSON.stringify(l.compute({ ...v, h, s, gas: g })), /NaN|null|Infinity/);
});
test("ch7, the report, word for word, and nothing past f7s7", () => {
  const l = lab(7), lines = l.sort.table.slice(1), full = lines.map(r => r[1]).join(" "); assert.ok(story(7).includes(full), "the thirteen lines are the chapter's report, whole"); lines.forEach((r, i) => assert.equal(+r[0], i + 1));
  // where the answer comes from: a line for each yes and no, and words that must not be anywhere for each "doesn't say"
  const at = n => lines[n - 1][1], A = l.sort.answer, proof = { lower: ["yes", at(3).includes("third degree") && at(4).includes("second degree")], two: ["yes", at(5).includes("suitable for a caution two") && at(4).includes("about a third")], back: ["yes", at(10).includes("returned two days later")], slow: ["no", at(4).includes("speed was reduced")], fault: ["no", at(7).includes("no fault was found")], who: ["not", !/collected by|director collected/.test(full)], agree: ["not", !/agree|admit|accept/.test(full)], ninety: ["not", !/ninety|90|miles|kilomet/.test(full)], own: ["not", !/her (own )?page|her book|asked/.test(full)] };
  assert.deepEqual(Object.keys(proof).sort(), Object.keys(A).sort()); for (const [k, [b, p]] of Object.entries(proof)) { assert.equal(A[k], b, k); assert.ok(p, k) }
  assert.match(at(4), /^The recording from the car/); assert.match(at(9), /therefore/); assert.match(at(q(l, "line").a), /no recommendation/); assert.match(story(7), /They wanted it\. There wasn't one\./);
  assert.doesNotMatch(words(l), /swap|switch|forg|fake|retyp|typewriter|changed the|Arnaud|Luc\b/i);
});
test("ch11, the ratings follow the ch5 lesson", () => {
  assert.doesNotMatch(words(lab(11)), /before you tell anybody/); // keeping it from the cars can't sit in the middle
  const l = lab(11), by = b => Object.keys(l.sort.answer).filter(k => l.sort.answer[k] === b).sort(); assert.equal(l.sort.items.length, 5); assert.deepEqual([by("hi"), by("mid"), by("lo")], [["radio", "show"], ["add"], ["fix", "meet"]]);
  for (const s of ["You can use the same rating twice", "Wait and see", "Fix it yourself, and don't mention it", "if something that isn't true is about to get used, you don't wait your turn", "you do it alone if it's bad news"]) assert.ok(story(5).includes(s), s); assert.match(l.source, /Nobody publishes/);
});
