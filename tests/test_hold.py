"""A page that stops: the <!--hold:N--> silence (tools/pages.mjs) through the renderer's layout, the gates' plan, the lossless copy's
tag and the master, on made-up clips and a temp cache: no Gemini, no whisper.
run: .ttsvenv/bin/python -m unittest tests.test_hold"""
import json, os, subprocess, sys, tempfile, unittest

import numpy as np

sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools")); sys.path.insert(0, ROOT)
import audio_v3 as A3
from tests.test_audio_v3 import Cache, SR, gaps
from tests.test_render_rules import UNTIL_ROUNDS

def spec(hold=True):
    return {"track": "full", "num": 1, "title": "t", "plan": ["open"], "pages": {"open": [
        {"v": "narrator", "t": "She counted along with him."}, {"pause": 0.45}, {"v": "narrator", "t": "I waited for the next one."},
        {"pause": 5.5, "hold": True} if hold else {"pause": 0.45},
        {"v": "narrator", "t": "The boat went back on its side."}, {"pause": 0.45}, {"v": "narrator", "t": "Nobody watched it go."}]}}


class Layout(unittest.TestCase):
    def test_exact_in_every_mode(self):
        for before in ({"v": "narrator", "t": "Chapter one. A Title."}, {"v": "Sam", "t": "No."}):  # a title or a turn would set its own pause
            segs = [before, {"pause": 5.5, "hold": True}, {"v": "narrator", "t": "Then."}]
            for v3 in (False, True):
                for ctx in (False, True): self.assertEqual(A3.pause_s(segs, 1, v3, ctx), 5.5)
        self.assertEqual(A3.laid_pause([{"v": "narrator", "t": "A."}, {"pause": 0.6, "hold": True}, {"v": "Sam", "t": "B."}], 1), 0.6, "a short one isn't stretched")

    def test_gates_plan(self):
        import narration_lines as NL
        segs = spec()["pages"]["open"]; L = [{"i": i} for i in (0, 2, 4, 6)]; keep = NL.voice_of; NL.voice_of = lambda c, w, ch=None: w
        try: NL.planned_gaps("asep", segs, L, v3=True)
        finally: NL.voice_of = keep
        self.assertEqual([x["planned_gap"] for x in L], [0.0, A3.PARA_S, 5.5, A3.PARA_S])


