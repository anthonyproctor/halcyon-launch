// UX step 5 (2026-11-30): a fast first open. A chapter page loads its book's core, its own chapter and the recaps, and draws; the rest of
// the book comes behind it. The Library needs no chapters at all. Anything that counts the whole book (progress, the rail's exam areas and
// chapter list, a debrief, badges, readiness) waits for every chapter, so no number on screen or written is ever made from part of a book.
// The address asked for last always wins, however slowly the files of an earlier one come. The worker side is in offline.spec.mjs.
import { test, expect } from "@playwright/test";
import { seedMe } from "./fixtures/me_seed.mjs";
import { relist } from "./fixtures/relist.mjs"; // the first PMP book, listed (it was retired 2026-12-22)
const fresh = extra => ({ pos: 0, max: 0, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { "People": [0, 0], "Process": [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, ...extra });
const noErrors = page => { const errs = []; page.on("pageerror", e => errs.push(e.message)); return errs };
// a page on the site that runs no engine, so storage can be seeded before the app first opens
async function seeded(page, extra = {}) {
  await page.goto("/robots.txt");
  await page.evaluate(seedMe, { lead: "pmp" });
  // chapters 1 to 3 finished as a reader's device saves them (me_seed's chapter records are for the profile page and carry no exam areas)
  const done = n => fresh({ pos: 999, max: 999, picks: Object.fromEntries([...Array(12).keys()].map(i => [i, (i + n) % 4])), score: 20 + n, dom: { "People": [9, 12], "Process": [12 + n, 18], "Business Environment": [6, 9] }, doneAt: `2026-11-0${n}T10:00:00.000Z` });
  await page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, { c201: done(1), c202: done(2), c203: done(3), cur: 204, "lastplace.pmp": { t: "full", n: 4 }, c204: fresh({ pos: 3, max: 3 }), ...extra });
}
// hold every PMP chapter file but the ones named, and PMP's later files; returns release()
async function holdPmp(page, keep = [4]) {
  let release; const held = new Promise(ok => release = ok); const asked = [];
  const keepRe = new RegExp(`/full/v2/ch(${keep.map(n => String(n).padStart(2, "0")).join("|")})\\.js$`);
  await page.route(/\/(full\/v2\/ch\d+\.js|courses\/pmp\/(guide|review)\.js)$/, async r => { const u = new URL(r.request().url()).pathname; if (keepRe.test(u)) return r.continue(); asked.push(u); await held; try { await r.continue() } catch (e) {} });
  return { release, asked };
}
const DCL = { waitUntil: "domcontentloaded" }; // held chapter files would hold the load event
const loaded = page => page.evaluate(() => (window.HALCYON_FULL || []).length);
// what a page that had the whole book from the start shows, for the same seed
async function control(browser, route, read) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(); await relist(p);
  await seeded(p); await p.goto(route); const out = await read(p); await ctx.close(); return out;
}
const railRead = async p => {
  await expect(p.locator("#bookbar .bpline")).toContainText("%");
  return { bar: await p.locator("#bookbar").textContent(), domains: await p.locator("#domains").textContent(), chapters: (await p.locator("#chapters .chaprow").allTextContents()).join("|") };
};
const libRead = async p => {
  await expect(p.locator('.libcard[data-course="pmp"] .libbp .prog')).toContainText("%");
  return { card: await p.locator('.libcard[data-course="pmp"] .libbp').textContent(), cont: await p.locator("#page .contcard").first().innerHTML() };
};

test("a chapter page draws before the rest of its book arrives, and the rest fills in with the same numbers as a full load", async ({ page, browser }) => {
  const errs = noErrors(page);
  await seeded(page);
  const H = await holdPmp(page, [4]);
  await page.goto("/#pmp/full/4", DCL);
  await expect(page.locator("#page h1, #page h2").first()).toBeVisible();
  await expect(page.locator("#chhead .cht")).toHaveText("The Valve");
  expect(await loaded(page)).toBe(1); // only chapter 4 is in
  expect(H.asked.length).toBeGreaterThan(10); // the rest were asked for, behind the first screen
  // the parts that count the whole book say they're loading, with no number
  await expect(page.locator("#bookbar")).toContainText("Loading the rest of the book");
  await expect(page.locator("#bookbar")).not.toContainText("%");
  await expect(page.locator("#fold-areas")).toBeHidden();
  await expect(page.locator("#chapters")).toContainText("Loading the rest of the book");
  await expect(page.locator("#chapters .chaprow")).toHaveCount(0);
  H.release();
  await expect.poll(() => loaded(page)).toBe(15);
  const got = await railRead(page);
  await expect(page.locator("#fold-areas")).toBeAttached();
  expect(await page.locator("#fold-areas").evaluate(e => e.hidden)).toBe(false);
  expect(got).toEqual(await control(browser, "/#pmp/full/4", railRead));
  await expect(page.locator("#chsheetbtn .chpos")).toHaveText(/^4 of \d+$/); // the saved place in the chapter
  expect(errs).toEqual([]);
});

