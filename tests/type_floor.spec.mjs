// UX step 2 (2026-11-30): the type floor. At 390px nothing a reader can see renders under 16px, and every size is one of the six
// named steps in css/tokens.css (--fs-meta 16, --fs-ui 17, --fs-read 19, --fs-lead 21, --fs-title 25, --fs-display 32 on a phone).
// Not checked: the ID cards on the profile page (an object drawn to its own width, like the badge art), and text inside SVG figures
// (sized in the figure's own units, so its px size says nothing about what you see).
import { test, expect } from "@playwright/test";
import { goSec, secNow, openContents, openStory, openPlayer } from "./fixtures/frame.mjs";

const SCALE = [16, 17, 19, 21, 25, 32];
const fresh = extra => ({ pos: 0, max: 0, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { "People": [0, 0], "Process": [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, ...extra });
const ch1Done = () => fresh({ pos: 99, max: 99, picks: { 0: 1, 1: 2, 2: 0, 3: 0, 4: 1, 5: 3, 6: 3, 7: 2, 8: 2, 9: 0, 10: 1, 11: 3 }, score: 24, doneAt: "2026-11-25T10:00:00.000Z" });
async function seed(page) { await page.goto("/#library"); await page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, { c201: ch1Done(), "lastplace.pmp": { t: "full", n: 2 }, course: "pmp" }) }
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#page h1, #page h2").first()).toBeVisible() }

// every element that owns visible text: its computed size, and where it is
function sizes() {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (!el || seen.has(el)) continue; seen.add(el);
    if (el.closest("svg, .idcard, script, style, option, [hidden], [aria-hidden=true]")) continue;
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    if (!r.width || !r.height || s.visibility === "hidden" || +s.opacity === 0 || el.closest("details:not([open]) > :not(summary)")) continue;
    out.push({ px: parseFloat(s.fontSize), sel: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).join(".") : ""), text: n.textContent.trim().slice(0, 40) });
  }
  // generated text (::before chips like the speaker names in a story)
  for (const el of document.querySelectorAll("#page .said[data-who]")) {
    const b = getComputedStyle(el, "::before");
    if (b.content && b.content !== "none" && b.display !== "none") out.push({ px: parseFloat(b.fontSize), sel: "said::before", text: el.dataset.who });
  }
  return out;
}
const BAD = [];
async function check(page, where) {
  const all = await page.evaluate(sizes);
  expect(all.length, `${where}: found text`).toBeGreaterThan(5);
  const bad = all.filter(x => x.px < 16 || !SCALE.some(s => Math.abs(s - x.px) < 0.05));
  const seen = new Set(); // one line per size and selector, so a long list stays readable
  for (const x of bad) { const k = `${where}: ${x.px}px ${x.sel}`; if (!seen.has(k)) { seen.add(k); BAD.push(`${k} "${x.text}"`) } }
}

test.describe("type floor at 390px", () => {
  test.beforeEach(() => { BAD.length = 0 });
  test.use({ viewport: { width: 390, height: 844 } });
  for (const scheme of ["light", "dark"]) test(`library, book home, chapter, decision and outcome, quiz, audiobook, progress, profile, world (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await seed(page);
    for (const [where, route] of [["library", "/#library"], ["book home", "/#pmp/home"], ["chapter", "/#pmp/full/2"], ["audiobook", "/#pmp/listen"], ["progress", "/#pmp/progress"], ["profile", "/#me"], ["world", "/#pmp/cast"], ["help", "/#guide"]]) {
      await open(page, route); await check(page, where);
    }
    // a decision, then its outcome
    await open(page, "/#pmp/full/2");
    for (let i = 0; i < 8 && !(await page.locator("#page .choice").count()); i++) { await page.locator("#fnext, #next").first().click(); await page.waitForTimeout(150) }
    await expect(page.locator("#page .choice").first()).toBeVisible();
    await check(page, "decision");
    await page.locator("#page .choice").nth(1).click();
    await expect(page.locator("#page .outcome")).toBeVisible();
    await check(page, "outcome");
    // the quiz
    await open(page, "/#pmp/full/2");
    await openContents(page);
    await page.locator("#wpanel .secs button", { hasText: /quiz/i }).first().click();
    await expect(page.locator("#quizform")).toBeVisible();
    await check(page, "quiz");
    expect(BAD).toEqual([]);
  });
});
