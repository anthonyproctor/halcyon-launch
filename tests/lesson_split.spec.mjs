// A long lesson in two halves with story in between (2026-12-24): lesson.split (order.js lessonSplit). The spec puts the planned line (tools/lesson_splits.json)
// into the chapter file as it's served, so it checks the same thing whether or not the chapter is on yet.
import { test, expect } from "@playwright/test"; import fs from "node:fs";
import { goSec, openContents } from "./fixtures/frame.mjs";
const SHOTS = process.env.SPLIT_SHOTS || "", PLAN = JSON.parse(fs.readFileSync(new URL("../tools/lesson_splits.json", import.meta.url), "utf8"));
test.use({ userAgent: "halcyon-research/1.0" });
const LINE = /\n *split: *\{[^{}\n]*\}, \/\/ two halves[^\n]*/;
// each chapter file with its split on (or off), and the lesson's audio in one page or two
async function serve(page, id, { on = true, audio = null } = {}) {
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await page.route(new RegExp(`/courses/${id}/full/ch\\d+\\.js`), async r => { const n = +/ch(\d+)\.js/.exec(r.request().url())[1], p = PLAN[id][n], res = await r.fetch(); let s = (await res.text()).replace(LINE, "");
    if (on && p) s = s.replace(/\n {2}lesson: ?\{/, m => `${m} split: ${JSON.stringify(p)},`); await r.fulfill({ response: res, body: s, headers: { ...res.headers(), "content-type": "text/javascript" } }) });
  await page.route(new RegExp(`/courses/${id}/audio/pages/.*\\.mp3|/audio/pages/f\\d+/.*\\.mp3`), r => r.fulfill({ contentType: "audio/wav", body: wav(4) }));
  if (audio) await page.route(new RegExp(`/courses/${id}/audio/pages/f\\d+/timings\\.json`), r => r.fulfill({ json: audio }));
}
const wav = s => { const n = 8000 * s, b = Buffer.alloc(44 + n * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40); return b };
const open = async (page, route) => { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }) };
const list = async page => { const s = await openContents(page), L = await s.locator(".sec").evaluateAll(B => B.map(b => [b.children[0].textContent, b.children[1].textContent.replace("done", "")])); await page.keyboard.press("Escape"); return L };
const at = (L, re) => L.findIndex(([k]) => re.test(k));
const rec = (page, id) => page.evaluate(id => { const b = window.HALCYON_COURSES.find(c => c.id === id).base, k = Object.keys(localStorage).map(k => /^halcyon\.c(\d+)$/.exec(k)).filter(Boolean).map(m => +m[1]).filter(k => k > b && k < b + 900).sort((a, c) => a - c); return JSON.parse(localStorage.getItem("halcyon.c" + k[0])) }, id);
const heads = page => page.locator("#page section.lesson h2").allTextContents();

for (const [name, viewport, colorScheme] of [["390", { width: 390, height: 844 }, "light"], ["1280", { width: 1280, height: 900 }, "dark"]]) test(`No Cure, No Pay chapter 1 at ${name}: part one, three decisions, part two; each has its own tick and its own Mark as read`, async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(String(e))); await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await serve(page, "salvage"); await open(page, "/#salvage/full/1");
  let L = await list(page); const one = at(L, /, part one$/), two = at(L, /, part two$/); expect([one, two]).toEqual([3, at(L, /^Decision 6/) - 1]); expect(L.filter(([k]) => /, part /.test(k))).toHaveLength(2);
  const S = await page.evaluate(() => { const l = window.HALCYON_DATA.salvage.full[0].lesson; return l.sections.map(s => s.h) });
  await goSec(page, { p: one }); expect(await heads(page)).toEqual(S.slice(0, 5)); await expect(page.locator("#page .kicker").first()).toContainText("The lesson, part one"); await page.locator("#lreadbtn").click(); L = await list(page); expect(L[two][1]).toBe("");
  await goSec(page, { p: two }); expect(await heads(page)).toEqual(S.slice(5)); await expect(page.locator("#page .kicker").first()).toContainText("The lesson, part two"); await expect(page.locator("#lreadbtn")).toHaveText("Mark as read");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0); if (SHOTS) await page.screenshot({ path: `${SHOTS}/part2-${name}.png` });
  await page.locator("#lreadbtn").click(); await expect(page.locator("#lread")).toBeVisible(); const st = await rec(page, "salvage"); expect([st.lr, st.lr2]).toEqual([true, true]); await page.locator("#lreadbtn").click(); expect((await rec(page, "salvage")).lr2).toBe(false); expect((await rec(page, "salvage")).lr).toBe(true);
  await page.locator("#fnext").click(); await expect(page.locator("#page h2").first()).toBeVisible(); L = await list(page); expect(L[two][1]).toContain("✓"); expect(L.findIndex(x => x[1].startsWith("here"))).toBe(two + 1);
  if (SHOTS) { await openContents(page); await page.screenshot({ path: `${SHOTS}/contents-${name}.png` }) }
  expect(errs).toEqual([]);
});

