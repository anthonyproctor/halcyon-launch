// "Where am I?" and "Story so far" read aloud, in the voice that narrates the book (2026-12-29).
// The recaps are one text per page and per set of choices, so nothing is recorded as a page: every distinct line is one clip, named by a hash of its words,
// and the app (engine.js, "recaps read aloud") plays the clips of the lines on the screen one after the other.
//
//   node tools/recap_voice.mjs <course> --plan                     what there is to record and what it costs. Spends nothing, calls nobody.
//   node tools/recap_voice.mjs <course> --record --max <dollars>   records what's missing (Batch API), checks every clip, records flagged ones again (3 times at most)
//   node tools/recap_voice.mjs <course> --check                    checks the clips on disk again. Spends nothing.
//     --chapter N      only the lines a reader can meet in that chapter (a small first run, to listen to)
//     --limit N        only the first N lines
//     --accept <hash>  (with --record or --check, once per clip) it was listened to, and it's right: don't flag it again
//     --retake <hash>  (with --record, once per clip) it was listened to, and it needs a new take
//     --prune          (with --record) delete clips whose line isn't in the book any more
//
// Out: <course>/audio/recaps/<hash>.mp3 and <course>/audio/recaps/clips.json, {hash: [seconds, take]}. The take is tools/r2_sync.py's, once the clip is uploaded: it's what audio-manifest.json has for
// every other mp3, kept here so only this book's readers load it. Only good clips are in clips.json. The app shows its Listen button only when every
// line on the card has a clip there, so a half recorded book has no half read cards. The courses.js entry says recapVoice:true. tests/recap_voice.test.mjs fails while a line has none.
// The sound itself is made by tools/recap_voice.py (needs the .ttsvenv python: ROOT/.ttsvenv, or TTS_PYTHON). mp3s go up with tools/r2_sync.py --course <id>, like the rest: then commit clips.json.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = p => path.join(ROOT, p);
const run = (W, p) => new Function("window", fs.readFileSync(at(p), "utf8"))(W);

export const flat = t => String(t).replace(/\s+/g, " ").trim();
/** a line's name: engine.js rcvHash makes the same one from the words on the screen */
export const hashOf = t => crypto.createHash("sha256").update(flat(t)).digest("hex").slice(0, 10);
export const WHO_HEAD = "Who's in this scene"; // the heading over the people in Where am I? (engine.js whereBody). It's said too, so the names don't come out of nowhere
export const whoText = w => `${w.name}. ${w.line}`; // one clip a person: the name is a beat of its own

