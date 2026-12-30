// Two Minutes Dead on the shelf (2026-12-27): all twelve chapters, text only. What a reader sees where a picture, a recording or an exam isn't there yet, what the World page keeps back,
// and that its progress (keys from 100000, past the account records at 99990 to 99992) saves, goes up to the account and goes with Start over. Made-up players only.
import { test, expect } from "@playwright/test"; import fs from "node:fs";
const W = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W); const C = W.HALCYON_COURSES, heist = C.find(c => c.id === "heist");
const OUT = heist.scripts.filter(s => /^full\/ch\d+\.js$/.test(s)).length, LOCAL = "http://localhost:4321", HOST = "http://halcyon.test";
// a chapter with no page by page recording has no timings file: the app asks, and shows no player
// GitHub's test machine pulls only some chapters' mp3s (.github/workflows/smoke.yml): one the manifest lists that isn't on this disk is on the audio host, not missing
const FILES = JSON.parse(fs.readFileSync(new URL("../audio-manifest.json", import.meta.url), "utf8")).files, notHere = u => { const k = new URL(u).pathname.slice(1); return /\.mp3$/.test(k) && k in FILES && !fs.existsSync(new URL("../" + k, import.meta.url)) };
const watch = page => { const e = []; page.on("pageerror", x => e.push(x.message)); page.on("response", r => { if (r.status() === 404 && /heist/.test(r.url()) && !/pages\/f\d+\/timings\.json/.test(r.url()) && !notHere(r.url())) e.push("404 " + r.url()) }); return e };
const clean = async page => { expect(await page.locator("#page img").evaluateAll(L => L.filter(i => i.complete && !i.naturalWidth).length)).toBe(0); await expect(page.locator("#page")).not.toContainText(/undefined|NaN/); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0) };

