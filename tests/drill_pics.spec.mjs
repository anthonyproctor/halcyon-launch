// Picture drill fields (engine.js drillPicsHTML, AFOQT Instrument Comprehension, 2026-12-04): a drill card draws its dials and four aircraft
// pictures as one radio group, each named for a screen reader by the picture's reading. Picking one and checking grades it, the pick is saved
// and comes back after a reload, the keyboard can pick, and nothing scrolls sideways at 390 px. Uses chapter 8's "Slow, by the cue".
// DRILL_SHOTS=<dir> also saves a phone and a desktop screenshot.
import { test, expect } from "@playwright/test";
import { goSec } from "./fixtures/frame.mjs";
import path from "node:path";

const SHOTS = process.env.DRILL_SHOTS || "";
const toDrill = async page => {
  await page.goto("/#afoqt/full/8"); await page.reload();
  await goSec(page, { label: /Slow, by the cue/ });
  await expect(page.locator("#drillform")).toBeVisible();
};
const card = (page, i) => page.locator(`#drillform fieldset.dpics#df${i}`);

test("a picture drill card shows dials and four aircraft, grades a pick, and restores it", async ({ page }) => {
  await toDrill(page);
  await expect(page.locator("#drillform fieldset.dpics")).toHaveCount(15);
  const c1 = card(page, 0);
  await expect(c1.locator("legend")).toHaveText("Card 1");
  await expect(c1.locator("svg.fk-dials")).toHaveCount(1);
  await expect(c1.locator(".dpic svg.fk-plane")).toHaveCount(4);
  const radios = c1.locator('input[type="radio"]');
  await expect(radios).toHaveCount(4);
  // each choice is named by the aircraft it shows (card 1, choice 4: the key, going away northeast, wings level, nose down)
  await expect(radios.nth(3)).toHaveAttribute("aria-label", "4. Aircraft diving 20 degrees, wings level, heading northeast, 045.");
  // tap targets: every tile is at least 44 px tall and wide
  for (const b of await c1.locator(".dpic").all()) { const r = await b.boundingBox(); expect(r.height).toBeGreaterThanOrEqual(44); expect(r.width).toBeGreaterThanOrEqual(44) }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  // tap the picture itself (not the radio) on card 1: the right one. Card 2 by keyboard: focus its first radio, arrow to 3 (wrong; the key is 2)
  await c1.locator(".dpic").nth(3).locator("svg").click();
  await expect(radios.nth(3)).toBeChecked();
  await card(page, 1).locator('input[type="radio"]').first().focus();
  await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight");
  await expect(card(page, 1).locator('input[type="radio"]').nth(2)).toBeChecked();
  if (SHOTS) await c1.screenshot({ path: path.join(SHOTS, "drill_pics_390.png") });
  await page.locator('#drillform button[type="submit"]').click();
  const graded = async () => {
    await expect(card(page, 0).locator(".pill")).toHaveText("Correct");
    await expect(card(page, 0).locator(".dpic").nth(3)).toHaveClass(/qright/);
    await expect(card(page, 1).locator(".pill")).toHaveText("Answer: 2");
    await expect(card(page, 1).locator(".dpic").nth(2)).toHaveClass(/qwrong/);
    await expect(card(page, 1).locator(".dpic").nth(1)).toHaveClass(/qright/);
    await expect(card(page, 2).locator(".pill")).toHaveText("Answer: 2"); // left blank: wrong, same as an empty typed field
    await expect(card(page, 0).locator('input[type="radio"]').nth(3)).toBeChecked();
    await expect(card(page, 0).locator('input[type="radio"]').nth(3)).toBeDisabled();
  };
  await graded();
  const saved = await page.evaluate(() => Object.entries(localStorage).filter(([k]) => /^halcyon\.c/.test(k)).map(([, v]) => JSON.parse(v)).find(s => s && s.drills && s.drills[1]));
  expect(saved.drills[1].vals.slice(0, 3)).toEqual(["4", "3", ""]);
  expect(saved.drills[1].ok.slice(0, 3)).toEqual([true, false, false]);
  await page.reload();
  await goSec(page, { label: /Slow, by the cue/ });
  await graded();
  // Try again clears it, and the typed drills on the same chapter still work as before
  await page.locator("#dretry").click();
  await expect(card(page, 0).locator('input[type="radio"]:checked')).toHaveCount(0);
  await goSec(page, { label: /Headings by hand/ });
  await page.locator("#df0").fill("160");
  await page.locator('#drillform button[type="submit"]').click();
  await expect(page.locator("#drillform label").first().locator(".pill")).toHaveText("Correct");
});

for (const scheme of ["light", "dark"]) {
  test(`a picture drill card fits at phone and desktop width, ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await toDrill(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    const row = card(page, 0).locator(".dpicrow");
    const tops = async () => (await row.locator(".dpic").evaluateAll(t => t.map(x => Math.round(x.getBoundingClientRect().top))));
    expect(new Set(await tops()).size).toBe(2); // two across on a phone
    if (SHOTS) await card(page, 0).screenshot({ path: path.join(SHOTS, `drill_pics_390_${scheme}.png`) });
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect.poll(async () => new Set(await tops()).size).toBe(1); // four across on a wide screen
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    if (SHOTS) await card(page, 0).screenshot({ path: path.join(SHOTS, `drill_pics_1280_${scheme}.png`) });
  });
}
