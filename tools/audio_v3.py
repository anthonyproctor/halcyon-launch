"""AUDIO_V3: an opt-in narration layout, dynamics and mastering mode (added 2026-11-29). Off unless AUDIO_V3=1 is set, and with it
off nothing here is called: the renderer, the stings and the gates do exactly what they did before. Shared by
render_pages_gemini.py (layout, levels, narrator pace), tools/master_v3.py (the final pass that add_stings.sh calls), and the gates
(narration_lines.py, flow_gate.py, pace_gate.py), so all of them agree on what silence and level the renderer laid on purpose.

Why: a reference production measured against our narration (private research, numbers only) left a turn of speaker about 0.56 s of
silence where we left 0.26 s, paragraph breaks no longer than sentence breaks, no beat after the chapter title, the first word
0.08 s after the sting, a loudness range of 3.8 LU against about 7, three ACX style mastering fails, and dialogue read 19 to 31%
faster than our narration around it.

What changes under AUDIO_V3=1 (all in docs/NARRATION_GATES.md, "AUDIO_V3"):
  pauses    a change of voice lays TURN_S (was 0.18 s); a page pause between paragraphs becomes PARA_S; list items and lesson
            headings (pauses under 0.35 s) become LIST_S; the pause after "Chapter N. Title." becomes TITLE_S; a pause segment
            marked {"pause": s, "scene": true} becomes SCENE_S (no chapter marks scene breaks yet, see the doc); pauses of
            BEAT_MIN_S or longer were already structure beats and stay as they are
  levels    no per clip leveling (gemini_tts.clean(level=False)); each speaker gets one gain per chapter, from the median speech
            loudness of their untoned takes (speech_lufs), then a small offset from the line's data-tone cue (tone_db below); a clip
            never lands more than CLIP_CAP_DB from its speaker's level plus that offset; an 8 ms fade at each clip edge
  cuts      a run's lines are split at the quietest point near the aligned word edges (snap_cut), not at the midpoint
  pace      the narrator's clips are time stretched per book (TEMPO_BY_COURSE; ffmpeg atempo, a WSOLA method that keeps pitch). Chosen over
            a style prompt change because a new narrator style re-records every narrator take in the book (approved takes lost,
            new gate risk) and Gemini's response to a pace word can't be set to within a few percent
  master    tools/master_v3.py: HEAD_S of room tone, the open sting, STING_GAP_S, the chapter, the close sting, TAIL_S of room tone;
            room tone (pink noise at ROOM_DBFS) under all of it, so no pause is digital zero; gain to LUFS integrated, a true peak
            limiter at TP_DBTP, 44.1 kHz 192 kbps CBR mp3. The mp3 carries a halcyon_layout tag with the exact second the
            chapter's own audio starts, which book_marks.mjs, book_text.mjs and pace_gate.py read, so word times still line up."""
import json, os, re, subprocess

try: import numpy as np
except ImportError: np = None  # pace_gate.py runs on a plain python3 too; only the level and stretch helpers need numpy

VERSION = 2  # 2: loudness leveling with a cap, run cuts at the quietest point, edge fades, atempo tail kept (2026-11-29)
def on(env=None):
    """AUDIO_V3 set to anything but "" or "0" """
    v = (os.environ if env is None else env).get("AUDIO_V3", "")
    return v not in ("", "0")
ON = on()

# ---- layout (seconds of silence the renderer lays)
TURN_S = 0.45        # a change of voice with no pause between (was 0.18): measured with clip edges this lands near 0.55 s
PARA_S = 0.75        # a page pause of PARA_MIN_S to BEAT_MIN_S (paragraph breaks): lands near 0.85 s with clip edges
LIST_S = 0.5         # a page pause under PARA_MIN_S (options, list items, lesson headings): about a sentence break
TITLE_S = 2.5        # after "Chapter N. Title."
SCENE_S = 2.75       # a pause segment marked "scene": true
PARA_MIN_S = 0.35
BEAT_MIN_S = 0.75    # page pauses this long or longer are already structure beats (1.0, 1.2, 1.4, 1.8, 2.4 s) and stay
TURN_OLD_S = 0.18
TITLE_RE = re.compile(r"^Chapter [A-Za-z-]+\.")

