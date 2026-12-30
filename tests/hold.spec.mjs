// A page that stops (<!--hold:5.5-->, docs/NARRATION_GATES.md): on Hearth ch1's first decision with a marker put in on the way to the
// browser, and a made-up narration for it (a WAV of tones and a timings entry). Nothing in the repo carries the marker for this.
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import { goSec } from "./fixtures/frame.mjs";

const FILE = new URL("../courses/asep/full/ch01.js", import.meta.url), SRC = fs.readFileSync(FILE, "utf8");
const at = SRC.indexOf(".`,", SRC.indexOf("text:")) + 3;
const CH = SRC.slice(0, at) + " `I waited for the last one.`, `<!--hold:5.5-->`, `Then the lights came back.`," + SRC.slice(at);
const w = {}; new Function("window", CH)(w);
const paras = w.HALCYON_DATA.asep.full[0].scenes[0].text({ flags: {}, score: 0, m: {}, picks: {} }, {}, {});
// one word every 0.2 s, 5.5 s of nothing at the marker
const W = []; let t = 0.2, hold = null;
for (const p of paras) { if (/^<!--hold/.test(p)) { hold = [+t.toFixed(2), 5.5]; t += 5.5; continue } for (const x of p.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean)) { W.push([x, +t.toFixed(2), +(t + 0.18).toFixed(2)]); t += 0.2 } }
const D = t + 1, SR = 8000, wav = (() => { const n = Math.round(D * SR), b = Buffer.alloc(44 + n * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40); return b })();

// muted by the spec itself: WebKit can't be muted by a switch
const silence = () => { const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "muted"), play = P.play;
  Object.defineProperty(P, "muted", { configurable: true, get() { return d.get.call(this) }, set() { d.set.call(this, true) } }); P.play = function () { d.set.call(this, true); return play.call(this) } };
// WebKit's Linux build (GitHub's test machine) sends the touch and never the click a real iPhone makes of it on tappable text (checked there 12/29), so on that build the tap is a click at the same place
const NOCLICK = process.platform === "linux";
const press = (loc, isMobile, o) => isMobile && !NOCLICK ? loc.tap(o) : loc.click(o);
test.beforeEach(async ({ page }) => {
  await page.addInitScript(silence);
  await page.route(/courses\/asep\/full\/ch01\.js/, r => r.fulfill({ contentType: "text/javascript", body: CH }));
  await page.route(/audio\/pages\/f1\/timings\.json/, r => r.fulfill({ json: { s0: { d: D, w: W, hold: [hold] } } }));
  await page.route(/audio\/pages\/f1\/s0\.mp3/, r => { const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ""); if (!m) return r.fulfill({ contentType: "audio/wav", headers: { "Accept-Ranges": "bytes" }, body: wav });
    const a = +m[1], b = m[2] ? +m[2] : wav.length - 1; return r.fulfill({ status: 206, contentType: "audio/wav", headers: { "Accept-Ranges": "bytes", "Content-Range": `bytes ${a}-${b}/${wav.length}` }, body: wav.subarray(a, b + 1) }) });
});
async function scene(page, story, amb) {
  await page.addInitScript(([s, a]) => { localStorage.setItem("halcyon.storymode", JSON.stringify(s)); localStorage.setItem("halcyon.amb", JSON.stringify(a)) }, [story, !!amb]);
  await page.goto("/#asep/full/1"); await expect(page.locator("#fnext")).toBeVisible({ timeout: 15_000 });
  await goSec(page, { label: /^Decision 1/ }); await expect(page.locator(".holda")).toBeVisible();
}
const LAST = ".holda .story p >> nth=-1", FIRST = ".holdb .story p >> nth=0";

