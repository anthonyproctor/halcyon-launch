// The recaps read aloud (12/29, engine.js "recaps read aloud"): Listen on the resume card, Where am I? and Story so far. Silent stand-in clips made here by ffmpeg, one length for
// all of them, and a clip list with every line in it (tools/recap_voice.mjs recapLines), so nothing here needs the recording. Runs on desktop Chrome and on the iPhone profile (WebKit).
import { test, expect } from "@playwright/test"; import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { loadBook, recapLines, config, hashOf } from "../tools/recap_voice.mjs"; import { goSec, openStory, openContents } from "./fixtures/frame.mjs";
const ID = "heist", B = loadBook(ID), LINES = recapLines(B, config(ID)), ALL = Object.fromEntries(LINES.map(x => [x.h, 2])), SHOTS = process.env.RECAP_SHOTS || "";
const mp3 = {}; test.beforeAll(() => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "recapclips-")); for (const s of [1.2, 30]) { const f = path.join(d, "a.mp3"); execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", String(s), "-b:a", "32k", f]); mp3[s] = fs.readFileSync(f) } fs.rmSync(d, { recursive: true }) });
test.use({ userAgent: "halcyon-research/1.0" });
// every play, in order: which element, which file, at what speed, and whether it was asked for inside a tap or an ended handler (what iOS lets make a sound)
const spy = () => { const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "muted"), play = P.play, els = []; window.__plays = []; window.__in = "";
  const mark = (t, w) => { addEventListener(t, () => { window.__in = w; const c = new MessageChannel(); c.port1.onmessage = () => { window.__in = "" }; c.port2.postMessage(0) }, true) }; mark("click", "tap");
  P.play = function () { d.set.call(this, true); if (!els.includes(this)) els.push(this); const m = /recaps\/(\w+)\.mp3/.exec(this.src); window.__plays.push({ el: els.indexOf(this), h: m && m[1], rate: this.playbackRate, in: window.event && window.event.type === "ended" ? "ended" : window.__in, src: this.src }); return play.call(this) };
  const H = window.__ms = {}, ms = navigator.mediaSession; if (ms) { const set = ms.setActionHandler.bind(ms); ms.setActionHandler = (k, f) => { H[k] = f; try { set(k, f) } catch (e) {} } } };
