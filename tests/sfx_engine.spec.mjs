// Story sound effects on the reading page (2026-12-08, tools/sfx.py, engine.js narFx): when the page narration crosses an effect's
// second (the "fx" list in the page's timings.json entry), the engine plays audio/sfx/<name>.mp3 once. Muted like every media element
// here (Chromium runs with --mute-audio).
// run: CI=1 npx playwright test -c tests/playwright.config.mjs sfx_engine.spec.mjs
import { test, expect } from "@playwright/test";
import fs from "fs";

const T = JSON.parse(fs.readFileSync(new URL("../courses/pilot/audio/pages/f1/timings.json", import.meta.url), "utf8"));
const FX = (T.open && T.open.fx) || [];

test("Danny's Logbook ch1 opening: the phone buzz plays once as the narration reaches it", async ({ page }) => {
  test.skip(!FX.length, "pilot ch1 opening has no effect in its timings (not rendered with effects)");
  const [name, at] = FX[0];
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  await expect.poll(() => page.evaluate(() => !!(window.__nar.timings[window.__nar.key] && window.__nar.timings[window.__nar.key].open)), { timeout: 15_000 }).toBe(true);
  // the chapter's spoken intro card plays first; this is about the opening page's narration
  const card = page.locator("#recapcard .rct");
  if (await page.evaluate(() => window.__nar.page) === "intro" && await card.count()) await card.first().click();
  await expect.poll(() => page.evaluate(() => window.__nar.page), { timeout: 10_000 }).toBe("open");
  // the marker paragraph isn't on the page
  expect(await page.locator("#page .story p").evaluateAll(ps => ps.filter(p => /sfx:|<!--/.test(p.textContent)).length)).toBe(0);
  await page.evaluate(() => window.__nar.audio.play());
  await expect.poll(() => page.evaluate(() => !window.__nar.audio.paused && window.__nar.audio.currentTime > 0), { timeout: 15_000 }).toBe(true);
  await page.evaluate(t => { window.__nar.audio.currentTime = t; }, Math.max(0, at - 1.0));
  await expect.poll(() => page.evaluate(() => window.__nar.fxN), { timeout: 10_000 }).toBe(1);
  expect(await page.evaluate(() => window.__nar.fx.src)).toContain(`audio/sfx/${name}.mp3`);
  // it keeps reading past the effect: still played once
  await expect.poll(() => page.evaluate(() => window.__nar.audio.currentTime), { timeout: 10_000 }).toBeGreaterThan(at + 1.5);
  expect(await page.evaluate(() => window.__nar.fxN)).toBe(1);
  // a seek past an effect doesn't play it
  await page.evaluate(t => { window.__nar.fxN = 0; window.__nar.audio.currentTime = t; }, at + 0.2);
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => window.__nar.fxN)).toBe(0);
  await page.evaluate(() => window.__nar.audio.pause());
});
