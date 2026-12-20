"""Unit tests for tools/gemini_budget.py: page parsing, cost estimate and the go/no-go decision, on synthetic page text
(tests/fixtures/gemini_budget, made-up numbers) with the CDP fetch mocked. No Chrome, no network, no Gemini.
run: python3 -m unittest tests/test_gemini_budget.py"""
import io, os, sys, tempfile, unittest
from contextlib import redirect_stderr, redirect_stdout
from datetime import datetime
from unittest import mock

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tools"))
import gemini_budget as B

FX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fixtures", "gemini_budget")


def fx(name):
    with open(os.path.join(FX, name)) as f: return f.read()


def fake_fetch(spend, projects):
    def fetch(pages):
        assert set(pages) == {B.SPEND_URL, B.PROJECTS_URL}
        return {B.SPEND_URL: fx(spend) if spend else "", B.PROJECTS_URL: fx(projects) if projects else ""}
    return fetch


# made-up usage.log: ch1 rendered fresh (study + story), ch2 re-rendered mostly from cache, a voice audition and an old-format line
LOG = """\
2026-12-01 10:00:00 gemini demo f1 model=m calls=400 cached=10 retries=0 batches=10 audio_tokens=100000 text_tokens=10000 est_cost=$0.5000 (at standard rates $1.0000) (cache saved 0 audio tokens, $0.0000)
2026-12-01 10:20:00 gemini demo f1s model=m calls=30 cached=200 retries=0 batches=3 audio_tokens=20000 text_tokens=2000 est_cost=$0.1000 (at standard rates $0.2000) (cache saved 40000 audio tokens, $0.4000)
2026-12-02 10:00:00 gemini demo f2 model=m calls=20 cached=380 retries=0 batches=1 audio_tokens=8000 text_tokens=800 est_cost=$0.0400 (at standard rates $0.0800) (cache saved 92000 audio tokens, $0.9200)
2026-12-02 10:10:00 gemini demo f2s model=m calls=0 cached=230 retries=0 batches=0 audio_tokens=0 text_tokens=0 est_cost=$0.0000 (at standard rates $0.0000) (cache saved 60000 audio tokens, $0.6000)
2026-12-02 11:00:00 gemini demo-voice-auditions model=m calls=15 cached=0 retries=0 batches=1 audio_tokens=1000 text_tokens=200 est_cost=$0.0100 (at standard rates $0.0200) (cache saved 0 audio tokens, $0.0000)
2026-10-01 10:00:00 gemini old f1 model=m calls=19 cached=0 retries=0 audio_tokens=6781 text_tokens=806 est_cost=$0.0614 (cache saved 0 audio tokens, $0.0000)
"""
NOW = datetime(2026, 12, 19)


class ParseSpend(unittest.TestCase):
    def test_room(self):
        self.assertEqual(B.parse_spend(fx("spend_room.txt")), {"cap_used": 40.0, "cap_limit": 100.0, "cap_headroom": 60.0})

    def test_nearly_reached(self):
        self.assertEqual(B.parse_spend(fx("spend_nearly_reached.txt"))["cap_headroom"], 2.5)

    def test_reached(self):
        self.assertEqual(B.parse_spend(fx("spend_reached.txt"))["cap_headroom"], 0.0)

    def test_ignores_cost_figures_below_the_cap(self):  # the "$1,234.56" total cost on the page is not the cap
        self.assertEqual(B.parse_spend(fx("spend_room.txt"))["cap_limit"], 100.0)

    def test_unreadable(self):
        for name in ("unreadable_signin.txt", "unreadable_spend_error.txt", "projects_no_credits.txt"):
            with self.subTest(name), self.assertRaises(B.Unreadable): B.parse_spend(fx(name))
        with self.assertRaises(B.Unreadable): B.parse_spend("")
        with self.assertRaises(B.Unreadable): B.parse_spend("Monthly spend cap\nNo spend cap set\n")


