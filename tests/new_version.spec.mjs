// A new version shows on the same open (2026-12-24). A small server stands in for the site: "deploying" changes sw.js's CACHE name and a book's title in
// courses.js. The page then opens from the old worker's saved copy, the new worker takes over, and the reader has to end up on the new title without
// doing anything, unless a reload would interrupt them. *.localhost is a secure context and isn't "localhost", so the engine registers its worker.
import { test, expect } from "@playwright/test";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { goSec } from "./fixtures/frame.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHOTS = process.env.NEWVER_SHOTS || "";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };
// MPEG-1 Layer III, 32 kbps: 26 ms frames of silence, 300 seconds. Nothing here plays a real recording
const SILENT = (() => { const n = 11540, b = Buffer.alloc(n * 104); for (let i = 0; i < n; i++) { b[i * 104] = 0xff; b[i * 104 + 1] = 0xfb; b[i * 104 + 2] = 0x10; b[i * 104 + 3] = 0xc4 } return b })();
const NEW = "Second Edition Title";
let W;
const fresh = () => ({ ver: "halcyon-v100", title: false, note: "", swHits: 0, progress: {} });
function site(req, res) {
  const S = W.state, u = new URL(req.url, "http://x"), send = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body) }, src = f => fs.readFileSync(path.join(ROOT, f), "utf8");
  if (S.down) return req.socket.destroy();
  if (u.pathname === "/sw.js") { S.swHits++; return send(TYPES[".js"], src("sw.js").replace(/const CACHE="[^"]+"/, `const CACHE="${S.ver}"`) + S.note) }
  if (u.pathname === "/config.js") return send(TYPES[".js"], src("config.js").replace(/^window\.HALCYON_AUDIO_BASE = ".*";$/m, 'window.HALCYON_AUDIO_BASE = "";').replace(/^window\.HALCYON_AUDIO_REMOTE_ONLY = true;$/m, "window.HALCYON_AUDIO_REMOTE_ONLY = false;"));
  if (u.pathname === "/courses.js") return send(TYPES[".js"], src("courses.js") + (S.title ? `\nwindow.HALCYON_COURSES.find(c=>c.id==="cisa").full_title=${JSON.stringify(NEW)};` : ""));
  if (u.pathname === "/api/auth") return send(TYPES[".json"], JSON.stringify({ user: { email: "reader@example.test", name: "Test Reader", admin: false, tester: false, cur: 0, acct: "testacct" }, progress: S.progress }));
  if (u.pathname === "/api/progress") { let d = ""; req.on("data", x => d += x); req.on("end", () => { const b = JSON.parse(d || "{}"); if (b.chapter !== undefined && b.state) S.progress[b.chapter] = b.state; send(TYPES[".json"], '{"ok":true}') }); return }
  if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) { res.writeHead(404, { "Content-Type": "application/json" }); return res.end("{}") }
  if (/\.mp3$/i.test(u.pathname)) { const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ""), a = m && m[1] ? +m[1] : 0, b = m && m[2] ? Math.min(+m[2], SILENT.length - 1) : SILENT.length - 1;
    res.writeHead(m ? 206 : 200, { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Length": b - a + 1, ...(m ? { "Content-Range": `bytes ${a}-${b}/${SILENT.length}` } : {}) }); return res.end(SILENT.subarray(a, b + 1)) }
  const f = path.normalize(path.join(ROOT, u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname)));
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("not found") }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
}
test.beforeAll(async () => { W = { state: fresh(), srv: http.createServer(site) }; await new Promise(ok => W.srv.listen(0, ok)); W.origin = `http://halcyon.localhost:${W.srv.address().port}` });
test.afterAll(async () => { W.srv.closeAllConnections(); W.srv.close() });
test.use({ serviceWorkers: "allow", userAgent: "halcyon-research/1.0" });
test.beforeEach(async ({ page }) => {
  W.state = fresh(); page.loads = 0; page.on("load", () => { if (page.url().startsWith("http")) page.loads++ });
  await page.addInitScript(() => { const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "muted"), play = P.play; window.__cc = 0; if (navigator.serviceWorker) navigator.serviceWorker.addEventListener("controllerchange", () => window.__cc++); P.play = function () { d.set.call(this, true); return play.call(this) } });
});
const url = r => W.origin + "/" + r, note = page => page.locator("#swnew");
const title = page => page.evaluate(() => window.HALCYON_COURSES.find(c => c.id === "cisa").full_title);
const deploy = () => { W.state.ver = "halcyon-v200"; W.state.title = true };
// asks until the site's sw.js has been read again: a check already under way from the page's own load may have read the old one just before deploy()
const update = async page => { const n = W.state.swHits, ask = () => page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => {})).catch(() => {}); await ask(); for (let i = 0; i < 20 && W.state.ver !== "halcyon-v100"; i++) { const on = await page.evaluate(() => caches.has("halcyon-v200")).catch(() => true); if (on) break; await page.waitForTimeout(500); await ask() } expect(W.state.swHits).toBeGreaterThan(n) };
const tookOver = async page => { await expect.poll(() => page.evaluate(() => window.__cc).catch(() => 0), { timeout: 30_000 }).toBeGreaterThan(0); expect(await page.evaluate(() => caches.has("halcyon-v200"))).toBe(true) };
const kick = page => page.evaluate(() => { document.dispatchEvent(new Event("visibilitychange")) }); // the app coming back in front: the engine looks again at whether it may reload
// a reader who has used the site before: the old worker is installed and in control
async function returning(page, route = "#library") {
  await page.goto(url(route)); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 30_000 });
  await page.goto("about:blank"); page.loads = 0;
}
async function open(page, route) { await page.goto(url(route)); await expect(page.locator("#page h1, #page h2").first()).toBeVisible({ timeout: 20_000 }) }
const settled = async (page, n) => { await page.waitForTimeout(2500); expect(page.loads).toBe(n) };
async function newTitle(page) { await expect.poll(() => title(page).catch(() => null), { timeout: 30_000 }).toBe(NEW) }

