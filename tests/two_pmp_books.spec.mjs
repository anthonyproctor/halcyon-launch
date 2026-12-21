// The two PMP books in a browser (2026-12-21): which is which on the Library and About pages, the text only and not out yet states, and
// progress, badges and readiness that stay with their own book. Runs once No Cure, No Pay's first chapter is out (courses.js status).
import { test, expect } from "@playwright/test"; import fs from "node:fs";
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W);
const pmp = W.HALCYON_COURSES.find(c => c.id === "pmp"), sal = W.HALCYON_COURSES.find(c => c.id === "salvage");
test.skip(sal.status !== "live", "No Cure, No Pay isn't out yet");
const out = sal.scripts.filter(s => /^full\/ch\d+\.js$/.test(s)).length;
const errors = page => { const e = []; page.on("pageerror", x => e.push(x.message)); page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) e.push(m.text()) });
  page.on("response", r => { if (r.status() === 404 && /salvage/.test(r.url())) e.push("404 " + r.url()) }); return e };
const keys = p => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^halcyon\.c\d+$/.test(k)).map(k => [k.slice(9), localStorage.getItem(k)])));

test("the Library and About pages say which PMP book is which", async ({ page }) => {
  const e = errors(page);
  await page.goto("/#library");
  await expect(page.locator('[data-course="pmp"] .libnote')).toHaveText(pmp.shelfNote);
  await expect(page.locator('[data-course="salvage"] .libnote')).toHaveText(`${sal.shelfNote}${out < sal.planned ? ` ${out} of ${sal.planned} chapters ${out === 1 ? "is" : "are"} out.` : ""}`);
  await expect(page.locator(".libnote")).toHaveCount(2);
  await page.locator('[data-about="salvage"]').click();
  await expect(page.locator("#sibnote")).toContainText(sal.siblingNote);
  await expect(page.locator("#page .marks")).toContainText("isn't affiliated with or endorsed by Project Management Institute (PMI)");
  await expect(page.locator("#aboutbook")).toHaveCount(sal.textOnly ? 0 : 1);
  await page.locator("#aboutsib").click();
  await expect(page.locator("#page h1")).toHaveText("The Halcyon Launch");
  await expect(page.locator("#sibnote")).toContainText(pmp.siblingNote);
  await expect(page.locator("#aboutbook")).toHaveCount(1);
  expect(e).toEqual([]);
});

test("chapters that aren't out, missing audio, no practice exam and no portraits all read right", async ({ page }) => {
  const e = errors(page);
  await page.goto("/#salvage/home");
  await expect(page.locator("#page .ctile")).toHaveCount(out);
  if (sal.textOnly) { await expect(page.locator("#textonly")).toBeVisible(); await expect(page.locator("#hfree")).toHaveCount(0) }
  if (!sal.mockForms) await expect(page.locator("#mocksoon")).toBeVisible();
  await expect(page.locator("#page")).not.toContainText(/undefined|NaN/);
  if (sal.textOnly) { await page.goto("/#salvage/listen"); await expect(page.locator("#page")).toContainText("isn't recorded yet"); await expect(page.locator("#page .brow")).toHaveCount(0) }
  await page.goto("/#salvage/cast");
  await expect(page.locator("#page")).toContainText("Tamsin Pascoe");
  expect(await page.locator("#page img").evaluateAll(L => L.filter(i => i.complete && !i.naturalWidth).length)).toBe(0);
  await expect(page.locator("#page")).not.toContainText(/undefined|NaN/);
  if (!sal.mockForms) { await page.goto("/#salvage/mock"); await expect(page.locator("#page")).toContainText("still being written") }
  expect(e).toEqual([]);
});

test("reading one PMP book never writes to the other", async ({ page }) => {
  const choose = async id => {
    await page.goto(`/#${id}/full/1`);
    await expect(page.locator("#page .chhead")).toBeVisible();
    for (let i = 0; i < 6 && !(await page.locator("#page .choice").count()); i++) await page.locator("#fnext").click();
    await page.locator("#page .choice").first().click();
    await expect(page.locator("#page .outcome")).toBeVisible();
  };
  await page.goto("/#pmp/home"); await expect(page.locator("#page h1")).toHaveText("The Halcyon Launch");
  await choose("salvage");
  const a = await keys(page), mine = k => +k >= 80000 && +k < 90000, shared = k => +k >= 99990;
  expect(Object.keys(a).filter(k => mine(k) && +k === 80101)).toHaveLength(1);
  expect(Object.keys(a).filter(k => +k === 201)).toEqual([]); // the first book's chapter 1
  const before = Object.fromEntries(Object.entries(a).filter(([k]) => mine(k) && +k % 10000 < 901));
  await choose("pmp");
  const b = await keys(page);
  expect(b["201"]).toBeTruthy();
  expect(Object.fromEntries(Object.entries(b).filter(([k]) => mine(k) && +k % 10000 < 901))).toEqual(before);
  expect(Object.keys(b).filter(k => !mine(k) && !shared(k) && +k >= 10000)).toEqual([]);
});

test("badges and readiness belong to the book that earned them", async ({ page }) => {
  await page.goto("/robots.txt");
  await page.evaluate(() => { const now = Date.now();
    localStorage.setItem("halcyon.c908", JSON.stringify({ v: 1, since: now, at: now, got: { "pmp-ch01": { at: now, seen: 1 } }, snap: { ready: 61, ch: [1, 15], at: now } })) });
  await page.goto("/#salvage/progress");
  await expect(page.locator("#page")).toContainText("Tide marks");
  await expect(page.locator("#page")).not.toContainText("Twenty Six Months");
  await expect(page.locator("#page")).not.toContainText("Launch poll");
  await page.goto("/#pmp/progress");
  await expect(page.locator("#page")).toContainText("Mission patches");
  await expect(page.locator("#page")).toContainText("Twenty Six Months");
  await expect(page.locator("#page")).not.toContainText("Tide marks");
  const k = await keys(page);
  expect(JSON.parse(k["80908"] || '{"got":{}}').got).toEqual({});
});

