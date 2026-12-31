"""Judging one take of a passage (tools/passages.mjs): a narrator's performance of several paragraphs, cut into them by forced alignment, then measured paragraph by paragraph.
Used when takes are chosen (before a page is built) and by mood_sound.py afterwards. No render, no Gemini.
  words   every sentence heard back (whisper), numbers read as words
  voice   each paragraph of VOICE_S seconds or more against the narrator's book voice
  jumps   neighboring paragraphs with nothing between them, both JUDGE_WORDS words or more: under JUMP_ST semitones and JUMP_PACE in pace. This is what made chapter 1 sound like two men:
          7.8 down at "My best friend was on the floor" and 5.8 back up. The take picked by ear measures 3.8 down, 0.9 down, 4.6 up and x0.82
          to x1.30 on these measures (they're a little wider than the ones it was first measured with), so the bar sits just over it; the old one measures 7.9, 6.2 and x1.74
  rushed  a paragraph thrown away: RUSH_X times its passage's middle pace, or RUSH_WPS words a second
  flat    the marks turn and nothing moved: every paragraph within FLAT_ST semitones and FLAT_PACE of the others
  place   where a passage sits against the chapter's others, moods taken out: more than OFF_ST semitones or OFF_PACE away and he's another man from passage to passage (settle())
  arc     how far each step is from the small one its marks ask for (LEAN), semitones: a tie breaker, never a reason to buy again"""
import difflib, json, os, re, subprocess, sys, tempfile, wave
import numpy as np
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mood_sound as MS, pace_gate as PG
JUMP_ST, JUMP_PACE, FLAT_ST, FLAT_PACE, JUDGE_WORDS, VOICE_S, SIM = 5.0, 1.45, 0.8, 1.08, 8, 1.5, 0.85
OFF_ST, OFF_PACE = 3.5, 1.30
JOIN_ST = 4.0    # from the end of one passage to the start of the next, moods taken out
RUSH_X, RUSH_WPS = 1.6, 5.5  # a paragraph against the middle of its passage, and outright: "It was hanging a little crooked, so I reached up to fix it." went by at 6.6 words a second
LEAN = {"easy": 0.0, "plain": -1.0, "tense": -1.2, "hurt": -2.0, "grave": -2.4, "close": -1.4, "angry": -0.8}  # semitones a mood sits under easy, as shades of one voice
WHISPER = os.path.expanduser(os.environ.get("WHISPER_MODEL", "~/.cache/whisper/ggml-small.en.bin"))
def norm(t):
    out = []
    for w in re.findall(r"[a-z']+|\d+", re.sub(r"(?<=\d),(?=\d{3})", "", t.lower().replace("’", "'"))): out += [x for x in PG.n2w(int(w)) if x != "and"] if w.isdigit() and len(w) < 10 else [w.replace("'", "")]
    return "".join(x for x in out if x)
def cov(src, heard):
    S, H = norm(src), norm(heard)
    return 1.0 if not S else sum(b.size for b in difflib.SequenceMatcher(None, S, H, autojunk=False).get_matching_blocks()) / len(S)
