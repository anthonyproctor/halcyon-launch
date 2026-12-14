"""Draw animated SVG banners for Hearth, the INCOSE ASEP book (course id `asep`) -> courses/asep/art/full-chNN.svg.

Same approach as tools/chapter_art_pilot.py: the palette, STYLE animation classes and frame() come from tools/chapter_art.py
(loaded without running its PMP writer), and this file adds a few classes of its own inside the same prefers-reduced-motion guard,
so a reader who asks for less motion gets a still picture. The drawing helpers for the HEARTH module, the high bay, the test cell,
the Front Range and small faceless figures are borrowed from tools/scene_art_asep.py (its library section only), scaled up.
Everyday settings only: Front Range Orbital in a former lighting factory in Centennial, Colorado, real looking hardware, no
real logos, brands or people. Run from the repo root or anywhere: python3 tools/chapter_art_asep.py
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_src = open(os.path.join(ROOT, "tools", "chapter_art.py")).read()
ns = {}
exec(_src.split("A={}")[0], ns)  # palette, W, H, STYLE, frame, grad; the PMP banners are not written
BG, DK, MID, TEAL, LT, AMB, CRM, RED, GRN = (ns[k] for k in ("BG", "DK", "MID", "TEAL", "LT", "AMB", "CRM", "RED", "GRN"))
W, H = ns["W"], ns["H"]  # 1200 x 480

# scene library helpers (module_side, module_end, aisle, mountains, figure, gauge, ...), drawn in a 640x220 world; scale them with a <g transform>
_lib = open(os.path.join(ROOT, "tools", "scene_art_asep.py")).read().split("\nA = {}\n")[0]
L = {"__file__": os.path.join(ROOT, "tools", "scene_art_asep.py")}
exec(_lib, L)
NAVY, FONT, HAND, MONO, ALU, ALU2, ALU3, TAPE, BRICK, BRICK2, SKIN, WOOD, WOOD2 = (L[k] for k in ("NAVY", "FONT", "HAND", "MONO", "ALU", "ALU2", "ALU3", "TAPE", "BRICK", "BRICK2", "SKIN", "WOOD", "WOOD2"))
vgrad = L["vgrad"]

EXTRA = ('<style>@media (prefers-reduced-motion:no-preference){\n'
 '.drift{animation:drift 16s ease-in-out infinite alternate}@keyframes drift{to{transform:translateX(46px)}}\n'
 '.drift2{animation:drift 11s ease-in-out infinite alternate-reverse}\n'
 '.sway{animation:sway 5s ease-in-out infinite;transform-box:view-box;transform-origin:var(--o)}@keyframes sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}\n'
 '.shimmer{animation:shimmer 7s ease-in-out infinite}@keyframes shimmer{50%{opacity:.55}}\n'
 '.walk{animation:walk 10s ease-in-out infinite}@keyframes walk{0%,8%{transform:translateX(0)}92%,100%{transform:translateX(var(--d))}}\n'
 '.creep{animation:creep 9s ease-in-out infinite alternate;transform-box:view-box;transform-origin:var(--o)}@keyframes creep{0%,8%{transform:rotate(var(--a0,-40deg))}92%,100%{transform:rotate(0)}}\n'
 '.scrawl{stroke-dasharray:900;animation:scrawl 8s ease-out infinite}@keyframes scrawl{0%,6%{stroke-dashoffset:900}48%,100%{stroke-dashoffset:0}}\n'
 '.roll{animation:roll 20s linear infinite}@keyframes roll{from{transform:translateX(0)}to{transform:translateX(-160px)}}\n'
 '.c2{animation:c2 7.5s infinite}@keyframes c2{0%,31%{opacity:1}33%,100%{opacity:0}}\n'
 '.c3{animation:c3 7.5s infinite}@keyframes c3{0%,31%{opacity:0}33%,64%{opacity:1}66%,100%{opacity:0}}\n'
 '.c4{animation:c4 7.5s infinite}@keyframes c4{0%,64%{opacity:0}66%,98%{opacity:1}100%{opacity:0}}\n'
 '}</style>')
ns["STYLE"] = ns["STYLE"] + EXTRA  # frame() reads STYLE from its own namespace
frame = ns["frame"]


def lib(fn, *a, s=1.0, x=0, y=0, **k):
    """Draw a scene library helper scaled into banner space: lib("module_side", "b1m", 60, 40, s=2.2, x=100, y=80)."""
    return f'<g transform="translate({x} {y}) scale({s})">{L[fn](*a, **k)}</g>'


A = {}

fig = L["figure"]
JK = ("#3f5f7f", "#7a4a3a", "#4f6b4a", "#2f3a46", "#8a6a3a", "#5a4f7a", "#6b2f3a", "#46606a", "#9a7a52", "#334e6e")
HR = ("#3a2c24", "#1e1a18", "#6b4a2a", "#8a6a4a", "#2b2420", "#c8b89a")


def mtn(y, sx=1.875, sy=1.3, **k):
    return f'<g transform="translate(0 {y}) scale({sx} {sy})">{L["mountains"](**k)}</g>'


def hbwall(fy=240, col="#d7dad5", lights=(220, 600, 980), cols=(30, 410, 790, 1170)):
    """FRO's high bay at banner size: panel walls, truss band, crane rail, steel columns, hanging lights."""
    out = (f'<rect width="{W}" height="{fy}" fill="{col}"/>' + "".join(f'<path d="M{x} 44V{fy}" stroke="#c0c5c4" stroke-width="2"/>' for x in range(0, 1200, 40))
           + f'<rect width="{W}" height="44" fill="#5f6a72"/>' + "".join(f'<path d="M{x} 44L{x+100} 4L{x+200} 44" stroke="#4c565e" stroke-width="3" fill="none"/>' for x in range(0, 1200, 200))
           + '<path d="M0 44H1200" stroke="#4c565e" stroke-width="4"/><path d="M0 60H1200" stroke="#e0a83c" stroke-width="6"/>')
    out += "".join(f'<rect x="{x-10}" y="44" width="20" height="{fy-44}" fill="#8e979e"/><rect x="{x-6}" y="44" width="4" height="{fy-44}" fill="#a3abb1"/>' for x in cols)
    out += "".join(f'<path d="M{x} 44V78" stroke="#3a3f46" stroke-width="3"/><path d="M{x-26} 78h52l10 14h-72z" fill="#5f6a72"/><ellipse class="glow" cx="{x}" cy="96" rx="34" ry="7" fill="#fff6dc"/>' for x in lights)
    return out


def floor(fy, a="#b3b8ba", b="#80878b", id="fl"):
    return f'<defs>{vgrad(id, (0, a), (1, b))}</defs><rect y="{fy}" width="{W}" height="{H-fy}" fill="url(#{id})"/><path d="M0 {fy}H1200" stroke="#6f767a" stroke-width="3"/>'


def quad(fl, fr, nl, nr):
    """Bilinear map from (u along, v toward the viewer) to a floor trapezoid: far left, far right, near left, near right."""
    def P(u, v):
        fx = fl[0] + (fr[0] - fl[0]) * u; fy = fl[1] + (fr[1] - fl[1]) * u
        nx = nl[0] + (nr[0] - nl[0]) * u; ny = nl[1] + (nr[1] - nl[1]) * u
        return (fx + (nx - fx) * v, fy + (ny - fy) * v)
    return P


def poly(P, pts, **attrs):
    a = " ".join(f'{k.replace("_", "-")}="{v}"' for k, v in attrs.items())
    return '<path d="M' + "L".join("%.1f %.1f" % P(u, v) for u, v in pts) + f'Z" {a}/>'


def line(P, pts, **attrs):
    a = " ".join(f'{k.replace("_", "-")}="{v}"' for k, v in attrs.items())
    return '<path d="M' + "L".join("%.1f %.1f" % P(u, v) for u, v in pts) + f'" {a}/>'


