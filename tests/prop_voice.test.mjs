// A doc, email, text or chat read in its writer's voice (data-who on the prop, 2026-12-03): tools/voices.mjs splits it into a header in
// the paragraph's voice and a body in the writer's, tools/pages.mjs refuses a writer with no voice in tools/gemini_voices.json, and
// engine.js tags the body so "Show who's speaking" can name the writer. A prop without data-who reads exactly as before.
// run: node --test tests/prop_voice.test.mjs   (reads files only: no audio, no Gemini)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync, spawnSync} from 'child_process';
import {fileURLToPath} from 'url';
import {segments} from '../tools/voices.mjs';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'propvoice-'));
const TEXT = 'Jordan, this is Walt.<br>Call me when you\'re ready.';

test('voices.mjs: a text with data-who is a narrator header, then the body in the writer\'s voice with a cue', () => {
  const segs = segments(`<prop type="text" from="Walt Herrera" time="4:41 PM" data-who="Walt">${TEXT}</prop>`, 'narrator');
  assert.deepEqual(segs, [
    {v: 'narrator', t: 'A text from Walt Herrera.'},
    {v: 'Walt', t: 'Jordan, this is Walt. Call me when you\'re ready.', tone: 'Saying their own text out loud, natural, conversational.'},
  ]);
});

test('voices.mjs: a writer-voiced prop with narrated text between its said spans keeps that text in the paragraph\'s voice', () => {
  const segs = segments(`<prop type="doc" title="A logbook page" data-who="Danny"><span class="said" data-who="Danny">Landing three, out of spite.</span><br>Below that, a cartoon of a rabbit. <span class="said" data-who="Danny">Walt gave it a 2.</span></prop>`, 'narrator');
  assert.deepEqual(segs.map(s => s.v), ['narrator', 'Danny', 'narrator', 'Danny']);
  assert.match(segs[2].t, /a cartoon of a rabbit/);
  const all = segments(`<prop type="doc" title="A logbook page" data-who="Danny"><span class="said" data-who="Danny">Landing three.</span></prop>`, 'narrator');
  assert.deepEqual(all.map(s => s.v), ['narrator', 'Danny'], 'all said spans: one line in the writer\'s voice, as before');
});

test('voices.mjs: a prop without data-who stays in the paragraph\'s voice, one segment, as before', () => {
  assert.deepEqual(segments(`<prop type="text" from="Walt Herrera" time="4:41 PM">${TEXT}</prop>`, 'narrator'),
    [{v: 'narrator', t: 'A text from Walt Herrera. Jordan, this is Walt. Call me when you\'re ready.'}]);
  assert.deepEqual(segments(`<prop type="doc" title="A will">Learn to fly it.</prop>`, 'system'), [{v: 'system', t: 'A will. Learn to fly it.'}]);
});

test('voices.mjs: doc, chat and email headers and cues; data-tone wins; say with data-who is the writer\'s whole', () => {
  assert.deepEqual(segments('<prop type="doc" title="Last will, article six" data-who="Danny">To my sister Jordan.</prop>', 'narrator'), [
    {v: 'narrator', t: 'Last will, article six.'}, {v: 'Danny', t: 'To my sister Jordan.', tone: 'Reading their own words aloud, measured, unhurried.'}]);
  assert.deepEqual(segments('<prop type="chat" from="Russ Kim" time="8:14 PM" data-who="Russ" data-tone="Upbeat, quick.">welcome jordan</prop>', 'narrator'), [
    {v: 'narrator', t: 'A message from Russ Kim.'}, {v: 'Russ', t: 'welcome jordan', tone: 'Upbeat, quick.'}]);
  assert.deepEqual(segments('<prop type="email" from="Abby Strand" subject="Thursday" data-who="Abby">See you at 7.</prop>', 'narrator'), [
    {v: 'narrator', t: 'An email from Abby Strand. Subject: Thursday.'}, {v: 'Abby', t: 'See you at 7.', tone: 'Reading their own email aloud, plain, unhurried.'}]);
  assert.deepEqual(segments('<prop type="doc" title="Card" say="My minimums, the new card." data-who="Jordan">x</prop>', 'narrator'), [
    {v: 'Jordan', t: 'My minimums, the new card.', tone: 'Reading their own words aloud, measured, unhurried.'}]);
  // story text around the prop keeps the paragraph's voice
  assert.deepEqual(segments('She read it twice. <prop type="text" from="Walt Herrera" data-who="Walt">ok</prop> Then she called.', 'narrator').map(s => [s.v, s.t]),
    [['narrator', 'She read it twice. A text from Walt Herrera.'], ['Walt', 'ok'], ['narrator', 'Then she called.']]);
});

