// The labs' answers worked out again from first principles, and the chapters checked for the numbers the labs lean on, so a rewritten
// chapter can't leave its lab on the old story. Payload (courses/pilot) and No Cure, No Pay (courses/salvage). Run: node --test tests/labs.test.mjs
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const W = {}; const run = f => new Function("window", read(f))(W);
run("lab.js"); globalThis.HalcyonLab = W.HalcyonLab; run("courses/pilot/labs.js"); run("courses/salvage/labs.js");
const L = W.HALCYON_LABS, H = W.HalcyonLab, near = (x, y, tol, m) => assert.ok(Math.abs(x - y) <= tol, `${m}: ${x} against ${y}`);
const lab = (c, ch, id) => { const l = (L[c][ch] || []).find(x => x.id === id); assert.ok(l, `${c} chapter ${ch} has ${id}`); return l }, q = (l, id) => l.questions.find(x => x.id === id);
const ch = (c, n) => read(`courses/${c}/full/ch${String(n).padStart(2, "0")}.js`), has = (src, ...bits) => bits.forEach(b => assert.ok(src.includes(b), `the chapter still says: ${b}`));
const row = (l, v, name) => { const r = l.compute(v).rows.find(x => x[0] === name); assert.ok(r, name); return r[1] };
const def = l => Object.fromEntries(l.inputs.map(i => [i.id, i.value])), rad = Math.PI / 180;
// every word a reader could see in a lab
const words = l => { const out = [], ctx = l.kind === "live" ? l.live.parse(l.live.sample) : {}; const walk = x => { if (typeof x === "string") out.push(x); else if (Array.isArray(x)) x.forEach(walk); else if (typeof x === "function") { try { walk(x(ctx)) } catch {} } else if (x && typeof x === "object") Object.values(x).forEach(walk) }; walk({ ...l, compute: null, live: l.live ? l.live.sampleNote : null }); if (l.compute) [def(l), ...l.presets.map(p => ({ ...def(l), ...p.v }))].forEach(v => walk(l.compute(v))); return out.join("\n") };

test("nothing left of the retired books, and no dashes", () => {
  const old = /Jordan|Danny|Russ\b|Kendra|Strasburg|Roggen|\bBEND\b|KCFO|Space Port|Halcyon relief|Tallgrass|Imogen|\bARA\b|Garrett|Hana|Ruth/;
  for (const c of ["pilot", "salvage"]) for (const labs of Object.values(L[c])) for (const l of labs) { const w = words(l); assert.doesNotMatch(w, old, l.id); assert.doesNotMatch(w.replace(/<[^>]*>/g, ""), /[–—]|\s-\s/, l.id) }
});

test("who's talking: Sasha in Payload's ch9, Callum in ch12, Tamsin in every No Cure, No Pay lab", () => {
  for (const [n, who] of [[9, "Sasha Lennox"], [10, "Sasha Lennox"], [11, "Sasha Lennox"], [12, "Callum Brody"]]) for (const l of L.pilot[n] || []) { assert.equal(l.mentor, who); assert.doesNotMatch(words(l), /Abby/) }
  has(ch("pilot", 9), "Sasha's Ground School"); has(ch("pilot", 12), "My own ground school");
  for (const l of Object.values(L.salvage).flat()) assert.equal(l.mentor, "Tamsin Pascoe");
});

