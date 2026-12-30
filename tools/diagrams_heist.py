#!/usr/bin/env python3
"""Two Minutes Dead's teaching drawings: courses/heist/figs/dia-h<chapter>-<name>.svg, and where each one goes in its lesson.
usage: python3 tools/diagrams_heist.py          write the svgs, and put each drawing's line in its chapter (again, if it's there already)
       python3 tools/diagrams_heist.py --dry    check everything, write nothing
All 360 wide with type of 18 or more, so it's 16 px or better on a phone. Wine, brass and cream, each file with its own card and its own dark version.
A drawing isn't read aloud: say="" keeps its words out of the narration, and pause="0" (tools/pages.mjs) keeps it from adding a pause, so a lesson
that's already recorded keeps its timings. The words each drawing goes right after (the last argument of fig) have to be in the chapter once.
Then: node tools/asset_manifest.mjs, node --test tests/heist_figs.test.mjs. Needs Pillow and a Mac's Arial to measure the words."""
import html, math, os, re, sys
from math import sin, cos, radians as rad
from PIL import ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, "courses", "heist", "figs")
F = {0: ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 100), 1: ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 100)}
# wine = the main thing, gold = look here, rose and sand = quiet fills. winet and goldt are the same two as text; on and ong are text on a wine or a gold fill
CSS = """.bg{fill:#faf3ea;stroke:#dccbb8;stroke-width:2}.card{fill:#fffcf8;stroke:#dccbb8;stroke-width:1.5}.sand{fill:#ecdfc9}.rose{fill:#ecd2c8}.wine{fill:#7a2438}.gold{fill:#dda63f}.ink{fill:#2b1a1e}.mut{fill:#665257}.winet{fill:#7a2438}.goldt{fill:#875100}.on{fill:#fff7ef}.ong{fill:#2b1a1e}.si{stroke:#2b1a1e}.sw{stroke:#7a2438}.sg{stroke:#b87a14}.sm{stroke:#94807a}
@media (prefers-color-scheme:dark){.bg{fill:#231b1d;stroke:#4b3b3f}.card{fill:#30262a;stroke:#56454a}.sand{fill:#4a402f}.rose{fill:#5a3c44}.wine{fill:#a13b54}.gold{fill:#dda63f}.ink{fill:#f7ece6}.mut{fill:#c9b8b6}.winet{fill:#f3adb9}.goldt{fill:#f0c26e}.si{stroke:#f7ece6}.sw{stroke:#e08397}.sg{stroke:#dda63f}.sm{stroke:#a08d8b}}
.l{fill:none;stroke-linecap:round;stroke-linejoin:round}"""
r1 = lambda v: ("%.1f" % v).rstrip("0").rstrip(".")
P = lambda z: " ".join(f"{r1(x)},{r1(y)}" for x, y in z)
M, X, DIV = "\u2212", "\u00d7", "\u00f7"  # minus, times, divide


class D:
    def __init__(s, name, title, h, alt, after):
        s.name, s.title, s.h, s.alt, s.after, s.b, s.tx = name, title, h, alt, after, [], []; s.t(16, 33, title, b=1, z=21)

    def t(s, x, y, m, c="ink", a="start", b=0, z=18):
        w = F[b].getlength(m) * z / 100; x0 = x - (w / 2 if a == "middle" else w if a == "end" else 0); s.tx.append((m, x0, y - .74 * z, x0 + w, y + .2 * z))
        s.b.append(f'<text x="{r1(x)}" y="{r1(y)}" class="{c}" font-size="{z}"' + (f' text-anchor="{a}"' if a != "start" else "") + (' font-weight="700"' if b else "") + f">{html.escape(m, quote=False)}</text>"); return w

    def rect(s, x, y, w, h, c, r=0, sw=0, dash=""): s.b.append(f'<rect x="{r1(x)}" y="{r1(y)}" width="{r1(w)}" height="{r1(h)}"' + (f' rx="{r}"' if r else "") + f' class="{c}"' + (f' stroke-width="{sw}"' if sw else "") + (f' stroke-dasharray="{dash}"' if dash else "") + "/>")
    def line(s, z, c="si", w=2.5, dash=""): s.b.append(f'<polyline points="{P(z)}" class="l {c}" stroke-width="{w}"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>")
    def poly(s, z, c): s.b.append(f'<polygon points="{P(z)}" class="{c}"/>')
    def circ(s, x, y, r, c, w=0): s.b.append(f'<circle cx="{r1(x)}" cy="{r1(y)}" r="{r1(r)}" class="{c}"' + (f' stroke-width="{w}"' if w else "") + "/>")

    def head(s, x, y, t, c, k=12):
        q, p = cos(t), sin(t); s.poly([(x, y), (x - k * q - k * .55 * p, y - k * p + k * .55 * q), (x - k * q + k * .55 * p, y - k * p - k * .55 * q)], c)

    def arrow(s, *z, c="w", w=3.5, k=12, dash=""):
        """an arrow through these points: c is w wine, g gold, i ink or m muted"""
        st, fl = {"w": ("sw", "winet"), "g": ("sg", "goldt"), "i": ("si", "ink"), "m": ("sm", "mut")}[c]; (x1, y1), (x2, y2) = z[-2:]; t = math.atan2(y2 - y1, x2 - x1)
        s.line([*z[:-1], (x2 - k * .8 * cos(t), y2 - k * .8 * sin(t))], st, w, dash); s.head(x2, y2, t, fl, k)

    def box(s, x, y, w, h, lines, c="wine", r=7, z=18):
        """a filled box with its words in the middle; the first line's bold"""
        L = [lines] if isinstance(lines, str) else lines; tc = {"wine": "on", "gold": "ong"}.get(c, "ink"); s.rect(x, y, w, h, c, r); y0 = y + h / 2 + z * .36 - (len(L) - 1) * 11
        for i, m in enumerate(L): s.t(x + w / 2, y0 + i * 22, m, tc, "middle", i == 0, z)

    def tick(s, x, y, c="sw"): s.line([(x - 8, y), (x - 2, y + 7), (x + 9, y - 8)], c, 4)
    def cross(s, x, y, c="sg", k=8): s.line([(x - k, y - k), (x + k, y + k)], c, 4); s.line([(x + k, y - k), (x - k, y + k)], c, 4)

    def bad(s):
        L = [f'{s.name}: "{m}" runs off, {x0:.0f},{y0:.0f},{x1:.0f},{y1:.0f}' for m, x0, y0, x1, y1 in s.tx if x0 < 11 or x1 > 349 or y0 < 6 or y1 > s.h - 7]
        for i, a in enumerate(s.tx):
            for b in s.tx[i + 1:]:
                if a[1] < b[3] + 3 and b[1] < a[3] + 3 and a[2] < b[4] and b[2] < a[4]: L.append(f'{s.name}: "{a[0]}" hits "{b[0]}"')
        if any(c in s.title + s.alt + "".join(m[0] for m in s.tx) for c in '\u2013\u2014<>"`'): L.append(f"{s.name}: a dash, a bracket or a quote mark")
        return L

    def svg(s): return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 {s.h}" width="360" height="{s.h}" role="img" aria-label="{html.escape(s.title)}" font-family="Arial, Helvetica, sans-serif"><style>{CSS}</style>'
                        f'<rect x="1" y="1" width="358" height="{s.h - 2}" rx="12" class="bg"/>' + "".join(s.b) + "</svg>\n")
    def prop(s): return f'<prop type="img" src="courses/heist/figs/dia-{s.name}.svg" title="Diagram: {s.title}" alt="{s.alt}" w="360" h="{s.h}" say="" pause="0"></prop>'


A = []
def fig(name, title, h, alt, after):
    def go(fn): d = D(name, title, h, alt, after); fn(d); A.append(d); return fn
    return go


# ---- chapter 1
@fig("h1-charter", "Whose say is it?", 420, "The sponsor is at the top. The sponsor pays, and answers for it, and signs the project charter. The charter names the project manager and says what they can decide. An arrow goes back up from the project manager to the sponsor, for anything over the limit. At the bar the limit is $500. Under $500, decide it yourself. Over $500, send it up, with the choices and your pick.",
     "a few people who can change the money, the dates or the direction.`")
def _(d):
    d.box(16, 50, 262, 58, ["Sponsor", "pays, and answers for it"]); d.arrow((147, 110), (147, 142)); d.t(160, 132, "signs", "winet")
    d.poly([(16, 146), (256, 146), (278, 168), (278, 236), (16, 236)], "card"); d.line([(256, 146), (256, 168), (278, 168)], "sm", 1.5)
    d.t(30, 171, "Project charter", b=1); d.t(30, 195, "names the PM, and says", "mut"); d.t(30, 217, "what they can decide", "mut")
    d.line([(204, 170), (212, 162), (217, 174), (226, 164), (232, 173), (244, 166)], "sw", 2.5); d.arrow((147, 238), (147, 270)); d.box(16, 274, 262, 46, "Project manager")
    d.arrow((280, 297), (318, 297), (318, 79), (282, 79), c="g", w=4.5, k=15); d.t(16, 350, "Under $500: decide it.", b=1); d.t(16, 376, "Over $500: send it up, with", "goldt", b=1); d.t(16, 400, "the choices and your pick.", "goldt", b=1)


@fig("h1-hybrid", "One plan, two ways of working", 418, "Two rows in one plan. The top row is predictive: wiring, then pipes, then the sink, in one straight line that's locked. The bottom row is agile: the menu goes around three times, and it's better every time. A gold line joins the pipes to the menu. That's where they touch, because four pipes means four beers on tap. Both rows together are hybrid.",
     "More than half of the exam is agile or hybrid.`")