async function serve(page, { clips = ALL, secs = 1.2, gone = [] } = {}) { const body = mp3[secs], asked = [];
  await page.route("**/heist/audio/recaps/clips.json*", r => r.fulfill({ json: clips }));
  await page.route("**/heist/audio/recaps/*.mp3*", r => { const h = /(\w+)\.mp3/.exec(r.request().url())[1]; asked.push(h); if (gone.includes(h)) return r.fulfill({ status: 404, body: "" }); const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ""), a = m ? +m[1] : 0, b = m && m[2] ? Math.min(+m[2], body.length - 1) : body.length - 1;
    return r.fulfill({ status: m ? 206 : 200, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Cache-Control": "max-age=60", ...(m ? { "Content-Range": `bytes ${a}-${b}/${body.length}` } : {}) }, body: body.subarray(a, b + 1) }) });
  await page.route("**/heist/audio/pages/**/*.mp3*", r => { const b = mp3[30], m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ""), a = m ? +m[1] : 0, z = m && m[2] ? Math.min(+m[2], b.length - 1) : b.length - 1; return r.fulfill({ status: m ? 206 : 200, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", ...(m ? { "Content-Range": `bytes ${a}-${z}/${b.length}` } : {}) }, body: b.subarray(a, z + 1) }) });
  await page.addInitScript(spy); return asked }
const errors = page => { const e = []; page.on("pageerror", x => e.push(x.message)); return e };
async function open(page, route) { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }) }
// answers decision 1 with this option, goes on to the next page, and comes back to the book on it: the resume card
async function back(page, o = 0) { await open(page, "/#heist/full/1"); await goSec(page, { label: /^Decision 1:/ }); if (await page.locator(".choice:not([disabled])").count()) await page.locator(`.choice[data-j="${o}"]`).click(); await page.locator("#next").click(); await open(page, "/#heist/full/1"); await expect(page.locator("#rcatch")).toBeVisible() }
const card = page => page.locator("#rcatch .rcv"), sheet = page => page.locator("#wpanel .rcv"), recaps = page => page.evaluate(() => window.__plays.filter(p => p.h));
const hashes = loc => loc.evaluateAll(L => L.map(e => { const b = e.querySelector && e.querySelector("b"), w = b && e.querySelector(".wwl"); return w ? `${b.textContent}. ${w.textContent}` : e.textContent })).then(L => L.map(hashOf));
const order = async page => { const out = []; for (const p of await recaps(page)) if (out[out.length - 1] !== p.h) out.push(p.h); return out };

test("the resume card: Listen reads its lines in order from the tap, lights each one, pauses and goes on", async ({ page }) => {
  const e = errors(page); await serve(page); await back(page); const b = card(page); await expect(b).toBeVisible(); await expect(b).toHaveAccessibleName("Listen to the story so far"); await expect(b).toContainText("Listen");
  const box = await b.boundingBox(); expect(box.height).toBeGreaterThanOrEqual(44); expect(box.width).toBeGreaterThanOrEqual(44); const want = await hashes(page.locator("#rcatch .rcbody > p")); expect(want.length).toBeGreaterThan(1);
  await b.click(); await expect(b).toHaveAccessibleName("Pause the story so far"); await expect(page.locator(".rcvon")).toHaveCount(1); await expect(page.locator("#rcatch .rcbody > p").first()).toHaveClass(/rcvon/);
  await b.click(); await expect(b).toHaveAccessibleName("Listen to the story so far"); const n = (await recaps(page)).length; await page.waitForTimeout(1600); expect((await recaps(page)).length).toBe(n); await expect(page.locator("#rcatch .rcbody > p").first()).toHaveClass(/rcvon/); // paused: it stays put
  await b.click(); await expect(page.locator("#rcatch .rcbody > p").nth(1)).toHaveClass(/rcvon/, { timeout: 8000 }); await expect(b).toHaveAccessibleName("Listen to the story so far", { timeout: 8000 }); await expect(page.locator(".rcvon")).toHaveCount(0);
  expect(await order(page)).toEqual(want); const P = await recaps(page); expect(new Set(P.map(p => p.el)).size).toBe(1); expect(P[0].in).toBe("tap"); expect(P[P.length - 1].in).toBe("ended"); expect(e).toEqual([]);
});

test("More or Less while it's reading stops it: it never reads a line that isn't on the screen", async ({ page }) => {
  await serve(page); await back(page, 1); await page.locator("#rcatchmore").click(); await card(page).click(); await expect(card(page)).toHaveAccessibleName(/^Pause/); await expect(page.locator("#rcatch .rcvon")).toHaveCount(1);
  await page.locator("#rcatchmore").click(); await expect(page.locator("#rcatchfull")).toBeHidden(); await expect(card(page)).toHaveAccessibleName(/^Listen/); await expect(page.locator(".rcvon")).toHaveCount(0);
  const n = (await recaps(page)).length; await page.waitForTimeout(1500); expect((await recaps(page)).length).toBe(n);
});

test("the clips are the reader's own choice, and More reads the long recap in the order it happened", async ({ page }) => {
  await serve(page); const call = o => hashOf(B.R.ch[1].calls[0][o]); for (const o of [1, 2]) { await page.goto("/robots.txt"); await page.evaluate(() => localStorage.clear()); await back(page, o); await page.evaluate(() => { window.__plays.length = 0 });
    await card(page).click(); await expect(card(page)).toHaveAccessibleName(/^Listen/, { timeout: 12_000 }); const L = await order(page); expect(L[L.length - 1]).toBe(call(o)) }
  await page.locator("#rcatchmore").click(); await page.evaluate(() => { window.__plays.length = 0 }); await card(page).click(); await expect(card(page)).toHaveAccessibleName(/^Listen/, { timeout: 30_000 });
  const x = B.R.recap(1, "s1", { picks: { 0: 2 }, flags: {} }, {}, {}); expect(await order(page)).toEqual([x.here, ...x.full].map(hashOf));
});

test("Where am I? reads where you are, the recap and who's in the scene; Story so far reads the whole recap; closing or changing tabs stops it", async ({ page }) => {
  await serve(page); await back(page, 1); const x = B.R.recap(1, "s1", { picks: { 0: 1 }, flags: {} }, {}, {}), who = x.who.map(w => `${w.name}. ${w.line}`), clear = () => page.evaluate(() => { window.__plays.length = 0 }), done = () => expect(sheet(page)).toHaveAccessibleName(/^Listen/, { timeout: 30_000 });
  await page.locator("#chsheetbtn").click(); await expect(sheet(page)).toHaveAccessibleName("Listen to where you are in the story"); expect((await sheet(page).boundingBox()).height).toBeGreaterThanOrEqual(44);
  await sheet(page).click(); await expect(page.locator("#wherehere")).toHaveClass(/rcvon/); await done(); expect(await order(page)).toEqual([x.here, ...x.short, "Who's in this scene", ...who].map(hashOf));
  await page.locator("#wmore").click(); await clear(); await sheet(page).click(); await done(); expect(await order(page)).toEqual([x.here, ...x.full, "Who's in this scene", ...who].map(hashOf));
  await page.locator("#wtab-story").click(); await clear(); await sheet(page).click(); await done(); expect(await order(page)).toEqual([x.here, ...x.full].map(hashOf));
  const quiet = async () => { await page.waitForTimeout(200); const n = (await recaps(page)).length; await page.waitForTimeout(1700); expect((await recaps(page)).length).toBe(n) };
  await sheet(page).click(); await page.locator("#wtab-contents").click(); await quiet(); await expect(sheet(page)).toHaveCount(0); await page.locator("#wtab-where").click(); await expect(sheet(page)).toHaveAccessibleName(/^Listen/);
  await sheet(page).click(); await page.keyboard.press("Escape"); await expect(page.locator("#wpanel")).toHaveCount(0); await quiet(); await expect(page.locator("#chsheetbtn")).toBeFocused();
  await card(page).click(); await page.locator("#chsheetbtn").click(); await quiet(); await expect(card(page)).toHaveText(/Listen/); // the sheet covers the card, so the card goes quiet
});

test("Got it and a page turn stop it", async ({ page }) => {
  await serve(page); const quiet = async () => { await page.waitForTimeout(200); const n = (await recaps(page)).length; await page.waitForTimeout(1700); expect((await recaps(page)).length).toBe(n) };
  await back(page); await card(page).click(); await page.locator("#rcatchx").click(); await quiet(); await back(page); await card(page).click(); await page.evaluate(() => { location.hash = "#library" }); await expect(page.locator("#rcatch")).toHaveCount(0); await quiet();
  await open(page, "/#heist/full/1"); await card(page).click(); await page.locator(".choice").first().click(); await quiet(); await expect(page.locator(".rcvon")).toHaveCount(0);
});

test("one voice at a time: it pauses the narration, which keeps its place, and the narration stops it", async ({ page }) => {
  await serve(page); await back(page); const nar = () => page.evaluate(() => ({ p: __nar.audio.paused, t: __nar.audio.currentTime, src: __nar.audio.src, l: __nar.listening })), spot = () => page.evaluate(() => { const L = JSON.parse(localStorage.getItem("halcyon.c100903") || "{}"); return L.page && { pid: L.page.pid, key: L.page.key, t: L.page.t } });
  await expect(page.locator("#chlisten")).toBeVisible({ timeout: 15_000 }); await page.locator("#chlisten").click(); await expect.poll(async () => (await nar()).t).toBeGreaterThan(1.2); await card(page).click(); await expect.poll(async () => (await nar()).p).toBe(true); await page.waitForTimeout(300); const a = await nar(), s = await spot(); expect(s.t).toBeCloseTo(a.t, 0); expect(a.l).toBe(false);
  await expect(card(page)).toHaveAccessibleName(/^Listen/, { timeout: 12_000 }); const z = await nar(); expect(z.t).toBe(a.t); expect(z.src).toBe(a.src); expect(z.p).toBe(true); expect(await spot()).toEqual(s); // read to the end: the narration is where it was
  await card(page).click(); await expect(card(page)).toHaveText(/Pause/); await page.locator("#narplay").click(); await expect(card(page)).toHaveAccessibleName(/^Listen/); await expect(page.locator(".rcvon")).toHaveCount(0); await expect.poll(async () => (await nar()).t).toBeGreaterThan(a.t); await expect(page.locator("#rcatch")).toBeVisible();
});

test("the reader's speed, and the lock screen's buttons", async ({ page }) => {
  await serve(page); await page.goto("/robots.txt"); await page.evaluate(() => localStorage.setItem("halcyon.rate", "1.5")); await back(page); await card(page).click(); await expect(page.locator("#rcatch .rcbody > p").nth(1)).toHaveClass(/rcvon/, { timeout: 8000 }); expect((await recaps(page)).every(p => p.rate === 1.5)).toBe(true);
  if (!(await page.evaluate(() => !!(window.__ms && window.__ms.pause)))) return; await page.evaluate(() => __ms.pause()); await expect(card(page)).toHaveAccessibleName(/^Listen/); await page.evaluate(() => __ms.play()); await expect(card(page)).toHaveAccessibleName(/^Pause/); expect(await page.evaluate(() => __nar.audio.paused)).toBe(true);
  await page.evaluate(() => { __ms.seekto && __ms.seekto({ seekTime: 9 }); __ms.stop() }); await expect(card(page)).toHaveAccessibleName(/^Listen/); expect(await page.evaluate(() => __nar.audio.currentTime)).toBe(0);
});

test("the time counts as listening, not as reading too", async ({ page }) => {
  await serve(page, { secs: 30 }); await back(page); const t = () => page.evaluate(() => { const L = JSON.parse(localStorage.getItem("halcyon.c100905") || "null"), s = [0, 0]; if (L) Object.values(L.days).forEach(d => Object.values(d.t).forEach(x => { s[0] += x[0]; s[1] += x[1] })); return s });
  const a = await t(); await card(page).click(); await page.waitForTimeout(4000); await card(page).click(); await page.waitForTimeout(300); const b = await t(); expect(b[1] - a[1]).toBeGreaterThanOrEqual(3); expect(b[1] - a[1]).toBeLessThanOrEqual(5); await page.waitForTimeout(1500); expect((await t())[1]).toBe(b[1]);
});

test("no button when a line has no clip, when the list doesn't come, with no signal, or in a book that has none", async ({ page, context }) => {
  const e = errors(page), short = hashOf(B.R.ch[1].calls[0][0]), some = { ...ALL }; delete some[short]; await serve(page, { clips: some }); await back(page, 0); await page.waitForTimeout(500); await expect(card(page)).toBeHidden(); await expect(page.locator("#rcatch")).toContainText("Got it");
  await page.route("**/heist/audio/recaps/clips.json*", r => r.fulfill({ status: 404, body: "" })); await open(page, "/#heist/full/1"); await page.waitForTimeout(500); await expect(card(page)).toBeHidden();
  await page.route("**/heist/audio/recaps/clips.json*", r => r.fulfill({ json: ALL })); await open(page, "/#heist/full/1"); await expect(card(page)).toBeVisible(); await context.setOffline(true); await expect(card(page)).toBeHidden(); await context.setOffline(false); await expect(card(page)).toBeVisible();
  let asked = 0; await page.route("**/rally/audio/recaps/**", r => { asked++; return r.fulfill({ status: 404, body: "" }) }); await open(page, "/#rally/full/2"); await openStory(page); await expect(page.locator("#wstory")).toBeVisible(); await expect(page.locator(".rcv")).toHaveCount(0); expect(asked).toBe(0); expect(e).toEqual([]);
});

test("a clip that's listed and isn't there: it stops quietly and the button goes", async ({ page }) => {
  const e = errors(page); await serve(page, { gone: [hashOf(B.R.ch[1].calls[0][0])] }); await back(page, 0); await card(page).click(); await expect(card(page)).toBeHidden({ timeout: 10_000 }); await expect(page.locator(".rcvon")).toHaveCount(0); await expect(page.locator("#rcatch")).toBeVisible(); expect(e).toEqual([]);
});

test("nothing moves when the button turns up, and it fits a phone and a desk in both themes", async ({ page, isMobile }) => {
  let go; const wait = new Promise(ok => { go = ok }); await serve(page); await back(page); await page.route("**/heist/audio/recaps/clips.json*", async r => { await wait; await r.fulfill({ json: ALL }) }); await open(page, "/#heist/full/1"); await expect(card(page)).toBeHidden(); const h = async () => (await page.locator("#rcatch").boundingBox()).height, a = await h(); go(); await expect(card(page)).toBeVisible(); expect(await h()).toBe(a);
  for (const w of isMobile ? [390] : [390, 1280]) for (const theme of ["light", "dark"]) { await page.setViewportSize({ width: w, height: 844 }); await page.emulateMedia({ colorScheme: theme }); await page.evaluate(t => { document.documentElement.dataset.theme = t }, theme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0); await card(page).click(); await page.waitForTimeout(250); if (SHOTS) await page.screenshot({ path: `${SHOTS}/card-${w}-${theme}-${isMobile ? "ios" : "cr"}.png` }); await card(page).click();
    for (const tab of ["where", "story"]) { await page.locator("#chsheetbtn").click(); if (tab === "story") await page.locator("#wtab-story").click(); expect(await page.locator("#wpanel").evaluate(p => p.scrollWidth - p.clientWidth)).toBeLessThanOrEqual(0); await sheet(page).click(); await page.waitForTimeout(250); if (SHOTS) await page.screenshot({ path: `${SHOTS}/${tab}-${w}-${theme}-${isMobile ? "ios" : "cr"}.png` }); await page.keyboard.press("Escape") } }
});
