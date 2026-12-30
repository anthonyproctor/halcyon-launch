// Catching up in the course books (2026-12-24): Where am I? on every chapter page of every book, by name; Story so far and the resume card for a book with
// a recaps file; the opening card always from intros.js when there is one, since Listen reads it. No Cure, No Pay runs on a fixture recaps file.
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import { goSec, openStory } from "./fixtures/frame.mjs";
const FIX = fs.readFileSync(new URL("./fixtures/salvage_recaps.js", import.meta.url), "utf8"), SHOTS = process.env.CATCH_SHOTS || "";
test.use({ userAgent: "halcyon-research/1.0" });
const withRecaps = page => page.route("**/courses/salvage/recaps.js*", r => r.fulfill({ contentType: "text/javascript", body: FIX }));
const without = page => page.route(/\/courses\/[a-z0-9]+\/recaps\.js/, r => r.fulfill({ status: 404, body: "" }));
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }) }
const text = loc => loc.evaluate(e => e.innerText.replace(/\s+/g, " ").trim());
const intro = (page, id, n) => page.evaluate(([id, n]) => window.HALCYON_INTROS[id][n], [id, n]);

test("with both files, the opening card is the intro, open on the first visit, and Listen starts with it", async ({ page }) => {
  await withRecaps(page); await open(page, "/#salvage/full/1"); const I = await intro(page, "salvage", 1);
  await expect(page.locator("#recapcard")).toHaveClass(/open/); await expect(page.locator("#recapcard .rct")).toHaveText("Before you start");
  const body = await text(page.locator("#rcbody")); expect(body.startsWith(I.prev.join(" "))).toBe(true); expect(body).not.toContain("FIX"); await expect(page.locator("#rcbody .rcwho li")).toHaveCount(I.who.length);
  await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 15_000 });
  await page.locator("#wherebtn").click(); await expect(page.locator("#wherehere")).toHaveText("FIX here c1 open"); await expect(page.locator("#wcard")).toHaveCount(0); // the card isn't the recap's text, so nothing points at it
});

test("a device where the reader is already part way through still opens a new chapter's card", async ({ page }) => {
  await open(page, "/#salvage/full/1"); await page.locator("#rctoggle").click(); await open(page, "/#salvage/full/1"); await expect(page.locator("#recapcard")).not.toHaveClass(/open/);
  await open(page, "/#salvage/full/2"); await expect(page.locator("#recapcard")).toHaveClass(/open/); await expect(page.locator("#recapcard .rct")).toHaveText("Previously on No Cure, No Pay");
});

test("a book with recaps: Where am I?, Story so far and the resume card, never a line from a later page", async ({ page }) => {
  await withRecaps(page); await open(page, "/#salvage/full/1"); await goSec(page, { label: /^Decision 1:/ }); await page.locator(".choice").first().click(); await page.locator("#next").click();
  await expect(page.locator("#wherebtn")).toBeVisible(); await page.locator("#wherebtn").click();
  await expect(page.locator("#wpanel [role=tab]")).toHaveText(["Where am I?", "Story so far", "Contents"]); await expect(page.locator("#wherehere")).toHaveText("FIX here c1 s1"); await expect(page.locator("#wshort")).toHaveText("FIX short c1 s1.");
  const seen = () => page.evaluate(() => [...new Set((document.body.innerHTML.match(/FIX (?:here|short|full) c\d+ \w+/g) || []).map(x => x.split(" ").slice(2).join(" ")))]); expect(await seen()).toEqual(["c1 s1"]);
  await page.keyboard.press("Escape"); await expect(page.locator("#wherebtn")).toBeFocused(); await openStory(page); await expect(page.locator("#wstory")).toHaveText("FIX full c1 s1."); await page.keyboard.press("Escape");
  await open(page, "/#salvage/full/1"); await expect(page.locator("#rcatch")).toContainText("FIX short c1 s1."); expect(await seen()).toEqual(["c1 s1"]);
});

const LESSON = /^(?!Opening|Decision|Drill|Exercise|Quiz|Labs|Chapter ending)/;
test("a lesson that plays after a decision: opened early, nothing it follows is told; reached in the story, it's its own page; past it, the next decision's", async ({ page }) => {
  await withRecaps(page); await open(page, "/#salvage/full/1"); const L = await page.evaluate(() => { const c = window.HALCYON_DATA.salvage.full.find(x => x.num === 1); return c.scenes.findIndex(s => s.id === c.lesson.after) }); expect(L).toBeGreaterThanOrEqual(0);
  const where = async want => { await page.locator("#wherebtn").click(); await expect(page.locator("#wherehere")).toHaveText("FIX here c1 " + want); await page.keyboard.press("Escape") };
  await goSec(page, { label: /^Quiz/ }); await where("open"); await goSec(page, { label: LESSON }); await where("open");
  for (let i = 0; i <= L; i++) { await goSec(page, { label: new RegExp(`^Decision ${i + 1}:`) }); await page.locator(".choice").first().click(); await where("s" + i) }
  await goSec(page, { label: LESSON }); await where("lesson"); await goSec(page, { label: new RegExp(`^Decision ${L + 2}:`) }); await where("s" + (L + 1)); await goSec(page, { label: /^Quiz/ }); await where("lesson"); // decision L + 2 is seen, not answered
});

