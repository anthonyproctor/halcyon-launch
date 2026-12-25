// Turns a chapter's two half lesson on or off: writes (or removes) the one line lesson.split in courses/<id>/full/chNN.js.
// usage: node tools/lesson_split.mjs <course> <chapter|chapters, 1,4-6> --on|--off      node tools/lesson_split.mjs --list
// Where each lesson splits is planned in tools/lesson_splits.json; order.js lessonSplit reads the field. A chapter that isn't in the plan stays whole.
// The line is the gate: while it's missing, the app and the narration builder treat the lesson as one page. So a chapter that is already recorded gets its line
// right before its audio is rebuilt, and both ship together (tests/lesson_split.test.mjs fails on a split chapter whose timings still have one lesson page).
import fs from 'fs';
const A = process.argv.slice(2), PLAN = JSON.parse(fs.readFileSync(new URL('./lesson_splits.json', import.meta.url), 'utf8')), root = new URL('../', import.meta.url);
const W = {}; new Function('window', fs.readFileSync(new URL('order.js', root), 'utf8'))(W);
const file = (c, n) => new URL(`courses/${c}/full/ch${String(n).padStart(2, '0')}.js`, root);
const load = (c, src) => { const w = {}; new Function('window', src)(w); return w.HALCYON_DATA[c].full[0] };
const LINE = /\n *split: *\{[^{}\n]*\}, \/\/ two halves[^\n]*/;
if (A.includes('--list')) { for (const c in PLAN) for (let n = 1; n <= 12; n++) { const ch = load(c, fs.readFileSync(file(c, n), 'utf8')); console.log(`${c} ${n}: ${PLAN[c][n] ? JSON.stringify(PLAN[c][n]) : 'stays whole'}${ch.lesson.split ? '  ON' : ''}`) } process.exit(0) }
const [c, list] = A, on = A.includes('--on'); if (!PLAN[c] || !list || on === A.includes('--off')) { console.error('usage: node tools/lesson_split.mjs <course> <chapters> --on|--off | --list'); process.exit(2) }
for (const n of list.split(',').flatMap(x => { const [a, b] = x.split('-').map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i) })) {
  const f = file(c, n), src = fs.readFileSync(f, 'utf8'), p = PLAN[c][n]; let out = src.replace(LINE, '');
  if (on) { if (!p) { console.log(`${c} ${n}: stays whole (not in the plan)`); continue }
    const at = out.search(/\n {2}lesson: ?\{/); if (at < 0) throw new Error(`${c} ${n}: no "lesson: {" line`); const e = out.indexOf('{', at) + 1;
    const js = `{ before: "${p.before}", ${p.one ? `one: [${p.one}], ` : ''}${p.two ? `two: [${p.two}]` : `at: ${p.at}`} }`;
    out = `${out.slice(0, e)}\n    split: ${js}, // two halves with story between (order.js lessonSplit)${out[e] === '\n' ? '' : '\n   '}${out.slice(e)}`;
    if (!W.HalcyonOrder.lessonSplit(load(c, out))) throw new Error(`${c} ${n}: the planned split doesn't fit this chapter, nothing written`) }
  if (out !== src) { fs.writeFileSync(f, out) } console.log(`${c} ${n}: ${on ? 'two halves' : 'whole'}`);
}
