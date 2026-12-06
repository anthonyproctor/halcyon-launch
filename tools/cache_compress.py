"""Compress cached Gemini clips from WAV to lossless FLAC (2026-12-05).
The narration tools read a cached clip as <hash>.wav or <hash>.flac (gemini_tts.has_clip / read_clip), so a clip can be
compressed in place without a re-render ever noticing. Each clip is encoded with ffmpeg (flac, compression level 8), decoded
back, and its PCM md5 compared with the WAV's; only when they match is the WAV removed. New clips are still written as WAV.
usage: cache_compress.py (--all | --list FILE) [--dest DIR] [--dry-run] [--cache DIR]
  --list FILE  one cache hash per line (32 hex; a path or a name with .wav is fine too)
  --all        every <2 hex>/<hash>.wav in the cache
  --dest DIR   write the FLACs (and a copy of each .json meta) into DIR/<2 hex>/ instead of beside the WAV; the WAV is still
               removed from the cache once its FLAC is verified, so the clip leaves the live cache
  --dry-run    say what would happen, write and remove nothing"""
import argparse, hashlib, os, re, shutil, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gemini_tts as G  # noqa: E402

HEX = re.compile(r"[0-9a-f]{32}")


def pcm_md5(f):
    """md5 of the decoded samples (s16le, native rate and channels) plus the rate and channel count"""
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", f, "-f", "s16le", "-acodec", "pcm_s16le", "-"],
                         capture_output=True, check=True).stdout
    probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=sample_rate,channels",
                            "-of", "csv=p=0", f], capture_output=True, check=True, text=True).stdout.strip()
    return hashlib.md5(probe.encode() + b"|" + raw).hexdigest()


def find_wavs(cache, hashes=None):
    if hashes is not None:
        return [os.path.join(cache, h[:2], h + ".wav") for h in hashes]
    out = []
    for d in sorted(os.listdir(cache)):
        if not re.fullmatch(r"[0-9a-f]{2}", d) or not os.path.isdir(os.path.join(cache, d)): continue
        out += [os.path.join(cache, d, f) for f in sorted(os.listdir(os.path.join(cache, d))) if HEX.fullmatch(f[:-4] or "") and f.endswith(".wav")]
    return out


def read_list(path):
    hs = []
    for line in open(path):
        m = HEX.search(os.path.basename(line.strip()).lower())
        if m: hs.append(m.group(0))
    return list(dict.fromkeys(hs))


def compress_one(wav, dest=None, dry=False):
    """-> ("ok" | "missing" | "mismatch" | "dry", flac path, flac bytes). The WAV is removed only on "ok"."""
    h = os.path.basename(wav)[:-4]
    if not os.path.exists(wav): return "missing", None, 0
    out_dir = os.path.join(dest, h[:2]) if dest else os.path.dirname(wav)
    flac = os.path.join(out_dir, h + ".flac")
    if dry: return "dry", flac, 0
    os.makedirs(out_dir, exist_ok=True)
    tmp = flac + f".{os.getpid()}.tmp.flac"
    try:
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", wav, "-c:a", "flac", "-compression_level", "8", tmp], check=True)
        if pcm_md5(tmp) != pcm_md5(wav): return "mismatch", None, 0
        st = os.stat(wav); os.utime(tmp, (st.st_atime, st.st_mtime))  # keep the take's age: script_gate --since compares mtimes
        os.replace(tmp, flac)
    finally:
        if os.path.exists(tmp): os.remove(tmp)
    meta = wav[:-4] + ".json"
    if dest and os.path.exists(meta): shutil.copy2(meta, os.path.join(out_dir, h + ".json"))
    size = os.path.getsize(flac)
    os.remove(wav)
    return "ok", flac, size


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--list"); g.add_argument("--all", action="store_true")
    ap.add_argument("--dest"); ap.add_argument("--dry-run", action="store_true"); ap.add_argument("--cache", default=G.CACHE)
    a = ap.parse_args(argv)
    cache = os.path.expanduser(a.cache); dest = os.path.expanduser(a.dest) if a.dest else None
    wavs = find_wavs(cache, read_list(a.list) if a.list else None)
    have = [w for w in wavs if os.path.exists(w)]
    before = sum(os.path.getsize(w) for w in have)
    print(f"before: {len(have)} WAV clips, {before / 1e9:.3f} GB" + (f" ({len(wavs) - len(have)} listed hashes have no WAV)" if len(have) < len(wavs) else ""))
    counts, after = {}, 0
    for w in have:
        r, flac, size = compress_one(w, dest, a.dry_run)
        counts[r] = counts.get(r, 0) + 1; after += size
        if r == "mismatch": print(f"PCM md5 mismatch, WAV kept: {w}", file=sys.stderr)
    if a.dry_run:
        print(f"dry run: would compress {counts.get('dry', 0)} clips" + (f" into {dest}" if dest else " in place")); return 0
    print(f"after: {counts.get('ok', 0)} FLAC clips, {after / 1e9:.3f} GB" + (f" in {dest}" if dest else "")
          + (f"; {counts['mismatch']} mismatched, WAV kept" if counts.get("mismatch") else ""))
    return 1 if counts.get("mismatch") else 0


if __name__ == "__main__":
    sys.exit(main())
