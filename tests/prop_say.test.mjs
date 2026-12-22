// A prop whose attribute holds a ">" (a network chart's edges="Survey>Heat,Heat>Fit") is still one tag to the narration tools: only its
// spoken text comes out, never the markup after the first ">" (2026-12-22, No Cure, No Pay ch4).
// run: node --test tests/prop_say.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';
import {segments, stripTags} from '../tools/voices.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const net = (more = '') => `<prop type="chart" kind="network" title="Laying a floor" nodes="Survey:1,Heat:2,Fit:2" edges="Survey>Heat,Heat>Fit" say="A network of three jobs, one after another."${more}></prop>`;

test('a network chart is read as its say text, alone or inside a paragraph', () => {
  assert.deepEqual(segments(net(), 'narrator'), [{v: 'narrator', t: 'A network of three jobs, one after another.'}]);
  assert.deepEqual(segments(`Look at this. ${net()} <b>See?</b>`, 'narrator'), [{v: 'narrator', t: 'Look at this. A network of three jobs, one after another. See?'}]);
});

test('attributes after the ">" still count: the voice and its cue', () => {
  assert.deepEqual(segments(net(' data-who="Zadie" data-tone="Brisk."'), 'narrator'), [{v: 'Zadie', t: 'A network of three jobs, one after another.', tone: 'Brisk.'}]);
});

test('stripTags ends a tag at the first ">" outside quotes', () => {
  assert.equal(stripTags(`One ${net()}two <i>three</i>.`), 'One two three.');
});

test('book_marks.mjs: an anchor never holds a chart\'s markup', () => {
  const line = fs.readFileSync(path.join(ROOT, 'tools/book_marks.mjs'), 'utf8').split('\n').find(l => l.startsWith('const plain='));
  assert.equal(new Function(`${line}\nreturn plain;`)()(`Before ${net()} after`).replace(/\s+/g, ' '), 'Before after');
});

// a copy of asep ch1 with the chart as its second opening paragraph, through pages.mjs
const spec = (more, story) => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'prop-')), CH = 'courses/asep/full/ch01.js', src = fs.readFileSync(path.join(ROOT, CH), 'utf8'), j = src.indexOf('`,', src.indexOf('opening: [')) + 2;
  const link = (from, to, keep) => { fs.mkdirSync(to, {recursive: true}); for (const f of fs.readdirSync(from)) if (f !== keep) fs.symlinkSync(path.join(from, f), path.join(to, f)); };
  link(ROOT, d, 'courses'); link(path.join(ROOT, 'courses'), path.join(d, 'courses'), 'asep'); link(path.join(ROOT, 'courses/asep'), path.join(d, 'courses/asep'), 'full'); link(path.join(ROOT, 'courses/asep/full'), path.join(d, 'courses/asep/full'), 'ch01.js');
  fs.writeFileSync(path.join(d, CH), src.slice(0, j) + ` \`${net(more)}\`,` + src.slice(j)); const o = path.join(d, 'p.json');
  execFileSync('node', [path.join(ROOT, 'tools/pages.mjs'), 'full', '1', o, '--course', 'asep', ...(story ? ['--story'] : [])], {cwd: d, stdio: 'pipe'}); return JSON.parse(fs.readFileSync(o, 'utf8')).pages;
};
for (const story of [false, true]) test(`pages.mjs, ${story ? 'Story' : 'full'} edition: the say text once, no markup on any page`, () => {
  const T = Object.values(spec('', story)).flat().filter(s => s.t).map(s => s.t);
  assert.equal(T.filter(t => t === 'A network of three jobs, one after another.').length, 1);
  assert.deepEqual(T.filter(t => /say=|nodes=|Survey|">/.test(t)), []);
});

test('pages.mjs stops on an uncast data-who that comes after the ">"', () => {
  assert.throws(() => spec(' data-who="Nobody Cast"', true), e => e.status === 2 && /Nobody Cast/.test(String(e.stderr)));
});
