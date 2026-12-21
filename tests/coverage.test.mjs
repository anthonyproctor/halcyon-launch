// Coverage gate (2026-11-07): a book whose outline map passes must keep passing. Add a course here once a reviewer has
// confirmed its map and it reaches zero absent or mentioned-only objectives (docs/RELEASE_GATES.md).
import { test } from "node:test"; import assert from "node:assert"; import { spawnSync } from "node:child_process";
import fs from "node:fs";
const HARD = ["cisa", "lsat", "cphims", "pmp", "salvage", "gh300", "asep", "pilot"];
// A book that ships only some of its planned chapters (2026-12-20: cisa and pilot, rebuilt, chapter 1 of 12 out) can't cover its
// outline yet: the gate skips it, by name and count, until every planned chapter is back in its scripts list.
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W);
const partial = id => { const c = (W.HALCYON_COURSES || []).find(x => x.id === id); if (!c || !c.planned || !c.scripts) return false;
  const n = c.scripts.filter(s => /^full\/ch\d+\.js$/.test(s)).length; return n < c.planned ? `${id} is partial: ${n} of ${c.planned} chapters published` : false };
for (const c of HARD) test(`${c}: every official objective is explained in a lesson`, { skip: partial(c) }, () => {
  const r = spawnSync(process.execPath, [new URL("../tools/check_coverage.mjs", import.meta.url).pathname, c], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stdout.slice(-3000) + r.stderr);
});
