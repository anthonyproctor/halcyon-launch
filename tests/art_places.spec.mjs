// Two Minutes Dead's scene pictures, each one right after its paragraph (2026-12-29): on every page of every chapter in both editions, on pages that stop, with Listen, and
// with a file that isn't there. Every picture is listed and answered with one real one here, painted or not. ART_SHOTS=folder saves screenshots.
import { test, expect } from "@playwright/test"; import fs from "node:fs";
const w = {}; w.window = w; for (const f of ["order.js", "courses.js"]) new Function("window", fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"))(w);
const heist = w.HALCYON_COURSES.find(c => c.id === "heist"); for (const s of heist.scripts) new Function("window", "HalcyonOrder", fs.readFileSync(new URL("../" + heist.root + s, import.meta.url), "utf8"))(w, w.HalcyonOrder);
const D = w.HALCYON_DATA.heist, IDS = Object.values(D.places).flatMap(P => Object.values(P).flat().map(x => x[0])), JPG = fs.readFileSync(new URL("../courses/heist/art/scenes/f1p3.jpg", import.meta.url)), SHOTS = process.env.ART_SHOTS || "";
const silence = () => { const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "muted"), play = P.play; Object.defineProperty(P, "muted", { configurable: true, get() { return d.get.call(this) }, set() { d.set.call(this, true) } }); P.play = function () { d.set.call(this, true); return play.call(this) } };
const list = (page, L) => page.route(/\/assets\.js(\?|$)/, async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()) + `window.HALCYON_ASSETS=window.HALCYON_ASSETS.filter(f=>!f.startsWith("courses/heist/art/scenes/")).concat(${JSON.stringify(L.map(i => `courses/heist/art/scenes/${i}.jpg`))});` }) });
// the engine keeps its names to itself, so the copy the page gets here has one way in: window.__in("code") runs inside it
test.beforeEach(async ({ page }) => { await page.addInitScript(silence); await page.route(/\/engine\.js(\?|$)/, async r => { const res = await r.fetch(), t = await res.text(); if (!t.includes("window.__nar=NAR;")) throw new Error("engine.js has moved __nar"); await r.fulfill({ response: res, body: t.replace("window.__nar=NAR;", "window.__nar=NAR;window.__in=(c,a)=>eval(c);") }) }); await page.route(/heist\/art\/scenes\/.*\.jpg/, r => r.fulfill({ contentType: "image/jpeg", body: JPG })) });
const open = async (page, n = 1) => { await page.goto("about:blank"); await page.goto(`/#heist/full/${n}`); await expect(page.locator("#page .story p").first()).toBeAttached({ timeout: 30_000 }) };
// put the reader on a page of the open chapter: decided or not, been past it or not
const GO = `S=freshFull();if(a.decided)CH.scenes.forEach((sc,i)=>applyPick(S,sc,i,sc.opts.findIndex(x=>x.best)));S.max=a.past?99:a.k;S.pos=a.k;HOLD.k=null;render()`;
const at = (page, k, o = {}) => page.evaluate(([go, a]) => { window.__in(go + ";save()", a) }, [GO, { k, ...o }]);
const stepOf = (page, pg) => page.evaluate(pg => window.__in(`steps(CH).findIndex(x=>x.k===a||x.p===a||x.k==="scene"&&CH.scenes[x.i].id===a)`, pg), pg);

