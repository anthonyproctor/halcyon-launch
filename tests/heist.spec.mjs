// Two Minutes Dead on the shelf (2026-12-27): five of twelve chapters, text only. What a reader sees where a picture, a recording, an exam or chapter 6 isn't there yet,
// and that its progress (keys from 100000, past the account records at 99990 to 99992) saves, goes up to the account and goes with Start over. Made-up players only.
import { test, expect } from "@playwright/test"; import fs from "node:fs";
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W); const C = W.HALCYON_COURSES, heist = C.find(c => c.id === "heist");
const OUT = heist.scripts.filter(s => /^full\/ch\d+\.js$/.test(s)).length, LOCAL = "http://localhost:4321", HOST = "http://halcyon.test";
// a chapter with no page by page recording has no timings file: the app asks, and shows no player
const watch = page => { const e = []; page.on("pageerror", x => e.push(x.message)); page.on("response", r => { if (r.status() === 404 && /heist/.test(r.url()) && !/pages\/f\d+\/timings\.json/.test(r.url())) e.push("404 " + r.url()) }); return e };
const clean = async page => { expect(await page.locator("#page img").evaluateAll(L => L.filter(i => i.complete && !i.naturalWidth).length)).toBe(0); await expect(page.locator("#page")).not.toContainText(/undefined|NaN/); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0) };

test("the entry in courses.js and the one in courses/heist/entry.js are the same, but for the status", () => {
  const w = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(w); w.HALCYON_COURSES = w.HALCYON_COURSES.filter(c => c.id !== "heist");
  new Function("window", fs.readFileSync(new URL("../courses/heist/entry.js", import.meta.url), "utf8"))(w); const { status, ...rest } = heist, b = w.HALCYON_COURSES.find(c => c.id === "heist");
  expect(status).toBe("live"); expect(b.status).toBeUndefined(); expect(JSON.parse(JSON.stringify(b))).toEqual(JSON.parse(JSON.stringify(rest)));
  for (const s of heist.scripts) expect(fs.existsSync(new URL("../" + heist.root + s, import.meta.url)), s).toBe(true);
});

test("Library, home, About, World, Audiobook, Progress and Welcome read right with no pictures, exam or guide", async ({ page }) => {
  const e = watch(page);
  await page.goto("/#library"); const card = page.locator('.libcard[data-course="heist"]'); await expect(card.locator(".cvtype")).toContainText("Two Minutes Dead"); await expect(card.locator("img")).toHaveCount(0); await clean(page);
  await page.goto("/#heist/home"); await expect(page.locator("#page .ctile")).toHaveCount(OUT); await expect(page.locator("#page")).toContainText("12 planned, more on the way"); await expect(page.locator("#mocksoon")).toBeVisible(); await expect(page.locator("#hfree")).toHaveCount(heist.textOnly ? 0 : 1); await clean(page);
  await page.goto("/#heist/about"); await expect(page.locator("#page")).toContainText(`${OUT} ready now`); await expect(page.locator("#page .marks")).toContainText("isn't affiliated with or endorsed by Project Management Institute (PMI)"); await clean(page);
  await page.goto("/#heist/cast"); await expect(page.locator("#page")).toContainText("Dean Cade"); await expect(page.locator("#page")).not.toContainText("Nash"); await clean(page); // chapter 2's people wait
  await page.goto("/#heist/listen"); if (heist.textOnly) { await expect(page.locator("#page")).toContainText("isn't recorded yet"); await expect(page.locator("#page .brow")).toHaveCount(0) }
  await page.goto("/#heist/progress"); await expect(page.locator("#page h1")).toBeVisible(); await clean(page);
  await page.goto("/#me"); await expect(page.locator(".mecard .idcard")).toBeVisible(); await clean(page);
  await page.goto("/welcome"); await expect(page.locator('.book[data-book="heist"] .meta')).toHaveText(`${OUT} of 12 chapters out`);
  if (heist.textOnly) await expect(page.locator('.book[data-book="heist"] .play')).toHaveCount(0);
  expect(e).toEqual([]);
});

