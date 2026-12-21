// Question types beyond single answer (qtypes.js, 2026-12-21): choose two, matching, a spot on a chart and a pull-down, in the chapter quiz,
// the practice exam (exam, practice and handbook modes), the final and practice sets, by tap and by keyboard, with saved progress.
// The items come from tests/fixtures/qtypes.js and are slipped into the PMP course as it's served; no live course has them.
// QT_SHOTS=<dir> also saves screenshots at 390 and 1280 px, light and dark.
import { test, expect } from "@playwright/test";
import { goSec } from "./fixtures/frame.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), file = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const FIX = file("tests/fixtures/qtypes.js"), SHOTS = process.env.QT_SHOTS || "";
const w = {}; new Function("window", FIX)(w); const F = w.HALCYON_QT_FIXTURE;
const KEY = { multi: [0, 2], match: [2, 0, 1], point: 1, pull: [0, 0] }, KINDS = ["multi", "match", "point", "pull"];
const get = (page, k) => page.evaluate(k => JSON.parse(localStorage.getItem("halcyon.c" + k)), k);
const put = (page, k, v) => page.evaluate(([k, v]) => localStorage.setItem("halcyon.c" + k, JSON.stringify(v)), [k, v]);
const accept = page => page.on("dialog", d => d.accept());
const js = body => r => r.fulfill({ status: 200, contentType: "application/javascript", body });

// chapter 1's quiz is one item of each kind and a plain one; both practice exams and the final are cut down to a handful, one pretest item among them
async function serve(page) {
  const Q = "const X=window.HALCYON_QT_FIXTURE,Q=[X.single,X.multi,X.match,X.point,X.pull]";
  await page.route("**/full/v2/ch01.js*", js(`${file("full/v2/ch01.js")}\n;${FIX}\n;{${Q};window.HALCYON_FULL.find(c=>c.num===1).quiz=Q}`));
  await page.route("**/mock/*.js*", js(""));
  await page.route("**/mock/people.js*", js(`${FIX}\n;{${Q};(window.HALCYON_MOCK=window.HALCYON_MOCK||[]).push({part:"People",questions:[...Q,{...X.pull,scored:false}]})}`));
  await page.route("**/mock/form2_people.js*", js(`(window.HALCYON_MOCK=window.HALCYON_MOCK||[]).push({part:"Pe2",form:2,formName:"Practice exam 2",questions:[window.HALCYON_QT_FIXTURE.single]})`));
  await page.route("**/final/pmp.js*", js(`${FIX}\n;{${Q};window.HALCYON_FINAL=[{part:"People",questions:Q}]}`));
}
async function quiz(page) { await serve(page); await page.goto("/#pmp/full/1"); await page.reload(); await goSec(page, { label: /^Quiz/ }); await expect(page.locator("#quizform")).toBeVisible() }
const item = (page, i) => page.locator("#quizform fieldset.qitem").nth(i);
// answers one item by tapping. right:false gives a whole but wrong answer
async function answer(page, box, k, name, right = true) {
  if (k === "single") return box.locator(`input[value="${right ? 1 : 0}"]`).check({ force: true });
  if (k === "multi") for (const i of right ? [0, 2] : [0, 1]) await box.locator(".qopt", { hasText: F.multi.opts[i] }).click();
  if (k === "match") for (const [i, r] of (right ? KEY.match : [2, 1, 0]).entries()) await box.locator(`.mlet:has(input[name="${name}-r${i}"][value="${r}"])`).click();
  if (k === "point") await box.locator(".qspot").nth(right ? 1 : 2).click();
  if (k === "pull") { await box.locator("select").nth(0).selectOption({ label: right ? "over" : "under" }); await box.locator("select").nth(1).selectOption({ label: "ahead of" }) }
}
const kindOf = async page => { const k = page.locator("#page fieldset [data-qk]"); return await k.count() ? k.getAttribute("data-qk") : "single" };