test("the real recaps file: every page of chapter 1 has words, and the lesson's differ from the decision before it", async ({ page }) => {
  await open(page, "/#salvage/full/1"); const seen = [];
  for (const label of [/^Decision 1:/, /^Decision 2:/, LESSON]) { await goSec(page, { label }); if (await page.locator(".choice:not([disabled])").count()) await page.locator(".choice").first().click(); await page.locator("#wherebtn").click(); seen.push(await text(page.locator("#wbody"))); await page.keyboard.press("Escape") }
  expect(new Set(seen).size).toBe(3); for (const t of seen) expect(t.length).toBeGreaterThan(80);
});

for (const [id, why] of [["salvage", "its recaps file missing"], ["cisa", "its recaps file missing"]]) test(`${id}, ${why}: Where am I? falls back to the chapter's intro on every kind of page`, async ({ page }) => {
  await without(page); await open(page, `/#${id}/full/2`); const I = await intro(page, id, 2), later = await intro(page, id, 3);
  for (const where of [{ p: 0 }, { label: /^Decision 1:/ }, { label: /^(?!Opening|Decision|Drill|Exercise|Quiz|Labs|Chapter ending)/ }, { label: /^Quiz/ }]) {
    if (where.p !== 0) await goSec(page, where); await expect(page.locator("#wherebtn")).toBeVisible(); await expect(page.locator("#wherebtn")).toHaveText("Where am I?"); await page.locator("#wherebtn").click();
    await expect(page.locator("#wpanel [role=tab]")).toHaveText(["Where am I?", "Contents"]); await expect(page.locator("#wherehere")).toContainText("Chapter 2 · "); expect(await text(page.locator("#wshort"))).toBe(I.prev.join(" "));
    await expect(page.locator("#wwho li")).toHaveCount(I.who.length); expect(await text(page.locator("#wpanel"))).not.toContain(later.prev[0]); await page.keyboard.press("Escape");
  }
  await expect(page.locator("#rcatch, .rnote")).toHaveCount(0);
});

test("back after 4 days on a book with no recaps: Been a while? opens Where am I?", async ({ page }) => {
  await without(page); // every shelf book has a recaps file since 12/30, so this one's is kept from coming
  await open(page, "/#cisa/full/1"); await page.locator("#fnext").click(); await expect(page.locator(".choice").first()).toBeVisible();
  await page.goto("/#library"); await page.evaluate(() => { const old = Date.now() - 4 * 864e5; for (const k of Object.keys(localStorage)) { if (k.startsWith("halcyon.readat.")) localStorage.setItem(k, old); if (k === "halcyon.c99990") { const L = JSON.parse(localStorage.getItem(k)); Object.values(L.last).forEach(x => x.at = old); localStorage.setItem(k, JSON.stringify(L)) } if (/^halcyon\.c\d*905$/.test(k)) localStorage.removeItem(k) } });
  await open(page, "/#cisa/full/1"); await page.locator("#rbackgo").click(); await expect(page.locator("#wtitle")).toHaveText("Where am I?");
});

test("every listed book's first chapter has Where am I? with something in it", async ({ page }) => {
  await page.goto("/#library"); const ids = await page.evaluate(() => window.HALCYON_COURSES.filter(c => c.status === "live" && c.listed !== false && !c.retired).map(c => c.id)); expect(ids.length).toBeGreaterThan(5);
  for (const id of ids) { await open(page, `/#${id}/full/1`); await page.locator("#wherebtn").click(); await expect(page.locator("#wtitle")).toHaveText("Where am I?"); expect((await text(page.locator("#wbody"))).length, id).toBeGreaterThan(60) }
});

for (const [name, viewport] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 900 }]]) for (const colorScheme of ["light", "dark"])
  test(`the header and the panel at ${name}, ${colorScheme}: the button is named, 44px, on screen`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await without(page); await open(page, "/#salvage/full/2"); await goSec(page, { label: /^Decision 1:/ }); await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(600);
    const b = await page.locator("#wherebtn").boundingBox(); expect(b.height).toBeGreaterThanOrEqual(44); expect(b.x).toBeGreaterThanOrEqual(0); expect(b.x + b.width).toBeLessThanOrEqual(viewport.width); expect(b.y).toBeLessThan(260);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/where-head-${name}-${colorScheme}.png` });
    await page.locator("#wherebtn").click(); await page.waitForTimeout(300); if (SHOTS) await page.screenshot({ path: `${SHOTS}/where-panel-${name}-${colorScheme}.png` });
  });