test("the entry in courses.js and the one in courses/heist/entry.js are the same, but for the status", () => {
  const w = {}; new Function("window", fs.readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(w); w.HALCYON_COURSES = w.HALCYON_COURSES.filter(c => c.id !== "heist");
  new Function("window", fs.readFileSync(new URL("../courses/heist/entry.js", import.meta.url), "utf8"))(w); const { status, ...rest } = heist, b = w.HALCYON_COURSES.find(c => c.id === "heist");
  expect(status).toBe("live"); expect(b.status).toBeUndefined(); expect(JSON.parse(JSON.stringify(b))).toEqual(JSON.parse(JSON.stringify(rest)));
  for (const s of heist.scripts) expect(fs.existsSync(new URL("../" + heist.root + s, import.meta.url)), s).toBe(true);
});

// what a reader who has finished these chapters has saved: each at its last page (engine.js storyReach).
const finish = (page, ...L) => page.evaluate(L => { for (const n of L) { const k = "halcyon.c" + (100100 + n), st = JSON.parse(localStorage.getItem(k) || "null") || { pos: 0, max: 0, picks: {}, m: { trust: 50, conf: 50, health: 50 }, score: 0, flags: {}, dom: { People: [0, 0], Process: [0, 0], "Business Environment": [0, 0] }, drills: {}, ex: null, quiz: null }; st.pos = st.max = 99; localStorage.setItem(k, JSON.stringify(st)) } }, L); // past the end is the end

test("Library, home, About, World, Audiobook, Progress and Welcome read right with exams and no guide", async ({ page }) => {
  const e = watch(page);
  await page.goto("/#library"); const card = page.locator('.libcard[data-course="heist"]'); await expect(card.locator(".libcover img")).toHaveAttribute("src", /heist\/art\/cover\.jpg$/); await clean(page);
  await page.goto("/#heist/home"); await expect(page.locator("#page .ctile")).toHaveCount(OUT); await expect(page.locator("#page")).toContainText(`0 of ${OUT} chapters done`); await expect(page.locator("#page")).not.toContainText("more on the way"); await expect(page.locator("#mockbtn, #finalbtn, #rvbtn")).toHaveCount(3); await expect(page.locator("#mocksoon, #finalsoon")).toHaveCount(0); await expect(page.locator("#hfree")).toHaveCount(heist.textOnly ? 0 : 1); await clean(page);
  await page.goto("/#heist/about"); await expect(page.locator("#page")).toContainText(`${OUT} chapters`); await expect(page.locator("#page")).not.toContainText("ready now"); await expect(page.locator("#page .marks")).toContainText("isn't affiliated with or endorsed by Project Management Institute (PMI)"); await clean(page);
  await page.goto("/#heist/cast"); await expect(page.locator("#page")).toContainText("Dean Cade"); await expect(page.locator("#page")).not.toContainText("Nash"); await clean(page); // chapter 2's people wait
  await page.goto("/#heist/listen"); if (heist.textOnly) { await expect(page.locator("#page")).toContainText("isn't recorded yet"); await expect(page.locator("#page .brow")).toHaveCount(0) }
  await page.goto("/#heist/progress"); await expect(page.locator("#page h1")).toBeVisible(); await clean(page);
  await page.goto("/#upcoming"); await expect(page.locator("#page .upshelf").first()).toBeVisible(); await expect(page.locator('[data-upabout="heist"]')).toHaveCount(0); await clean(page); // written and recorded, so it isn't still being made
  await page.goto("/#me"); await expect(page.locator(".mecard .idcard")).toBeVisible(); await clean(page);
  await page.goto("/welcome"); await expect(page.locator('.book[data-book="heist"] .meta')).toHaveText("All 12 chapters out");
  if (heist.textOnly) await expect(page.locator('.book[data-book="heist"] .play')).toHaveCount(0);
  expect(e).toEqual([]);
});

// chapters recorded only as the story, with no page by page reading, as this book's were at first: the header's Listen has its own way of playing those (engine.js chStory).
// These tests take the lessons edition away, so they still cover it now that the book has one. Routes added later run first and hand on with fallback().
const storyOnly = async page => { await page.route(/heist\/audio\/audiobook\.json/, async r => { const b = JSON.parse(JSON.stringify({ full: BOOK })); Object.values(b.full).forEach(c => { delete c.study }); await r.fulfill({ json: b }).catch(() => {}) }); await page.route(/heist\/audio\/pages\/f\d+\/timings\.json/, r => r.fulfill({ status: 404, body: "" })) };
const BOOK = JSON.parse(fs.readFileSync(new URL("../courses/heist/audio/audiobook.json", import.meta.url), "utf8")).full;

test("a chapter with a lessons edition reads its own page aloud, and the Audiobook has both editions", async ({ page }) => {
  await fakePlay(page); const n = Object.keys(BOOK).find(k => BOOK[k].study); expect(n).toBeTruthy();
  await page.goto(`/#heist/full/${n}`); await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 }); expect(await tapListen(page)).toBe(true);
  expect(await page.evaluate(() => __nar.page)).toBe("intro"); expect(await page.evaluate(() => __nar.audio.src)).toMatch(new RegExp(`heist/audio/pages/f${n}/intro`)); // Dean's intro first (12/29)
  await page.goto("/#heist/listen"); await page.locator('[data-ed="study"]').click(); await expect(page.locator(`.brow[data-b="${n}"]`)).toBeEnabled(); await page.locator(`.brow[data-b="${n}"]`).click();
  await expect.poll(() => page.evaluate(() => __nar.audio.src)).toContain(`heist/audio/full-ch${String(n).padStart(2, "0")}`);
});

test("a chapter page offers Listen and plays the story recording, and the Library puts the new book on top until it's opened", async ({ page }) => {
  await storyOnly(page);
  await page.goto("/#heist/full/1"); await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 });
  await page.evaluate(() => { HTMLMediaElement.prototype.play = function () { this.muted = true; return Promise.resolve() } }); await page.locator("#chlisten").click();
  await expect.poll(() => page.evaluate(() => __nar.page + " " + __nar.book.ed + " " + __nar.book.n)).toBe("book story 1"); expect(await page.evaluate(() => __nar.audio.src)).toContain("heist/audio/story/full-ch01"); await expect(page.locator("#narbar")).toBeVisible();
  await page.goto("about:blank"); await page.goto("/robots.txt"); await page.evaluate(() => { localStorage.clear(); localStorage.setItem("halcyon.c99990", JSON.stringify({ pins: [], last: { cisa: { t: "full", n: 1, at: Date.now() } } })) });
  await page.goto("/#library"); await expect(page.locator("#libnew")).toContainText("Two Minutes Dead"); await page.locator("#libnew").click(); await expect(page).toHaveURL(/#heist/);
});