test("Payload ch4: the METAR lab is Centennial's, on a report the chapter has already shown", () => {
  assert.equal(L.pilot[3], undefined); const l = lab("pilot", 4, "p4metar"), c = l.live.parse(l.live.sample); assert.match(l.live.url, /KAPA/);
  const src = ch("pilot", 4), at = src.indexOf(l.live.sample); assert.ok(at > src.indexOf("id:`f4s2`") && at < src.indexOf("id:`f4s3`"), "the sample is f4s2's report"); has(src, "5,885");
  assert.deepEqual([c.wind.dir, c.wind.spd, c.wind.gust, c.vis, c.ceil, c.alt], [330, 8, null, 10, null, 30.18]);
  assert.doesNotMatch(words(l), /Eagle|6,547|chapter 5|later in/); assert.match(q(l, "alt").sol(c)[0], /about 5,625 feet/); near(5885 + (29.92 - 30.18) * 1000, 5625, 1e-6, "pressure altitude");
  const low = l.live.parse("METAR KAPA 010000Z 00000KT M1/4SM FG BKN012 OVC030 02/02 A2982"); assert.match(q(l, "ceil").sol(low).join(" "), /1,200 \+ 5,885 = 7,085/); assert.match(q(l, "alt").sol(low)[0], /5,985 feet/); assert.match(q(l, "vis").show(low), /^less than 0\.25/);
});

test("Payload ch4: each point's Class B floor, from its distance and bearing (Federal Register 2026-06762)", () => {
  const l = lab("pilot", 4, "p4chart"), O = [39.8125, -(104 + 39 / 60 + 39 / 3600)];
  const polar = (a, o) => { const n = (a - O[0]) * 60, e = (o - O[1]) * 60 * Math.cos((a + O[0]) / 2 * rad); return [Math.hypot(n, e), (Math.atan2(e, n) / rad + 360 - 7.5) % 360] }; // the chart's variation there, 7.5 east
  // the pieces east of I-25 between the 025 and 156 radials and south to I-25, the only ones a point here can be in
  const floor = (nm, b) => nm < 10 ? 0 : nm < 15 && b >= 25 && b <= 90 ? 7000 : nm < 20 ? 8000 : b >= 25 && b <= 156 ? 10000 : 9000;
  const P = { a2: [39.57, -104.849], b: [39.396, -104.680], c: [39.644, -104.190], d: [39.573, -104.560], e: [39.869, -104.402], f: [39.891, -104.718] }, got = Object.fromEntries(Object.entries(P).map(([k, p]) => [k, floor(...polar(...p))]));
  assert.deepEqual(got, { a2: 8000, b: 9000, c: 10000, d: 8000, e: 7000, f: 0 });
  assert.equal(q(l, "a2").a, got.a2); assert.equal(q(l, "b").a, got.b); assert.equal(q(l, "c").a, got.c); assert.match(q(l, "d").opts[q(l, "d").a], /8,000/); assert.match(q(l, "e").opts[q(l, "e").a], /7,000/); assert.match(q(l, "f").opts[q(l, "f").a], /surface/);
});

test("Payload ch9: the heading chain on the chapter's line", () => {
  const src = ch("pilot", 9), l = lab("pilot", 9, "p9hdg"), v = def(l);
  has(src, "Two six zero true. Six right for the wind. Variation's ten east", "260 plus 6 is 266", "266 minus 10 is 256", "about 23 miles of error over a 69 mile leg", "Six degrees over 69 miles is about 7 miles off", "its 103 radial is a line drawn at 115 true");
  has(ch("pilot", 7), "degrees off course = miles off ÷ miles flown × 60");
  assert.deepEqual([v.tc, v.wca, v.vr, v.nm, v.fly], [260, 6, 10, 69, 256]); assert.equal(row(l, v, "True heading"), "266"); assert.equal(row(l, v, "Magnetic heading"), "256"); assert.equal(row(l, v, "Flying off by"), "0°");
  near(q(l, "add").a, (276 - 256) * 69 / 60, 1e-9, "20 degrees"); near(q(l, "wind").a, (256 - 250) * 69 / 60, 1e-9, "6 degrees");
  assert.equal(row(l, { ...v, fly: 276 }, "Miles off at the end"), "about 23.0"); assert.equal(row(l, { ...v, fly: 250 }, "Miles off at the end"), "about 6.9"); assert.equal(row(l, { ...v, fly: 250 }, "Flying off by"), "6° left");
  // the rule of thumb against the sine, which is the exact answer for a leg flown 69 miles through the air
  near(69 * Math.sin(20 * rad), 23, 0.7, "20 degrees, exactly"); near(69 * Math.sin(6 * rad), 6.9, 0.35, "6 degrees, exactly");
  // home: any wind and airspeed that make 6 right on 260 make 6 left on 080
  for (const tas of [90, 105, 120]) for (const from of [290, 320, 350, 20]) { const ws = tas * Math.sin(6 * rad) / Math.sin((from - 260) * rad); near(Math.asin(ws * Math.sin((from - 80) * rad) / tas) / rad, -6, 1e-9, `home, wind ${from}`) }
  assert.equal(q(l, "hometh").a, 80 - 6); assert.equal(q(l, "homemh").a, 80 - 6 - 10); assert.equal(q(l, "radial").a, 103 + 12);
  const home = { tc: 80, wca: -6, vr: 10, fly: 64, nm: 69 }; assert.equal(row(l, home, "True heading"), "074"); assert.equal(row(l, home, "Magnetic heading"), "064");
  assert.equal(row(l, { tc: 5, wca: -6, vr: 10, fly: 349, nm: 60 }, "Flying off by"), "0°"); assert.equal(row(l, { tc: 5, wca: 0, vr: 10, fly: 5, nm: 60 }, "Flying off by"), "10° right"); // through north
  assert.ok(H.check(l, q(l, "hometh"), "074", {}, {}));
});

