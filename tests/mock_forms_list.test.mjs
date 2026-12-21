// courses.js mockForms (UX step 5c, 2026-12-01): every book's list of practice exam forms matches what its bank says, so a page drawn before
// the bank loads (the course home's Continue button) names the same form the page will once the bank is in. Form rules as engine.js partForm.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = {}; new Function("window", fs.readFileSync(path.join(ROOT, "courses.js"), "utf8"))(W);
const MOCK = /(^|\/)mock(\d*|\/[^/]+)\.js$/;
for (const c of W.HALCYON_COURSES.filter(c => c.status === "live")) {
  test(`${c.id}: courses.js mockForms is the bank's forms, in order`, () => {
    const w = { HALCYON_DATA: {} }, files = c.mockFiles || (c.scripts || []).filter(x => MOCK.test(x));
    for (const f of files) new Function("window", fs.readFileSync(path.join(ROOT, c.root || "", f), "utf8"))(w);
    const parts = c.id === "pmp" ? w.HALCYON_MOCK || [] : (w.HALCYON_DATA[c.id] || {}).mock || [], m = new Map();
    parts.forEach(p => { if (!p || !p.questions || !p.questions.length) return; const f = p.form != null ? +p.form : +((/^M(\d+):/.exec(p.part || "") || [])[1] || 1); if (!m.has(f)) m.set(f, p.formName || (/^M\d+:\s*(.+)$/.exec(p.part || "") || [])[1] || `Practice exam ${f}`) });
    assert.deepEqual(c.mockForms || [], [...m].sort((a, b) => a[0] - b[0]));
  });
}

// sittings (5d): a sitting is named from courses.js mockSitting and the forms its sections name, which must all be in mockForms, so the course
// home's Continue says "Practice exam · Full sitting 2" (or the sitting's label) the same before the bank is in and after
for (const c of W.HALCYON_COURSES.filter(c => c.status === "live" && c.mockSitting)) {
  test(`${c.id}: every sitting's sections are forms in mockForms`, () => {
    const have = new Set((c.mockForms || []).map(([f]) => f));
    for (const [i, s] of [].concat(c.mockSitting).entries()) {
      assert.ok(Array.isArray(s.sections) && s.sections.length > 1, `sitting ${i + 1} has sections`);
      assert.deepEqual(s.sections.map(Number).filter(f => !have.has(f)), [], `sitting ${i + 1}: every section is a form`);
    }
  });
}
