// Two Minutes Dead's labs on screen: Dean over each one, every question answered right, then "New numbers" dealt and answered right again, on a phone and a desktop,
// light and dark: no console errors, no sideways scroll, every chart drawn. A lab waits for its decision, and a finished one keeps its tick. The answers themselves are
// worked out again in heist_labs.test.mjs. LAB_SHOTS=dir saves pictures.
import { test, expect } from "@playwright/test"; import fs from "node:fs"; import { goSec } from "./fixtures/frame.mjs";
const W = {}; for (const f of ["../lab.js", "../courses/heist/labs.js"]) { globalThis.HalcyonLab = W.HalcyonLab; new Function("window", fs.readFileSync(new URL(f, import.meta.url), "utf8"))(W) }
const L = W.HALCYON_LABS.heist, SHOTS = process.env.LAB_SHOTS || "", LIST = Object.entries(L).flatMap(([c, x]) => x.map(l => [+c, l]));
const open = async (page, c) => { await page.goto(`/#heist/full/${c}`); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }); await goSec(page, { label: /^Labs \(/ }) };
// the lab as the reader has it: the saved seed says which numbers
const mine = (page, id) => page.evaluate(id => { for (const k of Object.keys(localStorage)) { try { const v = JSON.parse(localStorage.getItem(k)); if (v && v.labs && v.labs[id]) return v.labs[id] } catch {} } return {} }, id);
async function work(page, box, base) {
  const l = W.HalcyonLab.dealt(base, await mine(page, base.id));
  for (const q of l.questions) { const card = box.locator(`#lq-${l.id}-${q.id}`); await expect(card.locator(".lqp")).toContainText(q.q.slice(0, 40));
    if (q.type === "sort" && l.sort.mode === "order") for (let i = 0; i < l.sort.answer.length; i++) for (;;) { const now = await box.locator(".lordl").evaluateAll(E => E.map(e => e.firstChild.textContent)), at = now.indexOf(l.sort.items.find(x => x.id === l.sort.answer[i]).label); if (at === i) break; await box.locator(`[data-up="${at}"]`).click() }
    else if (q.type === "sort") for (const [it, b] of Object.entries(l.sort.answer)) { await box.locator(`[data-it="${it}"]`).click(); await box.locator(`[data-mv="${b}"]`).click() }
    else if (q.type === "choice") await card.locator(`input[value="${q.a}"]`).check(); else await card.locator("[data-qin]").fill(String(q.a));
    await card.locator("[data-chk]").click(); await expect(card, q.id).toHaveClass(/\bok\b/); await expect(card.locator(".mentor")).toContainText("Worked solution") }
}
const clean = async (page, box) => { await expect(box).not.toContainText(/undefined|NaN|Infinity|Check the inputs/); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0) };

for (const [name, viewport, colorScheme] of [["390-light", { width: 390, height: 844 }, "light"], ["390-dark", { width: 390, height: 844 }, "dark"], ["1280-light", { width: 1280, height: 900 }, "light"], ["1280-dark", { width: 1280, height: 900 }, "dark"]]) for (const [c, lab] of LIST)
  test(`chapter ${c}, ${lab.id}, at ${name}`, async ({ page }) => {
    const errs = []; page.on("pageerror", e => errs.push(e.message)); page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errs.push(m.text()) }); page.on("dialog", d => d.accept());
    await page.addInitScript(() => localStorage.setItem("halcyon.spoilers", "true")); await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await open(page, c);
    const box = page.locator(`#lab-${lab.id}`); await expect(box.locator(".mentor .who").first()).toHaveText("Dean Cade"); await expect(box.locator("h2")).toHaveText(lab.title); await expect(box.locator(".mentor").first().locator("svg")).toHaveCount(lab.hook.filter(h => /^<prop/.test(h)).length);
    await clean(page, box); if (SHOTS) await box.screenshot({ path: `${SHOTS}/${lab.id}-${name}.png` });
    await work(page, box, lab); await expect(box.locator(".labhead")).toContainText("✓ Done"); await clean(page, box); if (SHOTS) await box.screenshot({ path: `${SHOTS}/${lab.id}-${name}-done.png` });
    if (lab.deal && /light/.test(name)) { await box.locator("[data-deal]").click(); await expect(box.locator(".labhead")).toContainText(`✓ Done · 0 of ${lab.questions.length} with these numbers`); expect((await mine(page, lab.id)).seed).toBeGreaterThan(0); await clean(page, box);
      await page.reload(); await expect(box.locator(".labhead")).toContainText("with these numbers", { timeout: 30_000 }); await work(page, box, lab); await expect(box.locator(".labhead")).not.toContainText("with these numbers"); await clean(page, box) }
    else if (!lab.deal) await expect(box.locator("[data-deal]")).toHaveCount(0);
    expect(errs).toEqual([]);
  });

