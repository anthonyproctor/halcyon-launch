// The same practice exam open in two tabs (12/29): each tab writes the whole attempt, so the one that heard nothing used to write its old copy over the other's answers.
// Now what a tab changed is put on top of whatever is saved. Checked with the storage event (tabs side by side) and without it (a phone that froze the tab in the back).
import { test, expect } from "@playwright/test";
const deaf = () => addEventListener("storage", e => e.stopImmediatePropagation(), true); // runs before the page's own listeners
const get = (page, k) => page.evaluate(k => JSON.parse(localStorage.getItem("halcyon.c" + k)), k), n = o => Object.keys(o || {}).length;
const errors = page => { const e = []; page.on("pageerror", x => e.push(x.message)); return e };
async function answer(page, count, opt = 0) { for (let i = 0; i < count; i++) { await page.locator("input[name=mq]").nth(opt).check(); await page.locator("#nextq").click() } }
async function two(browser, info, quiet) { const { userAgent, viewport, isMobile, hasTouch, deviceScaleFactor } = info.project.use, ctx = await browser.newContext({ userAgent, viewport, isMobile, hasTouch, deviceScaleFactor, baseURL: info.project.use.baseURL, serviceWorkers: "block" }); const a = await ctx.newPage(), b = await ctx.newPage(); if (quiet) for (const p of [a, b]) await p.addInitScript(deaf); return { ctx, a, b } }
const open = async (page, route) => { await page.goto(route); await expect(page.locator("#page h1, #page fieldset.qitem").first()).toBeVisible({ timeout: 30_000 }) };
const K = 60900; // LSAT form 1: every question is one of five

for (const quiet of [true, false]) test(`one exam, two tabs${quiet ? ", neither hears the other" : ""}: five answers in one and one in the other are six`, async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, quiet), e = [errors(a), errors(b)]; await open(a, "/#lsat/mock/1"); await a.locator("#practice").click(); await expect(a.locator("fieldset.qitem")).toBeVisible();
  await open(b, "/#lsat/mock/1"); await expect(b.locator("fieldset.qitem")).toBeVisible(); await b.locator("[data-q='1']").evaluate(x => x.click()); await answer(b, 5); expect(n((await get(b, K)).ans)).toBe(5);
  await a.locator("input[name=mq]").nth(2).check(); const st = await get(a, K); expect(n(st.ans)).toBe(6);
  await a.locator("#flagq").check(); await b.locator("#prev").click(); await b.locator("#flagq").check(); const f = await get(a, K); expect(n(f.ans)).toBe(6); expect(Object.values(f.flagged).filter(Boolean).length).toBe(2);
  if (!quiet) await expect(a.locator(".navgrid summary")).toContainText("6 answered"); expect(e).toEqual([[], []]); await ctx.close();
});
test("the same question answered in both: the later answer stands, and one taken back stays taken back", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true); await open(a, "/#lsat/mock/1"); await a.locator("#exam").click(); await expect(a.locator("fieldset.qitem")).toBeVisible(); await open(b, "/#lsat/mock/1");
  const v = async (p, k) => { await p.locator("input[name=mq]").nth(k).check(); return +(await p.locator("input[name=mq]").nth(k).inputValue()) }; await v(b, 1); const last = await v(a, 3), st = await get(a, K); expect(st.ans[st.order[0]]).toBe(last); expect(n(st.ans)).toBe(1); await ctx.close();
});
test("an exam handed in from one tab: the other shows the results at its next move, and the history has it once", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true); for (const p of [a, b]) p.on("dialog", d => d.accept()); await open(a, "/#lsat/mock/1"); await a.locator("#exam").click(); await expect(a.locator("fieldset.qitem")).toBeVisible(); await open(b, "/#lsat/mock/1");
  await answer(a, 2); await b.locator("[data-q]").last().evaluate(x => x.click()); await b.locator("input[name=mq]").first().check(); await b.locator("#nextq").click(); await expect(b.locator("#again")).toBeVisible(); expect(n((await get(b, K)).ans)).toBe(3); // a's two went in with it
  await a.locator("input[name=mq]").first().evaluate(x => x.click()); await expect(a.locator("#again")).toBeVisible(); const st = await get(a, K); expect(st.submitted).toBe(true); expect(n(st.ans)).toBe(3); expect((await get(a, K + 1)).list.length).toBe(1);
  // a new attempt begun in one of them isn't wiped by "again" in the other
  await b.locator("#again").click(); await b.locator("#practice").click(); await b.locator("input[name=mq]").first().check(); await a.locator("#again").click(); await expect(a.locator("fieldset.qitem")).toBeVisible(); expect(n((await get(a, K)).ans)).toBe(1); await ctx.close();
});
test("a full sitting in two tabs that don't hear each other keeps both tabs' answers", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true), key = 60990; for (const p of [a, b]) p.on("dialog", d => d.accept()); await open(a, "/#lsat/mock/sitting"); await a.locator("#sitstart").click(); await expect(a.locator("#sithead")).toBeVisible(); await open(b, "/#lsat/mock/sitting"); await expect(b.locator("#sithead")).toBeVisible();
  await b.evaluate(() => { document.querySelector("[data-q='1']").click() }); await answer(b, 5); // tab a's clock looks at the saved copy once a second, so its answer goes in on the same turn as b's last write
  const more = await a.evaluate(k => { document.querySelector("[data-q='0']").click(); const s = JSON.parse(localStorage.getItem(k)); s.ans[s.secs[0].order[9]] = 1; s.upd = Date.now() + 500; localStorage.setItem(k, JSON.stringify(s)); document.querySelectorAll("input[name=mq]")[2].click(); return s.secs[0].order }, "halcyon.c" + key);
  let st = await get(a, key); expect(n(st.ans)).toBe(7); expect(st.ans[more[0]]).toBeGreaterThanOrEqual(0);
  // b closes the section; a's answer to a question in it comes too late, and a goes where b is
  await b.evaluate(() => document.querySelector("#sitend").click()); await a.evaluate(() => { const r = document.querySelectorAll("input[name=mq]")[0]; if (r) r.click() }); await expect(a.locator("#sithead")).toContainText("Section 2 of 4"); st = await get(a, key); expect(st.sec).toBe(1); expect(n(st.ans)).toBe(7); await ctx.close();
});