class ParseProjects(unittest.TestCase):
    def test_no_credits_is_zero(self):
        self.assertEqual(B.parse_projects(fx("projects_no_credits.txt")), {"prepaid": 0.0, "credits_text": "No credits"})

    def test_funded(self):  # the $40.00 monthly spend earlier in the row must not be read as the balance
        self.assertEqual(B.parse_projects(fx("projects_funded.txt"))["prepaid"], 25.5)

    def test_unreadable(self):
        for name in ("unreadable_signin.txt", "spend_room.txt"):
            with self.subTest(name), self.assertRaises(B.Unreadable): B.parse_projects(fx(name))
        with self.assertRaises(B.Unreadable):  # a Prepay row whose credits cell has neither form
            B.parse_projects(fx("projects_no_credits.txt").replace("No credits", "Loading"))
        with self.assertRaises(B.Unreadable):  # not a prepaid account
            B.parse_projects(fx("projects_no_credits.txt").replace("Tier 1 · Prepay", "Tier 1 · Postpay"))

    def test_smallest_of_several_prepay_rows(self):
        two = fx("projects_funded.txt") + fx("projects_funded.txt").replace("$25.50", "$3.00")
        self.assertEqual(B.parse_projects(two)["prepaid"], 3.0)


class Estimate(unittest.TestCase):
    def setUp(self):
        self.rows = B.parse_usage(LOG.splitlines())

    def test_parses_only_chapter_lines(self):
        self.assertEqual(sorted((r["course"], r["ch"], r["story"]) for r in self.rows),
                         [("demo", 1, False), ("demo", 1, True), ("demo", 2, False), ("demo", 2, True), ("old", 1, False)])

    def test_ratio(self):
        self.assertAlmostEqual(B.gross_ratio(self.rows, NOW), 2.0)

    def test_chapter_history_fresh_and_likely(self):
        e = B.estimate("demo", [2], self.rows, NOW)
        # fresh = paid + cache saved at net rates: f2 0.04 + 0.92/2, f2s 0 + 0.60/2
        self.assertAlmostEqual(e["fresh_raw"], 0.04 + 0.46 + 0.30)
        self.assertAlmostEqual(e["likely_raw"], 0.04)
        self.assertEqual(e["net"], round(0.80 * 1.3, 2))
        self.assertEqual(e["gross"], round(0.80 * 1.3 * 2.0, 2))
        self.assertIn("ch2 history", e["detail"][0]["from"])

    def test_unknown_chapter_falls_back_to_course_median(self):
        e = B.estimate("demo", [9], self.rows, NOW)
        self.assertIn("median of 2 recent demo chapters", e["detail"][0]["from"])
        self.assertAlmostEqual(e["fresh_raw"], (0.80 + 0.80) / 2)  # ch1 fresh 0.5 + (0.1 + 0.2) = 0.8, ch2 fresh 0.8

    def test_unknown_course_falls_back_to_all_courses(self):
        self.assertIn("all courses", B.estimate("nope", [1], self.rows, NOW)["detail"][0]["from"])

    def test_no_history_is_unreadable(self):
        with self.assertRaises(B.Unreadable): B.estimate("demo", [1], [], NOW)

    def test_chapter_lists(self):
        self.assertEqual(B.parse_chapters("10,12"), [10, 12])
        self.assertEqual(B.parse_chapters("3-5"), [3, 4, 5])
        self.assertEqual(B.parse_chapters("7"), [7])
        with self.assertRaises(ValueError): B.parse_chapters("ten")


EST = {"course": "demo", "chapters": [10, 12], "net": 2.00, "gross": 4.00}


def reading(spend, projects):
    r = B.parse_spend(fx(spend)); r.update(B.parse_projects(fx(projects))); return r