test("chapter quiz: tap through all five, check, reload, retake", async ({ page }) => {
  await quiz(page);
  await expect(item(page, 1).locator("legend")).toContainText("Choose two."); await expect(item(page, 0).locator("legend .qdo")).toHaveCount(0);
  await expect(page.locator("#qbcount")).toHaveText("0 of 5 answered");
  // half an answer doesn't count, and a third pick is turned away
  await item(page, 1).locator(".qopt").nth(0).click(); await expect(item(page, 1).locator(".qst")).toHaveText("1 of 2 picked."); await expect(page.locator("#qbcount")).toHaveText("0 of 5 answered");
  await item(page, 1).locator(".qopt").nth(1).click(); await expect(page.locator("#qbcount")).toHaveText("1 of 5 answered");
  await item(page, 1).locator(".qopt").nth(2).click(); await expect(item(page, 1).locator(".qst")).toHaveText("You already have two. Clear one first."); await expect(item(page, 1).locator("input:checked")).toHaveCount(2);
  for (const n of [0, 1]) await item(page, 1).locator(".qopt").nth(n).click(); await expect(item(page, 1).locator(".qst")).toHaveText("0 of 2 picked.");
  for (const [i, k] of ["single", "multi", "match", "point"].entries()) await answer(page, item(page, i), k, "q" + i);
  await item(page, 4).locator("select").nth(0).selectOption({ label: "under" });
  await page.locator('#quizform > button[type="submit"]').click(); // one blank in the pull-down is empty
  await expect(page.locator("#qerr")).toContainText("Question 5 isn't answered."); await expect(item(page, 4).locator(".qblanknote")).toHaveText("Question 5 isn't finished yet.");
  await item(page, 4).locator("select").nth(1).selectOption({ label: "ahead of" }); await expect(item(page, 4).locator(".qblanknote")).toHaveCount(0);
  await page.locator('#quizform > button[type="submit"]').click();
  await expect(page.locator("#qscore")).toContainText("4 of 5"); await expect(item(page, 4).locator(".qwhy")).toContainText("Not quite."); await expect(item(page, 4)).toContainText("Right line: The project is over budget and ahead of schedule.");
  const st = await get(page, 201); expect(st.quiz).toEqual({ v: [1, [0, 2], [2, 0, 1], 1, [1, 0]], right: 4 });
  expect(st.dom).toMatchObject({ Process: [6, 9], People: [3, 3], "Business Environment": [3, 3] });
  await page.reload(); await expect(page.locator("#qscore")).toContainText("4 of 5"); await expect(item(page, 1).locator(".qtag.ok")).toHaveCount(2);
  await page.locator("#qretry").click(); await expect(item(page, 1).locator("input:checked")).toHaveCount(0);
  expect((await get(page, 201)).dom).toMatchObject({ Process: [0, 0], People: [0, 0] });
});

test("check anyway: an unfinished answer scores as missed and doesn't break the page", async ({ page }) => {
  await quiz(page); await item(page, 1).locator(".qopt", { hasText: F.multi.opts[0] }).click();
  await page.locator('#quizform > button[type="submit"]').click(); await page.locator("#qanyway").click();
  await expect(page.locator("#qscore")).toContainText("0 of 5"); expect((await get(page, 201)).quiz.v).toEqual([-1, [0], -1, -1, -1]);
  await expect(item(page, 1)).toContainText("Your pick, right"); await expect(item(page, 1)).toContainText("Right, and you missed it");
  await page.goto("/#pmp/progress"); await expect(page.locator("#page h1")).toHaveText("Scoreboard");
});