test("a chapter's debrief waits for the whole book, then names the next chapter", async ({ page }) => {
  const errs = noErrors(page);
  await seeded(page, { c204: fresh({ pos: 999, max: 999, picks: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0 } }) });
  const H = await holdPmp(page, [4]);
  await page.goto("/#pmp/full/4", DCL);
  await expect(page.locator("#page .mockwait")).toHaveText("Loading the rest of the book");
  await expect(page.locator("#page h1")).toHaveText("The Valve");
  await expect(page.locator("#nextch")).toHaveCount(0);
  H.release();
  await expect(page.locator("#nextch")).toHaveText(/^Chapter 5: /);
  await expect(page.locator("#page .mockwait")).toHaveCount(0);
  expect(errs).toEqual([]);
});

test("progress and badge numbers are never made from part of a book: the Library waits, badges are checked once it's whole", async ({ page, browser }) => {
  await relist(page);
  const errs = noErrors(page);
  await seeded(page);
  await page.evaluate(() => localStorage.removeItem("halcyon.c908")); // no badges record: the first check writes one
  // every % PMP's Library card, its Continue card or the progress card shows, and every badges write, with how many chapters were in then
  await page.addInitScript(() => {
    const L = window.__seen = [], W = window.__writes = [], n = () => (window.HALCYON_FULL || []).length;
    const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === "halcyon.c908") W.push(n()); return set.call(this, k, v) };
    new MutationObserver(() => { document.querySelectorAll('#page .libcard[data-course="pmp"] .libbp, #libcont .libbp, #bookbar').forEach(e => { const t = e.textContent; if (/\d%/.test(t)) L.push([n(), t]) }) }).observe(document, { subtree: true, childList: true, characterData: true });
  });
  const H = await holdPmp(page, []);
  await page.goto("/#library", DCL);
  await expect(page.locator('.libcard[data-course="pmp"]')).toBeVisible(); // the first screen, with no chapter in
  expect(await loaded(page)).toBe(0);
  await expect(page.locator('.libcard[data-course="pmp"] .libwait')).toContainText("Counting your progress");
  await expect(page.locator("#page .contcard .libwait")).toHaveCount(1);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.__writes)).toEqual([]);
  H.release();
  const got = await libRead(page);
  await expect(page.locator("#page .libwait")).toHaveCount(0);
  const want = await control(browser, "/#library", libRead);
  expect(got).toEqual(want);
  // now a chapter page: badges get checked against the whole book and written once
  await page.locator("#libcont").click();
  await expect(page.locator("#chhead .cht")).toHaveText("The Valve");
  await expect.poll(() => page.evaluate(() => window.__writes.length)).toBeGreaterThan(0);
  const seen = await page.evaluate(() => window.__seen), writes = await page.evaluate(() => window.__writes);
  expect(seen.length).toBeGreaterThan(0);
  expect(seen.filter(([k]) => k !== 15)).toEqual([]);
  expect(writes.filter(k => k !== 15)).toEqual([]);
  expect(errs).toEqual([]);
});

test("switching books while one is still loading lands on the last book asked for", async ({ page }) => {
  await relist(page);
  const errs = noErrors(page);
  await seeded(page);
  const H = await holdPmp(page, []);
  await page.goto("/#library", DCL);
  await page.locator('.libcard[data-course="pmp"]').click();
  await expect(page.locator("#page .mockwait")).toHaveText("Loading the book");
  await page.locator("#liblink").click();
  await page.locator('.libcard[data-course="cphims"]').click();
  await expect(page.locator("#page h1")).toHaveText("No Match");
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  H.release();
  await expect.poll(() => loaded(page)).toBe(15);
  await page.waitForTimeout(500);
  await expect(page.locator("#page h1")).toHaveText("No Match");
  expect(new URL(page.url()).hash).toBe("#cphims/home");
  expect(errs).toEqual([]);
});