# ---- story sound effects (2026-12-08, tools/sfx.py). A chapter paragraph that is exactly <!--sfx:NAME--> marks the pause before
# it {"pause": s, "sfx": NAME} (tools/pages.mjs). That pause is lengthened to SFX_PRE_S + the effect + SFX_POST_S when it is shorter,
# with or without AUDIO_V3, and the effect sits SFX_PRE_S into it (centered when the pause was already longer, as a scene break is),
# so it never plays over a voice. A pause with no "sfx" is laid exactly as before.
SFX_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "audio", "sfx")
SFX_PRE_S = 0.35     # after the last word, before the effect starts
SFX_POST_S = 0.6     # after the effect ends, a breath before the next word
SFX_RE = re.compile(r"^\s*<!--sfx:([a-z0-9-]+)-->\s*$")
_SFX = {}
def sfx_audio(name, sr=24000):
    """the effect audio/sfx/<name>.mp3 as float mono at sr (decoded once). A missing effect is an error, never a silent skip"""
    if (name, sr) not in _SFX:
        p = os.path.join(SFX_DIR, f"{name}.mp3")
        if not os.path.exists(p): raise FileNotFoundError(f"no sound effect {p} (tools/sfx.py makes them): <!--sfx:{name}--> can't be placed")
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-f", "s16le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True, check=True).stdout
        a = [x / 32768 for x in memoryview(raw).cast("h")] if np is None else np.frombuffer(raw, "<i2").astype(np.float32) / 32768
        _SFX[(name, sr)] = a
    return _SFX[(name, sr)]
def sfx_len(name, sr=24000): return round(len(sfx_audio(name, sr)) / sr, 3)
def sfx_gap(seg, sr=24000):
    """the shortest pause that holds the segment's effect with a breath each side; 0 for a pause with no effect"""
    return round(SFX_PRE_S + sfx_len(seg["sfx"], sr) + SFX_POST_S, 3) if seg.get("sfx") else 0.0
def sfx_at(gap, name, sr=24000):
    """seconds into a laid pause of gap seconds where the effect starts"""
    return round(SFX_PRE_S + max(0.0, gap - (SFX_PRE_S + sfx_len(name, sr) + SFX_POST_S)) / 2, 3)
def sfx_params(segs, sr=24000):
    """what decides a page's effects (for its fingerprint), or None for a page with none, so its fingerprint stays as it was"""
    names = sorted({s["sfx"] for s in segs if "pause" in s and s.get("sfx")})
    return {"pre": SFX_PRE_S, "post": SFX_POST_S, "len": {n: sfx_len(n, sr) for n in names}} if names else None
def pause_s(segs, i, v3, context=None):
    """the silence the renderer lays for the pause segment segs[i]: laid_pause under AUDIO_V3, the page's own pause without it,
    either way no shorter than its effect needs"""
    return laid_pause(segs, i, context) if v3 else max(float(segs[i]["pause"]), sfx_gap(segs[i]))

def laid_pause(segs, i, context=None):
    """the silence AUDIO_V3 lays for the pause segment segs[i] (a dict with "pause"), from the pause and the line before it.
    context (default: AUDIO_V3_TURNS=context in the environment): a single page pause under BEAT_MIN_S between two lines in
    different voices is a turn, and lays context_turn_s instead of PARA_S or LIST_S. A pause carrying a sound effect is no
    shorter than sfx_gap"""
    base = _laid_pause(segs, i, context)
    return max(base, sfx_gap(segs[i])) if segs[i].get("sfx") else base