for (const [c, lab] of LIST) test(`chapter ${c}: ${lab.id} waits for the story`, async ({ page }) => {
  await open(page, c); await expect(page.locator("#page h1")).toHaveText("Hands-on labs"); await expect(page.locator(`#lab-${lab.id}`)).toHaveCount(0); await expect(page.locator("#page .lab").first()).toContainText("This lab opens when you"); await expect(page.locator("#page")).not.toContainText(lab.title);
  const upto = to => page.evaluate(([c, to]) => { const key = Object.keys(localStorage).find(k => { try { const v = JSON.parse(localStorage.getItem(k)); return v && v.picks && v.pos > 0 } catch { return false } }), st = JSON.parse(localStorage.getItem(key)); st.picks = {}; for (let i = 0; i <= to; i++) st.picks[i] = 0; localStorage.setItem(key, JSON.stringify(st)) }, [c, to]);
  const at = await page.evaluate(([c, a]) => window.HALCYON_DATA.heist.full.find(x => x.num === c).scenes.findIndex(s => s.id === a), [c, lab.after]);
  await upto(at - 1); await page.reload(); await expect(page.locator("#page h1")).toHaveText("Hands-on labs", { timeout: 30_000 }); await expect(page.locator(`#lab-${lab.id}`)).toHaveCount(0);
  await upto(at); await page.reload(); await expect(page.locator(`#lab-${lab.id} h2`)).toHaveText(lab.title, { timeout: 30_000 });
});

test("wrong three times shows the answer, a hint teaches, new numbers ask first, and Clear goes back to the printed ones", async ({ page }) => {
  let asked = []; page.on("dialog", d => { asked.push(d.message()); d.accept() }); await page.addInitScript(() => localStorage.setItem("halcyon.spoilers", "true")); await open(page, 7); const lab = L[7][0], box = page.locator("#lab-tmev"), cv = box.locator("#lq-tmev-cv");
  await cv.locator("[data-hint]").click(); await expect(cv.locator(".lhints li")).toHaveText(["Earned value goes first. Then take off what you spent."]); for (let i = 0; i < 3; i++) { await cv.locator("[data-qin]").fill("20000"); await cv.locator("[data-chk]").click() } await expect(cv).toContainText("Here's the answer: minus $20,000");
  await box.locator('[data-inn="ac"]').fill("20000"); await expect(box.locator(".lnote")).toContainText("right on budget"); await box.locator("[data-deal]").click(); expect(asked).toHaveLength(1); await expect(box.locator(".lhints, .lfb")).toHaveCount(0); const l = W.HalcyonLab.dealt(lab, await mine(page, "tmev")); await expect(box.locator('[data-inn="ac"]')).toHaveValue(String(l.inputs[2].value)); await expect(box.locator(".mentor").first()).toContainText("Here's another one.");
  await cv.locator("[data-giveup]").click(); await box.locator("[data-reset]").click(); await expect(box.locator(".mentor").first()).toContainText("sixty thousand dollars"); await expect(box.locator('[data-inn="ac"]')).toHaveValue("40000");
});
