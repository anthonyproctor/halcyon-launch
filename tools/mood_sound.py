"""Mood sound check (after recording, free): do a chapter's marked passages really sound different from its easy ones, in the direction the mood asks?
The narrator's other gates (voice_gate, pace_gate) reward one steady reading, so nothing ever noticed that the saddest page and the funniest page were read alike.
usage: .ttsvenv/bin/python tools/mood_sound.py <course> <chapter|all|1-3> [--edition study|story|both] [--audio <folder that holds pages/>] [--spec <pages.json>] [--json out.json]
Reads the finished page mp3s, their word timings, and the chapter as tools/pages.mjs scripts it. No render, no Gemini, nothing written but --json.
Measured on the narrator's lines of MIN_WORDS words or more, each once, then the middle value over a mood's lines (never line by line: one take proves nothing):
  pitch   semitones between a mood's median pitch and easy's          range   the spread of pitch inside a line (10th to 90th percentile), semitones
  pace    words a second, against easy's (a ratio)                   level   speech loudness, dB
A mood's score is how far it moved the way it should, in units of easy's own spread (WANT below), averaged. Under PASS the mood SOUNDS LIKE EASY and the chapter is reported.
Fewer than MIN_LINES lines of a mood: "too few", not judged.
exit 0 every judged mood moved, 1 one didn't, 2 something couldn't be read."""
import argparse, json, os, re, subprocess, sys, tempfile
import numpy as np
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); ROOT = os.path.dirname(HERE)
import audio_v3 as A3, casting as CAST, pace_gate as PG
SR = 24000; MIN_WORDS, MIN_LINES, PASS = 5, 5, 0.6  # real grave takes against easy ones, Two Minutes Dead ch6 to ch12: 1.2 to 2.0; passages it read in one tone, ch1 to ch5: -0.7 to 0.7, median 0.0
# which way each mood should move: +1 up, -1 down. close is only low and warm, so its pace and range are free
WANT = {"plain": {"range": -1, "pitch": -1}, "tense": {"range": -1, "pitch": -1, "pace": +1}, "hurt": {"pitch": -1, "range": -1, "pace": -1, "level": -1},
        "grave": {"pitch": -1, "range": -1, "pace": -1, "level": -1}, "close": {"pitch": -1, "level": -1}, "angry": {"pitch": -1, "range": -1}}

def track(a, sr=SR):
    """pitch of the voiced 10 ms frames, Hz (autocorrelation, as voice_gate.f0)"""
    s = 16000; a = np.interp(np.arange(0, len(a), sr / s), np.arange(len(a)), a).astype(np.float32); n, h = 640, 160; lo, hi = s // 400, s // 70
    if len(a) < n * 2: return np.zeros(0)
    F = np.lib.stride_tricks.sliding_window_view(a, n)[::h]; F = F - F.mean(1, keepdims=True); e = np.sqrt((F ** 2).mean(1)); F = F[e > max(0.005, np.percentile(e, 90) * 0.2)]
    if not len(F): return np.zeros(0)
    S = np.fft.rfft(F, 2 * n); ac = np.fft.irfft(np.abs(S) ** 2)[:, :hi]; ac = ac / (ac[:, :1] + 1e-9); k = ac[:, lo:hi].argmax(1) + lo
    return s / k[ac[np.arange(len(k)), k] > 0.45]