for (const story of [true, false]) test(`every picture is right after its paragraph, once, and never on another page: ${story ? "Story mode" : "the full book"}`, async ({ page }) => {
  test.setTimeout(240_000); await list(page, IDS); await page.addInitScript(s => localStorage.setItem("halcyon.storymode", JSON.stringify(s)), story);
  for (let n = 1; n <= 12; n++) { await open(page, n); await expect(page.locator("#chhead .chn")).toHaveText("Ch " + n); await page.evaluate(() => window.__in("bookWhole(COURSE)"));
    for (const seen of [{}, { decided: true, past: true }]) { const got = await page.evaluate(([go, seen]) => { const out = [], N = window.__in("steps(CH).length"); for (let k = 0; k < N; k++) { window.__in(go, { k, ...seen }); const pg = window.__in(`(x=>x.k==="scene"?CH.scenes[x.i].id:x.p||x.k)(steps(CH)[a])`, k);
          document.querySelectorAll("#page .inpic").forEach(d => { const im = d.querySelector("img"), p = d.previousElementSibling; out.push([/(f\d+p\d+)\.jpg$/.exec(im.getAttribute("src"))[1], pg, p ? p.classList.contains("prop") ? "PROP" : HalcyonOrder.picPlain(p.innerHTML) : "", im.alt, im.getAttribute("loading"), d.parentElement.classList.contains("story")]) }) } return out }, [GO, seen]);
      const want = Object.entries(D.places[n]).flatMap(([pg, L]) => L.map(x => [pg, ...x])); expect(got.map(x => x[0]).sort()).toEqual(want.map(x => x[1]).sort());
      for (const [pg, id, a, b] of want) { const g = got.find(x => x[0] === id); expect(g[1], id).toBe(pg); if (g[2] !== "PROP") { expect(g[2].startsWith(a) && g[2].endsWith(b), `${id}: ${g[2].slice(0, 40)}`).toBe(true) } expect(g[3], id).toBe(D.alt[id]); expect(g[4]).toBe("lazy"); expect(g[5]).toBe(true) } } }
});

test("the real files: every banner, scene, portrait and the cover is there, opens, and is its right size", async ({ page }) => {
  test.setTimeout(120_000); await page.unroute(/heist\/art\/scenes\/.*\.jpg/); const R = "courses/heist/"; await open(page, 1);
  const want = [...IDS.map(i => [`${R}art/scenes/${i}.jpg`, 1280, 440]), ...Array.from({ length: 12 }, (_, i) => [`${R}art/full-ch${String(i + 1).padStart(2, "0")}.jpg`, 1200, 480]), ...D.cast.map(c => [`${R}cast/${c.id}.jpg`, 400, 400]), [`${R}art/cover.jpg`, 1200, 500]]; expect(want.length).toBe(156);
  const bad = await page.evaluate(async want => { const out = []; for (const [src, w, h] of want) { const i = new Image(); i.src = "/" + src; try { await i.decode() } catch (e) {} if (i.naturalWidth !== w || i.naturalHeight !== h || !window.HALCYON_ASSETS.includes(src)) out.push(`${src} ${i.naturalWidth}x${i.naturalHeight}`) } return out }, want); expect(bad).toEqual([]);
  for (let n = 1; n <= 12; n++) { await open(page, n); const b = page.locator("#page .chart:not(.scenepic) img"); await expect(b).toHaveAttribute("src", new RegExp(`full-ch${String(n).padStart(2, "0")}\\.jpg$`)); await expect(b).toHaveAttribute("alt", D.alt[`ch${String(n).padStart(2, "0")}-banner`]); await expect.poll(() => b.evaluate(i => i.naturalWidth)).toBe(1200);
    const pics = page.locator("#page .inpic img"); for (let k = 0; k < await pics.count(); k++) { const p = pics.nth(k); if (!(await p.locator("xpath=ancestor::*[contains(@class,'holdb')]").count())) { await p.scrollIntoViewIfNeeded(); await expect.poll(() => p.evaluate(i => i.naturalWidth)).toBe(1280) } } }
});

test("a page that stops: a picture past the stop isn't there to see until the reader's past it", async ({ page }) => {
  test.setTimeout(120_000); await list(page, IDS); let done = 0;
  for (const ch of D.full) for (const [pg, L] of Object.entries(D.places[ch.num])) { const T = pg === "open" ? ch.opening : pg === "end" ? [] : /^b/.test(pg) ? w.HalcyonOrder.between(ch).find(b => b.pid === pg).text : ch.scenes.find(s => s.id === pg).text({ picks: {}, flags: {}, m: {} }, {}, {});
    const plain = T.map(w.HalcyonOrder.picPlain), holds = T.map((x, i) => /<!--hold/.test(x) && i > 0 && i < T.length - 1 ? i : -1).filter(i => i >= 0); if (!holds.length) continue;
    await page.evaluate(() => { try { localStorage.clear() } catch (e) {} }); await open(page, ch.num); await at(page, await stepOf(page, pg));
    for (let side = 0; side <= holds.length; side++) { for (const [id, a, b] of L) { const i = w.HalcyonOrder.picSpot(plain, a, b), on = holds.filter(h => h < i).length; await expect(page.locator(`#page .inpic img[src*="/${id}.jpg"]`), `${id}, side ${side}`).toBeVisible({ visible: on === side }); done++ } if (side < holds.length) await page.locator(".holdgo:visible").click() } }
  expect(done).toBeGreaterThan(5);
});

