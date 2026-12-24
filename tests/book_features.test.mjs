// Every book has what the best book has (2026-12-24). For each book on the shelf (live, listed, not retired in courses.js) this checks:
//   intros      intros.js has words (what came before, or who's who) for every published chapter
//   recaps      a recaps file with a recap for every page: the opening, the lesson, each decision and the ending
//   portraits   a picture for every person in the cast list
//   cover       a Library cover (engine.js COVER_ART) whose file exists
//   banners     a banner picture for every chapter
//   scenes      a picture for every decision (a gap is a chapter number when the whole chapter has none, else the decision's id)
//   diagrams    at least one teaching diagram (figs/dia-*) in every chapter
//   audio       both Audiobook editions of every chapter
//   review      the Exam week review page (review.js in the book's scripts, with sections)
//   labs        a labs file named in courses.js, whose file exists and has labs
//   guide       the World guide: places, things and terms (guide.js, with entries)
//   voices      a cast voice sample for everyone in the cast list: the intro line the Hear button needs, and a recording in audio-manifest.json
//   badges      a badge of its own for every planned chapter (not the shared "Chapter N" line)
//   ambience    a background sound list of its own (engine.js AMB_BOOK), not the shared office and server room one
//   welcome     a "Play the first page" clip on the Welcome page
// What's missing today is written down in GAPS, by book and feature: "all", or the chapters, decisions or people without it. The test fails on a gap
// that isn't listed (a new book, or a rewrite that lost something), and on a listed gap that's been filled, so the list stays true.
// Run: node --test tests/book_features.test.mjs   To print the table: node tests/book_features.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const GAPS = {
  salvage: {
    portraits: ["selby", "una", "greer", "zadie", "dov", "murdo", "ines", "kester", "diver", "fraser", "quietdiver", "maureen", "norrie", "surveyor", "pumphand", "lorne", "tugskipper", "newhand", "hammerman", "cook", "oldman"],
    banners: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    scenes: ["f1s1", "f1s3", "f1s4", "f1s5", "f1s6", "f1s7", "f1s8", "f1s9", "f1s10", "f1s12", 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    audio: [6, 7, 8, 9, 10, 11, 12],
    labs: "all",
    guide: "all",
    voices: "all",
    badges: "all",
    ambience: "all",
    welcome: "all",
  },
  cphims: {
    recaps: "all",
    portraits: "all",
    cover: "all",
    banners: "all",
    scenes: "all",
    diagrams: "all",
    audio: "all",
    labs: "all",
    voices: "all",
    badges: "all",
    ambience: "all",
    welcome: "all",
  },
  asep: {
    recaps: "all",
    scenes: ["f1s9", "f2s9", "f3s2", "f3s6", "f4s6", "f4s9", "f5s8", "f8s7", "f11s4", "f12s2", "f12s3"],
    labs: "all",
    guide: "all",
    voices: "all",
    badges: "all",
    welcome: "all",
  },
  gh300: {
    recaps: "all",
    portraits: "all",
    cover: "all",
    banners: "all",
    scenes: "all",
    diagrams: "all",
    labs: "all",
    guide: "all",
    voices: "all",
    badges: "all",
    ambience: "all",
    welcome: "all",
  },
  pilot: {
    recaps: "all",
    portraits: ["callum", "jules", "tavo", "dex", "voss", "rourke", "nestor", "sasha", "pryce", "hermosillo", "keeper", "talia", "simone"],
    scenes: ["f1s1", "f1s3", "f2s9", "f2s10", "f3s4", "f3s5", "f3s6", "f3s12", "f4s1", "f4s6", "f4s7", "f4s8", "f5s1", "f5s5", "f5s10", "f5s11", "f6s5", "f6s8", "f6s9", "f7s1", "f7s3", "f7s6", "f7s8", "f7s12", "f8s4", "f8s7", "f9s3", "f9s6", "f9s11", "f10s2", "f10s3", "f10s5", "f11s1", "f11s8", "f11s11", "f11s12", "f12s5", "f12s6", "f12s7"],
    audio: "all",
    guide: "all",
    voices: "all",
    welcome: "all",
  },
  cisa: {
    recaps: "all",
    portraits: ["nico", "harper", "sienna", "gretchen", "marisa", "conrad", "wade", "varga", "kade", "clare", "leah", "ivo", "mireille", "carmen"],
    banners: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    scenes: "all",
    diagrams: "all",
    audio: "all",
    labs: "all",
    guide: "all",
    voices: "all",
    badges: "all",
    ambience: "all",
    welcome: "all",
  },
  lsat: {
    recaps: "all",
    portraits: "all",
    cover: "all",
    banners: "all",
    scenes: "all",
    diagrams: "all",
    labs: "all",
    guide: "all",
    voices: "all",
    badges: "all",
    ambience: "all",
    welcome: "all",
  },
  afoqt: {
    recaps: "all",
    portraits: "all",
    cover: "all",
    banners: "all",
    scenes: "all",
    diagrams: "all",
    labs: "all",
    guide: "all",
    voices: "all",
    badges: "all",
    ambience: "all",
    welcome: "all",
  },
};

