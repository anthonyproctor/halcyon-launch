// A page that stops: the <!--hold:5.5--> marker (docs/NARRATION_GATES.md "A page that stops"). pages.mjs lays one held pause, engine.js splits the
// scene's page there without adding a step, check_course.mjs accepts it in the right place only, and nothing changes for a chapter without one.
// run: node --test tests/hold.test.mjs   (the browser side is tests/hold.spec.mjs, the audio side tests/test_hold.py)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync, spawnSync} from 'child_process';
import {fileURLToPath} from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'hold-'));
const CH = 'courses/asep/full/ch01.js', SRC = fs.readFileSync(path.join(ROOT, CH), 'utf8');
// the first scene's text: put lines between its first and second paragraphs (after the first one that ends in a period and a backtick)
const at = (() => { const i = SRC.indexOf('text:'); const j = SRC.indexOf('.`,', i); assert.ok(i > 0 && j > i); return j + 3; })();
const marked = (...m) => SRC.slice(0, at) + m.map(x => ` \`${x}\`,`).join('') + SRC.slice(at);
// the repo as symlinks, with only asep ch1 replaced
function repo(src) {
  const d = tmp();
  const link = (from, to, keep) => { fs.mkdirSync(to, {recursive: true}); for (const f of fs.readdirSync(from)) if (f !== keep) fs.symlinkSync(path.join(from, f), path.join(to, f)); };
  link(ROOT, d, 'courses'); link(path.join(ROOT, 'courses'), path.join(d, 'courses'), 'asep');
  link(path.join(ROOT, 'courses/asep'), path.join(d, 'courses/asep'), 'full'); link(path.join(ROOT, 'courses/asep/full'), path.join(d, 'courses/asep/full'), 'ch01.js');
  fs.writeFileSync(path.join(d, CH), src); return d;
}
const run = (d, story) => { const o = path.join(tmp(), 'p.json'); const r = spawnSync('node', [path.join(ROOT, 'tools/pages.mjs'), 'full', '1', o, '--course', 'asep', ...(story ? ['--story'] : [])], {cwd: d, encoding: 'utf8'});
  return {code: r.status, err: r.stderr, pages: r.status === 0 ? JSON.parse(fs.readFileSync(o, 'utf8')).pages : null}; };

for (const story of [false, true]) test(`pages.mjs, ${story ? 'Story' : 'full'} edition: one pause becomes a 5.5 s hold, everything else is the same`, () => {
  const a = run(ROOT, story).pages, b = run(repo(marked('<!--hold:5.5-->')), story).pages;
  assert.deepEqual(Object.keys(b), Object.keys(a));
  let held = 0;
  for (const pid in a) {
    assert.equal(b[pid].length, a[pid].length, `${pid}: nothing spoken, no second pause`);
    b[pid].forEach((s, i) => { if (!s.hold) return assert.deepEqual(s, a[pid][i]); held++;
      assert.deepEqual(s, {pause: 5.5, hold: true}); assert.ok('pause' in a[pid][i]); assert.ok(b[pid][i - 1].t && b[pid][i + 1].t, 'speech on both sides'); });
  }
  assert.ok(held >= 1);
  if (story) assert.equal(held, 1); else assert.equal(b.s0.filter(s => s.hold).length, 1);
});

test('pages.mjs stops on a marker it cannot keep silent', () => {
  for (const m of [['<!--hold-->'], ['<!--hold:5,5-->'], ['<!--hold:0-->'], ['<!--hold:5.5-->', '<!--scene-->'], ['<!--scene-->', '<!--hold:5.5-->'], ['<!--hold:5.5-->', '<!--sfx:phone-chime-->'], ['<!--hold:5.5-->', '<!--hold:5.5-->']]) {
    const r = run(repo(marked(...m)), true); assert.equal(r.code, 2, m.join(' ')); assert.match(r.err, /hold/);
  }
});

test('check_course.mjs: a hold between two paragraphs changes nothing; a bad one is an error', () => {
  const chk = src => { const f = path.join(tmp(), 'ch01.js'); fs.writeFileSync(f, src); return spawnSync('node', ['tools/check_course.mjs', 'asep', f], {cwd: ROOT, encoding: 'utf8'}).stdout; };
  const base = chk(SRC); assert.equal(chk(marked('<!--hold:5.5-->')), base); assert.doesNotMatch(base, /hold/);
  for (const m of [['<!--hold-->'], ['<!--hold:55-->'], ['<!--hold:5.5-->', '<!--scene-->'], ['<!--hold:5.5-->', 'She waited.', '<!--hold:5.5-->']]) assert.match(chk(marked(...m)), /ERROR .*hold/, m.join(' '));
});

