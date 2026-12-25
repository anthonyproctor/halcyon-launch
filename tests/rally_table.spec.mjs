// The scattered table and the race card (2026-12-24): whole on a laptop, panned under still labels on a phone.
import { test, expect } from "@playwright/test";
import { rally, open, noSide, LOOKS } from "./fixtures/rally.mjs";

for (const [n, viewport, colorScheme] of LOOKS) test(`Table Reading in the practice test, ${n} ${colorScheme}`, async ({ page }) => {
  await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await rally(page); await open(page, "mock/8"); await page.locator("#practice").click();
  const g = page.locator(".sct"); await expect(g).toBeVisible(); await expect(g.locator("tbody td:not([aria-hidden])")).toHaveCount(35 * 35);
  await expect(g).toHaveAttribute("aria-label", /X across from -17 to 17 and Y down from 17 to -17/);
  const m = await g.evaluate(e => ({ w: e.clientWidth, sw: e.scrollWidth, h: e.clientHeight, sh: e.scrollHeight, left: e.scrollLeft, fs: parseFloat(getComputedStyle(e.querySelector("td")).fontSize) }));
  if (n === "1280") { expect(m.sw).toBeLessThanOrEqual(m.w); expect(m.sh - m.h).toBeLessThanOrEqual(2) } // the whole table, labels and all, with nothing to scroll
  else { expect(m.fs).toBeGreaterThanOrEqual(16); expect(m.left).toBeGreaterThan(200); // it opens in the middle
    const was = await page.evaluate(() => { const b = document.querySelector(".sct").getBoundingClientRect(); return [b.left, b.top] });
    await g.evaluate(e => { e.scrollLeft = 0; e.scrollTop = e.scrollHeight }); const at = await page.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(); return [r(".sct tbody th").left, r(".sct thead th:nth-child(2)").top] });
    expect(Math.abs(at[0] - was[0])).toBeLessThan(3); expect(Math.abs(at[1] - was[1])).toBeLessThan(3) } // the labels stay put
  expect(await noSide(page)).toBe(0);
  await g.focus(); const before = await g.evaluate(e => e.scrollLeft); if (n === "390") { await page.keyboard.press("ArrowRight"); await expect.poll(() => g.evaluate(e => e.scrollLeft)).toBeGreaterThan(before) } });

test("the card's figure reads the card's own rows, and says no value", async ({ page }) => { await rally(page); await open(page, "drill");
  const r = await page.evaluate(() => { const card = [...Array(35)].map((_, r) => [...Array(35)].map((_, c) => String(10 + (r * 7 + c * 3) % 90)).join("")); window.HALCYON_DATA.tcard = { card };
    document.getElementById("page").innerHTML = window.HalcyonFigs.draw({ type: "chart", kind: "xytable", card: "tcard", n: "17", title: "The card" }).svg; const T = document.querySelector(".sct table"), cell = (x, y) => +T.tBodies[0].rows[17 - y].cells[x + 18].textContent;
    return { ok: [[-17, 17], [17, -17], [2, -3], [-9, 6]].every(([x, y]) => cell(x, y) === +card[17 - y].substr(2 * (x + 17), 2)), say: document.querySelector(".sct").getAttribute("aria-label") } });
  expect(r.ok).toBe(true); expect(r.say).toMatch(/^The card\. A table of two digit numbers/) });
