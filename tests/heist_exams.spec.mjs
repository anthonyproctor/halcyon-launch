// Two Minutes Dead's practice exams, final and exam week review on the page (2026-12-29): they load this book's own files, save under its own keys (100900 on), leave the retired
// PMP books' saved results alone, and send a reader back to this book's own chapters.
import { test, expect } from "@playwright/test";
const keys = page => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^halcyon\.c\d+$/.test(k)).map(k => [k.slice(9), localStorage.getItem(k)])));
const watch = page => { const e = []; page.on("pageerror", x => e.push(x.message)); page.on("response", r => { if (r.status() === 404 && /heist\/(mock|final|review)/.test(r.url())) e.push("404 " + r.url()) }); return e };
const flat = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const ruled = async page => { await expect(page.locator("#page")).not.toContainText(/undefined|NaN|Tamsin|Ruth|No Cure, No Pay|The Halcyon Launch/); expect(await flat(page)).toBeLessThanOrEqual(0) };
const OLD = { c80900: { mode: "exam", form: 1, order: ["Pe10", "Pe11"], ans: { Pe11: 2 }, flagged: {}, cur: 1, elapsed: 60, breaksTaken: [], onBreak: null, submitted: false }, c80901: { list: [{ at: "2026-12-26T20:00:00.000Z", mode: "exam", f: 1, right: 140, answered: 180, total: 180, pre: 0, byTask: { P1: [1, 2] }, secs: 9000 }] }, c901: { list: [{ at: "2026-12-20T20:00:00.000Z", mode: "exam", f: 1, right: 120, answered: 180, total: 180, pre: 0, byTask: { P1: [1, 2] }, secs: 9000 }] } };

for (const width of [390, 1280]) test(`the exams at ${width}: the home card, the picker, a start page, a question of every kind and a case fit and read right`, async ({ page }) => {
  test.setTimeout(120_000); const e = watch(page); await page.setViewportSize({ width, height: 844 });
  await page.goto("/#heist/home"); await expect(page.locator("#mockbtn")).toBeVisible(); await expect(page.locator("#finalbtn")).toBeVisible(); await ruled(page);
  await page.locator("#mockbtn").click(); await expect(page.locator("#page [data-formcard]")).toHaveCount(2); await ruled(page);
  expect(await page.evaluate(() => [window.HALCYON_MOCK, (window.HALCYON_DATA.salvage || {}).mock])).toEqual([undefined, undefined]); // no other book's bank comes with it (undefined is null in some browsers' JSON)
  for (const f of [1, 2]) {
    await page.goto(`/#heist/mock/${f}`); await expect(page.locator("#page h1")).toHaveText(`Practice exam ${f}`); await expect(page.locator("#page .story")).toContainText("180 questions. Weighted like the July 2026 exam"); await expect(page.locator("#examhome")).toHaveCount(1); await ruled(page);
    await page.locator("#practice").click(); await expect(page.locator("#page fieldset.qitem")).toBeVisible();
    // one of each kind, one with a chart and every case, each drawn on its own
    const spots = await page.evaluate(f => { const st = JSON.parse(localStorage.getItem("halcyon.c" + (f === 1 ? 100900 : 100910))), by = {}; HALCYON_DATA.heist.mock.filter(p => p.form === f).forEach(p => p.questions.forEach((q, i) => by[p.part.slice(0, 3) + i] = q)); const got = {}; st.order.forEach((id, k) => { const q = by[id]; for (const t of [q.kind || "single", q.fig && "chart", q.case && "case " + q.case].filter(Boolean)) if (got[t] === undefined) got[t] = k }); return got }, f);
    expect(Object.keys(spots).sort()).toEqual([...[1, 2, 3, 4, 5].map(n => `case h${f}c${f === 2 ? n + 2 : n}`), "chart", "match", "multi", "point", "pull", "single"].sort());
    for (const [t, k] of Object.entries(spots)) { await page.evaluate(k => document.querySelector(`#page [data-q="${k}"]`).click(), k); await expect(page.locator("#page .kicker").first()).toContainText(`Question ${k + 1} of 180`); if (t.startsWith("case")) await expect(page.locator("#page .qmcase")).toBeVisible(); await ruled(page) }
  }
  expect(e).toEqual([]);
});

test("none of the 460 questions is wider than a phone", async ({ page }) => {
  test.setTimeout(180_000); await page.setViewportSize({ width: 390, height: 844 });
  const walk = async (n, sel, attr) => { const wide = await page.evaluate(async ([n, sel, attr]) => { const out = []; for (let k = 0; k < n; k++) { document.querySelector(`#page [${sel}="${k}"]`).click(); await new Promise(r => requestAnimationFrame(r)); const o = document.documentElement.scrollWidth - document.documentElement.clientWidth; if (o > 0) out.push([document.querySelector("#page fieldset.qitem").dataset[attr], o]) } return out }, [n, sel, attr]); expect(wide).toEqual([]) };
  for (const f of [1, 2]) { await page.goto(`/#heist/mock/${f}`); await page.locator("#practice").click(); await expect(page.locator("#page fieldset.qitem")).toBeVisible(); await walk(180, "data-q", "qid") }
  await page.goto("/#heist/final"); await page.locator("#fpreview").click(); await expect(page.locator("#page fieldset.qitem")).toBeVisible(); await walk(100, "data-fq", "qid");
});