const ONES = "Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen".split(" ");
const ORD = "_ first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth".split(" ");
const number = n => n < 20 ? ONES[n] : `${["", "", "Twenty", "Thirty", "Forty", "Fifty"][Math.floor(n / 10)]}${n % 10 ? " " + ONES[n % 10].toLowerCase() : ""}`;
const ordinal = n => n < 20 ? ORD[n] : n === 20 ? "twentieth" : n === 30 ? "thirtieth" : `${n < 30 ? "twenty" : "thirty"} ${ORD[n % 10]}`;
const MONTH = "January|February|March|April|May|June|July|August|September|October|November|December";
/** what's sent to the voice for a line. Only the "you are here" line reads differently from how it looks: its dots are stops, and its numbers are words */
export function sayOf(text, kind, say = {}) {
  let t = flat(text);
  if (kind === "here") t = t.split(" · ").map(x => x.replace(/^Chapter (\d+)\b/, (_, n) => `Chapter ${number(+n)}`).replace(new RegExp(`^(${MONTH}) (\\d{1,2})$`), (_, m, d) => `${m} ${ordinal(+d)}`))
    .map(x => /[.!?]["”]?$/.test(x) ? x : x + ".").join(" ");
  else if (!/[.!?]["”]?$/.test(t)) t += ".";
  for (const [k, v] of Object.entries(say)) t = t.replace(new RegExp(`(?<![\\w-])${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "g"), v);
  return t;
}

/** the book: its courses.js entry, its recaps, its spoken intros, and where its recap clips live */
export function loadBook(id) {
  const W = {}; run(W, "courses.js");
  const c = W.HALCYON_COURSES.find(x => x.id === id); if (!c) throw new Error(`no course ${id} in courses.js`);
  const pmp = id === "pmp", file = pmp ? "full/v2/recaps.js" : c.recaps && c.root + c.recaps;
  if (!file || !fs.existsSync(at(file))) throw new Error(`${id} has no recaps file`);
  run(W, file); if (c.intros) run(W, c.root + c.intros);
  return { id, entry: c, R: W.HALCYON_RECAPS, intros: (W.HALCYON_INTROS || {})[id] || {}, dir: pmp ? "audio/v2/recaps" : `${c.root}audio/recaps` };
}

/** Every line the app can show for this book, whatever the reader picked, each once:
    [{h, text, say, kind: here | line | head | who, pages: ["1.s2", ...], style: null or a name from recap_voice.json}], in the book's order.
    It asks the recaps file itself, through the same calls the app makes. A page is asked with nothing picked and with each option picked everywhere, and then again with each thing
    it looked at (a pick, an earlier chapter's pick, a flag) changed by itself, and with any two flags or earlier picks changed together.
    A line that would take more than that at once isn't found here; the app then finds no clip for it and shows no button, and the test's random readers are there to catch it first. */
export function recapLines(book, cfg = {}) {
  const { R, intros } = book, out = new Map(), styles = cfg.pages || {};
  const add = (text, kind, page) => { const t = flat(text); if (!t) return; const h = hashOf(t), x = out.get(h);
    if (!x) out.set(h, { h, text: t, kind, pages: new Set([page]) }); else { if (x.text !== t) throw new Error(`two lines share the name ${h}`); x.pages.add(page) } };
  for (const n of Object.keys(R.ch).map(Number).sort((a, b) => a - b)) {
    const calls = i => ((R.ch[n].calls || [])[i] || [0, 0, 0, 0]).length, most = Math.max(4, ...(R.ch[n].calls || []).map(r => r.length));
    const ask = (page, get, note) => {
      const go = (base, set) => { const seen = new Map(), read = (k, dom, dflt) => { seen.set(k, dom); return k in set ? set[k] : dflt };
        const picks = (ch, d) => new Proxy({}, { get: (_, i) => typeof i === "string" && /^\d+$/.test(i) ? read(`${ch}.${i}`, [undefined, ...Array.from({ length: ch === n ? calls(+i) : ((R.ch[ch] || {}).calls || [])[+i]?.length || 4 }, (_, k) => k)], d) : undefined,
          has: (_, i) => read(`${ch}.${String(i)}`, [undefined, 0], d) !== undefined, ownKeys: () => [] });
        const flags = new Proxy({}, { get: (_, f) => typeof f === "string" ? read("flag:" + f, [undefined, true], undefined) : undefined, has: (_, f) => !!read("flag:" + String(f), [undefined, true], undefined) });
        const st = ch => ({ picks: picks(ch, ch === n ? base : base === undefined ? undefined : 0), flags, score: 0, m: { trust: 50, conf: 50, health: 50 } }), all = new Proxy({}, { get: (_, k) => typeof k === "string" && /^\d+$/.test(k) ? st(+k) : undefined });
        note(get(st(n), all, flags)); return seen };
      for (const base of [undefined, ...Array.from({ length: most }, (_, k) => k)]) {
        const keys = new Map(), more = m => { for (const [k, d] of m) if (!keys.has(k)) keys.set(k, d) }; more(go(base, {}));
        for (let i = 0; i < keys.size; i++) { const [k, d] = [...keys][i]; for (const v of d) more(go(base, { [k]: v })) }
        const far = [...keys].filter(([k]) => !k.startsWith(n + ".")); // two at once: flags and earlier chapters (this chapter's own picks each have one line of their own)
        for (let i = 0; i < far.length; i++) for (let j = i + 1; j < far.length; j++) for (const a of far[i][1]) for (const b of far[j][1]) go(base, { [far[i][0]]: a, [far[j][0]]: b });
      } };
    if (!intros[n] && typeof R.previously === "function") ask(n + ".open", (s, all, G) => R.previously(n, s, all, G), L => L.forEach(t => add(t, "line", n + ".open"))); // the opening's card is these words only in a book with no spoken intro
    for (const pid of Object.keys(R.ch[n].pages)) ask(`${n}.${pid}`, (s, all, G) => R.recap(n, pid, s, all, G), x => { if (!x) return; const p = `${n}.${pid}`;
      add(x.here, "here", p); x.short.forEach(t => add(t, "line", p)); x.full.forEach(t => add(t, "line", p));
      if (x.who.length) add(WHO_HEAD, "head", p); x.who.forEach(w => add(whoText(w), "who", p)) });
  }
  const styleOf = p => { const [n, pid] = p.split("."); return Object.entries(styles[n] || {}).find(([, L]) => L.includes(pid))?.[0] || null };
  return [...out.values()].map(x => { const pages = [...x.pages], S = new Set(pages.map(styleOf)); return { ...x, pages, say: sayOf(x.text, x.kind, cfg.say), style: S.size === 1 ? [...S][0] : null } });
}

// ---------- cost ----------
// Measured on this narrator's 5,856 short takes in the book (25 words or fewer): 8.92 audio tokens a word and 1.31 text tokens a word. 25 audio tokens are a second.
export const RATE = { audio: 4.50, text: 0.25, perWord: 8.92, textPerWord: 1.31, perSecond: 25 }; // dollars per million tokens, Batch API; both double on 2027-01-01 (tools/gemini_tts.py PRICE)
export const words = t => t.split(/\s+/).filter(Boolean).length;
export function cost(items, now = new Date()) { const w = items.reduce((a, x) => a + words(x.say), 0), up = now >= new Date(2027, 0, 1) ? 2 : 1, audio = w * RATE.perWord, text = w * RATE.textPerWord;
  return { clips: items.length, words: w, minutes: audio / RATE.perSecond / 60, dollars: (audio * RATE.audio + text * RATE.text) / 1e6 * up, up } }
export const config = id => { const J = JSON.parse(fs.readFileSync(at("tools/recap_voice.json"), "utf8")); return J[id] || {} };
export const clipsOf = book => { try { return JSON.parse(fs.readFileSync(at(book.dir + "/clips.json"), "utf8")) } catch (e) { return {} } };

function main(argv) {
  const usage = "usage: node tools/recap_voice.mjs <course> --plan | --record --max <dollars> | --check   [--chapter N] [--limit N] [--accept <hash>] [--retake <hash>] [--prune]";
  const id = argv[0], has = f => argv.includes(f), val = f => { const i = argv.indexOf(f); return i < 0 ? undefined : argv[i + 1] }, each = f => argv.filter((_, i) => argv[i - 1] === f), accept = each("--accept"), retake = each("--retake");
  const known = ["--plan", "--record", "--check", "--max", "--chapter", "--limit", "--accept", "--retake", "--prune"], bad = argv.slice(1).find((x, i) => x.startsWith("--") && !known.includes(x));
  if (!id || id.startsWith("--") || bad || ["--plan", "--record", "--check"].filter(has).length !== 1) { console.error((bad ? `unknown option ${bad}\n` : "") + usage); return 2 }
  const num = f => { if (!has(f)) return undefined; const v = +val(f); if (!(v > 0)) { console.error(`${f} needs a number over 0`); process.exit(2) } return v };
  const max = num("--max"), chapter = num("--chapter"), limit = num("--limit");
  if (has("--record") && max === undefined) { console.error("--record needs --max <dollars>: the most this run may spend, retakes included"); return 2 }
  if (retake.length && !has("--record")) { console.error("--retake goes with --record"); return 2 }
  if (has("--prune") && (chapter || limit || !has("--record"))) { console.error("--prune goes with a whole --record"); return 2 }
  const book = loadBook(id), cfg = config(id), all = recapLines(book, cfg), have = clipsOf(book);
  let L = chapter ? all.filter(x => x.pages.some(p => p.startsWith(chapter + "."))) : all; if (limit) L = L.slice(0, limit);
  const got = L.filter(x => x.h in have && fs.existsSync(at(`${book.dir}/${x.h}.mp3`))), left = L.filter(x => !got.includes(x)), C = cost(left), f = x => "$" + x.toFixed(2);
  const kinds = [["here", "you are here lines"], ["line", "recap lines (what each choice did, too)"], ["who", "people lines"], ["head", "heading"]].map(([k, t]) => { const y = cost(L.filter(x => x.kind === k)); return `  ${String(y.clips).padStart(5)}  ${t}: ${y.words.toLocaleString("en-US")} words, ${y.minutes.toFixed(1)} minutes` });
  console.log(`${book.entry.full_title || id}: ${L.length.toLocaleString("en-US")} clips${chapter ? ` for chapter ${chapter}` : ""}, ${cost(L).words.toLocaleString("en-US")} words, about ${Math.round(cost(L).minutes)} minutes\n${kinds.join("\n")}`);
  const st = L.filter(x => x.style).length; if (st) console.log(`  ${st} of them in another delivery (tools/recap_voice.json)`);
  console.log(`Recorded already: ${got.length}. To record: ${C.clips} clips, ${C.words.toLocaleString("en-US")} words, about ${Math.round(C.minutes)} minutes`);
  console.log(`Cost at the batch price ($${(RATE.audio * C.up).toFixed(2)} a million audio tokens, $${(RATE.text * C.up).toFixed(2)} a million text): ${f(C.dollars)}, and up to ${f(C.dollars)} more for retakes. At most ${f(C.dollars * 2)}`);
  if (has("--plan")) return 0;
  const V = JSON.parse(fs.readFileSync(at("tools/gemini_voices.json"), "utf8")), dir = fs.mkdtempSync(path.join(os.tmpdir(), "recapvoice-")), spec = path.join(dir, "plan.json");
  if (!V.courses[id] || !V.courses[id].narrator) { console.error(`${id} has no narrator in tools/gemini_voices.json`); return 2 }
  const listed = new Set(all.map(x => x.h));
  fs.writeFileSync(spec, JSON.stringify({ course: id, out: at(book.dir), estimate: C.dollars, max: max ?? 0, mode: has("--record") ? "record" : "check", prune: has("--prune"), accept, retake, keep: [...listed], styles: cfg.styles || {}, say: cfg.say || {}, items: L.map(({ h, text, say, kind, style }) => ({ h, text, say, kind, style })) }));
  const py = process.env.TTS_PYTHON || at(".ttsvenv/bin/python"); if (!fs.existsSync(py)) { console.error(`no python with the voice tools at ${py}: set TTS_PYTHON`); return 2 }
  const r = spawnSync(py, [at("tools/recap_voice.py"), spec], { stdio: "inherit" }); fs.rmSync(dir, { recursive: true, force: true });
  return r.status ?? 1;
}
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) process.exitCode = main(process.argv.slice(2));
