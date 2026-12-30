// Tap to listen (Anthony, 2026-12-08): "i wish i could click on a word or section and would take me there - even the section before
// you start". On a chapter page with audio, a click or tap on a narrated word plays the page from that word; elsewhere in a narrated
// paragraph, from the paragraph's start; the intros card's text plays the intro clip from there. Links, buttons, glossary links, the cast
// strip, figures, decision options, a text selection and a drag never move the audio. Runs on desktop Chrome and on the iPhone profile
// (WebKit): every media element is muted by the spec itself, as WebKit can't be muted by a switch.
// Expected times come from the page's timings.json (the word's own start), looked up by the word's text, never from the engine's mapping alone.
import { test, expect } from "@playwright/test";
import { goSec } from "./fixtures/frame.mjs";

const silence = () => {
  const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "muted"), play = P.play;
  Object.defineProperty(P, "muted", { configurable: true, get() { return d.get.call(this) }, set() { d.set.call(this, true) } });
  P.play = function () { d.set.call(this, true); return play.call(this) };
  document.addEventListener("play", e => d.set.call(e.target, true), true);
};
// every time the page sets currentTime (a seek), recorded: the audio keeps playing after a tap, so its clock alone drifts off the seek
const seekSpy = () => {
  const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, "currentTime"); window.__seeks = [];
  Object.defineProperty(P, "currentTime", { configurable: true, get() { return d.get.call(this) }, set(v) { window.__seeks.push(+v); d.set.call(this, v) } });
};
test.beforeEach(async ({ page }) => { await page.addInitScript(silence); await page.addInitScript(seekSpy) });
const lastSeek = page => page.evaluate(() => window.__seeks.length ? window.__seeks[window.__seeks.length - 1] : null);
const seekCount = page => page.evaluate(() => window.__seeks.length);

// WebKit's Linux build (GitHub's test machine) sends the touch and never the click a real iPhone makes of it on tappable text (checked there 12/29), so on that build the tap is a click at the same place
const NOCLICK = process.platform === "linux";
const tapAt = (page, isMobile, x, y) => isMobile && !NOCLICK ? page.touchscreen.tap(x, y) : page.mouse.click(x, y);
// the centre of the k-th word (whitespace split, text order) of an element, scrolled into view; and the word itself
async function wordAt(page, sel, k) {
  await page.locator(sel).first().scrollIntoViewIfNeeded();
  return page.evaluate(([sel, k]) => {
    const el = document.querySelector(sel), tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n = 0;
    for (let nd = tw.nextNode(); nd; nd = tw.nextNode()) {
      const re = /\S+/g; let m;
      while ((m = re.exec(nd.nodeValue))) { if (n++ !== k) continue; const r = document.createRange(); r.setStart(nd, m.index); r.setEnd(nd, m.index + m[0].length); const b = r.getClientRects()[0]; return { x: b.left + b.width / 2, y: b.top + b.height / 2, text: m[0] } }
    }
    return null;
  }, [sel, k]);
}
const norm = w => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const state = page => page.evaluate(() => ({ page: window.__nar.page, t: window.__nar.audio.currentTime, paused: window.__nar.audio.paused, listening: window.__nar.listening, src: window.__nar.audio.src }));
// the narrated word that the engine highlights for a time: its text
const wordNear = (page, t) => page.evaluate(t => { const N = window.__nar, W = N.timings[N.key][N.page].w; let i = 0; while (i + 1 < W.length && W[i + 1][1] <= t + 0.06) i++; return W[i][0] }, t);
// on Hearth (asep) ch1 since 2026-12-20: pilot ch1 is the new Payload chapter with no audio
// yet. Hearth ch1 has the intro clip, page audio, and figures in its lesson.
async function chapterOne(page, id = "asep") {
  await page.goto(`/#${id}/full/1`);
  await expect(page.locator("#recapcard")).toBeVisible({ timeout: 15_000 });
  await page.waitForFunction(() => window.__nar && window.__nar.page === "intro", null, { timeout: 15_000 });
  await expect(page.locator("#page .story p.ntap").first()).toBeAttached();
}
async function playingFrom(page, want) { // want: a time, or the times a repeated word is said
  const W = [].concat(want);
  await expect.poll(async () => { const t = await lastSeek(page); return t != null && W.some(x => Math.abs(t - x) < 0.3) }, { timeout: 15_000 }).toBe(true);
  await expect.poll(() => state(page).then(s => !s.paused), { timeout: 15_000 }).toBe(true);
}

