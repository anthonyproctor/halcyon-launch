// check_tells.mjs reads finals as well as practice exams: a final whose right answers give themselves away fails, and the one that was live
// before the check read finals only warns, by name.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const run = (...f) => { const r = spawnSync(process.execPath, ["tools/check_tells.mjs", ...f], { cwd: ROOT, encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr } };
// 20 questions: one option in each has the most clauses. It's the right one every time in the planted bank, and one time in four in the fair one
const bank = planted => Array.from({ length: 20 }, (_, i) => { const a = i % 4, odd = planted ? a : (i >> 2) % 4; return { q: `Question ${i}`, a, opts: [0, 1, 2, 3].map(k => k === odd ? "Meet, listen, and agree" : ["Send the plan to all of them", "Wait for the next review", "Ask the sponsor to choose", "Log it and carry on as is"][k]) } });

test("a planted tell fails a final in either shape, and a fair final passes", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tells-"));
  try {
    const shapes = { "courses/x/final.js": q => `window.HALCYON_DATA={x:{final:[{part:"People",questions:${q}}]}}`, "final/x.js": q => `window.HALCYON_FINAL=[{part:"People",questions:${q}}]` };
    for (const [f, wrap] of Object.entries(shapes)) {
      const p = path.join(tmp, f); fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, wrap(JSON.stringify(bank(true)))); const bad = run(p); assert.equal(bad.code, 1, f); assert.match(bad.out, /^FAIL .*20 questions, rule 100%/m);
      fs.writeFileSync(p, wrap(JSON.stringify(bank(false)))); const ok = run(p); assert.equal(ok.code, 0, ok.out); assert.match(ok.out, /^ok .*20 questions/m);
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }) }
});
test("the first PMP book's final is read, and passes (rewritten 2026-12-22)", () => { const r = run("final/pmp.js"); assert.equal(r.code, 0); assert.match(r.out, /^ok .*final\/pmp\.js: \d+ questions/m) });
