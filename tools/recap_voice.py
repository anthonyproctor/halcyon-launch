"""Records and checks the recap clips that tools/recap_voice.mjs lists (its header has the whole picture). Run it from there, not by hand.
usage: python3 tools/recap_voice.py <plan.json>      the plan is written by recap_voice.mjs

record: every line is one Gemini request, in the voice and style that narrates the book (gemini_voices.json, resolved by casting.py the way the renderer
  does it), through gemini_tts.py's Batch API client and its cache. Never live: live is twice the price. A line keeps the same take until it's flagged.
  Money: the AI Studio meters are read first (gemini_budget.py, docs/BUDGET.md). Requests go out CHUNK at a time, and a chunk goes only if it fits in what's
  left of --max, at MARGIN over the estimate. What a chunk really cost comes back with it. When the money's gone the run stops, and what's done is kept.
  Each take: edge silence trimmed, leveled to LUFS (the level of the lessons edition) under a true peak limit, and the pause that follows the line is laid at
  its end, because the app plays the next clip straight after this one. Same mp3 format as the page clips.
checks, on the finished mp3, so what's judged is what a reader hears:
  words    whisper large-v3-turbo (script_gate.transcribe), and for a clip with anything off, small.en on the clip alone. A miss counts when both of them hear it.
  voice    WavLM likeness to the narrator's voice across the book (voice_gate.py, the book's own bars), for clips of VG.MIN_S seconds or more
  pitch    against the median of the narrator's own lines in the book, in the same style
  sound    loudness, true peak, silence at the start, at the end and inside, words a second
  whisper runs and ends before the voice model loads, so both are never in memory together.
A flagged line gets a new take, TRIES times at most. If none is clean the best is kept. Wrong words or bad sound: it stays out of clips.json (no Listen button
where it's needed). Only voice or pitch: it goes in, and it's on the list to listen to. --accept <hash> after listening clears a line, and --retake <hash> gives it a new take.
Takes and results are remembered in <GEMINI_TTS_CACHE>/recaps/<course>.json. Take numbers are this tool's own: the renderer's takes.json isn't touched, so this can't change a page's take.
exit: 0 all good, 1 error, 2 lines left to listen to or left out, 3 over the money meters or stopped at --max, 4 a meter can't be read"""
import base64, datetime, glob, hashlib, json, math, os, re, statistics, subprocess, sys, tempfile, wave
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import gemini_tts as G, audio_v3 as A3, casting as CAST, voice_gate as VG, script_gate as SG, gemini_budget as B

SR = G.SR
TRIES = 3            # new takes for a flagged line
CHUNK = 600          # requests sent between looks at the money
MARGIN = 1.15
LUFS, LUFS_OFF, TP = A3.LUFS, 1.0, -3.0          # the lessons edition's level; how far a clip may be from it; true peak
CEIL = A3.TP_DBTP - 0.6
TAIL = {"here": 0.80, "head": 0.45, "who": 0.60, "line": 0.60}   # the pause after a line, laid in the clip (A3.PARA_S is a paragraph's 0.75; the next clip's own start adds a little)
HEAD_MAX, INSIDE_MAX = 0.15, 1.6                 # seconds of silence at the start of a clip, and inside it
WPS = (1.3, 5.2)                                 # words a second, for lines of 5 words or more
PITCH_ST = (-5.0, 8.5)                           # semitones from the narrator's median: past what 99.5% of his 3,595 lines in Two Minutes Dead do (-4.9 to 8.3)
SLICE = 200          # clips decoded at a time
SMALL = os.path.expanduser("~/.cache/whisper/ggml-small.en.bin")
HARD = ("words", "sound")
log = lambda *a: print(*a, flush=True)
def save(p, o, **k):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + ".tmp", "w") as f: f.write(json.dumps(o, **k) + "\n")
    os.replace(p + ".tmp", p)


# ---------- sound ----------
def pcm(a): return (np.clip(a, -1, 1) * 32767).astype("<i2").tobytes()

def decode(path):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<f4").astype(np.float32)

