// The recaps read aloud (tools/recap_voice.mjs, engine.js "recaps read aloud"): every line a reader can be shown has a clip, under the name its words give it.
// The first test is the one that keeps the words and the recording together: change a word in a recap and it fails until tools/recap_voice.mjs has recorded the new line.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync, spawnSync } from "node:child_process";
import { loadBook, recapLines, clipsOf, config, hashOf, sayOf, whoText, cost, WHO_HEAD } from "../tools/recap_voice.mjs";
const root = new URL("../", import.meta.url), W = {}; new Function("window", fs.readFileSync(new URL("courses.js", root), "utf8"))(W);
const VOICED = W.HALCYON_COURSES.filter(c => c.recapVoice).map(c => c.id), book = {}, B = id => book[id] = book[id] || { b: loadBook(id), L: recapLines(loadBook(id), config(id)) };

test("some book reads its recaps aloud", () => assert.ok(VOICED.length));
for (const id of VOICED) test(`${id}: every line a recap can show has a clip`, () => { const { b, L } = B(id), C = clipsOf(b), miss = L.filter(x => !(C[x.h] && C[x.h][0] > 0.3 && C[x.h][0] < 40));
  assert.equal(miss.length, 0, `${miss.length} of ${L.length} lines have no clip: run node tools/recap_voice.mjs ${id} --plan. The first is in ${miss[0] && miss[0].pages[0]}, ${miss[0] && miss[0].h}`);
  const own = new Set(L.map(x => x.h)); assert.deepEqual(Object.keys(C).filter(h => !own.has(h)), [], "clips.json names lines that aren't in the book");
  assert.deepEqual(Object.entries(C).filter(([, x]) => !(Array.isArray(x) && x.length === 2 && /^[0-9a-f]{12}$/.test(x[1]))).map(([h]) => h), [], "clips with no take: they aren't uploaded, so run tools/r2_sync.py --course " + id) });

