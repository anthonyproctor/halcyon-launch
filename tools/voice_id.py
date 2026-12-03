"""Voice distinctness, measured: can a speaker-embedding model tell the characters apart from their lines alone? A stand in for the
"who's talking" listening test. Read only: it reads the page mp3s and word timings the renderer wrote and the page spec (data-who),
never renders, never calls Gemini or whisper, and writes only the report it is pointed at.

usage: python3 tools/voice_id.py <course|pmp> <chapters|all> [--edition story|study|both] [--min-s 2] [--out <prefix>]
  writes <prefix>.json (every number below) and <prefix>-characters.csv and <prefix>-pairs.csv (default prefix: voice-id-<course>);
  the embeddings go to $VOICE_ID_CACHE (default ~/Library/Caches/halcyon/voice_id), never beside the report

Model: ECAPA-TDNN speaker embeddings (speechbrain/spkrec-ecapa-voxceleb, 192 dims, 16 kHz; downloaded once to
~/.cache/speechbrain/ecapa). Deliberately not the WavLM model voice_gate.py uses, so this is a second opinion, not the gate
grading itself. Needs `pip install speechbrain` in .ttsvenv (it imports torchaudio).

Lines: every said line (pace_gate.load_chapter, pushed out to the voiced audio) of MIN_S or longer, from the chapter's page audio.
A take heard in both editions (same chapter, speaker and words) counts once.
  (a) speaker ID: each line goes to the nearest character centroid by cosine (its own line left out of its centroid). Book wide
      (every character with MIN_LINES or more lines is a candidate) and in scene (only the characters who speak within WINDOW
      lines of it on its page, plus the narrator). Per character accuracy and the confusion pairs.
  (b) pairs: cosine distance (1 - cosine) between the centroids of every two characters who speak within WINDOW lines of each other
      on a page, with how often they do.
  (c) drift: each chapter's centroid of a character against the centroid of the rest of the book (cosine), for characters with
      MIN_LINES lines in two or more chapters."""
import argparse, collections, csv, json, os, sys
import numpy as np

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import pace_gate as PG
import casting as CAST
VOICES = json.load(open(os.path.join(HERE, "gemini_voices.json")))

SR = 16000
MIN_S = 2.0
MIN_LINES = 3
WINDOW = 8
MODEL = "speechbrain/spkrec-ecapa-voxceleb"

_M = None
def model():
    global _M
    if _M is None:
        import logging, warnings
        warnings.filterwarnings("ignore"); logging.disable(logging.WARNING)
        from speechbrain.inference.speaker import EncoderClassifier
        _M = EncoderClassifier.from_hparams(source=MODEL, savedir=os.path.expanduser("~/.cache/speechbrain/ecapa"), run_opts={"device": "cpu"})
    return _M

def embed(a):
    """16 kHz float mono -> L2 normalized ECAPA embedding"""
    import torch
    with torch.no_grad(): e = model().encode_batch(torch.from_numpy(np.ascontiguousarray(a, np.float32))[None]).squeeze().numpy()
    return (e / (np.linalg.norm(e) + 1e-9)).astype(np.float32)

def decode16(path):
    import subprocess
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<i2").astype(np.float32) / 32768

