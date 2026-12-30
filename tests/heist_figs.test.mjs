// Two Minutes Dead's lesson drawings (tools/diagrams_heist.py, 2026-12-29): each one's file is there and used once, it has words for a screen reader, it's the size it says,
// and it isn't in the narration: the lessons were recorded before the drawings went in, so pages.mjs has to write the same script it wrote without them.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import vm from "node:vm"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = fileURLToPath(new URL("..", import.meta.url)), read = p => fs.readFileSync(path.join(ROOT, p), "utf8"), w = {}; w.window = w; vm.createContext(w);
["meta.js", ...Array.from({ length: 12 }, (_, i) => `full/ch${String(i + 1).padStart(2, "0")}.js`)].forEach(f => vm.runInContext(read("courses/heist/" + f), w, { filename: f }));
const FIG = /^<prop type="img" src="(courses\/heist\/figs\/dia-h(\d+)-[a-z0-9]+\.svg)" title="Diagram: ([^"]+)" alt="([^"]+)" w="360" h="(\d+)" say="" pause="0"><\/prop>$/;
const ALL = [...w.HALCYON_DATA.heist.full].flatMap(c => c.lesson.sections.flatMap(s => s.body.filter(p => p.includes("figs/dia-")).map(p => ({ n: c.num, p, m: FIG.exec(p) }))));

test("every drawing is written the one way, in its own chapter, with a file of that size and words for a screen reader", () => {
  for (const { n, p, m } of ALL) { assert.ok(m, p.slice(0, 120)); assert.equal(+m[2], n, m[1]); assert.ok(m[4].length > 80, m[1]); assert.doesNotMatch(m[3] + m[4], /[\u2013\u2014]| - /, m[1]);
    const svg = read(m[1]); assert.match(svg, new RegExp(`viewBox="0 0 360 ${m[5]}" width="360" height="${m[5]}"`), m[1]); assert.match(svg, /prefers-color-scheme:dark/, m[1]); assert.doesNotMatch(svg, /[\u2013\u2014]/, m[1]);
    for (const z of svg.matchAll(/font-size="([\d.]+)"/g)) assert.ok(+z[1] >= 18, `${m[1]}: type of ${z[1]}`) } // 18 of 360 is about 16 px on a phone
});
test("two to four drawings a chapter, no file used twice and none left over", () => {
  for (let n = 1; n <= 12; n++) { const k = ALL.filter(x => x.n === n).length; assert.ok(k >= 2 && k <= 4, `chapter ${n}: ${k}`) }
  const used = [...ALL].map(x => x.m[1].split("/").pop()).sort(); assert.deepEqual(used, [...new Set(used)]); assert.deepEqual(used, fs.readdirSync(path.join(ROOT, "courses/heist/figs")).filter(f => f.endsWith(".svg")).sort());
});
test("the narration script is the same with the drawings and without them", () => {
  const T = fs.mkdtempSync(path.join(os.tmpdir(), "heist-figs-")); try {
    for (const f of ["tools", "courses.js", "order.js", "package.json"]) fs.symlinkSync(path.join(ROOT, f), path.join(T, f)); fs.mkdirSync(path.join(T, "courses/heist/full"), { recursive: true });
    for (const f of fs.readdirSync(path.join(ROOT, "courses/heist"))) if (f !== "full") fs.symlinkSync(path.join(ROOT, "courses/heist", f), path.join(T, "courses/heist", f));
    for (const f of fs.readdirSync(path.join(ROOT, "courses/heist/full"))) { const s = read("courses/heist/full/" + f), t = s.replace(/,\n *`<prop type="img" src="courses\/heist\/figs\/dia-[^`]*`/g, ""); assert.ok(t.length < s.length && !t.includes("figs/dia-"), f); fs.writeFileSync(path.join(T, "courses/heist/full", f), t) }
    const pages = (cwd, n, x) => { const o = path.join(T, `p${n}.json`); execFileSync(process.execPath, ["tools/pages.mjs", "full", String(n), o, "--course", "heist", ...x], { cwd, stdio: "ignore", env: { ...process.env, VARIANT_RUNS: "40" } }); return fs.readFileSync(o, "utf8") };
    for (let n = 1; n <= 12; n++) for (const x of [[], ["--story"]]) assert.ok(pages(ROOT, n, x) === pages(T, n, x), `chapter ${n} ${x}`);
  } finally { fs.rmSync(T, { recursive: true, force: true }) }
});