test("keyboard alone answers every kind, and each control has a name", async ({ page }) => {
  await quiz(page); const K = page.keyboard, focus = () => page.evaluate(() => { const e = document.activeElement; return { n: e.name, l: e.getAttribute("aria-label"), o: getComputedStyle(e.matches(".qspot input") ? e.nextElementSibling : e.closest("label") || e).outlineStyle } });
  await item(page, 1).locator("input").first().focus(); await K.press("Space"); await K.press("Tab"); await K.press("Space");
  expect(await focus()).toMatchObject({ n: "q1-m", o: "solid" }); await expect(item(page, 1).locator(".qst")).toHaveText("2 of 2 picked.");
  for (let i = 0; i < 4; i++) await K.press("Tab"); // the other three boxes, then the first row of letters
  expect(await focus()).toMatchObject({ n: "q2-r0", o: "solid" }); await K.press("Space"); await K.press("ArrowRight"); await expect(item(page, 2).locator(".mgot").first()).toHaveText(/^B\. /);
  await K.press("Tab"); await K.press("ArrowRight"); await expect(item(page, 2).locator(".qst")).toHaveText("2 of 3 matched. You've used B twice."); // moving through a row never takes another row's letter
  await K.press("Tab"); await K.press("Space"); await expect(item(page, 2).locator("[data-qk]")).toHaveAttribute("data-done", "1");
  await K.press("Tab"); expect((await focus()).n).toBe("q3-p"); await K.press("ArrowDown"); expect(await focus()).toMatchObject({ l: "Spot B. Month 2, on the earned value and actual cost lines", o: "solid" }); await expect(item(page, 3).locator(".qst")).toHaveText("Spot B picked.");
  await K.press("Tab"); await K.press("Enter"); await expect(item(page, 3).locator(".chartwords")).toContainText("Planned value climbs steadily"); await expect(item(page, 3).locator(".chartwords")).toContainText("Earned value: 10, 20, 27, 33, 38");
  await K.press("Tab"); expect(await focus()).toMatchObject({ n: "q4-s0", l: "Blank 1 of 2" }); await K.type("ov"); await K.press("Tab"); await K.type("beh"); await K.press("Tab");
  await expect(item(page, 4).locator(".qst")).toHaveText("2 of 2 filled."); await expect(page.locator("#qbcount")).toHaveText("4 of 5 answered");
  // what a screen reader gets: each item is a group named by its question and instruction, and every control says its letter and words
  const T = await page.locator("#quizform").ariaSnapshot();
  for (const re of [/group "2\. .*Choose two\."/, /checkbox "A [^"]+" \[checked\]/, /group "3\. .*Use a letter once at most\. Not every letter is used\."/, /radiogroup "1 Daily standup"/, /radio "B\. Get feedback on the finished work" \[checked\]/,
    /group "4\. .*Pick one spot on the chart\."/, /img "Earned value by month.*Actual cost: 10, 20, 32, 44, 58\."/, /radio "Spot B\. Month 2, on the earned value and actual cost lines" \[checked\]/, /combobox "Blank 1 of 2"/, /combobox "Blank 2 of 2"/, /status: 2 of 2 filled\./]) expect(T).toMatch(re);
});

