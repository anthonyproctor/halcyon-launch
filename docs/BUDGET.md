# Gemini spending guard

Added 2026-12-19. A Gemini render never starts until both AI Studio money meters have been read live and each has room for the job. Either meter running dry has stopped a render partway through, so the guard checks both.

## The two meters

| Meter | Where | Counts | When it runs out |
|---|---|---|---|
| Monthly spend cap | https://aistudio.google.com/spend, "Monthly spend cap", `$used / $cap` | GROSS, at standard rates. Batch is billed at half price, so this meter climbs about twice as fast as the bill. | Calls fail until the cap is raised or the month resets (first of the month, Pacific time). |
| Prepaid credits | https://aistudio.google.com/projects, USAGE & BILLING table, the `Tier N · Prepay` row's credits cell | NET dollars, what is actually billed. "No credits" means $0. | Calls fail until credits are bought. |

They are independent. A cap with plenty of room doesn't help when the credits are gone, and the other way round.

## tools/gemini_budget.py

    python3 tools/gemini_budget.py status
    python3 tools/gemini_budget.py estimate <course> <chapters>
    python3 tools/gemini_budget.py check <course> <chapters>      # chapters: 10 | 10,12 | 3-5

* `status` reads both pages and prints cap used, cap limit and cap headroom (gross), the prepaid balance (net) and when it was read. The reading is cached to `~/.cache/halcyon-gemini-tts/budget.json`. Nothing is written to this repo.
* `estimate` works out the net cost of rendering those chapters, both editions (`fN` study and `fNs` story), from `~/.cache/halcyon-gemini-tts/usage.log`.
  * **fresh** is what the chapter's latest study and story lines would cost with nothing cached: what was paid plus what the cache saved (the log prices saved tokens at standard rates, so they're converted to net). This is the worst case, and it is what `check` gates on.
  * **likely** is what those same lines actually paid. Cached takes make a re-render of unchanged pages nearly free, so this is the figure to expect when only a few pages changed. It is reported, never gated on.
  * A chapter with no history uses the median per-chapter cost over the course's chapters from the last 60 days, then over every course.
  * 30% margin is added. Gross = net times the gross/net ratio seen in the log's `(at standard rates $X)` figures, which comes out around 2.
* `check` reads the meters, runs the estimate, and passes (exit 0) only when the prepaid balance is at least the net estimate times 1.3 **and** the cap headroom is at least the gross estimate times 1.3. So the job is covered with the margin applied twice.
  * Exit 3: a meter is short. It says which one, by how much, and the exact credits to buy or the cap to set to finish the job.
  * Exit 4: a meter couldn't be read (broker down, logged out, page changed) or there is no cost history. That is a stop, never a pass. The page text that failed to parse is saved under `~/.cache/halcyon-gemini-tts/` so the parser can be fixed.

How it reads the pages: through the CDP broker at `ws://127.0.0.1:9333/b` only, never a direct Chrome connection. Each page opens in a background tab, the text is read once the figures render (up to 30 seconds), and the tab is closed in a `finally` block, even on errors. It never clicks anything on those pages and never changes a setting. Buying credits and raising the cap are the owner's to do.

## Where it runs

`tools/narrate_course.sh` and `tools/narrate_pilot.sh` (when `TTS=gemini`) and `tools/narrate_v2.sh` (always Gemini) run `check` before anything else and exit 3 with a plain message if it fails. Kokoro renders are not checked.

`GEMINI_BUDGET_SKIP=1` turns the guard off for one run, for emergencies only. It prints a loud warning, and a meter that runs dry will still stop the render partway through.

## Tests

`python3 -m unittest tests/test_gemini_budget.py`. The page parsing and the go/no-go decision run against made-up page text in `tests/fixtures/gemini_budget/` (no credits, a funded balance, cap with room, cap nearly reached, cap reached, sign-in page, error page), with the CDP fetch mocked. No real balances or account names go in fixtures.
