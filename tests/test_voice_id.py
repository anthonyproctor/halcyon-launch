"""tools/voice_id.py analysis on made-up embeddings (no model, no audio): speaker ID by nearest centroid with the line left out,
in scene candidates, pair distances for characters who share a page window, and chapter drift.
run: python3 -m unittest tests.test_voice_id"""
import os, sys, unittest
import numpy as np

sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import voice_id as V


def book(seed=0):
    """three characters: narrator and Abby far apart, Jordan close to Abby; Abby's ch2 lines drift"""
    rng = np.random.default_rng(seed); d = 16
    base = {"narrator": np.eye(d)[0], "Abby": np.eye(d)[1], "Jordan": V.unit(np.eye(d)[1] + 0.35 * np.eye(d)[2])}
    lines, order = [], {}
    for ch in (1, 2):
        seq = []
        for n in range(30):
            who = ["narrator", "Abby", "narrator", "Jordan"][n % 4]; seq.append(who)
            v = base[who] + (0.5 * np.eye(d)[3] if (who == "Abby" and ch == 2) else 0) + 0.08 * rng.standard_normal(d)
            lines.append({"ch": ch, "ed": "story", "pid": "story", "n": n, "who": who, "emb": V.unit(v).astype(np.float32)})
        order[(ch, "story", "story")] = seq
    return lines, order


class Analyze(unittest.TestCase):
    def test_accuracy_pairs_drift(self):
        lines, order = book(); R = V.analyze(lines, order)
        c = R["characters"]
        self.assertEqual(set(c), {"narrator", "Abby", "Jordan"})
        self.assertEqual(c["narrator"]["acc"], 1.0)
        self.assertGreater(c["Abby"]["acc"], 0.6)
        P = {(p["a"], p["b"]): p for p in R["pairs"]}
        self.assertLess(P[("Abby", "Jordan")]["dist"], P[("Abby", "narrator")]["dist"], "the close pair is closer")
        self.assertEqual(R["pairs"][0]["a"] + R["pairs"][0]["b"], "AbbyJordan", "sorted closest first")
        self.assertLess(R["drift"]["Abby"]["min"], R["drift"]["narrator"]["min"], "Abby moved between chapters")
        self.assertGreater(R["drift"]["narrator"]["min"], 0.98)

    def test_line_left_out(self):
        """a character with one odd line: that line is not counted against its own centroid"""
        lines, order = book(1)
        odd = next(L for L in lines if L["who"] == "Jordan"); odd["emb"] = V.unit(np.eye(16)[1] * 1.0).astype(np.float32)
        R = V.analyze(lines, order)
        self.assertTrue(any(x["who"] == "Jordan" and x["as"] == "Abby" for x in R["confusions"]))

    def test_scene_window(self):
        L = {"ch": 1, "ed": "story", "pid": "story", "n": 5, "who": "Abby"}
        order = {(1, "story", "story"): ["narrator"] * 5 + ["Abby"] + ["Walt"] * 3 + ["narrator"] * 20 + ["Jordan"]}
        self.assertEqual(V.scene_mates(L, order, window=4), {"narrator", "Walt"})


if __name__ == "__main__":
    unittest.main()
