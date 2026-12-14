"""Draw animated SVG banners for Hearth, the INCOSE ASEP book (course id `asep`) -> courses/asep/art/full-chNN.svg.

Same approach as tools/chapter_art_pilot.py: the palette, STYLE animation classes and frame() come from tools/chapter_art.py
(loaded without running its PMP writer), and this file adds a few classes of its own inside the same prefers-reduced-motion guard,
so a reader who asks for less motion gets a still picture. The drawing helpers for the HEARTH module, the high bay, the test cell,
the Front Range and small faceless figures are borrowed from tools/scene_art_asep.py (its library section only), scaled up.
Everyday settings only: Front Range Orbital in a former lighting factory in Centennial, Colorado, real looking hardware, no
real logos, brands or people. Run from the repo root or anywhere: python3 tools/chapter_art_asep.py (add 4 to write only chapter 4's banner)
"""
import os
import sys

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

# 2 Twelve Days (redrawn 2026-12-14 for the commissioning frame): flight day two, a little after five in the morning, from HEARTH's
#   side of its forward hatch. The hatch is shut and latched on the house, its handle down, a faint emergency blue in its little
#   window from the house's node beyond. Beside it the caution and warning panel, channel three reading the cabin at 101.2 and
#   holding, and the placard FWD HATCH TO HOUSE (the J-40 pad is kept for the f2s2 picture). HEARTH's padded
#   wall in the dim red caution light, one flashlight beam across the panel. The caution light breathes and the readout's lamp blinks.
def b2_wall(red=True):
    out = '<rect width="1200" height="480" fill="#2e323b"/>'
    out += "".join(f'<rect x="{14+i*296}" y="{62+j*208}" width="282" height="196" rx="16" fill="#3e4350"/>'
                   + "".join(f'<circle cx="{14+i*296+dx}" cy="{62+j*208+dy}" r="3.4" fill="#596070"/>' for dx, dy in ((14, 14), (268, 14), (14, 182), (268, 182)))
                   for i in range(4) for j in range(2))
    out += '<path d="M0 34H1200" stroke="#5d6573" stroke-width="13" stroke-linecap="round"/>' + "".join(f'<rect x="{x}" y="22" width="11" height="24" rx="3" fill="#4a515e"/>' for x in (110, 410, 710, 1010))
    if not red:  # ch7: the caution light is off
        return out
    out += ('<defs><radialGradient id="b2rd" cx="1" cy="0" r="1"><stop offset="0" stop-color="#d8433a" stop-opacity=".42"/><stop offset=".6" stop-color="#d8433a" stop-opacity=".1"/>'
            '<stop offset="1" stop-color="#d8433a" stop-opacity="0"/></radialGradient></defs><rect class="glow" width="1200" height="480" fill="url(#b2rd)"/>'
            '<rect x="1130" y="4" width="56" height="22" rx="5" fill="#3a3f48"/><rect class="blink" x="1137" y="9" width="42" height="12" rx="3" fill="#e0574c"/>')
    return out
rows2 = (("1", "O2 %", "21.0"), ("2", "CO2 mmHg", "2.4"), ("3", "CABIN kPa", "101.2"), ("4", "TEMP C", "22.1"))
cw2 = (f'<rect x="640" y="70" width="330" height="320" rx="14" fill="#3a3f48"/><rect x="654" y="84" width="302" height="36" rx="5" fill="#e9e6df"/>'
       f'<text x="805" y="109" text-anchor="middle" {FONT} font-size="19" fill="#2b2f36">CAUTION &amp; WARNING</text>'
       + "".join(f'<text x="664" y="{168+i*56}" {FONT} font-size="18" fill="#c9ccd1">{n}  {l}</text><rect x="842" y="{140+i*56}" width="114" height="40" rx="3" fill="{"#16261c" if n == "3" else "#1c2a22"}" stroke="{"#7fe0a0" if n == "3" else "none"}" stroke-width="1.5"/>'
                 f'<text x="948" y="{169+i*56}" text-anchor="end" {MONO} font-size="{26 if n == "3" else 22}" fill="#7fe0a0">{v}</text>' for i, (n, l, v) in enumerate(rows2))
       + "".join(f'<rect x="{664+k*74}" y="{372}" width="60" height="10" rx="3" fill="#5b636b"/>' for k in range(4))
       + f'<circle class="blink" cx="826" cy="272" r="5" fill="{GRN}"/><text x="664" y="360" {FONT} font-size="13" fill="#9aa3ab">HOLDING</text>')
