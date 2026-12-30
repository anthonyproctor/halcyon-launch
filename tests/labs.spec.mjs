// Payload's and No Cure, No Pay's labs on screen: the right teacher's name over each, every question answered right, no console errors, and
// no sideways scroll, on a phone and a desktop. The answers themselves are worked out again in labs.test.mjs. LAB_SHOTS=dir saves pictures.
import { test, expect } from "@playwright/test";
import { goSec } from "./fixtures/frame.mjs";
const SHOTS = process.env.LAB_SHOTS || "";
const LABS = [["pilot", 4, "p4chart", "Abby Strand"], ["pilot", 4, "p4metar", "Abby Strand"], ["pilot", 9, "p9hdg", "Sasha Lennox"], ["pilot", 10, "p10wind", "Sasha Lennox"], ["pilot", 12, "p5wb", "Callum Brody"], ["salvage", 2, "svgrid", "Tamsin Pascoe"], ["salvage", 4, "svcp", "Tamsin Pascoe"], ["salvage", 7, "svev", "Tamsin Pascoe"]];
const FOG = "METAR KAPA 010000Z 36010G18KT 1 1/2SM BR SCT006 OVC012 02/02 A2982";

for (const [name, viewport, colorScheme] of [["390", { width: 390, height: 844 }, "light"], ["1280", { width: 1280, height: 900 }, "dark"]]) for (const [book, ch, id, who] of LABS)
  test(`${book} chapter ${ch}, ${id}, at ${name}`, async ({ page }) => {
    const errs = []; page.on("pageerror", e => errs.push(e.message)); page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errs.push(m.text()) });
    await page.route("**/api/metar*", r => r.fulfill({ json: { id: "KAPA", raw: FOG, time: "2026-12-01T00:00:00Z" } }));
    await page.addInitScript(() => localStorage.setItem("halcyon.spoilers", "true")); // opens labs that wait for the story
    await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await page.goto(`/#${book}/full/${ch}`); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }); await goSec(page, { label: /^Labs \(/ });
    const lab = page.locator(`#lab-${id}`); await expect(lab.locator(".mentor .who").first()).toHaveText(who);
    if (id === "p4metar") await expect(lab.locator(".lraw")).toHaveText(FOG);
    const Q = await page.evaluate(([b, c, id]) => { const l = window.HALCYON_LABS[b][c].find(x => x.id === id), k = l.live ? l.live.parse("METAR KAPA 010000Z 36010G18KT 1 1/2SM BR SCT006 OVC012 02/02 A2982") : {}; return { sort: l.sort && l.sort.answer, qs: l.questions.map(q => ({ id: q.id, type: q.type, a: q.a === undefined ? { wdir: "360", vis: "1 1/2", ceil: "1200" }[q.id] : String(typeof q.a === "function" ? q.a(k) : q.a) })) } }, [book, ch, id]);
    if (SHOTS) await lab.screenshot({ path: `${SHOTS}/${id}-${name}.png` });
    for (const q of Q.qs) { const card = lab.locator(`#lq-${id}-${q.id}`);
      if (q.type === "sort") for (const [it, b] of Object.entries(Q.sort)) { await lab.locator(`[data-it="${it}"]`).click(); await lab.locator(`[data-mv="${b}"]`).click() }
      else if (q.type === "choice") await card.locator(`input[value="${q.a}"]`).check(); else await card.locator("[data-qin]").fill(q.a);
      await card.locator("[data-chk]").click(); await expect(card, q.id).toHaveClass(/\bok\b/) }
    await expect(lab.locator(".labhead")).toContainText("Done");
    for (const p of await lab.locator("[data-pre]").all()) { await p.click(); await expect(lab.locator(".lcout")).not.toContainText(/NaN|Infinity|undefined|Check the inputs/) }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0); expect(errs).toEqual([]);
    if (SHOTS) await lab.screenshot({ path: `${SHOTS}/${id}-${name}-done.png` });
  });