def crowd(rows, seed=0):
    """Rows of people seen from behind: rows = [(y_feet, h, x0, x1, step)]."""
    out = ""
    i = seed
    for y, h, x0, x1, step in rows:
        x = x0 + (i * 7) % step
        while x < x1:
            out += fig(x, y + (i * 5) % 6, h=h + (i * 3) % 9, top=JK[i % 10], legs="#2a2f38", skin=SKIN[i % 4], hair=HR[i % 6])
            x += step + (i * 11) % (step // 2 + 1)
            i += 1
    return out


# 1 Not a Drill (redrawn 2026-12-13 for the commissioning frame): flight day one, orbital night, the quiet hour before 0300. The old
#   station the crew calls the house on the left (three older modules in beige blankets, one pair of solar arrays, a radiator, the
#   agency's capsule docked on top), HEARTH berthed to the house's forward node in the middle (a new white cylinder in its shielding
#   blanket, one window lit), the Keel at HEARTH's aft end (power and thruster node with its own long arrays, radiators and thruster
#   quads) and Halo's capsule docked behind it. Earth dark below with city lights, cloud and a thin line of airglow on the limb. No
#   real station's layout, no logos. Stars twinkle, the nav lights blink, the window light breathes and the ground drifts by.
import math as _m

def b1_hull(x, cy, L, D, id, top, low, seam, segs=4, endcap=14):
    """A cylindrical module side on: rounded end bulkheads, a top to bottom shade, blanket seams."""
    y, r = cy - D / 2, D / 2
    body = f'M{x} {y}H{x+L}Q{x+L+endcap} {y} {x+L+endcap} {cy}Q{x+L+endcap} {y+D} {x+L} {y+D}H{x}Q{x-endcap} {y+D} {x-endcap} {cy}Q{x-endcap} {y} {x} {y}Z'
    out = f'<defs>{vgrad(id, (0, top), (.45, top), (1, low))}</defs><path d="{body}" fill="url(#{id})"/>'
    out += "".join(f'<path d="M{x+i*L/segs:.1f} {y+2}V{y+D-2}" stroke="{seam}" stroke-width="2"/>' for i in range(1, segs))
    out += f'<path d="M{x-endcap+6} {cy-r*.3:.1f}H{x+L+endcap-6}" stroke="{seam}" stroke-width="1.5" opacity=".7"/>'
    return out


def b1_ring(x, cy, h, w=14, col="#8d969f"):
    return f'<rect x="{x}" y="{cy-h/2}" width="{w}" height="{h}" rx="3" fill="{col}"/>' + "".join(f'<circle cx="{x+w/2}" cy="{cy-h/2+6+k*(h-12)/5:.1f}" r="1.6" fill="#4a525b"/>' for k in range(6))


def b1_array(x, y, w, h, cols=2, rows=8, col="#1e2e4e", grid="#344b74", edge="#7d8590"):
    """A solar array wing on orbital night: dark cells, a faint grid catching earthlight, a light frame."""
    cw = (w - (cols - 1) * 4) / cols
    out = ""
    for c in range(cols):
        cx = x + c * (cw + 4)
        out += f'<rect x="{cx:.1f}" y="{y}" width="{cw:.1f}" height="{h}" fill="{col}" stroke="{edge}" stroke-width="1.5"/>'
        out += "".join(f'<path d="M{cx:.1f} {y+k*h/rows:.1f}H{cx+cw:.1f}" stroke="{grid}" stroke-width="1"/>' for k in range(1, rows))
        out += f'<path d="M{cx+cw/2:.1f} {y}V{y+h}" stroke="{grid}" stroke-width="1"/>'
    return out


def b1_radiator(x, y, w, h, n=6, rot=0):
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#c9ced6" stroke="#8d969f" stroke-width="1.5"/>'
            + "".join(f'<path d="M{x+k*w/n:.1f} {y}V{y+h}" stroke="#a7aeb8" stroke-width="1.2"/>' for k in range(1, n)) + '</g>')


def b1_capsule(cx, cy, ang, s=1.0, col="#dfe3e8", shade="#9aa3ae", shield="#4a4540"):
    """A crew capsule docked nose first: the narrow docking end at (cx, cy), the wide heat shield away from it, a couple of small windows."""
    return (f'<g transform="translate({cx} {cy}) rotate({ang}) scale({s})"><rect x="-4" y="-14" width="8" height="28" rx="2" fill="#8d969f"/>'
            f'<path d="M4 -18L56 -40V40L4 18Z" fill="{col}"/><path d="M4 6L56 16V40L4 18Z" fill="{shade}" opacity=".55"/>'
            f'<path d="M56 -40Q66 0 56 40" fill="{shield}" stroke="{shield}" stroke-width="6"/>'
            f'<rect x="22" y="-18" width="8" height="7" rx="2" fill="#2a3644"/><rect x="36" y="-23" width="8" height="7" rx="2" fill="#2a3644"/></g>')


def b1_thruster(x, y, flip=1):
    return (f'<rect x="{x-6}" y="{y-6}" width="12" height="12" rx="2" fill="#7d8590"/>'
            + "".join(f'<path d="M{x+dx} {y+dy}l{ex} {ey}" stroke="#55606c" stroke-width="3.5" stroke-linecap="round"/>' for dx, dy, ex, ey in ((0, -6 * flip, 0, -6 * flip), (6, 0, 6, 0), (-6, 0, -6, 0))))


b1_stars = "".join(f'<circle {"class=" + chr(34) + "twinkle" + chr(34) + " style=" + chr(34) + "animation-delay:-" + str(round((i * .37) % 2.5, 2)) + "s" + chr(34) if i % 4 == 0 else ""} cx="{(i*137.5)%1200:.1f}" cy="{(i*61.7)%330:.1f}" r="{.7+(i%3)*.4:.1f}" fill="#e8ecf4" opacity="{.45+(i%5)*.1:.2f}"/>' for i in range(110))
EC, ER = (600, 2240), 1900
def b1_on_earth(x, y):
    return (x - EC[0]) ** 2 + (y - EC[1]) ** 2 < (ER - 6) ** 2
b1_city = ""
for k in range(46):  # towns in clusters, not a grid: a center, then a few lights scattered around it
    tx, ty = (k * 293.7) % 1240 - 20, 350 + (k * 53.3) % 128
    for j in range(3 + k % 6):
        cx0 = tx + _m.sin(k * 12.9 + j * 4.1) * (10 + k % 4 * 6)
        cy0 = ty + _m.cos(k * 7.3 + j * 3.7) * (3 + k % 3 * 2)
        if b1_on_earth(cx0, cy0):
            b1_city += f'<circle cx="{cx0:.1f}" cy="{cy0:.1f}" r="{.8+((k+j)%4)*.4:.1f}" fill="#f3c66b" opacity="{.5+((k*j)%3)*.18:.2f}"/>'
b1_cloud = "".join(f'<ellipse cx="{(i*263)%1240-20}" cy="{372+(i*29)%96}" rx="{70+(i*31)%80}" ry="{7+(i%3)*3}" fill="#3a4a66" opacity=".35"/>' for i in range(11))

A[1] = frame(f'''{b1_stars}
<circle cx="{EC[0]}" cy="{EC[1]}" r="{ER+12}" fill="none" stroke="#2f6f9a" stroke-width="16" opacity=".14"/>
<circle cx="{EC[0]}" cy="{EC[1]}" r="{ER+3}" fill="none" stroke="#5fb3cf" stroke-width="3" opacity=".55"/>
<circle cx="{EC[0]}" cy="{EC[1]}" r="{ER}" fill="url(#earth1)"/>
<defs><clipPath id="earth1c"><circle cx="{EC[0]}" cy="{EC[1]}" r="{ER-2}"/></clipPath></defs>
<g clip-path="url(#earth1c)"><g class="drift">{b1_cloud}{b1_city}</g></g>
<g transform="translate(90 0)">{b1_array(236, 26, 72, 124)}{b1_array(236, 250, 72, 124)}<path d="M272 26V374" stroke="#8d969f" stroke-width="4"/>
{b1_array(845, 18, 44, 136, cols=1, rows=12, col="#22304a")}{b1_array(845, 246, 44, 136, cols=1, rows=12, col="#22304a")}<path d="M867 18V382" stroke="#8d969f" stroke-width="3.5"/>
{b1_radiator(70, 262, 104, 38, rot=8)}<path d="M120 232L118 264" stroke="#8d969f" stroke-width="4"/>
{b1_radiator(812, 262, 30, 54, 3, rot=-14)}{b1_radiator(898, 262, 30, 54, 3, rot=14)}
{b1_capsule(112, 170, -90, .9)}
<rect x="380" y="144" width="18" height="16" rx="3" fill="#a59f90"/><rect x="380" y="240" width="18" height="16" rx="3" fill="#a59f90"/>
{b1_hull(54, 200, 120, 64, "b1a", "#cfc7b4", "#7e786c", "#a9a291", 3, 12)}
{b1_ring(184, 200, 40, 12)}
{b1_hull(212, 200, 120, 74, "b1b", "#d6cfbd", "#837c6e", "#aea795", 3, 12)}
{b1_ring(342, 200, 44, 12)}
{b1_hull(368, 200, 44, 84, "b1c", "#d2cbb9", "#80796b", "#aaa391", 2, 16)}
{b1_ring(428, 200, 70, 14, "#9aa3ab")}
{b1_hull(458, 200, 320, 104, "b1h", "#dfe4ea", "#7f8a99", "#c9cfd6", 5, 20)}
<rect x="520" y="226" width="200" height="16" rx="3" fill="none" stroke="#b9c1ca" stroke-width="1.2"/><text x="620" y="239" text-anchor="middle" {FONT} font-size="13" letter-spacing="6" fill="#9aa4b0">HEARTH</text>
{"".join(f'<path d="M{x} 156h18" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/>' for x in (500, 584, 668))}
<circle cx="724" cy="182" r="9" fill="#2a3644" stroke="#9aa4b0" stroke-width="3"/><circle class="glow" cx="724" cy="182" r="6" fill="#f6d68a"/>
<circle cx="560" cy="182" r="8" fill="#2a3644" stroke="#9aa4b0" stroke-width="3"/>
{b1_ring(798, 200, 56, 12, "#9aa3ab")}
<defs>{vgrad("b1k", (0, "#c3c9d1"), (.5, "#a9b0ba"), (1, "#69727e"))}</defs><rect x="812" y="162" width="112" height="76" rx="14" fill="url(#b1k)"/>
<rect x="836" y="162" width="62" height="76" fill="#b8963f" opacity=".55"/>{"".join(f'<path d="M{836+k*12} 164V236" stroke="#8a6f30" stroke-width="1" opacity=".6"/>' for k in range(1, 6))}
{b1_thruster(820, 160)}{b1_thruster(916, 160)}{b1_thruster(820, 240, -1)}{b1_thruster(916, 240, -1)}
{b1_capsule(932, 200, 0, 1.05)}
<circle class="blink" cx="44" cy="198" r="4" fill="#ff5a4a"/><circle class="blink" style="animation-delay:-.8s" cx="1000" cy="164" r="4" fill="#5ee08a"/>
<circle class="blink" style="animation-delay:-.4s" cx="272" cy="22" r="3" fill="#f6f1e0"/></g>''',
 f'<defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03060e"/><stop offset=".7" stop-color="#08122a"/><stop offset="1" stop-color="#0d1c3a"/></linearGradient>'
 f'<linearGradient id="earth1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3358"/><stop offset=".04" stop-color="#0c1c36"/><stop offset="1" stop-color="#050b18"/></linearGradient></defs>'
 f'<rect width="{W}" height="{H}" fill="url(#sky1)"/>')

