// Project charts (figs.js, 2026-12-21): the power and interest grid, burndown, burnup, decision tree, risk heat map and fishbone, in a chapter,
// a case set and a point question; and the box that leaves test center only question types out of a practice exam.
// The samples come from tests/fixtures/qtypes.js; no live course has them. QT_SHOTS=<dir> saves screenshots at 390 and 1280 px, light and dark.
import { test, expect } from "@playwright/test";
import { goSec } from "./fixtures/frame.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), file = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const FIX = file("tests/fixtures/qtypes.js"), SHOTS = process.env.QT_SHOTS || "", N = 6;
const js = body => r => r.fulfill({ status: 200, contentType: "application/javascript", body });
const get = (page, k) => page.evaluate(k => JSON.parse(localStorage.getItem("halcyon.c" + k)), k);
async function serve(page) {
  await page.route("**/full/v2/ch01.js*", js(`${file("full/v2/ch01.js")}\n;${FIX}\n;{const c=window.HALCYON_FULL.find(c=>c.num===1);c.lesson.sections[0].body=Object.values(window.HALCYON_QT_CHARTS);c.quiz=[window.HALCYON_QT_GRIDPOINT]}`));
  await page.route("**/mock/*.js*", js(""));
  // form 1: a two question case, and one item of each type. Form 2 has no test center only types
  await page.route("**/mock/people.js*", js(`${FIX}\n;{const X=window.HALCYON_QT_FIXTURE;(window.HALCYON_MOCK=window.HALCYON_MOCK||[]).push({part:"People",cases:[window.HALCYON_QT_CASE],questions:[{...X.single,case:"qtc1",cq:1},{...X.multi,case:"qtc1",cq:2},X.single,X.match,X.point,X.pull]})}`));
  await page.route("**/mock/form2_people.js*", js(`(window.HALCYON_MOCK=window.HALCYON_MOCK||[]).push({part:"Pe2",form:2,formName:"Practice exam 2",questions:[window.HALCYON_QT_FIXTURE.single]})`));
}
// every chart on the page: labels inside the drawing, clear of each other, at least 12 px, readable on what's behind them; and no side scroll
const audit = page => page.evaluate(() => {
  const bad = [], cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true }), rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data] };
  const L = c => { const f = x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]) }, cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) };
  const page = e => { for (; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c[3] === 255) return c } return [255, 255, 255, 255] };
  document.querySelectorAll("svg.fk-plan").forEach(v => { const V = v.getBoundingClientRect(), k = v.getAttribute("class"), t = [...v.querySelectorAll("text")].map(e => ({ e, s: e.textContent, b: e.getBoundingClientRect() })), rects = [...v.querySelectorAll("rect")];
    t.forEach((a, i) => { if (a.b.left < V.left - 1 || a.b.right > V.right + 1 || a.b.top < V.top - 1 || a.b.bottom > V.bottom + 1) bad.push(`${k}: ${a.s} runs off the drawing`);
      const px = 20 * V.width / v.viewBox.baseVal.width; if (px < 12) bad.push(`${k}: text is ${px} px`);
      t.slice(0, i).forEach(o => { if (Math.min(a.b.right, o.b.right) - Math.max(a.b.left, o.b.left) > 1 && Math.min(a.b.bottom, o.b.bottom) - Math.max(a.b.top, o.b.top) > 5) bad.push(`${k}: ${a.s} touches ${o.s}`) });
      const x = a.b.x + a.b.width / 2, y = a.b.y + a.b.height / 2, under = rects.filter(r => { const q = r.getBoundingClientRect(); return x > q.left && x < q.right && y > q.top && y < q.bottom && getComputedStyle(r).fill !== "none" }).pop();
      const r = cr(rgb(getComputedStyle(a.e).fill), under ? rgb(getComputedStyle(under).fill) : page(v)); if (r < 4.5) bad.push(`${k}: ${a.s} contrast ${r.toFixed(2)}`) });
    v.querySelectorAll(".lact,.lplan,.fbr1,.fspine,.fmid").forEach(e => { const r = cr(rgb(getComputedStyle(e).stroke), page(v)); if (r < 3) bad.push(`${k}: ${e.getAttribute("class")} line ${r.toFixed(2)}`) }) });
  if (document.documentElement.scrollWidth > innerWidth + 1) bad.push("side scroll"); return bad });
const HIDE = ".qbar,.topnav,#narbar,.skip,#chhead{visibility:hidden!important}";
const snap = async (loc, name) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await loc.screenshot({ path: path.join(SHOTS, name + ".png"), style: HIDE }) } };

