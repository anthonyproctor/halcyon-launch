"""Narrator moods in the renderer and its gates (tools/narrator_moods.py, docs/NARRATION_GATES.md "Narrator moods"), and the money stops. Made up pages, a temp cache: no Gemini, no whisper.
run: .ttsvenv/bin/python -m unittest tests.test_narrator_moods"""
import json, os, re, sys, tempfile, unittest
import numpy as np
sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "tools")); sys.path.insert(0, ROOT)
import gemini_tts as G, narrator_moods as NM, pace_gate as PG, voice_gate as VG, mood_sound as MS
from tests.test_render_rules import Env, UNTIL_RUN_JOBS
V = json.load(open(os.path.join(ROOT, "tools", "gemini_voices.json")))["courses"]
H = {"GEMINI_COURSE": "heist"}
def spec(*segs): return {"track": "full", "num": 1, "title": "t", "plan": ["s0"], "pages": {"s0": list(segs)}}
def N(t, m=None): return dict({"v": "narrator", "t": t}, **({"mood": m} if m else {}))
def D(t): return {"v": "Dean", "t": t, "tone": "Dry."}
P = {"pause": .45}

class Styles(unittest.TestCase):
    def test_every_mood_of_every_book(self):
        books = [k for k in json.load(open(NM._P)) if k != "_about"]; self.assertEqual(sorted(books), ["heist", "pilot", "rally"])
        for b in books:
            S = NM.styles(b); easy = V[b]["narrator"]["as_style"]; self.assertEqual(NM.book(b)["who"], V[b]["narrator"]["as"]); self.assertEqual(set(S), set(NM.MOODS) - {"easy"})
            who = re.match(r"A (?:wo)?man's voice(?:, twenty nine, American, smooth)?", easy).group(0)
            for m, st in S.items():
                self.assertTrue(st.startswith(who), (b, m)); self.assertNotRegex(st.lower(), r"whisper|[\u2013\u2014]| - "); self.assertLess(len(st), 260)
    def test_a_book_with_no_styles_stops_before_anything_is_sent(self):
        E = Env()
        try:
            with self.assertRaises(SystemExit) as x: E.run(spec(N("He was gone.", "hurt")), UNTIL_RUN_JOBS, {"GEMINI_COURSE": "asep"})
            self.assertIn("hurt", str(x.exception)); self.assertEqual(E.synthesized, [])
        finally: E.close()