test("the first install neither reloads nor says anything", async ({ page }) => {
  await open(page, "#library"); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 30_000 });
  await settled(page, 1); await expect(note(page)).toHaveCount(0);
});

test("the Library: the first open after a deploy ends on the new version by itself, with one reload", async ({ page }) => {
  await returning(page); deploy();
  await page.goto(url("#library")); await newTitle(page);
  await expect(page.locator("#page .libgrid")).toContainText(NEW); expect(new URL(page.url()).hash).toBe("#library");
  await settled(page, 2); await expect(note(page)).toHaveCount(0);
});

test("the Library keeps its scroll through the reload", async ({ page }) => {
  await returning(page); await open(page, "#library"); await expect(page.locator(".libgrid")).toBeVisible();
  await page.mouse.wheel(0, 500); await page.waitForTimeout(800); const y = await page.evaluate(() => scrollY); expect(y).toBeGreaterThan(200);
  deploy(); await update(page); await newTitle(page);
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(y - 60);
});

test("an untouched open on a chapter reloads in place", async ({ page }) => {
  await returning(page, "#cisa/full/1"); await open(page, "#cisa/full/1"); deploy(); await update(page); await newTitle(page);
  await expect(page.locator("#fnext")).toBeVisible({ timeout: 20_000 }); expect(new URL(page.url()).hash).toBe("#cisa/full/1"); await settled(page, 2);
});