def heard(clips, sr):
    """[audio] -> [transcript], one whisper run for all of them"""
    d = tempfile.mkdtemp(prefix="psg-"); fs = []
    for i, a in enumerate(clips):
        x = np.concatenate([np.zeros(sr // 5), a, np.zeros(sr // 2)]); x = np.interp(np.arange(0, len(x), sr / 16000), np.arange(len(x)), x); f = f"{d}/{i}.wav"; w = wave.open(f, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000); w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()); w.close(); fs.append(f)
    out = []
    for i in range(0, len(fs), 16):
        subprocess.run(["whisper-cli", "-np", "-t", os.environ.get("PSG_THREADS", "4"), "-m", WHISPER, "-oj"] + [y for f in fs[i:i + 16] for y in ("-f", f)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for f in fs:
        try: out.append(" ".join(s["text"] for s in json.load(open(f + ".json"))["transcription"]))
        except Exception: out.append("")
    return out
def blocks(a, sr, pieces):
    """a take + its paragraphs' words as they were sent -> [(start, end)] seconds of each paragraph, or None"""
    import align_ctc
    W = [(w, i) for i, t in enumerate(pieces) for w in t.split() if re.search(r"\w", w)]; r = align_ctc.align_words(a, sr, [w for w, _ in W], [w for w, _ in W])
    if r is None or len({i for _, i in W}) < len(pieces): return None
    return [(min(x[0] for x, (_, j) in zip(r, W) if j == i), max(x[1] for x, (_, j) in zip(r, W) if j == i)) for i in range(len(pieces))]
def moves(F, apart):
    """steps between neighbors with nothing between: [(index, semitones, pace ratio)]. F: feats or None (too short to judge) for each paragraph"""
    return [(i, 12 * np.log2(F[i]["f0"] / F[i - 1]["f0"]), F[i]["wps"] / F[i - 1]["wps"]) for i in range(1, len(F)) if F[i] and F[i - 1] and not apart[i]]
def is_jump(st, pace): return abs(st) >= JUMP_ST or max(pace, 1 / pace) >= JUMP_PACE
def is_flat(F, moods):
    G = [(f, m) for f, m in zip(F, moods) if f]
    if len({m for _, m in G}) < 2: return False
    p = [12 * np.log2(f["f0"]) for f, _ in G]; w = [f["wps"] for f, _ in G]; return max(p) - min(p) < FLAT_ST and max(w) / min(w) < FLAT_PACE
def judge(a, sr, p, said, text, voice):
    """one take. p: the passage; said: its paragraphs as sent; text: what whisper heard; voice(audio) -> likeness, or None. -> {"ok", "why", "rank", ...}"""
    src = " ".join(said); miss = [x for x in re.split(r"(?<=[.!?])\s+", src) if len(norm(x)) >= 12 and cov(x, text) < .6]; c = cov(src, text); B = blocks(a, sr, said); why = []
    if B is None: return {"ok": False, "why": ["couldn't be cut into its paragraphs"], "rank": (0, 0, -99, 0, 0, 0, c), "cov": round(c, 2)}
    cut = [a[max(0, int((s - .03) * sr)):int((e + .06) * sr)] for s, e in B]; n = [sum(PG.spoken(w) for w in t.split() if re.search(r"\w", w)) for t in said]
    F = [MS.feats(x, k, sr) if k >= JUDGE_WORDS else None for x, k in zip(cut, n)]; V = [v for x in cut if len(x) >= VOICE_S * sr and (v := voice(x)) is not None]
    M = moves(F, [True] * len(F) if p.get("menu") else p["apart"]);  # a title, a question and four choices are a list, not a telling
    J = [m for m in M if is_jump(*m[1:])]; flat = is_flat(F, p["moods"]); low = min(V, default=1.0); mid = float(np.median(V)) if V else 1.0
    arc = float(np.mean([abs(st - (LEAN[p["moods"][i]] - LEAN[p["moods"][i - 1]])) for i, st, _ in M])) if M else 0.0
    if miss or c < (.9 if len(norm(src)) >= 40 else .6): why.append(f"words {c:.2f}" + (f", not heard: {miss[0][:50]}" if miss else ""))
    if low < SIM or mid < .88: why.append(f"voice {low:.2f}")
    if J: why.append("jumps " + " ".join(f"{st:+.1f} st x{pc:.2f}" for _, st, pc in J))
    if flat: why.append("all one level")
    w = [f["wps"] for f in F if f]; rush = [(f["wps"], t) for f, t in zip(F, said) if f and (f["wps"] > RUSH_WPS or len(w) >= 3 and f["wps"] > max(4.5, RUSH_X * float(np.median(w))))]
    for x, t in rush: why.append(f"rushed: {x:.1f} words a second at {t[:28]!r}")
    over = sum(max(0, abs(st) - JUMP_ST) + 4 * max(0, max(pc, 1 / pc) - JUMP_PACE) for _, st, pc in M) + sum(x / 3 - 1 for x, _ in rush)
    ends = [(12 * np.log2(f["f0"] / 100) - LEAN[m], f["wps"]) for f, m in zip(F, p["moods"]) if f]
    return {"ok": not why, "why": why, "rank": (not (miss or c < .9), low >= SIM and mid >= .88, -round(over, 1), not flat, round(mid, 2), -round(arc, 1), c), "cov": round(c, 2), "voice": round(low, 2), "steps": [round(float(st), 1) for _, st, _ in M], "pace": [round(float(pc), 2) for *_, pc in M], "n": sum(n), "list": bool(p.get("menu")), "arc": round(arc, 1), "in": [round(float(x), 2) for x in ends[0]] if ends else None, "out": [round(float(x), 2) for x in ends[-1]] if ends else None,
            "reg": round(float(np.median([12 * np.log2(f["f0"] / 100) - LEAN[m] for f, m in zip(F, p["moods"]) if f])), 2) if any(F) else None, "wps": round(float(np.median([f["wps"] for f in F if f])), 2) if any(F) else None,
            "level": round(float(np.median([f["level"] for f in F if f])), 1) if any(F) else None}
def settle(J, usual=None):
    """J: judged takes. Marks the ones that sit away from the chapter's usual pitch and pace (usual, else the middle of J itself); ("ok", "why" and "rank" follow). -> usual"""
    R = [v for v in J if v.get("reg") is not None]
    if usual is None: usual = (float(np.median([v["reg"] for v in R])), float(np.median([v["wps"] for v in R]))) if len(R) >= 8 else None
    for v in R:
        few = v.get("n", 99) < 25  # a line or two on its own is allowed to be a little further off
        if usual is None or "off" in v: continue
        d, q = v["reg"] - usual[0], 1.0 if v.get("list") else v["wps"] / usual[1]; v["off"] = [round(d, 1), round(q, 2)]; over = max(0, abs(d) - OFF_ST - few) + 6 * max(0, max(q, 1 / q) - OFF_PACE - .2 * few)
        if over: v["ok"] = False; v["why"].append(f"sits {d:+.1f} st x{q:.2f} from the chapter")
        k = v["rank"]; v["rank"] = (*k[:2], round(k[2] - over, 1), *k[3:5], round(k[5] - abs(d) / 2, 1), k[6])
    return usual
