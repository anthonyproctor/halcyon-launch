"""Draw the teaching diagrams for Hearth, the INCOSE ASEP book (course `asep`) -> courses/asep/figs/dia-cN-<name>.svg.

They sit inside the lesson text as image figures (engine.js propHTML0 type="img"), right after the paragraph each one illustrates.
Each diagram is a still, light card (it reads the same on a light or dark page), 640 units wide so the smallest text (21 units) is
about 11.5 px on a 390 px phone. Labels use the lesson's own words, plain, no dashes. Every diagram is drawn here from scratch: no
handbook figure is traced or copied. Process names follow ISO/IEC/IEEE 15288:2023 as the INCOSE SE Handbook 5th edition uses them.

Each diagram registers its placement (chapter, lesson section, paragraph), its title and alt text, and the claims it makes with their
source, so a reviewer can check every one. Run from anywhere:
  python3 tools/diagrams_asep.py              write the SVGs
  python3 tools/diagrams_asep.py --meta F     also write placement and claims as JSON to F
"""
import json
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "courses", "asep", "figs")
W = 640

# palette: the shared Halcyon art colors (tools/chapter_art.py), plus HEARTH's copper
DK, TEAL, LT, AMB, CRM, RED, GRN = "#0f2430", "#2d6b7a", "#8dbcd4", "#e0b25c", "#f3f1ec", "#c0473b", "#5fa37a"
CU = "#a8452c"      # HEARTH copper
PUR = "#5b4a8a"     # a fourth group color
BLU = "#2f6fa0"
INK = DK            # text
INK2 = "#34505f"    # secondary text
EDGE = "#cfc8b8"    # card border, rules
PANEL = "#e7e2d6"   # inner panels
GOLD = "#8a5f0e"    # amber dark enough for text
GRND = "#3d7a55"    # green dark enough for text
FONT = "Arial, Helvetica, sans-serif"
TINT = {TEAL: "#dcebee", CU: "#f4e1d9", AMB: "#f6ead0", GOLD: "#f6ead0", GRN: "#dfeee4", GRND: "#dfeee4", RED: "#f5dedb",
        PUR: "#e6e1f0", BLU: "#dce8f3", INK2: "#e4e9ec", DK: "#e4e9ec"}

DIAGRAMS = []


def dia(name, ch, sec, para, title, alt, claims, src):
    def reg(fn):
        DIAGRAMS.append(dict(name=name, ch=ch, sec=sec, para=para, title=title, alt=alt, claims=claims, src=src, fn=fn))
        return fn
    return reg


# ---------------------------------------------------------------- primitives
def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def card(h, inner, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" aria-label="{esc(label)}">'
            f'<rect x="1.5" y="1.5" width="{W-3}" height="{h-3}" rx="18" fill="{CRM}" stroke="{EDGE}" stroke-width="3"/>{inner}</svg>')


def T(x, y, lines, size=22, anchor="start", fill=INK, weight=700, lh=None, italic=False):
    if isinstance(lines, str):
        lines = [lines]
    lh = lh or round(size * 1.28)
    it = ' font-style="italic"' if italic else ''
    sp = "".join(f'<tspan x="{x}" dy="{0 if i == 0 else lh}">{esc(t)}</tspan>' for i, t in enumerate(lines))
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
            f'text-anchor="{anchor}"{it}>{sp}</text>')


def wrap(s, n):
    out, cur = [], ""
    for w in s.split():
        if cur and len(cur) + 1 + len(w) > n:
            out.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        out.append(cur)
    return out


def wrapw(s, w, size, bold=False):
    return wrap(s, max(6, int(w / (size * (0.585 if bold else 0.53)))))


def head(x1, y1, x2, y2, color, size=16):
    a = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - size * math.cos(a - 0.45), y2 - size * math.sin(a - 0.45))
    p2 = (x2 - size * math.cos(a + 0.45), y2 - size * math.sin(a + 0.45))
    return f'<path d="M{x2:.1f} {y2:.1f}L{p1[0]:.1f} {p1[1]:.1f}L{p2[0]:.1f} {p2[1]:.1f}Z" fill="{color}"/>'


def arrow(x1, y1, x2, y2, color=INK2, sw=4, size=16, dash=None):
    a = math.atan2(y2 - y1, x2 - x1)
    ex, ey = x2 - size * 0.7 * math.cos(a), y2 - size * 0.7 * math.sin(a)
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<path d="M{x1:.1f} {y1:.1f}L{ex:.1f} {ey:.1f}" stroke="{color}" stroke-width="{sw}" stroke-linecap="round"{d}/>'
            + head(x1, y1, x2, y2, color, size))


def poly_arrow(pts, color=INK2, sw=4, size=16, dash=None):
    d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts[:-1])
    (x1, y1), (x2, y2) = pts[-2], pts[-1]
    a = math.atan2(y2 - y1, x2 - x1)
    ex, ey = x2 - size * 0.7 * math.cos(a), y2 - size * 0.7 * math.sin(a)
    dd = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<path d="{d}L{ex:.1f} {ey:.1f}" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linejoin="round"{dd}/>'
            + head(x1, y1, x2, y2, color, size))


def line(x1, y1, x2, y2, color=INK2, sw=3, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{color}" stroke-width="{sw}"{d} stroke-linecap="round"/>'


def rect(x, y, w, h, fill="#ffffff", stroke=EDGE, sw=2.5, rx=12, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>'


def title(t, y=50, size=28):
    ls = wrapw(t, 580, size, True)
    return T(30, y, ls, size, lh=34), y + 34 * (len(ls) - 1) + 26


def chip(x, y, w, h, fill, text, tc="#ffffff", size=22):
    ls = text if isinstance(text, list) else wrapw(text, w - 12, size, True)
    lh = round(size * 1.2)
    ty = y + h / 2 - (len(ls) - 1) * lh / 2 + size * 0.36
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="9" fill="{fill}"/>' + T(x + w / 2, ty, ls, size, "middle", tc, 700, lh)


def tag(x, y, text, color, size=21):
    """A small rounded label, centered on x."""
    w = len(text) * size * 0.6 + 24
    return f'<rect x="{x - w/2:.0f}" y="{y}" width="{w:.0f}" height="{size + 14}" rx="{(size + 14)/2}" fill="{color}"/>' + T(x, y + size + 2, text, size, "middle", "#ffffff")


def note(y, text, size=22, x=30, w=580, fill=PANEL, color=INK):
    ls = text if isinstance(text, list) else wrapw(text, w - 40, size, True)
    lh = round(size * 1.3)
    h = 26 + lh * len(ls)
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fill}"/>'
            + T(x + w / 2, y + 16 + size * 0.9, ls, size, "middle", color, 700, lh)), y + h


def block(x, y, w, head_=None, body=None, color=TEAL, size=21, hsize=23, h=None, stripe=True, fill="#ffffff",
          center=False, hcol=None, tag_=None):
    """A white box with a colored stripe, a bold head and plain body text (a string, or a list drawn as bullets).
    Returns (svg, height used)."""
    lx = x + (24 if stripe else 16)
    iw = w - (lx - x) - 14
    tx = x + w / 2 if center else lx
    anc = "middle" if center else "start"
    hlh, blh = round(hsize * 1.2), round(size * 1.3)
    g, cy = '', y + 12
    if tag_:
        cy += 4
    if head_:
        hl = head_ if isinstance(head_, list) else wrapw(head_, iw, hsize, True)
        g += T(tx, cy + hsize * 0.86, hl, hsize, anc, hcol or (color if color not in (AMB, GRN) else {AMB: GOLD, GRN: GRND}[color]), 700, hlh)
        cy += len(hl) * hlh
    if body:
        cy += 4
        if isinstance(body, list):
            for item in body:
                bl = wrapw(item, iw - 18, size)
                g += f'<circle cx="{lx + 5}" cy="{cy + size * 0.52:.1f}" r="4" fill="{color}"/>'
                g += T(lx + 18, cy + size * 0.86, bl, size, "start", INK2, 400, blh)
                cy += len(bl) * blh + 3
        else:
            bl = wrapw(body, iw, size)
            g += T(tx, cy + size * 0.86, bl, size, anc, INK2, 400, blh)
            cy += len(bl) * blh
    H = max(h or 0, cy - y + 12)
    r = rect(x, y, w, H, fill, EDGE if stripe else color, 2.5 if stripe else 3)
    if stripe:
        r += f'<rect x="{x}" y="{y}" width="11" height="{H}" rx="5" fill="{color}"/>'
    return r + g, H


def grid(y, items, cols, x=30, w=580, gap=14, **kw):
    """items: (head, body, color). Equal height per row. Returns (svg, bottom y)."""
    cw = (w - gap * (cols - 1)) / cols
    g = ''
    for r in range(0, len(items), cols):
        row = items[r:r + cols]
        hs = [block(x, y, cw, a, b, c, **kw)[1] for a, b, c in row]
        hh = max(hs)
        for i, (a, b, c) in enumerate(row):
            g += block(x + i * (cw + gap), y, cw, a, b, c, h=hh, **kw)[0]
        y += hh + gap
    return g, y - gap


def flow(y, items, x=30, w=580, gap=40, color=INK2, **kw):
    """Vertical chain of blocks with arrows between. items: (head, body, color). Returns (svg, bottom y)."""
    g = ''
    for i, (a, b, c) in enumerate(items):
        s, h = block(x, y, w, a, b, c, **kw)
        g += s
        y += h
        if i < len(items) - 1:
            g += arrow(x + w / 2, y + 4, x + w / 2, y + gap - 4, color)
            y += gap
    return g, y


def table(y, cols, header, rows, x=30, size=21, hfill=TEAL, colors=None):
    """cols: widths. header: list of str. rows: list of lists. colors: optional color per row for the first cell. Returns (svg, bottom y)."""
    lh = round(size * 1.28)
    hl = [wrapw(hd, cw - 16, size, True) for hd, cw in zip(header, cols)]
    hh = 20 + lh * max(len(a) for a in hl)
    y0 = y
    g = f'<rect x="{x}" y="{y}" width="{sum(cols)}" height="{hh}" rx="8" fill="{hfill}"/>'
    cx = x
    for cw, a in zip(cols, hl):
        g += T(cx + 10, y + 12 + size * 0.86, a, size, "start", "#ffffff", 700, lh)
        cx += cw
    y += hh
    for ri, row in enumerate(rows):
        cl = [wrapw(c, cw - 16, size, ci == 0) for ci, (c, cw) in enumerate(zip(row, cols))]
        rh = 18 + lh * max(len(a) for a in cl)
        g += f'<rect x="{x}" y="{y}" width="{sum(cols)}" height="{rh}" fill="{"#ffffff" if ri % 2 == 0 else "#f8f6f1"}"/>'
        cx = x
        for ci, (cw, a) in enumerate(zip(cols, cl)):
            col = (colors[ri] if colors else INK) if ci == 0 else INK2
            g += T(cx + 10, y + 10 + size * 0.86, a, size, "start", col, 700 if ci == 0 else 400, lh)
            cx += cw
        y += rh
    return g + rect(x, y0, sum(cols), y - y0, "none", EDGE, 2.5, 8), y


def frame_table(g, y0, y1, x=30, w=580):
    return g + rect(x, y0, w, y1 - y0, "none", EDGE, 2.5, 8)


def axes(x0, y0, x1, y1, color=INK2):
    return line(x0, y1, x1, y1, color, 3) + line(x0, y0, x0, y1, color, 3)


def pathd(pts):
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts)


def done(g, y, pad=24):
    return g, round(y + pad)


# ================================================================ Chapter 1
@dia("c1-emergent", 1, 0, 2, "Diagram: Parts alone, and the whole",
     "On the left, seven of HEARTH's parts in a column: the pressure shell, the air system, the thermal loop, power, data, crew quarters, "
     "and the hatch. None of them keeps four people alive on its own. Arrows from all seven meet in one box on the right: HEARTH, the whole "
     "module, where the parts work together and might keep four people alive. That box is labeled emergent behavior: behavior that only "
     "shows up when the parts work together, where both the value and the surprises live. A note underneath says systems thinking looks "
     "at the whole, the interactions, and the environment, instead of one part at a time.",
     "A system is parts that interact to produce results none of them produce alone; emergent behavior comes from the interactions; systems thinking looks at the whole, interactions and environment.",
     "SEH5E Part 1 (system definition, emergence, systems thinking); 15288:2023 system definition; ASEP LO 'Identify SE definitions, principles, concepts' and 'systems thinking'.")
def c1_emergent():
    g, y = title("Parts alone, and the whole")
    parts = ["Pressure shell", "Air system", "Thermal loop", "Power", "Data", "Crew quarters", "Hatch"]
    y0 = y + 26
    g += T(30, y0 - 4, "Each part alone", 21, fill=INK2, weight=400)
    for i, p in enumerate(parts):
        py = y0 + 8 + i * 58
        g += chip(30, py, 230, 46, TEAL, p, size=22)
        g += arrow(266, py + 23, 362, y0 + 8 + 3 * 58 + 23 + (i - 3) * 22, LT, 3, 13)
    by = y0 + 8 + 3 * 58 + 23 - 120
    g += rect(368, by, 242, 240, CU, CU, 0, 16)
    g += T(489, by + 52, "HEARTH", 30, "middle", "#ffffff")
    g += T(489, by + 92, ["Together, they", "might keep four", "people alive"], 22, "middle", "#ffffff", 400, 28)
    g += T(489, by + 206, "Emergent behavior", 22, "middle", "#ffffff")
    y = y0 + 8 + 7 * 58 + 10
    s, y = note(y, "Emergent behavior shows up only when the parts work together. The value and the surprises both live there.")
    g += s
    s, y = note(y + 12, "Systems thinking: the whole, the interactions, and the environment, not one part at a time.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c1-cost", 1, 0, 4, "Diagram: Early choices commit the cost",
     "A chart across the life cycle stages: Concept, Development, Production, Utilization and Support, and Retirement. Two lines rise from "
     "left to right. The line for cost locked in by decisions climbs steeply and is already high by the end of the concept stage. The line "
     "for money actually spent climbs slowly and only catches up late. The gap between them at the end of concept is labeled: little spent, "
     "most committed. The shape is drawn to show the idea, not measured data. Below, the cost of fixing the same mistake grows with how late "
     "you catch it: on paper it costs an eraser, in test a redesign, in orbit it can cost the mission.",
     "By the end of concept, a small share of money is spent but decisions lock in most of life cycle cost; fix cost grows with lateness. Curve shape only, no percentages claimed.",
     "SEH5E Part 1 (committed life cycle cost vs time; value of early SE); lesson ch1 S0[4]. Drawn as a qualitative sketch, not the handbook's figure.")
def c1_cost():
    g, y = title("Early choices commit the cost")
    x0, x1, yt, yb = 80, 600, y + 40, y + 330
    g += axes(x0, yt, x1, yb)
    g += T(46, (yt + yb) / 2, "Share of life cycle cost", 21, "middle", INK2, 400).replace("<text ", f'<text transform="rotate(-90 46 {(yt + yb) / 2})" ')
    st = ["Concept", "Develop", "Produce", "Use and", "Retire"]
    st2 = ["", "ment", "tion", "support", "ment"]
    names = [["Concept"], ["Develop", "ment"], ["Produc", "tion"], ["Use and", "support"], ["Retire", "ment"]]
    xs = [x0 + (x1 - x0) * (i + .5) / 5 for i in range(5)]
    for i in range(1, 5):
        xx = x0 + (x1 - x0) * i / 5
        g += line(xx, yt, xx, yb, EDGE, 2, "6 6")
    full = ["Concept", "Development", "Production", "Utilization and Support", "Retirement"]
    for i, (xx, nm) in enumerate(zip(xs, full)):
        g += line(xx, yb, xx, yb + (8 if i % 2 == 0 else 34), EDGE, 2)
        g += T(xx, yb + (30 if i % 2 == 0 else 56), nm, 19, "middle", INK2, 400)
    def f_commit(t): return 1 - math.exp(-t * 7.5)
    def f_spent(t): return t ** 2.4
    pc = [(x0 + (x1 - x0) * t / 100, yb - (yb - yt) * f_commit(t / 100) * .96) for t in range(0, 101, 2)]
    ps = [(x0 + (x1 - x0) * t / 100, yb - (yb - yt) * f_spent(t / 100) * .96) for t in range(0, 101, 2)]
    g += f'<path d="{pathd(pc)}" fill="none" stroke="{CU}" stroke-width="6" stroke-linecap="round"/>'
    g += f'<path d="{pathd(ps)}" fill="none" stroke="{TEAL}" stroke-width="6" stroke-linecap="round"/>'
    xc = x0 + (x1 - x0) / 5
    yc1, yc2 = yb - (yb - yt) * f_commit(.2) * .96, yb - (yb - yt) * f_spent(.2) * .96
    g += line(xc, yc1 + 8, xc, yc2 - 8, INK, 3) + f'<circle cx="{xc}" cy="{yc1}" r="7" fill="{CU}"/><circle cx="{xc}" cy="{yc2}" r="7" fill="{TEAL}"/>'
    g += T(xc + 14, yc1 + 50, ["End of concept:", "little spent,", "most committed"], 21, "start", INK, 700, 26)
    g += T(x1 - 8, yt + 62, "Cost locked in by decisions", 21, "end", CU)
    g += T(x1 - 8, yb - 60, "Money actually spent", 21, "end", TEAL)
    y = yb + 84
    g += T(30, y + 10, "Shape of the idea, not measured data.", 20, "start", INK2, 400, italic=True)
    y += 30
    s, y = grid(y, [("On paper", "costs an eraser", GRN), ("In test", "costs a redesign", AMB), ("In orbit", "can cost the mission", RED)], 3, center=True, stripe=False, hsize=22)
    g += T(30, y + 34, "The same mistake, caught later, costs more.", 21, "start", INK, 700)
    return done(g + s, y + 40)


@dia("c1-nesting", 1, 0, 5, "Diagram: Systems inside systems",
     "Nested boxes. The outer box is HEARTH, FRO's system of interest. Inside it sits the air rack, a system element of HEARTH and a system "
     "in its own right; if FRO buys the rack, it's the system of interest for the company that builds it. Inside the rack are fans, sorbent "
     "beds, valves and a controller, and inside the controller is the controller card. On the right, a down arrow is labeled recursion: the "
     "same processes, requirements, architecture and verification, run again on the level below. A looping arrow is labeled iteration: the "
     "same process run again at the same level, because something learned later changed the answer. The handbook expects both.",
     "System of interest depends on whose job it is; elements are systems in their own right; recursion = same processes at the level below; iteration = repeat at the same level.",
     "SEH5E Part 1 (system of interest, system elements, recursion/iteration of processes); 15288:2023 clause on system structure.")
def c1_nesting():
    g, y = title("Systems inside systems")
    y += 20
    boxes = [("HEARTH", "FRO's system of interest", CU, 30, 410, 0, 470), ("Air rack", "Its builder's system of interest", TEAL, 50, 370, 76, 384),
             ("Fans, sorbent beds, valves, controller", None, BLU, 70, 330, 160, 290), ("Controller card", None, PUR, 90, 290, 272, 74)]
    for nm, sub, c, x, w, dy, hh in boxes:
        yy = y + dy
        g += rect(x, yy, w, hh, TINT[c], c, 3, 14)
        nl = wrapw(nm, w - 30, 22, True)
        g += T(x + 16, yy + 32, nl, 22, "start", c, 700, 26)
        if sub:
            g += T(x + 16, yy + 32 + 26 * len(nl), sub, 20, "start", INK2, 400)
    # recursion and iteration on the right
    rx = 470
    g += T(rx, y + 28, "Recursion", 23, "start", CU)
    g += T(rx, y + 56, ["Same processes,", "level below"], 20, "start", INK2, 400, 24)
    g += arrow(rx + 60, y + 100, rx + 60, y + 300, CU, 5, 20)
    g += T(rx + 76, y + 170, ["module,", "then rack,", "then card"], 20, "start", INK2, 400, 24)
    iy = y + 330
    g += T(rx, iy + 20, "Iteration", 23, "start", TEAL)
    g += T(rx, iy + 48, ["Same level,", "again, after", "learning more"], 20, "start", INK2, 400, 24)
    # a small looping arrow under the iteration words: round and back to the same level
    cx, cy, r = rx + 60, iy + 121, 18
    a0, a1 = math.radians(-60), math.radians(240)
    p0 = (cx + r * math.cos(a0), cy + r * math.sin(a0))
    p1 = (cx + r * math.cos(a1), cy + r * math.sin(a1))
    g += f'<path d="M{p0[0]:.1f} {p0[1]:.1f}A{r} {r} 0 1 1 {p1[0]:.1f} {p1[1]:.1f}" fill="none" stroke="{TEAL}" stroke-width="5" stroke-linecap="round"/>'
    ta = a1 + math.pi / 2  # tangent at the end, travelling clockwise in screen space
    g += head(p1[0] - 8 * math.cos(ta), p1[1] - 8 * math.sin(ta), p1[0] + 7 * math.cos(ta), p1[1] + 7 * math.sin(ta), TEAL, 16)
    y = y + 470 + 20
    s, y = note(y, "A program that never goes back to an earlier answer probably isn't learning anything.")
    return done(g + s, y)


@dia("c1-stages", 1, 2, 0, "Diagram: The six life cycle stages",
     "The handbook's generic life cycle stages, top to bottom, with a decision gate between them. Concept: figure out what's needed and "
     "whether it's feasible. Development: define, design, build, verify and validate it. Production: make it. Then Utilization, when people "
     "use it, and Support, which keeps it working, drawn side by side because they run at the same time; HEARTH will spend fifteen years "
     "there. Retirement: take it out of service and dispose of it, which for HEARTH means planning how it leaves orbit with the station.",
     "Generic stages are Concept, Development, Production, Utilization, Support, Retirement; Utilization and Support run in parallel; gates sit between stages.",
     "SEH5E Part 2 life cycle stages (generic life cycle, from ISO/IEC/IEEE 24748-1); ASEP LO 'awareness level concepts for lifecycles'.")
def c1_stages():
    g, y = title("The six life cycle stages")
    y += 18
    rows = [("Concept", "What's needed, and is it feasible?", TEAL), ("Development", "Define, design, build, verify, validate", BLU),
            ("Production", "Make it", PUR)]
    for nm, sub, c in rows:
        s, h = block(30, y, 580, nm, sub, c)
        g += s
        y += h
        g += f'<path d="M320 {y + 8}l14 14l-14 14l-14-14z" fill="{AMB}"/>'
        y += 44
    s1, h1 = block(30, y, 283, "Utilization", "People use it", GRN)
    s2, h2 = block(327, y, 283, "Support", "Keeps it working", GRND)
    hh = max(h1, h2)
    g += block(30, y, 283, "Utilization", "People use it", GRN, h=hh)[0] + block(327, y, 283, "Support", "Keeps it working", GRND, h=hh)[0]
    y += hh + 8
    g += T(320, y + 22, "Side by side. HEARTH: fifteen years here.", 21, "middle", GRND)
    y += 34
    g += f'<path d="M320 {y + 8}l14 14l-14 14l-14-14z" fill="{AMB}"/>'
    y += 44
    s, h = block(30, y, 580, "Retirement", "Take it out of service and dispose of it. For HEARTH: plan how it leaves orbit with the station.", RED)
    g += s
    y += h + 16
    g += f'<path d="M48 {y + 2}l11 11l-11 11l-11-11z" fill="{AMB}"/>' + T(70, y + 21, "Decision gate between stages", 21, "start", GOLD)
    return done(g, y + 24)


@dia("c1-gates", 1, 2, 1, "Diagram: What a decision gate can decide",
     "Evidence flows into a decision gate from the technical reviews, such as a system requirements review or a preliminary design review. "
     "Leaders look at it and pick one of six options: proceed to the next stage; proceed with action items to close; keep working in the "
     "current stage; go back to an earlier stage; put the project on hold; or end it. The options aren't just yes or no.",
     "A gate is a planned point where leaders decide on evidence; six options (proceed, proceed with actions, continue current stage, go back, hold, terminate); technical reviews feed gates.",
     "SEH5E Part 2 decision gates (options per ISO/IEC/IEEE 24748-1 / 15288 life cycle); lesson ch1 S2[1].")
def c1_gates():
    g, y = title("What a decision gate can decide")
    y += 16
    s, h = block(30, y, 580, "Evidence in", "From technical reviews, like a system requirements review or a preliminary design review", TEAL)
    g += s
    y += h
    g += arrow(320, y + 4, 320, y + 40)
    y += 46
    g += f'<path d="M320 {y}l70 52l-70 52l-70-52z" fill="{AMB}"/>' + T(320, y + 60, "Gate", 24, "middle", DK)
    y += 104
    opts = [("Proceed to the next stage", GRN), ("Proceed with action items to close", GRN), ("Keep working in the current stage", AMB),
            ("Go back to an earlier stage", AMB), ("Put the project on hold", RED), ("End it", RED)]
    y += 20
    for i, (o, c) in enumerate(opts):
        g += line(320, y - 20, 320, y + i * 56 + 24, EDGE, 3) if i == 0 else ''
    g = g.replace(line(320, y - 20, 320, y + 24, EDGE, 3), '')
    for i, (o, c) in enumerate(opts):
        yy = y + i * 56
        g += chip(60, yy, 520, 44, c if c != AMB else GOLD, o, size=22)
    y += 6 * 56 + 6
    s, y = note(y, "The options aren't just yes or no.")
    return done(g + s, y)


@dia("c1-vee", 1, 3, 1, "Diagram: The V",
     "A V shape. Down the left side you define, which is decomposition: stakeholder needs, then system requirements, then architecture, then "
     "design. At the bottom you build. Up the right side you integrate and prove, one level at a time: verify the parts against their "
     "requirements, integrate and verify subsystems, integrate and verify the system against the system requirements, and at the top "
     "validate the whole against the stakeholders' needs. Dashed lines join each level on the left to its partner on the right: the "
     "requirement you write on the way down is the thing you test on the way up. A note says the V only loosely reads left to right as "
     "time; real programs go up and down it many times.",
     "Left side defines/decomposes (stakeholder needs, system requirements, architecture, design); bottom builds; right side integrates and verifies level by level; top validates against stakeholder needs; each left level pairs with a right level.",
     "SEH5E Part 2 (Vee model as a view of the technical processes); 15288:2023 verification vs validation definitions; lesson ch1 S3[0] and S3[1].")