def loudness(path):
    err = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    s = err[err.rfind("Summary:"):]; f = lambda p: float(re.search(p, s).group(1).replace("-inf", "-99"))
    return f(r"I:\s+(-?[\d.]+|-inf) LUFS"), f(r"Peak:\s+(-?[\d.]+|-inf) dBFS")

def finish(raw, kind, path):
    """a take as Gemini gave it -> the clip the app plays; returns its seconds"""
    a = A3.edge_fade(G.clean(raw, level=False), SR); a = np.concatenate([a, np.zeros(int(SR * TAIL[kind]), np.float32)])
    gain, ceil, tmp = 0.0, CEIL, path + ".part.mp3"; os.makedirs(os.path.dirname(path), exist_ok=True)
    first = A3.speech_lufs(a, SR)
    if first is not None: gain = LUFS - first
    for _ in range(5):
        flt = f"volume={gain:.2f}dB:precision=float,aresample={SR * 4},alimiter=limit={10 ** (ceil / 20):.5f}:attack=1:release=60:level=false,aresample={SR}"
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", flt, "-c:a", "libmp3lame", "-b:a", "80k", tmp],
                       input=np.ascontiguousarray(a, "<f4").tobytes(), check=True)
        I, tp = loudness(tmp)
        if abs(I - LUFS) <= 0.3 and tp <= TP or I < -70: break
        gain += LUFS - I
        if tp > TP: ceil -= tp - TP + 0.2
    os.replace(tmp, path); return round(len(decode(path)) / SR, 2)

def silences(a):
    """(seconds of silence at the start, longest inside, at the end)"""
    fr = SR // 100; n = len(a) // fr
    if not n: return 0.0, 0.0, 0.0
    e = np.sqrt((a[:n * fr].reshape(n, fr) ** 2).mean(1)); on = np.where(e > max(0.004, e.max() * 0.02))[0]
    if not len(on): return n / 100, n / 100, n / 100
    return on[0] / 100, float(max(np.diff(on), default=1) - 1) / 100, (n - 1 - on[-1]) / 100

def sound_flags(a, path, item):
    I, tp = loudness(path); lead, inside, tail = silences(a); out = []
    if abs(I - LUFS) > LUFS_OFF: out.append(f"loudness {I:.1f} LUFS")
    if tp > TP + 0.5: out.append(f"peak {tp:.1f} dBTP")
    if lead > HEAD_MAX: out.append(f"{lead:.2f} s of silence before it")
    if inside > INSIDE_MAX: out.append(f"{inside:.2f} s of silence inside")
    if not TAIL[item["kind"]] - 0.15 <= tail <= TAIL[item["kind"]] + 0.35: out.append(f"{tail:.2f} s of silence after it")
    w, s = len(item["say"].split()), len(a) / SR - lead - tail
    if w >= 5 and not WPS[0] <= w / max(s, 0.01) <= WPS[1]: out.append(f"{w / max(s, 0.01):.1f} words a second")
    return out


