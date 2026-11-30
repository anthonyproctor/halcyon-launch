// UX cleanup step 1 (2026-11-30): the quiz Check with blanks and with every answer, the signed out view, and where a page turn lands.
import { test, expect } from "@playwright/test";
import { goSec, secNow, openContents, openStory, openPlayer } from "./fixtures/frame.mjs";

const fresh = extra => ({ pos: 0, max: 0, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { "People": [0, 0], "Process": [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, ...extra });
const ch1Done = () => fresh({ pos: 99, max: 99, picks: { 0: 1, 1: 2, 2: 0, 3: 0, 4: 1, 5: 3, 6: 3, 7: 2, 8: 2, 9: 0, 10: 1, 11: 3 }, doneAt: "2026-11-25T10:00:00.000Z" });
async function seed(page, kv) { await page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, kv) }
async function open(page, route) { await page.goto("about:blank"); await page.goto(route) }
const noDialogs = page => page.on("dialog", d => { throw new Error("a browser dialog opened: " + d.message()) });
const inView = loc => loc.evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight && r.bottom > 0 });

async function openQuiz(page) {
  await page.goto("/#library"); await seed(page, { c201: ch1Done(), "lastplace.pmp": { t: "full", n: 2 } });
  await open(page, "/#pmp/full/2");
  await openContents(page);
  await page.locator("#wpanel .secs button", { hasText: /quiz/i }).first().click();
  await expect(page.locator("#quizform")).toBeVisible();
  return page.evaluate(() => [...new Set([...document.querySelectorAll("#quizform input[type=radio]")].map(r => r.name))]);
}

test("quiz Check with a blank: names the question, marks it, goes to it, and no browser dialog", async ({ page }) => {
  noDialogs(page);
  const names = await openQuiz(page);
  expect(names.length).toBeGreaterThan(2);
  for (const n of names.slice(0, -1)) await page.locator(`#quizform input[name="${n}"]`).first().check({ force: true });
  const last = names.length;
  const btn = page.locator("#quizform button[type=submit]");
  await btn.scrollIntoViewIfNeeded(); await btn.click();
  await expect(page.locator("#qerr [role=alert]")).toContainText(`Question ${last} isn't answered.`);
  const blank = page.locator("#quizform fieldset.qitem").nth(last - 1);
  await expect(blank).toHaveClass(/qblank/);
  await expect(blank.locator(".qblanknote")).toHaveText(`Question ${last} isn't answered yet.`);
  await expect.poll(() => inView(blank)).toBe(true);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("halcyon.c202") || "{}").quiz || null)).toBeNull(); // nothing scored

  // answering it clears the mark and the message
  await blank.locator("input[type=radio]").first().check({ force: true });
  await expect(blank).not.toHaveClass(/qblank/);
  await expect(page.locator("#qerr")).toBeEmpty();
});

test("quiz Check anyway still scores with blanks, and two blanks are both named", async ({ page }) => {
  noDialogs(page);
  const names = await openQuiz(page);
  for (const n of names.slice(2)) await page.locator(`#quizform input[name="${n}"]`).first().check({ force: true });
  await page.locator("#quizform button[type=submit]").click();
  await expect(page.locator("#qerr [role=alert]")).toContainText("Questions 1 and 2 aren't answered.");
  await expect.poll(() => inView(page.locator("#quizform fieldset.qitem").first())).toBe(true);
  await page.locator("#qanyway").click();
  await expect(page.locator("#qscore")).toBeVisible();
});

test("quiz Check with every answer lands on the score, not the page top", async ({ page }) => {
  noDialogs(page);
  const names = await openQuiz(page);
  for (const n of names) await page.locator(`#quizform input[name="${n}"]`).first().check({ force: true });
  const btn = page.locator("#quizform button[type=submit]");
  await btn.scrollIntoViewIfNeeded(); await btn.click();
  const score = page.locator("#qscore");
  await expect(score).toContainText(`of ${names.length}`);
  await expect.poll(() => inView(score)).toBe(true);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(1000);
  await expect(score).toBeFocused();
});

test("a page turn lands on the new step, not the page top", async ({ page }) => {
  noDialogs(page);
  await page.goto("/#library"); await seed(page, { c201: ch1Done(), "lastplace.pmp": { t: "full", n: 2 } });
  await open(page, "/#pmp/full/2");
  await page.locator("#fnext").click();
  const start = page.locator("#stepstart");
  await expect.poll(() => start.evaluate(e => Math.round(e.getBoundingClientRect().top)), { timeout: 5000 }).toBeLessThan(40);
  expect(await start.evaluate(e => e.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  // UX step 3: no nav above the page on a phone and the chapter header is one row, so the step starts near the top; the header row stays in view
  await expect(page.locator("#chhead")).toBeInViewport();
  await expect(page.locator("#page .kicker").first()).toBeVisible();
});

// Signed out needs the online path: any host but localhost runs it. halcyon.test is served from the local test server by page.route,
// and /api/auth answers {user:null} after a delay, like a slow phone.
test("signed out: only the sign in card, never the app's nav, rail or empty panels first", async ({ page, baseURL }) => {
  noDialogs(page);
  const seen = [];
  await page.route("http://halcyon.test/**", async route => {
    const u = new URL(route.request().url());
    if (u.pathname.startsWith("/api/")) {
      await new Promise(ok => setTimeout(ok, 600));
      if (u.searchParams.get("action") === "me") return route.fulfill({ status: 200, contentType: "application/json", body: '{"user":null}' });
      return route.fulfill({ status: 404, contentType: "application/json", body: "{}" });
    }
    const r = await route.fetch({ url: baseURL + u.pathname + u.search });
    return route.fulfill({ response: r });
  });
  await page.goto("http://halcyon.test/", { waitUntil: "domcontentloaded" });
  // while the server hasn't answered: nothing of the app shows
  for (let i = 0; i < 4; i++) {
    seen.push(await page.evaluate(() => ({ nav: !!document.querySelector("#usercard")?.offsetParent, rail: !!document.querySelector(".rail")?.offsetParent, page: !!document.querySelector("#page")?.offsetParent, auth: !!document.querySelector("#authform") })));
    await page.waitForTimeout(100);
  }
  await expect(page.locator("#authform")).toBeVisible();
  for (const s of seen) if (!s.auth) expect(s).toEqual({ nav: false, rail: false, page: false, auth: false });
  await expect(page.locator("#usercard")).toBeHidden();
  await expect(page.locator(".rail")).toBeHidden();
  await expect(page.locator("#signout")).toBeHidden();
  await expect(page.locator("#page h1")).toHaveText("Sign in");
  expect(await page.evaluate(() => document.documentElement.classList.contains("booting"))).toBe(false);
});

test("a hung server with no saved sign in ends on a retry message, not a blank page", async ({ page, baseURL }) => {
  test.setTimeout(30000);
  await page.route("http://halcyon.test/**", async route => {
    const u = new URL(route.request().url());
    if (u.pathname.startsWith("/api/")) return; // never answers
    const r = await route.fetch({ url: baseURL + u.pathname + u.search });
    return route.fulfill({ response: r });
  });
  await page.goto("http://halcyon.test/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#page h1")).toHaveText("Can't reach Halcyon", { timeout: 15000 });
  await expect(page.locator(".rail")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.classList.contains("booting"))).toBe(false);
});

test("local test mode still boots straight into the app", async ({ page }) => {
  noDialogs(page);
  await open(page, "/#library");
  await expect(page.locator("#usercard")).toBeVisible();
  await expect(page.locator("#signout")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.classList.contains("booting"))).toBe(false);
});
