"""Cut a book's "Play the first page" clip on the Welcome page (welcome.html) from its recorded chapter 1.
usage: python3 tools/make_welcome.py <course> [--from "words"] [--to "words"] [--audio DIR] [--wav out.wav] [--dry-run]
  --from / --to  start at / end after these words of the opening, as they're printed (the end must close a sentence)
  --audio DIR    a checkout that has the mp3s, when this one doesn't (they live on R2, not in git)
  --wav          also write the clip to a file, to listen to

A clip isn't a file of its own. It's a start and an end inside the opening page's recording, which is already on the audio host: the row in
welcome.html names the take (courses/<id>/audio/pages/f1/open.<hash>.mp3, the hash from audio-manifest.json) and plays from `from` to `to`.
So re-recording chapter 1 changes the take, and the clip has to be made again: run this after tools/r2_sync.py has uploaded the chapter.

It starts at the first words of the story (after "Chapter one" and the title) and ends 20 to 40 seconds later on a finished sentence: the end
of a paragraph if one falls in that window, the latest one that does, else the latest sentence. Word times come from the page's timings.json.
The end sits in the silence after the last word, with room for the player, which only looks at the clock about four times a second.
Read what it prints: whether the words give something away is a person's call. A book that isn't on the page yet gets a card, a line in the
invite form and its exam's owner in the "aren't affiliated" line. No network and no paid calls."""
import argparse, difflib, hashlib, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LO, HI, SR = 20.0, 40.0, 24000
NODE = """global.window=global;const fs=require("fs"),run=f=>(0,eval)(fs.readFileSync(f,"utf8"));["order.js","courses.js"].forEach(run);
const c=HALCYON_COURSES.find(x=>x.id===process.argv[1]);if(!c)process.exit(3);global.HALCYON_DATA=global.HALCYON_DATA||{};
[c.root+"cast.js",c.root+"full/ch01.js"].forEach(run);const D=HALCYON_DATA[c.id],ch=D.full.find(x=>x.num===1),
o=typeof ch.opening==="function"?ch.opening({flags:{},picks:{},m:{}},{},{}):ch.opening;
const h=(D.cast||[]).find(p=>p.speaker===c.hero||p.name.split(" ")[0]===c.hero);
console.log(JSON.stringify({opening:o,hero:h?h.name:c.hero,cert:c.title,title:c.full_title,body:c.certBody}))"""


def key(w): return re.sub(r"[^a-z0-9]", "", w.lower().replace("’", "'"))


def book(course):
    r = subprocess.run(["node", "-e", NODE, course], cwd=ROOT, capture_output=True, text=True)
    if r.returncode: sys.exit(f"can't read {course}'s chapter 1: {r.stderr.strip()[-300:] or 'no such course'}")
    return json.loads(r.stdout)


def words(opening):
    """[(word as printed, ends a sentence, ends a paragraph)]"""
    out = []
    for p in opening:
        for part in re.split(r"</p>\s*<p>", p):
            t = re.sub(r"<!--.*?-->|<prop\b.*?</prop>", " ", part, flags=re.S)
            t = re.sub(r"<[^>]+>", "", t).replace("&amp;", "and")
            L = [w for w in re.split(r"\s+", t) if key(w)]
            for i, w in enumerate(L): out.append((w, bool(re.search(r"[.!?][\"'”’)]*$", w)), i == len(L) - 1))
    return out


def timed(T, B):
    """the opening's words with their times: [(word, sentence end, paragraph end, start, end)], start None where a word has no time"""
    a, b = [key(w[0]) for w in B], [key(w[0]) for w in T]; out = [[*w, None, None] for w in B]
    for i, j, n in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(n): out[i + k][3:5] = T[j + k][1:3]
    hit = sum(w[3] is not None for w in out)
    if hit < 0.9 * len(out): sys.exit(f"only {hit} of {len(out)} opening words are in timings.json: chapter 1's text changed since it was recorded. Record it first")
    return out


