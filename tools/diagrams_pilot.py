"""Draw the teaching diagrams for Danny's Logbook (course `pilot`) -> courses/pilot/figs/dia-<name>.svg.

These sit inside the lesson text as image figures (engine.js propHTML0 type="img"), at the paragraph where Abby explains the idea.
Same palette and Biscuit (the club's 1978 Cessna 172N, maroon stripe) as the chapter banners (tools/chapter_art_pilot.py), loaded
without running its banner writer. Each diagram is a still, light card (it reads the same on a light or dark page), 640 units wide so
the smallest text (24 units) is about 12 px on a 390 px phone. Labels are plain words, no dashes.
Every fact is the lesson's own and checked against 14 CFR Part 61 and 91, the PHAK and the Airplane Flying Handbook.
Run from anywhere: python3 tools/diagrams_pilot.py
"""
import math
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_src = open(os.path.join(ROOT, "tools", "chapter_art_pilot.py")).read()
ns = {"__file__": os.path.join(ROOT, "tools", "chapter_art_pilot.py")}
exec(_src.split("\nA = {}\n")[0], ns)  # palette and biscuit(); the banners are not rewritten
DK, MID, TEAL, LT, AMB, CRM, RED, GRN, MAR = (ns[k] for k in ("DK", "MID", "TEAL", "LT", "AMB", "CRM", "RED", "GRN", "MAR"))
_biscuit = ns["biscuit"]


def biscuit():
    """Biscuit's side view without the registration (a teaching diagram shows any 172), fin outlined so it shows on a pale panel."""
    b = re.sub(r'<text[^>]*>N4791E</text>', '', _biscuit())
    return b + f'<path d="M150 87L166 50h12l-3 42" fill="none" stroke="{LINE}" stroke-width=".8" stroke-linejoin="round"/>'

OUT = os.path.join(ROOT, "courses", "pilot", "figs")
W = 640
INK = DK            # text
INK2 = "#34505f"    # secondary text
EDGE = "#cfc8b8"    # card border, rules
PANEL = "#e7e2d6"   # inner panels
BODY = "#ffffff"    # airframe in plan and front views
LINE = "#5b6b76"    # airframe outline
CS = TEAL           # moving control surfaces
FONT = "Arial, Helvetica, sans-serif"

DIAGRAMS = {}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def card(h, inner, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" aria-label="{esc(label)}">'
            f'<rect x="1.5" y="1.5" width="{W-3}" height="{h-3}" rx="18" fill="{CRM}" stroke="{EDGE}" stroke-width="3"/>{inner}</svg>')


def T(x, y, lines, size=24, anchor="start", fill=INK, weight=700, lh=None):
    """Text, one string or a list of lines."""
    if isinstance(lines, str):
        lines = [lines]
    lh = lh or round(size * 1.25)
    sp = "".join(f'<tspan x="{x}" dy="{0 if i == 0 else lh}">{esc(t)}</tspan>' for i, t in enumerate(lines))
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
            f'text-anchor="{anchor}">{sp}</text>')


def head(x1, y1, x2, y2, color, size=18):
    a = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - size * math.cos(a - 0.45), y2 - size * math.sin(a - 0.45))
    p2 = (x2 - size * math.cos(a + 0.45), y2 - size * math.sin(a + 0.45))
    return f'<path d="M{x2:.1f} {y2:.1f}L{p1[0]:.1f} {p1[1]:.1f}L{p2[0]:.1f} {p2[1]:.1f}Z" fill="{color}"/>'


def arrow(x1, y1, x2, y2, color=INK, sw=6, size=20):
    a = math.atan2(y2 - y1, x2 - x1)
    ex, ey = x2 - size * 0.7 * math.cos(a), y2 - size * 0.7 * math.sin(a)
    return (f'<path d="M{x1:.1f} {y1:.1f}L{ex:.1f} {ey:.1f}" stroke="{color}" stroke-width="{sw}" stroke-linecap="round"/>'
            + head(x1, y1, x2, y2, color, size))


def loop(cx, cy, rx, ry, a0, a1, color, sw=5, size=18, behind=None):
    """An elliptical arc from angle a0 to a1 (degrees, screen coords) with a head at a1."""
    pts = []
    n = 40
    for i in range(n + 1):
        t = math.radians(a0 + (a1 - a0) * i / n)
        pts.append((cx + rx * math.cos(t), cy + ry * math.sin(t)))
    d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts[:-2])
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round"/>'
            + head(pts[-4][0], pts[-4][1], pts[-1][0], pts[-1][1], color, size))


def lead(x1, y1, x2, y2, color=INK2):
    """A leader line from a label (x1, y1) to a part (x2, y2), with a dot on the part."""
    return (f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{color}" stroke-width="2.5"/>'
            f'<circle cx="{x2}" cy="{y2}" r="5" fill="{color}"/>')


def num(cx, cy, n, fill=MAR, r=19):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>'
            + T(cx, cy + 9, str(n), 26, "middle", "#ffffff"))


def at(x, y, s, inner, rot=0):
    r = f" rotate({rot})" if rot else ""
    return f'<g transform="translate({x} {y}) scale({s}){r}">{inner}</g>'


# ---- airframe views, local units, origin near the center of gravity ----
def plan(ail="", flap="", elev="", tab="", rudder=False, ail_l=None, ail_r=None):
    """Top view, nose up. Pass a fill color to highlight a control surface; ail_l/ail_r color one aileron each."""
    al, ar = ail_l or ail or BODY, ail_r or ail or BODY
    fl, el, tb = flap or BODY, elev or BODY, tab or BODY
    o = f'stroke="{LINE}" stroke-width="3" stroke-linejoin="round"'
    g = ''
    # wings, leading edge y=-70, trailing edge y=-14, span 600
    for sx, ac in ((-1, al), (1, ar)):
        g += (f'<path d="M{sx*22} -70L{sx*292} -70Q{sx*302} -70 {sx*302} -60V-24Q{sx*302} -14 {sx*292} -14L{sx*22} -14Z" fill="{BODY}" {o}/>'
              f'<path d="M{sx*26} -34H{sx*150}V-14H{sx*26}Z" fill="{fl}" {o}/>'
              f'<path d="M{sx*156} -34H{sx*288}V-14H{sx*156}Z" fill="{ac}" {o}/>')
    # horizontal stabilizer and elevator, trim tab on the right elevator
    g += (f'<path d="M-14 140L-100 150V170H100V150L14 140Z" fill="{BODY}" {o}/>'
          f'<path d="M-98 170H-6V188Q-60 192 -98 186Z" fill="{el}" {o}/><path d="M6 170H98V186Q60 192 6 188Z" fill="{el}" {o}/>'
          f'<path d="M40 177H74V189.5Q57 191 40 189.5Z" fill="{tb}" {o}/>')
    # fuselage, propeller
    g += (f'<path d="M-15 -150Q0 -160 15 -150L23 -112L23 -10L8 168L5 196H-5L-8 168L-23 -10L-23 -112Z" fill="{BODY}" {o}/>'
          f'<path d="M-16 -112H16L12 -88H-12Z" fill="#2a4a5c"/>'
          f'<rect x="-6" y="112" width="12" height="88" rx="5" fill="{CS if rudder else "#dcd8cf"}" {o}/>'
          f'<path d="M-48 -160H48" stroke="#2b2f36" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-158" rx="9" ry="7" fill="#9aa4ad"/>')
    return g


def sky(x, y, w, h):
    """A pale panel behind a side view, so the white airframe shows on the cream card."""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="#dbe7ee"/>'


# ============ 1. The road to a private pilot certificate ============
def road():
    steps = [
        ("Student pilot certificate", ["Apply in IACRA. Age 16. Read, speak,", "write and understand English."]),
        ("Third class medical", ["From an AME. Get it early, before", "you spend money."]),
        ("Lessons with your instructor", ["You can start before 1 and 2 arrive."]),
        ("First solo", ["Needs the student pilot certificate,", "the medical, a presolo knowledge test,", "and your instructor's 61.87", "endorsements."]),
        ("Build the hours in 61.109", ["40 hours minimum, including", "solo cross country."]),
        ("Knowledge test", ["Pass it within 24 calendar months", "before the checkride."]),
        ("Checkride, the practical test", ["Age 17 for the certificate."]),
    ]
    g = ''
    y = 30
    tops = []
    for i, (t, sub) in enumerate(steps):
        h = 70 + 30 * len(sub)
        tops.append((y, h))
        g += f'<rect x="96" y="{y}" width="516" height="{h}" rx="12" fill="#ffffff" stroke="{EDGE}" stroke-width="2.5"/>'
        g += T(116, y + 40, t, 27) + T(116, y + 74, sub, 24, fill=INK2, weight=400, lh=30)
        y += h + 22
    # the road: a line down the left with a numbered stop at each step
    g = f'<path d="M50 50V{y + 20}" stroke="{TEAL}" stroke-width="8" stroke-linecap="round"/>' + g
    for i, (ty, h) in enumerate(tops):
        g += num(50, ty + 32, i + 1, TEAL if i != 3 else MAR, 21)
    g += (f'<rect x="96" y="{y}" width="516" height="84" rx="14" fill="{MAR}"/>'
          + T(354, y + 52, "Private pilot certificate", 30, "middle", "#ffffff"))
    g += f'<path d="M30 {y+42}H76" stroke="{MAR}" stroke-width="8" stroke-linecap="round"/>' + head(40, y + 42, 92, y + 42, MAR, 22)
    h = y + 84 + 30
    return card(h, g, "The road to a private pilot certificate"), h


DIAGRAMS["road"] = road


# ============ 2. The 61.109 hours ============
def hours():
    g = T(30, 56, "61.109: at least 40 hours of flight time", 28)
    x0, w = 30, 580
    u = w / 40
    segs = [(0, 20, TEAL, "20 dual", "#ffffff"), (20, 30, MAR, "10 solo", "#ffffff"), (30, 40, "#d6d0c2", "10 more", INK)]
    for a, b, c, lab, tc in segs:
        g += f'<rect x="{x0+a*u:.1f}" y="80" width="{(b-a)*u:.1f}" height="62" fill="{c}"/>'
        g += T(x0 + (a + b) / 2 * u, 121, lab, 26, "middle", tc)
    g += f'<rect x="{x0}" y="80" width="{w}" height="62" rx="4" fill="none" stroke="{INK}" stroke-width="2.5"/>'
    g += T(x0 + 35 * u, 174, "dual or solo", 24, "middle", INK2, 400)
    # dual box
    y = 206
    dual = [("3 h", "cross country"),
            ("3 h", "night, with one cross country over|100 NM total, and 10 takeoffs and|full stop landings"),
            ("3 h", "by instruments only"),
            ("3 h", "checkride prep, in the 2 calendar|months before the test")]
    rows = sum(len(t.split("|")) for _, t in dual)
    bh = 66 + rows * 30 + len(dual) * 14
    g += f'<rect x="30" y="{y}" width="580" height="{bh}" rx="12" fill="#ffffff" stroke="{TEAL}" stroke-width="3"/>'
    g += f'<rect x="30" y="{y}" width="12" height="{bh}" rx="4" fill="{TEAL}"/>'
    g += T(60, y + 40, "Inside the 20 dual, at least", 26, fill=TEAL)
    yy = y + 80
    for hrs, t in dual:
        g += T(60, yy, hrs, 24) + T(130, yy, t.split("|"), 24, fill=INK2, weight=400, lh=30)
        yy += len(t.split("|")) * 30 + 14
    y += bh + 22
    # solo box with the 150 NM trip drawn
    solo = [("5 h", "solo cross country"),
            ("1 trip", "150 NM total, full stop landings|at 3 points, one leg more than|50 NM straight line"),
            ("3", "takeoffs and full stop landings at|an airport with a working tower")]
    rows = sum(len(t.split("|")) for _, t in solo)
    mapH = 250
    bh = 66 + rows * 30 + len(solo) * 14 + mapH
    g += f'<rect x="30" y="{y}" width="580" height="{bh}" rx="12" fill="#ffffff" stroke="{MAR}" stroke-width="3"/>'
    g += f'<rect x="30" y="{y}" width="12" height="{bh}" rx="4" fill="{MAR}"/>'
    g += T(60, y + 40, "Inside the 10 solo, at least", 26, fill=MAR)
    yy = y + 80
    for hrs, t in solo:
        g += T(60, yy, hrs, 24) + T(150, yy, t.split("|"), 24, fill=INK2, weight=400, lh=30)
        yy += len(t.split("|")) * 30 + 14
    # the trip: home, stop 2, stop 3
    my = yy - 6
    A, B, C = (110, my + 170), (520, my + 50), (440, my + 190)
    g += (f'<path d="M{A[0]} {A[1]}L{B[0]} {B[1]}L{C[0]} {C[1]}Z" fill="none" stroke="{MAR}" stroke-width="4" stroke-dasharray="12 8"/>'
          f'<path d="M{A[0]} {A[1]}L{B[0]} {B[1]}" stroke="{MAR}" stroke-width="6"/>')
    for p, lab, dx, dy, an in ((A, "Home", 0, -24, "middle"), (B, "Stop 2", 0, -24, "middle"), (C, "Stop 3", 22, 8, "start")):
        g += f'<circle cx="{p[0]}" cy="{p[1]}" r="11" fill="#ffffff" stroke="{INK}" stroke-width="4"/>'
        g += T(p[0] + dx, p[1] + dy, lab, 24, an)
    g += T(250, my + 34, ["one leg more", "than 50 NM", "straight line"], 24, "middle", MAR, lh=28)
    y += bh + 22
    g += T(320, y + 18, "Part 141 school: 35 hour minimum.", 24, "middle", INK2, 400)
    h = y + 46
    return card(h, g, "61.109 minimum hours"), h


DIAGRAMS["hours"] = hours


# ============ 3. The four forces ============
def forces():
    k = 2.3
    tx, ty = 320 - k * 103, 250 - k * 92
    g = sky(30, 30, 580, 420) + at(tx, ty, k, biscuit())
    cx, cy = 320, 252
    g += arrow(cx - 20, 150, cx - 20, 46, TEAL, 9, 30) + T(cx, 74, "Lift", 30, "start", TEAL)
    g += arrow(cx - 20, 330, cx - 20, 436, MAR, 9, 30) + T(cx, 424, "Weight", 30, "start", MAR)
    g += arrow(tx + k * 27, 250, 22, 250, INK, 9, 30) + T(24, 222, "Thrust", 30, "start", INK)
    g += arrow(tx + k * 179, 250, 618, 250, RED, 9, 30) + T(616, 222, "Drag", 30, "end", RED)
    rows = [(TEAL, "Lift", "up, perpendicular to the relative wind"),
            (MAR, "Weight", "down, toward the center of the earth"),
            (INK, "Thrust", "forward, from the propeller"),
            (RED, "Drag", "back, opposing motion through the air")]
    y = 500
    for c, a, b in rows:
        g += f'<rect x="30" y="{y-24}" width="16" height="30" rx="4" fill="{c}"/>' + T(60, y, a, 25, fill=c) + T(160, y, b, 24, fill=INK2, weight=400)
        y += 44
    g += f'<rect x="30" y="{y}" width="580" height="104" rx="12" fill="{PANEL}"/>'
    g += T(320, y + 42, ["Steady, unaccelerated flight:", "up equals down, forward equals back."], 25, "middle", lh=32)
    h = y + 104 + 26
    return card(h, g, "The four forces"), h


DIAGRAMS["forces"] = forces


# ============ 4. Angle of attack ============
def naca(m=0.02, p=0.4, t=0.12, n=60):
    up, lo = [], []
    for i in range(n + 1):
        x = (1 - math.cos(math.pi * i / n)) / 2
        yt = 5 * t * (0.2969 * math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4)
        yc = m / p ** 2 * (2 * p * x - x * x) if x < p else m / (1 - p) ** 2 * (1 - 2 * p + 2 * p * x - x * x)
        up.append((x, yc + yt))
        lo.append((x, yc - yt))
    return up, lo


def aoa():
    ang = 16
    c = 360
    LE = (210, 300)
    a = math.radians(ang)

    def P(x, y):  # chord units -> screen, rotated nose up about the leading edge
        u, v = x * c, -y * c
        return (LE[0] + u * math.cos(a) - v * math.sin(a), LE[1] + u * math.sin(a) + v * math.cos(a))
    up, lo = naca()
    pts = [P(x, y) for x, y in up] + [P(x, y) for x, y in reversed(lo)]
    d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z"
    TE = P(1, 0)
    g = ''
    # the airfoil moves left; the relative wind meets it from the left
    g += arrow(610, 70, 380, 70, MAR, 7, 24) + T(370, 79, "Flight path", 26, "end", MAR)
    for yy in (140, 480):
        g += arrow(40, yy, 600, yy, "#7fb2cc", 5, 20)
    g += T(40, 124, "Relative wind", 26, fill=INK) + T(40, 520, "Relative wind: opposite the flight path", 24, fill=INK2, weight=400)
    # relative wind line through the leading edge, and the chord line
    g += f'<path d="M30 {LE[1]}H610" stroke="#7fb2cc" stroke-width="4" stroke-dasharray="14 10"/>'
    g += f'<path d="{d}" fill="#ffffff" stroke="{LINE}" stroke-width="3"/>'
    ex = (LE[0] - 190 * math.cos(a), LE[1] - 190 * math.sin(a))
    g += f'<path d="M{ex[0]:.1f} {ex[1]:.1f}L{TE[0] + 30*math.cos(a):.1f} {TE[1] + 30*math.sin(a):.1f}" stroke="{INK}" stroke-width="3.5" stroke-dasharray="10 7"/>'
    # the angle, ahead of the leading edge
    r = 160
    p0 = (LE[0] - r, LE[1])
    p1 = (LE[0] - r * math.cos(a), LE[1] - r * math.sin(a))
    g += f'<path d="M{LE[0]} {LE[1]}L{p0[0]:.1f} {p0[1]:.1f}A{r} {r} 0 0 1 {p1[0]:.1f} {p1[1]:.1f}Z" fill="{RED}" opacity=".18"/>'
    g += f'<path d="M{p0[0]:.1f} {p0[1]:.1f}A{r} {r} 0 0 1 {p1[0]:.1f} {p1[1]:.1f}" fill="none" stroke="{RED}" stroke-width="5"/>'
    g += T(40, 224, ["Angle of attack"], 26, "start", RED)
    g += lead(96, 232, 96, round(LE[1] - 10), RED)
    g += f'<circle cx="{LE[0]}" cy="{LE[1]}" r="7" fill="{INK}"/><circle cx="{TE[0]:.1f}" cy="{TE[1]:.1f}" r="7" fill="{INK}"/>'
    g += lead(150, 418, LE[0], LE[1] + 8) + T(40, 442, "Leading edge", 24)
    g += lead(560, 438, round(TE[0]), round(TE[1]) + 8) + T(610, 462, "Trailing edge", 24, "end")
    cx_, cy_ = LE[0] + 0.62 * c * math.cos(a), LE[1] + 0.62 * c * math.sin(a)
    g += lead(476, 256, round(cx_), round(cy_)) + T(440, 246, "Chord line", 25)
    g += f'<rect x="30" y="550" width="580" height="104" rx="12" fill="{PANEL}"/>'
    g += T(320, 592, ["Pull back and the angle grows. Raise", "it too far and the wing stalls, at any speed."], 24, "middle", lh=32)
    h = 680
    return card(h, g, "Angle of attack"), h


DIAGRAMS["aoa"] = aoa


# ============ 5. Parts of the airplane ============
def parts():
    k = 3.0
    tx, ty = -50, 0
    X = lambda u: round(tx + k * u)
    Y = lambda v: round(ty + k * v)
    side = biscuit()
    # rudder and elevator in the control surface color
    side += (f'<path d="M170.5 50H178L175 92H168Z" fill="{CS}"/><path d="M170.5 50L168 92" stroke="#ffffff" stroke-width=".8"/>'
             f'<path d="M171 95.6Q180 96.5 180 98Q180 99.5 171 100.4Z" fill="{CS}"/>')
    g = T(30, 48, "Side view", 26, fill=INK2)
    g += sky(30, 120, 470, 310) + at(tx, ty, k, side)
    L = [  # label x, y, anchor, lines, part x, part y, leader start x, y
        (150, 100, "start", ["Wing, high, strut braced"], X(98), Y(70), 230, 108),
        (612, 70, "end", ["Vertical", "stabilizer"], X(158), Y(72), 520, 110),
        (612, 186, "end", ["Rudder"], X(175), Y(66), 520, 180),
        (612, 270, "end", ["Elevator"], X(178), Y(98), 520, 262),
        (612, 330, "end", ["Horizontal", "stabilizer"], X(163), Y(98), 480, 322),
        (612, 420, "end", ["Fuselage"], X(140), Y(100), 500, 412),
        (40, 470, "start", ["Powerplant: engine", "and propeller"], X(40), Y(102), 80, 446),
        (300, 470, "start", ["Landing gear: nose", "wheel and two mains"], X(108), Y(131), 330, 446),
        (380, 400, "start", ["Strut"], X(99), Y(99), 378, 384),
    ]
    for lx, ly, an, t, px, py, sx, sy in L:
        g += lead(sx, sy, px, py) + T(lx, ly, t, 24, an, lh=28)
    g += lead(318, 450, X(46), Y(131))
    # top view
    oy = 560
    g += f'<path d="M30 {oy}H610" stroke="{EDGE}" stroke-width="3"/>' + T(30, oy + 46, "Top view", 26, fill=INK2)
    s = 0.95
    py0 = oy + 250
    g += at(320, py0, s, plan(ail=CS, flap="#b9d4dc", elev=CS, tab=AMB, rudder=True))
    P = lambda u, v: (round(320 + s * u), round(py0 + s * v))
    for (lx, ly, an, t, sx, sy), (u, v) in (
        ((40, oy + 110, "start", "Aileron", 80, oy + 118), (-230, -24)),
        ((600, oy + 110, "end", "Aileron", 560, oy + 118), (230, -24)),
        ((200, oy + 110, "middle", "Flap", 200, oy + 118), (-90, -24)),
        ((440, oy + 110, "middle", "Flap", 440, oy + 118), (90, -24)),
        ((40, oy + 340, "start", ["Horizontal", "stabilizer"], 110, oy + 378), (-80, 160)),
        ((40, oy + 470, "start", "Elevator", 140, oy + 462), (-60, 180)),
        ((600, oy + 470, "end", "Trim tab", 510, oy + 446), (57, 185)),
    ):
        x, y = P(u, v)
        g += lead(sx, sy, x, y) + T(lx, ly, t, 24, an, lh=28)
    y = oy + 510
    g += (f'<rect x="30" y="{y}" width="26" height="26" rx="4" fill="{CS}"/>' + T(68, y + 22, "Control surfaces", 24, fill=INK2, weight=400)
          + f'<rect x="280" y="{y}" width="26" height="26" rx="4" fill="#b9d4dc"/>' + T(318, y + 22, "Flaps", 24, fill=INK2, weight=400)
          + f'<rect x="420" y="{y}" width="26" height="26" rx="4" fill="{AMB}"/>' + T(458, y + 22, "Trim tab", 24, fill=INK2, weight=400))
    h = y + 56
    return card(h, g, "Parts of the airplane"), h


DIAGRAMS["parts"] = parts


# ============ 6. Three axes ============
def axes():
    g = T(320, 50, ["All three axes pass through", "the center of gravity."], 26, "middle", lh=32)
    rows = []
    y0 = 110
    rh = 290
    # roll: top view, longitudinal axis nose to tail, ailerons highlighted
    s = 0.42
    cx, cy = 150, y0 + 150
    r = at(cx, cy, s, plan(ail=CS))
    r += f'<path d="M{cx} {cy-118}V{cy+112}" stroke="{RED}" stroke-width="4" stroke-dasharray="10 7"/>'
    r += loop(cx, cy - 104, 40, 13, 200, 520, RED, 5, 16)
    rows.append((r, "Longitudinal axis", "Nose to tail", "ROLL", "Ailerons", "Turn the yoke"))
    # pitch: top view, lateral axis wingtip to wingtip, elevator highlighted
    cy = y0 + rh + 150
    r = at(cx, cy, s, plan(elev=CS))
    r += f'<path d="M{cx-148} {cy}H{cx+148}" stroke="{RED}" stroke-width="4" stroke-dasharray="10 7"/>'
    r += loop(cx + 136, cy, 13, 40, -70, 250, RED, 5, 16)
    rows.append((r, "Lateral axis", "Wingtip to wingtip", "PITCH", "Elevator", "Push or pull the yoke"))
    # yaw: side view, vertical axis top to bottom, rudder highlighted
    cy = y0 + 2 * rh + 150
    k = 1.55
    side = biscuit() + f'<path d="M170.5 50H178L175 92H168Z" fill="{CS}"/>'
    r = sky(36, cy - 140, 264, 250) + at(cx - k * 103, cy - k * 92, k, side)
    r += f'<path d="M{cx} {cy-120}V{cy+90}" stroke="{RED}" stroke-width="4" stroke-dasharray="10 7"/>'
    r += loop(cx, cy - 104, 44, 12, 200, 520, RED, 5, 16)
    rows.append((r, "Vertical axis", "Top to bottom", "YAW", "Rudder", "Press the rudder pedals"))
    for i, (r, ax, runs, mo, ctl, how) in enumerate(rows):
        y = y0 + i * rh
        if i:
            g += f'<path d="M30 {y}H610" stroke="{EDGE}" stroke-width="3"/>'
        g += r
        tx = 318
        g += T(tx, y + 62, ax, 26) + T(tx, y + 94, runs, 24, fill=INK2, weight=400)
        g += T(tx, y + 144, "Motion", 22, fill=INK2, weight=400) + T(tx + 92, y + 144, mo, 26, fill=RED)
        g += T(tx, y + 186, "Control", 22, fill=INK2, weight=400) + T(tx + 92, y + 186, ctl, 26, fill=TEAL)
        g += T(tx, y + 226, how, 24, fill=INK2, weight=400)
    h = y0 + 3 * rh + 10
    return card(h, g, "The three axes"), h