# 2 What They Actually Need: Tiago's blue tape on the high bay floor, HEARTH laid out flat at full size, 8 m by 4.4 m, the red X for
#   the hatch, quarters one and two by it, the galley, three and four past it, four tucked half behind the hygiene wall. A folding table
#   with Jun's laptop and a stopwatch, snow outside the bay door. The walk from quarter four to the hatch draws itself and the stopwatch ticks.
P2 = quad((420, 268), (1030, 268), (330, 440), (1150, 440))
tp = dict(fill="none", stroke=TAPE, stroke_width="5", stroke_linejoin="round")
tape2 = (poly(P2, [(0, 0), (1, 0), (1, 1), (0, 1)], **tp)
         + poly(P2, [(.05, 0), (.22, 0), (.22, .3), (.05, .3)], **tp) + poly(P2, [(.05, .7), (.22, .7), (.22, 1), (.05, 1)], **tp)
         + poly(P2, [(.3, 0), (.5, 0), (.5, .28), (.3, .28)], **tp)
         + poly(P2, [(.58, 0), (.74, 0), (.74, .3), (.58, .3)], **tp) + poly(P2, [(.58, .7), (.74, .7), (.74, 1), (.58, 1)], **tp)
         + poly(P2, [(.8, .4), (1, .4), (1, 1), (.8, 1)], **tp) + line(P2, [(.8, .62), (.7, .62)], **tp))
lab2 = "".join(f'<text x="{P2(u, v)[0]:.0f}" y="{P2(u, v)[1]+6:.0f}" text-anchor="middle" {HAND} font-size="{14+v*10:.0f}" fill="#2a5d9a" opacity=".85">{t}</text>'
               for u, v, t in ((.135, .15, "1"), (.135, .85, "2"), (.4, .14, "GALLEY"), (.66, .15, "3"), (.66, .85, "4"), (.9, .72, "HYG")))
hx, hy = P2(0, .5)
walk2 = line(P2, [(.66, .7), (.62, .5), (.3, .5), (.03, .5)], fill="none", stroke="#2b2f36", stroke_width="3", stroke_dasharray="3 9", stroke_linecap="round")
walk2b = line(P2, [(.66, .7), (.62, .5), (.3, .5), (.03, .5)], fill="none", stroke=AMB, stroke_width="4", stroke_linecap="round", opacity=".9")
SW = (150, 382)
A[2] = frame(f'''{hbwall(250)}
{L["window_view"]("b2d", 860, 110, 260, 140, top="#c9d1d8", low="#e9edf0", ground="#f3f5f7", frame="#7d8790", bars=False)}
<rect x="854" y="100" width="272" height="12" fill="#7d8790"/>
{floor(250)}
{"".join(f'<path d="M0 {y}H1200" stroke="#9aa0a3" stroke-width="1" opacity=".5"/>' for y in (300, 360, 430))}
{tape2}{lab2}
<path d="M{hx-30} {hy-20}L{hx+6} {hy+20}M{hx+6} {hy-20}L{hx-30} {hy+20}" stroke="{RED}" stroke-width="8" stroke-linecap="round"/>
{walk2}<path class="draw" d="{walk2b.split('d="')[1].split('"')[0]}" fill="none" stroke="{AMB}" stroke-width="4" stroke-linecap="round" opacity=".9"/>
<g transform="translate(300 300)"><circle r="16" fill="none" stroke="{TAPE}" stroke-width="9"/><circle cx="34" cy="10" r="14" fill="none" stroke="{TAPE}" stroke-width="8"/></g>
<rect x="20" y="380" width="250" height="10" fill="#c8b89a"/><rect x="20" y="390" width="250" height="5" fill="#a8977a"/><path d="M40 395L70 480M250 395L220 480M70 480L250 395" stroke="#5a5f66" stroke-width="5"/>
{L["laptop"](82, 380, 1.2, L["screen_doc"]("ConOps E2", 5))}
<circle cx="{SW[0]+40}" cy="{SW[1]-22}" r="20" fill="#2b2f36"/><circle cx="{SW[0]+40}" cy="{SW[1]-22}" r="16" fill="#f6f4ee"/><rect x="{SW[0]+36}" y="{SW[1]-48}" width="8" height="6" fill="#2b2f36"/>
<g class="tick" style="--o:{SW[0]+40}px {SW[1]-22}px"><path d="M{SW[0]+40} {SW[1]-22}V{SW[1]-35}" stroke="{RED}" stroke-width="2.5" stroke-linecap="round"/></g>
{L["clipboard"](232, 336, 30, 40, rot=6, lines=4)}''',
 f'<rect width="{W}" height="{H}" fill="#d7dad5"/>')

# 3 Good Requirements: the HEARTH room, week five. 133 in red marker on the whiteboard with Wes's box around it, the depressurization
#   target under it, Jun's nineteen page draft on the desk with Nadia's red pen marks, the red pen, and Wes's sticky note of three
#   obvious things. Snow on the Range out the window. The red marks write themselves and the coffee steams.
draft = ("".join(f'<rect x="{462+k*5}" y="{352-k*4}" width="250" height="118" fill="#fbfaf6" stroke="#d9d4c8" transform="rotate(-4 590 410)"/>' for k in range(3))
         + f'<g transform="rotate(-4 590 410)"><text x="490" y="362" {FONT} font-size="10" fill="{NAVY}">HEARTH SYSTEM REQUIREMENTS DRAFT 1</text>'
         + "".join(f'<path d="M490 {376+i*10}h{150+(i*37)%70}" stroke="#b9c0c6" stroke-width="3" stroke-linecap="round"/>' for i in range(9))
         + f'<path class="scrawl" d="M486 393q60 -4 120 0M486 433q40 3 90 -2M640 380l20 14M660 380l-20 14M598 416a26 9 0 1 1 1 0" stroke="{RED}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>')
A[3] = frame(f'''{L["window_view"]("b3w", 50, 60, 230, 180, ground="#eef1f3", frame="#c9c2b2")}
<rect x="330" y="30" width="700" height="290" rx="5" fill="#9aa4ad"/><rect x="340" y="40" width="680" height="270" fill="#f6f6f2"/>
<path d="M380 120H600Q624 120 624 150Q624 180 600 180H380Q356 180 356 150Q356 120 380 120Z" stroke="#9fb0c4" stroke-width="3" fill="none" opacity=".7"/>
{"".join(f'<path d="M{400+i*52} 124V176" stroke="#9fb0c4" stroke-width="2" opacity=".6"/>' for i in range(4))}
<text x="380" y="220" {HAND} font-size="17" fill="{NAVY}">E2 DEPRESS</text><text x="380" y="248" {HAND} font-size="17" fill="{NAVY}">TARGET 120 s</text>
<text x="380" y="282" {HAND} font-size="14" fill="#5b636b">11 TBD</text>
<text x="830" y="196" text-anchor="middle" {HAND} font-size="104" fill="{RED}">133</text>
<path class="scrawl" d="M714 90L948 84L952 220L712 226Z" stroke="{NAVY}" stroke-width="5" fill="none" stroke-linejoin="round"/>
<rect x="380" y="320" width="600" height="8" rx="3" fill="#8a949c"/><rect x="420" y="314" width="34" height="7" rx="3" fill="{RED}"/>
<rect x="0" y="330" width="{W}" height="150" fill="{WOOD}"/><path d="M0 330H1200" stroke="{WOOD2}" stroke-width="5"/>
{draft}<path d="M750 452L840 420" stroke="{RED}" stroke-width="7" stroke-linecap="round"/><path d="M836 421L846 418" stroke="#2b2b2b" stroke-width="7"/>
<rect x="160" y="400" width="240" height="40" rx="5" fill="#3a3f46"/>{"".join(f'<rect x="{168+(i%14)*16}" y="{406+(i//14)*11}" width="13" height="8" rx="2" fill="#5b636b"/>' for i in range(42))}
<g transform="rotate(-6 300 380)"><rect x="210" y="330" width="190" height="104" fill="#f4dd6b"/><rect x="210" y="330" width="190" height="12" fill="#000" opacity=".05"/>
<g {FONT} font-size="12.5" fill="#3a3324"><text x="222" y="362">HATCH HANDLE BOTH SIDES</text><text x="222" y="386">SEAT TRACK BOTH SIDES</text><text x="222" y="410">HARNESS OVERHEAD</text></g></g>
{L["mug"](1010, 440, TEAL, 2.0)}''',
 f'<rect width="{W}" height="{H}" fill="#e3ded3"/>')