test("Listen on a chapter page comes back after a failed request and after a slow reply from another book", async ({ page }) => {
  let down = true; const J = /heist\/audio\/(audiobook|bookmarks)\.json/; await storyOnly(page); await page.route(J, r => down ? r.abort() : r.fallback());
  await page.goto("/#heist/full/1"); await expect(page.locator("#chhead .chn")).toHaveText("Ch 1"); await page.waitForTimeout(1500); await expect(page.locator("#chlisten")).toBeHidden(); down = false;
  await page.evaluate(() => { const now = Date.now.bind(Date); Date.now = () => now() + 31000; location.hash = "#heist/full/2" }); await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 });
  await page.evaluate(() => { location.hash = "#heist/full/1" }); await expect(page.locator("#chhead .chn")).toHaveText("Ch 1"); await expect(page.locator("#chlisten")).toBeVisible();
  await page.goto("about:blank"); await page.route(/asep\/audio\/pages\/f1\/timings\.json/, async r => { await new Promise(ok => setTimeout(ok, 1500)); await r.continue().catch(() => {}) });
  await page.goto("/#asep/full/1"); await expect(page.locator("#chhead")).toBeVisible(); await page.evaluate(() => { location.hash = "#heist/full/1" }); await page.waitForTimeout(3000);
  await expect(page.locator("#narbar")).toBeHidden(); await expect(page.locator("#chlisten")).toBeVisible();
});

// Listen in the header starts at the page being read. bookmarks.json says where that is, and it has to be here before the tap: an iPhone only plays from inside one.
const fakePlay = page => page.addInitScript(() => { const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "currentTime"); window.__seeks = []; window.__plays = 0; P.play = function () { this.muted = true; window.__plays++; return Promise.resolve() };
  Object.defineProperty(P, "currentTime", { configurable: true, get() { return d.get.call(this) }, set(v) { window.__seeks.push(+v); d.set.call(this, v) } }) });
const spot = (n, pid) => JSON.parse(fs.readFileSync(new URL("../courses/heist/audio/bookmarks.json", import.meta.url), "utf8")).full[n].story.find(x => x[0] === pid)[1];
const toDecision = async page => { await page.goto("/#heist/full/1"); await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 }); await page.locator("#fnext").click(); await expect(page.locator(".choice").first()).toBeVisible(); await expect(page.locator("#chlisten")).toBeVisible() };
const tapListen = page => page.evaluate(() => { const n = window.__plays; document.getElementById("chlisten").click(); return window.__plays > n }); // true: play() went out inside the tap itself
const wanted = page => page.evaluate(() => { const N = window.__nar; return N.want != null ? N.want : window.__seeks.length ? window.__seeks[window.__seeks.length - 1] : N.audio.currentTime });

test("the connection drops and comes back: Listen still starts at the page being read, and the list of places is asked for again", async ({ page }) => {
  await storyOnly(page); await fakePlay(page); let asked = 0, dead = false; await page.route(/heist\/audio\/bookmarks\.json/, r => { asked++; return dead ? r.abort() : r.continue() }); await toDecision(page); const was = asked;
  dead = true; await page.evaluate(() => { dispatchEvent(new Event("offline")); dispatchEvent(new Event("online")) }); await expect.poll(() => asked).toBeGreaterThan(was); await expect(page.locator("#chlisten")).toBeVisible();
  const failed = asked; dead = false; await expect.poll(() => asked, { timeout: 15_000 }).toBeGreaterThan(failed); // it tries again by itself
  dead = true; await page.evaluate(() => dispatchEvent(new Event("online"))); expect(await tapListen(page)).toBe(true); expect(Math.abs(await wanted(page) - spot(1, "s0"))).toBeLessThan(1.5); expect(spot(1, "s0")).toBeGreaterThan(30);
});

test("the list of places fails on the first try: it's asked for again before the tap, and a tap that beats it moves to the page when it lands", async ({ page }) => {
  await storyOnly(page); await fakePlay(page); let mode = "fail", asked = 0, go; await page.route(/heist\/audio\/bookmarks\.json/, async r => { asked++; if (mode === "fail") return r.abort(); if (mode === "hold") await new Promise(ok => go = ok); return r.continue() });
  await toDecision(page); mode = "ok"; const n = asked; await expect.poll(() => asked, { timeout: 15_000 }).toBeGreaterThan(n); await page.waitForTimeout(300);
  expect(await tapListen(page)).toBe(true); expect(Math.abs(await wanted(page) - spot(1, "s0"))).toBeLessThan(1.5);
  await page.goto("about:blank"); await page.goto("/robots.txt"); await page.evaluate(() => localStorage.clear()); mode = "fail"; await toDecision(page);
  mode = "hold"; await expect.poll(() => !!go, { timeout: 15_000 }).toBe(true); expect(await tapListen(page)).toBe(true); expect(await wanted(page)).toBeLessThan(5); mode = "ok"; go(); await expect.poll(async () => Math.abs(await wanted(page) - spot(1, "s0"))).toBeLessThan(1.5);
});

