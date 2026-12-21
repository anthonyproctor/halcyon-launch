// Story sound effects (tools/sfx.py): the <!--sfx:NAME--> marker paragraph in a chapter is never spoken or shown, the effect lands in a
// pause with no speech over it in the rendered timings and is in the Audiobook mp3 there, and engine.js narFx plays it once.
// run: node --test tests/sfx.test.mjs   (the pages.mjs test needs node only; the audio test needs ffmpeg and the rendered ch1 of CID)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'sfx-'));
// 2026-12-20: on ASEP ch1, not pilot. Pilot ch1 is the new Payload chapter and its cast has no voices yet, so tools/pages.mjs
// refuses it (no fallback), and its old audio is gone. ASEP ch1 has effects, a full cast and rendered audio.
const CID = 'asep';
const CH = `courses/${CID}/full/ch01.js`;
const MARK = /`<!--sfx:[a-z0-9-]+-->`,\s*/g;
const src = fs.readFileSync(path.join(ROOT, CH), 'utf8');
const placed = [...src.matchAll(/<!--sfx:([a-z0-9-]+)-->/g)].map(m => m[1]);

test(`${CID} ch1 places 5 to 10 effects, each one a file in audio/sfx`, () => {
  assert.ok(placed.length >= 5 && placed.length <= 10, `${placed.length} placed`);
  for (const n of placed) assert.ok(fs.existsSync(path.join(ROOT, 'audio/sfx', n + '.mp3')), `audio/sfx/${n}.mp3`);
});

// the repo as symlinks, with only that ch1 replaced by a copy without the markers
function unmarkedRepo() {
  const d = tmp();
  const link = (from, to, keep) => { fs.mkdirSync(to, {recursive: true}); for (const f of fs.readdirSync(from)) if (f !== keep) fs.symlinkSync(path.join(from, f), path.join(to, f)); };
  link(ROOT, d, 'courses'); link(path.join(ROOT, 'courses'), path.join(d, 'courses'), CID);
  link(path.join(ROOT, 'courses', CID), path.join(d, 'courses', CID), 'full'); link(path.join(ROOT, 'courses', CID, 'full'), path.join(d, 'courses', CID, 'full'), 'ch01.js');
  fs.writeFileSync(path.join(d, CH), src.replace(MARK, ''));
  return d;
}
const spec = (cwd, story) => { const o = path.join(tmp(), 'p.json'); execFileSync('node', [path.join(ROOT, 'tools/pages.mjs'), 'full', '1', o, '--course', CID, ...(story ? ['--story'] : [])], {cwd, stdio: ['ignore', 'ignore', 'ignore']}); return JSON.parse(fs.readFileSync(o, 'utf8')).pages; };

test('pages.mjs: a marker is never spoken; it only puts its effect on the pause before it', () => {
  const plain = unmarkedRepo();
  for (const story of [true, false]) {
    const a = spec(plain, story), b = spec(ROOT, story);
    assert.deepEqual(Object.keys(b), Object.keys(a));
    let fx = [];
    for (const pid of Object.keys(b)) {
      for (const s of b[pid]) if ('t' in s) assert.doesNotMatch(s.t, /sfx|<!--/, `${pid}: no marker text is spoken`);
      // with the effects taken off the pauses, the page is the spec of the chapter with no markers: nothing added, dropped or moved
      assert.deepEqual(b[pid].map(({sfx, ...s}) => s), a[pid], `${pid}: same segments as without the markers`);
      fx.push(...b[pid].filter(s => s.sfx).map(s => { assert.ok('pause' in s); return s.sfx }));
    }
    if (story) assert.deepEqual(fx, placed, 'the Story edition carries every effect once, in order');
  }
});

test('engine.js paras(): a marker paragraph is not shown', () => {
  const e = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8').split('\n');
  const mark = e.find(l => l.startsWith('const SCENE_MARK=')), fn = e.find(l => l.startsWith('function paras('));
  const paras = new Function('propHTML', `${mark}\n${fn}\nreturn paras;`)(p => '<PROP>');
  assert.equal(paras(['One.', '<!--sfx:phone-chime-->', ' <!--sfx:engine-start--> ', 'Two.']), '<div class="story"><p>One.</p><p>Two.</p></div>');
});

// rendered audio: courses/<CID>/audio/pages/f1s and f1 timings, and the mastered Story edition
const T = ed => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, `courses/${CID}/audio/pages/${ed}/timings.json`), 'utf8')) } catch (e) { return null } };
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
const LEN = Object.fromEntries([...new Set(placed)].map(n => [n, dur(path.join(ROOT, 'audio/sfx', n + '.mp3'))]));

