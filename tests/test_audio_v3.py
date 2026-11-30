"""Unit tests for AUDIO_V3 (tools/audio_v3.py and the places that use it), on made-up pages and a temp cache: no Gemini, no
whisper. With AUDIO_V3 unset the renderer builds the same fingerprints and the same page samples as the last commit; with it set,
the turn, paragraph, title and scene silences, the speaker levels and cue offsets, and the narrator stretch are the planned ones,
and the gates read the same plan.
run: python3 -m unittest tests.test_audio_v3"""
import io, json, math, os, subprocess, sys, unittest, wave

import numpy as np

sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools")); sys.path.insert(0, ROOT)
import audio_v3 as A3
import gemini_tts as G
import pace_gate as PG
from tests.test_render_rules import Env, UNTIL_ROUNDS, RPG

SR = G.SR


def tone_wav(seconds, amp, f=180.0):
    t = np.arange(int(SR * seconds)) / SR; a = amp * np.sin(2 * np.pi * f * t)
    b = io.BytesIO(); w = wave.open(b, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((a * 32767).astype("<i2").tobytes()); w.close(); return b.getvalue()


def page():
    return {"track": "full", "num": 1, "title": "t", "plan": ["open"], "pages": {"open": [
        {"v": "narrator", "t": "Chapter one. Twenty Six Months."}, {"pause": 0.8},
        {"v": "narrator", "t": "The tablet on the table chimed."}, {"v": "Sam", "t": "Okay, I hear you, I am coming."},
        {"v": "narrator", "t": "He got up."}, {"pause": 0.5},
        {"v": "Sam", "t": "Not now, please, not this morning.", "tone": "Quiet, tired."}, {"pause": 0.3},
        {"v": "Sam", "t": "Get out of the house right now!", "tone": "Shouting, angry."}, {"pause": 1.2, "scene": True},
        {"v": "narrator", "t": "The yard was still dark outside."}]}}


class Cache(Env):
    """Env, with each request's take a tone at a level of our choosing"""
    def fill(self, g, amp_of):
        for pid, segs in g["spec"]["pages"].items():
            for i, seg in enumerate(segs):
                if "t" not in seg: continue
                v, st, t = g["cast_seg"](seg) + (g["request_text"](pid, i, seg),)
                p = G._cache_path(t, v, st, G.current_take(t, v, st)); os.makedirs(os.path.dirname(p), exist_ok=True)
                open(p + ".wav", "wb").write(tone_wav(1.0, amp_of(seg)))


def gaps(spans):
    return [round(b["s"] - a["e"], 3) for a, b in zip(spans, spans[1:])]


class ToneMap(unittest.TestCase):
    def test_soft_and_loud_words(self):
        self.assertEqual(A3.tone_db("Quiet, tired."), -3.0)
        self.assertEqual(A3.tone_db("Whispered."), -4.0)
        self.assertEqual(A3.tone_db("Shouting."), 3.0)
        self.assertEqual(A3.tone_db("Angry, clipped."), 2.0)
        self.assertEqual(A3.tone_db("Quiet, hard."), -1.0)
        self.assertEqual(A3.tone_db("Dry, wary."), 0.0)
        self.assertEqual(A3.tone_db(None), 0.0)

    def test_negation_half_and_control(self):
        self.assertEqual(A3.tone_db("Not quiet anymore."), 0.0)
        self.assertEqual(A3.tone_db("Half a whisper."), -2.0)
        self.assertEqual(A3.tone_db("Angry, controlled."), 1.0)
        self.assertEqual(A3.tone_db("Low, steady."), 0.0, "low is pitch as often as volume: not mapped")


class Layout(unittest.TestCase):
    def test_pauses(self):
        segs = page()["pages"]["open"]
        self.assertEqual(A3.laid_pause(segs, 1), A3.TITLE_S)
        self.assertEqual(A3.laid_pause(segs, 5), A3.PARA_S)
        self.assertEqual(A3.laid_pause(segs, 7), A3.LIST_S)
        self.assertEqual(A3.laid_pause(segs, 9), A3.SCENE_S)
        self.assertEqual(A3.laid_pause([{"v": "narrator", "t": "x"}, {"pause": 1.4}], 1), 1.4, "structure beats stay")
        self.assertGreater(A3.PARA_S, A3.LIST_S)

    def test_levels(self):
        T = A3.TARGET_LUFS
        self.assertEqual(A3.voice_gains({"a": [T - 6, T, T + 6]}), {"a": 0.0})
        self.assertEqual(A3.voice_gains({"a": [T - 6.1]}), {"a": 6.0}, "rounded to GAIN_STEP_DB")
        self.assertEqual(A3.voice_gains({"a": [T - 6.3]}), {"a": 6.5})
        tone = lambda amp, s=1.0: (amp * np.sin(np.arange(int(SR * s)) / SR * 2 * np.pi * 1000)).astype(np.float32)
        L = A3.speech_lufs(tone(0.1), SR)
        self.assertAlmostEqual(L, 20 * math.log10(0.1 / math.sqrt(2)) - 0.691 + 4.0 / 3.25, delta=0.1, msg="K-weighted: the shelf gives 1.2 dB at 1 kHz")
        self.assertIsNone(A3.speech_lufs(np.zeros(SR, np.float32), SR))
        # cap: a clip 8 dB under its speaker lands CLIP_CAP_DB under; 2 dB under is left alone; the cue still moves it
        g = 3.0; quiet = tone(10 ** ((T - g - 8 - L) / 20) * 0.1)
        self.assertAlmostEqual(A3.speech_lufs(quiet, SR) + A3.clip_gain_db(quiet, g, None, SR), T - A3.CLIP_CAP_DB, delta=0.05)
        near = tone(10 ** ((T - g - 2 - L) / 20) * 0.1)
        self.assertAlmostEqual(A3.clip_gain_db(near, g, None, SR), g, places=6)
        self.assertAlmostEqual(A3.speech_lufs(quiet, SR) + A3.clip_gain_db(quiet, g, "Whispered.", SR), T - 4.0 - A3.CLIP_CAP_DB, delta=0.05)
        loud = tone(10 ** ((T - g + 9 - L) / 20) * 0.1)
        self.assertAlmostEqual(A3.speech_lufs(loud, SR) + A3.clip_gain_db(loud, g, "Shouting.", SR), T + 3.0 + A3.CLIP_CAP_DB, delta=0.05)

    def test_short_clip_measured_over_speech(self):
        """a 0.5 s tag with its edge silence and a 3 s line read at the same level measure the same"""
        tone = lambda s: (0.1 * np.sin(np.arange(int(SR * s)) / SR * 2 * np.pi * 300)).astype(np.float32)
        z = lambda s: np.zeros(int(SR * s), np.float32)
        tag = np.concatenate([z(0.04), tone(0.5), z(0.25), tone(0.1), z(0.04)])
        self.assertAlmostEqual(A3.speech_lufs(tag, SR), A3.speech_lufs(tone(3.0), SR), delta=0.3)

    def test_hold_gains(self):
        self.assertEqual(A3.hold_gains({"a": 2.5, "b": 1.0, "c": 0.0}, {"a": 2.0, "b": 2.0}), {"a": 2.0, "b": 1.0, "c": 0.0})
        self.assertEqual(A3.hold_gains({"a": 2.5}, None), {"a": 2.5})

    def test_snap_cut(self):
        """two lines of a run 40 ms apart, the aligner's word edges 50 ms late: the cut lands in the silence, not in the next word"""
        z = lambda s: np.zeros(int(SR * s), np.float32)
        w = lambda s: (0.2 * np.sin(np.arange(int(SR * s)) / SR * 2 * np.pi * 220)).astype(np.float32)
        a = np.concatenate([w(1.0), z(0.04), w(0.3), z(0.4)])  # line 1 ends 1.00, line 2 starts 1.04
        k = A3.snap_cut(a, SR, 0.7, 1.05, 1.09, 1.30)          # midpoint 1.07 is inside line 2
        self.assertTrue(1.0 * SR <= k <= 1.04 * SR, k / SR)
        c = np.concatenate([w(0.95), z(0.02), w(0.3), z(0.2)])  # Hearth ch1 Wes: a 20 ms gap, the last word aligned late (start 0.96)
        k = A3.snap_cut(c, SR, 0.96, 1.06, 1.10, 1.20)
        self.assertTrue(0.95 * SR <= k <= 0.97 * SR, f"in the 20 ms gap: {k / SR}")
        b = np.concatenate([w(1.0), z(0.3), 0.01 * w(0.3), z(0.05), w(0.3)])  # a breath (-40 dB) before line 2
        k = A3.snap_cut(b, SR, 0.7, 1.0, 1.65, 1.9)
        self.assertTrue(1.0 * SR <= k <= 1.3 * SR, f"in the silence, not the breath: {k / SR}")

    def test_edge_fade(self):
        a = np.full(SR, 0.5, np.float32); b = A3.edge_fade(a, SR)
        self.assertEqual(b[0], 0.0); self.assertLess(abs(b[-1]), 0.5 / (SR * A3.FADE_S) + 1e-6)
        self.assertTrue(np.array_equal(b[int(SR * 0.1):-int(SR * 0.1)], a[int(SR * 0.1):-int(SR * 0.1)]))

    def test_stretch(self):
        a = np.sin(np.arange(SR) / SR * 2 * np.pi * 200).astype(np.float32) * 0.3
        b = A3.stretch(a, SR, A3.NARRATOR_TEMPO)
        self.assertAlmostEqual(len(b) / len(a), 1 / A3.NARRATOR_TEMPO, delta=0.01)
        self.assertTrue(np.array_equal(b, A3.stretch(a, SR, A3.NARRATOR_TEMPO)), "deterministic")

    def test_stretch_keeps_the_tail(self):
        """atempo alone drops about 20 ms at the end of its input; stretch() keeps the clip's whole tail and length"""
        for secs in (0.5, 1.0, 2.2):
            tone = np.sin(np.arange(int(SR * secs)) / SR * 2 * np.pi * 180).astype(np.float32) * 0.3
            a = np.concatenate([tone, np.zeros(int(SR * 0.04), np.float32)])
            b = A3.stretch(a, SR, A3.NARRATOR_TEMPO); on = np.where(np.abs(b) > 1e-3)[0]
            self.assertEqual(len(b), int(round(len(a) / A3.NARRATOR_TEMPO)))
            self.assertAlmostEqual((on[-1] - on[0]) / SR, secs / A3.NARRATOR_TEMPO, delta=0.006, msg="the speech is all there")
            self.assertAlmostEqual((len(b) - on[-1]) / SR, 0.04 / A3.NARRATOR_TEMPO, delta=0.006, msg="and so is its tail pad")

    def test_tempo_per_book(self):
        self.assertEqual(A3.tempo_for("pilot"), {"narrator": A3.PILOT_NARRATOR_TEMPO}); self.assertEqual(A3.tempo_for("asep"), {"narrator": A3.NARRATOR_TEMPO})
        self.assertEqual(A3.tempo_for("not-a-book"), {}, "a book not listed is not stretched")

    def test_on(self):
        self.assertFalse(A3.on({})); self.assertFalse(A3.on({"AUDIO_V3": "0"})); self.assertTrue(A3.on({"AUDIO_V3": "1"}))


def talk():
    """a page with every kind of turn the context rule knows"""
    return [{"v": "narrator", "t": "Abby turned in her seat."}, {"v": "Abby", "t": "You read the book."},            # 1 into_dialogue
            {"v": "narrator", "t": "she said."}, {"v": "Abby", "t": "Most people read the bold parts and nothing else."},  # 2, 3 tag
            {"pause": 0.4}, {"v": "Jordan", "t": "I read the whole thing, cover to cover, twice."},                # 4 reply (a paragraph)
            {"v": "Abby", "t": "Why?"}, {"v": "Jordan", "t": "Because Danny did."},                                     # 6 reply, 7 question
            {"v": "Abby", "t": "Good!"}, {"v": "narrator", "t": "The nose swung into the turn and held there."},     # 9 exclaim
            {"v": "Jordan", "t": "Like that?"}, {"v": "Abby", "t": "Like that."},                                     # 10 into, 11 question
            {"v": "Abby", "t": "Again."}, {"pause": 0.4}, {"v": "narrator", "t": "She did it again, slower."},         # 13 out_of (paragraph)
            {"pause": 1.4}, {"v": "Abby", "t": "Teaching take."}]                                                   # 15 a beat stays


class ContextTurns(unittest.TestCase):
    def test_off_by_default(self):
        segs = talk()
        self.assertFalse(A3.turns_context({})); self.assertFalse(A3.turns_context({"AUDIO_V3_TURNS": "fixed"}))
        self.assertTrue(A3.turns_context({"AUDIO_V3_TURNS": "context"}))
        self.assertFalse(A3.TURNS_CONTEXT, "the test run has no AUDIO_V3_TURNS")
        for i, s in enumerate(segs):
            if "t" in s: self.assertEqual(A3.turn_s(segs, i), A3.TURN_S)
            else: self.assertEqual(A3.laid_pause(segs, i), A3.laid_pause(segs, i, context=False))
        self.assertEqual(A3.min_turn_s(), A3.TURN_S)
        self.assertNotIn("turns", A3.params("pilot"), "fingerprints don't change while the flag is unset")

    def test_kinds(self):
        k = lambda v, t: A3.seg_kind({"v": v, "t": t})
        for t in ["she said.", "Amara said.", "Colleen said, finishing the pie.", "he said. ", "Jordan says,", "On the layout he says,", "Wes said."]:
            self.assertEqual(k("narrator", t), "tag", t)
        for t in ["She points.", "Abby nodded.", "Then:", "Jordan books one in Englewood for the following Thursday."]:
            self.assertEqual(k("narrator", t), "narr", t)
        self.assertEqual(k("Abby", "she said."), "dlg")

    def test_contexts(self):
        segs = talk(); c = lambda i, j: A3.turn_context(segs[i], segs[j])
        self.assertEqual(c(0, 1), "into_dialogue"); self.assertEqual(c(1, 2), "tag"); self.assertEqual(c(2, 3), "tag")
        self.assertEqual(c(3, 5), "reply"); self.assertEqual(c(6, 7), "question"); self.assertEqual(c(7, 8), "quick")
        self.assertEqual(c(8, 9), "exclaim"); self.assertEqual(c(12, 14), "out_of_dialogue")
        self.assertIsNone(A3.turn_context({"v": "narrator", "t": "a"}, {"v": "narrator", "t": "b"}))

    def test_laid_silences(self):
        segs = talk(); want = lambda k: round(A3.TURN_CTX_S[k] - A3.EDGE_S, 3)
        self.assertEqual(A3.turn_s(segs, 1, context=True), want("into_dialogue"))
        self.assertEqual(A3.turn_s(segs, 2, context=True), want("tag"))
        self.assertEqual(A3.turn_s(segs, 7, context=True), want("question"))
        self.assertEqual(A3.turn_s(segs, 9, context=True), want("exclaim"))
        self.assertEqual(A3.laid_pause(segs, 4, context=True), want("reply"), "a paragraph pause between speakers is a turn")
        self.assertEqual(A3.laid_pause(segs, 4, context=False), A3.PARA_S)
        self.assertEqual(A3.laid_pause(segs, 13, context=True), want("out_of_dialogue"))
        self.assertEqual(A3.laid_pause(segs, 15, context=True), 1.4, "structure beats stay")
        n = [{"v": "narrator", "t": "One."}, {"pause": 0.4}, {"v": "narrator", "t": "Two."}]
        self.assertEqual(A3.laid_pause(n, 1, context=True), A3.PARA_S, "narration paragraphs keep PARA_S")
        sc = [{"v": "narrator", "t": "One."}, {"pause": 0.4, "scene": True}, {"v": "Abby", "t": "Two."}]
        self.assertEqual(A3.laid_pause(sc, 1, context=True), A3.SCENE_S)
        self.assertLess(A3.min_turn_s(context=True), A3.TURN_S)
        for v in A3.TURN_CTX_S.values(): self.assertGreaterEqual(v - A3.EDGE_S, 0.1)

    def test_gates_follow_the_flag(self):
        import narration_lines as N
        segs = talk(); mk = lambda: [{"i": i} for i, s in enumerate(segs) if "t" in s]
        a, b, c = mk(), mk(), mk()
        try:  # the render's params decide, not this shell's AUDIO_V3_TURNS
            A3.TURNS_CONTEXT = True; N.planned_gaps("pilot", segs, a, v3=dict(A3.params("pilot"), turns=None))
            self.assertIn("turns", A3.params("pilot"))
        finally: A3.TURNS_CONTEXT = False
        N.planned_gaps("pilot", segs, b, v3={"turns": "context"}); N.planned_gaps("pilot", segs, c, v3=True)
        by = lambda L: {x["i"]: x["planned_gap"] for x in L}
        self.assertAlmostEqual(by(a)[2], A3.TURN_S); self.assertAlmostEqual(by(b)[2], 0.34); self.assertAlmostEqual(by(c)[2], A3.TURN_S)
        self.assertAlmostEqual(by(a)[5], A3.PARA_S); self.assertAlmostEqual(by(b)[5], 0.4)
        import flow_gate as F
        self.assertAlmostEqual(F.turn_min({"turns": "context"}), F.GAP_TURN_MIN_S + A3.min_turn_s(True) - A3.TURN_OLD_S)
        self.assertAlmostEqual(F.turn_min({"v": 2}), F.GAP_TURN_MIN_S + A3.TURN_S - A3.TURN_OLD_S)

    def test_rendered_v3_reads_the_report(self):
        import tempfile
        d = tempfile.mkdtemp(); os.makedirs(os.path.join(d, "reports"))
        json.dump({"audio_v3": {"v": 2, "turns": "context"}}, open(os.path.join(d, "reports", "pilot-audio-f1s.json"), "w"))
        keep = os.environ.get("AUDIO_V3")
        try:
            os.environ.pop("AUDIO_V3", None)
            self.assertEqual(A3.rendered_v3("pilot", "f1s", d), {"v": 2, "turns": "context"}); self.assertIsNone(A3.rendered_v3("pilot", "f2s", d))
            os.environ["AUDIO_V3"] = "1"
            self.assertEqual(A3.rendered_v3("pilot", "f1s", d)["turns"], "context", "the report wins over this checkout's params")
            self.assertEqual(A3.rendered_v3("pilot", "f2s", d), A3.params("pilot"), "no report: this checkout's params")
            os.environ["AUDIO_V3"] = "0"; self.assertIsNone(A3.rendered_v3("pilot", "f1s", d))
        finally:
            os.environ.pop("AUDIO_V3", None)
            if keep is not None: os.environ["AUDIO_V3"] = keep


class Renderer(unittest.TestCase):
    def setUp(self): self.E = Cache(); A3.TEMPO_BY_COURSE["lsat"] = {"narrator": A3.NARRATOR_TEMPO}  # the test book stretches its narrator
    def tearDown(self): self.E.close(); A3.TEMPO_BY_COURSE.pop("lsat", None)

    def build(self, src, env=None):
        g = self.E.run(page(), src, dict(env or {}, GEMINI_RUNS="0")); return g, g["assemble"](g["spec"]["pages"]["open"])

    def test_unset_matches_the_last_commit(self):
        try: head = subprocess.run(["git", "show", "HEAD:tools/render_pages_gemini.py"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
        except Exception: self.skipTest("no git")
        cut = lambda s: s[:s.index("\nfor rnd in range(ROUNDS):")]
        g0 = self.E.run(page(), cut(head), {"GEMINI_RUNS": "0"}); self.E.fill(g0, lambda s: 0.05 if s["v"] == "narrator" else 0.2)
        g0 = self.E.run(page(), cut(head), {"GEMINI_RUNS": "0"}); a0, sp0 = g0["assemble"](g0["spec"]["pages"]["open"])
        g1, (a1, sp1) = self.build(UNTIL_ROUNDS)
        self.assertEqual(g0["page_fp"]("open"), g1["page_fp"]("open"))
        self.assertEqual(g0["q16"](a0), g1["q16"](a1)); self.assertEqual(sp0, sp1)

    def test_audio_v3_zero_is_unset(self):
        """AUDIO_V3=0 and AUDIO_V3= are off: the same fingerprint and samples as unset"""
        g0, _ = self.build(UNTIL_ROUNDS); self.E.fill(g0, lambda s: 0.1)
        g0, (a0, _) = self.build(UNTIL_ROUNDS)
        for v in ("0", ""):
            g1, (a1, _) = self.build(UNTIL_ROUNDS, {"AUDIO_V3": v})
            self.assertEqual(g1["page_fp"]("open"), g0["page_fp"]("open"), repr(v)); self.assertEqual(g1["q16"](a1), g0["q16"](a0))

    def test_v3_gains_held(self):
        """a speaker gain within GAIN_HOLD_DB of the last render's report stays, so its pages keep their fingerprints"""
        g, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); self.E.fill(g, lambda s: 0.1)
        g, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); db = dict(g["VOICE_DB"])
        os.makedirs(os.path.join(self.E.cache, "reports"), exist_ok=True)
        rp = os.path.join(self.E.cache, "reports", f"lsat-audio-{g['key']}.json")
        json.dump({"audio_v3": {"level": A3.LEVEL, "voice_db": {w: x + 0.5 for w, x in db.items()}}}, open(rp, "w"))
        g2, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"})
        self.assertEqual(g2["VOICE_DB"], {w: x + 0.5 for w, x in db.items()})
        json.dump({"audio_v3": {"level": A3.LEVEL, "voice_db": {w: x + 1.0 for w, x in db.items()}}}, open(rp, "w"))
        g3, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); self.assertEqual(g3["VOICE_DB"], db, "a real move is taken")
        json.dump({"audio_v3": {"voice_db": {w: x + 0.5 for w, x in db.items()}}}, open(rp, "w"))
        g4, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); self.assertEqual(g4["VOICE_DB"], db, "v1 (RMS) gains are not held")

    def test_v3_silences(self):
        g, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); self.E.fill(g, lambda s: 0.1)
        g, (a, sp) = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"})
        gp = gaps(sp)  # clips are tones with no edge silence, so each gap is exactly what was laid
        self.assertAlmostEqual(gp[0], A3.TITLE_S, places=2)
        self.assertAlmostEqual(gp[1], A3.TURN_S, places=2)
        self.assertAlmostEqual(gp[3], A3.PARA_S, places=2)
        self.assertAlmostEqual(gp[4], A3.LIST_S, places=2)
        self.assertAlmostEqual(gp[5], A3.SCENE_S, places=2)
        g0, (a0, sp0) = self.build(UNTIL_ROUNDS)
        self.assertAlmostEqual(gaps(sp0)[1], 0.18, places=2); self.assertAlmostEqual(gaps(sp0)[0], 0.8, places=2)
        self.assertNotEqual(g["page_fp"]("open"), g0["page_fp"]("open"))

    def test_v3_context_turns(self):
        g, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); self.E.fill(g, lambda s: 0.1)
        g0, (a0, sp0) = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"})
        try:
            A3.TURNS_CONTEXT = True
            g1, (a1, sp1) = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1", "AUDIO_V3_TURNS": "context"})
            fp1 = g1["page_fp"]("open")
        finally: A3.TURNS_CONTEXT = False
        self.assertAlmostEqual(gaps(sp0)[1], A3.TURN_S, places=2)
        self.assertAlmostEqual(gaps(sp1)[1], A3.TURN_CTX_S["into_dialogue"] - A3.EDGE_S, places=2, msg="narration into Sam's line")
        self.assertAlmostEqual(gaps(sp1)[2], A3.TURN_CTX_S["out_of_dialogue"] - A3.EDGE_S, places=2, msg="Sam back to narration")
        self.assertEqual(gaps(sp1)[0], gaps(sp0)[0], "the title beat is not a turn"); self.assertEqual(gaps(sp1)[5], gaps(sp0)[5], "nor a scene")
        self.assertNotEqual(fp1, g0["page_fp"]("open"), "the flag is in the page fingerprint")

    def test_v3_levels_and_stretch(self):
        g, _ = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"}); self.E.fill(g, lambda s: 0.05 if s["v"] == "narrator" else 0.2)
        g, (a, sp) = self.build(UNTIL_ROUNDS, {"AUDIO_V3": "1"})
        lvl = lambda s: A3.speech_lufs(a[int(s["s"] * SR):int(s["e"] * SR)], SR)
        target = A3.TARGET_LUFS
        plain = [s for s in sp if not s["tone"]]
        for s in plain: self.assertAlmostEqual(lvl(s), target, delta=0.3, msg=s["v"])
        quiet, shout = sp[4], sp[5]
        self.assertAlmostEqual(lvl(quiet) - target, -3.0, delta=0.3); self.assertAlmostEqual(lvl(shout) - target, 3.0, delta=0.3)
        self.assertAlmostEqual(sp[0]["e"] - sp[0]["s"], 1 / A3.NARRATOR_TEMPO, delta=0.01, msg="the narrator is stretched")
        self.assertAlmostEqual(sp[2]["e"] - sp[2]["s"], 1.0, delta=0.01, msg="Sam is not")
        self.assertEqual(PG.TEMPO, {"narrator": A3.NARRATOR_TEMPO})
        self.build(UNTIL_ROUNDS); self.assertEqual(PG.TEMPO, {}, "unset again: the pace gate judges every line as heard")