for (const [from, to, slow] of [["asep", "heist", "audiobook"], ["rally", "heist", ""], ["asep", "cphims", "audiobook"], ["heist", "asep", ""]]) test(`a quick switch from ${from} to ${to} never leaves the last book's Listen up, however slow the new book's ${slow || "audio"} files are`, async ({ page }) => {
  await storyOnly(page); await fakePlay(page); await page.goto(`/#${to}/full/1`); await expect(page.locator("#chhead")).toBeVisible({ timeout: 15_000 }); const title = await page.locator("#chhead .cht").textContent(); await page.goto(`/#${from}/full/1`); await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 }); await page.waitForTimeout(500);
  const go = []; let held = true; await page.route(new RegExp(`${to}/audio/${slow}`), async r => { if (held) await new Promise(ok => go.push(ok)); await r.fallback().catch(() => {}) });
  await page.evaluate(to => { location.hash = `#${to}/full/1` }, to); await expect(page.locator("#chhead .cht")).toHaveText(title);
  for (let k = 0; k < 8; k++) { await page.waitForTimeout(150); expect(await page.evaluate(() => { const c = document.getElementById("chlisten"); return [!c.hidden, !document.getElementById("narbar").hidden] })).toEqual([false, false]) } expect(await page.evaluate(() => window.__plays)).toBe(0);
  held = false; go.forEach(f => f()); if (to === "cphims") return; await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 }); expect(await tapListen(page)).toBe(true); expect(await page.evaluate(() => window.__nar.audio.src)).toContain(`/courses/${to}/`); // its own Listen, once they're in
});

test("a page picked from the contents list shows Story so far, the same as after a reload; Next doesn't; and the silent last page has no Listen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 }); // the contents list beside the page
  await page.goto("/#library"); await page.locator('.libcard[data-course="heist"]').click(); await page.locator("#page .ctile").first().click(); await expect(page.locator("#chhead .chn")).toHaveText("Ch 1");
  await page.locator('.secs button[data-sec="1"]:visible').first().click(); await expect(page.locator(".choice").first()).toBeVisible(); await expect(page.locator("#rcatch")).toBeVisible(); const words = await page.locator("#rcatch .rcbody").innerText();
  await page.reload(); await expect(page.locator("#rcatch .rcbody")).toHaveText(words, { useInnerText: true });
  await page.locator('.secs button[data-sec="0"]:visible').first().click(); await expect(page.locator("#recapcard")).toBeVisible(); await expect(page.locator("#rcatch")).toHaveCount(0);
  await page.locator("#fnext").click(); await expect(page.locator(".choice").first()).toBeVisible(); await expect(page.locator("#rcatch")).toHaveCount(0);
  await finish(page, 12); await page.goto("about:blank"); await page.goto("/#heist/full/12"); await expect(page.locator("#replay")).toBeVisible(); await page.waitForTimeout(1500); await expect(page.locator("#chlisten:visible, #narbar:visible")).toHaveCount(0);
});

test("a link from the exam week review shows Story so far too, with the section's heading on screen", async ({ page }) => {
  await page.goto("/#heist/review"); await page.locator('.rvgo[data-rvch="6"]').first().click(); await expect(page.locator("#rcatch")).toHaveCount(1); await page.waitForTimeout(2300);
  const sec = await page.evaluate(() => { const s = [...document.querySelectorAll("section.lesson")].find(e => Math.abs(e.getBoundingClientRect().top) < 40); return !!s }); expect(sec).toBe(true);
});

test("all twelve chapters are in", () => { expect(OUT).toBe(12); expect(heist.planned).toBe(12) });

