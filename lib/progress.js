// PUT /api/progress {chapter, state}: save one progress record for the signed in player. api/progress.js serves it; the logic lives here so
// tests/progress_api.test.mjs can run the handler against a fake database. A write made for another account than the session's (another tab
// signed someone else in, lib/acct.js) gets 409 and nothing is written.
//
// DELETE /api/progress?confirm=start-over: "Start over" on the profile page (#me, 2026-12-20). Erases every progress record of the signed in
// player, in every book, and nobody else's: the user comes from the session, never from the request. What stays:
//   99991  account settings (Show who's speaking), a preference, not progress
//   903 and 904 in each book (the listening record) keep only their prefs (Focus mode, ambience), the listening spots go
//   99992  is (re)written as the reset mark {reset: ms}. Every device compares it with its own copy at sign in and when it syncs, and one
//          holding older progress drops it and its outbox instead of sending it back up (engine.js resetNewer)
// users.cur goes back to 0 (nothing to resume). The account, the name and the picture (users, user_profiles) are never touched.
// It needs this tab's own account in X-Halcyon-Account (a missing header is refused here, unlike a PUT) and the confirm word in the query.
// One statement, so it all happens or none of it does. Answers {ok, erased, kept, reset}.
import { acctCheck, ACCT_CHANGED } from "./acct.js";

// KEY_MAX: the end of the last book's block (courses.js base + 9999; Two Minutes Dead is 100000, past the account records at 99990 to 99992)
export const RESET_KEY = 99992, SETTINGS_KEY = 99991, KEY_MAX = 109999;

export function makeProgressHandler({ sql, currentUser, sameOrigin, body, send, acctOf, log, now = Date.now }) {
  return async function handler(req, res) {
    if (!sameOrigin(req)) return send(res, 403, { error: "Bad origin." });
    const u = await currentUser(req);
    if (!u) return send(res, 401, { error: "Sign in first." });
    if (req.method === "DELETE") return reset(req, res, u);
    if (req.method !== "PUT") return send(res, 405, { error: "Method not allowed." });
    if (acctCheck(req, u, acctOf, log) === "mismatch") return send(res, 409, ACCT_CHANGED);
    const b = await body(req);
    const chapter = Number(b.chapter);
    if (!Number.isInteger(chapter) || chapter < 1 || chapter > KEY_MAX) return send(res, 400, { error: "Bad chapter." });
    const state = b.state;
    const json = JSON.stringify(state || {});
    if (json.length > 60000) return send(res, 400, { error: "Too large." });
    await sql()`insert into progress(user_id,chapter,state,updated_at) values(${u.id},${chapter},${json}::jsonb,now())
      on conflict(user_id,chapter) do update set state=excluded.state,updated_at=now()`;
    // 901+ in each course block are side records (mock history, practice, listening position), not a place to resume
    if (chapter % 10000 < 901) await sql()`update users set cur=${chapter} where id=${u.id}`;
    return send(res, 200, { ok: true });
  };
  async function reset(req, res, u) {
    if (acctCheck(req, u, acctOf, log) !== "ok") return send(res, 409, ACCT_CHANGED);
    const confirm = new URL(req.url || "/", "http://x").searchParams.get("confirm");
    if (confirm !== "start-over") return send(res, 400, { error: "Confirm first." });
    const at = now(), mark = JSON.stringify({ reset: at });
    try {
      const rows = await sql()`with
        kept as (update progress set state=jsonb_build_object('prefs',state->'prefs'),updated_at=now()
          where user_id=${u.id} and chapter % 10000 in (903,904) and jsonb_typeof(state->'prefs')='object' returning chapter),
        gone as (delete from progress
          where user_id=${u.id} and chapter not in (${SETTINGS_KEY},${RESET_KEY}) and chapter not in (select chapter from kept) returning chapter),
        marked as (insert into progress(user_id,chapter,state,updated_at) values(${u.id},${RESET_KEY},${mark}::jsonb,now())
          on conflict(user_id,chapter) do update set state=excluded.state,updated_at=now() returning chapter),
        cur as (update users set cur=0 where id=${u.id} returning id)
        select (select count(*) from gone)::int as erased, (select count(*) from kept)::int as kept, (select count(*) from marked)::int as marked`;
      const r = rows[0] || {};
      return send(res, 200, { ok: true, erased: Number(r.erased) || 0, kept: Number(r.kept) || 0, reset: at });
    } catch (e) { console.error("progress reset failed:", e && e.message); return send(res, 500, { error: "That didn't go through. Nothing was erased. Try again." }); }
  }
}