for (const story of [true, false]) test(`${story ? "Story" : "full"} edition: the line ends its page, and the tap opens the next one on its next line`, async ({ page, isMobile }) => {
  await scene(page, story);
  await expect(page.locator(LAST)).toHaveText("I waited for the last one."); await expect(page.locator(".holdb")).toBeHidden(); await expect(page.locator(".choices")).toBeHidden();
  // nothing written under the line: only the arrow, close enough to be seen with the line, then a screen of nothing
  const below = await page.evaluate(() => { const p = [...document.querySelectorAll(".holda .story p")].pop().getBoundingClientRect(), g = document.getElementById("holdgo").getBoundingClientRect(); return { text: document.getElementById("holdgo").textContent.trim(), gap: g.bottom - p.bottom, arrow: document.querySelector("#holdgo svg").getBoundingClientRect().bottom - p.bottom, h: innerHeight } });
  expect(below.text).toBe(""); expect(below.gap).toBeGreaterThan(below.h * 0.95); expect(below.arrow).toBeGreaterThan(40); expect(below.arrow).toBeLessThan(140);
  const saved = () => page.evaluate(() => Object.entries(localStorage).filter(([k]) => /asep/.test(k) && /full/.test(k)).map(([k, v]) => k + v.replace(/"(at|t|ts)":\d+/g, "")).join()), before = await saved(), pos = await page.locator(".chpos").textContent();
  await press(page.getByRole("button", { name: "Continue", exact: true }), isMobile);
  await expect(page.locator(FIRST)).toHaveText("Then the lights came back."); await expect(page.locator(".holda")).toBeHidden(); await expect(page.locator("#holdgo")).toBeHidden();
  // it opens the page: nothing else is on screen above it
  await expect.poll(() => page.evaluate(() => document.querySelector(".holdb .story p").getBoundingClientRect().top)).toBeLessThan(90);
  expect(await page.evaluate(() => { const y = document.querySelector(".holdb .story p").getBoundingClientRect().top; return [...document.querySelectorAll("#page h1,#page h2,#page .kicker,#page .chhead,#page p")].filter(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < y - 1 }).map(e => e.textContent) })).toEqual([]);
  expect(await saved()).toBe(before); expect(await page.locator(".chpos").textContent()).toBe(pos); // not a step
  await expect(page.locator(".choice")).toHaveCount(4); await page.locator(".choice").first().click();
  await expect(page.locator(".outcome")).toBeVisible(); await expect(page.locator(".holdgap")).toHaveCount(1); await expect(page.locator(".holda")).toHaveCount(0);
});

test("the voice goes quiet for 5.5 s, the page waits, then turns on the next word and keeps following; the background sound is out for it", async ({ page, isMobile }) => {
  await scene(page, true, true);
  await expect.poll(() => page.evaluate(() => window.__nar.page)).toBe("s0");
  await press(page.locator(LAST), isMobile, { position: { x: 5, y: 8 } });
  await expect.poll(() => page.evaluate(() => window.__nar.audio.paused), { timeout: 10_000 }).toBe(false);
  await expect.poll(() => page.evaluate(() => window.__nar.audio.currentTime), { timeout: 15_000 }).toBeGreaterThan(hold[0] + 2);
  await expect(page.locator(".holda")).toBeVisible(); expect(await page.locator(".holda .hl").textContent()).toBe("one.");
  expect(await page.evaluate(() => window.__ambq())).toEqual({ hush: true, loud: 0 });
  await expect(page.locator(".holdb")).toBeVisible({ timeout: 10_000 });
  expect(await page.evaluate(() => window.__nar.audio.currentTime)).toBeGreaterThan(hold[0] + 5.4);
  await expect.poll(() => page.locator(".holdb .hl").textContent()).toMatch(/lights|came|back/); // the highlight is on the words being read
  const off = await page.evaluate(() => { const N = window.__nar, w = N.timings[N.key].s0.w, i = N.map.indexOf(N.cur); return N.audio.currentTime - w[i][1] }); expect(Math.abs(off)).toBeLessThan(0.45);
  await expect.poll(() => page.evaluate(() => window.__ambq().hush)).toBe(false);
});

