// UX step 3 (2026-11-30): the new frame. A bottom tab dock on a phone, one chapter sheet, a mini player that waits for Listen,
// three zones on a wide screen, and the Library as a cover grid.
import { test, expect } from "@playwright/test";
import { relist } from "./fixtures/relist.mjs"; // the first PMP book, listed (it was retired 2026-12-22)
const fresh = extra => ({ pos: 0, max: 0, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { "People": [0, 0], "Process": [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, ...extra });
const ch1Done = () => fresh({ pos: 99, max: 99, picks: { 0: 1, 1: 2, 2: 0, 3: 0, 4: 1, 5: 3, 6: 3, 7: 2, 8: 2, 9: 0, 10: 1, 11: 3 }, score: 24, doneAt: "2026-11-25T10:00:00.000Z" });
async function seed(page) { await page.goto("/#library"); await page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, { c201: ch1Done(), "lastplace.pmp": { t: "full", n: 2 }, course: "pmp" }) }
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#page h1, #page h2").first()).toBeVisible() }
const box = (page, sel) => page.locator(sel).first().evaluate(e => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height } });

test.describe("phone, 390px", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the dock: five tabs, never covers the page, lights on touch, hides for the keyboard", async ({ page }) => {
    await seed(page);
    await open(page, "/#pmp/full/2");
    const dock = page.locator("#usercard");
    await expect(dock.locator(".navbtn:visible")).toHaveText(["Library", "Book", "Listen", "Progress", "Profile"]);
    const d = await box(page, "#usercard");
    expect(Math.round(d.bottom)).toBe(844); // on the bottom edge
    for (const b of await dock.locator(".navbtn:visible").all()) expect((await b.boundingBox()).height).toBeGreaterThanOrEqual(44);
    // scrolled to the very end, the last thing on the page clears the dock and the Listen button above it
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);
    const last = await page.evaluate(() => { const els = [...document.querySelectorAll("#page .bar button, #page p, #page .btn")].filter(e => e.offsetParent); const r = els[els.length - 1].getBoundingClientRect(); return r.bottom });
    expect(last, "last line above the dock").toBeLessThanOrEqual(d.top);
    // a tab lights the moment a finger lands on it, before the next screen draws, with a pressed state
    const lit = await page.evaluate(() => { const b = document.getElementById("liblink"); b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch" })); return { on: b.classList.contains("on"), press: b.classList.contains("press"), book: document.getElementById("homelink").classList.contains("on") } });
    expect(lit).toEqual({ on: true, press: true, book: false });
    await page.locator("#liblink").click();
    await expect(page.locator("#page h1")).toHaveText("Your courses");
    await expect(page.locator("#liblink")).toHaveClass(/\bon\b/);
    // a text field with focus (the keyboard is up) hides the dock; leaving it brings the dock back
    await page.evaluate(() => { const i = document.createElement("input"); i.id = "kbdtest"; document.getElementById("page").prepend(i) });
    await page.locator("#kbdtest").focus();
    await expect(dock).toBeHidden();
    await page.locator("#kbdtest").blur();
    await expect(dock).toBeVisible();
    // signed out there is no dock (the sign in screen has none of these places)
    expect(await page.evaluate(() => getComputedStyle(document.body).paddingBottom)).not.toBe("0px");
  });

  test("the mini player waits for Listen, then opens the full player sheet", async ({ page }) => {
    await page.goto("/#pmp/full/1");
    await expect(page.locator("#page .chhead")).toBeVisible();
    const bar = page.locator("#narbar");
    // before Listen: a Listen button in the chapter header row, and nothing floating over the page
    await expect(bar).toHaveClass(/\bdormant\b/);
    await expect(page.locator("#chlisten")).toBeVisible();
    await expect(page.locator("#narplay")).toBeHidden();
    await expect(page.locator("#narexp")).toBeHidden();
    await expect(page.locator("#narfull")).toBeHidden();
    await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
    await page.waitForFunction(() => window.__nar && !window.__nar.audio.paused, null, { timeout: 15_000 });
    await expect(bar).not.toHaveClass(/\bdormant\b/);
    await expect(page.locator("#narexp")).toBeVisible();
    await expect(page.locator("#chlisten")).toBeHidden();
    const mini = await box(page, "#narmini");
    expect(Math.round(mini.height)).toBe(56);
    expect(mini.bottom, "mini player sits on the dock").toBeLessThanOrEqual((await box(page, "#usercard")).top + 1);
    await expect(page.locator("#nartitle")).toContainText("Ch 1");
    // tap the row: the sheet with seek, skips, speed, sleep, Keep going and Open audiobook
    await page.locator("#narexp").click();
    await expect(bar).toHaveClass(/\bopen\b/);
    for (const id of ["#narseek", "#narback", "#narfwd", "#narrate", "#narsleep", "#narauto", "#gohf", "#narplay"]) await expect(page.locator(id), id).toBeVisible();
    await expect(page.locator("#narback")).toHaveAttribute("aria-label", "Back 10 seconds");
    await expect(page.locator("#narfwd")).toHaveAttribute("aria-label", "Forward 30 seconds");
    await expect(page.locator("#gohf")).toHaveText("Open audiobook");
    await expect(page.locator("#narexp")).toHaveAttribute("aria-expanded", "true");
    const sheet = await box(page, "#narbar");
    expect(Math.round(sheet.bottom)).toBe(844);
    await page.keyboard.press("Escape");
    await expect(bar).not.toHaveClass(/\bopen\b/);
    await expect(page.locator("#narexp")).toBeFocused();
    await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click(); // pause
    await expect(page.locator("#narplay")).toHaveText("▶ Listen");
    await expect(bar, "once heard, the mini player stays for the session").not.toHaveClass(/\bdormant\b/);
  });

  test("one chapter sheet: Where am I, Story so far and Contents, opened from the header", async ({ page }) => {
    await seed(page);
    await open(page, "/#pmp/full/2");
    const head = page.locator("#page .chhead");
    await expect(head).toBeVisible();
    expect((await head.boundingBox()).height, "one row, and Where am I? under it on a phone (2026-12-24)").toBeLessThan(116);
    await expect(head.locator("#wherebtn")).toHaveText("Where am I?");
    await expect(page.locator("#page .chmap, #page .stepnav, #page details.contents")).toHaveCount(0);
    await expect(page.locator("#chsheetbtn")).toContainText(/^1 of \d+/);
    await page.locator("#chsheetbtn").click();
    const panel = page.locator("#wpanel");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("tab")).toHaveText(["Where am I?", "Story so far", "Contents"]);
    await expect(page.locator("#wtab-where")).toHaveAttribute("aria-selected", "true");
    await page.locator("#wtab-contents").click();
    await expect(page.locator("#wtab-contents")).toHaveAttribute("aria-selected", "true");
    await expect(panel.locator(".secs .sec.now")).toContainText("Opening");
    // arrow keys move between tabs
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator("#wtab-story")).toBeFocused();
    await expect(page.locator("#wstory")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
    await expect(page.locator("#chsheetbtn")).toBeFocused();
    // Contents jumps: the lesson, and the header says where you are
    await page.locator("#chsheetbtn").click();
    await page.locator("#wtab-contents").click();
    await page.locator("#wpanel .secs [data-sec='1']").click();
    await expect(panel).toHaveCount(0);
    await expect(page.locator("#chsheetbtn")).toContainText(/^2 of \d+/);
  });

  test("Settings: Focus mode and Ambience in a sheet opened from Profile", async ({ page }) => {
    await page.goto("/#me");
    await page.locator("#mesettings").click();
    const sheet = page.locator("#setsheet");
    await expect(sheet).toBeVisible();
    await expect(page.locator("#storytoggle")).toBeVisible();
    await expect(page.locator("#ambtoggle")).toBeVisible();
    await expect(page.locator("#setworld")).toBeVisible();
    await expect(page.locator("#sethelp")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(page.locator("#mesettings")).toBeFocused();
    await page.locator("#mesettings").click();
    await page.locator("#sethelp").click();
    await expect(sheet).toBeHidden();
    await expect(page.locator("#page h1")).toHaveText("How to use it");
  });
});

