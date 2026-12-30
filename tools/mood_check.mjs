// Mood check (before any paid recording, free): in a first person book the narrator's tone has to follow the story. cue_check and tone_gate look at characters' said lines, and the
// narrator's own gates reward him for sounding the same all the time, so Two Minutes Dead shipped with the worst night of Dean's life read in the voice he has for whiskey (2026-12-30).
//   node tools/mood_check.mjs <course> <chapter|all|1-3> [--dir <folder of chNN.js>] [--json out.json] [--quiet]
// Fails (exit 1) when, in a chapter of a book whose narrator speaks as its hero (tools/gemini_voices.json narrator "as"):
//   none     the narrator has no moods at all (<!--m:hurt-->, tools/voices.mjs)
//   easy     a paragraph's words are plainly grim or tense (tools/mood_words.json) and the narrator reads them at easy. Mark it, or give the reason in tools/mood_allow.json
//   tag      a speech tag ("Mia said") in a book that's been cleaned of them (mood_words.json "cleaned")
//   style    a mood the book has no style for (tools/narrator_moods.json)
// tools/pages.mjs already stops on a mark that's misspelled or in the wrong place.
// The paragraphs are the ones the narrator reads, from tools/pages.mjs (the lessons edition, best path), each once. exit 2: the chapter didn't build.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), read = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const WORDS = read("tools/mood_words.json"), VOICES = read("tools/gemini_voices.json").courses, rx = l => new RegExp(`(?<![\\w'’-])(?:${l.join("|")})(?![\\w'’-])`, "gi");
const NOT = rx(WORDS.not), HARD = rx(WORDS["2"]), SOFT = rx(WORDS["1"]), CRY = rx(WORDS.cry);
export const firstPerson = (course, n) => { const e = (VOICES[course] || {}).narrator || {}; return !!e.as && (!e.as_chapters || e.as_chapters.map(Number).includes(+n)); };
/** the words that make a paragraph grim, or [] when it isn't */
export function grim(text) { const t = String(text).replace(/’/g, "'").replace(NOT, " "), u = r => [...new Set([...t.matchAll(r)].map(m => m[0].toLowerCase()))], h = [...u(HARD), ...(/\blaugh/i.test(t) ? [] : u(CRY))], s = u(SOFT); return h.length || s.length > 1 ? [...h, ...s] : []; }
const VERB = "said|says|asked|asks|yelled|whispered|answered|replied|shouted|muttered|went on", TOLD = `${VERB}|told (?:me|him|her|them|us)`, WHO = "(?!(?:Nobody|Everybody|Somebody|Anybody|Nothing|What|That|Which|No|So|And|But|Then|Now|When)\\b)(?:[A-Z][\\w'’]*|I|he|she|they|we|the \\w+)(?: (?!and\\b|who\\b|that\\b|had\\b|never\\b)[\\w'’]+){0,2}";
const T = [new RegExp(`,["”]</span>\\s*((?:${WHO}) (?:${TOLD})\\b[^<\`]{0,30})`, "g"), new RegExp(`["”]</span>\\s*,?\\s*((?:${WHO}) (?:${VERB})(?: to (?:me|him|her|them|us|[A-Z]\\w+))?(?=\\s*[.,:;]|\\s*<|\\s*$))`, "g"), new RegExp(`(?:^|[.!?]\\s+|>\\s*)((?:${WHO}) (?:${TOLD})(?: to (?:me|him|her|them|us|[A-Z]\\w+))?[,:])\\s*<span class="said"`, "g")];
/** speech tags left in a chapter file: [{line, text}] */
export function tags(src) { const s = src.replace(/<!--.*?-->/g, m => " ".repeat(m.length)), got = new Map(); for (const re of T) for (const m of s.matchAll(re)) { const at = m.index + m[0].indexOf(m[1]); if (!got.has(at)) got.set(at, { line: s.slice(0, at).split("\n").length, text: m[1].replace(/\s+/g, " ").trim() }); } return [...got.values()].sort((a, b) => a.line - b.line); }
/** the course as the check reads it: the repo, or the repo with some chapters from another folder */
function stage(course, dir) { if (!dir) return ROOT; const d = fs.mkdtempSync(path.join(os.tmpdir(), "mood-")), link = (a, b, skip) => { fs.mkdirSync(b, { recursive: true }); for (const f of fs.readdirSync(a)) if (f !== skip) fs.symlinkSync(path.join(a, f), path.join(b, f)); };
  link(ROOT, d, "courses"); link(path.join(ROOT, "courses"), path.join(d, "courses"), course); link(path.join(ROOT, "courses", course), path.join(d, "courses", course), "full");
  const to = path.join(d, "courses", course, "full"); fs.cpSync(path.join(ROOT, "courses", course, "full"), to, { recursive: true }); for (const f of fs.readdirSync(dir)) if (/^ch\d+\.js$/.test(f)) fs.copyFileSync(path.join(dir, f), path.join(to, f)); return d; }
