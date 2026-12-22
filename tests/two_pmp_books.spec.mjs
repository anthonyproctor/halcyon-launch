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

  test("an attempt on an exam that was rewritten closes, says why, and never answers a new question; the score stays", async ({ page }) => {
    const e = errors(page), dom = { P1: [1, 2] };
    const old = submitted => ({ mode: "exam", form: 2, order: Array.from({ length: 59 }, (_, i) => "Pe2" + i).concat(["Pr20", "Bu20"]), ans: { Pe20: 1, Pe21: 2 }, part: { Pe22: [1] }, flagged: { Pe21: true }, cur: 1, elapsed: 90, breaksTaken: [], onBreak: null, submitted });
    for (const submitted of [false, true]) {
      await page.goto("/robots.txt");
      await page.evaluate(([st, dom]) => { localStorage.setItem("halcyon.c80910", JSON.stringify(st)); localStorage.setItem("halcyon.c80911", JSON.stringify({ list: [{ at: "2026-12-21T20:00:00.000Z", mode: "exam", f: 2, right: 111, answered: 180, total: 180, pre: 0, byTask: dom, secs: 9000 }] })) }, [old(submitted), dom]);
      await page.goto("/#salvage/mock");
      const ids = await page.evaluate(() => new Promise(ok => { const t = setInterval(() => { const m = window.HALCYON_DATA?.salvage?.mock; if (m && m.length === 6) { clearInterval(t); ok(m.filter(p => p.form === 2).flatMap(p => p.questions.map((q, i) => p.part.slice(0, 3) + i))) } }, 50) }));
      test.skip(ids.includes("Pe20"), "exam 2 still has its first questions");
      await expect(page.locator('[data-formcard="2"]')).not.toContainText("In progress"); await expect(page.locator('[data-formcard="2"]')).toContainText("111 of 180");
      await page.locator('#page [data-form="2"]').click();
      await expect(page.locator("#mockgone")).toContainText(submitted ? "Your score is still on your Progress page" : "the attempt you'd started is closed");
      await page.locator("#exam").click();
      await expect(page.locator("#page .navgrid summary")).toContainText("0 answered, 0 flagged");
      const st = JSON.parse((await keys(page))["80910"]); expect(st.order).toHaveLength(180); expect(st.order.every(id => ids.includes(id))).toBe(true); expect(st.ans).toEqual({});
      expect(JSON.parse((await keys(page))["80911"]).list[0].right).toBe(111);
      await page.goto("about:blank");
    }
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

test("a reader of the first PMP book is offered the new one on top, until they open it", async ({ page }) => {
  const e = errors(page);
  await page.goto("/#library");
  await expect(page.locator("#libnew")).toHaveCount(0); // nobody has started anything
  await page.goto("/#pmp/full/1"); await expect(page.locator("#page .chhead")).toBeVisible();
  await page.goto("/#library");
  await expect(page.locator("#libnew")).toContainText(sal.full_title);
  await expect(page.locator("#libcont")).toContainText("The Halcyon Launch"); // their old place is still there
  expect(await page.evaluate(() => document.querySelector("#libnew").getBoundingClientRect().top < document.querySelector("#libcont").getBoundingClientRect().top)).toBe(true);
  await page.locator("#libnew").click();
  await expect(page.locator("#page h1")).toHaveText(sal.full_title);
  await page.goto("/#salvage/full/1"); await expect(page.locator("#page .chhead")).toBeVisible();
  await page.goto("/#library");
  await expect(page.locator("#libcont")).toContainText(sal.full_title);
  await expect(page.locator("#libnew")).toHaveCount(0);
  expect(e).toEqual([]);
});