test("a picture waits for its own space, and a file that isn't there leaves nothing", async ({ page }) => {
  await list(page, ["f1p1", "f1p2"]); let go; await page.unroute(/heist\/art\/scenes\/.*\.jpg/); await page.route(/heist\/art\/scenes\/.*\.jpg/, async r => { if (/f1p2/.test(r.request().url())) return r.fulfill({ status: 404, body: "" }); await new Promise(ok => go = ok); return r.fulfill({ contentType: "image/jpeg", body: JPG }) });
  await open(page); const pic = page.locator('#page .inpic:has(img[src*="f1p1"])'), next = () => page.evaluate(() => { const d = document.querySelector('#page .inpic img[src*="f1p1"]').parentElement; return [d.offsetHeight, d.nextElementSibling.offsetTop] });
  await pic.scrollIntoViewIfNeeded(); await expect.poll(() => !!go).toBe(true); const before = await next(); expect(before[0]).toBeGreaterThan(100); go(); await expect.poll(() => pic.locator("img").evaluate(i => i.naturalWidth)).toBe(1280); expect(await next()).toEqual(before);
  await page.locator("#page .story p").last().scrollIntoViewIfNeeded(); await expect(page.locator('#page .inpic img[src*="f1p2"]')).toHaveCount(0); await expect(page.locator("#page .inpic")).toHaveCount(1);
  await page.goto("about:blank"); await page.unrouteAll({ behavior: "ignoreErrors" }); await list(page, []); const asked = []; page.on("request", r => { if (/art\/scenes/.test(r.url())) asked.push(r.url()) }); await open(page); await expect(page.locator("#page .inpic")).toHaveCount(0); expect(asked).toEqual([]);
});

test("Listen with pictures between the paragraphs: every word still maps, a tap after a picture plays from its word, a tap on a picture does nothing, and the page comes back", async ({ page }) => {
  await list(page, IDS); const words = D.full[0].opening.map(p => p.replace(/<!--m:[a-z]+-->/g, "")).filter(p => !/^\s*<!--/.test(p)).flatMap(p => p.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean)), W = words.map((x, i) => [x, +(0.2 + i * 0.1).toFixed(2), +(0.28 + i * 0.1).toFixed(2)]), T = words.length / 10 + 1, SR = 4000, N = Math.round(T * SR), wav = Buffer.alloc(44 + N * 2);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + N * 2, 4); wav.write("WAVEfmt ", 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36); wav.writeUInt32LE(N * 2, 40);
  await page.route(/heist\/audio\/pages\/f1\/timings\.json/, r => r.fulfill({ json: { open: { d: T, w: W } } }));
  await page.route(/audio\/pages\/f1\/open\.mp3/, r => { const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ""); if (!m) return r.fulfill({ contentType: "audio/wav", headers: { "Accept-Ranges": "bytes" }, body: wav }); const a = +m[1], b = m[2] ? +m[2] : wav.length - 1; return r.fulfill({ status: 206, contentType: "audio/wav", headers: { "Accept-Ranges": "bytes", "Content-Range": `bytes ${a}-${b}/${wav.length}` }, body: wav.subarray(a, b + 1) }) });
  await open(page); await page.waitForFunction(() => window.__nar.page === "open" && window.__nar.map && window.__nar.map.length); expect(await page.evaluate(() => { const N = window.__nar, W = N.timings.f1.open.w; return [W.filter((x, i) => N.map[i] == null || N.words[N.map[i]].textContent !== x[0]).length, document.querySelectorAll("#page .inpic").length] })).toEqual([0, 2]);
  const pic = page.locator("#page .inpic").first(); await pic.scrollIntoViewIfNeeded(); await pic.click(); expect(await page.evaluate(() => window.__nar.audio.paused)).toBe(true); await expect(page.locator("#fzoom")).toHaveCount(0);
  const i = await page.evaluate(() => { const w = document.querySelector("#page .inpic").nextElementSibling.querySelector(".w"); w.id = "tapw"; return window.__nar.map.indexOf(window.__nar.words.indexOf(w)) }); await page.locator("#tapw").click();
  await expect.poll(() => page.evaluate(() => window.__nar.audio.paused)).toBe(false); const t = await page.evaluate(() => window.__nar.audio.currentTime); expect(t).toBeGreaterThan(W[i][1] - 0.2); expect(t).toBeLessThan(W[i][1] + 3);
  await expect.poll(() => page.evaluate(() => { const h = document.querySelector("#page .w.hl"); return !!h && !!(document.querySelector("#page .inpic").compareDocumentPosition(h) & 4) })).toBe(true); // the highlight is past the picture
  await page.evaluate(() => window.__nar.audio.pause()); await page.locator("#fnext").click(); await expect(page.locator(".choice").first()).toBeVisible(); await page.goto("about:blank"); await page.goto("/#heist/full/1"); await expect(page.locator(".choice").first()).toBeVisible(); // the saved place
});