def _laid_pause(segs, i, context=None):
    s = float(segs[i]["pause"])
    if segs[i].get("hold"): return s  # <!--hold:5.5--> (tools/pages.mjs): the writer's seconds, exactly, whatever is around it
    if segs[i].get("scene"): return SCENE_S
    prev = next((segs[k] for k in range(i - 1, -1, -1) if "t" in segs[k] or "pause" in segs[k]), None)
    if prev is not None and "t" in prev and prev.get("v") == "narrator" and TITLE_RE.match(prev["t"].strip()): return TITLE_S
    if s >= BEAT_MIN_S: return s
    if (TURNS_CONTEXT if context is None else context) and 0 < i < len(segs) - 1:
        a, b = segs[i - 1], segs[i + 1]
        if "t" in a and "t" in b and a.get("v") != b.get("v"):
            g = context_turn_s(a, b)
            if g is not None: return g
    if s >= PARA_MIN_S: return PARA_S
    return LIST_S

# ---- context turns (AUDIO_V3_TURNS=context, added 2026-11-29; only read when AUDIO_V3=1, and nothing below runs without it)
# Why: the reference production's silence at a change of speaker isn't one number. Measured over DCC book 1 ch 1 to 48 (private
# research, numbers only): a quote to its own "she said" tag 0.42 s, a reply 0.48 s, a quick exchange of short lines 0.42 s, after
# a question 0.43 s, after an exclamation 0.35 s, narration into or out of dialogue 0.56 to 0.57 s, narration sentence to sentence
# 0.62 s. A slow line was NOT followed by a longer gap there (0.59 s vs 0.64 s), so weight is left to the delivery, not the silence.
# AUDIO_V3 alone lays TURN_S at every change (lands near 0.53 s) and PARA_S at a paragraph break between speakers (lands near
# 0.82 s, against the reference's 0.48 s for a reply, which in a book is always a new paragraph).
def turns_context(env=None):
    """AUDIO_V3_TURNS=context"""
    return (os.environ if env is None else env).get("AUDIO_V3_TURNS", "") == "context"
TURNS_CONTEXT = turns_context()
EDGE_S = 0.08        # what clip edges add to a laid silence (TURN_S 0.45 measured 0.52 to 0.54 s in Hearth and Danny's Logbook ch1)
TURN_CTX_S = {"tag": 0.42, "exclaim": 0.35, "question": 0.43, "quick": 0.42, "reply": 0.48, "into_dialogue": 0.57, "out_of_dialogue": 0.56}
QUICK_WORDS = 6
TAG_VERBS = ("said|says|asked|asks|added|adds|replied|replies|answered|answers|called|calls|whispered|whispers|muttered|mutters|"
             "shouted|shouts|yelled|yells|snapped|snaps|sighed|sighs|laughed|laughs|grunted|grunts|went on|goes on")
TAG_RE = re.compile(r"^(?:then,?\s+|on the [a-z]+\s+)?(?:I|he|she|they|[A-Z][a-z]+(?:\s[A-Z][a-z]+)?)\s+(?:" + TAG_VERBS + r")\b[^.?!]{0,40}[.,:]?$", re.I)

def seg_kind(seg):
    """a text segment -> "tag" (a narrator attribution: "she said.", "Colleen said, finishing the pie."), "narr", or "dlg" """
    t = seg["t"].strip()
    if seg.get("v") != "narrator": return "dlg"
    return "tag" if len(t.split()) <= 8 and TAG_RE.match(t) else "narr"

def turn_context(prev, cur):
    """the kind of change of voice between two text segments: a key of TURN_CTX_S, or None (left at TURN_S)"""
    a, b = seg_kind(prev), seg_kind(cur); ta = prev["t"].strip().rstrip("\"'”")
    if {a, b} == {"tag", "dlg"}: return "tag"
    if a == "dlg" and ta.endswith("!"): return "exclaim"
    if a == "dlg" and ta.endswith("?"): return "question"
    if a == "dlg" and b == "dlg":
        return "quick" if len(prev["t"].split()) <= QUICK_WORDS and len(cur["t"].split()) <= QUICK_WORDS else "reply"
    if b == "dlg": return "into_dialogue"
    if a == "dlg": return "out_of_dialogue"
    return None