class Renderer(unittest.TestCase):
    def setUp(self): self.E = Cache()
    def tearDown(self): self.E.close()

    def build(self, sp, env):
        g = self.E.run(sp, UNTIL_ROUNDS, dict(env, GEMINI_RUNS="0")); self.E.fill(g, lambda s: 0.1)
        g = self.E.run(sp, UNTIL_ROUNDS, dict(env, GEMINI_RUNS="0")); return g, g["assemble"](g["spec"]["pages"]["open"])

    def test_digital_zero_and_timings(self):
        for env in ({}, {"AUDIO_V3": "1"}):
            g, (a, sp) = self.build(spec(), env); g0, (a0, sp0) = self.build(spec(False), env)
            self.assertAlmostEqual(gaps(sp)[1], 5.5, places=3)
            self.assertEqual([gaps(sp)[0], gaps(sp)[2]], [gaps(sp0)[0], gaps(sp0)[2]], "the pauses around it are as they were")
            e = g["with_fx"]("open", {}); (s, d), = e["hold"]; self.assertEqual(d, 5.5); self.assertAlmostEqual(s, sp[1]["e"], places=3)
            z = a[int(sp[1]["e"] * SR) + 1:int(sp[2]["s"] * SR) - 1]; self.assertGreater(len(z), 5.49 * SR); self.assertEqual(float(np.abs(z).max()), 0.0)
            by = 5.5 - gaps(sp0)[1]
            for x, y in zip(sp[2:], sp0[2:]):
                self.assertAlmostEqual(x["s"] - y["s"], by, places=3, msg="every later line moves by exactly the added silence")
                i, j, n = round(x["s"] * SR), round(y["s"] * SR), int(0.9 * SR)
                self.assertTrue(np.array_equal(a[i:i + n], a0[j:j + n]), "and is the same samples at its new time")
            self.assertEqual(g0["with_fx"]("open", {}), {}, "no hold: no key in the timings entry")

    def test_no_request_reads_across_it(self):
        """a speaker whose lines go to Gemini as one request ("run": true) gets a new request after the hold"""
        def reqs(hold):
            p = spec(hold)
            for x in p["pages"]["open"]:
                if "t" in x: x["v"] = "Ana"
            R = self.E.run(p, UNTIL_ROUNDS, {})["RUN_OF"]; return [R[("open", i)][0] for i in (0, 2, 4, 6)]
        a = reqs(True); self.assertEqual(a[0], a[1]); self.assertEqual(a[2], a[3]); self.assertNotEqual(a[1], a[2])
        self.assertEqual(len(set(reqs(False))), 1, "without it, one request as before")

    def test_place_in_the_chapter(self):
        """the chapter file's own seconds: the pages and gaps before it, plus the spot on its page"""
        from tests.test_render_rules import SRC
        code = SRC[SRC.index("ep = []; fx_at = []"):SRC.index('whole = b"".join(ep)')]
        g = {"spec": {"plan": ["open", "s0"]}, "PCM": {"open": b"\0\0" * SR * 10, "s0": b"\0\0" * SR * 20}, "SR": SR, "timings": {"open": {}, "s0": {"hold": [[7.25, 5.5]]}}}
        exec(code, g); self.assertEqual(g["hold_at"], [[10 + 1.2 + 7.25, 5.5]])
        # a story page between decisions ("b10", tools/pages.mjs) is a page like any other: both its holds land, after the outcome's short gap, not a decision's long one
        g = {"spec": {"plan": ["s10", "o10_3", "b10", "end"]}, "PCM": {k: b"\0\0" * SR * 10 for k in ("s10", "o10_3", "b10", "end")}, "SR": SR, "timings": {"b10": {"hold": [[2.5, 3.0], [7.0, 3.0]]}}}
        exec(code, g); at = 10 + 4 + 10 + 1.2; self.assertEqual(g["hold_at"], [[round(at + 2.5, 3), 3.0], [round(at + 7.0, 3), 3.0]]); self.assertEqual(len(b"".join(g["ep"])) // 2, int(SR * (at + 10 + 1.2 + 10 + 1.2)))

    def test_flac_tag(self):
        g = self.E.run(spec(), UNTIL_ROUNDS, {"GEMINI_RUNS": "0"}); d = tempfile.mkdtemp(); f = os.path.join(d, "x.flac"); h = [[61.234, 5.5]]
        g["flac_write"](b"\0\0" * SR, f, [f"{A3.HOLDS_TAG}={json.dumps(h)}"]); self.assertEqual(A3.holds_of(f), h)
        g["flac_write"](b"\0\0" * SR, f); self.assertEqual(A3.holds_of(f), []); self.assertEqual(A3.holds_of("/nonexistent"), [])


class Master(unittest.TestCase):
    def master(self, holds):
        import master_v3 as M
        d = tempfile.mkdtemp(); os.makedirs(os.path.join(d, "audio")); sr = 24000
        for n in ("open", "close"):
            subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "sine=f=440:d=1", "-ac", "1", "-c:a", "libmp3lame", os.path.join(d, "audio", f"sting-{n}.mp3")], check=True)
        t = np.arange(sr * 8) / sr; talk = 0.1 * np.sin(2 * np.pi * 200 * t) * (0.4 + 0.6 * np.sin(2 * np.pi * 0.7 * t) ** 2)
        a = np.concatenate([talk, np.zeros(int(sr * 5.5)), talk, np.zeros(sr * 4), talk])  # a hold at 8 s, then an ordinary 4 s pause at 21.5 s
        src = os.path.join(d, "ch.v3src.flac"); mp3 = os.path.join(d, "ch.mp3"); pcm = (a * 32767).astype("<i2").tobytes()
        tag = ["-metadata", f"{A3.HOLDS_TAG}={json.dumps(holds)}"] if holds else []
        for f, c in ((src, tag + ["-c:a", "flac"]), (mp3, ["-c:a", "libmp3lame"])):
            subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-", *c, f], input=pcm, check=True)
        cwd = os.getcwd(); os.chdir(d)
        try: r = M.master(mp3)
        finally: os.chdir(cwd)
        self.assertTrue(r["ok"]); return M.decode(mp3), M.SR, r["head"]

    def test_true_silence_in_the_finished_mp3(self):
        db = lambda x: 20 * np.log10(np.sqrt(np.mean(np.asarray(x, np.float64) ** 2)) + 1e-12)
        a, sr, head = self.master([[8.0, 5.5]]); cut = lambda s, e: a[int((head + s) * sr):int((head + e) * sr)]
        self.assertLess(db(cut(8.05, 13.45)), -110, "nothing in the hold, room tone included")
        self.assertGreater(db(cut(21.6, 25.4)), -75, "an ordinary pause keeps its room tone")
        on = np.abs(a) > 0.01; i = int((head + 7.5) * sr); w = np.flatnonzero(on[i:int((head + 14) * sr)]) + i
        j = int(np.argmax(np.diff(w))); self.assertAlmostEqual((w[j + 1] - w[j]) / sr, 5.5, delta=0.03, msg="still 5.5 s from speech to speech")
        self.assertAlmostEqual(w[j + 1] / sr, head + 13.5, delta=0.03, msg="and speech after it is where the timings say")
        b, _, h2 = self.master([]); self.assertGreater(db(b[int((h2 + 8.05) * sr):int((h2 + 13.45) * sr)]), -75, "untagged: room tone as before")

    def test_no_holds_same_room(self):
        import master_v3 as M
        x = M.pink(1000, A3.ROOM_DBFS); self.assertIs(M.quiet_holds(x, [], 1.0), x)


if __name__ == "__main__":
    unittest.main()