def _(d):
    d.rect(12, 48, 336, 102, "card", 8); d.t(22, 71, "Predictive", "winet", b=1); d.t(116, 71, "plan it, lock it")
    for i, m in enumerate(("Wiring", "Pipes", "Sink")): d.box(22 + i * 113, 86, 88, 46, m); (i < 2 and d.arrow((112 + i * 113, 109), (133 + i * 113, 109), k=11))
    d.line([(179, 134), (179, 238)], "sg", 5, "1 9"); d.rect(12, 160, 336, 60, "sand", 8); d.t(22, 184, "Where they touch:", "goldt", b=1); d.t(22, 208, "4 pipes, so 4 beers on tap")
    d.rect(12, 230, 336, 130, "card", 8); d.t(22, 253, "Agile", "winet", b=1); d.t(74, 253, "try it, see, do it better")
    for i in range(3):
        x, y, r = 66 + i * 113, 308, 33; z = [(x + r * sin(rad(t)), y - r * cos(rad(t))) for t in range(35, 330, 8)]; d.line(z, "sg", 4.5); d.head(x + r * sin(rad(349)), y - r * cos(rad(349)), rad(-8), "goldt", 15); d.t(x, y + 1, "Menu", a="middle", b=1); d.t(x, y + 20, str(i + 1), a="middle")
        if i < 2: d.arrow((x + 42, y), (x + 71, y), c="g", k=11)
    d.t(16, 390, "Both, in one plan: hybrid", b=1, z=19)


@fig("h1-sprint", "Once around a sprint", 452, "The product backlog is a list, most important first. The top of it goes into sprint planning: one goal, and a few jobs. Then there's a standup every day, fifteen minutes or less. At the end there's a review, where you show the finished thing, and what people say changes the backlog. Then there's a retrospective, where the team looks at how it works. Then it goes around again. A sprint is a month or less, and usually two weeks.",
     "Then there's a retrospective, where the team looks at how it's been working, and picks something to fix.`")
def _(d):
    d.rect(12, 48, 336, 92, "card", 8); d.t(22, 71, "Product backlog", b=1); d.t(22, 95, "most important", "mut"); d.t(22, 117, "on top", "mut")
    for i, c in enumerate(("gold", "gold", "rose", "rose")): d.rect(194, 58 + i * 19, 142 - i * 18, 14, c, 3)
    d.arrow((76, 142), (76, 176)); d.t(90, 165, "the top few", "winet")
    d.box(12, 180, 148, 78, ["Planning", "one goal,", "a few jobs"]); d.box(200, 180, 148, 78, ["Standup", "every day, 15", "minutes or less"])
    d.box(200, 298, 148, 78, ["Review", "show it, and", "hear about it"]); d.box(12, 298, 148, 78, ["Retrospective", "how do we", "work better?"])
    d.arrow((162, 219), (197, 219)); d.arrow((250, 260), (250, 295)); d.arrow((198, 337), (163, 337)); d.arrow((86, 296), (86, 261))
    d.arrow((348, 337), (354, 337), (354, 158), (300, 158), (300, 143), c="g", w=3.5)
    d.t(180, 285, "again", "winet", "middle"); d.t(16, 406, "What they say changes the list.", "goldt", b=1); d.t(16, 434, "A month or less, usually 2 weeks.", b=1)


# ---- chapter 2
def ways(n): return n * (n - 1) // 2
assert ways(4) == 6 and ways(6) == 15
@fig("h2-channels", "Two more people, a lot more talk", 372, "Two groups of dots, with a line for every pair. 4 people make 6 lines. 6 people make 15 lines. It's the number of people, times that number less one, divided by two. 4 times 3 is 12, and half of it is 6. 6 times 5 is 30, and half of it is 15.",
     "and that's why a bar gets loud.`")
def _(d):
    for cx, n in ((96, 4), (264, 6)):
        d.rect(cx - 84, 48, 164 if n == 4 else 168, 226, "card", 8); z = [(cx + 56 * sin(rad(360 / n * i + (45 if n == 4 else 0))), 118 - 56 * cos(rad(360 / n * i + (45 if n == 4 else 0)))) for i in range(n)]
        for i in range(n):
            for j in range(i): d.line([z[i], z[j]], "sg", 2.5)
        for q in z: d.circ(*q, 9, "wine")
        d.t(cx, 208, f"{n} people", a="middle"); d.t(cx, 232, f"{ways(n)} lines", "goldt", "middle", 1, 21); d.t(cx, 260, f"{n} {X} {n - 1} {DIV} 2", a="middle")
    d.t(16, 304, "Communication channels:", b=1); d.t(16, 330, f"n {X} (n {M} 1) {DIV} 2", b=1, z=21); d.t(16, 356, "n is how many people there are", "mut")


@fig("h2-routes", "Three ways to tell them", 408, "Three rows. Interactive is an arrow going both ways between you and them. It's live, and it's for urgent, touchy, or when you need an answer. Push is an arrow from you to them, like an email. You know that it went, and that's all. Pull is news that you put up, and an arrow from them, because they come and get it. It's for lots of people, and no hurry.",
     "It's no good for \"get out.\"`")
def _(d):
    def man(x, y, c="wine"): d.circ(x, y - 12, 9, c); d.poly([(x - 15, y + 18), (x - 12, y + 2), (x + 12, y + 2), (x + 15, y + 18)], c)
    for y, m, a, b in ((48, "Interactive", "Live. Urgent, touchy, or you", "need an answer"), (166, "Push", "You send it. You know it went,", "and that's all you know"), (284, "Pull", "You put it up. They come and", "get it. Lots of people, no hurry")):
        d.rect(12, y, 336, 110, "card", 8); d.t(22, y + 24, m, "winet", b=1, z=19); d.t(22, y + 75, a); d.t(22, y + 97, b); yy = y + 30
        man(180, yy); d.t(158, yy + 9, "you", "mut", "end"); man(282, yy, "gold"); d.t(302, yy + 9, "them", "mut")
        if m == "Interactive": d.arrow((262, yy - 8), (201, yy - 8), c="g"); d.arrow((201, yy + 9), (262, yy + 9), c="g")
        if m == "Push": d.arrow((201, yy), (262, yy), c="g")
        if m == "Pull": d.rect(200, yy - 17, 34, 32, "sand", 3); [d.line([(206, yy - 9 + i * 8), (228, yy - 9 + i * 8)], "sm", 2) for i in range(3)]; d.arrow((265, yy), (238, yy), c="g")


@fig("h2-gap", "Now, and where we need them", 398, "Five levels, going up: unaware, resistant, neutral, supportive and leading. Vera is resistant now, and we need her at supportive, so there's an arrow up. The fire inspector is neutral, and that's where we need them, so there's no arrow. The beer company is unaware, and we need them at supportive. The gap between now and where you need them is your job. Nobody here has to be leading. PMI's matrix marks them C for current and D for desired.",
     "<tr><td>Landlord</td><td>Supportive</td><td>Supportive</td></tr></table></prop>`")
def _(d):
    L = ["Leading", "Supportive", "Neutral", "Resistant", "Unaware"]; Y = {m: 100 + i * 42 for i, m in enumerate(L)}; Xs = (150, 220, 312)
    for i, m in enumerate(L): d.rect(12, Y[m] - 19, 336, 38, "card" if i % 2 else "sand", 6); d.t(20, Y[m] + 6, m)
    for x, who, now, to in ((Xs[0], "Vera", "Resistant", "Supportive"), (Xs[1], "Inspector", "Neutral", "Neutral"), (Xs[2], "Beer co.", "Unaware", "Supportive")):
        d.t(x, 70, who, a="middle", b=1)
        if now == to: d.circ(x, Y[to], 12, "gold"); d.circ(x, Y[to], 12, "l sw", 4)
        else: d.arrow((x, Y[now] - 13), (x, Y[to] + 14), c="g", w=4.5, k=14); d.circ(x, Y[to], 12, "gold"); d.circ(x, Y[now], 10, "l sw", 4)
    d.circ(27, 312, 9, "l sw", 4); d.t(44, 318, "now (C)"); d.circ(137, 312, 11, "gold"); d.t(155, 318, "we need them (D)")
    d.t(16, 350, "The gap is your job.", "goldt", b=1); d.t(16, 376, "Neutral's fine for an inspector.")


# ---- chapter 3
PV1, PV2 = 110000 / 1.1, 121000 / 1.1 ** 2; assert round(PV1) == round(PV2) == 100000 and round(PV1 + PV2 - 150000) == 50000 and round(200 / 150, 2) == 1.33
@fig("h3-patio", "Later money shrinks", 446, "The patio's money, shown as bars. $110,000 comes in after one year. Divide by 1.1 one time, and it's worth $100,000 today. $121,000 comes in after two years. Divide by 1.1 twice, and it's worth $100,000 today, too. Together that's $200,000 of money in, in today's dollars. The patio costs $150,000 today. What's left over is $50,000, and that's the net present value, NPV.",
     "take the bigger NPV, even if it runs longer. The years are already in there.`")