def c1_vee():
    g, y = title("The V")
    y0 = y + 30
    L = ["Stakeholder needs", "System requirements", "Architecture", "Design"]
    R = [["Validate the whole", "against stakeholder", "needs"], "Integrate and verify the system", "Integrate and verify subsystems", "Verify the parts"]
    bw, bh, step, dx = 196, 84, 100, 24
    g += f'<path d="M{44 + bw/2} {y0 + bh/2}L320 {y0 + 4*step + 30}L{596 - bw/2} {y0 + bh/2}" fill="none" stroke="{PANEL}" stroke-width="36" stroke-linejoin="round"/>'
    for i in range(4):
        yy = y0 + i * step
        lx, rx = 44 + i * dx, 596 - bw - i * dx
        g += line(lx + bw, yy + bh / 2, rx, yy + bh / 2, GOLD, 3, "8 7")
        g += chip(lx, yy, bw, bh, TEAL, L[i], size=21)
        g += chip(rx, yy, bw, bh, CU if i else GRND, R[i], size=19 if i == 0 else 20)
    yb = y0 + 4 * step
    g += chip(232, yb, 176, 64, DK, "Build", size=24)
    g += arrow(22, y0 + 6, 22, yb + 40, TEAL, 5)
    g += arrow(618, yb + 40, 618, y0 + 6, CU, 5)
    y = yb + 92
    g += T(30, y, "Down the left: define and decompose", 21, "start", TEAL)
    g += T(30, y + 30, "Up the right: integrate and verify, level by level", 21, "start", CU)
    g += T(30, y + 60, "Dashed line: each level's partner", 21, "start", GOLD)
    y += 82
    s, y = note(y, "The requirement you write on the way down is the thing you test on the way up. Real programs climb up and down it many times.")
    return done(g + s, y)


@dia("c1-groups", 1, 3, 3, "Diagram: The four process groups",
     "The four process groups from ISO/IEC/IEEE 15288 that the handbook uses, with every process in each. Agreement processes, buying and "
     "supplying: acquisition and supply. Organizational project-enabling processes, which give projects what they need: life cycle model "
     "management, infrastructure management, portfolio management, human resource management, quality management, and knowledge management. "
     "Technical management processes, which plan, assess, decide and control: project planning, project assessment and control, decision "
     "management, risk management, configuration management, information management, measurement, and quality assurance. Technical processes, "
     "which do the engineering from mission analysis to disposal: business or mission analysis, stakeholder needs and requirements definition, "
     "system requirements definition, system architecture definition, design definition, system analysis, implementation, integration, "
     "verification, transition, validation, operation, maintenance, and disposal. At the bottom: verification asks whether you built it "
     "right; validation asks whether you built the right thing.",
     "15288:2023 has 2 agreement, 6 organizational project-enabling, 8 technical management, 14 technical processes (30 total), names as listed; verification = built it right, validation = built the right thing.",
     "ISO/IEC/IEEE 15288:2023 clause 6 process list as used in SEH5E Part 2 chapter structure; ASEP flyer Part 2 grouping (agreement/enabling, technical management, technical).")
def c1_groups():
    g, y = title("The four process groups")
    y += 16
    s, y2 = block(30, y, 283, "Agreement", ["Acquisition", "Supply"], AMB, size=20)
    s2, h2 = block(327, y, 283, "Organizational project-enabling", ["Life cycle model management", "Infrastructure management", "Portfolio management",
                                                                    "Human resource management", "Quality management", "Knowledge management"], GRN, size=20)
    hh = max(y2, h2)
    g += block(30, y, 283, "Agreement", ["Acquisition", "Supply"], AMB, size=20, h=hh)[0] + s2
    g += T(48, y + hh - 46, ["Buying and", "supplying"], 20, "start", INK2, 400, 24, italic=True)
    y += hh + 14
    tm = ["Project planning", "Project assessment and control", "Decision management", "Risk management", "Configuration management",
          "Information management", "Measurement", "Quality assurance"]
    tp = ["Business or mission analysis", "Stakeholder needs and requirements definition", "System requirements definition",
          "System architecture definition", "Design definition", "System analysis", "Implementation", "Integration", "Verification",
          "Transition", "Validation", "Operation", "Maintenance", "Disposal"]
    a, ha = block(30, y, 283, "Technical management", tm, TEAL, size=20)
    b, hb = block(327, y, 283, "Technical", tp, CU, size=20)
    hh = max(ha, hb)
    g += block(30, y, 283, "Technical management", tm, TEAL, size=20, h=hh)[0] + b
    g += T(48, y + hh - 46, ["Plan, assess,", "decide, control"], 20, "start", INK2, 400, 24, italic=True)
    y += hh + 14
    g += T(30, y + 24, "2 + 6 + 8 + 14 = 30 processes", 22, "start", INK)
    y += 40
    s, y = grid(y, [("Verification", "Did we build it right? Against the requirements.", TEAL),
                    ("Validation", "Did we build the right thing? For the stakeholders, in the real environment.", CU)], 2)
    return done(g + s, y)


@dia("c1-plan", 1, 4, 3, "Diagram: The SEMP and the WBS",
     "Two planning products from the first week. The systems engineering management plan, or SEMP, says which processes you'll use, how "
     "you'll tailor them, what reviews you'll hold, who owns what, and how technical work ties to the schedule. Below it, a work breakdown "
     "structure for HEARTH, drawn as a tree: the HEARTH module at the top, split into example pieces such as systems engineering and "
     "management, the pressure shell and hatches, air and thermal, power and data, crew quarters, and integration and test. Each piece is "
     "small enough to own, estimate and schedule, and the schedule, budget and staffing are built on those pieces.",
     "SEMP content (processes, tailoring, reviews, ownership, schedule tie); WBS splits the job into ownable pieces that schedule, budget and staffing build on. WBS elements are illustrative.",
     "SEH5E Part 2 project planning process (SEMP, WBS); 15288:2023 project planning; ASEP LO 'awareness level concepts of planning'.")
