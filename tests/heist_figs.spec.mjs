// Two Minutes Dead's lesson drawings in the app (2026-12-29): each one loads in its lesson at phone and desktop width, light and dark, with its words for a screen reader and no sideways
// scroll, and a tap opens it big. The lessons were recorded before the drawings: the page still follows the recording around them, and a tap on a drawing never moves the audio.
// FIG_SHOTS=<dir> saves a picture of every drawing as the page shows it.
import { test, expect } from "@playwright/test"; import fs from "node:fs"; import { goSec, openContents } from "./fixtures/frame.mjs";
const SHOTS = process.env.FIG_SHOTS || "", FIG = '#page figure.pimg img[src*="figs/dia-h"]';
const count = n => (fs.readFileSync(new URL(`../courses/heist/full/ch${String(n).padStart(2, "0")}.js`, import.meta.url), "utf8").match(/figs\/dia-h/g) || []).length;
// the lesson's page or two, whatever has been read: every section of the chapter is open to a reader who finished it
async function lessons(page, n) { await page.goto("about:blank"); await page.goto("/robots.txt"); await page.evaluate(n => localStorage.setItem("halcyon.c" + (100100 + n), JSON.stringify({ pos: 0, max: 99, picks: Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i, 0])), m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { People: [0, 0], Process: [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null })), n);
  await page.goto(`/#heist/full/${n}`); const secs = await openContents(page), L = await secs.locator("[data-sec]").evaluateAll(B => B.filter(b => /lesson|napkin/i.test(b.textContent)).map(b => b.dataset.sec)); await page.keyboard.press("Escape"); return L }

for (const [name, viewport] of [["phone", { width: 390, height: 844 }], ["desktop", { width: 1280, height: 900 }]]) for (const colorScheme of ["light", "dark"]) test(`every drawing shows in its lesson, ${name} ${colorScheme}`, async ({ page }) => {
  test.setTimeout(240_000); await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); const errs = []; page.on("pageerror", e => errs.push(e.message));
  for (let n = 1; n <= 12; n++) { let seen = 0; for (const p of await lessons(page, n)) { await goSec(page, { p }); const figs = page.locator(FIG), k = await figs.count(); seen += k;
      for (let i = 0; i < k; i++) { const im = figs.nth(i); await im.scrollIntoViewIfNeeded(); await expect.poll(() => im.evaluate(e => e.complete && e.naturalWidth)).toBe(360); expect(((await im.getAttribute("alt")) || "").length).toBeGreaterThan(80); const b = await im.boundingBox(); expect(b.width).toBeGreaterThan(300); expect(b.x + b.width).toBeLessThanOrEqual(viewport.width);
        if (SHOTS) await page.locator("#page figure.pimg", { has: page.locator('img[src*="figs/dia-h"]') }).nth(i).screenshot({ path: `${SHOTS}/${(await im.getAttribute("src")).split("dia-")[1].replace(".svg", "")}-${name}-${colorScheme}.png` }) }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0) } expect(seen, `chapter ${n}`).toBe(count(n)) }
  expect(errs).toEqual([]);
});
test("a tap opens a drawing big, and Escape puts it away", async ({ page }) => {
  const L = await lessons(page, 1); await goSec(page, { p: L[0] }); const b = page.locator('#page .pzoom[data-zsrc*="figs/dia-h"]').first(); await b.click(); await expect(page.locator(".fzoom img")).toHaveAttribute("src", /dia-h1-/); await page.keyboard.press("Escape"); await expect(page.locator(".fzoom")).toHaveCount(0); await expect(b).toBeFocused();
});
// a drawing's title used to be in the words Listen matches the recording to: in chapter 4 the "to" of "Tap to zoom" lit up instead of the "To" that was being read (engine.js .phush).
// FIG_CHAPTERS=all does every chapter
for (const n of process.env.FIG_CHAPTERS === "all" ? Array.from({ length: 12 }, (_, i) => i + 1) : [4, 12]) test(`Listen follows the same words in chapter ${n} with its drawings and without them`, async ({ page }) => {
  test.setTimeout(120_000); let strip = false; await page.route(/courses\/heist\/full\/ch\d+\.js/, async r => { const res = await r.fetch(), b = await res.text(); await r.fulfill({ response: res, body: strip ? b.replace(/,\n *`<prop type="img" src="courses\/heist\/figs\/dia-[^`]*`/g, "") : b }) });
  await page.route(/\.mp3/, r => r.fulfill({ status: 204, body: "" }));
  const read = async () => { const out = [], figs = []; for (const p of await lessons(page, n)) { await goSec(page, { p }); if (!await page.locator("#page section.lesson").count()) continue;
      await page.waitForFunction(() => /^lesson/.test(__nar.page || "") && __nar.map && __nar.map.length > 500 && __nar.words.length && __nar.words.every(w => w.isConnected)); figs.push(await page.locator(FIG).count()); expect(await page.locator("#page figure.phush .w, #page figure.phush .ntap, #page figure.phush.ntap").count()).toBe(0);
      out.push(await page.evaluate(() => [__nar.page, __nar.map.exact, __nar.words.length, __nar.map.map(i => i == null ? null : __nar.words[i].textContent)])) } return { out, figs: figs.reduce((a, b) => a + b, 0) } };
  const a = await read(); strip = true; const b = await read(); expect(a.figs).toBe(count(n)); expect(b.figs).toBe(0); expect(a.out.length).toBeGreaterThan(0); expect(a.out).toEqual(b.out);
});