def _(d):
    k = 1.55
    for y, m, v, how in ((48, "In 1 year", 110, f"{DIV} 1.1"), (148, "In 2 years", 121, f"{DIV} 1.1, {DIV} 1.1")):
        d.t(16, y + 18, m, b=1); d.rect(16, y + 26, v * k, 28, "rose", 4); d.t(24, y + 46, f"${v},000"); d.t(22 + v * k + 8, y + 46, how, "goldt", b=1)
        d.rect(16, y + 58, 100 * k, 28, "wine", 4); d.t(24, y + 78, "$100,000", "on", b=1); d.t(16 + 100 * k + 10, y + 78, "today", "winet", b=1)
    d.line([(16, 252), (344, 252)], "sm", 1.5); d.t(16, 278, "All of it in today's money, at 10 percent", z=18)
    d.rect(16, 290, 100 * k, 32, "wine", 4); d.rect(18 + 100 * k, 290, 100 * k, 32, "wine", 4); d.t(24, 312, "$100,000 in", "on", b=1); d.t(26 + 100 * k, 312, "$100,000 in", "on", b=1)
    d.rect(16, 328, 150 * k, 32, "sand", 4); d.t(24, 350, "$150,000 out", b=1); d.rect(18 + 150 * k, 328, 50 * k, 32, "gold", 4); d.t(18 + 175 * k, 350, "$50,000", "ong", "middle", 1, 18)
    d.t(16, 392, "NPV: $50,000", "goldt", b=1, z=21); d.t(16, 420, "Over zero, so it's worth doing.")


@fig("h3-wbs", "All of it, and nothing extra", 424, "A work breakdown structure for the bar. At the top is one box, open the bar. Under it are three: the room, the drinks and the papers. Under each of those are three work packages. The room has wiring, pipes and trash. The drinks have menu, taps and training. The papers have license, inspection and permit. All nine are work packages. Trash, training and permit are gold, because they're the ones people forget. The pieces add up to 100 percent of the work, and nothing extra.",
     "It's always the stuff at the edges.`")
def _(d):
    d.box(100, 48, 160, 42, "Open the bar"); d.line([(180, 92), (180, 108)], "sm", 2.5); d.line([(64, 124), (64, 108), (296, 108), (296, 124)], "sm", 2.5); d.line([(180, 108), (180, 124)], "sm", 2.5)
    for i, (h, L) in enumerate((("Room", ("Wiring", "Pipes", "Trash")), ("Drinks", ("Menu", "Taps", "Training")), ("Papers", ("License", "Inspection", "Permit")))):
        x = 12 + i * 116; d.box(x, 124, 104, 40, h, "rose")
        d.line([(x + 4, 164), (x + 4, 290)], "sm", 2.5)
        for j, m in enumerate(L): d.line([(x + 4, 194 + j * 48), (x + 12, 194 + j * 48)], "sm", 2.5); d.box(x + 10, 176 + j * 48, 98, 36, m, "gold" if j == 2 else "card")
    d.t(180, 336, "all nine: work packages, each owned", "mut", "middle"); d.rect(16, 352, 18, 18, "gold", 3); d.t(42, 367, "the ones people forget", "goldt", b=1); d.t(16, 402, "It adds up to 100 percent.", b=1, z=19)


@fig("h3-stacey", "How clear is it?", 456, "A square, called the Stacey matrix. Going up, people agree less on what they want. Going to the right, you're less sure how to do it. In the bottom left corner, everybody agrees and you know how. That's simple, like the gas line, so plan it and do it. In the top right corner, nobody agrees and nobody knows how. That's chaos, so do one small thing to steady it, and look again. In between is complicated or complex, like the menu, and that's where short turns pay off.",
     "In between is where it's complicated, or complex, and that's where short turns pay off.`")
def _(d):
    x, y, w, h = 40, 76, 306, 268; d.t(40, 66, "Nobody agrees on what they want", "mut"); d.rect(x, y, w, h, "wine", 6)
    def arc(R, c): d.poly([(x, y + h)] + [(x + R * w * sin(rad(t)), y + h - R * h * cos(rad(t))) for t in range(0, 91, 5)], c)
    arc(1.0, "rose"); arc(.5, "gold")
    d.t(52, 300, "Simple", "ong", b=1, z=20); d.t(52, 324, "plan it: gas line", "ong"); d.t(66, 140, "Complicated,", b=1, z=20); d.t(66, 164, "complex", b=1, z=20); d.t(66, 190, "short turns: the menu")
    d.t(336, 102, "Chaos", "on", "end", 1, 20); d.t(336, 126, "steady it", "on", "end")
    d.arrow((26, 344), (26, 78), c="m"); d.arrow((40, 358), (344, 358), c="m"); d.t(40, 382, "We know how", "mut"); d.t(346, 382, "Nobody knows how", "mut", "end"); d.t(16, 417, "Bottom left: everybody agrees,", b=1); d.t(16, 440, "and we know how.", b=1)


# ---- chapter 4
O_, M_, P_ = 4, 7, 16; assert (O_ + 4 * M_ + P_) / 6 == 8 and (O_ + M_ + P_) / 3 == 9 and (P_ - O_) / 6 == 2
@fig("h4-three", "The bad day pulls it up", 398, "A line of hours from 4 to 16. If it goes well it's 4, most likely it's 7, and if it goes badly it's 16. Beta, or PERT, is 4, plus 4 times 7, plus 16, divided by 6. That's 8. Triangular is 4 plus 7 plus 16, divided by 3. That's 9. Both answers are to the right of 7, because the bad day is so far out. The standard deviation is 16 less 4, divided by 6. That's 2, so beta is 8, give or take 2, and that's from 6 to 10.",
     "At seven hours and one minute, you're a liar.`")
def _(d):
    Xx = lambda v: 34 + (v - 4) * 24.4; y = 146
    d.rect(Xx(6), y - 14, Xx(10) - Xx(6), 28, "sand", 4); d.line([(Xx(4), y), (Xx(16), y)], "si", 3)
    for v, a, b in ((4, "goes", "well"), (7, "most", "likely"), (16, "goes", "badly")):
        d.circ(Xx(v), y, 10, "wine"); xx, an = (16, "start") if v == 4 else (344, "end") if v == 16 else (Xx(v) , "middle"); d.t(xx, 72, a, "mut", an); d.t(xx, 92, b, "mut", an); d.t(xx if v != 7 else Xx(7), 120, str(v), "winet", an, 1, 21)
    for v in (8, 9): d.poly([(Xx(v), y + 13), (Xx(v) - 9, y + 30), (Xx(v) + 9, y + 30)], "gold")
    d.t(Xx(8) - 2, y + 50, "8", "goldt", "middle", 1, 21); d.t(Xx(9) + 2, y + 50, "9", "goldt", "middle", 1, 21); d.t(Xx(8) - 16, y + 50, "beta", "goldt", "end", 1); d.t(Xx(9) + 18, y + 50, "triangular", "goldt", b=1)
    d.rect(12, 212, 336, 58, "card", 8); d.t(22, 235, "Beta (PERT): likely counts 4 times", b=1); d.t(22, 259, f"(4 + 4 {X} 7 + 16) {DIV} 6 = 8")
    d.rect(12, 276, 336, 58, "card", 8); d.t(22, 299, "Triangular: a plain average", b=1); d.t(22, 323, f"(4 + 7 + 16) {DIV} 3 = 9")
    d.t(16, 360, f"Standard deviation: (16 {M} 4) {DIV} 6 = 2", b=0, z=18); d.t(16, 384, "So it's 8, give or take 2 (shaded).", b=1)


NET = {"Permit": (2, []), "Pipes": (5, ["Permit"]), "Paint": (3, ["Permit"]), "Stools": (1, ["Pipes", "Paint"]), "Inspect": (1, ["Stools"])}
ES = {}; [ES.__setitem__(k, max([ES[p] + NET[p][0] for p in v[1]] or [0])) for k, v in NET.items()]; assert ES["Inspect"] + 1 == 9 and ES["Stools"] - ES["Paint"] - 3 == 2
@fig("h4-float", "The longest line sets the date", 392, "The same five jobs, drawn along a line of 9 days. The permit is days 1 and 2. Then the pipes take 5 days, the stools take 1, and the inspection takes 1. That's the critical path, 9 days with no float. The paint starts after the permit, too, and it takes 3 days. Then there are 2 empty days before the stools. That's the float. By the pipes it's 2 plus 5 plus 1 plus 1, which is 9. By the paint it's 2 plus 3 plus 1 plus 1, which is 7.",
     "Those two days are called float. Some people say slack.`")
def _(d):
    k = 36; Xx = lambda v: 18 + v * k
    for v in range(10): d.line([(Xx(v), 100), (Xx(v), 238)], "sm", 1, "2 5")
    for v in range(1, 10): d.t(Xx(v) - k / 2, 258, str(v), "mut", "middle")
    d.t(16, 280, "days", "mut")
    for n in ("Permit", "Pipes", "Stools", "Inspect"): d.rect(Xx(ES[n]) + 1, 108, NET[n][0] * k - 2, 50, "wine", 5)
    d.t(Xx(1), 139, "Permit", "on", "middle", 1); d.t(Xx(4.5), 139, "Pipes 5", "on", "middle", 1)
    d.t(Xx(7.5) - 14, 92, "Stools", a="end", b=1); d.line([(Xx(7.5) - 9, 86), (Xx(7.5), 86), (Xx(7.5), 104)], "sm", 2)
    d.t(348, 66, "Inspect", a="end", b=1); d.line([(Xx(8.5), 72), (Xx(8.5), 104)], "sm", 2)
    d.rect(Xx(2) + 1, 178, 3 * k - 2, 46, "rose", 5); d.t(Xx(3.5), 207, "Paint 3", a="middle", b=1); d.rect(Xx(5) + 2, 179, 2 * k - 4, 44, "l sg", 5, 3, "6 6"); d.t(Xx(6), 207, "float 2", "goldt", "middle", 1)
    d.t(16, 312, "Pipes: 2 + 5 + 1 + 1 = 9 days", "winet", b=1); d.t(16, 335, "The critical path. A day late here", ); d.t(16, 356, "is a day late.", ); d.t(16, 380, "Paint: 2 + 3 + 1 + 1 = 7 days", "goldt", b=1)


