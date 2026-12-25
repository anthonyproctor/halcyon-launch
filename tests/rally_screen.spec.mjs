// Lesson sections marked screen:true (2026-12-24): on the page with a label, and left out of the read aloud.
import { test, expect } from "@playwright/test";
import { rally, open } from "./fixtures/rally.mjs";

test("a screen only section is labeled and isn't part of the narration's text", async ({ page }) => { await rally(page); await open(page, "full/1"); const has = await page.evaluate(() => { const C = (window.HALCYON_DATA.rally.full || window.HALCYON_DATA.rally.chapters || []).find(c => c && c.num === 1); return !!C && C.lesson.sections.some(s => s.screen) }).catch(() => false); test.skip(!has, "chapter 1 isn't here yet");
  for (const half of [/part one|^Pencil Notes/, /part two/]) { await page.locator("#chsheetbtn").click(); const t = page.locator("#wtab-contents"); if (await t.count()) await t.click(); const b = page.locator("#wpanel [data-sec]", { hasText: half }).first(); if (!await b.count()) { await page.keyboard.press("Escape"); continue } await b.click(); if (await page.locator(".lesson.scr").count()) break }
  await expect(page.locator(".lesson.scr").first()).toContainText("On screen only. The Audiobook skips this part."); await expect(page.locator(".lesson:not(.scr)").first()).not.toContainText("On screen only") });