test("every chapter opens and every page of the last one draws; its end says the next one's coming", async ({ page }) => {
  const e = watch(page), last = `c${heist.base + 100 + OUT}`;
  for (let n = 1; n <= OUT; n++) { await page.goto(`/#heist/full/${n}`); await expect(page.locator("#chhead .chn")).toHaveText(`Ch ${n}`); await expect(page.locator("#page .story p").first()).toBeVisible(); if (heist.textOnly) await expect(page.locator("#narbar:visible")).toHaveCount(0); await clean(page) }
  for (let i = 0; i < 60 && !(await page.locator("#nextsoon").count()); i++) {
    if (await page.locator("#page .choice").count()) await page.locator("#page .choice").first().click();
    await clean(page); const next = page.locator("#next, #fnext").first();
    if (await next.count()) await next.click(); else { await page.evaluate(k => { const s = JSON.parse(localStorage.getItem("halcyon." + k)); s.pos++; s.max = Math.max(s.max, s.pos); localStorage.setItem("halcyon." + k, JSON.stringify(s)) }, last); await page.reload(); await expect(page.locator("#chhead .chn")).toBeVisible() }
  }
  await expect(page.locator("#nextsoon")).toHaveText(`Chapter ${OUT + 1} isn't out yet. It's on its way.`); await expect(page.locator("#nextch, #tomock, #tofinal")).toHaveCount(0);
  expect(e).toEqual([]);
});

test("its progress saves, goes up to the account, comes back on another device and goes with Start over; the account records stay", async ({ page }) => {
  const rows = { 99991: { showwho: false, at: 1 } }, user = { email: "robin@example.test", acct: "acct-u1", name: "Robin Vale", admin: false, tester: false, cur: 0 }; let dels = 0;
  await page.route(HOST + "/**", async r => { const q = r.request(), u = new URL(q.url());
    if (u.pathname === "/api/auth") return r.fulfill({ json: { user, progress: rows } });
    if (u.pathname === "/api/me") return r.fulfill({ json: { me: { name: user.name, joined: "2026-12-01T10:00:00.000Z", avatar: null } } });
    if (u.pathname === "/api/progress") { if (q.method() === "DELETE") { dels++; for (const k of Object.keys(rows)) if (k !== "99991") delete rows[k]; rows[99992] = { reset: 1766000000000 }; user.cur = 0; return r.fulfill({ json: { ok: true, erased: 1, kept: 0, reset: 1766000000000 } }) }
      const b = q.postDataJSON(); rows[b.chapter] = b.state; if (b.chapter % 10000 < 901) user.cur = b.chapter; return r.fulfill({ json: { ok: true } }) }
    if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) return r.fulfill({ status: 404, body: "" });
    try { await r.fulfill({ response: await r.fetch({ url: LOCAL + u.pathname + u.search }) }) } catch (x) {} });
  await page.goto(HOST + "/#heist/full/1"); await expect(page.locator("#page .chhead")).toBeVisible();
  for (let i = 0; i < 6 && !(await page.locator("#page .choice").count()); i++) await page.locator("#fnext").click();
  await page.locator("#page .choice").first().click(); await expect(page.locator("#page .outcome")).toBeVisible();
  await expect.poll(() => rows[100101] && Object.keys(rows[100101].picks || {}).length).toBe(1); expect(user.cur).toBe(100101);
  expect(Object.keys(rows).map(Number).filter(k => k < 99990)).toEqual([]); // nothing in any other book's block
  await page.evaluate(() => localStorage.clear()); await page.goto("about:blank"); await page.goto(HOST + "/"); await expect(page).toHaveURL(/#heist\/full\/1$/); await expect(page.locator("#page .outcome, #page .chhead").first()).toBeVisible(); // a new device: the account says where they were
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("halcyon.showwho")))).toBe(false); // 99991 still means the reader settings
  page.on("dialog", d => d.accept()); await page.goto(HOST + "/#me"); await expect(page.locator("#username")).toHaveText("Robin Vale"); await page.locator("#meresetbtn").click(); await page.locator("#meresetword").fill("START"); await page.locator("#meresetgo").click();
  await expect(page).toHaveURL(/#library$/); expect(dels).toBe(1); await page.waitForTimeout(1200);
  expect(Object.keys(rows).map(Number).filter(k => k < 99990 || k > 99992)).toEqual([]); expect(rows[99991]).toMatchObject({ showwho: false }); expect(rows[99992]).toEqual({ reset: 1766000000000 });
  expect(await page.evaluate(() => Object.keys(localStorage).filter(k => /^halcyon\.c100\d{3}$/.test(k)))).toEqual([]);
});