class Requests(unittest.TestCase):
    def setUp(self): self.E = Env()
    def tearDown(self): self.E.close()
    def keys(self, *segs, **env):
        g = self.E.run(spec(*segs), UNTIL_RUN_JOBS, dict(H, **env)); return [k for _, k in g["BASE_KEYS"]["s0"]], g
    def test_unmarked_lines_send_what_they_always_sent(self):
        a = [N("The bar was full."), D("Two beers."), N("She laughed."), P, N("I paid.")]; b = [a[0], a[1], a[2], P, N("He was gone.", "hurt"), P, a[4]]
        ka, _ = self.keys(*a); kb, _ = self.keys(*b); self.assertEqual(ka, kb[:3] + kb[4:])
        self.assertEqual(ka[0], ("Charon", V["heist"]["narrator"]["as_style"], "The bar was full.")); self.assertEqual(kb[3], ("Charon", NM.styles("heist")["hurt"], "He was gone."))
    def test_said_lines_are_not_touched(self):
        a, _ = self.keys(N("He was gone."), D("Two beers.")); b, _ = self.keys(N("He was gone.", "grave"), D("Two beers.")); self.assertEqual(a[1], b[1])
    def test_a_word_or_two_rides_with_its_paragraph(self):
        k, g = self.keys(N("It was very quiet in there.", "tense"), D("Go."), N("We went.", "tense"), P, N("Nothing.", "tense"), P, N("Then", "tense"), D("Run."), N("she ran.", "tense"))
        self.assertEqual(k[0], k[2]); self.assertEqual(k[0][2], "It was very quiet in there. We went."); self.assertEqual(k[3][2], "Nothing."); self.assertEqual(k[4][2], "Then she ran."); self.assertEqual(g["RUN_OF"][("s0", 2)][1], 1)
    def test_easy_fragments_are_left_alone(self):
        k, _ = self.keys(N("It was very quiet in there."), D("Go."), N("We went.")); self.assertEqual([k[0][2], k[2][2]], ["It was very quiet in there.", "We went."])
    def test_a_lesson_the_hero_teaches(self):
        L = [{"v": "Dean", "t": "First you plan it."}, P, {"v": "Dean", "t": "I didn't, once.", "mood": "hurt"}, P, {"v": "Dean", "t": "So plan it."}]; k, _ = self.keys(*L); u, _ = self.keys(L[0], P, {"v": "Dean", "t": "I didn't, once."}, P, L[4])
        self.assertEqual(k[1], ("Charon", NM.styles("heist")["hurt"], "I didn't, once.")); self.assertEqual([k[0], k[2]], [u[0], u[2]], "the lines around it keep their paid request")
    def test_nevada_is_only_this_books(self):
        k, _ = self.keys(N("Nevada is hot.")); self.assertEqual(k[0][2], "Nevadda is hot."); g = self.E.run(spec(N("Nevada is hot.")), UNTIL_RUN_JOBS, {"GEMINI_COURSE": "rally"}); self.assertEqual(g["BASE_KEYS"]["s0"][0][1][2], "Nevada is hot.")
    def test_dry_run_sends_and_writes_nothing(self):
        import contextlib, io
        out = io.StringIO()
        with contextlib.redirect_stdout(out), self.assertRaises(SystemExit) as x: self.E.run(spec(N("He was gone.", "hurt"), D("Two beers.")), UNTIL_RUN_JOBS, dict(H, GEMINI_DRY="1"))
        self.assertEqual(x.exception.code, 0); d = json.loads(out.getvalue()); self.assertEqual([(y["who"], y["mood"]) for y in d["new"]], [("narrator", "hurt"), ("Dean", "said")]); self.assertGreater(d["new"][0]["usd"], 0); self.assertEqual(self.E.synthesized, [])

def unit(a): a = np.asarray(a, float); return a / np.linalg.norm(a)
class Gates(unittest.TestCase):
    def lines(self, sim, mood=None, f0=100, g="m"):
        c = unit([1, 0]); L = [{"who": "narrator", "gender": g, "emb": unit([1, .001 * i]), "f0": 110 if g == "m" else 150, "src": f"line {i}", "tone": None} for i in range(12)]
        return L + [dict({"who": "narrator", "gender": g, "emb": unit([sim, (1 - sim ** 2) ** .5]), "f0": f0, "src": "it", "tone": mood}, **({"mood": mood, "room": NM.ROOM} if mood else {}))]
    def flagged(self, L):
        with tempfile.TemporaryDirectory() as d: return [x for x in VG.judge(L, VG.Book(d, "heist", "audio"), "f1")[0] if x["src"] == "it"]
    def test_a_quiet_take_passes_and_a_wrong_voice_does_not(self):
        self.assertTrue(self.flagged(self.lines(.84))); self.assertFalse(self.flagged(self.lines(.865, "hurt"))); self.assertTrue(self.flagged(self.lines(.80, "hurt"))); self.assertTrue(self.flagged(self.lines(.95, "hurt", f0=230)), "a man who reads female")
    def test_a_low_woman_has_room_but_not_a_mans_pitch(self):
        self.assertTrue(self.flagged(self.lines(.95, None, 128, "f"))); self.assertFalse(self.flagged(self.lines(.95, "hurt", 128, "f"))); self.assertTrue(self.flagged(self.lines(.95, "hurt", 112, "f")))
    def test_marked_lines_do_not_move_the_book_voice(self): self.assertEqual(len(VG.book_voice(self.lines(.5, "hurt"))["narrator"]), 12)
    def test_pace(self):
        def page(pace, mood): return [dict({"pid": "p", "i": i, "who": "narrator", "text": "one two three four five six seven eight", "words": 8, "spoken": 8, "syl": 10, "pace": 3.0}) for i in range(9)] + [dict({"pid": "p", "i": 9, "who": "narrator", "text": "one two three four five six seven nine", "words": 8, "spoken": 8, "syl": 10, "pace": pace}, **({"mood": mood} if mood else {}))]
        keep = dict(PG.MOODS); PG.MOODS.clear(); PG.MOODS.update(NM.styles("heist"))
        try: self.assertEqual([len(PG.judge({"p": page(x, m)}, {"narrator": 3.0})) for x, m in ((1.8, None), (1.8, "hurt"), (5.0, "tense"), (5.0, "hurt"))], [1, 0, 0, 1])
        finally: PG.MOODS.clear(); PG.MOODS.update(keep)

