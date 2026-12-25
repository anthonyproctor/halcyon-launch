"""AUDIO_V3 final pass for one chapter edition (tools/add_stings.sh calls it when AUDIO_V3=1; docs/NARRATION_GATES.md "AUDIO_V3").
usage: python3 tools/master_v3.py <audio/.../full-chNN.mp3> [--keep-src]      (run from the repo root, like add_stings.sh)

Input: the chapter the renderer just wrote. With AUDIO_V3=1 render_pages_gemini.py leaves a lossless copy beside the mp3
(full-chNN.v3src.flac), which is used when it is there, so the speech is encoded once, not twice. It is deleted after a good master
(--keep-src keeps it). A file that already carries the halcyon_layout tag and has no lossless copy is refused: it was mastered already.

Output, written over the mp3, at 44.1 kHz mono 192 kbps CBR:
  HEAD_S room tone, the open sting (at 0.7, as add_stings.sh plays it), STING_GAP_S, the chapter, the close sting (0.7), TAIL_S room tone
  room tone under all of it (pink noise, ROOM_DBFS RMS, a fixed seed), so no pause is digital zero
  except inside a <!--hold:N--> silence (the halcyon_holds tag on the lossless copy): the room tone fades out before it and back in after
  gain to LUFS integrated, then a true peak limiter (4x oversampled) with its ceiling under TP_DBTP; the encoded mp3 is measured again
  and the pass repeats with a lower ceiling or a gain correction until it is inside TP_DBTP and within 0.3 LU of LUFS (8 tries);
  still outside after 8 tries: the mp3 is left as it was, and the exit code is 3 (narrate_*.sh then stop before syncing)
  everything up to the limiter is 32 bit float, so the limiter sees the real peaks
  an ID3 tag halcyon_layout = {"v": 3, "head": seconds before the chapter's first sample, "tail": seconds after its last, "sr"}
book_marks.mjs, book_text.mjs and pace_gate.py read that tag, so word timings still land on the right words after the head padding.
Prints one line: integrated loudness, LRA, true peak, head and tail."""
import json, os, re, subprocess, sys, tempfile

import numpy as np

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio_v3 as A3

SR = A3.OUT_SR

def decode(path, gain=1.0):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<f4").astype(np.float32) * np.float32(gain)

PINK_BLOCK = 1 << 21  # 47.6 s at 44.1 kHz
def pink(n, dbfs, seed=0):
    """deterministic pink noise (1/f power) at dbfs RMS. Made once as a PINK_BLOCK long circular FFT block and tiled: an FFT the
    length of a whole chapter (about 1.6e8 samples, rarely a fast size) took over 20 minutes in pocketfft's Bluestein setup
    (2026-11-29, Hearth ch1 study). An irfft block is periodic, so the tiles join without a seam; a repeat every 47 s at -70 dBFS
    is not audible"""
    if n <= 0: return np.zeros(0, np.float32)
    m = PINK_BLOCK
    rng = np.random.default_rng(seed); X = np.fft.rfft(rng.standard_normal(m))
    f = np.fft.rfftfreq(m, 1 / SR); X[1:] /= np.sqrt(f[1:] / 100.0); X[0] = 0
    x = np.fft.irfft(X, m); x /= np.sqrt(np.mean(x ** 2)) + 1e-12
    return np.resize((x * 10 ** (dbfs / 20)).astype(np.float32), n)

def quiet_holds(room, holds, head):
    """room tone with true silence for each hold ([start s, seconds] in the chapter; the chapter starts at head): gone for the whole
    hold, faded over HOLD_FADE_S on each side. No holds: the same array, untouched"""
    if not holds: return room
    room = room.copy(); f = int(round(A3.HOLD_FADE_S * SR))
    for s, d in holds:
        a, b = int(round((head + s) * SR)), min(len(room), int(round((head + s + d) * SR))); room[a:b] = 0
        x = max(0, a - f); room[x:a] *= np.linspace(1, 0, a - x, dtype=np.float32); y = min(len(room), b + f); room[b:y] *= np.linspace(0, 1, y - b, dtype=np.float32)
    return room

def write_f32(a, path):
    """32 bit float WAV, unclipped: the limiter must see the peaks the gain made (an int16 file squared off anything over full
    scale before alimiter could catch it)"""
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_f32le", path],
                   input=np.ascontiguousarray(a, "<f4").tobytes(), check=True)

