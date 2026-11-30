// AUDIO_V3 readers outside the renderer (docs/NARRATION_GATES.md "AUDIO_V3"): the halcyon_layout tag readers in book_marks.mjs and
// book_text.mjs, the <!--scene--> marker in pages.mjs, engine.js (not shown) and check_course.mjs (not prose).
// run: node --test tests/audio_v3_layout.test.mjs   (needs ffmpeg/ffprobe)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'a3js-'));
const mp3 = (dir, name, tag) => {
  const f = path.join(dir, name);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '1', '-c:a', 'libmp3lame', '-b:a', '64k',
    ...(tag ? ['-id3v2_version', '3', '-metadata', `halcyon_layout=${tag}`] : []), f]);
  return f;
};
// the one line `const layout=...;` of a reader, as a function (it uses execFileSync only)
const layoutOf = file => {
  const src = fs.readFileSync(path.join(ROOT, 'tools', file), 'utf8');
  const line = src.split('\n').find(l => l.startsWith('const layout='));
  assert.ok(line, `${file} has a layout reader`);
  return new Function('execFileSync', line.replace(/;\s*\/\/.*$/, ';') + '\nreturn layout;')(execFileSync);
};

for (const file of ['book_marks.mjs', 'book_text.mjs']) {
  test(`${file}: head and tail from the halcyon_layout tag, null without it`, () => {
    const d = tmp(), layout = layoutOf(file);
    assert.deepEqual(layout(mp3(d, 'v3.mp3', '{"v":3,"head":8.3,"tail":9.1,"sr":44100}')), {v: 3, head: 8.3, tail: 9.1, sr: 44100});
    assert.equal(layout(mp3(d, 'old.mp3', null)), null);
    assert.equal(layout(path.join(d, 'missing.mp3')), null);
  });
  test(`${file}: offsets come from the tag when there is one`, () => {
    const src = fs.readFileSync(path.join(ROOT, 'tools', file), 'utf8');
    assert.match(src, /LAY\?LAY\.head:STING\[0\]/, 'the chapter start is the tag head, else the open sting length');
  });
}

test('engine.js paras(): a <!--scene--> paragraph is not shown', () => {
  const src = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8').split('\n');
  const mark = src.find(l => l.startsWith('const SCENE_MARK=')), fn = src.find(l => l.startsWith('function paras('));
  assert.ok(mark && fn);
  const paras = new Function('propHTML', `${mark}\n${fn}\nreturn paras;`)(p => '<PROP>');
  assert.equal(paras(['One.', '<!--scene-->', ' <!--scene--> ', 'Two.']), '<div class="story"><p>One.</p><p>Two.</p></div>');
  assert.equal(paras(['One.', 'Two.']), '<div class="story"><p>One.</p><p>Two.</p></div>', 'no marker: as before');
});

// a copy of asep ch1 with a marker as its second opening paragraph
function markedCopy() {
  const d = tmp(), src = fs.readFileSync(path.join(ROOT, 'courses/asep/full/ch01.js'), 'utf8');
  const i = src.indexOf('opening: ['); assert.ok(i > 0);
  const j = src.indexOf("`,", i); assert.ok(j > 0, "the first opening paragraph ends with a backtick and a comma");
  fs.mkdirSync(path.join(d, 'courses/asep/full'), {recursive: true});
  fs.writeFileSync(path.join(d, 'courses/asep/full/ch01.js'), src.slice(0, j + 2) + ' `<!--scene-->`,' + src.slice(j + 2));
  return d;
}

test('check_course.mjs: a marker paragraph is not prose (same report as without it)', () => {
  const d = markedCopy(), run = f => execFileSync('node', ['tools/check_course.mjs', 'asep', f], {cwd: ROOT}).toString();
  assert.equal(run(path.join(d, 'courses/asep/full/ch01.js')), run('courses/asep/full/ch01.js'));
});

test('pages.mjs: a marker marks the pause before it as a scene, says nothing, and drops its own pause', () => {
  // the repo as symlinks, with only courses/asep/full/ch01.js replaced by the marked copy
  const d = markedCopy();
  const link = (from, to, keep) => { for (const f of fs.readdirSync(from)) if (f !== keep && !fs.existsSync(path.join(to, f))) fs.symlinkSync(path.join(from, f), path.join(to, f)); };
  link(ROOT, d, 'courses'); link(path.join(ROOT, 'courses'), path.join(d, 'courses'), 'asep');
  link(path.join(ROOT, 'courses/asep'), path.join(d, 'courses/asep'), 'full'); link(path.join(ROOT, 'courses/asep/full'), path.join(d, 'courses/asep/full'), 'ch01.js');
  const spec = cwd => { const o = path.join(tmp(), 'p.json'); execFileSync('node', [path.join(ROOT, 'tools/pages.mjs'), 'full', '1', o, '--course', 'asep', '--story'], {cwd}); return JSON.parse(fs.readFileSync(o, 'utf8')); };
  const a = spec(ROOT).pages.story, b = spec(d).pages.story;
  // the real chapter carries its own markers since 2026-11-30 (4 in Hearth ch1), so the copy has exactly one more
  assert.equal(b.filter(s => s.scene).length, a.filter(s => s.scene).length + 1, 'one more pause marked');
  // the marker says nothing and its own pause is dropped, so against the chapter without it only that one pause differs
  assert.equal(b.length, a.length, 'no segment added: the marker is not spoken and the pause after it is dropped');
  const k = b.findIndex((s, i) => s.scene && !a[i].scene);
  assert.ok('pause' in b[k] && 'pause' in a[k] && b[k].pause === a[k].pause, 'the paragraph pause before the marker is the one marked');
  const {scene, ...plain} = b[k];
  assert.deepEqual([...b.slice(0, k), plain, ...b.slice(k + 1)], a, 'everything else is the same spec');
});