for (const mode of ["exam", "handbook", "practice"]) test(`practice exam, ${mode} mode: answer, leave and come back, submit, results`, async ({ page }) => {
  accept(page); await serve(page); await page.goto("/#pmp/mock/1"); await page.reload(); await page.locator("#" + mode).click();
  const n = mode === "handbook" ? 5 : 6; let half = false;
  for (let i = 0; i < n; i++) {
    await expect(page.locator("#page .kicker").first()).toContainText(`Question ${i + 1} of ${n}`);
    const box = page.locator("#page fieldset.qitem"), id = await box.getAttribute("data-qid"), k = await kindOf(page);
    if (k === "multi" && !half) { half = true; await box.locator(".qopt", { hasText: F.multi.opts[2] }).click(); // half done survives a reload and isn't counted
      const st = await get(page, 900); expect(st.ans[id]).toBeUndefined(); expect(st.part[id]).toEqual([2]); await page.reload(); await expect(box.locator("input:checked")).toHaveCount(1);
      if (mode === "practice") { await page.locator("#qcheck").click(); await expect(box.locator(".qst")).toHaveText("Pick two answers, then check.") }
      await box.locator(".qopt", { hasText: F.multi.opts[0] }).click() }
    else await answer(page, box, k, "mq", k !== "point");
    if (SHOTS && mode === "practice") for (const c of ["light", "dark"]) { await page.emulateMedia({ colorScheme: c }); await page.screenshot({ path: path.join(SHOTS, `mock_${k}_390_${c}.png`), fullPage: true }) }
    if (mode === "practice" && k !== "single") { await expect(page.locator(".qwhy")).toHaveCount(0); if (k !== "match") { await page.locator("#qcheck").click(); await expect(page.locator("#qwhy")).toBeFocused(); await expect(page.locator("#qwhy b").first()).toHaveText(k === "point" ? "Not quite." : "Correct.") } } // the match item is left unchecked: it still counts at the end
    if (mode !== "practice" && k !== "single") { const st = await get(page, 900); expect(st.ans[id]).toEqual(k === "point" ? 2 : KEY[k]); expect(st.part).toBeUndefined() }
    if (i < n - 1) await page.locator("#nextq").click();
  }
  await page.locator("#submitnow").click(); await expect(page.locator("#page h1")).toHaveText("4 of 5 (80 percent)");
  await expect(page.locator(".reread")).toContainText("Process"); await expect(page.locator(".reread [data-lesson]").first()).toBeVisible(); // the missed chart item (R6) points at its chapters
  await page.locator("#page details summary").first().click(); await expect(page.locator("#page .qitem")).toHaveCount(n);
  await expect(page.locator("#page .qitem:has(.qpoint)")).toContainText("Your pick, wrong"); await expect(page.locator("#page .qitem:has(.qpoint)")).toContainText("Your answer: not right"); await expect(page.locator("#page .qitem:has(.qmulti)")).toContainText("Your answer: right");
  const H = await get(page, 901); expect(H.list).toHaveLength(1); expect(H.list[0]).toMatchObject({ mode, right: 4, total: 5, answered: 5, pre: mode === "handbook" ? 0 : 1, byTask: { R6: [1, 2], R8: [1, 1], P3: [1, 1], B3: [1, 1] } });
  await page.goto("/#pmp/progress"); await expect(page.locator(".finish")).toContainText("best score 80%");
});

