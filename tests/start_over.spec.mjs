// Start over on the profile page (#me, 2026-12-20): one button opens an in page form, and only typing START erases anything. Online it
// asks the server first (DELETE /api/progress?confirm=start-over, with this tab's account), then clears this device's progress keys and its
// outbox, keeps sign in and display preferences, reloads to the Library and says so. Another device holding older progress drops it at its
// next sign in check instead of sending it back up. No browser dialogs anywhere. Made-up players only.
import { test, expect } from "@playwright/test";
import { seedMe } from "./fixtures/me_seed.mjs";
import { relist } from "./fixtures/relist.mjs"; // the first PMP book, listed (it was retired 2026-12-22)
const HOST = "http://halcyon.test", LOCAL = "http://localhost:4321";
const noDialogs = page => page.on("dialog", d => { throw new Error("a browser dialog opened: " + d.message()) });
const lsAll = page => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
const PREFS = { "halcyon.rate": "1.25", "halcyon.auto2": "true", "halcyon.amb": "false", "halcyon.ambvol": "0.4", "halcyon.showwho": "false", "halcyon.storymode": "true", "halcyon.spoilers": "true", "halcyon.fold.castfold": "true", "halcyon.bookEd.cphims": "\"v2\"", "halcyon.devid": "\"dev-a\"", "halcyon.c99991": "{\"showwho\":false,\"at\":1}" };
const PROGRESS = { "halcyon.cur": "203", "halcyon.lastplace.pmp": "{\"t\":\"full\",\"n\":3}", "halcyon.readat.pmp2": "{\"1\":5}", "halcyon.bookdone.cphims": "true", "halcyon.recap.pmp": "{\"n\":2}", "halcyon.route": "\"pmp/full/3\"", "halcyon.carpos.pmp": "{\"t\":9}", "halcyon.handoff.seen": "1", "halcyon.c50907": "{\"list\":[{\"id\":\"b1\",\"c\":1}],\"at\":2}" };
const seedExtra = (page, kv) => page.evaluate(kv => Object.entries(kv).forEach(([k, v]) => localStorage.setItem(k, v)), kv);

async function startOver(page, word = "START") {
  await page.locator("#meresetbtn").click();
  await expect(page.locator("#meresetword")).toBeFocused();
  await page.locator("#meresetword").fill(word);
  await page.locator("#meresetgo").click();
}