test("World: a face for the people the reader's met, only initials for the rest", async ({ page }) => {
  await page.goto("/#heist/cast"); await expect(page.locator("#page .castcard").first()).toBeVisible(); const cards = await page.locator("#page .castcard").evaluateAll(L => L.map(c => [c.dataset.c, c.disabled, c.querySelectorAll("img").length]));
  expect(cards.length).toBe(D.cast.length); for (const [id, locked, n] of cards) { expect(locked, id).toBe(D.cast.find(c => c.id === id).firstChapter > 1); expect(n, id).toBe(locked ? 0 : 1) }
  await page.goto("about:blank"); await page.goto("/#rally/cast"); await expect(page.locator("#page .castcard:disabled img").first()).toBeAttached({ timeout: 30_000 }); // the other books' World is as it was
});

for (const [name, viewport] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 900 }]]) for (const colorScheme of ["light", "dark"]) test(`a picture on the page at ${name}, ${colorScheme}: the text's width, its own shape, nothing off the side`, async ({ page }) => {
  await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await open(page); if (SHOTS) { await expect.poll(() => page.locator("#page .chart img").first().evaluate(i => i.naturalWidth)).toBeGreaterThan(0); await page.screenshot({ path: `${SHOTS}/open-${name}-${colorScheme}.png` }) }
  await at(page, await stepOf(page, "b1")); const pic = page.locator("#page .inpic"); await expect(pic).toHaveCount(1); await pic.evaluate(d => d.scrollIntoView({ block: "center" })); await expect.poll(() => pic.locator("img").evaluate(i => i.naturalWidth)).toBe(1280);
  const b = await pic.boundingBox(), p = await page.locator("#page .story p").first().boundingBox(); expect(b.width / b.height).toBeCloseTo(32 / 11, 1); expect(b.x).toBeGreaterThanOrEqual(0); expect(b.x + b.width).toBeLessThanOrEqual(viewport.width); expect(Math.abs(b.width - p.width)).toBeLessThanOrEqual(10); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  if (SHOTS) { await page.waitForTimeout(900); await page.screenshot({ path: `${SHOTS}/f1p3-${name}-${colorScheme}.png` }); await page.goto("/#heist/cast"); await page.waitForTimeout(700); await page.screenshot({ path: `${SHOTS}/cast-${name}-${colorScheme}.png` }); await page.goto("/#library"); await page.waitForTimeout(700); await page.locator('.libcard[data-course="heist"]').scrollIntoViewIfNeeded(); await page.waitForTimeout(500); await page.screenshot({ path: `${SHOTS}/library-${name}-${colorScheme}.png` }) }
});