class Money(unittest.TestCase):
    def setUp(self):
        self.d = tempfile.mkdtemp(); self.keep = (G.SPEND_LOG, G.MAX_USD, G.TOTAL_LOG, G.TOTAL_MAX); G.SPEND_LOG = self.d + "/a.log"; G.TOTAL_LOG = self.d + "/all.log"; G.MAX_USD = None; G.TOTAL_MAX = None
    def tearDown(self): G.SPEND_LOG, G.MAX_USD, G.TOTAL_LOG, G.TOTAL_MAX = self.keep
    def items(self, n): return [("p%d" % i, "ten words " * 5, "Charon", "", 0) for i in range(n)]
    def test_this_chapters_limit(self):
        one = G.guess_usd("ten words " * 5) * G.GUESS_MARGIN; G.MAX_USD = one * 10.5; G.room_for(self.items(10), "batch")
        with self.assertRaises(G.OverBudget): G.room_for(self.items(11), "batch")
        open(G.SPEND_LOG, "w").write(f"{one * 5:.8f} batch x\n")
        with self.assertRaises(G.OverBudget): G.room_for(self.items(6), "batch")
    def test_two_jobs_cannot_both_take_the_last_dollars(self):
        one = G.guess_usd("ten words " * 5) * G.GUESS_MARGIN; G.TOTAL_MAX = one * 15; G.room_for(self.items(10), "batch"); G.SPEND_LOG = self.d + "/b.log"
        with self.assertRaises(G.OverBudget): G.room_for(self.items(10), "batch")
        G.SPEND_LOG = self.d + "/a.log"; G.room_for(self.items(10), "batch"); G.settle(); G.SPEND_LOG = self.d + "/b.log"; G.room_for(self.items(10), "batch")
    def test_nothing_swallows_the_stop(self): self.assertFalse(issubclass(G.OverBudget, Exception))
    def test_the_price_doubles_at_midnight_pacific(self): self.assertEqual((G.price_x(1798790399), G.price_x(1798790400)), (1, 2))

class Sound(unittest.TestCase):
    def f(self, n, f0, rng, wps, lv, seed=0): r = np.random.default_rng(seed); return [{"f0": f0 * 2 ** (r.normal(0, 1.5) / 12), "range": rng + r.normal(0, 1), "wps": wps * (1 + r.normal(0, .1)), "level": lv + r.normal(0, 1)} for _ in range(n)]
    def test_hurt_that_sounds_like_easy_is_reported(self):
        E = self.f(80, 113, 8, 3.0, -20); self.assertEqual(MS.compare({"easy": E, "hurt": self.f(20, 113, 8, 3.0, -20, 1)})["hurt"]["verdict"], "SOUNDS LIKE EASY"); self.assertEqual(MS.compare({"easy": E, "hurt": self.f(20, 97, 4.7, 2.6, -22, 1)})["hurt"]["verdict"], "ok")
        self.assertEqual(MS.compare({"easy": E, "hurt": self.f(3, 97, 4.7, 2.6, -22)})["hurt"]["verdict"], "too few")
    def test_the_measures(self):
        t = np.arange(24000 * 2) / 24000; a = (.2 * np.sign(np.sin(2 * np.pi * 110 * t))).astype(np.float32); x = MS.feats(a, 6); self.assertAlmostEqual(x["f0"], 110, delta=2); self.assertAlmostEqual(x["wps"], 3, delta=.1); self.assertLess(x["range"], .5)

if __name__ == "__main__": unittest.main()
