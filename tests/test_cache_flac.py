"""Unit tests for the FLAC clip cache (2026-12-05): a cached clip read from FLAC is bit-identical to the WAV, a FLAC-only clip
counts as cached (synth never calls Gemini for it, a pace hint never treats it as missing), and tools/cache_compress.py never
removes a WAV whose FLAC doesn't decode to the same samples. Temp cache only, no Gemini, no real cache touched.
run: python3 -m unittest tests/test_cache_flac.py"""
import io, os, shutil, subprocess, sys, tempfile, unittest, wave
import numpy as np

sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools")); sys.path.insert(0, os.path.join(ROOT, "tests"))
import gemini_tts as G
import cache_compress as CC


def noisy_wav(seconds=0.4, seed=1):
    x = (np.random.default_rng(seed).standard_normal(int(G.SR * seconds)) * 6000).clip(-32768, 32767).astype("<i2")
    b = io.BytesIO(); w = wave.open(b, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(G.SR)
    w.writeframes(x.tobytes()); w.close(); return b.getvalue()


def to_flac(wav, flac):
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", wav, "-c:a", "flac", "-compression_level", "8", flac], check=True)


class FlacCacheTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="flactest-"); self.saved = (G.CACHE, G._TAKES_P, G._request)
        G.CACHE = self.dir; G._TAKES_P = os.path.join(self.dir, "takes.json")
        def no_request(*a, **k): raise AssertionError("Gemini was called for a cached clip")
        G._request = no_request

    def tearDown(self):
        G.CACHE, G._TAKES_P, G._request = self.saved; shutil.rmtree(self.dir, ignore_errors=True)

    def clip(self, text="A line.", voice="Kore", style="", take=0):
        p = G._cache_path(text, voice, style, take); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p + ".wav", "wb").write(noisy_wav()); return p

    def test_flac_reads_bit_identical_to_wav(self):
        p = self.clip(); want = G.read_clip(p)
        self.assertTrue(np.array_equal(want, G._wav_to_float(open(p + ".wav", "rb").read())))
        to_flac(p + ".wav", p + ".flac"); os.remove(p + ".wav")
        got = G.read_clip(p)
        self.assertEqual(got.dtype, np.float32); self.assertTrue(np.array_equal(want, got))

    def test_ffmpeg_fallback_is_bit_identical(self):
        p = self.clip(); want = G.read_clip(p); to_flac(p + ".wav", p + ".flac"); os.remove(p + ".wav")
        real = sys.modules.get("soundfile"); sys.modules["soundfile"] = None  # import soundfile now raises ImportError
        try: got = G.read_clip(p)
        finally:
            if real is None: sys.modules.pop("soundfile", None)
            else: sys.modules["soundfile"] = real
        self.assertTrue(np.array_equal(want, got))

    def test_has_clip_for_flac_only(self):
        p = self.clip(); self.assertEqual(G.clip_file(p), p + ".wav")
        to_flac(p + ".wav", p + ".flac"); self.assertEqual(G.clip_file(p), p + ".wav", "WAV preferred while both exist")
        os.remove(p + ".wav")
        self.assertTrue(G.has_clip(p)); self.assertEqual(G.clip_file(p), p + ".flac")
        self.assertFalse(G.has_clip(G._cache_path("never made", "Kore", "", 0)))

    def test_synth_returns_cached_flac_without_a_request(self):
        p = self.clip("Cached as FLAC."); want = G.read_clip(p); to_flac(p + ".wav", p + ".flac"); os.remove(p + ".wav")
        a, meta = G.synth("Cached as FLAC.", "Kore")
        self.assertTrue(np.array_equal(want, a)); self.assertFalse(os.path.exists(p + ".wav"), "synth never writes a WAV beside it")
        got = G.synth_many([("Cached as FLAC.", "Kore", "")])
        self.assertTrue(np.array_equal(want, got[("Cached as FLAC.", "Kore", "")]))

    def test_compress_in_place(self):
        p = self.clip(); want = G.read_clip(p); open(p + ".json", "w").write("{}")
        self.assertEqual(CC.main(["--all", "--cache", self.dir, "--dry-run"]), 0); self.assertTrue(os.path.exists(p + ".wav"))
        self.assertEqual(CC.main(["--all", "--cache", self.dir]), 0)
        self.assertFalse(os.path.exists(p + ".wav")); self.assertTrue(np.array_equal(want, G.read_clip(p)))

    def test_compress_to_dest_keeps_layout_and_meta(self):
        p = self.clip(); h = os.path.basename(p); open(p + ".json", "w").write('{"take": 0}')
        lst = os.path.join(self.dir, "list.txt"); open(lst, "w").write(h + "\n")
        dest = os.path.join(self.dir, "archive")
        self.assertEqual(CC.main(["--list", lst, "--cache", self.dir, "--dest", dest]), 0)
        self.assertTrue(os.path.exists(os.path.join(dest, h[:2], h + ".flac"))); self.assertTrue(os.path.exists(os.path.join(dest, h[:2], h + ".json")))
        self.assertFalse(os.path.exists(p + ".wav"))

    def test_compress_refuses_to_delete_on_md5_mismatch(self):
        p = self.clip(); real = CC.pcm_md5
        CC.pcm_md5 = lambda f: "flac" if f.endswith(".flac") else real(f)
        try: r, flac, _ = CC.compress_one(p + ".wav")
        finally: CC.pcm_md5 = real
        self.assertEqual(r, "mismatch"); self.assertTrue(os.path.exists(p + ".wav"), "the WAV stays")
        self.assertFalse(os.path.exists(p + ".flac")); self.assertEqual([f for f in os.listdir(os.path.dirname(p)) if "tmp" in f], [])


class RenderSmokeTests(unittest.TestCase):
    """render_pages_gemini.py runs a render on import, so its helpers are exec'd up to the pace rounds (test_render_rules.Env)"""
    def setUp(self):
        import test_render_rules as TR
        self.TR = TR; self.E = TR.Env()

    def tearDown(self): self.E.close()

    def test_flac_take_is_cached_and_never_bumped_as_missing(self):
        TR, E = self.TR, self.E
        g = E.run(TR.LUIS, TR.UNTIL_RUN_JOBS); rk, hk = HintKeys(g)
        for k in range(3): E.cache_take(rk, k)
        E.cache_take(hk, 0); E.cache_take(hk, 1); E.set_take(rk, 3)
        for root, _, fs in os.walk(E.cache):  # every take in the cache now FLAC only
            for f in fs:
                if f.endswith(".wav"): w = os.path.join(root, f); to_flac(w, w[:-4] + ".flac"); os.remove(w)
        g = E.run(TR.LUIS, TR.UNTIL_ROUNDS)
        self.assertNotIn((hk[2], hk[0], hk[1]), E.synthesized, "a FLAC take is cached: nothing re-synthesized")
        self.assertTrue(G.has_clip(g["_take_path"](hk))); self.assertTrue(g["hint_is_old"](rk, hk))
        g["fresh_hint"](rk, hk)
        self.assertEqual(G.current_take(hk[2], hk[0], hk[1]), 2, "bumped past both FLAC takes, onto one with no audio")


def HintKeys(g):
    from test_render_rules import PG
    seg = g["spec"]["pages"]["s9"][1]; rk = g["cast_seg"](seg) + (g["request_text"]("s9", 1, seg),)
    hk = g["cast_seg"](dict(seg, pace_hint=PG.PACE_HINT["fast"])) + (g["say"](g["gem_text"](seg)),)
    return rk, hk


if __name__ == "__main__":
    unittest.main()
