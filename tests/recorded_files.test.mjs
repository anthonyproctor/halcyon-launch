// A chapter that the audiobook lists as recorded must ship its word timings and its episode text (2026-12-22).
// The mp3s live on R2, but these small JSON files are served by the site. Without them, page by page listening can't start.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import { execFileSync } from "node:child_process";
const root = new URL("../", import.meta.url), here = p => fs.existsSync(new URL(p, root));
let tracked = null; // in an exported copy there's no git, and a file that isn't there is the whole test
if (here(".git")) tracked = new Set(execFileSync("git", ["ls-files", "audio", "courses"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 26 }).split("\n"));
const dirs = ["audio/v2", ...fs.readdirSync(new URL("courses", root)).map(c => `courses/${c}/audio`)].filter(d => here(d + "/audiobook.json"));
test("every recorded chapter ships its timings and episode text", () => {
  const miss = []; let n = 0;
  for (const d of dirs) {
    const full = JSON.parse(fs.readFileSync(new URL(d + "/audiobook.json", root), "utf8")).full || {};
    for (const ch of Object.keys(full)) {
      const cc = String(ch).padStart(2, "0"), want = [`${d}/pages/f${ch}s/timings.json`];
      if (full[ch].study) want.push(`${d}/pages/f${ch}/timings.json`); // a chapter with only its story edition has no page by page recording (2026-12-27)
      for (const ed of ["story", "study"]) if (full[ch][ed]) want.push(`${d}/episodes/ch${cc}-${ed}.json`);
      for (const f of want) { n++; if (tracked ? !tracked.has(f) : !here(f)) miss.push(f) }
    }
  }
  assert.ok(n > 50, "found the recorded chapters"); assert.deepEqual(miss, []);
});