test("every chapter opens, each one's end goes on to the next, and the last one ends with the practice exam and the final", async ({ page }) => {
  test.setTimeout(180_000);
  const e = watch(page), last = `c${heist.base + 100 + OUT}`;
  for (let n = 1; n <= OUT; n++) { await page.goto(`/#heist/full/${n}`); await expect(page.locator("#chhead .chn")).toHaveText(`Ch ${n}`); await expect(page.locator("#page .story p").first()).toBeVisible(); if (heist.textOnly) await expect(page.locator("#narbar:visible")).toHaveCount(0); await clean(page) }
  for (let i = 0; i < 60 && !(await page.locator("#replay").count()); i++) {
    while (await page.locator("#page .holdgo:visible").count()) await page.locator("#page .holdgo:visible").first().click(); // a page that stops
    if (await page.locator("#page .choice").count()) await page.locator("#page .choice").first().click();
    await clean(page); const next = page.locator("#next, #fnext").first();
    if (await next.count()) await next.click(); else { await page.evaluate(k => { const s = JSON.parse(localStorage.getItem("halcyon." + k)); s.pos++; s.max = Math.max(s.max, s.pos); localStorage.setItem("halcyon." + k, JSON.stringify(s)) }, last); await page.reload(); await expect(page.locator("#chhead .chn")).toBeVisible() }
  }
  await expect(page.locator("#replay")).toHaveText(`Replay chapter ${OUT}`); await expect(page.locator("#nextsoon, #nextch")).toHaveCount(0); await expect(page.locator("#tomock, #tofinal")).toHaveCount(2); await expect(page.locator("#page")).not.toContainText("out yet");
  for (let n = 1; n < OUT; n++) { await finish(page, n); await page.goto("about:blank"); await page.goto(`/#heist/full/${n}`); await expect(page.locator("#nextch")).toContainText(`Chapter ${n + 1}: `) }
  await page.locator("#nextch").click(); await expect(page.locator("#chhead .chn")).toHaveText(`Ch ${OUT}`);
  expect(e).toEqual([]);
});

test("the World page keeps back what a reader hasn't got to", async ({ page }) => {
  test.setTimeout(180_000); const e = watch(page); await page.goto("/#heist/cast"); await expect(page.locator("#page .castcard").first()).toBeVisible();
  const cast = await page.evaluate(() => window.HALCYON_DATA.heist.cast.map(c => ({ id: c.id, name: c.name, first: c.firstChapter, secs: c.sections.map(x => ({ n: x.unlock, title: x.title, body: x.body })), ties: (c.ties || []).map(t => ({ n: t.unlock, id: t.id, text: t.text })) })));
  const all = JSON.stringify(cast); expect(all).not.toMatch(/[\u2013\u2014]| - /); expect(Math.max(...cast.flatMap(c => c.secs.map(x => x.n)))).toBeLessThan(12); // nothing about the last chapter, not even a locked heading
  for (const c of cast) for (const t of c.ties) expect(cast.find(x => x.id === t.id).first, `${c.id} to ${t.id}`).toBeLessThanOrEqual(t.n); // a tie never names somebody you haven't met
  for (const id of ["nash", "sunshine"]) expect(JSON.stringify(cast.find(c => c.id === id))).not.toMatch(id === "nash" ? /Sunshine|Jesse|\bphone/ : /Nash|security/);
  for (const reach of [0, 1, 5, 6, 7, 8, 11, 12]) {
    if (reach) await finish(page, reach); await page.goto("about:blank"); await page.goto("/#heist/cast"); await expect(page.locator("#page .castcard")).toHaveCount(cast.length); let seen = await page.locator("#page").innerText();
    for (const c of cast) {
      const card = page.locator(`#page .castcard[data-c="${c.id}"]`); if (c.first > Math.max(1, reach + 1)) { await expect(card).toBeDisabled(); await expect(card).toContainText("Not met yet"); continue }
      await card.click(); await expect(page.locator("#page h1")).toHaveText(c.name); await expect(page.locator("#page")).not.toContainText(/undefined|NaN/); const t = await page.locator("#page").innerText(); seen += "\n" + t;
      for (const x of c.secs) for (const b of x.body) expect(t.includes(b), `${c.id} "${x.title}" after chapter ${reach}`).toBe(x.n <= Math.max(1, reach));
      await page.locator("#castback").click();
    }
    if (reach < 8) expect(seen, `after chapter ${reach}`).not.toMatch(/\bRuth\b|We always knew/); if (reach < 7) expect(seen).not.toMatch(/Duluth/); if (reach < 2) expect(seen).not.toMatch(/Kelly/); if (reach < 1) expect(seen).not.toMatch(/Nash|Price/); // a card opens once the chapter before its first is finished
  }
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
