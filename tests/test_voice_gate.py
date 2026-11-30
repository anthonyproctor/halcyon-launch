"""Unit tests for tools/voice_gate.py on synthetic lines that carry their own embedding and pitch (no audio, no WavLM, no Gemini).
run: python3 -m unittest tests/test_voice_gate.py"""
import os, sys, tempfile, unittest
import numpy as np

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tools"))
import voice_gate as VG

COURSE = "zz-test-course"  # no entry in gemini_voices.json: every character is judged with the default bars


def unit(*v):
    e = np.array(v + (0.0,) * (8 - len(v)), dtype=np.float32); return e / np.linalg.norm(e)


E1, E2 = unit(1), unit(0, 1)
NEAR1 = [unit(1, 0.05 * k, 0, 0.02 * k) for k in range(1, 6)]  # takes of one voice, a little apart


def line(who, pid, src, emb, f0=None, tone=None, gender=None, i=0):
    return {"who": who, "gender": gender, "pid": pid, "i": i, "src": src, "emb": emb, "f0": f0, "tone": tone}


class VoiceGate(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(); self.addCleanup(self.tmp.cleanup)

    def book(self): return VG.Book(self.tmp.name, COURSE, "audio/v2")

    def test_variant_copies_count_once_and_are_flagged_on_every_page(self):
        # one take of Ivy's line sits on five variant pages (s9, s9_v1, s9_v2, s9_fixed, s10_alt): same cached take, identical bytes
        pages = ["s9", "s9_v1", "s9_v2", "s9_fixed", "s10_alt"]
        L = [line("Ivy", "s1", "First line of hers.", NEAR1[0], 120.0, gender="f"),
             line("Ivy", "s2", "Second line of hers.", NEAR1[1], 130.0, gender="f")]
        far = E2.copy()
        L += [line("Ivy", p, "The line on every variant page.", far.copy(), 210.0, gender="f") for p in pages]
        flagged, summary = VG.judge(L, self.book(), "ch09")
        s = summary["Ivy"]
        self.assertEqual(s["lines"], 3); self.assertEqual(s["line_copies"], 7)
        self.assertEqual(s["f0_median"], 130)  # 210 with every copy counted
        hit = sorted(x["pid"] for x in flagged if x["src"] == "The line on every variant page." and any(w.startswith("voice") for w in x["why"]))
        self.assertEqual(hit, sorted(pages))  # each copy is still judged and flagged on its own page

    def test_distinct_takes_of_the_same_text_are_kept(self):
        L = [line("Ivy", "s1", "Same words.", NEAR1[0]), line("Ivy", "s1_v1", "Same words.", NEAR1[1]),  # a re-roll: another take
             line("Ivy", "s1_v2", "Same words.", NEAR1[1].copy())]                                        # a copy of that re-roll
        _, summary = VG.judge(L, self.book(), "ch01")
        self.assertEqual(summary["Ivy"]["lines"], 2); self.assertEqual(summary["Ivy"]["line_copies"], 3)
        self.assertEqual(len(VG.uniq(L)), 2)

    def test_all_toned_character_gets_a_cross_chapter_book_voice(self):
        B = self.book()
        ch1 = [line("Rook", f"s{k}", f"Toned line {k}.", NEAR1[k], tone="Cold, flat.") for k in range(3)]
        _, summary = VG.judge(ch1, B, "ch01")
        self.assertEqual(summary["Rook"].get("book_voice"), "toned only")
        bv = VG.book_voice(ch1)
        self.assertEqual(list(bv), ["Rook#toned"])
        B.save("ch01", bv)
        B2 = self.book()
        self.assertIn("Rook#toned", B2.d); self.assertNotIn("Rook", B2.d)
        ch2 = [line("Rook", "s1", "Sounds like him.", NEAR1[4], tone="Angry."),
               line("Rook", "s2", "A stranger's voice.", E2, tone="Angry.")]
        flagged, summary = VG.judge(ch2, B2, "ch02")
        self.assertEqual([x["src"] for x in flagged], ["A stranger's voice."])
        self.assertEqual(summary["Rook"].get("book_voice"), "toned only")
        one = [line("Rook", "s1", "A stranger's voice.", E2, tone="Angry.")]  # a single line still has the book voice to compare with
        flagged, _ = VG.judge(one, self.book(), "ch02")
        self.assertEqual(len(flagged), 1); self.assertIsNotNone(flagged[0]["sim"])

    def test_toned_only_chapters_never_move_a_plain_centroid(self):
        B = self.book()
        B.save("ch01", VG.book_voice([line("Ivy", "s1", "Plain line.", E1)]))
        B.save("ch02", VG.book_voice([line("Ivy", "s1", "All toned this chapter.", E2, tone="Grieving.")]))
        B = self.book()
        self.assertIn("Ivy#toned", B.d)
        for toned in (False, True):  # the toned entry counts only for a character with no untoned entry anywhere
            np.testing.assert_allclose(B.centroid("Ivy", "ch03", [], toned=toned), E1, atol=1e-6)
        flagged, summary = VG.judge([line("Ivy", "s1", "Toned in ch3.", E2, tone="Grieving."),
                                     line("Ivy", "s2", "Another toned line.", unit(0, 1, 0.01), tone="Grieving.")], B, "ch03")
        self.assertNotIn("book_voice", summary["Ivy"])  # judged against the ordinary book voice from ch1, not the toned entry
        self.assertEqual(len(flagged), 2)

    def test_book_voice_dedupes_and_keeps_toned_lines_out(self):
        L = [line("Ivy", p, "One take on three pages.", NEAR1[0].copy()) for p in ("s9", "s9_v1", "s9_v2")]
        L += [line("Ivy", "s3", "Another take.", NEAR1[2]), line("Ivy", "s4", "Toned.", E2, tone="Shouting.")]
        bv = VG.book_voice(L)
        self.assertEqual(list(bv), ["Ivy"]); self.assertEqual(len(bv["Ivy"]), 2)
        B = self.book(); B.save("ch01", bv)
        self.assertEqual(self.book().d["Ivy"]["ch01"][1], 2)


if __name__ == "__main__":
    unittest.main()