// pilot ch1 with every prop's data-who taken off, then edit() applied, run through pages.mjs in a symlinked copy of the repo
// (read from the working file, not git: the test runs in an export with no .git, and HEAD's ch1 now carries data-who itself)
// 2026-12-20: pilot ch1 is now the Payload chapter, which has no Walt text or Russ chat, so the test puts those two props at the
// top of its opening itself (Walt and Russ still have voices in tools/gemini_voices.json; the Payload cast doesn't yet).
const FIX = '`<prop type="text" from="Walt Herrera" time="4:41 PM">Jordan, this is Walt Herrera. Call me when you\'re ready.</prop>`, `<prop type="chat" from="Russ Kim" time="8:14 PM">welcome jordan</prop>`, ';
function pilotCopy(edit) {
  const d = tmp(), src = fs.readFileSync(path.join(ROOT, 'courses/pilot/full/ch01.js'), 'utf8').replace(/(<prop\b[^>]*?) data-who="[^"]*"/g, '$1').replace(/opening: \[\s*/, m => m + FIX);
  const link = (from, to, keep) => { for (const f of fs.readdirSync(from)) if (f !== keep && !fs.existsSync(path.join(to, f))) fs.symlinkSync(path.join(from, f), path.join(to, f)); };
  fs.mkdirSync(path.join(d, 'courses/pilot/full'), {recursive: true});
  fs.writeFileSync(path.join(d, 'courses/pilot/full/ch01.js'), edit(src));
  link(ROOT, d, 'courses'); link(path.join(ROOT, 'courses'), path.join(d, 'courses'), 'pilot');
  link(path.join(ROOT, 'courses/pilot'), path.join(d, 'courses/pilot'), 'full'); link(path.join(ROOT, 'courses/pilot/full'), path.join(d, 'courses/pilot/full'), 'ch01.js');
  return d;
}
const TAG = '<prop type="text" from="Walt Herrera" time="4:41 PM">';
const pages = (cwd, story) => { const o = path.join(tmp(), 'p.json');
  const r = spawnSync('node', [path.join(ROOT, 'tools/pages.mjs'), 'full', '1', o, '--course', 'pilot', ...(story ? ['--story'] : [])], {cwd, env: {...process.env, VARIANT_RUNS: '0'}});
  return {code: r.status, err: r.stderr.toString(), spec: r.status === 0 ? JSON.parse(fs.readFileSync(o, 'utf8')) : null}; };

test('pages.mjs: a prop with data-who goes to that character, one without stays on the narrator', () => {
  const d = pilotCopy(s => { assert.ok(s.includes(TAG), 'pilot ch1 has Walt\'s text'); return s.replace(TAG, TAG.replace('>', ' data-who="Walt">')); });
  for (const story of [false, true]) {
    const {code, err, spec} = pages(d, story); assert.equal(code, 0, err);
    const all = Object.values(spec.pages).flat().filter(s => 't' in s);
    const head = all.findIndex(s => s.t === 'A text from Walt Herrera.');
    assert.ok(head >= 0, 'the header is its own segment');
    assert.equal(all[head].v, 'narrator', 'the header stays in the narrator\'s voice');
    assert.equal(all[head + 1].v, 'Walt', 'the body is Walt\'s');
    assert.match(all[head + 1].t, /^Jordan, this is Walt Herrera/);
    assert.ok(all[head + 1].tone, 'the body carries a delivery cue');
    // Russ's chat has no data-who: header and body in one narrator segment, as before
    const russ = all.find(s => s.t.startsWith('A message from Russ Kim.'));
    assert.ok(russ && russ.v === 'narrator' && /welcome jordan/i.test(russ.t), 'a prop without data-who is untouched');
  }
});

test('pages.mjs: a prop voiced by someone with no voice for the course fails loudly', () => {
  const d = pilotCopy(s => s.replace(TAG, TAG.replace('>', ' data-who="Nobody Cast">')));
  const {code, err} = pages(d, false);
  assert.equal(code, 2);
  assert.match(err, /pilot ch1: a prop is voiced by Nobody Cast, with no voice .* courses\.pilot/);
  assert.match(err, /No fallback/);
});

