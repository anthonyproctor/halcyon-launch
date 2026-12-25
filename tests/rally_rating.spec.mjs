// Situational Judgment's rating item (qtypes.js rate, 2026-12-24): five actions on a five step scale, 2 points for the same rating and 1 for a step away.
import { test, expect } from "@playwright/test";
import { rally, open, noSide, LOOKS } from "./fixtures/rally.mjs";

const key = page => page.evaluate(() => { const t = document.querySelector("fieldset.qitem .qtxt, fieldset.qitem legend").textContent; const L = [...document.querySelectorAll(".mrow .mleft")].map(e => e.textContent.replace(/^\s*\d\s*/, "").trim());
  return window.HALCYON_DATA.rally.mock.flatMap(p => p.questions).find(q => q.rate && q.left.every(x => L.some(l => l.includes(x)))) });
for (const [n, viewport, colorScheme] of LOOKS) test(`rate five actions, see the points, ${n} ${colorScheme}`, async ({ page }) => {
  await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await rally(page); await open(page, "mock/6"); await page.locator("#practice").click();
  await expect(page.locator(".mrow")).toHaveCount(5); await expect(page.locator(".mrow").first().locator("input")).toHaveCount(5); expect(await noSide(page)).toBe(0);
  const q = await key(page); expect(q).toBeTruthy(); const rows = page.locator(".mrow"); let want = 0;
  for (let i = 0; i < 5; i++) { const t = await rows.nth(i).locator(".mleft").innerText(), k = q.a[q.left.findIndex(l => t.includes(l))], pick = i === 0 ? k : i === 1 ? (k ? k - 1 : 1) : (k + 2) % 5; const d = Math.abs(pick - k); want += d === 0 ? 2 : d === 1 ? 1 : 0;
    if (i === 0) { await rows.nth(i).locator("input").first().focus(); await page.keyboard.press("Space"); for (let z = 0; z < pick; z++) await page.keyboard.press("ArrowRight") } else await rows.nth(i).locator("input").nth(pick).check({ force: true }); // the first with the keyboard
    await expect(rows.nth(i).locator("input").nth(pick)).toBeChecked() }
  await page.locator("#qcheck").click(); await expect(page.locator("#page")).toContainText(`${want} of 10 points`); await expect(page.locator(".mrow").first()).toContainText("2 of 2"); await expect(page.locator("#page")).toContainText(q.why.slice(0, 40)); expect(await noSide(page)).toBe(0) });

test("a whole form shows its points out of 160", async ({ page }) => { page.on("dialog", d => d.accept()); await rally(page); await open(page, "mock/6"); await page.locator("#practice").click();
  for (let i = 0; i < 5; i++) await page.locator(".mrow").nth(i).locator("input").nth(2).check({ force: true }); await page.getByRole("button", { name: "Submit exam" }).click(); await expect(page.locator("#page")).toContainText(/of 160|\/ ?160/) });

test("the final pays part credit for a rating, like the practice test", async ({ page }) => { page.on("dialog", d => d.accept()); await rally(page);
  const it = { kind: "match", rate: true, reuse: true, fixedOrder: true, q: "How likely would you be to do each of these?", left: ["a", "b", "c", "d", "e"].map(x => "Action " + x), right: ["Very unlikely", "Unlikely", "Unsure", "Likely", "Very likely"], a: [0, 0, 0, 0, 0], why: "Ours.", task: "SJ", domain: "Judgment" };
  const one = { q: "HALT means", opts: ["stop", "go", "turn", "climb", "wait"], a: 0, why: "Halt is stop.", task: "WK", domain: "Verbal" };
  await page.route(/courses\/rally\/final_test\.js/, r => r.fulfill({ contentType: "text/javascript", body: `(function(){const C=window.HALCYON_DATA.rally;(C.final=C.final||[]).push({part:"RFP Test",questions:${JSON.stringify([it, one])}})})()` }));
  await page.addInitScript(() => { let L; Object.defineProperty(window, "HALCYON_COURSES", { configurable: true, get: () => L, set: v => { L = v; const push = L.push.bind(L); L.push = (...c) => { c.forEach(x => { if (x.id === "rally") x.final = "final_test.js" }); return push(...c) } } }) });
  await open(page, "final"); await page.locator("#fpreview").click();
  for (let k = 0; k < 2; k++) { if (await page.locator(".mrow").count()) for (let i = 0; i < 5; i++) await page.locator(".mrow").nth(i).locator("input").nth(i < 2 ? 0 : i === 2 ? 1 : 3).check({ force: true }); else await page.locator(".qopt", { hasText: "stop" }).click(); if (!k) await page.locator("#fnextq").click() }
  await page.locator("#fsubmit").click(); await expect(page.locator("#page h1")).toContainText("1.5 of 2 (75 percent)"); await expect(page.locator("#page")).toContainText("0.5 of 1"); await expect(page.locator("#page")).toContainText("5 of 10") });