# ---------- words ----------
ORDINAL = dict(first="one", second="two", third="three", fifth="five", eighth="eight", ninth="nine", twelfth="twelve", twentieth="twenty", thirtieth="thirty",
               **{w + "th": w for w in "four six seven ten eleven thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()})
def norm(t):
    """the same words however they're written: titles, dollars, dates ("December 31" is read "thirty first"), and the "and" in a number"""
    for a, b in ((r"\bMr\b\.?", "mister"), (r"\bMrs\b\.?", "missus"), (r"\bDr\b\.?", "doctor"), (r"\$([\d,.]*\d)( (?:thousand|million|billion))?", r"\1\2 dollars")): t = re.sub(a, b, t)
    t = re.sub(r"\b(" + "|".join(ORDINAL) + r")\b", lambda m: ORDINAL[m.group(1).lower()], t, flags=re.I)
    return re.sub(r"\b(hundred|thousand|million) and\b", r"\1", t, flags=re.I)

def misses(sent, words, forms):
    """what was heard against what was sent -> {(kind, where in the source)}: a word dropped, added, or heard as another. Close spellings aren't misses (script_gate._sim)"""
    S = forms.source(norm(sent)); H = SG.tokens(norm(" ".join(w for w, _, _ in words)))
    return {(k, i1) for k, i1, i2, j1, j2 in SG.align(S, H) if k in ("sub", "del", "ins")}

def small_words(clips):
    """whisper small.en, each clip on its own -> {hash: [(word, start, end)]}"""
    out = {}
    with tempfile.TemporaryDirectory(prefix="recapwords-") as d:
        files = {}
        for h, a, sr in clips: files[h] = os.path.join(d, h + ".wav"); SG._to16(a, sr, files[h])
        L = list(files.items())
        for i in range(0, len(L), 24):
            subprocess.run(["whisper-cli", "-m", SMALL, "-mc", "0", "-ml", "1", "-sow", "-np", "-t", "4", "-oj"] + [x for _, f in L[i:i + 24] for x in ("-f", f)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            for h, f in L[i:i + 24]:
                try: out[h] = [(s["text"].strip(), s["offsets"]["from"] / 1000, s["offsets"]["to"] / 1000) for s in json.load(open(f + ".json"))["transcription"] if re.search(r"\w", s["text"]) and not s["text"].strip().startswith("[")]
                except (OSError, ValueError): out[h] = []
    return out

def word_flags(clips, items, forms, hear=None, again=None):
    """clips: [(hash, audio, sr)]. -> {hash: text of the flag}"""
    H1 = (hear or (lambda c: SG.transcribe(c, log)))(clips); m1 = {h: misses(items[h]["say"], H1.get(h, []), forms) for h, _, _ in clips}
    sus = [c for c in clips if m1[c[0]]]; out = {}
    if not sus: return out
    H2 = (again or small_words)(sus)
    for h, _, _ in sus:
        m2 = misses(items[h]["say"], H2.get(h, []), forms); both = m1[h] & m2
        if both or min(len(m1[h]), len(m2)) >= 3: out[h] = 'heard "' + " ".join(w for w, _, _ in H1.get(h, [])) + '"'
    return out


# ---------- voice ----------
def pitch_refs(course, voice, styles):
    """{style: median pitch of the narrator's lines in the book in that style}, from the renderer's page records. A style with too few lines uses the first one's"""
    f = {s: {} for s in styles}
    for p in glob.glob(os.path.join(G.CACHE, "pages", f"{course}-*-f*", "*.json")):
        try: emb = json.load(open(p)).get("emb", [])
        except (OSError, ValueError): continue
        for k, _, _, hz in emb:
            if k[0] == voice and k[1] in f and hz: f[k[1]][(k[2], k[3], k[5])] = hz
    med = {s: statistics.median(d.values()) for s, d in f.items() if len(d) >= 20}
    return {s: med.get(s) or med.get(styles[0]) for s in styles}

def measure_voice(clips):
    """-> ({hash: embedding}, {hash: pitch}) for clips long enough to judge"""
    E, F = {}, {}
    for h, a, sr in clips:
        a = a[:max(1, len(a) - int(silences(a)[2] * sr))]  # the pause at the end isn't voice
        if len(a) / sr >= VG.MIN_S: E[h] = VG.embed(a, sr); F[h] = VG.f0(a, sr)
    return E, F

def voice_flags(E, F, looks, c, cfg, plain, refs):
    """looks: {hash: style}; c: the narrator's voice in the book. -> {hash: ([flags], likeness)}"""
    out = {}
    for h, e in E.items():
        st, why, sim = looks[h], [], float(e @ c) if c is not None else None
        bar = float(cfg.get("sim_min", VG.SIM_MIN)) if st == plain else float(cfg.get("tone_sim_min", VG.TONE_SIM_MIN))
        if sim is not None and sim < bar: why.append(f"voice {sim:.2f} under {bar}")
        hz, ref = F[h], refs.get(st)
        # the narrator's own pitch in the book is the measure; the gate's floor and ceiling are only for a book with too little of it (12/30: Noa sits at 148 Hz, and the 140 floor flagged half her lines)
        if hz and ref and not PITCH_ST[0] <= 12 * math.log2(hz / ref) <= PITCH_ST[1]: why.append(f"pitch {hz:.0f} Hz, the narrator's is {ref:.0f}")
        elif hz and not ref and (cfg.get("gender") == "m" and hz > VG.M_HIGH or cfg.get("gender") == "f" and hz < float(cfg.get("f0_low", VG.F_LOW))): why.append(f"pitch {hz:.0f} Hz")
        out[h] = (why, sim)
    return out


# ---------- the run ----------
class Money(Exception): pass

class Run:
    def __init__(self, P):
        self.P, self.course = P, P["course"]; V = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "gemini_voices.json")))
        self.cfg = CAST.resolve(V, self.course, "narrator"); self.who = CAST.gate_who(V, self.course, "narrator"); self.voice, self.plain = self.cfg["voice"], self.cfg.get("style", "")
        self.items = {x["h"]: x for x in P["items"]}; self.style = {h: P["styles"][x["style"]] if x.get("style") else self.plain for h, x in self.items.items()}
        self.sp = os.path.join(G.CACHE, "recaps", self.course + ".json")
        try: self.state = json.load(open(self.sp))
        except (OSError, ValueError): self.state = {}
        self.forms = SG.Forms(P.get("say") or {}, self.course); self.up = 2 if datetime.date.today().year >= 2027 else 1; self.stopped = ""
        self.refs = pitch_refs(self.course, self.voice, [self.plain] + sorted({s for s in self.style.values() if s != self.plain}))
    def mp3(self, h): return os.path.join(self.P["out"], h + ".mp3")
    def rec(self, h):
        """what's known of a line; starts over when its words, voice or style changed"""
        want = [self.items[h]["say"], self.voice, self.style[h], self.items[h]["kind"]]; r = self.state.get(h)
        if not r or r.get("sent") != want: r = self.state[h] = {"sent": want, "take": 0, "tries": {}, "ok": False}
        return r
    def md5(self, h):
        try: return hashlib.md5(open(self.mp3(h), "rb").read()).hexdigest()
        except OSError: return None
    def good(self, h): r = self.rec(h); return bool(r["ok"] and r.get("md5") and r["md5"] == self.md5(h))
    def key(self, h, take): it = self.items[h]; return (G._cache_path(it["say"], self.voice, self.style[h], take), it["say"], self.voice, self.style[h], take)
    def spent(self): return G.STATS["cost"] * self.up
    def price(self, hs): w = sum(len(self.items[h]["say"].split()) for h in hs); return G.cost(w * 8.92, w * 1.31, "batch") * self.up

    def fetch(self, hs):
        """takes for these lines, from the cache or the Batch API; returns the lines that have one. Stops asking, for good, at --max"""
        need = [h for h in hs if not G.has_clip(self.key(h, self.rec(h)["take"])[0])]
        for i in range(0, len(need), CHUNK):
            left = need[i:i + CHUNK]
            for _ in range(3):
                if self.spent() + self.price(left) * MARGIN > self.P["max"]:
                    self.stopped = f"Stopped at --max ${self.P['max']:.2f}: ${self.spent():.2f} spent, and the next {len(left)} clips would take about ${self.price(left) * MARGIN:.2f}"; log(self.stopped); break
                bad = {it[0] for it in G._batch_run([self.key(h, self.rec(h)["take"]) for h in left], log)}; left = [h for h in left if self.key(h, self.rec(h)["take"])[0] in bad]
                if not left: break
            save(self.sp, self.state); log(f"  {min(i + CHUNK, len(need))} of {len(need)} asked for, ${self.spent():.2f} spent")
            if self.stopped: break
        return [h for h in hs if G.has_clip(self.key(h, self.rec(h)["take"])[0])]

    def judge(self, hs):
        """-> {hash: {"words": [..], "sound": [..], "voice": [..], "sim": x}} for the mp3s on disk. SLICE clips in memory at a time, and all the listening before any of the voice model"""
        out, E, F = {}, {}, {}; parts = [hs[i:i + SLICE] for i in range(0, len(hs), SLICE)]; load = lambda L: [(h, decode(self.mp3(h)), SR) for h in L]
        for L in parts:
            clips = load(L); out.update({h: {"sound": sound_flags(a, self.mp3(h), self.items[h]), "words": [], "voice": [], "sim": None} for h, a, _ in clips})
            for h, t in word_flags(clips, self.items, self.forms).items(): out[h]["words"] = [t]
        for L in parts: e, f = measure_voice(load(L)); E.update(e); F.update(f)
        c = VG.Book(G.CACHE, self.course, "audio").centroid(self.who, "recaps", [])
        if c is None and len(E) >= 20: log(f"  no record of {self.who} in the book yet: these clips are compared with each other"); c = np.mean(list(E.values()), 0); c = c / np.linalg.norm(c)
        for h, (why, sim) in voice_flags(E, F, self.style, c, self.cfg, self.plain, self.refs).items(): out[h]["voice"], out[h]["sim"] = why, sim
        return out

    @staticmethod
    def score(t): return (sum(bool(t[k]) for k in HARD), bool(t["voice"]), -(t["sim"] or 0))
    def settle(self, h, take, res):
        r = self.rec(h); r["take"] = take; r["flags"] = [x for k in ("words", "sound", "voice") for x in res[k]]; r["hard"] = any(res[k] for k in HARD); r["ok"] = not r["hard"]; r["md5"] = self.md5(h)

    def todo(self): return [h for h in self.items if not self.rec(h).get("accepted") and not self.rec(h).get("done") and (not self.good(h) or self.rec(h).get("flags"))]  # done: every try was used, and it's waiting for an ear
    def record(self):
        todo = self.todo(); log(f"{len(todo)} lines to make, {len(self.items) - len(todo)} done already"); touched = set()
        for rnd in range(TRIES + 1):
            if not todo or self.stopped: break
            have = self.fetch(todo); log(f"round {rnd + 1}: {len(have)} takes to finish and check"); touched |= set(have)
            for h in have: self.rec(h)["secs"] = finish(G.read_clip(self.key(h, self.rec(h)["take"])[0]), self.items[h]["kind"], self.mp3(h))
            res = self.judge(have) if have else {}
            for h in have: r = self.rec(h); r["tries"][str(r["take"])] = res[h]; self.settle(h, r["take"], res[h])
            again = [h for h in have if self.rec(h)["flags"]]; self.write(); log(f"  {len(have) - len(again)} clean, {len(again)} flagged")
            more = [h for h in again if len(self.rec(h)["tries"]) <= TRIES]
            for h in more: self.rec(h)["take"] = max(map(int, self.rec(h)["tries"])) + 1
            todo = more + [h for h in todo if h not in have]
        for h in touched:  # a line with no clean take: the best one goes back on disk
            r = self.rec(h)
            if not r["flags"]: continue
            t = min(r["tries"], key=lambda k: self.score(r["tries"][k])); r["secs"] = finish(G.read_clip(self.key(h, int(t))[0]), self.items[h]["kind"], self.mp3(h)); self.settle(h, int(t), r["tries"][t]); r["done"] = len(r["tries"]) > TRIES
        self.write()
    def retake(self, hs):
        for h in hs:
            if h not in self.items: sys.exit(f"--retake {h}: no line by that name in this run")
            r = self.rec(h); used = list(map(int, r["tries"])) + [r["take"]]; r.update(take=max(used) + 1 if r["tries"] else r["take"], tries={}, ok=False, done=False, accepted=False, flags=[])
    def accept(self, hs):
        for h in hs:
            if h not in self.items or not os.path.exists(self.mp3(h)): sys.exit(f"--accept {h}: no clip by that name in this run")
            r = self.rec(h); r.update(ok=True, hard=False, flags=[], accepted=True, md5=self.md5(h), secs=r.get("secs") or round(len(decode(self.mp3(h))) / SR, 2))
    def write(self):
        """clips.json, {hash: [seconds, take]}: every good clip of the book's present lines. The take is the uploaded copy's (tools/r2_sync.py puts it there): a clip that changed since loses it, so
        the app doesn't play the old recording of new words. Lines outside this run (--chapter, --limit) keep their entries"""
        p, keep = os.path.join(self.P["out"], "clips.json"), set(self.P["keep"])
        try: old = {h: x if isinstance(x, list) else [x] for h, x in json.load(open(p)).items()}
        except (OSError, ValueError): old = {}
        C = {h: x for h, x in old.items() if h in keep and h not in self.items and os.path.exists(self.mp3(h))}
        for h in self.items:
            if self.good(h): t = old.get(h, [0])[1:]; C[h] = [self.rec(h)["secs"]] + (t if t and self.md5(h)[:12] == t[0] else [])
        save(p, dict(sorted(C.items())), separators=(",", ":")); save(self.sp, self.state); return C


def guard(run, estimate):
    """docs/BUDGET.md: both meters read live, with room for this job, before the first request"""
    if os.environ.get("GEMINI_BUDGET_SKIP") == "1": log("!!! GEMINI_BUDGET_SKIP=1: the money meters weren't read"); return 0
    try:
        need = min(run.P["max"], estimate * 2); ratio = B.gross_ratio(B.load_rows(), datetime.datetime.now()); code, msg = B.decide(B.cmd_status(), {"course": run.course, "chapters": ["recaps"], "net": round(need, 2), "gross": round(need * ratio, 2)})
    except B.Unreadable as e: log(f"STOP: the Gemini budget can't be read, so nothing was recorded.\n  {e}"); return B.UNREADABLE
    log(msg); return code

def main(plan):
    P = json.load(open(plan)); run = Run(P)
    if P["accept"]: run.accept(P["accept"]); run.write()
    if P.get("retake"): run.retake(P["retake"])
    if P["mode"] == "check":
        have = [h for h in run.items if os.path.exists(run.mp3(h)) and not run.rec(h).get("accepted")]; res = run.judge(have) if have else {}; bad = {h: [x for k in ("words", "sound", "voice") for x in r[k]] for h, r in res.items()}; bad = {h: f for h, f in bad.items() if f}
        for h, f in bad.items(): log(f"  {h}  {'; '.join(f)}\n      {run.items[h]['text']}")
        log(f"{len(have)} clips checked, {len(bad)} flagged, {len(run.items) - len(have) - len([h for h in P['accept'] if h in run.items])} lines with no clip or accepted by ear"); return 2 if bad else 0
    left = [h for h in run.todo() if not G.has_clip(run.key(h, run.rec(h)["take"])[0])]
    if left:
        code = guard(run, run.price(left))
        if code: return code
    try: run.record()
    finally:
        save(run.sp, run.state)
        if G.STATS["calls"]: G.log_usage(f"{run.course} recaps")
    C = run.write(); out = [h for h in run.items if h not in C]; ear = [h for h in run.items if h in C and run.rec(h).get("flags")]
    if P["prune"] and not run.stopped:
        old = [f for f in os.listdir(P["out"]) if re.fullmatch(r"[0-9a-f]{10}\.mp3", f) and f[:10] not in set(P["keep"])]
        for f in old: os.remove(os.path.join(P["out"], f))
        log(f"{len(old)} old clips deleted")
    log(f"\n{len(C)} clips in {os.path.join(P['out'], 'clips.json')}, {sum(x[0] for x in C.values()) / 60:.1f} minutes. ${run.spent():.2f} spent in this run")
    for t, L in (("Listen to these: the words are right, the voice or the pitch was flagged on every try", ear), ("Left out: no clean take, or never recorded", out)):
        if not L: continue
        log(f"{t} ({len(L)})")
        for h in L[:60]: log(f"  {h}  {'; '.join(run.rec(h).get('flags') or ['not recorded'])}\n      {run.items[h]['text']}")
        if len(L) > 60: log(f"  and {len(L) - 60} more")
    if run.stopped: log(run.stopped); return 3
    return 2 if out or ear else 0

if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__.split("\n\n")[0])
    sys.exit(main(sys.argv[1]))
