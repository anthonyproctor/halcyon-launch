// Payload on screen (2026-12-24): the teacher changes with the story (Abby 1 to 8, Sasha 9 to 11, Callum 12), and the old book's pictures are gone. Also the
// Help page's audiobook lengths and what Coming next says about the two books that are fully written. PAYLOAD_SHOTS=dir saves pictures.
import { test, expect } from "@playwright/test";
import { relist } from "./fixtures/relist.mjs";
import { goSec, openContents } from "./fixtures/frame.mjs";
import fs from "node:fs";
const SHOTS = process.env.PAYLOAD_SHOTS || "", LESSON = /Ground School|ground school/;
const T = { 1: ["Abby Strand", "Abby's Ground School", "Abby's trust"], 8: ["Abby Strand", "Abby's Ground School", "Abby's trust"], 9: ["Sasha Lennox", "Sasha's Ground School", "Sasha's trust"], 11: ["Sasha Lennox", "Sasha's Ground School", "Sasha's trust"], 12: ["Callum Brody", "My own ground school", "Trust"] };
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#page h1, #page h2").first()).toBeVisible({ timeout: 20_000 }) }

const NEUTRAL = /^The lesson/;
// the saved chapter with every decision up to the lesson answered, then the page again: the reader has reached the lesson's place
async function reach(page, n) {
  await page.evaluate(n => { const c = window.HALCYON_DATA.pilot.full.find(x => x.num === n), to = c.lesson.after ? c.scenes.findIndex(s => s.id === c.lesson.after) : -1, k = "halcyon.c" + (40000 + 200 + n), key = localStorage.getItem(k) ? k : Object.keys(localStorage).find(x => /^halcyon\.c4\d+$/.test(x) && (JSON.parse(localStorage.getItem(x)) || {}).picks);
    const st = JSON.parse(localStorage.getItem(key)); for (let i = 0; i <= to; i++) st.picks[i] = 0; st.max = Math.max(st.max || 0, 1); localStorage.setItem(key, JSON.stringify(st)) }, n);
  await page.reload(); await expect(page.locator("#page h1, #page h2").first()).toBeVisible({ timeout: 20_000 });
}
const labels = page => page.evaluate(() => [...document.querySelectorAll(".mentor .who, #meters, .secs, .kicker, .lessonintro, #page h1, .xray, #ctx")].map(e => e.textContent).join(" | "));

for (const n of [1, 8, 9, 11, 12]) test(`chapter ${n}: from the lesson on, the lesson, the takes and the meters name ${T[n][0]}; before it, a new teacher has no name`, async ({ page }) => {
  const [who, lesson, trust] = T[n], first = who.split(" ")[0], others = ["Abby Strand", "Sasha Lennox"].filter(x => x !== who), bad = []; page.on("request", r => { if (/courses\/pilot\/(art|cast)\/.*\.(svg|jpg)/.test(r.url())) bad.push(r.url()) });
  await page.setViewportSize({ width: 1280, height: 900 }); await open(page, `/#pilot/full/${n}`);
  if (n > 8) { // a reader who opens the chapter and looks around first
    expect(await labels(page)).not.toMatch(/Ground School|own ground school|(Abby|Sasha)'s/); await expect(page.locator("#meters")).toContainText("Trust"); await openContents(page); await expect(page.locator("#wpanel .secs")).toContainText("The lesson"); expect(await labels(page)).not.toMatch(/Ground School|ground school/); await page.keyboard.press("Escape");
    if (n === 9) { await goSec(page, { label: NEUTRAL }); await expect(page.locator("#page .lessonintro")).toBeVisible(); expect(await labels(page)).not.toMatch(/Sasha|Ground School/); await expect(page.locator("#page h1")).toHaveText("After dark, and the paperwork after"); if (SHOTS) await page.screenshot({ path: `${SHOTS}/payload-ch9-early.png` }) }
    await goSec(page, { label: /^Decision 1:/ }); await reach(page, n);
  }
  await expect(page.locator("#meters")).toContainText(trust); await openContents(page); await expect(page.locator("#wpanel .secs")).toContainText(lesson); await page.keyboard.press("Escape");
  await goSec(page, { label: LESSON }); await expect(page.locator("#page .kicker").first()).toContainText(lesson); await expect(page.locator("#page .lessonintro")).toContainText(first);
  await expect(page.locator(`.xp[data-x="${first.toLowerCase()}"]`).first()).toBeAttached();
  if (SHOTS) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: `${SHOTS}/payload-ch${n}-lesson.png` }) }
  await goSec(page, { label: /^Decision 1:/ }); if (!await page.locator(".outcome").count()) await page.locator(".choice").first().click(); await expect(page.locator(".outcome .mentor .who")).toHaveText(who);
  if (SHOTS) { await page.locator(".outcome").scrollIntoViewIfNeeded(); await page.screenshot({ path: `${SHOTS}/payload-ch${n}-take.png` }) }
  const L = await page.evaluate(() => [...document.querySelectorAll(".mentor .who, #meters, .secs, .kicker, .lessonintro")].map(e => e.textContent).join(" | "));
  for (const o of others) { expect(L).not.toContain(o); if (n > 8 || o[0] === "S") expect(L).not.toContain(o.split(" ")[0] + "'s") }
  expect(await page.locator("#page .chart img, #page .scenepic img").evaluateAll(L => L.map(i => i.getAttribute("src")).filter(u => !/courses\/pilot\/art\/.+\.jpg$/.test(u)))).toEqual([]); // its own paintings (2026-12-24), never the old book's drawings expect(bad).toEqual([]);
});