@fig("h4-buffers", "Put spare time where it shows", 446, "Two plans, 15 days each. In the first, three jobs say 5 days each, but each one is 3 days of work with 2 days of hidden padding. In the second, the three jobs are 3 honest days each, and the 6 spare days are together at the end. That's the project buffer, and it protects the date. A real plan often keeps less than all of it. A side job joins the main line before the last job, and it has a small buffer of its own where it joins. That's the feeding buffer.",
     "Little ones go where a side line joins the main one, and those are feeding buffers.`")
def _(d):
    k = 21.6; Xx = lambda v: 18 + v * k
    d.t(16, 66, "Hidden in every job", b=1)
    for i in range(3): d.rect(Xx(i * 5), 78, 3 * k - 1, 42, "wine", 4); d.t(Xx(i * 5 + 1.5), 105, "3", "on", "middle", 1); d.rect(Xx(i * 5 + 3), 78, 2 * k - 3, 42, "sand", 4); d.t(Xx(i * 5 + 4), 105, "+2", "mut", "middle", 1)
    d.t(16, 160, "Out in the open", b=1)
    for i in range(3): d.rect(Xx(i * 3), 172, 3 * k - 2, 42, "wine", 4); d.t(Xx(i * 3 + 1.5), 199, "3", "on", "middle", 1)
    d.rect(Xx(9), 172, 6 * k, 42, "gold", 4); d.t(Xx(12), 188 + 11, "Buffer 6", "ong", "middle", 1)
    d.rect(Xx(1), 246, 3 * k - 2, 40, "rose", 4); d.t(Xx(2.5), 272, "3", a="middle", b=1); d.rect(Xx(4), 246, 2 * k - 2, 40, "gold", 4); d.t(Xx(5), 272, "2", "ong", "middle", 1); d.arrow((Xx(6), 266), (Xx(6) + 14, 266), (Xx(6) + 14, 217), c="i", w=3)
    d.t(16, 310, "side job", "mut"); d.t(Xx(7) + 4, 272, "it joins here", "mut")
    d.t(16, 344, "Project buffer:", "goldt", b=1); d.t(150, 344, "protects the date"); d.t(16, 370, "Feeding buffer:", "goldt", b=1); d.t(156, 370, "where a side job"); d.t(156, 392, "joins the main line"); d.t(16, 424, "A real plan often keeps less than all 6.", "mut")


@fig("h4-sooner", "Two ways to go faster", 424, "The same three jobs, three times. As planned, the pipes take 5 days, the sign 2 and the tables 2, one after another. That's 9 days. Crashing: pay $1,000 more, and the sign takes 1 day, so it's 8 days. It costs money. Fast tracking: start the tables before the sign is done, so they overlap by a day, and it's 8 days. It adds risk. Only crash what's on the critical path, and buy the cheapest day first.",
     "If the first job's there to find out whether you got it wrong, let it finish.`")
def _(d):
    k = 34; Xx = lambda v: 20 + v * k
    def row(y, h, cap, L, end, c):
        d.t(16, y, h, b=1, z=19); d.t(346, y, f"{end} days", "winet" if end == 9 else "goldt", "end", 1, 19)
        for m, a, w, dy, f in L: d.rect(Xx(a), y + 10 + dy, w * k - 2, 34, f, 4); d.t(Xx(a + w / 2) - 1, y + 33 + dy, m, "on" if f == "wine" else "ong" if f == "gold" else "ink", "middle", 1)
        d.line([(Xx(9), y + 8), (Xx(9), y + 50 + max(q[3] for q in L))], "sm", 2, "3 5"); cap and d.t(16, y + 68 + max(q[3] for q in L), cap, c)
    row(66, "As planned", "", [("Pipes", 0, 5, 0, "wine"), ("Sign", 5, 2, 0, "rose"), ("Tables", 7, 2, 0, "sand")], 9, ""); row(146, "Crash it", "Pay $1,000 more. It costs money.", [("Pipes", 0, 5, 0, "wine"), ("$", 5, 1, 0, "gold"), ("Tables", 6, 2, 0, "sand")], 8, "goldt")
    row(252, "Fast track it", "Overlap them. It adds risk.", [("Pipes", 0, 5, 0, "wine"), ("Sign", 5, 2, 0, "rose"), ("Tables", 6, 2, 38, "sand")], 8, "goldt")
    d.t(16, 388, "Crash only the critical path,", b=1); d.t(16, 411, "and buy the cheapest day first.", b=1)


# ---- chapter 5
assert 24 / 6 == 4 and 12 / 6 == 2
@fig("h5-wip", "Full means finish one", 410, "A Kanban board with three columns: to do, doing and done. Over doing it says limit 3, and there are three cards in it, so it's full. A gold card in to do has to wait. When the column's full, help finish one. Under it is Little's Law. 24 jobs going, and 6 finished a week, is 4 weeks each. 12 going, and 6 a week, is 2 weeks each.",
     "and nobody's worked any harder. That's Little's Law.`")
def _(d):
    for i, (h, n) in enumerate((("To do", 3), ("Doing", 3), ("Done", 2))):
        x = 12 + i * 114; d.rect(x, 48, 108, 226, "card", 8); d.t(x + 54, 71, h, a="middle", b=1)
        if i == 1: d.rect(x + 14, 80, 80, 24, "wine", 12); d.t(x + 54, 98, "limit 3", "on", "middle", 1)
        for j in range(n): wait = i == 0 and j == 0; d.rect(x + 12, 114 + j * 50, 84, 40, "gold" if wait else "wine" if i == 1 else "sand", 5); wait and d.t(x + 54, 140, "wait", "ong", "middle", 1)
        i == 2 and [d.tick(x + 54, 134 + j * 50) for j in range(2)]
    d.t(180, 296 + 4, "It's full, so help finish one.", "goldt", "middle", 1, 19)
    d.rect(12, 314, 336, 84, "sand", 8); d.t(22, 338, "Little's Law", b=1); d.t(22, 363, f"24 going {DIV} 6 a week = 4 weeks each"); d.t(22, 387, f"12 going {DIV} 6 a week = 2 weeks each", b=0)


@fig("h5-map", "Draw a line for the first release", 384, "A story map. Along the top are the steps a customer goes through: walk in, sit down, order. Under each step hang the stories, best ones first. Under walk in are front door and then sign. Under sit down are stools and then booths. Under order are one beer and then cocktails. A line goes across under the first row. Above it, front door, stools and one beer, is the first release. It has something from every step. Below the line is later.",
     "and it'll show you if you've built a beautiful front door, and no bar.`")
def _(d):
    d.t(16, 62, "What the customer does, in order", "mut"); d.rect(12, 124, 336, 82, "sand", 8)
    for i, (h, a, b) in enumerate((("Walk in", "Front door", "Sign"), ("Sit down", "Stools", "Booths"), ("Order", "One beer", "Cocktails"))):
        x = 18 + i * 110; d.box(x, 74, 104, 40, h); d.box(x, 158, 104, 38, a, "gold"); d.box(x, 256, 104, 38, b, "card"); i < 2 and d.head(x + 111, 94, 0, "winet", 7)
    d.t(20, 147, "First release", "goldt", b=1); d.line([(12, 216), (348, 216)], "sg", 4, "10 8"); d.t(20, 244, "Later", "mut", b=1)
    d.t(16, 326, "Take a little from every step.", b=1); d.t(16, 350, "A beautiful front door and no bar", "mut"); d.t(16, 371, "isn't a release.", "mut")


@fig("h5-pdca", "Small loops, going uphill", 412, "A wheel in four parts, rolling up a slope: plan, do, check, act. Plan a small change. Do it. Check if it helped. Act on that, and keep it or drop it. Then go around again. Every time around, you're a little higher.",
     "That's plan, do, check, act, or PDCA.`")
def _(d):
    a = math.atan2(-60, 336); d.poly([(12, 262), (348, 202), (348, 272), (12, 272)], "sand"); d.line([(12, 262), (348, 202)], "sm", 3)
    R = 88; bx = 172; by = 262 - (bx - 12) * 60 / 336; cx, cy = bx + R * sin(a), by - R * cos(a)
    for i, (m, c) in enumerate((("Plan", "wine"), ("Do", "gold"), ("Check", "wine"), ("Act", "gold"))):
        q = {0: (-1, -1), 1: (1, -1), 2: (1, 1), 3: (-1, 1)}[i]; g = 2.5
        d.poly([(cx + q[0] * g, cy + q[1] * g)] + [(cx + q[0] * (g + (R - 4) * sin(rad(t))), cy + q[1] * (g + (R - 4) * cos(rad(t)))) for t in range(0, 91, 6)], c); d.t(cx + q[0] * 38, cy + q[1] * 34 + 7, m, "on" if c == "wine" else "ong", "middle", 1, 20)
    z = [(cx + (R + 12) * sin(rad(t)), cy - (R + 12) * cos(rad(t))) for t in range(-60, 52, 6)]; d.line(z, "sg", 4); d.head(cx + (R + 12) * sin(rad(60)), cy - (R + 12) * cos(rad(60)), rad(56), "goldt", 15)
    d.arrow((286, 190), (340, 180), c="i") ; d.t(16, 300, "Plan", "winet", b=1); d.t(80, 300, "a small change"); d.t(16, 324, "Do", "goldt", b=1); d.t(80, 324, "it"); d.t(16, 348, "Check", "winet", b=1); d.t(80, 348, "if it helped"); d.t(16, 372, "Act", "goldt", b=1); d.t(80, 372, "keep it or drop it"); d.t(16, 398, "Then go around again.", "mut")