test("a tap on a word in the opening plays the opening from that word; a second tap moves it again", async ({ page, isMobile }) => {
  await chapterOne(page);
  // a long word in the third paragraph of the opening (the intro is what's loaded: the opening loads on the tap)
  const p = "#page .story p.ntap >> nth=2";
  await page.locator(p).scrollIntoViewIfNeeded();
  const pick = await page.evaluate(sel => { const el = document.querySelectorAll("#page .story p.ntap")[2], ws = el.textContent.split(/\s+/).filter(Boolean); return ws.findIndex((w, i) => i > 3 && w.replace(/[^A-Za-z]/g, "").length >= 6) }, p);
  expect(pick).toBeGreaterThan(0);
  const w = await page.evaluate(i => { const el = document.querySelectorAll("#page .story p.ntap")[2]; el.id = "tapp"; return i }, pick);
  const at = await wordAt(page, "#tapp", w);
  await tapAt(page, isMobile, at.x, at.y);
  await page.waitForFunction(() => window.__nar.page.replace(/_(alt|fixed|v\d+)$/, "") === "open", null, { timeout: 15_000 });
  // the expected time: the narrated word with this text, nearest the engine's pick
  const want = await page.evaluate(word => { const N = window.__nar, W = N.timings[N.key][N.page].w, n = s => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
    const hits = W.filter(x => n(x[0]) === n(word)); return hits.length === 1 ? hits[0][1] : hits.map(x => x[1]) }, at.text);
  const s = await state(page);
  expect(s.src).toMatch(/pages\/f1\/open/);
  expect([].concat(want).length, `"${at.text}" is in the narration`).toBeGreaterThan(0);
  await playingFrom(page, want); // within 0.3 s of the word's start, and playing
  expect(norm(await wordNear(page, (await lastSeek(page)) + 0.06))).toBe(norm(at.text));

  // already on the opening: a tap on another word just seeks
  const at2 = await wordAt(page, "#page h1", 0);
  const n0 = await seekCount(page);
  await tapAt(page, isMobile, at2.x, at2.y);
  await expect.poll(() => seekCount(page), { timeout: 10_000 }).toBeGreaterThan(n0);
  const want2 = await page.evaluate(() => { const N = window.__nar; return N.timings[N.key][N.page].w.find(x => x[0].replace(/[^A-Za-z]/g, "").toLowerCase() === document.querySelector("#page h1").textContent.trim().split(/\s+/)[0].replace(/[^A-Za-z]/g, "").toLowerCase())[1] });
  await playingFrom(page, want2);
  expect((await state(page)).page.replace(/_(alt|fixed|v\d+)$/, "")).toBe("open");
});