def context_turn_s(prev, cur):
    """seconds to lay between two lines in different voices under AUDIO_V3_TURNS=context, or None when the rule has no opinion"""
    c = turn_context(prev, cur)
    return None if c is None else round(max(0.1, TURN_CTX_S[c] - EDGE_S), 3)

def turn_s(segs, i, context=None):
    """the silence laid at a change of voice right before segs[i] (no pause segment between): TURN_S, or under context the
    context_turn_s of the line before and this one"""
    if not (TURNS_CONTEXT if context is None else context): return TURN_S
    prev = next((segs[k] for k in range(i - 1, -1, -1) if "t" in segs[k] or "pause" in segs[k]), None)
    g = context_turn_s(prev, segs[i]) if prev is not None and "t" in prev else None
    return TURN_S if g is None else g

def min_turn_s(context=None):
    """the shortest silence AUDIO_V3 can lay at a change of voice (flow_gate's crowded turn floor)"""
    if not (TURNS_CONTEXT if context is None else context): return TURN_S
    return min([TURN_S] + [max(0.1, x - EDGE_S) for x in TURN_CTX_S.values()])

# ---- levels
# v2 (2026-11-29, seams): per speaker by loudness, capped. v1 leveled by voiced RMS and let a clip land 9 dB under its speaker,
# so a short "she said." take Gemini read softly stayed 8 to 10 dB under the quotes around it (flow_gate LOUD_JUMP 0 -> 12 to 19
# per chapter). Now each clip is measured as K-weighted loudness over its speech frames only (speech_lufs: a 0.6 s tag is not
# diluted by its own edge silence), each speaker's untoned median goes to TARGET_LUFS, and no clip lands more than CLIP_CAP_DB
# from its speaker's level plus its cue's planned offset (tone_db), so the cues still move a line and nothing else does by more.
LEVEL = "lufs"
TARGET_LUFS = -20.0  # speech-only loudness every speaker is leveled to (the master then sets the file to LUFS)
CLIP_CAP_DB = 2.0
TARGET_RMS = 0.09    # v1 voiced RMS target; still the fallback when a clip has no speech frames
GAIN_STEP_DB = 0.5   # speaker gains are rounded to this, and a new gain within GAIN_HOLD_DB of the last render's is held (hold_gains)
GAIN_HOLD_DB = 0.5   # so a re-roll elsewhere in the chapter doesn't re-fingerprint every page of that speaker
# data-tone words -> dB. Strongest soft word plus strongest loud word (they can cancel: "Quiet, hard." is -1). A word right after
# "not", "no" or "never" doesn't count. "half" before a word halves it ("half a whisper"). A control word (level, even,
# controlled, contained, held) halves a loud gain: "Angry, controlled." is anger held in, not volume. "low" is left out on purpose:
# in these cues it means pitch as often as volume.
TONE_SOFT = {"whisper": -4.0, "whispered": -4.0, "whispering": -4.0, "hushed": -4.0, "breathy": -3.5, "murmur": -3.5,
             "murmured": -3.5, "barely": -3.5, "quiet": -3.0, "quietly": -3.0, "soft": -3.0, "softly": -3.0, "faint": -3.5}
TONE_LOUD = {"shout": 3.0, "shouted": 3.0, "shouting": 3.0, "yell": 3.0, "yelled": 3.0, "yelling": 3.0, "bellow": 3.0,
             "scream": 3.0, "screamed": 3.0, "angry": 2.0, "angrily": 2.0, "furious": 2.5, "fierce": 2.0, "heated": 2.0,
             "hard": 2.0, "raised": 2.0, "loud": 2.5, "loudly": 2.5}