test("the route race: #cphims, then #pmp/home, then #pmp/mock lands on the practice exam, however late CPHIMS comes", async ({ page }) => {
  await relist(page);
  const errs = noErrors(page);
  await seeded(page);
  await page.goto("/#library", DCL);
  await expect(page.locator('.libcard[data-course="pmp"]')).toBeVisible();
  let release; const held = new Promise(ok => release = ok);
  await page.route(/\/courses\/cphims\/(meta|cast)\.js$/, async r => { await held; try { await r.continue() } catch (e) {} });
  await page.evaluate(() => { location.hash = "#cphims" });
  await page.waitForTimeout(150);
  await page.evaluate(() => { location.hash = "#pmp/home" });
  await page.waitForTimeout(150);
  await page.evaluate(() => { location.hash = "#pmp/mock" });
  await expect(page.locator("#page [data-formcard]")).toHaveCount(2);
  release();
  await page.waitForTimeout(800);
  await expect(page.locator("#page [data-formcard]")).toHaveCount(2);
  await expect(page.locator("#page h1")).toHaveText("PMP practice exam");
  expect(new URL(page.url()).hash).toBe("#pmp/mock");
  expect(await page.evaluate(() => window.HalcyonState().course)).toBe("pmp");
  // away and straight back, before the page away has saved its route: back is the last address asked for
  await page.evaluate(() => { addEventListener("hashchange", () => { location.hash = "#pmp/mock" }, { once: true }); location.hash = "#pmp/home" });
  await page.waitForTimeout(500);
  await expect(page.locator("#page [data-formcard]")).toHaveCount(2);
  expect(new URL(page.url()).hash).toBe("#pmp/mock");
  expect(errs).toEqual([]);
});

test("a chapter of another book opens first, before that book's other chapters", async ({ page }) => {
  const errs = noErrors(page);
  await seeded(page);
  let release; const held = new Promise(ok => release = ok);
  // Hearth (asep), a finished book (CPHIMS has one chapter out since its No Match relaunch, 2026-12-21)
  await page.route(/\/courses\/asep\/(full\/ch(?!03)\d+|mock\/[a-z_0-9]+|review)\.js$/, async r => { await held; try { await r.continue() } catch (e) {} });
  await page.goto("/#asep/full/3", DCL);
  await expect(page.locator("#chhead .chn")).toHaveText("Ch 3");
  expect(await page.evaluate(() => window.HALCYON_DATA.asep.full.length)).toBe(1);
  await expect(page.locator("#bookbar")).toContainText("Loading the rest of the book");
  release();
  await expect.poll(() => page.evaluate(() => window.HALCYON_DATA.asep.full.length)).toBe(12);
  await expect(page.locator("#bookbar .bpline")).toContainText("%");
  expect(errs).toEqual([]);
});

// a file that hangs (the connection opens and nothing comes) is given up on after the load cap (30 s; 1.5 s here) and the page says so
const shortCap = page => page.addInitScript(() => { window.HALCYON_LOAD_CAP = 1500 });
async function hangCh09(page) { const H = { on: true }; await page.route(/\/full\/v2\/ch09\.js(\?retry=\d+)?$/, async r => { if (H.on) return; await r.continue() }); return H } // while on, ch09 is never answered; a retry asks again as ch09.js?retry=1

test("a chapter file that hangs: a page that waits for the whole book (Progress) says it didn't load, and Try again loads it", async ({ page }) => {
  const errs = noErrors(page);
  await shortCap(page); await seeded(page);
  const H = await hangCh09(page);
  await page.goto("/#pmp/progress", DCL); // the course home draws without the whole book since step 5b; Progress still waits for it
  await expect(page.locator("#page")).toContainText("This book didn't load. Check your signal and try again.", { timeout: 10_000 });
  H.on = false;
  await page.locator("#bookretry").click();
  await expect(page.locator("#page h1")).toHaveText("Scoreboard");
  expect(await loaded(page)).toBe(15);
  expect(errs).toEqual([]);
});

