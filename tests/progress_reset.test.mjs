// Unit tests for Start over (DELETE /api/progress?confirm=start-over, lib/progress.js), against a fake database that keeps rows for two
// made-up players. Run: node --test tests/progress_reset.test.mjs. The SQL itself was also run on pglite (real Postgres) on 2026-12-20:
// only the session's rows went, 903 kept its prefs, 99991 stayed, 99992 got the mark, the other player's rows and cur were untouched.
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeProgressHandler, RESET_KEY } from "../lib/progress.js";

// rows: "user:chapter" -> state. Runs the reset statement the way Postgres would, so the test checks what's left, not just the text.
function fakeDB(seed) {
  const calls = [], rows = structuredClone(seed), cur = { u1: 205, u2: 50103 };
  const tag = async (strings, ...vals) => {
    const q = strings.join("?").replace(/\s+/g, " ").trim();
    calls.push({ q, vals });
    if (/^with kept as \(update progress set state=jsonb_build_object\('prefs',state->'prefs'\),updated_at=now\(\) where user_id=\? and chapter % 10000 in \(903,904\) and jsonb_typeof\(state->'prefs'\)='object' returning chapter\), gone as \(delete from progress where user_id=\? and chapter not in \(\?,\?\) and chapter not in \(select chapter from kept\) returning chapter\), marked as \(insert into progress\(user_id,chapter,state,updated_at\) values\(\?,\?,\?::jsonb,now\(\)\) on conflict\(user_id,chapter\) do update set state=excluded\.state,updated_at=now\(\) returning chapter\), cur as \(update users set cur=0 where id=\? returning id\) select \(select count\(\*\) from gone\)::int as erased, \(select count\(\*\) from kept\)::int as kept, \(select count\(\*\) from marked\)::int as marked$/.test(q)) {
      const [uKept, uGone, keepA, keepB, uMark, markKey, mark, uCur] = vals;
      let kept = 0, erased = 0;
      for (const k of Object.keys(rows)) {
        const [u, c] = k.split(":"), ch = +c;
        if (u === uKept && [903, 904].includes(ch % 10000) && rows[k].prefs && typeof rows[k].prefs === "object") { rows[k] = { prefs: rows[k].prefs }; kept++; continue; }
        if (u === uGone && ch !== keepA && ch !== keepB) { delete rows[k]; erased++; }
      }
      rows[uMark + ":" + markKey] = JSON.parse(mark);
      if (uCur in cur) cur[uCur] = 0;
      return [{ erased, kept, marked: 1 }];
    }
    throw new Error("unexpected query: " + q);
  };
  return { sql: () => tag, calls, rows, cur };
}
function res() {
  const r = { statusCode: 0, headers: {}, body: "", setHeader(k, v) { this.headers[k.toLowerCase()] = v; }, end(b) { this.body = b ?? ""; } };
  r.json = () => JSON.parse(r.body);
  return r;
}
const send = (res, code, obj) => { res.statusCode = code; res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(obj)); };
const sameOrigin = req => req.method === "GET" || req.headers.origin === "https://" + req.headers.host;
const body = async req => req.body ?? {};
const acctOf = id => "tag-" + id;
const handler = (db, user, logs = []) => makeProgressHandler({ sql: db.sql, currentUser: async () => user, sameOrigin, body, send, acctOf, log: m => logs.push(m), now: () => 1766000000000 });
const del = (acct, confirm = "start-over") => ({ method: "DELETE", url: "/api/progress" + (confirm ? "?confirm=" + confirm : ""), headers: { host: "h.test", origin: "https://h.test", ...(acct === undefined ? {} : { "x-halcyon-account": acct }) } });
const U1 = { id: "u1" }, U2 = { id: "u2" };
const book = u => ({
  [u + ":201"]: { pos: 9, doneAt: "2026-12-01" }, [u + ":905"]: { days: { "2026-12-19": { t: { d: [60, 600] } } } }, [u + ":908"]: { got: { "pmp-ch01": { at: 1 } } },
  [u + ":904"]: { book: { n: 3, t: 120 }, page: { at: 2 }, prefs: { story: true, amb: false, at: 3 }, at: 4 }, [u + ":907"]: { list: [{ id: "b1" }] },
  [u + ":50101"]: { pos: 2 }, [u + ":50903"]: { book: { n: 1 }, at: 5 }, [u + ":50900"]: { order: ["mq1"] }, [u + ":99990"]: { pins: ["cisa"], last: {} }, [u + ":99991"]: { showwho: false },
});
const SEED = { ...book("u1"), ...book("u2") };