TONE_CONTROL = {"level", "even", "controlled", "contained", "held"}
TONE_NEG = {"not", "no", "never"}

def tone_db(tone):
    """a data-tone cue -> its gain offset in dB (0 for no cue or no keyword)"""
    if not tone: return 0.0
    w = re.findall(r"[a-z]+", tone.lower()); soft = loud = 0.0
    for k, x in enumerate(w):
        g = TONE_SOFT.get(x, 0.0) or TONE_LOUD.get(x, 0.0)
        if not g: continue
        if k and w[k - 1] in TONE_NEG: continue
        if k and w[k - 1] == "half" or k > 1 and w[k - 2] == "half" and w[k - 1] == "a": g /= 2
        if g < 0: soft = min(soft, g)
        else: loud = max(loud, g)
    if loud and TONE_CONTROL & set(w): loud /= 2
    return round(soft + loud, 2)

def voiced_rms(a):
    """the voiced RMS gemini_tts.clean measures (240 sample frames over 2% of the loudest), or None for silence"""
    fr = 240; n = len(a) // fr
    if n < 2: return None
    e = np.sqrt((a[:n * fr].reshape(n, fr) ** 2).mean(1) + 1e-12)
    on_ = e > max(0.004, e.max() * 0.02)
    if not on_.any(): return None
    return float(np.sqrt((e[on_] ** 2).mean()))

_KW = {}
def k_weight(n, sr):
    """BS.1770 K-weighting magnitude (high pass near 38 Hz, +4 dB shelf above about 1.5 kHz) on an rfft grid (narration_lines.k_weight)"""
    if (n, sr) not in _KW:
        f = np.fft.rfftfreq(n, 1 / sr)
        hp = (f / 38.0) ** 2 / np.sqrt(1 + (f / 38.0) ** 4)
        _KW[(n, sr)] = hp * 10 ** (4.0 / 20 * (1 / (1 + (1500.0 / np.maximum(f, 1)) ** 2)))
    return _KW[(n, sr)]

SPEECH_FLOOR_DB = 30.0  # a 10 ms frame is speech when it is within this of the clip's loudest frame (and over -48 dBFS)
def speech_lufs(a, sr):
    """K-weighted loudness of a clip over its speech frames only (10 ms frames within SPEECH_FLOOR_DB of its loudest and over
    -48 dBFS), in LUFS, or None for a clip with no speech. Edge silence and pauses inside the take don't count, so a short tag
    and a long line read at the same level measure the same"""
    a = np.asarray(a, np.float64); fr = sr // 100; n = len(a) // fr
    if n < 3: return None
    e = np.sqrt((a[:n * fr].reshape(n, fr) ** 2).mean(1) + 1e-12)
    sp = e > max(0.004, e.max() * 10 ** (-SPEECH_FLOOR_DB / 20))
    if sp.sum() < 3: return None
    m = len(a); y = np.fft.irfft(np.fft.rfft(a) * k_weight(m, sr), m)[:n * fr].reshape(n, fr)
    return float(-0.691 + 10 * np.log10((y[sp] ** 2).mean() + 1e-12))

def voice_gains(levels):
    """{who: [speech_lufs of each untoned take]} -> {who: gain in dB} that brings the median take to TARGET_LUFS, rounded"""
    out = {}
    for who, xs in levels.items():
        xs = [x for x in xs if x is not None]
        if not xs: continue
        g = TARGET_LUFS - float(np.median(xs))
        out[who] = round(round(g / GAIN_STEP_DB) * GAIN_STEP_DB, 2)
    return out

def hold_gains(new, old):
    """new speaker gains, with each one that is within GAIN_HOLD_DB of the last render's (old) kept at the old value"""
    old = old or {}
    return {w: (old[w] if isinstance(old.get(w), (int, float)) and abs(g - old[w]) <= GAIN_HOLD_DB + 1e-9 else g) for w, g in new.items()}