test("a chapter file that hangs behind a chapter page: the progress card and the rail say it didn't load, and Try again fills them", async ({ page }) => {
  const errs = noErrors(page);
  await shortCap(page); await seeded(page);
  const H = await hangCh09(page);
  await page.goto("/#pmp/full/4", DCL);
  await expect(page.locator("#chhead .cht")).toHaveText("The Valve");
  await expect(page.locator("#bookbar")).toContainText("The rest of the book didn't load", { timeout: 10_000 });
  await expect(page.locator("#chapters")).toContainText("The rest of the book didn't load");
  await expect(page.locator("#bookbar")).not.toContainText("%");
  H.on = false;
  await page.locator("#bookbar [data-bookretry]").click();
  await expect(page.locator("#bookbar .bpline")).toContainText("%");
  await expect(page.locator("#chapters .chaprow")).toHaveCount(15);
  expect(await loaded(page)).toBe(15);
  expect(errs).toEqual([]);
});

test("a redraw that throws once the whole book is in is logged, and leaves didn't load with Try again, not loading forever", async ({ page }) => {
  const logged = []; page.on("console", m => { if (m.type() === "error") logged.push(m.text()) });
  await seeded(page, { c201: fresh({ pos: 999, max: 999, dom: {} }) }); // a record with no exam areas: the rail's whole book count throws on it
  const H = await holdPmp(page, [4]);
  await page.goto("/#pmp/full/4", DCL);
  await expect(page.locator("#bookbar")).toContainText("Loading the rest of the book");
  H.release();
  await expect(page.locator("#bookbar")).toContainText("The rest of the book didn't load");
  await expect(page.locator("#bookbar [data-bookretry]")).toBeVisible();
  expect(logged.some(t => /drawing the whole book failed/.test(t))).toBe(true);
});

// UX step 5b (2026-12-01): the course home draws before the whole book is in. It loads the book's core and the one chapter its button names,
// shows a real Start or Continue button, and every part that counts the whole book is a loading line until the book lands.
async function holdBook(page, id, keep) { // hold every chapter of a book (PMP: and its later files) but chapter keep; returns release()
  let release; const held = new Promise(ok => release = ok); const k = String(keep).padStart(2, "0");
  const re = id === "pmp" ? /\/(full\/v2\/ch\d+\.js|courses\/pmp\/(guide|review)\.js)$/ : new RegExp(`/courses/${id}/(full/ch\\d+|mock/[^/]+|mock\\d*|review|writing)\\.js$`);
  await page.route(re, async r => { if (new RegExp(`/ch${k}\\.js$`).test(r.request().url())) return r.continue(); await held; try { await r.continue() } catch (e) {} });
  return release;
}
const visibleWaits = p => p.evaluate(() => [...document.querySelectorAll("[data-bookwait]")].filter(e => e.offsetParent).length);
const homeRead = async p => {
  await expect(p.locator("#page .ctile").first()).toBeVisible();
  return { h2: (await p.locator("#page h2").allTextContents()).join("|"), tiles: (await p.locator("#page .ctile").allTextContents()).join("|"), hero: await p.locator("#resume").textContent(), next: await p.locator("#page .nextstep").allTextContents() };
};

for (const [id, title, ch1] of [["pmp", "The Halcyon Launch", "Twenty Six Months"], ["cphims", "No Match", "Transfer"]]) {
  test(`a brand new reader's deep link to #${id}/home: the home draws before the book is in, and Start opens chapter 1`, async ({ page }) => {
    const errs = noErrors(page);
    const release = await holdBook(page, id, 1);
    await page.goto(`/#${id}/home`, DCL);
    await expect(page.locator("#resume")).toContainText(`Chapter 1, ${ch1}`);
    await expect(page.locator("#page h1")).toHaveText(title);
    await expect(page.locator("#page .homewait")).toHaveText("Loading the rest of the book"); // one line, under Full Course
    expect(await visibleWaits(page)).toBe(1); // every other part that waits draws nothing
    await expect(page.locator("#bookbar")).toBeHidden();
    await expect(page.locator("#page h2", { hasText: "Full Course" }).locator("xpath=following-sibling::*[1]")).toHaveClass(/homewait/);
    await expect(page.locator("#page")).not.toContainText("chapters done");
    await expect(page.locator("#page .ctile")).toHaveCount(0);
    // a new reader's next step is drawn for real (no placeholder), and it's the one the whole book gives: nothing appears or moves later
    await expect(page.locator("#page .homeslot")).toHaveCount(0);
    const step = await page.locator("#page .nextstep").textContent(), h2y = await page.locator("#page h2").first().evaluate(e => e.getBoundingClientRect().top);
    expect(step).toContain(`Keep the story moving. Full Course chapter 1, ${ch1}.`);
    release();
    await expect(page.locator("#page .ctile").first()).toBeVisible();
    expect(await page.locator("#page .nextstep").textContent()).toBe(step);
    expect(await page.locator("#page h2").first().evaluate(e => e.getBoundingClientRect().top)).toBe(h2y);
    await page.locator("#resume").click();
    await expect(page.locator("#chhead .chn")).toHaveText("Ch 1");
    await expect(page.locator("#bookbar .bpline")).toContainText("%");
    expect(errs).toEqual([]);
  });
}

