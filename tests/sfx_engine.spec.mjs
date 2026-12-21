// Story sound effects on the reading page (2026-12-08, tools/sfx.py, engine.js narFx): when the page narration crosses an effect's
// second (the "fx" list in the page's timings.json entry), the engine plays audio/sfx/<name>.mp3 once. Muted like every media element
// here (Chromium runs with --mute-audio).
// run: CI=1 npx playwright test -c tests/playwright.config.mjs sfx_engine.spec.mjs
import { test, expect } from "@playwright/test";
import fs from "fs";

// 2026-12-20: on Hearth (asep) ch1, not pilot. Pilot ch1 is the new Payload chapter with no audio yet (its old timings are gone);
// Hearth ch1's opening has rendered effects.
const CID = "asep";
const T = JSON.parse(fs.readFileSync(new URL(`../courses/${CID}/audio/pages/f1/timings.json`, import.meta.url), "utf8"));
const FX = (T.open && T.open.fx) || [];

test("Hearth ch1 opening: the first effect plays once as the narration reaches it", async ({ page }) => {
  test.skip(!FX.length, `${CID} ch1 opening has no effect in its timings (not rendered with effects)`);
  const [name, at] = FX[0];
  await page.goto(`/#${CID}/full/1`);
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  await expect.poll(() => page.evaluate(() => !!(window.__nar.timings[window.__nar.key] && window.__nar.timings[window.__nar.key].open)), { timeout: 15_000 }).toBe(true);
  // the chapter's spoken intro card plays first; this is about the opening page's narration
  // (since v130 a closed card no longer skips it; a tap on the opening text jumps there)
  await page.locator("#page .story p").first().click();
  await expect.poll(() => page.evaluate(() => window.__nar.page), { timeout: 10_000 }).toBe("open");
  // the marker paragraph isn't on the page
  expect(await page.locator("#page .story p").evaluateAll(ps => ps.filter(p => /sfx:|<!--/.test(p.textContent)).length)).toBe(0);
  await page.evaluate(() => window.__nar.audio.pause()); // the follow scroll holds still while the word is found
  await page.waitForTimeout(300);
  // tap to listen (2026-12-08): a tap on a word a couple of seconds before the effect plays from there, across the effect, and the effect
  // plays once. The word is found through the engine's own word map (narrated word -> page word), the one the highlight uses
  const tap = await page.evaluate(at => { const N = window.__nar, W = N.timings[N.key][N.page].w;
    for (let i = 0; i < W.length; i++) { const d = N.map[i]; if (W[i][1] < at - 3.5 || W[i][1] > at - 1.5 || d == null || !N.words[d]) continue;
      const w = N.words[d]; if (w.closest("a,button,.prop")) continue; w.scrollIntoView({ block: "center" }); const r = w.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: W[i][1] } }
    return null }, at);
  expect(tap, "a narrated word 1.5 to 3.5 s before the effect").not.toBeNull();
  await page.mouse.click(tap.x, tap.y);
  await expect.poll(() => page.evaluate(() => !window.__nar.audio.paused && window.__nar.audio.currentTime > 0), { timeout: 15_000 }).toBe(true);
  expect(Math.abs(await page.evaluate(() => window.__nar.audio.currentTime) - tap.t)).toBeLessThan(1.5); // playing from the tapped word
  expect(await page.evaluate(() => window.__nar.fxN)).toBe(0);
  await expect.poll(() => page.evaluate(() => window.__nar.fxN), { timeout: 10_000 }).toBe(1);
  expect(await page.evaluate(() => window.__nar.fx.src)).toContain(`audio/sfx/${name}.mp3`);
  // it keeps reading past the effect: still played once
  await expect.poll(() => page.evaluate(() => window.__nar.audio.currentTime), { timeout: 10_000 }).toBeGreaterThan(at + 1.5);
  expect(await page.evaluate(() => window.__nar.fxN)).toBe(1);
  // the tap's seek has settled (engine seekTo re-applies its target for a few seconds, for iOS): a direct seek from here sticks
  await expect.poll(() => page.evaluate(() => window.__nar.want == null), { timeout: 5_000 }).toBe(true);
  // a seek past an effect doesn't play it
  await page.evaluate(t => { window.__nar.fxN = 0; window.__nar.audio.currentTime = t; }, at + 0.2);
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => window.__nar.fxN)).toBe(0);
  await page.evaluate(() => window.__nar.audio.pause());
});