test("audio-manifest.json, which every visit loads, has no recap line in it", () => { const F = Object.keys(JSON.parse(fs.readFileSync(new URL("audio-manifest.json", root), "utf8")).files); assert.ok(F.length > 1000); assert.deepEqual(F.filter(f => /\/recaps\//.test(f)), [], "run tools/r2_sync.py --move-recaps") });

// readers who picked anything, skipped anything, and came from any other chapters: nobody is shown a line the list doesn't have
for (const id of [...new Set([...VOICED, "rally", "salvage"])]) test(`${id}: no reader meets a line that isn't on the list`, () => { const { b, L } = B(id), own = new Set(L.map(x => x.h)), R = b.R; let seed = 20261229, n = 0; const rnd = k => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * k) }; // mulberry32: a plain multiply overflows, and nearly every reader picked option 1
  const src = JSON.stringify(R, (k, v) => typeof v === "function" ? String(v) : v) + String(R.recap), FLAGS = [...new Set([...src.matchAll(/\bG\.(\w+)/g)].map(m => m[1]))];
  for (let k = 0; k < 250; k++) { const all = {}, G = {}; FLAGS.forEach(f => { if (rnd(2)) G[f] = true });
    for (const ch of Object.keys(R.ch).map(Number)) { const calls = R.ch[ch].calls || [], picks = {}, upTo = k % 3 ? calls.length : rnd(calls.length + 1); for (let i = 0; i < upTo; i++) if (k % 11 || rnd(4)) picks[i] = rnd(calls[i].length); const s = { picks, flags: {} };
      for (const p of Object.keys(R.ch[ch].pages)) { const x = R.recap(ch, p, s, all, G); for (const t of [x.here, ...x.short, ...x.full, ...x.who.map(whoText), ...(x.who.length ? [WHO_HEAD] : [])]) { n++; if (!own.has(hashOf(t))) assert.fail(`ch${ch} ${p}: ${hashOf(t)} isn't on the list`) } }
      if (k % 5) all[ch] = s } }
  assert.ok(n > 10000) });

test("the app names a line the way the tool does", () => { const src = fs.readFileSync(new URL("engine.js", root), "utf8"), i = src.indexOf("function sha256("), j = src.indexOf("\nfunction finalCode(", i), sha = new Function(src.slice(i, j) + ";return sha256")();
  assert.match(src, /rcvHash=t=>\{t=String\(t\)\.replace\(\/\\s\+\/g," "\)\.trim\(\);[^\n]*sha256\(t\)\.slice\(0,10\)/);
  for (const t of ["A line.", "It's “quoted”, and long. ".repeat(9).trim(), "Part One · Chapter 1", "é"]) assert.equal(sha(t).slice(0, 10), hashOf(t)); assert.equal(hashOf("  A \n line. "), hashOf("A line.")) });

test("the you are here line is said, not spelled, and no other line changes", () => {
  assert.equal(sayOf("Part One · Chapter 12, A Name · December 31 · Thursday, at noon", "here"), "Part One. Chapter Twelve, A Name. December thirty first. Thursday, at noon."); assert.equal(sayOf("Part Two · Chapter 6, Is It? · December 20 · Sunday", "here"), "Part Two. Chapter Six, Is It? December twentieth. Sunday.");
  assert.equal(sayOf("On December 3 I ate 2 of them · really.", "line"), "On December 3 I ate 2 of them · really."); assert.equal(sayOf(WHO_HEAD, "head"), WHO_HEAD + "."); assert.equal(sayOf("In Nevada, and Nevadans.", "line", { Nevada: "Nevadda" }), "In Nevadda, and Nevadans.");
  for (const id of VOICED) for (const x of B(id).L) { assert.doesNotMatch(x.say, /·|[.!?]\./, x.h); if (id === "heist") assert.doesNotMatch(x.say, /\d/, x.h); /* the others give a year or a clock time in digits, which the voice reads right: every clip passed its word check */ if (x.kind === "line" && !config(id).say) assert.equal(x.say, x.text) } });

test("--plan spends nothing and --record won't start without a limit", () => { const go = (...a) => spawnSync(process.execPath, [new URL("tools/recap_voice.mjs", root).pathname, ...a], { encoding: "utf8", env: { ...process.env, TTS_PYTHON: "/nonexistent" } });
  const p = go(VOICED[0], "--plan"); assert.equal(p.status, 0, p.stderr); assert.match(p.stdout, /At most \$\d+\.\d\d/); for (const a of [["--record"], ["--record", "--max"], ["--record", "--max", "0"], ["--plan", "--record", "--max", "1"], ["--plan", "--oops"]]) assert.equal(go(VOICED[0], ...a).status, 2, a.join(" "));
  const x = [{ say: "one two three four" }]; assert.equal(cost(x, new Date(2027, 0, 2)).dollars, 2 * cost(x, new Date(2026, 11, 30)).dollars) });

test("tools/r2_sync.py takes the clips up with the rest of the book's audio", () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "recapr2-")), rel = "courses/zz/audio/recaps/0123456789.mp3"; fs.mkdirSync(path.join(d, path.dirname(rel)), { recursive: true }); fs.writeFileSync(path.join(d, rel), "x"); fs.writeFileSync(path.join(d, path.dirname(rel), "aaaaaaaaaa.mp3"), "left out"); fs.writeFileSync(path.join(d, path.dirname(rel), "clips.json"), JSON.stringify({ "0123456789": [1.5] })); // only what the list has goes up
  const out = execFileSync("python3", ["-B", "-c", "import sys; sys.path.insert(0, sys.argv[1]); import r2_sync as r; print(*r.local_files(r.roots_of('zz'), lambda x: True)); print(r.rel_of(r.key_of(sys.argv[2], 'abcdefabcdef'))[0])", new URL("tools", root).pathname, rel], { encoding: "utf8", env: { ...process.env, HALCYON_R2_ROOT: d } });
  assert.deepEqual(out.trim().split("\n"), [rel, rel]); fs.rmSync(d, { recursive: true }) });