test("the course home's numbers match a full load once the book is in, and nothing is written from part of it", async ({ page, browser }) => {
  const errs = noErrors(page);
  await seeded(page);
  await page.evaluate(() => localStorage.removeItem("halcyon.c908"));
  await page.addInitScript(() => { const W = window.__writes = []; const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === "halcyon.c908") W.push((window.HALCYON_FULL || []).length); return set.call(this, k, v) } });
  const release = await holdBook(page, "pmp", 4);
  await page.goto("/#pmp/home", DCL);
  await expect(page.locator("#resume")).toContainText("Ch 4 · The Valve"); // Continue names the chapter it loaded
  await expect(page.locator("#page .homewait").first()).toBeVisible();
  await expect(page.locator("#page")).not.toContainText("chapters done");
  await expect(page.locator("#page .nextstep:not(.homeslot)")).toHaveCount(0);
  await expect(page.locator("#page .homeslot")).toHaveCount(1); // a returning reader's next step needs the whole book: a quiet placeholder holds its room
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => window.__writes)).toEqual([]);
  release();
  const got = await homeRead(page);
  await expect(page.locator("#page .homewait")).toHaveCount(0);
  expect(got).toEqual(await control(browser, "/#pmp/home", homeRead));
  expect((await page.evaluate(() => window.__writes)).filter(n => n !== 15)).toEqual([]);
  expect(errs).toEqual([]);
});