class Gates(unittest.TestCase):
    def test_planned_gaps(self):
        import narration_lines as N
        segs = page()["pages"]["open"]
        mk = lambda: [{"i": i} for i, s in enumerate(segs) if "t" in s]
        old, new = mk(), mk()
        N.planned_gaps("pmp", segs, old); N.planned_gaps("pmp", segs, new, v3=True)
        by = lambda L: {x["i"]: x for x in L}
        self.assertAlmostEqual(by(old)[2]["planned_gap"], 0.8); self.assertAlmostEqual(by(new)[2]["planned_gap"], A3.TITLE_S)
        self.assertAlmostEqual(by(old)[3]["planned_gap"], 0.18); self.assertAlmostEqual(by(new)[3]["planned_gap"], A3.TURN_S)
        self.assertEqual(by(new)[8]["planned_db"], 3.0); self.assertNotIn("planned_db", by(old)[8])

    def test_flow_gate(self):
        import flow_gate as F
        L = lambda who, lufs, gap, db=0.0: {"who": who, "dup": False, "lufs": lufs, "dur": 2.0, "gap_before": gap, "planned_gap": 0.45,
                                            "turn": True, "after_pause": False, "planned_db": db, "text": "x", "f0_med": None}
        planned = [L("narrator", -24.0, None), L("Sam", -19.0, 0.5, 3.0)]
        self.assertEqual([f[0] for f in F.check_page("open", planned, v3=True)], [], "a 5 dB step, 3 dB of it planned")
        self.assertEqual([f[0] for f in F.check_page("open", planned, v3=False)], ["LOUD_JUMP"])
        crowded = [L("narrator", -21.0, None), L("Sam", -21.0, 0.3)]
        self.assertEqual([f[0] for f in F.check_page("open", crowded, v3=True)], ["GAP_SHORT"], "0.3 s at a turn is crowded under v3")
        self.assertEqual([f[0] for f in F.check_page("open", crowded, v3=False)], [])

    def test_pace_tempo(self):
        line = lambda: [{"who": "narrator", "start": 0.0, "end": 1.0, "spoken": 3, "syl": 4}]
        try:
            PG.TEMPO.clear(); a = PG.finish(line())[0]
            PG.TEMPO.update({"narrator": A3.NARRATOR_TEMPO}); b = PG.finish(line())[0]
        finally: PG.TEMPO.clear()
        self.assertAlmostEqual(b["dur"], a["dur"] * A3.NARRATOR_TEMPO, places=3); self.assertEqual(b["dur_heard"], a["dur"])