for (const [size, vp] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 900 }]]) for (const scheme of ["light", "dark"]) {
  test(`charts in a chapter and a point question at ${size} px in ${scheme}`, async ({ page }) => {
    await page.setViewportSize(vp); await page.emulateMedia({ colorScheme: scheme }); await serve(page); await page.goto("/#pmp/full/1"); await page.reload(); await expect(page.locator("#chsheetbtn")).toBeVisible();
    await goSec(page, { label: /Lesson|Log/ }); const C = page.locator(".pchart:has(svg.fk-plan)"); await expect(C).toHaveCount(N);
    expect(await audit(page)).toEqual([]);
    for (let i = 0; i < N; i++) { const s = C.nth(i).locator("svg"), k = /fk-plan fk-(\w+)/.exec(await s.getAttribute("class"))[1]; await expect(s).toHaveAttribute("role", "img"); expect((await s.getAttribute("aria-label")).length).toBeGreaterThan(60); await snap(C.nth(i), `chart_${k}_${size}_${scheme}`) }
    await goSec(page, { label: /^Quiz/ }); const q = page.locator("#quizform fieldset.qitem").first(); await expect(q.locator(".qspot")).toHaveCount(4);
    // each spot's middle is in its own box of the grid, whatever the page width
    const at = await q.evaluate(f => { const v = f.querySelector("svg").getBoundingClientRect(); return [...f.querySelectorAll(".qspot")].map(s => { const b = s.getBoundingClientRect(); return [(b.x + b.width / 2 - v.x) / v.width * 480, (b.y + b.height / 2 - v.y) / v.height * 426] }) });
    [[150, 106], [362, 106], [150, 294], [362, 294]].forEach(([x, y], i) => { expect(Math.abs(at[i][0] - x)).toBeLessThan(6); expect(Math.abs(at[i][1] - y)).toBeLessThan(6) });
    await expect(q.locator("svg")).not.toContainText("Manage closely"); await expect(q.locator(".fqhi")).toHaveCount(0); await q.locator(".qspot").nth(0).click(); expect(await audit(page)).toEqual([]);
    await page.locator('#quizform > button[type="submit"]').click(); await expect(page.locator("#qscore")).toContainText("1 of 1"); await snap(q, `chart_point_${size}_${scheme}`);
  });
  test(`a case set shows its charts at ${size} px in ${scheme}`, async ({ page }) => {
    await page.setViewportSize(vp); await page.emulateMedia({ colorScheme: scheme }); await serve(page); page.on("dialog", d => d.accept()); await page.goto("/#pmp/mock/1"); await page.reload(); await page.locator("#exam").click();
    for (let i = 0; i < 6 && !await page.locator(".qmcase").count(); i++) await page.locator("#nextq").click();
    const box = page.locator(".qmcase"); await expect(box).toContainText("question 1 of 2"); await expect(box.locator("svg.fk-plan")).toHaveCount(2); await expect(box.locator("svg.fk-grid")).toBeVisible(); expect(await audit(page)).toEqual([]);
    await snap(box, `case_${size}_${scheme}`);
    await page.locator("#nextq").click(); await expect(box).toContainText("question 2 of 2"); await expect(box.locator("svg.fk-burndown")).toBeVisible(); // the second question keeps the charts
    await page.locator("#submitnow").click(); await page.locator("details", { hasText: "Show every question" }).locator("summary").first().click(); await expect(page.locator(".qcase svg.fk-plan")).toHaveCount(2); expect(await audit(page)).toEqual([]);
  });
}

test("the at home box leaves out test center only types, shrinks the clock, and is remembered", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await serve(page); page.on("dialog", d => d.accept()); await page.goto("/#pmp/mock/1"); await page.reload();
  const box = page.getByRole("checkbox", { name: "I'm taking the real exam online, not at a test center" }); await expect(box).not.toBeChecked();
  await expect(page.locator(".homebox")).toContainText("leave out the 3 here (matching, pick a spot on a chart and pull-down)"); await expect(page.locator("#page")).toContainText("240 minutes"); await expect(page.locator("#page .story")).toContainText("6 questions"); await expect(page.locator("#page .story")).toContainText("2 questions are single answer, 1 is multiple response, 1 is matching, 1 is point and click, and 1 is pull-down, and all 6 count");
  await box.focus(); await page.keyboard.press("Space"); await expect(box).toBeChecked(); await expect(box).toBeFocused(); await expect(page.locator("#page .story")).toContainText("3 questions"); await expect(page.locator("#page")).toContainText("120 minutes"); await expect(page.locator("#page .story")).toContainText("2 questions are single answer, 1 is multiple response, and all 3 count"); await expect(page.locator("#page .story")).not.toContainText(/matching|pull-down/);
  if (SHOTS) for (const c of ["light", "dark"]) { await page.emulateMedia({ colorScheme: c }); await page.screenshot({ path: path.join(SHOTS, `home_390_${c}.png`) }) }
  await page.reload(); await expect(box).toBeChecked(); await page.locator("#exam").click(); await expect(page.locator(".kicker").first()).toContainText("of 3");
  const st = await get(page, 900); expect(st).toMatchObject({ home: true, limit: 7200 }); expect([...st.order].sort()).toEqual(["Peo0", "Peo1", "Peo2"]);
  await page.locator("#submitnow").click(); await expect(page.locator("#page h1")).toContainText("of 3"); await expect(page.locator("#homenote")).toBeVisible();
  await page.locator("#again").click(); await box.uncheck(); await page.locator("#practice").click(); await expect(page.locator(".kicker").first()).toContainText("of 6"); expect((await get(page, 900)).home).toBeUndefined();
  await page.goto("/#pmp/mock"); await page.reload(); await expect(page.locator("#page .story")).toContainText("Open one to see its mix of questions."); // two forms that differ
  await page.goto("/#pmp/mock/2"); await page.reload(); await expect(page.locator("#exam")).toBeVisible(); await expect(page.locator("#examhome")).toHaveCount(0); // nothing to leave out, no box
});