test("a chapter file that hangs behind the course home: its loading lines say didn't load, and Try again fills the home", async ({ page }) => {
  const errs = noErrors(page);
  await shortCap(page);
  const H = await hangCh09(page);
  await page.goto("/#pmp/home", DCL);
  await expect(page.locator("#resume")).toContainText("Chapter 1, Twenty Six Months");
  await expect(page.locator("#page .homewait")).toContainText("The rest of the book didn't load", { timeout: 10_000 });
  expect(await page.evaluate(() => [...document.querySelectorAll("[data-bookwait]")].filter(e => e.offsetParent && /didn't load/.test(e.textContent)).length)).toBe(1); // exactly one, in the same spot
  H.on = false;
  await page.locator("#page .homewait [data-bookretry]").click();
  await expect(page.locator("#page .ctile")).toHaveCount(15);
  await expect(page.locator("#page")).toContainText("0 of 15 chapters done");
  expect(errs).toEqual([]);
});

// UX step 5c (2026-12-01): QA's three nice-to-haves.
const seedKV = (page, kv) => page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, kv);
const doneSt = n => fresh({ pos: 999, max: 999, dom: { "People": [3, 6], "Process": [6, 9], "Business Environment": [3, 3] }, doneAt: `2026-11-0${n}T10:00:00.000Z` });

for (const w of [390, 1440]) test(`a returning reader whose next step has a Go button: the placeholder holds the button's room too, so nothing moves (${w} px)`, async ({ page }) => {
  await page.setViewportSize({ width: w, height: 844 });
  await page.goto("/robots.txt");
  await seedKV(page, { c201: doneSt(1), c202: doneSt(2), c203: doneSt(3), c209: fresh({ pos: 3, max: 3 }), "lastplace.pmp": { t: "full", n: 9 } }); // the next step is chapter 4, not the one they're on
  const release = await holdBook(page, "pmp", 9);
  await page.goto("/#pmp/home", DCL);
  await expect(page.locator("#resume")).toContainText("Ch 9 · ");
  await expect(page.locator("#page .homeslot.go")).toHaveCount(1);
  const at = () => page.evaluate(() => [document.querySelector("#page .nextstep").offsetHeight, Math.round(document.querySelector("#page h2").getBoundingClientRect().top)]);
  const before = await at();
  release();
  await expect(page.locator("#planbtn")).toBeVisible();
  await expect(page.locator("#page .homeslot")).toHaveCount(0);
  expect(await at()).toEqual(before);
});

for (const [id, f, name] of [["cphims", 1, "Practice exam 1"], ["pmp", 2, "Practice exam 2"], ["lsat", 3, "Practice exam · Logical Reasoning 2"]]) test(`a reader mid exam: the course home names the form the same before and after the book is in (${id})`, async ({ page }) => {
  const errs = noErrors(page);
  await page.goto("/robots.txt");
  await seedKV(page, { [`lastplace.${id}`]: { t: "mock", f } });
  const release = await holdBook(page, id, 1);
  await page.goto(`/#${id}/home`, DCL);
  await expect(page.locator("#resume b")).toHaveText(name);
  release();
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  await expect(page.locator("#resume b")).toHaveText(name);
  expect(errs).toEqual([]);
});

test("keyboard Try again on the course home: focus goes to the loading line, then the first chapter tile, with no scroll", async ({ page }) => {
  await shortCap(page);
  const H = await hangCh09(page);
  await page.goto("/#pmp/home", DCL);
  const retry = page.locator("#page .homewait [data-bookretry]");
  await expect(retry).toBeVisible({ timeout: 10_000 });
  H.on = false;
  await retry.focus();
  const y = await page.evaluate(() => scrollY);
  await page.keyboard.press("Enter");
  await expect(page.locator("#page .ctile").first()).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(y);
});

test("keyboard Try again on a chapter page: the progress card's goes to its heading, the rail's to the current chapter", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 }); // the rail's chapter list shows from 861 px
  await shortCap(page); await seeded(page);
  let H = await hangCh09(page);
  await page.goto("/#pmp/full/4", DCL);
  const card = page.locator("#bookbar [data-bookretry]");
  await expect(card).toBeVisible({ timeout: 10_000 });
  await card.focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#bookbar [data-bookwait]")).toBeFocused(); // still hung: the loading line has it
  await expect(page.locator("#bookbar [data-bookretry]")).toBeFocused({ timeout: 10_000 }); // failed again: back on Try again
  H.on = false;
  await page.keyboard.press("Enter");
  await expect(page.locator("#bookbar h3")).toBeFocused();
  // the rail's link, on a fresh page
  await page.unrouteAll({ behavior: "ignoreErrors" }); H = await hangCh09(page);
  await page.goto("about:blank"); await page.goto("/#pmp/full/4", DCL);
  const rail = page.locator("#chapters [data-bookretry]");
  await expect(rail).toBeVisible({ timeout: 10_000 });
  H.on = false;
  await rail.focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#chapters .chap.cur")).toBeFocused();
});

// UX step 5d (2026-12-01): QA's five gaps in 5c.
async function hangOrSlowCh09(page) { const H = { on: true, slow: 0 }; await page.route(/\/full\/v2\/ch09\.js(\?retry=\d+)?$/, async r => { if (H.on) return; if (H.slow) await new Promise(ok => setTimeout(ok, H.slow)); try { await r.continue() } catch (e) {} }); return H }
const onTile = page => page.evaluate(() => !!(document.activeElement && document.activeElement.closest && document.activeElement.closest(".ctile")));

test("Try again's focus hand-off ends on the fail path and on leaving: another book's home never takes focus", async ({ page }) => {
  await shortCap(page);
  await hangOrSlowCh09(page);
  await page.goto("/#pmp/home", DCL);
  const retry = page.locator("#page .homewait [data-bookretry]");
  await expect(retry).toBeVisible({ timeout: 10_000 });
  await retry.focus(); await page.keyboard.press("Enter"); // still hung: fails again, focus back on Try again
  await expect(page.locator("#page .homewait [data-bookretry]")).toBeFocused({ timeout: 10_000 });
  await page.evaluate(() => { location.hash = "#cphims/home" });
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  await page.waitForTimeout(300);
  expect(await onTile(page)).toBe(false);
});