test('book_marks.mjs: a hold is never an anchor', () => {
  const m = fs.readFileSync(path.join(ROOT, 'tools/book_marks.mjs'), 'utf8').match(/const MARK=(\/.*?\/),said/);
  assert.ok(new Function(`return ${m[1]}`)().test('<!--hold:5.5-->'));
});

// engine.js pieces, by name, with the page around them faked
const ENG = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8');
const lines = ENG.split('\n'), line = s => { const l = lines.find(x => x.startsWith(s)); assert.ok(l, s); return l; };
const block = s => { const i = lines.findIndex(x => x.startsWith(s)); let j = i + 1; while (lines[j] !== '}') j++; return lines.slice(i, j + 1).join('\n'); };
const scene = env => new Function('env', `const {TRACK,story}=env,STORY=()=>story,CH={num:8},TASKNAMES={},esc=String,optHTML=String,sceneArt=()=>'<ART>',artIn=(id,t)=>t,allStates=()=>({}),globalFlags=()=>({}),propHTML=()=>'<PROP>',order=(id,n)=>[...Array(n).keys()],LEADS=()=>({0:['L'],3:['L']}),MENTOR=()=>'M',MENTOR_FULL=()=>'M',videoCard=()=>'';
${line('const SCENE_MARK=')}\n${line('function paras(')}\n${line('function holdAt(')}\n${line('function holdSplit(')}\n${block('function sceneHTML(')}\nreturn sceneHTML;`)(env);
const SC = text => ({id: 'f8s1', title: 'T', q: 'Q?', text: () => text, opts: [{t: 'a', s: 3, best: true, after: 'x', why: 'y'}, {t: 'b', s: 0, after: 'x', why: 'y'}]});

for (const story of [false, true]) test(`engine.js, ${story ? 'Story' : 'full'} edition: the line before the hold ends its side, the next line opens the other, with no words between`, () => {
  const h = scene({TRACK: 'full', story})(SC(['One.', 'Two.', '<!--hold:5.5-->', 'Three.', 'Four.']), 0, 1, undefined, {});
  const m = h.match(/^<div class="holda" data-hold="f8s1">(.*)<\/div>(<button.*?<\/button>)<div class="holdb" tabindex="-1">(.*)<\/div>$/);
  assert.ok(m, h); assert.ok(m[1].endsWith('<p>One.</p><p>Two.</p></div>'));
  assert.equal(m[2].replace(/<[^>]*>/g, ''), '', 'nothing written on the control'); assert.match(m[2], /aria-label="Continue"/);
  assert.ok(m[3].startsWith('<div class="story"><p>Three.</p><p>Four.</p><p><b class="dq">Q?</b></p></div><div class="choices"'));
  assert.doesNotMatch(m[3], /<h\d|kicker/);
});

test('engine.js: a decision already made, and a marker with nothing to split, show a gap', () => {
  const f = scene({TRACK: 'full', story: true}), gap = '<div class="holdgap" aria-hidden="true"></div>';
  const h = f(SC(['One.', '<!--hold:5.5-->', 'Two.']), 0, 1, 0, {}); assert.ok(h.includes(`<p>One.</p>${gap}<p>Two.</p>`)); assert.ok(!h.includes('holda'));
  assert.ok(!f(SC(['One.', '<!--hold:5.5-->']), 0, 1, undefined, {}).includes('holda'));
});

test('engine.js: a scene without a hold is the markup it always was', () => {
  const h = scene({TRACK: 'full', story: true})(SC(['One.', '<!--scene-->', 'Two.']), 0, 1, undefined, {});
  assert.equal(h, '<ART><div class="kicker">Chapter 8 · What do you do?</div><h2>T</h2><div class="story"><p>One.</p><p>Two.</p><p><b class="dq">Q?</b></p></div><div class="choices" role="group" aria-label="Choices"><button class="choice " data-j="0" type="button"><span class="k">A</span><span>a</span></button><button class="choice " data-j="1" type="button"><span class="k">B</span><span>b</span></button></div>');
});