test("an attempt saved before the types existed loads, and an answer that no longer fits its item is dropped", async ({ page }) => {
  await serve(page); await page.goto("/#pmp/home");
  // People1 to People4 were single answer items then, with number answers
  await put(page, 900, { mode: "exam", form: 1, order: ["Peo0", "Peo1", "Peo2", "Peo4"], ans: { Peo0: 1, Peo1: 3, Peo2: 0, Peo4: 2 }, flagged: { Peo0: true }, cur: 0, elapsed: 60, breaksTaken: [], onBreak: null, submitted: false, startedAt: "2026-12-01T15:00:00.000Z" });
  await page.goto("/#pmp/mock/1"); await page.reload();
  await expect(page.locator('#page input[value="1"]')).toBeChecked(); await expect(page.locator(".navgrid summary")).toHaveText("All questions (1 answered, 1 flagged)");
  await page.locator("#nextq").click(); await expect(page.locator("#page input:checked")).toHaveCount(0);
  // a finished one too, and a chapter quiz
  await page.evaluate(() => { const k = "halcyon.c900", s = JSON.parse(localStorage.getItem(k)); s.submitted = true; localStorage.setItem(k, JSON.stringify(s)) });
  await page.reload(); await expect(page.locator("#page h1")).toHaveText("1 of 4 (25 percent)");
  await put(page, 201, { pos: 999, max: 999, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { People: [0, 0], Process: [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: { v: [1, 0, 2, 1, 3], right: 2 } });
  await page.goto("/#pmp/full/1"); await page.reload(); await goSec(page, { label: /^Quiz/ }); await expect(page.locator("#qscore")).toContainText("2 of 5"); await expect(page.locator("#quizform .qk")).toHaveCount(4);
});

test("final: answers save, the score counts them, and the review and revisit list work", async ({ page }) => {
  accept(page); await serve(page); await page.goto("/#pmp/final"); await page.reload(); await page.locator("#fpreview").click();
  for (let i = 0; i < 5; i++) { const box = page.locator("#page fieldset.qitem"), k = await kindOf(page); await answer(page, box, k, "fq", k !== "match"); if (k === "match") { await page.reload(); await expect(page.locator("#page .mlet input:checked")).toHaveCount(3) }
    if (i < 4) { await page.locator("#fnextq").click(); await expect(page.locator("#page .kicker")).toContainText(`Question ${i + 2} of 5`) } }
  const order = await page.locator(".qk, .qopt .k").allTextContents(); await page.locator("#fsubmit").click();
  expect(order.length).toBeGreaterThan(0); await expect(page.locator("#page h1")).toHaveText("You passed: 4 of 5 (80 percent)"); await expect(page.locator(".finalrv")).toContainText("P3");
  await page.locator(".finalreview summary").first().click(); await expect(page.locator(".finalreview .qmatch .mrow.qwrong")).toHaveCount(2); await expect(page.locator(".finalreview .mans").first()).toContainText("Right match:");
});

test("a practice set takes them, and mastery counts each as one question", async ({ page }) => {
  await serve(page); await page.route(/full\/v2\/ch(0[2-9]|1\d)\.js/, async r => r.fulfill({ contentType: "application/javascript", body: `${file(new URL(r.request().url()).pathname.slice(1))}\n;window.HALCYON_FULL.forEach(c=>{if(c.num>1)c.quiz=[]})` })); // only chapter 1 and the bank have questions here
  await page.goto("/#pmp/home"); await put(page, 902, { tasks: { R6: [0, 5] } }); // R6 is weak, so Progress offers a set on it
  await page.goto("/#pmp/progress"); await page.reload(); await expect(page.locator("#page h1")).toHaveText("Scoreboard"); await page.locator('[data-task="R6"]').first().click(); await expect(page.locator("#prform fieldset.qitem")).toHaveCount(5); // two in the quiz, three in the bank
  const n = await page.locator("#prform fieldset.qitem").count(); for (let i = 0; i < n; i++) { const box = page.locator("#prform fieldset.qitem").nth(i); await answer(page, box, await box.locator("[data-qk]").getAttribute("data-qk"), "p" + i, i > 0) }
  await page.locator('#prform button[type="submit"]').click(); await expect(page.locator("#page .callout b")).toHaveText("4 of 5 correct."); expect((await get(page, 902)).tasks.R6).toEqual([4, 10]);
});

for (const [size, vp] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 900 }]]) for (const scheme of ["light", "dark"]) test(`fits ${size} px in ${scheme}: no side scroll, targets big enough, text and marks stand out`, async ({ page }) => {
  await page.setViewportSize(vp); await page.emulateMedia({ colorScheme: scheme }); await quiz(page);
  const audit = () => page.evaluate(() => { const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true }), rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data] };
    const L = c => { const f = x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]) }, cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) };
    const bg = e => { for (; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c[3] === 255) return c } return [255, 255, 255, 255] }, bad = [];
    document.querySelectorAll(".qk *, .qdo").forEach(e => { if (e.closest("svg") || !e.getClientRects().length || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) return; const r = cr(rgb(getComputedStyle(e).color), bg(e)); if (r < 4.5) bad.push(`${e.className || e.tagName} ${r.toFixed(2)} ${e.textContent.slice(0, 30)}`) });
    document.querySelectorAll(".qmulti label .k,.mlet,.qspot>span,.qline select").forEach(e => { const s = getComputedStyle(e), r = Math.max(cr(rgb(s.borderTopColor), bg(e.parentElement)), cr(rgb(s.backgroundColor), bg(e.parentElement))); if (r < 3) bad.push(`edge ${e.className || e.tagName} ${r.toFixed(2)}`) });
    document.querySelectorAll(".qk label,.qk select,.qk summary").forEach(e => { const b = e.getBoundingClientRect(); if (b.height && (b.height < 43.5 || b.width < 43.5)) bad.push(`small ${e.className || e.tagName} ${b.width}x${b.height}`) });
    if (document.documentElement.scrollWidth > innerWidth + 1) bad.push("side scroll"); return bad });
  const shot = async t => { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); for (const [i, k] of KINDS.entries()) await item(page, i + 1).screenshot({ path: path.join(SHOTS, `${k}_${t}_${size}_${scheme}.png`), style: ".qbar,.topnav,#narbar,.skip,#chhead{visibility:hidden!important}" }) };
  expect(await audit()).toEqual([]);
  for (const [i, k] of ["single", ...KINDS].entries()) await answer(page, item(page, i), k, "q" + i, k === "single");
  await page.mouse.move(0, 0); expect(await audit()).toEqual([]); await shot("picked");
  // the spots sit on the drawing: spot B is on the point where the two lines part
  const off = await item(page, 3).evaluate(f => { const v = f.querySelector("svg").getBoundingClientRect(), s = f.querySelectorAll(".qspot")[1].getBoundingClientRect(); return [(s.x + s.width / 2 - v.x) / v.width * 600 - 170, (s.y + s.height / 2 - v.y) / v.height * 240 - (210 - 20 / 58 * 180)] });
  off.forEach(d => expect(Math.abs(d)).toBeLessThan(4));
  await page.locator('#quizform > button[type="submit"]').click(); await expect(page.locator("#qscore")).toContainText("1 of 5"); expect(await audit()).toEqual([]); await shot("checked");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `page_checked_${size}_${scheme}.png`), fullPage: true });
});

