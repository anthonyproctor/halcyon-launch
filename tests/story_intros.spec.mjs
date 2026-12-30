// Intros card (2026-12-03): a course with no recaps but a spoken intros.js (courses.js intros) shows its chapter's intro as the opening
// page card: "Before you start" on chapter 1, "Previously on <book>" after, the prev lines, then who's who. Where am I? falls back to
// the same words (2026-12-24, tests/catch_up.spec.mjs); Story so far, the resume card and the notes need a recaps file. Listen on the opening page reads the card first (the intro clip), open or closed, then the opening, unless the reader's saved spot is past it.
// Expected text comes from the course's intros.js itself, never from the engine's DOM.
import { test, expect } from "@playwright/test";
// 2026-12-20: the chapter 1 tests run on Hearth (asep), not pilot. Pilot ch1 is the new Payload chapter: its intro card has no prev
// lines (only who's who) and it has no audio yet, so it can't show Listen reading the card.

// since 12/30 every shelf book has a recaps file too: it's kept from coming here, so these stay the tests of a book that only has its intros
test.beforeEach(({ page }) => page.route(/\/courses\/[a-z0-9]+\/recaps\.js/, r => r.fulfill({ status: 404, body: "" })));
const textOf = loc => loc.evaluate(e => e.innerText.replace(/\s+/g, " ").trim());
const norm = a => a.join(" ").replace(/\s+/g, " ").trim();
const introOf = (page, id, n) => page.evaluate(([id, n]) => window.HALCYON_INTROS[id][n], [id, n]);
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); }

test("Hearth chapter 1 opens with a Before you start card from intros.js, and Where am I? beside it", async ({ page }) => {
  await page.goto("/#asep/full/1");
  await expect(page.locator("#recapcard .rct")).toHaveText("Before you start", { timeout: 30_000 }) // first test of the file: a cold server under a parallel full run can take past 15 s;
  await expect(page.locator("#recapcard")).toHaveClass(/open/); // the first time, it opens itself
  const I = await introOf(page, "asep", 1);
  const body = await textOf(page.locator("#rcbody"));
  expect(body.startsWith(norm(I.prev)), "the prev lines, in order").toBe(true);
  await expect(page.locator("#rcbody .rcwhoh")).toHaveText("The people you'll hear from first");
  await expect(page.locator("#rcbody .rcwho li")).toHaveCount(I.who.length);
  await expect(page.locator("#rcbody .rcwho li").first()).toHaveText(`${I.who[0][0]}. ${I.who[0][1]}`);
  // the card comes before the opening
  const order = await page.evaluate(() => { const c = document.getElementById("recapcard"), h = document.querySelector("#page h1"); return !!(c && h && (c.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING)) });
  expect(order).toBe(true);
  // Where am I? is there by name; none of the features that need a recaps file
  await expect(page.locator("#wherebtn")).toHaveText("Where am I?");
  await expect(page.getByRole("button", { name: /Story so far/ })).toHaveCount(0);
  await expect(page.locator("#wherecard")).toBeHidden();
  await expect(page.locator("#rcatch, .rnote, .rback")).toHaveCount(0);

  // Hide is remembered on the next visit
  await page.locator("#rctoggle").click();
  await expect(page.locator("#rcbody")).toBeHidden();
  await open(page, "/#asep/full/1");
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
  await expect(page.locator("#wherebtn")).toHaveText("Where am I?");
});

test("PMP's card still comes from its recaps, with no who's who list", async ({ page }) => {
  await page.goto("/#pmp/full/1");
  await expect(page.locator("#recapcard .rct")).toHaveText("Before you start");
  const before = await page.evaluate(() => window.HALCYON_RECAPS.ch[1].before);
  expect(await textOf(page.locator("#rcbody"))).toBe(norm(before));
  await expect(page.locator("#rcbody .rcwho, #rcbody .rcwhoh")).toHaveCount(0);
  await expect(page.locator("#chsheetbtn")).toHaveAttribute("aria-label", /Where am I/);
});

test("Listen on Hearth chapter 1 reads the card's intro first, then the opening", async ({ page }) => {
  await page.goto("/#asep/full/1");
  await expect(page.locator("#recapcard")).toHaveClass(/open/);
  await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 15_000 });
  expect(await page.evaluate(() => window.__nar.audio.src)).toMatch(/pages\/f1\/intro(\.[0-9a-f]+)?\.mp3/);
  await expect(page.locator("#narlabel")).toHaveText("Before you start");
  // the intro ends: on to the opening
  await page.evaluate(() => window.__nar.audio.dispatchEvent(new Event("ended")));
  await page.waitForFunction(() => window.__nar.page === "open", null, { timeout: 15_000 });
  expect(await page.evaluate(() => window.__nar.audio.src)).toMatch(/pages\/f1\/open(\.[0-9a-f]+)?\.mp3/);
});