def clip_gain_db(a, who_db, tone, sr=24000):
    """the gain for one clip: its speaker's gain plus the cue, then held so the clip lands within CLIP_CAP_DB of its speaker's
    level plus the cue's offset (measured with speech_lufs)"""
    t = tone_db(tone); g = who_db + t; L = speech_lufs(a, sr)
    if L is not None:
        dev = L + who_db - TARGET_LUFS  # where the clip lands against its speaker's level, before the cue
        if dev > CLIP_CAP_DB: g -= dev - CLIP_CAP_DB
        elif dev < -CLIP_CAP_DB: g += -CLIP_CAP_DB - dev
    return g

FADE_S = 0.008  # a short fade at both ends of every clip, so no clip starts or stops on a sample that is still sounding
def edge_fade(a, sr, s=FADE_S):
    n = min(int(sr * s), len(a) // 4)
    if n < 2: return a
    a = np.array(a, np.float32, copy=True); r = np.linspace(0, 1, n, endpoint=False, dtype=np.float32)
    a[:n] *= r; a[-n:] *= r[::-1]; return a

# ---- run cuts (split_run in render_pages_gemini.py)
# A run (several lines of one speaker in one request) is cut midway between one line's last aligned word and the next line's
# first. The CTC aligner can put a word end late or a start early by tens of ms, and in a quick read the two lines are only
# 40 ms apart, so that midpoint fell inside the next word (Hearth ch1 Wes "test kid. / They don't", page 17:22: the clip
# ended on the start of "They" and the next began mid-word) or in the middle of a breath (Amara 8:35, Abby pilot 17:22).
# Under AUDIO_V3 the cut moves to the quietest 10 ms of the stretch around it (SNAP_S each side, never into the outer words).
SNAP_S = 0.25
def snap_cut(a, sr, last_start, last_end, next_start, next_end):
    """sample index to cut a run at, between a line whose last word spans last_start..last_end and the next line's first word
    next_start..next_end (seconds): the quietest frame (smoothed over 20 ms; within 1 dB of the quietest, the one nearest the
    midpoint) between last_start - 50 ms and next_end - 50 ms, no further than SNAP_S from the aligned word edges. The aligner's
    word starts run late on short words ("kid." aligned at 23.16 to 23.26 s, heard 22.95 to 23.17, the gap at 23.18), so the
    window opens a little before the last word's aligned start"""
    mid = (last_end + next_start) / 2
    lo = max(last_start - 0.05, min(last_end, mid) - SNAP_S); hi = min(next_end - 0.05, max(next_start, mid) + SNAP_S)
    fr = sr // 100; n = len(a) // fr
    i0, i1 = max(0, int(lo * sr) // fr), min(n - 1, int(hi * sr) // fr)
    if i1 - i0 < 2: return int(mid * sr)
    e = 20 * np.log10(np.sqrt((np.asarray(a[:n * fr], np.float64).reshape(n, fr) ** 2).mean(1)) + 1e-9)
    e = np.convolve(e, np.ones(2) / 2, "same")[i0:i1 + 1]  # 20 ms: a gap between two quick lines can be that short
    c = np.where(e <= e.min() + 1.0)[0] + i0; m = mid * sr / fr - 0.5
    k = int(c[np.argmin(np.abs(c - m))])
    return min(len(a), max(0, k * fr + fr // 2))

def apply_gain(a, db):
    a = a * np.float32(10 ** (db / 20)); pk = float(np.abs(a).max()) if len(a) else 0.0
    if pk > 0.97: a = a * np.float32(0.97 / pk)  # the same per clip peak guard clean() has; the master's limiter does the rest
    return a.astype(np.float32)

# ---- narrator pace
# Per book (2026-11-29, Anthony): a book not listed gets no stretch. Hearth's story edition dialogue ran 22% quicker than its
# narrator (line by line, spoken part only); 1.11 brings that to about 10%. Danny's Logbook: 1.12, chosen 2026-11-30 to bring the Gacrux narrator's story read from 129 to about 145 wpm.
NARRATOR_TEMPO = 1.11
PILOT_NARRATOR_TEMPO = 1.12
TEMPO_BY_COURSE = {"asep": {"narrator": NARRATOR_TEMPO}, "pilot": {"narrator": PILOT_NARRATOR_TEMPO}}
# First-person chapters (2026-12-03): where the narrator speaks as the hero (gemini_voices.json narrator "as" and "as_chapters",
# tools/casting.py), narration and the hero's own lines are one person, so both get one stretch, set from the hero voice's own pace.
# Measured on cached untoned takes (~/.cache/halcyon-gemini-tts, words over voiced span; the same count gives Gacrux 129.2 wpm, and
# x1.12 = 144.7, the pilot narrator's 144.5): Despina as Jordan 139.5 wpm (333 takes, "Practical, steady, grief kept under control."),
# x1.05 = 146.5. en-us-sola as Nadia 168.2 wpm (148 takes), x0.89 = 149.7: a slow down, to the same 145 to 150 band.
# Chapters outside as_chapters keep TEMPO_BY_COURSE exactly.
HERO_TEMPO_BY_COURSE = {"pilot": 1.00, "asep": 1.00, "afoqt": 1.00, "salvage": 1.00}  # pilot 1.00 (12/03): at 1.05 Jordan narrated at 182 wpm; the pace now comes from her narration as_style
# asep 1.00 (12/03): slowing Nadia 11% by stretch sounded less natural; her narration pace comes from her as_style instead
def _hero(course, ch):
    if ch is None: return None
    try:
        import casting
        V = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "gemini_voices.json")))
        return casting.narrator_as(V, course, ch)
    except Exception: return None
def tempo_for(course, ch=None):
    """{who: tempo} for a book's AUDIO_V3 render; {} (no stretch) for a book not listed. ch: the chapter, for a first-person chapter's
    one tempo for the narrator and the hero (HERO_TEMPO_BY_COURSE); None or any other chapter gives the book's tempo as before"""
    t = dict(TEMPO_BY_COURSE.get(course, {}))
    hero = _hero(course, ch)
    if hero and course in HERO_TEMPO_BY_COURSE: t["narrator"] = t[hero] = HERO_TEMPO_BY_COURSE[course]
    return t
STRETCH_PAD_S = 0.1
def stretch(a, sr, tempo):
    """time stretch float mono audio by tempo (1.09 = 9% faster) with ffmpeg atempo (WSOLA, pitch kept). Deterministic."""
    if tempo == 1 or not len(a): return a
    # atempo drops about 20 ms at the very end of its input (measured 2026-11-29: a clip's 40 ms tail pad came back 16 ms instead
    # of 36 ms), so the clip goes in with STRETCH_PAD_S of silence after it and comes back cut to its stretched length
    n = int(round(len(a) / tempo)); pad = np.zeros(int(sr * STRETCH_PAD_S), np.float32)
    pcm = (np.clip(np.concatenate([np.asarray(a, np.float32), pad]), -1, 1) * 32767).astype("<i2").tobytes()
    out = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-", "-af", f"atempo={tempo}",
                          "-f", "s16le", "-ac", "1", "-ar", str(sr), "-"], input=pcm, capture_output=True, check=True).stdout
    b = np.frombuffer(out, "<i2").astype(np.float32) / 32768
    return np.concatenate([b, np.zeros(max(0, n - len(b)), np.float32)])[:n]