DIAGRAMS["axes"] = axes


# ============ 7. Adverse yaw ============
def adverse():
    s = 0.92
    cx, cy = 320, 372
    g = T(320, 48, "Rolling into a left turn, ailerons only", 26, "middle")
    g += at(cx, cy, s, plan(ail_l=LT, ail_r=MAR))
    P = lambda u, v: (round(cx + s * u), round(cy + s * v))
    lx, ly = P(-222, -24)
    g += lead(80, 586, lx, ly, INK2) + T(40, 614, ["Left aileron UP", "less lift"], 24, lh=30)
    rx, ry = P(222, -24)
    g += lead(430, 586, rx, ry, INK2) + T(600, 614, ["Right aileron DOWN", "more lift, more drag"], 24, "end", lh=30)
    # extra drag on the right wing
    dx, dy = P(300, -14)
    g += arrow(dx - 8, dy + 4, dx - 8, dy + 100, RED, 8, 26) + T(dx - 14, dy + 130, "drag", 24, "middle", RED)
    # the turn you want, and the yaw you get, both from the nose
    nx, ny = P(0, -172)
    g += f'<path d="M{nx-8} {ny-6}Q{nx-60} {ny-74} {nx-150} {ny-80}" fill="none" stroke="{TEAL}" stroke-width="7" stroke-linecap="round"/>' + head(nx - 120, ny - 80, nx - 160, ny - 80, TEAL, 24)
    g += T(nx - 160, ny - 100, "Turn wanted", 24, "middle", TEAL)
    g += f'<path d="M{nx+8} {ny-6}Q{nx+60} {ny-74} {nx+150} {ny-80}" fill="none" stroke="{RED}" stroke-width="7" stroke-linecap="round"/>' + head(nx + 120, ny - 80, nx + 160, ny - 80, RED, 24)
    g += T(nx + 160, ny - 100, "Nose yaws away", 24, "middle", RED)
    y = 690
    g += f'<rect x="30" y="{y}" width="580" height="190" rx="12" fill="{PANEL}"/>'
    g += T(54, y + 44, "The fix: left rudder, same side", 26)
    g += T(54, y + 78, ["as the turn. That's coordinated", "flight. The ball stays centered."], 24, fill=INK2, weight=400, lh=30)
    bx, by = 520, y + 120
    g += (f'<path d="M{bx-70} {by-30}Q{bx} {by+30} {bx+70} {by-30}" fill="none" stroke="{INK}" stroke-width="30" stroke-linecap="round"/>'
          f'<path d="M{bx-70} {by-30}Q{bx} {by+30} {bx+70} {by-30}" fill="none" stroke="#f8f7f3" stroke-width="24" stroke-linecap="round"/>'
          f'<path d="M{bx-16} {by-14}V{by+22}M{bx+16} {by-14}V{by+22}" stroke="{INK}" stroke-width="3"/>'
          f'<circle cx="{bx}" cy="{by}" r="11" fill="{INK}"/>')
    g += T(bx, y + 176, "Step on the ball", 22, "middle", INK2, 400)
    h = y + 190 + 26
    return card(h, g, "Adverse yaw"), h


DIAGRAMS["adverse"] = adverse


# ============ 8. The walkaround and the fuel sample ============
def walkaround():
    s = 0.8
    cx, cy = 320, 270
    P = lambda u, v: (round(cx + s * u), round(cy + s * v))
    g = at(cx, cy, s, plan())
    # route around the airplane, from the left door: tail, right wing, nose, left wing
    route = [P(-40, 10), P(-40, 150), P(-125, 160), P(-125, 222), P(125, 222), P(125, 160), P(40, 150), P(40, 2),
             P(320, 2), P(320, -90), P(40, -90), P(40, -192), P(-40, -192), P(-40, -90), P(-320, -90), P(-320, 2), P(-46, 2)]
    d = "M" + "L".join(f"{x} {y}" for x, y in route)
    g += f'<path d="{d}" fill="none" stroke="{MAR}" stroke-width="4" stroke-dasharray="12 9" stroke-linejoin="round"/>'
    for (u, v), (a, b) in (((-40, 70), (-40, 110)), ((40, 100), (40, 60)), ((200, -90), (150, -90)), ((-150, -90), (-200, -90)), ((-200, 2), (-150, 2))):
        x1, y1 = P(u, v)
        x2, y2 = P(a, b)
        g += head(x1, y1, x2, y2, MAR, 22)
    for n, (u, v) in ((1, (-72, 30)), (6, (-96, 76)), (2, (0, 250)), (3, (300, 40)), (4, (0, -222)), (5, (-300, 40))):
        x, y = P(u, v)
        g += num(x, y, n, INK if n == 6 else MAR)
    # where the small things are
    px, py = P(-210, -72)
    g += lead(110, 150, px, py) + T(30, 142, "Pitot tube", 24)
    sx, sy = P(-24, -104)
    g += lead(200, 76, sx, sy) + T(30, 60, "Static port,", 24) + T(30, 88, "left side", 24, fill=INK2, weight=400)
    vx, vy = P(-178, -60)
    g += lead(150, 344, vx, vy) + T(30, 372, "Fuel vent,", 24) + T(30, 400, "under the wing", 24, fill=INK2, weight=400)
    fx, fy = P(140, -50)
    lx_ = P(-140, -50)[0]
    g += (f'<path d="M{lx_} {fy}H{fx}L560 150" fill="none" stroke="{INK2}" stroke-width="2.5" stroke-linejoin="round"/>'
          f'<circle cx="{lx_}" cy="{fy}" r="5" fill="{INK2}"/><circle cx="{fx}" cy="{fy}" r="5" fill="{INK2}"/>' + T(612, 142, "Fuel caps", 24, "end"))
    # the stops
    y = 500
    stops = [
        (1, "Cabin", "Master on, check fuel gauges and lights.|Master off, key on the glare shield."),
        (2, "Tail", "Move each surface. Hinges, bolts, cotter pins."),
        (3, "Right wing", "Dip the fuel, drain a sample. Aileron,|flap, tire, brake line."),
        (4, "Nose", "Oil dipstick, strainer sample, propeller|nicks, cowling cracks, oil leaks, static port."),
        (5, "Left wing", "Dip the fuel, drain a sample. Pitot cover|off, fuel vent, aileron, flap, tire, brakes."),
        (6, "Cabin again", "Fuel selector on BOTH. Latch both doors,|the handle and the little top latch."),
    ]
    for n, t, d in stops:
        g += num(52, y - 8, n, INK if n == 6 else MAR, 17) + T(84, y, t, 25)
        ls = d.split("|")
        g += T(84, y + 30, ls, 23, fill=INK2, weight=400, lh=28)
        y += 30 + 28 * len(ls) + 12
    # the fuel sample cup
    y += 4
    g += f'<rect x="30" y="{y}" width="580" height="200" rx="12" fill="{PANEL}"/>'
    g += T(54, y + 40, "The fuel sample", 26)
    cx0, top, bot = 140, y + 62, y + 184
    g += (f'<path d="M{cx0-40} {top}L{cx0-35} {bot}H{cx0+35}L{cx0+40} {top}" fill="#ffffff" stroke="{LINE}" stroke-width="4" stroke-linejoin="round"/>'
          f'<path d="M{cx0-38.5} {top+24}L{cx0-35.5} {bot-3}H{cx0+35.5}L{cx0+38.5} {top+24}Z" fill="#5aa7e0"/>'
          f'<path d="M{cx0-38.5} {top+24}H{cx0+38.5}" stroke="#2f7fc0" stroke-width="3"/>')
    for bx, by, br in ((-20, -11, 7), (-3, -9, 8), (15, -11, 7), (27, -8, 5), (6, -22, 5)):
        g += f'<circle cx="{cx0+bx}" cy="{bot+by}" r="{br}" fill="#eef6fb" stroke="#ffffff" stroke-width="1.5"/>'
    g += lead(250, y + 96, cx0 + 26, top + 50) + T(260, y + 104, "Blue: 100LL avgas", 24)
    g += lead(250, y + 158, cx0 + 22, bot - 10) + T(260, y + 150, ["Water: clear beads,", "sunk to the bottom"], 24, lh=30)
    h = y + 200 + 26
    return card(h, g, "The walkaround"), h


DIAGRAMS["walkaround"] = walkaround


# ================= shared helpers for chapters 2 to 12 =================
def wrap(s, n):
    """Split a sentence into lines of at most about n characters."""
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


def box(x, y, w, h, fill="#ffffff", stroke=EDGE, sw=2.5, rx=12):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def line(x1, y1, x2, y2, color=INK, sw=3, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{color}" stroke-width="{sw}"{d} stroke-linecap="round"/>'


def note(y, text, n=42, size=24, x=30, w=580):
    """A pale panel with centered text, the summary line under a diagram. Returns (svg, bottom y)."""
    ls = text if isinstance(text, list) else wrap(text, n)
    h = 34 + 32 * len(ls)
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{PANEL}"/>'
            + T(x + w / 2, y + 42, ls, size, "middle", lh=32)), y + h


DARKER = {LT: "#2f7fa8", AMB: "#9a6b12", GRN: "#3d7a55", "#d6d0c2": INK}


def rows(y, items, n=42, x=30, w=580, size=23, gap=14):
    """A list of (label, text, color) rows: a colored bar, a bold label, wrapped plain text. Returns (svg, bottom y)."""
    g = ''
    for lab, txt, c in items:
        ls = wrap(txt, n) if txt else []
        h = 34 + 29 * len(ls)
        g += f'<rect x="{x}" y="{y}" width="12" height="{h - 4}" rx="4" fill="{c}"/>'
        g += T(x + 26, y + 24, lab, 25, fill=DARKER.get(c, c))
        if ls:
            g += T(x + 26, y + 56, ls, size, fill=INK2, weight=400, lh=29)
        y += h + gap
    return g, y


def title(t, y=52, size=28):
    return T(30, y, t, size)


def chip(x, y, w, h, fill, text, tc="#ffffff", size=24):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}"/>' + T(x + w / 2, y + h / 2 + size * 0.36, text, size, "middle", tc)


def bis(cx, cy, s, flip=False, rot=0):
    """Biscuit's side view centered on (cx, cy). Nose left; flip=True points the nose right. rot tilts it (degrees, nose up positive)."""
    sx = -s if flip else s
    r = -rot if not flip else -rot
    return f'<g transform="translate({cx} {cy}) scale({sx} {s}) rotate({r}) translate(-103 -92)">{biscuit()}</g>'


def gauge(cx, cy, r, name, ang=-40):
    a = math.radians(ang - 90)
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{DK}" stroke="{LINE}" stroke-width="4"/>'
            f'<path d="M{cx} {cy}L{cx + (r-12)*math.cos(a):.1f} {cy + (r-12)*math.sin(a):.1f}" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>'
            f'<circle cx="{cx}" cy="{cy}" r="6" fill="#ffffff"/>' + (T(cx, cy + r + 32, name, 24, "middle") if name else ''))


