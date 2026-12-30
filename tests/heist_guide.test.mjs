// Two Minutes Dead's World guide (courses/heist/guide.js, 2026-12-29): every picture is one the book has, every word entry is one the lessons teach, and no level says what's coming.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const at = p => new URL("../" + p.replace(/^\//, ""), import.meta.url), W = {}; W.window = W; const run = p => new Function("window", fs.readFileSync(at(p), "utf8"))(W);
["courses.js", "assets.js", "courses/heist/guide.js"].forEach(run); const C = W.HALCYON_COURSES.find(c => c.id === "heist"), G = W.HALCYON_GUIDE.heist, ASSETS = new Set(W.HALCYON_ASSETS);
for (let n = 1; n <= 12; n++) run(`courses/heist/full/ch${String(n).padStart(2, "0")}.js`);
const BOOK = W.HALCYON_DATA.heist.full, words = e => [e.title, e.kicker, e.what, ...e.levels.map(l => l.text), ...(e.scene ? [e.scene.alt, e.scene.caption] : [])];
const strip = s => String(s).replace(/<[^>]+>/g, ""), lessons = n => strip(JSON.stringify(BOOK.find(c => c.num === n).lesson));
const text = c => strip([c.opening, c.closing, ...c.scenes.map(s => s.text), ...(c.between || []).map(b => b.text)].flatMap(t => typeof t === "function" ? t({ picks: {}, flags: {} }, {}, {}) : t).filter(t => typeof t === "string").join("\n")) + "\n" + lessons(c.num);
// a jpeg's own width and height
const size = f => { const b = fs.readFileSync(f); for (let i = 2; i < b.length;) { const m = b[i + 1], n = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + n } };

test("the book loads its guide, and the ids are its own", () => { assert.equal(C.guide, "guide.js"); assert.ok(G.length >= 50); assert.equal(new Set(G.map(e => e.id)).size, G.length); G.forEach(e => assert.match(e.id, /^[a-z]+$/)) });
test("every picture is a file the book already has, at its real size, and shows from the entry's first level", () => {
  const P = G.filter(e => e.kind !== "term"); assert.ok(P.length >= 25); assert.equal(new Set(P.map(e => e.scene.src)).size, P.length, "no picture twice");
  for (const e of P) { const s = e.scene; assert.match(s.src, /^\/courses\/heist\/art\//); assert.ok(ASSETS.has(s.src.slice(1)), s.src); assert.deepEqual(size(at(s.src)), [s.w, s.h], s.src); assert.match(s.at, /^\d+% \d+%$/); assert.ok(s.alt.length > 40 && s.caption && s.credit, e.id); assert.equal(s.from, Math.min(...e.levels.map(l => l.from)), e.id);
    const from = +(/f(\d+)p/.exec(s.src) || /ch(\d+)/.exec(s.src))[1]; if (e.id !== "oldtower") assert.ok(s.from >= from, `${e.id}: a chapter ${from} picture opens in ${s.from}`) } // the old tower's is only the dark street, with nothing of chapter 5 in it
});
test("a picture that opens in its own chapter is a banner or on that chapter's first page", () => {
  run("courses/heist/art-places.js"); const P = W.HALCYON_DATA.heist.places;
  for (const e of G.filter(e => e.scene)) { const m = /(f(\d+)p\d+)\.jpg$/.exec(e.scene.src); if (m && +m[2] === e.scene.from) assert.ok((P[m[2]].open || []).some(p => p[0] === m[1]), `${e.id}: ${m[1]} is further into chapter ${m[2]}`) }
});
test("every word entry is in the lessons of the chapter it opens in", () => { for (const e of G.filter(e => e.kind === "term")) { assert.equal(e.levels.length, 1, e.id); assert.ok(!e.scene && !e.svg, e.id); const t = lessons(e.levels[0].from).toLowerCase(); assert.ok(e.aliases.some(a => t.includes(a.toLowerCase())), `${e.id} in chapter ${e.levels[0].from}`) } for (let n = 1; n <= 12; n++) assert.ok(G.some(e => e.kind === "term" && e.levels[0].from === n), "a word for chapter " + n) });
test("levels are in order, inside the book, and every alias is said somewhere in it", () => { const all = BOOK.map(text).join("\n"); for (const e of G) { const L = e.levels.map(l => l.from); assert.deepEqual(L, [...new Set(L)].sort((a, b) => a - b), e.id); assert.ok(L[0] >= 1 && L[L.length - 1] <= 12, e.id);
  if (e.aliases.length) assert.ok(e.aliases.some(a => new RegExp("(^|[^A-Za-z0-9])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z0-9])", "i").test(all)), e.id + ": " + e.aliases) } });
test("nobody's named before the reader has met them, and the big turns wait for the chapter after", () => {
  const first = { Kelly: 4, Nash: 3, Price: 3, Walt: 5, Howie: 5, Earl: 6, Ruth: 9 };
  for (const e of G) { const F = e.levels[0].from, at = [[F, [e.title, e.kicker, e.what, ...(e.scene ? [e.scene.alt, e.scene.caption] : [])].join(" ")], ...e.levels.map(l => [l.from, l.text])];
    for (const [n, t] of at) { for (const [who, ch] of Object.entries(first)) if (n < ch) assert.doesNotMatch(t, new RegExp("\\b" + who + "\\b"), `${e.id} at ${n}`);
      assert.doesNotMatch(t, /Nash.*(Jesse|Sunshine|brother)|Sunshine/, e.id); // who the man on the phone is never gets said
      if (n < 8) assert.doesNotMatch(t, /funeral|wake\b|went in the pool|with my shoes on|loved a bow/, `${e.id} at ${n}`); if (n < 11) assert.doesNotMatch(t, /eleven minutes|no cheese|two of us\./, `${e.id} at ${n}`) } }
  const last = JSON.stringify(G.flatMap(e => words(e))); assert.doesNotMatch(last, /Ruth's|came down in one piece|still in there|didn't get him/); // nothing about how chapter 12 ends
});
test("the words read right", () => { for (const e of G) for (const t of words(e)) { assert.ok(t && t.trim(), e.id); assert.doesNotMatch(t, /[\u2013\u2014]|\s-\s|undefined/, e.id); assert.doesNotMatch(t, /\b(do not|does not|is not|cannot|will not)\b/i, `${e.id}: ${t}`) } });