# ---- mastering (tools/master_v3.py)
HEAD_S = 0.6
STING_GAP_S = 1.2
TAIL_S = 3.5
LUFS = -19.0
TP_DBTP = -3.5
ROOM_DBFS = -70.0
OUT_SR = 44100
OUT_KBPS = 192
LAYOUT_TAG = "halcyon_layout"
HOLDS_TAG = "halcyon_holds"  # on the lossless chapter source only: [[start s, seconds], ...] of its <!--hold:N--> silences, for master_v3.py
HOLD_FADE_S = 0.15   # room tone fades out over this before a hold and back in after it; inside the hold there is none

def params(course=None, ch=None):
    """everything above that decides v3 audio for a book, for page fingerprints and reports"""
    return {"v": VERSION, "turn": TURN_S, "para": PARA_S, "list": LIST_S, "title": TITLE_S, "scene": SCENE_S, "para_min": PARA_MIN_S,
            "beat_min": BEAT_MIN_S, "level": LEVEL, "target_lufs": TARGET_LUFS, "cap": CLIP_CAP_DB, "step": GAIN_STEP_DB,
            "hold": GAIN_HOLD_DB, "fade": FADE_S, "snap": SNAP_S,
            "soft": TONE_SOFT, "loud": TONE_LOUD, "control": sorted(TONE_CONTROL), "tempo": tempo_for(course, ch),
            **({"turns": "context", "turn_ctx": TURN_CTX_S, "edge": EDGE_S, "quick": QUICK_WORDS} if TURNS_CONTEXT else {})}  # unset: as before