def c1_plan():
    g, y = title("The SEMP and the WBS")
    y += 14
    s, h = block(30, y, 580, "SEMP: systems engineering management plan",
                 ["Which processes you'll use, and how you'll tailor them", "What reviews you'll hold", "Who owns what",
                  "How technical work ties to the schedule"], TEAL)
    g += s
    y += h + 26
    g += T(30, y + 8, "WBS for HEARTH (example pieces)", 23, "start", CU)
    y += 26
    g += chip(200, y, 240, 52, CU, "HEARTH module", size=23)
    top = y + 52
    kids = ["Systems engineering and management", "Pressure shell and hatches", "Air and thermal", "Power and data", "Crew quarters",
            "Integration and test"]
    y = top + 30
    g += line(320, top, 320, top + 14, CU, 3) + line(165, top + 14, 475, top + 14, CU, 3)
    for i, k in enumerate(kids):
        cx = 30 + (i % 2) * 300
        yy = y + (i // 2) * 84
        if i < 2:
            g += line(cx + 135, top + 14, cx + 135, yy, CU, 3)
        g += chip(cx, yy, 280, 70, TINT[CU], k, tc=DK, size=21)
    y += 3 * 84
    s, y = note(y, "Each piece small enough to own, estimate and schedule. The schedule, budget and staffing are built on the pieces.")
    return done(g + s, y)


# ================================================================ Chapter 2
@dia("c2-stakeholders", 2, 0, 4, "Diagram: HEARTH's stakeholders",
     "HEARTH sits in the middle of the people with a stake in it across its whole life. Halo pays for it, as the acquirer. The crews will "
     "live in it. The flight controllers will watch it. The technicians build and test it, and FRO itself has a stake. The safety office "
     "and the federal certifier regulate it. And the people who'll launch it, keep it running, and one day bring it down. Some use the "
     "system, some operate or maintain it, some regulate it, and some are simply affected by it. A note says when needs conflict, the "
     "systems engineer doesn't quietly pick a winner: the stakeholders who own the conflict settle it with the facts in front of them, "
     "and the result gets written down.",
     "Stakeholders = everyone with an interest across the life cycle, not just the payer; conflicts go to the stakeholders who own them and are recorded.",
     "SEH5E Part 2 stakeholder needs and requirements definition (stakeholder identification, conflict resolution); lesson ch2 S0[4].")
def c2_stakeholders():
    g, y = title("HEARTH's stakeholders")
    y += 16
    g += chip(200, y, 240, 60, CU, "HEARTH", size=28)
    y += 78
    items = [("Pays for it", "Halo, the acquirer", TEAL), ("Lives in it", "The crews", GRN), ("Watches it", "Flight controllers", BLU),
             ("Builds and tests it", "Technicians, and FRO itself", PUR), ("Regulates it", "The safety office, the federal certifier", RED),
             ("Launches it, keeps it running, brings it down", "Launch, operations and disposal teams", GOLD)]
    s, y = grid(y, items, 2, size=20, hsize=22)
    g += s
    y += 18
    s, y = note(y, "Everyone with an interest across its whole life. Needs conflict? The stakeholders who own it settle it, with the facts, and it gets written down.")
    return done(g + s, y)


@dia("c2-elicit", 2, 0, 5, "Diagram: Four ways to elicit needs",
     "Four elicitation techniques and what each catches. Interviews get what people remember and are willing to say. Workshops bring "
     "conflicts into the open, but they favor whoever talks most. Watching people work catches what they'd never think to mention. Mockups "
     "and prototypes catch what nobody can picture from a drawing, so build them cheap enough to be wrong. Each one has a blind spot, so good "
     "elicitation uses several at once and compares what each turned up.",
     "Elicitation techniques: interviews, workshops, observation, mockups/prototypes; each has a blind spot; use several and compare.",
     "SEH5E Part 2 stakeholder needs and requirements definition (elicitation activities and techniques); lesson ch2 S0[3] and S0[5].")
def c2_elicit():
    g, y = title("Four ways to elicit needs")
    y += 16
    s, y = grid(y, [("Interviews", "Get what people remember and are willing to say.", TEAL),
                    ("Workshops", "Bring conflicts into the open. But they favor whoever talks most.", CU),
                    ("Watching people work", "Catches what they'd never think to mention.", GRN),
                    ("Mockups and prototypes", "Catch what nobody can picture from a drawing. Cheap enough to be wrong.", PUR)], 2)
    g += s
    s, y = note(y + 18, "Each one has a blind spot. Use several at once and compare what each turned up.")
    return done(g + s, y)


@dia("c2-concepts", 2, 1, 2, "Diagram: ConOps, OpsCon and scenarios",
     "Two views side by side. The concept of operations, or ConOps, is the organization's view: how Halo means to run its station and where "
     "HEARTH fits in its plans; it usually starts in mission analysis. The operational concept, or OpsCon, is the user's view of one system: "
     "how a crew will actually live, work and respond in HEARTH; it's built in stakeholder needs definition. The OpsCon is made of scenarios: "
     "a day in the life for the normal day; off nominal and emergency scenarios such as fire, depressurization, a toxic leak, or a sick crew "
     "member; and maintenance scenarios for the person with a wrench. Each scenario names the actors, the steps, the conditions and the timing.",
     "ConOps = organization's view, usually starts in mission analysis; OpsCon = user's view of one system, built in stakeholder needs definition; OpsCon made of scenarios (nominal, off nominal/emergency, maintenance) naming actors, steps, conditions, timing.",
     "SEH5E Part 2 life cycle concepts (ConOps vs OpsCon, per ISO/IEC/IEEE 29148 usage); lesson ch2 S1[1] and S1[2].")
def c2_concepts():
    g, y = title("ConOps, OpsCon and scenarios")
    y += 16
    s, y = grid(y, [("ConOps", "The organization's view: how Halo means to run its station, and where HEARTH fits. Usually starts in mission analysis.", TEAL),
                    ("OpsCon", "The user's view of one system: how a crew will actually live, work and respond in HEARTH. Built in stakeholder needs definition.", CU)], 2)
    g += s
    g += arrow(468, y + 4, 468, y + 40, CU)
    y += 48
    g += T(30, y + 20, "An OpsCon is made of scenarios", 23, "start", CU)
    y += 36
    s, y = grid(y, [("A day in the life", "The normal day", GRN),
                    ("Off nominal and emergency", "Fire, depressurization, a toxic leak, a sick crew member", RED),
                    ("Maintenance", "The person with a wrench", BLU)], 1, gap=10)
    g += s
    s, y = note(y + 16, "Each scenario names the actors, the steps, the conditions and the timing.")
    return done(g + s, y)


@dia("c2-measures", 2, 2, 3, "Diagram: MOE, MOP, TPM",
     "Three measures that stack, top to bottom. At the top, a measure of effectiveness, an MOE: how well the system does its mission from "
     "the stakeholder's point of view, without naming a solution. HEARTH's example: all four crew reach safety within the time a scenario "
     "allows. Colleen's version: whether we got there. In the middle, measures of performance, MOPs: how the system itself performs, in "
     "terms an engineer can measure, such as how long the hatch takes to open and how much air the cabin fans move. Her version: how fast "
     "this thing cruises. At the bottom, a technical performance measure, a TPM: a critical MOP tracked through development against a "
     "planned value and a limit, so trouble shows before the review. Her version: the fuel I check every leg. Key performance parameters "
     "are the few measures the program truly can't miss, picked from among the MOEs and MOPs. An arrow back up shows that a change at the "
     "bottom, a heavier hatch or a slower fan, can be traced to what it costs at the top.",
     "MOE = stakeholder view, solution independent; MOPs = measurable system performance that explain MOEs; TPMs = critical MOPs tracked vs plan and limit; KPPs picked from MOEs and MOPs.",
     "SEH5E Part 3 technical measurement (MOE/MOP/TPM/KPP relationships, after INCOSE Technical Measurement Guide); lesson ch2 S2.")
def c2_measures():
    g, y = title("MOE, MOP, TPM")
    y += 16
    items = [("MOE: measure of effectiveness", "Stakeholder's view, no solution named. All four crew reach safety within the time a scenario allows.", TEAL, "Whether we got there"),
             ("MOPs: measures of performance", "How the system performs, measurably. How long the hatch takes to open. How much air the cabin fans move.", BLU, "How fast this thing cruises"),
             ("TPM: technical performance measure", "A critical MOP tracked through development against a planned value and a limit.", CU, "The fuel I check every leg")]
    xs = [30, 60, 90]
    for i, (a, b, c, q) in enumerate(items):
        s, h = block(xs[i], y, 520 - 30 * i + 30, a, b, c)
        g += s
        g += T(xs[i] + 26, y + h + 26, f'Colleen: "{q}"', 20, "start", INK2, 400, italic=True)
        y += h + 34
        if i < 2:
            g += arrow(xs[i] + 280, y + 2, xs[i] + 280, y + 34, c)
            y += 38
    g += poly_arrow([(600, y - 60), (622, y - 60), (622, 120), (600, 120)], GOLD, 4, 14, "8 6")
    y += 6
    s, y = note(y, "Key performance parameters: the few the program can't miss, picked from the MOEs and MOPs.", fill=TINT[AMB], color=GOLD)
    g += s
    s, y = note(y + 12, "Dashed arrow: a heavier hatch or a slower fan traces up to what it costs at the top.")
    return done(g + s, y)


@dia("c2-need", 2, 3, 2, "Diagram: From need to requirement",
     "Three steps top to bottom. First, a need, written in the stakeholder's words: Helen's, that if there's a fire while they sleep, all "
     "four get out or to a safe place before the smoke gets them. Second, a stakeholder requirement, a statement you can check: who, what, "
     "under what conditions, how well, with no design hiding inside it, traced back to the need and the scenario. Third, system requirements "
     "definition picks it up to say what the system itself must do. A return arrow from the requirement back to the need is labeled "
     "requirements validation: did we write down what they actually meant? Walk the stakeholders through the requirements, the scenarios "
     "and a mockup, and ask them. Write down every assumption, with someone to confirm it.",
     "Needs are the stakeholder's words; stakeholder requirements are checkable (who, what, conditions, how well), design free, traced; requirements validation checks the requirement set against the needs before design.",
     "SEH5E Part 2 stakeholder needs and requirements definition (needs vs requirements, requirements validation); INCOSE Needs and Requirements Manual concepts; lesson ch2 S3.")
def c2_need():
    g, y = title("From need to requirement")
    y += 16
    s, h = block(30, y, 520, "Need, in the stakeholder's words",
                 "Helen's: if there's a fire while they sleep, all four get out or to a safe place before the smoke gets them.", TEAL)
    g += s
    top = y + h / 2
    y += h
    g += arrow(290, y + 4, 290, y + 40, INK2)
    y += 46
    s, h = block(30, y, 520, "Stakeholder requirement, a statement you can check",
                 ["Who, what, under what conditions, how well", "No design hiding inside it", "Traced to the need and the scenario"], CU)
    g += s
    bot = y + h / 2
    y += h
    g += poly_arrow([(552, bot), (596, bot), (596, top), (556, top)], GRND, 5, 18)
    g += f'<g transform="translate(610 {(top + bot) / 2:.0f}) rotate(90)">' + T(0, 0, "Validation", 20, "middle", GRND) + '</g>'
    g += arrow(290, y + 4, 290, y + 40, INK2)
    y += 46
    s, h = block(30, y, 520, "System requirements definition", "What the system itself must do. Next chapter.", BLU)
    g += s
    y += h + 18
    s, y = note(y, "Requirements validation: did we write down what they actually meant? Walk them through the requirements, the scenarios and a mockup.", fill=TINT[GRN], color=GRND)
    g += s
    s, y = note(y + 12, "Write down every assumption, with someone to confirm it.")
    return done(g + s, y)


@dia("c2-boundary", 2, 4, 1, "Diagram: Drawing the boundary",
     "Four nested rings. In the middle, the system of interest: HEARTH, with its crew inside the picture, because in an emergency the "
     "people are part of how the system behaves. Around it, the systems it interacts with, such as the host station and the ground. Around "
     "those, the enabling systems that support it through its life, such as the test cell and launch services. Outside everything, the "
     "environment. A note says drawing the boundary is a decision, and drawing it too tight leaves out the things that make the system work "
     "or fail.",
     "System of interest, interacting systems, enabling systems, environment; boundary is a decision; humans can be inside the boundary.",
     "SEH5E Part 1 system concepts (system of interest, enabling systems, interacting systems, context); 15288:2023 enabling system definition; lesson ch2 S4[0] and S4[1].")
def c2_boundary():
    g, y = title("Drawing the boundary")
    y += 16
    rings = [("Environment", INK2, 30, 580, 460, 0), ("Enabling systems: the test cell, launch services", GRND, 52, 536, 400, 46),
             ("Interacting systems: the host station, the ground", BLU, 74, 492, 300, 120)]
    for i, (nm, c, x, w, h, dy) in enumerate(rings):
        g += rect(x, y + dy, w, h, TINT.get(c, "#ffffff") if i else "#ffffff", c, 3, 18, None if i else "10 8")
        g += T(x + 16, y + dy + 30, wrapw(nm, w - 30, 20, True), 20, "start", c, 700, 24)
    yy = y + 194
    g += rect(110, yy, 420, 160, CU, CU, 0, 16)
    g += T(320, yy + 44, "System of interest: HEARTH", 23, "middle", "#ffffff")
    for i in range(4):
        cx = 215 + i * 70
        g += f'<circle cx="{cx}" cy="{yy + 92}" r="13" fill="#ffffff"/><rect x="{cx - 16}" y="{yy + 108}" width="32" height="26" rx="10" fill="#ffffff"/>'
    y += 460 + 18
    s, y = note(y, "The crew are inside the picture. Drawing the boundary is a decision; too tight leaves out what makes the system work or fail.")
    return done(g + s, y)


@dia("c2-loops", 2, 4, 5, "Diagram: Loops, delays, stocks and flows",
     "Four small pictures. A reinforcing loop feeds itself, so a small change keeps growing, the way a rumor spreads or a debt piles up; its "
     "line curves upward. A balancing loop pulls a value back toward a target, the way the thermostat on HEARTH's thermal loop does all day; "
     "its line settles onto the target. A delay makes a loop misbehave: turn the setpoint down, feel nothing for ten minutes, turn it down "
     "again, and the cabin overshoots and comes back cold; its line dips below the target and climbs back. A stock is an amount, like oxygen "
     "in the cabin or water in a tank, and flows fill it or drain it; watching every flow tells you more than staring at one valve.",
     "Reinforcing loops amplify, balancing loops seek a target, delays cause overshoot, stocks are changed by flows.",
     "SEH5E Part 1 systems thinking (feedback, delays, stocks and flows); lesson ch2 S4[4] and S4[5].")
def c2_loops():
    g, y = title("Loops, delays, stocks and flows")
    y += 16
    def mini(x, yy, kind):
        s = rect(x + 14, yy + 66, 254, 110, "#ffffff", EDGE, 2, 8)
        x0, y0, x1, y1 = x + 26, yy + 76, x + 256, yy + 166
        if kind == "r":
            pts = [(x0 + (x1 - x0) * t / 40, y1 - (y1 - y0) * (math.exp(t / 40 * 3) - 1) / (math.e ** 3 - 1)) for t in range(41)]
            s += f'<path d="{pathd(pts)}" fill="none" stroke="{RED}" stroke-width="5"/>'
        else:
            tgt = y0 + 30 if kind == "b" else y0 + 55
            s += line(x0, tgt, x1, tgt, GOLD, 2, "6 5") + T(x1 - 2, tgt - 6 if kind == "b" else tgt + 20, "target", 18, "end", GOLD, 400)
            if kind == "b":
                pts = [(x0 + (x1 - x0) * t / 40, tgt + (y1 - tgt - 6) * math.exp(-t / 40 * 4)) for t in range(41)]
            else:
                # starts warm (above the target), is turned down, falls through it, dips below, and climbs back
                pts = [(x0 + (x1 - x0) * t / 40, tgt - (tgt - y0 - 4) * math.exp(-t / 40 * 2.6) * math.cos(t / 40 * 7)) for t in range(41)]
                pts = [(px, max(y0, min(py, y1))) for px, py in pts]
            s += f'<path d="{pathd(pts)}" fill="none" stroke="{TEAL if kind == "b" else PUR}" stroke-width="5"/>'
        return s
    items = [("Reinforcing loop", "Feeds itself. A rumor, a debt.", RED, "r"), ("Balancing loop", "Pulls back to a target. The thermostat.", TEAL, "b"),
             ("Delay", "Act on old news, and the cabin overshoots and comes back cold.", PUR, "d")]
    pos = [(30, y), (330, y), (30, y + 300)]
    for (a, b, c, k), (px, py) in zip(items, pos):
        s, h = block(px, py, 280, a, None, c)
        g += rect(px, py, 280, 280, "#ffffff", EDGE, 2.5) + f'<rect x="{px}" y="{py}" width="11" height="280" rx="5" fill="{c}"/>'
        g += T(px + 24, py + 34, a, 23, "start", c)
        g += mini(px, py, k)
        g += T(px + 24, py + 206, wrapw(b, 240, 20), 20, "start", INK2, 400, 25)
    # stock and flow
    px, py = 330, y + 300
    g += rect(px, py, 280, 280, "#ffffff", EDGE, 2.5) + f'<rect x="{px}" y="{py}" width="11" height="280" rx="5" fill="{BLU}"/>'
    g += T(px + 24, py + 34, "Stock and flows", 23, "start", BLU)
    g += rect(px + 90, py + 70, 100, 110, "#ffffff", BLU, 3, 8) + f'<rect x="{px + 92}" y="{py + 112}" width="96" height="66" rx="6" fill="{TINT[BLU]}"/>'
    g += T(px + 140, py + 154, "oxygen", 19, "middle", BLU)
    g += arrow(px + 24, py + 96, px + 86, py + 96, BLU, 5) + arrow(px + 194, py + 150, px + 262, py + 150, BLU, 5)
    g += T(px + 24, py + 86, "in", 19, "start", INK2, 400) + T(px + 262, py + 140, "out", 19, "end", INK2, 400)
    g += T(px + 24, py + 216, ["Flows fill it or drain it.", "Watch every flow."], 20, "start", INK2, 400, 25)
    return done(g, y + 600)


@dia("c2-complex", 2, 4, 7, "Diagram: Complicated or complex",
     "Two columns compared. A complicated system has many parts, but its behavior is predictable once each part is understood; HEARTH's "
     "example is a pressure shell; it yields to analysis and expertise. A complex system has parts that adapt to each other, often including "
     "people, so its behavior can't be fully predicted from its parts and may change from one run to the next; HEARTH's example is a crew "
     "leaving a dark module during a fire; it also needs trials in realistic conditions, extra margin, and learning from each trial. A note "
     "says for HEARTH, that means people walk the tape, and the model isn't the final answer.",
     "Complicated: many parts, predictable once parts understood, analysis and expertise; complex: adaptive parts (often people), not fully predictable, needs realistic trials, margin and learning.",
     "SEH5E Part 1 systems science/complexity (complicated vs complex); lesson ch2 S4[7].")
def c2_complex():
    g, y = title("Complicated or complex")
    y += 16
    s, y = grid(y, [("Complicated", ["Many parts", "Predictable once each part is understood", "Example: a pressure shell",
                                     "Yields to analysis and expertise"], TEAL),
                    ("Complex", ["Parts adapt to each other, often people", "Can't be fully predicted; may change run to run",
                                 "Example: a crew leaving a dark module in a fire", "Also needs realistic trials, extra margin, learning"], CU)], 2)
    g += s
    s, y = note(y + 16, "For HEARTH: people walk the tape, and the model isn't the final answer.")
    return done(g + s, y)


# ================================================================ Chapter 3
@dia("c3-kinds", 3, 0, 3, "Diagram: Kinds of requirement, and the pattern",
     "Five kinds of system requirement. Functional says what the system must do: detect smoke, sound the alarm. Performance says how well: "
     "within so many seconds, at so many decibels. Interface says what must cross a boundary, and in what form. A constraint limits the "
     "choices without being a function: the launch mass, a standard the program must meet, a material nobody may use. A quality "
     "characteristic, such as reliability or maintainability, shapes the whole design. Below, the plain pattern most good requirements "
     "follow, as a row of blocks: the subject, then shall, then what it does, how well, and under what conditions. A function with no "
     "number can't be verified, and a number with no function has nothing to hang on.",
     "Requirement kinds: functional, performance, interface, constraint, quality characteristic; pattern subject + shall + function + performance + conditions.",
     "SEH5E Part 2 system requirements definition (requirement types); INCOSE Guide to Writing Requirements pattern concept; lesson ch3 S0[3].")
def c3_kinds():
    g, y = title("Kinds of requirement, and the pattern")
    y += 16
    s, y = grid(y, [("Functional", "What it must do: detect smoke, sound the alarm", TEAL), ("Performance", "How well: within so many seconds, at so many decibels", BLU),
                    ("Interface", "What must cross a boundary, and in what form", PUR), ("Constraint", "Limits the choices: launch mass, a standard, a banned material", RED)], 2)
    g += s
    s, h = block(30, y + 14, 580, "Quality characteristic", "Such as reliability or maintainability: shapes the whole design", GRN)
    g += s
    y += 14 + h + 28
    g += T(30, y, "The pattern", 23, "start", CU)
    y += 16
    parts = [("Subject", TEAL), ("shall", DK), ("what it does", BLU), ("how well", PUR), ("under what conditions", GOLD)]
    ws = [100, 70, 124, 104, 166]
    x = 30
    for (p, c), w in zip(parts, ws):
        g += chip(x, y, w, 72, c, p, size=20)
        x += w + 4
    y += 90
    s, y = note(y, "A function with no number can't be verified. A number with no function has nothing to hang on.")
    return done(g + s, y)


@dia("c3-good", 3, 1, 1, "Diagram: What makes a requirement good",
     "Nine characteristics of a good requirement, in a grid. Necessary: something real breaks or goes missing without it. Appropriate: at "
     "the right level, saying what, not how. Unambiguous: only one reasonable reading. Complete: stands on its own. Singular: one thing, so "
     "it can pass or fail on its own. Feasible: can be met within cost, schedule, technology and physics. Verifiable: there's a way to show "
     "it was met. Correct: says what the need actually is. Conforming: follows the project's agreed pattern and style. Below, the whole set "
     "should also be complete and consistent, with no gaps and no two requirements fighting. And traceability isn't on the list: it's an "
     "attribute every requirement carries.",
     "Individual requirement characteristics: necessary, appropriate, unambiguous, complete, singular, feasible, verifiable, correct, conforming; set: complete, consistent; traceability is an attribute, not a characteristic here.",
     "INCOSE Guide to Writing Requirements (C1 to C9 individual, set characteristics) as summarized in SEH5E Part 2 requirements definition; lesson ch3 S1[1].")
def c3_good():
    g, y = title("What makes a requirement good")
    y += 16
    items = [("Necessary", "Something breaks without it"), ("Appropriate", "Right level: what, not how"), ("Unambiguous", "One reasonable reading"),
             ("Complete", "Stands on its own"), ("Singular", "One thing, passes or fails alone"), ("Feasible", "Cost, schedule, technology, physics"),
             ("Verifiable", "A way to show it was met"), ("Correct", "Says what the need actually is"), ("Conforming", "Agreed pattern and style")]
    s, y = grid(y, [(a, b, [TEAL, BLU, CU][i // 3]) for i, (a, b) in enumerate(items)], 3, size=20, hsize=21, gap=10)
    g += s
    s, y = note(y + 16, "The whole set: complete and consistent. No gaps, no two requirements fighting.", fill=TINT[TEAL], color=TEAL)
    g += s
    s, y = note(y + 12, "Traceability isn't on the list. It's an attribute every requirement carries.")
    return done(g + s, y)


@dia("c3-anatomy", 3, 1, 4, "Diagram: Before and after, SR-041",
     "Before: the cabin shall be quiet, crossed out, because it has more than one reading and no way to verify it. After: SR-041, split into "
     "its parts. The condition: with all HEARTH systems in their nominal sleep period mode. The subject: the continuous noise level at the "
     "head position of each sleep station. Shall not exceed. How well: 45 dBA. Beside it, the attributes that travel with it: identifier "
     "SR-041, parent STK-012 for crew sleep, verification by test. Every requirement also carries its rationale, owner, priority and status, "
     "and rationale is the one people skip and later miss the most.",
     "SR-041 example parsed into condition, subject, shall, performance; attributes: ID, parent, verification method, rationale, owner, priority, status.",
     "Lesson ch3 S1[2] and S1[4] (example and attribute list); INCOSE Guide to Writing Requirements attributes concept.")
def c3_anatomy():
    g, y = title("Before and after: SR-041")
    y += 16
    g += rect(30, y, 580, 92, TINT[RED], RED, 2.5)
    g += T(50, y + 40, "Before: The cabin shall be quiet.", 23, "start", RED)
    g += line(50, y + 32, 400, y + 32, RED, 3)
    g += T(50, y + 74, "Ambiguous, unverifiable", 19, "start", RED, 400)
    y += 112
    g += T(30, y + 6, "After, part by part", 23, "start", CU)
    y += 20
    parts = [("Condition", "With all HEARTH systems in their nominal sleep period mode,", GOLD),
             ("Subject", "the continuous noise level at the head position of each sleep station", TEAL),
             ("Shall", "shall not exceed", DK), ("How well", "45 dBA.", PUR)]
    for a, b, c in parts:
        s, h = block(30, y, 580, None, None, c, h=10)
        bl = wrapw(b, 400, 22, True)
        hh = 22 + 28 * len(bl)
        g += rect(30, y, 580, hh, "#ffffff", EDGE, 2) + f'<rect x="30" y="{y}" width="140" height="{hh}" rx="10" fill="{c}"/>'
        g += T(100, y + hh / 2 + 8, a, 21, "middle", "#ffffff")
        g += T(186, y + 32, bl, 22, "start", INK, 700, 28)
        y += hh + 8
    y += 14
    s, y = grid(y, [("Shown", ["ID: SR-041", "Parent: STK-012, crew sleep", "Verification: test"], TEAL),
                    ("Also carried", ["Rationale: what the number protects", "Owner", "Priority", "Status"], CU)], 2, size=20)
    g += s
    s, y = note(y + 14, "Rationale is the one people skip, and later miss the most.")
    return done(g + s, y)


@dia("c3-methods", 3, 2, 0, "Diagram: Four ways to prove it",
     "The four main verification methods, each with a HEARTH example. Inspection is looking: the label is there, the part number matches, "
     "the dimension is right. Analysis is calculation, modeling and simulation, for what you can't fully test, like fifteen years of "
     "micrometeoroids. Demonstration is operating it and watching, without instrumented measurements: a crew member opens the hatch without "
     "tools. Test is operating it under controlled conditions and measuring: the leak rate at pressure, the noise at the pillow. A note adds "
     "analogy or similarity, using evidence from an item already verified under the same conditions, and says every requirement gets its "
     "method when it's written.",
     "Verification methods: inspection, analysis, demonstration, test (plus analogy/similarity); demonstration has no instrumented measurement, test measures under controlled conditions; method set when requirement is written.",
     "SEH5E Part 2 verification process (methods: inspection, analysis, demonstration, test; analogy/similarity, sampling); lesson ch3 S2[0].")
def c3_methods():
    g, y = title("Four ways to prove it")
    y += 16
    s, y = grid(y, [("Inspection", "Looking. The label is there, the part number matches, the dimension is right.", TEAL),
                    ("Analysis", "Calculation, modeling, simulation. Fifteen years of micrometeoroids.", BLU),
                    ("Demonstration", "Operate it and watch, no instrumented measurements. A crew member opens the hatch without tools.", GRN),
                    ("Test", "Operate it under controlled conditions and measure. The leak rate at pressure. The noise at the pillow.", CU)], 2)
    g += s
    s, y = note(y + 16, "Also: analogy or similarity, from an item already verified under the same conditions.", size=21)
    g += s
    s, y = note(y + 12, "Every requirement gets its method when it's written.", fill=TINT[CU], color=CU)
    return done(g + s, y)


@dia("c3-trace", 3, 3, 1, "Diagram: Tracing a requirement",
     "SR-041 sits in the middle. An arrow up to STK-012, crew sleep, is labeled derived from: the lower requirement is derived from its "
     "parent. From the right, a design element, the sleep station, satisfies it. From below, a test case, the sleep period noise test, "
     "verifies it. From the left, a more detailed statement refines it. Traced in both directions, the links find two problems: an orphan, a "
     "requirement with no parent that may not be necessary, and a gap, a need with no requirement under it. They're also how you find "
     "everything a change will touch.",
     "Trace links: derive (to parent), satisfy (design element), verify (test case), refine (more detailed statement); bidirectional tracing finds orphans and gaps and supports impact analysis.",
     "SysML 1.x requirement relationships (deriveReqt, satisfy, verify, refine) as named in lesson ch3 S3[1]; SEH5E Part 2/3 traceability.")
def c3_trace():
    g, y = title("Tracing a requirement")
    y += 20
    g += chip(200, y, 240, 62, TEAL, "STK-012, crew sleep", size=21)
    cy = y + 170
    g += chip(230, cy, 180, 70, CU, "SR-041", size=26)
    g += arrow(320, cy - 4, 320, y + 68, TEAL, 5) + T(332, y + 118, "derived from", 21, "start", TEAL)
    g += chip(450, cy - 10, 160, 90, BLU, ["Sleep", "station design"], size=20)
    g += arrow(446, cy + 35, 414, cy + 35, BLU, 5)
    g += T(530, cy - 22, "satisfies", 21, "middle", BLU)
    g += chip(30, cy - 10, 160, 90, PUR, ["More", "detailed", "statement"], size=20)
    g += arrow(194, cy + 35, 226, cy + 35, PUR, 5)
    g += T(110, cy - 22, "refines", 21, "middle", PUR)
    by = cy + 150
    g += chip(200, by, 240, 62, GRND, "Sleep noise test", size=21)
    g += arrow(320, by - 4, 320, cy + 74, GRND, 5) + T(332, by - 36, "verifies", 21, "start", GRND)
    y = by + 90
    s, y = grid(y, [("Orphan", "A requirement with no parent. May not be necessary.", RED), ("Gap", "A need with no requirement under it.", GOLD)], 2)
    g += s
    s, y = note(y + 14, "Both directions. It's also how you find everything a change will touch.")
    return done(g + s, y)


@dia("c3-cm", 3, 3, 3, "Diagram: Configuration management's five jobs",
     "Configuration management starts with a plan for what it will control and who decides changes. Then five standing jobs. "
     "Identification names the items under control and the baseline each belongs to. Change control runs every proposed change through a "
     "request, an impact assessment and a decision by the board. Status accounting keeps the record of each item's approved version and "
     "where every change stands. Audits, which the standard calls configuration evaluation, check that the product and its documents match "
     "each other and the baseline. Release control decides which version is issued for use and when, so nobody builds from a drawing that "
     "wasn't approved.",
     "CM: plan, then identification, change control, status accounting, evaluation (audits), release control.",
     "ISO/IEC/IEEE 15288:2023 configuration management activities (prepare; perform identification, change management, status accounting, evaluation, release control); SEH5E Part 2.")
def c3_cm():
    g, y = title("Configuration management's five jobs")
    y += 16
    s, h = block(30, y, 580, "First, the plan", "What it will control, and who decides changes", DK)
    g += s
    y += h + 30
    g += arrow(320, y - 26, 320, y - 4)
    jobs = [("1. Identification", "Names the items under control, and the baseline each belongs to", TEAL),
            ("2. Change control", None, CU),
            ("3. Status accounting", "The record of each item's approved version, and where every change stands", BLU),
            ("4. Audits", "Configuration evaluation: product and documents match each other and the baseline", PUR),
            ("5. Release control", "Which version is issued for use, and when. Nobody builds from an unapproved drawing.", GRND)]
    for a, b, c in jobs:
        if b:
            s, h = block(30, y, 580, a, b, c)
        else:
            s, h = block(30, y, 580, a, None, c, h=124)
            xs = [56, 236, 416]
            for i, t in enumerate(["Request", "Impact assessment", "Board decides"]):
                s += chip(xs[i], y + 54, 166, 54, TINT[CU], t, tc=CU, size=20)
                if i < 2:
                    s += arrow(xs[i] + 168, y + 81, xs[i + 1] - 2, y + 81, CU, 3, 12)
        g += s
        y += h + 12
    return done(g, y)


@dia("c3-baselines", 3, 3, 5, "Diagram: Three baselines",
     "A timeline of three baselines. The functional baseline holds the approved system level requirements. It starts with the requirements "
     "baseline set at the system requirements review, and many programs formally set it a little later, at a system functional or definition "
     "review. Usually around preliminary design, the allocated baseline: the requirements "
     "given to each element. Usually at critical design, the product baseline: the approved build to design. Each is a fixed point the next "
     "stage is measured against, and a change to any of them goes through the board. A side note: when a part's already been built a little "
     "wrong and the team wants to use it as it is, without changing the design, that's a request for a waiver, decided by the same board for "
     "that part alone.",
     "Functional baseline = approved system level requirements, starts with the requirements baseline at SRR, often formally set at SFR or SDR; allocated at about PDR (element requirements), product at about CDR (build to design); changes via board; waiver = use as is for that item without design change.",
     "SEH5E Part 2 configuration management (baselines); common DoD/NASA usage of functional/allocated/product baselines; lesson ch3 S3[5].")
def c3_baselines():
    g, y = title("Three baselines")
    y += 26
    g += line(60, y + 30, 590, y + 30, INK2, 5) + head(560, y + 30, 606, y + 30, INK2, 20)
    marks = [("SRR, SFR", "Requirements review, then functional or definition review", 110, TEAL, 196),
             ("PDR", "Around preliminary design", 320, BLU, 170), ("CDR", "At critical design", 510, CU, 170)]
    for a, b, x, c, ww in marks:
        g += f'<circle cx="{x}" cy="{y + 30}" r="16" fill="{c}"/>' + T(x, y + 6, a, 22, "middle", c)
        g += T(x, y + 76, wrapw(b, ww, 19), 19, "middle", INK2, 400, 23)
    y += 156
    s, y = flow(y, [("Functional baseline", "The approved system level requirements. Starts with the requirements baseline at SRR; often formally set at the functional or definition review.", TEAL),
                    ("Allocated baseline", "The requirements given to each element. Usually around preliminary design.", BLU),
                    ("Product baseline", "The approved build to design. Usually at critical design.", CU)], gap=34)
    g += s
    s, y = note(y + 16, "A change to any baseline goes through the board.")
    g += s
    s, y = note(y + 12, "Built a little wrong, used as is, design unchanged: a waiver, for that part alone.", fill=TINT[AMB], color=GOLD)
    return done(g + s, y)


# ================================================================ Chapter 4
@dia("c4-arch", 4, 0, 4, "Diagram: Functional and physical architecture",
     "Two columns joined by allocation lines. On the left, the functional architecture, also called logical: what the system must do, with "
     "no hardware named: detect smoke, sound the alarm, remove carbon dioxide, carry heat away, supply power. On the right, the physical "
     "architecture: which elements will do it: the cabin smoke sensor, the data system, the air rack, the thermal loop, the power system. "
     "Allocation lines join each function to the element or elements responsible; detect smoke goes to both the smoke sensor and the data "
     "system. A note says each allocation often brings derived requirements for each element. The examples are for illustration.",
     "Functional (logical) architecture = functions and flows, no hardware; physical = elements and connections; allocation maps functions/requirements to elements, often with derived requirements; one function may go to several elements.",
     "SEH5E Part 2 system architecture definition (functional/logical vs physical, allocation); lesson ch4 S0[4]. HEARTH element names illustrative.")
def c4_arch():
    g, y = title("Functional and physical architecture")
    y += 16
    g += T(30, y + 20, "Functional: what it must do", 21, "start", TEAL) + T(610, y + 20, "Physical: what does it", 21, "end", CU)
    y += 40
    fs = ["Detect smoke", "Sound the alarm", "Remove carbon dioxide", "Carry heat away", "Supply power"]
    es = ["Cabin smoke sensor", "Data system", "Air rack", "Thermal loop", "Power system"]
    links = [(0, 0), (0, 1), (1, 1), (2, 2), (3, 3), (4, 4)]
    for i, f in enumerate(fs):
        g += chip(30, y + i * 76, 220, 60, TEAL, f, size=21)
    for i, e in enumerate(es):
        g += chip(390, y + i * 76, 220, 60, CU, e, size=21)
    for a, b in links:
        g += line(252, y + a * 76 + 30, 388, y + b * 76 + 30, GOLD, 4)
    g += T(320, y + 5 * 76 + 14, "Allocation", 22, "middle", GOLD)
    y += 5 * 76 + 34
    s, y = note(y, "Each function, and each requirement, goes to the element or elements responsible, often with derived requirements.")
    g += s
    g += T(30, y + 30, "Also called logical architecture. Examples for illustration.", 20, "start", INK2, 400, italic=True)
    return done(g, y + 40)


@dia("c4-n2", 4, 1, 0, "Diagram: An N-squared diagram",
     "A four by four grid with four HEARTH elements on the diagonal: power, data, the air rack, and the thermal loop. By the usual "
     "convention, a mark in an element's row is what it sends to the element in that column; a mark in its column is what it receives. "
     "Power sends power to data, to the air rack and to the thermal loop. Data sends commands to the air rack and the thermal loop. The air "
     "rack sends status to data and heat to the thermal loop. The thermal loop sends status to data and cooling to the air rack. Empty cells "
     "are claims too: nothing goes from data to power here, for example. With n elements there are n times one less than n possible one way "
     "interfaces, so four elements give twelve. Busy rows and columns show the tightly coupled elements. The interfaces are examples.",
     "N2: elements on diagonal, row = outputs, column = inputs (usual convention); n(n-1) possible one way interfaces; empty cells are claims; busy rows/columns show coupling.",
     "SEH5E Part 3 interface management / N2 diagram method; lesson ch4 S1[0]. Example interfaces illustrative.")
def c4_n2():
    g, y = title("An N-squared diagram")
    y += 18
    el = ["Power", "Data", "Air rack", "Thermal loop"]
    cells = {(0, 1): "power", (0, 2): "power", (0, 3): "power", (1, 2): "commands", (1, 3): "commands",
             (2, 1): "status", (2, 3): "heat", (3, 1): "status", (3, 2): "cooling"}
    x0, cs = 60, 130
    for r in range(4):
        for c in range(4):
            x, yy = x0 + c * cs, y + r * cs
            if r == c:
                g += chip(x + 4, yy + 4, cs - 8, cs - 8, CU, el[r].split(" ") if " " in el[r] else el[r], size=21)
            else:
                g += rect(x + 4, yy + 4, cs - 8, cs - 8, TINT[TEAL] if (r, c) in cells else "#ffffff", EDGE, 2, 10)
                if (r, c) in cells:
                    g += T(x + cs / 2, yy + cs / 2 + 8, cells[(r, c)], 20, "middle", TEAL)
    g += arrow(x0 + cs * 0.75, y + cs / 2 + 30, x0 + cs * 3.6, y + cs / 2 + 30, GOLD, 3, 12).replace('<path d="M', '<path opacity="0" d="M', 1) if False else ''
    yy = y + 4 * cs + 20
    g += T(30, yy + 6, "Row: what an element sends. Column: what it receives.", 21, "start", INK)
    y = yy + 24
    s, y = note(y, "n elements: n times (n minus 1) one way interfaces. Four elements, twelve cells to ask about.")
    g += s
    s, y = note(y + 12, "Empty cells are claims too. Busy rows and columns show tight coupling.", fill=TINT[TEAL], color=TEAL)
    g += s
    g += T(30, y + 30, "Example interfaces, for illustration.", 20, "start", INK2, 400, italic=True)
    return done(g, y + 40)


@dia("c4-interfaces", 4, 1, 3, "Diagram: Kinds of interface, and who signs",
     "Four kinds of interface. Physical: the hardware that touches, such as bolts, connectors, fluid fittings, the berthing ring. "
     "Functional: what passes across, such as power, heat, data, air. Logical: what the passing stuff means, such as a message format and "
     "what each field says. Human: where a person reads, reaches, pushes or listens. Below, internal interfaces sit between elements of your "
     "own system; external ones cross the boundary to something you don't own, like the station's power bus or the arm's grapple fixture, and "
     "you rarely set those alone. Then the two documents: an interface requirements document says what each side must provide; the interface "
     "control document, the ICD, records the agreed design, down to pin numbers and bolt patterns. Both owners sign, both sit under "
     "configuration control, and an interface control working group brings two organizations together to agree each definition and its changes.",
     "Interface kinds: physical, functional, logical, human; internal vs external; IRD = what each side must provide, ICD = agreed design; both signed by both owners, under CM; ICWG for two organizations.",
     "SEH5E Part 3 interface management; lesson ch4 S1[1] to S1[3].")
def c4_interfaces():
    g, y = title("Kinds of interface, and who signs")
    y += 16
    s, y = grid(y, [("Physical", "The hardware that touches: bolts, connectors, fluid fittings, the berthing ring", TEAL),
                    ("Functional", "What passes across: power, heat, data, air", BLU),
                    ("Logical", "What it means: a message format, what each field says", PUR),
                    ("Human", "Where a person reads, reaches, pushes or listens", GRN)], 2, size=20)
    g += s
    y += 16
    g += rect(30, y, 380, 150, TINT[CU], CU, 3, 16) + T(48, y + 32, "HEARTH", 22, "start", CU)
    g += chip(54, y + 56, 120, 60, CU, "Air rack", size=20) + chip(266, y + 56, 120, 60, CU, "Data", size=20)
    g += line(176, y + 86, 264, y + 86, CU, 4) + T(220, y + 140, "internal", 19, "middle", CU)
    g += chip(470, y + 56, 140, 60, BLU, ["Station", "power bus"], size=19)
    g += line(388, y + 86, 468, y + 86, BLU, 4, "8 6") + T(540, y + 140, "external", 19, "middle", BLU)
    y += 170
    s, y = grid(y, [("Interface requirements document", "What each side must provide", TEAL), ("ICD", "The agreed design, down to pin numbers and bolt patterns", CU)], 2, size=20)
    g += s
    s, y = note(y + 14, "Both owners sign. Both under configuration control. Two organizations? An interface control working group.")
    return done(g + s, y)


@dia("c4-views", 4, 2, 1, "Diagram: Concerns, viewpoints and views",
     "Across the top, the chain from ISO 42010: stakeholders have concerns; a viewpoint sets the conventions for a kind of view, which "
     "models, which notation, which rules, framing certain concerns; a view applies a viewpoint to this system. Below, one model in the "
     "middle feeds three views: Helen's crew movement view, the safety office's hazard view, and Tiago's test access view. Because all three "
     "come from one model, they can't disagree.",
     "ISO/IEC/IEEE 42010: stakeholders have concerns; viewpoints frame concerns and set conventions; views apply viewpoints to a system; views drawn from one model stay consistent.",
     "ISO/IEC/IEEE 42010 concepts as summarized in SEH5E Part 2 architecture definition; lesson ch4 S2[1].")
def c4_views():
    g, y = title("Concerns, viewpoints and views")
    y += 18
    xs = [30, 177, 324, 471]
    for i, (t, c) in enumerate([("Stakeholder", TEAL), ("Concern", BLU), ("Viewpoint", PUR), ("View", CU)]):
        g += chip(xs[i], y, 139, 56, c, t, size=20)
        if i < 3:
            g += arrow(xs[i] + 141, y + 28, xs[i + 1] - 1, y + 28, INK2, 3, 10)
    y += 70
    g += T(393, y + 18, ["Which models,", "notation, rules"], 19, "middle", PUR, 400, 23)
    g += T(540, y + 18, ["Applied to", "this system"], 19, "middle", CU, 400, 23)
    g += T(103, y + 18, ["Has", "concerns"], 19, "middle", TEAL, 400, 23) + T(246, y + 18, ["Framed by a", "viewpoint"], 19, "middle", BLU, 400, 23)
    y += 76
    g += chip(220, y, 200, 70, DK, "One model", size=24)
    ys = y + 150
    views = [("Helen", "Crew movement view", 30), ("Safety office", "Hazard view", 225), ("Tiago", "Test access view", 420)]
    for who, v, x in views:
        g += arrow(320, y + 74, x + 95, ys - 4, INK2, 3, 12)
        g += block(x, ys, 190, who, v, CU, h=110, size=20, hsize=21)[0]
    y = ys + 128
    s, y = note(y, "All three views come from one model, so they can't disagree.")
    return done(g + s, y)


@dia("c4-sysml", 4, 2, 3, "Diagram: The nine SysML diagrams",
     "The nine kinds of SysML diagram in three groups. Four show structure: the block definition diagram, what the system is made of; the "
     "internal block diagram, how the parts connect; the package diagram, how the model itself is organized; and the parametric diagram, the "
     "equations that tie values together, like part masses adding up to the module's mass. Four show behavior: the activity diagram, flows "
     "of actions; the sequence diagram, messages between parts over time; the state machine diagram, the modes a thing moves between; and "
     "the use case diagram, who uses the system to do what. The ninth, the requirement diagram, shows requirements and how they're derived, "
     "satisfied and verified. A note says a diagram is a view into the model, not the model.",
     "SysML (v1.x) has nine diagram types: structure (bdd, ibd, package, parametric), behavior (activity, sequence, state machine, use case), requirement.",
     "OMG SysML 1.x diagram taxonomy as used in SEH5E Part 4 MBSE; lesson ch4 S2[3].")
def c4_sysml():
    g, y = title("The nine SysML diagrams")
    y += 16
    st = [("Block definition", "What it's made of"), ("Internal block", "How the parts connect"), ("Package", "How the model is organized"),
          ("Parametric", "Equations that tie values together")]
    bh = [("Activity", "Flows of actions"), ("Sequence", "Messages between parts over time"), ("State machine", "Modes a thing moves between"),
          ("Use case", "Who uses it to do what")]
    g += T(30, y + 22, "Structure", 24, "start", TEAL)
    y += 34
    s, y = grid(y, [(a, b, TEAL) for a, b in st], 2, size=20, hsize=22, gap=10)
    g += s
    g += T(30, y + 40, "Behavior", 24, "start", CU)
    y += 52
    s, y = grid(y, [(a, b, CU) for a, b in bh], 2, size=20, hsize=22, gap=10)
    g += s
    y += 20
    s, h = block(30, y, 580, "Requirement", "Requirements, and how they're derived, satisfied and verified", PUR, size=20, hsize=22)
    g += s
    y += h + 16
    s, y = note(y, "A diagram is a view into the model, not the model.")
    return done(g + s, y)


@dia("c4-thread", 4, 2, 2, "Diagram: Digital thread and digital twin",
     "A thread runs across the life cycle through five stations: requirements, the model, CAD, analysis, and test, linking the data so a "
     "change can be followed from one to the next. Beside it, a digital twin: a model of one specific built unit, kept in step with data "
     "from that unit, with arrows both ways between the unit and its model. A note says HEARTH won't have a twin until there's hardware, and "
     "someone has to decide which copy of the model is the authoritative one, who can read it, and who can change it; that's information "
     "management.",
     "Digital thread links data across the life cycle (requirements to model to CAD, analysis, test); digital twin = model of one specific built unit synced with its data; authoritative source of truth is managed by information management.",
     "SEH5E Part 4 digital engineering / MBSE (digital thread, digital twin, authoritative source of truth); lesson ch4 S2[2].")
def c4_thread():
    g, y = title("Digital thread and digital twin")
    y += 20
    st = ["Requirements", "Model", "CAD", "Analysis", "Test"]
    g += line(110, y + 160, 530, y + 160, TEAL, 6)
    for i, s_ in enumerate(st):
        cx = 110 + i * 105
        yy = y + (0 if i % 2 == 0 else 196)
        g += chip(cx - 70, yy, 140, 92, TEAL, s_, size=17)
        g += line(cx, yy + 92 if i % 2 == 0 else yy, cx, y + 160, TEAL, 4) + f'<circle cx="{cx}" cy="{y + 160}" r="10" fill="{TEAL}"/>'
    g += T(320, y + 140, "", 20)
    y += 310
    g += T(30, y + 10, "The thread: follow a change through every stage.", 21, "start", TEAL)
    y += 36
    g += rect(30, y, 580, 150, TINT[CU], CU, 3, 16) + T(48, y + 34, "Digital twin", 23, "start", CU)
    g += chip(60, y + 56, 200, 70, CU, "One built unit", size=21) + chip(380, y + 56, 200, 70, DK, "Its model", size=21)
    g += arrow(264, y + 80, 374, y + 80, CU, 4) + arrow(374, y + 104, 264, y + 104, DK, 4)
    g += T(320, y + 70, "data", 19, "middle", CU, 400)
    y += 166
    s, y = note(y, "HEARTH won't have a twin until there's hardware.")
    g += s
    s, y = note(y + 12, "Which copy is authoritative, who reads it, who changes it: information management.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c4-sos", 4, 3, 2, "Diagram: Four kinds of system of systems",
     "Four kinds of system of systems, from most central control to least. Directed: built and managed centrally for a set purpose; the "
     "constituents could still run on their own, but normally serve that purpose. Acknowledged: shared goals and a designated manager, but "
     "each constituent keeps its own owner and funding; Halo Station is close to this one. Collaborative: the constituents agree to work "
     "together, with no central authority. Virtual: neither a central manager nor an agreed central purpose. Below, Maier's five marks: "
     "independent in operation and independent in management, which are what make it a system of systems at all; plus it develops over "
     "time, its important behavior emerges across the constituents, and its parts are usually spread out geographically.",
     "SoS types: directed, acknowledged, collaborative, virtual; Maier's five characteristics with operational and managerial independence as defining.",
     "SEH5E Part 4 systems of systems (types after Maier/Dahmann, ISO/IEC/IEEE 21839/21841); ASEP LO 'Define the complexities of a System of Systems'; lesson ch4 S3[1] and S3[2].")
def c4_sos():
    g, y = title("Four kinds of system of systems")
    y += 12
    g += T(30, y + 20, "More central control", 20, "start", INK2, 400) + T(610, y + 20, "Less", 20, "end", INK2, 400)
    g += arrow(250, y + 14, 560, y + 14, INK2, 3, 12)
    y += 36
    kinds = [("Directed", "Built and managed centrally for a set purpose", TEAL), ("Acknowledged", "Shared goals, a designated manager; each keeps its own owner and funding", CU),
             ("Collaborative", "Agree to work together; no central authority", BLU), ("Virtual", "No central manager, no agreed central purpose", INK2)]
    for a, b, c in kinds:
        s, h = block(30, y, 580, a, b, c, size=20)
        g += s
        if a == "Acknowledged":
            g += tag(520, y + 8, "Halo Station", CU, 19)
        y += h + 10
    y += 16
    g += T(30, y + 20, "Maier's five marks", 23, "start", PUR)
    y += 34
    s, y = grid(y, [("Independent in operation", None, PUR), ("Independent in management", None, PUR)], 2, hsize=21)
    g += s
    g += T(30, y + 28, "These two make it a system of systems at all.", 20, "start", PUR, 700)
    y += 44
    s, y = grid(y, [("Develops over time", None, INK2), ("Behavior emerges across", None, INK2), ("Spread out", None, INK2)], 3, hsize=20)
    return done(g + s, y)


# ================================================================ Chapter 5
@dia("c5-decision", 5, 0, 2, "Diagram: Decision management in three parts",
     "Any process can raise a decision: an analysis turns up a problem, a review asks a question, a risk needs handling. Then three parts, "
     "top to bottom. Prepare: state the decision, who makes it, by when, and how. Analyze: set the criteria, gather the alternatives, and "
     "evaluate each one with data, much of it from system analysis. Make and manage: choose, record the choice with its rationale and "
     "assumptions, and tell the people and processes that depend on it. A note says the owner, the person or board with the authority to "
     "decide, is named before the analysis starts: analysts recommend, the owner decides and signs the record. A trade study is the usual "
     "form this takes on a technical question.",
     "Decision management: prepare, analyze, make and manage; any process can raise a decision; owner named up front; analysts recommend, owner decides; trade study is the usual technical form.",
     "15288:2023 decision management activities (prepare for decisions; analyze the decision information; make and manage decisions); SEH5E Part 2; lesson ch5 S0[2] and S0[4].")
def c5_decision():
    g, y = title("Decision management in three parts")
    y += 16
    s, h = block(30, y, 580, "A decision comes up", "From any process: an analysis turns up a problem, a review asks a question, a risk needs handling", INK2, size=20)
    g += s
    y += h
    g += arrow(320, y + 4, 320, y + 36)
    y += 42
    s, y = flow(y, [("1. Prepare", "State the decision, who makes it, by when, and how", TEAL),
                    ("2. Analyze", "Set the criteria, gather the alternatives, evaluate each with data, much of it from system analysis", BLU),
                    ("3. Make and manage", "Choose, record it with rationale and assumptions, tell the people and processes that depend on it", CU)], gap=36)
    g += s
    s, y = note(y + 18, "Name the owner before the analysis starts. Analysts recommend; the owner decides and signs.")
    g += s
    g += T(30, y + 32, "On a technical question, this usually takes the form of a trade study.", 20, "start", INK2, 400, italic=True)
    return done(g, y + 42)


@dia("c5-trade", 5, 1, 1, "Diagram: The HEARTH egress trade",
     "Jun's weighted egress trade. First the must: scenarios E1 and E2 met from every bunk. Option A, Wes's drawing as it stands, fails it, "
     "at 133 seconds on E2, so it's screened out before anything is scored. Then the wants, each with a weight set before scoring: egress "
     "margin 0.30, smoke on the path 0.30, cost 0.20, schedule 0.10, mass 0.10. Scores out of ten for B, the faster hatch; C, moving the "
     "quarters; and D, a second door. Egress margin: B 4, C 4, D 9. Smoke on the path: B 3, C 8, D 9. Cost: B 9, C 5, D 4. Schedule: B 8, "
     "C 3, D 4. Mass: B 9, C 6, D 4. Multiply each score by its weight and add: B 5.6, C 5.5, D 7.0. D leads.",
     "Musts screen (A fails E2 at 133 s); wants weighted before scoring; weighted sum B 5.6, C 5.5, D 7.0 (checked: B 1.2+0.9+1.8+0.8+0.9; C 1.2+2.4+1.0+0.3+0.6; D 2.7+2.7+0.8+0.4+0.4).",
     "Story data ch05.js drill f5s7 and prop chart (scores, weights, totals); SEH5E Part 2 decision management (musts and wants, weighted sum).")
def c5_trade():
    g, y = title("The HEARTH egress trade")
    y += 14
    s, h = block(30, y, 580, "Must: E1 and E2 met from every bunk", "Option A, Wes's drawing as it stands: 133 seconds on E2. Screened out before scoring.", RED, size=20)
    g += s
    y += h + 20
    g += T(30, y + 6, "Wants, weighted before anyone scores", 22, "start", TEAL)
    y += 20
    rows = [["Egress margin", "0.30", "4", "4", "9"], ["Smoke on the path", "0.30", "3", "8", "9"], ["Cost", "0.20", "9", "5", "4"],
            ["Schedule", "0.10", "8", "3", "4"], ["Mass", "0.10", "9", "6", "4"]]
    s, y = table(y, [196, 86, 98, 100, 100], ["Want", "Weight", "B faster hatch", "C move quarters", "D second door"], rows, size=20)
    g += s
    g += rect(30, y, 580, 56, DK, DK, 0, 8)
    g += T(46, y + 36, "Weighted sum", 21, "start", "#ffffff")
    for x, v in ((326, "5.6"), (424, "5.5"), (524, "7.0")):
        g += T(x + 10, y + 37, v, 24, "start", AMB if v == "7.0" else "#ffffff")
    y += 74
    s, y = note(y, "Score times weight, added up. D leads, 7.0 to B's 5.6.")
    g += s
    g += T(30, y + 30, "Scores out of 10, from Jun's trade.", 20, "start", INK2, 400, italic=True)
    return done(g, y + 40)


@dia("c5-tree", 5, 1, 2, "Diagram: A decision tree",
     "A decision square on the left with two paths. Path one costs one million dollars for certain. Path two costs half a million dollars, "
     "then reaches a chance circle: a 30 percent chance of two million dollars more, for a total of 2.5 million, and a 70 percent chance of "
     "nothing more, for a total of half a million. The expected value of a path is each outcome times its probability, added up: 0.30 times "
     "2.5 plus 0.70 times 0.5 is 1.1 million. Path one, at 1.0 million, has the lower expected cost.",
     "Expected value = sum of outcome x probability; 0.3 x 2.5M + 0.7 x 0.5M = 1.1M > 1.0M certain (same as 0.5M + 0.3 x 2M).",
     "Lesson ch5 S1[2] worked example; SEH5E Part 2 decision management (decision trees, expected value).")
def c5_tree():
    g, y = title("A decision tree")
    y += 20
    dy = y + 150
    g += rect(30, dy - 30, 60, 60, AMB, AMB, 0, 6)
    g += line(90, dy, 150, y + 40, INK2, 4) + line(90, dy, 150, dy + 110, INK2, 4)
    g += chip(150, y + 10, 220, 60, TEAL, "Path 1: $1.0M", size=21)
    g += line(370, y + 40, 430, y + 40, INK2, 4)
    g += block(430, y, 180, "Certain", "$1.0M", TEAL, size=22, hsize=21)[0]
    g += chip(150, dy + 80, 220, 60, CU, "Path 2: $0.5M", size=21)
    g += line(370, dy + 110, 400, dy + 110, INK2, 4) + f'<circle cx="420" cy="{dy + 110}" r="20" fill="{PUR}"/>'
    g += line(440, dy + 110, 470, dy + 50, INK2, 4) + line(440, dy + 110, 470, dy + 170, INK2, 4)
    g += block(470, dy + 10, 140, "30%", "$2M more: $2.5M", RED, size=20, hsize=21, h=96)[0]
    g += block(470, dy + 124, 140, "70%", "No more: $0.5M", GRN, size=20, hsize=21, h=96)[0]
    g += T(60, dy + 54, "decide", 19, "middle", GOLD, 400) + T(420, dy + 156, "chance", 19, "middle", PUR, 400)
    y = dy + 250
    s, y = note(y, ["Path 2 expected cost:", "0.30 x 2.5 + 0.70 x 0.5 = $1.1M"], fill=TINT[CU], color=CU)
    g += s
    s, y = note(y + 12, "Each outcome times its probability, added up. Path 1, at $1.0M, wins.")
    return done(g + s, y)


@dia("c5-sensitivity", 5, 2, 1, "Diagram: Where the winner changes",
     "A line chart of each option's weighted score as the cost weight moves from 0.20 to 0.40, with the extra weight taken from smoke on "
     "the path. D starts at 7.0 and falls to 6.0. B starts at 5.6 and rises to 6.8. C starts at 5.5 and falls to 4.9. B and D cross when "
     "cost is weighted about 0.33. Below that D wins; above it B wins. So D is the better choice unless cost is worth more than about a "
     "third of the decision, and that judgment, not the arithmetic, is what the decision maker owns. Each 0.01 moved from smoke to cost "
     "adds 0.06 to B and takes 0.05 from D, which closes the 1.4 point gap at a 0.127 shift.",
     "Shifting weight smoke to cost: B = 5.6 + 6s, D = 7.0 - 5s, C = 5.5 - 3s; tie at s = 1.4/11 = 0.127, cost about 0.33; at cost 0.40 B 6.8, D 6.0.",
     "Story data ch05.js drill f5s7 solution; SEH5E Part 2 decision management (sensitivity analysis); lesson ch5 S2[1].")
def c5_sensitivity():
    g, y = title("Where the winner changes")
    y += 20
    x0, x1, yt, yb = 90, 590, y + 20, y + 360
    lo, hi = 4.5, 7.5
    Y = lambda v: yb - (v - lo) / (hi - lo) * (yb - yt)
    X = lambda w: x0 + (w - 0.20) / 0.20 * (x1 - x0)
    g += axes(x0, yt, x1, yb)
    for v in (5, 6, 7):
        g += line(x0, Y(v), x1, Y(v), EDGE, 2, "5 6") + T(x0 - 10, Y(v) + 7, f"{v}.0", 20, "end", INK2, 400)
    for w in (0.20, 0.30, 0.40):
        g += T(X(w), yb + 30, f"{w:.2f}", 20, "middle", INK2, 400)
    g += T((x0 + x1) / 2, yb + 62, "Cost weight, extra taken from smoke", 21, "middle", INK)
    xt = X(0.20 + 1.4 / 11)
    g += f'<rect x="{xt:.0f}" y="{yt}" width="{x1 - xt:.0f}" height="{yb - yt}" fill="{TINT[TEAL]}" opacity=".6"/>'
    for nm, a, b, c in (("D second door", 7.0, 6.0, CU), ("B faster hatch", 5.6, 6.8, TEAL), ("C move quarters", 5.5, 4.9, PUR)):
        g += line(X(0.20), Y(a), X(0.40), Y(b), c, 6)
        g += f'<circle cx="{X(0.20)}" cy="{Y(a)}" r="7" fill="{c}"/><circle cx="{X(0.40)}" cy="{Y(b)}" r="7" fill="{c}"/>'
    g += T(X(0.40) - 6, Y(6.0) + 34, "D 6.0", 21, "end", CU) + T(X(0.40) - 6, Y(6.8) - 16, "B 6.8", 21, "end", TEAL)
    g += T(X(0.40) - 6, Y(4.9) - 14, "C 4.9", 21, "end", PUR) + T(X(0.20) + 14, Y(7.0) - 14, "D 7.0", 21, "start", CU)
    g += line(xt, yt, xt, yb, INK, 3, "8 6") + T(xt, yt - 4, "Tie near 0.33", 21, "middle", INK)
    g += T(x0 + 14, yb - 14, "D wins", 21, "start", CU) + T(x1 - 10, yb - 14, "B wins", 21, "end", TEAL)
    y = yb + 84
    s, y = grid(y, [("D second door", "7.0 down to 6.0", CU), ("B faster hatch", "5.6 up to 6.8", TEAL), ("C move quarters", "5.5 down to 4.9", PUR)], 3, size=19, hsize=19, gap=10)
    g += s
    y += 16
    s, y = note(y, "D is the better choice unless cost is worth more than about a third. That judgment is the decision maker's.")
    return done(g + s, y)


@dia("c5-lcc", 5, 2, 5, "Diagram: The whole bill",
     "Two bars compare the life cycle cost of two designs, each split into development, production, operation and support, and disposal. "
     "Design one is cheaper to build, but its operation and support over fifteen years is the biggest piece of its bill. Design two costs "
     "more to develop and produce, but saves crew time and spares every year it flies, so its whole bill is lower. A note says cost "
     "effectiveness weighs what a system delivers against the whole bill, and an honest estimate is a range with its assumptions written "
     "down, not one number. The bar lengths are made up to show the idea.",
     "Life cycle cost = development + production + operation and support + disposal; O&S can exceed build cost on long lived systems; higher build cost can still be lower LCC; estimates are ranges.",
     "SEH5E Part 3 affordability / life cycle cost (cost effectiveness, design to cost); lesson ch5 S2[5]. Proportions illustrative.")
def c5_lcc():
    g, y = title("The whole bill")
    y += 20
    segs = [("Development", TEAL), ("Production", BLU), ("Operation and support", CU), ("Disposal", INK2)]
    bars = [("Design 1: cheaper to build", [18, 22, 50, 4]), ("Design 2: costs more to build", [22, 27, 33, 4])]
    sc = 5.8
    for nm, vals in bars:
        g += T(30, y + 20, nm, 22, "start", INK)
        x = 30
        y += 32
        for (sn, c), v in zip(segs, vals):
            g += f'<rect x="{x}" y="{y}" width="{v * sc - 3}" height="56" rx="6" fill="{c}"/>'
            x += v * sc
        y += 80
    g += T(30, y + 4, "Bar lengths made up, to show the idea.", 20, "start", INK2, 400, italic=True)
    y += 24
    s, y = grid(y, [(sn, None, c) for sn, c in segs], 2, hsize=21, gap=10)
    g += s
    s, y = note(y + 18, "Design 2 saves crew time and spares every year it flies, so its whole bill is lower.")
    g += s
    s, y = note(y + 12, "An honest cost estimate is a range, with its assumptions written down.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c5-record", 5, 3, 1, "Diagram: The decision record, and where it goes",
     "The decision record holds the problem, the alternatives, the criteria and weights with their reasons, the scores and where each came "
     "from, the sensitivity results, the assumptions, who decided and when, and any dissent. Arrows carry the work it sets off: changed or "
     "new requirements to system requirements definition, a direction to design definition, new risks to risk management, and updates to "
     "the plans. A note says the record also says when to reopen it: if an assumption turns out wrong, a new alternative appears, or the "
     "criteria change. A decision register lets anyone see what was decided, when, by whom, and on what basis.",
     "Decision record contents; outputs to system requirements definition, design definition, risk management, planning; reopen triggers; decision register.",
     "15288:2023 decision management outcomes and SEH5E Part 2 decision management; lesson ch5 S3[0] to S3[2].")
def c5_record():
    g, y = title("The decision record, and where it goes")
    y += 14
    s, h = block(30, y, 580, "Decision record", ["The problem and the alternatives", "Criteria and weights, with reasons", "Scores, and where each came from",
                                                  "Sensitivity results and assumptions", "Who decided, when, and any dissent"], DK, size=20)
    g += s
    y += h
    for x in (105, 250, 395, 540):
        g += arrow(320, y + 4, x, y + 44, INK2, 3, 12)
    y += 50
    s, y = grid(y, [("System requirements definition", "Changed or new requirements", TEAL), ("Design definition", "A direction", BLU),
                    ("Risk management", "New risks", RED), ("Plans", "Updates", GRND)], 2, size=20, hsize=21)
    g += s
    s, y = note(y + 18, "Reopen it if an assumption turns out wrong, a new alternative appears, or the criteria change.", fill=TINT[AMB], color=GOLD)
    g += s
    s, y = note(y + 12, "A decision register: what was decided, when, by whom, on what basis.")
    return done(g + s, y)


# ================================================================ Chapter 6
@dia("c6-acqsup", 6, 0, 5, "Diagram: Acquirer and supplier",
     "Across the top, the supply chain: Halo acquires HEARTH from FRO, and FRO acquires the air rack from Tamarack, so FRO is a supplier to "
     "Halo and an acquirer to Tamarack, with a separate agreement for each. Below, the two sides as columns. The acquirer: prepare, by "
     "defining the need, the strategy and the selection criteria; advertise, with a request for proposals; select, scoring proposals against "
     "criteria set before any arrived; establish the agreement; monitor it; then accept the product, pay, and close. The supplier: decide "
     "whether to bid at all; respond with a proposal; agree terms; do the work and report on it; deliver and support the product; close. "
     "The agreement sits between them and changes only by a modification both sides accept.",
     "Acquisition: prepare, advertise, select, establish agreement, monitor, accept/pay/close; supply: bid decision, respond, agree, execute and report, deliver and support, close; agreement changes by mutual modification; a firm can be acquirer and supplier at once.",
     "15288:2023 acquisition and supply processes; SEH5E Part 2 agreement processes; ASEP LO 'acquisition and supply'; lesson ch6 S0[2] and S0[5].")
def c6_acqsup():
    g, y = title("Acquirer and supplier")
    y += 16
    for i, (nm, sub, c) in enumerate((("Halo", "acquirer", TEAL), ("FRO", "supplier and acquirer", CU), ("Tamarack", "supplier", PUR))):
        x = 30 + i * 200
        g += chip(x, y, 180, 62, c, nm, size=23) + T(x + 90, y + 88, sub, 19, "middle", c, 400)
        if i < 2:
            g += arrow(x + 196, y + 31, x + 184, y + 31, INK2, 4) if False else line(x + 182, y + 31, x + 198, y + 31, INK2, 4)
    g += T(320, y + 120, "One agreement for each pair", 20, "middle", INK2, 400, italic=True)
    y += 140
    acq = ["Prepare: need, strategy, criteria", "Advertise: request for proposals", "Select, against criteria set first", "Establish the agreement",
           "Monitor it", "Accept, pay, close"]
    sup = ["Decide whether to bid", "Respond with a proposal", "Agree terms", "Do the work, report on it", "Deliver and support", "Close"]
    a, ha = block(30, y, 260, "Acquirer", [f"{i + 1}. {t}" for i, t in enumerate(acq)], TEAL, size=20)
    b, hb = block(350, y, 260, "Supplier", [f"{i + 1}. {t}" for i, t in enumerate(sup)], PUR, size=20)
    hh = max(ha, hb)
    g += block(30, y, 260, "Acquirer", [f"{i + 1}. {t}" for i, t in enumerate(acq)], TEAL, size=20, h=hh)[0]
    g += block(350, y, 260, "Supplier", [f"{i + 1}. {t}" for i, t in enumerate(sup)], PUR, size=20, h=hh)[0]
    g += f'<rect x="296" y="{y + 20}" width="48" height="{hh - 40}" rx="10" fill="{AMB}"/>'
    g += f'<g transform="translate(326 {y + hh / 2:.0f}) rotate(-90)">' + T(0, 0, "The agreement", 21, "middle", DK) + '</g>'
    y += hh + 18
    s, y = note(y, "The agreement changes only by a modification both sides accept.")
    return done(g + s, y)


@dia("c6-agreement", 6, 0, 7, "Diagram: What goes in the agreement",
     "An agreement drawn as a folder holding three documents. The specification says what the product must be. The statement of work says "
     "what the supplier will do: the tasks, the deliverables and data, the reviews, milestones, reporting and schedule. The interface "
     "control document is named by revision. A warning underneath: anything the agreement leaves out, the supplier fills in with its own "
     "standard, which usually means the way it has always built things.",
     "Specification = what the product must be; SOW = what the supplier will do (tasks, deliverables/data, reviews, milestones, reporting, schedule); ICD referenced by revision; gaps get filled by supplier's own standard.",
     "SEH5E Part 2 acquisition process (agreement content, SOW, specification); lesson ch6 S0[7].")
def c6_agreement():
    g, y = title("What goes in the agreement")
    y += 16
    g += f'<path d="M30 {y + 20}h170l20 -20h80l20 20h280v{440}h-570z" fill="{AMB}" opacity=".35"/>'
    g += T(50, y + 54, "The agreement", 23, "start", GOLD)
    y += 74
    s, y2 = grid(y, [("Specification", "What the product must be", TEAL), ("Statement of work", None, CU)], 1, x=50, w=540)
    s, h1 = block(50, y, 540, "Specification", "What the product must be", TEAL)
    g += s
    y += h1 + 12
    s, h2 = block(50, y, 540, "Statement of work", ["Tasks", "Deliverables and data", "Reviews and milestones", "Reporting and schedule"], CU)
    g += s
    y += h2 + 12
    s, h3 = block(50, y, 540, "ICD, named by revision", "Interfaces belong in the agreement too", PUR)
    g += s
    y += h3 + 40
    s, y = note(y, "Left out? The supplier fills it in with its own standard: the way it has always built things.", fill=TINT[RED], color=RED)
    return done(g + s, y)


@dia("c6-contracts", 6, 0, 8, "Diagram: Who carries the cost risk",
     "Two contract types side by side. Firm fixed price: the supplier agrees to deliver for a set price, so an overrun comes out of the "
     "supplier's own pocket; most of the cost risk sits with the supplier. HEARTH's development is fixed price. Cost plus: the acquirer pays "
     "the allowable costs plus a fee, so the acquirer carries more of the cost risk and usually watches the work more closely. HEARTH's "
     "sustaining engineering option is cost plus. A bar under each shows where the cost risk sits. That's why Amara reads every change for "
     "what it might cost FRO.",
     "FFP: supplier bears overrun; cost plus: acquirer pays allowable costs plus fee, carries more cost risk, monitors closely; HEARTH development FFP, sustaining option cost plus.",
     "SEH5E Part 2 agreement processes (contract types and risk); lesson ch6 S0[8].")
def c6_contracts():
    g, y = title("Who carries the cost risk")
    y += 16
    cols = [("Firm fixed price", "Supplier delivers for a set price. An overrun comes out of the supplier's own pocket.", TEAL, "HEARTH development", 0.8),
            ("Cost plus", "Acquirer pays the allowable costs plus a fee, carries more of the risk, and watches more closely.", CU, "HEARTH sustaining engineering option", 0.25)]
    hs = [block(30 + i * 300, y, 280, a, b, c, size=20)[1] for i, (a, b, c, t, r) in enumerate(cols)]
    hh = max(hs)
    for i, (a, b, c, t, r) in enumerate(cols):
        x = 30 + i * 300
        g += block(x, y, 280, a, b, c, size=20, h=hh)[0]
        by = y + hh + 30
        g += T(x, by, "Cost risk", 20, "start", INK2, 400)
        g += f'<rect x="{x}" y="{by + 12}" width="280" height="40" rx="8" fill="{PANEL}"/>'
        g += f'<rect x="{x}" y="{by + 12}" width="{280 * r:.0f}" height="40" rx="8" fill="{PUR}"/>'
        g += T(x + 8, by + 76, "Supplier", 19, "start", PUR) + T(x + 272, by + 76, "Acquirer", 19, "end", INK2)
        g += tag(x + 140, by + 96, t if len(t) < 22 else "HEARTH sustaining option", c, 18)
    y += hh + 170
    s, y = note(y, "That's why Amara reads every change for what it might cost FRO.")
    return done(g + s, y)


def _icon(kind, x, y):
    s = ''
    if kind == "seq":
        for i in range(4):
            s += f'<rect x="{x + i * 34}" y="{y + 28}" width="28" height="28" rx="4" fill="{TEAL}"/>'
    elif kind == "inc":
        for i in range(3):
            s += f'<rect x="{x + i * 44}" y="{y + 60 - (i + 1) * 18}" width="38" height="{(i + 1) * 18}" rx="4" fill="{BLU}"/>'
    elif kind == "evo":
        for i in range(3):
            cx = x + 22 + i * 44
            s += f'<circle cx="{cx}" cy="{y + 42}" r="{14 + i * 2}" fill="none" stroke="{PUR}" stroke-width="5"/>'
    elif kind == "spi":
        pts = [(x + 70 + (4 + t * 1.6) * math.cos(t) , y + 42 + (4 + t * 1.6) * math.sin(t)) for t in [i * 0.25 for i in range(76)]]
        s += f'<path d="{pathd(pts)}" fill="none" stroke="{CU}" stroke-width="5"/>'
    else:
        for i in range(4):
            cx = x + 16 + i * 34
            s += f'<circle cx="{cx}" cy="{y + 42}" r="12" fill="none" stroke="{GRND}" stroke-width="5"/>'
    return s


@dia("c6-models", 6, 2, 4, "Diagram: Life cycle shapes",
     "Five life cycle shapes, each with a small picture. Sequential runs the stages in order. Incremental delivers the system in planned "
     "builds against requirements known up front. Evolutionary refines the requirements as each iteration teaches something. Spiral runs in "
     "loops, and each loop goes after the biggest open risk with analysis or a prototype before more money is committed. Agile works in "
     "short iterations, with working results and stakeholders in the loop every time. A note says the model should follow the uncertainty: "
     "stable, well understood requirements suit a sequential plan; requirements that will change as users react suit an evolutionary one. "
     "A program can mix models, hardware plan driven and software in sprints, if the parts meet at controlled interfaces.",
     "Sequential, incremental (planned builds, requirements known up front), evolutionary (requirements refined per iteration), spiral (risk driven loops), agile (short iterations with stakeholders); choose by uncertainty; models can be mixed.",
     "SEH5E Part 2 life cycle models and Part 4 agile SE / tailoring; ASEP LO 'lifecycles' and 'how SE is applied (Agile, Lean)'; lesson ch6 S2[3] and S2[4].")
def c6_models():
    g, y = title("Life cycle shapes")
    y += 16
    rows = [("seq", "Sequential", "Stages in order", TEAL), ("inc", "Incremental", "Planned builds, requirements known up front", BLU),
            ("evo", "Evolutionary", "Requirements refined as each iteration teaches", PUR),
            ("spi", "Spiral", "Each loop goes after the biggest open risk first", CU),
            ("agi", "Agile", "Short iterations, stakeholders in the loop every time", GRND)]
    for k, a, b, c in rows:
        g += rect(30, y, 580, 100, "#ffffff", EDGE, 2.5) + _icon(k, 46, y + 8)
        g += T(210, y + 36, a, 23, "start", c) + T(210, y + 64, wrapw(b, 390, 20), 20, "start", INK2, 400, 25)
        y += 110
    y += 8
    s, y = note(y, "The model follows the uncertainty. Stable requirements: sequential. Changing ones: evolutionary.")
    g += s
    s, y = note(y + 12, "Mix them if you like, hardware on a plan and software in sprints, but meet at controlled interfaces.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c6-sprint", 6, 2, 5, "Diagram: The backlog and the sprint",
     "A loop of four steps. The backlog: a ranked list, each item traced to a requirement or a need, the most valuable at the top. The "
     "sprint: the team takes the top items it can finish, and inside the iteration its commitment holds. A working result is shown to the "
     "stakeholders. They help reorder the backlog, and the loop starts again. Off to the side, a new idea, even a good one from the person "
     "who'll use the system, goes onto the backlog to be ranked, not into the middle of the sprint. Below, the systems engineer's job in "
     "agile: keep the backlog tied to the requirements and architecture, guard the interfaces, decide whether a new item needs change "
     "control, and turn each iteration's results into evidence for the program's reviews.",
     "Backlog ranked and traced; sprint takes top items, commitment holds; working result shown; stakeholders reorder; new ideas go to backlog; SE role in agile.",
     "SEH5E Part 4 agile systems engineering; lesson ch6 S2[5].")
def c6_sprint():
    g, y = title("The backlog and the sprint")
    y += 16
    pos = [(30, y, "Backlog", "Ranked, each item traced to a requirement or need", TEAL), (340, y, "Sprint", "Take the top items. The commitment holds.", CU),
           (340, y + 210, "Working result", "Shown to the stakeholders", GRND), (30, y + 210, "Reorder", "Stakeholders help rank what comes next", PUR)]
    for x, yy, a, b, c in pos:
        g += block(x, yy, 270, a, b, c, h=150, size=20)[0]
    g += arrow(304, y + 75, 336, y + 75, INK2, 4) + arrow(475, y + 154, 475, y + 206, INK2, 4)
    g += arrow(336, y + 285, 304, y + 285, INK2, 4) + arrow(165, y + 206, 165, y + 154, INK2, 4)
    y += 376
    s, h = block(30, y, 580, "A new idea, even a good one", "Goes on the backlog to be ranked, not into the middle of the sprint", RED, size=20)
    g += s
    y += h + 16
    s, h = block(30, y, 580, "The systems engineer's job here", ["Keep the backlog tied to requirements and architecture", "Guard the interfaces",
                                                                 "Decide if a new item needs change control", "Turn results into evidence for reviews"], DK, size=20)
    return done(g + s, y + h)


@dia("c6-ev", 6, 3, 3, "Diagram: Earned value",
     "A chart of cost against time. The planned value line rises in an S curve to the end of the plan. At today's date, the earned value "
     "line, the budgeted cost of the work actually done, sits below planned value, and the actual cost line sits above both. The gap from "
     "earned value up to planned value is the schedule variance, earned value minus planned value, negative here, so behind schedule. The "
     "gap from earned value up to actual cost is the cost variance, earned value minus actual cost, negative here, so over cost. Below, the "
     "indices: SPI is earned value divided by planned value, CPI is earned value divided by actual cost; below 1 means behind schedule or "
     "over cost.",
     "PV = budgeted cost of scheduled work; EV = budgeted cost of work done; AC = actual cost; SV = EV - PV; CV = EV - AC; SPI = EV/PV; CPI = EV/AC; below 1 or negative = behind/over.",
     "Standard earned value definitions (ANSI/EIA-748 usage) as in SEH5E Part 2 project assessment and control; lesson ch6 S3[2] and S3[3].")
def c6_ev():
    g, y = title("Earned value")
    y += 20
    x0, x1, yt, yb = 70, 600, y + 10, y + 330
    g += axes(x0, yt, x1, yb)
    g += f'<g transform="translate(46 {(yt + yb) / 2:.0f}) rotate(-90)">' + T(0, 0, "Cost", 21, "middle", INK2, 400) + '</g>'
    g += T((x0 + x1) / 2, yb + 30, "Time", 21, "middle", INK2, 400)
    S = lambda t: 1 / (1 + math.exp(-9 * (t - 0.5)))
    pv = [(x0 + (x1 - x0) * t / 50, yb - (yb - yt) * .95 * (S(t / 50) - S(0)) / (S(1) - S(0))) for t in range(51)]
    now = 30
    ev = [(px, yb - (yb - py) * 0.72) for px, py in pv[:now + 1]]
    ac = [(px, yb - (yb - py) * 1.18) for px, py in pv[:now + 1]]
    g += f'<path d="{pathd(pv)}" fill="none" stroke="{TEAL}" stroke-width="5" stroke-dasharray="2 0"/>'
    g += f'<path d="{pathd(ac)}" fill="none" stroke="{RED}" stroke-width="5"/>'
    g += f'<path d="{pathd(ev)}" fill="none" stroke="{GRND}" stroke-width="5"/>'
    xn = pv[now][0]
    g += line(xn, yt + 20, xn, yb, INK, 2, "6 6") + T(xn, yt + 12, "Today", 20, "middle", INK)
    yp, ye, ya = pv[now][1], ev[now][1], ac[now][1]
    g += line(xn + 14, ye, xn + 14, yp, PUR, 4) + T(xn + 24, (ye + yp) / 2 + 7, "SV", 21, "start", PUR)
    g += line(xn - 14, ye, xn - 14, ya, GOLD, 4) + T(xn - 39, (ye + ya) / 2 + 7, "CV", 21, "end", GOLD)
    y = yb + 58
    for i, (nm, c) in enumerate((("Planned value", TEAL), ("Earned value", GRND), ("Actual cost", RED))):
        x = 30 + i * 196
        g += f'<rect x="{x}" y="{y - 8}" width="34" height="8" rx="3" fill="{c}"/>' + T(x + 42, y, nm, 20, "start", c)
    y += 24
    s, y = grid(y, [("SV = EV minus PV", "Negative: behind schedule", PUR), ("CV = EV minus AC", "Negative: over cost", GOLD),
                    ("SPI = EV / PV", "Below 1: behind schedule", PUR), ("CPI = EV / AC", "Below 1: over cost", GOLD)], 2, size=20, hsize=21, gap=10)
    g += s
    s, y = note(y + 16, "Work can only be earned in pieces somebody defined: it all rests on the WBS.")
    return done(g + s, y)


# ================================================================ Chapter 7
@dia("c7-statement", 7, 0, 3, "Diagram: A worry, a statement, and kinds of risk",
     "On top, a worry: seals are a concern, crossed out. Below it, a risk statement in if and then form, from HEARTH's register entry "
     "R-032: if the seal compound ages faster than its ten years of data show, the condition, then both hatches may not hold their leak "
     "rate late in the module's fifteen year life, the consequence. A risk has two parts, how likely it is and how bad it would be. Below, "
     "the kinds a good register holds: technical, threatening performance; cost, threatening the budget; schedule, threatening the dates; "
     "programmatic, from outside the engineering, like funding, contracts, policy or a supplier's business; supportability, threatening the "
     "system's ability to be kept running in service; and safety, which gets its own path through hazard analysis but sits on the same register.",
     "Risk = uncertain event/condition with likelihood and consequence; statement in if (cause) then (consequence) form; kinds: technical, cost, schedule, programmatic, supportability, safety.",
     "SEH5E Part 2 risk management; 15288:2023 risk management; story R-032 wording ch07.js; lesson ch7 S0[2] and S0[3].")
def c7_statement():
    g, y = title("A worry, a statement, and kinds of risk")
    y += 16
    g += rect(30, y, 580, 60, TINT[RED], RED, 2.5) + T(50, y + 39, "A worry: Seals are a concern.", 22, "start", RED) + line(50, y + 31, 360, y + 31, RED, 3)
    y += 78
    g += T(30, y + 6, "A statement you can handle: R-032", 22, "start", INK)
    y += 18
    s, h = block(30, y, 580, "If", "the seal compound ages faster than its ten years of data show,", GOLD, size=21)
    g += s
    y += h + 8
    s, h = block(30, y, 580, "Then", "both hatches may not hold their leak rate late in the module's fifteen year life.", RED, size=21)
    g += s
    y += h + 10
    g += T(30, y + 24, "Two parts: how likely, and how bad.", 21, "start", INK)
    y += 44
    s, y = grid(y, [("Technical", "Performance", TEAL), ("Cost", "The budget", GOLD), ("Schedule", "The dates", BLU),
                    ("Programmatic", "Funding, contracts, policy, a supplier", PUR), ("Supportability", "Keeping it running in service", GRND),
                    ("Safety", "Own path through hazard analysis, same register", RED)], 2, size=20, hsize=21, gap=10)
    return done(g + s, y)


@dia("c7-matrix", 7, 1, 1, "Diagram: The risk matrix and exposure",
     "A five by five risk matrix, likelihood up the side and consequence along the bottom, with cells shaded from green at low likelihood "
     "and low consequence, through amber, to red at high likelihood and high consequence. The scales and where the lines fall are the "
     "program's own, set up front with words and numbers behind each level, and drawn by the organization's risk tolerance; this one is an "
     "example. Consequence is the worst credible outcome across cost, schedule, technical performance and safety. Below, risk exposure puts "
     "a number on it: probability times impact. A 30 percent chance of a 500,000 dollar hit is an exposure of 150,000 dollars. Record the "
     "basis for every rating.",
     "Likelihood x consequence matrix with program defined scales; risk tolerance sets the lines; exposure = probability x impact (0.30 x $500,000 = $150,000); record basis.",
     "SEH5E Part 2 risk management (risk analysis, risk matrix, risk exposure, tolerance); lesson ch7 S1[1] and S1[2]. 5x5 grid is an example layout.")
def c7_matrix():
    g, y = title("The risk matrix and exposure")
    y += 20
    x0, cs = 120, 92
    for r in range(5):
        for c in range(5):
            L, C = 5 - r, c + 1
            sc = L + C
            col = GRN if sc <= 5 else (AMB if sc <= 7 else RED)
            g += f'<rect x="{x0 + c * cs + 3}" y="{y + r * cs + 3}" width="{cs - 6}" height="{cs - 6}" rx="8" fill="{col}" opacity=".85"/>'
    for i in range(5):
        g += T(x0 - 14, y + i * cs + cs / 2 + 8, str(5 - i), 21, "end", INK2) + T(x0 + i * cs + cs / 2, y + 5 * cs + 28, str(i + 1), 21, "middle", INK2)
    g += f'<g transform="translate(54 {y + 2.5 * cs:.0f}) rotate(-90)">' + T(0, 0, "Likelihood", 22, "middle", INK) + '</g>'
    g += T(x0 + 2.5 * cs, y + 5 * cs + 60, "Consequence", 22, "middle", INK)
    y += 5 * cs + 76
    g += T(30, y + 6, "An example. Scales and lines are the program's own.", 20, "start", INK2, 400, italic=True)
    y += 22
    s, y = note(y, "Where the lines fall: the organization's risk tolerance.", fill=TINT[TEAL], color=TEAL)
    g += s
    s, y = note(y + 12, ["Exposure = probability x impact", "30% x $500,000 = $150,000"], fill=TINT[CU], color=CU)
    g += s
    s, y = note(y + 12, "Record the basis for every rating.")
    return done(g + s, y)


@dia("c7-handling", 7, 2, 1, "Diagram: Four ways to handle a risk",
     "Four handling choices. Avoid: change the plan so it can't happen, like not flying into cloud. Mitigate: lower the likelihood or the "
     "consequence, with more data, a better design, or a backup ready. Transfer: move it to a party better placed to carry it, such as an "
     "insurer, or a supplier through the agreement; transfer moves who pays, not what happens. Accept: on purpose, when handling would cost "
     "more than it saves, and keep watching; an accepted risk often becomes a watch item with a trigger that brings it back. A note says "
     "every risk gets an owner, and the owner is a person, not a department.",
     "Handling options: avoid, mitigate (likelihood or consequence), transfer (moves who pays), accept (and monitor; watch item with trigger); owner is a person.",
     "SEH5E Part 2 risk management (risk treatment options); lesson ch7 S2[1].")
def c7_handling():
    g, y = title("Four ways to handle a risk")
    y += 16
    s, y = grid(y, [("Avoid", "Change the plan so it can't happen. Don't fly into cloud.", TEAL),
                    ("Mitigate", "Lower the likelihood or the consequence: more data, a better design, a backup ready.", BLU),
                    ("Transfer", "To an insurer, or a supplier through the agreement. Moves who pays, not what happens.", PUR),
                    ("Accept", "On purpose, when handling costs more than it saves. Keep watching: a watch item with a trigger.", GOLD)], 2)
    g += s
    s, y = note(y + 18, "Every risk gets an owner, and the owner is a person, not a department.")
    return done(g + s, y)


@dia("c7-burndown", 7, 2, 2, "Diagram: A risk burn-down plan",
     "A chart of a risk's rating over the weeks, with high, medium and low bands. The planned line steps down at each handling step, each "
     "with its date, cost, and the rating the risk should drop to if the step works. The actual line follows the plan for the first two "
     "steps, then goes up when the third step fails, and that's information too. A recovery step brings it back down later. When a risk "
     "actually happens, it stops being a risk and becomes an issue, worked through project assessment and control. The steps are generic "
     "examples.",
     "Burn-down plan: handling steps in time with date, cost and expected rating; actual tracked against it; failed step raises the line; realized risk becomes an issue.",
     "SEH5E Part 2 risk management (risk burn-down / treatment plans); lesson ch7 S2[2]. Chart values illustrative.")
def c7_burndown():
    g, y = title("A risk burn-down plan")
    y += 20
    x0, x1, yt, yb = 110, 600, y + 10, y + 330
    bands = [("High", RED), ("Medium", AMB), ("Low", GRN)]
    bh = (yb - yt) / 3
    for i, (nm, c) in enumerate(bands):
        g += f'<rect x="{x0}" y="{yt + i * bh:.0f}" width="{x1 - x0}" height="{bh:.0f}" fill="{c}" opacity=".18"/>'
        g += T(x0 - 10, yt + i * bh + bh / 2 + 7, nm, 20, "end", INK2)
    g += axes(x0, yt, x1, yb)
    X = lambda w: x0 + (x1 - x0) * w / 20
    Y = lambda v: yb - (yb - yt) * v / 10
    plan = [(0, 9), (4, 9), (4, 7), (8, 7), (8, 5), (12, 5), (12, 3.5), (16, 3.5), (16, 2), (20, 2)]
    act = [(0, 9), (4.4, 9), (4.4, 7), (8.4, 7), (8.4, 5.2), (12.5, 5.2), (12.5, 6.5), (15, 6.5), (15, 4), (18, 4), (18, 2.4), (19.6, 2.4)]
    g += f'<path d="{pathd([(X(a), Y(b)) for a, b in plan])}" fill="none" stroke="{TEAL}" stroke-width="5" stroke-dasharray="10 7"/>'
    g += f'<path d="{pathd([(X(a), Y(b)) for a, b in act])}" fill="none" stroke="{CU}" stroke-width="6"/>'
    for i, w in enumerate((4, 8, 12, 16)):
        g += f'<circle cx="{X(w)}" cy="{yb}" r="15" fill="{TEAL}"/>' + T(X(w), yb + 7, str(i + 1), 19, "middle", "#ffffff")
    g += T(X(12.5) + 10, Y(6.5) - 14, "Step 3 failed", 20, "start", CU)
    g += T((x0 + x1) / 2, yb + 50, "Weeks, with handling steps numbered", 20, "middle", INK2, 400)
    y = yb + 76
    s, y = grid(y, [("Planned", "Each step: a date, a cost, the rating it should reach", TEAL), ("Actual", "Goes up when a step fails. That's information too.", CU)], 2, size=20)
    g += s
    s, y = note(y + 16, "If the risk actually happens, it's an issue, worked through project assessment and control.")
    return done(g + s, y)


@dia("c7-leading", 7, 3, 1, "Diagram: A leading indicator fires early",
     "A chart of a supplier's lot results, one dot per lot, creeping upward toward the limit. Every lot still passes, because every dot is "
     "under the limit line. A threshold line is set short of the limit, and the trend crosses it while there's still room to move: that's "
     "where the leading indicator fires. Below, two kinds of indicator. A lagging indicator reports what has already happened: defects "
     "found, money spent, tests failed. A leading indicator shows a trend early enough to act on: a margin shrinking month by month, "
     "handling actions slipping past their dates, or a supplier's lot data creeping toward a limit while every lot still passes.",
     "Lagging = what already happened; leading = trend early enough to act; threshold set short of the limit.",
     "SEH5E Part 2 measurement; INCOSE/PSM Systems Engineering Leading Indicators Guide concept; lesson ch7 S3[1]. Data points illustrative.")
def c7_leading():
    g, y = title("A leading indicator fires early")
    y += 20
    x0, x1, yt, yb = 80, 600, y + 10, y + 300
    g += axes(x0, yt, x1, yb)
    ylim, ythr = yt + 30, yt + 100
    g += line(x0, ylim, x1, ylim, RED, 4) + T(x0 + 10, ylim - 10, "Limit", 21, "start", RED)
    g += line(x0, ythr, x1, ythr, GOLD, 4, "10 7") + T(x0 + 10, ythr - 10, "Threshold, short of the limit", 21, "start", GOLD)
    vals = [250, 245, 238, 232, 222, 214, 200, 188, 176, 160, 148, 136]
    fired = None
    for i, v in enumerate(vals):
        cx = x0 + 30 + i * 42
        cy = yt + v - 40
        hit = cy < ythr
        if hit and fired is None:
            fired = (cx, cy)
        g += f'<circle cx="{cx}" cy="{cy}" r="9" fill="{CU if hit else TEAL}"/>'
    g += T(x0 + 20, yb - 14, "Every lot passes", 21, "start", TEAL)
    g += arrow(fired[0] - 70, fired[1] + 80, fired[0] - 6, fired[1] + 10, CU, 3, 12) + T(fired[0] - 74, fired[1] + 104, "Fires here", 21, "middle", CU)
    g += T((x0 + x1) / 2, yb + 30, "Supplier lots, in order", 20, "middle", INK2, 400)
    y = yb + 50
    s, y = grid(y, [("Lagging", "What already happened: defects found, money spent, tests failed", INK2),
                    ("Leading", "A trend early enough to act on: shrinking margin, slipping actions, lots creeping up", CU)], 2, size=20)
    return done(g + s, y)


@dia("c7-ev", 7, 3, 4, "Diagram: Earned value, worked",
     "The lesson's example worked out. Planned value: 90,000 dollars of work was planned by today. Earned value: 80,000 dollars worth is "
     "done. Actual cost: it cost 100,000 dollars. Three bars show those three base measures, counted straight from the books. Then the "
     "derived measures. The schedule performance index is earned value divided by planned value, 80 over 90, about 0.89, behind schedule. "
     "The cost performance index is earned value divided by actual cost, 80 over 100, 0.80, over cost. The schedule variance is minus "
     "10,000 dollars and the cost variance minus 20,000. One month's index is a lagging number; its trend month over month is the leading one.",
     "PV 90k, EV 80k, AC 100k: SPI = 0.889, CPI = 0.80, SV = -10k, CV = -20k; base vs derived measures; single month lagging, trend leading.",
     "Lesson ch7 S3[4] worked numbers; standard EV formulas (SEH5E Part 2 assessment and control / measurement).")
def c7_ev():
    g, y = title("Earned value, worked")
    y += 20
    bars = [("Planned value", 90, TEAL), ("Earned value", 80, GRND), ("Actual cost", 100, RED)]
    for nm, v, c in bars:
        g += T(30, y + 22, nm, 21, "start", INK)
        g += f'<rect x="200" y="{y}" width="{v * 2.9:.0f}" height="34" rx="6" fill="{c}"/>' + T(208 + v * 2.9, y + 25, f"${v},000", 21, "start", c)
        y += 52
    g += T(30, y + 10, "Base measures, counted straight from the books.", 20, "start", INK2, 400, italic=True)
    y += 30
    s, y = grid(y, [("SPI = EV / PV", "80 / 90 = about 0.89. Behind schedule.", PUR), ("CPI = EV / AC", "80 / 100 = 0.80. Over cost.", GOLD),
                    ("SV = EV minus PV", "minus $10,000", PUR), ("CV = EV minus AC", "minus $20,000", GOLD)], 2, size=20, hsize=21, gap=10)
    g += s
    s, y = note(y + 16, "One month's index is lagging. Its trend, month over month, is the leading one.")
    return done(g + s, y)


@dia("c7-resilience", 7, 3, 7, "Diagram: Anticipate, withstand, recover, adapt",
     "A chart of the system's capability over time. Before the disruption, anticipate: think ahead about what could disrupt it. At the "
     "disruption, capability drops but doesn't fall to zero: withstand, by keeping the essential functions going, even at a lower level. "
     "Then recover, climbing back to full capability. Then adapt, changing so the next disruption hurts less, drawn as a second, smaller dip. "
     "A note says reliability tries to keep the failure from happening, and resilience plans for the day it happens anyway; on a station, a "
     "safe haven is a resilience feature.",
     "Resilience: anticipate, withstand (keep essential functions at reduced level), recover, adapt; contrasted with reliability; tools: margin, redundancy, graceful degradation, safe haven.",
     "SEH5E Part 3 resilience engineering (anticipate, withstand, recover, adapt); lesson ch7 S3[6] and S3[7].")
def c7_resilience():
    g, y = title("Anticipate, withstand, recover, adapt")
    y += 20
    x0, x1, yt, yb = 70, 600, y + 40, y + 300
    g += axes(x0, yt, x1, yb)
    g += f'<g transform="translate(46 {(yt + yb) / 2:.0f}) rotate(-90)">' + T(0, 0, "Capability", 21, "middle", INK2, 400) + '</g>'
    full, low = yt + 20, yt + 160
    pts = [(x0, full), (200, full), (215, low), (300, low), (380, full), (450, full), (460, full + 50), (490, full + 50), (510, full), (x1, full)]
    g += f'<path d="{pathd(pts)}" fill="none" stroke="{CU}" stroke-width="6" stroke-linejoin="round"/>'
    g += line(x0, low + 100, x1, low + 100, EDGE, 2, "6 6") + T(x1, low + 92, "zero", 18, "end", INK2, 400)
    g += T(135, full - 14, "Anticipate", 21, "middle", TEAL) + T(257, low + 32, "Withstand", 21, "middle", RED)
    g += T(352, (full + low) / 2 + 34, "Recover", 21, "start", GRND) + T(475, full - 14, "Adapt", 21, "middle", PUR)
    g += T(208, yb + 30, "disruption", 19, "middle", INK2, 400) + T(475, yb + 30, "next one hurts less", 19, "middle", INK2, 400)
    y = yb + 52
    s, y = note(y, "Reliability tries to keep the failure from happening. Resilience plans for the day it happens anyway.")
    g += s
    s, y = note(y + 12, "On a station, a safe haven is a resilience feature.", fill=TINT[CU], color=CU)
    return done(g + s, y)


# ================================================================ Chapter 8
@dia("c8-spectree", 8, 0, 5, "Diagram: The specification tree",
     "Requirements flow down a tree. The system specification sits at the top. Below it, a specification for each major element, in this "
     "example the pressure shell and hatches, air and thermal, and power and data. Below those, specifications for the elements inside "
     "them, such as the hatch and its seal, the air rack and the thermal loop, and the controller card. Each one is traced to its parent. A note says design "
     "definition works at every level, and each level's design becomes the next level's requirements. The element names are examples.",
     "Specification tree: system spec, element specs, sub-element specs, each traced to parent; each level's design becomes the next level's requirements.",
     "SEH5E Part 2 design definition / requirements flow down; lesson ch8 S0[5]. Element names illustrative.")
def c8_spectree():
    g, y = title("The specification tree")
    y += 20
    g += chip(170, y, 300, 60, CU, "System specification", size=22)
    y1 = y + 60
    mids = [("Pressure shell and hatches", 30), ("Air and thermal", 230), ("Power and data", 430)]
    g += line(320, y1, 320, y1 + 20, CU, 3) + line(120, y1 + 20, 520, y1 + 20, CU, 3)
    y2 = y1 + 46
    for nm, x in mids:
        g += line(x + 90, y1 + 20, x + 90, y2, CU, 3) + chip(x, y2, 180, 78, TEAL, nm, size=20)
    y3 = y2 + 78
    lows = [("Hatch", 30), ("Seal", 125), ("Air rack", 230), ("Thermal loop", 325), ("Controller card", 430)]
    for nm, x in lows:
        px = 120 if x < 200 else (320 if x < 400 else 520)
        g += line(px, y3, x + 42, y3 + 40, TEAL, 3) + chip(x, y3 + 40, 85 if x != 430 else 180, 64, BLU, nm, size=19)
    y = y3 + 130
    g += T(30, y + 4, "Each one traced to its parent. Element names are examples.", 20, "start", INK2, 400, italic=True)
    y += 22
    s, y = note(y, "Each level's design becomes the next level's requirements.")
    return done(g + s, y)


@dia("c8-reviews", 8, 1, 3, "Diagram: The review sequence",
     "Technical reviews in the order the life cycle reaches them. A mission or concept review checks the problem and concept are understood "
     "before requirements are written. The system requirements review checks the requirements are complete, agreed and ready to baseline. A "
     "system functional or definition review checks the functional architecture; on many programs it sets the functional baseline. The preliminary design review asks whether the preliminary "
     "design meets the allocated requirements with acceptable risk; on many programs it sets the allocated baseline. The critical design "
     "review asks whether the detailed design is complete, meets its requirements with adequate margin, and is ready to build; it usually sets "
     "the product baseline. A test readiness review comes before each formal test. Near the end, reviews ask whether the system is ready to "
     "ship, to operate, or to fly. Every review has entry criteria and exit criteria, is event driven, not date driven, and can pass, pass "
     "with actions, or say not yet. Names vary by organization.",
     "Review sequence (MCR, SRR, SFR often with functional baseline, PDR with allocated baseline, CDR with product baseline, TRR, readiness to ship/operate/fly); entry and exit criteria; event driven; outcomes pass, pass with actions, not yet.",
     "SEH5E Part 2 technical reviews (life cycle reviews, entry/exit criteria, event based); lesson ch8 S1[1] to S1[3].")
def c8_reviews():
    g, y = title("The review sequence")
    y += 16
    revs = [("Mission or concept review", "Problem and concept understood", TEAL, None), ("System requirements review", "Requirements ready to baseline", TEAL, None),
            ("System functional or definition review", "The functional architecture; often sets the functional baseline", BLU, None), ("Preliminary design review", "Allocated requirements met; often sets the allocated baseline", BLU, None),
            ("Critical design review", "Ready to build; usually sets the product baseline", CU, None), ("Test readiness review", "Before each formal test", CU, None),
            ("Ready to ship, operate, or fly", "Near the end", GRND, None)]
    g += line(46, y + 20, 46, y + 7 * 78 - 40, INK2, 4)
    for nm, sub, c, bl in revs:
        g += f'<circle cx="46" cy="{y + 30}" r="11" fill="{c}"/>'
        g += T(70, y + 26, nm, 21, "start", c) + T(70, y + 54, sub, 20, "start", INK2, 400)
        if bl:
            g += tag(520, y + 8, bl, c, 18)
        y += 78
    y += 4
    s, y = grid(y, [("Entry criteria", "What must exist before it's worth holding", TEAL), ("Exit criteria", "What it must show to close", CU)], 2, size=20)
    g += s
    s, y = note(y + 16, "Event driven, not date driven. Outcomes: pass, pass with actions, or not yet.")
    g += s
    g += T(30, y + 30, "Names vary by organization and domain.", 20, "start", INK2, 400, italic=True)
    return done(g, y + 40)


@dia("c8-mass", 8, 2, 2, "Diagram: HEARTH's mass at CDR",
     "HEARTH's mass roll-up for critical design, worked out. The current best estimate adds measured parts, 3,000 kilograms, calculated "
     "parts, 8,500, and estimated parts, 1,800, for 13,300. The growth allowance is sized by maturity: 2 percent on measured, 60 kilograms; "
     "6 percent on calculated, 510; 15 percent on estimated, 270; 840 in all. Estimate plus growth is the predicted mass, 14,140. The "
     "allocation is 15,000, not to exceed, so the margin is 860 kilograms, about 5.7 percent, against a CDR floor of 5 percent, 750 kilograms: "
     "110 over the floor. A zoomed bar from 12,000 to 15,000 shows the pieces. A warning: 15,000 minus 13,300 is 1,700, but that isn't margin, "
     "because it leaves out the growth.",
     "CBE 3,000 + 8,500 + 1,800 = 13,300; growth 60 + 510 + 270 = 840; predicted 14,140; margin 15,000 - 14,140 = 860 (5.73%); floor 5% = 750; 1,700 omits growth.",
     "Story data ch08.js CDR mass roll-up prop and drill answers (840, 860, 5.73); SEH5E Part 3 mass properties / margin management; lesson ch8 S2[2].")
def c8_mass():
    g, y = title("HEARTH's mass at CDR")
    y += 14
    rows = [["Measured", "3,000", "2%", "60"], ["Calculated", "8,500", "6%", "510"], ["Estimated", "1,800", "15%", "270"],
            ["Total", "13,300", "", "840"]]
    s, y = table(y, [170, 150, 110, 150], ["Kind of number", "Estimate, kg", "Growth", "Growth, kg"], rows, size=20)
    g += s
    y += 40
    X = lambda kg: 30 + (kg - 12000) / 3000 * 580
    g += f'<rect x="{X(12000)}" y="{y}" width="{X(13300) - X(12000):.0f}" height="60" fill="{TEAL}"/>'
    g += f'<rect x="{X(13300)}" y="{y}" width="{X(14140) - X(13300):.0f}" height="60" fill="{AMB}"/>'
    g += f'<rect x="{X(14140)}" y="{y}" width="{X(15000) - X(14140):.0f}" height="60" fill="{GRN}"/>'
    g += line(X(14250), y - 8, X(14250), y + 68, RED, 3, "6 5")
    g += f'<path d="M26 {y + 10}l10 10l-10 10l10 10l-10 10" fill="none" stroke="{CRM}" stroke-width="5"/>'
    g += T(X(12650), y + 38, "Estimate", 20, "middle", "#ffffff") + T(X(13720), y + 38, "Growth", 20, "middle", DK) + T(X(14570), y + 38, "Margin", 20, "middle", DK)
    g += T(X(12000) + 4, y + 90, "12,000", 19, "start", INK2, 400) + T(X(13300), y + 90, "13,300", 19, "middle", INK2, 400)
    g += T(X(14140) - 18, y + 90, "14,140", 19, "middle", INK2, 400) + T(X(15000), y + 90, "15,000", 19, "end", INK2, 400)
    g += T(X(14250), y - 16, "floor", 18, "middle", RED, 400)
    g += T(30, y + 118, "Bar starts at 12,000 kg, zoomed in.", 19, "start", INK2, 400, italic=True)
    y += 136
    s, y = grid(y, [("Predicted", "13,300 + 840 = 14,140 kg", GOLD), ("Margin", "15,000 minus 14,140 = 860 kg, about 5.7%", GRND),
                    ("CDR floor", "5% of 15,000 = 750 kg", RED), ("Over the floor", "860 minus 750 = 110 kg", GRND)], 2, size=20, hsize=21, gap=10)
    g += s
    s, y = note(y + 16, "15,000 minus 13,300 = 1,700 isn't margin. It leaves out the growth.", fill=TINT[RED], color=RED)
    return done(g + s, y)


@dia("c8-tpm", 8, 2, 3, "Diagram: Reading a TPM",
     "A chart of one technical performance measure, mass, against the milestones. The allocation is a line across the top. The planned "
     "profile climbs on purpose as drawings mature and still leaves margin at the end, with a tolerance band around it. A threshold line sits "
     "between the plan and the allocation, where action is required. The measured values sit inside the band at first, then trend toward "
     "the threshold; a value inside the band but trending toward the threshold is the early warning, and a value past the threshold is a "
     "decision for control. A program keeps only a handful of TPMs. Values are illustrative.",
     "TPM plan: planned profile per milestone, tolerance band, action threshold below allocation; trending toward threshold = early warning; past threshold = control decision; few TPMs.",
     "SEH5E Part 3 technical measurement (TPM planned profile, tolerance band, thresholds); lesson ch8 S2[3] and S2[4]. Values illustrative.")
def c8_tpm():
    g, y = title("Reading a TPM")
    y += 20
    x0, x1, yt, yb = 70, 600, y + 20, y + 340
    g += axes(x0, yt, x1, yb)
    g += f'<g transform="translate(46 {(yt + yb) / 2:.0f}) rotate(-90)">' + T(0, 0, "Mass", 21, "middle", INK2, 400) + '</g>'
    ms = ["SRR", "PDR", "CDR", "TRR", "Ship"]
    X = lambda i: x0 + 40 + i * (x1 - x0 - 70) / 4
    for i, m in enumerate(ms):
        g += T(X(i), yb + 30, m, 20, "middle", INK2, 400)
    Y = lambda v: yb - (v - 40) / 60 * (yb - yt)
    g += line(x0, Y(96), x1, Y(96), RED, 4) + T(x1, Y(96) - 10, "Allocation", 21, "end", RED)
    g += line(x0, Y(88), x1, Y(88), GOLD, 4, "10 7") + T(x1, Y(88) - 10, "Threshold: act", 21, "end", GOLD)
    plan = [60, 68, 75, 80, 83]
    up = [(X(i), Y(v + 4)) for i, v in enumerate(plan)]
    dn = [(X(i), Y(v - 4)) for i, v in enumerate(plan)][::-1]
    g += f'<path d="{pathd(up + dn)}Z" fill="{TEAL}" opacity=".2"/>'
    g += f'<path d="{pathd([(X(i), Y(v)) for i, v in enumerate(plan)])}" fill="none" stroke="{TEAL}" stroke-width="4" stroke-dasharray="10 6"/>'
    g += T(X(1) + 10, Y(68) + 50, "Planned profile and band", 20, "start", TEAL)
    act = [(0, 59), (0.5, 63), (1, 69), (1.5, 72), (2, 76.5), (2.4, 79.5)]
    g += f'<path d="{pathd([(X(a), Y(b)) for a, b in act])}" fill="none" stroke="{CU}" stroke-width="4"/>'
    for a, b in act:
        g += f'<circle cx="{X(a):.0f}" cy="{Y(b):.0f}" r="8" fill="{CU}"/>'
    g += T(X(2.4) - 10, Y(79.5) - 22, "Measured", 20, "end", CU)
    y = yb + 50
    s, y = grid(y, [("Inside the band, trending toward the threshold", "The early warning", GOLD), ("Past the threshold", "A decision for control", RED)], 2, size=20, hsize=21)
    g += s
    g += T(30, y + 30, "Values are illustrative. Keep only a handful of TPMs.", 20, "start", INK2, 400, italic=True)
    return done(g, y + 40)


@dia("c8-ccb", 8, 3, 2, "Diagram: Who signs for a change",
     "A change moving through configuration management, top to bottom. A change request says what and why. Each affected area assesses the "
     "impact. The configuration control board approves, rejects or defers it. The change is carried into every drawing, model, order and "
     "procedure it touches. Status accounting records where everything stands. Beside it, two paths: a change that affects form, fit, "
     "function, cost, schedule, or an interface with somebody else goes to the full board, and often to the customer; a minor one, like a "
     "typo on a drawing, still goes through change control, on a lighter path. A note: a change isn't done when it's approved; it's done when "
     "every document it touches says the same thing.",
     "Change request, impact assessment, CCB approve/reject/defer, implement everywhere, status accounting; major (form, fit, function, cost, schedule, external interface) vs minor path; done when all items agree.",
     "15288:2023 configuration management (change management); SEH5E Part 2; lesson ch8 S3[1] and S3[2].")
def c8_ccb():
    g, y = title("Who signs for a change")
    y += 16
    s, y = flow(y, [("Change request", "What, and why", TEAL), ("Impact assessment", "By each affected area", BLU),
                    ("Configuration control board", "Approve, reject, or defer", CU), ("Carried into everything it touches", "Drawings, models, orders, procedures", PUR),
                    ("Status accounting", "Where everything stands", GRND)], gap=30, size=20)
    g += s
    y += 16
    s, y = grid(y, [("Full board, often the customer", "Touches form, fit, function, cost, schedule, or someone else's interface", RED),
                    ("Lighter path", "A minor change, like a typo on a drawing. Still change control.", GOLD)], 2, size=20, hsize=21)
    g += s
    s, y = note(y + 16, "Done isn't approved. Done is every document saying the same thing.")
    return done(g + s, y)


@dia("c8-quality", 8, 3, 4, "Diagram: Quality management and quality assurance",
     "Two levels. At the top, quality management, at the organization's level: it sets the quality policy, objectives and system, often "
     "built on a standard such as ISO 9001, checks whether they're working, and takes corrective action when they aren't. Below, quality "
     "assurance, inside a project: it evaluates the project's products and processes to make sure the organization's quality procedures are "
     "being applied, and records the problems it finds. An arrow down carries the procedures for QA to apply. An arrow up carries QA's "
     "findings when a cause sits in the organization's own procedures. A small cycle beside them reads plan, do, check, act.",
     "QM = organizational (policy, objectives, QMS, e.g. ISO 9001, org corrective action); QA = project level evaluation of products and processes against procedures; findings with org causes go back to QM; PDCA cycle.",
     "15288:2023 quality management (organizational project-enabling) vs quality assurance (technical management); SEH5E Part 2; ASEP flyer lists both; lesson ch8 S3[3] to S3[5].")
def c8_quality():
    g, y = title("Quality management and quality assurance")
    y += 16
    s, h1 = block(30, y, 400, "Quality management", ["The organization's level", "Policy, objectives, the quality system", "Often on a standard such as ISO 9001",
                                                     "Corrective action for the organization"], GRND, size=20)
    g += s
    ytop = y
    y += h1
    g += arrow(150, y + 6, 150, y + 66, GRND, 4) + T(162, y + 42, "procedures", 19, "start", GRND, 400)
    g += arrow(330, y + 66, 330, y + 6, TEAL, 4) + T(342, y + 42, "findings", 19, "start", TEAL, 400)
    y += 72
    s, h2 = block(30, y, 400, "Quality assurance", ["Inside a project", "Evaluates products and processes", "Checks the procedures are applied",
                                                    "Records the problems it finds"], TEAL, size=20)
    g += s
    cy = ytop + (h1 + h2 + 72) / 2
    g += f'<circle cx="535" cy="{cy}" r="46" fill="none" stroke="{PUR}" stroke-width="6"/>' + head(581, cy - 8, 581, cy + 8, PUR, 16)
    g += T(535, cy - 60, "Plan", 20, "middle", PUR) + T(596, cy + 7, "Do", 20, "start", PUR)
    g += T(535, cy + 76, "Check", 20, "middle", PUR) + T(480, cy + 7, "Act", 20, "end", PUR)
    y += h2 + 18
    s, y = note(y, "A cause in the organization's own procedures goes back up to quality management.")
    return done(g + s, y)


@dia("c8-coq", 8, 3, 5, "Diagram: The cost of quality",
     "Four bars for the four kinds of quality spending, growing left to right. Preventing defects is the smallest and nearly always the "
     "cheapest money spent. Checking for them comes next. Fixing failures found inside the company costs more. Fixing failures the "
     "customer finds costs the most and hurts the most. The bar heights show the idea, not measured data.",
     "Cost of quality: prevention, appraisal (checking), internal failure, external failure; external costs most; prevention nearly always cheapest.",
     "SEH5E Part 2 quality management (cost of quality); lesson ch8 S3[5]. Bar heights illustrative.")
def c8_coq():
    g, y = title("The cost of quality")
    y += 20
    kinds = [("Preventing defects", 60, GRN), ("Checking for them", 110, TEAL), ("Fixing failures found inside", 190, AMB), ("Fixing failures the customer finds", 300, RED)]
    base = y + 330
    for i, (nm, h, c) in enumerate(kinds):
        x = 40 + i * 145
        g += f'<rect x="{x}" y="{base - h}" width="120" height="{h}" rx="8" fill="{c}"/>'
        g += T(x + 60, base + 30, wrapw(nm, 140, 20, True), 20, "middle", INK, 700, 24)
    g += line(30, base, 610, base, INK2, 3)
    y = base + 140
    g += T(30, y, "Bar heights show the idea, not data.", 20, "start", INK2, 400, italic=True)
    y += 20
    s, y = note(y, "Money spent preventing defects is nearly always the cheapest. The customer finding it costs the most.")
    return done(g + s, y)

# ================================================================ Chapter 9
@dia("c9-rbd", 9, 0, 2, "Diagram: Series and parallel",
     "A reliability block diagram of HEARTH's cabin air loop over one 180 day mission. Fans A and B, each 0.90, sit in parallel, so the pair "
     "fails only if both fail: one minus 0.10 times 0.10 is 0.99. The fan controller they share, 0.98, sits in series with the pair, so "
     "multiply: 0.99 times 0.98 is 0.9702, short of the 0.98 requirement. Below, the two rules: in series every block has to work, so multiply "
     "the reliabilities; in parallel any one block is enough, so the group fails only if every branch fails. A note says reliability needs "
     "three parts, a required function, stated conditions, and a stated time, and that MTBF is an average: at a constant failure rate about "
     "63 percent of units fail before they reach it, so it's never a promised life.",
     "Parallel 1 - (0.1 x 0.1) = 0.99; series 0.99 x 0.98 = 0.9702 < 0.98 requirement; series multiply, parallel 1 - product of unreliabilities; reliability needs function, conditions, time; R(MTBF) = e^-1 so about 63% fail before MTBF at constant rate.",
     "Story data ch09.js reliability summary prop (0.90, 0.90, 0.98, 0.9702 vs 0.98); SEH5E Part 3 reliability, availability, maintainability; lesson ch9 S0[2].")
def c9_rbd():
    g, y = title("Series and parallel")
    y += 8
    g += T(30, y + 20, "Cabin air loop, one 180 day mission", 21, "start", INK2, 400)
    y += 44
    g += line(30, y + 90, 70, y + 90, INK2, 4) + line(70, y + 30, 70, y + 150, INK2, 4)
    g += chip(90, y, 150, 60, TEAL, "Fan A 0.90", size=21) + chip(90, y + 120, 150, 60, TEAL, "Fan B 0.90", size=21)
    g += line(70, y + 30, 90, y + 30, INK2, 4) + line(70, y + 150, 90, y + 150, INK2, 4)
    g += line(240, y + 30, 260, y + 30, INK2, 4) + line(240, y + 150, 260, y + 150, INK2, 4) + line(260, y + 30, 260, y + 150, INK2, 4)
    g += line(260, y + 90, 380, y + 90, INK2, 4)
    g += chip(380, y + 50, 200, 80, CU, ["Controller", "0.98"], size=21)
    g += line(580, y + 90, 610, y + 90, INK2, 4)
    g += T(165, y + 100, "parallel", 19, "middle", TEAL, 400) + T(320, y + 80, "series", 19, "middle", CU, 400)
    y += 200
    s, y = grid(y, [("The fans, in parallel", "1 minus (0.10 x 0.10) = 0.99", TEAL), ("With the controller, in series", "0.99 x 0.98 = 0.9702", CU)], 2, size=21)
    g += s
    s, y = note(y + 14, "0.9702 is short of the 0.98 requirement.", fill=TINT[RED], color=RED)
    g += s
    y += 14
    s, y = grid(y, [("Series", "Every block has to work: multiply.", CU), ("Parallel", "Fails only if every branch fails: 1 minus the product of the failure chances.", TEAL)], 2, size=20)
    g += s
    s, y = note(y + 14, "A function, conditions, and a time. MTBF is an average: about 63% fail before it.")
    return done(g + s, y)


@dia("c9-spf", 9, 0, 4, "Diagram: Single points and common causes",
     "The same air loop, with the shared fan controller marked as a single-point failure: any one item whose failure takes the function down. "
     "The two fans look redundant, but redundancy only helps when the branches fail independently. Four common causes that can take out "
     "several supposedly independent parts at once: a shared power supply, a shared pipe, a shared procedure, and the same bad lot. A note "
     "says a backup that's never tested by itself can sit failed for months, so each branch gets checked alone.",
     "Single-point failure definition; common cause failure examples; redundancy requires independence; test each redundant branch alone.",
     "SEH5E Part 3 reliability (single point failures, common cause); lesson ch9 S0[4].")
def c9_spf():
    g, y = title("Single points and common causes")
    y += 20
    g += chip(40, y, 150, 56, TEAL, "Fan A", size=21) + chip(40, y + 96, 150, 56, TEAL, "Fan B", size=21)
    g += line(190, y + 28, 230, y + 28, INK2, 4) + line(190, y + 124, 230, y + 124, INK2, 4) + line(230, y + 28, 230, y + 124, INK2, 4)
    g += line(230, y + 76, 300, y + 76, INK2, 4)
    g += f'<rect x="300" y="{y + 36}" width="200" height="80" rx="9" fill="{RED}"/>' + T(400, y + 72, "Shared", 21, "middle", "#ffffff") + T(400, y + 98, "controller", 21, "middle", "#ffffff")
    g += line(500, y + 76, 610, y + 76, INK2, 4)
    y += 172
    s, h = block(30, y, 580, "Single-point failure", "Any one item whose failure takes the function down", RED, size=20)
    g += s
    y += h + 16
    g += T(30, y + 20, "Common causes take out several at once", 22, "start", PUR)
    y += 34
    s, y = grid(y, [("A shared power supply", None, PUR), ("A shared pipe", None, PUR), ("A shared procedure", None, PUR), ("The same bad lot", None, PUR)], 2, hsize=21, gap=10)
    g += s
    s, y = note(y + 16, "Redundancy only helps when the branches fail independently. Check each branch alone.")
    return done(g + s, y)


@dia("c9-avail", 9, 1, 3, "Diagram: Three kinds of availability",
     "Three bars of time, each counting more of what keeps the system from being ready. Inherent availability counts only failure and repair: "
     "MTBF divided by MTBF plus mean time to repair. Achieved availability also counts preventive maintenance, so it sits between the other "
     "two. Operational availability counts everything the user waits for, including parts, people and tools; on orbit that wait can be a "
     "supply flight months away. A note says spares and logistics decide availability as much as the part does.",
     "Inherent Ai = MTBF / (MTBF + MTTR) counts only corrective repair; achieved adds preventive maintenance; operational adds logistics and administrative delay (parts, people, tools).",
     "SEH5E Part 3 RAM (availability definitions); lesson ch9 S1[1] and S1[3].")
def c9_avail():
    g, y = title("Three kinds of availability")
    y += 18
    rows = [("Inherent", [("Up", 440, GRN), ("Repair", 90, RED)], "Only failure and repair"),
            ("Achieved", [("Up", 360, GRN), ("Repair", 90, RED), ("Prev.", 80, AMB)], "Adds preventive maintenance"),
            ("Operational", [("Up", 230, GRN), ("Repair", 90, RED), ("Prev.", 80, AMB), ("Waiting", 130, PUR)], "Adds waiting for parts, people, tools")]
    for nm, segs, sub in rows:
        g += T(30, y + 22, nm, 23, "start", INK) + T(200, y + 22, sub, 20, "start", INK2, 400)
        y += 34
        x = 40
        for lab, w, c in segs:
            g += f'<rect x="{x}" y="{y}" width="{w - 3}" height="48" rx="6" fill="{c}"/>'
            if w >= 50:
                g += T(x + w / 2, y + 31, lab, 19, "middle", "#ffffff" if c != AMB else DK)
            x += w
        y += 72
    g += T(30, y, "Prev. = preventive maintenance. Bar lengths show the idea.", 19, "start", INK2, 400, italic=True)
    y += 20
    s, y = note(y, ["Inherent availability =", "MTBF / (MTBF + mean time to repair)"], fill=TINT[GRN], color=GRND)
    g += s
    s, y = note(y + 12, "On orbit the wait can be a supply flight months away. Spares and logistics decide availability.")
    return done(g + s, y)


@dia("c9-qc", 9, 2, 1, "Diagram: The twelve quality characteristics",
     "The handbook's current list of quality characteristics, twelve entries in a grid: affordability; agility; human systems integration; "
     "interoperability; logistics; manufacturability and producibility; reliability, availability and maintainability; resilience; "
     "sustainability; system safety; system security; and loss driven systems engineering. Each is a property of the whole system that has "
     "to be designed in, with somebody downstream who pays if it isn't. A note says they trade against each other, so they're balanced as a "
     "set against the stakeholders' priorities, not won one corner at a time.",
     "SEH5E quality characteristics list (12 entries as named); designed in; traded as a set.",
     "SEH5E Part 3 quality characteristics and approaches (chapter list as summarized in lesson ch9 S2[1]); ASEP LO 'design for quality characteristics'.")
def c9_qc():
    g, y = title("The twelve quality characteristics")
    y += 16
    q = ["Affordability", "Agility", "Human systems integration", "Interoperability", "Logistics", "Manufacturability and producibility",
         "Reliability, availability, maintainability", "Resilience", "Sustainability", "System safety", "System security", "Loss driven systems engineering"]
    cols = [TEAL, BLU, PUR, CU]
    s, y = grid(y, [(t, None, cols[i % 4]) for i, t in enumerate(q)], 2, hsize=20, gap=10)
    g += s
    s, y = note(y + 16, "Each one designed in, with somebody downstream who pays if it isn't.")
    g += s
    s, y = note(y + 12, "They trade against each other. Balance them as a set.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c9-twofault", 9, 3, 1, "Diagram: Two fault tolerance",
     "A catastrophic hazard with three controls standing between a cause and the catastrophe. Two fault tolerance means no combination of "
     "two failures or operator errors can lead to it, so it takes three controls. Each control counts only if it can stop the hazard by "
     "itself, shares no cause with the others, and is verified on its own. With two controls failed, the third still holds. Below, the trap: "
     "three parts that all depend on one shared part are one control, not three. A note says some hazards, like a pressure shell bursting, "
     "can't be handled by counting failures and are controlled by design for minimum risk, with large structural margins and proof testing.",
     "Two fault tolerance: no two failures/operator errors cause catastrophe, so three independent, separately verified controls; shared dependency collapses controls to one; design for minimum risk for structures and pressure vessels.",
     "NASA crewed spaceflight safety practice (e.g., NPR 8705.2 / SSP 50021 style failure tolerance) as summarized in lesson ch9 S3[1]; SEH5E Part 3 system safety.")
def c9_twofault():
    g, y = title("Two fault tolerance")
    y += 20
    g += chip(30, y + 60, 120, 70, INK2, "Cause", size=21)
    g += chip(480, y + 60, 130, 70, RED, "Catastrophe", size=17)
    g += T(320, y + 16, "Three independent controls", 21, "middle", INK)
    for i, ok in enumerate((False, False, True)):
        x = 180 + i * 100
        c = GRND if ok else INK2
        g += f'<rect x="{x}" y="{y + 36}" width="80" height="118" rx="10" fill="{c if ok else "#ffffff"}" stroke="{c}" stroke-width="3"/>'
        if not ok:
            g += line(x + 16, y + 52, x + 64, y + 138, RED, 4) + line(x + 64, y + 52, x + 16, y + 138, RED, 4)
        else:
            g += T(x + 40, y + 104, str(i + 1), 34, "middle", "#ffffff")
        if not ok:
            g += f'<circle cx="{x + 40}" cy="{y + 95}" r="20" fill="#ffffff"/>' + T(x + 40, y + 106, str(i + 1), 30, "middle", c)
    g += line(150, y + 95, 180, y + 95, INK2, 4) + line(460, y + 95, 480, y + 95, INK2, 4)
    g += T(320, y + 190, "Two failed, the third still holds", 21, "middle", GRND)
    y += 214
    s, h = block(30, y - 0, 580, "A control counts only if it", ["Can stop the hazard by itself", "Shares no cause with the others", "Is verified on its own"], GRND, size=20)
    g += s
    y += h + 16
    g += rect(30, y, 580, 150, TINT[RED], RED, 2.5) + T(48, y + 32, "The trap", 22, "start", RED)
    for i in range(3):
        g += chip(60 + i * 90, y + 52, 76, 40, INK2, f"Part {i + 1}", size=18) + line(98 + i * 90, y + 92, 300, y + 112, INK2, 3)
    g += chip(250, y + 106, 110, 36, RED, "Shared", size=18)
    g += T(390, y + 82, ["Three parts behind", "one shared part", "= one control"], 20, "start", RED, 700, 25)
    y += 166
    s, y = note(y, "A pressure shell bursting: design for minimum risk, large margins, proof testing.")
    return done(g + s, y)


@dia("c9-precedence", 9, 3, 2, "Diagram: The order of safety controls",
     "Safety engineering prefers some controls over others, in a set order, drawn as four steps from most preferred to least. First, design "
     "the hazard out. If you can't, add safety devices that act on it automatically. Then add warnings that tell people it's there. Last come "
     "procedures and training, which lean on people getting it right every time.",
     "Safety order of precedence: eliminate by design, safety devices, warnings, procedures and training.",
     "System safety order of precedence (MIL-STD-882 style) as in SEH5E Part 3 system safety; lesson ch9 S3[2].")
def c9_precedence():
    g, y = title("The order of safety controls")
    y += 18
    steps = [("1. Design the hazard out", "Best: it can't happen", GRND, 580), ("2. Safety devices", "Act on it automatically", TEAL, 520),
             ("3. Warnings", "Tell people it's there", GOLD, 460), ("4. Procedures and training", "Lean on people getting it right every time", RED, 400)]
    for nm, sub, c, w in steps:
        x = 30 + (580 - w) / 2
        g += rect(x, y, w, 92, c, c, 0, 12) + T(320, y + 38, nm, 23, "middle", "#ffffff") + T(320, y + 70, sub, 20, "middle", "#ffffff", 400)
        y += 104
    g += T(30, y + 20, "Most preferred at the top", 21, "start", GRND) + T(610, y + 20, "Least at the bottom", 21, "end", RED)
    return done(g, y + 28)


@dia("c9-fmeafta", 9, 3, 2, "Diagram: FMEA up, fault tree down",
     "Two analyses side by side. A failure modes and effects analysis starts at the bottom and works up: for each part, how can it fail, "
     "what does that failure do to the system, and how bad is it; add a rating of how critical each effect is and it's an FMECA. A fault "
     "tree analysis starts at the top and works down: take the event you can't accept, like crew exposed to smoke, and work down through "
     "every combination of failures that could cause it, joined by and and or gates. The example tree: crew exposed to smoke needs a fire "
     "with smoke and a failure to get away, where the failure to get away is the alarm not waking the crew or the escape path blocked. "
     "Programs use both. The tree's events are examples.",
     "FMEA bottom up (part, failure mode, effect, severity; plus criticality = FMECA); FTA top down from undesired event through AND/OR combinations; programs use both. Example tree illustrative.",
     "SEH5E Part 3 system safety and reliability analysis methods (FMEA/FMECA, FTA); lesson ch9 S3[2].")
def c9_fmeafta():
    g, y = title("FMEA up, fault tree down")
    y += 16
    g += T(30, y + 20, "FMEA: from the parts up", 22, "start", TEAL)
    y += 34
    for i, (t, c) in enumerate((("A part", INK2), ("How can it fail?", TEAL), ("What does it do to the system?", TEAL), ("How bad is it?", TEAL))):
        g += chip(30, y + (3 - i) * 58, 580, 46, c, t, size=20)
        if i < 3:
            g += head(320, y + (3 - i) * 58 - 2, 320, y + (3 - i) * 58 - 14, TEAL, 12)
    y += 4 * 58
    g += T(30, y + 14, "Add a criticality rating: FMECA.", 20, "start", TEAL, 400, italic=True)
    y += 40
    g += T(30, y + 20, "Fault tree: from the loss down", 22, "start", CU)
    y += 34
    g += chip(170, y, 300, 50, RED, "Crew exposed to smoke", size=21)
    g += line(320, y + 50, 320, y + 64, INK2, 3) + chip(285, y + 64, 70, 32, DK, "and", size=18)
    g += line(320, y + 96, 320, y + 110, INK2, 3) + line(160, y + 110, 470, y + 110, INK2, 3)
    g += line(160, y + 110, 160, y + 124, INK2, 3) + line(470, y + 110, 470, y + 124, INK2, 3)
    g += chip(40, y + 124, 240, 50, CU, "Fire with smoke", size=20)
    g += chip(350, y + 124, 240, 50, CU, "Can't get away", size=20)
    g += line(470, y + 174, 470, y + 188, INK2, 3) + chip(440, y + 188, 60, 32, DK, "or", size=18)
    g += line(470, y + 220, 470, y + 232, INK2, 3) + line(390, y + 232, 550, y + 232, INK2, 3)
    g += line(390, y + 232, 390, y + 244, INK2, 3) + line(550, y + 232, 550, y + 244, INK2, 3)
    g += chip(312, y + 244, 156, 62, BLU, ["Alarm doesn't", "wake the crew"], size=18) + chip(476, y + 244, 140, 62, BLU, ["Escape path", "blocked"], size=18)
    y += 318
    g += T(30, y + 6, "Example events.", 20, "start", INK2, 400, italic=True)
    y += 20
    s, y = note(y, "One works up from the parts, one works down from the loss. Programs use both.")
    return done(g + s, y)


@dia("c9-tailor", 9, 4, 2, "Diagram: How much to tailor",
     "A scale from light to heavy tailoring decisions. What sets how much to tailor: mostly the program's own risk and complexity, along "
     "with its size, how new the work is, and what the customer and the regulators require. A small, low risk project can merge reviews and "
     "lighten its documents. A crewed module can't drop anything that protects people, or anything the law or the contract requires, however "
     "much time it would save. A note says tailoring fits the processes to the type, domain and size on purpose, with the reasons written down "
     "and agreed by whoever imposed the requirement; it changes how the work gets done, not what protects people.",
     "Tailoring driven mainly by risk and complexity, plus size, novelty, customer/regulatory requirements; small low risk can merge reviews and lighten documents; never drop protections or legal/contract requirements; reasons documented and agreed by the requirement's owner.",
     "SEH5E Part 4 tailoring (ISO/IEC/IEEE 15288 Annex A tailoring process); ASEP LO 'Define how SE is applied'; lesson ch9 S4[1] and S4[2].")
def c9_tailor():
    g, y = title("How much to tailor")
    y += 16
    s, h = block(30, y, 580, "What sets it", ["Mostly the program's risk and complexity", "Its size, and how new the work is", "What the customer and the regulators require"], DK, size=20)
    g += s
    y += h + 20
    s, y = grid(y, [("Small, low risk project", "Can merge reviews and lighten its documents", GRND),
                    ("Crewed module", "Can't drop anything that protects people, or that the law or the contract requires", RED)], 2, size=20)
    g += s
    s, y = note(y + 16, "Write the reasons down, agreed by whoever imposed the requirement.")
    g += s
    s, y = note(y + 12, "Tailoring changes how the work gets done. It doesn't remove what protects people.", fill=TINT[RED], color=RED)
    return done(g + s, y)


# ================================================================ Chapter 10
@dia("c10-implement", 10, 0, 5, "Diagram: Implementation by kind of element",
     "Three columns for three kinds of element. Software: write the code to the design and the coding standards, then unit test it. A bought "
     "item: acquire it to its specification and check it when it arrives. A made part: build it to the drawing, and the first one off a new "
     "process often gets a first article inspection, a check of every characteristic on the drawing, to prove the process before more get "
     "built. Across the bottom, for every kind: the as-built record, what it was built from, how, by whom, and how it tested, travels with "
     "the part, and a drawing that can't be built as written goes back to design as a question instead of being decided alone.",
     "Implementation by element type: software (code to design and standards, unit test), bought (acquire to spec, receiving check), made (first article inspection); as-built record; questions back to design.",
     "15288:2023 implementation process; SEH5E Part 2; lesson ch10 S0[3] to S0[5].")
def c10_implement():
    g, y = title("Implementation by kind of element")
    y += 16
    s, y = grid(y, [("Software", "Code to the design and the coding standards, then unit test it.", BLU),
                    ("Bought", "Acquire it to its specification. Check it when it arrives.", PUR),
                    ("Made", "Build to the drawing. First one off a new process: a first article inspection.", CU)], 3, size=20, hsize=22)
    g += s
    y += 18
    s, h = block(30, y, 580, "First article inspection", "A check of every characteristic on the drawing, to prove the process can make the part before more get built", CU, size=20)
    g += s
    y += h + 16
    s, y = note(y, "The as-built record travels with the part: built from what, how, by whom, how it tested.")
    g += s
    s, y = note(y + 12, "Can't build it as written? The question goes back to design.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c10-incremental", 10, 1, 1, "Diagram: Big bang or one at a time",
     "Two ways to integrate. Big bang: every element brought together at once; it saves set-up, but it hides faults, because when something "
     "goes wrong it could be anywhere. Incremental build-up: one element or group added at a time, with a check at each step, so a new fault "
     "usually lives in the last thing added. Elements that aren't ready yet are stood in for by simulators, stubs or mass models, which are "
     "enabling systems too.",
     "Big bang integration saves set-up, hides faults; incremental adds one at a time with checks so faults localize to last addition; stand-ins (simulators, stubs, mass models) are enabling systems.",
     "SEH5E Part 2 integration (integration strategy); lesson ch10 S1[1].")
def c10_incremental():
    g, y = title("Big bang or one at a time")
    y += 16
    g += rect(30, y, 580, 180, "#ffffff", EDGE, 2.5) + T(48, y + 34, "Big bang: all at once", 22, "start", RED)
    for i in range(5):
        g += chip(50 + i * 80, y + 62, 64, 44, INK2, chr(65 + i), size=20) + arrow(82 + i * 80, y + 108, 300 + (i - 2) * 30, y + 138, RED, 3, 10)
    g += f'<circle cx="490" cy="{y + 100}" r="30" fill="{RED}"/>' + T(490, y + 110, "?", 30, "middle", "#ffffff")
    g += T(320, y + 166, "Saves set-up. Hides faults: it could be anywhere.", 20, "middle", RED, 400)
    y += 196
    g += rect(30, y, 580, 200, "#ffffff", EDGE, 2.5) + T(48, y + 34, "Incremental: one at a time", 22, "start", GRND)
    for i in range(4):
        x = 50 + i * 140
        g += chip(x, y + 60, 90, 50, GRND, "A+B" if i == 0 else f"+{chr(66 + i)}", size=20)
        g += f'<circle cx="{x + 108}" cy="{y + 85}" r="13" fill="{TEAL}"/>' + T(x + 108, y + 92, "✓" if False else "ok", 14, "middle", "#ffffff")
    g += T(320, y + 150, "Check at each step.", 20, "middle", GRND, 400)
    g += T(320, y + 178, "A new fault usually lives in the last thing added.", 20, "middle", GRND, 700)
    y += 216
    s, y = note(y, "Not ready yet? A simulator, stub or mass model stands in. Those are enabling systems too.")
    return done(g + s, y)


@dia("c10-anomaly", 10, 1, 3, "Diagram: The anomaly path",
     "Six steps for an anomaly, top to bottom. Make the system safe. Record what happened, when, in what configuration, and what was running. "
     "Keep the configuration as it is until the cause is understood. Find the root cause, not just the part that failed. Fix it, verify the "
     "fix, and rerun what the fix could affect. Close the report with the evidence attached. A note says an anomaly closed without a known "
     "cause stays open as a risk, because whatever caused it is still in there.",
     "Anomaly path: safe, record, preserve configuration, root cause, fix/verify/regression, close with evidence; unexplained closure leaves a risk.",
     "SEH5E Part 2 integration (anomaly handling); lesson ch10 S1[2] and S1[3].")
def c10_anomaly():
    g, y = title("The anomaly path")
    y += 16
    steps = [("1. Make it safe", None, RED), ("2. Record it", "What happened, when, in what configuration, what was running", GOLD),
             ("3. Keep the configuration as it is", "Until the cause is understood", PUR), ("4. Find the root cause", "Not just the part that failed", BLU),
             ("5. Fix it, verify the fix, rerun", "Everything the fix could affect", TEAL), ("6. Close it, with the evidence", None, GRND)]
    s, y = flow(y, steps, gap=28, size=20)
    g += s
    s, y = note(y + 18, "Closed without a known cause? It stays open as a risk. Whatever caused it is still in there.", fill=TINT[RED], color=RED)
    return done(g + s, y)


def _tree(x, y, w, color, top_label, stand=False):
    s = chip(x + w / 2 - 50, y, 100, 40, color, top_label, size=18)
    for i in range(2):
        cx = x + w / 4 + i * w / 2
        s += line(x + w / 2, y + 40, cx, y + 70, color, 3) + chip(cx - 40, y + 70, 80, 36, color, "", size=16)
        for j in range(2):
            lx = cx - 26 + j * 52
            s += line(cx, y + 106, lx, y + 130, color, 3)
            s += (rect(lx - 22, y + 130, 44, 30, "#ffffff", color, 3, 8, "6 4") if stand else chip(lx - 22, y + 130, 44, 30, color, "", size=14))
    return s


@dia("c10-directions", 10, 1, 5, "Diagram: Bottom up, top down, or both",
     "Three small trees. Bottom up starts with the lowest level parts and joins them into larger and larger assemblies, with an arrow pointing "
     "up. Top down starts with the main structure and the control functions, with stand-ins for what's below, and fills in, with an arrow "
     "pointing down and dashed boxes for the stand-ins. Meet in the middle mixes the two, with arrows from both ends. A note says before two "
     "elements are mated for the first time, each side's pins and signals get checked, so a wiring error burns a test plug instead of a flight "
     "box, and after any fix the checks it could affect are run again.",
     "Incremental integration directions: bottom up, top down (with stand-ins), mixed; pre-mate checks; regression after fixes.",
     "SEH5E Part 2 integration strategies; lesson ch10 S1[5].")
def c10_directions():
    g, y = title("Bottom up, top down, or both")
    y += 20
    labels = [("Bottom up", GRND), ("Top down", BLU), ("Meet in the middle", PUR)]
    for i, (nm, c) in enumerate(labels):
        x = 30 + i * 200
        g += T(x + 90, y + 10, nm, 20, "middle", c)
        g += _tree(x, y + 30, 180, c, "Whole", stand=(nm == "Top down"))
        if nm == "Bottom up":
            g += arrow(x + 172, y + 190, x + 172, y + 40, c, 4, 14)
        elif nm == "Top down":
            g += arrow(x + 172, y + 40, x + 172, y + 190, c, 4, 14)
        else:
            g += arrow(x + 172, y + 40, x + 172, y + 104, c, 4, 14) + arrow(x + 172, y + 190, x + 172, y + 126, c, 4, 14)
    g += T(30 + 200 + 90, y + 216, "dashed: stand-ins", 18, "middle", BLU, 400)
    y += 236
    s, y = grid(y, [("Bottom up", "Lowest parts first, joined into bigger assemblies", GRND), ("Top down", "Main structure and control first, stand-ins below", BLU),
                    ("Meet in the middle", "Many programs mix the two", PUR)], 3, size=19, hsize=20, gap=10)
    g += s
    s, y = note(y + 16, "Before a first mate, check each side's pins and signals. A wiring error should burn a test plug, not a flight box.")
    g += s
    s, y = note(y + 12, "After any fix, rerun the checks it could affect.", fill=TINT[TEAL], color=TEAL)
    return done(g + s, y)


@dia("c10-audits", 10, 3, 2, "Diagram: Two audits, and as built",
     "Two audits side by side. A functional configuration audit confirms an item performs as its requirements say, by comparing test results "
     "with the requirements. A physical configuration audit confirms the item as built matches its design documents, by looking at the "
     "hardware. Below, as designed is what the drawings say, and as built is what's really there, serial numbers included; status accounting "
     "keeps the two lined up. A note says any step done differently from the procedure gets a redline on the working copy, signed when it "
     "happens, and troubleshooting swaps and temporary parts each have to come back into the record.",
     "FCA: performance vs requirements (test results); PCA: as built vs design documents (inspect hardware); as designed vs as built; status accounting; redlines signed at the time.",
     "SEH5E Part 2 configuration management (FCA/PCA, status accounting); lesson ch10 S3[1] and S3[2].")
def c10_audits():
    g, y = title("Two audits, and as built")
    y += 16
    s, y = grid(y, [("Functional configuration audit", "Does it perform as its requirements say? Test results against requirements.", TEAL),
                    ("Physical configuration audit", "Does the item as built match its design documents? Look at the hardware.", CU)], 2, size=20)
    g += s
    y += 24
    g += chip(30, y, 250, 70, BLU, ["As designed:", "what the drawings say"], size=20)
    g += chip(360, y, 250, 70, PUR, ["As built: what's", "really there"], size=20)
    g += arrow(286, y + 35, 354, y + 35, INK2, 4) + arrow(354, y + 35, 286, y + 35, INK2, 4)
    g += T(320, y + 100, "Status accounting keeps them lined up, serial numbers included.", 20, "middle", INK, 700)
    y += 124
    s, y = note(y, "A step done differently gets a redline, signed when it happens. Every swap comes back into the record.")
    return done(g + s, y)


@dia("c10-knowledge", 10, 3, 6, "Diagram: Making a lesson count",
     "A loop of four steps for lessons learned: capture the lesson while it's fresh; decide what it should change; change the standard or the "
     "checklist; check later that the change held. Beside it, two kinds of knowledge. Explicit knowledge is written, drawn or modeled, and "
     "easy to share. Tacit knowledge is what an experienced engineer knows without having written it down, like where a weld usually cracks "
     "or which supplier says yes too fast; it moves through people, by mentoring, walk throughs, communities of practice and recorded "
     "explanations. A note says a lesson that changes nothing hasn't been learned.",
     "Knowledge management: explicit vs tacit; tacit moves through people; lessons learned loop capture, decide, change standard, verify.",
     "15288:2023 knowledge management process; SEH5E Part 2; lesson ch10 S3[3], S3[5], S3[6].")
def c10_knowledge():
    g, y = title("Making a lesson count")
    y += 16
    pos = [(30, y, "1. Capture it", "While it's fresh", TEAL), (340, y, "2. Decide", "What should it change?", BLU),
           (340, y + 170, "3. Change it", "The standard or the checklist", CU), (30, y + 170, "4. Check it held", "Later", GRND)]
    for x, yy, a, b, c in pos:
        g += block(x, yy, 270, a, b, c, h=120, size=20)[0]
    g += arrow(304, y + 60, 336, y + 60, INK2, 4) + arrow(475, y + 124, 475, y + 166, INK2, 4)
    g += arrow(336, y + 230, 304, y + 230, INK2, 4) + arrow(165, y + 166, 165, y + 124, INK2, 4)
    y += 310
    s, y = grid(y, [("Explicit", "Written, drawn or modeled. Easy to share.", TEAL),
                    ("Tacit", "Where a weld usually cracks. Moves through people: mentoring, walk throughs, communities of practice.", CU)], 2, size=20)
    g += s
    s, y = note(y + 16, "A lesson that changes nothing hasn't been learned.")
    return done(g + s, y)


# ================================================================ Chapter 11
@dia("c11-vv", 11, 0, 2, "Diagram: Built right, or the right system",
     "Verification and validation compared. Verification asks whether the system was built right: objective evidence that an element or the "
     "system meets its specified requirements, at every level, each element against its own requirements and the whole system against the "
     "system requirements. Validation asks whether it's the right system: objective evidence that the system, in use, meets the stakeholders' "
     "needs, in the environment it was meant for; the strongest evidence comes from real users in realistic conditions, and needs, concepts "
     "and models can be validated along the way. A note says a system can pass every verification and still fail validation, and when it "
     "does, something between the need and the evidence lost the need.",
     "Verification = built right, against specified requirements, at every level; validation = right system, stakeholder needs in intended use and environment, real users; can pass verification and fail validation.",
     "15288:2023 verification and validation definitions; SEH5E Part 2; lesson ch11 S0[2].")
def c11_vv():
    g, y = title("Built right, or the right system")
    y += 16
    s, y = grid(y, [("Verification", ["Built it right?", "Against the specified requirements", "At every level: element, subsystem, system", "Objective evidence"], TEAL),
                    ("Validation", ["The right system?", "Meets the stakeholders' needs, in use", "In the environment it was meant for", "Best evidence: real users, real conditions"], CU)], 2, size=20)
    g += s
    s, y = note(y + 16, "Validation isn't saved for the end: needs, concepts and models get checked along the way.", fill=TINT[CU], color=CU)
    g += s
    s, y = note(y + 12, "Pass every verification, fail validation? Something between the need and the evidence lost the need.")
    return done(g + s, y)


@dia("c11-matrix", 11, 1, 1, "Diagram: The verification matrix",
     "A sample verification matrix with four HEARTH rows. For each requirement it records the method, the level, the event that verifies it, "
     "and the status. SR-041, sleep station noise: test, at the system level, in a sleep mode noise survey, open. A crew member opens the "
     "hatch without tools: demonstration, system level, in a crew walkthrough, open. Fifteen years of micrometeoroids: analysis, at the "
     "pressure shell, in an impact analysis, closed. The label and part number on a unit: inspection, at the element, at receiving "
     "inspection, closed. The full matrix also records the success criteria and the evidence. A requirement closes only when its evidence has "
     "been reviewed against its criteria and accepted. A failed test isn't simply rerun until it passes: find the cause, fix it, and retest on "
     "the fixed article. Rows other than SR-041 are examples.",
     "Verification matrix fields: requirement, method, level, event, success criteria, evidence, status; closure = evidence reviewed against criteria and accepted.",
     "SEH5E Part 2 verification (verification matrix, closure); lesson ch11 S1[1]; method examples from lesson ch3 S2[0]. Example rows illustrative except SR-041.")
def c11_matrix():
    g, y = title("The verification matrix")
    y += 16
    rows = [["SR-041 sleep noise", "Test", "System", "Sleep mode noise survey", "Open"],
            ["Hatch opens without tools", "Demo", "System", "Crew walkthrough", "Open"],
            ["Fifteen years of micrometeoroids", "Analysis", "Shell", "Impact analysis", "Closed"],
            ["Label and part number", "Inspect", "Element", "Receiving inspection", "Closed"]]
    s, y = table(y, [170, 100, 90, 140, 80], ["Requirement", "Method", "Level", "Event", "Status"], rows, size=19)
    g += s
    g += T(30, y + 26, "Also recorded: the success criteria and the evidence.", 20, "start", INK, 700)
    g += T(30, y + 54, "Rows other than SR-041 are examples.", 19, "start", INK2, 400, italic=True)
    y += 72
    s, y = note(y, "A requirement closes when its evidence is reviewed against its criteria and accepted.")
    g += s
    s, y = note(y + 12, "A failed test isn't simply rerun until it passes. Find the cause, fix it, retest on the fixed article.", fill=TINT[RED], color=RED)
    return done(g + s, y)


@dia("c11-level", 11, 1, 4, "Diagram: Where to verify",
     "Three levels stacked: element, subsystem and system. The rule of thumb: verify each requirement at the lowest level where the evidence "
     "is still valid, because that's where it's cheapest and where a failure is easiest to fix. An arrow down says push it low. Some things only "
     "exist at the top, like egress time or system level noise, so they're verified at the system level. One test event can close many "
     "requirements at once, and for parts made in quantity, sampling can stand in for checking every unit, with the sample size and pass rule "
     "set by statistics first.",
     "Verify at lowest level where evidence is valid (cheapest, easiest fix); emergent properties like egress time verified at system level; one event can close many requirements; sampling with predefined statistics.",
     "SEH5E Part 2 verification strategy; lesson ch11 S1[4].")
def c11_level():
    g, y = title("Where to verify")
    y += 18
    lv = [("System", "Only here: egress time, system level noise", CU, 360), ("Subsystem", "The air loop, the hatch assembly", BLU, 470),
          ("Element", "A fan, a seal, a controller card", TEAL, 580)]
    for nm, sub, c, w in lv:
        x = 30 + (580 - w) / 2
        sl = wrapw(sub, w - 30, 19)
        hh = 70 + 24 * len(sl)
        g += rect(x, y, w, hh, c, c, 0, 12) + T(320, y + 38, nm, 23, "middle", "#ffffff") + T(320, y + 68, sl, 19, "middle", "#ffffff", 400, 24)
        y += hh + 12
    g += T(30, y + 10, "Lowest level where the evidence is still valid:", 21, "start", INK)
    g += T(30, y + 38, "cheapest, and a failure is easiest to fix there.", 21, "start", INK, 400)
    y += 60
    s, y = grid(y, [("One event, many requirements", "The matrix keeps a big campaign from losing one", PUR),
                    ("Sampling", "For parts made in quantity, with sample size and pass rule set first", GOLD)], 2, size=20)
    return done(g + s, y)


@dia("c11-pressure", 11, 2, 1, "Diagram: Proof, then leak",
     "A ladder of pressures for a pressure vessel. At the bottom, working pressure. Above it, the maximum design pressure. Above that, the "
     "proof test pressure. The proof test goes above the maximum design pressure to show the structure holds with margin and to screen out "
     "workmanship flaws. Then a leak test at working pressure, because loading past working pressure can open a leak path. The spacing is "
     "drawn to show order, not real values.",
     "Proof test above MDP (structural margin, workmanship screen), then leak test at working pressure because proof loading can open a leak path.",
     "Pressure vessel verification practice (e.g., NASA-STD-5009 / ANSI/AIAA S-080 style proof then leak) as summarized in lesson ch11 S2[1]; ordering only, no factors claimed.")
def c11_pressure():
    g, y = title("Proof, then leak")
    y += 20
    x0, yb = 60, y + 330
    g += line(x0, y, x0, yb, INK2, 4) + head(x0, y + 30, x0, y - 4, INK2, 16)
    g += f'<g transform="translate(36 {(y + yb) / 2:.0f}) rotate(-90)">' + T(0, 0, "Pressure", 21, "middle", INK2, 400) + '</g>'
    levels = [("Proof test", y + 50, RED, "1. Above the maximum design pressure: holds with margin, screens workmanship"),
              ("Maximum design pressure", y + 150, GOLD, None),
              ("Working pressure", y + 270, GRND, "2. Then the leak test, here")]
    for nm, yy, c, sub in levels:
        g += line(x0, yy, 610, yy, c, 4, None if sub else "10 7") + T(80, yy - 12, nm, 22, "start", c)
        if sub:
            g += T(80, yy + 28, wrapw(sub, 520, 19), 19, "start", INK2, 400, 24)
    y = yb + 20
    s, y = note(y, "Loading past working pressure can open a leak path. So the leak test comes after the proof test.")
    g += s
    g += T(30, y + 30, "Spacing shows the order, not real values.", 19, "start", INK2, 400, italic=True)
    return done(g, y + 40)


@dia("c11-qual", 11, 2, 2, "Diagram: Qualification, acceptance, protoflight",
     "A chart of test level against duration. A line marks the worst the hardware should ever see. Acceptance testing sits at the worst "
     "expected, long enough to catch bad workmanship without wearing the unit out; a flight unit that passes is ready to fly. Qualification "
     "sits above the worst expected by a set margin, and runs longer; it proves the design, and the qualification unit usually doesn't fly. "
     "Protoflight puts a flight unit through qualification levels for acceptance durations, when there's no separate qualification unit. A "
     "note says environmental tests run in a planned order with a functional test before and after each one, so damage shows up right where "
     "it happened.",
     "Acceptance = max expected level, acceptance duration, workmanship screen, flight unit flies; qualification = above max expected by margin, longer, unit usually doesn't fly; protoflight = qual levels at acceptance durations; functional test before and after each environmental test.",
     "Environmental test practice (e.g., SMC-S-016 / GSFC-STD-7000 concepts) as summarized in lesson ch11 S2[1] and S2[2]. No specific margins claimed.")
def c11_qual():
    g, y = title("Qualification, acceptance, protoflight")
    y += 20
    x0, x1, yt, yb = 80, 600, y + 10, y + 300
    g += axes(x0, yt, x1, yb)
    g += f'<g transform="translate(50 {(yt + yb) / 2:.0f}) rotate(-90)">' + T(0, 0, "Test level", 21, "middle", INK2, 400) + '</g>'
    g += T((x0 + x1) / 2, yb + 30, "Duration", 21, "middle", INK2, 400)
    ymax = yt + 130
    g += line(x0, ymax, x1, ymax, INK, 3, "8 6") + T(x1 - 4, ymax + 26, "Worst expected", 20, "end", INK)
    g += f'<rect x="{x0 + 4}" y="{ymax}" width="220" height="{yb - ymax}" fill="{GRND}" opacity=".75"/>' + T(x0 + 114, yb - 20, "Acceptance", 21, "middle", "#ffffff")
    g += f'<rect x="{x0 + 4}" y="{ymax - 70}" width="440" height="70" fill="{CU}" opacity=".8"/>' + T(x0 + 330, ymax - 26, "Qualification", 21, "middle", "#ffffff")
    g += f'<rect x="{x0 + 4}" y="{ymax - 70}" width="220" height="70" fill="none" stroke="{PUR}" stroke-width="5" stroke-dasharray="10 6"/>'
    g += T(x0 + 114, ymax - 82, "Protoflight", 21, "middle", PUR)
    g += T(x0 + 460, ymax - 40, "margin", 19, "start", CU, 400)
    y = yb + 50
    s, y = grid(y, [("Acceptance", "Worst expected, long enough to catch workmanship. Passes, then flies.", GRND),
                    ("Qualification", "Above worst expected by a margin, longer. Proves the design; usually doesn't fly.", CU),
                    ("Protoflight", "A flight unit at qualification levels, for acceptance durations.", PUR)], 1, size=20, gap=10)
    g += s
    s, y = note(y + 16, "A functional test before and after each environmental test, so damage shows where it happened.")
    return done(g + s, y)


@dia("c11-trr", 11, 3, 1, "Diagram: The test readiness review",
     "A checklist for a test readiness review, which comes before a formal test. The test article's configuration is known and controlled. "
     "Procedures are approved. Facilities and instruments are ready and calibrated. People are trained. Hazards to people and hardware are "
     "controlled. Success criteria are agreed. Every open item has been dispositioned, which ones stop the test and which can proceed as "
     "actions. Below, three outcomes, decided on stated criteria: proceed, proceed with actions, or hold.",
     "TRR criteria (configuration, procedures, facilities/calibration, training, hazards, success criteria, open items dispositioned); outcomes proceed, proceed with actions, hold.",
     "SEH5E Part 2 technical reviews / verification (TRR); lesson ch11 S3[1].")
def c11_trr():
    g, y = title("The test readiness review")
    y += 16
    items = ["Test article's configuration known and controlled", "Procedures approved", "Facilities and instruments ready and calibrated",
             "People trained", "Hazards to people and hardware controlled", "Success criteria agreed", "Every open item dispositioned: stops the test, or proceeds as an action"]
    for it in items:
        ls = wrapw(it, 500, 20)
        h = 22 + 25 * len(ls)
        g += rect(30, y, 580, h, "#ffffff", EDGE, 2)
        g += f'<rect x="46" y="{y + h / 2 - 12}" width="24" height="24" rx="5" fill="{GRND}"/>' + f'<path d="M51 {y + h / 2}l5 6l10 -12" fill="none" stroke="#ffffff" stroke-width="3.5"/>'
        g += T(86, y + 30, ls, 20, "start", INK, 400, 25)
        y += h + 8
    y += 12
    for i, (t, c) in enumerate((("Proceed", GRND), ("Proceed with actions", GOLD), ("Hold", RED))):
        g += chip(30 + i * 196, y, 186, 60, c, t, size=20)
    y += 78
    s, y = note(y, "A decision, made on stated criteria.")
    return done(g + s, y)


@dia("c11-mrb", 11, 3, 4, "Diagram: The material review",
     "A part that doesn't match its drawing goes to a material review, where engineering and quality decide together. Four outcomes: use it "
     "as is; repair it; rework it to the drawing; or scrap it. Using it as is or repairing it changes what the design allowed, so engineering "
     "signs, and on the customer's items the customer often signs too. Rework brings it back to the drawing, and scrap removes it.",
     "Material review: engineering and quality; dispositions use as is, repair, rework, scrap; use as is and repair need engineering (often customer) approval.",
     "SEH5E Part 2 quality assurance / nonconformance handling (MRB practice); lesson ch11 S3[4].")
def c11_mrb():
    g, y = title("The material review")
    y += 16
    g += chip(170, y, 300, 56, RED, "Part doesn't match its drawing", size=20)
    g += arrow(320, y + 60, 320, y + 96, INK2)
    y += 100
    g += chip(140, y, 360, 60, DK, "Material review: engineering and quality", size=20)
    y += 60
    for x in (105, 250, 395, 540):
        g += arrow(320, y + 4, x, y + 44, INK2, 3, 12)
    y += 50
    s, y = grid(y, [("Use as is", "Changes what the design allowed", GOLD), ("Repair", "Changes what the design allowed", GOLD),
                    ("Rework", "Back to the drawing", GRND), ("Scrap", "Out", RED)], 2, size=20)
    g += s
    s, y = note(y + 16, "Use as is or repair: engineering signs, and on the customer's items the customer often signs too.")
    return done(g + s, y)


# ================================================================ Chapter 12
@dia("c12-transition", 12, 0, 2, "Diagram: Transition, start to handover",
     "Transition from planning to handover, top to bottom. Plan it early, with whoever receives it. A readiness review before it ships asks "
     "whether the system and everything going with it are ready to move, against criteria agreed with the receiver. Pack, handle, store and "
     "move it, with the enabling systems for each. Install it and check it out in place, to confirm it survived the trip and works where it "
     "now lives. Train the operators and maintainers, and hand over the records, spares and data. Done when the receiving organization accepts "
     "it for use, not when the truck leaves.",
     "Transition: plan early with receiver; readiness review before shipping; packaging/handling/storage/transport enabling systems; install and checkout in place; training and records; done at receiver acceptance.",
     "15288:2023 transition process; SEH5E Part 2; ASEP LO 'transition'; lesson ch12 S0[2] and S0[4].")
def c12_transition():
    g, y = title("Transition, start to handover")
    y += 16
    s, y = flow(y, [("Plan it early", "With whoever receives it", TEAL), ("Readiness review", "Ready to move? Against criteria agreed with the receiver", BLU),
                    ("Pack, handle, store, move", "With the enabling systems for each", PUR), ("Install and check out in place", "Survived the trip, works where it now lives", CU),
                    ("Train and hand over", "Operators, maintainers, records, spares, data", GOLD)], gap=28, size=20)
    g += s
    s, y = note(y + 18, "Done when the receiver accepts it for use, not when the truck leaves.", fill=TINT[GRN], color=GRND)
    return done(g + s, y)


@dia("c12-cutover", 12, 0, 4, "Diagram: Three ways to cut over",
     "Three timelines for replacing an old system that still works. Parallel run: old and new run side by side for a while and their results "
     "are compared, with the old one kept as a fallback. Phased switch: one site or one function moves at a time. Single switch: everything "
     "moves overnight, which needs a tested way back if the new system fails.",
     "Cutover options: parallel run (compare, old as fallback), phased (site or function at a time), single switch (needs tested rollback).",
     "SEH5E Part 2 transition (cutover strategies); lesson ch12 S0[4].")
def c12_cutover():
    g, y = title("Three ways to cut over")
    y += 20
    def bar(x, yy, w, c, t):
        return f'<rect x="{x}" y="{yy}" width="{w}" height="34" rx="6" fill="{c}"/>' + (T(x + w / 2, yy + 24, t, 18, "middle", "#ffffff") if t else '')
    rows = [("Parallel run", "Side by side, results compared, old one kept as a fallback", TEAL),
            ("Phased switch", "One site or one function at a time", PUR), ("Single switch", "Overnight. Needs a tested way back.", RED)]
    for nm, sub, c in rows:
        g += T(30, y + 22, nm, 22, "start", c) + T(30, y + 50, sub, 19, "start", INK2, 400)
        yy = y + 66
        if nm == "Parallel run":
            g += bar(30, yy, 380, INK2, "Old") + bar(230, yy + 40, 380, c, "New")
        elif nm == "Phased switch":
            for i in range(3):
                g += bar(30, yy + i * 30, 150 + i * 120, INK2, "") + bar(180 + i * 120, yy + i * 30, 430 - i * 120, c, "")
            g += T(40, yy + 21, "Old", 17, "start", "#ffffff") + T(600, yy + 21, "New", 17, "end", "#ffffff")
            yy += 20
        else:
            g += bar(30, yy, 300, INK2, "Old") + bar(330, yy, 280, c, "New") + line(330, yy - 10, 330, yy + 44, DK, 4)
        y += 160 if nm != "Phased switch" else 190
    s, y = note(y, "Whichever way: transition is done when the receiver accepts it.")
    return done(g + s, y)


@dia("c12-maint", 12, 1, 1, "Diagram: Four kinds of maintenance",
     "Four kinds of maintenance. Corrective maintenance fixes failures. Preventive maintenance acts before they happen, on a schedule or on "
     "what monitoring shows. Adaptive maintenance changes the system to fit new conditions. Perfective maintenance changes it to work better. "
     "Below, logistics keeps maintenance supplied: spares sized from reliability and maintainability data and placed where they'll be needed, "
     "supply, packaging, handling, storage and transport, tools and training, with obsolescence planned too, sometimes with a lifetime buy. "
     "Maintenance records send failure data back to the engineers.",
     "Maintenance types: corrective, preventive (scheduled or condition based), adaptive, perfective; logistics supplies maintenance; obsolescence and lifetime buys; failure data feeds engineering.",
     "15288:2023 maintenance process; SEH5E Part 2 and Part 3 logistics; lesson ch12 S1[1].")
def c12_maint():
    g, y = title("Four kinds of maintenance")
    y += 16
    s, y = grid(y, [("Corrective", "Fixes failures", RED), ("Preventive", "Before they happen: on a schedule, or on what monitoring shows", TEAL),
                    ("Adaptive", "Fits the system to new conditions", PUR), ("Perfective", "Makes it work better", GRND)], 2, size=20)
    g += s
    y += 16
    s, h = block(30, y, 580, "Logistics keeps it supplied", ["Spares sized from reliability and maintainability data", "Supply, packaging, handling, storage, transport",
                                                              "Tools and training", "Obsolescence planned, sometimes a lifetime buy"], GOLD, size=20)
    g += s
    y += h + 16
    s, y = note(y, "Maintenance records send failure data back to the engineers.")
    return done(g + s, y)


@dia("c12-levels", 12, 1, 5, "Diagram: Levels of maintenance",
     "Three levels of maintenance. Where the system lives, done by its own operators with the tools at hand; on orbit, that's the crew with "
     "what's aboard. At a shop with more tools and skill. And work only the maker can do. A note says on orbit, anything bigger than the "
     "first level waits for a cargo flight or doesn't happen at all, which is why the design settles so much of it.",
     "Maintenance levels: at the system by operators, shop level, maker/depot; on orbit first level is crew with onboard tools.",
     "SEH5E Part 2 maintenance (levels of maintenance) and Part 3 logistics; lesson ch12 S1[5].")
def c12_levels():
    g, y = title("Levels of maintenance")
    y += 16
    s, y = flow(y, [("1. Where the system lives", "Its own operators, the tools at hand. On orbit: the crew, with what's aboard.", TEAL),
                    ("2. A shop", "More tools and more skill", BLU), ("3. The maker", "Work only the maker can do", PUR)], gap=30, size=20)
    g += s
    s, y = note(y + 18, "On orbit, anything bigger waits for a cargo flight, or doesn't happen. So the design settles most of it.")
    return done(g + s, y)


@dia("c12-disposal", 12, 2, 1, "Diagram: HEARTH's way out",
     "Disposal for a spacecraft like HEARTH, top to bottom. It starts in the concept stage, because design decides what can be taken apart "
     "safely, recycled, or brought down from orbit. Deactivate it and take it out of service. Make it safe by removing stored energy, which "
     "is called passivation. Bring it out of orbit, usually in a controlled reentry over empty ocean, with an analysis of which parts might "
     "survive. Keep retired parts from finding their way back into use, and deal with the hazards. Wipe or destroy stored data so nobody can "
     "recover it, unless the records rules say it has to be kept. Confirm nothing harmful was left behind, and archive the records in a form "
     "someone can still read.",
     "Disposal planned from concept; deactivate; passivation removes stored energy; controlled reentry over empty ocean with survivability analysis; prevent reuse of retired parts; data sanitization unless retention required; confirm and archive.",
     "15288:2023 disposal process; SEH5E Part 2; spacecraft end of life practice summarized in lesson ch12 S2[1] and S2[2].")
def c12_disposal():
    g, y = title("HEARTH's way out")
    y += 16
    s, y = flow(y, [("Planned from the concept stage", "Design decides what can come apart, be recycled, or come down", TEAL),
                    ("Deactivate and take it out of service", None, BLU),
                    ("Passivation", "Make it safe by removing stored energy", PUR),
                    ("Controlled reentry", "Usually over empty ocean, with an analysis of which parts might survive", CU),
                    ("Retired parts and data", "Keep parts from coming back into use. Wipe or destroy data, unless the rules say keep it.", GOLD),
                    ("Confirm and archive", "Nothing harmful left behind; records someone can still read", GRND)], gap=24, size=20)
    return done(g + s, y)


@dia("c12-sepm", 12, 3, 1, "Diagram: Two at the table",
     "Two overlapping circles. The project manager owns the project as a business: cost, schedule, resources, the agreement and the customer "
     "relationship. The systems engineer owns the technical whole: needs and requirements, architecture, the technical baseline, how the "
     "disciplines fit together, and the technical side of risk and decisions. In the overlap, the shared ground: planning, risk, reviews and "
     "change. A note says programs go best when the two work that ground together instead of guarding the line.",
     "PM owns business side (cost, schedule, resources, agreement, customer); SE owns technical whole (needs, requirements, architecture, technical baseline, integration of disciplines, technical risk/decisions); shared: planning, risk, reviews, change.",
     "SEH5E Part 5 SE and project management relationship; lesson ch12 S3[1].")
def c12_sepm():
    g, y = title("Two at the table")
    y += 20
    cy = y + 200
    g += f'<circle cx="220" cy="{cy}" r="190" fill="{TEAL}" opacity=".18" stroke="{TEAL}" stroke-width="4"/>'
    g += f'<circle cx="420" cy="{cy}" r="190" fill="{CU}" opacity=".18" stroke="{CU}" stroke-width="4"/>'
    g += T(140, cy - 100, ["Project", "manager"], 23, "middle", TEAL, 700, 28)
    g += T(140, cy - 30, ["Cost", "Schedule", "Resources", "The agreement", "The customer"], 19, "middle", INK, 400, 25)
    g += T(500, cy - 100, ["Systems", "engineer"], 23, "middle", CU, 700, 28)
    g += T(505, cy - 30, ["Needs and", "requirements", "Architecture", "Technical baseline", "Disciplines fit", "Technical risk"], 19, "middle", INK, 400, 25)
    g += T(320, cy - 60, "Shared", 22, "middle", DK)
    g += T(320, cy - 24, ["Planning", "Risk", "Reviews", "Change"], 20, "middle", DK, 700, 28)
    y = cy + 210
    s, y = note(y, "Work the shared ground together instead of guarding the line.")
    return done(g + s, y)


@dia("c12-competency", 12, 3, 7, "Diagram: The competency framework",
     "INCOSE's competency framework as a grid. Five groups down the side: core, the basics everyone needs, like systems thinking, life cycles "
     "and modeling; professional, how they work with people, like communication, ethics and technical leadership; technical, the life cycle "
     "processes themselves; management, planning, assessment, decisions, risk, configuration and information; and integrating, neighboring "
     "fields like project management, finance, logistics and quality. Five levels across: awareness, supervised practitioner, practitioner, "
     "lead practitioner, and expert. Below, INCOSE's certification ladder: the associate level this exam leads to, then the certified "
     "professional, then the expert, each asking for more documented experience.",
     "Competency framework groups: core, professional, technical, management, integrating; levels: awareness, supervised practitioner, practitioner, lead practitioner, expert; certifications ASEP, CSEP, ESEP with increasing experience.",
     "INCOSE Systems Engineering Competency Framework (2018) as referenced in SEH5E Part 5; INCOSE certification program; lesson ch12 S3[7].")
def c12_competency():
    g, y = title("The competency framework")
    y += 16
    s, y = grid(y, [("Core", "Systems thinking, life cycles, modeling", TEAL), ("Professional", "Communication, ethics, technical leadership", BLU),
                    ("Technical", "The life cycle processes", CU), ("Management", "Planning, assessment, decisions, risk, configuration, information", PUR),
                    ("Integrating", "Project management, finance, logistics, quality", GOLD)], 1, size=20, hsize=21, gap=8)
    g += s
    y += 24
    g += T(30, y, "Five levels", 22, "start", INK)
    y += 14
    lv = ["Awareness", "Supervised practitioner", "Practitioner", "Lead practitioner", "Expert"]
    for i, t in enumerate(lv):
        h = 50 + i * 14
        g += chip(30 + i * 118, y + 70 - i * 14, 110, h, [LT, TEAL, BLU, PUR, DK][i], t, tc=DK if i == 0 else "#ffffff", size=17)
    y += 140
    g += T(30, y, "INCOSE certifications", 22, "start", INK)
    y += 14
    for i, (t, c) in enumerate((("Associate (ASEP)", TEAL), ("Certified professional (CSEP)", CU), ("Expert (ESEP)", DK))):
        g += chip(30 + i * 196, y, 186, 80, c, t, size=18)
        if i < 2:
            g += head(30 + i * 196 + 186, y + 40, 30 + i * 196 + 198, y + 40, INK2, 12)
    y += 96
    s, y = note(y, "Each step up asks for more documented experience. This exam leads to the first.")
    return done(g + s, y)


@dia("c12-ple", 12, 4, 1, "Diagram: Product line or clone and own",
     "Two ways to build a family of related systems. A product line: one shared set of assets, requirements, architecture, designs, models, "
     "test procedures and documents, engineered and controlled once, with the differences planned as variation points; each product is built "
     "from the shared assets. It costs more up front and pays back with every product after. Clone and own: copy a design and change the "
     "copy; quick for the second product, costly by the fifth, because each copy drifts on its own. A note says a change to a shared asset "
     "ripples to every product built from it, so its impact assessment covers the whole family.",
     "Product line engineering: shared controlled assets with managed variation points, higher upfront cost, payback per product; clone and own drifts; shared asset changes assessed across the family.",
     "SEH5E Part 4 product line engineering (ISO/IEC 26580 concepts); ASEP LO 'how SE is applied (PLE)'; lesson ch12 S4[1] and S4[2].")
def c12_ple():
    g, y = title("Product line or clone and own")
    y += 16
    g += rect(30, y, 580, 250, "#ffffff", EDGE, 2.5) + T(48, y + 32, "Product line", 22, "start", GRND)
    g += chip(170, y + 50, 300, 66, GRND, ["Shared assets,", "controlled once"], size=20)
    for i in range(4):
        x = 50 + i * 140
        g += arrow(320, y + 118, x + 55, y + 158, GRND, 3, 12) + chip(x, y + 162, 110, 52, TEAL, f"Product {i + 1}", size=18)
    g += T(320, y + 238, "Differences planned as variation points", 19, "middle", INK2, 400)
    y += 266
    g += rect(30, y, 580, 200, "#ffffff", EDGE, 2.5) + T(48, y + 32, "Clone and own", 22, "start", RED)
    xs = [44, 158, 272, 386, 500]
    for i, x in enumerate(xs):
        g += f'<g transform="rotate({i * 3} {x + 48} {y + 100})">' + chip(x, y + 74, 96, 52, RED if i else INK2, f"Copy {i + 1}" if i else "Original", size=18) + '</g>'
        if i < 4:
            g += arrow(x + 98, y + 100, xs[i + 1] - 4, y + 104, RED, 3, 12)
    g += T(320, y + 166, "Quick for the second, costly by the fifth: each copy drifts.", 19, "middle", RED, 400)
    y += 216
    s, y = note(y, "Change a shared asset, and assess the impact across the whole family.")
    return done(g + s, y)

# ================================================================ writer
def main():
    os.makedirs(OUT, exist_ok=True)
    meta = []
    for d in DIAGRAMS:
        inner, h = d["fn"]()
        svg = card(h, inner, d["title"].replace("Diagram: ", ""))
        open(os.path.join(OUT, f'dia-{d["name"]}.svg'), "w").write(svg)
        meta.append({k: v for k, v in d.items() if k != "fn"} | {"w": W, "h": h, "file": f'courses/asep/figs/dia-{d["name"]}.svg'})
        print(f'dia-{d["name"]}.svg {W}x{h}')
    if "--meta" in sys.argv:
        json.dump(meta, open(sys.argv[sys.argv.index("--meta") + 1], "w"), indent=1)


if __name__ == "__main__":
    main()