// A reader who jumps ahead sees no title, teacher or text from a lab the story hasn't reached; once they've read that far it's there.
for (const [book, ch, id, title] of [["pilot", 9, "p9hdg", "From a pencil line"], ["pilot", 10, "p10wind", "The wind triangle"], ["pilot", 12, "p5wb", "Load Biscuit"], ["salvage", 4, "svcp", "Seven into four"], ["salvage", 7, "svev", "Zadie's sum"]])
  test(`${book} chapter ${ch}: the lab waits for the story`, async ({ page }) => {
    await page.goto(`/#${book}/full/${ch}`); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }); await goSec(page, { label: /^Labs \(/ });
    await expect(page.locator("#page h1")).toHaveText("Hands-on labs"); await expect(page.locator("#page")).toContainText("This lab opens when you"); await expect(page.locator(`#lab-${id}`)).toHaveCount(0);
    const said = await page.evaluate(() => { const c = document.getElementById("page").cloneNode(true); c.querySelectorAll("#rcatch").forEach(e => e.remove()); return c.textContent }); // not the Story so far card: it tells what's already been read
    for (const t of [title, "Sasha", "Callum", "Zadie"]) expect(said).not.toContain(t);
    // answer every decision up to the one it waits for, in the saved chapter, and load the page again
    await page.evaluate(([b, c, id]) => { const l = window.HALCYON_LABS[b][c].find(x => x.id === id), sc = window.HALCYON_DATA[b].full.find(x => x.num === c).scenes, to = sc.findIndex(s => s.id === l.after);
      const keys = Object.keys(localStorage).filter(k => { try { const v = JSON.parse(localStorage.getItem(k)); return v && v.picks && v.pos > 0 } catch { return false } }); if (keys.length !== 1) throw new Error("one saved chapter expected, found " + keys);
      const st = JSON.parse(localStorage.getItem(keys[0])); for (let i = 0; i <= to; i++) st.picks[i] = 0; localStorage.setItem(keys[0], JSON.stringify(st)) }, [book, ch, id]);
    await page.reload(); await expect(page.locator("#page h1")).toHaveText("Hands-on labs", { timeout: 30_000 });
    await expect(page.locator(`#lab-${id} h2`)).toContainText(title);
  });

// the other ways in: the Audiobook has finished the chapter (either edition), the lab is already done, or its after id isn't in the chapter
for (const [why, set] of [["the Audiobook finished the chapter", () => { localStorage.setItem("halcyon.bookdone.pilot.study.9", "true") }],
  ["the lab is already done", () => { const k = Object.keys(localStorage).find(k => { try { const v = JSON.parse(localStorage.getItem(k)); return v && v.picks && v.pos > 0 } catch { return false } }), st = JSON.parse(localStorage.getItem(k)), l = window.HALCYON_LABS.pilot[9][0];
    st.labs = { [l.id]: { q: Object.fromEntries(l.questions.map(q => [q.id, { ok: true, done: true, tries: 1 }])), done: true } }; localStorage.setItem(k, JSON.stringify(st)) }]])
  test(`pilot chapter 9: open when ${why}`, async ({ page }) => {
    await page.goto("/#pilot/full/9"); await goSec(page, { label: /^Labs \(/ }); await expect(page.locator("#page")).toContainText("This lab opens when you"); await page.evaluate(set);
    await page.reload(); await expect(page.locator("#lab-p9hdg h2")).toContainText("From a pencil line", { timeout: 30_000 });
  });
test("a wrong after id never locks a lab, and a lab opens in place once its decision is answered", async ({ page }) => {
  await page.goto("/#salvage/full/2"); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 });
  await page.evaluate(() => { window.HALCYON_LABS.salvage[2][0].after = "nosuchscene" }); await goSec(page, { label: /^Labs \(/ }); await expect(page.locator("#lab-svgrid h2")).toBeVisible();
  await page.evaluate(() => { window.HALCYON_LABS.salvage[2][0].after = "f2s1" }); await goSec(page, { label: /^Opening/ }); await goSec(page, { label: /^Labs \(/ }); await expect(page.locator("#lab-svgrid")).toHaveCount(0);
  await goSec(page, { label: /^Decision 1:/ }); await page.locator(".choice").first().click(); await goSec(page, { label: /^Labs \(/ }); await expect(page.locator("#lab-svgrid h2")).toBeVisible(); // no reload
});