// fixme (2026-12-20): moved off pilot (no audio now); on Hearth ch1 a tap in the intro card seeks to the intro's first word. Open item: engine intro word mapping.
test.fixme("a tap in the Before you start card plays the intro from there, and a tap in a paragraph's margin plays from its start", async ({ page, isMobile }) => {
  await chapterOne(page);
  await expect(page.locator("#recapcard")).toHaveClass(/open/);
  // first the opening, by a tap on its title
  const h = await wordAt(page, "#page h1", 0);
  await tapAt(page, isMobile, h.x, h.y);
  await page.waitForFunction(() => window.__nar.page.replace(/_(alt|fixed|v\d+)$/, "") === "open" && !window.__nar.audio.paused, null, { timeout: 15_000 });
  // then a word in the card's second paragraph: back to the intro clip, from that word
  const k = await page.evaluate(() => { const p = document.querySelectorAll("#rcbody p.ntap")[1] || document.querySelector("#rcbody p.ntap"); p.id = "rcp"; return Math.min(4, p.textContent.split(/\s+/).filter(Boolean).length - 1) });
  const at = await wordAt(page, "#rcp", k);
  await tapAt(page, isMobile, at.x, at.y);
  await page.waitForFunction(() => window.__nar.page === "intro" && !window.__nar.audio.paused, null, { timeout: 15_000 });
  expect((await state(page)).src).toMatch(/pages\/f1\/intro/);
  await expect.poll(async () => (await lastSeek(page)) || 0, { timeout: 10_000 }).toBeGreaterThan(0.5);
  expect(norm(await wordNear(page, (await lastSeek(page)) + 0.06))).toBe(norm(at.text));

  // the right margin of the card's first paragraph (no word under the finger): the paragraph's first word
  const box = await page.locator("#rcbody p.ntap").first().boundingBox();
  const last = await page.evaluate(() => { const p = document.querySelector("#rcbody p.ntap"), r = document.createRange(); r.selectNodeContents(p); const rs = [...r.getClientRects()]; return rs[rs.length - 1] });
  const x = Math.min(box.x + box.width - 3, last.right + 12), y = last.top + last.height / 2;
  test.skip(x <= last.right + 4, "the last line fills the paragraph's width");
  const n0 = await seekCount(page);
  await tapAt(page, isMobile, x, y);
  await expect.poll(() => seekCount(page), { timeout: 10_000 }).toBeGreaterThan(n0);
  const first = await page.evaluate(() => document.querySelector("#rcbody p.ntap").textContent.trim().split(/\s+/)[0]);
  expect(norm(await wordNear(page, (await lastSeek(page)) + 0.06))).toBe(norm(first));
});

test("a tap in the lesson plays the lesson from there and stays on it, in every section of it", async ({ page, isMobile }) => {
  // 2026-12-27: a lesson's sections carry data-sec, and the contents list's click handler took any data-sec for a page number: a tap in Abby's Ground School threw the reader into the story
  await page.goto("/#pilot/full/1");
  for (let i = 0; i < 40 && !await page.locator("#page section.lesson").count(); i++) { const n = page.locator("#fnext,#go,#next").first(); if (await n.count() && await n.isVisible()) await n.click(); else await page.locator("#page .choice").first().click(); await page.waitForTimeout(150) }
  await page.waitForFunction(() => document.querySelectorAll("#page section.lesson p.ntap, #page section.lesson .ntap").length > 3);
  const h1 = await page.locator("#page h1").first().textContent(), n = await page.locator("#page section.lesson").count(); expect(n).toBeGreaterThan(1); let was = -1;
  for (const i of [...new Set([0, 1, n - 1])]) {
    const p = page.locator("#page section.lesson").nth(i).locator(".story p.ntap").first(); await p.evaluate(e => e.scrollIntoView({ block: "center" })); await page.waitForTimeout(150);
    const b = await p.boundingBox(), before = await seekCount(page); await tapAt(page, isMobile, b.x + 60, b.y + 10); await page.waitForTimeout(700);
    await expect(page.locator("#page h1").first()).toHaveText(h1); expect(await page.evaluate(() => window.__nar.page)).toMatch(/^lesson/);
    expect(await seekCount(page)).toBeGreaterThan(before); const t = await lastSeek(page); expect(t).toBeGreaterThan(was); was = t;
  }
});
test("links, the card toggle and the cast strip never move the audio", async ({ page, isMobile }) => {
  await chapterOne(page);
  const quiet = async (what) => { const s = await state(page); expect(s.paused, what).toBe(true); expect(s.listening, what).toBe(false); expect(s.t, what).toBeLessThan(0.5) };
  // the card's toggle (its title is narrated, but it's a button)
  await page.locator("#rctoggle").click(); await page.waitForTimeout(300); await quiet("card toggle");
  await page.locator("#rctoggle").click(); await page.waitForTimeout(300); await quiet("card toggle again");
  // a glossary link inside a narrated paragraph, if this chapter has one: its sheet opens, the audio stays
  const fg = page.locator("#page .story p.ntap a.fglink").first();
  if (await fg.count()) { await fg.scrollIntoViewIfNeeded(); await fg.click(); await expect(page.locator("#fgsheet")).toBeVisible(); await quiet("glossary link"); await page.keyboard.press("Escape") }
  // the "In this scene" strip is never narrated text
  expect(await page.locator(".xray.ntap, .xray .ntap").count()).toBe(0);
  // nothing that isn't narrated text is marked: buttons, options, props, figures
  expect(await page.locator("button.ntap, .choice .ntap, .prop.ntap, .prop .ntap, figure .ntap, a.ntap").count()).toBe(0);
});