test("Payload ch10: the wind triangle, by the formulas and by vectors", () => {
  const src = ch("pilot", 10), l = lab("pilot", 10, "p10wind"), v = def(l);
  has(src, "True course 328 off the plotter, 46.1 nautical miles. True airspeed 105 knots", "wind from 230 true at 20 knots. Variation 10 E", "asin(minus 0.1886) = minus 10.87°", "= 105.90, about 106 knots", "26.1 minutes");
  assert.deepEqual([v.tc, v.tas, v.wd, v.ws, v.vr, v.nm], [328, 105, 230, 20, 10, 46.1]);
  // the correction comes off the air vector that, with the wind added, lands on the course: no sine rule, just components
  const solve = tc => { const w = [-20 * Math.sin(230 * rad), -20 * Math.cos(230 * rad)], u = [Math.sin(tc * rad), Math.cos(tc * rad)], along = w[0] * u[0] + w[1] * u[1], right = w[0] * u[1] - w[1] * u[0]; const wca = -Math.asin(right / 105); return [wca / rad, along + 105 * Math.cos(wca)] };
  const [wca, gs] = solve(328), [wcaB, gsB] = solve(148); near(wca, -10.87, 0.005, "WCA"); near(gs, 105.90, 0.005, "GS"); near(wcaB, 10.87, 0.005, "WCA back"); near(q(l, "back").a, gsB, 0.005, "GS back");
  near(q(l, "wca").a, wca, 0.005, "WCA"); near(q(l, "gs").a, gs, 0.01, "GS"); near(q(l, "time").a, 46.1 / gs * 60, 0.03, "time"); assert.equal(q(l, "mh").a, 328 + Math.round(wca) - 10);
  assert.deepEqual(["Wind correction, exactly", "To the nearest degree", "True heading", "Magnetic heading", "Groundspeed", "Time"].map(r => row(l, v, r)), ["10.87° left", "11° left", "317", "307", "105.9 kt", "26.1 min"]);
  assert.equal(row(l, { ...v, tc: 148 }, "Groundspeed"), "100.3 kt"); assert.equal(row(l, { ...v, ws: 0 }, "To the nearest degree"), "0°");
  const ok = (id, a) => H.check(l, q(l, id), a, {}, {}); for (const a of ["-11", "-10.87", "minus 11", "11 left", "10.9 L"]) assert.ok(ok("wca", a), a); for (const a of ["11", "11 right", "10", "-12", "left"]) assert.ok(!ok("wca", a), a);
  assert.ok(ok("gs", "106")); assert.ok(!ok("gs", "105"), "the airspeed isn't the groundspeed"); assert.ok(!ok("back", "106")); assert.ok(!ok("mh", "327"), "variation added");
  // the corners of every slider draw something
  for (const tas of [60, 180]) for (const ws of [0, 50]) for (const wd of [1, 90, 230, 360]) for (const tc of [1, 180, 328]) { const r = l.compute({ ...v, tas, ws, wd, tc }); assert.doesNotMatch(JSON.stringify(r), /NaN|Infinity|null/) }
});

