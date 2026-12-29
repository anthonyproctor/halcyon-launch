"""Bring Two Minutes Dead's approved pictures into this checkout, and write where they go.
usage: python3 tools/heist_art.py [--art DIR] [--dry-run]
  --art   the picture folder (default ~/Library/Caches/halcyon/scratch/heist/art). It's only read: chosen/<id>.jpg, placements.json, and the alt text in prompts*.json

chosen/cover.jpg         -> courses/heist/art/cover.jpg          1200x500
chosen/chNN-banner.jpg   -> courses/heist/art/full-chNN.jpg      1200x480
chosen/fNpN.jpg          -> courses/heist/art/scenes/fNpN.jpg    1280x440
chosen/<person>.jpg      -> courses/heist/cast/<person>.jpg      400x400   (the ids in courses/heist/cast.js)
Progressive JPEG at quality 82, the same as Caution Three's. Scenes are cut a little above the middle, so nobody loses the top of their head, and
the rest from the middle; for one that needs something else, put the id in LOW below or in chosen/crop.json with a number from 0 (top) to 1 (bottom), e.g. {"f1p3": 0.2}. Then it writes courses/heist/alt.js (what each picture shows), courses/heist/art-places.js
(which paragraph each scene picture comes after, by the paragraph's first and last words) and assets.js, and lists what's missing. Run it as often as you like: a picture
that hasn't changed isn't written again. It stops, and writes nothing, when a placement doesn't match exactly one paragraph of the chapter as it reads now.
Needs Pillow and node."""
import argparse, glob, io, json, os, re, subprocess, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REFS = {"tommy", "bar", "ambulance", "chair"}  # painted only to keep other pictures alike; the app doesn't show them
SIZE = {"cover": (1200, 500), "banner": (1200, 480), "scene": (1280, 440), "cast": (400, 400)}
QUALITY = 82
TOP = {"scene": .15}  # where the cut sits, 0 (keep the top) to 1 (keep the bottom), .5 for the rest: a middle cut took the tops of heads off the scenes
LOW = {"f7p11": .5, "f8p4": .5, "f12p2": .4, "f12p10": .5}  # these have something at the bottom that has to stay
# the book as it reads now, and for each placement how many paragraphs of its page match (1 is right)
NODE = """global.window=global;const fs=require("fs"),run=f=>(0,eval)(fs.readFileSync(f,"utf8")),O=()=>HalcyonOrder;run("order.js");run("courses/heist/meta.js");run("courses/heist/cast.js");
for(const f of fs.readdirSync("courses/heist/full").sort())if(/^ch\\d+\\.js$/.test(f))run("courses/heist/full/"+f);const D=HALCYON_DATA.heist,st={picks:{},flags:{},m:{trust:50,conf:50,health:50},score:0,dom:{},quiz:null};
const page=(c,p)=>p==="open"?c.opening:p==="end"?c.closing(st,{},{}):/^b/.test(p)?(O().between(c).find(b=>b.pid===p)||{}).text:(s=>s&&s.text(st,{},{}))(c.scenes.find(s=>s.id===p));
const P=JSON.parse(fs.readFileSync(0,"utf8")).map(([id,n,p,a,b])=>{const c=D.full.find(x=>x.num===n),T=c&&page(c,p);return [id,T?T.map(O().picPlain).filter(t=>t&&t.startsWith(a)&&t.endsWith(b)).length:0]});
console.log(JSON.stringify({cast:D.cast.map(p=>p.id),chapters:D.full.map(c=>c.num),match:P}))"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--art", default="~/Library/Caches/halcyon/scratch/heist/art"); ap.add_argument("--dry-run", action="store_true")
    g = ap.parse_args(); art = os.path.expanduser(g.art); C = os.path.join(ROOT, "courses", "heist"); load = lambda p: json.load(open(p, encoding="utf8"))
    tidy = lambda t: " ".join(re.sub(r"^\[PROP ?\]\s*", "", t).split())
    places = [[p["id"], p["chapter"], p["page"], tidy(p["paragraph_starts"]), tidy(p["paragraph_ends"])] for p in load(os.path.join(art, "placements.json"))]
    B = json.loads(subprocess.run(["node", "-e", NODE], cwd=ROOT, input=json.dumps(places), capture_output=True, text=True, check=True).stdout)
    bad = [f"{i} ({n} paragraphs match)" for i, n in B["match"] if n != 1]
    if bad: sys.exit("these placements don't match exactly one paragraph any more, so nothing was written. Fix their words in placements.json: " + ", ".join(bad))
    scenes = [p[0] for p in places]; crop_file = os.path.join(art, "chosen", "crop.json"); crop = load(crop_file) if os.path.exists(crop_file) else {}

    def place(i):
        """(kind, path in the checkout) for a picture id, or None when the book has no place for it"""
        if i == "cover": return "cover", "courses/heist/art/cover.jpg"
        m = re.fullmatch(r"ch(\d\d)-banner", i)
        if m and int(m[1]) in B["chapters"]: return "banner", f"courses/heist/art/full-ch{m[1]}.jpg"
        if i in scenes: return "scene", f"courses/heist/art/scenes/{i}.jpg"
        return ("cast", f"courses/heist/cast/{i}.jpg") if i in B["cast"] else None

    alt = {}
    for p in [os.path.join(art, "prompts.json")] + sorted(glob.glob(os.path.join(art, "prompts-ch*.json"))):
        for x in (load(p)["images"] if os.path.exists(p) else []):
            if x.get("alt") and place(x["id"]): alt[x["id"]] = " ".join(x["alt"].split())
    dash = [i for i, t in alt.items() if re.search("[\u2013\u2014]| - ", t)]
    if dash: sys.exit("a dash in the alt text of " + ", ".join(dash) + ": fix it in the prompts file")
    noalt = [i for i in ["cover"] + scenes + [f"ch{n:02d}-banner" for n in B["chapters"]] if i not in alt]

    wrote, same, stray = [], 0, []
    for p in sorted(glob.glob(os.path.join(art, "chosen", "*.jpg"))):
        i = os.path.basename(p)[:-4]; at = place(i)
        if not at:
            if i not in REFS: stray.append(i)
            continue
        kind, rel = at; im = ImageOps.exif_transpose(Image.open(p)).convert("RGB"); w, h = SIZE[kind]
        if im.width < w or im.height < h: print(f"!! {i} is only {im.width}x{im.height}, smaller than {w}x{h}: it will look soft")
        out = io.BytesIO(); ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(.5, float(crop.get(i, LOW.get(i, TOP.get(kind, .5)))))).save(out, "JPEG", quality=QUALITY, progressive=True, optimize=True)
        dst = os.path.join(ROOT, rel)
        if os.path.exists(dst) and open(dst, "rb").read() == out.getvalue(): same += 1; continue
        wrote.append((rel, len(out.getvalue()) // 1024))
        if not g.dry_run: os.makedirs(os.path.dirname(dst), exist_ok=True); open(dst, "wb").write(out.getvalue())
    if not g.dry_run:
        js = lambda v: json.dumps(v, ensure_ascii=False); num = lambda k: [int(n) if n.isdigit() else n for n in re.split(r"(\d+)", k)]
        L = ",\n".join(f" {js(k)}:{js(v)}" for k, v in sorted(alt.items(), key=lambda x: num(x[0])) if place(k)[0] in ("banner", "scene"))
        open(os.path.join(C, "alt.js"), "w", encoding="utf8").write("// What each banner and scene picture shows, for a reader who can't see it (engine.js artAlt), by picture id. Written by tools/heist_art.py from the picture briefs.\n"
            "(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{};(D.heist=D.heist||{}).alt={\n" + L + "\n};})();\n")
        by = {}
        for i, n, pg, a, b in places: by.setdefault(n, {}).setdefault(pg, []).append([i, a, b])
        rows = ",\n".join(f" {n}:{{\n" + ",\n".join(f"  {js(pg)}:[" + ",\n   ".join(js(x) for x in L) + "]" for pg, L in P.items()) + "}" for n, P in sorted(by.items()))
        open(os.path.join(C, "art-places.js"), "w", encoding="utf8").write("// Which paragraph each scene picture comes right after: chapter, page (open, a decision's id, a story page's id or end), then [picture id, how the paragraph starts, how it ends].\n"
            "// The words are the anchor (order.js pictures): change the start or the end of one of these paragraphs and tests/art_places.test.mjs fails until the words here match again.\n"
            "// Written by tools/heist_art.py from placements.json.\n"
            "(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{};(D.heist=D.heist||{}).places={\n" + rows + "\n};})();\n")
        print(subprocess.run(["node", "tools/asset_manifest.mjs"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip(), "in assets.js")
    for rel, k in wrote: print(("would write " if g.dry_run else "wrote ") + f"{rel} ({k} KB)")
    print(f"{len(wrote)} written, {same} already there" + (f"; pictures the book has no place for: {', '.join(stray)}" if stray else ""))
    if noalt: print("no alt text: " + ", ".join(noalt))
    have = lambda i: os.path.exists(os.path.join(ROOT, place(i)[1])) or (g.dry_run and os.path.exists(os.path.join(art, "chosen", i + ".jpg")))
    need = {"cover": ["cover"], "portraits": B["cast"], "banners": [f"ch{n:02d}-banner" for n in B["chapters"]], "scenes": scenes}; miss = {k: [i for i in ids if not have(i)] for k, ids in need.items()}
    for k, ids in need.items(): print(f"{k}: {len(ids) - len(miss[k])} of {len(ids)}" + (f". Missing: {', '.join(miss[k])}" if miss[k] else ", all in"))
    # what tests/book_features.test.mjs has to say about it
    gaps = {"portraits": miss["portraits"], "banners": [int(i[2:4]) for i in miss["banners"]], "scenes": []}
    for n in B["chapters"]:
        ids = [p[0] for p in places if p[1] == n]; no = [i for i in ids if i in miss["scenes"]]; gaps["scenes"] += [n] if ids and no == ids else no
    say = lambda k: '"all"' if len(miss[k]) == len(need[k]) else json.dumps(gaps[k])
    L = [f"{k}: {say(k)}," for k in ("portraits", "banners", "scenes") if miss[k]] + (['cover: "all",'] if miss["cover"] else [])
    print("heist's picture lines in GAPS (tests/book_features.test.mjs) should now be: " + (" ".join(L) if L else "none, take them out"))
    print("Then bump CACHE in sw.js, so phones get the new list.")


if __name__ == "__main__": main()