test("a tap anywhere after Try again means the reader moved on: focus isn't taken when the book lands", async ({ page }) => {
  await shortCap(page);
  const H = await hangOrSlowCh09(page);
  await page.goto("/#pmp/home", DCL);
  const retry = page.locator("#page .homewait [data-bookretry]");
  await expect(retry).toBeVisible({ timeout: 10_000 });
  H.on = false; H.slow = 1200; // the retry comes, slowly
  await retry.focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#page .homewait")).toBeFocused();
  await page.mouse.click(5, 5); // a blank spot: focus goes to the page
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  await page.waitForTimeout(200);
  expect(await onTile(page)).toBe(false);
});

for (const [id, s, name] of [["lsat", 1, "Practice exam · Full sitting 2"], ["lsat", 2, "Practice exam · Full sitting 3"], ["afoqt", 0, "Practice exam · Full practice test 1"], ["afoqt", 1, "Practice exam · Full practice test 2"]]) test(`a reader mid sitting: the home names it the same before and after the book is in (${id} ${s + 1})`, async ({ page }) => {
  await page.goto("/robots.txt");
  await seedKV(page, { [`lastplace.${id}`]: { t: "mock", f: 0, s } });
  const release = await holdBook(page, id, 1);
  await page.goto(`/#${id}/home`, DCL);
  await expect(page.locator("#resume b")).toHaveText(name);
  release();
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  await expect(page.locator("#resume b")).toHaveText(name);
});

test("a form name's number never sits alone on a line: Logical Reasoning 2 keeps its 2", async ({ page }) => {
  await page.goto("/robots.txt");
  await seedKV(page, { "lastplace.lsat": { t: "mock", f: 3 } });
  await page.goto("/#lsat/home");
  await expect(page.locator("#resume b")).toHaveText("Practice exam · Logical Reasoning 2");
  expect(await page.locator("#resume b").evaluate(e => e.textContent)).toContain("Reasoning 2");
});

test("a reader who finished every chapter: the home waits for the whole book (its next step depends on all of it), then draws once", async ({ page }) => {
  await page.goto("/robots.txt");
  const kv = { "lastplace.pmp": { t: "full", n: 15 } }; for (let n = 1; n <= 15; n++) kv["c" + (200 + n)] = doneSt(n % 9 + 1);
  await seedKV(page, kv);
  await page.addInitScript(() => { window.__slot = 0; new MutationObserver(() => { if (document.querySelector("#page .homeslot")) window.__slot++ }).observe(document, { subtree: true, childList: true }) });
  const release = await holdBook(page, "pmp", 15);
  await page.goto("/#pmp/home", DCL);
  await expect(page.locator("#page .mockwait")).toHaveText("Loading the book");
  await expect(page.locator("#resume")).toHaveCount(0);
  release();
  await expect(page.locator("#page .nextstep")).toBeVisible();
  await expect(page.locator("#page .ctile")).toHaveCount(15);
  expect(await page.evaluate(() => window.__slot)).toBe(0);
});

for (const w of [390, 1440]) test(`old saves finished without a date: every one is probed, so the placeholder is right and nothing moves (${w} px)`, async ({ page }) => {
  await page.setViewportSize({ width: w, height: 844 });
  await page.goto("/robots.txt");
  await seedKV(page, { c201: fresh({ pos: 999, max: 999 }), c202: fresh({ pos: 999, max: 999 }), c203: fresh({ pos: 3, max: 3 }), "lastplace.pmp": { t: "full", n: 3 } });
  let release; const held = new Promise(ok => release = ok);
  await page.route(/\/full\/v2\/ch(?!0[123])\d+\.js$/, async r => { await held; try { await r.continue() } catch (e) {} });
  await page.goto("/#pmp/home", DCL);
  await expect(page.locator("#page .homeslot")).toHaveCount(1);
  await expect(page.locator("#page .homeslot.go")).toHaveCount(0); // the step is chapter 3, the one they're on: no Go button
  const at = () => page.evaluate(() => [document.querySelector("#page .nextstep").offsetHeight, Math.round(document.querySelector("#page h2").getBoundingClientRect().top)]);
  const before = await at();
  release();
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  await expect(page.locator("#planbtn")).toHaveCount(0);
  expect(await at()).toEqual(before);
});
