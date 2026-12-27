// The invite-only landing page (/welcome, 2026-10-14): headline, how it works, one card per live book with a first-page clip,
// and the invite request posting to the existing /api/subscribe with source welcome:<book>. Tests never reach production:
// the audio host and the endpoint are stubbed.
import { test, expect } from "@playwright/test";
import { relist } from "./fixtures/relist.mjs";

const W = {}; new Function("window", (await import("node:fs")).readFileSync(new URL("../courses.js", import.meta.url), "utf8"))(W); const COURSES = W.HALCYON_COURSES;
// The books on the page and which of them have a clip are read from welcome.html, so tools/make_welcome.py can add one without a change here (2026-12-25).
const ROWS = [...(await import("node:fs")).readFileSync(new URL("../welcome.html", import.meta.url), "utf8").matchAll(/^\s*\{id:"(\w+)",.*?clip:(null|\{url:A\+"([^"]+)", from:([\d.]+), to:([\d.]+))/gm)].map(m => ({ id: m[1], url: m[3], from: +m[4], to: +m[5] })).filter(b => !COURSES.some(c => c.id === b.id && (c.retired || c.status !== "live"))), CLIPS = ROWS.filter(b => b.url);
// Caution Three and Payload (2026-12-25) have clips. No Cure, No Pay (2026-12-24) and the first PMP book have one too, but both are retired; the PMP book on the page is Two Minutes Dead (2026-12-27), text only so far. CISA and pilot (2026-12-20) and CPHIMS as No Match (2026-12-21) were rebuilt: text first, no audio yet (checked below)

async function stubAudio(page) {
  await page.route("https://audio.strakesystems.com/**", r => r.fulfill({ status: 204, body: "" }));
}

test("renders the headline, the books (a clip where chapter 1 is recorded, the rest text first), no retired book, the not affiliated line, and no endorsement words", async ({ page }) => {
  const errs = []; page.on("pageerror", e => errs.push(String(e)));
  await stubAudio(page);
  await page.goto("/welcome");
  await expect(page.locator("h1")).toContainText("listening to a story");
  await expect(page.locator(".book")).toHaveCount(ROWS.length); expect(ROWS.length).toBeGreaterThanOrEqual(6);
  await expect(page.locator(".book .play")).toHaveCount(CLIPS.length); for (const id of ["rally", "pilot"]) expect(CLIPS.map(b => b.id)).toContain(id);
  await expect(page.locator(".book .cert", { hasText: "PMP" })).toHaveCount(1); await expect(page.locator("#book option", { hasText: "PMP" })).toHaveText("Two Minutes Dead (PMP)"); await expect(page.locator(".book").first()).toHaveAttribute("data-book", "heist"); // the new PMP book, and neither older one
  await expect(page.locator("#booklist")).not.toContainText(/No Cure, No Pay|The Halcyon Launch|Tamsin|Okafor/); await expect(page.locator("#book")).toHaveValue("any");
  for (const c of COURSES.filter(c => c.retired)) await expect(page.locator(`.book[data-book=${c.id}], #book option[value=${c.id}]`)).toHaveCount(0);
  await expect(page.locator(".book[data-book=lsat] .play")).toHaveCount(0); // new book: text first, audiobook next
  await expect(page.locator(".book[data-book=lsat] .meta")).toContainText("All 12 chapters out");
  await expect(page.locator(".book[data-book=asep] h3")).toHaveText("Hearth");
  await expect(page.locator(".book[data-book=asep] .hero-name")).toHaveText("You play Nadia Brooks");
  await expect(page.locator(".book[data-book=asep] .play")).toHaveCount(0);
  await expect(page.locator(".book[data-book=asep] .meta")).toHaveText("All 12 chapters out");
  await expect(page.locator(".book[data-book=asep] .src")).toHaveText("New. All 12 chapters are ready to read; the audiobook comes next.");
  await expect(page.locator("#book option[value=asep]")).toHaveText("Hearth (ASEP)");
  // chapters out is counted from each book's scripts list in courses.js, so the test reads the same list
  const outCount = await page.evaluate(() => Object.fromEntries((window.HALCYON_COURSES || []).map(c => [c.id, (c.scripts || []).filter(s => /^full\/ch\d+\.js$/.test(s)).length])));
  for (const [id, title, hero] of [["cisa", "Exception Noted", "Nico Vaughn"], ["pilot", "Payload", "Callum Brody"], ["cphims", "No Match", "Declan Briggs"]]) {
    const card = page.locator(`.book[data-book=${id}]`);
    const n = outCount[id];
    expect(n).toBeGreaterThanOrEqual(1);
    await expect(card.locator("h3")).toHaveText(title);
    await expect(card.locator(".hero-name")).toHaveText(`You play ${hero}`);
    const clip = CLIPS.find(b => b.id === id); await expect(card.locator(".play")).toHaveCount(clip ? 1 : 0);
    await expect(card.locator(".meta")).toHaveText(n >= 12 ? "All 12 chapters out" : `${n} of 12 chapters out`);
    await expect(card.locator(".src")).toHaveText(clip ? "Chapter 1, the opening page" : `New. ${n >= 12 ? "All 12 chapters are" : n > 1 ? `The first ${n} chapters are` : "Chapter one is"} ready to read; the audiobook comes next.`);
  }
  await expect(page.locator("#book option[value=pilot]")).toHaveText("Payload (private pilot)");
  await expect(page.locator("#book option[value=cphims]")).toHaveText("No Match (CPHIMS)");
  await expect(page.locator("footer")).toContainText("aren't affiliated with or endorsed by PMI, HIMSS, ISACA, INCOSE, GitHub, Microsoft, LSAC,"); await expect(page.locator("footer")).toContainText("the FAA");
  await expect(page.locator("footer")).toContainText("ASEP is an INCOSE certification.");
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/\bapproved\b|guarantee|PDU|official/i);
  expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
  expect(errs).toEqual([]);
});

test("a clip plays from the book's first page and only one plays at a time", async ({ page }) => {
  await stubAudio(page); await relist(page);
  // only the first PMP book has a clip, so it's listed here (tests/fixtures/relist.mjs) and the page is served with a test clip on the CPHIMS card to check that one stops the other
  await page.route(/\/welcome(\.html)?$/, async r => { const res = await r.fetch(); const b = (await res.text()).replace('{id:"cphims", hero:"Declan Briggs", cert:"CPHIMS", clip:null}', '{id:"cphims", hero:"Declan Briggs", cert:"CPHIMS", clip:{url:A+"courses/cphims/test-clip.mp3", from:0, to:null, src:"Test clip"}}'); await r.fulfill({ response: res, body: b }); });
  await page.goto("/welcome");
  await page.evaluate(() => { HTMLMediaElement.prototype.play = function () { this.dispatchEvent(new Event("play")); return Promise.resolve(); }; });
  // on PMP and the test clip on CPHIMS
  await page.locator(".book[data-book=pmp] .play").click();
  const src = await page.locator("#clipaudio").getAttribute("src");
  expect(src).toContain("audio/v2/pages/f1/open.");
  await expect(page.locator(".book[data-book=pmp] .play")).toHaveAttribute("aria-pressed", "true");
  await page.locator(".book[data-book=cphims] .play").click();
  await expect(page.locator(".book[data-book=pmp] .play")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".book[data-book=cphims] .play")).toHaveAttribute("aria-pressed", "true");
  expect(await page.locator("#clipaudio").getAttribute("src")).toContain("courses/cphims/test-clip.mp3");
});

test("the invite form checks the email, posts welcome:<book> to /api/subscribe, and confirms", async ({ page }) => {
  await stubAudio(page);
  let posted = null;
  await page.route("**/api/subscribe", async r => { posted = JSON.parse(r.request().postData()); await r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) }); });
  await page.goto("/welcome");
  await page.locator("#email").fill("nope");
  await page.locator("#send").click();
  await expect(page.locator("#msg")).toContainText("doesn't look right");
  expect(posted).toBeNull();
  await page.locator("#email").fill("reader@example.com");
  await page.locator("#book").selectOption("cisa");
  await page.locator("#send").click();
  await expect(page.locator("#msg")).toContainText("You're on the list");
  expect(posted).toEqual({ email: "reader@example.com", source: "welcome:cisa" });
  await page.unroute("**/api/subscribe");
  await page.route("**/api/subscribe", r => r.fulfill({ status: 429, contentType: "application/json", body: JSON.stringify({ error: "Too many tries from here. Try again in an hour." }) }));
  await page.locator("#email").fill("reader@example.com");
  await page.locator("#send").click();
  await expect(page.locator("#msg")).toContainText("Too many tries");
});