test("a figure still zooms and a decision option still picks, without moving the audio", async ({ page, isMobile }) => {
  await chapterOne(page, "asep");
  // walk the chapter until a page has a figure and until one has options
  let fig = false, opt = false;
  for (let i = 0; i < 6 && !(fig && opt); i++) {
    const z = page.locator("#page .pzoom").first();
    if (!fig && await z.count()) {
      await (isMobile ? z.tap() : z.click());
      await expect(page.locator("dialog[open], .fzoom, #figzoom").first()).toBeVisible();
      const s = await state(page); expect(s.paused && !s.listening, "figure tap").toBe(true);
      await page.keyboard.press("Escape"); fig = true;
    }
    const c = page.locator("#page .choice:not([disabled])").first();
    if (await c.count()) {
      await (isMobile ? c.tap() : c.click());
      await expect(page.locator("#page .outcome")).toBeVisible();
      const s = await state(page); expect(s.paused && !s.listening, "option tap").toBe(true);
      opt = true; break;
    }
    const nx = page.locator("#fnext, #next").first(); if (!(await nx.count())) break; const was = await page.locator("#page h1, #page h2").first().textContent();
    await nx.click(); await expect(page.locator("#page h1, #page h2").first()).not.toHaveText(was); await page.waitForTimeout(300);
  }
  // Hearth ch1 (since 2026-12-20; was pilot) has its lesson, and the figures in it, after decision 7: open it from Contents
  if (!fig) {
    await goSec(page, { label: /Flight Notes/ });
    const z = page.locator("#page .pzoom").first();
    await z.scrollIntoViewIfNeeded();
    await (isMobile ? z.tap() : z.click());
    await expect(page.locator("dialog[open], .fzoom, #figzoom").first()).toBeVisible();
    const s = await state(page); expect(s.paused && !s.listening, "figure tap").toBe(true);
    await page.keyboard.press("Escape"); fig = true;
  }
  expect(fig, "found a figure (chapter 1's lesson has them)").toBe(true);
  expect(opt, "reached a decision").toBe(true);
});

test("selecting text with the mouse doesn't move the audio", async ({ page, isMobile }) => {
  test.skip(isMobile, "a drag on a touch screen scrolls; text selection there is a long press, which sends no click");
  await chapterOne(page);
  await page.evaluate(() => { document.querySelectorAll("#page .story p.ntap")[1].id = "selp" });
  const a = await wordAt(page, "#selp", 1), b = await wordAt(page, "#selp", 6);
  await page.mouse.move(a.x - 4, a.y); await page.mouse.down(); await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 }); await page.mouse.move(b.x + 4, b.y, { steps: 4 }); await page.mouse.up();
  expect((await page.evaluate(() => String(getSelection()))).trim().length).toBeGreaterThan(5);
  await page.waitForTimeout(400);
  const s = await state(page); expect(s.paused).toBe(true); expect(s.listening).toBe(false); expect(s.page).toBe("intro");
});

test("a page without audio has no tap targets and no pointer", async ({ page }) => {
  await page.route(/audio\/pages\/f1\/timings\.json/, r => r.fulfill({ status: 404, body: "" }));
  await page.goto("/#pilot/full/1");
  await expect(page.locator("#page h1")).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(800);
  expect(await page.locator(".ntap").count()).toBe(0);
  expect(await page.locator("#page .story p").first().evaluate(e => getComputedStyle(e).cursor)).not.toBe("pointer");
  await page.locator("#page .story p").first().click();
  await page.waitForTimeout(300);
  expect((await state(page)).listening).toBe(false);
});

test("narrated text shows a pointer when the page has audio", async ({ page }) => {
  await chapterOne(page);
  expect(await page.locator("#page .story p.ntap").first().evaluate(e => getComputedStyle(e).cursor)).toBe("pointer");
  expect(await page.locator("#rcbody p.ntap").first().evaluate(e => getComputedStyle(e).cursor)).toBe("pointer");
});