test.describe("wide screens", () => {
  test("1440: three zones, the reader holds about 66 characters a line, the side panel follows the page", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await seed(page);
    await open(page, "/#pmp/full/2");
    const [l, m, r] = [await box(page, ".tophead"), await box(page, "#page"), await box(page, ".rail")];
    expect(l.right).toBeLessThanOrEqual(m.left);
    expect(m.right).toBeLessThanOrEqual(r.left);
    expect(l.width).toBeGreaterThan(200); expect(l.width).toBeLessThan(280);
    expect(r.width).toBeGreaterThan(260); expect(r.width).toBeLessThan(360);
    // centered: the space left of the frame and right of it match
    expect(Math.abs(l.left - (1440 - r.right))).toBeLessThan(40);
    // the player docks under the reader, not across the page
    await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
    await expect(page.locator("#narbar")).not.toHaveClass(/\bdormant\b/);
    const nb = await box(page, "#narmini");
    const pg = await box(page, "#page");
    expect(Math.abs(nb.left - pg.left)).toBeLessThan(2); expect(Math.abs(nb.width - pg.width)).toBeLessThan(2);
    await page.locator("#chlisten, #narplay").filter({ visible: true }).first().click();
    await page.locator("#rctoggle").click(); // the Previously card out of the way: measure the story itself
    await page.locator("#fnext").click();
    const cpl = await page.evaluate(() => {
      const per = []; for (const p of [...document.querySelectorAll("#page .story p")].slice(0, 8)) {
        const t = p.firstChild && p.textContent; if (!t || t.length < 200) continue;
        const rows = new Map(), walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), rg = document.createRange();
        for (let n = walk.nextNode(); n; n = walk.nextNode()) for (let i = 0; i < n.length; i++) { rg.setStart(n, i); rg.setEnd(n, i + 1); const rc = rg.getClientRects()[0]; if (!rc) continue; const k = Math.round(rc.top); rows.set(k, (rows.get(k) || 0) + 1) }
        const c = [...rows.values()]; c.pop(); per.push(...c) }
      per.sort((a, b) => a - b); return per[Math.floor(per.length / 2)] });
    expect(cpl, "characters per line").toBeGreaterThanOrEqual(58);
    expect(cpl).toBeLessThanOrEqual(74);
    // the side panel: mission meters at the top, then this page's panel
    await expect(page.locator("#ctx")).toBeVisible();
    expect((await box(page, ".statecard")).top).toBeLessThan((await box(page, "#ctx")).top);
    // a decision: after a pick the outcome sits beside the options
    for (let i = 0; i < 8 && !(await page.locator("#page .choice").count()); i++) await page.locator("#fnext, #next").first().click();
    await page.locator("#page .choice").first().click();
    await expect(page.locator("#ctx .outcome")).toBeVisible();
    await expect(page.locator("#page .outcome")).toHaveCount(0);
    const [o, c] = [await box(page, "#ctx .outcome"), await box(page, "#page .choice")];
    expect(o.left).toBeGreaterThan(c.right);
    await page.locator("#ctx #next").click();
    await expect(page.locator("#ctx .outcome")).toHaveCount(0);
    // narrower: the outcome goes back under the options, in the page
    await page.locator("#chsheetbtn").click(); await page.locator("#wtab-contents").click();
    await page.locator("#wpanel .secs .sec", { hasText: /^Decision 1:/ }).click();
    await expect(page.locator("#ctx .outcome")).toBeVisible();
    await page.setViewportSize({ width: 1000, height: 900 });
    await expect(page.locator("#page .outcome")).toBeVisible();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator("#ctx .outcome")).toBeVisible();
    // the quiz: an answered list and the count
    await page.locator("#chsheetbtn").click(); await page.locator("#wtab-contents").click();
    await page.locator("#wpanel .secs .sec", { hasText: /^Quiz/ }).click();
    await expect(page.locator("#ctx .qnav .qnb").first()).toBeVisible();
    await expect(page.locator("#qnavsum")).toContainText("0 of");
    await page.locator("#page fieldset.qitem").first().locator("label.qopt").first().click();
    await expect(page.locator("#qnavsum")).toContainText("1 of");
    await expect(page.locator("#ctx .qnb").first()).toHaveClass(/\bdone\b/);
  });

  for (const [w, cols] of [[1440, 3], [1920, 4]]) test(`Library at ${w}: a Continue row, then ${cols} covers across`, async ({ page }) => {
    await relist(page);
    await page.setViewportSize({ width: w, height: 1000 });
    await seed(page);
    await open(page, "/#library");
    await expect(page.locator("#libcont")).toBeVisible();
    await expect(page.locator("#libcont")).toContainText("The Halcyon Launch");
    const n = await page.locator("#page .libgrid").evaluate(g => getComputedStyle(g).gridTemplateColumns.split(" ").length);
    expect(n).toBe(cols);
    // art, not emoji: PMP's cover is its chapter art
    await expect(page.locator('.libcard[data-course="pmp"] .libcover img')).toHaveAttribute("src", /art\/v2\/full-ch01\.svg$/);
    expect(await page.locator("#page .libart").count()).toBe(0);
    // a book with progress says so (it said "Not started" at 5 percent)
    await expect(page.locator('.libcard[data-course="pmp"] .libstate')).not.toContainText("Not started");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });

  test("1440 Audiobook: chapters on the left, the follow-along in the middle, bookmarks on the right", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await seed(page);
    await open(page, "/#pmp/listen");
    await expect(page.locator("#page h1")).toHaveText("Audiobook");
    await expect(page.locator("#page .kicker")).toHaveCount(0); // no "Audiobook / Audiobook"
    await expect(page.locator("#lbook .brows")).toBeVisible();
    await expect(page.locator('#lbook .brow[data-b="2"]')).toHaveClass(/\bhere\b/); // the chapter you're on
    await expect(page.locator("#ctx")).toBeVisible();
    await expect(page.locator("#ctx .ctxh")).toHaveText("Bookmarks");
    const [l, m, r] = [await box(page, "#lbook"), await box(page, "#page"), await box(page, "#ctx")];
    expect(l.right).toBeLessThan(m.left); expect(m.right).toBeLessThan(r.left);
    // the chapter list goes back in the page on a phone
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("#page .brows")).toBeVisible();
  });

  test("book home: the current chapter is marked, and one main way in", async ({ page }) => {
    await seed(page);
    await open(page, "/#pmp/home");
    await expect(page.locator('.ctile[data-open="full:2"]')).toHaveClass(/\bnow\b/);
    await expect(page.locator('.ctile[data-open="full:2"] .cs')).toHaveText("Now");
    await expect(page.locator("#page .hero")).toHaveCount(1);
    await expect(page.locator("#page .handsfree")).toHaveCount(0);
    await expect(page.locator("#planbtn")).toHaveCount(0); // the plan points at the same chapter as Continue
  });

  test("mission meters at a neutral 50 aren't amber; the exam areas never repeat a number or draw leaders", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await seed(page);
    await open(page, "/#pmp/full/2");
    const fills = await page.locator("#meters .track span").evaluateAll(es => es.map(e => e.style.background));
    expect(fills.every(f => f === "var(--muted)")).toBe(true);
    const areas = await page.locator("#domains .dom-row .prog").allTextContents();
    for (const a of areas) { expect(a).not.toMatch(/·/); const m = a.match(/(\d+%)[^\d]+(\d+%)/); if (m) expect(m[1]).not.toBe(m[2]) }
  });
});
