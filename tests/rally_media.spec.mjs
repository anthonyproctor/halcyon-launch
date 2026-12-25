// Caution Three's pictures and background sounds (2026-12-25): the mined road is wind and nothing else, a picture shows with its words once its file is listed, and
// a cover that isn't there yet is the typeset one, never a broken picture.
import { test, expect } from "@playwright/test"; import { goSec, openContents } from "./fixtures/frame.mjs";
const BARE = L => `window.HALCYON_ASSETS=window.HALCYON_ASSETS.filter(f=>!f.startsWith("courses/rally/")).concat(${JSON.stringify(L)});`;
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
async function assets(page, L) { await page.route(/\/assets\.js(\?|$)/, async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()) + BARE(L) }) });
  await page.route(/\/courses\/rally\/(art|cast)\/.*\.jpg/, r => L.some(f => r.request().url().includes(f)) ? r.fulfill({ contentType: "image/png", body: PNG }) : r.fulfill({ status: 404, body: "" })) }
const open = async (page, n) => { await page.goto("about:blank"); await page.goto(`/#rally/full/${n}`); await expect(page.locator("#fnext")).toBeVisible({ timeout: 30_000 }) };
const playing = page => page.evaluate(() => window.__ambcur()); // the loop ambSync picked for the page that's up

for (const n of [11, 12]) test(`chapter ${n}: every section on the page plays the wind, decisions and lessons too`, async ({ page }) => {
  test.setTimeout(180_000); await page.addInitScript(() => { if (location.protocol !== "about:") localStorage.setItem("halcyon.amb", "true") }); await page.route(/\/audio\/.*\.mp3/, r => r.fulfill({ status: 204, body: "" })); await open(page, n);
  const key = 90100 + n, picks = await page.evaluate(n => Object.fromEntries(window.HALCYON_DATA.rally.full.find(x => x.num === n).scenes.map((s, i) => [i, s.opts.findIndex(o => o.best)])), n);
  await page.evaluate(([k, picks]) => localStorage.setItem("halcyon.c" + k, JSON.stringify({ pos: 0, max: 99, picks, m: { trust: 60, conf: 60, health: 60 }, score: 30, flags: {}, dom: Object.fromEntries(window.HALCYON_DATA.rally.meta.DOMS.map(d => [d, [0, 0]])), drills: {}, ex: null, quiz: null })), [key, picks]); await open(page, n); // every decision made
  const secs = await openContents(page), ps = await secs.locator("[data-sec]:not([disabled])").evaluateAll(L => L.map(b => b.dataset.sec)); await page.keyboard.press("Escape"); expect(ps.length).toBeGreaterThan(12);
  const got = {}, seen = new Set(); for (const p of ps) { await goSec(page, { p }); const k = await playing(page); (got[k] = got[k] || []).push(p); seen.add(await page.locator("#page").innerText()) }
  expect(seen.size).toBeGreaterThan(ps.length - 2); // the pages really did turn
  expect(Object.keys(got).sort()).toEqual(n === 11 ? ["wind"] : ["morning", "wind"]); if (n === 12) expect(got.morning.length).toBeLessThanOrEqual(2);
});
test("other chapters sound like where they are: Barbara, the storm, the airplane, a quiet tent for the lesson", async ({ page }) => {
  await page.addInitScript(() => { if (location.protocol !== "about:") localStorage.setItem("halcyon.amb", "true") }); await page.route(/\/audio\/.*\.mp3/, r => r.fulfill({ status: 204, body: "" }));
  await open(page, 1); await expect.poll(() => playing(page)).toBe("rallycar"); await goSec(page, { label: /^Pencil Notes|lesson/i }); await expect.poll(() => playing(page)).toBe("tent");
  await open(page, 4); await expect.poll(() => playing(page)).toBe("cargo");
  expect(await page.evaluate(() => [window.__amb("It hit us from the side, all brown.", ""), window.__amb("Nothing to match.", "")])).toEqual(["sandstorm", "wind"]);
});
test("a banner shows with its alt text once it's listed, and nothing is asked for before that", async ({ page }) => {
  const asked = []; page.on("request", r => { if (/courses\/rally\/(art|cast)\/.*\.(jpg|svg)/.test(r.url())) asked.push(r.url()) });
  await assets(page, []); await open(page, 2); await expect(page.locator("#page .chart")).toHaveCount(0); expect(asked).toEqual([]);
  await page.unrouteAll({ behavior: "wait" }); await assets(page, ["courses/rally/art/full-ch02.jpg", "courses/rally/art/scenes/f2-lesson.jpg"]); await open(page, 2);
  await expect(page.locator("#page .chart img")).toHaveAttribute("src", /courses\/rally\/art\/full-ch02\.jpg$/); await expect(page.locator("#page .chart img")).toHaveAttribute("alt", /camels on the crest/);
  await page.goto("about:blank"); await page.goto("/#pilot/full/1"); await expect(page.locator("#page .chart img").first()).toHaveAttribute("alt", "", { timeout: 30_000 }); // a book without the words stays as it was
});
test("the Library: the painted cover when it's there, the typeset one when it isn't", async ({ page }) => {
  const cover = page.locator(".cv-rally").first(); await assets(page, []); await page.goto("/#library"); await expect(cover.locator(".cvtype b")).toHaveText("Caution Three", { timeout: 30_000 }); await expect(cover.locator("img")).toHaveCount(0);
  await page.unrouteAll({ behavior: "wait" }); await assets(page, ["courses/rally/art/cover.jpg"]); await page.goto("about:blank"); await page.goto("/#library"); await expect(cover.locator("img")).toHaveAttribute("src", /courses\/rally\/art\/cover\.jpg$/, { timeout: 30_000 });
});