test("Start over erases every progress row of the session's player and no one else's, keeps prefs and settings, and leaves the mark", async () => {
  const db = fakeDB(SEED), r = res();
  await handler(db, U1)(del("tag-u1"), r);
  assert.equal(r.statusCode, 200, r.body);
  assert.deepEqual(r.json(), { ok: true, erased: 8, kept: 1, reset: 1766000000000 });
  const mine = Object.fromEntries(Object.entries(db.rows).filter(([k]) => k.startsWith("u1:")));
  assert.deepEqual(mine, { "u1:904": { prefs: { story: true, amb: false, at: 3 } }, "u1:99991": { showwho: false }, ["u1:" + RESET_KEY]: { reset: 1766000000000 } });
  for (const [k, v] of Object.entries(SEED)) if (k.startsWith("u2:")) assert.deepEqual(db.rows[k], v, "the other player's " + k + " is untouched");
  assert.deepEqual(db.cur, { u1: 0, u2: 50103 });
  assert.equal(db.calls.length, 1, "one statement, so it all happens or none of it does");
  assert.ok(db.calls[0].vals.filter(v => v === "u1").length === 4 && !db.calls[0].vals.includes("u2"), "every part is scoped to the session's user");
});

test("the user comes from the session only: a body or query naming another player changes nothing about whose rows go", async () => {
  const db = fakeDB(SEED), r = res(), q = del("tag-u2");
  q.url += "&user_id=u1"; q.body = { user_id: "u1" };
  await handler(db, U2)(q, r);
  assert.equal(r.statusCode, 200, r.body);
  assert.ok(db.rows["u1:201"], "u1 still has its chapters");
  assert.equal(db.rows["u2:201"], undefined);
});

test("refused without writing: another account's header (409), no header (409), no confirm word (400), signed out (401), foreign origin (403)", async () => {
  const cases = [
    [U2, del("tag-u1"), 409], [U1, del(undefined), 409], [U1, del(""), 409], [U1, del("tag-u1", ""), 400], [U1, del("tag-u1", "yes"), 400], [null, del("tag-u1"), 401],
  ];
  for (const [u, req, code] of cases) {
    const db = fakeDB(SEED), r = res();
    await handler(db, u)(req, r);
    assert.equal(r.statusCode, code, `${req.headers["x-halcyon-account"]} ${req.url}: ${r.body}`);
    assert.equal(db.calls.length, 0);
    assert.deepEqual(db.rows, SEED);
  }
  const db = fakeDB(SEED), r = res(), p = del("tag-u1"); p.headers.origin = "https://evil.test";
  await handler(db, U1)(p, r);
  assert.equal(r.statusCode, 403);
  assert.equal(db.calls.length, 0);
});

test("a database failure answers 500 with nothing erased said plainly, and other methods are still 405", async () => {
  const boom = { sql: () => async () => { throw new Error("down") } }, r = res();
  const orig = console.error; console.error = () => {};
  try { await makeProgressHandler({ sql: boom.sql, currentUser: async () => U1, sameOrigin, body, send, acctOf })(del("tag-u1"), r); } finally { console.error = orig; }
  assert.equal(r.statusCode, 500);
  assert.match(r.json().error, /Nothing was erased/);
  const r2 = res(); await handler(fakeDB(SEED), U1)({ method: "POST", url: "/api/progress", headers: { host: "h.test", origin: "https://h.test", "x-halcyon-account": "tag-u1" } }, r2);
  assert.equal(r2.statusCode, 405);
});

// Two Minutes Dead's keys (courses.js base 100000, 2026-12-27) come after the account records at 99990 to 99992, not before them like every other book's
test("Start over erases a Two Minutes Dead record too, keeps its reader settings, and leaves the account records as they were", async () => {
  const db = fakeDB({ "u1:100101": { pos: 5 }, "u1:100105": { pos: 1 }, "u1:100905": { days: {} }, "u1:100903": { book: { n: 1 }, prefs: { amb: false } }, "u1:99990": { pins: ["heist"], last: {} }, "u1:99991": { showwho: false }, "u2:100101": { pos: 2 } }), r = res();
  await handler(db, U1)(del("tag-u1"), r);
  assert.equal(r.statusCode, 200, r.body);
  assert.deepEqual(db.rows, { "u1:100903": { prefs: { amb: false } }, "u1:99991": { showwho: false }, ["u1:" + RESET_KEY]: { reset: 1766000000000 }, "u2:100101": { pos: 2 } }); // 99990 (pins and last played) goes, as it always has
});