test("localhost: the button needs START typed, Cancel keeps everything, and Start over clears this device's progress but keeps preferences", async ({ page }) => {
  await relist(page);
  noDialogs(page);
  await page.goto("/#guide");
  await expect(page.locator("#page h1")).toBeVisible();
  await page.evaluate(seedMe, { lead: "pmp" });
  await seedExtra(page, { ...PREFS, ...PROGRESS });
  await page.goto("/#me");
  await page.reload();
  const btn = page.locator("#meresetbtn");
  await expect(btn).toHaveText("Start over: erase all my progress in every book");
  await expect(page.locator(".mbook")).toHaveCount(2);
  const before = await lsAll(page);

  // a wrong word: nothing goes, and the page says what to do
  await startOver(page, "start");
  await expect(page.locator("#meseterr")).toHaveText("Type START in capitals to erase everything, or Cancel to keep it.");
  expect(await lsAll(page)).toEqual(before);
  // Cancel closes the form and keeps everything
  await page.locator("#meresetno").click();
  await expect(page.locator("#meresetword")).toHaveCount(0);
  await expect(btn).toBeFocused();
  expect(await lsAll(page)).toEqual(before);

  await startOver(page);
  await expect(page).toHaveURL(/#library$/);
  await expect(page.locator("#toast .resetnote")).toContainText("You're starting fresh");
  await expect(page.locator("#toast .resetnote")).toContainText("All your progress is erased in every book.");
  const after = await lsAll(page);
  for (const [k, v] of Object.entries(PREFS)) expect(after[k], `kept ${k}`).toBe(v);
  for (const k of Object.keys(PROGRESS)) expect(after[k] === undefined || k === "halcyon.route" || k === "halcyon.cur", `cleared ${k}`).toBe(true);
  for (const k of ["halcyon.c201", "halcyon.c202", "halcyon.c203", "halcyon.c908", "halcyon.c905", "halcyon.c50101", "halcyon.c50908", "halcyon.c50905", "halcyon.c50907", "halcyon.course", "halcyon.lastplace.pmp", "halcyon.readat.pmp2", "halcyon.bookdone.cphims", "halcyon.recap.pmp"])
    expect(after[k], `cleared ${k}`).toBeUndefined();
  expect(Object.keys(after).filter(k => /^halcyon\.c\d+$/.test(k) && k !== "halcyon.c99991"), "no chapter, study log or badges record is left").toEqual([]);

  // the profile now shows no started books
  await page.goto("/#me");
  await expect(page.locator(".mebooks")).toContainText("You haven't started a book yet.");
});

test("online: the server erases only this account's rows, this device drops its outbox, nothing old goes back up, preferences stay", async ({ page }) => {
  noDialogs(page);
  // the made-up server: two players' rows. u2 is someone else and must come through untouched.
  await page.goto(LOCAL + "/#guide");
  await page.evaluate(seedMe, { lead: "pmp" });
  const seeded = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^halcyon\.c\d+$/.test(k)).map(k => [k.slice(9), JSON.parse(localStorage.getItem(k))])));
  await page.evaluate(() => localStorage.clear());
  const rows = { u1: { ...seeded, 99991: { showwho: false, at: 1 }, 904: { book: { n: 3, t: 90 }, prefs: { story: true, amb: false, at: 3 }, at: 4 } }, u2: { 201: { pos: 5 }, 905: { days: {} }, 908: { got: {} } } };
  const u2Before = structuredClone(rows.u2);
  const user = { email: "robin@example.test", acct: "acct-u1", name: "Robin Vale", admin: false, tester: false, cur: 203 };
  const calls = { put: [], del: [] };
  await page.route(HOST + "/**", async r => {
    const req = r.request(), u = new URL(req.url());
    if (u.pathname === "/api/auth") return r.fulfill({ json: u.searchParams.get("action") === "me" ? { user, progress: rows.u1 } : { ok: true } });
    if (u.pathname === "/api/me") return r.fulfill({ json: req.method() === "GET" ? { me: { name: user.name, joined: "2026-09-01T10:00:00.000Z", avatar: null } } : { ok: true } });
    if (u.pathname === "/api/progress") {
      const acct = req.headers()["x-halcyon-account"];
      if (req.method() === "DELETE") {
        calls.del.push({ acct, confirm: u.searchParams.get("confirm") });
        if (acct !== "acct-u1" || u.searchParams.get("confirm") !== "start-over") return r.fulfill({ status: 409, json: { error: "account changed" } });
        // what lib/progress.js does for the session's user only
        let erased = 0, kept = 0;
        for (const k of Object.keys(rows.u1)) {
          if ([903, 904].includes(+k % 10000) && rows.u1[k].prefs) { rows.u1[k] = { prefs: rows.u1[k].prefs }; kept++; }
          else if (k !== "99991") { delete rows.u1[k]; erased++; }
        }
        rows.u1[99992] = { reset: 1766000000000 }; user.cur = 0;
        return r.fulfill({ json: { ok: true, erased, kept, reset: 1766000000000 } });
      }
      const b = req.postDataJSON(); calls.put.push({ ...b, afterReset: calls.del.length > 0 });
      if (acct === "acct-u1") rows.u1[b.chapter] = b.state;
      return r.fulfill({ json: { ok: true } });
    }
    if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) return r.fulfill({ status: 404, body: "" });
    try { await r.fulfill({ response: await r.fetch({ url: LOCAL + u.pathname + u.search }) }); } catch (e) {}
  });
  await relist(page);
  await page.goto(HOST + "/#me");
  await expect(page.locator("#username")).toHaveText("Robin Vale");
  // this device also holds things not sent yet (an outbox entry), local only keys, and display preferences
  await seedExtra(page, { ...PREFS, ...PROGRESS, "halcyon.outbox": JSON.stringify({ 203: { st: { pos: 7, _t: 5 }, h: "x", a: "acct-u1" } }) });
  // a plain reload first: online, every sign in check already resets a few keys from the account (engine.js clearLocal(true) at boot:
  // ambience and Focus mode come back from the listening record's prefs, open rail sections reset). What survives that is the device's own
  // preferences, and Start over must keep every one of them.
  await page.reload();
  await expect(page.locator(".mbook")).toHaveCount(2);
  await seedExtra(page, { "halcyon.outbox": JSON.stringify({ 203: { st: { pos: 7, _t: 5 }, h: "x", a: "acct-u1" } }) });
  const base = await lsAll(page), devicePrefs = Object.keys(PREFS).filter(k => base[k] === PREFS[k]);
  expect(devicePrefs).toEqual(expect.arrayContaining(["halcyon.rate", "halcyon.auto2", "halcyon.showwho", "halcyon.spoilers", "halcyon.bookEd.cphims", "halcyon.devid"]));
  const putsBefore = calls.put.length;

  await startOver(page);
  await expect(page).toHaveURL(/#library$/);
  await expect(page.locator("#toast .resetnote")).toContainText("You're starting fresh");
  expect(calls.del).toEqual([{ acct: "acct-u1", confirm: "start-over" }]);
  // the other player's rows are exactly as they were; this one's keep only settings, prefs and the mark
  expect(rows.u2).toEqual(u2Before);
  expect(Object.keys(rows.u1).sort()).toEqual(["904", "99991", "99992"]);
  expect(rows.u1[904]).toEqual({ prefs: { story: true, amb: false, at: 3 } });
  // nothing from before went up after the reset (the outbox entry, the seeded chapters)
  await page.waitForTimeout(1500);
  const late = calls.put.slice(putsBefore).filter(p => p.afterReset);
  expect(late.filter(p => ![904, 99990, 99991, 99992].includes(+p.chapter) || (p.state && (p.state.book || p.state.pos))), "old progress sent after Start over").toEqual([]);
  expect(Object.keys(rows.u1).filter(k => !["904", "99990", "99991", "99992"].includes(k)), "server rows after the reload").toEqual([]);
  const after = await lsAll(page);
  expect(after["halcyon.outbox"] ? JSON.parse(after["halcyon.outbox"])[203] : undefined, "the old outbox entry is gone").toBeUndefined();
  for (const k of devicePrefs) expect(after[k], `kept ${k}`).toBe(PREFS[k]);
  expect(JSON.parse(after["halcyon.signedin"]).email, "still signed in").toBe("robin@example.test");
  expect(JSON.parse(after["halcyon.c99992"])).toEqual({ reset: 1766000000000 });
  for (const k of ["halcyon.c201", "halcyon.c908", "halcyon.c905", "halcyon.c50101", "halcyon.readat.pmp2", "halcyon.bookdone.cphims", "halcyon.lastplace.pmp", "halcyon.recap.pmp"]) expect(after[k], `cleared ${k}`).toBeUndefined();
  await page.goto(HOST + "/#me");
  await expect(page.locator(".mebooks")).toContainText("You haven't started a book yet.");
});