export function checkChapter(course, n, { dir, allow = read("tools/mood_allow.json"), at = stage(course, dir) } = {}) {
  const nn = String(n).padStart(2, "0"), src = fs.readFileSync(path.join(at, "courses", course, "full", `ch${nn}.js`), "utf8"), out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "mood-")), "p.json");
  const r = spawnSync("node", [path.join(ROOT, "tools/pages.mjs"), "full", String(n), out, "--course", course, "--draft"], { cwd: at, encoding: "utf8", env: { ...process.env, VARIANT_RUNS: "0" } });
  if (r.status) return { course, n, error: (r.stderr || "").trim().split("\n").find(l => l.startsWith("pages.mjs")) || (r.stderr || "").trim().split("\n").pop() };
  const S = JSON.parse(fs.readFileSync(out, "utf8")), A = ((allow[course] || {})[n]) || [], used = new Set(), ok = (t, k) => A.some((a, i) => (a.tag ? k === "tag" : k === "easy") && t.startsWith(a.starts || a.tag) && a.why && used.add(i));
  const W = {}; new Function("window", src)(W); const C = W.HALCYON_DATA[course].full.find(c => c.num === +n), Q = new Set(C.scenes.map(s => s.q && String(s.q).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())); // a decision's title, question and choices can't carry a mark: they aren't his telling
  const have = new Set(Object.keys((read("tools/narrator_moods.json")[course] || {}).styles || {})), seen = new Set(), easy = [], moods = {}, words = {}; let fp = firstPerson(course, n);
  for (const pid of [...S.plan, ...Object.keys(S.pages).filter(p => !S.plan.includes(p))]) { if (pid === "intro" || /_(alt|fixed|v\d+)$/.test(pid)) continue; let para = []; const close = () => { const N = para.filter(s => s.v === "narrator"); para = []; if (!N.length || Q.has(N[0].t) || N.length === 1 && /^(?:[A-E]\. |Your options\.$|(?:Chapter|Decision) [a-z]+\. )/.test(N[0].t)) return;
      const all = N.map(s => s.t).join(" "), k = `${all}|${N[0].mood || ""}`; if (seen.has(k)) return; seen.add(k); N.forEach(s => { const m = s.mood || "easy"; moods[m] = (moods[m] || 0) + 1; words[m] = (words[m] || 0) + s.t.split(/\s+/).length; });
      const t = N.filter(s => !s.mood).map(s => s.t).join(" "), g = t ? grim(t) : []; if (g.length && !ok(t, "easy")) easy.push({ page: pid, words: g, text: t }); };
    for (const s of S.pages[pid]) "t" in s ? para.push(s) : close(); close(); }
  const marked = Object.keys(moods).some(m => m !== "easy"), tag = WORDS.cleaned.includes(course) ? tags(src).filter(x => !ok(x.text, "tag")) : [], nostyle = Object.keys(moods).filter(m => m !== "easy" && !have.has(m));
  return { course, n: +n, first: fp, none: fp && !marked, easy: fp ? easy : [], tag, nostyle, unused: A.filter((_, i) => !used.has(i)).map(a => a.starts || a.tag), moods, words, bad: !!(fp && (!marked || easy.length) || tag.length || nostyle.length) };
}
export const chapters = (course, arg, dir) => arg === "all" ? fs.readdirSync(dir || path.join(ROOT, "courses", course, "full")).map(f => /^ch(\d+)\.js$/.exec(f)).filter(Boolean).map(m => +m[1]).sort((a, b) => a - b) : arg.includes("-") ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))(arg.split("-").map(Number)) : arg.split(",").map(Number);
export function checkBook(course, arg = "all", o = {}) { const at = stage(course, o.dir); return chapters(course, arg, o.dir).map(n => checkChapter(course, n, { ...o, at })); }
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const A = process.argv.slice(2), opt = k => A.includes(k) ? A[A.indexOf(k) + 1] : null; if (A.length < 2) { console.log("usage: node tools/mood_check.mjs <course> <chapter|all|1-3> [--dir folder] [--json out.json] [--quiet]"); process.exit(2); }
  const R = checkBook(A[0], A[1], { dir: opt("--dir") && path.resolve(opt("--dir")) }), Q = A.includes("--quiet"); if (opt("--json")) fs.writeFileSync(opt("--json"), JSON.stringify(R, null, 1));
  for (const r of R) { if (r.error) { console.log(`ch${r.n} DIDN'T BUILD: ${r.error}`); continue; }
    console.log(`${r.bad ? "FAIL" : "ok  "} ${r.course} ch${r.n}: ${r.none ? "NO NARRATOR MOODS, " : ""}${r.easy.length} grim or tense passages at easy, ${r.tag.length} speech tags | words by mood ${Object.entries(r.words).map(([k, v]) => `${k} ${v}`).join(", ")}${r.nostyle.length ? ` | no style for ${r.nostyle}` : ""}`);
    if (!Q) { r.easy.forEach(x => console.log(`   easy ${x.page.padEnd(6)} [${x.words.join(", ")}] ${x.text.slice(0, 170)}`)); r.tag.forEach(x => console.log(`   tag  line ${x.line}: ${x.text}`)); r.unused.forEach(x => console.log(`   mood_allow.json matches nothing: ${x}`)); } }
  process.exit(R.some(r => r.error) ? 2 : R.some(r => r.bad) ? 1 : 0);
}
