// Intros card (2026-12-03): a course with no recaps but a spoken intros.js (courses.js intros) shows its chapter's intro as the opening
// page card: "Before you start" on chapter 1, "Previously on <book>" after, the prev lines, then who's who. Only the card: Where am I?,
// Story so far and the notes stay PMP's. Listen on the opening page reads the open card first (the intro clip), then the opening.
// Expected text comes from the course's intros.js itself, never from the engine's DOM.
import { test, expect } from "@playwright/test";

const textOf = loc => loc.evaluate(e => e.innerText.replace(/\s+/g, " ").trim());
const norm = a => a.join(" ").replace(/\s+/g, " ").trim();
const introOf = (page, id, n) => page.evaluate(([id, n]) => window.HALCYON_INTROS[id][n], [id, n]);
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); }

test("Danny's Logbook chapter 1 opens with a Before you start card from intros.js, and no Where am I?", async ({ page }) => {
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#recapcard .rct")).toHaveText("Before you start", { timeout: 15_000 });
  await expect(page.locator("#recapcard")).toHaveClass(/open/); // the first time, it opens itself
  const I = await introOf(page, "pilot", 1);
  const body = await textOf(page.locator("#rcbody"));
  expect(body.startsWith(norm(I.prev)), "the prev lines, in order").toBe(true);
  await expect(page.locator("#rcbody .rcwhoh")).toHaveText("The people you'll hear from first");
  await expect(page.locator("#rcbody .rcwho li")).toHaveCount(I.who.length);
  await expect(page.locator("#rcbody .rcwho li").first()).toHaveText(`${I.who[0][0]}. ${I.who[0][1]}`);
  // the card comes before the opening
  const order = await page.evaluate(() => { const c = document.getElementById("recapcard"), h = document.querySelector("#page h1"); return !!(c && h && (c.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING)) });
  expect(order).toBe(true);
  // none of the recap features that need a recaps file
  await expect(page.getByRole("button", { name: /Where am I/ })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Story so far/ })).toHaveCount(0);
  await expect(page.locator("#wherecard")).toBeHidden();
  await expect(page.locator("#rcatch, .rnote, .rback")).toHaveCount(0);

  // Hide is remembered on the next visit
  await page.locator("#rctoggle").click();
  await expect(page.locator("#rcbody")).toBeHidden();
  await open(page, "/#pilot/full/1");
  await expect(page.locator("#recapcard")).not.toHaveClass(/open/);
  await expect(page.locator("#recapcard .rcpre")).toHaveText(I.prev[0]);
});

test("Hearth chapter 2 shows Previously on Hearth with that chapter's who's who", async ({ page }) => {
  await page.goto("/#asep/full/2");
  await expect(page.locator("#recapcard .rct")).toHaveText("Previously on Hearth");
  const I = await introOf(page, "asep", 2);
  expect((await textOf(page.locator("#rcbody"))).startsWith(norm(I.prev))).toBe(true);
  await expect(page.locator("#rcbody .rcwhoh")).toHaveText("Who's who in this chapter");
  await expect(page.locator("#rcbody .rcwho li")).toHaveCount(I.who.length);
  await expect(page.getByRole("button", { name: /Where am I/ })).toHaveCount(0);
});

test("PMP's card still comes from its recaps, with no who's who list", async ({ page }) => {
  await page.goto("/#pmp/full/1");
  await expect(page.locator("#recapcard .rct")).toHaveText("Before you start");
  const before = await page.evaluate(() => window.HALCYON_RECAPS.ch[1].before);
  expect(await textOf(page.locator("#rcbody"))).toBe(norm(before));
  await expect(page.locator("#rcbody .rcwho, #rcbody .rcwhoh")).toHaveCount(0);
  await expect(page.locator("#chsheetbtn")).toHaveAttribute("aria-label", /Where am I/);
});

test("Listen on Danny's Logbook chapter 1 reads the open card's intro first, then the opening; a closed card is skipped", async ({ page }) => {
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#recapcard")).toHaveClass(/open/);
  await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 15_000 });
  expect(await page.evaluate(() => window.__nar.audio.src)).toMatch(/pages\/f1\/intro(\.[0-9a-f]+)?\.mp3/);
  await expect(page.locator("#narlabel")).toHaveText("Before you start");
  // the intro ends: on to the opening
  await page.evaluate(() => window.__nar.audio.dispatchEvent(new Event("ended")));
  await page.waitForFunction(() => window.__nar.page === "open", null, { timeout: 15_000 });
  expect(await page.evaluate(() => window.__nar.audio.src)).toMatch(/pages\/f1\/open(\.[0-9a-f]+)?\.mp3/);

  // the next visit the card stays closed (it opens itself only the first time): straight to the opening. Opened, the intro is first again; closed, skipped
  await open(page, "/#pilot/full/1");
  await expect(page.locator("#recapcard")).not.toHaveClass(/open/);
  await page.waitForFunction(() => window.__nar && window.__nar.page === "open", null, { timeout: 15_000 });
  await page.locator("#rctoggle").click();
  await page.waitForFunction(() => window.__nar.page === "intro", null, { timeout: 15_000 });
  await page.locator("#rctoggle").click();
  await page.waitForFunction(() => window.__nar.page === "open", null, { timeout: 15_000 });
});

test("a failed intros.js load leaves the chapter page working, with no card", async ({ page }) => {
  await page.route(/intros\.js/, r => r.abort());
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#page h1")).toBeVisible({ timeout: 40_000 });
  await expect(page.locator("#page")).toContainText("The lawyer read the will");
  await expect(page.locator("#recapcard")).toHaveCount(0);
});