# ======================= Chapter 2: the machine =======================
def c2_fourstroke():
    g = title("Four strokes, one cylinder")
    steps = [("Intake", "the suck", "Piston goes down. Intake valve opens. Fuel and air come in.", "down", "in", "#cfe3ee"),
             ("Compression", "the squeeze", "Both valves shut. The piston comes back up.", "up", None, "#8fbcd4"),
             ("Power", "the bang", "The plugs fire. The burning mixture shoves the piston down.", "down", "spark", AMB),
             ("Exhaust", "the blow", "Exhaust valve opens. The piston shoves the burned gas out.", "up", "out", "#c9c6bf")]
    for i, (name, nick, txt, mv, flow, gas) in enumerate(steps):
        px, py = 30 + (i % 2) * 300, 80 + (i // 2) * 450
        g += box(px, py, 280, 430, "#ffffff")
        g += num(px + 30, py + 34, i + 1, MAR, 18) + T(px + 58, py + 43, name, 26) + T(px + 58, py + 72, nick, 22, fill=INK2, weight=400)
        top = py + 140 if mv == "up" else py + 236  # piston top at the end of the stroke
        cx = px + 140
        g += f'<rect x="{px+72}" y="{py+130}" width="136" height="{top - py - 130}" fill="{gas}"/>'
        g += f'<path d="M{px+70} {py+128}V{py+300}M{px+210} {py+128}V{py+300}" stroke="{LINE}" stroke-width="6"/>'
        g += f'<rect x="{px+60}" y="{py+116}" width="160" height="14" fill="{LINE}"/>'
        for vx, opn in ((px + 96, flow == "in"), (px + 184, flow == "out")):
            d = 16 if opn else 0
            g += (f'<path d="M{vx} {py+92+d}V{py+128+d}" stroke="{INK}" stroke-width="5"/>'
                  f'<path d="M{vx-15} {py+128+d}H{vx+15}" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>')
        for sx in (cx - 16, cx + 16):
            g += f'<rect x="{sx-5}" y="{py+92}" width="10" height="26" rx="2" fill="{INK2}"/>'
        if flow == "spark":
            for sx in (cx - 16, cx + 16):
                g += f'<path d="M{sx} {py+134}l-9 12h8l-6 14 14 -18h-8l6 -8Z" fill="{RED}"/>'
        if flow == "in":
            g += arrow(px + 30, py + 96, px + 86, py + 136, TEAL, 5, 18) + T(px + 16, py + 92, "in", 22, fill=TEAL)
        if flow == "out":
            g += arrow(px + 194, py + 136, px + 252, py + 96, "#6f6a62", 5, 18) + T(px + 262, py + 92, "out", 22, "end", "#6f6a62")
        g += f'<rect x="{px+74}" y="{top}" width="132" height="40" rx="4" fill="#9aa4ad" stroke="{LINE}" stroke-width="3"/>'
        g += f'<path d="M{cx} {top+40}L{cx+(14 if mv=="up" else -14)} {py+318}" stroke="{LINE}" stroke-width="8" stroke-linecap="round"/>'
        g += f'<circle cx="{cx}" cy="{py+320}" r="18" fill="none" stroke="{LINE}" stroke-width="4"/>'
        ay = (py + 250, py + 180) if mv == "up" else (py + 180, py + 250)
        g += arrow(px + 244, ay[0], px + 244, ay[1], MAR, 6, 22)
        g += T(px + 20, py + 368, wrap(txt, 24), 22, fill=INK2, weight=400, lh=27)
    s, y = note(980, "The piston turns the crankshaft. The crankshaft turns the propeller. Each cylinder has two plugs, one fired by each magneto.", 44)
    g += s
    h = y + 26
    return card(h, g, "The four strokes"), h


DIAGRAMS["c2-fourstroke"] = c2_fourstroke


def c2_carbice():
    g = title("Inside a float carburetor")
    L, R = 150, 290
    vy = 330  # venturi, the narrowest point
    g += f'<path d="M{L} 110V260Q{L} {vy} {L+42} {vy}Q{L} {vy} {L} 400V530H{R}V400Q{R} {vy} {R-42} {vy}Q{R} {vy} {R} 260V110Z" fill="#e6f0f5"/>'
    g += f'<path d="M{L} 110V260Q{L} {vy} {L+42} {vy}Q{L} {vy} {L} 400V530" fill="none" stroke="{LINE}" stroke-width="6"/>'
    g += f'<path d="M{R} 110V260Q{R} {vy} {R-42} {vy}Q{R} {vy} {R} 400V530" fill="none" stroke="{LINE}" stroke-width="6"/>'
    # throttle valve, partly closed
    g += f'<path d="M{L+8} 236L{R-8} 204" stroke="{INK}" stroke-width="7" stroke-linecap="round"/><circle cx="{(L+R)/2}" cy="220" r="6" fill="{INK}"/>'
    for x, y, r in ((L + 44, vy - 4, 9), (L + 36, vy + 10, 8), (L + 40, vy - 18, 7), (R - 44, vy - 4, 9), (R - 36, vy + 10, 8), (R - 40, vy - 18, 7),
                    ((L + R) / 2 - 30, 232, 8), ((L + R) / 2 + 26, 206, 8), ((L + R) / 2 + 8, 216, 6), (L + 14, 250, 7), (R - 14, 196, 7)):
        g += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffffff" stroke="#7fb2cc" stroke-width="2.5"/>'
    # float bowl and fuel nozzle
    g += f'<rect x="20" y="380" width="100" height="120" rx="8" fill="#ffffff" stroke="{LINE}" stroke-width="4"/>'
    g += f'<rect x="24" y="430" width="92" height="66" rx="4" fill="#5aa7e0"/><rect x="40" y="414" width="44" height="22" rx="8" fill="#f3e6c8" stroke="{LINE}" stroke-width="2.5"/>'
    g += f'<path d="M100 480H{L+20}V{vy+6}" fill="none" stroke="#2f7fc0" stroke-width="6"/>'
    for dx, dy in ((10, -16), (22, -26), (6, -34), (28, -12)):
        g += f'<circle cx="{L+20+dx}" cy="{vy+dy}" r="3.5" fill="#2f7fc0"/>'
    g += T(70, 368, "Float bowl", 22, "middle", INK2, 400)
    g += arrow((L + R) / 2, 600, (L + R) / 2, 540, TEAL, 7, 22) + T((L + R) / 2 + 22, 590, "Air in", 24, "start", TEAL)
    g += arrow((L + R) / 2, 150, (L + R) / 2, 80, TEAL, 7, 22) + T((L + R) / 2 + 26, 98, "To the cylinders", 24, "start", TEAL)
    g += arrow(40, 600, L + 30, 548, AMB, 6, 22) + T(30, 636, "Carb heat: warm air from around the exhaust", 22, "start", INK)
    g += lead(330, 214, R - 30, 212) + T(340, 206, "Throttle valve", 24)
    g += lead(330, 300, R - 40, vy - 10) + T(340, 292, ["Venturi: air speeds", "up, pressure drops"], 24, lh=28)
    g += lead(330, 384, L + 36, vy - 30) + T(340, 380, ["Fuel sprays in and", "evaporates"], 24, lh=28)
    g += T(340, 462, ["Together they can drop", "the temperature 60 to", "70°F. Moisture freezes."], 24, fill=RED, lh=28)
    g += f'<circle cx="352" cy="568" r="9" fill="#ffffff" stroke="#7fb2cc" stroke-width="2.5"/>' + T(370, 576, "Ice", 24)
    s, y = rows(676, [("Most likely", "Below about 70°F (21°C) with relative humidity over 80 percent.", TEAL),
                      ("Still possible", "As warm as 100°F (38°C) with humidity down near 50 percent.", MAR),
                      ("Where it gets you", "Low power, like a long descent with the throttle mostly shut.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Carburetor ice"), h


DIAGRAMS["c2-carbice"] = c2_carbice


def c2_carbheat():
    g = title("Full carb heat, fixed pitch propeller")
    x0, x1, yt, yb = 70, 610, 90, 410
    g += f'<path d="M{x0} {yt}V{yb}H{x1}" fill="none" stroke="{INK}" stroke-width="3"/>'
    g += f'<text x="44" y="{(yt+yb)/2}" transform="rotate(-90 44 {(yt+yb)/2})" font-family="{FONT}" font-size="24" fill="{INK2}" text-anchor="middle">RPM</text>'
    g += T(x1, yb + 32, "time", 24, "end", INK2, 400)
    t0 = 200
    g += line(t0, yt, t0, yb, INK2, 2.5, "8 6") + T(t0 + 10, yt + 18, ["Carb heat", "full ON"], 22, "start", INK, lh=26)
    g += f'<path d="M{x0} 160H{t0}L{t0+20} 200H{x1}" fill="none" stroke="{TEAL}" stroke-width="6" stroke-linejoin="round"/>'
    g += T(x1, 188, "No ice: drops a little, stays", 23, "end", TEAL)
    pts = f"M{x0} 262L{t0} 300L{t0+18} 350"
    x, up = t0 + 18, True
    while x < 360:
        x += 12
        pts += f"L{x} {350 + (-14 if up else 14)}"
        up = not up
    pts += f"L380 352Q440 330 470 262L{x1} 248"
    g += f'<path d="{pts}" fill="none" stroke="{RED}" stroke-width="6" stroke-linejoin="round"/>'
    g += T(x0 + 8, 240, "Ice: RPM sags", 23, "start", RED)
    g += T(300, 398, "rougher as it melts", 22, "middle", RED, 400)
    g += T(x1, 236, "then RPM comes back up", 23, "end", RED)
    s, y = rows(470, [("First clue", "Fixed pitch, like Biscuit: RPM sags. Constant speed propeller: manifold pressure drops.", INK),
                      ("Leave it on", "All the way, through the rough part. Partial heat can make it worse.", RED),
                      ("Off for takeoff", "Carb heat costs power, up to 15 percent.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "What carb heat does to the RPM"), h


DIAGRAMS["c2-carbheat"] = c2_carbheat


def c2_pitotstatic():
    g = title("The pitot static system")
    g += f'<path d="M50 124H104" stroke="{LINE}" stroke-width="12" stroke-linecap="round"/>' + arrow(20, 124, 44, 124, TEAL, 4, 14)
    g += T(30, 100, "Pitot tube: ram air", 24, "start", TEAL)
    g += f'<circle cx="590" cy="150" r="12" fill="#ffffff" stroke="{LINE}" stroke-width="4"/><circle cx="590" cy="150" r="4" fill="{INK}"/>'
    g += T(610, 112, "Static port", 24, "end", MAR)
    g += f'<path d="M104 124H136V200" fill="none" stroke="{TEAL}" stroke-width="7"/>'
    g += f'<path d="M578 150H166V200M320 150V200M490 150V200" fill="none" stroke="{MAR}" stroke-width="7"/>'
    for cx, nm, a in ((150, "Airspeed", -60), (320, "Altimeter", 30), (490, "VSI", -90)):
        g += gauge(cx, 256, 54, nm, a)
    g += T(320, 384, "Airspeed uses both. Altimeter and VSI use static only.", 22, "middle", INK2, 400)
    s, y = rows(416, [("Pitot blocked, drain open", "Airspeed drops to zero.", TEAL),
                      ("Pitot and drain blocked", "Airspeed acts like an altimeter: higher as you climb, lower as you descend.", TEAL),
                      ("Static port blocked", "Altimeter freezes. VSI sits at zero. Airspeed reads low above that altitude, high below it.", MAR),
                      ("Alternate static, cabin air", "Altimeter a bit high, airspeed a bit fast, VSI jumps up for a moment.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "The pitot static system"), h


DIAGRAMS["c2-pitotstatic"] = c2_pitotstatic


def c2_altitudes():
    g = title("Five altitudes")
    g += sky(30, 76, 580, 380)
    sea, datum = 386, 424
    g += f'<path d="M30 {sea}H220L280 300H610V456H30Z" fill="#c9b98f"/><path d="M30 {sea}H220" stroke="#5aa7e0" stroke-width="6"/>'
    g += T(40, sea - 12, "Sea level", 22, "start", "#1f5f8f")
    g += line(30, datum, 610, datum, INK, 3, "12 8") + T(600, datum + 26, "Standard datum plane, 29.92", 22, "end", INK)
    ax, ay = 460, 150
    g += bis(ax, ay, 0.6)
    g += line(170, ay + 16, ax - 50, ay + 16, INK2, 2, "4 6")
    g += arrow(180, sea - 4, 180, ay + 18, TEAL, 6, 22) + T(168, 260, "True", 24, "end", TEAL)
    g += arrow(330, datum - 4, 330, ay + 18, INK, 6, 22) + T(342, 262, "Pressure", 24, "start", INK)
    g += arrow(560, 298, 560, ay + 30, MAR, 6, 22) + T(548, 250, "Absolute", 24, "end", MAR)
    s, y = rows(490, [("Indicated", "What the altimeter shows with the local setting in the window.", INK2),
                      ("Pressure", "What it shows with 29.92 set: height above the standard datum plane. Performance charts start here.", INK),
                      ("Density", "Pressure altitude corrected for nonstandard temperature. The altitude the airplane feels like it's at.", AMB),
                      ("True", "Your real height above sea level, MSL.", TEAL),
                      ("Absolute", "Your height above the ground under you. The altimeter never shows it.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Five altitudes"), h


DIAGRAMS["c2-altitudes"] = c2_altitudes


def c2_hilo():
    g = title("High to low, look out below")
    g += sky(30, 76, 580, 330)
    g += T(90, 128, "HIGH", 34, "middle", TEAL) + T(550, 128, "LOW", 34, "middle", RED)
    g += line(60, 200, 590, 200, TEAL, 3, "4 8") + T(330, 186, "where you think you are", 22, "middle", TEAL, 400)
    g += f'<path d="M60 206Q330 222 590 318" fill="none" stroke="{INK}" stroke-width="3" stroke-dasharray="12 8"/>'
    g += T(300, 296, ["where you really are,", "same altimeter reading"], 22, "middle", INK, 400, lh=26)
    g += bis(110, 204, 0.42, True)
    g += bis(500, 290, 0.42, True, 12)
    g += arrow(578, 210, 578, 300, RED, 6, 22)
    g += f'<path d="M30 380H610V406H30Z" fill="#c9b98f"/>'
    g += T(320, 368, "Same thing from warm air into colder air", 23, "middle", INK)
    s, y = rows(440, [("About 10 feet per hundredth", "A setting 0.30 inch stale is about 300 feet of air you don't have.", RED),
                      ("Keep it current", "Use a setting from a station within 100 NM, 91.121. Before takeoff the needles should sit close to field elevation.", TEAL),
                      ("No setting at all", "Dial in the field elevation.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "High to low, look out below"), h


DIAGRAMS["c2-hilo"] = c2_hilo


def c2_asi():
    g = title("Biscuit's airspeed markings, knots")
    X = lambda k: 40 + (k - 30) * 4
    g += f'<path d="M{X(30)} 300H{X(170)}" stroke="{INK}" stroke-width="3"/>'
    for k in range(30, 171, 10):
        g += line(X(k), 300, X(k), 312, INK, 3)
        if k % 20 == 10:
            g += T(X(k), 340, str(k), 22, "middle", INK2, 400)
    g += f'<rect x="{X(41)}" y="176" width="{X(85)-X(41)}" height="30" fill="#ffffff" stroke="{INK}" stroke-width="2.5"/>'
    g += f'<rect x="{X(47)}" y="226" width="{X(128)-X(47)}" height="44" fill="{GRN}"/>'
    g += f'<rect x="{X(128)}" y="226" width="{X(160)-X(128)}" height="44" fill="{AMB}"/>'
    g += f'<rect x="{X(160)-3}" y="160" width="7" height="140" fill="{RED}"/>'
    g += T(X(41), 118, ["VSO", "41"], 24, "middle", INK, lh=28) + line(X(41), 148, X(41), 174, INK, 2.5)
    g += T(X(85), 118, ["VFE", "85"], 24, "middle", INK, lh=28) + line(X(85), 148, X(85), 174, INK, 2.5)
    g += T(X(160), 118, ["VNE", "160"], 24, "middle", RED, lh=28)
    g += T(X(47), 392, ["VS1", "47"], 24, "middle", DARKER[GRN], lh=28) + line(X(47), 272, X(47), 366, DARKER[GRN], 2.5)
    g += T(X(128), 392, ["VNO", "128"], 24, "middle", DARKER[AMB], lh=28) + line(X(128), 272, X(128), 366, DARKER[AMB], 2.5)
    s, y = rows(460, [("White arc", "Flap operating range. Bottom: VSO, stall in landing configuration. Top: VFE, max flap extended speed.", INK2),
                      ("Green arc", "Normal operating range. Bottom: VS1, stall in a specified configuration, usually flaps up. Top: VNO, max structural cruising speed.", GRN),
                      ("Yellow arc", "Caution range. Smooth air only, and carefully.", AMB),
                      ("Red line", "VNE, never exceed.", RED),
                      ("Not marked", "VA, which changes with weight. VX and VY. They live in the POH.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Airspeed indicator markings"), h


DIAGRAMS["c2-asi"] = c2_asi


def c2_inspections():
    g = title("Aboard the airplane: AROW")
    tiles = [("A", "Airworthiness certificate", "displayed"), ("R", "Registration", "good for 7 years"), ("O", "Operating limitations", "POH, placards, markings"), ("W", "Weight and balance", "for this exact airplane")]
    for i, (L_, a, b) in enumerate(tiles):
        y = 76 + i * 72
        g += box(30, y, 580, 62, "#ffffff", TEAL, 3)
        g += T(64, y + 46, L_, 38, "middle", TEAL) + T(100, y + 40, a, 24) + T(600, y + 40, b, 22, "end", INK2, 400)
    g += title("In the logbooks", 404)
    s, y = rows(428, [("Annual, 91.409(a)", "Within the preceding 12 calendar months. Signed August 14, good through August 31 next year. Done by an A&P with an IA.", MAR),
                      ("100 hour, 91.409(b)", "Only when carrying people for hire, or giving instruction for hire in an airplane you provide. Up to 10 hours over to reach a shop, taken off the next one.", MAR),
                      ("ELT, 91.207", "Inspect every 12 calendar months. New battery after 1 cumulative hour of use or half its useful life.", TEAL),
                      ("Transponder, 91.413", "Every 24 calendar months.", TEAL),
                      ("Altimeter and static, 91.411", "Every 24 calendar months, required for IFR in controlled airspace.", INK2),
                      ("Airworthiness directives", "Mandatory. The records show the status of each one, 91.417.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Documents and inspections"), h


DIAGRAMS["c2-inspections"] = c2_inspections


# ======================= Chapter 3: weather school =======================
MONO = "Menlo, Consolas, 'Courier New', monospace"


def code(x, y, s, size=24, fill=INK, anchor="start"):
    return f'<text x="{x}" y="{y}" font-family="{MONO}" font-size="{size}" font-weight="700" fill="{fill}" text-anchor="{anchor}">{esc(s)}</text>'


def cloud(cx, cy, w, h, fill="#ffffff", stroke="#9fb3bf"):
    """A puffy cloud centered on (cx, cy)."""
    r = h / 2
    d = (f'M{cx - w/2} {cy + r}'
         f'Q{cx - w/2 - r*0.4} {cy} {cx - w/4} {cy - r*0.2}'
         f'Q{cx - w/4} {cy - r*1.2} {cx} {cy - r*0.8}'
         f'Q{cx + w/4} {cy - r*1.4} {cx + w/4 + r*0.2} {cy - r*0.1}'
         f'Q{cx + w/2 + r*0.5} {cy} {cx + w/2} {cy + r}Z')
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="3" stroke-linejoin="round"/>'


def c3_cloudbase():
    g = title("Where the cloud base comes from")
    X = lambda t: 90 + (t + 10) * 20
    Y = lambda h: 470 - h * 50   # h in thousands of feet AGL
    g += f'<path d="M90 {Y(7.4)}V470H{X(15)}" fill="none" stroke="{INK}" stroke-width="3"/>'
    for h in range(0, 8):
        g += line(82, Y(h), 90, Y(h), INK, 3) + T(76, Y(h) + 8, f"{h},000" if h else "0", 22, "end", INK2, 400)
    for t in (-10, -5, 0, 5, 10, 15):
        g += line(X(t), 470, X(t), 478, INK, 3) + T(X(t), 502, f"{t}", 22, "middle", INK2, 400)
    g += T(X(2.5), 534, "°C", 22, "middle", INK2, 400) + T(30, 92, "Feet above the ground", 22, "start", INK2, 400)
    g += cloud(X(-6) + 40, Y(6) - 18, 180, 56)
    g += line(90, Y(6), X(15), Y(6), INK2, 2, "6 6") + T(X(15) - 4, Y(6) - 10, "cloud base", 22, "end", INK2, 400)
    g += f'<path d="M{X(12)} {Y(0)}L{X(-6)} {Y(6)}" stroke="{RED}" stroke-width="6" stroke-linecap="round"/>'
    g += f'<path d="M{X(-3)} {Y(0)}L{X(-6)} {Y(6)}" stroke="{TEAL}" stroke-width="6" stroke-linecap="round"/>'
    g += f'<circle cx="{X(-6)}" cy="{Y(6)}" r="9" fill="{INK}"/>'
    g += T(604, 330, ["Temperature 12,", "cools 3° per 1,000"], 22, "end", RED, lh=26)
    g += T(250, 400, ["Dewpoint", "minus 3, drops", "0.5° per 1,000"], 22, "start", TEAL, lh=26)
    s, y = rows(560, [("Spread", "12 minus (minus 3) is 15°C. The two close about 2.5°C every 1,000 feet.", INK),
                      ("Divide by 2.5, times 1,000", "15 divided by 2.5 is 6, so about 6,000 feet AGL. In °F the PHAK divides by 4.4.", TEAL),
                      ("Make it MSL", "Add the field elevation: 6,000 plus 5,885 is about 11,900 MSL.", MAR)], 44)
    g += s
    s, y = note(y, "An estimate, best for puffy cumulus built by surface heating.", 44)
    g += s
    h = y + 26
    return card(h, g, "Cloud base estimate"), h


DIAGRAMS["c3-cloudbase"] = c3_cloudbase


def c3_fronts():
    g = title("Cold front and warm front, side views")
    # cold front: cold air bulldozes under warm air, steep edge, moving right
    y0 = 80
    g += f'<rect x="30" y="{y0}" width="580" height="270" rx="12" fill="#f6e3dc"/>'
    g += f'<path d="M30 {y0+250}V{y0+70}Q250 {y0+80} 330 {y0+180}Q350 {y0+230} 380 {y0+250}Z" fill="#cfe3ee"/>'
    g += f'<path d="M30 {y0+250}H610" stroke="#8a7a55" stroke-width="5"/>'
    g += (f'<path d="M350 {y0+160}Q336 {y0+120} 368 {y0+100}L372 {y0+66}H326Q360 {y0+44} 410 {y0+42}Q470 {y0+42} 504 {y0+66}H450L454 {y0+100}'
          f'Q478 {y0+124} 462 {y0+160}Z" fill="#ffffff" stroke="#9fb3bf" stroke-width="3" stroke-linejoin="round"/>')
    for x in (380, 400, 420):
        g += line(x, y0 + 168, x - 8, y0 + 230, "#2f7fc0", 3, "6 6")
    g += arrow(160, y0 + 200, 290, y0 + 200, TEAL, 7, 22)
    g += arrow(420, y0 + 230, 460, y0 + 110, RED, 5, 18)
    g += T(50, y0 + 40, "Cold front", 28, "start", TEAL) + T(50, y0 + 150, "Cold air", 24, "start", TEAL)
    g += T(590, y0 + 160, ["Warm air", "shoved up"], 24, "end", RED, lh=28)
    s, y = rows(y0 + 284, [("Cold front", "Fast, 25 to 30 mph. Steep edge. Unstable air gives a line of showers and storms right on it. Behind it: colder, pressure up, gusty, clearing.", TEAL)], 44)
    g += s
    # warm front: warm air rides up a long gentle ramp of cold air, moving right
    y0 = y + 6
    g += f'<rect x="30" y="{y0}" width="580" height="270" rx="12" fill="#f6e3dc"/>'
    g += f'<path d="M180 {y0+250}Q400 {y0+190} 610 {y0+90}V{y0+250}Z" fill="#cfe3ee"/>'
    g += f'<path d="M30 {y0+250}H610" stroke="#8a7a55" stroke-width="5"/>'
    for x, yy, w in ((300, 196, 180), (420, 150, 220), (520, 104, 160)):
        g += f'<rect x="{x - w/2}" y="{y0 + yy - 22}" width="{w}" height="26" rx="13" fill="#ffffff" stroke="#9fb3bf" stroke-width="3"/>'
    for x in (270, 290, 310, 330):
        g += line(x, y0 + 210, x - 6, y0 + 244, "#2f7fc0", 3, "4 6")
    g += arrow(60, y0 + 220, 160, y0 + 200, RED, 7, 22)
    g += arrow(420, y0 + 230, 520, y0 + 230, TEAL, 5, 18)
    g += T(50, y0 + 40, "Warm front", 28, "start", RED) + T(50, y0 + 150, "Warm air", 24, "start", RED)
    g += T(590, y0 + 212, "Cold air", 24, "end", TEAL)
    s, y = rows(y0 + 284, [("Warm front", "Slow, 10 to 25 mph. Gentle slope. Weather shows up far ahead: layers of gray, drizzle, fog, poor visibility. In summer, storms can hide in the layers.", RED)], 44)
    g += s
    s, y = note(y, "Every front: the wind shifts. Pressure drops as it comes in and rises after.", 44)
    g += s
    h = y + 26
    return card(h, g, "Cold and warm fronts"), h


DIAGRAMS["c3-fronts"] = c3_fronts


def c3_metar():
    g = title("This morning's METAR, decoded")
    groups = [("KAPA", "Centennial Airport"),
              ("141153Z", "The 14th, at 1153 Zulu"),
              ("31016G27KT", "Wind from 310° TRUE, 16 knots, gusting 27"),
              ("10SM", "Visibility 10 statute miles"),
              ("FEW080", "A few clouds at 8,000 ft AGL"),
              ("SCT120", "Scattered at 12,000 ft AGL. No ceiling: FEW and SCT don't count"),
              ("12/M03", "Temperature 12°C, dewpoint minus 3°C"),
              ("A3002", "Altimeter setting 30.02"),
              ("RMK AO2", "Remarks. Automated station that can tell rain from snow"),
              ("PK WND 31031/1128", "Peak wind 310° at 31 knots, at 1128 Zulu"),
              ("SLP148", "Sea level pressure 1014.8 millibars"),
              ("T01171028", "Temperature 11.7°C, dewpoint minus 2.8°C")]
    y = 80
    for c, m in groups:
        ls = wrap(m, 25)
        h = max(52, 20 + 28 * len(ls))
        cw = 270
        g += f'<rect x="30" y="{y}" width="{cw}" height="{h}" rx="8" fill="{DK}"/>'
        g += code(44, y + 34, c, 22 if len(c) > 14 else 24, "#ffffff")
        g += T(316, y + 32, ls, 22, fill=INK, weight=400, lh=28)
        y += h + 10
    y += 14
    g += T(30, y + 10, "Sky cover, in eighths of the sky", 24)
    y += 30
    for i, (c, e, k) in enumerate((("FEW", "1 to 2", 1.5), ("SCT", "3 to 4", 3.5), ("BKN", "5 to 7", 6), ("OVC", "8", 8))):
        cx = 102 + i * 145
        cy = y + 50
        g += f'<circle cx="{cx}" cy="{cy}" r="34" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
        a = 2 * math.pi * k / 8
        if k >= 8:
            g += f'<circle cx="{cx}" cy="{cy}" r="34" fill="{INK2}"/>'
        else:
            x2, y2 = cx + 34 * math.sin(a), cy - 34 * math.cos(a)
            g += f'<path d="M{cx} {cy}V{cy-34}A34 34 0 {1 if a > math.pi else 0} 1 {x2:.1f} {y2:.1f}Z" fill="{INK2}"/>'
        g += code(cx, cy + 74, c, 24, INK, "middle") + T(cx, cy + 102, e, 22, "middle", INK2, 400)
    y += 166
    s, y = note(y, "Ceiling: the lowest BKN or OVC layer, or a vertical visibility like VV002. Heights are hundreds of feet AGL.", 44)
    g += s
    h = y + 26
    return card(h, g, "METAR decoded"), h


DIAGRAMS["c3-metar"] = c3_metar


def c3_taf():
    g = title("TAF KAPA 141120Z 1412/1512")
    x0, x1 = 50, 590
    X = lambda hr: x0 + (x1 - x0) * hr / 24   # hours after 14th 12Z
    yb = 150
    segs = [(0, 4, TEAL, "1"), (4, 14, MAR, "2"), (14, 24, INK2, "3")]
    for a, b, c, n in segs:
        g += f'<rect x="{X(a)+2}" y="{yb}" width="{X(b)-X(a)-4}" height="64" rx="8" fill="{c}"/>' + T((X(a) + X(b)) / 2, yb + 43, n, 30, "middle", "#ffffff")
    for hr, z, loc in ((0, "14 12Z", "6 AM"), (4, "1600Z", "10 AM"), (14, "15 02Z", "8 PM"), (24, "15 12Z", "6 AM")):
        g += line(X(hr), yb - (14 if hr == 4 else 8), X(hr), yb + 84, INK, 3)
        an = "start" if hr == 0 else ("end" if hr == 24 else "middle")
        ty = yb - 48 if hr == 4 else yb + 112
        g += T(X(hr), ty, z, 22, an, INK) + T(X(hr), ty + 28, loc, 22, an, INK2, 400)
    g += T(30, yb + 176, "Zulu on top, Mountain Daylight Time below: subtract 6.", 22, "start", INK2, 400)
    y = yb + 206
    lines_ = [("1  The first line, 12Z to 16Z", "31016G27KT P6SM FEW080 SCT120", "Wind 310 true at 16, gusting 27. More than 6 miles.", TEAL),
              ("2  FM141600, from 10 AM local", "32020G32KT P6SM SCT100", "A new, complete forecast. Everything before it is thrown out.", MAR),
              ("3  FM150200, from 8 PM local", "33010KT P6SM SKC", "Calmer, sky clear, until the TAF ends at 6 AM.", INK2)]
    for lab, c, m, col in lines_:
        g += f'<rect x="30" y="{y}" width="12" height="122" rx="4" fill="{col}"/>'
        g += T(56, y + 26, lab, 24, fill=col) + code(56, y + 60, c, 22) + T(56, y + 94, wrap(m, 44), 22, fill=INK2, weight=400, lh=26)
        y += 140
    s, y = rows(y + 4, [("TEMPO", "Temporary changes, each under an hour, together less than half the period. Lists only what changes.", AMB),
                        ("PROB30", "A 30 percent chance, used only for thunderstorms or precipitation.", AMB),
                        ("Winter", "Mountain Standard Time: subtract 7.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "TAF timeline"), h


DIAGRAMS["c3-taf"] = c3_taf


def c3_tstorm():
    g = title("A thunderstorm cell's three stages")
    cols = [("Cumulus", "All updraft, sometimes over 3,000 feet a minute.", "cu"),
            ("Mature", "Starts when rain hits the ground. Up and downdrafts, a gust front. Hazards peak.", "ma"),
            ("Dissipating", "Mostly downdrafts. Rain tapers off. An anvil is what's left.", "di")]
    gy = 420
    for i, (nm, txt, k) in enumerate(cols):
        x = 30 + i * 196
        cx = x + 92
        g += f'<rect x="{x}" y="76" width="184" height="{gy - 76 + 14}" rx="10" fill="#dbe7ee"/>'
        g += f'<rect x="{x}" y="{gy}" width="184" height="14" fill="#c9b98f"/>'
        if k == "cu":
            g += f'<path d="M{cx-60} 330Q{cx-70} 250 {cx-30} 230Q{cx-40} 170 {cx} 160Q{cx+40} 170 {cx+30} 230Q{cx+70} 250 {cx+60} 330Z" fill="#ffffff" stroke="#9fb3bf" stroke-width="3"/>'
            for dx in (-26, 0, 26):
                g += arrow(cx + dx, 318, cx + dx, 214, RED, 5, 16)
        elif k == "ma":
            g += f'<path d="M{cx-70} 300Q{cx-80} 200 {cx-40} 170Q{cx-50} 120 {cx-60} 108H{cx+80}Q{cx+50} 120 {cx+40} 170Q{cx+80} 200 {cx+70} 300Z" fill="#e9eef1" stroke="#9fb3bf" stroke-width="3"/>'
            g += arrow(cx - 30, 290, cx - 30, 160, RED, 5, 16) + arrow(cx + 28, 160, cx + 28, 290, "#2f7fc0", 5, 16)
            for xx in range(int(cx) - 2, int(cx) + 60, 10):
                g += line(xx, 304, xx - 6, gy - 4, "#2f7fc0", 2.5, "5 6")
            g += arrow(cx + 40, gy - 14, cx + 88, gy - 14, "#2f7fc0", 4, 14) + arrow(cx - 6, gy - 14, cx - 70, gy - 14, "#2f7fc0", 4, 14)
        else:
            g += f'<path d="M{cx-50} 290Q{cx-60} 220 {cx-30} 190L{cx-20} 140Q{cx-70} 128 {cx-80} 112H{cx+84}Q{cx+60} 128 {cx+20} 140L{cx+30} 190Q{cx+60} 220 {cx+50} 290Z" fill="#eef1f3" stroke="#9fb3bf" stroke-width="3"/>'
            g += arrow(cx - 14, 170, cx - 14, 286, "#2f7fc0", 5, 16) + arrow(cx + 16, 170, cx + 16, 286, "#2f7fc0", 5, 16)
            for xx in (cx - 20, cx, cx + 20):
                g += line(xx, 296, xx - 4, 340, "#2f7fc0", 2.5, "5 6")
        g += num(x + 24, 104, i + 1, MAR, 16)
        g += T(cx, gy + 52, nm, 25, "middle")
        g += T(x + 6, gy + 84, wrap(txt, 16), 22, "start", INK2, 400, lh=26)
    y = gy + 84 + 26 * max(len(wrap(c[1], 16)) for c in cols) + 6
    g += (f'<rect x="30" y="{y}" width="26" height="10" fill="{RED}"/>' + T(66, y + 12, "Updraft", 22, "start", INK2, 400)
          + f'<rect x="220" y="{y}" width="26" height="10" fill="#2f7fc0"/>' + T(256, y + 12, "Downdraft, rain", 22, "start", INK2, 400))
    s, y = note(y + 36, "A single cell lives about 30 minutes. It needs moisture, unstable air, and something to lift it.", 44)
    g += s
    h = y + 26
    return card(h, g, "Thunderstorm life cycle"), h


DIAGRAMS["c3-tstorm"] = c3_tstorm


def c3_microburst():
    g = title("A microburst on final")
    g += sky(30, 76, 580, 400)
    gy = 450
    g += f'<rect x="30" y="{gy}" width="580" height="26" fill="#c9b98f"/>'
    g += f'<rect x="530" y="{gy - 6}" width="80" height="8" fill="#55606a"/>' + T(570, gy + 44, "Runway", 22, "middle", INK2, 400)
    g += cloud(300, 110, 250, 60, "#c7d0d6", "#8a9aa5")
    # the downdraft column and its outflow along the ground
    for dx in (-30, 0, 30):
        g += arrow(300 + dx, 150, 300 + dx, 330, "#2f7fc0", 6, 18)
    g += f'<path d="M270 340Q260 {gy-20} 170 {gy-24}" fill="none" stroke="#2f7fc0" stroke-width="6"/>' + head(200, gy - 24, 150, gy - 24, "#2f7fc0", 18)
    g += f'<path d="M330 340Q340 {gy-20} 430 {gy-24}" fill="none" stroke="#2f7fc0" stroke-width="6"/>' + head(400, gy - 24, 450, gy - 24, "#2f7fc0", 18)
    # the intended glidepath and what the airplane does
    g += line(40, 210, 540, gy - 4, INK2, 3, "12 8")
    g += f'<path d="M40 210Q150 230 190 225Q260 220 300 290Q340 360 380 410" fill="none" stroke="{RED}" stroke-width="5"/>'
    g += bis(60, 208, 0.36, True, -6)
    for n, x, y in ((1, 176, 196), (2, 312, 266), (3, 400, 384)):
        g += num(x, y, n, MAR, 18)
    s, y = rows(500, [("1  Headwind", "The outflow meets you head on. Airspeed and climb jump up. The airplane feels great.", TEAL),
                      ("2  Downdraft", "The column pushes you down, up to 6,000 feet a minute.", "#2f7fc0"),
                      ("3  Tailwind", "The outflow is behind you now. It eats your airspeed, close to the ground.", RED)], 44)
    g += s
    s, y = note(y, "Usually under 2.5 miles across, 5 to 15 minutes long. On dry days the only warning may be virga or a ring of dust.", 44)
    g += s
    h = y + 26
    return card(h, g, "Microburst"), h


DIAGRAMS["c3-microburst"] = c3_microburst


def c3_wave():
    g = title("Mountain wave, downwind of the ridge")
    g += sky(30, 76, 580, 420)
    gy = 470
    # mountains at left, plains at right
    g += f'<path d="M30 {gy}L60 340L110 260L150 300L190 {gy - 30}L250 {gy}H610V496H30Z" fill="#8a7d66"/>'
    g += f'<rect x="30" y="{gy}" width="580" height="26" fill="#c9b98f"/>'
    # wind and the wave streamlines
    g += arrow(40, 196, 120, 196, INK, 7, 22) + T(40, 176, "Strong wind", 22, "start", INK)
    for k, base in enumerate((196, 240, 280)):
        amp = 30 - k * 6
        pts = []
        for x in range(130, 611, 4):
            f = min(1, max(0, (x - 150) / 160))
            pts.append((x, base - f * amp * math.cos(2 * math.pi * (x - 370) / 110) + (1 - f) * 0))
        d = "M" + "L".join(f"{x} {y:.1f}" for x, y in pts)
        g += f'<path d="{d}" fill="none" stroke="{TEAL}" stroke-width="3"/>'
    # cap cloud, lenticulars at the crests, rotor under the first crest
    g += f'<path d="M80 262Q110 236 150 252Q180 250 196 286Q150 280 120 290Q90 290 80 262Z" fill="#ffffff" stroke="#9fb3bf" stroke-width="3"/>'
    for x in (370, 480):
        g += f'<ellipse cx="{x}" cy="160" rx="46" ry="14" fill="#ffffff" stroke="#9fb3bf" stroke-width="3"/>'
        g += f'<ellipse cx="{x}" cy="142" rx="34" ry="10" fill="#ffffff" stroke="#9fb3bf" stroke-width="3"/>'
    g += f'<path d="M330 380q-16 -20 6 -32q20 -12 36 4q26 -4 22 22q8 22 -18 24q-20 16 -36 0q-26 4 -10 -18Z" fill="#e3e7ea" stroke="#9fb3bf" stroke-width="3" stroke-dasharray="6 4"/>'
    g += loop(352, 382, 74, 40, 200, 520, RED, 5, 18)
    g += arrow(232, 300, 254, 410, RED, 6, 22)
    # labels
    g += lead(140, 330, 132, 272) + T(40, 360, ["Cap cloud", "on the ridge"], 22, "start", INK, lh=26)
    g += T(600, 112, "Lenticulars: smooth, lens shaped", 22, "end", INK)
    g += T(444, 372, ["Rotor: severe", "turbulence or", "worse"], 22, "start", RED, lh=26)
    g += T(262, 446, "Sink", 22, "start", RED)
    s, y = rows(520, [("Lenticulars", "Parked in one spot in a gale, sometimes stacked like plates. They mark the wave crests.", TEAL),
                      ("Rotor", "A tumbling roll of air under the crests, down near ridge height on the downwind side.", RED),
                      ("Lee side sink", "Can beat anything Biscuit has for climb.", MAR),
                      ("ACSL in a METAR", "The observer saw lenticulars that way. A dry day has the same wave and no clouds.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Mountain wave"), h


DIAGRAMS["c3-wave"] = c3_wave


# ======================= Chapter 4: airspace =======================
BLUE = "#2b5fa8"      # Class B and D on the chart
MAG = "#a2357a"       # Class C and E on the chart


def c4_airspace():
    g = title("The classes, side view, not to scale")
    gy = 520
    Y = {"fl600": 84, "a": 140, "b": 210, "c": 350, "d": 410, "e12": 462, "e7": 484}
    g += f'<rect x="30" y="{Y["fl600"]}" width="580" height="{Y["a"]-Y["fl600"]}" fill="#d9d4e6"/>'
    g += T(320, Y["a"] - 18, "A   18,000 MSL up to FL600, IFR only", 24, "middle")
    g += f'<rect x="30" y="{Y["a"]}" width="580" height="{gy-Y["a"]}" fill="#f4e4ee"/>'
    g += f'<rect x="30" y="{Y["e12"]}" width="580" height="{gy-Y["e12"]}" fill="#e6edd8"/>'
    # Class E down to 700 AGL around the Class D airport, and its vignette edge
    g += f'<rect x="420" y="{Y["e12"]-1}" width="170" height="{Y["e7"]-Y["e12"]+1}" fill="#f4e4ee"/>'
    g += f'<path d="M420 {Y["e7"]}H590" stroke="{MAG}" stroke-width="3" stroke-dasharray="3 5"/>'
    # Class B: upside down wedding cake
    g += (f'<path d="M40 {Y["b"]+110}H64V{Y["b"]+200}H96V{gy}H176V{Y["b"]+200}H208V{Y["b"]+110}H232V{Y["b"]}H40Z" '
          f'fill="#d6e2f3" stroke="{BLUE}" stroke-width="4"/>')
    g += T(136, Y["b"] + 70, "B", 40, "middle", BLUE)
    # Class C
    g += f'<path d="M262 {Y["e12"]}H300V{gy}H362V{Y["e12"]}H400V{Y["c"]}H262Z" fill="#f0d2e3" stroke="{MAG}" stroke-width="4"/>'
    g += T(331, Y["c"] + 58, "C", 40, "middle", MAG)
    # Class D, dashed blue, with a tower
    g += f'<rect x="470" y="{Y["d"]}" width="70" height="{gy-Y["d"]}" fill="#dfe8f4" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 7"/>'
    g += T(505, Y["d"] + 46, "D", 40, "middle", BLUE)
    g += T(470, 290, "E", 40, "middle", MAG)
    g += T(430, gy - 14, "G", 30, "middle", DARKER[GRN]) + T(240, gy - 14, "G", 30, "middle", DARKER[GRN]) + T(590, gy - 14, "G", 30, "middle", DARKER[GRN])
    g += f'<rect x="30" y="{gy}" width="580" height="14" fill="#c9b98f"/>'
    s, y = rows(gy + 40, [("Class A", "18,000 MSL up to and including FL600. IFR only, not drawn on the sectional.", "#6a5a9a"),
                          ("Class B", "Busiest airports. Surface area plus wider, higher shelves. Solid blue. Clearance required.", BLUE),
                          ("Class C", "Usually a 5 nautical mile core from the surface and a 10 nautical mile shelf from 1,200, both to 4,000 above the airport. Solid magenta.", MAG),
                          ("Class D", "Usually surface to 2,500 above an airport with a working tower. Dashed blue.", BLUE),
                          ("Class E", "The rest of controlled airspace. Floor 1,200 AGL over most of the country, 700 AGL near instrument approaches (magenta vignette), the surface (dashed magenta), or 14,500 MSL where nothing else is charted.", MAG),
                          ("Class G", "Uncontrolled, from the ground up to the Class E floor. The weather minimums and Part 91 still apply.", GRN)], 44)
    g += s
    h = y + 12
    return card(h, g, "Airspace classes"), h


DIAGRAMS["c4-airspace"] = c4_airspace


def c4_centennial():
    g = title("Over Centennial")
    Y = lambda ft: round(540 - (ft - 5600) * 0.16)
    gy = Y(5885)
    g += sky(30, 76, 580, gy - 76)
    # Class B shelf from 8,000 up
    g += f'<rect x="30" y="76" width="580" height="{Y(8000)-76}" fill="#c7d7ee"/><path d="M30 {Y(8000)}H610" stroke="{BLUE}" stroke-width="5"/>'
    g += T(320, Y(8000) - 22, "Denver Class B: floor 8,000 MSL", 26, "middle", BLUE)
    # Class D to just under 8,000
    g += f'<rect x="250" y="{Y(8000)+8}" width="260" height="{gy-Y(8000)-8}" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="12 8"/>'
    g += T(380, Y(7400), ["Class D", "surface up to but", "not including 8,000"], 23, "middle", BLUE, lh=28)
    # Abby's 300 foot rule
    g += line(30, Y(7700), 610, Y(7700), RED, 3, "6 6") + T(606, Y(7700) - 10, "7,700: 300 below the floor", 22, "end", RED)
    # ground and runway
    g += f'<rect x="30" y="{gy}" width="580" height="40" fill="#c9b98f"/><rect x="270" y="{gy+12}" width="220" height="12" fill="#55606a"/>'
    g += T(610, gy + 30, "Field 5,885", 22, "end", INK)
    g += arrow(110, gy - 4, 110, Y(8000) + 6, MAR, 6, 22) + arrow(110, Y(8000) + 10, 110, gy - 8, MAR, 6, 22)
    g += T(124, Y(6900), ["about", "2,100", "feet"], 24, "start", MAR, lh=28)
    s, y = rows(gy + 70, [("The chart", "The Class B fraction's bottom number, 80, is the floor in hundreds of feet MSL. The Class D box, minus 80, means up to but not including 8,000.", BLUE),
                          ("The words", "Into Class B takes a clearance: your call sign and cleared into, or through, the Bravo. Radar contact, a squawk code, and flight following are not clearances.", RED),
                          ("The equipment", "Two way radio, Mode C transponder, ADS-B Out. A student needs a 61.95 endorsement within 90 days.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Centennial under the Denver Class B"), h


DIAGRAMS["c4-centennial"] = c4_centennial


def c4_established():
    g = title("Is communication established?")
    cases = [("Cessna Four Seven Niner One Echo, standby.", "Established: go in", DARKER[GRN], "It used your call sign."),
             ("Aircraft calling Eagle Tower, standby.", "Not established: stay out", RED, "No call sign."),
             ("Cessna Niner One Echo, remain outside the Class Delta.", "Established: stay out", RED, "Told to remain outside.")]
    y = 84
    for said, verdict, c, why in cases:
        ls = wrap(said, 34)
        bh = 30 + 30 * len(ls)
        g += f'<path d="M80 {y}H600V{y+bh}H112L84 {y+bh+18}L90 {y+bh}H80Z" fill="#ffffff" stroke="{EDGE}" stroke-width="2.5" stroke-linejoin="round"/>'
        g += T(30, y + 34, "ATC", 22, "start", INK2)
        g += T(98, y + 36, ls, 24, "start", INK, 700, lh=30)
        y += bh + 30
        g += chip(80, y, 300, 44, c, verdict, "#ffffff", 22)
        g += T(396, y + 30, wrap(why, 17), 22, "start", INK2, 400, lh=26)
        y += 76
    s, y = note(y, "Established means the controller answered with your call sign. Class C and Class D both need it before you enter.", 44)
    g += s
    h = y + 26
    return card(h, g, "Establishing two way communication"), h


DIAGRAMS["c4-established"] = c4_established


def c4_vfrmins():
    g = title("Basic VFR weather minimums, 91.155")
    # the cloud clearance picture: 500 below, 1,000 above, 2,000 horizontal
    cx, cy = 320, 200
    g += sky(30, 76, 580, 250)
    g += cloud(cx, cy, 190, 70)
    g += f'<rect x="{cx-140}" y="{cy-100}" width="280" height="180" fill="none" stroke="{RED}" stroke-width="3" stroke-dasharray="10 7"/>'
    g += arrow(cx, cy - 34, cx, cy - 96, RED, 4, 14) + T(cx + 10, cy - 62, "1,000 above", 22, "start", RED)
    g += arrow(cx, cy + 38, cx, cy + 76, RED, 4, 14) + T(cx + 10, cy + 70, "500 below", 22, "start", RED)
    g += arrow(cx + 100, cy + 8, cx + 136, cy + 8, RED, 4, 14) + T(cx + 150, cy + 16, "2,000", 22, "start", RED)
    g += arrow(cx - 100, cy + 8, cx - 136, cy + 8, RED, 4, 14) + T(cx - 150, cy + 16, "2,000", 22, "end", RED)
    g += T(320, 314, "3 miles visibility: three one five two", 23, "middle", INK)
    rows_ = [("Class B", "3 SM", "Clear of clouds", BLUE),
             ("Class C, D, and E below 10,000 MSL", "3 SM", "500 below, 1,000 above, 2,000 horizontal", MAG),
             ("Class E at or above 10,000 MSL", "5 SM", "1,000 below, 1,000 above, 1 SM horizontal", MAG),
             ("Class G, 1,200 AGL or less, day", "1 SM", "Clear of clouds", GRN),
             ("Class G, 1,200 AGL or less, night", "3 SM", "500 below, 1,000 above, 2,000 horizontal. Pattern within half a mile of the runway: 1 SM, clear of clouds", GRN),
             ("Class G, above 1,200 AGL, below 10,000 MSL", "Day 1 SM, night 3 SM", "500 below, 1,000 above, 2,000 horizontal", GRN),
             ("Class G, above 1,200 AGL, at or above 10,000 MSL", "5 SM", "1,000 below, 1,000 above, 1 SM horizontal", GRN)]
    y = 350
    g += T(44, y + 20, "Airspace", 22, "start", INK2) + T(300, y + 20, "Visibility", 22, "start", INK2) + T(420, y + 20, "Clouds", 22, "start", INK2)
    y += 34
    for i, (a, v, c, col) in enumerate(rows_):
        la, lv, lc = wrap(a, 18), wrap(v, 9), wrap(c, 15)
        n = max(len(la), len(lv), len(lc))
        h = 20 + 27 * n
        g += f'<rect x="30" y="{y}" width="580" height="{h}" fill="{"#ffffff" if i % 2 == 0 else PANEL}"/><rect x="30" y="{y}" width="8" height="{h}" fill="{col}"/>'
        g += T(48, y + 31, la, 22, "start", INK, 700, lh=27) + T(300, y + 31, lv, 22, "start", INK, 700, lh=27) + T(420, y + 31, lc, 22, "start", INK2, 400, lh=27)
        y += h
    s, y = note(y + 20, "The 1,200 foot break is above the surface. The 10,000 foot break is MSL.", 44)
    g += s
    h = y + 26
    return card(h, g, "VFR weather minimums"), h


DIAGRAMS["c4-vfrmins"] = c4_vfrmins


def c4_symbols():
    g = title("Three things on the sectional")
    # obstruction
    y = 80
    g += box(30, y, 580, 200, "#ffffff")
    g += f'<path d="M110 {y+170}L130 {y+60}L150 {y+170}M120 {y+115}H140" fill="none" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="130" cy="{y+56}" r="6" fill="{INK}"/>'
    g += T(170, y + 96, "2049", 34, "start", INK) + T(170, y + 136, "(549)", 26, "start", INK2, 400)
    g += T(310, y + 50, "Tower or antenna", 25) + T(310, y + 84, ["Bold: top of it, feet", "MSL. In parentheses:", "its height above the", "ground."], 22, "start", INK2, 400, lh=27)
    # maximum elevation figure
    y = 300
    g += box(30, y, 580, 170, "#ffffff")
    g += f'<path d="M50 {y+20}H270V{y+150}H50Z" fill="none" stroke="{LINE}" stroke-width="2" stroke-dasharray="8 6"/>'
    g += T(120, y + 112, "12", 72, "middle", BLUE) + T(176, y + 80, "5", 40, "start", BLUE)
    g += T(310, y + 44, ["Maximum elevation", "figure"], 25, lh=28) + T(310, y + 100, ["12,500 MSL: the highest", "thing in the square,", "plus margin."], 22, "start", INK2, 400, lh=25)
    # airport data block, an example
    y = 490
    g += box(30, y, 580, 300, "#ffffff")
    g += T(60, y + 48, "TOWN MUNI (ABC)", 26, "start", MAG)
    g += code(60, y + 86, "4920 L 55 122.8", 26, MAG)
    g += f'<circle cx="{60 + 15.6*15 + 20}" cy="{y + 77}" r="14" fill="{MAG}"/>' + T(60 + 15.6 * 15 + 20, y + 85, "C", 22, "middle", "#ffffff")
    items = [(91, "Elevation, feet MSL"), (146, "L: lit sunset to sunrise"), (185, "Longest runway, 5,500 ft"), (255, "CTAF: the circled C")]
    yy = y + 140
    for i, (px, t) in enumerate(items):
        g += f'<path d="M{px} {y+96}V{yy - 8 + i*36}H330" fill="none" stroke="{INK2}" stroke-width="2.5"/><circle cx="{px}" cy="{y+96}" r="4.5" fill="{INK2}"/>'
        g += T(340, yy + i * 36, t, 22, "start", INK, 400)
    g += T(60, y + 280, "An example. A towered field adds its tower frequency.", 22, "start", INK2, 400)
    h = 820
    return card(h, g, "Sectional chart symbols"), h


DIAGRAMS["c4-symbols"] = c4_symbols


def light(cx, cy, colors, flashing):
    """A light gun signal: one color, or two halves for alternating. Flashing gets rays."""
    g = ''
    if flashing:
        for k in range(8):
            a = math.radians(k * 45)
            g += line(round(cx + 26 * math.cos(a)), round(cy + 26 * math.sin(a)), round(cx + 36 * math.cos(a)), round(cy + 36 * math.sin(a)), colors[0] if colors[0] != "#ffffff" else INK2, 3)
    if len(colors) == 1:
        g += f'<circle cx="{cx}" cy="{cy}" r="20" fill="{colors[0]}" stroke="{INK}" stroke-width="2"/>'
    else:
        g += (f'<path d="M{cx} {cy-20}A20 20 0 0 0 {cx} {cy+20}Z" fill="{colors[0]}"/><path d="M{cx} {cy-20}A20 20 0 0 1 {cx} {cy+20}Z" fill="{colors[1]}"/>'
              f'<circle cx="{cx}" cy="{cy}" r="20" fill="none" stroke="{INK}" stroke-width="2"/>')
    return g


def c4_lightgun():
    g = title("Light gun signals, 91.125")
    G_, R_ = "#2e9a55", "#d03a2f"
    sig = [("Steady green", [G_], False, "Cleared for takeoff", "Cleared to land"),
           ("Flashing green", [G_], True, "Cleared to taxi", "Return for landing, steady green to follow"),
           ("Steady red", [R_], False, "Stop", "Give way, keep circling"),
           ("Flashing red", [R_], True, "Taxi clear of the runway in use", "Airport unsafe, do not land"),
           ("Flashing white", ["#ffffff"], True, "Return to starting point on airport", "No meaning"),
           ("Alternating red and green", [R_, G_], False, "Exercise extreme caution", "Exercise extreme caution")]
    y = 80
    g += T(232, y + 20, "On the ground", 23, "start", MAR) + T(428, y + 20, "In the air", 23, "start", TEAL)
    y += 36
    for i, (nm, cols, fl, gr, air) in enumerate(sig):
        lg, la, ln = wrap(gr, 14), wrap(air, 14), wrap(nm, 10)
        n = max(len(lg), len(la), len(ln))
        h = max(96, 22 + 28 * n)
        g += f'<rect x="30" y="{y}" width="580" height="{h}" fill="{"#ffffff" if i % 2 == 0 else PANEL}"/>'
        g += light(62, y + h / 2, cols, fl)
        g += T(102, y + 34, ln, 22, "start", INK, 700, lh=26)
        g += T(232, y + 34, lg, 22, "start", INK, 400, lh=28) + T(428, y + 34, la, 22, "start", INK, 400, lh=28)
        y += h
    g += line(224, 116, 224, y, EDGE, 2) + line(420, 116, 420, y, EDGE, 2)
    s, y = rows(y + 24, [("Acknowledge", "In the air by day, rock your wings. On the ground by day, move the ailerons or rudder. At night, blink the landing or nav lights.", INK),
                         ("The trap", "Flashing green means taxi on the ground and return for landing in the air.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Light gun signals"), h


DIAGRAMS["c4-lightgun"] = c4_lightgun


# ======================= Chapter 5: performance =======================
def c5_pa():
    g = title("Pressure altitude from the altimeter setting")
    s, y = note(76, ["Field elevation + (29.92 minus setting) × 1,000"], 50, 24)
    g += s
    steps = [("29.92 minus 30.12", "minus 0.20"), ("Times 1,000", "minus 200 feet"), ("Eagle: 6,547 minus 200", "6,347 feet")]
    y += 20
    for a, b in steps:
        g += T(60, y + 30, a, 25) + T(580, y + 30, b, 25, "end", MAR)
        g += line(60, y + 46, 580, y + 46, EDGE, 2)
        y += 56
    # the sign, drawn: high pressure puts pressure altitude below the field, low pressure above it
    y += 20
    for i, (hd, sub, d, c) in enumerate((("Setting above 29.92", "high pressure", 1, TEAL), ("Setting below 29.92", "low pressure", -1, RED))):
        x = 30 + i * 296
        g += box(x, y, 284, 300, "#ffffff")
        g += T(x + 142, y + 38, hd, 23, "middle", c) + T(x + 142, y + 66, sub, 22, "middle", INK2, 400)
        fy = y + 170
        g += f'<rect x="{x+20}" y="{fy}" width="244" height="12" fill="#c9b98f"/>' + T(x + 24, fy - 12, "Field", 22, "start", INK)
        py = fy + 60 * d
        g += line(x + 20, py, x + 264, py, c, 4, "10 7")
        g += T(x + 260, py + (30 if d > 0 else -12), "Pressure altitude", 22, "end", c)
        g += arrow(x + 230, fy + (14 if d > 0 else -4), x + 230, py - (6 if d > 0 else -6), c, 4, 14)
        g += T(x + 142, y + 288, "below the field" if d > 0 else "above the field", 22, "middle", c)
    y += 320
    s, y = note(y, "Every chart wants pressure altitude, not field elevation. Write it down first.", 44)
    g += s
    h = y + 26
    return card(h, g, "Pressure altitude"), h


DIAGRAMS["c5-pa"] = c5_pa


def c5_da():
    g = title("Density altitude, a July afternoon at Eagle")
    Y = lambda ft: round(560 - (ft - 5000) * 0.09)
    g += f'<path d="M110 {Y(5000)}V{Y(10200)}" stroke="{INK}" stroke-width="3"/>'
    for ft in range(5000, 10001, 1000):
        g += line(102, Y(ft), 110, Y(ft), INK, 3) + T(96, Y(ft) + 8, f"{ft:,}", 22, "end", INK2, 400)
    g += f'<rect x="120" y="{Y(6547)}" width="480" height="{Y(5000)-Y(6547)}" fill="#c9b98f"/>' + T(590, Y(6547) + 30, "Eagle, 6,547", 22, "end", INK)
    g += line(120, Y(6550), 600, Y(6550), INK, 3, "10 7") + T(140, Y(6550) - 12, "Pressure altitude, about 6,550", 22, "start", INK)
    g += line(120, Y(9900), 600, Y(9900), RED, 4) + T(140, Y(9900) - 12, "Density altitude, about 9,900", 24, "start", RED)
    g += bis(320, Y(9900) + 34, 0.5)
    g += arrow(500, Y(6550) - 4, 500, Y(9900) + 8, RED, 6, 22) + T(512, Y(8225), ["+3,400", "feet"], 24, "start", RED, lh=28)
    s, y = rows(600, [("1  Standard temperature at the pressure altitude", "15 minus 2 per 1,000 feet: at about 6,500, that's about 2°C. Not 15.", INK),
                      ("2  How much hotter it is", "Afternoon high 30°C. 30 minus 2 is 28 degrees above standard.", AMB),
                      ("3  Times 120", "28 × 120 is about 3,400 feet. Add it: Biscuit performs as if she were at about 9,900.", RED),
                      ("Raises density altitude", "High elevation, low pressure, high temperature, high humidity.", MAR)], 44)
    g += s
    s, y = note(y, "Using 15°C as standard up here would make it look about 1,600 feet better than it is.", 44)
    g += s
    h = y + 26
    return card(h, g, "Density altitude"), h


DIAGRAMS["c5-da"] = c5_da


def c5_wind():
    g = title("Biscuit's takeoff chart notes: wind")
    rows_ = [("18 kt headwind", 80, TEAL), ("9 kt headwind", 90, TEAL), ("No wind", 100, INK2),
             ("2 kt tailwind", 110, RED), ("6 kt tailwind", 130, RED), ("10 kt tailwind", 150, RED)]
    X = lambda p: 240 + p * 2.3
    y = 90
    for lab, p, c in rows_:
        g += T(226, y + 30, lab, 23, "end", INK)
        g += f'<rect x="240" y="{y + 6}" width="{X(p) - 240:.0f}" height="34" rx="4" fill="{c}"/>'
        g += T(X(p) - 8, y + 31, f"{p}%", 22, "end", "#ffffff")
        y += 52
    g += line(X(100), 84, X(100), y + 4, INK, 2, "6 6")
    s, y = rows(y + 30, [("Headwind", "Take 10 percent off for each 9 knots.", TEAL),
                         ("Tailwind, up to 10 knots", "Add 10 percent for each 2 knots.", RED),
                         ("Dry grass runway", "Add 15 percent of the ground roll figure.", DARKER[GRN]),
                         ("The PHAK, in general", "A headwind 10 percent of takeoff speed cuts the distance about 19 percent. A tailwind that size adds about 21.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Wind corrections on the takeoff chart"), h


DIAGRAMS["c5-wind"] = c5_wind


def c5_moment():
    g = title("Arms measured from the datum")
    X = lambda inch: 70 + inch * 5
    # a schematic fuselage, nose left
    g += f'<path d="M40 170Q40 130 70 126H560Q600 140 610 160Q600 180 560 196H70Q40 192 40 170Z" fill="#ffffff" stroke="{LINE}" stroke-width="3"/>'
    g += line(X(0), 110, X(0), 210, RED, 5) + T(X(0) + 8, 104, "Datum: lower front face of the firewall", 22, "start", RED)
    items = [(37, "Front seats", "37"), (48, "Fuel", "48"), (73, "Rear seats", "73"), (95, "Baggage", "95")]
    for i, (a, nm, t) in enumerate(items):
        g += f'<circle cx="{X(a)}" cy="161" r="13" fill="{MAR if i != 1 else "#5aa7e0"}"/>'
    # ruler
    g += line(X(0), 250, X(100), 250, INK, 3)
    for inch in range(0, 101, 10):
        g += line(X(inch), 244, X(inch), 256, INK, 2.5)
    g += T(X(100), 280, "inches aft", 22, "end", INK2, 400)
    for i, (a, nm, t) in enumerate(items):
        yy = 320 + i * 54
        g += f'<path d="M{X(a)} 176V{yy - 8}" stroke="{INK2}" stroke-width="2.5" stroke-dasharray="4 5"/><circle cx="{X(a)}" cy="250" r="6" fill="{INK}"/>'
        g += T(X(a) - 10, yy, nm, 23, "end", INK) + T(X(a) + 10, yy, t, 23, "start", MAR)
    s, y = note(540, ["Weight × arm = moment, in pound inches", "Total moment ÷ total weight = CG"], 44)
    g += s
    s, y = rows(y + 20, [("Fuel", "40 usable gallons at 6 pounds a gallon.", "#5aa7e0"),
                         ("Baggage", "120 pounds maximum.", MAR),
                         ("Empty weight and its arm", "From Biscuit's own current weight and balance report, not the sample in the POH.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Weight, arm, and moment"), h


DIAGRAMS["c5-moment"] = c5_moment


def c5_envelope():
    g = title("The 172N normal category envelope")
    X = lambda cg: 90 + (cg - 34) * 36
    Y = lambda w: round(560 - (w - 1500) * 0.5)
    g += f'<path d="M{X(34)} {Y(2400)}V{Y(1500)}H{X(48.5)}" fill="none" stroke="{INK}" stroke-width="3"/>'
    for w in range(1500, 2401, 100):
        g += line(X(34) - 8, Y(w), X(34), Y(w), INK, 2.5)
        if w % 200 == 100 or w == 2300:
            g += T(X(34) - 12, Y(w) + 8, f"{w:,}", 22, "end", INK2, 400)
    for cg in range(34, 49, 2):
        g += line(X(cg), Y(1500), X(cg), Y(1500) + 8, INK, 2.5) + T(X(cg), Y(1500) + 34, str(cg), 22, "middle", INK2, 400)
    g += T(X(41), Y(1500) + 64, "CG, inches aft of the datum", 22, "middle", INK2, 400)
    g += T(30, 92, "Weight, pounds", 22, "start", INK2, 400)
    pts = [(35.0, 1500), (35.0, 1950), (38.5, 2300), (47.3, 2300), (47.3, 1500)]
    d = "M" + "L".join(f"{X(c):.1f} {Y(w):.1f}" for c, w in pts)
    g += f'<path d="{d}" fill="#d7ebe0" stroke="{DARKER[GRN]}" stroke-width="5" stroke-linejoin="round"/>'
    g += T(X(35.0) + 8, Y(1950) + 30, "35.0 at 1,950", 22, "start", DARKER[GRN])
    g += T(X(38.5) - 6, Y(2300) - 14, "38.5 at 2,300", 22, "start", DARKER[GRN])
    g += T(X(47.3) - 6, Y(2300) - 14, "47.3", 22, "end", DARKER[GRN])
    # an example: takeoff and landing after burning 20 gallons
    a, b = (41.0, 2250), (40.61, 2130)
    g += arrow(X(a[0]) - 4, Y(a[1]) + 6, X(b[0]) + 3, Y(b[1]) - 8, MAR, 4, 14)
    g += f'<circle cx="{X(a[0])}" cy="{Y(a[1])}" r="9" fill="{MAR}"/><circle cx="{X(b[0])}" cy="{Y(b[1])}" r="9" fill="#ffffff" stroke="{MAR}" stroke-width="4"/>'
    g += T(X(a[0]) + 16, Y(a[1]) + 26, "Takeoff", 22, "start", MAR) + T(X(b[0]) + 16, Y(b[1]) + 22, ["Landing, 20", "gallons later"], 22, "start", MAR, lh=26)
    s, y = rows(Y(1500) + 96, [("The limits", "35.0 to 47.3 inches at 1,950 pounds or less, 38.5 to 47.3 at 2,300, a straight line between. Max weight 2,300.", DARKER[GRN]),
                                ("The rule", "The dot is inside at takeoff and inside at landing, or you don't go.", MAR),
                                ("Burning fuel", "Biscuit's fuel sits a little aft of her usual CG, so the dot slides forward, about an inch at most. The dots here are an example.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "CG envelope"), h


DIAGRAMS["c5-envelope"] = c5_envelope


def c5_cg():
    g = title("Why the tail pushes down")
    g += sky(30, 76, 580, 290)
    k = 2.0
    cx, cy = 320, 222
    g += bis(cx, cy, k)
    lx, wx, tx = cx + k * (106 - 103), cx + k * (86 - 103), cx + k * (175 - 103)
    g += arrow(lx, cy - 40, lx, 96, TEAL, 7, 24) + T(lx + 12, 116, "Lift", 24, "start", TEAL)
    g += arrow(wx, cy + 10, wx, 350, MAR, 7, 24) + T(wx - 12, 344, "Weight at the CG", 24, "end", MAR)
    g += arrow(tx, cy - 60, tx, cy + 20, RED, 7, 22) + T(tx + 14, cy - 44, ["Tail", "download"], 22, "start", RED, lh=26)
    g += T(320, 396, "CG ahead of the center of lift, so the tail holds the nose up.", 22, "middle", INK2, 400)
    s, y = rows(426, [("Forward CG", "The tail pushes harder, so the wing carries more. Stalls at a higher speed. More back pressure; at the front of the range you can run out of elevator in the flare. Stable, a touch slower in cruise.", TEAL),
                      ("Aft CG", "Less tail download, a little faster. Less stable, light control forces, easy to overstress. Stall and spin recovery get harder; far enough aft, a flat spin that won't recover.", RED)], 44)
    g += s
    s, y = note(y, "Aft of the limit is the one that kills people.", 44)
    g += s
    h = y + 26
    return card(h, g, "Forward and aft CG"), h


DIAGRAMS["c5-cg"] = c5_cg


def c5_groundeffect():
    g = title("Ground effect")
    g += sky(30, 76, 580, 250)
    g += f'<rect x="30" y="300" width="580" height="26" fill="#c9b98f"/><rect x="30" y="306" width="580" height="10" fill="#55606a"/>'
    g += bis(200, 262, 0.62, True)
    g += line(380, 120, 380, 300, INK, 3) + line(370, 120, 390, 120, INK, 3)
    g += T(396, 150, ["One wingspan up:", "the effect starts"], 22, "start", INK, lh=26)
    g += T(396, 260, ["Closer to the runway,", "less induced drag"], 22, "start", TEAL, lh=26)
    bars = [("One wingspan up", 0.0, "small"), ("A quarter span up", 25, "about 25% less"), ("A tenth of the span up", 50, "about half")]
    y = 356
    g += T(30, y + 10, "Induced drag reduction", 24)
    y += 30
    for lab, p, t in bars:
        g += T(30, y + 26, lab, 22, "start", INK, 400)
        g += f'<rect x="290" y="{y + 4}" width="{max(6, p * 4.4):.0f}" height="30" rx="4" fill="{TEAL}"/>' + T(300 + max(6, p * 4.4), y + 28, t, 22, "start", TEAL)
        y += 46
    s, y = rows(y + 20, [("The trap", "High, hot, or heavy, lifted off early: she floats fine in ground effect, then can't climb out of it as the drag comes back.", RED),
                         ("The fix", "Don't pull. Lower the nose a little, stay in ground effect, and let her accelerate to climb speed.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "Ground effect"), h


DIAGRAMS["c5-groundeffect"] = c5_groundeffect


# ======================= Chapter 6: pattern work =======================
def runway_h(x1, x2, y, w=24, num=None):
    g = f'<rect x="{x1}" y="{y - w/2}" width="{x2 - x1}" height="{w}" fill="#55606a"/>'
    g += f'<path d="M{x1 + 30} {y}H{x2 - 10}" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="10 8"/>'
    return g


def c6_pattern():
    g = title("The traffic pattern, left traffic")
    g += f'<rect x="30" y="76" width="580" height="420" rx="12" fill="#e3ead7"/>'
    ry = 420
    g += runway_h(200, 440, ry)
    g += T(250, ry + 46, "Landing this way", 22, "middle", INK2, 400) + arrow(336, ry + 38, 380, ry + 38, INK2, 3, 12)
    C = MAR
    path = f"M440 {ry}H530Q560 {ry} 560 {ry-30}V210Q560 180 530 180H110Q80 180 80 210V{ry-30}Q80 {ry} 110 {ry}H200"
    g += f'<path d="{path}" fill="none" stroke="{C}" stroke-width="5" stroke-linejoin="round"/>'
    g += head(470, ry, 500, ry, C, 18) + head(560, 300, 560, 270, C, 18) + head(360, 180, 330, 180, C, 18) + head(80, 270, 80, 300, C, 18) + head(150, ry, 180, ry, C, 18)
    # upwind (after a go-around), offset from the runway
    g += line(220, ry - 46, 420, ry - 46, C, 3, "8 7") + head(410, ry - 46, 436, ry - 46, C, 14)
    g += T(320, ry - 58, "Upwind, after a go around", 22, "middle", C)
    # 45 degree entry to midfield downwind
    g += line(460, 96, 336, 172, TEAL, 5, "12 8") + head(352, 162, 330, 176, TEAL, 18)
    g += T(470, 106, ["45° entry", "at pattern", "altitude"], 22, "start", TEAL, lh=25)
    g += f'<circle cx="200" cy="180" r="7" fill="{INK}"/>' + T(200, 160, "Abeam the numbers", 22, "middle", INK)
    # leg names
    g += T(320, 214, "Downwind", 25, "middle", C)
    g += T(546, 300, ["Cross", "wind"], 23, "end", C, lh=27)
    g += T(94, 306, "Base", 25, "start", C)
    g += T(110, ry + 40, "Final", 25, "middle", C)
    g += T(500, ry + 40, "Departure", 23, "middle", C)
    s, y = rows(520, [("Departure to crosswind", "Past the departure end and within 300 feet of pattern altitude.", C),
                      ("Downwind", "Pattern altitude, 1,000 AGL for propeller airplanes unless published otherwise. Half a mile to a mile out. Abeam the approach end: power back, start down.", C),
                      ("Base", "Turn when the runway end is about 45 degrees behind your shoulder.", C),
                      ("Final", "Finish the turn at least a quarter mile out.", C),
                      ("Entry", "45 degrees to downwind, aimed at midfield, level at pattern altitude. Don't descend into the pattern.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "Traffic pattern"), h


DIAGRAMS["c6-pattern"] = c6_pattern


def tri(cx, cy, ang, c, s=1.0):
    """A small airplane arrowhead pointing at ang degrees (0 = up, clockwise)."""
    return (f'<g transform="translate({cx} {cy}) rotate({ang}) scale({s})"><path d="M0 -26L18 18L0 8L-18 18Z" fill="{c}" stroke="#ffffff" stroke-width="2"/></g>')


def c6_rightofway():
    g = title("Who gives way, 91.113")
    ladder = [("Aircraft in distress", "over everybody", RED), ("Balloon", "over all others", MAR), ("Glider", "over powered aircraft", MAR),
              ("Towing or refueling", "over other powered", MAR), ("Airship", "over the rest", MAR), ("Airplanes and rotorcraft", "", INK2)]
    y = 80
    for i, (a, b, c) in enumerate(ladder):
        w = 580 - i * 30
        x = 30 + i * 15
        g += f'<rect x="{x}" y="{y}" width="{w}" height="50" rx="8" fill="{c}"/>' + T(x + 20, y + 33, a, 23, "start", "#ffffff") + T(x + w - 16, y + 33, b, 22, "end", "#ffffff", 400)
        y += 58
    g += T(320, y + 22, "Whoever can maneuver least gets the most room.", 22, "middle", INK2, 400)
    y += 52
    # three encounters
    pans = [("Converging", "The one on the right has it."), ("Head on", "Both turn right."), ("Overtaking", "The one ahead has it. Pass on the right.")]
    for i, (nm, txt) in enumerate(pans):
        x = 30 + i * 196
        g += box(x, y, 184, 310, "#ffffff")
        g += T(x + 92, y + 36, nm, 24, "middle")
        cx, cy = x + 92, y + 150
        if i == 0:
            g += tri(cx - 30, cy + 50, 0, TEAL) + tri(cx + 50, cy - 10, 270, MAR)
            g += line(cx - 30, cy + 20, cx - 30, cy - 50, TEAL, 3, "5 6") + line(cx + 20, cy - 10, cx - 60, cy - 10, MAR, 3, "5 6")
            g += T(cx - 52, cy + 60, "you", 22, "end", TEAL) + T(cx + 56, cy + 30, ["on your", "right"], 22, "middle", MAR, lh=24)
        elif i == 1:
            g += tri(cx - 6, cy + 66, 0, TEAL) + tri(cx + 6, cy - 66, 180, MAR)
            g += f'<path d="M{cx-6} {cy+36}Q{cx} {cy} {cx+36} {cy-10}" fill="none" stroke="{TEAL}" stroke-width="3" stroke-dasharray="5 6"/>'
            g += f'<path d="M{cx+6} {cy-36}Q{cx} {cy} {cx-36} {cy+10}" fill="none" stroke="{MAR}" stroke-width="3" stroke-dasharray="5 6"/>'
        else:
            g += tri(cx, cy - 50, 0, MAR) + tri(cx, cy + 70, 0, TEAL)
            g += f'<path d="M{cx} {cy+40}Q{cx+50} {cy+10} {cx+44} {cy-60}" fill="none" stroke="{TEAL}" stroke-width="3" stroke-dasharray="5 6"/>' + head(cx + 46, cy - 40, cx + 44, cy - 66, TEAL, 14)
        g += T(x + 14, y + 248, wrap(txt, 16), 22, "start", INK2, 400, lh=26)
    y += 330
    s, y = rows(y, [("Landing", "On final or landing you have it over aircraft in flight or on the ground, but you can't use it to force someone off a runway.", TEAL),
                    ("Two landing", "The lower one has it, but can't cut in front of or overtake someone already on final.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "Right of way"), h


DIAGRAMS["c6-rightofway"] = c6_rightofway


def vortex(cx, cy, r, cw):
    """A wingtip vortex seen from behind: a spiral with an arrow showing the turn."""
    pts = []
    for i in range(60):
        t = i / 59 * 4 * math.pi
        rr = r * (0.15 + 0.85 * i / 59)
        a = t if cw else -t
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts)
    return f'<path d="{d}" fill="none" stroke="{TEAL}" stroke-width="3"/>' + head(pts[-4][0], pts[-4][1], pts[-1][0], pts[-1][1], TEAL, 14)


def c6_wake():
    g = title("Wake turbulence, seen from behind")
    g += sky(30, 76, 580, 330)
    # a jet from behind: fuselage and wings, the vortices rolling off the tips, sinking
    g += f'<path d="M150 130H490" stroke="{LINE}" stroke-width="8" stroke-linecap="round"/><circle cx="320" cy="132" r="22" fill="#ffffff" stroke="{LINE}" stroke-width="4"/>'
    g += f'<path d="M312 110L320 76L328 110Z" fill="#ffffff" stroke="{LINE}" stroke-width="3"/>'
    g += vortex(150, 210, 34, True) + vortex(490, 210, 34, False)
    g += arrow(150, 254, 150, 306, "#2f7fc0", 5, 16) + arrow(490, 254, 490, 306, "#2f7fc0", 5, 16)
    g += T(320, 200, ["They sink several", "hundred feet a", "minute, then level", "off below the path"], 22, "middle", INK, lh=26)
    g += f'<rect x="30" y="380" width="580" height="26" fill="#c9b98f"/>'
    g += arrow(290, 364, 210, 364, "#2f7fc0", 4, 14) + arrow(350, 364, 430, 364, "#2f7fc0", 4, 14)
    g += T(320, 340, "Near the ground they spread sideways, 2 to 3 knots", 22, "middle", INK)
    s, y = rows(430, [("Strongest", "Heavy, clean, and slow. They start at rotation and stop at touchdown.", TEAL),
                      ("Worst wind", "A crosswind of 1 to 5 knots can hold the upwind vortex in the touchdown zone. A light quartering tailwind needs maximum caution.", RED)], 44)
    g += s
    # landing behind bigger airplanes: two runway strips
    y += 10
    for i, (hd, txt, mark) in enumerate((("Behind a larger airplane landing", "Stay at or above its path. Land beyond its touchdown point.", "td"),
                                          ("Behind a larger airplane departing", "Land well before its rotation point.", "rot"))):
        g += T(30, y + 26, hd, 24)
        ry = y + 110
        g += f'<rect x="30" y="{ry - 6}" width="580" height="16" fill="#55606a"/>'
        if mark == "td":
            g += f'<path d="M40 {ry - 56}L330 {ry}" stroke="{INK2}" stroke-width="4" stroke-dasharray="10 7"/><circle cx="330" cy="{ry}" r="8" fill="{INK}"/>'
            g += f'<path d="M40 {ry - 72}Q300 {ry - 36} 430 {ry}" fill="none" stroke="{TEAL}" stroke-width="5"/><circle cx="430" cy="{ry}" r="8" fill="{TEAL}"/>'
            g += T(330, ry + 40, "its touchdown", 22, "middle", INK) + T(450, ry + 40, "yours", 22, "start", TEAL)
        else:
            g += f'<path d="M150 {ry}H400Q520 {ry} 600 {ry - 56}" fill="none" stroke="{INK2}" stroke-width="4" stroke-dasharray="10 7"/><circle cx="400" cy="{ry}" r="8" fill="{INK}"/>'
            g += f'<path d="M40 {ry - 66}Q200 {ry - 30} 280 {ry}" fill="none" stroke="{TEAL}" stroke-width="5"/><circle cx="280" cy="{ry}" r="8" fill="{TEAL}"/>'
            g += T(400, ry + 40, "its rotation", 22, "middle", INK) + T(270, ry + 40, "yours", 22, "end", TEAL)
        g += T(30, ry + 76, txt, 22, "start", INK2, 400)
        y = ry + 100
    s, y = note(y, "Taking off behind one: rotate before its rotation point and climb above its path. After its low approach or touch and go, wait 2 minutes.", 44)
    g += s
    h = y + 26
    return card(h, g, "Wake turbulence"), h


DIAGRAMS["c6-wake"] = c6_wake


def c6_runway():
    g = title("Reading the pavement, not to scale")
    L, R = 210, 350
    Yb = 1070          # bottom of the blast pad
    dem, thr = 980, 780  # demarcation bar, landing threshold
    g += f'<rect x="30" y="76" width="580" height="{Yb - 60}" rx="12" fill="#e3ead7"/>'
    g += f'<rect x="{L}" y="110" width="{R - L}" height="{dem - 110}" fill="#55606a"/>'
    g += f'<rect x="{L}" y="{dem}" width="{R - L}" height="{Yb - dem}" fill="#6d737a"/>'
    # chevrons on the blast pad, demarcation bar
    for k in range(2):
        yy = dem + 30 + k * 40
        g += f'<path d="M{L+8} {yy + 30}L{(L+R)/2} {yy}L{R-8} {yy + 30}" fill="none" stroke="{AMB}" stroke-width="7"/>'
    g += f'<rect x="{L}" y="{dem - 4}" width="{R - L}" height="8" fill="{AMB}"/>'
    # displaced area: arrows down the centerline, arrowheads across, then the threshold bar
    for yy in (950, 890, 830):
        g += line((L + R) / 2, yy, (L + R) / 2, yy - 34, "#ffffff", 4) + head((L + R) / 2, yy - 20, (L + R) / 2, yy - 44, "#ffffff", 14)
    for k in range(4):
        x = L + 18 + k * 35
        g += f'<path d="M{x - 10} {thr + 26}L{x} {thr + 12}L{x + 10} {thr + 26}Z" fill="#ffffff"/>'
    g += f'<rect x="{L}" y="{thr - 6}" width="{R - L}" height="8" fill="#ffffff"/>'
    # threshold stripes (8), number, touchdown zone, aiming point, centerline
    for k in range(8):
        x = L + 8 + k * 16.5 + (12 if k >= 4 else 0)
        g += f'<rect x="{x:.1f}" y="{thr - 70}" width="8" height="56" fill="#ffffff"/>'
    g += T((L + R) / 2, thr - 92, "35", 46, "middle", "#ffffff")
    for yy, n in ((540, 3), (300, 0)):
        if n:
            for side in (L + 14, R - 44):
                for j in range(n):
                    g += f'<rect x="{side + j * 11}" y="{yy}" width="6" height="40" fill="#ffffff"/>'
    g += f'<rect x="{L + 16}" y="270" width="24" height="90" fill="#ffffff"/><rect x="{R - 40}" y="270" width="24" height="90" fill="#ffffff"/>'
    for yy in range(130, 630, 60):
        if not (270 < yy < 370):
            g += line((L + R) / 2, yy, (L + R) / 2, yy + 30, "#ffffff", 3)
    g += line((L + R) / 2, 380, (L + R) / 2, 410, "#ffffff", 3) + line((L + R) / 2, 230, (L + R) / 2, 260, "#ffffff", 3)
    # a taxiway from the right with a hold short line and a sign
    ty = 700
    g += f'<rect x="{R}" y="{ty - 24}" width="{610 - R}" height="48" fill="#55606a"/>'
    g += f'<path d="M{R} {ty}H610" stroke="{AMB}" stroke-width="3"/>'
    hx = R + 40
    g += f'<path d="M{hx} {ty - 24}V{ty + 24}M{hx + 8} {ty - 24}V{ty + 24}" stroke="{AMB}" stroke-width="3" stroke-dasharray="6 5"/>'
    g += f'<path d="M{hx + 18} {ty - 24}V{ty + 24}M{hx + 26} {ty - 24}V{ty + 24}" stroke="{AMB}" stroke-width="3"/>'
    g += f'<rect x="{hx + 46}" y="{ty - 78}" width="92" height="40" rx="3" fill="#c1272d" stroke="#ffffff" stroke-width="2"/>' + T(hx + 92, ty - 50, "35-17", 24, "middle", "#ffffff")
    # labels, left side
    def lab_l(y_, ls, px, py, c=INK):
        return lead(196, y_, px, py, INK2) + T(44, y_ - 6 - 13 * (len(ls) - 1), ls, 22, "start", c, lh=26)
    g += lab_l(1030, ["Yellow chevrons:", "not for anything"], L + 12, 1030, DARKER[AMB])
    g += lab_l(950, ["Displaced: take", "off or roll out,", "don't touch down"], L + 40, 920)
    g += lab_l(790, ["Landing starts", "at the white bar"], L + 10, thr - 2)
    g += lab_l(720, ["8 stripes:", "100 feet wide"], L + 12, thr - 40)
    g += lab_l(640, ["Magnetic", "heading ÷ 10"], L + 46, thr - 108)
    g += lab_l(560, ["Touchdown zone", "bars, 500 feet"], L + 20, 560)
    g += lab_l(330, ["Aiming point,", "about 1,000 feet"], L + 18, 320)
    g += lab_l(190, ["Centerline:", "white dashes"], (L + R) / 2 - 2, 150)
    g += lead(hx + 22, ty + 60, hx + 22, ty + 22) + T(hx, ty + 88, ["Hold short: stop", "on the solid side"], 22, "start", INK, lh=26)
    g += T(hx + 152, ty - 130, ["Red with white:", "mandatory. The 35", "end is to your left."], 22, "end", INK, lh=26)
    h = Yb + 40
    s, y = note(h - 14, "Runway paint is white. Taxiway paint is yellow, and so is anything that means hold or don't go here.", 44)
    g += s
    h = y + 26
    return card(h, g, "Runway markings"), h


DIAGRAMS["c6-runway"] = c6_runway


def c6_lights():
    g = title("Airport lights at night")
    D = "#16303f"
    g += f'<rect x="30" y="76" width="580" height="570" rx="12" fill="{D}"/>'
    L, R = 230, 330
    top, bot = 110, 560
    g += f'<rect x="{L}" y="{top}" width="{R - L}" height="{bot - top}" fill="#24404f"/>'
    # edge lights: white, last part yellow (the far end, landing upward), green threshold, red end
    for y in range(top + 20, bot - 10, 34):
        c = AMB if y < top + 170 else "#ffffff"
        for x in (L - 6, R + 6):
            g += f'<circle cx="{x}" cy="{y}" r="5" fill="{c}"/>'
    for x in range(L, R + 1, 14):
        g += f'<circle cx="{x}" cy="{bot + 8}" r="5" fill="#3fd17a"/><circle cx="{x}" cy="{top - 8}" r="5" fill="#ff5a4e"/>'
    # REIL strobes
    for x in (L - 30, R + 30):
        g += f'<circle cx="{x}" cy="{bot + 8}" r="7" fill="#ffffff"/>'
        for k in range(8):
            a = math.radians(k * 45)
            g += line(round(x + 10 * math.cos(a)), round(bot + 8 + 10 * math.sin(a)), round(x + 15 * math.cos(a)), round(bot + 8 + 15 * math.sin(a)), "#ffffff", 2)
    # taxiway: blue edges, green centerline, runway guard lights at the hold line
    ty = 420
    for x in range(R + 30, 600, 30):
        g += f'<circle cx="{x}" cy="{ty - 28}" r="5" fill="#4f8dff"/><circle cx="{x}" cy="{ty + 28}" r="5" fill="#4f8dff"/><circle cx="{x + 15}" cy="{ty}" r="4" fill="#3fd17a"/>'
    for yy in (ty - 34, ty + 34):
        g += f'<circle cx="{R + 40}" cy="{yy}" r="7" fill="{AMB}"/>'
    # labels in white on the dark panel
    W_ = "#f3f1ec"
    g += T(44, bot + 64, "Green: the threshold, facing you on final", 22, "start", "#3fd17a")
    g += T(R + 50, top + 4, ["Red: the end of the", "runway, facing you", "on the rollout"], 22, "start", "#ff8a80", lh=25)
    g += T(R + 50, top + 110, ["Yellow: the last", "2,000 feet, or half,", "on an instrument", "runway"], 22, "start", AMB, lh=25)
    g += T(44, 300, ["White:", "runway", "edges"], 22, "start", W_, lh=25)
    g += T(R + 60, ty - 74, ["Blue edges, green", "centerline: taxiway"], 22, "start", "#9cc0ff", lh=25)
    g += T(R + 60, ty + 70, ["Flashing yellow pair:", "runway guard lights,", "same as a hold line"], 22, "start", AMB, lh=25)
    g += T(44, bot - 70, ["REIL: two", "strobes at", "the threshold"], 22, "start", W_, lh=25)
    s, y = rows(670, [("Beacon", "White and green: a lighted civil land airport. On in daylight in a surface area often means below 1,000 and 3, but check the ATIS.", DARKER[GRN]),
                      ("REIL", "Two synchronized strobes that pick the runway out of a city full of lights.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Airport lighting"), h


DIAGRAMS["c6-lights"] = c6_lights


def c6_papi():
    g = title("PAPI: four lights beside the runway")
    W_, R_ = "#ffffff", "#d03a2f"
    st = [(4, "High", "Four white", INK2), (3, "Slightly high", "Three white, one red", INK2), (2, "On the glidepath", "Two white, two red", DARKER[GRN]),
          (1, "Slightly low", "One white, three red", RED), (0, "Low: add power now", "Four red", RED)]
    y = 80
    for i, (nw, lab, sub, c) in enumerate(st):
        g += f'<rect x="30" y="{y}" width="580" height="80" rx="10" fill="{"#e6f1ea" if nw == 2 else "#ffffff"}" stroke="{EDGE}" stroke-width="2"/>'
        g += f'<rect x="44" y="{y + 18}" width="190" height="44" rx="8" fill="#16303f"/>'
        for k in range(4):
            c_ = W_ if k < nw else R_
            g += f'<circle cx="{70 + k * 46}" cy="{y + 40}" r="13" fill="{c_}"/>'
        g += T(256, y + 36, lab, 24, "start", c) + T(256, y + 64, sub, 22, "start", INK2, 400)
        y += 90
    s, y = rows(y + 16, [("Usually on the left side", "The glidepath is normally 3 degrees.", INK),
                         ("Obstacle clearance", "Only within 10 degrees of the centerline and a few miles out. Don't start down on it until you're lined up.", RED),
                         ("Two light PAPI", "Centennial's runway 28 has one. One white and one red is on the glidepath.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "PAPI"), h


DIAGRAMS["c6-papi"] = c6_papi


def c6_xwind():
    g = title("Crosswind by the clock")
    fr = [(15, "a quarter", 0.25), (30, "half", 0.5), (45, "three quarters", 0.75), (60, "all of it", 1.0)]
    for i, (deg, word, f) in enumerate(fr):
        cx, cy = 100 + i * 147, 170
        g += f'<circle cx="{cx}" cy="{cy}" r="52" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
        a = 2 * math.pi * f
        if f >= 1:
            g += f'<circle cx="{cx}" cy="{cy}" r="52" fill="{TEAL}"/>'
        else:
            x2, y2 = cx + 52 * math.sin(a), cy - 52 * math.cos(a)
            g += f'<path d="M{cx} {cy}V{cy-52}A52 52 0 {1 if a > math.pi else 0} 1 {x2:.1f} {y2:.1f}Z" fill="{TEAL}"/>'
        g += line(cx, cy, cx, cy - 46, INK, 3) + line(cx, cy, cx + 46 * math.sin(a), cy - 46 * math.cos(a), MAR, 4)
        g += T(cx, cy + 92, f"{deg}°" + (" or more" if deg == 60 else ""), 24, "middle", INK)
        g += T(cx, cy + 122, word, 22, "middle", TEAL)
    g += T(320, 334, ["Top: the angle between wind and runway.", "Bottom: the share that's crosswind."], 22, "middle", INK2, 400, lh=26)
    s, y = note(384, ["Example: 20 knots, 30° off the runway:", "about 10 knots of crosswind"], 44)
    g += s
    s, y = rows(y + 20, [("Exact", "Crosswind is wind speed times the sine of the angle. Headwind is wind times the cosine; past 90°, that's a tailwind.", INK),
                         ("The clock's error", "It runs a little high between 30 and 60 degrees, a hair low under 30. Close enough.", INK2),
                         ("True or magnetic", "Runway numbers, the ATIS, and the tower are magnetic. A METAR or TAF wind is true. Convert before you subtract.", RED),
                         ("Biscuit", "Maximum demonstrated crosswind 15 knots: a test pilot's number, not a limit and not a goal.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Crosswind component, clock method"), h


DIAGRAMS["c6-xwind"] = c6_xwind


def c6_crab():
    g = title("Two ways to handle a crosswind")
    # crab: top view, nose into the wind, track down the centerline
    g += box(30, 76, 284, 470, "#e3ead7", EDGE)
    g += f'<rect x="152" y="96" width="40" height="430" fill="#55606a"/><path d="M172 104V520" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="10 8"/>'
    g += at(172, 300, 0.34, plan(), -18)
    g += line(172, 236, 172, 120, MAR, 4, "8 6") + head(172, 130, 172, 104, MAR, 16) + T(186, 130, "track", 22, "start", MAR)
    g += arrow(44, 150, 110, 150, "#2f7fc0", 6, 18) + T(44, 132, "Wind", 22, "start", "#2f7fc0")
    g += T(172, 580, "Crab", 26, "middle")
    g += T(44, 616, wrap("Nose into the wind so the track lines up. Kick it straight with rudder right before touchdown.", 22), 22, "start", INK2, 400, lh=26)
    # wing low: front view, upwind wing down, nose straight
    g += box(326, 76, 284, 470, "#dbe7ee", EDGE)
    cx, cy = 468, 300
    a = math.radians(-10)
    def P(u, v):
        return (cx + u * math.cos(a) - v * math.sin(a), cy + u * math.sin(a) + v * math.cos(a))
    wl, wr = P(-120, -6), P(120, -6)
    g += f'<path d="M{wl[0]:.1f} {wl[1]:.1f}L{wr[0]:.1f} {wr[1]:.1f}" stroke="{LINE}" stroke-width="9" stroke-linecap="round"/>'
    g += f'<circle cx="{cx}" cy="{cy + 6}" r="22" fill="#ffffff" stroke="{LINE}" stroke-width="4"/>'
    for u in (-34, 34):
        p1, p2 = P(u * 0.4, 22), P(u, 64)
        g += f'<path d="M{p1[0]:.1f} {p1[1]:.1f}L{p2[0]:.1f} {p2[1]:.1f}" stroke="{LINE}" stroke-width="5"/><circle cx="{p2[0]:.1f}" cy="{p2[1] + 6:.1f}" r="9" fill="#2b2f36"/>'
    g += f'<rect x="{cx - 50}" y="{cy + 86}" width="100" height="10" fill="#55606a"/>'
    g += arrow(340, 150, 404, 150, "#2f7fc0", 6, 18) + T(340, 132, "Wind", 22, "start", "#2f7fc0")
    g += T(wl[0] - 4, wl[1] + 40, ["Upwind", "wing low"], 22, "start", MAR, lh=24)
    g += T(468, 580, "Wing low", 26, "middle")
    g += T(340, 616, wrap("Aileron into the wind stops the drift. Opposite rudder keeps the nose on the centerline.", 22), 22, "start", INK2, 400, lh=26)
    s, y = rows(764, [("Touchdown", "Upwind main first, then the other main, then the nose. It looks wrong the first ten times. It's right.", MAR),
                      ("As you slow", "The controls get mushy, so it takes more aileron and rudder. Keep adding aileron into the wind until it's all the way over when you stop.", INK),
                      ("Gusts", "Add half the gust factor. 14 gusting 20: half of 6 is 3, so 65 becomes 68.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "Crab and wing low"), h


DIAGRAMS["c6-crab"] = c6_crab


# ======================= Chapter 7: first solo =======================
def front(cx, cy, bank, s=1.0, c=LINE):
    """A small airplane seen from behind, banked (degrees, positive = right wing down)."""
    a = math.radians(bank)
    dx, dy = 60 * s * math.cos(a), 60 * s * math.sin(a)
    return (f'<path d="M{cx - dx:.1f} {cy - dy:.1f}L{cx + dx:.1f} {cy + dy:.1f}" stroke="{c}" stroke-width="{6*s:.1f}" stroke-linecap="round"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{12*s:.1f}" fill="#ffffff" stroke="{c}" stroke-width="{3*s:.1f}"/>')


def c7_room():
    g = title("How much room is under the shelf")
    Y = lambda ft: round(610 - (ft - 5300) * 0.18)
    g += f'<rect x="30" y="76" width="580" height="{Y(8000) - 76}" fill="#c7d7ee"/><path d="M30 {Y(8000)}H610" stroke="{BLUE}" stroke-width="5"/>'
    g += T(320, Y(8000) - 14, "Class B floor 8,000 MSL", 24, "middle", BLUE)
    cols = [("Over the field", 5885, 30, None, "5,885"), ("Over Bennett", 5506, 326, 7700, "about 5,500")]
    for nm, gnd, x, entry, gl in cols:
        w = 284
        g += f'<rect x="{x}" y="{Y(8000)}" width="{w}" height="{Y(gnd) - Y(8000)}" fill="#dbe7ee"/>'
        g += f'<rect x="{x}" y="{Y(gnd)}" width="{w}" height="{Y(5300) - Y(gnd) + 20}" fill="#c9b98f"/>'
        g += T(x + w / 2, Y(gnd) + 34, [nm, f"ground {gl}"], 22, "middle", INK, lh=26)
        floor = gnd + 1500
        g += line(x, Y(floor), x + w, Y(floor), RED, 4, "10 7") + T(x + w - 8, Y(floor) + 28, f"1,500 AGL: {floor:,}", 22, "end", RED)
        room = 8000 - floor
        g += arrow(x + 40, Y(floor) - 4, x + 40, Y(8000) + 8, MAR, 5, 16) + arrow(x + 40, Y(8000) + 12, x + 40, Y(floor) - 8, MAR, 5, 16)
        g += T(x + 54, (Y(floor) + Y(8000)) / 2 + 10, f"{room} feet", 24, "start", MAR)
        if entry:
            g += line(x, Y(entry), x + w, Y(entry), INK, 3) + T(x + w - 8, Y(entry) - 8, "Enter at 7,700", 22, "end", INK)
            g += f'<rect x="{x}" y="{Y(gnd + 1000)}" width="{w}" height="{Y(gnd + 600) - Y(gnd + 1000)}" fill="#e3ead7" opacity=".9"/>'
            g += T(x + w / 2, Y(gnd + 800) + 8, "600 to 1,000 AGL", 22, "middle", DARKER[GRN])
    g += line(316, Y(8000), 316, Y(5300) + 20, CRM, 8)
    s, y = rows(Y(5300) + 50, [("Slow flight and stalls", "The ACS has you finish no lower than 1,500 feet AGL. A stall recovery is allowed to lose altitude.", RED),
                               ("Over the field", "5,885 plus 1,500 is 7,385. Under an 8,000 floor, that's only 615 feet of room. Too tight.", MAR),
                               ("Over Bennett", "Ground about 5,500. 1,500 AGL is 7,006: 994 feet of room. Enter at 7,700, 300 under the shelf.", TEAL),
                               ("Ground reference", "Flown low on purpose, 600 to 1,000 AGL: about 6,100 to 6,500 over Bennett.", DARKER[GRN])], 44)
    g += s
    h = y + 12
    return card(h, g, "Altitude room under the Class B"), h


DIAGRAMS["c7-room"] = c7_room


def c7_leftturning():
    g = title("Why she pulls left")
    pans = [("Torque", "The prop turns clockwise from your seat, so the airplane rolls left. On the runway, more weight on the left tire."),
            ("Spiraling slipstream", "The prop's air corkscrews around the fuselage and hits the left side of the tail. Nose goes left."),
            ("P factor", "Nose high, the descending blade on the right takes a bigger bite than the rising one on the left."),
            ("Precession", "Gyroscopic precession: pitch the spinning prop and it answers 90 degrees later. Felt most when a tailwheel's tail comes up.")]
    for i, (nm, txt) in enumerate(pans):
        x, y = 30 + (i % 2) * 296, 80 + (i // 2) * 470
        g += box(x, y, 284, 454, "#ffffff")
        g += num(x + 28, y + 32, i + 1, MAR, 17) + T(x + 54, y + 41, nm, 22)
        cx, cy = x + 142, y + 170
        if i == 0:
            g += front(cx, cy + 10, -12, 1.6)
            g += f'<circle cx="{cx}" cy="{cy + 10}" r="46" fill="none" stroke="{INK2}" stroke-width="2" stroke-dasharray="4 5"/>'
            g += loop(cx, cy + 10, 46, 46, 200, 330, TEAL, 4, 14)
            g += loop(cx, cy + 10, 104, 104, 330, 230, RED, 5, 16)
            g += T(x + 16, y + 74, "prop, from the seat", 22, "start", TEAL) + T(x + 16, y + 264, "airplane rolls left", 22, "start", RED)
        elif i == 1:
            g += at(cx, cy + 16, 0.42, plan())
            for k in range(6):
                yy = cy - 46 + k * 16
                g += f'<path d="M{cx - 18} {yy}Q{cx} {yy + 8} {cx + 18} {yy}" fill="none" stroke="{TEAL}" stroke-width="3"/>'
            g += arrow(cx - 30, cy + 64, cx - 6, cy + 74, TEAL, 4, 14)
            g += f'<path d="M{cx - 20} {cy - 92}Q{cx - 60} {cy - 100} {cx - 80} {cy - 76}" fill="none" stroke="{RED}" stroke-width="5"/>' + head(cx - 70, cy - 88, cx - 84, cy - 70, RED, 16)
        elif i == 2:
            g += f'<circle cx="{cx}" cy="{cy}" r="70" fill="#f3f1ec" stroke="{INK2}" stroke-width="2" stroke-dasharray="4 5"/>'
            g += f'<path d="M{cx} {cy - 70}A70 70 0 0 1 {cx} {cy + 70}Z" fill="#f2d6d2"/>'
            g += line(cx, cy - 70, cx, cy + 70, INK, 3)
            g += arrow(cx + 40, cy - 30, cx + 40, cy + 30, RED, 6, 18) + arrow(cx - 40, cy + 20, cx - 40, cy - 20, TEAL, 4, 14)
            g += T(cx + 50, cy - 82, "bigger", 22, "start", RED) + T(cx - 50, cy - 82, "smaller", 22, "end", TEAL)
            g += T(cx, cy + 96, "from the seat, nose high", 22, "middle", INK2, 400)
        else:
            k = 1.05
            g += f'<g transform="translate({cx} {cy}) rotate(-8) scale({k}) translate(-103 -92)">{biscuit()}</g>'
            g += arrow(cx + 80, cy + 40, cx + 80, cy - 10, TEAL, 5, 16) + T(cx + 70, cy + 70, "tail comes up", 22, "end", TEAL)
            g += T(cx, cy - 76, "the nose yaws left", 22, "middle", RED)
        g += T(x + 16, y + 300, wrap(txt, 25), 22, "start", INK2, 400, lh=26)
    s, y = note(1030, "All four are biggest at high power, low airspeed, high angle of attack: takeoff, climb, slow flight, power on stalls. Right rudder, ball centered.", 44)
    g += s
    h = y + 26
    return card(h, g, "Left turning tendencies"), h


DIAGRAMS["c7-leftturning"] = c7_leftturning


def c7_stall():
    g = title("Stall recovery, in this order")
    steps = [("Reduce the angle of attack", "Push forward until the horn and the buffet quit.", RED),
             ("Roll the wings level", "With coordinated aileron and rudder.", TEAL),
             ("Add power", "Then you have something to climb with.", MAR),
             ("Return to your flight path", "Climb, with flaps coming up in steps.", INK)]
    y = 84
    for i, (a, b, c) in enumerate(steps):
        g += box(30, y, 580, 92, "#ffffff", c, 3)
        g += num(70, y + 46, i + 1, c, 24) + T(110, y + 40, a, 25, "start", c) + T(110, y + 72, b, 22, "start", INK2, 400)
        if i < 3:
            g += arrow(70, y + 94, 70, y + 118, INK2, 4, 12)
        y += 120
    s, y = rows(y + 6, [("Two classic errors", "Leveling the wings before reducing the angle of attack. Adding power before reducing it.", RED),
                        ("A wing drops at the stall", "Opposite aileron lowers the aileron on the low wing and raises its angle of attack. That can deepen the stall on that side. Nose first.", RED),
                        ("It's an angle, not a speed", "The wing stalls past its critical angle of attack, at any airspeed and in any attitude.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Stall recovery"), h


DIAGRAMS["c7-stall"] = c7_stall


def c7_loadfactor():
    g = title("What a bank costs, level coordinated turn")
    X = lambda b: 100 + b * 6
    Y = lambda n: 470 - (n - 1) * 100
    g += f'<path d="M{X(0)} {Y(4.2)}V{Y(1) + 20}H{X(82)}" fill="none" stroke="{INK}" stroke-width="3"/>'
    for n in (1, 2, 3, 4):
        g += line(X(0) - 8, Y(n), X(0), Y(n), INK, 2.5) + T(X(0) - 14, Y(n) + 8, f"{n} G", 22, "end", INK2, 400)
    for b in range(0, 81, 15):
        g += line(X(b), Y(1) + 20, X(b), Y(1) + 28, INK, 2.5) + T(X(b), Y(1) + 52, f"{b}°", 22, "middle", INK2, 400)
    g += T(X(40), Y(1) + 82, "Bank angle", 22, "middle", INK2, 400)
    pts = [(b / 2, 1 / math.cos(math.radians(b / 2))) for b in range(0, 153)]
    d = "M" + "L".join(f"{X(b):.1f} {Y(n):.1f}" for b, n in pts)
    g += f'<path d="{d}" fill="none" stroke="{TEAL}" stroke-width="6"/>'
    g += line(X(0), Y(3.8), X(82), Y(3.8), RED, 3, "10 7") + T(X(0) + 10, Y(3.8) - 10, "3.8 G limit, normal category", 22, "start", RED)
    for b, n, lab in ((30, 1.155, "1.15"), (45, 1.414, "1.41"), (60, 2.0, "2.0")):
        g += f'<circle cx="{X(b)}" cy="{Y(n):.1f}" r="8" fill="{MAR}"/>' + T(X(b) - 12, Y(n) - 14, f"{b}°: {lab} G", 22, "end", MAR)
    y = Y(1) + 110
    g += T(30, y, "Biscuit's stall speed, flaps up, max weight, KCAS", 22, "start", INK)
    y += 16
    for i, (b, v) in enumerate(((0, 50), (30, 54), (45, 59), (60, 71))):
        x = 30 + i * 148
        g += box(x, y, 136, 90, "#ffffff", MAR, 3) + T(x + 68, y + 36, f"{b}° bank", 22, "middle", INK2, 400) + T(x + 68, y + 74, f"{v}", 32, "middle", MAR)
    y += 110
    s, y = rows(y, [("The rule", "Stall speed in the turn is the 1 G stall speed times the square root of the load factor. Level to 30° costs under 4 knots. 45° to 60° costs about 12.", MAR),
                    ("Maneuvering speed, VA", "Lower when lighter. Biscuit: 97 knots at 2,300 pounds, 89 at 1,950, 80 at 1,600. You solo light.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "Load factor and stall speed"), h


DIAGRAMS["c7-loadfactor"] = c7_loadfactor


def c7_spin():
    g = title("Spin: a stall with yaw")
    s, y = note(76, ["One wing more stalled than the other,", "yawing toward it. No stall, no spin."], 44)
    g += s
    y += 24
    g += T(30, y, "Recovery, when the POH doesn't say otherwise", 24)
    y += 18
    steps = [("P", "Power to idle", "Power flattens a spin and speeds it up."),
             ("A", "Ailerons neutral", ""),
             ("R", "Rudder, full, opposite the rotation", "Briskly, and hold it. The turn coordinator's airplane shows the direction. The ball lies."),
             ("E", "Elevator forward, briskly", "Right after the rudder, without waiting for the rotation to stop.")]
    for L_, a, b in steps:
        ls = wrap(b, 36) if b else []
        h = 70 + 28 * len(ls)
        g += box(30, y, 580, h, "#ffffff", TEAL, 3)
        g += T(74, y + 54, L_, 46, "middle", TEAL) + T(120, y + 42, a, 24) + (T(120, y + 72, ls, 22, "start", INK2, 400, lh=28) if ls else '')
        y += h + 12
    s, y = rows(y + 10, [("When it stops", "Neutralize the rudder, then ease out of the dive without pulling hard enough to stall again.", INK),
                         ("Four phases", "Entry, incipient, developed, recovery.", INK2),
                         ("Why we don't spin Biscuit", "Spins eat altitude fast. Over Bennett there isn't room above 7,006, the 1,500 AGL minimum, so the ACS asks you to know spins, not fly one.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Spin recovery"), h


DIAGRAMS["c7-spin"] = c7_spin


def c7_basefinal():
    g = title("The base to final skid")
    g += f'<rect x="30" y="76" width="580" height="470" rx="12" fill="#e3ead7"/>'
    rx = 420
    g += f'<rect x="{rx - 16}" y="96" width="32" height="140" fill="#55606a"/>'
    g += line(rx, 236, rx, 540, INK2, 3, "10 8") + T(rx + 12, 530, "extended centerline", 22, "start", INK2, 400)
    # base leg with a tailwind, overshooting the turn to final
    g += f'<path d="M60 450H300Q470 450 470 340Q470 270 {rx} 250" fill="none" stroke="{RED}" stroke-width="5"/>' + head(440, 254, rx + 4, 248, RED, 18)
    g += f'<path d="M300 450Q{rx} 450 {rx} 340V250" fill="none" stroke="{DARKER[GRN]}" stroke-width="4" stroke-dasharray="10 8"/>'
    g += arrow(60, 400, 170, 400, "#2f7fc0", 6, 18) + T(60, 384, "Tailwind on base", 22, "start", "#2f7fc0")
    g += T(80, 476, "Base", 24, "start", INK)
    g += T(300, 330, ["The turn you", "planned"], 22, "end", DARKER[GRN], lh=25)
    g += T(486, 380, ["Overshoot"], 22, "start", RED)
    g += f'<g transform="translate(470 330) rotate(-30)"><path d="M0 -26L18 18L0 8L-18 18Z" fill="{MAR}" stroke="#ffffff" stroke-width="2"/></g>'
    g += T(604, 130, ["Inside rudder", "to swing the", "nose: a skid"], 22, "end", MAR, lh=25)
    s, y = rows(570, [("How it goes", "Skidding, the bank creeps up and the nose drops. You pull back. Now it's a cross control stall, low, with no room to recover.", RED),
                      ("The fix", "Low in the pattern, be reluctant to bank past 30 degrees. Never skid to fix an overshoot. Go around.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "Base to final overshoot"), h


DIAGRAMS["c7-basefinal"] = c7_basefinal


def c7_turnpoint():
    g = title("Turns around a point")
    g += f'<rect x="30" y="76" width="580" height="560" rx="12" fill="#e3ead7"/>'
    cx, cy, r = 330, 360, 170
    g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{MAR}" stroke-width="4" stroke-dasharray="12 8"/>'
    g += f'<circle cx="{cx}" cy="{cy}" r="11" fill="{INK}"/>' + T(cx, cy + 36, "the point", 22, "middle", INK)
    g += arrow(46, 120, 146, 120, "#2f7fc0", 7, 22) + T(46, 104, "Wind", 24, "start", "#2f7fc0")
    # counterclockwise travel: bottom heading east (downwind), top heading west (upwind)
    for ang, hd in ((90, 90), (0, 0), (270, 270), (180, 180)):
        a = math.radians(ang)
        px, py = cx + r * math.cos(a), cy + r * math.sin(a)
        g += f'<g transform="translate({px:.1f} {py:.1f}) rotate({hd})"><path d="M0 -20L14 14L0 6L-14 14Z" fill="{MAR}" stroke="#ffffff" stroke-width="2"/></g>'
    g += front(cx, cy + r + 66, -40, 0.7, RED) + T(cx, cy + r + 112, "Downwind: fastest, steepest bank", 22, "middle", RED)
    g += front(cx - 150, cy - r - 50, -10, 0.7, TEAL)
    g += T(cx - 92, cy - r - 42, "Upwind: slowest, shallowest", 22, "start", TEAL)
    g += T(cx + r + 14, cy - 10, ["Crosswind:", "in between,", "crabbed"], 22, "start", INK, lh=25)
    g += T(cx - r - 14, cy - 10, ["Crosswind:", "in between,", "crabbed"], 22, "end", INK, lh=25)
    s, y = rows(660, [("One sentence", "Faster groundspeed, steeper bank, for the same radius. Enter downwind, so the steep part comes first.", MAR),
                      ("Limits", "No more than 45 degrees. Getting steep downwind means you're too close: leave and come back wider.", RED),
                      ("ACS", "600 to 1,000 feet AGL, altitude within 100 feet, airspeed within 10 knots.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Turns around a point"), h


DIAGRAMS["c7-turnpoint"] = c7_turnpoint


# ======================= Chapter 8: human factors =======================
def c8_hypoxia():
    g = title("Four kinds of hypoxia")
    tiles = [("Hypoxic", "Not enough gets in", "Altitude: the air is still 21 percent oxygen, but lower pressure pushes less across in the lungs.", TEAL),
             ("Hypemic", "Blood can't carry it", "Carbon monoxide most often. Also anemia, bleeding, a recent blood donation.", RED),
             ("Stagnant", "Blood isn't moving", "Shock, a heart not pumping well, high G loads, cold.", MAR),
             ("Histotoxic", "Cells can't use it", "Alcohol, narcotics, poisons.", INK)]
    for i, (nm, sub, txt, c) in enumerate(tiles):
        x, y = 30 + (i % 2) * 296, 80 + (i // 2) * 300
        g += box(x, y, 284, 284, "#ffffff", c, 3)
        g += f'<rect x="{x}" y="{y}" width="284" height="76" rx="12" fill="{c}"/><rect x="{x}" y="{y + 60}" width="284" height="16" fill="{c}"/>'
        g += T(x + 18, y + 38, nm, 27, "start", "#ffffff") + T(x + 18, y + 64, sub, 22, "start", "#ffffff", 400)
        g += T(x + 18, y + 112, wrap(txt, 24), 22, "start", INK2, 400, lh=28)
    s, y = rows(690, [("First symptoms", "Can be euphoria and a carefree feeling. You feel great right up to the part where you can't add.", RED),
                      ("Then", "Headache, slower reactions, impaired judgment and vision, drowsiness, dizziness, tingling, numbness, blue lips and fingernails.", INK)], 44)
    g += s
    s, y = note(y, "Treatment: lower altitude, supplemental oxygen, or both.", 44)
    g += s
    h = y + 26
    return card(h, g, "Hypoxia types"), h


DIAGRAMS["c8-hypoxia"] = c8_hypoxia


def c8_oxygen():
    g = title("Oxygen and altitude")
    g += T(30, 100, "91.211, unpressurized: cabin altitude is your altitude", 22, "start", INK2, 400)
    y = 116
    for alt, txt, c in (("Above 12,500 to 14,000", "Required crew uses it for the part over 30 minutes", "#e7b86a"),
                        ("Above 14,000", "Required crew uses it the entire time", "#d9894f"),
                        ("Above 15,000", "Every occupant must be PROVIDED with it", RED)):
        g += f'<rect x="30" y="{y}" width="580" height="78" rx="10" fill="#ffffff" stroke="{c}" stroke-width="3"/><rect x="30" y="{y}" width="14" height="78" rx="4" fill="{c}"/>'
        g += T(60, y + 32, alt, 24, "start", INK) + T(60, y + 62, txt, 22, "start", INK2, 400)
        y += 90
    y += 20
    g += T(30, y, "The AIM recommends more", 24)
    s, y = rows(y + 18, [("Above 10,000 by day", "", TEAL), ("Above 5,000 at night", "Night vision starts to go as low as 5,000. Centennial is 5,885.", TEAL)], 44)
    g += s
    g += T(30, y + 24, "Time of useful consciousness, no oxygen", 24)
    y += 42
    for i, (ft, t) in enumerate((("20,000", "30 minutes or more"), ("22,000", "5 to 10 minutes"), ("25,000", "3 to 5 minutes"), ("30,000", "1 to 2 minutes"), ("45,000", "9 to 15 seconds"))):
        g += f'<rect x="30" y="{y}" width="580" height="50" fill="{"#ffffff" if i % 2 == 0 else PANEL}"/>'
        g += T(50, y + 33, f"{ft} feet", 23, "start", INK) + T(590, y + 33, t, 23, "end", RED)
        y += 50
    s, y = note(y + 20, "From half an hour to a few minutes in 5,000 feet: it falls off a cliff. Living in Denver doesn't buy you anything.", 44)
    g += s
    h = y + 26
    return card(h, g, "Supplemental oxygen and time of useful consciousness"), h


DIAGRAMS["c8-oxygen"] = c8_oxygen


def c8_illusions():
    g = title("When the inner ear lies")
    s, y = note(76, ["The canals miss rotation slower than about", "2 degrees per second, and stop feeling a", "steady turn once the fluid catches up."], 44, 22)
    g += s
    s, y = rows(y + 20, [("The leans", "A slow roll you never felt, then you level the wings. Now you feel banked the other way, so you lean or roll back into the bank.", TEAL),
                         ("Coriolis", "Head down in a long steady turn: the sky seems to tumble. The most overwhelming illusion in flight.", TEAL),
                         ("Graveyard spiral", "A turn you can't feel, the altimeter unwinding. It feels like a wings level descent, so you pull, and tighten the spiral.", RED),
                         ("Graveyard spin", "The same trick, right after a spin recovery.", RED),
                         ("Somatogravic", "Speeding up feels like the nose rising, so you push toward the ground. Slowing down feels like a dive, so you pull toward a stall.", MAR),
                         ("Inversion", "Abruptly from climb to level feels like tumbling backward, so you shove the nose down.", MAR),
                         ("Elevator", "An updraft feels like a climb, so you push. A downdraft feels like a dive, so you pull.", MAR),
                         ("Your eyes too", "False horizon: a sloping cloud deck or lights that blend with stars. Autokinesis: a lone light seems to wander if you stare.", INK)], 44)
    g += s
    s, y = note(y, "The cure: trust the instruments and ignore the feeling.", 44)
    g += s
    h = y + 26
    return card(h, g, "Spatial disorientation illusions"), h


DIAGRAMS["c8-illusions"] = c8_illusions


def att_ind(cx, cy, r, pitch, bank):
    """A small attitude indicator: horizon shifted by pitch (positive = nose up: the horizon drops and shows more sky) and tilted by bank."""
    cid = f"ai{cx}{cy}"
    off = pitch * 2.2
    return (f'<clipPath id="{cid}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath>'
            f'<g clip-path="url(#{cid})"><g transform="rotate({-bank} {cx} {cy})">'
            f'<rect x="{cx - 2*r}" y="{cy - 2*r + off}" width="{4*r}" height="{2*r}" fill="#5aa7e0"/>'
            f'<rect x="{cx - 2*r}" y="{cy + off}" width="{4*r}" height="{2*r}" fill="#8a6a3e"/>'
            f'<path d="M{cx - 2*r} {cy + off}H{cx + 2*r}" stroke="#ffffff" stroke-width="3"/></g></g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{DK}" stroke-width="6"/>'
            f'<path d="M{cx - r*0.6} {cy}H{cx - r*0.2}L{cx} {cy + r*0.15}L{cx + r*0.2} {cy}H{cx + r*0.6}" fill="none" stroke="{AMB}" stroke-width="6" stroke-linejoin="round"/>')


def c8_scan():
    g = title("The scan: the attitude indicator is the hub")
    pos = {"Airspeed": (130, 190), "Attitude": (320, 190), "Altimeter": (510, 190), "Turn coordinator": (130, 390), "Heading": (320, 390), "VSI": (510, 390)}
    for nm, (x, y) in pos.items():
        if nm != "Attitude":
            dx, dy = x - 320, y - 190
            d = math.hypot(dx, dy)
            ux, uy = dx / d, dy / d
            p1, p2 = (320 + ux * 72, 190 + uy * 72), (x - ux * 66, y - uy * 66)
            g += arrow(p1[0], p1[1], p2[0], p2[1], TEAL, 4, 14) + head(p2[0], p2[1], p1[0], p1[1], TEAL, 14)
    for nm, (x, y) in pos.items():
        if nm == "Attitude":
            g += att_ind(x, y, 62, 0, 0) + T(x, y - 76, "Attitude indicator", 22, "middle")
        else:
            g += gauge(x, y, 56, None, {"Airspeed": -40, "Altimeter": 60, "Turn coordinator": -90, "Heading": 0, "VSI": -90}[nm]) + T(x, y + 92, nm, 22, "middle")
    g += T(320, 524, "Out to one, back to the hub, out to the next.", 22, "middle", INK2, 400)
    y = 556
    g += T(30, y, "Straight and level: primary and supporting", 24)
    y += 14
    tab = [("Pitch", "Altimeter", "Attitude indicator, VSI"), ("Bank", "Heading indicator", "Attitude indicator, turn coordinator"), ("Power", "Airspeed indicator", "Tachometer")]
    for i, (a, b, c) in enumerate(tab):
        g += f'<rect x="30" y="{y}" width="580" height="74" fill="{"#ffffff" if i % 2 == 0 else PANEL}"/>'
        g += T(46, y + 44, a, 24, "start", MAR) + T(150, y + 32, b, 22, "start", INK) + T(150, y + 60, c, 22, "start", INK2, 400)
        y += 74
    s, y = rows(y + 20, [("In a standard rate turn", "The turn coordinator becomes primary for bank.", INK),
                         ("Scan errors", "Fixation on one gauge. Omission of one. Emphasis: trusting one so much you stop checking it.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Instrument scan"), h


DIAGRAMS["c8-scan"] = c8_scan


def c8_unusual():
    g = title("Unusual attitude recovery")
    cols = [("Nose high", "airspeed dropping", 12, 0, [("1", "Add power"), ("2", "Lower the nose"), ("3", "Level the wings")], TEAL),
            ("Nose low", "airspeed climbing", -12, 40, [("1", "Power back"), ("2", "Level the wings, coordinated"), ("3", "Raise the nose smoothly")], RED)]
    for i, (a, b, p, bk, steps, c) in enumerate(cols):
        x = 30 + i * 296
        g += box(x, 80, 284, 520, "#ffffff", c, 3)
        g += T(x + 142, 120, a, 27, "middle", c) + T(x + 142, 150, b, 22, "middle", INK2, 400)
        g += att_ind(x + 142, 250, 70, p, bk)
        yy = 360
        for n, t in steps:
            g += num(x + 32, yy, n, c, 18) + T(x + 60, yy + 8, wrap(t, 17), 22, "start", INK, 700, lh=26)
            yy += 76
    s, y = rows(626, [("Why the order", "Nose high: power and nose first so you don't stall while fixing the bank. Nose low: wings first, because pulling while banked mostly tightens the turn.", INK),
                      ("Attitude indicator failed", "Airspeed and altimeter give you pitch. The turn coordinator gives you bank.", MAR),
                      ("VFR into a cloud", "It's an emergency. Wings level, fingertips. A shallow 180, no more than 10 degrees of bank, back to where it was clear. Then ask ATC.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Unusual attitudes"), h


DIAGRAMS["c8-unusual"] = c8_unusual


def c8_runwayill():
    g = title("Runways that lie")
    shapes = [("Normal", 70, 140, INK2, ""), ("Narrower", 46, 92, RED, "feels high, you fly low"), ("Wider", 100, 196, TEAL, "feels low, you flare high")]
    for i, (nm, top, bot, c, t) in enumerate(shapes):
        cx = 125 + i * 195
        g += f'<rect x="{cx - 92}" y="80" width="184" height="230" rx="10" fill="#e3ead7"/>'
        g += f'<path d="M{cx - top/2} 120L{cx + top/2} 120L{cx + bot/2} 250L{cx - bot/2} 250Z" fill="#55606a"/>'
        g += f'<path d="M{cx} 130V240" stroke="#ffffff" stroke-width="2" stroke-dasharray="8 8"/>'
        g += T(cx, 284, nm, 23, "middle", c)
        if t:
            g += T(cx, 340, wrap(t, 14), 22, "middle", c, lh=25)
    s, y = rows(392, [("Upslope runway or terrain", "Feels high, so you fly low.", RED),
                      ("Downslope", "Feels low, so you fly high.", TEAL),
                      ("Featureless: water, snow, a dark field", "Feels high, so you fly low. At night, the black hole approach.", RED),
                      ("Rain on the windshield", "Feels higher than you are.", RED),
                      ("Haze", "The runway looks farther away, so you end up low.", RED),
                      ("Very clear air at a high airport", "The runway looks closer, so you end up high. That's Centennial.", TEAL),
                      ("Bright lights, nothing around them", "Look closer, so you fly high.", TEAL)], 44)
    g += s
    s, y = note(y, "Anything that makes you feel high makes you fly low, and low hits things. Check the altimeter, use the PAPI.", 44)
    g += s
    h = y + 26
    return card(h, g, "Approach and landing illusions"), h


DIAGRAMS["c8-runwayill"] = c8_runwayill


def c8_attitudes():
    g = title("Five hazardous attitudes and their antidotes")
    items = [("Anti-authority", "Don't tell me.", "Follow the rules. They are usually right."),
             ("Impulsivity", "Do it quickly.", "Not so fast. Think first."),
             ("Invulnerability", "It won't happen to me.", "It could happen to me."),
             ("Macho", "I can do it.", "Taking chances is foolish."),
             ("Resignation", "What's the use?", "I'm not helpless. I can make a difference.")]
    y = 80
    for nm, th, an in items:
        g += box(30, y, 580, 150, "#ffffff")
        g += T(50, y + 38, nm, 26, "start", MAR)
        g += T(600, y + 38, f"“{th}”", 22, "end", INK2, 400)
        g += f'<rect x="44" y="{y + 60}" width="552" height="74" rx="10" fill="#e1efe6"/>'
        g += T(62, y + 92, "Antidote", 22, "start", DARKER[GRN]) + T(62, y + 120, an, 23, "start", INK)
        y += 162
    s, y = note(y + 6, "When the thought shows up: label it hazardous, then say the antidote, word for word.", 44)
    g += s
    h = y + 26
    return card(h, g, "Hazardous attitudes"), h


DIAGRAMS["c8-attitudes"] = c8_attitudes


# ======================= Chapter 9: cross country =======================
def c9_windtriangle():
    g = title("The wind triangle, one example")
    k = 4.0
    ox, oy = 70, 300
    tc, tas, wd, ws = 90, 105, 320, 16
    wa = math.radians(wd - tc)
    wca = math.degrees(math.asin(ws * math.sin(wa) / tas))
    gs = tas * math.cos(math.radians(wca)) - ws * math.cos(wa)
    th = tc + wca
    hx, hy = ox + k * tas * math.sin(math.radians(th)), oy - k * tas * math.cos(math.radians(th))
    to = math.radians(wd + 180)
    wx, wy = hx + k * ws * math.sin(to), hy - k * ws * math.cos(to)
    g += f'<rect x="30" y="76" width="580" height="320" rx="12" fill="#e3ead7"/>'
    g += arrow(560, 200, 560, 120, INK, 4, 14) + T(560, 112, "N", 22, "middle", INK)
    g += line(ox, oy, 600, oy, INK2, 2, "6 6")
    g += arrow(ox, oy, hx, hy, TEAL, 6, 22) + T((ox + hx) / 2 - 20, (oy + hy) / 2 - 18, f"Heading {th:03.0f}, TAS {tas}", 22, "middle", TEAL)
    g += arrow(hx, hy, wx, wy, "#2f7fc0", 6, 18) + T(530, 226, "Wind 320 at 16", 22, "end", "#2f7fc0")
    g += arrow(ox, oy + 4, wx, wy + 4, MAR, 6, 22) + T((ox + wx) / 2, oy + 40, f"Track 090, groundspeed {gs:.0f}", 22, "middle", MAR)
    g += f'<circle cx="{ox}" cy="{oy}" r="7" fill="{INK}"/>'
    s, y = rows(420, [("Wind angle", "Wind direction minus true course: 320 minus 090 is 230.", INK),
                      ("Correction angle", f"Inverse sine of (wind × sine of the wind angle ÷ TAS): about {abs(wca):.0f}° left, since the wind is from the left. Heading {th:03.0f}.", TEAL),
                      ("Groundspeed", f"TAS × cosine of the WCA, minus wind × cosine of the wind angle: about {gs:.0f} knots. This wind is partly behind you.", MAR),
                      ("All in true", "FB winds and plotter courses are true. Solve in true, then convert to magnetic.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Wind triangle"), h


DIAGRAMS["c9-windtriangle"] = c9_windtriangle


def c9_chain():
    g = title("From the plotter to the compass")
    steps = [("True course", "off the plotter", "± wind correction angle"), ("True heading", "071 on Danny's leg one", "± variation: east is least, west is best"),
             ("Magnetic heading", "071 minus 7 east = 064", "± deviation, from the card under the compass"), ("Compass heading", "what you steer", None)]
    y = 84
    for i, (a, b, op) in enumerate(steps):
        c = [INK2, TEAL, MAR, INK][i]
        g += box(30, y, 580, 84, "#ffffff", c, 3)
        g += T(54, y + 38, a, 26, "start", c) + T(54, y + 68, b, 22, "start", INK2, 400)
        y += 84
        if op:
            g += arrow(80, y + 4, 80, y + 52, INK2, 4, 14) + T(104, y + 36, op, 22, "start", INK)
            y += 58
    s, y = rows(y + 24, [("Variation", "The angle between true and magnetic north here, from the dashed magenta isogonic lines. West of the agonic line it's east variation: subtract it.", TEAL),
                         ("Deviation", "The airplane's own error. The card says FOR a magnetic heading, STEER this on the compass.", MAR),
                         ("The trap", "Adding east variation.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "True to compass heading"), h


DIAGRAMS["c9-chain"] = c9_chain


def c9_compass():
    g = title("Magnetic compass errors")
    # acceleration error on east or west headings
    g += box(30, 80, 580, 290, "#ffffff")
    g += T(50, 118, "ANDS: on east or west headings", 25, "start", TEAL)
    g += bis(320, 240, 0.7, True)
    g += arrow(420, 300, 520, 300, INK, 5, 16) + T(470, 334, "heading east", 22, "middle", INK2, 400)
    g += T(60, 190, ["Accelerate:", "swings north"], 23, "start", TEAL, lh=28) + T(60, 300, ["Decelerate:", "swings south"], 23, "start", MAR, lh=28)
    # turning error
    g += box(30, 390, 580, 330, "#ffffff")
    g += T(50, 428, "UNOS: turning, northern hemisphere", 25, "start", MAR)
    cx, cy, r = 160, 580, 100
    g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#f3f1ec" stroke="{INK}" stroke-width="3"/>'
    for t, a in (("N", 0), ("E", 90), ("S", 180), ("W", 270)):
        ra = math.radians(a)
        g += T(cx + (r - 24) * math.sin(ra), cy - (r - 24) * math.cos(ra) + 9, t, 24, "middle", INK)
    g += loop(cx, cy, r + 18, r + 18, 0, -70, TEAL, 5, 16)
    g += loop(cx, cy, r + 18, r + 18, 0, 70, MAR, 5, 16)
    g += T(300, 500, ["Turning toward NORTH:", "the card lags. Roll out", "before the heading.", "Undershoot north."], 22, "start", TEAL, lh=27)
    g += T(300, 620, ["Turning toward SOUTH:", "the card leads. Roll out", "past the heading.", "Overshoot south."], 22, "start", MAR, lh=27)
    s, y = rows(744, [("Heading indicator", "The gyro drifts. Straight and level at a steady speed, reset it to the compass about every 15 minutes. Use the middle of the compass swing.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Compass errors"), h


DIAGRAMS["c9-compass"] = c9_compass


def c9_hemispheric():
    g = title("VFR cruising altitudes, 91.159")
    cx, cy, r = 320, 290, 180
    g += f'<path d="M{cx} {cy - r}A{r} {r} 0 0 1 {cx} {cy + r}Z" fill="#d6ebe9"/><path d="M{cx} {cy - r}A{r} {r} 0 0 0 {cx} {cy + r}Z" fill="#f2dde0"/>'
    g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="3"/>'
    g += line(cx, cy - r - 10, cx, cy + r + 10, INK, 3)
    g += T(cx, cy - r - 18, "000", 22, "middle", INK) + T(cx, cy + r + 38, "180", 22, "middle", INK)
    g += T(cx + 90, cy - 40, ["000 to 179", "ODD", "thousands", "+ 500"], 24, "middle", TEAL, lh=30)
    g += T(cx - 90, cy - 40, ["180 to 359", "EVEN", "thousands", "+ 500"], 24, "middle", MAR, lh=30)
    g += T(cx + 86, cy + 100, "7,500, 9,500", 22, "middle", TEAL, 400) + T(cx - 86, cy + 100, "6,500, 8,500", 22, "middle", MAR, 400)
    s, y = rows(530, [("Magnetic course", "Not heading. The rule keeps eastbound and westbound traffic 1,000 feet apart.", INK),
                      ("Only above 3,000 AGL", "Level cruise more than 3,000 feet above the surface, below 18,000 MSL. Under the Denver shelves you're usually lower than that, and the floors win.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Hemispheric rule"), h


DIAGRAMS["c9-hemispheric"] = c9_hemispheric


def cdi(cx, cy, crs, flag):
    """A VOR indicator face: centered needle, the course under the index, a TO or FROM flag."""
    return (f'<circle cx="{cx}" cy="{cy}" r="68" fill="{DK}" stroke="{LINE}" stroke-width="4"/>'
            + "".join(f'<circle cx="{cx + d}" cy="{cy + 4}" r="3.5" fill="#ffffff"/>' for d in (-48, -36, -24, -12, 12, 24, 36, 48))
            + f'<path d="M{cx} {cy - 30}V{cy + 26}" stroke="#ffffff" stroke-width="5"/>'
            + T(cx, cy - 38, crs, 22, "middle", AMB) + T(cx, cy + 52, flag, 22, "middle", "#ffffff"))


def c9_vor():
    g = title("A radial is FROM the station")
    g += f'<rect x="30" y="76" width="580" height="420" rx="12" fill="#e3ead7"/>'
    sx, sy = 300, 290
    a = math.radians(30)
    ux, uy = math.sin(a), -math.cos(a)
    g += line(sx - ux * 220, sy - uy * 220, sx + ux * 220, sy + uy * 220, BLUE, 4, "12 8")
    g += f'<path d="M{sx} {sy - 14}L{sx + 12} {sy + 8}H{sx - 12}Z" fill="{BLUE}"/>'
    g += T(sx - 18, sy + 6, "VOR", 22, "end", BLUE)
    g += T(sx + ux * 210 + 14, sy + uy * 210 + 12, "030 radial", 22, "start", BLUE)
    g += T(214, 488, "210 radial", 22, "start", BLUE)
    # airplane A northeast on the 030 radial, airplane B southwest on the 210
    ax, ay = sx + ux * 130, sy + uy * 130
    bx, by = sx - ux * 130, sy - uy * 130
    g += tri(ax, ay, 30, MAR, 0.8) + tri(bx, by, 30, MAR, 0.8)
    g += cdi(520, 186, "030", "FROM") + T(520, 280, ["Here: on the 030", "radial, northeast"], 22, "middle", INK, lh=24)
    g += cdi(120, 300, "030", "TO") + T(44, 396, ["Here: on the", "210 radial,", "flying 030", "goes TO it"], 22, "start", INK, lh=24)
    g += line(ax + 20, ay - 10, 470, 220, INK2, 2, "4 5") + line(bx - 20, by + 4, 180, 340, INK2, 2, "4 5")
    s, y = rows(520, [("The needle ignores heading", "Set the course you want to fly and it reads the right way. Set the reciprocal and you get reverse sensing.", INK),
                      ("Identify it", "Only the Morse code or voice ID is positive. DEN is dash dot dot, dot, dash dot. TEST, or silence, means don't use it.", TEAL),
                      ("Checks for IFR", "Ground plus or minus 4 degrees. Airborne plus or minus 6. Two receivers, within 4 of each other.", INK2),
                      ("Time to the station", "Station off the wingtip: seconds for the bearing to change, divided by degrees, is minutes. 90 seconds for 10 degrees: 9 minutes.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "VOR radials and the TO FROM flag"), h


DIAGRAMS["c9-vor"] = c9_vor


def c9_sixtyone():
    g = title("The 60 to 1 rule")
    g += f'<rect x="30" y="76" width="580" height="300" rx="12" fill="#e3ead7"/>'
    X = lambda mi: 70 + mi * 20
    yc = 160
    g += line(X(0), yc, X(26), yc, INK, 4) + T(X(13), yc - 14, "Course line", 22, "middle", INK)
    off = 46
    g += f'<circle cx="{X(0)}" cy="{yc}" r="8" fill="{INK}"/>' + T(X(0), yc - 16, "Start", 22, "middle", INK)
    g += line(X(0), yc, X(10), yc + off, RED, 4, "10 7") + f'<circle cx="{X(10)}" cy="{yc + off}" r="8" fill="{RED}"/>'
    g += T(X(10), yc + off + 34, ["After 10 miles,", "1 mile off"], 22, "middle", RED, lh=25)
    g += f'<path d="M{X(10)} {yc + off}L{X(26)} {yc}" stroke="{TEAL}" stroke-width="5"/>' + f'<circle cx="{X(26)}" cy="{yc}" r="8" fill="{TEAL}"/>'
    g += T(X(26), yc - 14, "Checkpoint", 22, "end", TEAL)
    g += T(X(18), yc + 88, ["back in 16", "more miles"], 22, "middle", TEAL, lh=25)
    s, y = rows(400, [("1 degree, 1 mile, 60 miles", "One degree off course is about one mile off for every 60 miles flown.", INK),
                      ("The error", "1 mile off in 10 miles: 1 × 60 ÷ 10 = 6 degrees. Turn 6 to stop the drift.", RED),
                      ("Getting back", "1 mile in 16 more miles: 60 ÷ 16, about 4 degrees. Turn 10 in all, then back to 6 once you're on the line.", TEAL)], 44)
    g += s
    h = y + 12
    return card(h, g, "60 to 1 rule"), h


DIAGRAMS["c9-sixtyone"] = c9_sixtyone


# ======================= Chapter 10: the no go (night) =======================
def c10_night():
    g = title("Three kinds of night, one Wednesday")
    X = lambda m: 50 + m * 5.4   # minutes after 4:20 PM
    # sky getting darker
    stops = [(0, "#dbe7ee"), (18, "#e9c79b"), (47, "#5b6f8c"), (100, "#16303f")]
    g += '<defs><linearGradient id="dusk" x1="0" x2="1" y1="0" y2="0">' + "".join(f'<stop offset="{m/100:.2f}" stop-color="{c}"/>' for m, c in stops) + '</linearGradient></defs>'
    g += f'<rect x="{X(0)}" y="90" width="{X(100) - X(0)}" height="90" rx="10" fill="url(#dusk)"/>'
    g += line(X(0), 210, X(100), 210, INK, 3)
    marks = [(18, "4:38", "Sunset", "Position lights on, 91.209", AMB),
             (47, "5:07", "Civil twilight ends", "Night begins, 1.1: night time and the night training count", TEAL),
             (78, "5:38", "1 hour after sunset", "Passenger currency window opens, 61.57(b)", MAR)]
    for i, (m, t, a, b, c) in enumerate(marks):
        g += line(X(m), 84, X(m), 222, c, 4) + T(X(m), 250, t, 23, "middle", c)
    g += f'<circle cx="{X(60)}" cy="210" r="9" fill="#ffffff" stroke="{INK}" stroke-width="3"/>' + T(X(60), 284, "5:20", 22, "middle", INK)
    s, y = rows(320, [(f"{t}  {a}", b, c) for m, t, a, b, c in marks], 44)
    g += s
    s, y = rows(y + 4, [("A landing at 5:20", "Counts as a night landing in your logbook. Doesn't count for 61.57.", INK),
                        ("61.57(b)", "To carry passengers between an hour after sunset and an hour before sunrise: 3 takeoffs and 3 landings to a FULL STOP in that period, within 90 days. Touch and goes don't count.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Three definitions of night"), h


DIAGRAMS["c10-night"] = c10_night


def c10_navlights():
    g = title("Reading another airplane's lights")
    R_, G_ = "#ff4b3e", "#3fd17a"
    # Biscuit from above with her lights
    s_ = 0.55
    g += at(320, 230, s_, plan())
    g += f'<circle cx="{320 - 300*s_:.0f}" cy="{230 - 42*s_:.0f}" r="10" fill="{R_}"/><circle cx="{320 + 300*s_:.0f}" cy="{230 - 42*s_:.0f}" r="10" fill="{G_}"/><circle cx="320" cy="{230 + 200*s_:.0f}" r="9" fill="#ffffff" stroke="{INK}" stroke-width="2"/>'
    g += T(320 - 300 * s_, 170, "Red, left tip", 22, "middle", "#c0392b") + T(320 + 300 * s_, 170, "Green, right tip", 22, "middle", DARKER[GRN])
    g += T(370, 352, "White, tail", 22, "start", INK)
    y = 390
    cases = [([R_, G_], "Red on your left, green on your right", "It's headed the way you are. You're seeing its back. Keep your spacing."),
             ([G_, R_], "Green on your left, red on your right", "That's its face. It's coming toward you."),
             ([R_], "Red alone", "It's crossing to your left."),
             ([G_], "Green alone", "It's crossing to your right."),
             (["#ffffff"], "One white light alone", "Its tail, going away.")]
    for cols, a, b in cases:
        g += f'<rect x="30" y="{y}" width="170" height="100" rx="10" fill="#16303f"/>'
        if len(cols) == 2:
            g += f'<circle cx="75" cy="{y + 50}" r="13" fill="{cols[0]}"/><circle cx="155" cy="{y + 50}" r="13" fill="{cols[1]}"/>'
        else:
            g += f'<circle cx="115" cy="{y + 50}" r="{11 if cols[0] == "#ffffff" else 13}" fill="{cols[0]}"/>'
        la, lb = wrap(a, 30), wrap(b, 32)
        g += T(220, y + 32, la, 22, "start", INK, 700, lh=26) + T(220, y + 32 + 26 * len(la), lb, 22, "start", INK2, 400, lh=25)
        y += max(116, 40 + 26 * len(la) + 25 * len(lb))
    s, y = rows(y + 6, [("91.209", "Position lights on from sunset to sunrise. Strobes may go off when they make things worse, like in haze. Position lights may not.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Position lights"), h


DIAGRAMS["c10-navlights"] = c10_navlights


def c10_pcl():
    g = title("Pilot controlled lighting")
    rows_ = [(7, "High", "#ffe08a"), (5, "Medium", "#e8c46a"), (3, "Low", "#b9984a")]
    y = 90
    for n, lab, c in rows_:
        g += T(30, y + 34, f"{n} clicks", 25)
        for k in range(n):
            g += f'<rect x="{170 + k * 34}" y="{y + 10}" width="22" height="34" rx="5" fill="{INK}"/>'
        g += f'<rect x="440" y="{y + 4}" width="170" height="46" rx="10" fill="{c}"/>' + T(525, y + 36, lab, 24, "middle", INK)
        y += 70
    s, y = rows(y + 16, [("Within 5 seconds", "Click the mic on the frequency in the Chart Supplement.", INK),
                         ("Seven first, always", "On some systems three won't wake everything. Start high, then dial it down.", RED),
                         ("15 minute timer", "It restarts on your last click. Click again overhead or turning final, so the runway doesn't go dark under you.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Pilot controlled lighting"), h


DIAGRAMS["c10-pcl"] = c10_pcl


def c10_eye():
    g = title("Why you look beside a light at night")
    cx, cy, r = 360, 250, 150
    g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#ffffff" stroke="{LINE}" stroke-width="4"/>'
    g += f'<ellipse cx="{cx - r + 10}" cy="{cy}" rx="14" ry="44" fill="#cfe3ee" stroke="{LINE}" stroke-width="3"/>'
    # retina: rods out at the edges, cones packed at the fovea
    for k in range(-60, 61, 6):
        a = math.radians(k)
        px, py = cx + (r - 8) * math.cos(a), cy + (r - 8) * math.sin(a)
        col = AMB if abs(k) <= 6 else TEAL
        g += f'<circle cx="{px:.1f}" cy="{py:.1f}" r="5" fill="{col}"/>'
    fx, fy = cx + r - 8, cy
    # straight at the light: lands on the fovea, no rods
    g += line(40, cy, fx, fy, RED, 3, "8 6") + f'<circle cx="40" cy="{cy}" r="8" fill="#ffe08a" stroke="{INK}" stroke-width="2"/>'
    # look about 10 degrees off: the image lands on rods
    a = math.radians(14)
    tx, ty = cx + (r - 8) * math.cos(a), cy + (r - 8) * math.sin(a)
    g += line(40, cy - 70, tx, ty, TEAL, 3, "8 6") + f'<circle cx="40" cy="{cy - 70}" r="8" fill="#ffe08a" stroke="{INK}" stroke-width="2"/>'
    g += T(36, cy + 40, ["Stare right at", "it: the fovea,", "no rods"], 22, "start", RED, lh=25)
    g += T(36, cy - 130, ["Look about 10°", "off: rods"], 22, "start", TEAL, lh=25)
    g += f'<circle cx="60" cy="452" r="7" fill="{AMB}"/>' + T(76, 460, "Cones: color, detail, the center", 22, "start", INK, 400)
    g += f'<circle cx="60" cy="486" r="7" fill="{TEAL}"/>' + T(76, 494, "Rods: dim light, no color, the edges", 22, "start", INK, 400)
    s, y = rows(524, [("The night blind spot", "5 to 10 degrees wide, right where you point your eyes. A dim light straight ahead can vanish.", RED),
                      ("Keep moving", "Even off center the picture fades in 2 or 3 seconds. Scan in pieces of 10 degrees or less, a second or more on each.", TEAL),
                      ("Dark adaptation", "About 30 minutes for the full set, about 20 under dim red light. A bright light wipes it out within a few seconds: shut one eye.", MAR),
                      ("Worse with", "Altitude, from about 5,000 feet cabin altitude. Carbon monoxide and smoking. Low vitamin A. Long exposure to bright sunlight.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "Night vision"), h


DIAGRAMS["c10-eye"] = c10_eye


def c10_glide():
    g = title("Best glide: 65 knots, flaps up")
    g += sky(30, 76, 580, 300)
    gy = 350
    g += f'<rect x="30" y="{gy}" width="580" height="26" fill="#c9b98f"/>'
    ax, ay = 90, 140
    g += bis(ax, ay - 20, 0.42, True)
    g += line(60, ay, 60, gy, INK, 3) + T(70, 250, ["1,000", "feet"], 22, "start", INK, lh=26)
    for x2, c in ((340, RED), (460, INK), (580, TEAL)):
        g += line(ax + 30, ay + 10, x2, gy, c, 4, None if c == INK else "10 7")
    g += T(330, gy + 58, "headwind", 22, "middle", RED) + T(460, gy + 58, "still air", 22, "middle", INK) + T(604, gy + 58, "tailwind", 22, "end", TEAL)
    s, y = rows(450, [("About 9 to 1", "From 1,000 feet above the ground, in still air, the club's card says about a mile and a half.", INK),
                      ("Wind", "A headwind takes some away and a tailwind gives some back, in proportion to what it does to your groundspeed.", "#2f7fc0"),
                      ("Best glide vs minimum sink", "Best glide goes the farthest. Minimum sink is a little slower: stays up longest, covers less ground. To get somewhere, fly best glide.", MAR),
                      ("First, always", "Pitch for best glide, trim, then think.", RED)], 44)
    g += s
    h = y + 12
    return card(h, g, "Best glide"), h


DIAGRAMS["c10-glide"] = c10_glide


def c10_keypos():
    g = title("Getting to the field: key positions")
    g += f'<rect x="30" y="76" width="580" height="420" rx="12" fill="#e3ead7"/>'
    ry = 400
    g += runway_h(150, 470, ry)
    tdx = 230
    g += f'<circle cx="{tdx}" cy="{ry}" r="9" fill="{RED}"/>' + T(tdx, ry + 42, "touchdown spot", 22, "middle", RED)
    # high key over the field, a descending turn to downwind, the downwind key abeam the spot, base, final
    hk = (400, ry)   # over the runway, high
    g += f'<circle cx="{hk[0]}" cy="{hk[1]}" r="10" fill="{TEAL}" stroke="#ffffff" stroke-width="3"/>' + T(hk[0], hk[1] + 42, ["High key,", "over the field"], 22, "middle", TEAL, lh=26)
    path = f"M{hk[0]} {hk[1]}C600 {hk[1]} 580 170 480 170H{tdx}Q100 170 90 300Q90 {ry} 140 {ry}"
    g += f'<path d="{path}" fill="none" stroke="{MAR}" stroke-width="5"/>'
    g += head(360, 170, 330, 170, MAR, 18) + head(110, 370, 128, 392, MAR, 18)
    g += f'<circle cx="{tdx}" cy="170" r="11" fill="{MAR}"/>' + T(tdx, 146, "Downwind key position", 22, "middle", MAR)
    g += T(tdx, 210, "abeam the spot, about pattern altitude", 22, "middle", INK, 400)
    g += line(tdx, 182, tdx, ry - 12, INK2, 2, "4 6")
    s, y = rows(520, [("The idea", "Get to a spot you know at a height you know, and the rest is an approach you've flown a hundred times. Some instructors call the downwind key low key.", INK),
                      ("High at the key", "Spiral down over the field to burn it off, or stretch the downwind.", TEAL),
                      ("Low at the key", "Cut the corner and turn in sooner.", RED),
                      ("Flaps last", "Hold them until you know you've made the field. Once they're out, they're out.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Engine failure key positions"), h


DIAGRAMS["c10-keypos"] = c10_keypos


# ======================= Chapter 11: the written =======================
def c11_acs():
    g = title("Reading a code on your test report")
    parts = [("PA", "Private Pilot Airplane ACS", INK), ("I", "Area of operation: Preflight Preparation", TEAL), ("C", "Task: Weather Information", MAR), ("K2", "The second knowledge element in that task", RED)]
    x = 70
    for i, (c, m, col) in enumerate(parts):
        w = 56 + 26 * len(c)
        g += chip(x, 90, w, 70, col, c, "#ffffff", 34)
        if i < 3:
            g += f'<circle cx="{x + w + 14}" cy="146" r="5" fill="{INK}"/>'
        x += w + 28
    y = 196
    for c, m, col in parts:
        g += chip(30, y, 74, 44, col, c, "#ffffff", 24) + T(120, y + 30, m, 22, "start", INK)
        y += 56
    y += 14
    s, y = rows(y, [("It tells you where, not what", "Nobody will tell you the question. Go back and learn the whole element.", INK),
                    ("It follows you", "Your instructor reviews the missed areas before signing you off for the checkride, and the examiner has to test them on the checkride.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "ACS codes"), h


DIAGRAMS["c11-acs"] = c11_acs


def c11_prorata():
    g = title("Sharing costs, 61.113(c)")
    cx, cy, r = 160, 220, 110
    for k in range(3):
        a0, a1 = math.radians(-90 + k * 120), math.radians(-90 + (k + 1) * 120)
        x0, y0 = cx + r * math.cos(a0), cy + r * math.sin(a0)
        x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
        g += f'<path d="M{cx} {cy}L{x0:.1f} {y0:.1f}A{r} {r} 0 0 1 {x1:.1f} {y1:.1f}Z" fill="{MAR if k == 0 else "#d6d0c2"}" stroke="#ffffff" stroke-width="4"/>'
    g += T(cx + 48, cy - 26, "you", 24, "middle", "#ffffff") + T(cx - 50, cy - 20, "1", 26, "middle", INK) + T(cx, cy + 70, "2", 26, "middle", INK)
    g += T(310, 150, ["Three aboard, the", "pilot included. You", "pay at least a third.", "More is fine. Less", "isn't."], 23, "start", INK, lh=30)
    s, y = rows(360, [("Shareable", "Fuel, oil, airport expenditures, rental fees. Nothing else.", DARKER[GRN]),
                      ("Not shareable", "Insurance, maintenance, depreciation, charts. The pilot pays those.", RED),
                      ("Common purpose", "You need your own reason to go there. Flying your cousin to get his truck doesn't count.", INK),
                      ("No holding out", "Don't advertise seats to the public. And free use of an airplane, or flight time, is compensation too.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Pro rata share"), h


DIAGRAMS["c11-prorata"] = c11_prorata


def c11_clocks():
    g = title("The clocks, counted to the end of the month")
    items = [("Third class medical, under 40 at the exam", 60, "calendar months", "April 2026 exam: good through April 30, 2031", TEAL),
             ("Medical, 40 or older at the exam", 24, "calendar months", "Walt, March 2025: through March 31, 2027", TEAL),
             ("Flight review, 61.56", 24, "calendar months", "December 2024: good through December 31, 2026", MAR),
             ("Knowledge test, 61.39", 24, "calendar months", "Passed January 2027: through January 31, 2029", MAR),
             ("BasicMed exam", 48, "calendar months", "Plus the online course every 24", INK2),
             ("Passengers, 61.57", 3, "90 days", "3 takeoffs and landings, sole manipulator, same category and class", RED)]
    y = 84
    for nm, mo, unit, ex, c in items:
        g += T(30, y + 24, nm, 23, "start", INK)
        w = max(30, mo * 8.6)
        g += f'<rect x="30" y="{y + 36}" width="{w:.0f}" height="30" rx="6" fill="{c}"/>'
        g += T(30 + w + 10 if w < 400 else 30 + w - 10, y + 59, f"{mo} {unit}" if unit != "90 days" else "90 days, not months", 22, "start" if w < 400 else "end", INK if w < 400 else "#ffffff")
        g += T(30, y + 94, wrap(ex, 48), 22, "start", INK2, 400, lh=25)
        y += 94 + 25 * len(wrap(ex, 48)) + 8
    s, y = note(y + 6, "Calendar months run to the last day of the month. Days are just days.", 44)
    g += s
    h = y + 26
    return card(h, g, "Currency and validity clocks"), h


DIAGRAMS["c11-clocks"] = c11_clocks


def c11_minalt():
    g = title("Minimum safe altitudes, 91.119")
    # congested: 1,000 above the highest obstacle within 2,000 feet
    g += sky(30, 76, 580, 300)
    gy = 350
    g += f'<rect x="30" y="{gy}" width="580" height="26" fill="#c9b98f"/>'
    # a horizontal radius: the airplane centered over the city, 2,000 ft out on each side
    cx = 320
    for x, hgt in ((163, 60), (203, 90), (243, 140), (283, 80), (323, 110), (363, 70), (403, 100), (443, 60)):
        g += f'<rect x="{x}" y="{gy - hgt}" width="34" height="{hgt}" fill="#8f9aa3"/>'
    g += line(110, gy - 140, 110, gy, INK2, 2, "4 5") + line(530, gy - 140, 530, gy, INK2, 2, "4 5")
    g += line(110, gy - 140, 530, gy - 140, INK2, 2, "4 5")
    g += bis(cx, 128, 0.45, True)
    g += arrow(cx + 62, gy - 144, cx + 62, 136, MAR, 5, 16) + T(cx + 76, 150, ["1,000 ft above", "the highest", "obstacle"], 22, "start", MAR, lh=24)
    g += f'<path d="M110 {gy + 34}V{gy + 54}M{cx} {gy + 30}V{gy + 58}M530 {gy + 34}V{gy + 54}M110 {gy + 44}H530" stroke="{INK}" stroke-width="3"/>'
    g += T((110 + cx) / 2, gy + 80, "2,000 ft", 22, "middle", INK) + T((cx + 530) / 2, gy + 80, "2,000 ft", 22, "middle", INK)
    g += T(40, 104, "Congested area: a city, a crowd", 23, "start", INK)
    s, y = rows(450, [("Anywhere", "High enough that if the engine quits you can land without undue hazard to people or property below.", INK),
                      ("Congested area", "1,000 feet above the highest obstacle within 2,000 feet horizontally of the airplane.", MAR),
                      ("Other areas", "500 feet above the surface.", TEAL),
                      ("Open water or sparse areas", "No closer than 500 feet to any person, vessel, vehicle, or structure.", "#2f7fc0"),
                      ("Except", "Taking off and landing.", INK2)], 44)
    g += s
    h = y + 12
    return card(h, g, "Minimum safe altitudes"), h


DIAGRAMS["c11-minalt"] = c11_minalt


def c11_ntsb():
    g = title("Sorting it under 49 CFR 830")
    cols = [("Accident", RED, ["Anyone dies within 30 days", "Serious injury", "Substantial damage"], "Notify the NTSB immediately. Written report within 10 days."),
            ("Serious incident", AMB, ["Flight control failure", "Crewmember can't do the job", "Fire in flight", "Collision in flight", "Property damage over $25,000", "Prop blade released, not from ground contact", "Overdue, believed in an accident"], "Notify immediately. Report only if the NTSB asks. Overdue and still missing after 7 days: written report."),
            ("Neither", DARKER[GRN], ["Engine failure by itself", "Flat tire, brakes, wheels", "Dented skin, bent cowling", "Dented wingtip, flaps", "Prop blade ground damage", "Simple broken finger"], "Nothing to the NTSB. A NASA report is still smart.")]
    y = 84
    for nm, c, items, act in cols:
        ls_items = []
        for it in items:
            ls_items += wrap(it, 40)
        h = 60 + 28 * len(items) + 30 + 26 * len(wrap(act, 42))
        g += box(30, y, 580, h, "#ffffff", c, 3)
        g += f'<rect x="30" y="{y}" width="580" height="46" rx="12" fill="{c}"/><rect x="30" y="{y + 30}" width="580" height="16" fill="{c}"/>'
        g += T(50, y + 32, nm, 25, "start", "#ffffff")
        yy = y + 76
        for it in items:
            g += f'<circle cx="56" cy="{yy - 7}" r="4" fill="{c}"/>' + T(70, yy, it, 22, "start", INK, 400)
            yy += 28
        g += T(50, yy + 12, wrap(act, 42), 22, "start", INK, 700, lh=26)
        y += h + 16
    s, y = rows(y + 4, [("Serious injury", "Hospital over 48 hours, starting within 7 days. Any fracture except simple fingers, toes, nose. Severe bleeding; nerve, muscle, or tendon damage; any internal organ; second or third degree burns, or any over 5 percent of the body.", RED),
                        ("Wreckage", "Preserve it. Move it only to get people out, protect it, or protect the public, and take photos first.", INK)], 44)
    g += s
    h = y + 12
    return card(h, g, "NTSB 830 notification"), h


DIAGRAMS["c11-ntsb"] = c11_ntsb


# ======================= Chapter 12: checkride =======================
def c12_tolerances():
    g = title("The checkride numbers, ACS 6C")
    tab = [("Pattern", "Altitude ±100 ft, airspeed ±10 kt"),
           ("Climb speeds", "+10, minus 5 knots"),
           ("Steep turns", "About 45° bank ±5, altitude ±100 ft, airspeed ±10 kt, roll out within 10° of entry heading"),
           ("Slow flight", "Altitude ±100 ft, heading ±10°, bank ±10°, airspeed +10, minus 0"),
           ("Instrument tasks", "200 ft, 20°, 10 knots"),
           ("Navigation and diversion", "200 ft, 15°"),
           ("Best glide", "±10 knots"),
           ("Approach speed, normal and short field", "+10, minus 5, gust factor added")]
    y = 84
    for i, (a, b) in enumerate(tab):
        la, lb = wrap(a, 16), wrap(b, 26)
        n = max(len(la), len(lb))
        h = 24 + 28 * n
        g += f'<rect x="30" y="{y}" width="580" height="{h}" fill="{"#ffffff" if i % 2 == 0 else PANEL}"/>'
        g += T(46, y + 34, la, 22, "start", MAR, 700, lh=28) + T(270, y + 34, lb, 22, "start", INK, 400, lh=28)
        y += h
    s, y = note(y + 20, "Slow flight: you can be a little fast. You can't be slow.", 44)
    g += s
    h = y + 26
    return card(h, g, "ACS tolerances"), h


DIAGRAMS["c12-tolerances"] = c12_tolerances


def c12_landings():
    g = title("Where the wheels have to touch")
    g += f'<rect x="30" y="76" width="580" height="330" rx="12" fill="#e3ead7"/>'
    X = lambda ft: 140 + ft * 0.9
    for i, (nm, dist, c) in enumerate((("Normal, and forward slip to a landing", 400, TEAL), ("Short field", 200, RED))):
        ry = 170 + i * 150
        g += T(46, ry - 50, nm, 23, "start", c)
        g += f'<rect x="46" y="{ry - 18}" width="548" height="36" fill="#55606a"/>'
        g += f'<rect x="{X(0)}" y="{ry - 18}" width="{X(dist) - X(0)}" height="36" fill="{c}" opacity=".55"/>'
        g += line(X(0), ry - 26, X(0), ry + 26, "#ffffff", 5) + T(X(0), ry + 52, "the point", 22, "middle", INK)
        g += line(X(dist), ry - 26, X(dist), ry + 26, c, 4) + T(X(dist), ry + 52, f"{dist} ft beyond", 22, "middle", c)
    s, y = rows(430, [("Normal and forward slip", "On the point the examiner picks, or within 400 feet beyond it.", TEAL),
                      ("Short field", "On the point or within 200 feet beyond, at the right attitude, minimum float, no side drift, on the centerline.", RED),
                      ("Don't mix them up", "200 is also the commercial standard for a normal landing. And forcing it onto a point you weren't going to make is the first way to fail. Go around.", MAR)], 44)
    g += s
    h = y + 12
    return card(h, g, "Landing touchdown standards"), h


DIAGRAMS["c12-landings"] = c12_landings


def c12_outcomes():
    g = title("Three ways a checkride ends")
    outs = [("Temporary airman certificate", "You passed. Good for up to 120 days, or until the plastic card arrives.", DARKER[GRN]),
            ("Notice of Disapproval", "You missed the standard on a task. Fail a task, fail that area; fail an area, fail the test. Keep going if you both agree: areas you pass count if you finish the rest within 60 days. Coming back takes the notice, a new signed application, more training, and a 61.49 endorsement.", RED),
            ("Letter of Discontinuance", "Stopped for weather, the airplane, illness, or another safe reason. It lists what you finished. Same 60 days. No new endorsement: the letter and your signed application.", AMB)]
    s, y = rows(84, outs, 44)
    g += s
    s, y = note(y + 6, "The notice needs a new instructor endorsement. The letter doesn't.", 44)
    g += s
    h = y + 26
    return card(h, g, "Practical test outcomes"), h


DIAGRAMS["c12-outcomes"] = c12_outcomes


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, fn in DIAGRAMS.items():
        svg, h = fn()
        p = os.path.join(OUT, f"dia-{name}.svg")
        open(p, "w").write(svg)
        print(f"{p} {W}x{h}")


if __name__ == "__main__":
    main()