# 4 Shape of the System: the big conference room, week seven. Jun's N-squared diagram on a plotter sheet covering the table, eight
#   elements on the diagonal, the old lighting company's wiring diagram still ghosted under the whiteboard, and on the wall screen the
#   model's interface check with Tamarack's rack: four port lines, three of them red. Cells light up in turn and the red lines blink.
P4 = quad((330, 236), (900, 236), (150, 470), (1080, 470))
ele = ("STRUCT", "AIR", "THERM", "POWER", "AVION", "FIRE", "CREW", "HALO")
n2 = poly(P4, [(0, 0), (1, 0), (1, 1), (0, 1)], fill="#fbfaf6", stroke="#d9d4c8", stroke_width="2")
n2 += "".join(line(P4, [(i / 8, 0), (i / 8, 1)], stroke="#b9c0c6", stroke_width="1.5") + line(P4, [(0, i / 8), (1, i / 8)], stroke="#b9c0c6", stroke_width="1.5") for i in range(1, 8))
n2 += "".join(poly(P4, [(i / 8 + .006, i / 8 + .008), ((i + 1) / 8 - .006, i / 8 + .008), ((i + 1) / 8 - .006, (i + 1) / 8 - .008), (i / 8 + .006, (i + 1) / 8 - .008)], fill=NAVY) for i in range(8))
n2 += "".join(f'<text x="{P4((i+.5)/8, (i+.62)/8)[0]:.0f}" y="{P4((i+.5)/8, (i+.62)/8)[1]:.0f}" text-anchor="middle" {FONT} font-size="{8+i*1.1:.1f}" fill="{CRM}">{t}</text>' for i, t in enumerate(ele))
marks = ((1, 2), (2, 1), (1, 4), (4, 1), (3, 1), (3, 2), (3, 4), (3, 5), (2, 7), (7, 2), (0, 7), (6, 1), (5, 4), (4, 7), (7, 3), (1, 6), (5, 6))
n2 += "".join(f'<circle cx="{P4((c+.5)/8, (r+.5)/8)[0]:.0f}" cy="{P4((c+.5)/8, (r+.5)/8)[1]:.0f}" r="{3+r*.5:.1f}" fill="#5b636b"/>' for r, c in marks)
hl = "".join(poly(P4, [(c / 8, r / 8), ((c + 1) / 8, r / 8), ((c + 1) / 8, (r + 1) / 8), (c / 8, (r + 1) / 8)], fill=AMB, opacity=".45", **{"class": k}) for (r, c), k in (((1, 2), "c2"), ((3, 1), "c3"), ((1, 6), "c4")))
ports = (f'<rect width="472" height="164" fill="#f7f9fb"/><rect width="472" height="16" fill="{NAVY}"/><text x="8" y="12" {FONT} font-size="10" fill="#fff">HEARTH MODEL · INTERFACE CHECK · AIR RACK</text>'
         + "".join(f'<rect x="20" y="{28+i*33}" width="120" height="24" fill="#dfe9f2" stroke="{NAVY}"/><text x="80" y="{44+i*33}" text-anchor="middle" {FONT} font-size="9" fill="{NAVY}">{t}</text><rect x="136" y="{36+i*33}" width="8" height="8" fill="{NAVY}"/>'
                   for i, t in enumerate(("POWER 120 V", "COOLANT LOOP", "AVIONICS NET", "STRUCTURE")))
         + f'<rect x="320" y="28" width="130" height="122" fill="#eef0e6" stroke="{NAVY}"/><text x="385" y="92" text-anchor="middle" {FONT} font-size="10" fill="{NAVY}">AIR RACK</text>'
         + "".join(f'<rect x="316" y="{36+i*33}" width="8" height="8" fill="{NAVY}"/>' for i in range(4))
         + "".join(f'<path {"class=" + chr(34) + "blink" + chr(34) if i < 3 else ""} d="M144 {40+i*33}H316" stroke="{RED if i < 3 else GRN}" stroke-width="3"/>' for i in range(4))
         + f'<text x="230" y="36" text-anchor="middle" {FONT} font-size="8" fill="{RED}">28 V / 120 V</text>')
ghost = ("".join(f'<circle cx="{110+i*80}" cy="{100+(i%2)*40}" r="12" fill="none" stroke="#7a8590" stroke-width="2"/><path d="M{102+i*80} {92+(i%2)*40}l16 16M{118+i*80} {92+(i%2)*40}l-16 16" stroke="#7a8590" stroke-width="2"/>' for i in range(5))
         + '<path d="M70 70H450M70 70V170M130 70V100M210 70V140M290 70V100M370 70V140M450 70V100" stroke="#7a8590" stroke-width="2" fill="none"/>')
A[4] = frame(f'''<rect width="{W}" height="230" fill="#dcd8cf"/>
<rect x="50" y="30" width="420" height="170" rx="4" fill="#9aa4ad"/><rect x="58" y="38" width="404" height="154" fill="#f6f6f2"/><g opacity=".2">{ghost}</g>
<g {HAND} font-size="16" fill="{NAVY}"><text x="80" y="66">VERBS:</text><text x="80" y="96">SUPPLY AIR</text><text x="80" y="122">REJECT HEAT</text><text x="260" y="96">DETECT FIRE</text><text x="260" y="122">MAKE POWER SAFE</text></g>
<rect x="640" y="18" width="490" height="190" rx="5" fill="#23272d"/><g transform="translate(649 27)">{ports}</g>
<path d="M0 230H1200V480H0Z" fill="#6f553f"/><path d="M0 230H1200" stroke="#8a6a4c" stroke-width="5"/>
{n2}{hl}
<path d="M1000 452L1090 414" stroke="#e0b25c" stroke-width="8" stroke-linecap="round"/><path d="M1086 416L1098 411" stroke="#2b2b2b" stroke-width="8"/>
{L["mug"](110, 420, "#3f7fc8", 2.2)}{L["paper_cup"](1130, 360, 1.6)}''',
 f'<rect width="{W}" height="{H}" fill="#dcd8cf"/>')

# 5 The Trade: the first Monday of the month in the high bay, everyone in jackets because the heaters don't catch up until noon. Amara
#   on the old stenciled crate with an index card, four hundred people around it, the coffee urn on a folding table, and Tiago's blue
#   tape on the floor with its second red X at the aft end. The radiant heaters glow, the urn steams and someone hurries in late.
P5 = quad((720, 262), (1150, 262), (700, 318), (1190, 318))
A[5] = frame(f'''{hbwall(250, lights=(140, 600, 1060))}
{"".join(f'<rect x="{x}" y="70" width="120" height="12" rx="4" fill="#5b636b"/><rect class="glow" x="{x+6}" y="80" width="108" height="5" rx="2" fill="#f08a3a" opacity=".85"/>' for x in (300, 780))}
{L["window_view"]("b5d", 880, 120, 230, 130, top="#9fb8cc", low="#e3e8ea", ground="#c9c4ae", frame="#7d8790", bars=False)}
<path d="M880 230q30-6 60 0t60 0t60 0t50 0v20H880z" fill="#f3f5f7"/>
{floor(250)}
{poly(P5, [(0, 0), (1, 0), (1, 1), (0, 1)], fill="none", stroke=TAPE, stroke_width="4")}
{"".join(f'<path d="M{P5(u, .5)[0]-14} {P5(u, .5)[1]-7}L{P5(u, .5)[0]+14} {P5(u, .5)[1]+7}M{P5(u, .5)[0]+14} {P5(u, .5)[1]-7}L{P5(u, .5)[0]-14} {P5(u, .5)[1]+7}" stroke="{RED}" stroke-width="5" stroke-linecap="round"/>' for u in (0, 1))}
<rect x="80" y="300" width="200" height="8" fill="#c8b89a"/><path d="M96 308V360M264 308V360" stroke="#5a5f66" stroke-width="5"/>
<rect x="110" y="244" width="46" height="56" rx="6" fill="#b9c0c6"/><rect x="104" y="240" width="58" height="8" rx="3" fill="#8a929a"/><rect x="128" y="286" width="12" height="8" fill="#3a3f46"/>
<path class="steam" d="M126 232q8-14 0-28M142 232q8-14 0-28" stroke="#f3f1ec" stroke-width="4" fill="none"/>
{"".join(L["paper_cup"](x, 300, .9) for x in (186, 212, 238))}
<rect x="500" y="300" width="160" height="96" fill="#9a7a52"/><path d="M500 300h160M500 348h160M500 396h160" stroke="#7d6040" stroke-width="4"/><path d="M500 300v96M660 300v96" stroke="#7d6040" stroke-width="6"/>
<text x="580" y="332" text-anchor="middle" font-family="Courier New, monospace" font-weight="700" font-size="17" fill="#3a2a1a" opacity=".75">CENTENNIAL</text><text x="580" y="378" text-anchor="middle" font-family="Courier New, monospace" font-weight="700" font-size="17" fill="#3a2a1a" opacity=".75">LIGHTING</text>
{fig(580, 300, h=104, top="#7a3a4a", legs="#2f3a46", skin=SKIN[2], hair="#1e1a18", back=False)}<rect x="594" y="234" width="16" height="11" fill="{CRM}" transform="rotate(-10 602 240)"/>
{crowd([(352, 50, 20, 470, 52), (352, 50, 700, 1190, 52)], 1)}
{crowd([(400, 62, 0, 460, 58), (400, 62, 720, 1200, 58)], 5)}
{crowd([(446, 76, -10, 1210, 66)], 9)}
{crowd([(486, 92, -20, 1220, 84)], 13)}
<g class="walk" style="--d:-140px">{fig(1170, 470, h=86, top="#c0473b", legs="#2a2f38", skin=SKIN[1], hair="#6b4a2a")}</g>''',
 f'<rect width="{W}" height="{H}" fill="#d7dad5"/>')