// ---- a story page between decisions (chapter.between, 2026-12-25): the real shape of Caution Three's last chapter. The file may still say finish, with a last line that copies it into
// the outcomes: this reads it either way
const R12 = path.join(ROOT, 'courses/rally/full/ch12.js'), has12 = fs.existsSync(R12);
function rally12() { const d = tmp(); let src = fs.readFileSync(R12, 'utf8'); if (/^  finish: \{/m.test(src)) src = src.replace(/^\(c=>\{const o=c\.scenes\.find\(x=>x\.id===c\.finish\.after\).*$/m, '') + '\n(c=>{c.between=[c.finish];delete c.finish})(window.HALCYON_DATA.rally.full.find(c=>c.num===12));';
  for (const f of ['order.js', 'figs.js', 'qtypes.js']) fs.copyFileSync(path.join(ROOT, f), path.join(d, f)); fs.symlinkSync(path.join(ROOT, 'tools'), path.join(d, 'tools')); fs.mkdirSync(path.join(d, 'courses/rally/full'), {recursive: true});
  for (const f of fs.readdirSync(path.join(ROOT, 'courses/rally'))) if (/\.js$/.test(f)) fs.copyFileSync(path.join(ROOT, 'courses/rally', f), path.join(d, 'courses/rally', f)); for (const f of fs.readdirSync(path.join(ROOT, 'courses/rally/full'))) fs.copyFileSync(path.join(ROOT, 'courses/rally/full', f), path.join(d, 'courses/rally/full', f));
  fs.writeFileSync(path.join(d, 'courses/rally/full/ch12.js'), src); const cs = fs.readFileSync(path.join(ROOT, 'courses.js'), 'utf8'); fs.writeFileSync(path.join(d, 'courses.js'), /id:"rally"/.test(cs) ? cs : cs + '\n' + fs.readFileSync(path.join(ROOT, 'courses/rally/entry.js'), 'utf8')); return {d, src}; }
const segs12 = (d, story) => { const o = path.join(tmp(), 'p.json'), r = spawnSync('node', [path.join(ROOT, 'tools/pages.mjs'), 'full', '12', o, '--course', 'rally', '--draft', ...(story ? ['--story'] : [])], {cwd: d, encoding: 'utf8', env: {...process.env, VARIANT_RUNS: '50'}}); assert.equal(r.status, 0, r.stderr); return JSON.parse(fs.readFileSync(o, 'utf8')); };
for (const story of [false, true]) test(`between, ${story ? 'Story' : 'full'} edition: "Front door." Three seconds of nothing, "I opened it."`, {skip: !has12 && "the chapter isn't here"}, () => {
  const {d, src} = rally12(), J = segs12(d, story), b = J.plan.find(p => /^b\d/.test(p)); if (!story) assert.ok(b && J.plan.includes(b)); const L = story ? J.pages.story : J.pages[b];
  const i = L.findIndex((s, k) => s.t === 'I opened it.' && L[k - 1].hold); assert.ok(i > 2); assert.deepEqual(L[i - 1], {pause: 3, hold: true}); const f = L[i - 2].t === 'I said.' ? i - 3 : i - 2; assert.match(L[f].t, /^Front door[,.]$/); assert.equal(L[f].v, 'Noa'); /* "I said." went on 12/30 */ assert.ok(!('pause' in L[i + 1]) || !L[i + 1].hold);
  // every marker on the page is laid: holds, scene breaks and effects, and none of them is ever spoken
  const w = {}; new Function('window', src)(w); const T = w.HALCYON_DATA.rally.full.find(c => c.num === 12).between[0].text, n = re => T.filter(p => re.test(p)).length, all = Object.values(J.pages).flat(); if (!story) { assert.equal(L.filter(s => s.hold).length, n(/<!--hold/)); assert.equal(L.filter(s => s.scene).length, n(/<!--scene-->/)); assert.equal(L.filter(s => s.sfx).length, n(/<!--sfx/)) } else assert.ok(L.filter(s => s.hold).length >= n(/<!--hold/)); assert.ok(all.every(s => !/<!--/.test(s.t || '')));
});
test('between: an effect rides the pause before it, and check_course takes a hold there and still names a bad one', {skip: !has12 && "the chapter isn't here"}, () => {
  const {d, src} = rally12(), f = path.join(d, 'courses/rally/full/ch12.js'), errs = () => spawnSync('node', ['tools/check_course.mjs', 'rally', 'courses/rally/full/ch12.js'], {cwd: d, encoding: 'utf8'}).stdout.split('\n').filter(l => /hold|between/.test(l)); assert.deepEqual(errs(), []);
  const put = js => fs.writeFileSync(f, src + `\n(b=>{b.text=${js}})(window.HALCYON_DATA.rally.full.find(c=>c.num===12).between[0]);`); put('["One.","<!--sfx:radio-squelch-->","Two."]'); const L = segs12(d).pages.b10 || Object.entries(segs12(d).pages).find(([k]) => /^b\d/.test(k))[1]; assert.deepEqual(L[1], {pause: .5, sfx: 'radio-squelch'}); assert.equal(L.length, 4);
  put('["One.","<!--hold:3-->","<!--scene-->","Two."]'); assert.match(errs().join('\n'), /no other marker beside it/); put('["<!--hold:3-->","Two."]'); assert.match(errs().join('\n'), /between two paragraphs/);
});