# ---- chapter 6
@fig("h6-five", "Whose way does it end?", 434, "A square with five ways to end a fight. Going up is how much I get. Going right is how much you get. Withdrawing is bottom left: nobody gets anything, for now. Forcing is top left: I get my way. Smoothing is bottom right: you get your way. Compromising is in the middle: we each give something up. Collaborating is top right: we both get what we need, and it lasts the longest.",
     "It takes the longest, and it's the one that lasts.`")
def _(d):
    d.t(40, 62, "I get what I need", "mut"); d.rect(40, 72, 308, 288, "card", 8); d.arrow((26, 360), (26, 74), c="m"); d.arrow((40, 374), (346, 374), c="m"); d.t(346, 398, "You get what you need", "mut", "end")
    d.box(48, 82, 132, 70, ["Forcing", "my way"], "rose"); d.box(206, 82, 134, 70, ["Collaborating", "both of us"], "gold"); d.box(112, 180, 164, 72, ["Compromising", "each gives some"], "sand"); d.box(48, 280, 132, 70, ["Withdrawing", "leave it"], "rose"); d.box(206, 280, 134, 70, ["Smoothing", "your way"], "rose")
    d.t(16, 422, "Got time? Pick collaborating.", "goldt", b=1, z=19)


BEFORE, SMOOTH, LEVEL = (8, 12, 6, 0), (8, 10, 8, 0), (8, 8, 8, 2); assert sum(BEFORE) == sum(SMOOTH) == sum(LEVEL) == 26 and max(LEVEL) == 8
@fig("h6-level", "One bartender, 8 hours a day", 502, "Three bar charts of one bartender's hours, with a line at 8. Before: Friday 8, Saturday 12, Sunday 6. Saturday is over the line. Smoothing: only jobs with float move, so 2 hours go to Sunday. Friday is 8, Saturday 10, Sunday 8. The end date stays on Sunday, and Saturday is still over. Leveling: work moves till no day is over 8. Friday, Saturday and Sunday are 8, and 2 hours go to Monday. The end date moves.",
     "If the people can't stretch, level it. If the date can't move, smooth it.`")
def _(d):
    def row(y, h, V, a, b, c):
        d.rect(12, y, 336, 146, "card", 8); d.t(22, y + 24, h, "winet", b=1, z=19); d.t(22, y + 52, a); d.t(22, y + 74, b); base = y + 120; u = 7.3
        for i, (v, day) in enumerate(zip(V, "FSSM")):
            x = 190 + i * 38; v and d.rect(x, base - min(v, 8) * u, 30, min(v, 8) * u, "wine", 2); v > 8 and d.rect(x, base - v * u, 30, (v - 8) * u - 1, "gold", 2); i == 3 and v and d.rect(x, base - v * u, 30, v * u, "gold", 2); d.t(x + 15, base + 18, day, "mut", "middle")
        d.line([(184, base - 8 * u), (342, base - 8 * u)], "si", 2, "6 5"); d.t(178, base - 8 * u + 6, "8", a="end", b=1); c and [d.t(22, y + 104 + i * 22, m, "goldt", b=1) for i, m in enumerate(c)]
    row(46, "Before", BEFORE, "12 hours on", "Saturday", None); row(198, "Smoothing", SMOOTH, "only moves", "jobs with float", ["The end stays."]); row(350, "Leveling", LEVEL, "moves any job", "it has to", ["The end can", "move."])


@fig("h6-stages", "It dips before it climbs", 416, "A line for how well a team works, through Tuckman's five stages. Forming starts low. Storming goes down. Norming climbs, performing is at the top, and adjourning is the end. A dashed arrow goes from performing back to storming, because new people or a new job can send a good team back. Forming: tell them. Storming: help them have it out. Norming: they help each other. Performing: keep out of the way. Adjourning: thank them.",
     "Then go over the rules again, and who does what, with the new ones in the room.`")
def _(d):
    pts = [(24, 170), (60, 172), (96, 196), (126, 212), (160, 190), (196, 146), (232, 110), (268, 98), (300, 100), (338, 124)]
    def cr(p0, p1, p2, p3, t): return tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t ** 3) for a, b, c, e in zip(p0, p1, p2, p3))
    q = [pts[0]] + pts + [pts[-1]]; z = [cr(*q[i:i + 4], j / 8) for i in range(len(q) - 3) for j in range(8)] + [pts[-1]]; d.line(z, "sw", 6)
    d.arrow(*[tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e for a, b, c, e in zip((258, 90), (222, 70), (150, 78), (129, 196))) for t in [i / 24 for i in range(25)]], c="g", dash="7 7"); d.t(16, 62, "New people fighting?", "goldt", b=1); d.t(16, 84, "Back it goes.", "goldt", b=1)
    for x, y in ((42, 171), (126, 212), (196, 146), (268, 98), (338, 124)): d.circ(x, y, 7, "gold"); d.circ(x, y, 7, "l sw", 3)
    d.t(16, 156 - 3, "Forming", b=1); d.t(126, 240, "Storming", a="middle", b=1); d.t(208, 172, "Norming", b=1); d.t(250, 72, "Performing", b=1); d.t(348, 148, "Adjourning", a="end", b=1)
    for i, (a, b) in enumerate((("Forming", "tell them"), ("Storming", "help them have it out"), ("Norming", "they help each other"), ("Performing", "keep out of the way"), ("Adjourning", "thank them"))): d.t(16, 280 + i * 27, a, "winet", b=1); d.t(128, 280 + i * 27, b)


# ---- chapter 7
@fig("h7-budget", "What a budget's made of", 440, "A stack in three parts. At the bottom is the work, every piece added up. On top of that is the contingency reserve, for risks that are on the list. Those two together are the cost baseline. On top of the baseline is the management reserve, for what nobody saw coming. All three together are the project's budget. If it was on the list, spend the contingency, and write it down. If it wasn't, ask whoever holds the management reserve.",
     "People go by how big it is. It's got nothing to do with how big it is.`")
def _(d):
    d.box(16, 56, 164, 66, ["Management", "reserve"], "gold"); d.box(16, 134, 164, 62, ["Contingency", "reserve"], "rose"); d.box(16, 198, 164, 116, ["The work", "every piece,", "added up"])
    d.line([(16, 128), (192, 128)], "sw", 4)
    def br(x, a, b): d.line([(x - 7, a), (x, a), (x, b), (x - 7, b)], "sm", 2.5)
    br(200, 136, 314); d.t(210, 218, "Cost", "winet", b=1); d.t(210, 241, "baseline", "winet", b=1); br(306, 56, 314); d.t(298, 84, "Budget", "goldt", "end", 1)
    d.t(298, 106, "all of it", "mut", "end")
    d.t(16, 346, "Was it on the list?", b=1, z=19); d.t(16, 374, "Yes:", "winet", b=1); d.t(62, 374, "contingency. Spend it, and"); d.t(62, 395, "write it down."); d.t(16, 422, "No:", "goldt", b=1); d.t(62, 422, "management reserve. Ask first.")


BAC, PVn, EVn, ACn = 9000, 15 * 300, 12 * 300, 4800; assert (EVn - ACn, EVn - PVn, EVn / ACn, EVn / PVn, BAC / (EVn / ACn), BAC - EVn) == (-1200, -900, .75, .8, 12000, 5400)
S = lambda u: u * u * (3 - 2 * u)
@fig("h7-evm", "Three lines, two gaps", 452, "A chart of the fence money, from the start up to tonight. Each line starts slow and gets steep. Actual cost, AC, is the highest, at $4,800 spent. Planned value, PV, is at $4,500. Earned value, EV, is the lowest, at $3,600. The first gap is from earned to spent. EV less AC is minus $1,200, so we're over. The second gap is from earned to planned. EV less PV is minus $900, so we're behind. CPI, EV over AC, is 0.75. SPI, EV over PV, is 0.80. Under one is bad.",
     "When it's under the spent line, you're over.`")
def _(d):
    x0, xm, yb, k = 22, 246, 288, 226 / 4900; Y = lambda v: yb - v * k; d.rect(12, 46, 336, 268, "card", 8); d.line([(x0, 58), (x0, yb), (342, yb)], "sm", 2); d.line([(xm, 58), (xm, yb)], "sm", 1.5, "4 5"); d.t(xm, 307, "tonight", "mut", "middle")
    for i, (v, m, st, fl, tx) in enumerate(((ACn, "AC $4,800 spent", "sw", "wine", "winet"), (PVn, "PV $4,500 planned", "sm", "mut", "mut"), (EVn, "EV $3,600 earned", "sg", "gold", "goldt"))):
        d.line([(x0 + (xm - x0) * u, Y(v * 2 * S(u / 2))) for u in [q / 24 for q in range(25)]], st, 4.5); d.circ(xm, Y(v), 6.5, fl); d.t(30, 76 + i * 23, m, tx, b=1)
    for x, top, n, st, fl, tx in ((272, ACn, "1", "sw", "wine", "on"), (316, PVn, "2", "sm", "rose", "ink")):
        d.line([(x - 9, Y(top)), (x, Y(top)), (x, Y(EVn)), (x - 9, Y(EVn))], st, 3); d.circ(x + 1, Y(EVn) + 22, 13, fl); d.t(x + 1, Y(EVn) + 28, n, tx, "middle", 1)
    d.line([(xm + 8, Y(PVn)), (307, Y(PVn))], "sm", 1.5, "2 5"); d.line([(xm + 8, Y(EVn)), (307, Y(EVn))], "sg", 1.5, "2 5")
    d.t(16, 342, f"1. EV {M} AC = {M}$1,200: over", "winet", b=1); d.t(16, 366, f"2. EV {M} PV = {M}$900: behind", "ink", b=1); d.t(16, 394, f"CPI = EV {DIV} AC = 0.75"); d.t(16, 416, f"SPI = EV {DIV} PV = 0.80"); d.t(16, 440, "Under 1 is bad.", b=1)