# 6 Tamarack: Tamarack Life Systems in Frederick on a spring afternoon, a low metal building that was a tractor dealership once, past
#   the grain elevator, the empty frame of the old dealer sign still on its pole. Through the service bay window, the clean room: the air
#   rack's frame on its stand, two technicians in coveralls, and Pavel's magnet board of twenty work packages. Clouds drift, a pickup
#   passes on the county road and a magnet goes green.
board = ("".join(f'<rect x="{652+(i%5)*24}" y="{300+(i//5)*16}" width="20" height="12" rx="2" fill="{"#5fa37a" if i < 4 else "#e8e6e0"}" stroke="#9aa4ad"/>' for i in range(20))
         + f'<rect class="c3" x="748" y="300" width="20" height="12" rx="2" fill="#5fa37a"/>')
A[6] = frame(f'''{L["clouds"]("drift", ".95", ((120, 50, 2.2), (560, 30, 1.6), (980, 70, 2.0)))}
{mtn(150, sy=.75, far="#8f9ab6", near="#7a88a2", snow="#f3f5f8")}
<path d="M0 262H1200V480H0Z" fill="#a9b07a"/><path d="M0 262H1200V290Q600 280 0 292Z" fill="#b9bc88"/>
<g fill="#c9ccc6"><rect x="1010" y="96" width="44" height="176"/><rect x="1054" y="96" width="44" height="176"/><rect x="1098" y="96" width="44" height="176"/></g>
<g fill="#b4b8b2"><rect x="1010" y="96" width="8" height="176"/><rect x="1054" y="96" width="8" height="176"/><rect x="1098" y="96" width="8" height="176"/></g>
<rect x="1142" y="60" width="44" height="212" fill="#bfc3bd"/><rect x="1150" y="70" width="12" height="16" fill="#5d6f7a"/><path d="M1010 96h132" stroke="#a8aca6" stroke-width="4"/>
<path d="M1186 120L1200 150" stroke="#8a8f88" stroke-width="5"/>
<g transform="translate(-150 -120) scale(1.3)"><rect x="160" y="250" width="680" height="16" fill="#9aa6a4"/><rect x="160" y="266" width="680" height="134" fill="#c9cfc9"/>
{"".join(f'<path d="M{x} 266V400" stroke="#b7bdb7" stroke-width="2"/>' for x in range(168, 840, 12))}
<rect x="160" y="270" width="680" height="22" fill="#2f5a4a"/><text x="500" y="287" text-anchor="middle" {FONT} font-size="15" letter-spacing="3" fill="{CRM}">TAMARACK LIFE SYSTEMS</text>
<rect x="190" y="310" width="140" height="70" fill="#7f97a8"/><path d="M260 310V380M190 345H330" stroke="#c9cfc9" stroke-width="4"/><rect x="350" y="320" width="34" height="80" fill="#5a6a74"/>
<rect x="420" y="304" width="190" height="96" fill="#8a929a"/>{"".join(f'<path d="M420 {310+k*11}H610" stroke="#7a828a" stroke-width="3"/>' for k in range(8))}
<rect x="628" y="300" width="196" height="100" fill="#7d8790"/><rect x="636" y="306" width="180" height="88" fill="#f2f5f6"/>
{board}
<rect x="700" y="346" width="64" height="40" fill="#9aa3ab"/><rect x="706" y="352" width="22" height="28" fill="#6c7680"/>{"".join(f'<path d="M734 {354+k*6}h24" stroke="#5b636b" stroke-width="2"/>' for k in range(5))}<path d="M700 386h64l-4 8h-56z" fill="#2f6aa3"/>
{fig(672, 394, h=52, garb="bunny")}{fig(792, 394, h=50, garb="bunny")}
<path d="M630 306h192" stroke="#fff" stroke-width="3" opacity=".6"/>
</g><path d="M1000 410V200" stroke="#7a828a" stroke-width="8"/><rect x="950" y="190" width="110" height="64" fill="none" stroke="#7a828a" stroke-width="6"/>
<path d="M0 400H1200V430H0Z" fill="#b4ad98"/>
<g transform="translate(260 408)"><path d="M0 0V-14L14 -16L24 -30H54L64 -16H96V0Z" fill="#6f7f8f"/><path d="M28 -27H50L56 -17H28Z" fill="#2a3a4a"/><circle cx="20" cy="2" r="8" fill="#1e1a18"/><circle cx="78" cy="2" r="8" fill="#1e1a18"/></g>
<path d="M0 442H1200V470H0Z" fill="#5b6068"/><path d="M0 456H1200" stroke="#e8d27a" stroke-width="2" stroke-dasharray="30 26"/>
<g class="walk" style="--d:-1400px"><g transform="translate(1260 462)"><path d="M0 0V-14L14 -16L22 -28H48L56 -16H90V0Z" fill="#9a4a3a"/><path d="M26 -25H44L50 -17H26Z" fill="#2a3a4a"/><circle cx="18" cy="2" r="7" fill="#1e1a18"/><circle cx="72" cy="2" r="7" fill="#1e1a18"/></g></g>
{"".join(f'<path d="M{x} 480V430" stroke="#7a6a52" stroke-width="4"/>' for x in range(20, 1200, 90))}<path d="M0 440H1200M0 452H1200" stroke="#5a5048" stroke-width="1.2"/>''',
 f'<defs><linearGradient id="sky6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f86bf"/><stop offset=".75" stop-color="#a9c9e2"/><stop offset="1" stop-color="#e2ecf0"/></linearGradient></defs>'
 f'<rect width="{W}" height="{H}" fill="url(#sky6)"/>')