test("an older page without the qtypes.js tag still opens, and so does one that can't fetch it", async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  await page.route(u => u.pathname === "/", async r => { const a = await r.fetch(), b = await a.text(), c = b.replace(/<script src="qtypes\.js"><\/script>/, ""); expect(c).not.toBe(b); await r.fulfill({ response: a, body: c }) });
  await page.goto("/#pmp/full/1"); await page.reload(); await expect(page.locator("#page h1, #page h2").first()).toBeVisible();
  expect(await page.evaluate(() => typeof HalcyonQ.wire)).toBe("function");
  await page.route("**/qtypes.js*", r => r.abort()); await page.reload(); await expect(page.locator("#page h1, #page h2").first()).toBeVisible();
  expect(await page.evaluate(() => typeof HalcyonQ.wire)).toBe("undefined");
  await goSec(page, { label: /^Quiz/ }); const n = await page.locator("#quizform fieldset.qitem").count(); expect(n).toBeGreaterThan(5);
  for (let i = 0; i < n; i++) await page.locator("#quizform fieldset.qitem").nth(i).locator("input").first().check({ force: true });
  await page.locator('#quizform > button[type="submit"]').click(); await expect(page.locator("#qscore")).toContainText(`of ${n}`); expect(errs).toEqual([]);
});

test("a retake after the questions changed type leaves only the decisions in the totals", async ({ page }) => {
  await quiz(page); const st = await get(page, 201);
  await put(page, 201, { ...st, quiz: { v: [1, 1, 1, 1, 1], right: 5 }, dom: { People: [3, 3], Process: [9, 9], "Business Environment": [3, 3] } });
  await page.reload(); await expect(page.locator("#qscore")).toBeVisible(); await page.locator("#qretry").click();
  expect((await get(page, 201)).dom).toEqual({ People: [0, 0], Process: [0, 0], "Business Environment": [0, 0] });
});