test("a reader who was in the chapter before the split: the same page, the same ticks, and part two already read", async ({ page }) => {
  await serve(page, "salvage", { on: false }); await open(page, "/#salvage/full/1"); let L = await list(page); expect(at(L, /, part /)).toBe(-1);
  for (const i of [0, 1, 2, 3, 4, 5]) { await goSec(page, { label: new RegExp(`^Decision ${i + 1}:`) }); await page.locator(".choice").first().click(); await expect(page.locator(".outcome")).toBeVisible() }
  await page.locator("#next").click(); L = await list(page); const here = L.find(x => x[1].startsWith("here"))[0], ticks = L.filter(x => x[1].includes("✓")).map(x => x[0]); expect(here).toMatch(/^Decision 7/);
  await serve(page, "salvage"); await open(page, "/#salvage/full/1"); const M = await list(page); expect(M).toHaveLength(L.length + 1); expect(M.find(x => x[1].startsWith("here"))[0]).toBe(here);
  const name = k => k.replace(/, part one$/, ""); expect(M.filter(x => x[1].includes("✓") && !/, part two$/.test(x[0])).map(x => name(x[0]))).toEqual(ticks); expect(M.find(x => /, part two$/.test(x[0]))[1]).toContain("✓");
  await open(page, "/#salvage/full/1"); expect(await list(page)).toEqual(M); // a second open moves nothing
});

test("bookmarks, the exam week review's links and Where am I? all know part two", async ({ page }) => {
  await serve(page, "salvage"); await open(page, "/#salvage/full/1"); await goSec(page, { label: /, part two/ }); await page.locator("#bmbtn").click(); await goSec(page, { p: 0 });
  await page.goto("/#salvage/notes"); const b = page.locator(".bmjump").first(); await expect(b).toContainText("part two"); await b.click(); await expect(page.locator("#page .kicker").first()).toContainText("part two");
  await page.goto("/#salvage/review"); const go = page.locator('.rvgo[data-rvch="1"][data-rvsec="6"]').first(); await go.click(); await expect(page.locator("#page .kicker").first()).toContainText("part two"); await expect(page.locator('section.lesson[data-sec="6"] h2')).toBeInViewport();
  await page.locator("#chsheetbtn").click(); await expect(page.locator("#wherehere")).toBeVisible(); expect((await page.locator("#wherehere").textContent()).trim().length).toBeGreaterThan(10); await page.keyboard.press("Escape");
});

test("Payload chapter 6: part one's sections in the planned order; Focus mode keeps the halves together at the end", async ({ page }) => {
  await serve(page, "pilot"); await open(page, "/#pilot/full/6"); const S = await page.evaluate(() => window.HALCYON_DATA.pilot.full.find(c => c.num === 6).lesson.sections.map(s => s.h));
  await goSec(page, { label: /, part one/ }); expect(await heads(page)).toEqual(PLAN.pilot[6].one.map(i => S[i])); await goSec(page, { label: /, part two/ }); expect(await heads(page)).toEqual(PLAN.pilot[6].two.map(i => S[i])); let L = await list(page); expect(at(L, /, part two$/)).toBe(at(L, /^Decision 4/) - 1);
  await page.evaluate(() => localStorage.setItem("halcyon.storymode", "true")); await open(page, "/#pilot/full/6"); L = await list(page); expect(at(L, /, part two$/)).toBe(at(L, /, part one$/) + 1); expect(at(L, /, part one$/)).toBeGreaterThan(at(L, /^Chapter ending/));
});

test("chapters the plan leaves whole have one lesson page, named as before", async ({ page }) => {
  await serve(page, "pilot"); for (const n of [8, 12]) { await open(page, `/#pilot/full/${n}`); const L = await list(page); expect(at(L, /, part /)).toBe(-1) }
});

const words = (t, w = []) => { t.split(/\s+/).filter(Boolean).forEach(x => w.push([x, w.length * .01, w.length * .01 + .008])); return w };
test("Listen: part two reads and lights its own words; before its audio is split there's no player on it, and nothing breaks", async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(String(e))); const src = {}; new Function("window", fs.readFileSync(new URL("../courses/salvage/full/ch01.js", import.meta.url), "utf8"))(src);
  const T = src.HALCYON_DATA.salvage.full[0].lesson.sections, plain = s => String(s).replace(/<[^>]+>/g, " "), text = i => `${T[i].h}. ${T[i].body.map(plain).join(" ")}`, one = [0, 1, 2, 3, 4], two = [5, 6, 7, 8], P = L => { const w = words(L.map(text).join(" ")); return { d: 4, w } };
  const other = { open: { d: 4, w: words("Chapter one") } };
  await serve(page, "salvage", { audio: { ...other, lesson: P(one), lesson2: P(two) } }); await open(page, "/#salvage/full/1"); await goSec(page, { label: /, part two/ });
  await page.waitForFunction(() => window.__nar && window.__nar.page === "lesson2" && window.__nar.map && window.__nar.map.length > 100); const share = await page.evaluate(() => window.__nar.map.filter(x => x != null).length / window.__nar.map.length); expect(share).toBeGreaterThan(.9);
  await expect(page.locator("#narlabel")).toContainText("part two"); expect(await page.evaluate(() => window.__nar.audio.src)).toContain("/lesson2.mp3");
  await serve(page, "salvage", { audio: { ...other, lesson: P([...one, ...two]) } }); await open(page, "/#salvage/full/1"); await goSec(page, { label: /, part two/ }); await page.waitForTimeout(600); await expect(page.locator("#narbar")).toBeHidden(); await expect(page.locator("#lreadbtn")).toBeVisible();
  await goSec(page, { label: /, part one/ }); await page.waitForFunction(() => window.__nar.page === "lesson"); expect(errs).toEqual([]);
});