// Anthony, 2026-12-08: he'd closed the card once (that's remembered) and Listen on chapter 1 skipped Before you start. The rule now: from the
// top of the opening, nothing played yet, the intro plays first whether the card is open or closed. Closing the card doesn't skip it.
test("with the card closed, Listen on chapter 1 still plays Before you start first", async ({ page }) => {
  await page.goto("/#asep/full/1");
  await expect(page.locator("#recapcard")).toHaveClass(/open/);
  await page.locator("#rctoggle").click(); // closed, and remembered
  await expect(page.locator("#rcbody")).toBeHidden();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.__nar.page), "closing the card doesn't skip the intro").toBe("intro");
  await open(page, "/#asep/full/1");
  await expect(page.locator("#recapcard")).not.toHaveClass(/open/);
  await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 15_000 });
  await expect(page.locator("#narlabel")).toHaveText("Before you start");
  await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
  await page.waitForFunction(() => !window.__nar.audio.paused && window.__nar.page === "intro", null, { timeout: 15_000 });
  expect(await page.evaluate(() => window.__nar.audio.src)).toMatch(/pages\/f1\/intro(\.[0-9a-f]+)?\.mp3/);
  // the card opens on screen so the follow along shows: a word in it lights up
  await expect(page.locator("#recapcard")).toHaveClass(/open/);
  await expect(page.locator("#rcbody")).toBeVisible();
  await page.evaluate(() => { const a = window.__nar.audio; a.currentTime = 3 });
  await expect(page.locator("#rcbody .w.hl")).toHaveCount(1, { timeout: 10_000 });
  // not remembered: the next visit it's closed again
  await page.locator("#narplay").click();
  await open(page, "/#asep/full/1");
  await expect(page.locator("#recapcard")).not.toHaveClass(/open/);
  // the same for Previously on a later chapter
  await page.goto("/#asep/full/2");
  await expect(page.locator("#recapcard .rct")).toHaveText("Previously on Hearth");
  if (await page.locator("#recapcard.open").count()) await page.locator("#rctoggle").click();
  await open(page, "/#asep/full/2");
  await expect(page.locator("#recapcard")).toBeAttached({ timeout: 15_000 });
  await expect(page.locator("#recapcard")).not.toHaveClass(/open/);
  const hasIntro = await page.waitForFunction(() => window.__nar && window.__nar.timings.f2 && window.__nar.page, null, { timeout: 15_000 }).then(() => page.evaluate(() => !!window.__nar.timings.f2.intro));
  if (hasIntro) expect(await page.evaluate(() => window.__nar.page)).toBe("intro");
});

test("a reader with a saved spot past the intro resumes there, card or no card", async ({ page }) => {
  await page.goto("/#asep/full/1");
  await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 15_000 });
  await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
  await page.waitForFunction(() => !window.__nar.audio.paused, null, { timeout: 15_000 });
  // past the intro: into the opening, 20 s in, then pause (the pause saves the spot)
  await page.evaluate(() => window.__nar.audio.dispatchEvent(new Event("ended")));
  await page.waitForFunction(() => window.__nar.page === "open" && !window.__nar.audio.paused && window.__nar.audio.duration > 25, null, { timeout: 15_000 });
  await page.evaluate(() => new Promise(ok => { const a = window.__nar.audio; a.addEventListener("seeked", () => ok(), { once: true }); a.currentTime = 20; setTimeout(ok, 3000) }));
  await page.locator("#narplay").click();
  await page.waitForFunction(() => window.__nar.audio.paused, null, { timeout: 10_000 });
  // back later, the card open: the opening, at the saved spot (2 s before it), not the intro
  await open(page, "/#asep/full/1");
  await page.waitForFunction(() => window.__nar && window.__nar.page === "open", null, { timeout: 15_000 });
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.__nar.page)).toBe("open");
  await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
  await expect.poll(() => page.evaluate(() => window.__nar.audio.currentTime), { timeout: 15_000 }).toBeGreaterThan(17);
  expect(await page.evaluate(() => window.__nar.audio.currentTime)).toBeLessThan(23);
});

test("a failed intros.js load leaves the chapter page working, with no intro card", async ({ page }) => {
  await page.route(/intros\.js/, r => r.abort());
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#page h1")).toBeVisible({ timeout: 40_000 });
  await expect(page.locator("#page")).toContainText("First light, on top of the Hourglass"); // Payload ch1's opening (2026-12-20)
  await expect(page.locator("#page")).not.toContainText("Jules Brody, Dex Mahler"); // the intro card's cast list. Payload has recaps since 2026-12-24, so its recap card shows instead
});

// 12/14: a book that loads whole first (its home page, Continue, a resume) skipped intros.js, so the card never came.
// Open each book from its home page, never by a chapter address, and the card is there.
for (const [id, n, title] of [["asep", 1, "Before you start"], ["lsat", 3, /^Previously on /]]) { // lsat ch3, not pilot ch3: pilot has only ch1 out since 2026-12-20
  test(`${id} chapter ${n} opened from the book's home page still shows its intro card`, async ({ page }) => {
    await page.goto(`/#${id}`);
    await page.waitForSelector("#page h1");
    await expect.poll(() => page.evaluate(() => document.querySelectorAll("[data-open]").length), { timeout: 30_000 }).toBeGreaterThan(0);
    await page.waitForTimeout(1500); // let the whole book finish loading behind the home page, the path that skipped the intros
    await page.locator(`[data-open="full:${n}"]`).first().click();
    await expect(page.locator("#recapcard .rct")).toHaveText(title, { timeout: 15_000 });
  });
}