@fig("h7-eac", "Where it ends up", 434, "The fence's spending, run forward to the end. Tonight we've spent $4,800, and that's AC. If it goes on like this, the line climbs to $12,000. That's the estimate at completion, EAC, and it's $9,000 divided by 0.75. The budget, BAC, is a flat line at $9,000. From tonight to the end is $7,200 more, and that's the estimate to complete, ETC. The end is $3,000 over the budget, and that's the variance at completion, VAC. It's 9,000 less 12,000, so it's written minus $3,000.",
     "That's $9,000 less $12,000, so we'll be $3,000 over.`")
def _(d):
    x0, xm, xe, yb, k = 22, 128, 250, 300, 220 / 12000; Y = lambda v: yb - v * k; d.rect(12, 46, 336, 272, "card", 8); d.line([(x0, 60), (x0, yb), (342, yb)], "sm", 2)
    d.line([(x0, Y(9000)), (xe + 10, Y(9000))], "sm", 3, "8 7"); d.t(30, Y(9000) - 9, "BAC $9,000", "mut", b=1)
    c = [(x0 + (xe - x0) * i / 30, Y(12000 * S(i / 30))) for i in range(31)]; n = min(range(31), key=lambda i: abs(12000 * S(i / 30) - 4800)); xm = c[n][0]
    d.line(c[:n + 1], "sw", 5); d.line(c[n:], "sg", 4.5, "9 8"); d.circ(xm, Y(4800), 7, "wine"); d.circ(xe, Y(12000), 8, "gold")
    d.t(xm + 12, Y(4800) + 26, "tonight: AC", "winet", b=1); d.t(xm + 12, Y(4800) + 48, "$4,800", "winet", b=1); d.t(xe - 14, 78, "EAC $12,000", "goldt", "end", 1)
    d.line([(xe + 12, Y(12000)), (xe + 17, Y(12000)), (xe + 17, Y(9000)), (xe + 10, Y(9000))], "sg", 3); d.t(xe + 30, 104, "VAC", "goldt", b=1); d.t(xe + 26, 126, M + "$3,000", "goldt", b=1); d.t(xe + 30, 148, "over", "goldt", b=1)
    d.t(16, 346, "If it goes on like this:", b=0); d.t(16, 370, f"EAC = BAC {DIV} CPI", b=1); d.t(16, 393, f"$9,000 {DIV} 0.75 = $12,000"); d.t(16, 420, f"ETC, still to spend: $7,200")


# ---- chapter 8
@fig("h8-limits", "How much can Vera stand?", 420, "A line of dollars from 0 to 40, for Vera's bingo night. She likes to lose a little, and that's her risk appetite. She'll go up to about 20 dollars. How far past that she'll let it swing is her risk tolerance. At 40 dollars she calls her sister to come and get her. That's the risk threshold, the number where somebody has to act. On the exam, a limit like 10 percent over or under is a risk threshold, too.",
     "Forty's a number, and something happens when she hits it. That's a threshold.`")
def _(d):
    Xx = lambda v: 30 + v * 7.3; y = 104
    d.rect(Xx(0), y - 18, Xx(40) - Xx(0), 36, "card", 4); d.rect(Xx(0), y - 18, Xx(20) - Xx(0), 36, "rose", 4); d.rect(Xx(20), y - 18, Xx(40) - Xx(20), 36, "gold", 4); d.line([(Xx(40), y - 34), (Xx(40), y + 26)], "sw", 6); d.poly([(Xx(40), y - 36), (Xx(40) - 30, y - 27), (Xx(40), y - 17)], "wine")
    d.t(Xx(0), y + 44, "$0", a="middle", b=1); d.t(Xx(20), y + 44, "$20", a="middle", b=1); d.t(Xx(40), y + 44, "$40", a="middle", b=1)
    for i, (c, m, a, b) in enumerate((("rose", "Appetite", "She likes to lose a little.", ""), ("gold", "Tolerance", "How far past $20 she'll let it go.", ""), ("wine", "Threshold", "At $40 she calls her sister", "to come and get her."))):
        yy = 186 + i * 56; d.rect(16, yy - 14, 18, 18, c, 3); d.t(44, yy + 1, m, b=1, z=19); d.t(44, yy + 24, a); b and d.t(44, yy + 45, b)
    d.t(16, 378, "On the exam, 10 percent over or", "goldt", b=1); d.t(16, 400, "under is a risk threshold, too.", "goldt", b=1)


@fig("h8-tornado", "Which guess matters most?", 338, "A tornado diagram. The bars are longest at the top: rent, then customers, then ice, then napkins. Each bar goes both ways from the middle, and shows how far the answer moves if that guess is wrong. Rent moves it the most, so work on that one. Napkins hardly move it at all.",
     "quit fighting about napkins.`")
def _(d):
    d.t(230, 64, "what we'd make", "mut", "middle"); d.line([(230, 74), (230, 256)], "si", 2.5)
    for i, (m, a, b) in enumerate((("Rent", 112, 112), ("Customers", 84, 90), ("Ice", 40, 34), ("Napkins", 8, 8))): y = 84 + i * 43; d.rect(230 - a, y, a + b, 32, "gold" if i == 0 else "wine", 4); d.t(16, y + 23, m, b=1)
    d.t(120, 276, "less", "mut"); d.t(344, 276, "more", "mut", "end"); d.t(16, 304, "Longest bar first. Check the rent.", "goldt", b=1); d.t(16, 324, "Quit fighting about napkins.")


@fig("h8-five", "Five for trouble, five for luck", 450, "Two columns. For a threat, like the mirror ball: avoid, don't hang it. Mitigate, use a second chain. Transfer, buy insurance. Accept, live with it. Escalate, it's the landlord's ceiling. For an opportunity, like a convention across the street: exploit, sign a deal today. Enhance, send coupons. Share, split it with the taco truck. Accept, smile if they come. Escalate, pass it up. Avoid goes with exploit, mitigate with enhance, and transfer with share.",
     "Accept it, and smile if they walk in. Or escalate it.`")
def _(d):
    d.t(94, 62, "Threat", "winet", "middle", 1, 19); d.t(266, 62, "Opportunity", "goldt", "middle", 1, 19); d.t(94, 84, "the mirror ball", "mut", "middle"); d.t(266, 84, "a convention", "mut", "middle")
    for i, (a, b, c, e) in enumerate((("Avoid", "don't hang it", "Exploit", "sign a deal"), ("Mitigate", "second chain", "Enhance", "send coupons"), ("Transfer", "insurance", "Share", "split it"), ("Accept", "live with it", "Accept", "smile"), ("Escalate", "landlord's job", "Escalate", "pass it up"))): d.box(12, 96 + i * 60, 165, 54, [a, b]); d.box(183, 96 + i * 60, 165, 54, [c, e], "gold")
    d.t(16, 418, "Transfer it, and it can still fall.", b=1); d.t(16, 438, "Somebody else pays.")


# ---- chapter 9
@fig("h9-awake", "If it costs more, who pays?", 420, "Three kinds of contract, each with a bar that shows who carries the risk. Fixed price: the bar is all the seller's. It's for work you could draw. Time and materials, with a ceiling: half and half, so it's shared. It's for small, urgent, or hard to size. Cost reimbursable: the bar is all the buyer's. It's for work nobody can pin down.",
     "and go by the hour for whatever's behind that wall.`")
def _(d):
    for i, (m, c, s) in enumerate((("Fixed price", "for work you could draw", 1), ("Time and materials", "small or urgent, with a ceiling", .5), ("Cost reimbursable", "for work nobody can pin down", 0))):
        y = 48 + i * 112; d.rect(12, y, 336, 104, "card", 8); d.t(22, y + 24, m, b=1, z=19); d.t(22, y + 47, c, "mut"); w = 316 * s
        if s: d.rect(22, y + 58, w - (1 if s < 1 else 0), 36, "wine", 5); d.t(22 + w / 2, y + 82, "the seller", "on", "middle", 1)
        if s < 1: d.rect(22 + w, y + 58, 316 - w, 36, "gold", 5); d.t(22 + w + (316 - w) / 2, y + 82, "the buyer", "ong", "middle", 1)
    d.t(16, 406, "Whoever pays for it lies awake.", b=1, z=19)


pay = lambda c: min(122, 110 + .6 * (c - 100)); assert pay(115) == 119 and (122 - 110) / .6 + 100 == 120 and round(pay(120), 6) == 122
@fig("h9-pta", "Where we quit sharing", 438, "A line for the kitchen: what it costs, against what we pay. At the target cost of $100,000, we pay $110,000. Every extra dollar after that is split 60/40, so the line climbs. At a cost of $115,000, we pay $119,000. At $120,000, we pay $122,000, and that's the ceiling, so the line goes flat. That's the point of total assumption. Past it, every extra dollar is the seller's. It's 122 less 110, divided by 0.6, plus 100, and that's 120.",
     "If that kitchen costs a dollar more than that, it's his dollar.`")