test("mid chapter: a notice, not a reload; the Library then brings the new version", async ({ page }) => {
  await returning(page, "#cisa/full/1"); await open(page, "#cisa/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 20_000 });
  await page.mouse.wheel(0, 400); await page.waitForTimeout(400); const y = await page.evaluate(() => scrollY);
  deploy(); await update(page); await tookOver(page);
  await expect(note(page)).toBeVisible(); await expect(note(page)).toContainText("A new version is ready."); await settled(page, 1);
  expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThan(3);
  await page.locator("#swx").click(); await expect(note(page)).toBeHidden();
  await page.locator("#liblink").click(); await newTitle(page); expect(new URL(page.url()).hash).toBe("#library"); await settled(page, 2);
});

test("Refresh on the notice keeps the page of the chapter", async ({ page }) => {
  await returning(page, "#cisa/full/1"); await open(page, "#cisa/full/1"); const h = () => page.locator("#page").evaluate(e => { const c = e.querySelector("#rcatch"); return e.innerText.replace(c ? c.innerText : "", "").replace(/\s+/g, " ").slice(0, 500) }); const first = await h(); // without Story so far, which shows after a refresh
  await page.locator("#fnext").click(); await expect.poll(h).not.toBe(first); await page.waitForTimeout(500); const here = await h();
  deploy(); await update(page); await page.locator("#swgo").click(); await newTitle(page);
  await expect.poll(() => h().catch(() => ""), { timeout: 20_000 }).toBe(here); await settled(page, 2);
});

test("while an episode plays, nothing reloads, even on the Library, and the notice stays clear of the player", async ({ page }) => {
  await returning(page, "#pmp/listen"); await open(page, "#pmp/listen"); await page.locator('.brow[data-b="1"]').click();
  await page.waitForFunction(() => !__nar.audio.paused && __nar.audio.currentTime > 0.2, null, { timeout: 20_000 });
  deploy(); await update(page); await tookOver(page); await expect(note(page)).toBeVisible();
  const clear = () => page.evaluate(() => { const n = document.getElementById("swnew").getBoundingClientRect(), b = document.getElementById("narbar").getBoundingClientRect(); return n.bottom <= b.top && n.top >= 0 });
  expect(await clear()).toBe(true);
  await page.locator("#liblink").click(); await expect(page.locator(".libgrid")).toBeVisible(); await page.waitForTimeout(500); expect(await clear()).toBe(true);
  await settled(page, 1); expect(await page.evaluate(() => __nar.audio.paused)).toBe(false);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/player-390.png` });
  await page.locator("#narplay").click(); await page.waitForFunction(() => __nar.audio.paused && !__nar.listening && !__nar.soft, null, { timeout: 20_000 });
  await page.locator("#listenlink").click(); await expect(page.locator('.brow[data-b="1"]')).toBeVisible(); expect(page.loads).toBe(1);
  const spot = () => page.evaluate(() => (JSON.parse(localStorage.getItem("halcyon.c904")).book || {}).t); const t = await spot(); expect(t).toBeGreaterThan(0);
  await page.locator("#liblink").click(); await newTitle(page); await page.waitForTimeout(1500); expect(await spot()).toBeGreaterThanOrEqual(t);
});

test("an open quiz: no reload and no notice until it's left", async ({ page }) => {
  await returning(page, "#cisa/full/1"); await open(page, "#cisa/full/1"); await goSec(page, { label: /^Quiz/ }); await expect(page.locator("#quizform")).toBeVisible();
  await page.locator("#quizform input[type=radio]").first().check(); deploy(); await update(page); await tookOver(page); await kick(page);
  await settled(page, 1); await expect(note(page)).toBeHidden(); expect(await page.locator("#quizform input:checked").count()).toBe(1);
  await goSec(page, { label: /^Opening/ }); await expect(note(page)).toBeVisible(); await settled(page, 1);
});

test("a phone opened again right on a half finished quiz: never reloaded, not even untouched in the first seconds, and what's picked stays", async ({ page }) => {
  await returning(page, "#cisa/full/1"); await open(page, "#cisa/full/1"); await goSec(page, { label: /^Quiz/ }); await expect(page.locator("#quizform")).toBeVisible();
  await page.goto("about:blank"); page.loads = 0; await page.goto(url("#cisa/full/1")); await expect(page.locator("#quizform")).toBeVisible({ timeout: 20_000 }); // back on the quiz, nothing touched yet
  deploy(); await update(page); await tookOver(page); await settled(page, 1); await expect(note(page)).toHaveCount(0);
  for (const q of [0, 1, 2]) await page.locator(`#quizform input[name=q${q}]`).first().check();
  for (let i = 0; i < 3; i++) { await kick(page); await page.waitForTimeout(500) } // locked and unlocked
  await settled(page, 1); await expect(note(page)).toBeHidden(); expect(await page.locator("#quizform input:checked").count()).toBe(3); expect(await title(page)).not.toBe(NEW);
});

test("an open practice exam: no reload and no notice, and the Library brings the new version", async ({ page }) => {
  await returning(page, "#cisa/mock/1"); await open(page, "#cisa/mock/1"); await page.locator("#exam").click(); await expect(page.locator("#mocktime")).toBeVisible();
  await page.locator("#page input[name=mq]").first().check(); deploy(); await update(page); await tookOver(page); await kick(page);
  await settled(page, 1); await expect(note(page)).toBeHidden(); await expect(page.locator("#page input[name=mq]:checked")).toHaveCount(1);
  await page.locator("#liblink").click(); await newTitle(page); await page.goto(url("#cisa/mock/1")); await expect(page.locator("#page input[name=mq]:checked")).toHaveCount(1, { timeout: 20_000 });
});

test("typed text: never reloaded over, and Refresh asks first", async ({ page }) => {
  await returning(page); await open(page, "#library");
  await page.evaluate(() => { const t = document.createElement("textarea"); t.id = "typed"; document.getElementById("page").prepend(t) });
  await page.locator("#typed").fill("half a thought"); await page.locator("#typed").blur();
  deploy(); await update(page); await tookOver(page); await expect(note(page)).toBeVisible(); await settled(page, 1);
  let asked = ""; page.once("dialog", d => { asked = d.message(); d.dismiss() }); await page.locator("#swgo").click();
  expect(asked).toContain("isn't saved"); await settled(page, 1); await expect(page.locator("#typed")).toHaveValue("half a thought");
});

test("one automatic reload per version: a worker that keeps changing under the same version can't loop", async ({ page }) => {
  await returning(page); deploy(); await page.goto(url("#library")); await newTitle(page); await page.waitForTimeout(1500); const n = page.loads;
  for (const x of ["\n//a", "\n//b"]) { W.state.note = x; await update(page); await page.waitForTimeout(2000) }
  await tookOver(page); expect(page.loads).toBe(n); await expect(note(page)).toBeVisible();
});

test("back in front: the app asks for a new version at most every 5 minutes, then shows it", async ({ page }) => {
  await returning(page); await open(page, "#library"); await page.waitForTimeout(2500); deploy(); const hits = W.state.swHits, back = () => page.evaluate(() => { document.dispatchEvent(new Event("visibilitychange")) });
  await back(); await page.waitForTimeout(1000); expect(W.state.swHits).toBe(hits);
  await page.evaluate(() => { const now = Date.now.bind(Date); Date.now = () => now() + 6 * 60000 }); await back(); await newTitle(page); expect(W.state.swHits).toBeGreaterThan(hits); await settled(page, 2);
});

test("a tab left open in front finds a new version by the clock, with nobody touching it", async ({ page }) => {
  await page.clock.install(); await returning(page); await open(page, "#library"); deploy();
  await page.clock.fastForward(7 * 60000); await newTitle(page); expect(new URL(page.url()).hash).toBe("#library");
});

test("offline right after the update, the new version still opens", async ({ page }) => {
  await returning(page); deploy(); await page.goto(url("#library")); await newTitle(page); await page.waitForTimeout(1500);
  W.state.down = true; await page.context().setOffline(true); await page.reload();
  await expect(page.locator(".libgrid")).toContainText(NEW, { timeout: 20_000 }); await expect(note(page)).toHaveCount(0);
});

for (const [name, viewport] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 800 }]]) for (const colorScheme of ["light", "dark"])
  test(`the notice at ${name}, ${colorScheme}: on screen, 44px buttons, no sideways scroll, clear of the dock`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme });
    await returning(page, "#cisa/full/1"); await open(page, "#cisa/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 20_000 }); await page.mouse.wheel(0, 300);
    deploy(); await update(page); await expect(note(page)).toContainText("A new version is ready.", { timeout: 30_000 }); await page.waitForTimeout(300);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/notice-${name}-${colorScheme}.png` });
    const m = await page.evaluate(() => { const r = q => { const b = document.querySelector(q).getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height } }; return { n: r("#swnew"), go: r("#swgo"), x: r("#swx"), dock: r("#usercard"), wide: document.documentElement.scrollWidth - innerWidth, h: innerHeight } });
    for (const b of [m.go, m.x]) { expect(b.w).toBeGreaterThanOrEqual(44); expect(b.h).toBeGreaterThanOrEqual(44) }
    expect(m.wide).toBeLessThanOrEqual(0); expect(m.n.l).toBeGreaterThanOrEqual(0); expect(m.n.r).toBeLessThanOrEqual(viewport.width); expect(m.n.b).toBeLessThanOrEqual(name === "390" ? m.dock.t : m.h);
  });