def find(W, phrase, last):
    P = [key(x) for x in phrase.split() if key(x)]; K = [key(w[0]) for w in W]
    at = [i for i in range(len(K) - len(P) + 1) if K[i:i + len(P)] == P]
    if len(at) != 1: sys.exit(f'"{phrase}" is in the opening {len(at)} times: give words that are there once')
    return at[0] + (len(P) - 1 if last else 0)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("course"); ap.add_argument("--from", dest="a"); ap.add_argument("--to", dest="b"); ap.add_argument("--audio", default=ROOT)
    ap.add_argument("--wav"); ap.add_argument("--dry-run", action="store_true"); g = ap.parse_args()
    d = "audio/v2" if g.course == "pmp" else f"courses/{g.course}/audio"; rel = f"{d}/pages/f1/open.mp3"; tj = os.path.join(ROOT, d, "pages/f1/timings.json")
    if g.course == "pmp": sys.exit("the first PMP book is retired; its clip stays as it is")
    if not os.path.exists(tj): sys.exit(f"{g.course}: chapter 1 isn't recorded yet (no {d}/pages/f1/timings.json)")
    take = json.load(open(os.path.join(ROOT, "audio-manifest.json")))["files"].get(rel)
    if not take: sys.exit(f"{rel} isn't in audio-manifest.json, so it isn't on the audio host: run tools/r2_sync.py for this chapter first")
    mp3 = os.path.join(g.audio, rel)
    if not os.path.exists(mp3): sys.exit(f"no {mp3}: pass --audio a checkout that has the mp3s (or tools/r2_sync.py --pull)")
    md5 = hashlib.md5(open(mp3, "rb").read()).hexdigest()[:12]
    if md5 != take: sys.exit(f"{rel} on disk is take {md5}, the manifest plays {take}: sync the audio first, so the clip is cut from the take people hear")
    B = book(g.course); T = json.load(open(tj))["open"]["w"]; W = timed(T, words(B["opening"]))
    i = find(W, g.a, False) if g.a else 0
    while W[i][3] is None: i += 1
    if i and not W[i - 1][1]: sys.exit(f'"{W[i][0]}" isn\'t the start of a sentence')
    at = W[i][3]
    if g.b: j = find(W, g.b, True)
    else:
        ok = [k for k in range(i, len(W)) if W[k][1] and W[k][4] is not None and LO <= W[k][4] - at <= HI]
        if not ok: sys.exit(f"no sentence ends {LO:.0f} to {HI:.0f} seconds in: pick one with --to")
        j = max([k for k in ok if W[k][2]] or ok)
    if not W[j][1]: sys.exit(f'"{W[j][0]}" doesn\'t end a sentence: a clip ends on a finished one')
    if W[j][4] is None: sys.exit(f'"{W[j][0]}" has no time in timings.json: end on another sentence')
    nxt = next((w[3] for w in W[j + 1:] if w[3] is not None), W[j][4] + 2); prev = max([t[2] for t in T if t[2] <= at] or [0])
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", mp3, "-t", str(nxt + 1), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    import numpy as np
    x = np.frombuffer(raw, "<i2").astype(float) / 32768; hop = SR // 100; e = np.sqrt([np.mean(x[k:k + hop] ** 2) + 1e-12 for k in range(0, len(x) - hop, hop)])
    db = 20 * np.log10(e); quiet = lambda s: db[min(len(db) - 1, max(0, int(s * 100)))] < -45  # a word's time can stop before its last sound does
    end = W[j][4]
    while end < nxt - .05 and not all(quiet(end + k / 100) for k in range(8)): end += .01
    room = nxt - end; to = round(end + min(.4, room / 2), 1); fr = round(max(prev + (at - prev) / 2, at - .25), 1); n = to - fr
    said = " ".join(w[0] for w in W[i:j + 1])
    print(f"{g.course}: {fr} to {to}, {n:.1f} s, {room:.2f} s of quiet after the last word\n\n{said}\n")
    if not LO - .5 <= n <= HI + .8: print(f"!! {n:.1f} s: a clip is {LO:.0f} to {HI:.0f} seconds")
    if to + .3 > nxt: print("!! the next sentence starts right after this one, and the player can run up to a quarter second past the end: pick another --to")
    if g.wav: subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(fr), "-to", str(to), "-i", mp3, g.wav], check=True)
    if g.dry_run: return
    p = os.path.join(ROOT, "welcome.html"); H = open(p, encoding="utf8").read(); q = lambda s: json.dumps(s, ensure_ascii=False)
    clip = f'clip:{{url:A+"{rel[:-4]}.{take}.mp3", from:{fr:g}, to:{to:g}, src:"Chapter 1, the opening page"}}}}'
    row = re.compile(r'^( *\{id:"' + g.course + r'",.*?)clip:(?:null|\{[^}]*\})\}(,?)[^\n]*$', re.M)
    if row.search(H): H = row.sub(lambda m: m[1] + clip + m[2], H, count=1)
    else:
        H, k = re.subn(r"(  var BOOKS = \[\n)", lambda m: m[1] + f'    {{id:{q(g.course)}, hero:{q(B["hero"])}, cert:{q(B["cert"])}, {clip},\n', H, count=1)
        assert k == 1, "welcome.html has no BOOKS list"
        if f'<option value="{g.course}">' not in H: H = H.replace('<option value="any">Any of them</option>\n', f'<option value="any">Any of them</option>\n          <option value="{g.course}">{B["title"]} ({B["cert"]})</option>\n', 1)
        for body in [B["body"]] if isinstance(B["body"], str) else B["body"]:
            if body and body not in re.search(r"aren't affiliated with.*", H)[0]: H = H.replace(", or the FAA,", f", the FAA, or {body},", 1)
        print("It had no card on the Welcome page, so it has one now. Look at the page.")
    open(p, "w", encoding="utf8").write(H); print("welcome.html is updated. If this book had no clip before, take welcome out of its GAPS in tests/book_features.test.mjs.")


if __name__ == "__main__": main()
