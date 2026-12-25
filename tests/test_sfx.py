"""Story sound effects (tools/sfx.py) in the narration layout: tools/audio_v3.py sfx_gap / pause_s / laid_pause and
render_pages_gemini.assemble(), on a made-up page and a temp cache: no Gemini, no whisper. A pause carrying an effect is laid long
enough for the effect plus a breath each side, the effect's start is recorded for the page, and a page with no effect is laid exactly
as before (with or without AUDIO_V3).
run: .ttsvenv/bin/python -m unittest tests.test_sfx"""
import os, sys, unittest

sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools")); sys.path.insert(0, ROOT)
import audio_v3 as A3
import gemini_tts as G
from tests.test_render_rules import Env, UNTIL_ROUNDS

SR = G.SR
NAMES = ["phone-chime", "phone-buzz", "phone-ring", "engine-start", "radio-squelch", "car-door", "hangar-door", "fuel-drain", "knock-three", "hull-knock", "engine-tick", "engine-stop", "sat-phone-ring", "sea-set", "rotor-pass", "intercom-click", "trip-beep"]


class SfxFiles(unittest.TestCase):
    def test_every_effect_is_short_and_faded(self):
        for n in NAMES:
            a = A3.sfx_audio(n, SR); d = len(a) / SR
            self.assertTrue(0.3 <= d <= 4.0, f"{n}: {d:.2f} s")
            edge = int(0.003 * SR)  # the first and last 3 ms are near silence: faded in and out, no click
            self.assertLess(float(abs(a[:edge]).max()), 0.02, f"{n} starts faded"); self.assertLess(float(abs(a[-edge:]).max()), 0.02, f"{n} ends faded")

    def test_missing_effect_is_an_error(self):
        with self.assertRaises(FileNotFoundError): A3.sfx_len("no-such-effect")


class SfxLayout(unittest.TestCase):
    def test_gap_fits_the_effect(self):
        n = "phone-chime"; need = A3.SFX_PRE_S + A3.sfx_len(n) + A3.SFX_POST_S
        segs = [{"v": "narrator", "t": "One."}, {"pause": 0.5, "sfx": n}, {"v": "narrator", "t": "Two."}]
        self.assertAlmostEqual(A3.laid_pause(segs, 1), need, places=3)
        self.assertAlmostEqual(A3.pause_s(segs, 1, False), need, places=3)
        self.assertAlmostEqual(A3.sfx_at(need, n), A3.SFX_PRE_S, places=3)

    def test_a_longer_pause_stays_and_centers_the_effect(self):
        n = "car-door"; segs = [{"v": "narrator", "t": "One."}, {"pause": 0.5, "scene": True, "sfx": n}, {"v": "narrator", "t": "Two."}]
        g = A3.laid_pause(segs, 1); self.assertEqual(g, A3.SCENE_S)
        at = A3.sfx_at(g, n); self.assertAlmostEqual(g - at - A3.sfx_len(n) - A3.SFX_POST_S, at - A3.SFX_PRE_S, places=2)

    def test_no_effect_no_change(self):
        segs = [{"v": "narrator", "t": "One."}, {"pause": 0.5}, {"v": "narrator", "t": "Two."}]
        self.assertEqual(A3.laid_pause(segs, 1), A3._laid_pause(segs, 1))
        self.assertEqual(A3.pause_s(segs, 1, False), 0.5)
        self.assertIsNone(A3.sfx_params(segs))


def page(fx=True):
    p = [{"v": "narrator", "t": "My phone buzzed."}, dict({"pause": 0.5}, **({"sfx": "phone-buzz"} if fx else {})), {"v": "narrator", "t": "A text from Walt."}]
    return {"track": "full", "num": 1, "title": "t", "plan": ["open"], "pages": {"open": p}}


class SfxAssemble(unittest.TestCase):
    def setUp(self): self.E = Env()
    def tearDown(self): self.E.close()

    def check(self, env):
        g = self.E.run(page(), UNTIL_ROUNDS, dict(env, GEMINI_RUNS="0"))
        audio, spans = g["assemble"](g["spec"]["pages"]["open"])
        (name, at), = g["FX"]["open"]
        self.assertEqual(name, "phone-buzz")
        L = A3.sfx_len(name, SR)
        self.assertAlmostEqual(at - spans[0]["e"], A3.SFX_PRE_S, delta=1.5 / SR * 1000 / 1000 + 0.002)
        self.assertGreaterEqual(spans[1]["s"] - (at + L), A3.SFX_POST_S - 0.002, "a breath after the effect before the next line")
        self.assertEqual(g["with_fx"]("open", {"d": 1, "w": []}), {"d": 1, "w": [], "fx": [["phone-buzz", at]]})
        self.assertNotEqual(g["page_fp"]("open"), self.E.run(page(False), UNTIL_ROUNDS, dict(env, GEMINI_RUNS="0"))["page_fp"]("open"))
        g2 = self.E.run(page(False), UNTIL_ROUNDS, dict(env, GEMINI_RUNS="0")); g2["assemble"](g2["spec"]["pages"]["open"])
        self.assertEqual(g2["FX"]["open"], []); self.assertEqual(g2["with_fx"]("open", {"d": 1, "w": []}), {"d": 1, "w": []}, "no effect: no fx key")

    def test_v3(self): self.check({"AUDIO_V3": "1"})
    def test_legacy(self): self.check({"AUDIO_V3": "0"})


if __name__ == "__main__":
    unittest.main()