test('rendered timings: every effect sits in a pause, clear of the words on both sides', {skip: !T('f1s') && `${CID} ch1 not rendered`}, () => {
  for (const ed of ['f1s', 'f1']) {
    const J = T(ed); let n = 0;
    for (const [pid, e] of Object.entries(J)) for (const [name, at] of e.fx || []) {
      n++; const end = at + LEN[name];
      const before = e.w.filter(w => w[1] < at).pop(), after = e.w.find(w => w[1] >= at);
      assert.ok(!before || before[2] <= at - 0.15, `${ed} ${pid} ${name} at ${at}: the word before ends at ${before && before[2]}`);
      assert.ok(!after || after[1] >= end + 0.15, `${ed} ${pid} ${name} ends ${end.toFixed(2)}: the next word starts at ${after && after[1]}`);
      assert.ok(e.w.every(w => w[2] <= at || w[1] >= end), `${ed} ${pid} ${name}: no word inside the effect`);
    }
    if (ed === 'f1s') assert.equal(n, placed.length, 'Story edition: every placed effect has a time');
  }
});

test('Story edition mp3: the effect is in the Audiobook at its time, and the follow-along clock still matches', {skip: !T('f1s') && `${CID} ch1 not rendered`}, () => {
  const mp3 = path.join(ROOT, `courses/${CID}/audio/story/full-ch01.mp3`), ep = JSON.parse(fs.readFileSync(path.join(ROOT, `courses/${CID}/audio/episodes/ch01-story.json`), 'utf8'));
  assert.ok(Math.abs(ep.dur - dur(mp3)) <= 0.35, 'episode index matches the mp3 length');
  const rms = (s, d) => { const b = execFileSync('ffmpeg', ['-loglevel', 'error', '-ss', String(s), '-t', String(d), '-i', mp3, '-f', 's16le', '-ac', '1', '-ar', '16000', '-']);
    const a = new Int16Array(b.buffer, b.byteOffset, b.length >> 1); let q = 0; for (const x of a) q += x * x; return Math.sqrt(q / Math.max(1, a.length)) / 32768 };
  for (const [name, at] of T('f1s').story.fx) {
    const t = ep.sting + at, inFx = rms(t + 0.05, Math.min(0.4, LEN[name] - 0.1)), quiet = rms(t - 0.3, 0.2);
    assert.ok(inFx > 0.004 && inFx > quiet * 4, `${name} at ${t.toFixed(2)} s: ${inFx.toFixed(4)} RMS in the effect vs ${quiet.toFixed(4)} in the pause before`);
  }
});

// engine.js narFx, run on its own with a stand in player
test('engine.js narFx: plays each effect once as the narration crosses it, never on a seek past it', () => {
  const e = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8');
  const i = e.indexOf('function narFx('), j = e.indexOf('\nNAR.audio.addEventListener("timeupdate"', i);
  assert.ok(i > 0 && j > i, 'engine.js has narFx');
  const played = [], audio = {currentTime: 0, paused: false};
  const NAR = {audio, key: 'f1', page: 'open', rate: 1.25, fxT: null, fxN: 0, timings: {f1: {open: {d: 30, w: [], fx: [['phone-buzz', 10.5]]}}},
    fx: {set src(v) { this._s = v }, get src() { return this._s }, playbackRate: 1, play() { played.push([this._s, this.playbackRate]); return Promise.resolve() }}};
  const narFx = new Function('NAR', 'AU', e.slice(i, j) + '\nreturn narFx;')(NAR, p => 'R2/' + p);
  const at = t => { audio.currentTime = t; narFx() };
  for (let t = 9; t < 12; t += 0.25) at(t);  // timeupdate about 4 times a second
  for (let t = 11; t < 12; t += 0.016) at(t); // and the highlight's frames
  assert.deepEqual(played, [['R2/audio/sfx/phone-buzz.mp3', 1.25]], 'played once, at the reading speed');
  NAR.fxT = null; at(5); at(5.25); NAR.fxT = null; at(11); at(11.25); // a seek back before it, then a seek past it
  assert.equal(played.length, 1, 'a seek past the effect does not play it');
  at(9); for (let t = 9; t < 11; t += 0.25) at(t);
  assert.equal(played.length, 2, 'reading through it again plays it again');
  audio.paused = true; NAR.fxT = null; at(10); at(11); assert.equal(played.length, 2, 'paused: nothing');
  audio.paused = false; NAR.page = 'end'; NAR.fxT = null; at(9); at(12); assert.equal(played.length, 2, 'a page with no effects: nothing');
});