A[2] = frame(f'''{b2_wall()}
{lib("module_end", 0, 0, R=100, hatch=True, s=1.95, x=330, y=248)}
<circle class="glow" cx="330" cy="209" r="13" fill="#6f9ee0" opacity=".8"/>
<rect x="36" y="80" width="150" height="66" rx="7" fill="#e9e6df"/><text x="111" y="109" text-anchor="middle" {FONT} font-size="18" fill="#2b2f36">FWD HATCH</text><text x="111" y="133" text-anchor="middle" {FONT} font-size="15" fill="#5b636b">TO HOUSE</text>
{cw2}
<path d="M1200 40L760 220L800 330Z" fill="#fff4d0" opacity=".1"/><ellipse cx="790" cy="270" rx="90" ry="70" fill="#fff4d0" opacity=".1"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')

# 3 Signed (redrawn 2026-12-14 for the commissioning frame): flight day three, a little before three in the morning, quarter three.
#   The access panel is off the wall above Eli's bunk: the coolant lines behind it beaded with condensation, the main coolant valve
#   with its little T handle manual override, the heater jumper, a headlamp on its strap lighting the hole, Tess's towel tethered by the
#   opening. Beside it HEARTH's thermal loop page: the exchanger outlet trend come down toward the dashed isolate line at 2.0 and
#   turning back up at 2.5, quarter three's air at 14, the valve stuck a third open. HEARTH's padded wall in the dim caution light (ch2's
#   wall), a cold blue cast. No frost damage, nobody hurt. The beads glint, the trend draws, the readout lamp blinks, the towel stirs.
b3_beads = "".join(f'<circle {"class=" + chr(34) + "glow" + chr(34) + " style=" + chr(34) + "animation-delay:-" + str(round(k * .31 % 2.4, 2)) + "s" + chr(34) + " " if k % 3 == 0 else ""}'
                   f'cx="{140+(k*53)%420}" cy="{(206 if k < 12 else 316)+(k%3)*3}" r="{3+(k%2)}" fill="#dfeaf3" opacity=".9"/>' for k in range(24))
b3_rows = (("EXCH OUT C", "2.5", "#7fe0a0"), ("QTR 3 AIR C", "14.0", "#e2a531"), ("MAIN VALVE", "33%", "#e2a531"))
b3_panel = (f'<rect x="650" y="70" width="510" height="340" rx="14" fill="#3a3f48"/><rect x="664" y="84" width="482" height="36" rx="5" fill="#e9e6df"/>'
            f'<text x="905" y="109" text-anchor="middle" {FONT} font-size="19" fill="#2b2f36">THERMAL LOOP</text>'
            f'<rect x="670" y="134" width="270" height="260" rx="5" fill="#16202a"/>'
            f'<path d="M684 330H926" stroke="{RED}" stroke-width="2.2" stroke-dasharray="9 7"/><text x="926" y="352" text-anchor="end" {FONT} font-size="13" fill="{RED}">ISOLATE 2.0</text>'
            f'<path class="scrawl" d="M684 160C740 168 790 300 830 318C850 326 872 300 926 270" stroke="#7fe0a0" stroke-width="3.5" fill="none"/>'
            f'<text x="684" y="380" {FONT} font-size="12" fill="#9aa3ab">EXCH OUTLET</text>'
            + "".join(f'<text x="958" y="{170+i*76}" {FONT} font-size="15" fill="#c9ccd1">{l}</text><rect x="958" y="{180+i*76}" width="180" height="40" rx="3" fill="#1c2a22"/>'
                      f'<text x="1128" y="{210+i*76}" text-anchor="end" {MONO} font-size="24" fill="{c}">{v}</text>' for i, (l, v, c) in enumerate(b3_rows))
            + f'<path d="M972 200l8 -12l8 12z" fill="#7fe0a0"/><circle class="blink" cx="1126" cy="160" r="5" fill="{GRN}"/>')
A[3] = frame(f'''{b2_wall()}<rect width="1200" height="480" fill="#6f9ee0" opacity=".06"/>
<rect x="40" y="70" width="560" height="44" rx="6" fill="#e9e6df"/><text x="320" y="99" text-anchor="middle" {FONT} font-size="18" fill="#2b2f36">QTR 3  MAIN COOLANT VALVE  ·  MANUAL OVERRIDE</text>
<rect x="100" y="134" width="480" height="300" rx="18" fill="#5b636b"/><rect x="114" y="148" width="452" height="272" rx="10" fill="#1b1f25"/>
<path d="M114 206H566M114 316H566" stroke="#c9ccd1" stroke-width="24"/><path d="M114 214H566M114 324H566" stroke="#a9b0b8" stroke-width="4"/>{b3_beads}
<rect x="290" y="176" width="96" height="176" rx="9" fill="{ALU2}"/><rect x="302" y="150" width="72" height="34" rx="5" fill="#5b636b"/><text x="338" y="173" text-anchor="middle" {FONT} font-size="13" fill="#e9e6df">MCV</text>
<circle cx="338" cy="264" r="17" fill="{ALU3}"/><rect x="-46" y="-9" width="92" height="18" rx="6" fill="#c9ccd1" transform="translate(338 264) rotate(-28)"/><circle cx="338" cy="264" r="6" fill="#5b636b"/>
<rect x="380" y="318" width="26" height="18" rx="3" fill="#2b2f36"/><path d="M406 327Q500 336 556 376Q584 396 600 404" stroke="#e0702a" stroke-width="6" fill="none"/><rect x="596" y="390" width="46" height="30" rx="4" fill="#3a3f48"/><text x="619" y="410" text-anchor="middle" {FONT} font-size="11" fill="#e9e6df">HTR</text>
<g transform="translate(520 166) rotate(12)"><rect x="-30" y="-15" width="60" height="30" rx="11" fill="#2b2f36"/><circle cx="-26" cy="0" r="11" fill="#55504a"/><circle cx="-26" cy="0" r="6" fill="#fff4d0"/><path d="M26 0Q70 -10 78 26" stroke="#3f7fc8" stroke-width="5" fill="none"/></g>
<path d="M494 160L300 220L330 300Z" fill="#fff4d0" opacity=".12"/><ellipse cx="338" cy="262" rx="70" ry="54" fill="#fff4d0" opacity=".1"/>
<g class="sway" style="--o:60px 250px"><path d="M100 250Q70 252 62 268" stroke="#c9ccd1" stroke-width="2.4" fill="none"/><g transform="translate(54 304) rotate(-8)"><rect x="-36" y="-30" width="72" height="62" rx="10" fill="#e8e1d2"/>{"".join(f'<path d="M-30 {-20+k*10}H30" stroke="#cfc6b4" stroke-width="3"/>' for k in range(5))}</g></g>
{b3_panel}''', '<rect width="1200" height="480" fill="#2e323b"/>')


# 4 Deaf (redrawn 2026-12-14 for the commissioning frame): flight day four, ten to five in the morning, HEARTH's galley. On the left
#   the galley's hot water with its heater lamp lit and Eli's hand in his loud blue fleece reaching for it, two coffee pouches velcroed
#   to the table under the light on the rail. On the right the caution and warning panel by the forward hatch: the morning's caution
#   on its message line, GALLEY HEATER OVERTEMP, amber and steady, all four channels reading, and beside it the tone speaker, still,
#   with the station clock under it at 04:50. HEARTH's padded wall in the dim caution light (ch2's wall). No sound, so nothing moves
#   but the light: the caution light breathes and the corner lamp blinks.
def b4_pouch(x, y, rot=6, s=1.9, label="COFFEE"):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><path d="M-26 -44H26L30 46H-30Z" fill="#b9cbd6"/><path d="M-26 -44H26L27 -20H-27Z" fill="#e9e6df"/>'
            f'<text x="0" y="-28" text-anchor="middle" {FONT} font-size="8" fill="#2b2f36">{label}</text>'
            f'<path d="M14 -44V-72" stroke="#c0473b" stroke-width="4"/><rect x="-14" y="38" width="28" height="9" fill="#55504a"/></g>')
rows4 = (("1", "O2 %", "21.0"), ("2", "CO2 mmHg", "2.4"), ("3", "CABIN kPa", "101.3"), ("4", "TEMP C", "18.2"))
cw4 = (f'<rect x="650" y="56" width="350" height="58" rx="8" fill="#1b1f25" stroke="#3a3f48" stroke-width="5"/>'
       f'<text x="666" y="95" {MONO} font-size="24" fill="#e2a531">GALLEY HEATER OVERTEMP</text>'
       f'<rect x="660" y="120" width="330" height="320" rx="14" fill="#3a3f48"/><rect x="674" y="134" width="302" height="36" rx="5" fill="#e9e6df"/>'
       f'<text x="825" y="159" text-anchor="middle" {FONT} font-size="19" fill="#2b2f36">CAUTION &amp; WARNING</text>'
       + "".join(f'<text x="684" y="{218+i*56}" {FONT} font-size="18" fill="#c9ccd1">{n}  {l}</text><rect x="862" y="{190+i*56}" width="114" height="40" rx="3" fill="#1c2a22"/>'
                 f'<text x="968" y="{219+i*56}" text-anchor="end" {MONO} font-size="22" fill="#7fe0a0">{v}</text>' for i, (n, l, v) in enumerate(rows4))
       + "".join(f'<rect x="{684+k*74}" y="422" width="60" height="10" rx="3" fill="#5b636b"/>' for k in range(4)))
spk4 = ('<circle cx="1094" cy="230" r="56" fill="#4a515e" stroke="#3a3f48" stroke-width="8"/>'
        + "".join(f'<circle cx="{1094+dx}" cy="{230+dy}" r="3.6" fill="#23262d"/>' for dx in range(-40, 41, 13) for dy in range(-40, 41, 13) if dx * dx + dy * dy < 44 ** 2)
        + f'<text x="1094" y="312" text-anchor="middle" {FONT} font-size="16" fill="#9aa3ab">TONE</text>'
        f'<rect x="1030" y="340" width="128" height="62" rx="6" fill="#1e2126"/><text x="1094" y="380" text-anchor="middle" {MONO} font-size="30" fill="#e0574c">04:50</text>'
        f'<text x="1094" y="396" text-anchor="middle" {FONT} font-size="10" fill="#9aa3ab">STATION GMT</text>')
water4 = (f'<rect x="70" y="84" width="250" height="250" rx="14" fill="#4a515e"/><rect x="84" y="98" width="222" height="34" rx="5" fill="#e9e6df"/>'
          f'<text x="195" y="121" text-anchor="middle" {FONT} font-size="17" fill="#2b2f36">GALLEY  HOT WATER</text>'
          f'<rect x="104" y="150" width="120" height="160" rx="10" fill="#2b2f36"/><rect x="150" y="150" width="28" height="44" rx="4" fill="#8d969f"/><path d="M164 194V214" stroke="#6b737b" stroke-width="10" stroke-linecap="round"/>'
          f'<rect x="244" y="150" width="56" height="30" rx="4" fill="#1c2a22"/><text x="272" y="171" text-anchor="middle" {MONO} font-size="15" fill="#7fe0a0">91 C</text>'
          f'<circle cx="256" cy="212" r="10" fill="#e2a531"/><text x="276" y="218" {FONT} font-size="14" fill="#e9e6df">HTR</text>'
          f'<circle cx="256" cy="250" r="10" fill="#5b636b"/><text x="276" y="256" {FONT} font-size="14" fill="#e9e6df">DISP</text>')
hand4 = ('<g transform="translate(150 300) rotate(-56) scale(2)"><rect x="-70" y="-13" width="56" height="26" rx="6" fill="#2f7fd8"/>'
         '<rect x="-18" y="-14" width="8" height="28" rx="3" fill="#2f3a46"/>'
         f'<path d="M-12 -11Q6 -14 22 -9Q30 -6 30 -1Q30 4 22 4L8 5Q10 12 2 13Q-8 13 -12 9Z" fill="{SKIN[1]}"/>'
         '<path d="M8 -4H24M6 1H22" stroke="#00000022" stroke-width="1.2"/></g>')
A[4] = frame(f'''{b2_wall()}
<path d="M470 0L250 380H700Z" fill="#fff4d0" opacity=".07"/><rect x="430" y="4" width="84" height="30" rx="9" fill="#2b2f36"/><rect x="412" y="12" width="120" height="10" rx="4" fill="#55504a"/>
<path d="M0 378H620V480H0Z" fill="#5d6573"/><path d="M0 378H620" stroke="#7a828f" stroke-width="8"/>
{water4}{hand4}
{b4_pouch(410, 330, 6)}{b4_pouch(530, 336, -5)}
<path d="M40 440H300" stroke="{ALU3}" stroke-width="13" stroke-linecap="round"/>
{cw4}{spk4}''', '<rect width="1200" height="480" fill="#2e323b"/>')

# 5 Air (redrawn 2026-12-14 for the commissioning frame): flight day five, a little after two in the morning, behind HEARTH's galley
#   wall. On the left the air revitalization rack, its fan grille still and its little display reading RESTART INHIBITED, CONTROLLER
#   FAULT (f4-end's drawing, scaled up). On the right HEARTH's environment display: the CO2 trend at two point four and a bit, Halo's
#   flight rule dashed at six, the readout's amber arrow pointing up. HEARTH's padded wall in the dim caution light (ch2's wall). The
#   caution light breathes and the arrow blinks. The scene pictures' own drawings are reused (tools/scene_art_asep.py, run as a module).
S5 = {"__name__": "scene_art_asep", "__file__": os.path.join(ROOT, "tools", "scene_art_asep.py")}
exec(open(S5["__file__"]).read(), S5)
A[5] = frame(f'''{b2_wall()}
<g transform="translate(-6 12) scale(2.1)">{S5["c4_rack"]}</g>
<g transform="translate(566 92) scale(1.8)">{S5["c5_env"](0, 0, 330, 168, val=2.4, frac=.85, start=2.4)}</g>
<path d="M1200 40L760 200L820 330Z" fill="#fff4d0" opacity=".08"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')

# 6 Four in the Morning (redrawn 2026-12-14 for the commissioning frame): flight day six, two minutes to four in the morning, behind
#   HEARTH's galley wall. On the left the air rack, still dead, its display reading RESTART INHIBITED, CONTROLLER FAULT (f4-end's
#   drawing, scaled up, as in ch5's banner). In the middle Nadia's tablet with Pavel on FRO's loop from his shop in Frederick, a plain
#   initials tile, and the twin rack's twelve cases all green under it. On the right the station clock at 03:58 and, under it, the next
#   pass over Halo's ground station, 04:12. HEARTH's padded wall in the dim caution light (ch2's wall). The caution light breathes and
#   the pass lamp blinks. The scene pictures' own drawings are reused (tools/scene_art_asep.py, run as a module).
b6_tab = (f'<rect width="200" height="160" fill="#f6f8fa"/>{S5["c6_head"](200, "FRO LOOP  ·  PAVEL")}'
          + S5["c5_tile"](10, 26, 180, 92, "PR", "P. RUZICKA", "TAMARACK, FREDERICK", "#7a8f6a")
          + f'<text x="10" y="134" {FONT} font-size="8" fill="#2b2f36">TWIN RACK  ·  12 CASES</text>'
          + "".join(f'<rect x="{10+k*15}" y="140" width="11" height="11" rx="2" fill="{GRN}"/>' for k in range(12)))
b6_clock = (f'<rect x="920" y="90" width="240" height="132" rx="10" fill="#1e2126"/><text x="1040" y="176" text-anchor="middle" {MONO} font-size="62" fill="#e0574c">03:58</text>'
            f'<text x="1040" y="206" text-anchor="middle" {FONT} font-size="15" fill="#9aa3ab">STATION GMT</text>'
            f'<rect x="920" y="250" width="240" height="132" rx="10" fill="#3a3f48"/><rect x="934" y="264" width="212" height="32" rx="5" fill="#e9e6df"/>'
            f'<text x="1040" y="287" text-anchor="middle" {FONT} font-size="17" fill="#2b2f36">NEXT PASS  ·  HALO</text>'
            f'<rect x="950" y="308" width="180" height="58" rx="4" fill="#1c2a22"/><text x="1118" y="351" text-anchor="end" {MONO} font-size="38" fill="#e2a531">04:12</text>'
            f'<circle class="blink" cx="972" cy="337" r="7" fill="#e2a531"/>')
A[6] = frame(f'''{b2_wall()}
<g transform="translate(-6 12) scale(2.1)">{S5["c4_rack"]}</g>
<g transform="translate(506 70) scale(1.6)">{S5["c3_tablet"](0, 0, 200, 160, b6_tab, rot=-2)}</g>
{b6_clock}
<path d="M1200 40L760 200L820 330Z" fill="#fff4d0" opacity=".06"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')

def blockwall(fy, col="#b9bbb4", line="#a6a8a1"):
    """The pressure test cell's concrete block walls with a yellow and black stripe up top."""
    return (f'<rect width="{W}" height="{fy}" fill="{col}"/>' + "".join(f'<path d="M0 {y}H1200" stroke="{line}" stroke-width="2"/>' for y in range(44, fy, 40))
            + "".join(f'<path d="M{x} {y}V{y+40}" stroke="{line}" stroke-width="2"/>' for y in range(44, fy - 30, 40) for x in range((y // 40 % 2) * 50, 1200, 100))
            + f'<rect width="{W}" height="34" fill="#6b747c"/><path d="M0 28H1200" stroke="#e0a83c" stroke-width="9" stroke-dasharray="26 18"/>')


# 7 My Signature (redrawn 2026-12-14 for the commissioning frame): flight day seven, a little after six in the morning, HEARTH's galley.
#   Three pouches of the house's coffee, the worst coffee aboard, velcroed in a row on the galley table where Abe set them down, one big
#   hand laid flat on the table beside them and left there, and HEARTH's one galley window on the right with the Pacific going by in it.
#   HEARTH's padded wall (ch2's wall) with the caution light off, the light on the rail. Nothing else: no quarter, no board, nobody hurt.
#   The window's clouds drift and the light breathes.
b7_win = (f'<circle cx="1000" cy="200" r="132" fill="{ALU3}"/><circle cx="1000" cy="200" r="114" fill="{ALU2}"/><circle cx="1000" cy="200" r="96" fill="#2f78bd"/>'
          + "".join(f'<circle cx="{1000+105*__import__("math").cos(a/57.3):.0f}" cy="{200+105*__import__("math").sin(a/57.3):.0f}" r="4" fill="#5b636b"/>' for a in range(0, 360, 30))
          + '<defs><clipPath id="b7w"><circle cx="1000" cy="200" r="96"/></clipPath></defs><g clip-path="url(#b7w)">'
          '<path d="M900 250Q1000 226 1100 246V300H900Z" fill="#2a6aa8"/><g class="drift2"><ellipse cx="960" cy="170" rx="48" ry="12" fill="#fbfaf6" opacity=".85"/>'
          '<ellipse cx="1040" cy="222" rx="40" ry="10" fill="#fbfaf6" opacity=".8"/><ellipse cx="990" cy="262" rx="30" ry="7" fill="#fbfaf6" opacity=".7"/></g>'
          '<path d="M900 104H1100V130Q1000 110 900 132Z" fill="#0d1c3a" opacity=".5"/></g>')
b7_hand = ('<g transform="translate(720 384) rotate(4) scale(2.2)"><rect x="-70" y="-13" width="56" height="26" rx="6" fill="#4f6b4a"/>'
           '<rect x="-18" y="-14" width="8" height="28" rx="3" fill="#2f3a46"/>'
           f'<path d="M-12 -11Q6 -14 22 -9Q30 -6 30 -1Q30 4 22 4L8 5Q10 12 2 13Q-8 13 -12 9Z" fill="{SKIN[1]}"/>'
           '<path d="M8 -4H24M6 1H22" stroke="#00000022" stroke-width="1.2"/></g>')
A[7] = frame(f'''{b2_wall(red=False)}
<g class="glow"><path d="M470 0L170 380H770Z" fill="#fff4d0" opacity=".08"/></g><rect x="430" y="4" width="84" height="30" rx="9" fill="#2b2f36"/><rect x="412" y="12" width="120" height="10" rx="4" fill="#55504a"/>
<path d="M0 378H1200V480H0Z" fill="#5d6573"/><path d="M0 378H1200" stroke="#7a828f" stroke-width="8"/>
{b4_pouch(190, 300, -4)}{b4_pouch(320, 298, 3)}{b4_pouch(450, 302, -2)}
{b7_hand}
{b7_win}
<path d="M40 446H560" stroke="{ALU3}" stroke-width="13" stroke-linecap="round"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')

# 8 Thinner Than It Looks (redrawn 2026-12-14 for the commissioning frame): flight day eight, 2114, the toast. HEARTH's galley dark on
#   the shed list, the only light the panel and the galley window, where the sun comes up orange and white over the Pacific. One hand
#   holds Abe's pouch of the house's coffee up to the window; Tess's hand rests on the table rail, where she put it back. On the left
#   the panel door with Eli's tablet clipped to it, where he used to, his playlist on shuffle, the song about a truck playing. HEARTH's
#   padded wall (ch2's wall) with the caution light off. No faces, nobody else. The sunrise breathes and the play bar runs.
b8_win = (f'<circle cx="980" cy="196" r="132" fill="{ALU3}"/><circle cx="980" cy="196" r="114" fill="{ALU2}"/><circle cx="980" cy="196" r="96" fill="#101a34"/>'
          + "".join(f'<circle cx="{980+105*__import__("math").cos(a/57.3):.0f}" cy="{196+105*__import__("math").sin(a/57.3):.0f}" r="4" fill="#5b636b"/>' for a in range(0, 360, 30))
          + '<defs><clipPath id="b8w"><circle cx="980" cy="196" r="96"/></clipPath>'
          '<radialGradient id="b8sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffdf2"/><stop offset=".35" stop-color="#ffe7a8"/><stop offset=".7" stop-color="#f29a4a" stop-opacity=".7"/><stop offset="1" stop-color="#f29a4a" stop-opacity="0"/></radialGradient></defs>'
          '<g clip-path="url(#b8w)"><path d="M870 236Q980 206 1090 232V300H870Z" fill="#1d3f6e"/><path d="M870 236Q980 206 1090 232" stroke="#f6b25c" stroke-width="7" fill="none"/>'
          '<path d="M870 236Q980 206 1090 232" stroke="#fff1c8" stroke-width="2.5" fill="none"/>'
          '<circle class="glow" cx="1030" cy="222" r="70" fill="url(#b8sun)"/><circle cx="1030" cy="222" r="14" fill="#fffdf2"/>'
          '<ellipse cx="940" cy="262" rx="40" ry="7" fill="#f2c48a" opacity=".55"/><ellipse cx="1000" cy="280" rx="30" ry="5" fill="#e8b07a" opacity=".45"/></g>')
b8_music = (f'<rect width="70" height="50" fill="#1f2a36"/><rect x="6" y="6" width="22" height="22" rx="2" fill="#c96a3a"/>'
            f'<path d="M9 22h14v-5l-3 -4h-5v9M23 22h3v-4h-3" fill="#2b2f36"/><circle cx="12" cy="23" r="2" fill="#1e1a18"/><circle cx="22" cy="23" r="2" fill="#1e1a18"/>'
            f'<path d="M34 12h30M34 20h22" stroke="#9fb2c4" stroke-width="2.4"/><rect x="6" y="34" width="58" height="2.4" fill="#4f5f74"/>'
            f'<rect class="grow" x="6" y="34" width="20" height="2.4" fill="#e9e6df"/><path d="M28 40l6 4l-6 4zM36 40l6 4l-6 4zM43 40v8" fill="#e9e6df" stroke="#e9e6df" stroke-width="1.4"/>')
b8_door = (f'<rect x="70" y="84" width="300" height="270" rx="12" fill="#4a515e"/><rect x="82" y="96" width="276" height="246" rx="8" fill="#3a3f48"/>'
           + "".join(f'<rect x="{96+(i%2)*136}" y="{112+(i//2)*44}" width="120" height="30" rx="4" fill="#2b2f36"/><rect x="{104+(i%2)*136}" y="{120+(i//2)*44}" width="16" height="14" rx="2" fill="#6b737b"/>' for i in range(10))
           + f'<path d="M370 96L440 120V330L370 342Z" fill="#5b636b"/><path d="M378 108L432 126V322L378 332Z" fill="#6b747c"/>'
           + f'<g transform="translate(384 150) rotate(4)"><rect x="-4" y="-8" width="58" height="124" rx="7" fill="#1e2126"/><g transform="translate(0 2) scale(.72 2.1)">{b8_music}</g></g>'
           + f'<rect x="380" y="140" width="14" height="18" rx="3" fill="#9aa3ab"/>')
b8_hand_up = ('<g transform="translate(650 412) rotate(-84) scale(2.3)"><rect x="-70" y="-13" width="56" height="26" rx="6" fill="#2f7fd8"/>'
              '<rect x="-18" y="-14" width="8" height="28" rx="3" fill="#1f5a9e"/>'
              f'<path d="M-12 -11Q6 -14 22 -9Q30 -6 30 -1Q30 4 22 4L8 5Q10 12 2 13Q-8 13 -12 9Z" fill="{SKIN[1]}"/>'
              '<path d="M8 -4H24M6 1H22" stroke="#00000022" stroke-width="1.2"/></g>')
b8_hand_rail = ('<g transform="translate(1110 440) rotate(180) scale(2.2)"><rect x="-70" y="-13" width="56" height="26" rx="6" fill="#334e6e"/>'
                '<rect x="-18" y="-14" width="8" height="28" rx="3" fill="#2f3a46"/>'
                f'<path d="M-12 -11Q6 -14 22 -9Q30 -6 30 -1Q30 4 22 4L8 5Q10 12 2 13Q-8 13 -12 9Z" fill="{SKIN[2]}"/>'
                '<path d="M8 -4H24M6 1H22" stroke="#00000022" stroke-width="1.2"/></g>')
A[8] = frame(f'''{b2_wall(red=False)}
<rect width="1200" height="480" fill="#0b0e14" opacity=".42"/>
<path class="glow" d="M900 120L120 300L180 480H1000L1060 300Z" fill="#f6b25c" opacity=".1"/>
<path d="M0 378H1200V480H0Z" fill="#4a505c"/><path d="M0 378H1200" stroke="#6a717d" stroke-width="8"/>
{b8_door}
{b4_pouch(652, 296, -8)}
{b8_hand_up}
{b8_win}
<path d="M40 446H1180" stroke="{ALU3}" stroke-width="13" stroke-linecap="round"/>
{b8_hand_rail}''', '<rect width="1200" height="480" fill="#2e323b"/>')


# 9 Pueblo (redrawn 2026-12-14 for the commissioning frame): flight day nine, 2100, HEARTH's galley at the end of the day the house
#   tried the vent. Eli's slate velcroed back on the wall over the galley table, Tess's night line on it in her small block letters,
#   DAY 9. HOUSE TRIED THE DOOR. DOOR HELD., the grease pencil back on its string. On the right Tess's tablet held up in her hand,
#   seen from the back, taking the photograph she sends to Galveston. HEARTH's padded wall (ch2's wall) with the caution light off,
#   the light on the rail, the galley table's edge and one drink pouch. No faces, nobody else. The light breathes and the pencil turns
#   a little on its string. The slate is f7-end's drawing (tools/scene_art_asep.py, run as a module).
b9_tab = ('<g transform="translate(948 236) rotate(-8)"><rect x="-96" y="-132" width="192" height="264" rx="20" fill="#1e2126"/>'
          '<rect x="-90" y="-126" width="180" height="252" rx="16" fill="#2a2e35"/><circle cx="-62" cy="-100" r="11" fill="#0f1114" stroke="#4a515e" stroke-width="3"/>'
          '<circle cx="-62" cy="-100" r="4" fill="#3a4a6a"/><circle cx="-38" cy="-100" r="4" fill="#e9e6df" opacity=".6"/></g>')
A[9] = frame(f'''{b2_wall(red=False)}
<rect width="1200" height="480" fill="#0b0e14" opacity=".28"/>
<g class="glow"><path d="M560 0L250 380H870Z" fill="#fff4d0" opacity=".08"/></g><rect x="520" y="4" width="84" height="30" rx="9" fill="#2b2f36"/><rect x="502" y="12" width="120" height="10" rx="4" fill="#55504a"/>
<path d="M0 378H1200V480H0Z" fill="#5d6573"/><path d="M0 378H1200" stroke="#7a828f" stroke-width="8"/>
<g transform="translate(560 200) scale(2.05)">{S5["c7_slate"](0, 0, ("DAY 9.", "HOUSE TRIED THE DOOR.", "DOOR HELD."), rot=1, s=1.0, size=11)}</g>
<rect x="408" y="52" width="28" height="18" rx="4" fill="#55504a" opacity=".85"/><rect x="684" y="56" width="28" height="18" rx="4" fill="#55504a" opacity=".85"/>
{b4_pouch(200, 330, -5)}
{b9_tab}
{S5["c1_hand"](1084, 262, rot=184, s=2.1, sleeve="#334e6e", skin=SKIN[2])}
<path d="M40 446H1180" stroke="{ALU3}" stroke-width="13" stroke-linecap="round"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')


# 10 The Harness (redrawn 2026-12-14 for the commissioning frame): flight day ten, 2130, HEARTH's galley. Tess has taken Eli's slate
#   down off the wall over the galley table and holds it in her hand, the night's line just written in her small block letters,
#   DAY 10. SHE GOT THEM., the grease pencil hanging on its string. The two velcro squares on the wall above, where it hangs. HEARTH's
#   padded wall (ch2's wall) with the caution light off, the light on the rail, the galley table's edge and one drink pouch. No faces,
#   nobody else. The light breathes and the pencil turns a little on its string. The slate is f7-end's drawing (tools/scene_art_asep.py,
#   run as a module).
A[10] = frame(f'''{b2_wall(red=False)}
<rect width="1200" height="480" fill="#0b0e14" opacity=".28"/>
<g class="glow"><path d="M560 0L250 380H870Z" fill="#fff4d0" opacity=".08"/></g><rect x="520" y="4" width="84" height="30" rx="9" fill="#2b2f36"/><rect x="502" y="12" width="120" height="10" rx="4" fill="#55504a"/>
<rect x="432" y="58" width="28" height="18" rx="4" fill="#55504a" opacity=".85"/><rect x="708" y="62" width="28" height="18" rx="4" fill="#55504a" opacity=".85"/>
<path d="M0 378H1200V480H0Z" fill="#5d6573"/><path d="M0 378H1200" stroke="#7a828f" stroke-width="8"/>
<g transform="translate(590 236) scale(2.05)">{S5["c7_slate"](0, 0, ("", "DAY 10.", "SHE GOT THEM."), rot=-4, s=1.0, size=15)}</g>
{b4_pouch(220, 330, -5)}
{S5["c1_hand"](798, 236, rot=176, s=2.1, sleeve="#334e6e", skin=SKIN[2])}
<path d="M40 446H1180" stroke="{ALU3}" stroke-width="13" stroke-linecap="round"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')


# 11 Test Like You Fly (redrawn 2026-12-14 for the commissioning frame): flight day eleven, a little after 0300, HEARTH's galley, the
#   first green board in the book. Tess has taped Eli's slate back on the wall over the galley table, where it lives, the night's line
#   just written in her small block letters, DAY 11. GREEN., two strips of masking tape across its top corners and the grease pencil
#   hanging on its string. Her hand rests flat on the slate's lower corner and stays there. HEARTH's padded wall (ch2's wall) with the
#   caution light off, the light on the rail, the galley table's edge and one drink pouch. No faces, nobody else, no cheering. The
#   light breathes and the pencil turns a little on its string. The slate is f7-end's drawing (tools/scene_art_asep.py, run as a module).
b11_tape = "".join(f'<rect x="{x}" y="{y}" width="92" height="26" fill="#e9dcae" opacity=".92" transform="rotate({r} {x+46} {y+13})"/>' for x, y, r in ((404, 84, -24), (690, 94, 30)))
A[11] = frame(f'''{b2_wall(red=False)}
<rect width="1200" height="480" fill="#0b0e14" opacity=".28"/>
<g class="glow"><path d="M560 0L250 380H870Z" fill="#fff4d0" opacity=".08"/></g><rect x="520" y="4" width="84" height="30" rx="9" fill="#2b2f36"/><rect x="502" y="12" width="120" height="10" rx="4" fill="#55504a"/>
<path d="M0 378H1200V480H0Z" fill="#5d6573"/><path d="M0 378H1200" stroke="#7a828f" stroke-width="8"/>
<g transform="translate(590 226) scale(2.05)">{S5["c7_slate"](0, 0, ("", "DAY 11.", "GREEN."), rot=2, s=1.0, size=15)}</g>
{b11_tape}
{b4_pouch(220, 330, -5)}
{S5["c1_hand"](800, 322, rot=172, s=2.1, sleeve="#334e6e", skin=SKIN[2])}
<path d="M40 446H1180" stroke="{ALU3}" stroke-width="13" stroke-linecap="round"/>''', '<rect width="1200" height="480" fill="#2e323b"/>')

# 12 Hearth (redrawn 2026-12-14 for the commissioning frame): after release, orbital night. HEARTH alone with nothing at its forward
#   end, its berthing ring bare where the house's node used to be, the Keel at its aft end with its arrays and radiators, and Halo's
#   capsule docked behind it, the lifeboat for Tess and Nadia. One galley window lit. Earth dark below with city lights, cloud and the
#   airglow on the limb (ch1's banner, with the house gone out of the picture). Ordinary and quiet: no thruster plume, no house in
#   sight. Stars twinkle, the nav lights blink, the window light breathes and the ground drifts by.
A[12] = frame(f'''{b1_stars}
<circle cx="{EC[0]}" cy="{EC[1]}" r="{ER+12}" fill="none" stroke="#2f6f9a" stroke-width="16" opacity=".14"/>
<circle cx="{EC[0]}" cy="{EC[1]}" r="{ER+3}" fill="none" stroke="#5fb3cf" stroke-width="3" opacity=".55"/>
<circle cx="{EC[0]}" cy="{EC[1]}" r="{ER}" fill="url(#earth12)"/>
<defs><clipPath id="earth12c"><circle cx="{EC[0]}" cy="{EC[1]}" r="{ER-2}"/></clipPath></defs>
<g clip-path="url(#earth12c)"><g class="drift">{b1_cloud}{b1_city}</g></g>
<g transform="translate(590 206) scale(1.05) translate(-708 -200)">
{b1_array(845, 18, 44, 136, cols=1, rows=12, col="#22304a")}{b1_array(845, 246, 44, 136, cols=1, rows=12, col="#22304a")}<path d="M867 18V382" stroke="#8d969f" stroke-width="3.5"/>
{b1_radiator(812, 262, 30, 54, 3, rot=-14)}{b1_radiator(898, 262, 30, 54, 3, rot=14)}
{b1_ring(428, 200, 70, 14, "#9aa3ab")}
{b1_hull(458, 200, 320, 104, "b12h", "#dfe4ea", "#7f8a99", "#c9cfd6", 5, 20)}
<rect x="520" y="226" width="200" height="16" rx="3" fill="none" stroke="#b9c1ca" stroke-width="1.2"/><text x="620" y="239" text-anchor="middle" {FONT} font-size="13" letter-spacing="6" fill="#9aa4b0">HEARTH</text>
{"".join(f'<path d="M{x} 156h18" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/>' for x in (500, 584, 668))}
<circle cx="724" cy="182" r="9" fill="#2a3644" stroke="#9aa4b0" stroke-width="3"/><circle class="glow" cx="724" cy="182" r="6" fill="#f6d68a"/>
<circle cx="560" cy="182" r="8" fill="#2a3644" stroke="#9aa4b0" stroke-width="3"/>
{b1_ring(798, 200, 56, 12, "#9aa3ab")}
<defs>{vgrad("b12k", (0, "#c3c9d1"), (.5, "#a9b0ba"), (1, "#69727e"))}</defs><rect x="812" y="162" width="112" height="76" rx="14" fill="url(#b12k)"/>
<rect x="836" y="162" width="62" height="76" fill="#b8963f" opacity=".55"/>{"".join(f'<path d="M{836+k*12} 164V236" stroke="#8a6f30" stroke-width="1" opacity=".6"/>' for k in range(1, 6))}
{b1_thruster(820, 160)}{b1_thruster(916, 160)}{b1_thruster(820, 240, -1)}{b1_thruster(916, 240, -1)}
{b1_capsule(932, 200, 0, 1.05)}
<circle class="blink" cx="432" cy="160" r="4" fill="#ff5a4a"/><circle class="blink" style="animation-delay:-.8s" cx="1000" cy="164" r="4" fill="#5ee08a"/>
<circle class="blink" style="animation-delay:-.4s" cx="867" cy="16" r="3" fill="#f6f1e0"/></g>''',
 f'<defs><linearGradient id="sky12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03060e"/><stop offset=".7" stop-color="#08122a"/><stop offset="1" stop-color="#0d1c3a"/></linearGradient>'
 f'<linearGradient id="earth12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3358"/><stop offset=".04" stop-color="#0c1c36"/><stop offset="1" stop-color="#050b18"/></linearGradient></defs>'
 f'<rect width="{W}" height="{H}" fill="url(#sky12)"/>')

out = os.path.join(ROOT, "courses", "asep", "art")
os.makedirs(out, exist_ok=True)
only = {int(a) for a in sys.argv[1:]}  # optional chapter numbers, e.g. 4 writes only full-ch04.svg
keys = [n for n in A if not only or n in only]
for n in keys:
    open(os.path.join(out, f"full-ch{n:02d}.svg"), "w").write(A[n])
print(len(keys), "asep banners ->", out)
