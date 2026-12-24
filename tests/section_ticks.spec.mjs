// Check marks on a chapter's sections, and Mark as read on the lesson (2026-12-24).
import { test, expect } from "@playwright/test";
import { goSec, openContents } from "./fixtures/frame.mjs";
const SHOTS = process.env.TICK_SHOTS || "";
test.use({ userAgent: "halcyon-research/1.0" });
const KEY = 201; // chapter 1's record in a book, on top of its base
const base = (page, id) => page.evaluate(id => window.HALCYON_COURSES.find(c => c.id === id).base, id);
const rec = async (page, id = "cisa") => { const b = await base(page, id); return page.evaluate(k => JSON.parse(localStorage.getItem("halcyon.c" + k) || "null"), b + await chKey(page, id)) };
const chKey = async (page, id) => { const b = await base(page, id); return page.evaluate(b => { const k = Object.keys(localStorage).map(k => /^halcyon\.c(\d+)$/.exec(k)).filter(Boolean).map(m => +m[1] - b).filter(k => k > 0 && k < 900).sort((a, b) => a - b); return k[0] }, b) };
async function open(page, route = "/#cisa/full/1") { await page.goto("about:blank"); await page.goto(route); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }) }
const ticks = async page => { const s = await openContents(page); const L = await s.locator(".sec").evaluateAll(B => B.map(b => [b.children[0].textContent, b.children[1].textContent])); await page.keyboard.press("Escape"); return Object.fromEntries(L) };
// the lesson has the book's own name for it (Tamsin's Tide Book), and some chapters put it after a decision, not second
const LESSON = /^(?!Opening|Decision|Drill|Exercise|Quiz|Labs|Chapter ending)/, isLesson = k => LESSON.test(k), lessonTick = t => Object.entries(t).find(([k]) => isLesson(k))[1];
const goLesson = async page => { await goSec(page, { label: LESSON }); await expect(page.locator("#lreadbtn")).toBeVisible() };

test("the opening and the lesson tick once the reader has gone past them; a decision still needs an answer", async ({ page }) => {
  await open(page); let t = await ticks(page); expect(t.Opening).toBe("here"); expect(lessonTick(t)).toBe("");
  await goLesson(page); t = await ticks(page); expect(t.Opening).toBe("✓done"); expect(lessonTick(t)).toBe("here");
  await page.locator("#fnext").click(); await expect(page.locator("#lreadbtn")).toHaveCount(0); t = await ticks(page); expect(lessonTick(t)).toBe("✓done"); expect(Object.values(t).filter(v => v.startsWith("✓")).length).toBe(2);
  await goSec(page, { p: 0 }); t = await ticks(page); expect(Object.entries(t).find(([k]) => k.startsWith("Decision 1"))[1]).toBe(""); // passed over, not answered
  await expect((await openContents(page)).locator(".sec .sr", { hasText: "done" })).toHaveCount(1);
});

test("Mark as read ticks the lesson at once, moves the book's progress, survives a reload, and can be undone", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 }); await open(page); await goLesson(page);
  await expect(page.locator("#bookbar .bpline b")).toBeVisible({ timeout: 30_000 }); await page.waitForTimeout(500);
  const S0 = await rec(page), log = () => page.evaluate(() => Object.entries(localStorage).filter(([k]) => /^halcyon\.c\d*905$/.test(k)).map(([, v]) => Object.values(JSON.parse(v).days || {}).map(d => JSON.stringify(d.a || []))).join());
  const bar = () => page.locator("#bookbar .bpbar").getAttribute("aria-valuenow"), width = () => page.locator("#bookbar .bpbar span").evaluate(e => parseFloat(e.style.width)); const w0 = await width(), l0 = await log();
  await page.locator("#lreadbtn").click();
  await expect(page.locator("#lread")).toHaveText("Marked as read"); await expect(page.locator("#lreadbtn")).toHaveText("Undo"); await expect(page.locator("#lreadbtn")).toBeFocused();
  expect(await width()).toBeGreaterThan(w0); expect(await log()).toBe(l0);
  const S1 = await rec(page); expect(S1.lr).toBe(true); for (const k of ["pos", "max", "score", "picks", "quiz", "dom"]) expect(S1[k]).toEqual(S0[k]); // nothing else moved, so no lock did
  await goSec(page, { p: 0 }); let t = await ticks(page); expect(lessonTick(t)).toBe("✓done");
  await open(page); await goLesson(page); await expect(page.locator("#lread")).toBeVisible();
  await page.locator("#lreadbtn").click(); await expect(page.locator("#lreadbtn")).toHaveText("Mark as read"); expect(Math.abs(await width() - w0)).toBeLessThan(0.01);
  await goSec(page, { p: 0 }); t = await ticks(page); expect(lessonTick(t)).toBe(""); await open(page); t = await ticks(page); expect(lessonTick(t)).toBe("");
  // going on from the lesson again counts it
  await goLesson(page); await page.locator("#fnext").click(); await expect(page.locator("#lreadbtn")).toHaveCount(0); t = await ticks(page); expect(lessonTick(t)).toBe("✓done");
});