const root = new URL("../", import.meta.url), read = p => fs.readFileSync(new URL(p, root), "utf8"), here = p => fs.existsSync(new URL(p, root));
export const FEATURES = ["intros", "recaps", "portraits", "cover", "banners", "scenes", "diagrams", "audio", "review", "labs", "guide", "voices", "badges", "ambience", "welcome"];
const w = {}; w.window = w; vm.createContext(w); const run = f => vm.runInContext(read(f), w, { filename: f });
["order.js", "qtypes.js", "figs.js", "courses.js", "assets.js"].forEach(run);
const ASSETS = new Set(w.HALCYON_ASSETS), pic = stem => [".jpg", ".svg"].some(x => ASSETS.has(stem + x) && here(stem + x));
const cover = vm.runInNewContext("(" + /const COVER_ART=(\{.*?\});/.exec(read("engine.js"))[1] + ")");
const manifest = new Set(Object.keys(JSON.parse(read("audio-manifest.json")).files)), ambience = /const AMB_BOOK=\{(.*?)\};/.exec(read("engine.js"))[1].match(/\w+(?=:)/g);
const welcome = Object.fromEntries([...read("welcome.html").matchAll(/^\s*\{id:"(\w+)",.*?clip:(null|\{)/gm)].map(m => [m[1], m[2] === "{"]));
const books = w.HALCYON_COURSES.filter(c => c.status === "live" && c.listed !== false && !c.retired);

// what a book is missing: { feature: "all" | [chapters or people] }, with a feature it has in full left out
function missing(c) {
  c.scripts.filter(s => /^(meta|cast|review|full\/ch\d+)\.js$/.test(s)).forEach(s => run(c.root + s));
  if (c.intros && here(c.root + c.intros)) run(c.root + c.intros);
  w.HALCYON_RECAPS = undefined; if (c.recaps && here(c.root + c.recaps)) run(c.root + c.recaps);
  const R = w.HALCYON_RECAPS, D = w.HALCYON_DATA[c.id], full = [...D.full].sort((a, b) => a.num - b.num), I = (w.HALCYON_INTROS || {})[c.id] || {}, src = {};
  c.scripts.forEach(s => { const m = /^full\/ch(\d+)\.js$/.exec(s); if (m) src[+m[1]] = read(c.root + s) });
  const book = here(c.root + "audio/audiobook.json") ? JSON.parse(read(c.root + "audio/audiobook.json")).full || {} : {};
  const by = ok => { const L = full.filter(x => !ok(x)).map(x => x.num); return L.length === full.length ? "all" : L };
  const recap = (x, pid) => { try { const r = R.recap(x.num, pid, { picks: {}, flags: {} }, {}, {}); return !!r && !!r.here && r.short.length + r.full.length > 0 } catch { return false } };
  const cast = D.cast || [], faces = cast.filter(p => !pic(`${c.root}cast/${p.id}`)).map(p => p.id), art = cover[c.id] && cover[c.id](1);
  const badges = c.badges && here(c.badges) ? (run(c.badges), w.HALCYON_BADGES[c.id].items || []) : [], own = Array.from({ length: c.planned || full.length }, (_, i) => i + 1).filter(n => !badges.some(b => !b.pending && b.line && b.rule && b.rule.type === "chapter" && b.rule.ch === n));
  const mute = cast.filter(p => !(p.intro && manifest.has(`${c.root}cast/voice/${p.id}.mp3`))).map(p => p.id);
  const load = (file, global) => { if (!file) return null; const p = here(c.root + file) ? c.root + file : file; if (!here(p)) return null; run(p); return (w[global] || {})[c.id] }, some = x => !!x && Object.keys(x).length > 0;
  const out = {
    intros: by(x => { const i = I[x.num]; return !!i && (i.prev || []).filter(Boolean).length + (i.who || []).length > 0 }),
    recaps: R && R.ch ? by(x => ["open", ...(x.lesson ? ["lesson"] : []), ...x.scenes.map((_, i) => "s" + i), "end"].every(pid => recap(x, pid))) : "all",
    portraits: faces.length === cast.length ? "all" : faces, // no cast list at all counts as none
    cover: art && here(art) ? [] : "all",
    banners: by(x => pic(`${c.root}art/full-ch${String(x.num).padStart(2, "0")}`)),
    scenes: ((L) => L.length === full.length && L.every(x => typeof x === "number") ? "all" : L)(full.flatMap(x => { const no = x.scenes.filter(s => !pic(`${c.root}art/scenes/${s.id}`)).map(s => s.id); return no.length === x.scenes.length ? [x.num] : no })),
    diagrams: by(x => /figs\/dia-|\bdia-[a-z0-9-]+/.test(src[x.num])),
    audio: by(x => !!book[x.num] && !!book[x.num].story && !!book[x.num].study),
    review: ((w.HALCYON_REVIEW || {})[c.id] || { sections: [] }).sections.length ? [] : "all",
    labs: some(load(c.labs, "HALCYON_LABS")) ? [] : "all",
    guide: some(load(c.guide, "HALCYON_GUIDE")) ? [] : "all",
    voices: mute.length === cast.length ? "all" : mute,
    badges: own.length === (c.planned || full.length) ? "all" : own,
    ambience: ambience.includes(c.id) ? [] : "all",
    welcome: welcome[c.id] ? [] : "all",
  };
  return Object.fromEntries(FEATURES.filter(f => out[f].length).map(f => [f, out[f]]));
}
const say = v => v === undefined ? "none" : v === "all" ? "all" : v.join(", ");
const GOT = Object.fromEntries(books.map(c => [c.id, missing(c)]));

if (!process.env.NODE_TEST_CONTEXT) { console.table(Object.fromEntries(books.map(c => [c.full_title || c.title, Object.fromEntries(FEATURES.map(f => [f, GOT[c.id][f] ? (GOT[c.id][f] === "all" ? "MISSING" : GOT[c.id][f].length > 6 ? `missing ${GOT[c.id][f].length}` : "missing " + say(GOT[c.id][f])) : "yes"]))]))) }

test("the shelf was read", () => { assert.ok(books.length >= 5, books.length + " books"); books.forEach(c => assert.ok(w.HALCYON_DATA[c.id].full.length > 0, c.id + " has chapters")) });
for (const c of books) test(`${c.full_title || c.title} (${c.id}): every reader feature, or a gap that's written down`, () => {
  const want = GAPS[c.id] || {}, bad = [];
  for (const f of FEATURES) { const a = say(GOT[c.id][f]), b = say(want[f]); if (a !== b) bad.push(`${f}: missing now: ${a}. GAPS says: ${b}. ${GOT[c.id][f] === undefined || (Array.isArray(GOT[c.id][f]) && (want[f] === "all" || (want[f] || []).length > GOT[c.id][f].length)) ? "Filled, so take it out of GAPS." : "Lost or never made: make it, or write it in GAPS."}`) }
  assert.equal(bad.join("\n"), "");
});
test("GAPS names only books on the shelf and known features", () => { for (const [id, g] of Object.entries(GAPS)) { assert.ok(books.some(c => c.id === id), id); Object.keys(g).forEach(f => assert.ok(FEATURES.includes(f), `${id} ${f}`)) } });