def book_lines(course, chapters, editions, min_s=MIN_S, log=print):
    """-> lines [{ch, ed, pid, n (index on the page), who, text, tone, s, e}] and the speaking order per page for the scene window
    (every said line, short ones too). Each line of min_s or longer carries its audio in "a"."""
    out, order, seen = [], {}, set()
    for ch in chapters:
        for ed in editions:
            c = PG.load_chapter(course, ch, ed == "story", use_audio=False)
            if c is None: continue
            key = f"f{ch}{'s' if ed == 'story' else ''}"
            for pid, lines in c["pages"].items():
                mp3 = os.path.join(PG.audio_dir(course), "pages", key, pid + ".mp3")
                if not os.path.exists(mp3) or not lines: continue
                a = decode16(mp3); PG.refine_with_array(lines, a, SR)
                for L in lines:  # a narrator speaking as the hero (tools/casting.py) is the hero's voice by design: one speaker here, not a confusion pair
                    if L.get("who") == "narrator" and CAST.narrator_as(VOICES, course, ch): L["who"] = CAST.narrator_as(VOICES, course, ch)
                order[(ch, ed, pid)] = [L["who"] for L in lines]
                for n, L in enumerate(lines):
                    if L.get("dup") or not L.get("who"): continue
                    s, e = float(L["start"]), float(L["end"])
                    if e - s < min_s: continue
                    k = (ch, L["who"], " ".join(L["text"].split()).lower())
                    if k in seen: continue
                    seen.add(k)
                    out.append({"ch": ch, "ed": ed, "pid": pid, "n": n, "who": L["who"], "text": L["text"], "tone": L.get("tone"), "s": round(s, 3), "e": round(e, 3),
                                "a": a[int(s * SR):int(e * SR)]})
            log(f"{course} ch{ch} {ed}: {len(out)} lines so far")
    return out, order

def unit(v): return v / (np.linalg.norm(v) + 1e-9)

def scene_mates(L, order, window=WINDOW):
    seq = order.get((L["ch"], L["ed"], L["pid"]), [])
    return set(seq[max(0, L["n"] - window):L["n"] + window + 1]) - {L["who"]}

def analyze(lines, order, min_lines=MIN_LINES, window=WINDOW):
    """lines with "emb" -> the report dict ((a), (b), (c) above)"""
    by = collections.defaultdict(list)
    for L in lines: by[L["who"]].append(L)
    cands = sorted(w for w, xs in by.items() if len(xs) >= min_lines)
    E = {w: np.stack([x["emb"] for x in by[w]]) for w in cands}; S = {w: E[w].sum(0) for w in cands}
    C = {w: unit(S[w]) for w in cands}
    chars, conf, conf_scene = {}, collections.Counter(), collections.Counter()
    for w in cands:
        ok = ok_s = n_s = 0; wrong = collections.Counter()
        for k, x in enumerate(by[w]):
            own = unit(S[w] - x["emb"]) if len(by[w]) > 1 else C[w]
            sims = {v: float(x["emb"] @ (own if v == w else C[v])) for v in cands}
            best = max(sims, key=sims.get)
            if best == w: ok += 1
            else: wrong[best] += 1; conf[(w, best)] += 1
            mates = (scene_mates(x, order, window) | {"narrator"}) & set(cands) - {w}
            if mates:
                n_s += 1; bs = max(mates | {w}, key=lambda v: sims[v])
                if bs == w: ok_s += 1
                else: conf_scene[(w, bs)] += 1
        chars[w] = {"lines": len(by[w]), "acc": round(ok / len(by[w]), 3), "acc_scene": round(ok_s / n_s, 3) if n_s else None, "scene_lines": n_s,
                    "confused_as": wrong.most_common(3), "self_sim": round(float(np.mean([x["emb"] @ unit(S[w] - x["emb"]) for x in by[w]])) if len(by[w]) > 1 else 1.0, 3)}
    # (b) pairs who share a scene
    share = collections.Counter()
    for (ch, ed, pid), seq in order.items():
        for i, a in enumerate(seq):
            for b in seq[i + 1:i + 1 + window]:
                if a != b: share[tuple(sorted((a, b)))] += 1
    pairs = [{"a": a, "b": b, "shared": n, "dist": round(1 - float(C[a] @ C[b]), 3)} for (a, b), n in share.items() if a in C and b in C]
    pairs.sort(key=lambda p: p["dist"])
    # (c) drift by chapter
    drift = {}
    for w in cands:
        chs = collections.defaultdict(list)
        for x in by[w]: chs[x["ch"]].append(x["emb"])
        chs = {c: v for c, v in chs.items() if len(v) >= min_lines}
        if len(chs) < 2: continue
        tot = S[w]; d = {}
        for c, v in chs.items():
            rest = tot - np.sum(v, 0)
            d[c] = round(float(unit(np.sum(v, 0)) @ unit(rest)), 3)
        drift[w] = {"by_chapter": d, "min": min(d.values()), "min_ch": min(d, key=d.get), "median": round(float(np.median(list(d.values()))), 3)}
    tot = sum(c["lines"] for c in chars.values())
    return {"characters": chars, "pairs": pairs, "drift": drift,
            "confusions": [{"who": a, "as": b, "n": n} for (a, b), n in conf.most_common()],
            "confusions_scene": [{"who": a, "as": b, "n": n} for (a, b), n in conf_scene.most_common()],
            "overall": {"lines": tot, "characters": len(cands),
                        "acc": round(sum(c["acc"] * c["lines"] for c in chars.values()) / tot, 3) if tot else None,
                        "acc_mean_per_char": round(float(np.mean([c["acc"] for c in chars.values()])), 3) if chars else None,
                        "acc_scene": round(sum((c["acc_scene"] or 0) * c["scene_lines"] for c in chars.values()) / max(1, sum(c["scene_lines"] for c in chars.values())), 3)},
            "params": {"model": MODEL, "min_lines": min_lines, "window": window}}