test("online: a failed reset says so, erases nothing on this device, and the form stays", async ({ page }) => {
  noDialogs(page);
  const user = { email: "robin@example.test", acct: "acct-u1", name: "Robin Vale", admin: false, tester: false, cur: 0 };
  await page.route(HOST + "/**", async r => {
    const req = r.request(), u = new URL(req.url());
    if (u.pathname === "/api/auth") return r.fulfill({ json: u.searchParams.get("action") === "me" ? { user, progress: {} } : { ok: true } });
    if (u.pathname === "/api/me") return r.fulfill({ json: { me: { name: user.name, joined: null, avatar: null } } });
    if (u.pathname === "/api/progress") return req.method() === "DELETE" ? r.fulfill({ status: 500, json: { error: "That didn't go through. Nothing was erased. Try again." } }) : r.fulfill({ json: { ok: true } });
    if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) return r.fulfill({ status: 404, body: "" });
    try { await r.fulfill({ response: await r.fetch({ url: LOCAL + u.pathname + u.search }) }); } catch (e) {}
  });
  await page.goto(HOST + "/#me");
  await expect(page.locator("#username")).toHaveText("Robin Vale");
  await seedExtra(page, PROGRESS);
  await startOver(page);
  await expect(page.locator("#meseterr")).toHaveText("That didn't go through. Nothing was erased. Try again.");
  await expect(page.locator("#meresetgo")).toBeEnabled();
  const after = await lsAll(page);
  for (const k of ["halcyon.readat.pmp2", "halcyon.bookdone.cphims", "halcyon.lastplace.pmp"]) expect(after[k], `kept ${k}`).toBe(PROGRESS[k]);
});

