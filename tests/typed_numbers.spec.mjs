// A negative number typed into a drill (engine.js numBox, 2026-12-24): on a phone with the plus and minus button, on a computer with the keyboard. Payload chapter 2, minus 2.96.
import { test, expect } from "@playwright/test";
const SHOTS = process.env.SHOTS; // a folder: save what the drill looks like
async function drill(page) { await page.goto("/#pilot/full/2"); await page.locator("#chsheetbtn").click(); const t = page.locator("#wtab-contents"); if (await t.count()) await t.click(); await page.locator("#wpanel [data-sec]", { hasText: "Drill: How high is the reservoir tonight" }).click(); await expect(page.locator("#drillform")).toBeVisible(); return page.getByLabel(/^Standard temperature at the 1 AM pressure altitude/) }
const check = async page => { await page.locator('#drillform button[type="submit"]').click(); const row = page.locator("#drillform label", { hasText: "Standard temperature" }); await expect(row.locator(".pill")).toHaveText("Correct"); await expect(page.locator("#drillform input").nth(3)).toHaveValue("-2.96"); await expect(page.locator(".numneg")).toHaveCount(0) };

for (const colorScheme of ["light", "dark"]) test.describe(`a phone, ${colorScheme}`, () => { test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, colorScheme });
  test("type 2.96, tap the button, and it counts", async ({ page }) => { const box = await drill(page), b = page.getByRole("button", { name: "Plus or minus" }).nth(3); await expect(page.locator(".numneg")).toHaveCount(await page.locator("#drillform input").count()); // every box has one, so it's no hint
    await box.tap(); await box.pressSequentially("2.96"); await b.tap(); await expect(box).toHaveValue("-2.96"); await expect(b).toHaveAttribute("aria-pressed", "true"); await expect(box).toBeFocused(); // the keypad stays up
    const r = await b.boundingBox(); expect(Math.min(r.width, r.height)).toBeGreaterThanOrEqual(44); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0); if (SHOTS) await page.screenshot({ path: `${SHOTS}/minus-390-${colorScheme}.png` });
    await b.tap(); await expect(box).toHaveValue("2.96"); await box.fill(""); await b.tap(); await page.keyboard.type("2.96"); await expect(box).toHaveValue("-2.96"); await check(page) }) });

test.describe("a computer", () => { test.use({ viewport: { width: 1280, height: 800 } });
  test("the minus key works and there's no extra button", async ({ page }) => { const box = await drill(page); await expect(page.locator(".numneg").first()).toBeHidden(); await box.focus(); await page.keyboard.type("-2.96"); if (SHOTS) await page.screenshot({ path: `${SHOTS}/minus-1280.png` }); await check(page) }) });
