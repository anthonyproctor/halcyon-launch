// The practice decks on the drill page (2026-12-24): pick a deck and a size, answer, see why, and the misses come back.
import { test, expect } from "@playwright/test";
import { rally, open, noSide, LOOKS } from "./fixtures/rally.mjs";

for (const [n, viewport, colorScheme] of LOOKS) test(`a round of words, ${n} ${colorScheme}`, async ({ page }) => { await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme, reducedMotion: "reduce" }); await rally(page);
  await open(page, "drill"); await expect(page.locator('[data-xp^="deck/"]')).toHaveCount(6); expect(await noSide(page)).toBe(0); await page.locator('[data-xp="deck/words"]').click(); await page.locator('[data-n="10"]').click();
  const key = () => page.evaluate(() => { const q = document.querySelector("#kq").textContent; return window.HALCYON_DATA.rally.decks.find(d => d.id === "words").cards.find(c => c.q === q) }), missed = []; let seen = 0;
  for (; seen < 40 && !await page.locator(".kdone").count(); seen++) { const c = await key(), again = await page.locator(".kcount").innerText() === "Again", wrong = !again && missed.length < 2, o = page.locator(`[data-o="${wrong ? (c.a + 1) % 5 : c.a}"]`); if (wrong) missed.push(c.q);
    if (seen % 2) await o.click(); else await page.keyboard.press(String(1 + await page.locator("[data-o]").evaluateAll((L, k) => L.findIndex(b => +b.dataset.o === k), wrong ? (c.a + 1) % 5 : c.a)));
    await expect(page.locator(".dfix")).toContainText(c.why); await expect(page.locator("#knext")).toBeFocused(); expect(await noSide(page)).toBe(0); await page.keyboard.press("Enter") }
  expect(seen).toBe(12); await expect(page.locator(".kdone")).toHaveText("8 of 10"); for (const q of missed) await expect(page.locator("#page")).toContainText(q); expect(await noSide(page)).toBe(0);
  await open(page, "drill"); await expect(page.locator(".xpcard", { hasText: "Word deck" })).toContainText("10 right so far") });

test("a word problem has the formula sheet, and stopping keeps what you answered", async ({ page }) => { await rally(page); await open(page, "deck/problems"); await page.locator('[data-n="20"]').click(); await expect(page.locator(".faid")).toHaveCount(1); await page.keyboard.press("1"); await page.locator("#kstop").click(); await expect(page.locator("#page")).toContainText(/1 right so far|1 to do again/) });

for (const [n, viewport, colorScheme] of LOOKS) test(`a passage keeps its five questions together, ${n} ${colorScheme}`, async ({ page }) => { await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme, reducedMotion: "reduce" }); await rally(page); await open(page, "deck/passages"); await page.getByRole("button", { name: "2 passages, 10 questions" }).click(); const T = [];
  for (let i = 0; i < 10; i++) { await expect(page.locator(".kcount")).toHaveText(`${i + 1} of 10`); T.push(await page.locator(".kcase summary").innerText()); if (i === 0) await expect(page.locator(".kcase .story")).toBeVisible(); expect(await noSide(page)).toBe(0);
    const a = await page.evaluate(() => { const q = document.querySelector("#kq").textContent, t = document.querySelector(".kcase summary").textContent, d = window.HALCYON_DATA.rally.decks.find(x => x.id === "passages"); return d.cards.find(c => c.q === q && d.cases.find(z => z.id === c.case).title === t).a });
    await page.locator(`[data-o="${i ? a : (a + 1) % 5}"]`).click(); await page.locator("#knext").click(); if (i < 9 && i !== 4) await expect(page.locator("#kq")).toBeInViewport() }
  expect(new Set(T.slice(0, 5)).size).toBe(1); expect(new Set(T.slice(5)).size).toBe(1); expect(T[0]).not.toBe(T[5]); await expect(page.locator(".kcount")).toHaveText("Again"); expect(await page.locator(".kcase summary").innerText()).toBe(T[0]) }); // the miss comes back after both passages