class Decide(unittest.TestCase):
    def test_pass_when_both_meters_have_room(self):
        code, msg = B.decide(reading("spend_room.txt", "projects_funded.txt"), EST)
        self.assertEqual(code, B.OK, msg)

    def test_action_needed_is_unknown_and_stops(self):  # 2026-12-19: page showed this after a credit purchase
        r = reading("spend_room.txt", "projects_action_needed.txt")
        self.assertIsNone(r["prepaid"])
        with mock.patch.dict(os.environ, {}, clear=False):
            os.environ.pop("GEMINI_BUDGET_PREPAID_ASSUME", None)
            code, msg = B.decide(r, EST)
        self.assertEqual(code, B.UNREADABLE); self.assertIn("Action needed", msg)
        self.assertIn("UNKNOWN", B.format_status(dict(r, time="t")))

    def test_action_needed_with_receipt_amount(self):
        r = reading("spend_room.txt", "projects_action_needed.txt")
        with mock.patch.dict(os.environ, {"GEMINI_BUDGET_PREPAID_ASSUME": "20"}):
            self.assertEqual(B.decide(r, EST)[0], B.OK)
        with mock.patch.dict(os.environ, {"GEMINI_BUDGET_PREPAID_ASSUME": "1"}):
            self.assertEqual(B.decide(r, EST)[0], B.SHORT)

    def test_no_credits_is_short_on_prepaid(self):
        code, msg = B.decide(reading("spend_room.txt", "projects_no_credits.txt"), EST)
        self.assertEqual(code, B.SHORT)
        self.assertIn("PREPAID BALANCE IS SHORT", msg); self.assertNotIn("CAP IS SHORT", msg)
        self.assertIn("Short by $2.00", msg)  # estimate 2.00 (margin already in it) - 0
        self.assertIn("buy at least $2.00", msg)

    def test_cap_nearly_reached(self):
        code, msg = B.decide(reading("spend_nearly_reached.txt", "projects_funded.txt"), EST)
        self.assertEqual(code, B.SHORT)
        self.assertIn("MONTHLY SPEND CAP IS SHORT", msg); self.assertNotIn("PREPAID", msg)
        self.assertIn("Short by $1.50", msg)  # estimate 4.00 (margin already in it), 2.50 headroom
        self.assertIn("to at least $101.50", msg)  # 97.50 used + 4.00

    def test_cap_reached_and_no_credits_names_both(self):
        code, msg = B.decide(reading("spend_reached.txt", "projects_no_credits.txt"), EST)
        self.assertEqual(code, B.SHORT)
        self.assertIn("PREPAID BALANCE IS SHORT", msg); self.assertIn("MONTHLY SPEND CAP IS SHORT", msg)

    def test_exactly_enough_passes(self):
        r = {"cap_used": 0.0, "cap_limit": 5.2, "cap_headroom": 5.2, "prepaid": 2.6}
        self.assertEqual(B.decide(r, EST)[0], B.OK)