test("away from the chapter: no next teacher before chapter 9, no name while chapter 9's lesson is ahead, then Sasha", async ({ page }) => {
  await open(page, "/#pilot/full/8"); await goSec(page, { label: /^Decision 1:/ }); await page.locator(".choice").first().click();
  for (const r of ["pilot/home", "pilot/about", "pilot/progress"]) { await open(page, "/#" + r); await page.waitForTimeout(400); expect(await page.locator("#page").innerText(), r).not.toMatch(/Sasha|own ground school/) }
  await open(page, "/#pilot/about"); await expect(page.locator("#page .howbox")).toContainText("Abby Strand tells you");
  await open(page, "/#pilot/full/9"); await goSec(page, { label: /^Decision 1:/ }); await open(page, "/#pilot/about"); await expect(page.locator("#page .howbox")).toContainText("your mentor tells you");
  await open(page, "/#pilot/full/9"); await reach(page, 9);
  await open(page, "/#pilot/about"); await expect(page.locator("#page .howbox")).toContainText("Sasha Lennox tells you"); await open(page, "/#pilot/progress"); await expect(page.locator("#page h2", { hasText: "study plan" })).toHaveText("Sasha's study plan");
});

for (const [name, viewport] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 900 }]]) for (const colorScheme of ["light", "dark"])
  test(`covers and Coming next at ${name}, ${colorScheme}`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await open(page, "/#library");
    const card = page.locator('.libcard[data-course="pilot"]'); await expect(card.locator(".libcover img")).toHaveAttribute("src", /pilot\/art\/cover\.jpg$/);
    if (SHOTS) { await card.scrollIntoViewIfNeeded(); await page.screenshot({ path: `${SHOTS}/library-${name}-${colorScheme}.png` }) }
    await open(page, "/#upcoming"); const s = page.locator(".upshelf", { hasText: "No Cure, No Pay" }), f = page.locator(".upfinale");
    await expect(page.locator(".upshelf", { hasText: "Hearth" })).toContainText("12 chapters out"); await expect(s).toHaveCount(0); // taken down 2026-12-26
    await relist(page, "salvage"); await page.goto("about:blank"); await open(page, "/#upcoming"); // listed again, its card still reads as a fully written book's
    await expect(s).toContainText("Fully written"); await expect(s).toContainText("All 12 chapters out"); await expect(s).not.toContainText("In production"); await expect(f).toContainText("Fully written"); await expect(f).toContainText("12 of 12 chapters out"); await expect(f.locator("img")).toHaveCount(0); expect((await f.locator(".upcover").boundingBox()).height).toBeLessThan(320);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    if (SHOTS) { await f.scrollIntoViewIfNeeded(); await page.screenshot({ path: `${SHOTS}/upcoming-${name}-${colorScheme}.png` }); await s.scrollIntoViewIfNeeded(); await page.screenshot({ path: `${SHOTS}/upshelf-${name}-${colorScheme}.png` }) }
  });

for (const id of ["salvage", "asep", "pilot"]) test(`Help gives ${id}'s own audiobook lengths`, async ({ page }) => {
  const B = JSON.parse(fs.readFileSync(new URL(`../courses/${id}/audio/audiobook.json`, import.meta.url), "utf8")).full || {}, run = ed => { const L = Object.values(B).map(x => x[ed] && x[ed].min).filter(Boolean).map(Math.round); return L.length ? `${Math.min(...L)} to ${Math.max(...L)} minutes` : "" };
  await open(page, `/#${id}/home`); await page.evaluate(() => { location.hash = "#guide" }); const st = page.locator('[data-edlen="story"]'), le = page.locator('[data-edlen="study"]');
  if (run("story")) { await expect(st).toContainText(run("story")); await expect(le).toContainText(run("study")) } else { await expect(st).toContainText("isn't recorded yet"); await expect(le).toHaveText("") }
  await expect(page.locator("#page")).not.toContainText(/10 to 13 minutes|About 25 minutes/);
});