def feats(a, words, sr=SR):
    """one line's audio -> {f0, range, wps, level}, or None when there's too little voice in it"""
    f = track(a, sr)
    if len(f) < 15: return None
    env = np.sqrt((a[:len(a) // 240 * 240].reshape(-1, 240) ** 2).mean(1)); on = np.where(env > max(0.004, env.max() * 0.03))[0]
    st = 12 * np.log2(f / np.median(f)); st = st[np.abs(st) < 9]  # an octave slip of the tracker isn't melody
    return {"f0": float(np.median(f)), "range": float(np.percentile(st, 90) - np.percentile(st, 10)), "wps": words / max(0.2, (on[-1] - on[0] + 1) * 0.01), "level": float(A3.speech_lufs(a, sr) or -60)}
def compare(by):
    """{mood: [feats]} -> {mood: {n, pitch, range, pace, level, score, verdict}} against by["easy"]"""
    E = by.get("easy") or []; out = {}
    if len(E) < MIN_LINES: return {m: {"n": len(x), "verdict": "no easy lines to compare with"} for m, x in by.items() if m != "easy"}
    g = {"pitch": lambda x: 12 * np.log2(x["f0"] / 100), "range": lambda x: x["range"], "pace": lambda x: np.log(x["wps"]), "level": lambda x: x["level"]}
    base = {k: (float(np.median([f(x) for x in E])), max(1e-3, float(np.std([f(x) for x in E])))) for k, f in g.items()}
    for m, X in by.items():
        if m == "easy": continue
        d = {k: float(np.median([f(x) for x in X])) - base[k][0] for k, f in g.items()}; w = WANT[m]
        sc = float(np.mean([w[k] * d[k] / base[k][1] for k in w]))
        out[m] = {"n": len(X), "pitch": round(d["pitch"], 2), "range": round(d["range"], 2), "pace": round(float(np.exp(d["pace"])), 2), "level": round(d["level"], 1), "score": round(sc, 2),
                  "verdict": "too few" if len(X) < MIN_LINES else "ok" if sc >= PASS else "SOUNDS LIKE EASY"}
    return out
def chapter(course, n, story, audio=None, spec=None):
    adir = audio or os.path.join(ROOT, "courses", course, "audio"); d = os.path.join(adir, "pages", f"f{n}{'s' if story else ''}")
    T = json.load(open(d + "/timings.json"))
    S = json.load(open(spec)) if spec else PG.spec_for(course, n, story); by, seen, skip = {}, set(), []
    for pid in list(dict.fromkeys(S["plan"] + list(S["pages"]))):
        if pid == "intro" or pid not in T or pid not in S["pages"]: continue
        L, why = PG.lines_from_words(S["pages"][pid], T[pid]["w"], pid)
        if L is None: skip.append(f"{pid}: {why}"); continue
        L = [x for x in L if x["who"] == "narrator" and x["words"] >= MIN_WORDS and (x["text"], x.get("mood")) not in seen and not PG.skip_reason(x)]
        if not L: continue
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{d}/{pid}.mp3", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, "<f4")
        for x in L:
            seen.add((x["text"], x.get("mood"))); f = feats(a[int(max(0, x["start"] - .03) * SR):int((x["end"] + .06) * SR)], x["spoken"])
            if f: by.setdefault(x.get("mood") or "easy", []).append(f)
    return {"course": course, "ch": n, "edition": "story" if story else "study", "easy": len(by.get("easy", [])), "moods": compare(by), "skipped": skip, "first": bool(CAST.narrator_as(json.load(open(os.path.join(HERE, "gemini_voices.json"))), course, n))}
def show(r):
    bad = [m for m, x in r["moods"].items() if x["verdict"].startswith("SOUNDS")]
    if not r["moods"] and r.get("first"): bad = ["none"]  # a hero telling their own story in one tone from end to end is the thing this looks for
    print(f"{'REPORT' if bad else 'ok    '} {r['course']} ch{r['ch']} {r['edition']}: {r['easy']} easy lines" + ("" if r["moods"] else ", NO MARKED PASSAGES: one tone the whole chapter") + (f", {len(r['skipped'])} pages skipped" if r["skipped"] else ""))
    for m, x in r["moods"].items(): print(f"   {m:6} {x['n']:3} lines  " + (f"pitch {x['pitch']:+.1f} st, range {x['range']:+.1f} st, pace x{x['pace']:.2f}, level {x['level']:+.1f} dB, moved {x['score']:+.2f}  " if "pitch" in x else "") + x["verdict"])
    return bool(bad)
def main():
    p = argparse.ArgumentParser(); p.add_argument("course"); p.add_argument("chapter"); p.add_argument("--edition", default="both", choices=["study", "story", "both"]); p.add_argument("--audio"); p.add_argument("--spec"); p.add_argument("--json"); a = p.parse_args()
    adir = a.audio or os.path.join(ROOT, "courses", a.course, "audio")
    ch = range(1, 100) if a.chapter == "all" else PG.parse_chapters(a.chapter, a.course); R, bad, err = [], False, False
    for n in ch:
        for story in ([False, True] if a.edition == "both" else [a.edition == "story"]):
            if a.chapter == "all" and not os.path.exists(f"{adir}/pages/f{n}{'s' if story else ''}/timings.json"): continue
            try: r = chapter(a.course, n, story, a.audio, a.spec)
            except Exception as e: print(f"couldn't read ch{n}: {type(e).__name__} {e}"); err = True; continue
            R.append(r); bad |= show(r)
    if a.json: json.dump(R, open(a.json, "w"), indent=1)
    sys.exit(2 if err else 1 if bad else 0)
if __name__ == "__main__": main()
