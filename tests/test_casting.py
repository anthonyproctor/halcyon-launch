"""tools/casting.py: a first-person book's narrator in its hero's voice ("as" on the narrator entry, 2026-12-03).
run: python3 -m unittest tests/test_casting.py   (no audio, no Gemini)"""
import json, os, sys, unittest
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import casting as C

V = {"default": {"narrator": {"voice": "Sulafat"}, "woman": {"voice": "Callirrhoe"}},
     "courses": {"b": {"narrator": {"as": "Jo", "as_chapters": [1], "voice": "Gacrux", "style": "Old.", "gender": "f", "f0_low": 105, "sim_min": 0.9},
                       "Jo": {"voice": "Despina", "style": "Steady.", "gender": "f", "run": True, "sim_min": 0.92}},
                 "c": {"narrator": {"voice": "Kore", "style": "Warm."}}}}


class Casting(unittest.TestCase):
    def test_alias_takes_the_heros_identity_and_keeps_the_narrators_own_bars(self):
        e = C.resolve(V, "b", "narrator", 1)
        self.assertEqual((e["voice"], e["style"], e["gender"]), ("Despina", "Steady.", "f"))
        self.assertNotIn("f0_low", e)           # the old voice's pitch floor goes with it
        self.assertNotIn("run", e)              # narration is never one run
        self.assertEqual(e["sim_min"], 0.9)     # the narrator's gate bar stays
        self.assertNotIn("as", e)

    def test_other_chapters_and_books_read_as_before(self):
        self.assertEqual(C.resolve(V, "b", "narrator", 2), V["courses"]["b"]["narrator"])
        self.assertEqual(C.resolve(V, "c", "narrator", 1), V["courses"]["c"]["narrator"])
        self.assertEqual(C.resolve(V, "b", "Jo", 1), V["courses"]["b"]["Jo"])
        self.assertEqual(C.resolve(V, "x", "narrator", 1), V["default"]["narrator"])

    def test_gate_name_keeps_the_aliased_narrator_apart(self):
        self.assertEqual(C.gate_who(V, "b", "narrator", 1), "narrator>Jo")
        self.assertEqual(C.gate_who(V, "b", "narrator", 2), "narrator")
        self.assertEqual(C.gate_who(V, "b", "Jo", 1), "Jo")
        self.assertEqual(C.resolve(V, "b", "narrator>Jo")["voice"], "Despina")

    def test_as_style_sets_the_narration_style_only(self):
        W = json.loads(json.dumps(V)); W["courses"]["b"]["narrator"]["as_style"] = "Unhurried."
        e = C.resolve(W, "b", "narrator", 1)
        self.assertEqual((e["voice"], e["style"]), ("Despina", "Unhurried."))
        self.assertNotIn("as_style", e)
        self.assertEqual(C.resolve(W, "b", "Jo", 1)["style"], "Steady.")      # her own lines keep her style
        self.assertEqual(C.resolve(W, "b", "narrator", 2)["style"], "Old.")   # third person chapters as before

    def test_alias_to_an_uncast_name_fails(self):
        bad = {"default": {}, "courses": {"b": {"narrator": {"as": "Nobody", "voice": "Kore"}}}}
        with self.assertRaises(SystemExit): C.resolve(bad, "b", "narrator", 1)

    def test_the_real_casting_file(self):
        R = json.load(open(os.path.join(ROOT, "tools", "gemini_voices.json")))
        for course in R["courses"]:
            n = R["courses"][course].get("narrator") or {}
            if n.get("as"):
                self.assertIn(n["as"], R["courses"][course], f"{course} narrator speaks as an uncast name")
                self.assertTrue(C.resolve(R, course, "narrator")["voice"])

    def test_first_person_chapters_share_one_tempo_and_others_keep_theirs(self):
        import audio_v3 as A3
        R = json.load(open(os.path.join(ROOT, "tools", "gemini_voices.json")))
        for course, base in A3.TEMPO_BY_COURSE.items():
            n = (R["courses"].get(course) or {}).get("narrator") or {}
            if not n.get("as") or course not in A3.HERO_TEMPO_BY_COURSE: continue
            ch = n.get("as_chapters", [1])[0]
            t = A3.tempo_for(course, ch)
            self.assertEqual(t["narrator"], t[n["as"]], f"{course} ch{ch}: narrator and hero at one pace")
            self.assertEqual(A3.tempo_for(course, 99), base, "a chapter outside as_chapters keeps the book's tempo")
            self.assertEqual(A3.tempo_for(course), base, "no chapter: as before")
            self.assertEqual(A3.params(course, 99), A3.params(course), "other chapters' fingerprints don't move")


if __name__ == "__main__":
    unittest.main()