// the new book's own practice exams and final (scratch ship.py exams puts them in): same exam, its own questions and its own scores
test.describe("practice exams and final", () => {
  test.skip(!sal.mockForms, "No Cure, No Pay's practice exams aren't in yet");
  const bankIds = p => p.evaluate(() => window.HALCYON_DATA.salvage.mock.filter(x => x.form === 1).flatMap(x => x.questions.map((q, i) => [x.part.slice(0, 3) + i, q.blanks ? q.blanks.map(b => b.a) : q.a])));

  test("the exam loads its own bank, and a pass gives this book's results and badge only", async ({ page }) => {
    const e = errors(page);
    await page.goto("/#salvage/home");
    await expect(page.locator("#mockbtn")).toBeVisible(); await expect(page.locator("#mocksoon")).toHaveCount(0);
    await page.goto("/#salvage/mock");
    await expect(page.locator("#page [data-formcard]")).toHaveCount(2);
    expect(await page.evaluate(() => window.HALCYON_MOCK)).toBeUndefined(); // the first book's bank stays out of it
    await page.locator('#page [data-form="1"]').click();
    await expect(page.locator("#page .story")).toContainText("180 questions. Weighted like the July 2026 exam");
    await expect(page.locator("#examhome")).toHaveCount(1); // test center types, so the online box is offered
    await page.locator("#exam").click();
    await expect(page.locator("#page fieldset.qitem")).toBeVisible();
    // every answer right, saved the way the page saves it, then submitted on the page
    const ids = await bankIds(page);
    await page.goto("/robots.txt");
    await page.evaluate(ids => { const s = JSON.parse(localStorage.getItem("halcyon.c80900")); s.ans = Object.fromEntries(ids); localStorage.setItem("halcyon.c80900", JSON.stringify(s)) }, ids);
    page.on("dialog", d => d.accept());
    await page.goto("/#salvage/mock/1");
    await page.locator("#submitnow").click();
    await expect(page.locator("#page h1")).toHaveText("180 of 180 (100 percent)");
    await expect(page.locator("#page")).toContainText("PMI doesn't publish a passing score");
    await expect(page.locator("#page")).not.toContainText(/undefined|NaN/);
    await page.goto("/#salvage/progress");
    await expect(page.locator("#page")).toContainText("Trial Lift");
    await expect.poll(async () => Object.keys(JSON.parse((await keys(page))["80908"] || '{"got":{}}').got)).toContain("salvage-practice-pass");
    const k = await keys(page); expect(k["900"]).toBeUndefined(); expect(k["901"]).toBeUndefined();
    expect(e).toEqual([]);
  });

  test("a bank file that doesn't come says so, and a retry works", async ({ page }) => {
    const f = "**/" + sal.root + sal.mockFiles[1];
    await page.route(f, r => r.abort());
    await page.goto("/#salvage/mock/1");
    await expect(page.locator("#page")).toContainText("The practice exam didn't load");
    await page.unroute(f); await page.locator("#mockretry").click();
    await expect(page.locator("#page .story")).toContainText("180 questions.");
    expect(await page.evaluate(() => window.HALCYON_DATA.salvage.mock.map(p => p.part))).toHaveLength(6);
  });

  test("until the final is written, every page that would show it says it isn't out yet", async ({ page }) => {
    test.skip(!!sal.final, "the final is in");
    const e = errors(page);
    await page.goto("/#salvage/home"); await expect(page.locator("#finalsoon")).toHaveText("The final assessment isn't out yet."); await expect(page.locator("#finalbtn")).toHaveCount(0);
    await page.goto("/#salvage/progress"); await expect(page.locator("#page .finish")).toContainText("not out yet"); await expect(page.locator("#page")).toContainText("The final assessment isn't out yet.");
    for (const v of ["final", "certificate"]) { await page.goto("/#salvage/" + v); await expect(page.locator("#page .story")).toHaveText("The final assessment isn't out yet.") }
    expect(e).toEqual([]);
  });

  test("each book's final asks its own questions, one after the other in the same visit", async ({ page }) => {
    test.skip(!sal.final, "its final isn't in yet");
    const e = errors(page);
    for (const [id, n] of [["salvage", sal.planned], ["pmp", pmp.planned], ["salvage", sal.planned]]) {
      await page.goto(`/#${id}/final`);
      await expect(page.locator("#page .kicker")).toContainText(id === "pmp" ? "The Halcyon Launch" : "No Cure, No Pay");
      await expect(page.locator("#page .finallock")).toContainText(`finished all ${n} chapters`);
      await page.locator("#fpreview").click();
      const qid = await page.locator("#page fieldset.qitem").getAttribute("data-qid");
      const text = await page.evaluate(([id, qid]) => { const B = id === "pmp" ? window.HALCYON_FINAL : window.HALCYON_DATA.salvage.final; return B.find(p => p.part.startsWith(qid.slice(0, 3))).questions[+qid.slice(3)].q }, [id, qid]);
      await expect(page.locator("#page legend")).toContainText(text.replace(/<[^>]+>/g, "").slice(0, 60));
      await page.locator("#fquit").click();
      await page.evaluate(k => localStorage.removeItem(k), `halcyon.c${id === "pmp" ? 906 : 80906}`);
    }
    expect(e).toEqual([]);
  });
});
