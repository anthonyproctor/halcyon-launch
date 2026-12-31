"""Judging one take of a talk (tools/talks.mjs): two people performed in one request, cut back into their lines, then measured line by line. No render, no Gemini.
  words     every line heard back
  who       each speech of WHO_S seconds or more sounds like its own character, and more like them than like the other one (the model can hand a line to the wrong voice)
  speech    inside one speech, line to line: under SPEECH_ST semitones and SPEECH_PACE in pace. "It isn't for you." / "For you, I'd have dressed up." was two clips, 45% apart
  reply     an answer comes in after REPLY seconds: not on top of the line before it, and not after a hole
  pace      a line against the character's own other lines and its neighbors: never past RUSH syllables a second (short plain words go by faster than long ones)"""
import os, re, sys
import numpy as np
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mood_sound as MS, pace_gate as PG, passage_take as PT
SPEECH_ST, SPEECH_PACE, REPLY, WHO_S, WHO_MIN, RUSH, PACE_X = 5.0, 1.45, (0.04, 1.4), 0.7, 0.78, 8.5, 1.8
def count(t): return sum(PG.spoken(w) for w in t.split() if re.search(r"\w", w))
def tiled(a, sr): return np.tile(a, int(np.ceil(1.0 * sr / max(1, len(a))))) if len(a) < 1.0 * sr else a
def pieces(a, sr, texts):
    """a performance -> [(line's clip, seconds performed before the next line)]: aligned to its words, cut at the quietest point between them, each clip trimmed of silence with a 0.04 s pad.
    clip, gap, clip gives back the performance's own timing"""
    import align_ctc, audio_v3 as A3
    W = [(w, i) for i, t in enumerate(texts) for w in t.split() if re.search(r"\w", w)]; r = align_ctc.align_words(a, sr, [w for w, _ in W], [w for w, _ in W]); own = [i for _, i in W]
    if r is None or len(set(own)) < len(texts): L = np.cumsum([0] + [len(t) + 1 for t in texts]); cuts = [int(len(a) * x / L[-1]) for x in L]
    else: cuts = [0] + [A3.snap_cut(a, sr, *r[own.index(i) - 1], *r[own.index(i)]) for i in range(1, len(texts))] + [len(a)]
    P, h, pad = [], sr // 100, int(sr * .04)
    for i in range(len(texts)):
        x = a[cuts[i]:cuts[i + 1]]; e = np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1) + 1e-12) if len(x) >= 2 * h else np.zeros(0); on = np.where(e > max(0.004, e.max() * 0.02))[0] if len(e) else []
        s, t = (max(0, on[0] * h - pad), min(len(x), (on[-1] + 1) * h + pad)) if len(on) else (0, len(x)); P.append((x[s:t].astype(np.float32), cuts[i] + s, cuts[i] + t))
    return [(P[i][0], (P[i + 1][1] - P[i][2]) / sr if i + 1 < len(P) else 0.0) for i in range(len(P))]
def judge(lines, sr, turns, heard, voice):
    """lines: [(clip, seconds to the next line)] for every line in order (render_pages_gemini.py talk_pieces). turns: the talk's. heard: the transcript. voice(audio, who) -> likeness"""
    L = [(k, x["t"], t["who"]) for k, t in enumerate(turns) for x in t["lines"]]; who = list(dict.fromkeys(t["who"] for t in turns)); why = []; src = " ".join(t for _, t, _ in L); c = PT.cov(src, heard)
    miss = [t for _, t, _ in L if len(PT.norm(t)) >= 8 and PT.cov(t, heard) < .6]
    if miss or c < .85: why.append(f"words {c:.2f}" + (f", not heard: {miss[0][:40]}" if miss else ""))
    F = [MS.feats(a, count(t), sr) if count(t) >= 3 else None for (a, _), (_, t, _) in zip(lines, L)]; over = 0.0; sims = []; wrong = 0
    for k, t in enumerate(turns):
        a = np.concatenate([lines[i][0] for i, (j, *_) in enumerate(L) if j == k])
        if len(a) < WHO_S * sr: continue
        me = voice(tiled(a, sr), t["who"]); them = max((voice(tiled(a, sr), w) for w in who if w != t["who"]), default=0)
        if me is None: continue
        sims.append(me)
        if me < WHO_MIN or them is not None and them > me + .03: wrong += 1; why.append(f"who: {t['who']} {me:.2f}" + (f", the other {them:.2f}" if them else "") + f" at {t['lines'][0]['t'][:28]!r}")
    usual = {w: float(np.median(x)) for w in who if len(x := [f["wps"] for f, (_, _, s) in zip(F, L) if f and s == w]) >= 3}; gaps = []
    for i in range(len(L)):
        (k, t, w), f = L[i], F[i]
        syl = sum(PG.syllables(x) for x in t.split()) / count(t)
        if f and count(t) >= 4 and (f["wps"] * syl > (RUSH if count(t) >= 6 else RUSH + 2) or w in usual and count(t) >= 6 and f["wps"] / usual[w] > PACE_X): over += f["wps"] * syl / RUSH; why.append(f"rushed: {f['wps']:.1f} words a second at {t[:28]!r}")
        if not i: continue
        g = lines[i - 1][1]
        if L[i - 1][0] == k and f and F[i - 1]:
            st, pc = 12 * np.log2(f["f0"] / F[i - 1]["f0"]), f["wps"] / F[i - 1]["wps"]
            if abs(st) >= SPEECH_ST or max(pc, 1 / pc) >= SPEECH_PACE and min(count(t), count(L[i - 1][1])) >= 4: over += max(0, abs(st) - SPEECH_ST) / 2 + max(0, max(pc, 1 / pc) - SPEECH_PACE) * 2 + .2; why.append(f"one speech jumps {st:+.1f} st x{pc:.2f} at {t[:28]!r}")
        if L[i - 1][0] != k and turns[k]["near"]:
            gaps.append(g)
            if not REPLY[0] <= g <= REPLY[1]: over += .5; why.append(f"answer after {g:.2f} s at {t[:28]!r}")
    return {"ok": not why, "why": why, "rank": (not (miss or c < .85), -wrong, -round(over, 1), round(float(np.mean(sims)), 2) if sims else 1, c), "cov": round(c, 2), "voice": round(min(sims, default=1), 2), "gaps": [round(g, 2) for g in gaps]}