def measure(path):
    """ebur128 on a file -> (integrated LUFS, LRA, true peak dBTP)"""
    err = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    s = err[err.rfind("Summary:"):]
    g = lambda pat: float(re.search(pat, s).group(1))
    return g(r"I:\s+(-?[\d.]+) LUFS"), g(r"LRA:\s+([\d.]+) LU"), g(r"Peak:\s+(-?[\d.]+|-inf) dBFS")

def layout_audio(speech):
    so, sc = decode("audio/sting-open.mp3", 0.7), decode("audio/sting-close.mp3", 0.7)
    z = lambda s: np.zeros(int(round(s * SR)), np.float32)
    parts = [z(A3.HEAD_S), so, z(A3.STING_GAP_S)]; head = sum(len(p) for p in parts) / SR
    parts += [speech, sc, z(A3.TAIL_S)]; tail = (len(sc) + len(parts[-1])) / SR
    return np.concatenate(parts), round(head, 4), round(tail, 4)

def master(mp3, keep_src=False):
    src = re.sub(r"\.mp3$", "", mp3) + ".v3src.flac"
    if not os.path.exists(src):
        if A3.layout_of(mp3): sys.exit(f"{mp3} is mastered already (halcyon_layout tag) and has no {os.path.basename(src)}: re-render it first")
        src = mp3
    try: title = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags=title", "-of", "json", mp3],
                                           capture_output=True, text=True).stdout)["format"]["tags"]["title"]
    except Exception: title = None
    speech = decode(src)
    a, head, tail = layout_audio(speech)
    tmp = tempfile.mkdtemp(prefix="master-v3-"); raw = os.path.join(tmp, "raw.wav")
    write_f32(a, raw); I0, _, _ = measure(raw)
    gain_db, ceil_db = A3.LUFS - I0, A3.TP_DBTP - 0.6
    room = quiet_holds(pink(len(a), A3.ROOM_DBFS), A3.holds_of(src), head)
    out = os.path.join(tmp, "out.mp3"); tag = json.dumps({"v": 3, "head": head, "tail": tail, "sr": SR}, separators=(",", ":"))
    for attempt in range(8):
        pre = os.path.join(tmp, "pre.wav"); write_f32(a * np.float32(10 ** (gain_db / 20)) + room, pre)
        lim = f"aresample={SR * 4},alimiter=limit={10 ** (ceil_db / 20):.5f}:attack=1:release=60:level=false,aresample={SR}"
        cmd = ["ffmpeg", "-loglevel", "error", "-y", "-i", pre, "-af", lim, "-ac", "1", "-ar", str(SR), "-c:a", "libmp3lame", "-b:a", f"{A3.OUT_KBPS}k",
               "-id3v2_version", "3", "-metadata", f"{A3.LAYOUT_TAG}={tag}"] + (["-metadata", f"title={title}"] if title else [])
        subprocess.run(cmd + [out], check=True)
        I, LRA, TP = measure(out)
        ok_tp, ok_i = TP <= A3.TP_DBTP, abs(I - A3.LUFS) <= 0.3
        if ok_tp and ok_i: break
        print(f"  master try {attempt + 1}: I {I:.1f} LUFS, TP {TP:.1f} dBTP, ceiling {ceil_db:.2f}, gain {gain_db:.2f}", file=sys.stderr, flush=True)
        if not ok_tp: ceil_db -= (TP - A3.TP_DBTP) + 0.2
        if not ok_i: gain_db += A3.LUFS - I
    ok = ok_tp and ok_i
    if ok:  # outside target: the chapter mp3 and its lossless source stay as the renderer left them, and the caller exits nonzero
        os.replace(out, mp3)
        if src != mp3 and not keep_src: os.remove(src)
    for f in os.listdir(tmp): os.remove(os.path.join(tmp, f))
    os.rmdir(tmp)
    print(f"{'mastered' if ok else 'NOT MASTERED'} {mp3}: I {I:.1f} LUFS, LRA {LRA:.1f} LU, TP {TP:.1f} dBTP, head {head:.2f} s, tail {tail:.2f} s, tries {attempt + 1}"
          + ("" if ok else f" (OUTSIDE TARGET {A3.LUFS} LUFS +-0.3, TP <= {A3.TP_DBTP} dBTP; file left unmastered)"), file=sys.stdout if ok else sys.stderr)
    return {"I": I, "LRA": LRA, "TP": TP, "head": head, "tail": tail, "ok": ok}

if __name__ == "__main__":
    args = [x for x in sys.argv[1:] if not x.startswith("--")]
    if len(args) != 1: sys.exit(__doc__.split("\n\n")[0])
    sys.exit(0 if master(args[0], keep_src="--keep-src" in sys.argv)["ok"] else 3)