class Cli(unittest.TestCase):
    """main() end to end with the CDP fetch mocked and the cache pointed at a temp folder."""

    def run_main(self, args, fetch, env=None):
        with tempfile.TemporaryDirectory() as d:
            log = os.path.join(d, "usage.log")
            with open(log, "w") as f: f.write(LOG)
            out, err = io.StringIO(), io.StringIO()
            with mock.patch.multiple(B, CACHE_DIR=d, BUDGET_JSON=os.path.join(d, "budget.json"), USAGE_LOG=log), \
                 mock.patch.dict(os.environ, env or {"GEMINI_BUDGET_SKIP": ""}), redirect_stdout(out), redirect_stderr(err):
                code = B.main(args, fetch=fetch)
                cached = os.path.exists(os.path.join(d, "budget.json"))
            return code, out.getvalue(), err.getvalue(), cached

    def test_status_caches(self):
        code, out, _, cached = self.run_main(["status"], fake_fetch("spend_room.txt", "projects_funded.txt"))
        self.assertEqual(code, 0); self.assertTrue(cached)
        self.assertIn("headroom $60.00", out); self.assertIn("Prepaid credits (net):     $25.50", out)

    def test_check_passes(self):
        self.assertEqual(self.run_main(["check", "demo", "1,2"], fake_fetch("spend_room.txt", "projects_funded.txt"))[0], B.OK)

    def test_check_short(self):
        code, _, err, _ = self.run_main(["check", "demo", "1,2"], fake_fetch("spend_room.txt", "projects_no_credits.txt"))
        self.assertEqual(code, B.SHORT); self.assertIn("PREPAID BALANCE IS SHORT", err)

    def test_check_unreadable_page_is_a_stop(self):
        for spend, projects in (("unreadable_signin.txt", "projects_funded.txt"), ("spend_room.txt", "unreadable_signin.txt"), (None, None)):
            with self.subTest(spend=spend, projects=projects):
                code, _, err, _ = self.run_main(["check", "demo", "1"], fake_fetch(spend, projects))
                self.assertEqual(code, B.UNREADABLE); self.assertIn("counts as a fail", err)

    def test_check_broker_down_is_a_stop(self):
        def down(pages): raise ConnectionRefusedError("broker down")
        code, _, err, _ = self.run_main(["check", "demo", "1"], down)
        self.assertEqual(code, B.UNREADABLE); self.assertIn("broker", err)

    def test_skip_override_is_loud(self):
        def never(pages): raise AssertionError("skip must not read the meters")
        code, _, err, _ = self.run_main(["check", "demo", "1"], never, env={"GEMINI_BUDGET_SKIP": "1"})
        self.assertEqual(code, B.OK); self.assertIn("spending guard is OFF", err)

    def test_bad_args(self):
        self.assertEqual(self.run_main(["check", "demo"], fake_fetch("spend_room.txt", "projects_funded.txt"))[0], 2)


class Fetch(unittest.TestCase):
    """fetch_pages against a fake broker: background tabs, and the tab is closed even when reading it fails."""

    class FakeWS:
        def __init__(self, fail_eval=False):
            self.sent, self.fail_eval, self.closed_targets, self.last = [], fail_eval, [], None

        def send(self, s):
            import json; self.last = json.loads(s); self.sent.append(self.last)

        def recv(self):
            import json
            m, i = self.last["method"], self.last["id"]
            if m == "Target.createTarget": return json.dumps({"id": i, "result": {"targetId": "T" + str(i)}})
            if m == "Target.attachToTarget": return json.dumps({"id": i, "result": {"sessionId": "S"}})
            if m == "Runtime.evaluate":
                if self.fail_eval: return json.dumps({"id": i, "error": {"message": "boom"}})
                return json.dumps({"id": i, "result": {"result": {"value": fx("spend_room.txt")}}})
            if m == "Target.closeTarget": self.closed_targets.append(self.last["params"]["targetId"])
            return json.dumps({"id": i, "result": {}})

        def close(self): pass

    def test_background_tab_and_close(self):
        ws = self.FakeWS()
        with mock.patch.object(B, "_connect", return_value=ws), mock.patch.object(B.time, "sleep"):
            out = B.fetch_pages({B.SPEND_URL: B.parse_spend})
        self.assertIn("Monthly spend cap", out[B.SPEND_URL])
        create = [m for m in ws.sent if m["method"] == "Target.createTarget"][0]
        self.assertTrue(create["params"]["background"])
        self.assertEqual(len(ws.closed_targets), 1)
        self.assertFalse([m for m in ws.sent if m["method"] in ("Input.dispatchMouseEvent", "Input.insertText")])

    def test_tab_closed_on_error(self):
        ws = self.FakeWS(fail_eval=True)
        with mock.patch.object(B, "_connect", return_value=ws), mock.patch.object(B.time, "sleep"):
            with self.assertRaises(B.Unreadable): B.fetch_pages({B.SPEND_URL: B.parse_spend})
        self.assertEqual(len(ws.closed_targets), 1)


if __name__ == "__main__":
    unittest.main()