def layout_of(mp3):
    """the halcyon_layout tag of a mastered chapter mp3 -> {"v", "head", "tail"}, or None (not a v3 file, or unreadable)"""
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags", "-of", "json", mp3], capture_output=True, text=True, check=True).stdout
        tags = {k.lower(): v for k, v in (json.loads(out).get("format", {}).get("tags") or {}).items()}
        return json.loads(tags[LAYOUT_TAG]) if LAYOUT_TAG in tags else None
    except Exception:
        return None

def holds_of(path):
    """the halcyon_holds tag of a lossless chapter source -> [[start s, seconds], ...]; [] when it has none"""
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags", "-of", "json", path], capture_output=True, text=True, check=True).stdout
        tags = {k.lower(): v for k, v in (json.loads(out).get("format", {}).get("tags") or {}).items()}
        return json.loads(tags[HOLDS_TAG]) if HOLDS_TAG in tags else []
    except Exception:
        return []

# ---- which renders were v3 (for the gates, which read audio already on disk)
def report_v3(course, key, cache=None):
    """the "audio_v3" params in a chapter edition's render report (<cache>/reports/<course>-<audio>-<key>.json), or None"""
    cache = cache or os.path.expanduser(os.environ.get("GEMINI_TTS_CACHE", "~/.cache/halcyon-gemini-tts"))
    audio = "audio_v2" if course in ("pmp", "pmp-v2", "v2") else "audio"
    try: rep = json.load(open(os.path.join(cache, "reports", f"{'pmp' if audio == 'audio_v2' else course}-{audio}-{key}.json")))
    except Exception: return None
    return rep.get("audio_v3", NOT_V3)  # a report without v3 params is a legacy render, whatever the shell says

NOT_V3 = False  # report_v3: the chapter has a render report and it isn't a v3 render

def rendered_v3(course, key, cache=None):
    """the AUDIO_V3 params a chapter's pages were rendered with, or None. AUDIO_V3=0 in the environment says off; otherwise the
    render report says (so the gates follow how the chapter was rendered, AUDIO_V3_TURNS included); AUDIO_V3=1 with no v3
    report falls back to this checkout's params"""
    v = os.environ.get("AUDIO_V3")
    if v == "0": return None
    r = report_v3(course, key, cache)
    if r is NOT_V3: return None  # rendered the old way: gate it the old way even with AUDIO_V3=1 in the shell
    if r: return r
    m = re.match(r"[fr](\d+)", key or "")
    return params(course, int(m.group(1)) if m else None) if v not in (None, "") else None

def turns_of(v3):
    """True when a chapter's v3 params (rendered_v3) say it was rendered with AUDIO_V3_TURNS=context; a bare True means no"""
    return isinstance(v3, dict) and v3.get("turns") == "context"