test("a decision taken again keeps the mark; a chapter reset clears it", async ({ page }) => {
  page.on("dialog", d => d.accept()); await page.setViewportSize({ width: 1280, height: 900 }); await open(page); await goLesson(page); await page.locator("#lreadbtn").click(); await goSec(page, { label: /^Decision 1:/ });
  await page.locator(".choice").first().click(); await page.locator("#redo").click(); await expect(page.locator(".choice").first()).toBeEnabled(); expect((await rec(page)).lr).toBe(true);
  await expect(page.locator('#chapters [data-r="1"]')).toBeVisible({ timeout: 30_000 }); await page.locator('#chapters [data-r="1"]').click();
  await expect.poll(async () => (await rec(page)).lr === undefined && (await rec(page)).max).toBe(0); const t = await ticks(page); expect(Object.values(t).filter(v => v.startsWith("✓"))).toEqual([]);
});

test("a state saved before this loads as it was: moved past counts, not reached doesn't, and a finished chapter's ending is ticked", async ({ page }) => {
  await open(page); await goLesson(page); const b = await base(page, "cisa"), k = b + await chKey(page, "cisa");
  const n = (await openContents(page)).locator(".sec"); const count = await n.count(); await page.keyboard.press("Escape");
  const put = patch => page.evaluate(([k, p]) => { const s = JSON.parse(localStorage.getItem("halcyon.c" + k)); delete s.lr; localStorage.setItem("halcyon.c" + k, JSON.stringify({ ...s, ...p })) }, [k, patch]);
  await page.goto("about:blank"); await page.goto("/#library"); await put({ pos: 0, max: 0 }); await open(page); let t = await ticks(page); expect(t.Opening).toBe("here"); expect(lessonTick(t)).toBe("");
  await page.goto("/#library"); await put({ pos: 0, max: count - 1, doneAt: "2026-12-01T10:00:00.000Z" }); await open(page); t = await ticks(page); expect(lessonTick(t)).toBe("✓done"); expect(t["Chapter ending"]).toBe("locked"); // locked until every decision is answered
  const picks = Object.fromEntries(Object.keys(t).filter(k => k.startsWith("Decision")).map((_, i) => [i, 0])); await page.goto("/#library"); await put({ pos: 0, max: count - 1, picks }); await open(page); t = await ticks(page); expect(t["Chapter ending"]).toBe("✓done");
});

test("the mark goes up to the account and comes down on another device", async ({ browser }) => {
  const progress = {}, me = () => ({ user: { email: "reader@example.test", name: "Test Reader", admin: false, tester: false, cur: 0, acct: "testacct" }, progress });
  const device = async () => { const page = await (await browser.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 }, userAgent: "halcyon-research/1.0" })).newPage(); // *.localhost is not "localhost", so the engine signs in
    await page.route(/\/api\//, r => { const u = new URL(r.request().url()); if (u.pathname === "/api/auth") return r.fulfill({ json: me() }); if (u.pathname === "/api/progress") { const b = r.request().postDataJSON(); progress[b.chapter] = b.state; return r.fulfill({ json: { ok: true } }) } return r.fulfill({ status: 404, json: {} }) });
    await page.goto("http://halcyon.localhost:4321/#cisa/full/1"); await expect(page.locator("#chsheetbtn")).toBeVisible({ timeout: 30_000 }); return page };
  const a = await device(); await goLesson(a); await a.locator("#lreadbtn").click(); await expect.poll(() => Object.values(progress).some(x => x && x.lr === true), { timeout: 10_000 }).toBe(true);
  const b = await device(); await goLesson(b); await expect(b.locator("#lread")).toBeVisible(); await b.locator("#lreadbtn").click(); await expect.poll(() => Object.values(progress).some(x => x && x.lr === false), { timeout: 10_000 }).toBe(true);
  await a.context().close(); await b.context().close();
});

for (const [name, viewport] of [["390", { width: 390, height: 844 }], ["1280", { width: 1280, height: 900 }]]) for (const colorScheme of ["light", "dark"])
  test(`Mark as read at ${name}, ${colorScheme}: 44px, no sideways scroll`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ colorScheme }); await open(page, "/#salvage/full/1"); await goLesson(page);
    expect((await page.locator("#lreadbtn").boundingBox()).height).toBeGreaterThanOrEqual(44); await page.locator("#lreadbtn").scrollIntoViewIfNeeded(); await page.mouse.wheel(0, 250); await page.waitForTimeout(400);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/read-${name}-${colorScheme}-before.png` });
    await page.locator("#lreadbtn").click(); await expect(page.locator("#lread")).toBeVisible(); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    if (SHOTS) { await page.screenshot({ path: `${SHOTS}/read-${name}-${colorScheme}.png` }); await goSec(page, { label: /^Decision 1:/ }); await openContents(page); await page.waitForTimeout(200); await page.screenshot({ path: `${SHOTS}/ticks-${name}-${colorScheme}.png` }) }
  });