// ---------- everything else that saves more than one answer at a time ----------
const click = (page, sel, k = 0) => page.evaluate(([s, k]) => { const e = document.querySelectorAll(s)[k]; if (!e) throw new Error("no " + s); e.click() }, [sel, k]);
test("the final assessment: both tabs' answers stay, it's handed in once, and the other tab follows", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true), key = 100906, e = [errors(a), errors(b)]; for (const p of [a, b]) p.on("dialog", d => d.accept()); await open(a, "/#heist/final"); await a.locator("#fpreview").click(); await expect(a.locator("fieldset.qitem")).toBeVisible(); await open(b, "/#heist/final"); await expect(b.locator("fieldset.qitem")).toBeVisible();
  const radio = await b.evaluate(() => { const F = window.HALCYON_DATA.heist.final, c = JSON.parse(localStorage.getItem("halcyon.c100906")).cur, plain = new Set(F.flatMap(p => p.questions.map((q, i) => [p.part.slice(0, 3) + i, q])).filter(([, q]) => !window.HalcyonQ.kind(q)).map(x => x[0])); return c.order.map((id, k) => [id, k]).filter(([id]) => plain.has(id)).map(x => x[1]) });
  for (const k of radio.slice(1, 6)) { await click(b, `[data-fq='${k}']`); await click(b, "input[name=fq]", 1) } expect(n((await get(b, key)).cur.ans)).toBe(5);
  await click(a, `[data-fq='${radio[0]}']`); await click(a, "input[name=fq]", 2); let c = (await get(a, key)).cur; expect(n(c.ans)).toBe(6); await click(b, "#fflag"); c = (await get(a, key)).cur; expect(n(c.ans)).toBe(6); expect(Object.values(c.flagged).filter(Boolean).length).toBe(1);
  await click(b, "#fsubmit"); await expect(b.locator("#fagain")).toBeVisible(); await click(a, "input[name=fq]", 0); await expect(a.locator("#fagain")).toBeVisible(); let F = await get(a, key); expect(F.cur).toBeNull(); expect(F.list.length).toBe(1); expect(n(F.list[0].ans)).toBe(6);
  await click(b, "#fagain"); await expect(b.locator("fieldset.qitem")).toBeVisible(); await click(b, `[data-fq='${0}']`); const id = (await get(b, key)).cur.id; await click(a, "#fagain"); await expect(a.locator("fieldset.qitem")).toBeVisible(); expect((await get(a, key)).cur.id).toBe(id); expect(e).toEqual([[], []]); await ctx.close();
});
async function chapter(page, book, ch, base, patch = {}) { await open(page, `/#${book}/full/${ch}`); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }); await page.waitForFunction(([b, c]) => !!((window.HALCYON_DATA || {})[b] || {}).full?.find(x => x.num === c), [book, ch]) }
const go = async (page, re) => { await page.locator("#chsheetbtn").click(); const t = page.locator("#wtab-contents"); if (await t.count() && (await t.getAttribute("aria-selected")) !== "true") await t.click(); await page.locator("#wpanel .secs [data-sec]", { hasText: re }).first().click(); await expect(page.locator("#wpanel")).toHaveCount(0) };
test("a chapter in two tabs: the quiz from one and the decisions, a drill and a lab from the other are all there, and the score is right", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true), key = 100101, e = [errors(a), errors(b)]; await chapter(a, "heist", 1); await chapter(b, "heist", 1);
  await go(b, /^Decision 1:/); await click(b, ".choice[data-j='1']"); await click(b, "#next"); // b goes on with the story; a, which still has the chapter as it was, does the quiz
  await go(a, /^Quiz/); await a.evaluate(() => { document.querySelectorAll("#quizform fieldset.qitem, form fieldset.qitem").forEach(f => { const r = f.querySelector("input[type=radio]"); if (r) r.click() }); (document.querySelector("#quizform") || document.querySelector("form")).requestSubmit() }); let st = await get(a, key);
  const full = !!st.quiz; if (!full) await expect(a.locator("#page")).toContainText(/finish|answer/i); // a quiz with other question types asks for the rest first
  if (!full) { await a.evaluate(() => { const c = window.HALCYON_DATA.heist.full.find(x => x.num === 1); return c.quiz.length }); }
  expect(st.picks || {}).toEqual({ 0: 1 }); await go(a, /^Drill/); await a.evaluate(() => { document.querySelectorAll("#drillform input[id^=df]").forEach(i => { i.value = "5" }); document.querySelector("#drillform").requestSubmit() }); st = await get(a, key); expect(n(st.picks)).toBe(1); expect(n(st.drills)).toBe(1);
  await click(b, ".choice[data-j='0']"); st = await get(b, key); expect(n(st.picks)).toBe(2); expect(n(st.drills)).toBe(1);
  const right = await b.evaluate(() => { const c = window.HALCYON_DATA.heist.full.find(x => x.num === 1), s = JSON.parse(localStorage.getItem("halcyon.c100101")); return Object.entries(s.picks).reduce((t, [k, j]) => t + c.scenes[k].opts[j].s, 0) }); expect(st.score).toBe(right); expect(Object.values(st.dom).reduce((t, x) => t + x[1], 0)).toBe(6 + (st.quiz ? st.quiz.v.length * 3 : 0));
  // a decision taken back in one tab stays taken back, and the chapter started over in one tab starts over in both
  await go(a, /^Decision 1:/); await click(a, "#redo"); st = await get(a, key); expect(st.picks[0]).toBeUndefined(); expect(st.picks[1]).toBeDefined(); await click(b, "#next"); expect((await get(b, key)).picks[0]).toBeUndefined();
  b.on("dialog", d => d.accept()); await b.evaluate(() => { const s = JSON.parse(localStorage.getItem("halcyon.c100101")); localStorage.setItem("halcyon.c100101", JSON.stringify({ ...s, picks: {}, drills: {}, quiz: null, score: 0, pos: 0, max: 0, rd: 9 })) }); await go(a, /^Drill/); st = await get(a, key); expect(n(st.picks)).toBe(0); expect(st.rd).toBe(9); expect(e).toEqual([[], []]); await ctx.close();
});
test("the chapter quiz itself, from a tab that didn't hear about the other's decisions", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true), key = 90101; await chapter(a, "rally", 1); await chapter(b, "rally", 1); await go(b, /^Decision 1:/); await click(b, ".choice[data-j='0']"); await go(a, /^Quiz/);
  await a.evaluate(() => { const names = new Set([...document.querySelectorAll("fieldset.qitem input[type=radio]")].map(r => r.name)); names.forEach(x => document.querySelector(`input[name="${x}"]`).click()); document.querySelector("fieldset.qitem").closest("form").requestSubmit() }); let st = await get(a, key); expect(st.quiz).toBeTruthy(); expect(st.picks[0]).toBe(0);
  await click(b, "#next"); st = await get(b, key); expect(st.quiz).toBeTruthy(); expect(n(st.picks)).toBe(1); await ctx.close();
});
test("two labs of one chapter in two tabs: what each tab answered stays, and a lab goes on saving after the two were put together", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true); await chapter(a, "heist", 1); const picks = Object.fromEntries([...Array(12)].map((_, i) => [i, 0])); await a.evaluate(p => { const s = { pos: 0, max: 40, picks: p, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: Object.fromEntries(window.HALCYON_DATA.heist.meta.DOMS.map(d => [d, [0, 0]])), drills: {}, ex: null, quiz: null }; localStorage.setItem("halcyon.c100102", JSON.stringify(s)) }, picks);
  await chapter(a, "heist", 2); await chapter(b, "heist", 2); for (const p of [a, b]) { await go(p, /^Labs/); await expect(p.locator(".lab, [id^=lab-]").first()).toBeVisible() }
  const ids = await a.locator("#page [id^=lab-tm]").evaluateAll(L => L.map(x => x.id.slice(4))), tries = async (p, id) => Object.values((((await get(p, 100102)).labs || {})[id] || {}).q || {}).reduce((t, q) => t + (q.t || 0) + (q.ok ? 1 : 0), 0); expect(ids.length).toBe(2);
  const once = (p, id) => p.evaluate(id => { const el = document.getElementById("lab-" + id), b = [...el.querySelectorAll("[data-chk]")].find(x => el.querySelector(`[data-qin="${x.dataset.chk}"], input[name="lq_${id}_${x.dataset.chk}"]`)), q = b.dataset.chk, r = el.querySelector(`input[name="lq_${id}_${q}"]`), t = el.querySelector(`[data-qin="${q}"]`); if (r) r.click(); else t.value = "987654"; b.click() }, id);
  await once(b, ids[1]); await once(a, ids[0]); expect([await tries(a, ids[0]), await tries(a, ids[1])]).toEqual([1, 1]); await once(a, ids[0]); await once(b, ids[1]); expect([await tries(a, ids[0]), await tries(a, ids[1])]).toEqual([2, 2]); await ctx.close();
});
test("the essay: a tab that only had it open doesn't put its old copy back", async ({ browser }, info) => {
  const { ctx, a, b } = await two(browser, info, true); await a.goto("/#lsat/writing/parks"); await a.locator("#wrstart").click(); await expect(a.locator("#wrnotes")).toBeVisible(); const route = await a.evaluate(() => location.hash); await b.goto("/" + route); await expect(b.locator("#wrnotes")).toBeVisible();
  await a.locator("#wrnotes").fill("The town should keep the bridge."); await a.waitForTimeout(2300); await b.evaluate(() => dispatchEvent(new Event("pagehide"))); const v = await a.evaluate(() => { const k = Object.keys(localStorage).find(k => /\.writing\./.test(k)); return JSON.parse(localStorage.getItem(k)).cur.notes }); expect(v).toBe("The town should keep the bridge."); await ctx.close();
});