test("a tap during the silence turns the page and it stays turned", async ({ page, isMobile }) => {
  await scene(page, false); await expect.poll(() => page.evaluate(() => window.__nar.page)).toBe("s0");
  await press(page.locator(LAST), isMobile, { position: { x: 5, y: 8 } });
  await expect.poll(() => page.evaluate(() => window.__nar.audio.currentTime), { timeout: 15_000 }).toBeGreaterThan(hold[0] + 0.5);
  await press(page.locator("#holdgo"), isMobile); await expect(page.locator(".holdb")).toBeVisible();
  await page.waitForTimeout(1500); await expect(page.locator(".holdb")).toBeVisible(); expect(await page.evaluate(() => window.__nar.audio.paused)).toBe(false);
  await expect.poll(() => page.locator(".holdb .hl").count(), { timeout: 10_000 }).toBe(1); await expect(page.locator("#narfollow")).toBeHidden();
});

// an iPhone's notch and home bar: neither engine has insets here, so the stylesheet is served with an iPhone 15's (59 and 34 px) written in
for (const story of [true, false]) for (const scheme of ["light", "dark"]) test(`${story ? "Story" : "full"} edition, ${scheme}: the arrow clears the bottom bar, the next line clears the notch`, async ({ page, isMobile }) => {
  await page.emulateMedia({ colorScheme: scheme });
  const css = fs.readFileSync(new URL("../css/components.css", import.meta.url), "utf8").replace(/env\(safe-area-inset-top(,\s*0px)?\)/g, "59px").replace(/env\(safe-area-inset-bottom(,\s*0px)?\)/g, "34px");
  await page.route(/css\/components\.css/, r => r.fulfill({ contentType: "text/css", body: css }));
  await scene(page, story);
  await page.locator(LAST).evaluate(e => window.scrollTo(0, e.getBoundingClientRect().bottom + scrollY - innerHeight * 0.6)); // the line a little past the middle, as it's read
  await page.waitForTimeout(500); await page.screenshot({ path: test.info().outputPath("before.png") });
  // what a finger would touch at the arrow is the control, not the bar; and it's darker or lighter than the page it's on
  const arrow = await page.evaluate(() => { const s = document.querySelector("#holdgo svg"), r = s.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.bottom - 1); return { hit: !!e && !!e.closest("#holdgo"), bottom: r.bottom, h: innerHeight, wide: document.documentElement.scrollWidth - innerWidth, ink: getComputedStyle(s).color, page: getComputedStyle(document.body).backgroundColor } });
  expect(arrow.hit).toBe(true); expect(arrow.wide).toBeLessThanOrEqual(0); expect(arrow.ink).not.toBe(arrow.page);
  await press(page.locator("#holdgo svg"), isMobile); await expect(page.locator(".holdb")).toBeVisible();
  const line = () => page.locator(FIRST).evaluate(e => e.getBoundingClientRect().top);
  await expect.poll(line).toBeLessThan(130); expect(await line()).toBeGreaterThanOrEqual(59); expect(await page.evaluate(() => document.querySelector(".chhead").getBoundingClientRect().bottom)).toBeLessThanOrEqual(1); // nothing beside the notch await page.waitForTimeout(300); await page.screenshot({ path: test.info().outputPath("after.png") });
});

test("a reload or a return from another page opens the first side; a scene without the marker has none of this", async ({ page, isMobile }) => {
  await scene(page, false); await press(page.locator("#holdgo"), isMobile); await expect(page.locator(".holdb")).toBeVisible(); await page.reload();
  await expect(page.locator(LAST)).toBeVisible({ timeout: 15_000 }); await expect(page.locator(".holdb")).toBeHidden();
  await press(page.locator("#holdgo"), isMobile); await goSec(page, { p: 0 }); await expect(page.locator("#fnext")).toBeVisible();
  await goSec(page, { label: /^Decision 1/ }); await expect(page.locator(LAST)).toBeVisible(); await expect(page.locator(".holdb")).toBeHidden();
  await press(page.locator("#holdgo"), isMobile); await press(page.locator(".choice").first(), isMobile); await press(page.locator("#next"), isMobile);
  await expect(page.locator(".choice").first()).toBeVisible(); await expect(page.locator(".holda, .holdb, .holdgo, .holdgap")).toHaveCount(0); await expect(page.locator("#page")).not.toHaveClass(/holdon/);
});