test('engine.js propHTML: a voiced prop\'s body carries data-who; the header and an unvoiced prop are unchanged', () => {
  const src = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8');
  const esc = src.split('\n').find(l => l.startsWith('const esc='));
  const a = src.indexOf('const PSAY_MON='), b = src.indexOf('/* figure charts for exam items');
  assert.ok(esc && a > 0 && b > a);
  const propHTML = new Function('window', 'document', 'figChart', `${esc}\n${src.slice(a, b)}\nreturn propHTML;`)({}, null, () => null);
  const plain = propHTML(`${TAG}Call me.</prop>`), voiced = propHTML(`${TAG.replace('>', ' data-who="Walt">')}Call me.</prop>`);
  assert.equal(voiced, plain.replace('class="bubble"', 'class="bubble" data-who="Walt"'));
  assert.match(plain, /data-say="A text from Walt Herrera\."/, 'the same spoken header the narration says');
  assert.ok(!/data-who/.test(plain));
  assert.match(propHTML('<prop type="doc" title="A will" data-who="Danny">Fly it.</prop>'), /<div class="pb" data-who="Danny">Fly it\.<\/div>/);
  assert.ok(!/data-who/.test(propHTML('<prop type="img" src="x.webp" title="Fig" data-who="Danny"></prop>')), 'pictures never speak as a person');
});

test('voices.mjs: by= and data-who are one name; by alone reads exactly as it did', () => {
  assert.deepEqual(segments('<prop type="doc" title="Log" say="My log." by="Vern">x</prop>', 'narrator'), [{v: 'Vern', t: 'My log.'}]);
  assert.deepEqual(segments('<prop type="text" from="Walt Herrera" by="Walt">ok</prop>', 'narrator'),
    segments('<prop type="text" from="Walt Herrera" data-who="Walt">ok</prop>', 'narrator'));
});

test('voices.mjs: an all-caps text or chat is spoken in ordinary case with its apostrophes back', () => {
  const t = s => segments(s, 'narrator').map(x => x.t);
  assert.deepEqual(t('<prop type="text" from="Dad" data-who="Frank">FIRST DAY. PROUD OF YOU. REMEMBER YOU DONT CLIMB A POLE YOU HAVENT GROUNDED.</prop>'),
    ['A text from Dad.', "First day. Proud of you. Remember you don't climb a pole you haven't grounded."]);
  assert.deepEqual(t('<prop type="chat" from="Dad">GOOD. NOW GO HOME, IM PROUD.</prop>'), ["A message from Dad. Good. Now go home, I'm proud."]);
  assert.deepEqual(t('<prop type="text" from="Walt Herrera">OK see you at 5. NOTAM is up.</prop>'), ['A text from Walt Herrera. OK see you at 5. NOTAM is up.'], 'ordinary case: untouched');
  assert.deepEqual(t('<prop type="doc" title="Card">SHOUTING DOC STAYS AS IT WAS.</prop>'), ['Card. SHOUTING DOC STAYS AS IT WAS.'], 'only texts and chats');
});

test('intro_v2.mjs: a first-person recap is read by the hero, a third-person one by the voice given', async () => {
  const {courseIntroSegs} = await import('../tools/intro_v2.mjs');
  const d = tmp(); fs.mkdirSync(path.join(d, 'courses/zz'), {recursive: true});
  fs.writeFileSync(path.join(d, 'courses/zz/intros.js'), 'window.HALCYON_INTROS={zz:{1:{prev:["I\'d never flown."]},2:{prev:["Jordan passed her medical."]}}};');
  const mk = () => { const segs = []; return {segs, say: (v, t) => segs.push({v, t}), pause: s => segs.push({pause: s})}; };
  const cwd = process.cwd(); process.chdir(d);
  try {
    assert.deepEqual([...new Set(courseIntroSegs('zz', 1, false, mk, 'system', 'Jordan').filter(s => s.t).map(s => s.v))], ['Jordan']);
    assert.deepEqual([...new Set(courseIntroSegs('zz', 2, false, mk, 'system', 'Jordan').filter(s => s.t).map(s => s.v))], ['system']);
    assert.deepEqual([...new Set(courseIntroSegs('zz', 1, false, mk, 'system').filter(s => s.t).map(s => s.v))], ['system'], 'no hero: as before');
  } finally { process.chdir(cwd); }
});
