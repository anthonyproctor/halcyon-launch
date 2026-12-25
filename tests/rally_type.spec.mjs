// The type floor (tests/type_floor.spec.mjs) on Caution Three's own pages: nothing a reader can see is under 16px on a phone, and every size is a named step.
import { test, expect } from "@playwright/test";
import { rally, open } from "./fixtures/rally.mjs";
const SCALE = [16, 17, 19, 21, 25, 32];
function sizes() { const out = [], W = document.createTreeWalker(document.querySelector("#page"), NodeFilter.SHOW_TEXT);
  for (let n = W.nextNode(); n; n = W.nextNode()) { const el = n.parentElement; if (!n.textContent.trim() || el.closest("svg, script, style, [hidden], [aria-hidden=true], .sr")) continue; const r = el.getBoundingClientRect(), s = getComputedStyle(el); if (!r.width || !r.height || s.visibility === "hidden") continue; out.push([parseFloat(s.fontSize), el.tagName + "." + el.className, n.textContent.trim().slice(0, 30)]) } return out }
test("every page and a round", async ({ page }) => { test.setTimeout(60_000); await page.setViewportSize({ width: 390, height: 844 }); await rally(page); const bad = [];
  const check = async where => (await page.evaluate(sizes)).filter(x => x[0] < 16 || !SCALE.some(s => Math.abs(s - x[0]) < .05)).forEach(x => bad.push([where, ...x].join(" | ")));
  for (const r of ["", "drill", "drill/page", "deck/words", "roadbook", "testday", "progress"]) { await open(page, r); await check(r || "home") }
  for (const [d, k] of [["page", 1], ["dial", 3], ["stack", 1]]) { await open(page, "drill/" + d); await page.locator(`[name=dstep][value="${k}"]`).check(); await page.locator("#dlearn").click(); await page.waitForTimeout(160); await page.keyboard.press("1"); await expect(page.locator("#dnext")).toBeVisible(); await check(d + " round") }
  await open(page, "deck/problems"); await page.locator("[data-n=\"10\"]").click(); await page.keyboard.press("1"); await check("deck round");
  await open(page, "mock/6"); await page.locator("#practice").click(); await check("rating"); expect(bad).toEqual([]) });