for (const width of [390, 1280]) for (const scheme of ["light", "dark"]) {
  test(`no sideways scroll and 24px tap targets at ${width}px, ${scheme}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: scheme });
    await stubAudio(page);
    await page.goto("/welcome");
    const sw = await page.evaluate(() => document.documentElement.scrollWidth), cw = await page.evaluate(() => document.documentElement.clientWidth);
    expect(sw).toBeLessThanOrEqual(cw);
    const small = await page.evaluate(() => [...document.querySelectorAll("a,button,input,select")].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && r.height < 24; }).map(e => e.outerHTML.slice(0, 60)));
    expect(small).toEqual([]);
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe(scheme === "dark" ? "oklch(0.165 0.008 60)" : "oklch(0.97 0.01 82)"); // the app's --bg tokens (css/tokens.css, UX step 3)
  });
}

test("every clip plays the take that's on the audio host, and Payload's runs from its start to its end and stops", async ({ page }) => {
  const files = JSON.parse((await import("node:fs")).readFileSync(new URL("../audio-manifest.json", import.meta.url), "utf8")).files;
  for (const b of CLIPS) { const [, stem, hash] = /^(.*)\.([0-9a-f]{12})\.mp3$/.exec(b.url); expect(files[stem + ".mp3"], b.id).toBe(hash); expect(b.to - b.from).toBeGreaterThan(19) } // a chapter 1 recorded again needs tools/make_welcome.py again
  const P = CLIPS.find(b => b.id === "pilot"); expect(P.to - P.from).toBeLessThanOrEqual(40.8);
  await stubAudio(page); await page.goto("/welcome");
  await page.evaluate(() => { const a = document.getElementById("clipaudio"); let t = 0, on = false; Object.defineProperty(a, "currentTime", { get: () => t, set: v => { t = v } }); Object.defineProperty(a, "readyState", { get: () => 4 }); Object.defineProperty(a, "paused", { get: () => !on });
    a.play = () => { on = true; return Promise.resolve() }; a.pause = () => { on = false; a.dispatchEvent(new Event("pause")) }; window.__at = v => { t = v; a.dispatchEvent(new Event("timeupdate")) } });
  const play = page.locator(".book[data-book=pilot] .play"); await play.click(); expect(await page.locator("#clipaudio").evaluate(a => a.currentTime)).toBe(P.from); await page.evaluate(v => window.__at(v), P.to - 1); await expect(play).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(v => window.__at(v), P.to + .1); await expect(play).toHaveAttribute("aria-pressed", "false"); expect(await page.locator("#clipaudio").evaluate(a => a.currentTime)).toBe(P.from);
});