test("a full exam scores, saves under this book's keys, names this book's chapters, and the retired books' results don't move", async ({ page }) => {
  const e = watch(page); page.on("dialog", d => d.accept());
  await page.goto("/robots.txt"); await page.evaluate(o => Object.entries(o).forEach(([k, v]) => localStorage.setItem("halcyon." + k, JSON.stringify(v))), OLD); const before = await keys(page);
  await page.goto("/#heist/mock/1"); await expect(page.locator("#mockgone")).toHaveCount(0); await page.locator("#exam").click(); await expect(page.locator("#page fieldset.qitem")).toBeVisible();
  // People and Business Environment all right, Process all wrong
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("halcyon.c100900")); s.ans = {}; HALCYON_DATA.heist.mock.filter(p => p.form === 1).forEach(p => p.questions.forEach((q, i) => { const id = p.part.slice(0, 3) + i; if (q.domain !== "Process") s.ans[id] = q.blanks ? q.blanks.map(b => b.a) : q.a })); localStorage.setItem("t", JSON.stringify(s)) });
  await page.goto("/robots.txt"); await page.evaluate(() => { localStorage.setItem("halcyon.c100900", localStorage.getItem("t")); localStorage.removeItem("t") });
  await page.goto("/#heist/mock/1"); await page.locator("#submitnow").click(); await expect(page.locator("#page h1")).toHaveText("106 of 180 (59 percent)"); await expect(page.locator("#page")).toContainText("PMI doesn't publish a passing score");
  const go = page.locator("#page .reread [data-lesson]"); await expect(go.first()).toBeVisible(); const n = +(await go.first().getAttribute("data-lesson")), title = await page.evaluate(n => HALCYON_DATA.heist.full.find(c => c.num === n).title, n); await expect(go.first()).toContainText(`Reread chapter ${n}, ${title}`); await ruled(page);
  await go.first().click(); await expect(page).toHaveURL(new RegExp(`#heist/full/${n}$`)); await expect(page.locator("#page section.lesson").first()).toBeVisible();
  const after = await keys(page); for (const k of Object.keys(before)) expect(after[k], k).toBe(before[k]); expect(JSON.parse(after["100901"]).list[0].right).toBe(106);
  await page.goto("/#salvage/mock/1"); await expect(page.locator("#page fieldset.qitem")).toHaveAttribute("data-qid", "Pe11"); // the old book's open attempt is where it was
  await page.goto("/#heist/progress"); await expect(page.locator("#page")).toContainText("106"); expect(e).toEqual([]);
});

test("the final is locked till all 12 chapters are done, a preview asks this book's own questions, and a pass gives this book's certificate", async ({ page }) => {
  const e = watch(page); page.on("dialog", d => d.accept());
  await page.goto("/#heist/final"); await expect(page.locator("#page .kicker")).toContainText("Two Minutes Dead"); await expect(page.locator("#page .finallock")).toContainText("finished all 12 chapters"); await ruled(page);
  await page.locator("#fpreview").click(); await expect(page.locator("#page fieldset.qitem")).toHaveAttribute("data-qid", /^HF[PRB]\d+$/); await ruled(page); await page.locator("#fquit").click();
  await page.goto("/robots.txt"); await page.evaluate(() => { localStorage.removeItem("halcyon.c100906"); for (let n = 1; n <= 12; n++) localStorage.setItem("halcyon.c" + (100100 + n), JSON.stringify({ pos: 99, max: 99, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { People: [0, 0], Process: [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null, doneAt: "2026-12-28T20:00:00.000Z" })) });
  await page.goto("/#heist/final"); await page.locator("#fstart").click(); await expect(page.locator("#page fieldset.qitem")).toBeVisible();
  const right = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("halcyon.c100906")); HALCYON_DATA.heist.final.forEach(p => p.questions.forEach((q, i) => s.cur.ans[p.part.slice(0, 3) + i] = q.blanks ? q.blanks.map(b => b.a) : q.a)); return s });
  await page.goto("/robots.txt"); await page.evaluate(s => localStorage.setItem("halcyon.c100906", JSON.stringify(s)), right);
  await page.goto("/#heist/final"); await page.locator("#fsubmit").click(); await expect(page.locator("#page h1")).toHaveText("You passed: 100 of 100 (100 percent)"); await page.locator("#fcert").click();
  await expect(page.locator(".certcourse")).toHaveText("Two Minutes Dead"); await expect(page.locator(".certdoc")).toContainText("12 chapters of lessons"); await ruled(page);
  const k = await keys(page); expect(k["906"]).toBeUndefined(); expect(k["80906"]).toBeUndefined(); expect(e).toEqual([]);
});

test("the review reads right at 390 and 1280, in this book's words", async ({ page }) => {
  for (const width of [390, 1280]) { await page.setViewportSize({ width, height: 844 }); await page.goto("/#heist/review"); await expect(page.locator("#page h1")).toHaveText("Exam week review"); await expect(page.locator("#page .story")).toContainText("bar napkins"); await ruled(page); await page.goto("about:blank") }
});
