// UX step 4 (2026-11-30): opens fast. The PMP practice exam bank (mock/) loads when an exam or a practice set opens, not with the page,
// and nothing that reads the course before then (labels, the Library, badges, readiness) comes out different. The phone quiz bar, the
// profile's ID card number staying put between loads, and the field guide words' touch area. The worker side is in offline.spec.mjs.
import { test, expect } from "@playwright/test";
import { openContents } from "./fixtures/frame.mjs";
import { seedMe } from "./fixtures/me_seed.mjs";
import { relist } from "./fixtures/relist.mjs"; // the first PMP book, listed (it was retired 2026-12-22)
const SHOTS = process.env.STEP4_SHOTS || "";
const fresh = extra => ({ pos: 0, max: 0, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { "People": [0, 0], "Process": [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, ...extra });
const ch1Done = () => fresh({ pos: 99, max: 99, picks: { 0: 1, 1: 2, 2: 0, 3: 0, 4: 1, 5: 3, 6: 3, 7: 2, 8: 2, 9: 0, 10: 1, 11: 3 }, doneAt: "2026-11-25T10:00:00.000Z" });
async function seed(page, kv) { await page.evaluate(kv => { for (const [k, v] of Object.entries(kv)) localStorage.setItem("halcyon." + k, JSON.stringify(v)) }, kv) }
async function open(page, route) { await page.goto("about:blank"); await page.goto(route) }
const mockTags = page => page.evaluate(() => document.querySelectorAll('script[src*="mock/"]').length);
const noErrors = page => { const errs = []; page.on("pageerror", e => errs.push(e.message)); return errs };

test("the page starts without the practice exam bank; opening the exam loads it, says so, and the exam works", async ({ page }) => {
  const errs = noErrors(page);
  const asked = []; page.on("request", r => { if (/\/mock\//.test(r.url())) asked.push(new URL(r.url()).pathname) });
  await page.goto("/#pmp/home");
  await expect(page.locator("#page .ctile").first()).toBeVisible();
  expect(await page.evaluate(() => window.HALCYON_MOCK)).toBeUndefined();
  expect(await mockTags(page)).toBe(0);
  expect(asked).toEqual([]);
  // the course still offers its practice exam before the bank is in
  await expect(page.locator("#page")).toContainText(/practice exam/i);

  // hold the bank so the loading page can be seen
  let release; const held = new Promise(ok => release = ok);
  await page.route("**/mock/people.js", async r => { await held; await r.continue() });
  await page.goto("/#pmp/mock");
  await expect(page.locator("#page .mockwait")).toHaveText("Loading the practice exam");
  await expect(page.locator("#page .mockwait")).toHaveAttribute("role", "status");
  await page.waitForTimeout(100);
  expect(new URL(page.url()).hash).toBe("#pmp/mock"); // the address it writes while loading is the one asked for (the picker), not form 1
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/exam-loading-390-light.png` });
  release();
  await expect(page.locator("#page [data-formcard]")).toHaveCount(2); // two forms: the picker
  expect(asked).toEqual(["/mock/people.js", "/mock/process.js", "/mock/business.js", "/mock/form2_people.js", "/mock/form2_process.js", "/mock/form2_business.js"]);
  expect(await page.evaluate(() => window.HALCYON_MOCK.map(p => p.part))).toEqual(["People", "Process", "Business Environment", "Pe2 People", "Pr2 Process", "Bu2 Business Environment"]);

  // what the engine said before the bank came is what the bank says: courses.js mockForms against the parts
  const forms = await page.evaluate(() => { const m = new Map(); window.HALCYON_MOCK.forEach(p => { const f = p.form != null ? +p.form : 1; if (!m.has(f)) m.set(f, p.formName || `Practice exam ${f}`) }); return { bank: [...m.entries()], said: window.HALCYON_COURSES.find(c => c.id === "pmp").mockForms } });
  expect(forms.said).toEqual(forms.bank);
  await expect(page.locator("#page [data-formcard]").first()).toContainText("Practice exam 1");

  await page.locator('#page [data-form="1"]').click();
  await page.locator("#page #practice").click();
  const q = page.locator("#page .qopt").first();
  await expect(q).toBeVisible();
  await q.click();
  await expect(page.locator("#page .qopt.qright")).toHaveCount(1); // practice mode shows the answer
  expect(errs).toEqual([]);
});

test("a practice exam bank that doesn't load says so and tries again", async ({ page }) => {
  await page.goto("/#pmp/home");
  await page.route("**/mock/process.js", r => r.abort());
  await page.goto("/#pmp/mock/1");
  await expect(page.locator("#page")).toContainText("The practice exam didn't load. Check your signal and try again.");
  expect(await page.evaluate(() => window.HALCYON_MOCK)).toBeUndefined(); // the parts that came are dropped, so a retry adds them in file order
  await page.unroute("**/mock/process.js");
  await page.locator("#mockretry").click();
  await expect(page.locator("#page h1")).toHaveText("Practice exam 1");
  expect(await page.evaluate(() => window.HALCYON_MOCK.map(p => p.part))).toEqual(["People", "Process", "Business Environment", "Pe2 People", "Pr2 Process", "Bu2 Business Environment"]);
});

test("an exam in progress reopens where it was after a reload, through the loader", async ({ page }) => {
  await page.goto("/#pmp/mock/1");
  await page.locator("#page #practice").click();
  await page.locator("#page .qopt").first().click();
  const before = await page.evaluate(() => JSON.parse(localStorage.getItem("halcyon.c900")));
  expect(Object.keys(before.ans)).toHaveLength(1);
  await page.reload();
  await expect(page.locator("#page .qopt").first()).toBeVisible();
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem("halcyon.c900")));
  expect(after.order).toEqual(before.order);
  expect(after.ans).toEqual(before.ans);
});

test("badges, readiness and the Library read the same before and after the bank loads", async ({ page }) => {
  await relist(page);
  await page.goto("/#library");
  // a finished chapter and a passing timed exam on form 2 (its history only shows if form 2 is known, which needs the bank or the list)
  await seed(page, { c201: ch1Done(), c911: { list: [{ at: "2026-11-20T10:00:00.000Z", mode: "exam", f: 2, right: 150, answered: 180, total: 180, pre: 0, byTask: { P1: [5, 6], R1: [6, 8], B1: [4, 5] }, secs: 9000 }] }, "lastplace.pmp": { t: "mock", f: 2 } });
  await seed(page, { c99990: { pins: [], last: { pmp: { t: "mock", f: 2, at: Date.now() } } } }); // the Library's last place: practice exam 2
  await open(page, "/#pmp/progress");
  await expect(page.locator("#readycard")).toBeVisible();
  await expect(page.locator("#shelf")).toBeVisible();
  expect(await mockTags(page)).toBe(0);
  const read = () => page.evaluate(() => ({ ready: document.querySelector("#readycard").textContent.replace(/\s+/g, " "), shelf: document.querySelector("#shelf").textContent.replace(/\s+/g, " ") }));
  const got = () => page.evaluate(() => Object.keys((JSON.parse(localStorage.getItem("halcyon.c908")) || { got: {} }).got).sort());
  await expect.poll(async () => (await got()).length).toBeGreaterThan(0); // the badge check ran without the bank
  const gotBefore = await got();
  expect(await mockTags(page)).toBe(0);
  const before = await read();
  expect(before.ready).toContain("Timed practice exams");
  await open(page, "/#library");
  const libBefore = await page.locator("#page").textContent();
  // load the bank in this page, then read everything again
  await page.goto("/#pmp/mock/1");
  await expect(page.locator("#page h1")).toHaveText("Practice exam 1");
  await page.goto("/#pmp/progress");
  await expect(page.locator("#readycard")).toBeVisible();
  await expect.poll(read, { timeout: 15_000 }).toEqual(before); // the book's badges file can land a moment after the page
  await page.goto("/#library");
  await expect(page.locator("#page .libcard").first()).toBeVisible();
  expect(await page.locator("#page").textContent()).toBe(libBefore);
  // the badge check with the bank in earns nothing the one without it missed
  await page.waitForTimeout(800);
  expect(await got()).toEqual(gotBefore);
});

test("a practice set by task still mixes in the practice exam bank", async ({ page }) => {
  await page.goto("/#library");
  await seed(page, { c201: ch1Done() });
  await open(page, "/#pmp/progress");
  const task = page.locator("#page [data-task]").first();
  await expect(task).toBeVisible();
  await task.click();
  await expect(page.locator("#page .qopt").first()).toBeVisible();
  expect(await mockTags(page)).toBe(6);
});

async function openQuiz(page) {
  await page.goto("/#library"); await seed(page, { c201: ch1Done(), "lastplace.pmp": { t: "full", n: 2 } });
  await open(page, "/#pmp/full/2");
  await openContents(page);
  await page.locator("#wpanel .secs button", { hasText: /quiz/i }).first().click();
  await expect(page.locator("#quizform")).toBeVisible();
  return page.evaluate(() => [...new Set([...document.querySelectorAll("#quizform input[type=radio]")].map(r => r.name))]);
}

test("phone quiz bar: sticks above the dock, counts answers, goes to the first blank, then checks", async ({ page }) => {
  const names = await openQuiz(page);
  const bar = page.locator("#qbar");
  await expect(bar).toBeVisible();
  await expect(page.locator("#qbcount")).toHaveText(`0 of ${names.length} answered`);
  await expect(page.locator("#qbgo")).toHaveText("Go to question 1");
  // scrolled into the middle of the quiz, the bar sits on screen just above the dock
  await page.locator("#quizform fieldset.qitem").nth(5).scrollIntoViewIfNeeded();
  const pos = await page.evaluate(() => { const b = document.getElementById("qbar").getBoundingClientRect(), d = document.getElementById("usercard").getBoundingClientRect(); return { bot: b.bottom, dockTop: d.top, top: b.top, h: innerHeight } });
  expect(pos.bot).toBeLessThanOrEqual(pos.dockTop);
  expect(pos.dockTop - pos.bot).toBeLessThan(24);
  // answer 1, 2 and 4: it counts 3 and points at 3
  for (const n of [names[0], names[1], names[3]]) await page.locator(`#quizform input[name="${n}"]`).first().check({ force: true });
  await expect(page.locator("#qbcount")).toHaveText(`3 of ${names.length} answered`);
  await expect(page.locator("#qbgo")).toHaveText("Go to question 3");
  await page.locator("#quizform fieldset.qitem").last().scrollIntoViewIfNeeded();
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/quiz-bar-390-light.png` });
  await page.locator("#qbgo").click();
  const third = page.locator("#quizform fieldset.qitem").nth(2);
  await expect.poll(() => third.evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight })).toBe(true);
  await expect(third.locator("input").first()).toBeFocused();
  // all answered: the bar is the Check button, and it scores like the one at the bottom
  for (const n of names) if (!(await page.locator(`#quizform input[name="${n}"]:checked`).count())) await page.locator(`#quizform input[name="${n}"]`).first().check({ force: true });
  await expect(page.locator("#qbcount")).toHaveText(`${names.length} of ${names.length} answered`);
  await expect(page.locator("#qbgo")).toHaveText("Check my answers");
  await page.locator("#qbgo").click();
  await expect(page.locator("#qscore")).toBeVisible();
  await expect(page.locator("#qbar")).toHaveCount(0); // checked: no bar
  expect((await page.evaluate(() => JSON.parse(localStorage.getItem("halcyon.c202")))).quiz.v).toHaveLength(names.length);
});

test("phone quiz bar sits above the mini player when it shows, and in dark", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  const names = await openQuiz(page);
  await page.locator(`#quizform input[name="${names[0]}"]`).first().check({ force: true });
  await page.evaluate(() => { document.body.classList.add("withbar"); const c = document.getElementById("chlisten"); if (c) c.hidden = true }); // what listening leaves on the page: the mini player over the dock
  await page.locator("#quizform fieldset.qitem").nth(6).scrollIntoViewIfNeeded();
  const pos = await page.evaluate(() => { const b = document.getElementById("qbar").getBoundingClientRect(), d = document.getElementById("usercard").getBoundingClientRect(), mini = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mini-h")); return { bot: b.bottom, room: d.top - mini } });
  expect(pos.bot).toBeLessThanOrEqual(pos.room);
  await page.evaluate(() => { document.body.classList.remove("withbar"); const c = document.getElementById("chlisten"); if (c) c.hidden = false });
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/quiz-bar-390-dark.png` });
});

test("wide screens keep the answered grid and show no quiz bar", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await openQuiz(page);
  await expect(page.locator("#qbar")).toBeHidden();
  await expect(page.locator("#ctx .qnav")).toBeVisible();
});

test("the profile's ID card number is the same on every load, before and after the badges record exists", async ({ page }) => {
  await relist(page);
  await page.goto("/#guide");
  await expect(page.locator("#page h1")).toBeVisible();
  await page.evaluate(seedMe, { lead: "pmp" });
  await page.evaluate(() => { localStorage.removeItem("halcyon.c908"); localStorage.removeItem("halcyon.c50908") }); // no record yet: the first load writes it
  const nums = [];
  for (let i = 0; i < 3; i++) {
    await open(page, "/#me");
    await expect(page.locator("#mepage .mecard .idcard")).toBeVisible();
    nums.push(await page.locator("#mepage .mecard .idcard").evaluate(e => e.textContent.replace(/\s+/g, " ")));
    await page.waitForTimeout(800); // the badge check writes the record
  }
  expect(await page.evaluate(() => !!localStorage.getItem("halcyon.c908"))).toBe(true);
  expect(nums[1]).toBe(nums[0]);
  expect(nums[2]).toBe(nums[0]);
});

test("field guide words in the story take a 44 px tap without changing the text", async ({ page }) => {
  await page.goto("/#pmp/full/1");
  const link = page.locator('a.fglink[data-fg="breather"]');
  await expect(link).toHaveCount(1);
  await link.evaluate(a => a.scrollIntoView({ block: "center" }));
  const m = await link.evaluate(a => {
    const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, cs = getComputedStyle(a), ps = getComputedStyle(a.parentElement);
    const hit = dy => { const e = document.elementFromPoint(x, y + dy); return !!e && (e === a || a.contains(e)) };
    const wide = dx => { const e = document.elementFromPoint(x + dx, y); return !!e && (e === a || a.contains(e)) };
    return { h: r.height, w: r.width, up: hit(-21), down: hit(21), out: hit(-26) || hit(26), side: wide(Math.max(r.width / 2, 22) - 1), font: cs.fontSize === ps.fontSize && cs.lineHeight === ps.lineHeight, pad: cs.paddingTop + cs.paddingBottom + cs.marginTop, display: cs.display };
  });
  expect(m.h).toBeLessThan(40); // the word itself is still a line of text
  expect(m.up && m.down).toBe(true);
  expect(m.out).toBe(false);
  expect(m.side).toBe(true);
  expect(m.font).toBe(true);
  expect(m.pad).toBe("0px0px0px");
  expect(m.display).toBe("inline");
  // and it still opens the entry
  await link.click();
  await expect(page.locator("#fgsheet")).toBeVisible();
});