def _(d):
    Xx = lambda c: 34 + (c - 94) * 8.6; Y = lambda p: 270 - (p - 104) * 9.4; d.rect(12, 46, 336, 252 + 26, "card", 8); d.rect(Xx(120), 62, Xx(130) - Xx(120), 270 - 62, "rose"); d.line([(24, 62), (24, 270), (344, 270)], "sm", 2)
    d.line([(24, Y(122)), (Xx(130), Y(122))], "sm", 2, "6 6"); d.line([(Xx(c), Y(pay(c))) for c in (94, 120)], "sw", 5); d.line([(Xx(120), Y(122)), (Xx(130), Y(122))], "sg", 6); d.line([(Xx(120), Y(122)), (Xx(120), 270)], "sg", 2.5, "4 5")
    d.circ(Xx(100), Y(110), 7, "wine"); d.circ(Xx(115), Y(119), 7, "wine"); d.circ(Xx(120), Y(122), 9, "gold"); d.t(32, Y(122) - 10, "ceiling: we pay $122,000", "mut")
    d.t(Xx(100) + 10, Y(110) + 20, "we pay $110k", "winet"); d.t(Xx(115) - 14, Y(119) + 2, "$115k: pay $119k", "winet", "end"); d.t(Xx(125), 160, "seller", a="middle", b=1); d.t(Xx(125), 182, "pays", a="middle", b=1)
    d.t(Xx(100), 291, "$100k", a="middle"); d.t(Xx(120), 291, "$120k", "goldt", "middle", 1); d.t(180, 314, "what the kitchen costs", "mut", "middle")
    d.t(16, 350, "Point of total assumption:", "goldt", b=1); d.t(16, 375, f"(122 {M} 110) {DIV} 0.6 + 100 = 120", b=1); d.t(16, 400, "ceiling less target price, over our", "mut"); d.t(16, 421, "share, plus target cost (thousands)", "mut")


@fig("h9-ladder", "A claim climbs a ladder", 420, "Five steps, from the bottom up. First, read the contract and the records. Then talk it out. If you can't, mediation, where somebody neutral helps you agree. Then arbitration, where somebody neutral decides. Court is at the top. Start at the bottom. The contract tells you which steps you have to use.",
     "Court's up at the top. The contract tells you where to start.`")
def _(d):
    L = [("Court", "", "rose"), ("Arbitration", "somebody neutral decides", "rose"), ("Mediation", "somebody neutral helps", "sand"), ("Talk", "try to settle it", "sand"), ("Contract and records", "read them first", "gold")]
    d.line([(26, 52), (26, 378)], "sw", 6); d.line([(334, 52), (334, 378)], "sw", 6)
    for i, (a, b, c) in enumerate(L): y = 58 + i * 64; d.box(18, y, 324, 54, [a, b] if b else [a], c)
    d.t(16, 404, "Start at the bottom.", "goldt", b=1, z=19)


# ---- chapter 10
@fig("h10-cost", "Pay a little now, or a lot later", 434, "A path of four steps, from the top down, and each step is wider than the one before it, because it costs more. The first two are the cost of conformance, getting it right. Prevention is teaching the new guy to pour. Appraisal is checking the cooler at five. The next two are the cost of nonconformance, getting it wrong. Internal failure is when you find it, and you pour out a keg. External failure is when they find it, and it's 40 refunds. All four together are the cost of quality. The later you find it, the more it costs, so spend it early, and mostly on prevention.",
     "<td>Forty refunds, and a bad write up in the paper</td></tr></table></prop>`")
def _(d):
    d.t(16, 62, "Conformance:", "winet", b=1); d.t(144, 62, "getting it right", "mut"); d.t(50, 224, "Nonconformance:", "goldt", b=1); d.t(211, 224, "getting it wrong", "mut")
    for y, w, a, b, c in ((72, 222, "Prevention", "teach the new guy to pour", "wine"), (144, 248, "Appraisal", "check the cooler at five", "wine"), (240, 292, "Internal failure", "you find it: pour out a keg", "gold"), (312, 336, "External failure", "they find it: 40 refunds", "gold")): d.box(12, y, w, 54, [a, b], c)
    for a, b in ((127, 143), (199, 239), (295, 311)): d.arrow((32, a), (32, b), c="i", k=11)
    d.t(16, 394, "Found later, it costs more.", "goldt", b=1); d.t(16, 418, "Spend it early, and mostly on the first.")


@fig("h10-lines", "Your lines aren't the customer's", 482, "Two small control charts, with the customer's limit at 40 degrees in gold and the cooler's own control limits as dashed lines. In the first, the cooler stays between its own lines, but they're up around 50, over the customer's limit. It's in control, and nobody can drink the beer. In the second, the cooler usually runs near 35. The last two nights climb over its top control limit, but they're still under 40. It's out of control, and the beer's still fine. That's the best time to find out.",
     "and the beer's still fine. That's the best time there is to find out.`")
def _(d):
    def row(y, V, mean, hw, lo, hi, a, b, c, ty):
        d.rect(12, y, 336, 128, "card", 8); Y = lambda v: y + 118 - (v - lo) / (hi - lo) * 108
        d.rect(20, Y(mean + hw), 236, Y(mean - hw) - Y(mean + hw), "rose")
        for v in (mean + hw, mean - hw): d.line([(20, Y(v)), (256, Y(v))], "sw", 2.5, "7 6")
        d.line([(20, Y(40)), (256, Y(40))], "sg", 5); z = [(34 + i * 26, Y(v)) for i, v in enumerate(V)]; d.line(z, "si", 2.5); [d.circ(*q, 5.5, "ink" if abs(v - mean) <= hw else "wine") for q, v in zip(z, V)]
        d.t(264, Y(40) + 6, "under 40", "goldt", b=1); d.t(264, ty(Y), "cooler", "winet", b=1); d.t(264, ty(Y) + 21, f"near {mean}", "winet", b=1); d.t(16, y + 150, a, b=1); d.t(16, y + 172, b, c)
    row(46, (50.5, 49, 51, 50, 48.6, 51.2, 49.7, 50.4, 49.4), 50, 2.5, 38, 54, "In control, steady at 50.", "Nobody can drink it.", "ink", lambda Y: Y(50) - 4); row(234, (35.4, 34.2, 35.8, 34.6, 35.2, 36, 36.4, 37.6, 38.6), 35, 2, 32, 41, "Out of control, still under 40.", "The best time to find out.", "ink", lambda Y: Y(35) - 4)
    d.line([(18, 432), (44, 432)], "sw", 2.5, "7 6"); d.t(54, 438, "control limits: what it does"); d.line([(18, 458), (44, 458)], "sg", 5); d.t(54, 464, "spec limit: what they'll take")


CAUSE = [("Out of", "glasses", 48), ("Ice in", "back", 32), ("Tabs", "by hand", 10), ("New", "guy", 6), ("Short", "Fridays", 4)]; CUM = [sum(c[2] for c in CAUSE[:i + 1]) for i in range(5)]; assert CUM == [48, 80, 90, 96, 100]
@fig("h10-pareto", "Two causes make most of it", 402, "A Pareto chart of 100 slow drinks, by cause, biggest first. Out of glasses is 48. Ice in back is 32. Tabs by hand is 10. The new guy is 6. Short Fridays is 4. A line shows the running total: 48, 80, 90, 96 and 100 percent. The first two causes make 80 percent of the trouble, so fix those first.",
     "and people call that the 80/20 rule. Go fix those.`")
def _(d):
    yb, k = 292, 2.1; d.rect(12, 46, 336, 298, "card", 8); d.line([(18, yb), (342, yb)], "sm", 2); z = []
    for i, (a, b, v) in enumerate(CAUSE):
        cx = 50 + i * 65; d.rect(cx - 27, yb - v * k, 54, v * k, "wine" if i < 2 else "rose", 3); d.t(cx, yb + 21, a, a="middle"); d.t(cx, yb + 42, b, a="middle"); d.t(cx, yb - v * k + 22 if i < 2 else yb - v * k - 7, str(v), "on" if i < 2 else "ink", "middle", 1); z.append((cx, yb - CUM[i] * k))
    d.line(z, "sg", 4); [d.circ(*q, 6, "gold") for q in z]; d.t(z[0][0] - 9, z[0][1] - 17, "48%", "goldt", "middle", 1); d.t(z[1][0], z[1][1] - 14, "80%", "goldt", "middle", 1, 21); d.t(z[4][0] - 2, z[4][1] - 13, "100%", "goldt", "middle", 1)
    d.t(16, 368, "Say you counted 100 slow drinks.", "mut"); d.t(16, 391, "Fix the first two.", "goldt", b=1)


# ---- chapter 11
@fig("h11-change", "One way in, and check it's done", 520, "The path for a change, from the top down. First, a change request, in writing, and it goes in the change log. Second, impact analysis: what does it do to the date, the money, the work and the risk? Third, whoever's allowed to decides. The answer goes in the change log, whatever it is. If it's no, tell them why. If it's yes, update the plan, tell the people it touches, do it, and check that it got done.",
     "Then somebody goes and looks, to see that it's been done. Announcing it doesn't count.`")
