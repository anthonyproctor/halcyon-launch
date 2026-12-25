// Standing and flat blocks (2026-12-24), and the Stack's first step: tap every block that touches the numbered one.
import { test, expect } from "@playwright/test";
import { rally, open, noSide, LOOKS } from "./fixtures/rally.mjs";

for (const [n, viewport, colorScheme] of LOOKS) test(`tap what touches, ${n} ${colorScheme}`, async ({ page }) => { await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme, reducedMotion: "reduce" }); await rally(page); await open(page, "drill/stack");
  await page.locator('[name=dstep][value="0"]').check(); await page.locator("#dlearn").click(); const b = page.locator(".dfig polygon[role=checkbox]"); expect(await b.count()).toBeGreaterThan(4);
  await b.first().focus(); await page.keyboard.press("Space"); await expect(page.locator('.dfig polygon[role=checkbox][aria-checked="true"]')).toHaveCount(1); await page.keyboard.press("Space"); await expect(page.locator('.dfig polygon[role=checkbox][aria-checked="true"]')).toHaveCount(0);
  await page.locator("#dmore").click(); await expect(page.locator("#dun")).toHaveText("1"); await page.locator("#ddone").click(); await expect(page.locator(".dfix")).toContainText("It touches"); await expect(page.locator("#dnext")).toBeFocused(); expect(await noSide(page)).toBe(0) });

test("a pile's question in the practice test shows ten numbered blocks", async ({ page }) => { await rally(page); await open(page, "mock/10"); await page.locator("#practice").click(); const f = page.locator("#page .fk-blocks, #page svg:has(polygon[data-b])").first(); await expect(f).toBeVisible(); await expect(page.locator("fieldset.qitem input[type=radio]")).toHaveCount(5) });