def blockwall(fy, col="#b9bbb4", line="#a6a8a1"):
    """The pressure test cell's concrete block walls with a yellow and black stripe up top."""
    return (f'<rect width="{W}" height="{fy}" fill="{col}"/>' + "".join(f'<path d="M0 {y}H1200" stroke="{line}" stroke-width="2"/>' for y in range(44, fy, 40))
            + "".join(f'<path d="M{x} {y}V{y+40}" stroke="{line}" stroke-width="2"/>' for y in range(44, fy - 30, 40) for x in range((y // 40 % 2) * 50, 1200, 100))
            + f'<rect width="{W}" height="34" fill="#6b747c"/><path d="M0 28H1200" stroke="#e0a83c" stroke-width="9" stroke-dasharray="26 18"/>')


# 7 The Seal: the pressure test cell, week fourteen. HEARTH's forward hatch bolted to Tiago's blue test stand, bare aluminum with blue
#   tape on its edges and the black silicone seal around the door, the round door of the leak chamber open behind, the valve panel with
#   its six lockout tags, the cell's schedule on the whiteboard. The leak test gauge comes up to pressure and the tags stir.
A[7] = frame(f'''{blockwall(340)}
{"".join(f'<path d="M{x} 34V58" stroke="#3a3f46" stroke-width="3"/><path d="M{x-24} 58h48l8 10h-64z" fill="#5f6a72"/><ellipse class="glow" cx="{x}" cy="74" rx="30" ry="6" fill="#fff6dc"/>' for x in (300, 900))}
<circle cx="170" cy="230" r="160" fill="#8d969f"/><circle cx="170" cy="230" r="140" fill="#a7afb7"/><circle cx="170" cy="230" r="118" fill="#2c3238"/><circle cx="170" cy="230" r="118" fill="none" stroke="#5b636b" stroke-width="6"/>
{"".join(f'<circle cx="{170+150*__import__("math").cos(a/57.3):.0f}" cy="{230+150*__import__("math").sin(a/57.3):.0f}" r="4" fill="#5b636b"/>' for a in range(0, 360, 20))}
<path d="M110 300L230 300L250 360H90Z" fill="#3a4148" opacity=".6"/><path d="M60 480L120 340M280 480L220 340" stroke="#6b737b" stroke-width="5"/>
<rect x="340" y="50" width="150" height="92" rx="4" fill="#9aa4ad"/><rect x="346" y="56" width="138" height="80" fill="#f6f6f2"/>
<g {HAND} font-size="12" fill="{NAVY}"><text x="354" y="78">CELL SCHEDULE</text><text x="354" y="100">FWD HATCH LEAK</text><text x="354" y="122">SEAL FIXTURE</text></g><path d="M464 92l6 6 10-12" stroke="{GRN}" stroke-width="3.5" fill="none"/>
<rect x="0" y="340" width="{W}" height="140" fill="#8a9094"/><path d="M0 340H1200" stroke="#6f767a" stroke-width="3"/>
<rect x="516" y="190" width="18" height="150" fill="#2f6aa3"/><rect x="746" y="190" width="18" height="150" fill="#2f6aa3"/>
{L["test_stand"](640, 392, 320, 56)}
{L["module_end"](640, 216, 124)}
{"".join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{TAPE}" opacity=".9"/>' for x, y, w, h in ((625, 94, 30, 9), (625, 329, 30, 9), (518, 204, 9, 26), (753, 204, 9, 26)))}
<path d="M760 300Q800 330 830 300T880 280" stroke="#2b2f36" stroke-width="6" fill="none"/>
<path d="M812 340V286" stroke="#7d868f" stroke-width="8"/>{L["gauge"](812, 256, 28, 70, cls="creep", red_from=100)}
<path d="M860 98H1150" stroke="#5b636b" stroke-width="5"/>{lib("lockout_tags", 0, 0, 6, 14, s=2.6, x=890, y=98)}
{lib("valve_panel", 0, 0, 120, 66, s=2.3, x=868, y=172)}
<path d="M1180 340V180" stroke="#7d868f" stroke-width="10"/><path d="M1180 190H1146" stroke="#7d868f" stroke-width="10"/>
<g transform="translate(300 450)"><ellipse rx="70" ry="16" fill="none" stroke="#2b2f36" stroke-width="7"/><ellipse rx="52" ry="11" fill="none" stroke="#2b2f36" stroke-width="7"/></g>''',
 f'<rect width="{W}" height="{H}" fill="#b9bbb4"/>')

# 8 Thinner Than It Looks: ten past six on a Friday in May, CDR just over. The forward hatch qualification article hangs from the
#   overhead crane on its four leg sling, a load cell between the hook and the shackle reading 906, the empty test stand under it, and
#   on the rolling whiteboard the CDR mass chart: the allocation, the estimate with its growth on its own line, the floor. Evening sun
#   comes through the bay door. The hatch turns a little on the sling and the readout settles.
mass = (f'<rect x="790" y="150" width="340" height="220" rx="4" fill="#9aa4ad"/><rect x="798" y="158" width="324" height="204" fill="#f6f6f2"/>'
        f'<text x="814" y="186" {FONT} font-size="16" fill="{NAVY}">MASS MARGIN AT CDR</text>'
        f'<path d="M830 340H1100" stroke="#5b636b" stroke-width="3"/>'
        f'<rect x="850" y="206" width="70" height="134" fill="#9fb4c4"/><text x="885" y="356" text-anchor="middle" {FONT} font-size="11" fill="#3a3f46">ALLOC</text>'
        f'<rect x="960" y="262" width="70" height="78" fill="{TEAL}"/><rect x="960" y="248" width="70" height="14" fill="#e8b04a"/><text x="995" y="356" text-anchor="middle" {FONT} font-size="11" fill="#3a3f46">EST + GROWTH</text>'
        f'<path d="M836 232H1050" stroke="{RED}" stroke-width="3" stroke-dasharray="10 7"/><text x="1056" y="237" {FONT} font-size="11" fill="{RED}">FLOOR</text>'
        f'<path d="M1040 233V247M1034 233h12M1034 247h12" stroke="{NAVY}" stroke-width="2"/><text x="1052" y="262" {HAND} font-size="15" fill="{NAVY}">110</text>'
        f'<path d="M820 370L806 470M1100 370L1114 470" stroke="#6b737b" stroke-width="6"/><circle cx="806" cy="472" r="6" fill="#2a2d33"/><circle cx="1114" cy="472" r="6" fill="#2a2d33"/>')
A[8] = frame(f'''{hbwall(300, lights=(200, 1000), cols=(30, 410, 1170))}
<rect x="430" y="96" width="290" height="204" fill="#7d8790"/>{L["window_view"]("b8d", 440, 110, 270, 190, top="#e8b37a", low="#f6dcae", ground="#b6a27a", frame="#7d8790", bars=False)}
{floor(300)}
<rect x="0" y="70" width="{W}" height="22" fill="#e0b23a"/><path d="M0 92H1200" stroke="#b88e22" stroke-width="4"/>{"".join(f'<path d="M{x} 70l11 22l11 -22" stroke="#c99a2a" stroke-width="3" fill="none"/>' for x in range(0, 1200, 22))}
<rect x="250" y="88" width="90" height="34" rx="4" fill="#5b636b"/>
<g class="sway" style="--o:295px 120px">
<path d="M295 122V150" stroke="#2b2f36" stroke-width="4"/><path d="M280 150h30l-4 18h-22z" fill="#e0b23a"/><path d="M295 168q-10 8 0 14" stroke="#2b2f36" stroke-width="5" fill="none"/>
<rect x="270" y="182" width="50" height="42" rx="5" fill="#3a3f46"/><rect x="276" y="190" width="38" height="18" fill="#1c2a22"/><text class="flick" x="295" y="204" text-anchor="middle" font-family="Courier New, monospace" font-weight="700" font-size="14" fill="#7fe0a0">906</text>
<path d="M295 224V234" stroke="#2b2f36" stroke-width="5"/>
<path d="M295 236L232 266M295 236L358 266M295 236L252 258M295 236L338 258" stroke="#e8743b" stroke-width="5"/>
{L["module_end"](295, 336, 86)}
</g>
{L["test_stand"](295, 486, 240, 26)}
<path d="M318 110q120 50 150 250" stroke="#2b2f36" stroke-width="2" fill="none"/>{fig(480, 470, h=110, top="#46606a", legs="#2a2f38", skin=SKIN[1], hair="#2b2420")}<rect x="460" y="372" width="14" height="22" rx="3" fill="#e0b23a"/>
{mass}''',
 f'<rect width="{W}" height="{H}" fill="#d7dad5"/>')

# 9 Pueblo: Frank's backyard on a June evening. The low sun over the Wet Mountains, the utility poles and their lines along the alley,
#   the chain link fence, and his tomato plants in their cages, heavy with fruit. Through the kitchen window, the table set for three
#   under a hanging lamp. The sun glows, the tomatoes stir in the breeze and the light shimmers.
fence = ("".join(f'<path d="M{x} 270L{x+40} 336M{x+40} 270L{x} 336" stroke="#9aa0a6" stroke-width="1.2"/>' for x in range(430, 1200, 14))
         + '<path d="M430 270H1200" stroke="#8a9096" stroke-width="5"/>' + "".join(f'<path d="M{x} 266V336" stroke="#8a9096" stroke-width="5"/>' for x in (440, 700, 960, 1190)))
pls = ""
for x in (520, 900, 1260):
    pls += f'<path d="M{x} 60V300" stroke="#5a4636" stroke-width="9"/><path d="M{x-46} 80H{x+46}" stroke="#5a4636" stroke-width="7"/>' + "".join(f'<rect x="{x+d-3}" y="70" width="6" height="11" fill="#a9c2cc"/>' for d in (-40, 0, 40))
pls += "".join(f'<path d="M{a+d} 72Q{(a+b)/2+d} {88} {b+d} 72" stroke="#2f3236" stroke-width="2" fill="none"/>' for a, b in ((-260, 520), (520, 900), (900, 1260)) for d in (-40, 0, 40))
toms = "".join(f'<g class="sway" style="--o:{x}px 430px;animation-delay:-{i*.8}s">{L["tomato_plants"](x, 430, 1, 0, 2.1)}<path d="M{x-34} 430L{x-22} 300M{x+34} 430L{x+22} 300M{x-30} 380H{x+30}M{x-26} 340H{x+26}" stroke="#9aa0a6" stroke-width="2.5" fill="none"/></g>' for i, x in enumerate((600, 700, 800, 900, 1000)))
kitchen = (f'<rect x="130" y="180" width="200" height="120" fill="#e9d6b0"/><rect x="130" y="270" width="200" height="30" fill="#c9b08a"/>'
           f'<path d="M230 180V206" stroke="#3a3f46" stroke-width="2"/><path d="M214 206h32l-6 10h-20z" fill="#7a5a3a"/><ellipse class="glow" cx="230" cy="220" rx="24" ry="6" fill="#fff1c2"/>'
           f'<rect x="170" y="252" width="120" height="8" fill="#8a5a3a"/><path d="M182 260V300M278 260V300" stroke="#6a4a2a" stroke-width="4"/>'
           f'<path d="M150 236V300M150 262h22M304 236V300M304 262h-22M218 246V266M242 246V266" stroke="#5a4030" stroke-width="5"/>'
           f'<circle cx="200" cy="249" r="5" fill="#f6f4ee"/><circle cx="256" cy="249" r="5" fill="#f6f4ee"/><rect x="226" y="242" width="8" height="10" fill="#c0473b"/>')
A[9] = frame(f'''<circle class="glow" cx="1040" cy="236" r="90" fill="#fde2a0" opacity=".45"/><circle cx="1040" cy="236" r="34" fill="#fff0c4"/>
<path d="M0 262L120 240L220 252L360 228L480 246L620 222L760 244L880 226L1000 248L1120 232L1200 244V300H0Z" fill="#7d7f9e"/>
<path d="M0 278L200 266L420 274L640 262L860 272L1080 264L1200 270V300H0Z" fill="#6b6d8a"/>
<g fill="#8a7a6a"><path d="M460 300L520 270L580 300Z"/><rect x="470" y="290" width="100" height="20"/><path d="M800 300L880 262L960 300Z"/><rect x="812" y="290" width="136" height="20"/></g>
{pls}
<rect x="430" y="300" width="770" height="180" fill="#b9a678"/><path d="M430 300H1200V330Q800 318 430 332Z" fill="#c4b282"/>
{fence}
<path d="M540 432H1060V452H540Z" fill="#8a6a46"/><path d="M540 432H1060" stroke="#6f5436" stroke-width="4"/>
<g fill="#6a5a3e" opacity=".35">{"".join(f'<ellipse cx="{x-70}" cy="446" rx="60" ry="6"/>' for x in (600, 700, 800, 900, 1000))}</g>
{toms}
<rect x="0" y="100" width="430" height="300" fill="#d9c09a"/><path d="M-10 92H444L430 112H0Z" fill="#8a5a42"/><path d="M0 112H430" stroke="#6f4636" stroke-width="4"/>
<rect x="118" y="168" width="224" height="144" fill="#efe4cc"/>{kitchen}<path d="M230 180V300M130 240H330" stroke="#efe4cc" stroke-width="7"/>
<rect x="360" y="230" width="58" height="170" fill="#8a6a4a"/><rect x="366" y="236" width="46" height="158" fill="#a99a84" opacity=".6"/><circle cx="406" cy="320" r="3.5" fill="#d9c08a"/>
<rect x="0" y="400" width="440" height="80" fill="#c9c2b2"/><path d="M0 400H440" stroke="#a9a292" stroke-width="3"/><path d="M150 400V480M300 400V480" stroke="#b5ae9e" stroke-width="2"/>
<g transform="translate(120 470)"><path d="M0 0L14 -60H56L70 0M8 -30H62" stroke="#2f6a5a" stroke-width="6" fill="none"/><path d="M14 -60L22 -100H60L56 -60Z" fill="#3f7f6a"/>{"".join(f'<path d="M{18+k*8} -60L{25+k*8} -98" stroke="#2f6a5a" stroke-width="2"/>' for k in range(5))}</g>
<g transform="translate(470 470)"><path d="M0 0h52l-6-34h-40z" fill="#5f8f7a"/><path d="M46 -26L76 -46" stroke="#5f8f7a" stroke-width="6"/><path d="M8 -34q18-22 36 0" stroke="#4a7a64" stroke-width="5" fill="none"/></g>
<rect class="shimmer" x="0" y="0" width="{W}" height="{H}" fill="url(#light9)"/>''',
 f'<defs><linearGradient id="sky9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f93c4"/><stop offset=".6" stop-color="#d9c3a8"/><stop offset="1" stop-color="#f4cf8e"/></linearGradient>'
 f'<linearGradient id="light9" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#f6c27a" stop-opacity=".3"/><stop offset=".7" stop-color="#f6c27a" stop-opacity=".05"/><stop offset="1" stop-color="#f6c27a" stop-opacity="0"/></linearGradient></defs>'
 f'<rect width="{W}" height="{H}" fill="url(#sky9)"/>')


# 10 The Harness: the harness shop's pegboard, the flight set half built. The drawing taped above, a nail at every branch, the bundle
#   laced and tagged at both ends (W-114 power, W-117 data), and across the high bay HEARTH's forward hatch open on the integration
#   floor, the rack's status lights inside. One branch lays itself into place and the rack's lights blink.
WC = ("#f3f1ec", "#c0473b", "#2b2b2b", "#3f7fc8", "#9aa4ad")
def bundle(d, cls=""):
    return "".join(f'<path {cls} d="{d}" transform="translate(0 {(i-2)*3})" stroke="{c}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' for i, c in enumerate(WC))
branches = ((180, 160), (300, 340), (430, 170), (560, 340), (650, 190))
peg = (f'<defs><pattern id="peg10" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="2.6" fill="#8f7550"/></pattern></defs>'
       f'<rect x="0" y="0" width="730" height="400" fill="#c9a77a"/><rect x="0" y="0" width="730" height="400" fill="url(#peg10)"/><rect x="726" y="0" width="12" height="400" fill="#8f7550"/>'
       f'<rect x="60" y="22" width="420" height="96" fill="#fbfaf6" stroke="#d9d4c8" transform="rotate(-1 270 70)"/>'
       f'<path d="M90 80H450M150 80L170 46M240 80L260 108M330 80L350 48M410 80L430 108" stroke="{NAVY}" stroke-width="2.5" fill="none"/>'
       f'<g {FONT} font-size="9" fill="{NAVY}"><text x="92" y="40">HARNESS ASSY W-114 / W-117</text><text x="400" y="112">REV C</text></g>'
       + "".join(f'<rect x="{x}" y="{y}" width="20" height="9" fill="#e9dfb0" opacity=".9"/>' for x, y in ((56, 18), (470, 18), (56, 112), (470, 108))))
trunk = bundle("M60 250H690")
br = "".join(bundle(f"M{x} 250L{x+(20 if y < 250 else -20)} {(250+y)/2}L{x} {y}", 'class="draw"' if k == 3 else "") for k, (x, y) in enumerate(branches))
nails = "".join(f'<circle cx="{x}" cy="{y}" r="5" fill="#5b636b"/><circle cx="{x}" cy="{y}" r="2" fill="#9aa4ad"/>' for x, y in [(xx, 236) for xx in range(90, 700, 70)] + [(x + 12, y) for x, y in branches])
ties = "".join(f'<rect x="{x}" y="240" width="5" height="20" rx="1" fill="#f6f4ee"/>' for x in range(110, 690, 46))
ends = "".join(f'<rect x="{x-16}" y="{y-(26 if y < 250 else -4)}" width="32" height="22" rx="5" fill="#7d868f"/><rect x="{x-12}" y="{y-(34 if y < 250 else -26)}" width="24" height="8" fill="#5b636b"/>' for x, y in branches)
tags = "".join(f'<g transform="translate({x+22} {y-12})"><rect width="64" height="22" rx="3" fill="#f6f4ee" stroke="#9aa4ad"/><text x="32" y="16" text-anchor="middle" {FONT} font-size="13" fill="{NAVY}">{t}</text></g>' for (x, y), t in ((branches[0], "W-114"), (branches[3], "W-117")))
A[10] = frame(f'''<rect width="{W}" height="400" fill="#d7dad5"/>{"".join(f'<path d="M{x} 0V400" stroke="#c0c5c4" stroke-width="2"/>' for x in range(740, 1200, 40))}
<rect x="1080" y="0" width="20" height="400" fill="#8e979e"/><rect y="0" width="{W}" height="20" fill="#5f6a72"/>
{peg}{trunk}{br}{nails}{ties}{ends}{tags}
<rect x="0" y="400" width="{W}" height="80" fill="#9aa0a3"/><path d="M0 400H1200" stroke="#6f767a" stroke-width="3"/>
<rect x="790" y="360" width="340" height="40" fill="#5b636b"/>{L["module_end"](960, 210, 160, open_=True)}
<rect x="928" y="186" width="64" height="70" fill="#9aa3ab"/>{"".join(f'<rect x="934" y="{192+k*12}" width="38" height="8" fill="#6c7680"/>' for k in range(5))}
<circle class="blink" cx="980" cy="196" r="3" fill="{GRN}"/><circle class="blink" style="animation-delay:-.6s" cx="980" cy="208" r="3" fill="{AMB}"/>
<g transform="translate(760 430)"><rect x="0" y="0" width="120" height="10" fill="#c0473b"/><path d="M10 10V40M110 10V40" stroke="#5a5f66" stroke-width="5"/><circle cx="60" cy="-22" r="26" fill="#3a3f46"/><circle cx="60" cy="-22" r="10" fill="#9aa4ad"/><circle cx="10" cy="44" r="5" fill="#2a2d33"/><circle cx="110" cy="44" r="5" fill="#2a2d33"/></g>''',
 f'<rect width="{W}" height="{H}" fill="#d7dad5"/>')

# 11 Test Like You Fly: proof test day in week twenty nine, seen from outside the pressure test cell. Through the thick viewing window,
#   HEARTH on its cradle with the nitrogen line and the strain gauge leads; on the console below, the pressure trace and the cell's
#   gauges. The trace draws up to its hold, the gauges come up to pressure and the amber test light over the cell door turns.
grid11 = "".join(f'<path d="M0 {y}H232"/>' for y in (26, 52, 78))
trace = (f'<rect width="232" height="104" fill="#14202a"/><g stroke="#2a3a48">{grid11}</g>'
         f'<path class="draw" d="M8 96L60 96L110 30L200 30L224 30" stroke="#7fe0a0" stroke-width="3" fill="none"/><path d="M8 26H224" stroke="#e0b25c" stroke-width="1.5" stroke-dasharray="6 5"/>'
         f'<text x="8" y="14" {MONO} font-size="10" fill="#9fb8c8">CABIN P  PROOF HOLD</text>')
strain = (f'<rect width="232" height="104" fill="#14202a"/><text x="8" y="14" {MONO} font-size="10" fill="#9fb8c8">STRAIN CH 1-12</text>'
          + "".join(f'<rect x="{12+i*18}" y="{94-(30+(i*23)%40)}" width="12" height="{30+(i*23)%40}" fill="{TEAL if i != 7 else AMB}"/>' for i in range(12)))
A[11] = frame(f'''{blockwall(380)}
<rect x="200" y="58" width="800" height="262" fill="#5b636b"/><rect x="214" y="72" width="772" height="234" fill="#3b4752"/>
<g clip-path="url(#win11)"><rect x="214" y="72" width="772" height="234" fill="#5d6c78"/>{"".join(f'<path d="M214 {y}H986" stroke="#52606b" stroke-width="2"/>' for y in range(96, 260, 28))}
<rect x="214" y="262" width="772" height="44" fill="#4a565f"/>
{lib("module_side", "b11m", 44, 6, L=230, D=104, aft=True, s=1.36, x=376, y=72)}
<path d="M214 150H330Q356 150 370 176" stroke="#2f6aa3" stroke-width="8" fill="none"/>
<path d="M560 200Q600 250 660 262M600 190Q640 240 700 262M640 196Q680 240 740 262" stroke="#e0b25c" stroke-width="2" fill="none" opacity=".8"/><rect x="700" y="252" width="60" height="22" fill="#2b2f36"/>
<path d="M214 72L986 306" stroke="#fff" stroke-width="40" opacity=".05"/></g>
<rect x="200" y="58" width="800" height="262" fill="none" stroke="#7d868f" stroke-width="10"/>
<rect x="1030" y="120" width="140" height="260" fill="#6b747c"/><rect x="1040" y="130" width="120" height="250" fill="#7d868f"/><rect x="1140" y="250" width="10" height="30" rx="3" fill="#e2a531"/>
<path d="M1086 70h28v30h-28z" fill="#5b636b"/><circle class="blink" cx="1100" cy="84" r="11" fill="#f0a83a"/>
<rect x="0" y="380" width="{W}" height="100" fill="#8a9094"/><path d="M0 380H1200" stroke="#6f767a" stroke-width="3"/>
<rect x="120" y="356" width="900" height="16" fill="#3a3f46"/><path d="M140 372V470M1000 372V470" stroke="#2a2d33" stroke-width="8"/>
<rect x="220" y="232" width="248" height="120" rx="4" fill="#23272d"/><g transform="translate(228 240)">{trace}</g>
<rect x="490" y="232" width="248" height="120" rx="4" fill="#23272d"/><g transform="translate(498 240)">{strain}</g>
<rect x="770" y="250" width="220" height="100" rx="4" fill="#9aa3ab"/>{L["gauge"](812, 296, 30, 80, cls="creep")}{L["gauge"](880, 296, 30, 76, cls="creep")}{L["gauge"](948, 296, 30, 20)}
{L["paper_cup"](170, 356, 1.4)}''',
 f'<defs><clipPath id="win11"><rect x="214" y="72" width="772" height="234"/></clipPath></defs><rect width="{W}" height="{H}" fill="#b9bbb4"/>')

# 12 Hearth: ship night, Friday of week thirty eight. The big high bay doors rolled up at ten at night, HEARTH sealed in its shipping
#   container on a low trailer with the truck hitched, a dry nitrogen line from a bottle cart, recorders on its side. Most of the four
#   hundred stayed, some with their kids, and Amara is up on the old crate. Stars over the dark Range. Stars twinkle, the recorders
#   blink and the purge vent breathes.
stars = "".join(f'<circle class="twinkle" style="animation-delay:-{(i*7)%25/10}s" cx="{280+(i*137)%730}" cy="{86+(i*53)%120}" r="{1.2+(i%3)*.5}" fill="#eef2fa"/>' for i in range(34))
cont = (f'<rect x="360" y="196" width="560" height="104" rx="4" fill="#e9ecef"/>' + "".join(f'<path d="M{x} 200V296" stroke="#cdd2d6" stroke-width="3"/>' for x in range(380, 920, 24))
        + f'<rect x="360" y="196" width="560" height="10" fill="#cfd4d8"/><rect x="900" y="204" width="20" height="92" fill="#d6dade"/>'
        + f'<rect x="560" y="236" width="40" height="30" rx="3" fill="#2b2f36"/><circle class="blink" cx="590" cy="246" r="4" fill="{GRN}"/>'
        f'<rect x="700" y="236" width="40" height="30" rx="3" fill="#2b2f36"/><circle class="blink" style="animation-delay:-.9s" cx="730" cy="246" r="4" fill="{RED}"/>'
        f'<text x="380" y="232" {FONT} font-size="15" fill="{NAVY}" opacity=".8">HEARTH</text><text x="380" y="288" {FONT} font-size="9" fill="#5b636b">THIS SIDE UP · DRY N2 PURGE</text>')
A[12] = frame(f'''<rect width="{W}" height="330" fill="#cfd2cc"/>{"".join(f'<path d="M{x} 44V330" stroke="#bcc1bf" stroke-width="2"/>' for x in range(0, 1200, 40))}
<rect x="240" y="64" width="800" height="266" fill="url(#night12)"/>{stars}
<path d="M240 260L330 226L410 242L500 208L590 236L680 214L780 240L870 216L960 238L1040 222V300H240Z" fill="#2b3550"/>
<path d="M240 286L1040 280V330H240Z" fill="#2c3240"/>{"".join(f'<circle class="glow" cx="{x}" cy="284" r="4" fill="#f2d58e"/>' for x in (300, 470, 820, 990))}
<rect x="230" y="50" width="820" height="20" fill="#7d8790"/>{"".join(f'<path d="M240 {54+k*5}H1040" stroke="#6b747c" stroke-width="2"/>' for k in range(3))}
<rect x="0" y="0" width="{W}" height="44" fill="#5f6a72"/>{"".join(f'<rect x="{x-10}" y="44" width="20" height="286" fill="#8e979e"/>' for x in (120, 1160))}
{"".join(f'<path d="M{x} 44V70" stroke="#3a3f46" stroke-width="3"/><path d="M{x-26} 70h52l10 14h-72z" fill="#5f6a72"/><ellipse class="glow" cx="{x}" cy="88" rx="34" ry="7" fill="#fff6dc"/>' for x in (120, 1120))}
<rect x="0" y="330" width="{W}" height="150" fill="url(#fl12)"/><path d="M0 330H1200" stroke="#6f767a" stroke-width="3"/>
<rect x="340" y="300" width="600" height="16" fill="#3a3f46"/>{"".join(f'<circle cx="{x}" cy="324" r="12" fill="#1e1a18"/><circle cx="{x}" cy="324" r="4" fill="#6b6f75"/>' for x in (400, 432, 840, 872, 904))}
{cont}
<g transform="translate(-86 0)"><path d="M1020 300V236L1040 210H1100L1120 250V300Z" fill="#2d4f7a"/><path d="M1046 216H1094L1110 248H1046Z" fill="#1d2a3a"/><circle cx="1070" cy="314" r="14" fill="#1e1a18"/><circle class="glow" cx="1116" cy="262" r="5" fill="#fff1c2"/></g>
<path class="steam" d="M640 192q10-16 0-32M656 192q10-16 0-32" stroke="#f3f1ec" stroke-width="5" fill="none"/>
<g transform="translate(250 330)"><rect x="-26" y="-74" width="20" height="74" rx="8" fill="#5a7a8a"/><rect x="4" y="-74" width="20" height="74" rx="8" fill="#5a7a8a"/><path d="M-30 0H30" stroke="#3a3f46" stroke-width="6"/></g>
<path d="M254 258Q300 230 360 250" stroke="#2b2f36" stroke-width="5" fill="none"/>
<rect x="70" y="372" width="120" height="70" fill="#9a7a52"/><path d="M70 372h120M70 408h120M70 442h120" stroke="#7d6040" stroke-width="3"/>
{fig(130, 372, h=86, top="#7a3a4a", legs="#2f3a46", skin=SKIN[2], hair="#1e1a18", back=False)}
{crowd([(410, 58, 220, 1200, 54)], 3)}
{crowd([(452, 74, 200, 1210, 62)], 7)}
{fig(470, 462, h=44, top="#e0b25c", legs="#2f3a46", skin=SKIN[3], hair="#8a6a4a")}{fig(900, 466, h=40, top="#8a5bb5", legs="#2f3a46", skin=SKIN[1], hair="#2b2420")}
{crowd([(492, 92, -20, 1220, 86)], 11)}''',
 f'<defs><linearGradient id="night12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1428"/><stop offset=".75" stop-color="#22305a"/><stop offset="1" stop-color="#3a4870"/></linearGradient>'
 f'<linearGradient id="fl12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9afb1"/><stop offset="1" stop-color="#7a8286"/></linearGradient></defs><rect width="{W}" height="{H}" fill="#cfd2cc"/>')


out = os.path.join(ROOT, "courses", "asep", "art")
os.makedirs(out, exist_ok=True)
for n, s in A.items():
    open(os.path.join(out, f"full-ch{n:02d}.svg"), "w").write(s)
print(len(A), "asep banners ->", out)