def _(d):
    def st(y, a, b, c="wine", w=230): d.box(12, y, w, 56, [a, b], c)
    st(48, "Change request", "in writing, and log it"); d.arrow((127, 105), (127, 122)); st(124, "Impact analysis", "date, money, work, risk"); d.arrow((127, 181), (127, 198))
    d.poly([(127, 200), (242, 238), (127, 276), (12, 238)], "gold"); d.t(127, 244, "Decide", "ong", "middle", 1, 19); d.arrow((243, 238), (272, 238), c="g"); d.t(312, 214, "No", "goldt", "middle", 1, 19); d.t(312, 237, "say why", a="middle")
    d.arrow((127, 277), (127, 306)); d.t(140, 298, "Yes", "winet", b=1, z=19); d.t(348, 298, "Log it, yes or no.", "goldt", "end", 1)
    for i, m in enumerate(("Update the plan", "Tell the people it touches", "Do it", "Check it got done")): d.rect(12, 308 + i * 44, 336, 38, "gold" if i == 3 else "rose", 6); d.t(26, 333 + i * 44, str(i + 1), "ong" if i == 3 else "ink", b=1); d.t(50, 333 + i * 44, m, "ong" if i == 3 else "ink", b=1)
    d.t(16, 506, "A yes hasn't changed anything yet.", b=1)


@fig("h11-adkar", "Work on the first no", 446, "ADKAR, five questions in order, for Tommy and the new cash register. Awareness: does he know it's changing, and why? Yes, he's been told. Desire: does he want it? No. The power goes out in that building, and he trusts the cigar box. That's the first one that's missing, so work there. Knowledge: does he know how? Ability: can he really do it? Reinforcement: will it stick? Those three have to wait. There's no use training him yet.",
     "There's no use training a man who doesn't see why.`")
def _(d):
    for i, (a, b) in enumerate((("Awareness", "Does he know, and why?"), ("Desire", "Does he want it to?"), ("Knowledge", "Does he know how?"), ("Ability", "Can he really do it?"), ("Reinforcement", "Is it going to stick?"))):
        y = 48 + i * 62; c = "wine" if i == 0 else "gold" if i == 1 else "sand"; d.rect(12, y, 336, 56, "card", 8); d.rect(12, y, 46, 56, c, 8); d.t(35, y + 37, a[0], "on" if i == 0 else "ong" if i == 1 else "ink", "middle", 1, 25); d.t(70, y + 23, a, "goldt" if i == 1 else "ink", b=1); d.t(70, y + 45, b)
        if i == 0: d.tick(324, y + 28)
        if i == 1: d.cross(324, y + 28)
        if i > 1: d.t(336, y + 23, "wait", "mut", "end")
    d.t(16, 384, "Tommy's been told why there's a new", "mut"); d.t(16, 406, "register. He doesn't want it. So work", "mut"); d.t(16, 428, "on desire. Don't train him yet.", "goldt", b=1)


PRO, DET = 60, 25; assert PRO - DET == 35
@fig("h11-nps", "Would you tell a friend?", 400, "A row of numbers from 0 to 10. 0 to 6 are detractors. 7 and 8 don't count, either way. 9 and 10 are promoters. Under it is a bar for everybody you asked: 25 percent detractors, 15 percent in the middle, and 60 percent promoters. 60 less 25 is 35, and that's the net promoter score.",
     "that's 35. That's the net promoter score.`")
def _(d):
    w = 30.4
    for i in range(11): c = "wine" if i < 7 else "sand" if i < 9 else "gold"; d.rect(13 + i * w, 52, w - 2, 44, c, 4); d.t(13 + i * w + w / 2 - 1, 81, str(i), "on" if i < 7 else "ink" if i < 9 else "ong", "middle", 1)
    d.t(13 + 3.5 * w, 120, "detractors", "winet", "middle", 1); d.t(13 + 8 * w, 120, "neither", "mut", "middle") ; d.t(347, 142, "promoters", "goldt", "end", 1)
    d.t(16, 182, "Say you asked everybody:"); x = 13; k = 334 / 100
    for v, c, t in ((DET, "wine", "on"), (100 - PRO - DET, "sand", "ink"), (PRO, "gold", "ong")): d.rect(x, 194, v * k - 2, 50, c, 4); d.t(x + v * k / 2 - 1, 226, f"{v}%", t, "middle", 1, 19); x += v * k
    d.t(16, 284, "Net promoter score", b=1, z=19); d.t(16, 316, f"60 {M} 25 = 35", "goldt", b=1, z=27); d.t(16, 348, "Percent of promoters, less"); d.t(16, 370, "percent of detractors")


# ---- chapter 12
@fig("h12-close", "Closing up, in order", 460, "A checklist, in order. One, acceptance: a yes, in writing. Two, handover: they can run it without you. Three, bills and contracts: paid and closed. Four, lessons and the final report. Five, archive the records. Six, thank the team, and release them. Then a dashed line goes on to a year later, when somebody, by name, checks if it did any good. Those are the benefits.",
     "So somebody's name stays on it, to go and see, a year from now, if it did any good.`")
def _(d):
    L = (("Acceptance", "a yes, in writing"), ("Handover", "they can run it"), ("Bills and contracts", "paid, and closed"), ("Lessons, final report", "while it's fresh"), ("Archive", "where they can find it"), ("The team", "thanked, and released")); d.line([(34, 62), (34, 372)], "sm", 3)
    for i, (a, b) in enumerate(L): y = 70 + i * 54; d.circ(34, y, 18, "wine"); d.t(34, y + 7, str(i + 1), "on", "middle", 1, 20); d.t(64, y - 2, a, b=1, z=19); d.t(64, y + 20, b, "mut")
    d.arrow((34, 362), (34, 396), c="g", dash="6 6"); d.box(12, 398, 336, 50, ["A year later: did it do any good?", "somebody, by name, goes to see"], "gold")


@fig("h12-hands", "Write it down, or stand close", 436, "Two kinds of knowledge. Explicit knowledge can be written down, like the ice comes at six. So write it down. Tacit knowledge is in their hands, like how you know a lock's about to go. So put two people in the same place. Job shadowing is one watches the other. Pairing is they do it together, and trade off. Then take the expert away for a day, and see who you have to call.",
     "Doing it together, and trading off, is pairing.")
def _(d):
    d.rect(12, 48, 336, 108, "card", 8); d.t(22, 72, "Explicit", "winet", b=1, z=20); d.t(22, 95, "The ice comes at six."); d.box(22, 106, 316, 40, "Write it down")
    d.rect(12, 166, 336, 190, "card", 8); d.t(22, 190, "Tacit", "goldt", b=1, z=20); d.t(22, 213, "It's in their hands."); d.box(22, 226, 154, 72, ["Job shadowing", "follow them,", "and watch"], "gold"); d.box(184, 226, 154, 72, ["Pairing", "do it together,", "trade off"], "gold")
    d.t(180, 324, "Two people, in the same place.", "ink", "middle", 1); d.t(180, 346, "A manual won't get it.", "mut", "middle")
    d.t(16, 386, "Then take the expert away for a day.", b=1); d.t(16, 410, "Who do you have to call?")


@fig("h12-real", "One real one", 394, "A drawer with one menu in it. It has a version, 4, an owner and a date. That's the single source of truth, in a shared repository. Versions 1, 2 and 3 are crossed out, and kept in a box where nobody will pick one up by mistake. A copy in somebody's coat isn't a copy. It's a rumor.",
     "It's a rumor.`")
def _(d):
    d.rect(12, 48, 336, 156, "sand", 8); d.rect(28, 60, 126, 132, "card", 4); d.t(40, 86, "Menu", b=1, z=20); d.t(40, 112, "version 4", "goldt", b=1); d.t(40, 136, "its owner"); d.t(40, 160, "its date"); d.tick(134, 80, "sg")
    d.t(168, 88, "Single source", "goldt", b=1, z=20); d.t(168, 112, "of truth", "goldt", b=1, z=20); d.t(168, 140, "one place, and"); d.t(168, 162, "everybody goes by it"); d.rect(150, 208 - 4, 60, 12, "wine", 5)
    d.rect(12, 232, 336, 92, "card", 8)
    for i in range(3): x = 24 + i * 54; d.rect(x, 246, 42, 60, "rose", 3); d.t(x + 21, 270, str(i + 1), "ink", "middle", 1, 20); d.cross(x + 21, 289, "sw", 9)
    d.t(192, 262, "Old ones: keep", b=1); d.t(192, 284, "them, where"); d.t(192, 306, "nobody grabs one"); d.t(16, 354, "A copy in somebody's coat", b=1); d.t(16, 378, "isn't a copy. It's a rumor.")


def main():
    dry = "--dry" in sys.argv; bad = [b for d in A for b in d.bad()]; src = {}
    for d in A:
        n = int(re.match(r"h(\d+)-", d.name)[1]); p = os.path.join(ROOT, "courses", "heist", "full", f"ch{n:02d}.js")
        if p not in src: src[p] = re.sub(r',\n *`<prop type="img" src="courses/heist/figs/dia-[^`]*`', "", open(p, encoding="utf8", newline="").read())
        s = src[p]; i = s.find(d.after)
        if s.count(d.after) != 1: bad.append(f"{d.name}: its place is in ch{n:02d} {s.count(d.after)} times"); continue
        e = s.index("`", i + len(d.after) - 1) + 1; pad = re.search(r"\n( *)[^\n]*$", s[:i]); src[p] = s[:e] + ",\n" + (pad[1] if pad else "") + "`" + d.prop() + "`" + s[e:]
    print("\n".join(bad) if bad else f"{len(A)} drawings, nothing runs off or overlaps")
    if dry: return
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.startswith("dia-h") and f[4:-4] not in {d.name for d in A}: os.remove(os.path.join(OUT, f))
    for d in A: open(os.path.join(OUT, f"dia-{d.name}.svg"), "w", encoding="utf8").write(d.svg())
    if bad: sys.exit("the chapters weren't touched")
    for p, s in src.items(): open(p, "w", encoding="utf8", newline="").write(s)


if __name__ == "__main__": main()