test("another device: a reset mark newer than its own drops its older progress and outbox at sign in, and sends none of it", async ({ page }) => {
  noDialogs(page);
  const user = { email: "robin@example.test", acct: "acct-u1", name: "Robin Vale", admin: false, tester: false, cur: 0 };
  const server = { 99992: { reset: 1766000000000 }, 99991: { showwho: false, at: 1 } }, puts = [];
  await page.route(HOST + "/**", async r => {
    const req = r.request(), u = new URL(req.url());
    if (u.pathname === "/api/auth") return r.fulfill({ json: u.searchParams.get("action") === "me" ? { user, progress: server } : { ok: true } });
    if (u.pathname === "/api/me") return r.fulfill({ json: { me: { name: user.name, joined: null, avatar: null } } });
    if (u.pathname === "/api/progress") { puts.push(req.postDataJSON()); return r.fulfill({ json: { ok: true } }); }
    if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) return r.fulfill({ status: 404, body: "" });
    try { await r.fulfill({ response: await r.fetch({ url: LOCAL + u.pathname + u.search }) }); } catch (e) {}
  });
  // this device last synced before the reset: same account, older (no) mark, chapters, a listening spot and an outbox entry
  await page.goto(HOST + "/#guide");
  await expect(page.locator("#page h1")).toBeVisible();
  await page.evaluate(seedMe, { lead: "pmp" });
  await seedExtra(page, { ...PREFS, "halcyon.c99992": JSON.stringify({ reset: 1764000000000 }), "halcyon.c50903": JSON.stringify({ book: { n: 2, t: 40 }, at: 1765000000000 }), "halcyon.outbox": JSON.stringify({ 201: { st: { pos: 4, _t: 1765000000000 }, h: "y", a: "acct-u1" } }) });
  puts.length = 0;
  await page.reload();
  await expect(page.locator("#page h1")).toBeVisible();
  await page.waitForTimeout(1500);
  expect(puts.filter(p => +p.chapter !== 99990), "nothing old went up").toEqual([]);
  const after = await lsAll(page);
  for (const k of ["halcyon.c201", "halcyon.c908", "halcyon.c905", "halcyon.c50903"]) expect(after[k], `dropped ${k}`).toBeUndefined();
  expect(after["halcyon.outbox"] ? JSON.parse(after["halcyon.outbox"])[201] : undefined).toBeUndefined();
  expect(JSON.parse(after["halcyon.c99992"])).toEqual({ reset: 1766000000000 });
  expect(after["halcyon.rate"]).toBe("1.25");
});
