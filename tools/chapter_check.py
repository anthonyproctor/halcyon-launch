"""Chapter check (after a recording, free): the checks a chapter has to pass before anybody is told it's done. Reads what the recording left behind; nothing is rendered or bought.
usage: .ttsvenv/bin/python tools/chapter_check.py <course> <n> <work folder>      work: study.json, story.json (tools/pages.mjs) and performances.json (the best takes step)
FAILS on
  words     a page missing words (the renderer's own coverage gate)
  who       a line in the wrong person's voice
  take      a performance whose best take is still badly off: a jump inside a speech or a passage, a rushed line, an answer that comes too late (SEVERE), or more than SHARE of them weak at all
  joins     the narrator more than JOIN_BAD semitones away from himself from one passage to the next
  gaps      measured on the finished pages: two lines touching, an answer outside REPLY, a hole beside the narration
  sound     mood_sound.py: moods that don't lean the way they're marked, paragraphs that jump
Weak takes kept because somebody listened and said yes (ear) are listed and don't count. exit 0 passed, 5 failed, 2 couldn't be read."""
import json, os, re, sys
import numpy as np
sys.dont_write_bytecode = True; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); os.chdir(os.path.dirname(HERE))
import gemini_tts as G, mood_sound as MS
SHARE, JOIN_BAD, REPLY, BESIDE = 0.08, 6.0, (0.02, 1.7), (0.15, 1.8)
SEVERE = re.compile(r"who:|not heard|couldn't be cut")
def severe(why):
    if SEVERE.search(why): return True
    st = [abs(float(x)) for x in re.findall(r"([+-]\d+\.\d) st", why)]; pc = [float(x) for x in re.findall(r"x(\d\.\d\d)", why)]
    return max(st, default=0) >= 7 or max((max(x, 1 / x) for x in pc if x), default=1) >= 2.2
def gaps(course, key, S):
    """[(page, seconds, what, line)] that are out of range, and how many were measured"""
    bad, n, d = [], 0, os.path.join(G.CACHE, "pages", f"{course}-audio-{key}")
    for pid, segs in S["pages"].items():
        try: at = {x["i"]: x for x in json.load(open(f"{d}/{pid}.json"))["spans"]}
        except OSError: continue
        spoken = [i for i, s in enumerate(segs) if "t" in s]
        for a, b in zip(spoken, spoken[1:]):
            p, q = segs[a], segs[b]
            if not (p.get("talk") or q.get("talk")) or a not in at or b not in at or any(s.get("scene") or s.get("hold") or s.get("sfx") for s in segs[a + 1:b]): continue
            if not all(x.get("talk") or x.get("psg") for x in (p, q)) or (p.get("talk") or p["psg"])[0].split(".")[0] != (q.get("talk") or q["psg"])[0].split(".")[0]: continue
            g = at[b]["s"] - at[a]["e"]; lo, hi = REPLY if p.get("talk") and q.get("talk") else BESIDE; n += 1
            if not lo <= g <= hi: bad.append((pid, round(g, 2), "answer" if p.get("talk") and q.get("talk") else "beside the narration", q["t"][:44]))
    return bad, n
def main():
    C, n, W = sys.argv[1], int(sys.argv[2]), sys.argv[3]; fail, note = [], []; A = json.load(open(W + "/performances.json")) if os.path.exists(W + "/performances.json") else None
    if A is None: fail.append("take: no best takes step was run")
    else:
        weak = [x for x in A if not x["ok"]]; mine = [x for x in weak if not x["ear"]]
        for x in weak: (fail if not x["ear"] and any(severe(w) for w in x["why"]) else note).append(f"take: {x['id']} {x['text'][:40]!r}: {'; '.join(x['why'])}" + (" (kept by ear)" if x["ear"] else ""))
        if len(mine) > max(2, SHARE * len(A)): fail.append(f"take: {len(mine)} of {len(A)} performances are weak")
    for e in ("study", "story"):
        S = json.load(open(f"{W}/{e}.json")); key = f"f{n}" + ("s" if e == "story" else "")
        try: r = json.load(open(os.path.join(G.CACHE, "reports", f"{C}-audio-{key}.json")))
        except OSError: print(f"couldn't read the {e} edition's report"); sys.exit(2)
        for pid in r["gate"]["coverage_fail_pages"]: fail += [f"words: {e} {pid} {x['v']}: {x['src'][:60]!r} heard as {x['heard'][:60]!r}" for x in r["pages"][pid]["coverage_fail"]]
        bad, k = gaps(C, key, S); note.append(f"gaps: {e}, {k} measured beside talk, {len(bad)} out of range"); fail += [f"gaps: {e} {pid} {g} s, {what}, before {t!r}" for pid, g, what, t in bad]
        m = MS.chapter(C, n, e == "story", None, f"{W}/{e}.json"); print(f"-- how it sounds, {e}"); MS.show(m)
        fail += [f"sound: {e}, {x} doesn't lean the way it's marked" for x, y in m["moods"].items() if y["verdict"].startswith("SOUNDS")]
        J = [x for x in m.get("steps", []) if x["jump"]]; big = [x for x in J if abs(x["st"]) >= MS.BIG_ST]
        if big or len(J) > max(1, MS.JUMPS * len(m.get("steps", []))): fail.append(f"sound: {e}, {len(J)} of {len(m['steps'])} neighboring paragraphs jump, the biggest {max(J, key=lambda x: abs(x['st']))['st']:+.1f} st")
        for x in m.get("joins", []): (fail if abs(x["st"]) >= JOIN_BAD else note).append(f"joins: {e} {x['st']:+.1f} st into {x['text']!r}")
    fail = list(dict.fromkeys(fail)); print("-- to know"); [print("  ", x) for x in dict.fromkeys(note)]; print(f"-- {'FAILED, ' + str(len(fail)) + ' things' if fail else 'PASSED'}"); [print("  ", x) for x in fail]
    sys.exit(5 if fail else 0)
if __name__ == "__main__": main()