class Master(unittest.TestCase):
    def test_layout_tag_round_trip(self):
        import tempfile
        d = tempfile.mkdtemp(); f = os.path.join(d, "x.mp3")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "1", "-c:a", "libmp3lame", "-b:a", "192k",
                        "-id3v2_version", "3", "-metadata", A3.LAYOUT_TAG + '={"v":3,"head":8.3,"tail":9.1}', f], check=True)
        self.assertEqual(A3.layout_of(f), {"v": 3, "head": 8.3, "tail": 9.1})
        g = os.path.join(d, "y.mp3")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "1", "-c:a", "libmp3lame", g], check=True)
        self.assertIsNone(A3.layout_of(g))

    def test_master_end_to_end(self):
        """loudness, true peak, the layout tag, and peaks over full scale reach the limiter unclipped"""
        import tempfile, master_v3 as M
        d = tempfile.mkdtemp(); os.makedirs(os.path.join(d, "audio"))
        for n in ("open", "close"):
            subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "sine=f=440:d=1", "-ac", "1", "-c:a", "libmp3lame", os.path.join(d, "audio", f"sting-{n}.mp3")], check=True)
        sr = M.SR; t = np.arange(sr * 20) / sr
        speech = (0.05 * np.sin(2 * np.pi * 200 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t) ** 2)).astype(np.float32)
        speech[sr * 5:sr * 5 + 2400] = 0.95 * np.sin(2 * np.pi * 300 * t[:2400])  # a shout near full scale: over 1 after the master's gain
        src = os.path.join(d, "ch.v3src.flac"); mp3 = os.path.join(d, "ch.mp3")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-c:a", "flac", src], input=speech.tobytes(), check=True)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", mp3], input=speech.tobytes(), check=True)
        seen = []; orig = M.write_f32
        def spy(a, path): seen.append(float(np.abs(a).max())); orig(a, path); seen.append(float(np.abs(M.decode(path)).max()))
        cwd = os.getcwd(); os.chdir(d); M.write_f32 = spy
        try: r = M.master(mp3)
        finally: os.chdir(cwd); M.write_f32 = orig
        self.assertTrue(r["ok"]); self.assertAlmostEqual(r["I"], A3.LUFS, delta=0.3); self.assertLessEqual(r["TP"], A3.TP_DBTP)
        self.assertGreater(max(seen), 1.0, "the gain pushed the shout over full scale")
        self.assertAlmostEqual(seen[3], seen[2], places=4, msg="and the limiter's input file kept it, unclipped")
        lay = A3.layout_of(mp3); self.assertEqual(lay["v"], 3); self.assertGreater(lay["head"], A3.HEAD_S + A3.STING_GAP_S)
        self.assertFalse(os.path.exists(src), "the lossless source is removed after a good master")

    def test_master_outside_target_fails(self):
        """a master that can't reach the target leaves the file alone and exits nonzero"""
        import tempfile, master_v3 as M
        d = tempfile.mkdtemp(); mp3 = os.path.join(d, "x.mp3")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "sine=f=200:d=2", "-ac", "1", "-c:a", "libmp3lame", mp3], check=True)
        before = open(mp3, "rb").read(); keep = M.measure
        M.measure = lambda p: (A3.LUFS - 5.0, 3.0, -10.0)  # never on target
        os.makedirs(os.path.join(d, "audio"))
        for n in ("open", "close"):
            subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "sine=f=440:d=0.5", "-ac", "1", "-c:a", "libmp3lame", os.path.join(d, "audio", f"sting-{n}.mp3")], check=True)
        cwd = os.getcwd(); os.chdir(d)
        try: r = M.master(mp3)
        finally: os.chdir(cwd); M.measure = keep
        self.assertFalse(r["ok"]); self.assertEqual(open(mp3, "rb").read(), before)
        p = subprocess.run([sys.executable, os.path.join(ROOT, "tools", "master_v3.py"), "/nonexistent/x.mp3"], capture_output=True)
        self.assertNotEqual(p.returncode, 0)
        for sh in ("narrate_course.sh", "narrate_pilot.sh"):
            self.assertRegex(open(os.path.join(ROOT, "tools", sh)).read(), r"add_stings\.sh \$f \|\| \{[^}]*exit 1", sh)

    def test_pink_room_tone(self):
        import master_v3 as M
        m = M.PINK_BLOCK; x = M.pink(2 * m + 1000, A3.ROOM_DBFS)
        self.assertAlmostEqual(20 * math.log10(np.sqrt(np.mean(x[:m] ** 2))), A3.ROOM_DBFS, delta=0.1)
        self.assertTrue(np.array_equal(x, M.pink(2 * m + 1000, A3.ROOM_DBFS)), "deterministic")
        self.assertTrue(np.array_equal(x[m:2 * m], x[:m]), "tiled block")
        self.assertLess(abs(float(x[m] - x[m - 1])), 6 * float(np.abs(np.diff(x[:m])).std()), "and the join is like any other sample step")
        import time; t = time.time(); M.pink(44100 * 3600, A3.ROOM_DBFS); self.assertLess(time.time() - t, 5, "an hour of room tone is fast")


if __name__ == "__main__":
    unittest.main()