test("nothing given away: later labs wait for the story, and ch12's copy names nobody", () => {
  for (const [c, n, id] of [["pilot", 9, "p9hdg"], ["pilot", 10, "p10wind"], ["pilot", 12, "p5wb"], ["salvage", 4, "svcp"], ["salvage", 7, "svev"]]) {
    const l = lab(c, n, id), src = ch(c, n), ex = src.match(/exercise:\s*\{\s*after:\s*`([^`]+)`/)[1]; assert.equal(l.after, ex, `${id} waits for the decision the Labs page follows`); assert.ok(src.includes("id:`" + l.after + "`")) }
  for (const l of Object.values(L.pilot).flat()) if (l.mentor) assert.ok(l.after, `${l.id} has another teacher, so it has to wait`);
  assert.doesNotMatch(words(lab("pilot", 12, "p5wb")), /Tavo|Luz|Voss|Abby|Sasha|Marisol|meadow|Leadville|promis|Rifle|May 20/i);
  for (const n of [9, 10]) assert.doesNotMatch(words(L.pilot[n][0]), /Abby|Voss|Pryce|Tavo|Dolly/);
});

test("Payload ch12: Biscuit's sheet, by moments", () => {
  const src = ch("pilot", 12), l = lab("pilot", 12, "p5wb"), cg = (f, r, b, g) => { const w = 1442 + f + r + b + g * 6; return [w, (56772 + f * 37 + r * 73 + b * 95 + g * 288) / w] };
  has(src, "basic empty weight 1,442 lb, moment 56,772 lb-in", "82,570 ÷ 2,030 = 40.67", "The bag: 31 lb"); near(1442 * 39.37, 56772, 1, "empty moment");
  const [mw, m] = cg(353, 0, 31, 34), [lw, lap] = cg(384, 0, 0, 34), [rw, ride] = cg(308, 185, 40, 40);
  assert.deepEqual([mw, lw, rw], [2030, 2030, 2215]); near(q(l, "two").a, m, 0.01, "two and a bag"); near(q(l, "lap").a, lap, 0.01, "lap"); near(ride, 43.79, 0.005, "ride"); assert.ok(ride > 35 + (rw - 1950) * 0.01 && ride < 47.3);
  l.presets.forEach((p, i) => assert.match(row(l, p.v, "CG"), new RegExp([m, lap, ride][i].toFixed(2).replace(".", "\\."))));
});

test("No Cure ch2: the grid", () => {
  const src = ch("salvage", 2), l = lab("salvage", 2, "svgrid"); has(src, "Greer could stop it with a word", "not one of them could stop the job", "I can shut that harbor to you", "Legitimacy and urgency without power is dependent"); has(ch("salvage", 1), "will be firing from the first of November");
  for (const b of l.sort.buckets) assert.equal(Object.values(l.sort.answer).filter(x => x === b.id).length, 2);
  assert.match(q(l, "una").opts[q(l, "una").a], /manage closely/); assert.equal(q(l, "sal").opts[q(l, "sal").a], "Dependent");
  assert.doesNotMatch(words(l), /Kester|hose|\bcut\b/); // the lab comes before the hose is cut
});

test("No Cure ch4: the network, forward and backward", () => {
  const src = ch("salvage", 4), l = lab("salvage", 4, "svcp"); has(src, "Swap the pumps over to that, two minutes. Get the cables out of the door, two. Shut these ones down properly, one. Count everybody. One. Then the door. One.", "That got us to five", "Four. Nothing over.");
  const cpm = N => { const ids = Object.keys(N), ES = {}, LF = {}, ef = i => ES[i] + N[i][0]; for (const i of ids) ES[i] = Math.max(0, ...N[i][1].map(ef)); const end = Math.max(...ids.map(ef)); for (const i of [...ids].reverse()) LF[i] = Math.min(end, ...ids.filter(j => N[j][1].includes(i)).map(j => LF[j] - N[j][0])); return { end, float: Object.fromEntries(ids.map(i => [i, LF[i] - ef(i)])) } };
  const all = cpm({ P: [2, []], C: [2, []], S: [1, ["P"]], N: [1, ["C", "S"]], D: [1, ["N"]] }), less = cpm({ P: [2, []], C: [2, []], N: [1, ["P", "C"]], D: [1, ["N"]] }), hands = cpm({ P: [2, []], C: [1, []], S: [1, ["P"]], N: [1, ["C", "S"]], D: [1, ["N"]] });
  assert.equal(all.end, q(l, "dur").a); assert.equal(all.float.C, q(l, "flt").a); for (const [k, f] of Object.entries(all.float)) assert.equal(l.sort.answer[k], f ? "float" : "crit", k);
  assert.equal(less.end, q(l, "drop").a); assert.equal(less.float.C, q(l, "flt2").a); assert.equal(hands.end, all.end); assert.equal(q(l, "hands").a, 1);
  const mins = Object.fromEntries(l.sort.items.map(i => [i.label, i.note.split(" ")[0]])); for (const [name, m] of l.sort.table.slice(1)) assert.equal(mins[name], m); assert.equal(Object.values(mins).reduce((a, b) => a + +b, 0), 7);
});

test("No Cure ch7: earned value", () => {
  const src = ch("salvage", 7), l = lab("salvage", 7, "svev"), v = def(l), [B, P, E, A] = [3, 1.5, 1.2, 1.8];
  has(src, "The whole budget is 3.0 million. By today they'd planned to have done 1.5 million of work. They've really done 1.2 million of it, and it's cost 1.8 million.", "54 over 42 is 1.29", "it's $138,000", "$102,000");
  assert.deepEqual([v.bac, v.pv, v.ev, v.ac], [B, P, E, A].map(x => Math.round(x * 1000)));
  const eac = B / (E / A); near(eac, 4.5, 1e-9, "EAC"); near(q(l, "vac").a, eac - B, 1e-9, "VAC"); near(q(l, "etc").a, eac - A, 1e-9, "ETC"); near(q(l, "tcpi").a, (B - E) / (B - A), 1e-9, "TCPI"); near(q(l, "one").a, A + B - E, 1e-9, "one time"); near(q(l, "aim").a, (B - E) / (eac - A), 1e-3, "TCPI to the new total");
  assert.deepEqual(["CV", "SV", "CPI", "SPI", "EAC if it carries on (BAC ÷ CPI)", "TCPI to your total"].map(r => row(l, v, r)), ["minus 600,000", "minus 300,000", "0.67", "0.80", "4,500,000", "1.50"]);
  const wall = l.presets[1].v; assert.deepEqual(["EAC if it carries on (BAC ÷ CPI)", "EAC if it was a one time thing", "EAC if cost and schedule both carry on", "TCPI to your total"].map(r => row(l, wall, r)), ["120,000", "102,000", "138,000", "1.29"]); // the lesson's own answers
  for (const s of ["1.5", "£1.5 million", "1,500,000", "minus 1.5m", "-1.5"]) assert.ok(H.check(l, q(l, "vac"), s, {}, {}), s); for (const s of ["4.5", "150", "x", "0.5"]) assert.ok(!H.check(l, q(l, "vac"), s, {}, {}), s);
  assert.doesNotMatch(words(l), /under four million/); // the lender's answer comes after the lab
});
