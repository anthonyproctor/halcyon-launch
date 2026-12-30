"""tools/recap_voice.py with the paid and heavy parts faked: Gemini's batch call hands back made up sound, and whisper and the voice model are stand-ins. Needs numpy and ffmpeg.
run: .ttsvenv/bin/python -m unittest tests/test_recap_voice.py"""
import io, json, os, shutil, sys, tempfile, unittest
from contextlib import redirect_stdout
from unittest import mock

sys.dont_write_bytecode = True
TMP = tempfile.mkdtemp(prefix="recapvoice-test-"); os.environ["GEMINI_TTS_CACHE"] = os.path.join(TMP, "cache")
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tools"))
import numpy as np
import recap_voice as RV
G = RV.G


def speech(words, hz=115, sr=24000, amp=0.05):
    """a buzz with syllables, padded with silence like a real take"""
    n = int(sr * words * 0.36); t = np.arange(n) / sr; a = sum(np.sin(2 * np.pi * hz * k * t) / k for k in range(1, 9)) * amp * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t))
    z = np.zeros(int(sr * 0.5)); return np.concatenate([z, a, z]).astype(np.float32)


def wav(a):
    b = io.BytesIO(); w = RV.wave.open(b, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(RV.pcm(a)); w.close(); return b.getvalue()


LINES = {"aaaaaaaaa1": "We went in by the kitchen door, and nobody looked up.", "aaaaaaaaa2": "I said yes, and then I read what I'd said yes to.", "aaaaaaaaa3": "She had the key the whole time."}


def tearDownModule(): shutil.rmtree(TMP, ignore_errors=True)


class Recap(unittest.TestCase):
    def setUp(self):
        self.d = tempfile.mkdtemp(dir=TMP); G.CACHE = os.path.join(self.d, "cache"); os.makedirs(G.CACHE); G.STATS.update(calls=0, audio_tokens=0, text_tokens=0, cost=0.0, batches=0); self.asked = []; self.wrong = {}; self.odd = {}
        def batch(items, log):
            for p, t, v, st, tk in items:
                self.asked.append((t, tk, st)); n = len(t.split()); G._store(p, wav(speech(n)), {"candidatesTokenCount": n * 9, "promptTokenCount": n}, t, v, st, tk, "batch")
            return []
        def hear(clips, log=None):
            out = {}
            for h, a, sr in clips: tk = self.run_.rec(h)["take"]; out[h] = [(w, 0, 0) for w in (("something else entirely was said here" if tk in self.wrong.get(h, ()) else LINES[h]).split())]
            return out
        def embed(a, sr): e = np.array([1.0, 0.0]) if not self.odd_now(a) else np.array([0.5, 0.87]); return e
        for p in (mock.patch.object(G, "_batch_run", batch), mock.patch.object(G, "_live", side_effect=AssertionError("live is never used")), mock.patch.object(G, "_http", side_effect=AssertionError("no network")), mock.patch.object(RV.SG, "transcribe", hear), mock.patch.object(RV, "small_words", hear),
                  mock.patch.object(RV.VG, "embed", embed), mock.patch.object(RV.VG, "f0", lambda a, sr: 115.0), mock.patch.object(RV.VG.Book, "centroid", lambda *a, **k: np.array([1.0, 0.0])), mock.patch.object(RV, "guard", lambda r, e: 0)): p.start(); self.addCleanup(p.stop)
        init = RV.Run.__init__
        def keep(r, P): init(r, P); self.run_ = r
        p = mock.patch.object(RV.Run, "__init__", keep); p.start(); self.addCleanup(p.stop); self.sick = False
    def odd_now(self, a): return self.sick
    def go(self, **k):
        P = {"course": "heist", "out": os.path.join(self.d, "out"), "max": 1.0, "mode": "record", "prune": False, "accept": [], "retake": [], "keep": list(LINES), "styles": {"grave": "Quiet."}, "say": {}, "items": [{"h": h, "text": t, "say": t, "kind": "line", "style": None} for h, t in LINES.items()], **k}
        f = os.path.join(self.d, "plan.json"); json.dump(P, open(f, "w")); o = io.StringIO()
        with redirect_stdout(o): code = RV.main(f)
        return code, o.getvalue(), json.load(open(os.path.join(P["out"], "clips.json")))
    def mp3(self, h): return os.path.join(self.d, "out", h + ".mp3")

    def test_a_clean_run(self):
        code, out, C = self.go(); self.assertEqual((code, sorted(C)), (0, sorted(LINES)), out); self.assertEqual(len(self.asked), 3)
        for h in LINES:
            I, tp = RV.loudness(self.mp3(h)); lead, inside, tail = RV.silences(RV.decode(self.mp3(h))); self.assertAlmostEqual(I, -19, delta=0.6); self.assertLess(tp, -2.9); self.assertLess(lead, 0.15); self.assertAlmostEqual(tail, RV.TAIL["line"], delta=0.2)
            self.assertAlmostEqual(C[h][0], len(RV.decode(self.mp3(h))) / 24000, delta=0.05)
        code, out, _ = self.go(); self.assertEqual(code, 0); self.assertEqual(len(self.asked), 3) # again: nothing to do, nothing asked for

    def test_wrong_words_are_taken_again_and_then_left_out(self):
        self.wrong = {"aaaaaaaaa1": {0}, "aaaaaaaaa2": {0, 1, 2, 3, 4}}; code, out, C = self.go(); self.assertEqual(code, 2); self.assertEqual(sorted(C), ["aaaaaaaaa1", "aaaaaaaaa3"])
        takes = [tk for t, tk, _ in self.asked if t == LINES["aaaaaaaaa2"]]; self.assertEqual(takes, [0, 1, 2, 3]); self.assertIn("aaaaaaaaa2", out); n = len(self.asked)
        self.assertEqual(self.go()[0], 2); self.assertEqual(len(self.asked), n) # its tries are used up: it isn't paid for again
        code, _, C = self.go(accept=["aaaaaaaaa2"]); self.assertEqual((code, len(C)), (0, 3)); self.assertEqual(len(self.asked), n)
        self.wrong = {}; code, _, C = self.go(retake=["aaaaaaaaa2"]); self.assertEqual((code, len(C)), (0, 3)); self.assertEqual([t for t, _, _ in self.asked[n:]], [LINES["aaaaaaaaa2"]]); self.assertNotIn(self.asked[n][1:], [x[1:] for x in self.asked[:n] if x[0] == LINES["aaaaaaaaa2"]])

    def test_an_odd_voice_is_kept_and_named(self):
        self.sick = True; code, out, C = self.go(); self.assertEqual((code, len(C)), (2, 3)); self.assertIn("Listen to these", out); self.assertEqual(len(self.asked), 12)

    def test_the_money_stops_it_and_what_is_done_is_kept(self):
        with mock.patch.object(RV, "CHUNK", 1): code, out, C = self.go(max=0.0009)
        self.assertEqual(code, 3, out); self.assertIn("Stopped at --max", out); self.assertTrue(0 < len(C) < 3, C); self.assertLessEqual(G.STATS["cost"], 0.0009)
        code, _, C = self.go(); self.assertEqual((code, len(C)), (0, 3)); self.assertEqual(len(self.asked), 3)

    def test_changed_words_or_a_changed_style_are_recorded_again_and_a_part_run_keeps_the_rest(self):
        self.go(); it = lambda h, **k: {"h": h, "text": LINES[h], "say": LINES[h], "kind": "line", "style": None, **k}
        _, _, C = self.go(items=[it("aaaaaaaaa3", style="grave")]); self.assertEqual(len(C), 3); self.assertEqual(self.asked[-1][2], "Quiet."); self.assertEqual(len(self.asked), 4)
        _, _, C = self.go(keep=["aaaaaaaaa1", "aaaaaaaaa3"], items=[it("aaaaaaaaa1"), it("aaaaaaaaa3", style="grave")], prune=True); self.assertEqual(len(C), 2); self.assertFalse(os.path.exists(self.mp3("aaaaaaaaa2")))

    def test_words(self):
        F = RV.SG.Forms({"Nevada": "Nevadda"}, "heist"); m = lambda a, b: RV.misses(a, [(w, 0, 0) for w in b.split()], F)
        for a, b in (("Part One. December thirty first. Thursday.", "Part 1, December 31st, Thursday."), ("December first.", "December 1."), ("the best in Nevadda.", "The best in Nevada"), ("She's got two hundred and sixty thousand dollars.", "She's got $260,000."), ("It was Mr. Boone's.", "It was Mister Boone's"), ("a million dollars", "a million dollars")): self.assertEqual(m(a, b), set(), (a, b))
        self.assertTrue(m("I didn't take the money.", "I didn't the money.")); self.assertTrue(m("I took it.", "I took it. I took it."))

    def test_the_take_stays_with_the_clip_it_belongs_to(self):
        _, _, C = self.go(); self.assertTrue(all(len(x) == 1 for x in C.values())); p = os.path.join(self.d, "out", "clips.json")
        take = {h: RV.hashlib.md5(open(self.mp3(h), "rb").read()).hexdigest()[:12] for h in C}; json.dump({h: [x[0], take[h]] for h, x in C.items()}, open(p, "w")) # tools/r2_sync.py has been
        _, _, C = self.go(); self.assertEqual({h: x[1] for h, x in C.items()}, take)
        it = {"h": "aaaaaaaaa3", "text": LINES["aaaaaaaaa3"], "say": LINES["aaaaaaaaa3"], "kind": "here", "style": None}; _, _, C = self.go(items=[it]) # one clip made again: its old take goes, the others keep theirs
        self.assertEqual(C["aaaaaaaaa1"][1], take["aaaaaaaaa1"]); self.assertEqual(len(C["aaaaaaaaa3"]), 1)
        json.dump({h: 4.2 for h in LINES}, open(p, "w")); _, _, C = self.go(items=[it]); self.assertEqual(C["aaaaaaaaa1"], [4.2]) # a list from before the takes

    def test_the_voice_is_the_narrators(self):
        self.go(); V = json.load(open(os.path.join(os.path.dirname(RV.__file__), "gemini_voices.json")))["courses"]["heist"]["narrator"]; self.assertEqual((self.run_.voice, self.run_.plain, self.run_.who), (V["voice"], V["as_style"], "narrator>" + V["as"]))


if __name__ == "__main__": unittest.main()
