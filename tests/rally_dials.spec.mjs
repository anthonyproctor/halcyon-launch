// Instrument Comprehension's two official looking dials with four airplane pictures as the answers (2026-12-24).
import { test, expect } from "@playwright/test";
import { rally, open, noSide, LOOKS } from "./fixtures/rally.mjs";

for (const [n, viewport, colorScheme] of LOOKS) test(`two dials and four airplanes, ${n} ${colorScheme}`, async ({ page }) => {
  await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await rally(page); await open(page, "mock/9"); await page.locator("#practice").click();
  const pics = page.locator("fieldset.qitem input[type=radio]"); await expect(pics).toHaveCount(4); expect(await page.locator("#page svg .ofr, #page svg.ofr").count()).toBeGreaterThanOrEqual(2);
  await expect(page.locator("fieldset.qitem svg")).not.toHaveCount(0); const c = await page.evaluate(() => { const v = s => getComputedStyle(document.querySelector(s)); return [v(".ofs").fill, v(".ofg").fill] }); expect(c[0]).not.toBe(c[1]);
  expect(await noSide(page)).toBe(0); await pics.first().focus(); await page.keyboard.press("Space"); await expect(pics.first()).toBeChecked() });