def write(R, prefix, label):
    json.dump(R, open(prefix + ".json", "w"), indent=1)
    with open(prefix + "-characters.csv", "w", newline="") as f:
        w = csv.writer(f); w.writerow(["book", "speaker", "lines", "id_acc_book", "id_acc_scene", "top_confused_as", "self_sim", "drift_min", "drift_min_ch", "drift_median"])
        for who, c in sorted(R["characters"].items(), key=lambda kv: -kv[1]["lines"]):
            d = R["drift"].get(who, {})
            w.writerow([label, who, c["lines"], c["acc"], c["acc_scene"], "; ".join(f"{v} {n}" for v, n in c["confused_as"]), c["self_sim"], d.get("min"), d.get("min_ch"), d.get("median")])
    with open(prefix + "-pairs.csv", "w", newline="") as f:
        w = csv.writer(f); w.writerow(["book", "a", "b", "shared_windows", "centroid_cos_dist"])
        for p in R["pairs"]: w.writerow([label, p["a"], p["b"], p["shared"], p["dist"]])

def main():
    ap = argparse.ArgumentParser(description="Voice distinctness from speaker embeddings.")
    ap.add_argument("course"); ap.add_argument("chapters"); ap.add_argument("--edition", default="both", choices=["story", "study", "both"])
    ap.add_argument("--min-s", type=float, default=MIN_S); ap.add_argument("--out")
    a = ap.parse_args()
    chs = PG.parse_chapters(a.chapters, a.course); eds = ["story", "study"] if a.edition == "both" else [a.edition]
    lines, order = book_lines(a.course, chs, eds, a.min_s, log=lambda m: print(m, file=sys.stderr, flush=True))
    for k, L in enumerate(lines):
        L["emb"] = embed(L.pop("a"))
        if k % 200 == 0: print(f"embedded {k}/{len(lines)}", file=sys.stderr, flush=True)
    R = analyze(lines, order); R["course"] = a.course; R["chapters"] = chs; R["editions"] = eds
    prefix = a.out or f"voice-id-{a.course}"; write(R, prefix, a.course)
    emb_dir = os.path.expanduser(os.environ.get("VOICE_ID_CACHE", "~/Library/Caches/halcyon/voice_id")); os.makedirs(emb_dir, exist_ok=True)
    # bulky: a cache folder that isn't backed up
    np.savez_compressed(os.path.join(emb_dir, os.path.basename(prefix) + "-emb.npz"), emb=np.stack([L["emb"] for L in lines]) if lines else np.zeros((0, 192)),
                        meta=np.array(json.dumps([{k: v for k, v in L.items() if k != "emb"} for L in lines])))
    o = R["overall"]; print(f"{a.course}: {o['lines']} lines, {o['characters']} characters, speaker ID {o['acc']:.1%} book wide, {o['acc_scene']:.1%} in scene")

if __name__ == "__main__":
    main()
