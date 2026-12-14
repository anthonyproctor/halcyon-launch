"""Draw small scene pictures for Hearth, the INCOSE ASEP book (course id `asep`) -> courses/asep/art/scenes/<key>.svg.

Same flat, code drawn look as the chapter banners (tools/chapter_art_asep.py) and as Danny's Logbook (tools/scene_art_pilot.py):
the shared palette comes from tools/chapter_art.py. Each picture is a wide, short strip (viewBox 640x220, shown at 32:11) that sits
above a page heading. Everyday setting only: Front Range Orbital in a former lighting factory in Centennial, Colorado, its high bay,
the pressure test cell, conference rooms, the HEARTH habitat module as real hardware (a 4.4 m by 8 m aluminum cylinder with a
berthing ring and hatch, isogrid skin, steel cradle, clean room garb near flight hardware), Colleen's airports, Pueblo. Daylight or
ordinary night, objects and places, small figures without faces, no real logos or brands. Animation is gentle and lives inside a
prefers-reduced-motion guard.

Keys: f<n>-lesson (the lesson page), the decision id (f1s5), f<n>-end (the debrief). Each chapter block below opens with its keys
and the pages skipped, with the reason. Run from anywhere: python3 tools/scene_art_asep.py (add f3 to write only chapter 3's files)
"""
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_src = open(os.path.join(ROOT, "tools", "chapter_art.py")).read()
ns = {}
exec(_src.split("A={}")[0], ns)  # palette only; the PMP banners are not written
DK, MID, TEAL, LT, AMB, CRM, RED, GRN = (ns[k] for k in ("DK", "MID", "TEAL", "LT", "AMB", "CRM", "RED", "GRN"))
W, H = 640, 220
NAVY = "#23395b"
FONT = 'font-family="Arial, Helvetica, sans-serif" font-weight="700"'
HAND = 'font-family="Comic Sans MS, Chalkboard, Marker Felt, sans-serif" font-weight="700"'
MONO = 'font-family="Courier New, Courier, monospace" font-weight="700"'
ALU, ALU2, ALU3 = "#d3d8dd", "#b4bcc4", "#8d969f"     # bare aluminum, light to dark
TAPE = "#3f7fc8"                                      # Tiago's blue floor tape
BRICK, BRICK2 = "#9b5b45", "#87503d"                  # the old lighting factory
SKIN = ("#d9a888", "#b98566", "#8d5f43", "#e3bc9c")   # hands and the backs of heads, never faces
WOOD, WOOD2 = "#b08a5e", "#8f6c46"

STYLE = ('<style>@media (prefers-reduced-motion:no-preference){\n'
 '.steam{animation:steam 3s ease-in-out infinite}@keyframes steam{0%{opacity:0;transform:translateY(6px)}50%{opacity:.8}100%{opacity:0;transform:translateY(-10px)}}\n'
 '.glow{animation:glow 3s ease-in-out infinite}@keyframes glow{50%{opacity:.55}}\n'
 '.draw{stroke-dasharray:240;animation:draw 6s ease-out infinite}@keyframes draw{0%{stroke-dashoffset:240}45%,100%{stroke-dashoffset:0}}\n'
 '.drift{animation:drift 18s ease-in-out infinite alternate}@keyframes drift{to{transform:translateX(30px)}}\n'
 '.drift2{animation:drift 13s ease-in-out infinite alternate-reverse}\n'
 '.blink{animation:blink 1.8s steps(2) infinite}@keyframes blink{50%{opacity:.25}}\n'
 '.creep{animation:creep 9s ease-in-out infinite alternate;transform-box:view-box;transform-origin:var(--o)}@keyframes creep{to{transform:rotate(14deg)}}\n'
 '.sway{animation:sway 5s ease-in-out infinite;transform-box:view-box;transform-origin:var(--o)}@keyframes sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}\n'
 '.shine{animation:shine 5s ease-in-out infinite}@keyframes shine{50%{opacity:.35}}\n'
 '.walk{animation:walk 9s ease-in-out infinite}@keyframes walk{0%,10%{transform:translateX(0)}90%,100%{transform:translateX(var(--d))}}\n'
 '.cursor{animation:blink 1.1s steps(2) infinite}\n'
 '.twinkle{animation:twinkle 2.5s ease-in-out infinite}@keyframes twinkle{50%{opacity:.2}}\n'
 '.roll{animation:roll 14s linear infinite}@keyframes roll{from{transform:translateX(0)}to{transform:translateX(-80px)}}\n'
 '}</style>')


def svg(key, inner, defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img">' + STYLE
            + (f'<defs>{defs}</defs>' if defs else '') + inner + '</svg>')


def vgrad(id, *stops):
    s = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'<linearGradient id="{id}" x1="0" y1="0" x2="0" y2="1">{s}</linearGradient>'


def sky(key, top="#5f8fb8", mid="#9fc0d6", low="#dfe6e2"):
    return vgrad(f"{key}-sky", (0, top), (.7, mid), (1, low))


# ---------------------------------------------------------------- outdoors
PEAKS = [(110, 78), (232, 66), (318, 72), (480, 76), (560, 70)]
def mountains(dy=0, far="#7c87a5", near="#5d6c80", snow="#eef1f5", snowy=True):
    """The Front Range seen from the east, Mount Evans and its neighbors with snow on top."""
    caps = "".join(f'<path d="M{x} {y}L{x+16} {y+11}L{x+7} {y+8}L{x+1} {y+13}L{x-6} {y+8}L{x-14} {y+10}Z"/>' for x, y in PEAKS)
    return (f'<g transform="translate(0 {dy})"><path d="M0 110L40 92L72 100L110 78L150 96L190 84L232 66L270 88L318 72L360 92L400 80L440 98L480 76L520 90L560 70L600 88L640 80V150H0Z" fill="{far}"/>'
            + (f'<g fill="{snow}" opacity=".9">{caps}</g>' if snowy else '')
            + f'<path d="M0 124L60 112L120 122L180 108L240 120L300 110L360 122L420 112L480 124L540 114L600 122L640 116V160H0Z" fill="{near}"/></g>')


def clouds(cls="drift", op=".9", pts=((90, 40, 1), (420, 28, .8))):
    out = "".join(f'<g transform="translate({x} {y}) scale({s})"><path d="M0 14q8-14 26-8q10-12 28-2q18-2 20 12q-36 6-74-2z" fill="#f6f8f9"/></g>' for x, y, s in pts)
    return f'<g class="{cls}" opacity="{op}">{out}</g>'


def window_view(key, x, y, w, h, top="#6f9cc4", low="#dfe7ea", snow=True, ground="#8e8a74", frame="#c9c2b2", bars=True, extra=""):
    """A window onto the Front Range: sky, mountains, the ground, an optional extra drawn inside the glass."""
    sx, sy = w / 640, h / 150
    inner = (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#{key}-wv)"/>'
             f'<g transform="translate({x} {y+h*.08}) scale({sx:.3f} {sy*.62:.3f})">{mountains(snowy=snow)}</g>'
             f'<rect x="{x}" y="{y+h*.78}" width="{w}" height="{h*.22}" fill="{ground}"/>{extra}')
    out = (f'<defs>{vgrad(key + "-wv", (0, top), (1, low))}<clipPath id="{key}-wc"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath></defs>'
           f'<rect x="{x-6}" y="{y-6}" width="{w+12}" height="{h+12}" fill="{frame}"/><g clip-path="url(#{key}-wc)">{inner}</g>')
    if bars:
        out += f'<path d="M{x+w/2} {y}V{y+h}M{x} {y+h/2}H{x+w}" stroke="{frame}" stroke-width="5"/>'
    return out


def factory(x, y, s=1.0, lit=True, snow=False):
    """Front Range Orbital: the old lighting works, brick with a sawtooth roof, tall windows and a high bay door. 300 wide at s=1."""
    teeth = "".join(f'<path d="M{i*50} 30L{i*50+40} 0V30Z" fill="#6d4a3c"/><path d="M{i*50+40} 0L{i*50+50} 30H{i*50+40}Z" fill="#a9c0cc"/>' for i in range(6))
    wins = "".join(f'<rect x="{18+i*34}" y="44" width="22" height="34" fill="{"#f2d58e" if lit and i % 3 != 1 else "#5d6f7a"}"/><path d="M{29+i*34} 44V78M{18+i*34} 61H{40+i*34}" stroke="{BRICK2}" stroke-width="2"/>' for i in range(6))
    return (f'<g transform="translate({x} {y}) scale({s})">{teeth}<rect x="0" y="30" width="300" height="78" fill="{BRICK}"/>'
            + (f'<path d="M0 30H300" stroke="#f3f5f6" stroke-width="4"/>' if snow else '')
            + f'<path d="M0 38H300" stroke="{BRICK2}" stroke-width="3"/>{wins}'
            f'<rect x="222" y="40" width="66" height="68" fill="#7d8790"/>' + "".join(f'<path d="M222 {46+k*8}H288" stroke="#6b747c" stroke-width="2"/>' for k in range(8))
            + f'<rect x="20" y="88" width="16" height="20" fill="#4a3a32"/></g>')


def car_dash(key, road="#4b4f55", night=False):
    """Inside Nadia's car on I-25, looking out the windshield: the dash, the wheel's top arc, a phone on the vent."""
    return (f'<path d="M0 150Q320 132 640 150V220H0Z" fill="#2a2d33"/><path d="M0 150Q320 132 640 150" stroke="#3b3f46" stroke-width="4" fill="none"/>'
            f'<path d="M150 220Q160 160 250 152Q340 160 350 220" stroke="#1b1d21" stroke-width="16" fill="none"/>'
            f'<path d="M0 0H640V18Q320 4 0 18Z" fill="#1d2025"/><path d="M0 0V150L30 150L60 0Z" fill="#1d2025"/><path d="M640 0V150L610 150L580 0Z" fill="#1d2025"/>')


# ---------------------------------------------------------------- the factory inside
def highbay(key, floor_y=160, lights=True, door=None, mtn=True):
    """FRO's high bay: pale panel walls, steel columns, a crane rail, hanging lights, an epoxy floor. door=(x, w) opens a bay door onto the Range."""
    cols = "".join(f'<rect x="{x}" y="0" width="12" height="{floor_y}" fill="#8e979e"/><rect x="{x+2}" y="0" width="3" height="{floor_y}" fill="#a3abb1"/>' for x in (18, 214, 410, 606))
    panels = "".join(f'<path d="M{x} 20V{floor_y}" stroke="#c0c5c4" stroke-width="1.5"/>' for x in range(0, 640, 28))
    out = (f'<defs>{vgrad(key + "-fl", (0, "#a9afb1"), (1, "#7f878b"))}</defs><rect width="{W}" height="{floor_y}" fill="#d7dad5"/>{panels}'
           f'<rect y="0" width="{W}" height="20" fill="#5f6a72"/><path d="M0 20H640" stroke="#4c565e" stroke-width="3"/>'
           f'<path d="M0 30H640" stroke="#e0a83c" stroke-width="4"/>'
           + "".join(f'<path d="M{x} 20L{x+98} 0M{x+98} 0L{x+196} 20" stroke="#4c565e" stroke-width="2" fill="none"/>' for x in range(0, 640, 196)))
    if door:
        dx, dw = door
        out += (window_view(key + "-dr", dx, 40, dw, floor_y - 40, frame="#7d8790", bars=False, ground="#a7a28c")
                + f'<rect x="{dx-6}" y="34" width="{dw+12}" height="10" fill="#7d8790"/>'
                + "".join(f'<path d="M{dx} {40+k*7}H{dx+dw}" stroke="#6b747c" stroke-width="2"/>' for k in range(3)))
    out += cols
    if lights:
        out += "".join(f'<path d="M{x} 20V40" stroke="#3a3f46" stroke-width="2"/><path d="M{x-14} 40h28l6 8h-40z" fill="#5f6a72"/><ellipse class="glow" cx="{x}" cy="50" rx="18" ry="4" fill="#fff6dc"/>' for x in (110, 310, 510))
    out += (f'<rect y="{floor_y}" width="{W}" height="{H-floor_y}" fill="url(#{key}-fl)"/>'
            f'<path d="M0 {floor_y}H640" stroke="#7d8488" stroke-width="2"/>')
    return out


def tape_rect(x0, y0, x1, y1, persp=0.0, col=TAPE, w=3):
    """The blue tape outline of HEARTH on the floor, flattened in perspective: near edge y1, far edge y0 shrunk by persp."""
    s = persp * (x1 - x0) / 2
    return f'<path d="M{x0+s} {y0}H{x1-s}L{x1} {y1}H{x0}Z" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round"/>'


def red_x(x, y, s=6, w=3):
    return f'<path d="M{x-s} {y-s*.6}L{x+s} {y+s*.6}M{x+s} {y-s*.6}L{x-s} {y+s*.6}" stroke="{RED}" stroke-width="{w}" stroke-linecap="round"/>'


def module_side(pid, x, y, L=230, D=104, aft=False, finish="bare", cradle=True, panels_open=False):
    """HEARTH from the side: a rigid aluminum cylinder with domed end bulkheads, isogrid skin, girth rings, the forward
    berthing ring (left) and, once the trade picks it, the aft hatch ring (right). finish 'bare' shows the machined isogrid;
    'blanket' wraps it in white MMOD shielding panels. Sits on a steel transport cradle when cradle=True. (x, y) is top left of the barrel."""
    r = D / 2
    cy = y + r
    body = f'M{x} {y}H{x+L}Q{x+L+22} {y} {x+L+22} {cy}Q{x+L+22} {y+D} {x+L} {y+D}H{x}Q{x-22} {y+D} {x-22} {cy}Q{x-22} {y} {x} {y}Z'
    d = (f'<defs>{vgrad(pid + "-sh", (0, "#eef1f3"), (.35, ALU), (.8, ALU2), (1, ALU3))}<clipPath id="{pid}-c"><path d="{body}"/></clipPath></defs>')
    out = d + f'<path d="{body}" fill="url(#{pid}-sh)"/>'
    if finish == "bare":
        iso = "".join(f'<path d="M{x-30+i*18} {y}l{D*.58:.1f} {D}M{x-30+i*18+D*.58:.1f} {y}l-{D*.58:.1f} {D}"/>' for i in range(int(L / 18) + 6))
        out += f'<g clip-path="url(#{pid}-c)" stroke="{ALU3}" stroke-width=".8" opacity=".45">{iso}<path d="M{x-30} {cy}H{x+L+30}"/></g>'
    else:
        segs = "".join(f'<path d="M{x+i*L/5:.1f} {y}V{y+D}" stroke="#c7cbcf" stroke-width="1.4"/>' for i in range(1, 5))
        out += (f'<g clip-path="url(#{pid}-c)"><rect x="{x-24}" y="{y}" width="{L+48}" height="{D}" fill="#eceeee" opacity=".75"/>{segs}'
                f'<path d="M{x-24} {y+D*.33}H{x+L+24}M{x-24} {y+D*.66}H{x+L+24}" stroke="#c7cbcf" stroke-width="1.2"/></g>')
    rings = "".join(f'<path d="M{x+f*L:.1f} {y+1}V{y+D-1}" stroke="{ALU3}" stroke-width="2.2" opacity=".7"/>' for f in (0, .34, .67, 1))
    out += rings
    # forward berthing ring and its hatch flange
    out += (f'<rect x="{x-34}" y="{cy-r*.62:.1f}" width="14" height="{r*1.24:.1f}" rx="2" fill="{ALU2}"/><rect x="{x-42}" y="{cy-r*.7:.1f}" width="9" height="{r*1.4:.1f}" rx="2" fill="{ALU3}"/>'
            + "".join(f'<circle cx="{x-37.5}" cy="{cy-r*.6+k*r*1.2/6:.1f}" r="1.6" fill="#5b636b"/>' for k in range(7)))
    if aft:
        out += (f'<rect x="{x+L+20}" y="{cy-r*.5:.1f}" width="12" height="{r:.1f}" rx="2" fill="{ALU2}"/><rect x="{x+L+31}" y="{cy-r*.56:.1f}" width="8" height="{r*1.12:.1f}" rx="2" fill="{ALU3}"/>')
    if panels_open:
        out += f'<rect x="{x+L*.4:.1f}" y="{y+D*.3:.1f}" width="{L*.16:.1f}" height="{D*.34:.1f}" fill="#3b444c"/><path d="M{x+L*.4:.1f} {y+D*.3:.1f}l-8 -10h{L*.16:.1f}l8 10" fill="{ALU2}"/>'
    if cradle:
        cx1, cx2 = x + L * .16, x + L * .84
        for c in (cx1, cx2):
            out += (f'<path d="M{c-30:.1f} {y+D-6}Q{c:.1f} {y+D+10} {c+30:.1f} {y+D-6}L{c+26:.1f} {y+D+26}H{c-26:.1f}Z" fill="#2f6aa3"/>'
                    f'<rect x="{c-32:.1f}" y="{y+D+24}" width="64" height="7" fill="#24527e"/>')
        out += (f'<rect x="{x-6}" y="{y+D+28}" width="{L+12}" height="8" fill="#24527e"/>'
                + "".join(f'<circle cx="{c:.1f}" cy="{y+D+40}" r="5" fill="#2a2d33"/>' for c in (x + 4, cx1, cx2, x + L - 4)))
    return out


def module_end(cx, cy, R=70, hatch=True, open_=False, seal=True, ring=True):
    """HEARTH's end bulkhead seen head on: the berthing ring with its bolt circle, a square hatch with rounded corners, a small
    window, the handle. open_=True shows the hatch swung away and a glimpse of the lit aisle."""
    out = ''
    if ring:
        out += (f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="{ALU2}"/><circle cx="{cx}" cy="{cy}" r="{R*.9:.1f}" fill="{ALU}"/>'
                + "".join(f'<circle cx="{cx+R*.95*math.cos(math.radians(a)):.1f}" cy="{cy+R*.95*math.sin(math.radians(a)):.1f}" r="{max(1.2, R/45):.1f}" fill="#5b636b"/>' for a in range(0, 360, 15)))
    s = R * .56
    out += f'<rect x="{cx-s:.1f}" y="{cy-s:.1f}" width="{2*s:.1f}" height="{2*s:.1f}" rx="{s*.28:.1f}" fill="#7f8891"/>'
    if seal:
        out += f'<rect x="{cx-s*.92:.1f}" y="{cy-s*.92:.1f}" width="{1.84*s:.1f}" height="{1.84*s:.1f}" rx="{s*.24:.1f}" fill="none" stroke="#1d2024" stroke-width="{max(2, R/22):.1f}"/>'
    if not hatch:
        return out
    if open_:
        out += (f'<rect x="{cx-s*.84:.1f}" y="{cy-s*.84:.1f}" width="{1.68*s:.1f}" height="{1.68*s:.1f}" rx="{s*.2:.1f}" fill="#efe9d8"/>'
                f'<path d="M{cx-s*.5:.1f} {cy-s*.84:.1f}L{cx-s*.2:.1f} {cy-s*.2:.1f}H{cx+s*.2:.1f}L{cx+s*.5:.1f} {cy-s*.84:.1f}" fill="#f8f3e6"/>'
                f'<path d="M{cx-s*.84:.1f} {cy+s*.84:.1f}L{cx-s*.2:.1f} {cy+s*.2:.1f}H{cx+s*.2:.1f}L{cx+s*.84:.1f} {cy+s*.84:.1f}Z" fill="#c9c3b4"/>'
                f'<rect x="{cx-s*.2:.1f}" y="{cy-s*.2:.1f}" width="{s*.4:.1f}" height="{s*.4:.1f}" fill="#d9d2c0"/>')
    else:
        out += (f'<rect x="{cx-s*.8:.1f}" y="{cy-s*.8:.1f}" width="{1.6*s:.1f}" height="{1.6*s:.1f}" rx="{s*.2:.1f}" fill="{ALU}"/>'
                f'<circle cx="{cx:.1f}" cy="{cy-s*.35:.1f}" r="{s*.18:.1f}" fill="#2c3a46" stroke="{ALU3}" stroke-width="2"/>'
                f'<rect x="{cx-s*.42:.1f}" y="{cy+s*.15:.1f}" width="{s*.84:.1f}" height="{s*.14:.1f}" rx="{s*.07:.1f}" fill="#e2a531"/>'
                f'<path d="M{cx-s*.8:.1f} {cy+s*.55:.1f}H{cx+s*.8:.1f}" stroke="{ALU2}" stroke-width="1.5"/>')
    return out


def aisle(pid, curtains=4, night=False, detector=False, rack=True):
    """Inside HEARTH, looking aft down the aisle: the round pressure shell, ceiling lights, racks and quarters on both sides with
    privacy curtains, the galley table midway, the hygiene station's wall at the far end. Fills the whole 640x220 strip."""
    wall = "#e4e1d8" if not night else "#4a4f5a"
    flr = "#b9b4a6" if not night else "#3a3e47"
    lt = "#fff6dc" if not night else "#8fa7c9"
    out = (f'<rect width="{W}" height="{H}" fill="{"#c8c4b8" if not night else "#2d3139"}"/>'
           f'<path d="M0 0H640L470 62V160L640 220H0L170 160V62Z" fill="{wall}"/>'
           f'<path d="M170 62H470V160H170Z" fill="{"#d6d1c4" if not night else "#3c414b"}"/>'
           f'<path d="M0 220L170 160H470L640 220Z" fill="{flr}"/><path d="M0 0L170 62H470L640 0Z" fill="{"#efece4" if not night else "#3f4450"}"/>')
    out += "".join(f'<rect class="glow" x="{300-80+k*20:.0f}" y="{8+k*14}" width="{40-k*8:.0f}" height="{5-k}" rx="2" fill="{lt}" opacity=".9"/>' for k in range(4))
    # quarters on both sides, in perspective: near ones big, far ones small
    for side in (0, 1):
        for i, (a, b) in enumerate(((0, .45), (.55, .82))):
            x0 = a * 170; x1 = b * 170
            top0, top1 = x0 * 62 / 170, x1 * 62 / 170
            bot0, bot1 = 220 - x0 * 60 / 170, 220 - x1 * 60 / 170
            pts = [(x0, top0 + 10), (x1, top1 + 8), (x1, bot1 - 10), (x0, bot0 - 14)]
            if side:
                pts = [(640 - px, py) for px, py in pts]
            p = "M" + "L".join(f"{px:.1f} {py:.1f}" for px, py in pts) + "Z"
            col = ("#7a8fa6", "#8d9c84", "#a68f7a", "#8a87a6")[i + side * 2] if curtains else "#c9c4b6"
            if night:
                col = "#4f5868"
            out += f'<path d="{p}" fill="{col}"/>'
            pleat = "".join(f'<path d="M{pts[0][0]+(pts[1][0]-pts[0][0])*f:.1f} {pts[0][1]+(pts[1][1]-pts[0][1])*f:.1f}L{pts[3][0]+(pts[2][0]-pts[3][0])*f:.1f} {pts[3][1]+(pts[2][1]-pts[3][1])*f:.1f}"/>' for f in (.25, .5, .75))
            out += f'<g stroke="#000" stroke-width="1" opacity=".12">{pleat}</g>'
    if rack:
        out += f'<rect x="196" y="74" width="52" height="78" fill="#9aa3ab"/><g fill="#6c7680">' + "".join(f'<rect x="202" y="{80+k*12}" width="40" height="8"/>' for k in range(5)) + '</g>'
    out += (f'<rect x="268" y="120" width="104" height="10" fill="#b4ada0"/><rect x="314" y="130" width="12" height="24" fill="#8f897d"/>'
            f'<rect x="392" y="70" width="60" height="86" fill="#cfd5d9"/><rect x="398" y="78" width="48" height="30" fill="#aeb8bf"/>'
            f'<rect x="300" y="68" width="40" height="44" rx="4" fill="#8a949c"/><rect x="306" y="74" width="28" height="32" rx="3" fill="#c7cdd1"/>')
    out += '<path d="M170 62L0 0M470 62L640 0M170 160L0 220M470 160L640 220" stroke="#000" stroke-width="1" opacity=".08"/>'
    if detector:
        out += f'<circle cx="560" cy="30" r="7" fill="#f3f1ec" stroke="#9aa4ad" stroke-width="2"/><circle class="blink" cx="560" cy="30" r="2" fill="{GRN}"/>'
    return out


# ---------------------------------------------------------------- offices and props
def office_wall(col="#e3ded3", floor_y=170, floor="#7b6c5c"):
    return f'<rect width="{W}" height="{floor_y}" fill="{col}"/><rect y="{floor_y}" width="{W}" height="{H-floor_y}" fill="{floor}"/><path d="M0 {floor_y}H640" stroke="#00000022" stroke-width="3"/>'


def whiteboard(x, y, w, h, inner="", tray=True):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="#9aa4ad"/><rect x="{x+6}" y="{y+6}" width="{w-12}" height="{h-12}" fill="#f6f6f2"/>{inner}'
            + (f'<rect x="{x+20}" y="{y+h}" width="{w-40}" height="5" rx="2" fill="#8a949c"/><rect x="{x+40}" y="{y+h-3}" width="18" height="4" rx="2" fill="{NAVY}"/><rect x="{x+64}" y="{y+h-3}" width="18" height="4" rx="2" fill="{RED}"/>' if tray else ''))


def table(x, y, w, top="#c8b89a", edge="#a8977a", legs=True, h=40):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="7" fill="{top}"/><rect x="{x}" y="{y+7}" width="{w}" height="4" fill="{edge}"/>'
    if legs:
        out += f'<path d="M{x+14} {y+11}V{y+h}M{x+w-14} {y+11}V{y+h}" stroke="#5a5f66" stroke-width="5"/>'
    return out


def laptop(x, y, s=1.0, screen="", lid="#4a4f57"):
    """Open laptop, bottom center of the hinge at (x, y). screen: SVG drawn in a 100x64 box at origin."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-56 0H56L64 10H-64Z" fill="#8a929a"/><rect x="-54" y="-70" width="108" height="70" rx="4" fill="{lid}"/>'
            f'<rect x="-50" y="-66" width="100" height="62" fill="#f2f4f5"/><g transform="translate(-50 -66)">{screen}</g></g>')


def monitor(x, y, w, h, screen="", stand=True, bezel="#2b2f36"):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{bezel}"/><rect x="{x+4}" y="{y+4}" width="{w-8}" height="{h-8}" fill="#f2f4f5"/><g transform="translate({x+4} {y+4})">{screen}</g>'
    if stand:
        out += f'<rect x="{x+w/2-4}" y="{y+h}" width="8" height="12" fill="{bezel}"/><rect x="{x+w/2-20}" y="{y+h+11}" width="40" height="4" rx="2" fill="{bezel}"/>'
    return out


def paper(x, y, w, h, rot=0, lines=6, col="#fbfaf6", ink="#9aa4ad", inner=""):
    ls = "".join(f'<path d="M{x+10} {y+16+i*(h-26)/max(1, lines-1):.1f}h{(w-20)*(.55+.45*((i*37)%10)/10):.1f}"/>' for i in range(lines))
    return (f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{col}" stroke="#d9d4c8" stroke-width="1"/>'
            f'<g stroke="{ink}" stroke-width="2.5" stroke-linecap="round">{ls}</g>{inner}</g>')


def sticky(x, y, lines=(), rot=-3, col="#f4dd6b", size=8, w=58, h=52):
    t = "".join(f'<text x="{x+6}" y="{y+14+i*(size+3)}" {HAND} font-size="{size}" fill="#4a4030">{l}</text>' for i, l in enumerate(lines))
    return f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{col}"/><rect x="{x}" y="{y}" width="{w}" height="7" fill="#000" opacity=".05"/>{t}</g>'


def mug(x, y, col=TEAL, s=1.0, hot=True):
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="-10" y="-22" width="20" height="22" rx="3" fill="{col}"/><path d="M10 -17q8 0 8 6t-8 6" fill="none" stroke="{col}" stroke-width="3"/></g>'
            + (steam(x - 4, y - 26 * s, 2, 8) if hot else ''))


def steam(x, y, n=2, gap=10, col=CRM):
    d = "".join(f'M{x+i*gap} {y}q5-8 0-16' for i in range(n))
    return f'<path class="steam" d="{d}" stroke="{col}" stroke-width="2.5" fill="none" opacity=".6"/>'


def paper_cup(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-11 0L-14 -34H14L11 0Z" fill="#f3f1ec"/>'
            f'<path d="M-13 -24H13L12 -12H-12Z" fill="#9a6a44"/><rect x="-16" y="-40" width="32" height="7" rx="3" fill="#e2ddd2"/>'
            f'<rect x="-12" y="-44" width="24" height="5" rx="2" fill="#e2ddd2"/></g>')


def phone(x, y, s=1.0, screen="", rot=0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><rect x="-16" y="-30" width="32" height="60" rx="5" fill="#1e2126"/>'
            f'<rect x="-13" y="-25" width="26" height="50" rx="2" fill="#f2f4f5"/><g transform="translate(-13 -25)">{screen}</g></g>')


def binder(x, y, w=70, h=90, col="#2d4f7a", spine=True, label=""):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{col}"/>'
    if spine:
        out += f'<rect x="{x}" y="{y}" width="10" height="{h}" fill="#000" opacity=".15"/>'
    if label:
        out += f'<rect x="{x+16}" y="{y+12}" width="{w-26}" height="18" fill="{CRM}"/><text x="{x+16+(w-26)/2}" y="{y+25}" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">{label}</text>'
    return out


def figure(x, y, h=64, top="#5a6f86", legs="#2f3a46", skin=SKIN[0], hair="#3a2c24", garb=None, back=True):
    """A small standing person seen from behind or at a distance: no face is ever drawn. garb='bunny' dresses them in clean
    room coveralls and hood, 'coat' in a long lab coat. (x, y) is between the feet."""
    k = h / 64
    def P(d):
        return f'transform="translate({x} {y}) scale({k:.3f})"'
    if garb == "bunny":
        return (f'<g {P(0)}><path d="M-9 0L-8 -28H8L9 0H3L1 -20H-1L-3 0Z" fill="#eef1f4"/><path d="M-12 -28Q-12 -46 0 -46Q12 -46 12 -28Z" fill="#f6f8fa"/>'
                f'<path d="M-12 -42L-17 -24M12 -42L17 -24" stroke="#e3e7eb" stroke-width="5" stroke-linecap="round"/>'
                f'<ellipse cx="0" cy="-54" rx="8.5" ry="10" fill="#f6f8fa"/><path d="M-5 -55h10" stroke="#9fc4e0" stroke-width="3" opacity=".9"/>'
                f'<path d="M-9 0h7M2 0h7" stroke="#3f7fc8" stroke-width="3"/></g>')
    coat = garb == "coat"
    return (f'<g {P(0)}><path d="M-8 0L-7 -26H7L8 0H3L1 -18H-1L-3 0Z" fill="{legs}"/>'
            + (f'<path d="M-12 -18Q-13 -44 0 -45Q13 -44 12 -18Z" fill="#f2f2ee"/>' if coat else f'<path d="M-11 -24Q-12 -44 0 -45Q12 -44 11 -24Z" fill="{top}"/>')
            + f'<path d="M-11 -40L-14 -22M11 -40L14 -22" stroke="{"#e6e6e0" if coat else top}" stroke-width="5" stroke-linecap="round"/>'
            f'<circle cx="0" cy="-53" r="7.5" fill="{skin}"/>'
            + (f'<path d="M-7.5 -53Q-8 -61.5 0 -61.5Q8 -61.5 7.5 -53Q4 -57 0 -57Q-4 -57 -7.5 -53Z" fill="{hair}"/>' if not back else f'<path d="M-7.6 -52Q-8 -61.5 0 -61.5Q8 -61.5 7.6 -52Q6 -47 0 -47Q-6 -47 -7.6 -52Z" fill="{hair}"/>')
            + '</g>')


def chair(x, y, col="#3b4450", s=1.0, back=True):
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="-16" y="-24" width="32" height="6" rx="2" fill="{col}"/>'
            + (f'<rect x="-14" y="-56" width="28" height="30" rx="5" fill="{col}"/>' if back else '')
            + f'<path d="M0 -18V-6M-14 0L14 0" stroke="#2a2d33" stroke-width="4"/><circle cx="-14" cy="2" r="2.5" fill="#2a2d33"/><circle cx="14" cy="2" r="2.5" fill="#2a2d33"/></g>')


def gauge(cx, cy, r, ang=40, face="#f6f4ee", ink="#2b2b2b", cls="", red_from=None):
    """Round dial gauge (pressure), needle angle in degrees from straight up."""
    ticks = "".join(f'<path d="M{cx} {cy-r+2}v{r*.16:.1f}" transform="rotate({a} {cx} {cy})"/>' for a in range(-130, 131, 26))
    out = f'<circle cx="{cx}" cy="{cy}" r="{r+3}" fill="#3a3f46"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="{face}"/><g stroke="{ink}" stroke-width="1.4">{ticks}</g>'
    if red_from is not None:
        a0, a1 = math.radians(red_from), math.radians(130)
        out += f'<path d="M{cx+r*.82*math.sin(a0):.1f} {cy-r*.82*math.cos(a0):.1f}A{r*.82:.1f} {r*.82:.1f} 0 0 1 {cx+r*.82*math.sin(a1):.1f} {cy-r*.82*math.cos(a1):.1f}" stroke="{RED}" stroke-width="{max(2, r/8):.1f}" fill="none"/>'
    out += (f'<g{" class=" + chr(34) + cls + chr(34) + " style=" + chr(34) + f"--o:{cx}px {cy}px" + chr(34) if cls else ""}><path d="M{cx} {cy}l0 -{r*.78:.1f}" stroke="{RED}" stroke-width="{max(1.4, r/14):.1f}" stroke-linecap="round" transform="rotate({ang} {cx} {cy})"/></g>'
            f'<circle cx="{cx}" cy="{cy}" r="{max(1.6, r/10):.1f}" fill="{ink}"/>')
    return out


def lockout_tags(x, y, n=6, gap=14):
    """A row of red lockout tags on hooks by the test cell's valve panel."""
    return "".join(f'<g class="sway" style="--o:{x+i*gap}px {y}px"><path d="M{x+i*gap} {y}v8" stroke="#6b6f75" stroke-width="1.5"/><rect x="{x+i*gap-5}" y="{y+8}" width="10" height="18" rx="2" fill="{RED}"/><rect x="{x+i*gap-3}" y="{y+18}" width="6" height="5" fill="{CRM}"/></g>' for i in range(n))


def valve_panel(x, y, w=120, h=80):
    """The pressure test cell's valve panel: steel plate, pipes, quarter turn valves with yellow handles, two gauges."""
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#9aa3ab"/><rect x="{x+4}" y="{y+4}" width="{w-8}" height="{h-8}" fill="#b6bdc3"/>'
    out += f'<path d="M{x+10} {y+h-18}H{x+w-10}M{x+30} {y+h-18}V{y+30}M{x+w-30} {y+h-18}V{y+30}" stroke="#7d868f" stroke-width="5" fill="none"/>'
    out += gauge(x + 30, y + 22, 12, 30) + gauge(x + w - 30, y + 22, 12, -10)
    out += "".join(f'<rect x="{vx-3}" y="{y+h-26}" width="6" height="16" fill="#5b636b"/><rect x="{vx-12}" y="{y+h-30}" width="24" height="5" rx="2" fill="#e2a531"/>' for vx in (x + w * .38, x + w * .62))
    return out


def test_cell(key, x=0, w=640, floor_y=170):
    """The pressure test cell: a thick concrete room inside the high bay, a heavy steel door, a viewing window, a gantry hoist."""
    return (f'<rect x="{x}" y="0" width="{w}" height="{floor_y}" fill="#b9bbb4"/>'
            + "".join(f'<path d="M{x} {yy}H{x+w}" stroke="#a6a8a1" stroke-width="1.5"/>' for yy in range(24, floor_y, 26))
            + "".join(f'<path d="M{xx} {yy}V{yy+26}" stroke="#a6a8a1" stroke-width="1.5"/>' for yy in range(24, floor_y - 20, 26) for xx in range(x + (yy // 26 % 2) * 30, x + w, 60))
            + f'<rect x="{x}" y="0" width="{w}" height="18" fill="#6b747c"/><path d="M{x} 14H{x+w}" stroke="#e0a83c" stroke-width="5" stroke-dasharray="14 10"/>'
            f'<rect x="{x}" y="{floor_y}" width="{w}" height="{H-floor_y}" fill="#8a9094"/><path d="M{x} {floor_y}H{x+w}" stroke="#6f767a" stroke-width="2"/>')


def test_stand(cx, base_y, w=150, h=24):
    return (f'<rect x="{cx-w/2}" y="{base_y-h}" width="{w}" height="{h}" fill="#2f6aa3"/><rect x="{cx-w/2-6}" y="{base_y-6}" width="{w+12}" height="6" fill="#24527e"/>'
            + "".join(f'<path d="M{cx-w/2+10+i*(w-20)/4:.1f} {base_y-h}l{(w-20)/8:.1f} {h-6}l{(w-20)/8:.1f} -{h-6}" stroke="#24527e" stroke-width="3" fill="none"/>' for i in range(4)))


def tool_cart(x, y, col=RED):
    return (f'<rect x="{x}" y="{y}" width="70" height="46" rx="3" fill="{col}"/>' + "".join(f'<rect x="{x+6}" y="{y+6+k*13}" width="58" height="9" rx="2" fill="#000" opacity=".15"/><rect x="{x+28}" y="{y+9+k*13}" width="14" height="3" rx="1" fill="#e8e8e2"/>' for k in range(3))
            + f'<circle cx="{x+10}" cy="{y+50}" r="4.5" fill="#2a2d33"/><circle cx="{x+60}" cy="{y+50}" r="4.5" fill="#2a2d33"/>')


def clipboard(x, y, w=44, h=58, rot=0, lines=6, inner=""):
    return (f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{WOOD2}"/>'
            f'<rect x="{x+4}" y="{y+8}" width="{w-8}" height="{h-12}" fill="#fbfaf6"/><rect x="{x+w/2-9}" y="{y-2}" width="18" height="8" rx="2" fill="#9aa4ad"/>'
            + "".join(f'<path d="M{x+9} {y+18+i*(h-26)/max(1, lines):.1f}h{(w-18)*(.5+.5*((i*7)%5)/5):.1f}" stroke="#9aa4ad" stroke-width="2" stroke-linecap="round"/>' for i in range(lines))
            + inner + '</g>')


def screen_doc(title="", lines=5, w=100, h=64, accent=NAVY):
    """A document page on a screen: a title bar and gray lines."""
    return (f'<rect width="{w}" height="10" fill="{accent}"/>' + (f'<text x="5" y="7.5" {FONT} font-size="6" fill="#fff">{title}</text>' if title else '')
            + "".join(f'<rect x="8" y="{16+i*(h-22)/max(1, lines):.1f}" width="{(w-16)*(.5+.5*((i*3)%5)/5):.1f}" height="3" rx="1" fill="#b9c0c6"/>' for i in range(lines)))


def model_blocks(boxes, links=(), w=100, h=64, col="#dfe9f2", ink=NAVY, red=()):
    """A SysML style block diagram on a screen. boxes: [(x, y, w, h, label)], links: [(i, j)] drawn center to center; red: links in red."""
    out = f'<rect width="{w}" height="{h}" fill="#f7f9fb"/>'
    for n, (i, j) in enumerate(links):
        a, b = boxes[i], boxes[j]
        out += f'<path d="M{a[0]+a[2]/2} {a[1]+a[3]/2}L{b[0]+b[2]/2} {b[1]+b[3]/2}" stroke="{RED if n in red else "#7d8a97"}" stroke-width="{1.6 if n in red else 1}"/>'
    for (x, y, bw, bh, lab) in boxes:
        out += f'<rect x="{x}" y="{y}" width="{bw}" height="{bh}" fill="{col}" stroke="{ink}" stroke-width=".8"/>'
        if lab:
            out += f'<text x="{x+bw/2}" y="{y+bh/2+2}" text-anchor="middle" {FONT} font-size="4.6" fill="{ink}">{lab}</text>'
    return out


def bars(x, y, vals, w=14, gap=8, hmax=60, cols=None, base="#5b636b", line=None):
    """A small bar chart: vals 0..1, an optional threshold line (fraction)."""
    out = f'<path d="M{x-4} {y}H{x+len(vals)*(w+gap)}" stroke="{base}" stroke-width="1.5"/>'
    for i, v in enumerate(vals):
        c = (cols[i] if cols else TEAL)
        out += f'<rect x="{x+i*(w+gap)}" y="{y-v*hmax:.1f}" width="{w}" height="{v*hmax:.1f}" fill="{c}"/>'
    if line is not None:
        out += f'<path d="M{x-4} {y-line*hmax:.1f}H{x+len(vals)*(w+gap)}" stroke="{RED}" stroke-width="1.5" stroke-dasharray="4 3"/>'
    return out


def diner_booth(key, night=False):
    """The diner on Arapahoe Road: a booth by the window, red vinyl, a formica table edge across the bottom, the road and the Range outside."""
    out = (f'<rect width="{W}" height="{H}" fill="#e7dcc6"/>'
           + window_view(key, 40, 18, 560, 100, top="#6f9cc4" if not night else "#24324a", low="#e9e0cc" if not night else "#51597a", ground="#7f7f7a", frame="#b9b1a0", bars=False,
                         extra=f'<rect x="40" y="104" width="560" height="14" fill="#5a5d62"/><path d="M40 111H600" stroke="#e8d27a" stroke-width="1.5" stroke-dasharray="16 12"/>')
           + f'<path d="M226 12V124M414 12V124" stroke="#b9b1a0" stroke-width="6"/>'
           f'<rect x="0" y="118" width="640" height="10" fill="#c9bfa8"/><path d="M0 128H640V220H0Z" fill="#b8423b"/>'
           + "".join(f'<path d="M{x} 132V220" stroke="#a03832" stroke-width="3"/>' for x in range(24, 640, 48))
           + f'<path d="M0 168H640V220H0Z" fill="#e8e1d2"/><path d="M0 168H640" stroke="#b9b0a0" stroke-width="5"/>'
           + "".join(f'<circle cx="{(i*97)%640}" cy="{180+(i*31)%36}" r="1.6" fill="#cfc6b4"/>' for i in range(30)))
    return out


def pie_plate(x, y, s=1.0, bite=False):
    return (f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="0" rx="40" ry="12" fill="#f6f4ee" stroke="#d9d4c8" stroke-width="1.5"/>'
            f'<path d="M-20 -2L16 -10L18 -2L-18 6Z" fill="#e8c27a"/><path d="M-20 -2L16 -10L16 -16L-20 -8Z" fill="#c98a4a"/><path d="M16 -16L18 -8L18 -2L16 -10Z" fill="#b8763a"/>'
            + (f'<circle cx="-14" cy="-4" r="6" fill="#f6f4ee"/>' if bite else '')
            + f'<path d="M24 4L44 -2" stroke="#b9bec4" stroke-width="3" stroke-linecap="round"/></g>')


def small_plane(x, y, s=1.0, body="#f2f2f0", stripe="#2d5a9a", nose_left=True):
    """A small four seat high wing airplane, side view, no registration (Colleen's blue and white one when stripe is blue)."""
    g = (f'<path d="M-60 2L-36 -6L-24 -16H24L60 -6V4L24 10Q8 14 -10 14L-50 12Q-60 10 -60 6Z" fill="{body}"/>'
         f'<path d="M-58 6L24 4L60 -2V1L24 8L-54 10Z" fill="{stripe}"/><path d="M-34 -6L-24 -15H-16L-20 -4Z" fill="#2a4a5c"/><path d="M-12 -14H8L6 -4H-12Z" fill="#2a4a5c"/>'
         f'<path d="M-22 -16Q-18 -22 -4 -22L30 -21L30 -16Z" fill="{body}"/><path d="M48 -6L60 -34H68L66 -2Z" fill="{body}"/><path d="M60 -34H68L67 -26H58Z" fill="{stripe}"/>'
         f'<path d="M6 -16L-6 10" stroke="#c9ccd1" stroke-width="2.2"/><path d="M-44 12L-46 22M-4 12L0 22" stroke="#6b6f75" stroke-width="2.2"/>'
         f'<circle cx="-46" cy="24" r="3.6" fill="#1e1a18"/><circle cx="0" cy="24" r="4" fill="#1e1a18"/><rect x="-64" y="-14" width="3" height="34" rx="1.5" fill="#3a3d44"/>')
    flip = "" if nose_left else " scale(-1 1)"
    return f'<g transform="translate({x} {y}) scale({s}){flip}">{g}</g>'


def tomato_plants(x, y, n=4, gap=34, s=1.0):
    out = ""
    for i in range(n):
        px = x + i * gap
        extra = '<circle cx="-4" cy="-44" r="3.5"/>'
        out += (f'<g transform="translate({px} {y}) scale({s})"><path d="M0 0V-60" stroke="#9a8a62" stroke-width="2.5"/>'
                f'<path d="M0 -6q-14-10-12-26M0 -20q14-8 14-24M0 -36q-12-6-10-20" stroke="#4f7a3a" stroke-width="3" fill="none"/>'
                f'<g fill="#5f8f45"><ellipse cx="-12" cy="-30" rx="8" ry="5"/><ellipse cx="14" cy="-42" rx="8" ry="5"/><ellipse cx="-10" cy="-54" rx="7" ry="4"/><ellipse cx="6" cy="-14" rx="7" ry="4"/></g>'
                f'<g fill="#c8402f"><circle cx="-6" cy="-22" r="4.5"/><circle cx="8" cy="-30" r="4"/>{extra if i % 2 else ""}</g></g>')
    return out


def poles(y0=40, y1=150, xs=(80, 320, 560), sag=10, col="#5a4a3c"):
    """A run of wooden utility poles with crossarms and three sagging lines."""
    out = "".join(f'<path d="M{x} {y0}V{y1}" stroke="{col}" stroke-width="5"/><path d="M{x-22} {y0+8}H{x+22}" stroke="{col}" stroke-width="4"/>'
                  + "".join(f'<rect x="{x+dx-1.5}" y="{y0+2}" width="3" height="6" fill="#9fb8c4"/>' for dx in (-18, 0, 18)) for x in xs)
    for dx in (-18, 0, 18):
        for a, b in zip(xs, xs[1:]):
            out += f'<path d="M{a+dx} {y0+3}Q{(a+b)/2+dx} {y0+3+sag} {b+dx} {y0+3}" stroke="#2f3236" stroke-width="1.2" fill="none"/>'
    return out


def c11_quarter(pid, night=False, photo=True, detector=False, streamer=False, counter=False, duffel=False):
    """Close on one crew quarter inside HEARTH: the padded back wall, a bunk with pillow and sleeping bag, a reading light,
    a vent grille, a handrail, the privacy curtain pulled open on the right. photo: a small snapshot taped by the pillow
    (a dock and water, people too small to have faces). detector: the station's puck smoke detector over the pillow."""
    wall, pad, bag = ("#e7e2d6", "#d8d2c3", "#5f7f9e") if not night else ("#4b505c", "#434855", "#3d4f63")
    out = (f'<rect width="{W}" height="{H}" fill="{"#c9c3b5" if not night else "#2e323b"}"/>'
           f'<path d="M60 0H580L560 20V170L580 220H60L80 170V20Z" fill="{wall}"/>'
           + "".join(f'<rect x="{96+i*118}" y="30" width="108" height="86" rx="8" fill="{pad}"/>' for i in range(4))
           + f'<rect x="80" y="134" width="480" height="18" rx="4" fill="{"#9aa3ab" if not night else "#3a3f48"}"/>'
           f'<rect x="84" y="118" width="472" height="20" rx="8" fill="{"#f0ede4" if not night else "#596070"}"/>'
           f'<path d="M150 120Q300 104 450 112Q520 116 556 124V138H150Z" fill="{bag}"/><path d="M150 122V138" stroke="#00000033" stroke-width="2"/>'
           f'<path d="M200 116Q330 102 450 110" stroke="#00000022" stroke-width="2" fill="none"/>'
           f'<rect x="90" y="100" width="62" height="26" rx="11" fill="{"#fbfaf6" if not night else "#6b7282"}"/>'
           f'<rect x="440" y="40" width="70" height="18" rx="3" fill="#9aa4ad"/>' + "".join(f'<path d="M{446+k*8} 43v12" stroke="#6b737b" stroke-width="2"/>' for k in range(8))
           + f'<path d="M110 22H530" stroke="{ALU3}" stroke-width="5" stroke-linecap="round"/>'
           f'<rect x="250" y="30" width="30" height="12" rx="3" fill="#8a949c"/><ellipse class="glow" cx="265" cy="44" rx="12" ry="3" fill="{"#fff4d0" if not night else "#8fa7c9"}"/>'
           f'<path d="M560 0Q600 60 586 220H640V0Z" fill="{"#8a87a6" if not night else "#4f5868"}"/><g stroke="#000" stroke-width="1.2" opacity=".12"><path d="M584 10Q610 80 600 220M604 6Q624 80 618 220"/></g>'
           f'<path d="M60 0V220M580 0L560 20M580 220L560 170" stroke="#000" stroke-width="1" opacity=".08"/>')
    if photo:
        out += (f'<g transform="rotate(-4 176 74)"><rect x="160" y="62" width="34" height="26" fill="#fbfaf6"/><rect x="163" y="65" width="28" height="18" fill="#8fbcd8"/>'
                f'<rect x="163" y="77" width="28" height="6" fill="#7a5a3c"/><path d="M174 76v-5M180 76v-5" stroke="#3a3f46" stroke-width="2"/>'
                f'<rect x="168" y="59" width="18" height="6" fill="#f3efd8" opacity=".85"/></g>')
    if detector:
        out += f'<circle cx="122" cy="72" r="11" fill="#f3f1ec" stroke="#9aa4ad" stroke-width="2"/><circle cx="122" cy="72" r="5" fill="none" stroke="#c9ccd1" stroke-width="1.5"/><circle class="blink" cx="128" cy="68" r="1.8" fill="{GRN}"/>'
    if counter:
        out += f'<rect x="104" y="58" width="38" height="24" rx="3" fill="#3a3f46"/><rect x="108" y="62" width="30" height="11" fill="#1c2a22"/><path d="M110 70l6 0l4 -1l4 0l4 -1l6 0" stroke="#7fe0a0" stroke-width="1.2" fill="none"/><circle class="blink" cx="136" cy="78" r="1.6" fill="{GRN}"/>'
    if duffel:
        out += f'<path d="M380 124Q380 104 420 104H486Q514 104 514 124Z" fill="#4c5a3e"/><path d="M400 106Q440 92 480 106" stroke="#3a4630" stroke-width="3" fill="none"/>'
    if streamer:
        out += (f'<g class="sway" style="--o:212px 22px"><path d="M212 22v6" stroke="#6b6f75" stroke-width="1.5"/><rect x="204" y="28" width="16" height="92" fill="{RED}"/>'
                f'<text x="215" y="116" transform="rotate(-90 215 116)" {FONT} font-size="6.2" fill="#fff">REMOVE BEFORE FLIGHT</text></g>')
    return out


A = {}

# ---------------------------------------------------------------- Chapter 1
# Chapter 1 (redrawn 2026-12-13 for the commissioning frame). Flight day 1: the present is HEARTH at night, berthed to the old station
# (the house), with the Keel and Halo's capsule at its aft end. The flashbacks are almost three years back on the ground: Front Range
# Orbital in January (snow on the peaks), Nadia's kitchen table, and the diner on Arapahoe Road.
# Keys: f1-lesson (diner, flashback), f1s1, f1s2, f1s3 (aboard), f1s4, f1s5 (ground), f1s6, f1s7 (aboard), f1s8, f1s10 (ground),
# f1s11 (aboard), f1s12 (ground), f1-end (aboard). Aboard pictures are the everyday look of the module at night: dim cabin, a dim red
# caution light, flashlight beams, a thin haze at most. No fire is ever drawn.
# Skipped: f1s9 (Jun's two name stakeholder list is the same laptop screen f1s8 already shows, HEARTH, Halo and FRO in his model;
# a second picture of it adds nothing).

def c1_wall(key, red=False, base="#2e323b", pad="#3e4350"):
    """HEARTH's inside wall at night, seen flat on: padded panels with rounded corners and corner fasteners, a handrail along the top,
    velcro squares. red=True adds the dim caution light glowing from the top right corner."""
    out = f'<rect width="{W}" height="{H}" fill="{base}"/>'
    out += "".join(f'<rect x="{8+i*158}" y="{30+j*96}" width="150" height="88" rx="9" fill="{pad}"/>'
                   + "".join(f'<circle cx="{8+i*158+dx}" cy="{30+j*96+dy}" r="1.8" fill="#596070"/>' for dx, dy in ((8, 8), (142, 8), (8, 80), (142, 80)))
                   for i in range(4) for j in range(2))
    out += f'<path d="M0 16H640" stroke="#5d6573" stroke-width="7" stroke-linecap="round"/>' + "".join(f'<rect x="{x}" y="10" width="6" height="12" rx="2" fill="#4a515e"/>' for x in (60, 220, 380, 540))
    out += "".join(f'<rect x="{x}" y="{y}" width="12" height="9" rx="1.5" fill="#55504a" opacity=".7"/>' for x, y in ((140, 60), (300, 150), (470, 58), (600, 160)))
    if red:
        out += (f'<defs><radialGradient id="{key}-rd" cx="1" cy="0" r="1"><stop offset="0" stop-color="#d8433a" stop-opacity=".42"/><stop offset=".6" stop-color="#d8433a" stop-opacity=".1"/>'
                f'<stop offset="1" stop-color="#d8433a" stop-opacity="0"/></radialGradient></defs><rect class="glow" width="{W}" height="{H}" fill="url(#{key}-rd)"/>'
                f'<rect x="604" y="2" width="30" height="12" rx="3" fill="#3a3f48"/><rect class="blink" x="608" y="5" width="22" height="6" rx="2" fill="#e0574c"/>')
    return out


def c1_beam(x0, y0, x1, y1, w=60, op=".16", pool=True):
    """A flashlight beam from (x0, y0) toward (x1, y1), widening to w, ending in a soft pool unless pool=False."""
    dx, dy = x1 - x0, y1 - y0
    n = math.hypot(dx, dy) or 1
    px, py = -dy / n * w / 2, dx / n * w / 2
    out = f'<path d="M{x0} {y0}L{x1+px:.1f} {y1+py:.1f}L{x1-px:.1f} {y1-py:.1f}Z" fill="#fff4d0" opacity="{op}"/>'
    if pool:
        out += f'<ellipse cx="{x1}" cy="{y1}" rx="{w*.55:.1f}" ry="{w*.42:.1f}" fill="#fff4d0" opacity="{float(op)*1.3:.2f}"/>'
    return out


def c1_haze(x, y, n=4, op=".16"):
    """A thin gray haze that hangs where it is born: free fall smoke doesn't rise. It drifts a little sideways."""
    return f'<g class="drift2" opacity="{op}">' + "".join(f'<ellipse cx="{x+i*26}" cy="{y+(i%2)*8}" rx="{40-i*4}" ry="{9-i}" fill="#c9ccd1"/>' for i in range(n)) + '</g>'


def c1_hand(x, y, rot=0, s=1.0, sleeve="#3f5f7f", skin=SKIN[1]):
    """A hand and cuff reaching in from off the picture, fingers together. Never a face."""
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><rect x="-70" y="-13" width="56" height="26" rx="6" fill="{sleeve}"/>'
            f'<rect x="-18" y="-14" width="8" height="28" rx="3" fill="#2f3a46"/>'
            f'<path d="M-12 -11Q6 -14 22 -9Q30 -6 30 -1Q30 4 22 4L8 5Q10 12 2 13Q-8 13 -12 9Z" fill="{skin}"/>'
            f'<path d="M8 -4H24M6 1H22" stroke="#00000022" stroke-width="1.2"/></g>')


# Lesson: the diner on Arapahoe Road, the afternoon of the kickoff almost three years back. Two slices of pie on the formica, two
# coffees, a paper napkin with Colleen's quick V drawn in pen, and out the window the traffic on Arapahoe Road with the snowy Range
# behind. Unchanged from the first drawing: the flashback is the same afternoon. The coffee steams.
v_napkin = (f'<g transform="rotate(-5 330 186)"><rect x="290" y="166" width="84" height="44" fill="#fbfaf6"/>'
            f'<path class="draw" d="M298 172L318 202L332 202L352 172" stroke="{NAVY}" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
            f'<path d="M318 202H332" stroke="{NAVY}" stroke-width="2"/><g stroke="#9aa4ad" stroke-width="1.6"><path d="M300 180h10M343 180h10M306 190h10M337 190h10"/></g></g>')
A["f1-lesson"] = svg("f1-lesson", diner_booth("f1-lesson") + f'''
<g class="roll"><rect x="420" y="98" width="46" height="14" rx="4" fill="#8a3a32"/><rect x="430" y="92" width="26" height="9" rx="3" fill="#6f2e28"/><circle cx="430" cy="113" r="3.5" fill="#222"/><circle cx="458" cy="113" r="3.5" fill="#222"/>
<rect x="560" y="99" width="40" height="13" rx="4" fill="#d6dade"/><circle cx="568" cy="113" r="3.2" fill="#222"/><circle cx="592" cy="113" r="3.2" fill="#222"/></g>
{pie_plate(170, 190, 1.1)}{pie_plate(480, 188, 1.1, True)}{v_napkin}
<g transform="translate(240 196)"><ellipse cx="0" cy="0" rx="22" ry="6" fill="#f6f4ee" stroke="#d9d4c8"/><path d="M-12 -2L-14 -24H14L12 -2Z" fill="#f6f4ee" stroke="#d9d4c8"/><ellipse cx="0" cy="-23" rx="13" ry="3" fill="#5a3a24"/><path d="M14 -18q8 1 7 7t-8 4" stroke="#d9d4c8" stroke-width="3" fill="none"/></g>{steam(236, 166)}
<g transform="translate(420 200)"><ellipse cx="0" cy="0" rx="22" ry="6" fill="#f6f4ee" stroke="#d9d4c8"/><path d="M-12 -2L-14 -24H14L12 -2Z" fill="#f6f4ee" stroke="#d9d4c8"/><ellipse cx="0" cy="-23" rx="13" ry="3" fill="#5a3a24"/></g>{steam(416, 170)}
<rect x="560" y="150" width="20" height="30" rx="3" fill="#e8e6e0"/><rect x="560" y="146" width="20" height="6" fill="#9aa4ad"/><rect x="586" y="156" width="14" height="24" rx="3" fill="#b8423b"/>''', sky("f1-lesson"))

# s1 What's burning: 0300 in quarter four. Nadia's curtain pulled half open on the left with the bunk's detector showing red, the
# hygiene station's wall panel beside it with its louvers, fasteners and placard, a thin gray haze hanging at the louvers, a panel
# driver floating on its tether, a flashlight beam across the panel. The dim caution light glows from the corner. No flame.
louvers = "".join(f'<rect x="402" y="{58+k*9}" width="70" height="5" rx="2" fill="#2b2f36"/>' for k in range(6))
A["f1s1"] = svg("f1s1", c1_wall("f1s1", red=True)
                + f'<path d="M0 0H150Q170 60 156 220H0Z" fill="#5a5873"/><g stroke="#000" stroke-width="1.2" opacity=".18"><path d="M40 0Q50 100 40 220M84 0Q98 100 88 220M124 0Q140 100 128 220"/></g>'
                + f'<path d="M150 0Q170 60 156 220H196V0Z" fill="#23262d"/><circle cx="176" cy="40" r="9" fill="#e9e6df" stroke="#8a929a" stroke-width="2"/><circle class="blink" cx="176" cy="40" r="3" fill="#e0574c"/>'
                + f'<rect x="222" y="30" width="276" height="170" rx="10" fill="#565d69"/><rect x="230" y="38" width="260" height="154" rx="8" fill="#646b78"/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="3.2" fill="#3a3f48"/><path d="M{x-2} {y}h4" stroke="#8a929a" stroke-width="1"/>' for x in (240, 360, 480) for y in (48, 182))
                + f'<rect x="394" y="50" width="86" height="64" rx="4" fill="#3a3f48"/>{louvers}'
                + f'<rect x="248" y="56" width="120" height="22" rx="3" fill="#e9e6df"/><text x="308" y="71" text-anchor="middle" {FONT} font-size="10.5" fill="#2b2f36">HYGIENE STATION</text>'
                + f'<rect x="248" y="84" width="58" height="12" rx="2" fill="#e2a531"/><text x="277" y="93" text-anchor="middle" {FONT} font-size="7.5" fill="#2b2f36">FAN  H-1</text>'
                + c1_haze(420, 112, 5, ".22")
                + f'<g transform="translate(300 150) rotate(-28)"><rect x="-34" y="-7" width="46" height="14" rx="5" fill="#d4a02e"/><rect x="12" y="-4" width="34" height="8" rx="2" fill="#9aa3ab"/><rect x="46" y="-2" width="10" height="4" fill="#c9ccd1"/></g>'
                + f'<path d="M270 166Q240 190 262 204Q282 214 300 200" stroke="#c9ccd1" stroke-width="1.6" fill="none" stroke-dasharray="4 3"/>'
                + f'<g transform="translate(588 120) rotate(14)"><rect x="-13" y="-44" width="26" height="78" rx="11" fill="#b8423b"/><rect x="-9" y="-56" width="18" height="14" rx="3" fill="#2b2f36"/><rect x="-10" y="-14" width="20" height="16" fill="#e9e6df"/></g>'
                + c1_hand(548, 150, rot=-30, s=.8, sleeve="#4f6b4a", skin=SKIN[2])
                + c1_beam(600, 6, 360, 120, 120, ".13"))

# s2 Which book: three copies of the fire response at step three. Tess's tablet in her hand on the left with revision G open, the
# comm panel in the middle with the house's loop lit (Abe reading his own copy over there), and the laminated cue card velcroed
# by the aft hatch on the right, its steps in a different order. A flashlight picks out the card.
def c1_steps(x, y, rows, size=9.5, gap=15, ink="#2b2f36", hl=None):
    out = ""
    for i, t in enumerate(rows):
        if hl is not None and i == hl:
            out += f'<rect x="{x-4}" y="{y+i*gap-size}" width="{len(t)*size*.62+8:.0f}" height="{size+4}" fill="#f4e66b" opacity=".85"/>'
        out += f'<text x="{x}" y="{y+i*gap}" {FONT} font-size="{size}" fill="{ink}">{t}</text>'
    return out
A["f1s2"] = svg("f1s2", c1_wall("f1s2", red=True)
                + module_end(548, 112, R=96, hatch=True)
                + f'<g transform="rotate(3 400 110)"><rect x="330" y="30" width="138" height="160" rx="6" fill="#f6f4ee" stroke="#c9ccd1" stroke-width="3"/>'
                + f'<rect x="330" y="30" width="138" height="26" rx="6" fill="{RED}"/><rect x="330" y="46" width="138" height="10" fill="{RED}"/><text x="399" y="49" text-anchor="middle" {FONT} font-size="14" fill="#fff">FIRE</text>'
                + c1_steps(342, 78, ("1  ALARM", "2  MASKS ON", "3  POWER OFF", "4  FANS OFF", "5  FIND IT"), 11, 21, hl=2)
                + f'<rect x="388" y="24" width="22" height="10" fill="#55504a" opacity=".9"/></g>'
                + f'<rect x="196" y="60" width="96" height="100" rx="8" fill="#4a515e"/><rect x="204" y="68" width="80" height="22" rx="3" fill="#1c2a22"/><text x="244" y="84" text-anchor="middle" {MONO} font-size="11" fill="#7fe0a0">HOUSE</text>'
                + "".join(f'<circle cx="{216+(i%6)*11}" cy="{104+(i//6)*9}" r="2.4" fill="#2b2f36"/>' for i in range(18))
                + f'<rect x="210" y="136" width="68" height="16" rx="4" fill="#2b2f36"/><text x="244" y="148" text-anchor="middle" {FONT} font-size="8" fill="#c9ccd1">PUSH TO TALK</text><circle class="blink" cx="274" cy="78" r="3" fill="{GRN}"/>'
                + f'<g transform="rotate(-7 96 112)"><rect x="18" y="36" width="160" height="124" rx="10" fill="#1e2126"/><rect x="26" y="44" width="144" height="108" rx="3" fill="#eef2f6"/>'
                + f'<rect x="26" y="44" width="144" height="18" fill="{NAVY}"/><text x="32" y="57" {FONT} font-size="9.5" fill="#fff">FIRE RESPONSE  REV G</text>'
                + c1_steps(34, 80, ("1  ALARM", "2  MASKS", "3  VENT OFF, THEN", "    POWER OFF"), 10, 16, hl=2) + '</g>'
                + c1_hand(44, 176, rot=-34, s=.9, sleeve="#334e6e", skin=SKIN[2])
                + c1_beam(20, 0, 400, 110, 150, ".12"))

# s3 Fans off: the cabin air panel by the galley, two guarded fan switches, a scrubber knob and its green lights, Eli's hand resting
# by the FAN A switch and not moving it. At the right a vent grille with the haze lying flat in front of it, because nothing rises up
# here. The dim caution light from the corner.
def c1_toggle(x, y, label, up=True):
    return (f'<rect x="{x-20}" y="{y-28}" width="40" height="56" rx="5" fill="none" stroke="#e2a531" stroke-width="3"/>'
            f'<circle cx="{x}" cy="{y}" r="8" fill="#9aa3ab"/><rect x="{x-3}" y="{y-24 if up else y}" width="6" height="24" rx="3" fill="#e9e6df"/>'
            f'<text x="{x}" y="{y+44}" text-anchor="middle" {FONT} font-size="11" fill="#e9e6df">{label}</text>'
            f'<text x="{x+26}" y="{y-16}" {FONT} font-size="8" fill="#9aa3ab">ON</text><text x="{x+26}" y="{y+22}" {FONT} font-size="8" fill="#9aa3ab">OFF</text>')
A["f1s3"] = svg("f1s3", c1_wall("f1s3", red=True)
                + f'<rect x="150" y="34" width="300" height="160" rx="10" fill="#4a515e"/><rect x="158" y="42" width="284" height="144" rx="8" fill="#555c69"/>'
                + f'<rect x="170" y="50" width="130" height="18" rx="3" fill="#e9e6df"/><text x="235" y="63" text-anchor="middle" {FONT} font-size="10" fill="#2b2f36">CABIN AIR</text>'
                + c1_toggle(206, 118, "FAN A") + c1_toggle(290, 118, "FAN B")
                + f'<circle cx="388" cy="112" r="22" fill="#3a3f48"/><circle cx="388" cy="112" r="15" fill="#9aa3ab"/><path d="M388 112L388 98" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>'
                + f'<text x="388" y="158" text-anchor="middle" {FONT} font-size="11" fill="#e9e6df">SCRUB</text>'
                + "".join(f'<circle class="glow" style="animation-delay:-{k*.7:.1f}s" cx="{372+k*16}" cy="70" r="3.4" fill="{GRN}"/>' for k in range(3))
                + c1_hand(226, 196, rot=-50, s=.85, sleeve="#7a4a3a", skin=SKIN[0])
                + f'<rect x="492" y="44" width="118" height="78" rx="8" fill="#3a3f48"/>' + "".join(f'<rect x="502" y="{54+k*10}" width="98" height="5" rx="2" fill="#23262d"/>' for k in range(6))
                + c1_haze(470, 140, 6, ".2") + c1_haze(500, 162, 4, ".14")
                + f'<g transform="translate(44 120) rotate(-8)"><rect x="-26" y="-9" width="52" height="18" rx="6" fill="#2b2f36"/><rect x="26" y="-11" width="10" height="22" rx="3" fill="#5b636b"/></g>'
                + f'<path d="M14 108H74M14 132H74" stroke="#3f5f7f" stroke-width="4"/>' + c1_beam(80, 116, 300, 70, 80, ".1"))

# s6 Not my module: HEARTH's forward hatch, open, from HEARTH's side. Through the short vestibule, the house: older, cream, busier,
# warmly lit, cable bundles and bungeed bags and a laptop on its arm. Beside the hatch on HEARTH's side, the manual vent valve under
# its guard and its placard. The flashlight on HEARTH's side; the house's light spills through the hatchway.
A["f1s6"] = svg("f1s6", c1_wall("f1s6", red=False)
                + f'<rect x="196" y="18" width="248" height="190" rx="40" fill="{ALU3}"/><rect x="206" y="28" width="228" height="170" rx="34" fill="{ALU2}"/>'
                + "".join(f'<circle cx="{320+104*math.cos(math.radians(a)):.1f}" cy="{113+90*math.sin(math.radians(a)):.1f}" r="2.2" fill="#5b636b"/>' for a in range(0, 360, 20))
                + f'<rect x="230" y="48" width="180" height="132" rx="24" fill="#9aa1a8"/>'
                + f'<defs><clipPath id="f1s6-c"><rect x="238" y="56" width="164" height="116" rx="20"/></clipPath></defs><g clip-path="url(#f1s6-c)">'
                + f'<rect x="238" y="56" width="164" height="116" fill="#d9cfb6"/><path d="M238 56L280 86H360L402 56ZM238 172L280 142H360L402 172Z" fill="#c8bd9f"/>'
                + f'<path d="M280 86H360V142H280Z" fill="#e6dcc0"/><rect class="glow" x="294" y="88" width="52" height="5" rx="2" fill="#fff1c2"/>'
                + f'<path d="M244 64Q262 100 246 160M252 60Q276 104 254 168" stroke="#5a5d62" stroke-width="3" fill="none"/><path d="M388 70Q372 110 392 160" stroke="#8a5a3a" stroke-width="3" fill="none"/>'
                + f'<rect x="300" y="104" width="34" height="22" rx="2" fill="#2b2f36"/><rect x="303" y="107" width="28" height="15" fill="#7fa7c9"/><path d="M317 126V140" stroke="#5a5d62" stroke-width="3"/>'
                + f'<rect x="352" y="100" width="22" height="30" rx="6" fill="#4f6b4a"/><path d="M350 112H376" stroke="#e2a531" stroke-width="2"/>'
                + f'<rect x="262" y="112" width="20" height="26" rx="5" fill="#7a4a3a"/><path d="M260 122H284" stroke="#e2a531" stroke-width="2"/></g>'
                + f'<path d="M238 56L230 48M402 56L410 48M238 172L230 180M402 172L410 180" stroke="#7a828a" stroke-width="3"/>'
                + f'<path d="M252 172L280 142H360L392 172Z" fill="#fff1c2" opacity=".08"/>'
                + f'<rect x="470" y="40" width="130" height="150" rx="8" fill="#3a3f48"/><rect x="478" y="48" width="114" height="22" rx="3" fill="#e9e6df"/><text x="535" y="63" text-anchor="middle" {FONT} font-size="10" fill="#2b2f36">VENT VALVE</text>'
                + f'<circle cx="535" cy="118" r="30" fill="#4a515e"/><circle cx="535" cy="118" r="20" fill="#9aa3ab"/><path d="M515 118H555" stroke="#2b2f36" stroke-width="7" stroke-linecap="round"/>'
                + f'<rect x="497" y="80" width="76" height="76" rx="10" fill="none" stroke="#e2a531" stroke-width="4" stroke-dasharray="10 6"/>'
                + f'<text x="535" y="176" text-anchor="middle" {FONT} font-size="9.5" fill="#e2a531">GUARD ON</text>'
                + f'<rect x="40" y="56" width="120" height="40" rx="4" fill="#e9e6df"/><text x="100" y="73" text-anchor="middle" {FONT} font-size="10" fill="#2b2f36">FWD HATCH</text><text x="100" y="88" text-anchor="middle" {FONT} font-size="9" fill="#5b636b">TO HOUSE</text>'
                + f'<g transform="translate(96 152) rotate(-10)"><rect x="-26" y="-18" width="52" height="40" rx="6" fill="#e2a531"/><rect x="-18" y="-12" width="36" height="18" rx="2" fill="#1c2a22"/><text x="0" y="1" text-anchor="middle" {MONO} font-size="11" fill="#7fe0a0">80</text><text x="0" y="16" text-anchor="middle" {FONT} font-size="6.5" fill="#2b2f36">CO PPM</text></g>')

# s7 Where we breathe: down HEARTH's aisle at night, looking aft. Numbered tags where a reading could be taken: at the hygiene panel
# where the smoke was born, at the pillow in quarter four, at the galley table, and in the aisle. The handheld analyzer in the near
# corner with its number. The first tag has its reading; the others are still question marks.
def c1_tag(x, y, n, txt, col="#e2a531"):
    w = 18 + len(txt) * 7.4
    return (f'<path d="M{x} {y}V{y-18}" stroke="{col}" stroke-width="2"/><rect x="{x}" y="{y-34}" width="{w:.0f}" height="18" rx="3" fill="{col}"/>'
            f'<circle cx="{x+9}" cy="{y-25}" r="6" fill="#2b2f36"/><text x="{x+9}" y="{y-21.5}" text-anchor="middle" {FONT} font-size="9" fill="{col}">{n}</text>'
            f'<text x="{x+18}" y="{y-21}" {FONT} font-size="11" fill="#2b2f36">{txt}</text>')
A["f1s7"] = svg("f1s7", aisle("f1s7", night=True, detector=False)
                + c1_haze(380, 104, 3, ".12")
                + c1_tag(404, 100, 1, "PANEL 80") + c1_tag(520, 118, 2, "PILLOW ?") + c1_tag(282, 124, 3, "GALLEY ?") + c1_tag(196, 196, 4, "AISLE ?")
                + f'<g transform="translate(70 150) rotate(-12)"><rect x="-38" y="-46" width="76" height="98" rx="10" fill="#e2a531"/><rect x="-28" y="-36" width="56" height="34" rx="3" fill="#1c2a22"/>'
                + f'<text x="0" y="-12" text-anchor="middle" {MONO} font-size="18" fill="#7fe0a0">80</text><text x="0" y="12" text-anchor="middle" {FONT} font-size="9" fill="#2b2f36">CO PPM</text>'
                + f'<circle cx="-12" cy="32" r="7" fill="#2b2f36"/><circle cx="12" cy="32" r="7" fill="#2b2f36"/><circle class="blink" cx="24" cy="-42" r="2.4" fill="{GRN}"/></g>'
                + c1_beam(130, 140, 404, 84, 70, ".1"))

# s4 Skip to PDR (flashback): FRO's conference room, Nadia's first Monday. Amara's program schedule on the screen, a bar from contract
# award straight to a PDR diamond in month four with nothing in front of it, the conference table and a speakerphone below.
sched = (f'<rect width="300" height="120" fill="#fbfcfd"/><rect width="300" height="14" fill="{NAVY}"/><text x="6" y="10" {FONT} font-size="8" fill="#fff">HEARTH PROGRAM SCHEDULE</text>'
         + "".join(f'<text x="{70+i*38}" y="26" {FONT} font-size="6.5" fill="#5b636b">M{i+1}</text><path d="M{66+i*38} 30V116" stroke="#e1e5e8"/>' for i in range(6))
         + f'<g {FONT} font-size="6.5" fill="#3a3f46"><text x="6" y="44">Award</text><text x="6" y="62">Design</text><text x="6" y="80">PDR</text><text x="6" y="98">Build</text></g>'
         f'<path d="M70 40l5 5l-5 5l-5-5z" fill="{NAVY}"/><rect x="70" y="56" width="110" height="8" rx="2" fill="{TEAL}"/>'
         f'<path d="M186 70l6 6l-6 6l-6-6z" fill="{RED}"/><rect x="190" y="92" width="100" height="8" rx="2" fill="#9fb4c4"/>')
A["f1s4"] = svg("f1s4", office_wall("#dcd8cf") + f'<rect x="150" y="16" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(170 26)">{sched}</g>'
                + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                + f'<path d="M294 192L310 182H332L346 192Z" fill="#2b2f36"/><circle cx="320" cy="186" r="3" fill="{GRN}" class="blink"/>'
                + laptop(500, 196, .7, screen_doc("Contract", 4, 100, 64, NAVY)) + paper(120, 176, 60, 36, rot=-8, lines=3) + mug(440, 200, "#c0473b", .9, False))

# s5 The cargo playbook (flashback): that Wednesday night at Nadia's kitchen table. FRO's three inch Product Development Process
# binder open flat, colored tabs down its edge, her pen and a lamp, and a sticky note where a crew safety step should be. Snowy
# January dark out the window, a plain fridge behind (Rosie's rocket doesn't exist yet: she drew it years later).
A["f1s5"] = svg("f1s5", f'<rect width="{W}" height="{H}" fill="#3a3e4a"/><rect x="0" y="0" width="{W}" height="140" fill="#4a4e5c"/>'
                + window_view("f1s5", 40, 20, 140, 90, top="#1d2a44", low="#3b4766", snow=True, ground="#2c3240", frame="#5b5f6c")
                + f'<rect x="520" y="10" width="90" height="140" rx="6" fill="#d9dde0"/><path d="M520 60H610" stroke="#b9bec4" stroke-width="2"/><rect x="530" y="66" width="4" height="22" fill="#9aa4ad"/>'
                + f'<rect x="548" y="84" width="30" height="38" fill="#fbfaf6" transform="rotate(-4 563 103)"/><circle cx="563" cy="84" r="4" fill="{RED}"/>'
                + "".join(f'<path d="M{552} {94+k*7}h{20-(k%2)*6}" stroke="#9aa4ad" stroke-width="1.6" transform="rotate(-4 563 103)"/>' for k in range(4))
                + f'<path d="M0 150H640V220H0Z" fill="{WOOD}"/><path d="M0 150H640" stroke="{WOOD2}" stroke-width="3"/>'
                + f'<path d="M260 30L232 92H292Z" fill="#c9a04a"/><path d="M262 30V0" stroke="#2a2d33" stroke-width="2"/><path d="M180 220L232 92H292L380 220Z" fill="#fff4d0" opacity=".14"/>'
                + f'<path d="M200 166L318 156L320 210L196 214Z" fill="#fbfaf6"/><path d="M318 156L440 162L444 212L320 210Z" fill="#f6f4ee"/><path d="M318 156L320 210" stroke="#2d4f7a" stroke-width="7"/>'
                + "".join(f'<path d="M{214+(i%2)*124} {172+(i//2)*8}h{70+(i*13)%30}" stroke="#9aa4ad" stroke-width="2"/>' for i in range(10))
                + "".join(f'<rect x="444" y="{162+i*9}" width="10" height="7" fill="{c}"/>' for i, c in enumerate(("#c0473b", "#e0b25c", "#5fa37a", "#3f7fc8", "#8a5bb5")))
                + sticky(360, 176, ("crew safety", "review??"), rot=6, size=7, w=60, h=30)
                + f'<path d="M140 196L196 186" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>' + mug(110, 196, "#8a5bb5"))

# s8 Jun's model (flashback): Jun's desk that first week. A laptop open on the modeling tool with the stakeholder block diagram he
# built on his own time (HEARTH, Halo, FRO), a sticky note from Amara's drafter list with his name on it, and a second monitor with
# Wes's drawing package waiting. Snow out the window.
jun_model = model_blocks([(38, 6, 26, 12, "HEARTH"), (6, 36, 26, 12, "Halo"), (68, 36, 26, 12, "FRO")], [(0, 1), (0, 2)])
A["f1s8"] = svg("f1s8", office_wall("#dfe3e2") + window_view("f1s8", 40, 24, 150, 90, ground="#eef1f3")
                + monitor(380, 30, 150, 100, f'<rect width="142" height="92" fill="#eef2f6"/><rect x="10" y="10" width="122" height="72" fill="#fff" stroke="#9aa4ad"/>' + "".join(f'<path d="M{20+k*20} 20V72" stroke="#cfd5da"/>' for k in range(6)) + f'<text x="14" y="88" {FONT} font-size="5" fill="#5b636b">DRAWING PKG - LAYOUT REV A</text>')
                + table(0, 166, 640, legs=False) + laptop(270, 168, 1.0, jun_model)
                + sticky(400, 140, ("Drafter:", "JUN"), rot=-6, size=8, w=54, h=36) + mug(580, 166, "#3f7fc8")
                + f'<rect x="100" y="150" width="70" height="16" fill="#ece8de"/><rect x="104" y="146" width="62" height="5" fill="#d9d2c4"/>')

# s10 Ninety cubic meters (flashback): the statement of work on Nadia's desk that first Thursday, one line highlighted in yellow, a
# calculator showing 90, and a printed cross section of the shell with the inside shaded and the racks drawn in, a red question mark.
sow = (f'<g transform="rotate(-3 220 120)"><rect x="110" y="20" width="220" height="190" fill="#fbfaf6" stroke="#d9d4c8"/><text x="124" y="40" {FONT} font-size="9" fill="{NAVY}">STATEMENT OF WORK</text>'
       + "".join(f'<path d="M124 {56+i*12}h{150+(i*29)%50}" stroke="#b9c0c6" stroke-width="3" stroke-linecap="round"/>' for i in range(5))
       + f'<rect x="120" y="114" width="200" height="14" fill="#f4e66b" opacity=".85"/><text x="124" y="124" {FONT} font-size="8" fill="#2b2b2b">3.2.1 Habitable volume shall be at least 90 m³.</text>'
       + "".join(f'<path d="M124 {144+i*12}h{140+(i*41)%60}" stroke="#b9c0c6" stroke-width="3" stroke-linecap="round"/>' for i in range(5)) + '</g>')
xsec = (f'<rect x="390" y="30" width="170" height="130" fill="#fbfaf6" stroke="#d9d4c8"/><circle cx="475" cy="95" r="52" fill="#e6eef4" stroke="{NAVY}" stroke-width="3"/>'
        f'<rect x="433" y="60" width="18" height="70" fill="#b9c0c6"/><rect x="499" y="60" width="18" height="70" fill="#b9c0c6"/><rect x="451" y="52" width="48" height="12" fill="#b9c0c6"/><rect x="451" y="128" width="48" height="10" fill="#b9c0c6"/>'
        f'<text x="475" y="98" text-anchor="middle" {HAND} font-size="10" fill="{RED}">?</text><text x="400" y="46" {FONT} font-size="7" fill="#5b636b">SECTION A-A</text>')
A["f1s10"] = svg("f1s10", f'<rect width="{W}" height="{H}" fill="#b9a383"/>' + "".join(f'<path d="M0 {y}H640" stroke="#a8916f" stroke-width="1.5"/>' for y in range(14, 220, 22))
                 + sow + paper(380, 24, 190, 142, rot=2, lines=0, inner=xsec)
                 + f'<g transform="rotate(8 600 170)"><rect x="575" y="120" width="56" height="84" rx="5" fill="#3a3f46"/><rect x="581" y="128" width="44" height="16" fill="#b7c7a2"/><text x="621" y="141" text-anchor="end" {MONO} font-size="12" fill="#2b3a2b">90</text>'
                 + "".join(f'<rect x="{583+(i%4)*11}" y="{150+(i//4)*12}" width="8" height="8" rx="1.5" fill="#6b737b"/>' for i in range(16)) + '</g>'
                 + f'<path d="M40 190L110 150" stroke="#e8c84a" stroke-width="7" stroke-linecap="round"/><path d="M106 152L114 147" stroke="#555" stroke-width="7"/>')

# s11 What's the plan: 0400 at HEARTH's galley table, lit by one flashlight strapped to a rail. Tess's event log on its clipboard with
# the night's times, Nadia's tablet open on her commissioning plan, fourteen days on one page with day five boxed (the far quarter smoke
# test, at the pillow), a drink pouch velcroed to the table and a pencil on its tether. Quiet: the fire is out.
days = "".join(f'<rect x="{16+(i%7)*30}" y="{36+(i//7)*44}" width="26" height="38" rx="3" fill="{"#fde9b0" if i == 4 else "#fff"}" stroke="{"#c0473b" if i == 4 else "#cfd5da"}" stroke-width="{2.4 if i == 4 else 1}"/>'
               f'<text x="{29+(i%7)*30}" y="{50+(i//7)*44}" text-anchor="middle" {FONT} font-size="9" fill="{NAVY}">{i+1}</text>'
               + "".join(f'<rect x="{20+(i%7)*30}" y="{56+(i//7)*44+k*6}" width="{18-(i+k)%3*3}" height="2.5" fill="#b9c0c6"/>' for k in range(2)) for i in range(14))
plan = (f'<rect width="232" height="138" fill="#f6f8fa"/><rect width="232" height="22" fill="{NAVY}"/><text x="8" y="15" {FONT} font-size="10.5" fill="#fff">COMMISSIONING PLAN · 14 DAYS</text>{days}'
        f'<text x="16" y="130" {FONT} font-size="10" fill="#c0473b">DAY 5  FAR QUARTER SMOKE TEST</text>')
A["f1s11"] = svg("f1s11", c1_wall("f1s11", red=False)
                 + f'<path d="M0 168H640V220H0Z" fill="#5d6573"/><path d="M0 168H640" stroke="#7a828f" stroke-width="4"/>' + "".join(f'<rect x="{x}" y="180" width="22" height="14" rx="2" fill="#55504a" opacity=".8"/>' for x in (60, 410, 600))
                 + c1_beam(330, 0, 330, 172, 300, ".08", pool=False) + f'<ellipse cx="330" cy="176" rx="200" ry="12" fill="#fff4d0" opacity=".12"/>'
                 + f'<rect x="300" y="2" width="44" height="16" rx="5" fill="#2b2f36"/><rect x="290" y="6" width="64" height="5" rx="2" fill="#55504a"/>'
                 + f'<g transform="rotate(-3 330 110)"><rect x="200" y="26" width="256" height="168" rx="12" fill="#1e2126"/><g transform="translate(212 38)">{plan}</g></g>'
                 + f'<g transform="rotate(5 100 110)"><rect x="40" y="40" width="120" height="150" rx="4" fill="#9a7a52"/><rect x="72" y="34" width="56" height="14" rx="3" fill="#7a828a"/>'
                 + f'<rect x="48" y="52" width="104" height="132" fill="#fbfaf6"/><text x="56" y="70" {FONT} font-size="9.5" fill="{NAVY}">EVENT LOG</text>'
                 + "".join(f'<text x="56" y="{88+k*17}" {MONO} font-size="9.5" fill="#2b2f36">{t}</text>' for k, t in enumerate(("0300 TONE", "0301 MASKS", "0304 FAN OFF", "0310 OUT", "0340 BAGGED"))) + '</g>'
                 + f'<path d="M164 160L186 120" stroke="#e2a531" stroke-width="5" stroke-linecap="round"/><path d="M186 120L189 114" stroke="#2b2f36" stroke-width="4"/><path d="M164 160Q150 190 172 206" stroke="#c9ccd1" stroke-width="1.4" fill="none" stroke-dasharray="4 3"/>'
                 + f'<g transform="translate(540 120) rotate(6)"><path d="M-26 -44H26L30 46H-30Z" fill="#b9cbd6"/><path d="M-26 -44H26L27 -20H-27Z" fill="#e9e6df"/><text x="0" y="-28" text-anchor="middle" {FONT} font-size="8" fill="#2b2f36">COFFEE</text>'
                 + f'<path d="M14 -44V-72" stroke="#c0473b" stroke-width="4"/><rect x="-14" y="38" width="28" height="9" fill="#55504a"/></g>')

# s12 Helen's question (flashback): Friday at four in FRO's small conference room, the end of that first week. The wall screen shows
# a call with one tile, Halo's crew operations director (initials on a plain tile, no face), the contract open on the table, the late
# sun on the far wall.
call = (f'<rect width="300" height="120" fill="#1f2a36"/><rect x="60" y="14" width="180" height="92" rx="4" fill="#33465a"/><circle cx="150" cy="54" r="22" fill="#6b8fb0"/>'
        f'<text x="150" y="61" text-anchor="middle" {FONT} font-size="18" fill="#eef3f7">HC</text><text x="150" y="96" text-anchor="middle" {FONT} font-size="8" fill="#cfd8e0">H. Cho-Ramirez · Halo Orbital</text>'
        f'<rect x="132" y="108" width="36" height="8" rx="4" fill="#c0473b"/>')
A["f1s12"] = svg("f1s12", office_wall("#d9d4c8") + f'<path d="M500 0H640V170H560Z" fill="#f0d79a" opacity=".45"/>'
                 + f'<rect x="150" y="16" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(170 26)">{call}</g>'
                 + f'<path d="M20 220L70 170H570L620 220Z" fill="#7e6248"/><path d="M70 170H570" stroke="#9a7a5a" stroke-width="3"/>'
                 + f'<path d="M210 186L320 178L324 210L206 214Z" fill="#fbfaf6"/><path d="M320 178L430 182L434 212L324 210Z" fill="#f4f1e8"/>'
                 + "".join(f'<path d="M{222+(i%2)*112} {188+(i//2)*6}h{70+(i*11)%20}" stroke="#9aa4ad" stroke-width="1.6"/>' for i in range(8))
                 + f'<path d="M294 192L310 182H332L346 192Z" fill="#2b2f36" transform="translate(180 6)"/><circle cx="500" cy="192" r="3" fill="{GRN}" class="blink"/>' + mug(150, 204, TEAL, .9))

# End, back to bed: 0440 in quarter four. The bunk under the green light of the detector, Rosie's purple rocket velcroed by the
# pillow, Colleen's spiral notebook and a headlamp held to the wall by a bungee, and the dead fan in its clear bag floating by the
# curtain with its two line tag: ACCEPTED: TVAC-F-003. The light breathes; the bag turns a little.
rosie = (f'<g transform="translate(196 72) rotate(-5)"><rect x="-22" y="-30" width="44" height="58" fill="#fbfaf6"/><path d="M0 -22L8 -6V14H-8V-6Z" fill="#8a5bb5"/>'
         f'<path d="M-8 6L-14 16H-8ZM8 6L14 16H8Z" fill="#8a5bb5"/>' + "".join(f'<circle cx="0" cy="{-8+k*6}" r="2" fill="#cfe4f2"/>' for k in range(3))
         + f'<circle cx="0" cy="10" r="2.2" fill="#f6c84a"/><path d="M-4 18l4 6l4 -6" fill="#e8a33a"/><rect x="-6" y="-34" width="12" height="6" fill="#55504a" opacity=".85"/></g>')
bungee = (f'<path d="M300 70Q370 78 430 70" stroke="#3f7fc8" stroke-width="3.5" fill="none"/><circle cx="300" cy="70" r="3" fill="#2b2f36"/><circle cx="430" cy="70" r="3" fill="#2b2f36"/>'
          f'<g transform="rotate(4 340 74)"><rect x="318" y="48" width="44" height="56" rx="2" fill="#4f7a8a"/>' + "".join(f'<circle cx="{322+k*5}" cy="48" r="1.6" fill="none" stroke="#c9ccd1" stroke-width="1.2"/>' for k in range(8)) + '</g>'
          f'<g transform="rotate(-8 396 76)"><rect x="378" y="66" width="30" height="16" rx="6" fill="#2b2f36"/><circle cx="380" cy="74" r="6" fill="#55504a"/><circle cx="380" cy="74" r="3" fill="#e9e6df"/></g>')
fanbag = (f'<g class="sway" style="--o:520px 100px"><rect x="462" y="104" width="112" height="86" rx="12" fill="#e9f2f7" opacity=".28" stroke="#cfdbe3" stroke-width="2"/>'
          f'<circle cx="518" cy="146" r="28" fill="#5b636b"/><circle cx="518" cy="146" r="22" fill="#3a3f48"/>' + "".join(f'<path d="M518 146L{518+20*math.cos(math.radians(a)):.1f} {146+20*math.sin(math.radians(a)):.1f}" stroke="#8a929a" stroke-width="5" stroke-linecap="round"/>' for a in range(15, 360, 72))
          + f'<circle cx="518" cy="146" r="6" fill="#9aa3ab"/><path d="M546 124L560 98" stroke="#e9e6df" stroke-width="1.8"/></g>'
          f'<g transform="rotate(-4 520 52)"><rect x="436" y="28" width="164" height="46" rx="4" fill="#f6f4ee" stroke="#c9ccd1"/><circle cx="446" cy="51" r="4" fill="none" stroke="#9aa4ad" stroke-width="2"/>'
          f'<text x="456" y="46" {FONT} font-size="10" fill="#2b2f36">HYGIENE FAN ASSY F002</text><text x="456" y="64" {FONT} font-size="10.5" fill="{NAVY}">ACCEPTED: TVAC-F-003</text></g>')
A["f1-end"] = svg("f1-end", c11_quarter("f1-end", night=True, photo=False, detector=True) + rosie + bungee + fanbag)

# ---------------------------------------------------------------- Chapter 2
# Chapter 2 (redrawn 2026-12-14 for the commissioning frame). Flight day 2: the house's oldest module, the attic, is losing pressure.
# The present is aboard at night and into the morning (the aft hatch and the Keel, HEARTH's forward hatch and its caution and warning
# panel, the tunnel between the attic and the house's node, the galley); the flashbacks are weeks 2 to 4 of the build on the ground,
# January in Centennial (snow on the peaks, Tiago's blue tape on the high bay floor). Aboard pictures keep ch1's look: the padded wall,
# a dim red caution light, flashlight beams. No leak, no damage, nobody hurt is ever drawn.
# Keys: f2-lesson (Centennial Airport, flashback, unchanged), f2s1, f2s2 (aboard), f2s3, f2s4 (ground), f2s5 (the house's tunnel),
# f2s6, f2s7 (aboard), f2s8 (ground), f2s10 (aboard), f2s11, f2s12 (ground), f2-end (aboard).
# Skipped: f2s9 (Jun's four drafts of one sentence on a screen; the drafts are the page's own options, and Helen's sticky note is
# already in f2s3).

def c2_map(c, u, v):
    """Map plan coords (u along the module from the hatch 0..1, v across 0..1) onto a floor quad c = (hatch near, hatch far, end far, end near)."""
    (ax, ay), (bx, by), (cx, cy), (dx, dy) = c
    lx, ly = ax + (bx - ax) * v, ay + (by - ay) * v          # hatch edge
    rx, ry = dx + (cx - dx) * v, dy + (cy - dy) * v          # far end edge
    return lx + (rx - lx) * u, ly + (ry - ly) * u


def c2_seg(c, pts):
    return "M" + "L".join("%.1f %.1f" % c2_map(c, u, v) for u, v in pts)


def c2_tape(c, nums=True, w=3, size=11, x2=False):
    """Tiago's blue tape HEARTH on the concrete: outline, four quarters, the galley square, the hygiene station, the red X at the
    hatch end (and a second X at the far end once the trade adds the aft door). Quarter 4's opening sits half behind the hygiene wall."""
    d = [c2_seg(c, [(0, 0), (0, 1), (1, 1), (1, 0)]) + "Z"]
    d.append(c2_seg(c, [(.04, 0), (.04, .34), (.27, .34), (.27, 0)]))          # quarter 1
    d.append(c2_seg(c, [(.04, 1), (.04, .66), (.27, .66), (.27, 1)]))          # quarter 2
    d.append(c2_seg(c, [(.33, 0), (.33, .32), (.53, .32), (.53, 0)]))          # galley
    d.append(c2_seg(c, [(.58, 0), (.58, .34), (.80, .34), (.80, 0)]))          # quarter 3
    d.append(c2_seg(c, [(.62, 1), (.62, .66), (.84, .66), (.84, 1)]))          # quarter 4
    d.append(c2_seg(c, [(1, .40), (.86, .40), (.86, .60), (.74, .60)]))        # hygiene station; its wall runs past half of 4's opening
    out = f'<path d="{" ".join(d)}" fill="none" stroke="{TAPE}" stroke-width="{w}" stroke-linejoin="round"/>'
    hx, hy = c2_map(c, -.02, .5)
    out += red_x(hx, hy, 7, 3)
    if x2:
        ex, ey = c2_map(c, 1.02, .5)
        out += red_x(ex, ey, 6, 3)
    if nums:
        for n, (u, v) in enumerate(((.15, .17), (.15, .83), (.69, .17), (.73, .83)), 1):
            x, y = c2_map(c, u, v)
            out += f'<text x="{x:.1f}" y="{y+size/3:.1f}" text-anchor="middle" {FONT} font-size="{size}" fill="{TAPE}">{n}</text>'
    return out


def c2_folding_table(x, y, w=90):
    return f'<rect x="{x}" y="{y}" width="{w}" height="5" fill="#d9d6cc"/><path d="M{x+8} {y+5}L{x+w-8} {y+34}M{x+w-8} {y+5}L{x+8} {y+34}" stroke="#5a5f66" stroke-width="3"/>'


def c2_windsock(x, y, h=60, s=1.0):
    return (f'<path d="M{x} {y}V{y+h}" stroke="#9aa4ad" stroke-width="{3*s}"/><circle cx="{x}" cy="{y}" r="{2.5*s}" fill="#9aa4ad"/>'
            f'<g class="sway" style="--o:{x}px {y}px"><path d="M{x} {y+3*s}L{x+40*s} {y+7*s}L{x+39*s} {y+15*s}L{x} {y+19*s}Z" fill="#e8743b"/>'
            f'<path d="M{x+13*s} {y+5*s}V{y+17*s}M{x+26*s} {y+6*s}V{y+16*s}" stroke="{CRM}" stroke-width="{4.5*s}"/></g>')


def c2_hatchway(pid, cx, cy, side="house", s=1.0):
    """A hatch frame seen from HEARTH's side, hatch swung open, the next module through it (f1s6's drawing, movable). side="house":
    the old station, cream and cluttered, lit an emergency blue at night; side="keel": Halo's node, gray, with the capsule's hatch at
    the far end and its panel lit green."""
    out = (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-124" y="-95" width="248" height="190" rx="40" fill="{ALU3}"/><rect x="-114" y="-85" width="228" height="170" rx="34" fill="{ALU2}"/>'
           + "".join(f'<circle cx="{104*math.cos(math.radians(a)):.1f}" cy="{90*math.sin(math.radians(a)):.1f}" r="2.2" fill="#5b636b"/>' for a in range(0, 360, 20))
           + f'<rect x="-90" y="-65" width="180" height="132" rx="24" fill="#9aa1a8"/>'
           f'<defs><clipPath id="{pid}-hw"><rect x="-82" y="-57" width="164" height="116" rx="20"/></clipPath></defs><g clip-path="url(#{pid}-hw)">')
    if side == "house":
        out += (f'<rect x="-82" y="-57" width="164" height="116" fill="#b9b4a0"/><path d="M-82 -57L-40 -27H40L82 -57ZM-82 59L-40 29H40L82 59Z" fill="#a9a48f"/>'
                f'<path d="M-40 -27H40V29H-40Z" fill="#c6c0a8"/><path d="M-76 -49Q-58 -13 -74 47M-68 -53Q-44 -9 -66 55" stroke="#5a5d62" stroke-width="3" fill="none"/>'
                f'<rect x="-20" y="-9" width="34" height="22" rx="2" fill="#2b2f36"/><rect x="-17" y="-6" width="28" height="15" fill="#7fa7c9"/>'
                f'<rect x="32" y="-13" width="22" height="30" rx="6" fill="#4f6b4a"/><rect x="-58" y="-1" width="20" height="26" rx="5" fill="#7a4a3a"/>'
                f'<rect width="164" height="116" x="-82" y="-57" fill="#3f6fb8" opacity=".38"/><rect class="glow" x="-26" y="-25" width="52" height="5" rx="2" fill="#9cc2f2"/>')
    else:
        out += (f'<rect x="-82" y="-57" width="164" height="116" fill="#8e979f"/><path d="M-82 -57L-40 -27H40L82 -57ZM-82 59L-40 29H40L82 59Z" fill="#7d868e"/>'
                f'<path d="M-40 -27H40V29H-40Z" fill="#a3abb2"/><circle cx="0" cy="1" r="22" fill="#6c757d"/><circle cx="0" cy="1" r="16" fill="#3a4048"/>'
                f'<rect x="-11" y="-9" width="22" height="16" rx="2" fill="#1c2a22"/><rect class="glow" x="-8" y="-6" width="16" height="4" fill="#7fe0a0"/><rect x="-8" y="0" width="10" height="3" fill="#7fe0a0" opacity=".7"/>'
                f'<path d="M-76 -40H-46M-76 -30H-50M50 36H76M46 46H76" stroke="#5b636b" stroke-width="3"/><rect x="48" y="-20" width="20" height="28" rx="4" fill="#5a6f86"/>'
                f'<rect width="164" height="116" x="-82" y="-57" fill="#7fe0a0" opacity=".06"/>')
    out += ('</g><path d="M-82 -57L-90 -65M82 -57L90 -65M-82 59L-90 67M82 59L90 67" stroke="#7a828a" stroke-width="3"/></g>')
    return out


def c2_cw_panel(x, y, blank=True, p="101.2", t="22.1"):
    """HEARTH's caution and warning panel by the forward hatch: four channels with their readouts, a lamp row, the connector label
    on its edge. blank=True shows channel three (cabin pressure) as an empty dark gray box, the way it dropped for six seconds."""
    out = (f'<rect x="{x}" y="{y}" width="190" height="168" rx="8" fill="#3a3f48"/><rect x="{x+8}" y="{y+8}" width="174" height="20" rx="3" fill="#e9e6df"/>'
           f'<text x="{x+95}" y="{y+22}" text-anchor="middle" {FONT} font-size="10.5" fill="#2b2f36">CAUTION &amp; WARNING</text>')
    rows = (("1", "O2 %", "21.0"), ("2", "CO2 mmHg", "2.4"), ("3", "CABIN kPa", p), ("4", "TEMP C", t))
    for i, (n, lab, val) in enumerate(rows):
        yy = y + 38 + i * 30
        out += f'<text x="{x+12}" y="{yy+16}" {FONT} font-size="10" fill="#c9ccd1">{n}  {lab}</text>'
        if n == "3" and blank:
            out += f'<rect x="{x+112}" y="{yy+2}" width="66" height="22" rx="2" fill="#4b5058" stroke="#e2a531" stroke-width="1.5"/>'
        else:
            out += f'<rect x="{x+112}" y="{yy+2}" width="66" height="22" rx="2" fill="#1c2a22"/><text x="{x+172}" y="{yy+18}" text-anchor="end" {MONO} font-size="13" fill="#7fe0a0">{val}</text>'
    out += "".join(f'<rect x="{x+14+k*42}" y="{y+158}" width="32" height="6" rx="2" fill="{c}"/>' for k, c in enumerate(("#5b636b", "#5b636b", "#e2a531" if blank else "#5b636b", "#5b636b")))
    return out


def c2_kneepad(x, y, rot=-6):
    """The pad strapped to Nadia's thigh: a strap across, a clip, lines, and J-40 in pencil with a box drawn round it."""
    return (f'<g transform="translate({x} {y}) rotate({rot})"><rect x="-70" y="-10" width="140" height="16" rx="4" fill="#2f3a46"/>'
            f'<rect x="-44" y="-38" width="88" height="72" rx="4" fill="#fbfaf6"/><rect x="-14" y="-44" width="28" height="10" rx="2" fill="#7a828a"/>'
            + "".join(f'<path d="M-36 {-22+k*12}h{60-(k%2)*16}" stroke="#c9ccd1" stroke-width="1.4"/>' for k in range(2))
            + f'<text x="0" y="14" text-anchor="middle" {HAND} font-size="17" fill="#3a3f46">J-40</text>'
            f'<rect x="-30" y="-3" width="60" height="23" fill="none" stroke="#3a3f46" stroke-width="1.8" transform="rotate(2)"/></g>')


# Lesson: Saturday at Centennial Airport. Colleen's borrowed single engine airplane tied down on the ramp, a windsock standing out
# in the cold wind, snow along the ramp edge and on the Range behind. Unchanged: the lesson is still that Saturday. The windsock
# moves and the clouds drift.
A["f2-lesson"] = svg("f2-lesson", f'<rect width="{W}" height="{H}" fill="url(#f2-lesson-sky)"/>{clouds(pts=((60, 26, .9), (380, 16, .7), (520, 40, .6)))}'
                     + f'<g transform="translate(0 6)">{mountains()}</g>'
                     + f'<rect y="146" width="{W}" height="74" fill="#6f7377"/><path d="M0 146H640V152H0Z" fill="#eef1f4"/>'
                     + f'<path d="M0 196H640" stroke="#e0b25c" stroke-width="2.5" opacity=".7"/>'
                     + f'<g fill="#5a6066"><rect x="430" y="118" width="120" height="28"/><rect x="556" y="124" width="70" height="22"/></g><path d="M430 118l60-12 60 12z" fill="#4c5258"/>'
                     + small_plane(250, 160, 1.6, stripe="#3f7a4a") + f'<path d="M150 194L180 176M320 196L300 178" stroke="#d9d2bf" stroke-width="1.5"/>'
                     + f'<g fill="#eef1f4" opacity=".9"><path d="M0 214q60-6 120 0v6H0zM460 212q60-5 140 0v8H460z"/></g>'
                     + c2_windsock(590, 90, 60, .9),
                     sky("f2-lesson", "#4f88c0", "#a9c8e0", "#e6edf1"))

# s1 Who goes where: lifeboat side. HEARTH's aft hatch open into the Keel, the capsule's hatch at the far end with its panel lit green
# (Eli already has it up), and in the near corner Tess's tablet in a hand, open to scenario E2 as written: four crew, the leak in
# HEARTH, the house as the safe side. The dim caution light from the corner, a flashlight on the tablet.
e2 = (f'<rect width="150" height="112" fill="#eef2f6"/><rect width="150" height="20" fill="{NAVY}"/><text x="6" y="14" {FONT} font-size="10" fill="#fff">E2 DEPRESSURIZATION</text>'
      + c1_steps(8, 38, ("CREW: 4", "LEAK: HEARTH", "SAFE SIDE: HOUSE", "1  TONE, ALL AFT"), 10, 17, hl=2)
      + f'<path d="M8 100h110M8 106h80" stroke="#b9c0c6" stroke-width="2.5"/>')
A["f2s1"] = svg("f2s1", c1_wall("f2s1", red=True)
                + c2_hatchway("f2s1", 418, 112, "keel")
                + f'<rect x="560" y="70" width="70" height="40" rx="4" fill="#e9e6df"/><text x="595" y="87" text-anchor="middle" {FONT} font-size="10" fill="#2b2f36">AFT</text><text x="595" y="101" text-anchor="middle" {FONT} font-size="9" fill="#5b636b">TO KEEL</text>'
                + f'<g transform="rotate(-6 110 112)"><rect x="24" y="40" width="166" height="128" rx="10" fill="#1e2126"/><g transform="translate(32 48)">{e2}</g></g>'
                + c1_hand(54, 186, rot=-30, s=.9, sleeve="#334e6e", skin=SKIN[2])
                + c1_beam(10, 0, 120, 104, 130, ".1"))

# s2 Where the box ends: HEARTH's forward hatch, shut and latched, its handle down, the house's emergency blue showing faintly in the
# little window. Beside it the caution and warning panel with channel three gone to an empty gray box, and below, the pad on Nadia's
# thigh with J-40 boxed in pencil. The dim caution light; the empty box blinks.
A["f2s2"] = svg("f2s2", c1_wall("f2s2", red=True)
                + module_end(170, 112, R=100, hatch=True)
                + f'<circle class="glow" cx="170" cy="92" r="7" fill="#6f9ee0" opacity=".8"/>'
                + f'<rect x="20" y="20" width="76" height="34" rx="4" fill="#e9e6df"/><text x="58" y="35" text-anchor="middle" {FONT} font-size="9.5" fill="#2b2f36">FWD HATCH</text><text x="58" y="48" text-anchor="middle" {FONT} font-size="8.5" fill="#5b636b">TO HOUSE</text>'
                + c2_cw_panel(300, 24, blank=True)
                + f'<rect class="blink" x="412" y="124" width="66" height="22" rx="2" fill="none" stroke="#e2a531" stroke-width="2"/>'
                + c2_kneepad(560, 150, -8)
                + c1_beam(640, 30, 420, 130, 90, ".1"))

# s3 Walk it with me (flashback): week two in the high bay. The blue tape HEARTH on the concrete, a small gray haired figure from
# behind standing in the galley square with her carry on beside her, two spent rolls of tape by the red X, and close up in the
# corner the old yellow sticky note from her wallet with the galley fire's times. Snow outside the bay door.
c3 = ((60, 206), (190, 160), (520, 160), (600, 206))
note = (f'<g transform="rotate(4 560 70)"><rect x="500" y="14" width="124" height="104" fill="#f2d867"/><path d="M500 14h124v8H500z" fill="#e0c650"/>'
        + "".join(f'<text x="508" y="{38+k*17}" {HAND} font-size="10" fill="#4a3a1a">{t}</text>' for k, t in enumerate(("0312 alarm", "0313 masks", "0315 smoke galley", "0317 all 4 at node", "0331 air clear")))
        + '</g>')
gx, gy = c2_map(c3, .43, .2)
A["f2s3"] = svg("f2s3", highbay("f2s3", floor_y=150, door=(250, 120)) + c2_tape(c3, size=11)
                + "".join(f'<g transform="translate({x} {y})"><ellipse rx="11" ry="5" fill="none" stroke="{TAPE}" stroke-width="5"/></g>' for x, y in ((120, 200), (146, 206)))
                + f'<rect x="{gx+14:.0f}" y="{gy-22:.0f}" width="18" height="24" rx="3" fill="#4a3a5a"/><path d="M{gx+18:.0f} {gy-22:.0f}V{gy-30:.0f}H{gx+28:.0f}V{gy-22:.0f}" stroke="#2b2f36" stroke-width="2" fill="none"/>'
                + figure(gx, gy, 58, top="#6a5a7a", legs="#2f3a46", skin=SKIN[3], hair="#c9c9c9")
                + note)

# s4 Three weeks (flashback): the break room coffee machine where Amara caught Nadia that Thursday. The machine and its paper cups
# on the counter, and on the wall the team calendar with the requirements review boxed in red and two weeks blocked off in
# Halo's color. The coffee steams.
cal = (f'<rect x="300" y="18" width="250" height="132" fill="#fbfaf6" stroke="#c9ccd1"/><rect x="300" y="18" width="250" height="20" fill="{NAVY}"/>'
       f'<text x="310" y="32" {FONT} font-size="10" fill="#fff">JANUARY / FEBRUARY</text>'
       + "".join(f'<rect x="{306+(i%7)*34}" y="{44+(i//7)*26}" width="32" height="24" fill="{"#dbe7f3" if 9 <= i <= 22 and i % 7 < 5 else "#fff"}" stroke="#d9dde0"/>'
                 f'<text x="{309+(i%7)*34}" y="{53+(i//7)*26}" {FONT} font-size="7" fill="#7d8790">{i+1}</text>' for i in range(28))
       + f'<rect x="{306+3*34}" y="{44+3*26}" width="32" height="24" fill="none" stroke="{RED}" stroke-width="3"/>'
       f'<text x="{322+3*34}" y="{60+3*26}" text-anchor="middle" {FONT} font-size="6.5" fill="{RED}">REQ</text><text x="{322+3*34}" y="{67+3*26}" text-anchor="middle" {FONT} font-size="6.5" fill="{RED}">REVIEW</text>'
       f'<text x="306" y="{44+2*26-3}" {FONT} font-size="7.5" fill="#3f6fa0">HALO CREW OFFICE</text>')
A["f2s4"] = svg("f2s4", office_wall("#e3ded3", 150) + window_view("f2s4", 20, 22, 130, 96, ground="#eef1f3")
                + cal + f'<rect y="150" width="{W}" height="16" fill="#c8b89a"/><rect y="166" width="{W}" height="54" fill="#a8977a"/>' + "".join(f'<path d="M{x} 170V216" stroke="#8f7f64" stroke-width="2"/>' for x in (160, 320, 480))
                + f'<g transform="translate(220 150)"><rect x="-40" y="-86" width="80" height="86" rx="6" fill="#2b2f36"/><rect x="-32" y="-78" width="64" height="20" rx="3" fill="#1c2a22"/><rect class="glow" x="-26" y="-72" width="20" height="6" fill="#7fe0a0"/>'
                + f'<rect x="-18" y="-46" width="36" height="20" rx="3" fill="#4a4f57"/><rect x="-6" y="-26" width="12" height="8" fill="#5a5f66"/></g>'
                + paper_cup(220, 150, .7) + steam(216, 112) + paper_cup(276, 150, .7) + paper_cup(560, 150, .7)
                + mug(600, 150, "#c0473b", .9, False))

# s5 Every part passes: the house's tunnel, the short vestibule between its node and the attic. Both hatch rings open, the attic's
# beyond with crew patches on its old cream walls, the tunnel between them, and on the tunnel wall the little round gauge everyone
# is watching. Emergency blue light, one flashlight on the gauge. Nothing to see but the joint itself.
patches = "".join(f'<circle cx="{x}" cy="{y}" r="6" fill="{c}" stroke="#fbfaf6" stroke-width="1.5"/>' for (x, y), c in zip(((286, 92), (352, 88), (302, 130), (340, 128), (320, 80)), ("#c0473b", "#3f7fc8", "#e0b25c", "#5fa37a", "#8a5bb5")))
A["f2s5"] = svg("f2s5", f'<rect width="{W}" height="{H}" fill="#2b3446"/>'
                + f'<path d="M0 0H640L470 50V170L640 220H0L170 170V50Z" fill="#a39f8c"/><path d="M0 0L170 50H470L640 0Z" fill="#b5b09c"/><path d="M0 220L170 170H470L640 220Z" fill="#8f8a78"/>'
                + f'<rect x="170" y="50" width="300" height="120" fill="#8b8775"/>'
                + f'<ellipse cx="320" cy="110" rx="118" ry="58" fill="#6f7a86"/><ellipse cx="320" cy="110" rx="104" ry="50" fill="#c6c0a8"/>' + patches
                + f'<path d="M262 70Q252 110 266 150M380 70Q392 110 376 150" stroke="#5a5d62" stroke-width="3" fill="none"/>'
                + f'<rect x="286" y="104" width="34" height="16" rx="2" fill="#7a4a3a"/><path d="M286 112h34" stroke="#e2a531" stroke-width="2"/>'
                + f'<text x="320" y="72" text-anchor="middle" {FONT} font-size="9" fill="#5b636b">ATTIC</text>'
                + "".join(f'<circle cx="{320+112*math.cos(math.radians(a)):.1f}" cy="{110+55*math.sin(math.radians(a)):.1f}" r="2" fill="#4a525b"/>' for a in range(0, 360, 20))
                + f'<path d="M0 0L170 50M640 0L470 50M0 220L170 170M640 220L470 170" stroke="#000" stroke-width="1" opacity=".12"/>'
                + f'<rect width="{W}" height="{H}" fill="#3f6fb8" opacity=".32"/>'
                + f'<rect x="-10" y="-10" width="660" height="240" rx="70" fill="none" stroke="{ALU3}" stroke-width="44"/>'
                + "".join(f'<circle cx="{320+300*math.cos(math.radians(a)):.1f}" cy="{110+104*math.sin(math.radians(a)):.1f}" r="2.6" fill="#5b636b"/>' for a in range(0, 360, 18))
                + f'<rect x="96" y="84" width="62" height="40" rx="5" fill="#e9e6df"/><text x="127" y="99" text-anchor="middle" {FONT} font-size="9" fill="#2b2f36">TUNNEL</text><text x="127" y="114" text-anchor="middle" {FONT} font-size="8.5" fill="#5b636b">NODE / ATTIC</text>'
                + gauge(520, 104, 26, ang=-30, red_from=-130 + 26 * 2) + f'<text x="520" y="148" text-anchor="middle" {FONT} font-size="9" fill="#e9e6df">TUNNEL P</text>'
                + f'<rect class="glow" x="300" y="30" width="40" height="5" rx="2" fill="#9cc2f2"/>'
                + c1_beam(640, 200, 520, 104, 70, ".14"))

# s6 How we'll know: 0650, the morning after. HEARTH's forward hatch open again onto the house, its little equalization valve beside
# it turned open, the cabin readout back on channel three, and Tess's event log on its clipboard with the night's times. Ordinary
# cabin light; the caution light is off.
A["f2s6"] = svg("f2s6", c1_wall("f2s6", red=False)
                + c2_hatchway("f2s6", 310, 112, "house")
                + f'<g transform="translate(470 60)"><rect x="-26" y="-30" width="52" height="60" rx="6" fill="#3a3f48"/><circle r="14" fill="#9aa3ab"/><path d="M0 -12V12" stroke="#2b2f36" stroke-width="5" stroke-linecap="round" transform="rotate(90)"/>'
                + f'<text y="24" text-anchor="middle" {FONT} font-size="7.5" fill="#e9e6df">EQUALIZE</text></g>'
                + f'<rect x="440" y="104" width="190" height="60" rx="6" fill="#3a3f48"/><text x="452" y="124" {FONT} font-size="10" fill="#c9ccd1">3  CABIN kPa</text>'
                + f'<rect x="452" y="132" width="90" height="24" rx="2" fill="#1c2a22"/><text x="536" y="150" text-anchor="end" {MONO} font-size="15" fill="#7fe0a0">101.3</text>'
                + f'<g transform="rotate(4 90 110)"><rect x="18" y="20" width="132" height="186" rx="4" fill="#9a7a52"/><rect x="58" y="14" width="52" height="14" rx="3" fill="#7a828a"/>'
                + f'<rect x="26" y="32" width="116" height="168" fill="#fbfaf6"/><text x="34" y="50" {FONT} font-size="9.5" fill="{NAVY}">EVENT LOG  FD2</text>'
                + "".join(f'<text x="34" y="{68+k*18}" {MONO} font-size="9.5" fill="#2b2f36">{t}</text>' for k, t in enumerate(("0440 TONE", "0441 KEEL UP", "0443 FWD HATCH", "0444 CLOSED", "0533 TUNNEL", "0540 HOLDING", "0650 EQUALIZE"))) + '</g>')

# s7 A day in the life: 0730 at the galley table. HEARTH's one small galley window on the day side, Earth blue and white in it, the
# operations concept open on Nadia's tablet at its first page (a day, starting with breakfast), an oatmeal pouch velcroed to the
# table, and her socked feet hooked under the galley rail. Morning cabin light.
opscon = (f'<rect width="196" height="118" fill="#f6f8fa"/><rect width="196" height="20" fill="{NAVY}"/><text x="7" y="14" {FONT} font-size="10" fill="#fff">OPSCON  1. A DAY IN THE LIFE</text>'
          + "".join(f'<text x="8" y="{38+k*17}" {FONT} font-size="10" fill="#2b2f36">{t}</text>' for k, t in enumerate(("0600  wake, curtains open", "0630  breakfast, four at once", "0700  daily planning call", "0800  work", "....")))
          )
A["f2s7"] = svg("f2s7", c1_wall("f2s7", red=False, base="#8b8f97", pad="#a2a6ae")
                + f'<circle cx="540" cy="70" r="46" fill="{ALU3}"/><circle cx="540" cy="70" r="38" fill="{ALU2}"/><circle cx="540" cy="70" r="31" fill="#3f86c8"/>'
                + f'<defs><clipPath id="f2s7-w"><circle cx="540" cy="70" r="31"/></clipPath></defs><g clip-path="url(#f2s7-w)"><g class="drift2"><ellipse cx="526" cy="62" rx="20" ry="6" fill="#fbfaf6" opacity=".85"/><ellipse cx="556" cy="84" rx="16" ry="5" fill="#fbfaf6" opacity=".8"/><path d="M500 92Q540 74 590 90V110H500Z" fill="#5f8f5a" opacity=".7"/></g></g>'
                + f'<path d="M0 168H640V220H0Z" fill="#6d737d"/><path d="M0 168H640" stroke="#8a909a" stroke-width="4"/>'
                + f'<g transform="rotate(-3 300 106)"><rect x="190" y="30" width="216" height="140" rx="12" fill="#1e2126"/><g transform="translate(200 40)">{opscon}</g></g>'
                + f'<g transform="translate(470 150) rotate(8)"><path d="M-22 -36H22L26 30H-26Z" fill="#d9c79a"/><path d="M-22 -36H22L23 -18H-23Z" fill="#e9e6df"/><text x="0" y="-23" text-anchor="middle" {FONT} font-size="8" fill="#2b2f36">OATMEAL</text><rect x="-12" y="24" width="24" height="8" fill="#55504a"/></g>'
                + f'<path d="M40 200H230" stroke="{ALU3}" stroke-width="7" stroke-linecap="round"/>'
                + "".join(f'<g transform="translate({x} 196)"><path d="M-30 -8Q-30 -20 -10 -20H26Q34 -20 34 -10Q34 2 22 2H-30Z" fill="#7a8fa6"/></g>' for x in (90, 170)))

# s8 Jun's swim lanes (flashback): Jun's laptop with its lid pushed halfway down, the SysML activity diagram for the fire scenario
# still showing in the gap: four lanes (crew, HEARTH, station, ground) with boxes and arrows. A structures binder where Wes left.
lanes = (f'<rect width="100" height="64" fill="#f7f9fb"/>' + "".join(f'<rect x="2" y="{2+i*15}" width="96" height="14" fill="none" stroke="#9aa4ad" stroke-width=".6"/><text x="4" y="{11+i*15}" {FONT} font-size="4" fill="#5b636b">{l}</text>' for i, l in enumerate(("CREW", "HEARTH", "STATION", "GROUND")))
         + "".join(f'<rect x="{24+k*18}" y="{5+(k%4)*15}" width="14" height="8" rx="2" fill="#dfe9f2" stroke="{NAVY}" stroke-width=".5"/>' for k in range(4))
         + f'<path d="M38 9L42 24M56 24L60 39M74 39L78 54" stroke="{NAVY}" stroke-width=".6"/>')
A["f2s8"] = svg("f2s8", office_wall("#dfe3e2") + window_view("f2s8", 430, 24, 170, 90, ground="#eef1f3")
                + table(0, 166, 640, legs=False)
                + f'<g transform="translate(300 168)"><path d="M-112 0H112L126 14H-126Z" fill="#8a929a"/><path d="M-108 0L-104 -64H104L108 0Z" fill="#3a3f46"/><path d="M-102 -2L-99 -60H99L102 -2Z" fill="#f2f4f5"/>'
                + f'<g transform="translate(-99 -60) scale(1.98 .9)">{lanes}</g></g>'
                + f'<g transform="translate(300 168)"><path d="M-110 0L-122 -36H122L110 0Z" fill="#4a4f57"/></g>'
                + binder(70, 128, 80, 38, "#5a6f86", label="STRUCTURES") + mug(560, 166, "#3f7fc8"))

# s10 One sentence: 0800 at the galley table, after the phone rang. HEARTH's station phone handset floating on its coiled cord, the
# oatmeal pouch torn open at last, and Nadia's tablet with her father's note in capitals. Ordinary cabin light.
dad = (f'<rect width="196" height="104" fill="#f6f8fa"/><rect width="196" height="18" fill="#5b636b"/><text x="7" y="13" {FONT} font-size="9" fill="#fff">FROM: DAD</text>'
       + "".join(f'<text x="10" y="{40+k*20}" {MONO} font-size="10.5" fill="#2b2f36">{t}</text>' for k, t in enumerate(("CALLIE SAYS YOU WERE", "AT THE GOOD END.", "KEEP IT THAT WAY.", "EAT SOMETHING."))))
A["f2s10"] = svg("f2s10", c1_wall("f2s10", red=False)
                 + f'<path d="M0 168H640V220H0Z" fill="#5d6573"/><path d="M0 168H640" stroke="#7a828f" stroke-width="4"/>'
                 + f'<rect x="40" y="36" width="78" height="112" rx="8" fill="#3a3f48"/><rect x="50" y="46" width="58" height="18" rx="3" fill="#e9e6df"/><text x="79" y="59" text-anchor="middle" {FONT} font-size="9" fill="#2b2f36">PHONE</text>'
                 + "".join(f'<rect x="{54+(i%3)*18}" y="{74+(i//3)*16}" width="14" height="11" rx="2" fill="#5b636b"/>' for i in range(9))
                 + f'<path d="M100 132q14 10 0 18q-14 8 0 16q14 8 0 16q-10 6 20 2q30-8 50-40" stroke="#2b2f36" stroke-width="3" fill="none"/>'
                 + f'<g class="sway" style="--o:180px 100px"><g transform="translate(184 96) rotate(-24)"><rect x="-14" y="-40" width="28" height="80" rx="12" fill="#2b2f36"/><rect x="-10" y="-34" width="20" height="12" rx="4" fill="#4a4f57"/><rect x="-10" y="22" width="20" height="12" rx="4" fill="#4a4f57"/></g></g>'
                 + f'<g transform="rotate(-3 370 104)"><rect x="262" y="36" width="216" height="126" rx="12" fill="#1e2126"/><g transform="translate(272 46)">{dad}</g></g>'
                 + f'<g transform="translate(560 120) rotate(-10)"><path d="M-22 -36H22L26 30H-26Z" fill="#d9c79a"/><path d="M-22 -36L-12 -44L-2 -36L8 -44L22 -36" fill="none" stroke="#b9a77a" stroke-width="2"/><text x="0" y="-12" text-anchor="middle" {FONT} font-size="8" fill="#2b2f36">OATMEAL</text></g>')

# s11 Who walks it (flashback): the tape set up for a timed walk. A sleeping pad laid in each quarter, a speaker on a stand to play
# the alarm, the high bay lights turned down, Jun's laptop on the folding table with a stopwatch. The speaker's light blinks.
c12 = ((60, 214), (190, 160), (580, 160), (640, 214))
pads = "".join(f'<path d="{c2_seg(c12, [(u0, v0), (u0, v1), (u1, v1), (u1, v0)])}Z" fill="#3e6a5a"/>' for u0, u1, v0, v1 in ((.07, .24, .06, .28), (.07, .24, .72, .94), (.61, .77, .06, .28), (.65, .81, .72, .94)))
A["f2s11"] = svg("f2s11", highbay("f2s11", floor_y=160, lights=False) + f'<rect width="{W}" height="{H}" fill="#1d2a3a" opacity=".35"/>'
                 + "".join(f'<path d="M{x} 20V40" stroke="#3a3f46" stroke-width="2"/><path d="M{x-14} 40h28l6 8h-40z" fill="#4c565e"/>' for x in (110, 310, 510))
                 + pads + c2_tape(c12, size=10)
                 + f'<g transform="translate(40 170)"><path d="M0 0V-50" stroke="#3a3f46" stroke-width="3"/><path d="M0 0L-12 14M0 0L12 14" stroke="#3a3f46" stroke-width="2.5"/><rect x="-11" y="-74" width="22" height="28" rx="3" fill="#2b2f36"/><circle cx="0" cy="-64" r="6" fill="#4a4f57"/><circle cx="0" cy="-53" r="3" fill="#4a4f57"/><circle class="blink" cx="7" cy="-71" r="1.6" fill="{GRN}"/></g>'
                 + c2_folding_table(520, 188, 90) + laptop(550, 188, .4) + f'<circle cx="596" cy="182" r="6" fill="#e8e6e0" stroke="#3a3f46" stroke-width="2"/>')

# s12 How Halo keeps score (flashback): Thursday night of week four, the high bay half lit. Jun's laptop on the folding table at the
# edge of the tape with the model run on screen: four quarters' bars against a red line at 120 seconds, quarter 4 with its hatch
# time stacked on the end and running past it to 133.
E2 = (f'<rect width="100" height="64" fill="#fbfcfd"/><text x="4" y="8" {FONT} font-size="5" fill="{NAVY}">E2 DEPRESS · TRAINERS</text>'
      + "".join(f'<rect x="12" y="{14+i*10}" width="{w}" height="6" fill="{c}"/><text x="4" y="{19+i*10}" {FONT} font-size="5" fill="#5b636b">{i+1}</text>' for i, (w, c) in enumerate(((40, TEAL), (43, TEAL), (60, TEAL), (64, "#3f7fc8"))))
      + f'<rect x="76" y="44" width="16" height="6" fill="{AMB}"/><path d="M84 11V58" stroke="{RED}" stroke-width="1.4"/><text x="94" y="49" text-anchor="end" {FONT} font-size="4.5" fill="#2b2f36">133</text><text x="50" y="61" {FONT} font-size="5" fill="{RED}">NOT MET +13 s</text>')
cE = ((-40, 216), (140, 150), (520, 150), (620, 216))
A["f2s12"] = svg("f2s12", highbay("f2s12", floor_y=150, lights=False) + f'<rect width="{W}" height="{H}" fill="#0f1a2a" opacity=".5"/>'
                 + f'<path d="M310 20V40" stroke="#3a3f46" stroke-width="2"/><path d="M296 40h28l6 8h-40z" fill="#4c565e"/><ellipse class="glow" cx="310" cy="50" rx="18" ry="4" fill="#fff6dc"/>'
                 + f'<path d="M290 48L180 220H460L330 48Z" fill="#fff6dc" opacity=".12"/>'
                 + c2_tape(cE, size=12)
                 + c2_folding_table(440, 176, 150) + f'<g transform="translate(515 176) scale(1.15)"><path d="M-56 0H56L64 10H-64Z" fill="#8a929a"/><rect x="-54" y="-70" width="108" height="70" rx="4" fill="#4a4f57"/><rect x="-50" y="-66" width="100" height="62" fill="#f2f4f5"/><g transform="translate(-50 -66)">{E2}</g></g>')

# End, the slate: 2040 in quarter three, Eli's bunk, in the galley light. His dive slate velcroed over the pillow with the grease
# pencil on its string and tonight's line in his capitals: DAY 2. HOUSE LEAKED. NOT US. His headset hooked on the rail. The
# galley light spills in past the open curtain; the pencil swings a little.
slate = (f'<g transform="rotate(-3 300 70)"><rect x="226" y="30" width="150" height="82" rx="8" fill="#f2f2ec" stroke="#c9ccd1" stroke-width="3"/>'
         f'<circle cx="238" cy="42" r="3.5" fill="none" stroke="#9aa4ad" stroke-width="2"/>'
         + "".join(f'<text x="301" y="{58+k*19}" text-anchor="middle" {HAND} font-size="15" fill="#2b2f36">{t}</text>' for k, t in enumerate(("DAY 2.", "HOUSE LEAKED.", "NOT US.")))
         + '</g>'
         f'<g class="sway" style="--o:238px 44px"><path d="M238 44Q232 90 246 120" stroke="#c9ccd1" stroke-width="1.4" fill="none"/><g transform="translate(246 128) rotate(-12)"><rect x="-4" y="-10" width="8" height="30" rx="2" fill="#c0473b"/><path d="M-4 20L0 27L4 20Z" fill="#2b2f36"/></g></g>')
A["f2-end"] = svg("f2-end", c11_quarter("f2-end", night=True, photo=False, detector=True) + slate
                  + f'<g transform="translate(470 60)"><path d="M-22 0Q-22 -24 0 -24Q22 -24 22 0" stroke="#2b2f36" stroke-width="5" fill="none"/><rect x="-28" y="-6" width="12" height="20" rx="5" fill="#2b2f36"/><rect x="16" y="-6" width="12" height="20" rx="5" fill="#2b2f36"/><path d="M-22 12Q-20 30 -4 32" stroke="#2b2f36" stroke-width="2" fill="none"/></g>'
                  + f'<path d="M640 0V220H560Q600 110 560 0Z" fill="#fff1c2" opacity=".16"/><path d="M560 20L300 60V150L560 170Z" fill="#fff1c2" opacity=".05"/>')

# ---------------------------------------------------------------- Chapter 3
# Chapter 3 (redrawn 2026-12-14 for the commissioning frame). Flight day 3: the house secures its coolant loop A overnight, HEARTH's
# main coolant valve sticks full cold, and Pruitt's 140 stand alone requirements arrive at 0340. The present is aboard all day (quarter
# three's wall with the valve's manual override, the thermal loop readout, the galley table, the caution and warning panel, Pruitt's
# list and the trace on Nadia's tablet, quarter four at night); the flashbacks are weeks 5 and 6 of the build on the ground, February
# in Centennial (snow on the peaks): the test cell lid behind its shield, the high bay bench, Nadia's office, the change board. Aboard
# pictures keep ch1 and ch2's look: the padded wall, one light source, no flame, no frost damage, nobody hurt.
# Keys: f3-lesson (FRO's support room, the present on the ground), f3s1 (aboard), f3s3 (ground), f3s4, f3s5 (aboard), f3s7 (ground),
# f3s8 (aboard), f3s9 (ground), f3s10 (aboard), f3s11 (ground), f3s12 (aboard), f3-end (aboard).
# Skipped: f3s2 (line twenty three is one more line on the same tablet f3s1 shows; splitting it is the page's own choice) and f3s6
# (Tess's crew schedule laid beside Nadia's tablet at the same galley table f3s5 already shows; the schedule is a page of text).

def c3_galley(dark=True):
    """The galley table's edge along the bottom of an aboard picture (f1s11, f2s7, f2s10): dark at night, lighter by day."""
    a, b = ("#5d6573", "#7a828f") if dark else ("#6d737d", "#8a909a")
    return f'<path d="M0 168H640V220H0Z" fill="{a}"/><path d="M0 168H640" stroke="{b}" stroke-width="4"/>'


def c3_tablet(x, y, w, h, inner, rot=-3):
    """Nadia's tablet floating at the galley table, bezel and screen (f1s11's drawing); inner is drawn in a w x h box at the origin."""
    return (f'<g transform="rotate({rot} {x+w/2+12} {y+h/2+12})"><rect x="{x}" y="{y}" width="{w+24}" height="{h+24}" rx="12" fill="#1e2126"/>'
            f'<g transform="translate({x+12} {y+12})">{inner}</g></g>')


def c3_pouch(x, y, rot=6, label="COFFEE"):
    """A drink pouch velcroed to the table, straw up (f1s11)."""
    return (f'<g transform="translate({x} {y}) rotate({rot})"><path d="M-26 -44H26L30 46H-30Z" fill="#b9cbd6"/><path d="M-26 -44H26L27 -20H-27Z" fill="#e9e6df"/>'
            f'<text x="0" y="-28" text-anchor="middle" {FONT} font-size="8" fill="#2b2f36">{label}</text>'
            f'<path d="M14 -44V-72" stroke="#c0473b" stroke-width="4"/><rect x="-14" y="38" width="28" height="9" fill="#55504a"/></g>')


def c3_rows(x, y, rows, size=8, gap=13, ink="#2b2f36", hl=None, hlcol="#f4e66b"):
    """Requirement lines on a screen, one highlighted."""
    out = ""
    for i, t in enumerate(rows):
        if hl is not None and i == hl:
            out += f'<rect x="{x-3}" y="{y+i*gap-size+.5}" width="{len(t)*size*.56+6:.0f}" height="{size+3}" fill="{hlcol}" opacity=".85"/>'
        out += f'<text x="{x}" y="{y+i*gap}" {FONT} font-size="{size}" fill="{ink}">{t}</text>'
    return out


PRUITT = ("1  HEARTH shall operate independently.", "2  HEARTH shall maintain cabin pressure.", "3  HEARTH shall maintain a habitable environment.",
          "4  HEARTH shall not depend on the host station.", "5  HEARTH shall provide adequate power in all phases.",
          "6  The crew shall reach the lifeboat from any quarter within 60 s.")
sock = "#9c9184"  # the spare socks on Nadia's hands


# Lesson: ten past four on the station clock, ten past nine at night in Centennial. FRO's support room on the ground: the console desk
# with the HEARTH thermal page up (the outlet holding above the isolate line), the loop panel, Colleen's printout of Pruitt's hundred and
# forty lines with her red pen circles on the good lines too, the red pen, a headset, a paper cup of coffee, and the two clocks on the
# wall, station time and Mountain time. The coffee steams and the loop light blinks.
def c3_clock(x, y, zone, t):
    return (f'<rect x="{x}" y="{y}" width="96" height="40" rx="4" fill="#1e2126"/><text x="{x+48}" y="{y+25}" text-anchor="middle" {MONO} font-size="17" fill="#e0574c">{t}</text>'
            f'<text x="{x+48}" y="{y+36}" text-anchor="middle" {FONT} font-size="7" fill="#9aa3ab">{zone}</text>')
thermal_mini = (f'<rect width="152" height="92" fill="#16202a"/><rect width="152" height="12" fill="{NAVY}"/><text x="5" y="9" {FONT} font-size="6.5" fill="#fff">HEARTH  THERMAL LOOP</text>'
                f'<path d="M8 74H146" stroke="{RED}" stroke-width="1" stroke-dasharray="4 3"/><text x="146" y="71" text-anchor="end" {FONT} font-size="5.5" fill="{RED}">ISOLATE 2.0</text>'
                f'<path d="M8 26C40 28 52 66 70 70C84 73 96 46 146 40" stroke="#7fe0a0" stroke-width="1.6" fill="none"/>'
                f'<text x="8" y="88" {MONO} font-size="7" fill="#7fe0a0">EXCH OUT  3.4 C</text>')
loop = (f'<rect width="152" height="92" fill="#eef2f6"/><rect width="152" height="12" fill="#5b636b"/><text x="5" y="9" {FONT} font-size="6.5" fill="#fff">FRO GROUND LOOP</text>'
        + "".join(f'<circle cx="10" cy="{24+k*14}" r="3" fill="{GRN if k < 3 else "#b9c0c6"}"/><text x="18" y="{27+k*14}" {FONT} font-size="7" fill="#2b2f36">{t}</text>' for k, t in enumerate(("HEARTH", "SUPPORT ROOM", "HIGH BAY", "TAMARACK", "HALO OPS"))))
circled = ("".join(f'<path d="M{150+(i//7)*176} {132+(i%7)*9}h{110+(i*23)%44}" stroke="#b9c0c6" stroke-width="2.4" stroke-linecap="round"/>' for i in range(14))
           + f'<ellipse cx="208" cy="141" rx="64" ry="6.5" fill="none" stroke="{RED}" stroke-width="1.6"/><ellipse cx="386" cy="168" rx="66" ry="6.5" fill="none" stroke="{RED}" stroke-width="1.6"/>'
           + f'<ellipse cx="200" cy="177" rx="58" ry="6.5" fill="none" stroke="{RED}" stroke-width="1.6"/>')
A["f3-lesson"] = svg("f3-lesson", office_wall("#c9ccc6", 118, "#5a5f66")
                     + c3_clock(420, 14, "STATION GMT", "04:10") + c3_clock(526, 14, "CENTENNIAL MST", "21:10")
                     + monitor(40, 10, 160, 100, thermal_mini, stand=False) + monitor(214, 10, 160, 100, loop, stand=False)
                     + f'<circle class="blink" cx="362" cy="22" r="3" fill="{GRN}"/>'
                     + f'<rect y="110" width="{W}" height="10" fill="#3a3f46"/><rect y="118" width="{W}" height="102" fill="#8a8f94"/><path d="M0 118H640" stroke="#6b7177" stroke-width="3"/>'
                     + "".join(f'<rect x="{140+k*4}" y="{122-k*3}" width="340" height="96" fill="{("#f4f1e8", "#fbfaf6", "#ece8de")[k%3]}" stroke="#d2ccbe" stroke-width=".8" transform="rotate(-2 310 170)"/>' for k in range(3))
                     + f'<g transform="rotate(-2 310 170)"><text x="150" y="124" {FONT} font-size="7" fill="{NAVY}">OCSC  HEARTH STAND ALONE REQUIREMENTS  140</text>{circled}</g>'
                     + f'<path d="M470 204L540 178" stroke="{RED}" stroke-width="6" stroke-linecap="round"/><path d="M537 179L546 176" stroke="#2b2b2b" stroke-width="6"/>'
                     + f'<g transform="translate(70 168)"><path d="M-26 0Q-26 -28 0 -28Q26 -28 26 0" stroke="#2b2f36" stroke-width="5" fill="none"/><rect x="-32" y="-8" width="13" height="22" rx="5" fill="#2b2f36"/><rect x="19" y="-8" width="13" height="22" rx="5" fill="#2b2f36"/><path d="M-26 12Q-24 30 -6 32" stroke="#2b2f36" stroke-width="2" fill="none"/></g>'
                     + paper_cup(590, 206, .9) + steam(584, 160, 2))

# s1 A hundred and forty lines: 0340 at the galley table. Pruitt's email open on Nadia's tablet, the first six of the hundred and forty
# lines under it, her hand in a spare sock on the edge of the screen, a coffee pouch velcroed to the table, the rail she hooks her knees
# under. One light strapped to the rail above. HEARTH is cold all day now.
plist = (f'<rect width="300" height="138" fill="#f6f8fa"/><rect width="300" height="20" fill="{NAVY}"/><text x="8" y="14" {FONT} font-size="9.5" fill="#fff">FROM: D. PRUITT, OCSC  ·  0340</text>'
         + c3_rows(8, 38, PRUITT[:5] + ("6  The crew shall reach the lifeboat from any", "    quarter within 60 s."), 8.6, 13.5) + f'<text x="8" y="132" {FONT} font-size="8.6" fill="#7d8790">...  140</text>')
A["f3s1"] = svg("f3s1", c1_wall("f3s1", red=False) + c3_galley()
                + c1_beam(330, 0, 330, 172, 300, ".07", pool=False) + f'<ellipse cx="330" cy="176" rx="200" ry="12" fill="#fff4d0" opacity=".1"/>'
                + f'<rect x="300" y="2" width="44" height="16" rx="5" fill="#2b2f36"/><rect x="290" y="6" width="64" height="5" rx="2" fill="#55504a"/>'
                + c3_tablet(168, 26, 300, 138, plist)
                + c1_hand(196, 190, rot=-40, s=.85, sleeve="#4f5f74", skin=sock)
                + c3_pouch(560, 118, 6)
                + f'<path d="M20 204H150" stroke="{ALU3}" stroke-width="7" stroke-linecap="round"/>')

# s3 Three things to open it (flashback): week five in the pressure test cell. The old cargo leak fixture on Tiago's blue stand with
# the little steel lid seated at its stop, the clamp pin pulled and hanging on Odette's lanyard, all of it behind a clear polycarbonate
# shield. On the cell's whiteboard Tiago's sums: the lid, about 100 kilos, and HEARTH's hatch, boxed at 8 tonnes. The valve panel and
# its lockout tags by the door. The lanyard and the tags stir.
A["f3s3"] = svg("f3s3", test_cell("f3s3", floor_y=176)
                + whiteboard(24, 30, 170, 104, f'<text x="38" y="58" {HAND} font-size="11" fill="{NAVY}">LID 30 cm</text><text x="38" y="76" {HAND} font-size="11" fill="{NAVY}">1/7 atm  ~100 kg</text>'
                             f'<path d="M36 86H180" stroke="#9aa4ad" stroke-width="1.2"/><text x="36" y="112" {HAND} font-size="12" fill="{NAVY}">HATCH</text>'
                             f'<text x="145" y="114" text-anchor="middle" {HAND} font-size="12" fill="{RED}">8 TONNES</text><rect x="104" y="96" width="82" height="24" fill="none" stroke="{RED}" stroke-width="2"/>')
                + valve_panel(480, 40, 120, 80) + lockout_tags(492, 124, 6, 18)
                + f'<path d="M480 104H420V150H372" stroke="#7d868f" stroke-width="5" fill="none"/>'
                + test_stand(320, 192, 150, 22)
                + f'<rect x="270" y="122" width="100" height="48" rx="4" fill="#7d868f"/><rect x="262" y="114" width="116" height="12" rx="3" fill="#9aa3ab"/>'
                + "".join(f'<circle cx="{270+k*14}" cy="120" r="2" fill="#5b636b"/>' for k in range(8))
                + f'<rect x="292" y="104" width="56" height="12" rx="3" fill="#5b636b"/><rect x="296" y="100" width="48" height="6" rx="2" fill="#6b747c"/>'
                + f'<rect x="352" y="104" width="12" height="10" rx="2" fill="#3a3f46"/>'
                + f'<g class="sway" style="--o:366px 108px"><path d="M366 108Q380 130 372 150" stroke="#e2a531" stroke-width="2.2" fill="none"/><rect x="366" y="148" width="14" height="4" rx="2" fill="#c9ccd1" transform="rotate(30 373 150)"/></g>'
                + f'<rect x="214" y="36" width="212" height="146" fill="#d6ecf6" opacity=".22"/><rect x="214" y="36" width="212" height="146" fill="none" stroke="#9aa4ad" stroke-width="4"/>'
                + f'<path d="M232 50L268 86M246 46L300 100M390 120L414 144" stroke="#fff" stroke-width="3" opacity=".45"/>'
                + f'<path d="M222 182V198M418 182V198" stroke="#6b747c" stroke-width="4"/><rect x="230" y="160" width="40" height="12" rx="2" fill="#e9e6df"/><text x="250" y="169" text-anchor="middle" {FONT} font-size="6" fill="#2b2f36">SHIELD</text>')

# s4 Sixty seconds: 0520, the next night pass. HEARTH's thermal loop page on the panel forward: the exchanger outlet trend dipping to
# 3.1 and coming back up above the dashed isolate line at 2.0, quarter three's air at 14, the main valve stuck a third open and not
# answering commands. Beside it the exchanger isolate switch under its closed guard, and the flight rule placard. The trend draws.
def c3_guard(x, y, label):
    """A guarded toggle switch, guard down: a yellow and black striped cover over the switch."""
    return (f'<rect x="{x-30}" y="{y-40}" width="60" height="80" rx="6" fill="#3a3f48"/><circle cx="{x}" cy="{y+4}" r="9" fill="#9aa3ab"/>'
            f'<defs><pattern id="c3gd{x}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="#e2a531"/><rect x="5" width="5" height="10" fill="#2b2f36"/></pattern></defs>'
            f'<rect x="{x-20}" y="{y-24}" width="40" height="52" rx="5" fill="url(#c3gd{x})" opacity=".92"/><rect x="{x-20}" y="{y-24}" width="40" height="52" rx="5" fill="none" stroke="#e2a531" stroke-width="2"/>'
            f'<text x="{x}" y="{y+56}" text-anchor="middle" {FONT} font-size="9.5" fill="#e9e6df">{label}</text>')
A["f3s4"] = svg("f3s4", c1_wall("f3s4", red=False)
                + f'<rect x="70" y="30" width="370" height="168" rx="10" fill="#3a3f48"/><rect x="80" y="40" width="350" height="20" rx="3" fill="#e9e6df"/>'
                + f'<text x="255" y="54" text-anchor="middle" {FONT} font-size="10.5" fill="#2b2f36">THERMAL LOOP</text>'
                + f'<rect x="84" y="68" width="190" height="120" rx="3" fill="#16202a"/>'
                + f'<path d="M92 160H268" stroke="{RED}" stroke-width="1.4" stroke-dasharray="5 4"/><text x="268" y="155" text-anchor="end" {FONT} font-size="7" fill="{RED}">ISOLATE 2.0</text>'
                + f'<path class="draw" d="M92 86C128 90 150 140 176 146C196 150 214 116 268 104" stroke="#7fe0a0" stroke-width="2" fill="none"/>'
                + f'<circle cx="176" cy="146" r="2.6" fill="#7fe0a0"/><text x="176" y="138" text-anchor="middle" {MONO} font-size="8" fill="#7fe0a0">3.1</text>'
                + f'<text x="92" y="182" {FONT} font-size="7" fill="#9aa3ab">EXCH OUTLET, NIGHT PASS</text>'
                + "".join(f'<text x="286" y="{82+i*30}" {FONT} font-size="8.5" fill="#c9ccd1">{lab}</text><rect x="352" y="{68+i*30}" width="70" height="20" rx="2" fill="#1c2a22"/>'
                          f'<text x="418" y="{83+i*30}" text-anchor="end" {MONO} font-size="11" fill="{c}">{v}</text>'
                          for i, (lab, v, c) in enumerate((("EXCH OUT C", "3.4", "#7fe0a0"), ("QTR 3 AIR C", "14.0", "#e2a531"), ("MAIN VALVE", "33%", "#e2a531"), ("VALVE CMD", "NO RESP", "#e2a531"))))
                + c3_guard(520, 92, "EXCH ISOLATE")
                + f'<rect x="466" y="164" width="108" height="30" rx="3" fill="#e9e6df"/><text x="520" y="176" text-anchor="middle" {FONT} font-size="7" fill="#2b2f36">FLIGHT RULE</text>'
                + f'<text x="520" y="188" text-anchor="middle" {FONT} font-size="7.5" fill="#2b2f36">ISOLATE AT 2.0 C</text>'
                + c1_beam(640, 10, 250, 120, 120, ".06"))

# s5 Independent of what: 0700 at the galley table, breakfast. Morning cabin light and Earth in HEARTH's one small galley window. Nadia's
# tablet with line one highlighted, Tess's copy open across the table, Abe's hand opening a tortilla, two drink pouches.
pl1 = (f'<rect width="230" height="104" fill="#f6f8fa"/><rect width="230" height="18" fill="{NAVY}"/><text x="7" y="13" {FONT} font-size="9" fill="#fff">OCSC STAND ALONE  ·  140</text>'
       + c3_rows(8, 36, PRUITT[:4], 7.6, 15, hl=0))
tess = (f'<rect width="120" height="80" fill="#f6f8fa"/><rect width="120" height="14" fill="{NAVY}"/><text x="5" y="10" {FONT} font-size="7" fill="#fff">OCSC  ·  140</text>'
        + "".join(f'<rect x="6" y="{22+k*11}" width="{70+(k*17)%36}" height="3.5" fill="#b9c0c6"/>' for k in range(5)))
tortilla = (f'<g class="sway" style="--o:420px 120px"><g transform="translate(420 112) rotate(-12)"><ellipse rx="38" ry="30" fill="#e9d3a2"/><ellipse rx="38" ry="30" fill="none" stroke="#d2b67a" stroke-width="2"/>'
            + "".join(f'<circle cx="{dx}" cy="{dy}" r="2.4" fill="#c79a5a" opacity=".7"/>' for dx, dy in ((-20, -8), (-6, -18), (12, -12), (24, 2), (6, 6), (-14, 12), (-26, 4), (16, 18), (-2, 22))) + '</g></g>')
A["f3s5"] = svg("f3s5", c1_wall("f3s5", red=False, base="#8b8f97", pad="#a2a6ae")
                + f'<circle cx="570" cy="62" r="44" fill="{ALU3}"/><circle cx="570" cy="62" r="36" fill="{ALU2}"/><circle cx="570" cy="62" r="29" fill="#3f86c8"/>'
                + f'<defs><clipPath id="f3s5-w"><circle cx="570" cy="62" r="29"/></clipPath></defs><g clip-path="url(#f3s5-w)"><g class="drift2"><ellipse cx="556" cy="54" rx="18" ry="5" fill="#fbfaf6" opacity=".85"/><ellipse cx="584" cy="74" rx="14" ry="5" fill="#fbfaf6" opacity=".8"/><path d="M530 84Q570 66 620 82V100H530Z" fill="#5f8f5a" opacity=".7"/></g></g>'
                + c3_galley(dark=False)
                + c3_tablet(40, 40, 230, 104, pl1, rot=-3)
                + tortilla + c1_hand(392, 174, rot=-64, s=.82, sleeve="#5a6650", skin=SKIN[0])
                + c3_tablet(476, 104, 120, 80, tess, rot=6)
                + c3_pouch(320, 150, -8, "COFFEE"))

# s7 Fifteen years of gravel (flashback): week five, the Friday, in the high bay. A sample of HEARTH's shield on the bench before it
# goes to the gas gun: a thin bumper sheet and the thicker rear wall behind it on standoffs, the gap between them, a steel rule for scale,
# a printed page of the shielding requirement, and Tiago's coffee set down beside it. Snow on the Range through the bay door.
A["f3s7"] = svg("f3s7", highbay("f3s7", floor_y=150, door=(430, 150)) + table(40, 142, 380, h=64)
                + f'<g transform="translate(120 50) scale(.8)"><path d="M70 6L160 -10V92L70 106Z" fill="{ALU2}"/><path d="M160 -10L168 -8V94L160 92Z" fill="{ALU3}"/>'
                + "".join(f'<rect x="{x}" y="{y}" width="40" height="5" rx="2" fill="#5b636b"/>' for x, y in ((30, 12), (30, 88)))
                + f'<path d="M0 16L50 6V100L0 110Z" fill="{ALU}" opacity=".94"/><path d="M50 6L54 7V101L50 100Z" fill="{ALU3}"/>'
                + "".join(f'<circle cx="{cx}" cy="{cy}" r="2.2" fill="#5b636b"/>' for cx, cy in ((8, 22), (44, 14), (8, 102), (44, 96)))
                + f'<rect x="-8" y="108" width="186" height="8" fill="#3a3f46"/><rect x="-4" y="120" width="96" height="14" rx="2" fill="#e9e6df"/><text x="44" y="130" text-anchor="middle" {FONT} font-size="7.5" fill="#2b2f36">SHIELD SAMPLE 1</text></g>'
                + f'<rect x="300" y="128" width="110" height="10" fill="#e8c84a"/>' + "".join(f'<path d="M{304+k*8} 128v{5 if k % 5 else 8}" stroke="#3a3020" stroke-width="1"/>' for k in range(13))
                + paper(300, 58, 104, 62, rot=3, lines=4, inner=f'<text x="308" y="72" {FONT} font-size="7" fill="{NAVY}">SR-092 SHIELDING</text><text x="308" y="114" {FONT} font-size="6.5" fill="#5b636b">15 YEARS IN ORBIT</text>')
                + paper_cup(72, 142, .8) + steam(68, 104, 2))

# s8 Three in three days: 1120, the bad night pass behind them. HEARTH's caution and warning panel forward, all four channels reading
# (the cabin has gone cold), the forward hatch beside it, and in the near corner the pad on Nadia's thigh: J-40 boxed, and under it in
# pencil the three boxes that quit in three days, each with the same test record.
def c3_kneepad(x, y, rot=-6):
    """The pad strapped to Nadia's thigh (f2s2's drawing), with the fan, the panel and the valve added under J-40."""
    return (f'<g transform="translate({x} {y}) rotate({rot})"><rect x="-80" y="-10" width="160" height="16" rx="4" fill="#2f3a46"/>'
            f'<rect x="-56" y="-62" width="112" height="118" rx="4" fill="#fbfaf6"/><rect x="-14" y="-68" width="28" height="10" rx="2" fill="#7a828a"/>'
            f'<text x="-46" y="-40" {HAND} font-size="13" fill="#3a3f46">J-40</text><rect x="-50" y="-54" width="44" height="19" fill="none" stroke="#3a3f46" stroke-width="1.6"/>'
            + "".join(f'<text x="-46" y="{-16+k*20}" {HAND} font-size="10.5" fill="#3a3f46">{t}</text>' for k, t in enumerate(("FAN    F-003", "C&amp;W   F-003", "VALVE  F-003")))
            + f'<path d="M30 -24Q44 2 30 34" stroke="#3a3f46" stroke-width="1.6" fill="none"/></g>')
A["f3s8"] = svg("f3s8", c1_wall("f3s8", red=False)
                + module_end(548, 112, R=82, hatch=True)
                + f'<rect x="452" y="18" width="76" height="34" rx="4" fill="#e9e6df"/><text x="490" y="33" text-anchor="middle" {FONT} font-size="9.5" fill="#2b2f36">FWD HATCH</text><text x="490" y="46" text-anchor="middle" {FONT} font-size="8.5" fill="#5b636b">TO HOUSE</text>'
                + c2_cw_panel(240, 26, blank=False, p="101.3", t="17.8")
                + c3_kneepad(120, 140, -7)
                + c1_beam(0, 0, 130, 120, 110, ".08"))

# s9 Three obvious things (flashback): week six, the Wednesday. Wes's sticky note on Nadia's keyboard, his three lines in square
# capitals. Through the glass of her office, down the hall, Amara carrying the review package in a box. The figure walks.
wes3 = (f'<g transform="rotate(-5 240 172)"><rect x="140" y="132" width="200" height="80" fill="#f4dd6b"/><rect x="140" y="132" width="200" height="8" fill="#000" opacity=".05"/>'
        + "".join(f'<text x="148" y="{152+k*13}" {FONT} font-size="8.6" fill="#3a3324">{t}</text>' for k, t in enumerate(("HATCH HANDLE ON BOTH SIDES,", "ONE HAND, NO TOOLS.", "SEAT TRACK DOWN BOTH SIDES", "OF THE AISLE FOR STOWAGE.", "ALL HARNESSES IN THE OVERHEAD."))) + '</g>')
A["f3s9"] = svg("f3s9", office_wall("#e3e3dc", 150) + f'<rect x="380" y="10" width="240" height="140" fill="#cfd8dc"/><rect x="380" y="10" width="240" height="140" fill="#a9c0cc" opacity=".25"/>'
                + f'<rect x="380" y="118" width="240" height="32" fill="#9a8e7c"/><path d="M380 10H620V150H380Z" fill="none" stroke="#8a929a" stroke-width="5"/>'
                + f'<g class="walk" style="--d:-60px">{figure(560, 140, 70, top="#2d4f7a", legs="#2b2f36", hair="#1e1a18")}<rect x="534" y="88" width="34" height="24" fill="#b8956a"/><path d="M534 96H568" stroke="#9a7a52" stroke-width="2"/></g>'
                + f'<rect y="150" width="{W}" height="70" fill="#8a7a66"/><path d="M0 150H640" stroke="#6f6252" stroke-width="3"/>'
                + f'<path d="M80 214L130 160H350L380 214Z" fill="#2b2f36"/>' + "".join(f'<rect x="{110+c*20+r*6}" y="{168+r*11}" width="16" height="8" rx="1.5" fill="#4a4f57"/>' for r in range(4) for c in range(10) if 110 + c * 20 + r * 6 < 340)
                + wes3 + mug(480, 196, "#3f7fc8", 1.0, False))

# s10 What goes in the baseline: 1520, quarter three. The access panel off the wall above Eli's bunk and floating on its tether, the
# coolant lines behind it beaded with condensation, the main valve and its little T handle override, Eli's hand in his loud blue fleece
# on the handle, the orange heater jumper he ran from HEARTH's side to the valve, his headlamp on its strap lighting the hole, and
# Tess's towel tethered by the opening. The beads glint and the towel stirs.
A["f3s10"] = svg("f3s10", c1_wall("f3s10", red=False, base="#323843", pad="#434a57") + f'<rect width="{W}" height="{H}" fill="#6f9ee0" opacity=".05"/>'
                 + f'<rect x="204" y="38" width="236" height="150" rx="10" fill="#5b636b"/><rect x="212" y="46" width="220" height="134" rx="6" fill="#1b1f25"/>'
                 + f'<path d="M212 86H432M212 138H432" stroke="#c9ccd1" stroke-width="12"/><path d="M212 86H432M212 138H432" stroke="#a9b0b8" stroke-width="2" transform="translate(0 4)"/>'
                 + "".join(f'<circle {"class=" + chr(34) + "glow" + chr(34) + " " if k % 3 == 0 else ""}cx="{220+(k*29)%206}" cy="{93+(k%2)*2 if k < 7 else 145+(k%2)*2}" r="2.2" fill="#dfeaf3" opacity=".9"/>' for k in range(14))
                 + f'<rect x="300" y="70" width="46" height="84" rx="5" fill="{ALU2}"/><rect x="306" y="56" width="34" height="18" rx="3" fill="#5b636b"/><text x="323" y="68" text-anchor="middle" {FONT} font-size="6" fill="#e9e6df">MCV</text>'
                 + f'<circle cx="323" cy="112" r="8" fill="{ALU3}"/><rect x="-22" y="-4.5" width="44" height="9" rx="3" fill="#c9ccd1" transform="translate(323 112) rotate(-28)"/><circle cx="323" cy="112" r="3" fill="#5b636b"/>'
                 + f'<rect x="342" y="140" width="14" height="10" rx="2" fill="#2b2f36"/><path d="M356 145Q420 150 470 182Q500 200 560 192" stroke="#e0702a" stroke-width="3.5" fill="none"/>'
                 + f'<rect x="556" y="180" width="40" height="24" rx="3" fill="#3a3f48"/><text x="576" y="196" text-anchor="middle" {FONT} font-size="7" fill="#e9e6df">HTR</text>'
                 + c1_hand(298, 152, rot=-58, s=.82, sleeve="#2f7fd8", skin=SKIN[1])
                 + f'<g transform="rotate(-14 104 108)"><rect x="40" y="56" width="128" height="96" rx="8" fill="#4a515e"/><rect x="48" y="64" width="112" height="80" rx="6" fill="#565d69"/>'
                 + "".join(f'<circle cx="{x}" cy="{y}" r="3" fill="#3a3f48"/>' for x, y in ((52, 68), (156, 68), (52, 140), (156, 140)))
                 + f'<rect x="62" y="80" width="84" height="16" rx="2" fill="#e9e6df"/><text x="104" y="92" text-anchor="middle" {FONT} font-size="8" fill="#2b2f36">ACCESS 3-2</text></g>'
                 + f'<path d="M168 118Q190 128 206 120" stroke="#c9ccd1" stroke-width="1.4" fill="none" stroke-dasharray="4 3"/>'
                 + f'<g transform="translate(470 74) rotate(10)"><rect x="-16" y="-8" width="32" height="16" rx="6" fill="#2b2f36"/><circle cx="-14" cy="0" r="6" fill="#55504a"/><circle cx="-14" cy="0" r="3" fill="#fff4d0"/><path d="M14 0Q40 -6 44 14" stroke="#3f7fc8" stroke-width="3" fill="none"/></g>'
                 + c1_beam(458, 72, 330, 112, 80, ".13")
                 + f'<rect x="452" y="18" width="170" height="38" rx="4" fill="#e9e6df"/><text x="537" y="33" text-anchor="middle" {FONT} font-size="8.5" fill="#2b2f36">QTR 3  MAIN COOLANT VALVE</text>'
                 + f'<text x="537" y="48" text-anchor="middle" {FONT} font-size="8" fill="#5b636b">MANUAL OVERRIDE · QUARTER TURNS</text>'
                 + f'<g class="sway" style="--o:446px 150px"><path d="M440 150V160" stroke="#c9ccd1" stroke-width="1.4"/><g transform="translate(454 186) rotate(8)"><rect x="-20" y="-24" width="40" height="46" rx="6" fill="#e8e1d2"/>'
                 + "".join(f'<path d="M-16 {-16+k*8}H16" stroke="#cfc6b4" stroke-width="2"/>' for k in range(5)) + '</g></g>')

# s11 What it touches (flashback): Friday of week six at ten, FRO's first configuration control board. Wes's three lines as three change
# requests on the wall screen, the columns for what each one touches still empty; revision C of the hatch and aisle drawing unrolled on
# the table with its notes block; the speakerphone, coffee. Snow on the Range out the window.
ccb = (f'<rect width="300" height="120" fill="#fbfcfd"/><rect width="300" height="16" fill="{NAVY}"/><text x="6" y="11.5" {FONT} font-size="8.5" fill="#fff">CONFIGURATION CONTROL BOARD  1</text>'
       + "".join(f'<text x="{x}" y="30" {FONT} font-size="6.5" fill="#5b636b">{t}</text>' for x, t in ((6, "CHANGE"), (168, "DRAWING"), (210, "MASS"), (244, "VERIFY")))
       + "".join(f'<path d="M0 {36+k*26}H300" stroke="#e1e5e8"/><text x="6" y="{52+k*26}" {FONT} font-size="7.5" fill="#2b2f36">{t}</text>'
                 + "".join(f'<rect x="{x}" y="{42+k*26}" width="30" height="14" fill="#fff" stroke="#cfd5da"/>' for x in (168, 210, 244)) for k, t in enumerate(("1  Hatch handle both sides", "2  Seat track both sides", "3  Harness in overhead channel"))))
revc = (f'<g transform="rotate(2 330 194)"><path d="M190 178L460 172L466 214L186 218Z" fill="#f4f6f8"/>'
        f'<g transform="translate(232 196) scale(.2)">{module_end(0, 0, 100, open_=False)}</g><path d="M262 186V208M300 186V208M262 197H300" stroke="{NAVY}" stroke-width="1.2"/>'
        f'<rect x="380" y="196" width="70" height="16" fill="none" stroke="{NAVY}" stroke-width="1"/><text x="386" y="207" {FONT} font-size="7" fill="{NAVY}">REV C</text>'
        + "".join(f'<path d="M316 {184+k*6}h{50+(k*13)%16}" stroke="#9aa4ad" stroke-width="1.4"/>' for k in range(4)) + '</g>')
A["f3s11"] = svg("f3s11", office_wall("#dcd8cf") + window_view("f3s11", 506, 22, 110, 84, ground="#eef1f3")
                 + f'<rect x="130" y="14" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(150 24)">{ccb}</g>'
                 + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                 + revc + f'<path d="M494 194L510 184H532L546 194Z" fill="#2b2f36"/><circle cx="520" cy="188" r="3" fill="{GRN}" class="blink"/>'
                 + paper_cup(120, 206, .8) + paper_cup(160, 210, .8) + mug(590, 210, "#c0473b", .9))

# s12 Where the numbers live: 1830 at the galley table, the outlet holding. Nadia's tablet with the trace: three boxes from three
# suppliers, the fan, the caution panel's channel and the valve, all closing on one record, TVAC-F-003, ACCEPTED, and under it the
# chamber's own files for cycles 1 to 14, not yet seen. One light on the rail.
def c3_box(x, y, w, h, a, b="", fill="#dfe9f2", ink=NAVY, dash=False):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{fill}" stroke="{ink}" stroke-width="1.2"{" stroke-dasharray=" + chr(34) + "4 3" + chr(34) if dash else ""}/>'
    out += f'<text x="{x+w/2}" y="{y+h/2+(-1 if b else 3)}" text-anchor="middle" {FONT} font-size="8" fill="{ink}">{a}</text>'
    if b:
        out += f'<text x="{x+w/2}" y="{y+h/2+10}" text-anchor="middle" {FONT} font-size="7" fill="{ink}">{b}</text>'
    return out
tr = (f'<rect width="300" height="138" fill="#f6f8fa"/><rect width="300" height="20" fill="{NAVY}"/><text x="8" y="14" {FONT} font-size="9.5" fill="#fff">TRACE  ·  VERIFICATION CLOSURE</text>'
      + c3_box(10, 30, 104, 24, "HYGIENE FAN ASSY") + c3_box(10, 62, 104, 24, "C&amp;W PANEL") + c3_box(10, 94, 104, 24, "MAIN COOLANT VALVE")
      + "".join(f'<path d="M114 {y}C140 {y} 150 66 170 66" stroke="#7d8a97" stroke-width="1.4" fill="none"/>' for y in (42, 74, 106))
      + c3_box(170, 48, 120, 36, "TVAC-F-003", "ACCEPTED", fill="#e4efe2", ink="#2f5a3a")
      + f'<path d="M230 84V98" stroke="{RED}" stroke-width="1.4" stroke-dasharray="3 2"/>'
      + c3_box(170, 98, 120, 32, "CHAMBER FILES", "CYCLES 1 TO 14  ?", fill="#fbf1ef", ink=RED, dash=True))
A["f3s12"] = svg("f3s12", c1_wall("f3s12", red=False) + c3_galley()
                 + c1_beam(330, 0, 330, 172, 300, ".07", pool=False)
                 + f'<rect x="300" y="2" width="44" height="16" rx="5" fill="#2b2f36"/><rect x="290" y="6" width="64" height="5" rx="2" fill="#55504a"/>'
                 + c3_tablet(160, 26, 300, 138, tr, rot=-2)
                 + c3_pouch(84, 118, -6) + f'<path d="M490 204H620" stroke="{ALU3}" stroke-width="7" stroke-linecap="round"/>')

# End, four still warm: 2250 in quarter four. The bunk under its reading light, Rosie's purple rocket velcroed by the pillow, the smoke
# detector over the pillow with its green light, and Nadia's tablet with Jun's list: twelve items aboard closed on TVAC-F-003, the last
# line the detector over her head. The green light blinks.
jun12 = ("HYGIENE FAN ASSY", "CAUTION AND WARNING PANEL", "MAIN COOLANT VALVE", "BYPASS COOLANT VALVE", "CABIN FAN 1", "CABIN FAN 2",
         "GALLEY HEATER CONTROLLER", "LIGHTING CONTROLLER", "SMOKE DETECTOR HEAD, QTR 1", "SMOKE DETECTOR HEAD, QTR 2", "SMOKE DETECTOR HEAD, QTR 3", "SMOKE DETECTOR HEAD, QTR 4")
lst = (f'<rect width="290" height="124" fill="#f6f8fa"/><rect width="290" height="19" fill="{NAVY}"/><text x="7" y="13.5" {FONT} font-size="8.6" fill="#fff">ITEMS ABOARD, CLOSED ON TVAC-F-003: 12</text>'
       + "".join((f'<rect x="{144*(i//6)+3}" y="{24+(i%6)*16}" width="140" height="13" fill="#f4e66b" opacity=".85"/>' if i == 11 else '')
                 + f'<text x="{144*(i//6)+6}" y="{34+(i%6)*16}" {FONT} font-size="7.3" fill="#2b2f36">{t}</text>' for i, t in enumerate(jun12)))
A["f3-end"] = svg("f3-end", c11_quarter("f3-end", night=True, photo=False, detector=True) + rosie
                  + f'<circle class="glow" cx="122" cy="72" r="16" fill="{GRN}" opacity=".12"/>'
                  + c3_tablet(280, 26, 290, 124, lst, rot=-3)
                  + f'<path d="M300 150L540 140V170L300 176Z" fill="#cfe0f2" opacity=".05"/>')

# ---------------------------------------------------------------- Chapter 4
# Chapter 4 (redrawn 2026-12-14 for the commissioning frame). Flight day 4, Deaf: the house drops command and data string B overnight,
# its rebuilt alarm table sends HEARTH's alarms to a panel in the sealed attic, and for forty one minutes HEARTH's caution and warning
# panel tells no one. The present is aboard all day (the panel by the forward hatch, the galley table, Jun on FRO's loop on Nadia's
# tablet, the aft hatch into the Keel, the aisle and its four curtains, the air rack behind the galley wall); the flashbacks are weeks 6
# to 9 of the build on the ground, February into early March in Centennial (snow on the peaks): Wes's desk, the big conference room,
# Jun's desk, the video wall, Nadia's desk. Aboard pictures keep ch1 to ch3's look: the padded wall, one light source, no fire, nobody
# hurt.
# Keys: f4-lesson (the air museum at old Lowry, Colleen's Saturday story, unchanged), f4s1 (aboard), f4s2, f4s3 (ground), f4s4, f4s5
# (aboard), f4s7, f4s8 (ground), f4s10, f4s11 (aboard), f4s12 (ground), f4-end (aboard).
# Skipped: f4s6 (three owners' rules spoken on three loops: the comm panel is f1s2's drawing and the open hatch f2s6's, so a picture
# adds nothing) and f4s9 (who walks Halo's board through it is a choice between voices on a loop; the bracket Ansel asks about is
# outside the hull, where nobody aboard can see it, and his lights are already f4s8's).

def c4_wire_bundle(x0, y0, x1, y1, n=7, sag=26):
    """A harness bundle running between two points, wires fanning at the ends, each with a white tag."""
    out = ""
    for i in range(n):
        dy = (i - n / 2) * 2.2
        out += f'<path d="M{x0} {y0+dy*2}Q{(x0+x1)/2} {(y0+y1)/2+sag+dy} {x1} {y1+dy*2}" stroke="{("#c0473b", "#e8e6e0", "#3f7fc8", "#2b2b2b", "#e0b25c", "#5fa37a", "#8a5bb5")[i%7]}" stroke-width="2.2" fill="none"/>'
        out += f'<rect x="{x1-4}" y="{y1+dy*2-2}" width="8" height="4" fill="#f6f4ee"/><rect x="{x0-4}" y="{y0+dy*2-2}" width="8" height="4" fill="#f6f4ee"/>'
    return out


def c4_trainer(x, y, s=1.0):
    """A retired two seat jet trainer, side view, nose left, gray paint, canopy closed, gear down. No markings."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-150 10Q-150 0 -120 -4L-60 -14Q-20 -30 30 -24L130 -16L170 -54H184L178 -12L190 -6V8L120 14L-110 18Q-150 18 -150 10Z" fill="#9aa3ab"/>'
            f'<path d="M-70 -14Q-50 -40 -10 -40Q20 -38 34 -24Z" fill="#2c3a46" opacity=".85"/><path d="M-40 -38L-38 -20M-6 -40L-4 -22" stroke="#9aa3ab" stroke-width="2"/>'
            f'<path d="M-20 8L60 4L110 26L20 26Z" fill="#8a939b"/><path d="M150 -10L190 -14V-6L150 -2Z" fill="#8a939b"/>'
            f'<path d="M-100 18V40M40 20V42" stroke="#5a5f66" stroke-width="4"/><circle cx="-100" cy="44" r="7" fill="#1e1a18"/><circle cx="40" cy="46" r="8" fill="#1e1a18"/>'
            f'<rect x="-34" y="-8" width="56" height="22" fill="#3b444c"/></g>')


def c4_msg(x, y, w, rows, size=9.5):
    """The message line on HEARTH's caution and warning panel, drawn on top of c2_cw_panel: a dark strip, one line per row,
    rows = ((text, colour), ...). The panel works out what's wrong and writes it here; the tones come from somewhere else."""
    h = 8 + len(rows) * (size + 6)
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h:.0f}" rx="4" fill="#1b1f25" stroke="#3a3f48" stroke-width="3"/>'
    for i, (t, col) in enumerate(rows):
        out += f'<text x="{x+8}" y="{y+(i+1)*(size+6):.1f}" {MONO} font-size="{size}" fill="{col}">{t}</text>'
    return out


def c4_speaker(x, y, r=16, label="TONE", cls=""):
    """A round tone speaker grille on HEARTH's wall, with its label under it. cls="glow" when it's sounding."""
    holes = "".join(f'<circle cx="{x+dx}" cy="{y+dy}" r="{max(1.0, r/10):.1f}" fill="#23262d"/>'
                    for dx in range(-r + 4, r - 3, max(3, r // 3)) for dy in range(-r + 4, r - 3, max(3, r // 3)) if dx * dx + dy * dy < (r - 4) ** 2)
    out = f'<circle cx="{x}" cy="{y}" r="{r}" fill="#4a515e" stroke="#3a3f48" stroke-width="{max(1.5, r/6):.1f}"/>{holes}'
    if cls:
        out += f'<circle class="{cls}" cx="{x}" cy="{y}" r="{r+3}" fill="none" stroke="#fff4d0" stroke-width="1.5" opacity=".5"/>'
    if label:
        out += f'<text x="{x}" y="{y+r+10}" text-anchor="middle" {FONT} font-size="7.5" fill="#9aa3ab">{label}</text>'
    return out


def c4_light():
    """The light strapped to the rail over the galley table (f1s11, f3s1), and its wide soft beam."""
    return (c1_beam(330, 0, 330, 172, 300, ".07", pool=False)
            + f'<rect x="300" y="2" width="44" height="16" rx="5" fill="#2b2f36"/><rect x="290" y="6" width="64" height="5" rx="2" fill="#55504a"/>')


# Lesson: a Saturday at the air museum at old Lowry, the story Colleen tells on FRO's loop at twenty to seven. A retired jet trainer in
# the museum hangar with an access panel off its side, a wrist thick wire bundle running behind it, every wire tagged at both ends, the
# panel and its screws on a moving blanket. Unchanged from the first drawing: it's still her Saturday. The hangar lights breathe.
A["f4-lesson"] = svg("f4-lesson", f'<rect width="{W}" height="{H}" fill="#d9d6cc"/>' + "".join(f'<path d="M{x} 0V150" stroke="#c9c5ba" stroke-width="2"/>' for x in range(20, 640, 40))
                     + "".join(f'<path d="M{x} 0L{x+80} 34L{x+160} 0" stroke="#7a7f86" stroke-width="3" fill="none"/>' for x in range(-40, 640, 160))
                     + "".join(f'<ellipse class="glow" cx="{x}" cy="38" rx="14" ry="4" fill="#fff6dc"/>' for x in (120, 320, 520))
                     + f'<rect y="150" width="{W}" height="70" fill="#8a8a82"/><path d="M0 150H640" stroke="#6f6f68" stroke-width="2"/>'
                     + c4_trainer(330, 126, 1.6)
                     + f'<g transform="translate(330 126) scale(1.6)">{c4_wire_bundle(-30, -2, 18, -2, 7, 4)}</g>'
                     + f'<path d="M80 196L240 192L250 214L70 216Z" fill="#3f6a8a"/><rect x="130" y="186" width="80" height="30" rx="2" fill="#9aa3ab" transform="rotate(-3 170 200)"/>'
                     + "".join(f'<circle cx="{150+k*12}" cy="206" r="1.8" fill="#5b636b"/>' for k in range(4))
                     + f'<rect x="520" y="164" width="60" height="22" fill="#b9a383"/><text x="550" y="179" text-anchor="middle" {FONT} font-size="7" fill="#3a3020">DO NOT TOUCH</text><path d="M530 186V208M570 186V208" stroke="#5a4a3a" stroke-width="3"/>')

# s1 Verbs, not boxes: ten past five, HEARTH. The caution and warning panel by the forward hatch, the galley heater's caution still on
# its message line in amber, all four channels reading. Beside it Nadia's tablet with Jun on FRO's loop: the alarm path from the model,
# box after box in order, each one GOOD. The galley light on the rail; the panel's lamp blinks.
c4_path = ("4 DETECTOR HEADS, CABIN SENSORS", "C&amp;W PANEL, HEARTH", "DATA JUMPER, VESTIBULE", "HOUSE COMPUTERS", "SPEAKERS, EVERY MODULE")
c4_good = (f'<rect width="300" height="138" fill="#f6f8fa"/><rect width="300" height="19" fill="{NAVY}"/><text x="8" y="13.5" {FONT} font-size="8.8" fill="#fff">FRO LOOP  ·  JUN  ·  ALARM PATH, FROM THE MODEL</text>'
           + "".join(f'<rect x="12" y="{26+i*22}" width="206" height="17" rx="3" fill="#dfe9f2" stroke="{NAVY}" stroke-width="1"/><text x="19" y="{38.5+i*22}" {FONT} font-size="8.6" fill="{NAVY}">{t}</text>'
                     f'<circle cx="234" cy="{34.5+i*22}" r="4.2" fill="{GRN}"/><text x="244" y="{38.5+i*22}" {FONT} font-size="8.6" fill="#2f5a3a">GOOD</text>'
                     + (f'<path d="M115 {43+i*22}v5" stroke="#7d8a97" stroke-width="1.6"/>' if i < 4 else '') for i, t in enumerate(c4_path)))
A["f4s1"] = svg("f4s1", c1_wall("f4s1", red=False)
                + c4_light()
                + c4_msg(30, 20, 190, (("GALLEY HEATER OVERTEMP", "#e2a531"),))
                + c2_cw_panel(30, 48, blank=False, p="101.3", t="18.2")
                + f'<circle class="blink" cx="208" cy="58" r="3" fill="{GRN}"/>'
                + c3_tablet(268, 34, 300, 138, c4_good, rot=-2))

# s2 Revision C (flashback): a quarter past eight on the Friday of week six, Wes's desk by the windows. Revision C spread over his
# keyboard, the hatch section and note eight's seat track down both sides of the aisle, his bent pressure vessel test coupon holding a
# corner, a breakfast burrito in its foil, the structures schedule on both screens with the frame release two weeks out, and pinned
# over the desk the photo of the 2019 cargo module in the test cell. Snow on the Range out the window.
c4_sched = (f'<rect width="142" height="84" fill="#fbfcfd"/><rect width="142" height="11" fill="#5b636b"/><text x="4" y="8.5" {FONT} font-size="6.5" fill="#fff">STRUCTURES SCHEDULE</text>'
            + "".join(f'<rect x="{8+(i*23)%40}" y="{17+i*10}" width="{44+(i*31)%50}" height="6" rx="1.5" fill="{("#7d9ab8", "#9ab09a", "#b8a27d")[i%3]}"/>' for i in range(6)))
c4_sched2 = c4_sched + f'<path d="M100 76l5 -5l5 5l-5 5z" fill="{RED}"/><text x="96" y="79" text-anchor="end" {FONT} font-size="6" fill="{RED}">FRAME DWGS</text>'
c4_revc = (f'<g transform="rotate(-3 380 176)"><rect x="236" y="124" width="300" height="104" fill="#f4f6f8" stroke="#c9d1d8" stroke-width="1.5"/>'
           f'<g transform="translate(296 172) scale(.36)">{module_end(0, 0, 100, open_=False)}</g>'
           f'<path d="M270 136V208M322 136V208" stroke="{NAVY}" stroke-width="1" stroke-dasharray="3 2"/><path d="M262 206H330" stroke="{NAVY}" stroke-width="3"/>'
           f'<text x="356" y="146" {FONT} font-size="8" fill="{NAVY}">SECTION A-A</text>'
           f'<text x="356" y="166" {FONT} font-size="7.6" fill="{NAVY}">NOTE 8  SEAT TRACK</text><text x="356" y="178" {FONT} font-size="7.6" fill="{NAVY}">BOTH SIDES OF AISLE</text>'
           f'<rect x="462" y="194" width="66" height="26" fill="none" stroke="{NAVY}" stroke-width="1.2"/><text x="470" y="212" {FONT} font-size="11" fill="{NAVY}">REV C</text></g>')
c4_coupon = f'<g transform="translate(510 120) rotate(24)"><path d="M0 0H40V8L22 30L40 52V60H0V52L18 30L0 8Z" fill="{ALU2}" stroke="{ALU3}" stroke-width="1.5"/></g>'
c4_burrito = (f'<g transform="translate(586 186) rotate(-14)"><rect x="-34" y="-13" width="58" height="26" rx="12" fill="#c9ccd1"/><path d="M-30 -8L18 -10M-28 6L20 4" stroke="#e9ecef" stroke-width="2"/>'
              f'<ellipse cx="26" cy="0" rx="10" ry="12" fill="#e8c98e"/><ellipse cx="27" cy="0" rx="6" ry="8" fill="#b9733e"/><circle cx="25" cy="-3" r="2" fill="#6f8f3a"/></g>')
c4_photo = (f'<g transform="rotate(-4 222 46)"><rect x="196" y="24" width="56" height="42" fill="#fbfaf6"/><rect x="199" y="27" width="50" height="30" fill="#5a5f66"/>'
            f'<rect x="208" y="36" width="30" height="15" rx="6" fill="{ALU2}"/><rect x="236" y="38" width="5" height="11" fill="{ALU3}"/><rect x="199" y="51" width="50" height="6" fill="#3f6fb8"/>'
            f'<circle cx="224" cy="25" r="2.4" fill="{RED}"/></g>')
A["f4s2"] = svg("f4s2", office_wall("#e3e3dc", 150) + window_view("f4s2", 20, 20, 150, 104, ground="#eef1f3")
                + c4_photo
                + monitor(268, 14, 150, 92, c4_sched) + monitor(428, 14, 150, 92, c4_sched2)
                + f'<path d="M0 142H640V220H0Z" fill="#8a7a66"/><path d="M0 142H640" stroke="#6f6252" stroke-width="3"/>'
                + f'<path d="M262 196L292 150H520L540 196Z" fill="#2b2f36"/>'
                + c4_revc + c4_coupon + c4_burrito)

# s3 Where each one lives (flashback): the end of week seven, the big conference room, the old lighting company's wiring diagram still
# ghosted under the whiteboard. Jun's allocation in marker: detect to the heads and sensors, decide to HEARTH's panel, warn the crew
# to the host, and egress with only a question mark. Jun's laptop on the table with the same row typed into the model. Snow outside.
c4_ghost = (f'<g stroke="#8a929a" stroke-width="2" fill="none" opacity=".18"><circle cx="400" cy="66" r="22"/><path d="M400 44V30M384 82L366 110M416 82L434 110M378 66H330M422 66H470"/>'
            f'<rect x="324" y="110" width="56" height="28"/><rect x="420" y="110" width="56" height="28"/><path d="M120 150H470"/></g>')
c4_alloc = (f'<g {HAND} fill="{NAVY}"><text x="86" y="50" font-size="12" fill="#5b636b">FUNCTION</text><text x="236" y="50" font-size="12" fill="#5b636b">ELEMENT</text>'
            f'<text x="86" y="76" font-size="13">DETECT</text><text x="236" y="76" font-size="13">HEADS, SENSORS</text>'
            f'<text x="86" y="100" font-size="13">DECIDE</text><text x="236" y="100" font-size="13">HEARTH PANEL</text>'
            f'<text x="86" y="124" font-size="13">WARN THE CREW</text><text x="236" y="124" font-size="13">HOST</text>'
            f'<text x="86" y="148" font-size="13">EGRESS</text><text x="236" y="148" font-size="15">?</text></g>'
            f'<path d="M82 56H420" stroke="#5b636b" stroke-width="1.4"/><path class="draw" d="M206 70L226 70M206 94L226 94M206 118L226 118M206 142L226 142" stroke="{NAVY}" stroke-width="1.6"/>')
c4_row = (f'<rect width="100" height="64" fill="#f7f9fb"/><rect width="100" height="10" fill="{NAVY}"/><text x="4" y="7.6" {FONT} font-size="6" fill="#fff">ALLOCATION</text>'
          + "".join(f'<text x="5" y="{22+i*11}" {FONT} font-size="6.2" fill="#2b2f36">{a}</text><text x="56" y="{22+i*11}" {FONT} font-size="6.2" fill="{NAVY}">{b}</text>' for i, (a, b) in enumerate((("DETECT", "HEADS"), ("DECIDE", "PANEL"), ("WARN", "HOST"))))
          + f'<rect x="2" y="37" width="96" height="10" fill="#f4e66b" opacity=".6"/><rect class="cursor" x="80" y="38" width="1.4" height="8" fill="#2b2f36"/>')
A["f4s3"] = svg("f4s3", office_wall("#dcd8cf") + window_view("f4s3", 510, 24, 112, 86, ground="#eef1f3")
                + whiteboard(64, 22, 420, 150, c4_ghost + c4_alloc) + table(20, 188, 600, legs=False)
                + laptop(566, 188, .72, c4_row) + mug(120, 188, "#3f7fc8", .9, False) + paper_cup(470, 188, .8))

# s4 The blank square: 0540, HEARTH. Nadia's tablet at the galley table with Jun on FRO's loop, holding up to his camera the plotter
# sheet from the build, soft at the folds: HEARTH's first N-squared diagram, eight elements on the diagonal, marked cells off it, and in
# the host station's row the one empty cell with his pencil note, host owns. His hands at the sheet's edges. The galley light on the rail.
c4_el = ("STRUCT", "AIR", "THERM", "POWER", "AVION", "FIRE", "CREW", "HOST")
c4_marks = {(0, 1), (0, 6), (1, 2), (1, 4), (1, 6), (2, 1), (2, 7), (3, 1), (3, 2), (3, 4), (3, 5), (4, 1), (4, 5), (4, 7), (5, 4), (5, 6), (6, 1), (6, 4), (7, 2), (7, 3), (7, 4)}
c4_n2 = (f'<rect width="476" height="150" fill="#2a2f38"/><rect x="34" y="10" width="408" height="138" fill="#f3efe2"/>'
         f'<path d="M238 10V148M34 79H442" stroke="#d8d1bd" stroke-width="2.5"/>'
         f'<rect width="476" height="13" fill="{NAVY}" opacity=".92"/><text x="6" y="9.6" {FONT} font-size="7.5" fill="#fff">FRO LOOP  ·  JUN  ·  CAMERA</text>')
for r in range(8):
    for c in range(8):
        x, y = 62 + c * 44, 20 + r * 15
        if r == c:
            c4_n2 += f'<rect x="{x}" y="{y}" width="44" height="15" fill="#dfe9f2" stroke="{NAVY}" stroke-width=".9"/><text x="{x+22}" y="{y+10.8}" text-anchor="middle" {FONT} font-size="7.6" fill="{NAVY}">{c4_el[r]}</text>'
        else:
            c4_n2 += f'<rect x="{x}" y="{y}" width="44" height="15" fill="#fbf9f2" stroke="#b9b4a6" stroke-width=".6"/>'
            if (r, c) in c4_marks:
                c4_n2 += f'<circle cx="{x+22}" cy="{y+7.5}" r="3.2" fill="#5b636b"/>'
c4_n2 += (f'<text x="{62+6*44+22}" y="{20+7*15+10.5}" text-anchor="middle" {HAND} font-size="8.4" fill="#6b6f75">host owns</text>'
          f'<ellipse class="glow" cx="{62+6*44+22}" cy="{20+7*15+7.5}" rx="27" ry="10" fill="none" stroke="#6b6f75" stroke-width="1.2"/>'
          + c1_hand(32, 40, rot=0, s=.62, sleeve="#5a6f86", skin=SKIN[3]) + c1_hand(444, 118, rot=180, s=.62, sleeve="#5a6f86", skin=SKIN[3]))
A["f4s4"] = svg("f4s4", c1_wall("f4s4", red=False) + c3_galley() + c4_light()
                + c3_tablet(70, 18, 476, 150, c4_n2, rot=-1)
                + c3_pouch(600, 150, 8))

# s5 Enough time: 0630, HEARTH, the house's table reloaded by hand. Nadia's tablet at the galley table with Halo's datasheet for the
# Keel's flight computer: a bar for what it carries now (guidance, power, Halo's station tones) and thirty percent spare, with HEARTH's
# alarms waiting beside it as a dashed box and a question mark, and Halo's thermal model a week away. On the right the aft hatch open
# into the Keel, its computers somewhere behind the panel lit green.
c4_bud = (f'<rect width="300" height="128" fill="#f6f8fa"/><rect width="300" height="19" fill="{NAVY}"/><text x="8" y="13.5" {FONT} font-size="8.8" fill="#fff">KEEL FLIGHT COMPUTER  ·  HALO DATASHEET</text>'
          f'<text x="12" y="36" {FONT} font-size="8" fill="#5b636b">PROCESSOR LOAD</text>'
          + "".join(f'<rect x="{12+a*2.76:.1f}" y="42" width="{w*2.76:.1f}" height="24" fill="{c}"/><text x="{12+(a+w/2)*2.76:.1f}" y="57.5" text-anchor="middle" {FONT} font-size="7.4" fill="#fff">{t}</text>'
                    for a, w, c, t in ((0, 34, "#5b7896", "GUIDANCE"), (34, 16, "#6f8a6a", "POWER"), (50, 20, "#8a6f96", "HALO TONES")))
          + f'<rect x="205.2" y="42" width="82.8" height="24" fill="#fff" stroke="#7d8a97" stroke-width="1.2" stroke-dasharray="4 3"/><text x="246.6" y="57.5" text-anchor="middle" {FONT} font-size="8.4" fill="#2f5a3a">SPARE 30%</text>'
          f'<path d="M12 70V74M288 70V74M12 72H288" stroke="#9aa4ad" stroke-width="1"/><text x="12" y="84" {FONT} font-size="7" fill="#7d8790">0</text><text x="288" y="84" text-anchor="end" {FONT} font-size="7" fill="#7d8790">100%</text>'
          f'<rect x="205.2" y="90" width="82.8" height="20" rx="3" fill="#fbf1ef" stroke="{RED}" stroke-width="1.2" stroke-dasharray="4 3"/><text x="246.6" y="104" text-anchor="middle" {FONT} font-size="8" fill="{RED}">HEARTH C&amp;W  ?</text>'
          f'<text x="12" y="104" {FONT} font-size="7.6" fill="#5b636b">THERMAL MODEL: HALO, ABOUT A WEEK</text>'
          f'<text x="12" y="120" {FONT} font-size="7" fill="#9aa4ad">SPARE IS HALO\'S FIGURE</text>')
A["f4s5"] = svg("f4s5", c1_wall("f4s5", red=False) + c3_galley()
                + c2_hatchway("f4s5", 500, 102, "keel", s=.8)
                + f'<rect x="438" y="190" width="124" height="22" rx="3" fill="#e9e6df"/><text x="500" y="205" text-anchor="middle" {FONT} font-size="8.6" fill="#2b2f36">AFT HATCH TO KEEL</text>'
                + c3_tablet(28, 34, 300, 128, c4_bud, rot=-2)
                + c1_beam(300, 0, 180, 110, 160, ".07", pool=False))

# s7 Little squares (flashback): week eight, Jun's desk. On his monitor the internal block diagram he'd just moved into the model: a block
# for each subsystem inside HEARTH's dashed boundary, small port squares on their edges and lines running port to port. The back of his
# chair in the near corner where Wes leaned, Wes's paper cup at the edge of the desk, snow out the window.
c4_ibd = (f'<rect width="292" height="142" fill="#f7f9fb"/><rect x="8" y="8" width="276" height="126" fill="none" stroke="{NAVY}" stroke-width="1.2" stroke-dasharray="5 3"/>'
          f'<text x="14" y="130" {FONT} font-size="7.5" fill="{NAVY}">ibd  HEARTH</text>')
c4_blk = [(24, 22, "AIR RACK"), (112, 22, "THERMAL"), (200, 22, "POWER"), (24, 82, "AVIONICS"), (112, 82, "C&amp;W PANEL"), (200, 82, "FIRE DET.")]
for (x, y, t) in c4_blk:
    c4_ibd += f'<rect x="{x}" y="{y}" width="70" height="32" fill="#dfe9f2" stroke="{NAVY}" stroke-width="1"/><text x="{x+35}" y="{y+19.5}" text-anchor="middle" {FONT} font-size="7.6" fill="{NAVY}">{t}</text>'
    for px, py in ((x + 67, y + 13), (x - 3, y + 13), (x + 32, y + 29), (x + 32, y - 3)):
        c4_ibd += f'<rect x="{px}" y="{py}" width="6" height="6" fill="#fff" stroke="{NAVY}" stroke-width=".9"/>'
c4_ibd += (f'<g stroke="#5b6b7b" stroke-width="1.2" fill="none"><path d="M100 38H106M188 38H194M100 98H106M188 98H194M59 60V76M147 60V76M235 60V76"/></g>'
           f'<path class="glow" d="M188 98H194" stroke="{RED}" stroke-width="2"/>')
A["f4s7"] = svg("f4s7", office_wall("#dfe3e2") + window_view("f4s7", 30, 24, 130, 86, ground="#eef1f3")
                + monitor(196, 10, 300, 150, c4_ibd, stand=False) + f'<rect x="338" y="160" width="16" height="12" fill="#2b2f36"/>'
                + table(0, 172, 640, legs=False) + f'<rect x="290" y="182" width="120" height="11" rx="3" fill="#3a3f46"/>'
                + paper_cup(570, 172, .9)
                + f'<rect x="58" y="150" width="108" height="76" rx="14" fill="#3b4450"/><rect x="66" y="158" width="92" height="60" rx="10" fill="#465060"/>')

# s8 Five pictures (flashback): that same week, the walkthrough. The video wall split in two: Halo's walkthrough list, who wants to see
# what (Helen, how a crew moves; OCSC, the hazard controls; the station integrators, interfaces; Tiago, his test ports), and on the
# other half Ansel Teague's dim room on the ground, three screens behind him, one with the arm's camera on a grapple target and a glare
# beside it, his headset pushed down around his neck, the picture cut off at the chin. Revision C rolled up on the table.
c4_walk = (f'<rect width="286" height="124" fill="#fbfcfd"/><rect width="286" height="18" fill="{NAVY}"/><text x="7" y="12.6" {FONT} font-size="8.4" fill="#fff">HALO  ·  ARCHITECTURE WALKTHROUGH</text>'
           + "".join(f'<text x="10" y="{38+i*22}" {FONT} font-size="8.4" fill="#2b2f36">{a}</text><text x="276" y="{38+i*22}" text-anchor="end" {FONT} font-size="8.4" fill="{NAVY}">{b}</text><path d="M10 {44+i*22}H276" stroke="#e1e5e8"/>'
                     for i, (a, b) in enumerate((("HELEN", "HOW A CREW MOVES"), ("OCSC OBSERVER", "HAZARD CONTROLS"), ("STATION INTEGRATORS", "INTERFACES"), ("TIAGO", "TEST PORTS")))))
c4_arm = (f'<rect width="232" height="124" fill="#1c2430"/>'
          + "".join(f'<rect x="{12+k*72}" y="12" width="64" height="44" fill="#2a3a4c"/>' for k in range(3))
          + f'<rect x="84" y="12" width="64" height="44" fill="#0f141b"/><circle cx="112" cy="34" r="11" fill="none" stroke="#c9ccd1" stroke-width="2"/><path d="M112 26V42M104 34H120" stroke="#c9ccd1" stroke-width="2"/>'
          f'<circle class="shine" cx="132" cy="28" r="7" fill="#fff6dc"/><circle cx="132" cy="28" r="13" fill="#fff6dc" opacity=".25"/>'
          + "".join(f'<path d="M{18+k*144} 44l12-10l10 6l14-14" stroke="#7fb0d0" stroke-width="1.4" fill="none"/>' for k in range(2))
          + f'<path d="M50 124Q54 92 96 86H136Q178 92 182 124Z" fill="#3a4a5a"/><rect x="104" y="72" width="24" height="18" fill="{SKIN[1]}"/><path d="M104 72H128" stroke="#1c2430" stroke-width="0"/>'
          f'<path d="M92 92Q116 108 140 92" stroke="#2b2f36" stroke-width="5" fill="none"/><rect x="84" y="86" width="14" height="16" rx="5" fill="#2b2f36"/><rect x="134" y="86" width="14" height="16" rx="5" fill="#2b2f36"/>'
          f'<rect x="0" y="0" width="232" height="9" fill="#000" opacity=".35"/><text x="6" y="7" {FONT} font-size="6" fill="#c9ccd1">ARM  ·  A. TEAGUE</text>'
          f'<rect y="66" width="232" height="6" fill="#1c2430"/>')
A["f4s8"] = svg("f4s8", office_wall("#d6d2c8", 172, "#6f6458") + f'<rect x="54" y="18" width="532" height="140" rx="4" fill="#23272d"/>'
                + f'<g transform="translate(62 26)">{c4_walk}</g><g transform="translate(346 26)">{c4_arm}</g>'
                + table(30, 176, 580, legs=False)
                + f'<g transform="rotate(-5 300 196)"><rect x="200" y="186" width="200" height="18" rx="9" fill="#eef1f4"/><ellipse cx="400" cy="195" rx="5" ry="9" fill="#d6dce2"/><ellipse cx="400" cy="195" rx="2.4" ry="5" fill="#b9c0c6"/>'
                + f'<rect x="270" y="186" width="36" height="18" fill="#f4e66b" opacity=".7"/><text x="288" y="198.5" text-anchor="middle" {FONT} font-size="7.5" fill="{NAVY}">REV C</text></g>'
                + mug(500, 196, "#c0473b", .9, False) + paper_cup(110, 200, .8))

# s10 The thread: 1400, HEARTH, the board's yes in. Tess's emergency book open on her tablet at the galley table, revision G, her stylus
# beside it, and in every step she's checked so far the word HOUSE marked by hand: fire response, depress, toxic air. Beside it
# Nadia's tablet with her father's email in his capitals. The galley light on the rail.
c4_book_rows = ("FIRE 2   CONFIRM TONE ON HOUSE PANEL", "FIRE 5   HOUSE CREW TO THE NODE", "DEPR 1   CONFIRM TONE ON HOUSE PANEL", "DEPR 4   HOUSE CLOSES ITS HATCH", "TOXIC 1  CONFIRM TONE ON HOUSE PANEL")
c4_book = (f'<rect width="320" height="140" fill="#f6f8fa"/><rect width="320" height="20" fill="{NAVY}"/><text x="8" y="14" {FONT} font-size="9.2" fill="#fff">EMERGENCY BOOK  ·  REV G</text>'
           + "".join(f'<rect x="{10+t.index("HOUSE")*5.4:.1f}" y="{30+i*21}" width="28" height="12" fill="#f4e66b" opacity=".9"/><text x="10" y="{40+i*21}" {MONO} font-size="9" fill="#2b2f36">{t}</text>' for i, t in enumerate(c4_book_rows)))
c4_dad = (f'<rect width="170" height="84" fill="#f6f8fa"/><rect width="170" height="16" fill="#5b636b"/><text x="6" y="11.5" {FONT} font-size="8" fill="#fff">FROM: DAD  ·  1400</text>'
          + "".join(f'<text x="7" y="{30+k*12}" {MONO} font-size="8.4" fill="#2b2f36">{t}</text>' for k, t in enumerate(("ERNIE BROUGHT CAGES", "FOR THE TOMATOES.", "ROSIE PUT A DOG IN", "YOUR WINDOW SO YOU", "WONT BE LONELY."))))
A["f4s10"] = svg("f4s10", c1_wall("f4s10", red=False) + c3_galley() + c4_light()
                 + c3_tablet(36, 20, 320, 140, c4_book, rot=-2)
                 + f'<g transform="translate(384 150) rotate(-62)"><rect x="-3" y="-44" width="6" height="88" rx="3" fill="#9aa3ab"/><path d="M-3 44L0 54L3 44Z" fill="#2b2f36"/></g>'
                 + f'<path d="M384 150Q400 176 380 204" stroke="#c9ccd1" stroke-width="1.2" fill="none"/>'
                 + c3_tablet(418, 70, 170, 84, c4_dad, rot=5))

# s11 One alarm: 1500, the afternoon night pass, HEARTH's aisle looking aft. All four curtains pulled, a tone speaker in every quarter
# glowing for the Keel's test tones, the galley table midway, and in the near corner the pad on Nadia's thigh: J-40 boxed in pencil
# and, new under it, cold side. Night cabin light; the speakers breathe.
A["f4s11"] = svg("f4s11", aisle("f4s11", night=True)
                 + c4_speaker(44, 58, 11, "", "glow") + c4_speaker(596, 58, 11, "", "glow") + c4_speaker(116, 82, 6, "", "glow") + c4_speaker(524, 82, 6, "", "glow")
                 + f'<g transform="translate(88 168) rotate(-8)">{c2_kneepad(0, 0, 0)}<text x="0" y="31" text-anchor="middle" {HAND} font-size="9.5" fill="#3a3f46">COLD SIDE</text></g>')

# s12 Drop right in (flashback): week nine, Nadia's desk. Pavel's email on her monitor with the photo he was proud of: the rack's frame on
# a bench in Tamarack's shop, welded, the coolant fittings already on one face. On the desk Jun's interface list, twenty one rows and
# eleven of them signed by both sides. Early March snow on the Range.
c4_pavel = (f'<rect width="292" height="142" fill="#f6f8fa"/><rect width="292" height="18" fill="#5b636b"/><text x="7" y="12.8" {FONT} font-size="8.4" fill="#fff">FROM: P. RUZICKA, TAMARACK  ·  RACK</text>'
            + "".join(f'<path d="M10 {30+k*10}h{120+(k*29)%40}" stroke="#c4cad0" stroke-width="3" stroke-linecap="round"/>' for k in range(3))
            + f'<rect x="10" y="62" width="200" height="74" fill="#cfc8b8"/>' + "".join(f'<circle cx="{18+(k%14)*14}" cy="{68+(k//14)*10}" r="1.4" fill="#a89f8c"/>' for k in range(28))
            + f'<rect x="10" y="112" width="200" height="24" fill="#8a7a66"/><rect x="24" y="108" width="172" height="6" fill="#6b5f50"/>'
            + f'<g stroke="#7d868f" stroke-width="4" fill="none"><rect x="60" y="72" width="90" height="36"/><path d="M60 90H150M90 72V108M120 72V108"/></g>'
            + f'<circle cx="152" cy="80" r="4" fill="#3f7fc8"/><circle cx="152" cy="96" r="4" fill="{RED}"/><path d="M150 80h8M150 96h8" stroke="#5b636b" stroke-width="2"/>'
            + f'<text x="218" y="76" {FONT} font-size="7" fill="#5b636b">frame_bench.jpg</text>')
c4_list = (f'<text x="398" y="146" {FONT} font-size="8" fill="{NAVY}">HEARTH INTERFACES  21</text>'
           + "".join(f'<path d="M398 {154+k*8}h{70+(k*19)%30}" stroke="#b9c0c6" stroke-width="2.2"/><path d="M{500} {151+k*8}l2 3l5 -6" stroke="{GRN if k % 2 == 0 else "#d9d4c8"}" stroke-width="1.6" fill="none"/>' for k in range(6))
           + f'<text x="398" y="210" {FONT} font-size="8" fill="{RED}">SIGNED BOTH SIDES  11</text>')
A["f4s12"] = svg("f4s12", office_wall("#dfe3e2") + window_view("f4s12", 480, 22, 140, 92, ground="#e6e9e6")
                 + monitor(66, 10, 300, 150, c4_pavel, stand=False) + f'<rect x="208" y="160" width="16" height="12" fill="#2b2f36"/>'
                 + table(0, 172, 640, legs=False)
                 + f'<g transform="rotate(3 452 176)"><rect x="388" y="132" width="132" height="86" fill="#fbfaf6" stroke="#d9d4c8"/>{c4_list}</g>'
                 + mug(580, 196, "#5fa37a", .9, False))

# End, CO2's climbing: 2104, the night pass, the switch done. HEARTH's galley wall with the air rack's face behind it, its fan grille
# still and its little display reading RESTART INHIBITED, CONTROLLER FAULT; the caution and warning panel's message line, ANNUNCIATION
# KEEL and the rack's caution, its CO2 reading a tenth up with an amber arrow; and Eli's slate velcroed by the galley with tonight's
# line and Tess's word under it. The dim caution light from the corner; the arrow blinks.
c4_rack = (f'<rect x="24" y="30" width="200" height="178" rx="8" fill="#4a515e"/><rect x="32" y="38" width="184" height="22" rx="3" fill="#e9e6df"/>'
           f'<text x="124" y="53" text-anchor="middle" {FONT} font-size="9.4" fill="#2b2f36">AIR REVITALIZATION RACK</text>'
           f'<circle cx="92" cy="128" r="50" fill="#3a3f48"/><circle cx="92" cy="128" r="42" fill="#23262d"/>'
           + "".join(f'<path d="M92 128L{92+38*math.cos(math.radians(a)):.1f} {128+38*math.sin(math.radians(a)):.1f}" stroke="#6b737b" stroke-width="7" stroke-linecap="round"/>' for a in range(20, 380, 60))
           + f'<circle cx="92" cy="128" r="9" fill="#9aa3ab"/>'
           + "".join(f'<path d="M48 {88+k*10}H136" stroke="#55606b" stroke-width="1.5" opacity=".5"/>' for k in range(9))
           + f'<rect x="150" y="76" width="62" height="58" rx="3" fill="#1b1f25"/><text x="181" y="92" text-anchor="middle" {MONO} font-size="7.4" fill="#e2a531">RESTART</text>'
           f'<text x="181" y="103" text-anchor="middle" {MONO} font-size="7.4" fill="#e2a531">INHIBITED</text><text x="181" y="116" text-anchor="middle" {MONO} font-size="7.4" fill="#e2a531">CTRL</text><text x="181" y="127" text-anchor="middle" {MONO} font-size="7.4" fill="#e2a531">FAULT</text>'
           f'<circle cx="164" cy="152" r="5" fill="#5b636b"/><circle cx="182" cy="152" r="5" fill="#5b636b"/><circle cx="200" cy="152" r="5" fill="#e2a531"/>')
c4_slate = (f'<g transform="rotate(3 548 112)"><rect x="472" y="56" width="150" height="104" rx="8" fill="#f2f2ec" stroke="#c9ccd1" stroke-width="3"/>'
            f'<circle cx="484" cy="68" r="3.5" fill="none" stroke="#9aa4ad" stroke-width="2"/>'
            + "".join(f'<text x="547" y="{84+k*18}" text-anchor="middle" {HAND} font-size="14" fill="#2b2f36">{t}</text>' for k, t in enumerate(("DAY 4.", "WENT DEAF.", "GOT EARS.")))
            + f'<text x="560" y="150" text-anchor="middle" {HAND} font-size="11" fill="#3f5f7f" transform="rotate(-3 560 146)">BORROWED.</text></g>'
            f'<g class="sway" style="--o:484px 68px"><path d="M484 68Q470 120 486 168" stroke="#c9ccd1" stroke-width="1.4" fill="none"/><g transform="translate(486 176) rotate(-12)"><rect x="-4" y="-10" width="8" height="30" rx="2" fill="#c0473b"/><path d="M-4 20L0 27L4 20Z" fill="#2b2f36"/></g></g>')
A["f4-end"] = svg("f4-end", c1_wall("f4-end", red=True)
                  + c4_rack
                  + c4_msg(240, 10, 214, (("ANNUNCIATION  KEEL", "#c9ccd1"), ("AIR REVITALIZATION RACK, TRIPPED", "#e2a531")), size=9.2)
                  + c2_cw_panel(252, 50, blank=False, p="101.3", t="19.0")
                  + f'<rect x="364" y="120" width="66" height="22" rx="2" fill="#1c2a22"/><text x="406" y="136" text-anchor="end" {MONO} font-size="13" fill="#e2a531">2.5</text>'
                  + f'<path class="blink" d="M414 136l6 -10l6 10z" fill="#e2a531"/>'
                  + c4_slate)


# ---------------------------------------------------------------- Chapter 5
# Chapter 5 (redrawn 2026-12-14 for the commissioning frame). Flight day 5, Air: the rack's controller remembers its fault, the house
# is down to one scrubber, and the CO2 climbs all day toward Halo's flight rule at six. The present is aboard all day (the environment
# display and the dead rack behind the galley wall, HEARTH's forward hatch open on the house with the fans aimed at it, the galley
# board and Nadia's tablet with Jun and two loops on it, the caution and warning panel ringing CO2 HIGH, the capsule's stowage behind
# its seats in the Keel, the canister rig and Eli's slate at the galley table); the flashbacks are weeks 10 and 11 of the build on the
# ground, March in Centennial (snow on the peaks): Nadia's kitchen table, the high bay tape with the lights down, the HEARTH room, the
# pressure test cell. Aboard pictures keep ch1 to ch4's look: the padded wall, one light source, nobody hurt.
# Keys: f5-lesson (Colleen's hangar at Erie, her story on the loop, unchanged), f5s1, f5s2 (aboard), f5s3 (ground), f5s4 (aboard),
# f5s5 (ground), f5s6 (aboard), f5s7 (ground), f5s9 (ground, Frank's visit, unchanged), f5s10, f5s11, f5s12 (aboard), f5-end (aboard).
# Skipped: f5s8 (the weights and both rows of scores are given line by line on the page; a picture of them would be the same tablet
# at the same galley table as f5s6, and f5s7 already draws a weighted matrix).

def c5_urn(x, y, s=1.0):
    """The coffee urn on its folding table by the wall, bottom center at (x, y)."""
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="-14" y="-46" width="28" height="40" rx="5" fill="#c9ced4"/><rect x="-16" y="-50" width="32" height="6" rx="3" fill="#9aa3ab"/>'
            f'<rect x="-3" y="-56" width="6" height="6" fill="#5b636b"/><rect x="-6" y="-14" width="12" height="5" fill="#2b2f36"/><rect x="-12" y="-6" width="24" height="6" fill="#5b636b"/></g>')


def c5_taildragger(x, y, s=1.0, stripe="#b4544a"):
    """An older taildragger four seater with faded red trim, nose left: mains forward, a little tailwheel."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-60 2L-36 -6L-24 -18H22L62 -10V-2L24 6Q8 10 -10 10L-50 10Q-60 8 -60 4Z" fill="#efeae0"/>'
            f'<path d="M-58 4L24 2L62 -6V-3L24 5L-54 8Z" fill="{stripe}" opacity=".75"/><path d="M-34 -6L-24 -17H-16L-20 -4Z" fill="#2a4a5c"/><path d="M-12 -16H8L6 -5H-12Z" fill="#2a4a5c"/>'
            f'<path d="M-22 -18Q-18 -24 -4 -24L30 -23L30 -18Z" fill="#efeae0"/><path d="M50 -10L60 -36H68L67 -6Z" fill="#efeae0"/><path d="M60 -36H68L67 -28H58Z" fill="{stripe}" opacity=".75"/>'
            f'<path d="M6 -18L-6 6" stroke="#c9ccd1" stroke-width="2.2"/><path d="M-30 8L-36 24M-26 8L-20 24" stroke="#6b6f75" stroke-width="2.4"/>'
            f'<circle cx="-36" cy="26" r="5" fill="#1e1a18"/><circle cx="-20" cy="26" r="5" fill="#1e1a18"/><path d="M60 -4L64 6" stroke="#6b6f75" stroke-width="2"/><circle cx="64" cy="8" r="2.4" fill="#1e1a18"/>'
            f'<rect x="-64" y="-16" width="3" height="34" rx="1.5" fill="#3a3d44"/></g>')


def c5_board133(x, y, w=150, h=80):
    """The HEARTH room whiteboard corner with the 133 in red marker, boxed by Wes."""
    return whiteboard(x, y, w, h, f'<text x="{x+w/2}" y="{y+h/2+12}" text-anchor="middle" {HAND} font-size="34" fill="{RED}">133</text>'
                      f'<rect x="{x+w/2-44}" y="{y+h/2-22}" width="88" height="44" fill="none" stroke="{NAVY}" stroke-width="3"/>', tray=False)


def c5_plan(x, y, w, h, quarters=((0, 0), (0, 1), (2, 0), (2, 1)), aft=False, stroke=NAVY, sw=2):
    """A little top view of HEARTH's floor: the shell outline, the hatch tick at the left, four quarter boxes, the galley and hygiene."""
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2:.1f}" fill="#fff" stroke="{stroke}" stroke-width="{sw}"/>'
    out += f'<path d="M{x} {y+h*.3:.1f}V{y+h*.7:.1f}" stroke="{RED}" stroke-width="{sw+1.5}"/>'
    if aft:
        out += f'<path d="M{x+w} {y+h*.3:.1f}V{y+h*.7:.1f}" stroke="{RED}" stroke-width="{sw+1.5}"/>'
    cw = w / 5
    for col, row in quarters:
        out += f'<rect x="{x+cw*(col+.5):.1f}" y="{y+(h*.08 if row == 0 else h*.62):.1f}" width="{cw*.8:.1f}" height="{h*.3:.1f}" fill="#dfe9f2" stroke="{stroke}" stroke-width="1"/>'
    return out


def c5_env(x, y, w=330, h=168, val=3.0, frac=.45, start=2.4, arrow=True):
    """HEARTH's environment display: a CO2 trend in mmHg on a 0 to 7 scale with Halo's flight rule dashed at six, the margin
    numbers Tess puts her finger on, and the big readout with its amber arrow. frac is how far across the plot the day has got."""
    ph, pw = h - 46, w - 112
    px0, py0 = x + 10, y + 36
    def py(v):
        return py0 + ph - 8 - v / 7 * (ph - 16)
    out = (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="#3a3f48"/><rect x="{x+8}" y="{y+8}" width="{w-16}" height="20" rx="3" fill="#e9e6df"/>'
           f'<text x="{x+w/2}" y="{y+22}" text-anchor="middle" {FONT} font-size="10.5" fill="#2b2f36">ENVIRONMENT  ·  CO2 mmHg</text>'
           f'<rect x="{px0}" y="{py0}" width="{pw}" height="{ph}" rx="3" fill="#16202a"/>')
    for v in (2, 4):
        out += f'<path d="M{px0+20} {py(v):.1f}H{px0+pw-6}" stroke="#2a3644" stroke-width="1"/>'
    for v in (2, 4, 6):
        out += f'<text x="{px0+6}" y="{py(v)+3.5:.1f}" {MONO} font-size="10" fill="{"#e0574c" if v == 6 else "#9aa3ab"}">{v}</text>'
    out += (f'<path d="M{px0+20} {py(6):.1f}H{px0+pw-6}" stroke="{RED}" stroke-width="1.6" stroke-dasharray="6 4"/>'
            f'<text x="{px0+pw-6}" y="{py(6)-5:.1f}" text-anchor="end" {FONT} font-size="7.5" fill="{RED}">FLIGHT RULE: CREW LEAVES</text>')
    n = 10
    x1 = px0 + 22 + frac * (pw - 30)
    pts = " ".join(f"{px0+22+(x1-px0-22)*k/n:.1f} {py(start+(val-start)*(k/n)**1.2):.1f}" for k in range(n + 1))
    out += f'<path d="M{pts}" stroke="#7fe0a0" stroke-width="2.4" fill="none"/>'
    out += f'<circle cx="{x1:.1f}" cy="{py(val):.1f}" r="3" fill="#7fe0a0"/>'
    rx, rw = px0 + pw + 10, w - pw - 30
    col = "#e2a531" if val >= 5 else "#7fe0a0"
    out += (f'<text x="{rx}" y="{py0+14}" {FONT} font-size="10" fill="#c9ccd1">CO2</text><text x="{rx}" y="{py0+26}" {FONT} font-size="8" fill="#9aa3ab">mmHg</text>'
            f'<rect x="{rx}" y="{py0+34}" width="{rw}" height="34" rx="3" fill="#1c2a22"/><text x="{rx+rw-6}" y="{py0+59}" text-anchor="end" {MONO} font-size="22" fill="{col}">{val:.1f}</text>')
    if arrow:
        out += f'<path class="blink" d="M{rx+rw/2-8:.1f} {py0+92}l8 -13l8 13z" fill="#e2a531"/>'
    out += f'<text x="{rx}" y="{py0+ph-4}" {FONT} font-size="7.5" fill="#9aa3ab">O2  21.0</text>'
    return out


def c5_board(x, y, w, h, rows, size=11, gap=19, ink=NAVY):
    """The galley board: a small whiteboard velcroed to the galley wall, a marker on a tether, lines in marker."""
    out = (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="#9aa4ad"/><rect x="{x+5}" y="{y+5}" width="{w-10}" height="{h-10}" rx="2" fill="#f6f6f2"/>'
           + "".join(f'<rect x="{x+dx}" y="{y-3}" width="14" height="6" rx="1.5" fill="#55504a" opacity=".85"/>' for dx in (16, w - 30)))
    for i, r in enumerate(rows):
        t, c = (r, ink) if isinstance(r, str) else r
        out += f'<text x="{x+14}" y="{y+26+i*gap}" {HAND} font-size="{size}" fill="{c}">{t}</text>'
    out += (f'<g class="sway" style="--o:{x+w-12}px {y+h}px"><path d="M{x+w-12} {y+h}Q{x+w-4} {y+h+16} {x+w-20} {y+h+24}" stroke="#c9ccd1" stroke-width="1.3" fill="none"/>'
            f'<rect x="{x+w-36}" y="{y+h+20}" width="26" height="7" rx="3" fill="{NAVY}" transform="rotate(-14 {x+w-23} {y+h+23})"/></g>')
    return out


def c5_tile(x, y, w, h, initials, name, where, col="#6b8fb0"):
    """A loop's video tile on a tablet: a plain initials tile, no face (f1s12's call), with a name strip under it."""
    r = min(w, h) * .2
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="#1f2a36"/><circle cx="{x+w/2}" cy="{y+h*.42:.1f}" r="{r:.1f}" fill="{col}"/>'
            f'<text x="{x+w/2}" y="{y+h*.42+r*.38:.1f}" text-anchor="middle" {FONT} font-size="{r*1.05:.1f}" fill="#eef3f7">{initials}</text>'
            f'<text x="{x+w/2}" y="{y+h-16}" text-anchor="middle" {FONT} font-size="8" fill="#eef3f7">{name}</text>'
            f'<text x="{x+w/2}" y="{y+h-6}" text-anchor="middle" {FONT} font-size="6.8" fill="#9fb2c4">{where}</text>')


def c5_can(x, y, s=1.0, label=True, lid="#9aa3ab"):
    """A lithium hydroxide canister standing up like a paint can: a white body, a gray lid and band, a printed label."""
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="-14" y="-40" width="28" height="40" rx="3" fill="#eef0f2"/><rect x="-14" y="-40" width="28" height="7" rx="2" fill="{lid}"/>'
            f'<path d="M-14 -6H14" stroke="#c9ccd1" stroke-width="2"/>'
            + (f'<rect x="-10" y="-28" width="20" height="16" fill="#fff" stroke="#c9ccd1" stroke-width=".8"/><text x="0" y="-17" text-anchor="middle" {FONT} font-size="6.4" fill="{NAVY}">LiOH</text>' if label else '')
            + '</g>')


def c5_fan(cx, cy, r=26):
    """A spare cabin fan, round grille face on, its blades behind the bars."""
    return (f'<circle cx="{cx}" cy="{cy}" r="{r+6}" fill="#5b636b"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="#23262d"/>'
            + "".join(f'<path d="M{cx} {cy}L{cx+(r-4)*math.cos(math.radians(a)):.1f} {cy+(r-4)*math.sin(math.radians(a)):.1f}" stroke="#6b737b" stroke-width="{r/5:.1f}" stroke-linecap="round"/>' for a in range(15, 375, 72))
            + "".join(f'<circle cx="{cx}" cy="{cy}" r="{r*k:.1f}" fill="none" stroke="#9aa3ab" stroke-width="1.2" opacity=".7"/>' for k in (.45, .8))
            + f'<circle cx="{cx}" cy="{cy}" r="{r*.22:.1f}" fill="#9aa3ab"/>')


def c5_duct(x0, y0, x1, y1, sag=20, w=22):
    """A flexible duct: a fat gray hose with ribs, sagging between two points."""
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2 + sag
    out = f'<path d="M{x0} {y0}Q{mx} {my} {x1} {y1}" stroke="#9aa3ab" stroke-width="{w}" fill="none" stroke-linecap="round"/>'
    out += f'<path d="M{x0} {y0}Q{mx} {my} {x1} {y1}" stroke="#6b737b" stroke-width="{w}" fill="none" stroke-dasharray="2 5"/>'
    return out


# Lesson: a hangar at the Erie airport on a cold March Saturday. Three used four seaters nose to tail, the oldest a taildragger with
# faded red trim, and Colleen's yellow legal pad on a stool: her criteria down the left, three columns across. Unchanged from the first
# drawing: the lesson is still her story, told on FRO's loop just after noon. The clouds drift outside.
pad = (f'<g transform="translate(588 178) rotate(-4) scale(.55) translate(-540 -164)"><rect x="486" y="118" width="108" height="92" fill="#f4e27a"/><rect x="486" y="118" width="108" height="10" fill="#c9a04a"/>'
       + "".join(f'<path d="M490 {138+i*12}H590" stroke="#c9b45a" stroke-width="1"/>' for i in range(6))
       + "".join(f'<path d="M494 {136+i*12}h{20+(i*7)%14}" stroke="{NAVY}" stroke-width="1.6"/>' for i in range(6))
       + "".join(f'<path d="M{528+c*22} 128V208" stroke="#c96a5a" stroke-width=".8"/>' for c in range(3))
       + "".join(f'<path d="M{536+c*22} {136+i*12}l3 3l5 -6" stroke="{NAVY}" stroke-width="1.4" fill="none"/>' for c in range(3) for i in range(6) if (c + i) % 3 != 1) + '</g>')
A["f5-lesson"] = svg("f5-lesson", f'<rect width="{W}" height="{H}" fill="#6b747c"/>'
                     + "".join(f'<path d="M{x} 0V150" stroke="#5f686f" stroke-width="2"/>' for x in range(0, 640, 22))
                     + f'<path d="M0 0H640V22H0Z" fill="#4c565e"/>'
                     + window_view("f5-lesson", 196, 32, 300, 100, top="#7fa5c6", low="#e3e8ea", ground="#b9b4a0", frame="#4c565e", bars=False, extra=clouds(pts=((230, 44, .6), (390, 36, .5))))
                     + f'<path d="M196 32V132M296 32V132M396 32V132M496 32V132" stroke="#4c565e" stroke-width="3"/>'
                     + f'<rect y="150" width="{W}" height="70" fill="#8d9296"/><path d="M0 150H640" stroke="#5f686f" stroke-width="2"/>'
                     + small_plane(92, 156, 1.0, stripe="#3f6a9a") + small_plane(262, 156, 1.0, stripe="#5f8a5a") + c5_taildragger(436, 152, .95)
                     + f'<ellipse cx="92" cy="182" rx="66" ry="4" fill="#000" opacity=".12"/><ellipse cx="262" cy="182" rx="66" ry="4" fill="#000" opacity=".12"/>'
                     + f'<rect x="560" y="206" width="60" height="5" fill="#3a3f46"/><path d="M566 211l-6 9M614 211l6 9M590 211v9" stroke="#3a3f46" stroke-width="3"/>' + pad
                     + paper_cup(536, 214, .8), sky("f5-lesson"))

# s1 How fast it climbs: 0302, the shutdown list read over the hatch. HEARTH's environment display, the CO2 trend come up from 2.4 to
# three point oh, Halo's flight rule dashed at six, and Tess's finger on the six in the margin. Beside it the air rack behind the
# galley wall (f4-end's drawing), its fan still and its display reading RESTART INHIBITED, CONTROLLER FAULT. Night cabin light; the
# arrow blinks.
c5_py6 = 58 + 130 - 8 - 6 / 7 * 114
A["f5s1"] = svg("f5s1", c1_wall("f5s1", red=False)
                + c5_env(36, 22, 344, 176, val=3.0, frac=.42)
                + c1_hand(24, round(c5_py6, 1), rot=0, s=.8, sleeve="#334e6e", skin=SKIN[2])
                + f'<g transform="translate(392 0)">{c4_rack}</g>'
                + c1_beam(640, 0, 520, 110, 150, ".06", pool=False))

# s2 What we're deciding: 0400, HEARTH's forward hatch open on the house (f1s6's drawing), the house's old air coming through it,
# HEARTH's forward vent turned to face the hatch with its fan on high, and the comm panel with three loops lit: the agency's, FRO's
# and Halo's, all talking at once. Night cabin light; the air drifts and the loop lamps blink out of step.
flow = "".join(f'<path d="M{268+k*4} {84+k*22}Q{300} {96+k*20} {330} {92+k*18}" stroke="#dfe6ea" stroke-width="2" fill="none" stroke-dasharray="5 6" opacity=".35"/>' for k in range(3))
loops = (f'<rect x="440" y="30" width="176" height="164" rx="8" fill="#4a515e"/><rect x="448" y="38" width="160" height="20" rx="3" fill="#e9e6df"/>'
         f'<text x="528" y="52" text-anchor="middle" {FONT} font-size="10" fill="#2b2f36">LOOPS</text>'
         + "".join(f'<rect x="452" y="{66+i*34}" width="152" height="28" rx="3" fill="#1c2a22"/><text x="462" y="{84+i*34}" {MONO} font-size="11" fill="#7fe0a0">{t}</text>'
                   f'<circle class="blink" style="animation-delay:-{i*.6:.1f}s" cx="590" cy="{80+i*34}" r="4" fill="{GRN}"/>'
                   + "".join(f'<rect x="{548+k*7}" y="{86+i*34-(4+(i+k)*3%9)}" width="4" height="{4+(i+k)*3%9}" fill="#7fe0a0" opacity=".7"/>' for k in range(4)) for i, t in enumerate(("AGENCY", "FRO", "HALO")))
         + f'<rect x="478" y="170" width="100" height="16" rx="4" fill="#2b2f36"/><text x="528" y="182" text-anchor="middle" {FONT} font-size="8" fill="#c9ccd1">PUSH TO TALK</text>')
vent = (f'<rect x="300" y="64" width="110" height="100" rx="8" fill="#3a3f48"/><rect x="308" y="72" width="94" height="18" rx="3" fill="#e9e6df"/>'
        f'<text x="355" y="85" text-anchor="middle" {FONT} font-size="8.5" fill="#2b2f36">FWD VENT</text>'
        + "".join(f'<path d="M{314} {100+k*9}L{396} {96+k*9}" stroke="#23262d" stroke-width="5" stroke-linecap="round"/>' for k in range(5))
        + f'<rect x="318" y="146" width="74" height="12" rx="2" fill="#1c2a22"/><text x="355" y="155.5" text-anchor="middle" {MONO} font-size="8.5" fill="#7fe0a0">FAN  HIGH</text>')
A["f5s2"] = svg("f5s2", c1_wall("f5s2", red=False)
                + c2_hatchway("f5s2", 150, 110, "house", s=.8)
                + f'<rect x="20" y="188" width="118" height="26" rx="4" fill="#e9e6df"/><text x="79" y="205" text-anchor="middle" {FONT} font-size="9.5" fill="#2b2f36">FWD HATCH TO HOUSE</text>'
                + f'<g class="drift2">{flow}</g>' + vent + loops)

# s3 The door (flashback): almost three years back, the Wednesday night of week ten at Nadia's kitchen table. Jun's spreadsheet open on
# the laptop, four options lettered A to D, each with its own time and its own basis column shaded a different color, because each was
# worked out by the person who liked it; her pad beside it with E2, 133 against 120. A lamp, a mug, and out the dark window the plains
# and a string of utility poles. The lamp glows.
c5_sheet = (f'<rect width="100" height="64" fill="#fff"/><rect width="100" height="9" fill="{NAVY}"/><text x="3" y="6.8" {FONT} font-size="5.2" fill="#fff">E2 DEPRESS BY OPTION</text>'
            + f'<g {FONT} font-size="4.6" fill="#5b636b"><text x="4" y="16">OPTION</text><text x="38" y="16">TIME</text><text x="64" y="16">BASIS</text></g>'
            + "".join(f'<path d="M2 {19+i*11}H98" stroke="#d6dce1" stroke-width=".6"/><text x="6" y="{27+i*11}" {FONT} font-size="6.4" fill="{NAVY}">{l}</text>'
                      f'<rect x="36" y="{21+i*11}" width="20" height="8" fill="#f2f4f5" stroke="#c9d0d6" stroke-width=".5"/>'
                      f'<rect x="62" y="{21+i*11}" width="32" height="8" fill="{c}"/>' for i, (l, c) in enumerate((("A", "#f4e1a0"), ("B", "#bfe0c8"), ("C", "#f2c3b8"), ("D", "#c9d6f0"))))
            + f'<text x="46" y="27" text-anchor="middle" {FONT} font-size="5.4" fill="{RED}">133</text>')
A["f5s3"] = svg("f5s3", f'<rect width="{W}" height="{H}" fill="#3a3e4a"/><rect width="{W}" height="140" fill="#474b59"/>'
                + window_view("f5s3", 380, 22, 220, 96, top="#141c30", low="#2a3450", snow=True, ground="#202634", frame="#5b5f6c", bars=True,
                              extra=f'<g transform="translate(380 52) scale(.38)">{poles(60, 160, (40, 260, 480), 8, "#11151d")}</g>'
                              + "".join(f'<circle cx="{392+i*23}" cy="{104+(i%3)}" r="1.2" fill="#f2d58e" opacity=".7"/>' for i in range(9)))
                + f'<path d="M0 150H640V220H0Z" fill="{WOOD}"/><path d="M0 150H640" stroke="{WOOD2}" stroke-width="3"/>'
                + f'<path d="M110 22L80 80H140Z" fill="#c9a04a"/><path d="M110 22V0" stroke="#2a2d33" stroke-width="2"/><path class="glow" d="M20 220L80 80H140L240 220Z" fill="#fff4d0" opacity=".14"/>'
                + laptop(250, 196, 1.75, c5_sheet)
                + paper(400, 150, 96, 62, rot=-5, lines=0, inner=f'<text x="412" y="174" {HAND} font-size="13" fill="{NAVY}">E2  133 s</text><text x="412" y="196" {HAND} font-size="11" fill="{RED}">limit 120</text>')
                + mug(560, 200, "#8a5bb5", 1.0, False))

# s4 Musts and wants: 0530, three point five. The galley board with the four fixes lettered in marker, A to D, and beside it Nadia's
# tablet with Jun on FRO's loop, his criteria the way people write them at eleven at night: all in one column. The light on the rail
# over the galley table (f4s4), a coffee pouch.
jun_col = ("UNDER THE FLIGHT RULE", "LIFEBOAT STILL LEGAL", "CREW TIME FOR COMMISSIONING", "ABE AND LUCIA'S AIR", "HEADACHES", "HALO SIGNS IT")
c5_crit = (f'<rect width="240" height="128" fill="#f6f8fa"/><rect width="240" height="19" fill="{NAVY}"/><text x="8" y="13.5" {FONT} font-size="8.8" fill="#fff">FRO LOOP  ·  JUN  ·  CRITERIA</text>'
           + "".join(f'<text x="12" y="{36+i*16}" {FONT} font-size="8.6" fill="#2b2f36">{t}</text>' for i, t in enumerate(jun_col)))
A["f5s4"] = svg("f5s4", c1_wall("f5s4", red=False) + c3_galley() + c4_light()
                + c5_board(20, 24, 266, 132, ("A  HOUSE AIR, HARDER", "B  CAPSULE'S CANISTERS", "C  PAVEL'S PATCH", "D  ALL 5 SLEEP IN HOUSE"), 13, 27)
                + c3_tablet(306, 18, 240, 128, c5_crit, rot=2)
                + c3_pouch(600, 150, 8))

# s5 Smoke and people (flashback): almost three years back, the Thursday of week ten, the high bay with the lights turned down. Tiago's
# blue tape HEARTH on the floor (f2s11's drawing), three trainers waiting by the red X at the hatch, and a tall figure in a gray fleece
# stopped in the aisle by quarter four, looking in at an empty square of tape before she turns for the hatch. Jun at his folding table
# with a stopwatch for each walker. The lights breathe.
c5q = ((30, 214), (160, 156), (500, 156), (560, 214))
tx, ty = c2_map(c5q, .72, .5)
A["f5s5"] = svg("f5s5", highbay("f5s5", floor_y=156, lights=False) + f'<rect width="{W}" height="{H}" fill="#1d2a3a" opacity=".4"/>'
                + "".join(f'<path d="M{x} 20V40" stroke="#3a3f46" stroke-width="2"/><path d="M{x-14} 40h28l6 8h-40z" fill="#4c565e"/><ellipse class="glow" cx="{x}" cy="50" rx="16" ry="3.5" fill="#fff6dc" opacity=".5"/>' for x in (110, 510))
                + c2_tape(c5q, size=10)
                + figure(round(tx, 1), round(ty, 1), 66, top="#8a9096", legs="#2f3a46", skin=SKIN[2], hair="#1e1a18")
                + figure(30, 176, 44, top="#3f5a48", hair="#5a3a24") + figure(56, 180, 44, top="#4a5d74", hair="#2b2420") + figure(82, 176, 44, top="#7a3e3a", hair="#c8b48a")
                + figure(604, 178, 50, top="#3f6a8a", legs="#2f3a46", skin=SKIN[3], hair="#1e1a18")
                + c2_folding_table(548, 184, 88)
                + "".join(f'<g transform="translate({562+k*19} 180)"><circle r="7" fill="#e8e6e0" stroke="#3a3f46" stroke-width="2"/><path d="M0 0V-4" stroke="#c0473b" stroke-width="1.5"/><rect x="-2" y="-11" width="4" height="3" fill="#3a3f46"/></g>' for k in range(4)))

# s6 Who sets the weights: 0630, three point seven. Nadia's tablet at the galley table with two loops side by side, Helen on Halo's
# from their control room and Amara on FRO's from her kitchen table, plain initials tiles, no faces. Under them the four criteria that
# passed the musts with their weight boxes still empty. The light on the rail.
c5_w = (f'<rect width="476" height="150" fill="#f6f8fa"/><rect width="476" height="18" fill="{NAVY}"/><text x="8" y="13" {FONT} font-size="8.8" fill="#fff">HALO LOOP  ·  FRO LOOP</text>'
        + c5_tile(10, 26, 150, 112, "HC", "H. CHO-RAMIREZ", "HALO CONTROL ROOM", "#6b8fb0") + c5_tile(170, 26, 150, 112, "AO", "A. OSEI", "FRO LOOP, HOME", "#8f7a5a")
        + f'<text x="336" y="40" {FONT} font-size="8.4" fill="#5b636b">WANTS</text><text x="440" y="40" {FONT} font-size="8.4" fill="#5b636b">WEIGHT</text>'
        + "".join(f'<text x="336" y="{62+i*22}" {FONT} font-size="8.6" fill="#2b2f36">{t}</text><rect x="436" y="{50+i*22}" width="30" height="16" fill="#fff" stroke="{NAVY}" stroke-width="1.2"/>'
                  for i, t in enumerate(("HEADACHES", "CREW TIME", "LIFEBOAT MARGIN", "HOUSE CREW'S AIR"))))
A["f5s6"] = svg("f5s6", c1_wall("f5s6", red=False) + c3_galley() + c4_light()
                + c3_tablet(70, 18, 476, 150, c5_w, rot=-1)
                + c3_pouch(600, 150, 8))

# s7 Same door, less money (flashback): almost three years back, the end of week ten, the HEARTH room. Jun's egress matrix on the wall
# screen with the weights set before scoring, thirty, thirty, twenty, ten and ten, and its three totals as bars, the second door on top
# at seven; on the table Amara's development reserve sheet at eleven million and a sticky with the door's price and time. Snow on the
# Range out the window.
c5_mx = (f'<rect width="300" height="120" fill="#fbfcfd"/><rect width="300" height="15" fill="{NAVY}"/><text x="6" y="11" {FONT} font-size="8" fill="#fff">EGRESS TRADE  ·  WEIGHTED</text>'
         + f'<text x="8" y="30" {FONT} font-size="7" fill="#5b636b">WEIGHTS  30 / 30 / 20 / 10 / 10</text>'
         + "".join(f'<text x="8" y="{54+i*24}" {FONT} font-size="8" fill="#2b2f36">{l}</text><rect x="108" y="{44+i*24}" width="{v*22:.0f}" height="14" fill="{c}"/>'
                   f'<text x="{114+v*22:.0f}" y="{55+i*24}" {FONT} font-size="8" fill="#2b2f36">{v:.1f}</text>' for i, (l, v, c) in enumerate((("D  SECOND DOOR", 7.0, TEAL), ("B  FASTER HATCH", 5.6, "#9fb4c4"), ("C  MOVE QUARTERS", 5.5, "#9fb4c4")))))
A["f5s7"] = svg("f5s7", office_wall("#dcd8cf") + window_view("f5s7", 506, 22, 110, 84, ground="#eef1f3")
                + f'<rect x="130" y="14" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(150 24)">{c5_mx}</g>'
                + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                + paper(150, 170, 150, 44, rot=-4, lines=0, inner=f'<text x="160" y="186" {FONT} font-size="7" fill="{NAVY}">DEVELOPMENT RESERVE</text><text x="160" y="205" {FONT} font-size="13" fill="#2b2f36">$11.0M</text>')
                + sticky(330, 168, ("D: $4.6M", "6 WEEKS"), rot=5, size=9, w=66, h=40)
                + paper_cup(470, 206, .8) + mug(560, 210, "#c0473b", .9, False))

# s9 Who checks these (flashback, unchanged): the Thursday of week eleven at the pressure test cell. Two figures from behind at the valve
# panel, one in a work jacket zipped to the collar with his left hand in his pocket, bending toward the six red lockout tags, each with
# a name and a date. The tags sway.
frank = (f'<g transform="translate(250 196)"><path d="M-9 0L-8 -27H8L9 0H3L1 -19H-1L-3 0Z" fill="#3a3f46"/><path d="M-13 -24Q-14 -46 0 -47Q14 -46 13 -24Z" fill="#8a6a3c"/>'
         f'<path d="M-13 -42L-16 -22" stroke="#8a6a3c" stroke-width="5.5" stroke-linecap="round"/><path d="M12 -42L12 -28" stroke="#8a6a3c" stroke-width="5.5" stroke-linecap="round"/>'
         f'<path d="M7 -30h8v6h-8z" fill="#6f5530"/><path d="M-7 -46Q0 -49 7 -46" stroke="#6f5530" stroke-width="3" fill="none"/>'
         f'<circle cx="0" cy="-55" r="7.5" fill="{SKIN[1]}"/><path d="M-7.6 -54Q-8 -63 0 -63Q8 -63 7.6 -54Q6 -51 0 -51Q-6 -51 -7.6 -54Z" fill="#9a9a9a"/></g>')
A["f5s9"] = svg("f5s9", test_cell("f5s9", floor_y=176) + f'<rect x="430" y="40" width="120" height="136" fill="#6b747c"/><rect x="436" y="46" width="108" height="130" fill="#7d868f"/><rect x="528" y="104" width="8" height="22" rx="2" fill="#e2a531"/>'
                + valve_panel(160, 50, 200, 96) + f'<rect x="160" y="150" width="200" height="6" fill="#5b636b"/>' + lockout_tags(198, 150, 6, 24)
                + "".join(f'<path d="M{193+i*24} {170}h10M{193+i*24} {174}h8" stroke="#3a3f46" stroke-width="1"/>' for i in range(6))
                + frank + figure(316, 200, 60, top="#3f5a48", legs="#2f3a46", hair="#2b2420"), )

# s10 Write it down: 1000, four point four. Nadia's tablet at the galley table with a blank decision record, its headings waiting and
# the cursor in the first one; the rig parts drifting in a mesh bag by her elbow (a spare fan, a coil of duct, a roll of gray tape); and
# Lucia's medical tablet clipped to the table with the morning's headache round, three fours and Eli's mother's ten. The light on the
# rail; the bag turns a little.
c5_rec = (f'<rect width="290" height="140" fill="#f6f8fa"/><rect width="290" height="19" fill="{NAVY}"/><text x="8" y="13.5" {FONT} font-size="8.8" fill="#fff">DECISION RECORD  ·  HEARTH AIR  ·  FD 5</text>'
          + "".join(f'<text x="10" y="{36+i*17}" {FONT} font-size="8.2" fill="#5b636b">{t}</text><path d="M104 {37+i*17}H280" stroke="#d6dce1" stroke-width="1"/>'
                    for i, t in enumerate(("PROBLEM", "OPTIONS", "MUSTS", "WANTS, WEIGHTS", "PICK", "ASSUMPTIONS", "ITEM 6")))
          + f'<rect class="cursor" x="106" y="27" width="1.6" height="10" fill="#2b2f36"/>')
c5_head = (f'<rect width="112" height="92" fill="#f6f8fa"/><rect width="112" height="16" fill="#5b636b"/><text x="6" y="11.5" {FONT} font-size="7.4" fill="#fff">HEADACHE 0-10 · 1000</text>'
           + "".join(f'<text x="8" y="{32+i*15}" {FONT} font-size="8" fill="#2b2f36">{a}</text><text x="104" y="{32+i*15}" text-anchor="end" {MONO} font-size="9" fill="{c}">{b}</text>'
                     for i, (a, b, c) in enumerate((("TESS", "4", "#2b2f36"), ("NADIA", "4", "#2b2f36"), ("ELI", "4", "#2b2f36"), ("ELI'S MOM", "10", RED)))))
meshbag = (f'<g class="sway" style="--o:430px 40px"><path d="M430 22V40" stroke="#c9ccd1" stroke-width="1.3"/>'
           f'<path d="M384 46Q430 34 476 46L484 132Q430 146 376 132Z" fill="#2b2f36" opacity=".25"/>'
           + c5_fan(414, 82, 20)
           + f'<path d="M440 104q14 -6 26 2q12 8 0 16q-12 8 -26 2" stroke="#9aa3ab" stroke-width="10" fill="none"/><path d="M440 104q14 -6 26 2q12 8 0 16q-12 8 -26 2" stroke="#6b737b" stroke-width="10" fill="none" stroke-dasharray="2 5"/>'
           + f'<circle cx="452" cy="72" r="12" fill="#9aa3ab"/><circle cx="452" cy="72" r="5" fill="#5b636b"/>'
           + f'<path d="M384 46Q430 34 476 46L484 132Q430 146 376 132Z" fill="none" stroke="#c9ccd1" stroke-width="1"/>'
           + "".join(f'<path d="M{384+k*12} {44-(k%2)}L{378+k*13} 136" stroke="#c9ccd1" stroke-width=".7" opacity=".7"/>' for k in range(9))
           + "".join(f'<path d="M380 {58+k*16}Q430 {50+k*16} 480 {58+k*16}" stroke="#c9ccd1" stroke-width=".7" fill="none" opacity=".7"/>' for k in range(5)) + '</g>')
A["f5s10"] = svg("f5s10", c1_wall("f5s10", red=False) + c3_galley() + c4_light()
                 + c3_tablet(30, 22, 290, 140, c5_rec, rot=-2)
                 + meshbag
                 + c3_tablet(500, 60, 112, 92, c5_head, rot=5))

# s11 What to watch: 1300, the number past five. HEARTH's caution and warning panel by the forward hatch with its message line reading
# CO2 HIGH in amber and channel two at five point oh, the Keel's tone speaker beside it glowing with its three falling notes, and the
# galley board with Tess's call in marker under Nadia's line, her name by the three in the morning watch. The dim caution light from
# the corner; the speaker breathes.
A["f5s11"] = svg("f5s11", c1_wall("f5s11", red=True)
                 + c4_msg(30, 12, 190, (("CO2 HIGH", "#e2a531"),), size=11)
                 + c2_cw_panel(30, 44, blank=False, p="101.3", t="19.4")
                 + f'<rect x="142" y="114" width="66" height="22" rx="2" fill="#1c2a22"/><text x="202" y="130" text-anchor="end" {MONO} font-size="13" fill="#e2a531">5.0</text>'
                 + c4_speaker(272, 92, 22, "KEEL TONE", "glow")
                 + c5_board(336, 26, 274, 150, ("B  3 CANISTERS, TONIGHT", "PAVEL'S PATCH ASAP", "ALL STAY IN HEARTH", ("0300 WATCH:  TESS", "#3f5f7f")), 12.5, 28))

# s12 Into the drawing: 1500, five point four, through the aft hatch into the Keel and on into Halo's capsule. Nadia's hand on the
# hatch rim going through, the way she always does; past it the backs of the capsule's seats and the stowage behind them opened, the
# lifeboat's lithium hydroxide canisters standing in their foam like paint cans, eight in two rows. Eli's flashlight on them, and
# his hand in the blue fleece on the first one. The light falls across the cans.
cans = "".join(c5_can(352 + c * 38, 118 + r * 52, .95) for r in range(2) for c in range(4))
A["f5s12"] = svg("f5s12", f'<rect width="{W}" height="{H}" fill="#6c757d"/><path d="M120 0H640V220H120Z" fill="#8e979f"/>'
                 + "".join(f'<path d="M{x} 0V220" stroke="#7d868e" stroke-width="2"/>' for x in (200, 300, 610))
                 + f'<path d="M150 40H280M150 52H260M150 170H290M150 182H270" stroke="#5b636b" stroke-width="3"/>'
                 + "".join(f'<g transform="translate({x} 200)"><rect x="-40" y="-120" width="80" height="120" rx="14" fill="#3b4450"/><rect x="-30" y="-142" width="60" height="28" rx="10" fill="#465060"/>'
                           f'<path d="M-36 -86H36" stroke="#2b2f36" stroke-width="3"/><rect x="-6" y="-62" width="12" height="40" rx="3" fill="#2b2f36" opacity=".5"/></g>' for x in (200, 290))
                 + f'<rect x="330" y="30" width="186" height="170" rx="6" fill="#4a515e"/><rect x="338" y="58" width="170" height="134" rx="4" fill="#2b3038"/>'
                 + f'<rect x="338" y="38" width="170" height="16" rx="2" fill="#e9e6df"/><text x="423" y="50" text-anchor="middle" {FONT} font-size="8.6" fill="#2b2f36">STOWAGE  ·  LiOH CANISTERS  8</text>'
                 + f'<path d="M342 120H504M342 172H504" stroke="#4f5865" stroke-width="5"/>' + cans
                 + f'<path d="M516 34L560 22V208L516 196Z" fill="#5b636b"/><path d="M522 40L554 32V198L522 190Z" fill="#6b747c"/><rect x="540" y="104" width="8" height="24" rx="3" fill="#9aa3ab"/>'
                 + f'<rect x="580" y="60" width="44" height="100" rx="6" fill="#5a6f86"/>'
                 + c1_beam(640, 10, 420, 132, 150, ".14")
                 + c1_hand(400, 126, rot=-150, s=.8, sleeve="#2f7fd8", skin=SKIN[1])
                 + f'<path d="M-60 -20A130 130 0 0 1 70 110A130 130 0 0 1 -60 240" fill="none" stroke="{ALU3}" stroke-width="40"/>'
                 + f'<path d="M-60 -20A130 130 0 0 1 70 110A130 130 0 0 1 -60 240" fill="none" stroke="{ALU2}" stroke-width="26"/>'
                 + "".join(f'<circle cx="{-60+130*math.cos(math.radians(a)):.1f}" cy="{110+130*math.sin(math.radians(a)):.1f}" r="2.2" fill="#5b636b"/>' for a in range(-70, 80, 14))
                 + c1_hand(30, 96, rot=-12, s=.85, sleeve="#4f5f74", skin=SKIN[0]))

# End, the slate: 1700, five point eight, at the galley table. Eli's rig built: a spare cabin fan taped to a flexible duct, the duct
# into a mesh bag out of his dive kit with the three canisters in a row like paint cans, most of a roll of gray tape. Beside it his
# dive slate velcroed to the galley wall with tonight's line in his capitals, and Tess's word under it in her hand: DAY 5. AIR'S THIN.
# CREW'S NOT. ACCURATE. The light on the rail; the pencil swings on its string.
c5_slate = (f'<g transform="rotate(3 538 104)"><rect x="456" y="34" width="164" height="126" rx="8" fill="#f2f2ec" stroke="#c9ccd1" stroke-width="3"/>'
            f'<circle cx="468" cy="46" r="3.5" fill="none" stroke="#9aa4ad" stroke-width="2"/>'
            + "".join(f'<text x="538" y="{66+k*22}" text-anchor="middle" {HAND} font-size="15" fill="#2b2f36">{t}</text>' for k, t in enumerate(("DAY 5.", "AIR'S THIN.", "CREW'S NOT.")))
            + f'<text x="552" y="148" text-anchor="middle" {HAND} font-size="12" fill="#3f5f7f" transform="rotate(-3 552 144)">ACCURATE.</text></g>'
            f'<g class="sway" style="--o:468px 46px"><path d="M468 46Q452 110 470 178" stroke="#c9ccd1" stroke-width="1.4" fill="none"/><g transform="translate(470 186) rotate(-12)"><rect x="-4" y="-10" width="8" height="30" rx="2" fill="#c0473b"/><path d="M-4 20L0 27L4 20Z" fill="#2b2f36"/></g></g>')
rig = (c5_duct(150, 112, 262, 132, 22, 24)
       + c5_fan(118, 104, 30) + f'<path d="M150 88Q160 104 150 122" stroke="#b9bcc0" stroke-width="9" fill="none" opacity=".95"/><path d="M98 74Q118 68 138 74" stroke="#b9bcc0" stroke-width="7" fill="none" opacity=".9"/>'
       + f'<path d="M258 92Q330 78 404 92L414 166H250Z" fill="#2b2f36" opacity=".22"/>'
       + c5_can(292, 160, 1.15) + c5_can(332, 162, 1.15) + c5_can(372, 160, 1.15)
       + f'<path d="M258 92Q330 78 404 92L414 166H250Z" fill="none" stroke="#c9ccd1" stroke-width="1.2"/>'
       + "".join(f'<path d="M{262+k*16} {90-(k%2)}L{254+k*17} 166" stroke="#c9ccd1" stroke-width=".8" opacity=".75"/>' for k in range(10))
       + "".join(f'<path d="M254 {104+k*16}Q330 {96+k*16} 410 {104+k*16}" stroke="#c9ccd1" stroke-width=".8" fill="none" opacity=".75"/>' for k in range(4))
       + f'<path d="M256 116V146" stroke="#b9bcc0" stroke-width="12" opacity=".95"/>'
       + f'<g transform="translate(66 186) rotate(-10)"><circle r="20" fill="#b9bcc0"/><circle r="10" fill="#6b4a2a"/><circle r="7" fill="#8a929a"/><path d="M18 -6L44 -14V-2L18 4Z" fill="#b9bcc0"/></g>')
A["f5-end"] = svg("f5-end", c1_wall("f5-end", red=False) + c3_galley() + c4_light()
                  + rig + c5_slate)

# ---------------------------------------------------------------- Chapter 6
# Chapter 6 keys: f6-lesson, f6s1, f6s2, f6s4, f6s5, f6s6, f6s7, f6s9, f6s11, f6s12, f6-end. Weeks 11 to 14, late March into April:
# the plains starting to green, snow on the peaks. Skipped: f6s3 (Amara's agenda for Halo's review; a page with a line missing would
# be a screen of nothing new), f6s8 (Helen's note asking for ground commanding; a note at a desk) and f6s10 (the acceptance section and
# its certificate page would repeat the agreement page in f6s2).

def c6_bag(x, y, w, h, inner, label=True):
    """A clear zip bag with a printed label, holding one part."""
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="#e9f0f4" opacity=".75" stroke="#b9c6cf"/><path d="M{x} {y+6}H{x+w}" stroke="#7fa8c6" stroke-width="2"/>'
            + inner + (f'<rect x="{x+w*.15:.1f}" y="{y+h-12}" width="{w*.7:.1f}" height="8" fill="#fff"/><path d="M{x+w*.2:.1f} {y+h-8}h{w*.5:.1f}" stroke="#5b636b" stroke-width="1.5"/>' if label else ''))


def c6_tamarack(x, y, s=1.0):
    """Tamarack Life Systems: a low metal building that sold tractors once, three old service bay doors, a small office end. 300 wide at s=1."""
    ribs = "".join(f'<path d="M{i*10} 22V90" stroke="#a9b0b4" stroke-width="1.2"/>' for i in range(31))
    bays = "".join(f'<rect x="{110+k*58}" y="40" width="46" height="50" fill="#d8dcde"/>' + "".join(f'<path d="M{110+k*58} {46+j*7}h46" stroke="#b9bfc3" stroke-width="1.5"/>' for j in range(6)) for k in range(3))
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 22L150 6L300 22V90H0Z" fill="#c4c9cc"/>{ribs}<path d="M0 22L150 6L300 22" stroke="#8d969f" stroke-width="3" fill="none"/>'
            f'<rect x="10" y="38" width="80" height="52" fill="#b9c0c4"/><rect x="18" y="48" width="28" height="24" fill="#6f8fa6"/><rect x="54" y="48" width="28" height="24" fill="#6f8fa6"/><rect x="40" y="74" width="16" height="16" fill="#5b636b"/>'
            f'{bays}<rect x="10" y="26" width="80" height="10" fill="#2f6a5a"/></g>')


def c6_elevator(x, y, s=1.0):
    """A concrete grain elevator: a row of silos and the head house on top."""
    return (f'<g transform="translate({x} {y}) scale({s})">' + "".join(f'<rect x="{i*18}" y="20" width="18" height="90" fill="#d9d6cc"/><path d="M{i*18+18} 20V110" stroke="#bdb9ad" stroke-width="2"/>' for i in range(4))
            + f'<rect x="20" y="0" width="34" height="22" fill="#cfccc0"/><rect x="26" y="6" width="8" height="8" fill="#8d969f"/></g>')


def c6_magnets(x, y, n=20, green=4, cols=10, gap=22):
    """Pavel's hand drawn work package grid: twenty boxes in marker, a magnet in each, the finished ones green."""
    out = ""
    for i in range(n):
        cx, cy = x + (i % cols) * gap, y + (i // cols) * 26
        out += f'<rect x="{cx}" y="{cy}" width="18" height="20" fill="none" stroke="{NAVY}" stroke-width="1.4"/><text x="{cx+9}" y="{cy+8}" text-anchor="middle" {HAND} font-size="6" fill="{NAVY}">{i+1}</text>'
        out += f'<circle cx="{cx+9}" cy="{cy+14}" r="4" fill="{GRN if i < green else "#d9a43a"}"/>'
    return out


def c6_rack(x, y, s=1.0, cover=True):
    """Tamarack's air revitalization rack: a tall gray frame with drawers, a fan grille and connectors on its face."""
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="0" y="0" width="56" height="110" fill="#8d969f"/><rect x="4" y="4" width="48" height="102" fill="#b4bcc4"/>'
            + "".join(f'<rect x="8" y="{10+k*20}" width="40" height="16" fill="#9aa3ab"/><rect x="24" y="{16+k*20}" width="8" height="3" fill="#5b636b"/>' for k in range(3))
            + f'<circle cx="28" cy="84" r="12" fill="#5b636b"/>' + "".join(f'<path d="M18 {78+j*4}h20" stroke="#8d969f" stroke-width="1.5"/>' for j in range(4))
            + f'<circle class="blink" cx="46" cy="10" r="2" fill="{GRN}"/></g>')


# Lesson: the avionics shop at the Erie airport on a Saturday. Colleen's blue and white airplane with its instrument panel open and an
# empty slot where the new radio goes, a tech's cart beside it, and on the workbench two coffees and one typed work order. The coffees steam.
panel = (f'<g transform="translate(150 40)"><rect width="220" height="96" rx="6" fill="#2b2f36"/><rect x="8" y="8" width="204" height="80" rx="4" fill="#3a3f46"/>'
         + "".join(f'<circle cx="{34+c*38}" cy="{30+r*34}" r="13" fill="#15181c" stroke="#5b636b" stroke-width="2"/><path d="M{34+c*38} {30+r*34}l0 -9" stroke="#e8e6e0" stroke-width="1.5" transform="rotate({c*50+r*30-40} {34+c*38} {30+r*34})"/>' for r in range(2) for c in range(3))
         + f'<rect x="146" y="14" width="56" height="16" fill="#15181c"/><rect x="146" y="36" width="56" height="16" fill="#0f1114" stroke="#e0a83c" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="146" y="58" width="56" height="16" fill="#15181c"/>'
         + f'<path d="M160 52q4 18 -10 30M172 52q2 20 8 32M186 52q-2 16 12 30" stroke="#c0473b" stroke-width="2" fill="none"/><path d="M166 52q0 22 -2 34" stroke="#e8e6e0" stroke-width="2" fill="none"/></g>')
work_order = (f'<g transform="rotate(-3 520 170)"><rect x="456" y="128" width="120" height="80" fill="#fbfaf6" stroke="#d9d4c8"/><text x="466" y="142" {FONT} font-size="8" fill="{NAVY}">WORK ORDER</text>'
              + "".join(f'<rect x="466" y="{152+i*10}" width="6" height="6" fill="none" stroke="#5b636b"/><path d="M478 {156+i*10}h{60+(i*17)%30}" stroke="#9aa4ad" stroke-width="2"/>' for i in range(5))
              + f'<path d="M466 202h40M520 202h40" stroke="#5b636b" stroke-width="1"/></g>')
A["f6-lesson"] = svg("f6-lesson", f'<rect width="{W}" height="{H}" fill="#d9dcd8"/>' + "".join(f'<path d="M{x} 0V150" stroke="#c9ccc8" stroke-width="2"/>' for x in range(0, 640, 30))
                     + f'<rect x="0" y="0" width="640" height="26" fill="#5f6a72"/><rect y="150" width="{W}" height="70" fill="#9aa0a3"/>'
                     + f'<path d="M126 26H394Q412 26 412 44V150H108V44Q108 26 126 26Z" fill="#eef1f4"/><path d="M108 120H412" stroke="#2d5a9a" stroke-width="7"/><path d="M118 34H402V40H118Z" fill="#c9ccd1"/>' + panel
                     + f'<path d="M150 136H370L384 160H136Z" fill="#c9ccd1"/><rect x="200" y="160" width="12" height="40" fill="#6b6f75"/>'
                     + tool_cart(30, 152, "#2d5a9a") + f'<rect x="420" y="150" width="210" height="8" fill="{WOOD2}"/><path d="M436 158V220M614 158V220" stroke="#5a5f66" stroke-width="5"/>'
                     + work_order + paper_cup(440, 150, .8) + paper_cup(600, 150, .8) + steam(436, 116, 1) + steam(596, 116, 1)
                     + f'<rect x="440" y="40" width="160" height="80" fill="#a9aead"/>' + "".join(f'<circle cx="{450+(i%13)*12}" cy="{50+(i//13)*12}" r="1.5" fill="#7d8488"/>' for i in range(78))
                     + f'<path d="M470 60l0 30M500 54v40M540 58v28" stroke="#3a3f46" stroke-width="3"/>')

# s1 Four bags: eight in the morning in the HEARTH room. Pavel's gray plastic crate on the table with its lid off, and out of it four
# clear bags with neat printed labels: the converter with a fan grille, a short cable with a different plug at each end, two brass fittings.
conv = f'<rect x="166" y="150" width="50" height="28" rx="2" fill="#7d868f"/>' + "".join(f'<path d="M172 {155+j*5}h12" stroke="#4c565e" stroke-width="2"/>' for j in range(4)) + '<rect x="196" y="158" width="14" height="10" fill="#4c565e"/>'
cable = f'<path d="M262 166q20-20 40 0t40 0" stroke="#2b2f36" stroke-width="4" fill="none"/><rect x="252" y="160" width="12" height="12" fill="#5b636b"/><rect x="340" y="161" width="16" height="10" rx="2" fill="#3f7fc8"/>'
brass = lambda x: f'<g transform="translate({x} 166)"><rect x="-10" y="-6" width="12" height="12" fill="#c9a04a"/><rect x="2" y="-4" width="10" height="8" fill="#b88a34"/><path d="M-10 -6v12M-4 -6v12" stroke="#a57a2a"/></g>'
A["f6s1"] = svg("f6s1", office_wall("#dfdbd2") + window_view("f6s1", 430, 22, 170, 92, ground="#a7a87a") + c5_board133(60, 24, 150, 86)
                + table(20, 126, 600, legs=False) + f'<rect x="20" y="137" width="600" height="83" fill="#8a6a4c"/>'
                + f'<path d="M40 136L56 98H154L170 136Z" fill="#6b737b"/><path d="M56 98H154L150 106H60Z" fill="#454c53"/><path d="M50 140L58 128H160L168 140Z" fill="#7d868f" transform="translate(-4 -4) rotate(-3 108 134)" opacity="0"/>'
                + c6_bag(158, 140, 66, 56, conv) + c6_bag(246, 140, 118, 56, cable) + c6_bag(384, 142, 50, 52, brass(410)) + c6_bag(450, 144, 50, 52, brass(476))
                + mug(560, 136, TEAL, .9))

# s2 What we bought: Tuesday afternoon, FRO's purchase agreement with Tamarack on Amara's desk. Line one highlighted, one rack in
# standard configuration per proposal, a delivery date in week twenty two, and nowhere a line naming an interface control document.
agree = (f'<g transform="rotate(-2 300 116)"><rect x="170" y="14" width="260" height="200" fill="#fbfaf6" stroke="#d9d4c8"/><text x="184" y="34" {FONT} font-size="9" fill="{NAVY}">PURCHASE AGREEMENT</text>'
         f'<text x="184" y="46" {FONT} font-size="6.5" fill="#5b636b">FRO / TAMARACK LIFE SYSTEMS</text>'
         f'<rect x="180" y="58" width="240" height="14" fill="#f4e66b" opacity=".85"/><text x="184" y="68" {FONT} font-size="7.5" fill="#2b2b2b">1. One air revitalization rack, standard configuration.</text>'
         + "".join(f'<path d="M184 {86+i*12}h{170+(i*31)%50}" stroke="#b9c0c6" stroke-width="3" stroke-linecap="round"/>' for i in range(4))
         + f'<text x="184" y="146" {FONT} font-size="7.5" fill="#2b2b2b">4. Delivery: program week 22.</text>'
         + "".join(f'<path d="M184 {162+i*12}h{150+(i*23)%60}" stroke="#b9c0c6" stroke-width="3" stroke-linecap="round"/>' for i in range(3)) + '</g>')
A["f6s2"] = svg("f6s2", f'<rect width="{W}" height="{H}" fill="#b9a383"/>' + "".join(f'<path d="M0 {y}H640" stroke="#a8916f" stroke-width="1.5"/>' for y in range(14, 220, 22))
                + agree + paper(450, 40, 140, 110, rot=4, lines=0, inner=f'<text x="462" y="58" {FONT} font-size="7" fill="{NAVY}">TAMARACK PROPOSAL</text>' + "".join(f'<path d="M462 {72+i*12}h{90+(i*19)%30}" stroke="#9aa4ad" stroke-width="2.5" stroke-linecap="round"/>' for i in range(6)))
                + f'<path d="M70 196L150 172" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>' + mug(90, 120, "#c0473b"))

# s4 Two week pieces: Monday of week thirteen, the flight software lead's plan on the HEARTH room whiteboard. Six two week boxes in a
# row, a sticky note card or three in each, a demo star at the end of every box, and the rack simulator on a cart under it, its light blinking.
spr = ""
for i in range(6):
    bx = 86 + i * 78
    spr += f'<rect x="{bx}" y="50" width="70" height="86" fill="none" stroke="{NAVY}" stroke-width="2"/><text x="{bx+35}" y="64" text-anchor="middle" {HAND} font-size="9" fill="{NAVY}">S{i+1}</text>'
    for j in range(3 - (i % 2)):
        spr += f'<rect x="{bx+8+(j%2)*28}" y="{72+j*18}" width="24" height="14" fill="{("#f4dd6b", "#9fd0b4", "#f2b6a6")[(i+j)%3]}" transform="rotate({(j*5)%7-3} {bx+20} {79+j*18})"/>'
    spr += f'<path d="M{bx+60} 128l3 6l6 1l-5 4l2 6l-6 -3l-6 3l2 -6l-5 -4l6 -1z" fill="#e0a83c"/>'
A["f6s4"] = svg("f6s4", office_wall("#dfdbd2") + whiteboard(60, 22, 520, 132, f'<text x="86" y="42" {HAND} font-size="10" fill="{NAVY}">RACK LINK · 2 WEEK SPRINTS · DEMO EACH</text>' + spr)
                + f'<rect x="250" y="176" width="140" height="8" fill="#5b636b"/><rect x="262" y="150" width="116" height="26" rx="2" fill="#3a3f46"/>' + "".join(f'<rect x="{270+k*14}" y="158" width="8" height="10" fill="#5b636b"/>' for k in range(5))
                + f'<circle class="blink" cx="366" cy="163" r="3" fill="{GRN}"/><path d="M260 184V214M380 184V214" stroke="#5b636b" stroke-width="4"/><circle cx="260" cy="216" r="3.5" fill="#2a2d33"/><circle cx="380" cy="216" r="3.5" fill="#2a2d33"/>')

# s5 Sixty one: Wednesday in Frederick. Tamarack's low metal building past the grain elevator, three old service bay doors where the clean
# room is now, a few cars in the lot, the plains turning green and the Range far off in the west. The clouds drift.
A["f6s5"] = svg("f6s5", f'<rect width="{W}" height="{H}" fill="url(#f6s5-sky)"/>' + clouds(pts=((120, 24, .9), (430, 34, .7)))
                + f'<g transform="translate(0 18) scale(1 .8)">{mountains(far="#8a95b0", near="#76849a")}</g>'
                + f'<rect y="130" width="{W}" height="90" fill="#a3ab78"/><path d="M0 130H640" stroke="#8f9866" stroke-width="2"/>'
                + c6_elevator(70, 48, .9) + c6_tamarack(250, 64, 1.08) + f'<rect y="162" width="{W}" height="30" fill="#7d8184"/><path d="M0 177H640" stroke="#e8e6e0" stroke-width="1.5" stroke-dasharray="14 12"/>'
                + f'<rect x="250" y="160" width="330" height="4" fill="#9a9e96"/>'
                + "".join(f'<g transform="translate({x} 152)"><rect x="-14" y="-8" width="28" height="9" rx="3" fill="{c}"/><rect x="-8" y="-13" width="16" height="6" rx="2" fill="{c}"/><circle cx="-8" cy="2" r="2.6" fill="#222"/><circle cx="8" cy="2" r="2.6" fill="#222"/></g>' for x, c in ((290, "#8a3a32"), (330, "#d6dade"), (370, "#3f5a78"), (530, "#5f6a5a")))
                + f'<path d="M0 200H640" stroke="#8f9866" stroke-width="2"/>' + "".join(f'<path d="M{x} 192v20M{x-4} 196h8" stroke="#6b5a44" stroke-width="2"/>' for x in range(20, 640, 60)),
                sky("f6s5", "#5f93c4", "#a6c6dc", "#e3eadf"))

# s6 The wall: Pavel's office in Frederick. The hand drawn whiteboard schedule, twenty work packages with a magnet in each and four of
# them green, two weeks of acceptance testing, delivery in week twenty two circled twice, and the chamber booking sheet taped by the door.
A["f6s6"] = svg("f6s6", office_wall("#e2ded4", 176, "#8a8e86") + whiteboard(40, 22, 440, 140,
                f'<text x="60" y="44" {HAND} font-size="10" fill="{NAVY}">REWORK · 20 WORK PACKAGES</text>' + c6_magnets(60, 54, 20, 4, 10, 22)
                + f'<rect x="290" y="56" width="70" height="44" fill="none" stroke="{NAVY}" stroke-width="1.6"/><text x="296" y="74" {HAND} font-size="8" fill="{NAVY}">ACCEPT</text><text x="296" y="88" {HAND} font-size="8" fill="{NAVY}">TEST 2 WK</text>'
                + f'<path d="M270 78H286M362 78H380" stroke="{NAVY}" stroke-width="1.6"/><text x="384" y="82" {HAND} font-size="12" fill="{NAVY}">WK 22</text>'
                + f'<ellipse cx="406" cy="78" rx="30" ry="14" fill="none" stroke="{RED}" stroke-width="2"/><ellipse cx="407" cy="77" rx="34" ry="17" fill="none" stroke="{RED}" stroke-width="1.6" transform="rotate(-4 407 77)"/>'
                + f'<text x="60" y="130" {HAND} font-size="8" fill="#5b636b">4 done · plan 5 by Fri</text>')
                + f'<rect x="510" y="30" width="100" height="146" fill="#b49470"/><rect x="516" y="36" width="88" height="140" fill="#c4a47e"/><circle cx="596" cy="110" r="4" fill="#d9c08a"/>'
                + paper(490, 46, 46, 60, rot=3, lines=6, inner=f'<text x="495" y="58" {FONT} font-size="5.5" fill="{NAVY}">CHAMBER</text><rect x="492" y="82" width="42" height="10" fill="#f2b6a6" opacity=".7"/>')
                + f'<rect x="508" y="44" width="12" height="5" fill="#e9dfb0" opacity=".9"/>' + mug(80, 196, "#2f6a5a"))

# s7 Nine days: Thursday morning in the high bay. Plywood walls stood up on the tape around quarter four and the hygiene station, a
# bunk inside with a blanket, a tablet on a stand by the red X acting as the station's caution panel, and the rack simulator on Tiago's bench.
A["f6s7"] = svg("f6s7", highbay("f6s7", floor_y=150) + tape_rect(40, 158, 600, 214, .06) + red_x(56, 186, 8)
                + f'<path d="M330 70H600V196H330Z" fill="#d8b98a"/><path d="M330 70H600" stroke="#c4a374" stroke-width="3"/><path d="M420 70V196M510 70V196" stroke="#c4a374" stroke-width="2"/>'
                + f'<path d="M340 90H410V196H340Z" fill="#a37f52" opacity=".55"/><rect x="346" y="150" width="60" height="18" rx="3" fill="#7a8fa6"/><rect x="346" y="146" width="18" height="8" rx="3" fill="#eef1f4"/>'
                + f'<text x="530" y="100" {HAND} font-size="9" fill="#6b4e2e">HYG</text><text x="440" y="100" {HAND} font-size="9" fill="#6b4e2e">Q4</text>'
                + f'<path d="M100 196V140" stroke="#5b636b" stroke-width="3"/><path d="M90 196h20" stroke="#5b636b" stroke-width="3"/><rect x="80" y="112" width="44" height="30" rx="3" fill="#2b2f36"/><rect x="84" y="116" width="36" height="22" fill="#2a3440"/><rect class="blink" x="88" y="120" width="28" height="7" fill="#e0a83c"/><path d="M90 132h22" stroke="#9aa4ad" stroke-width="2"/>'
                + table(160, 150, 130, h=46) + f'<rect x="176" y="128" width="90" height="22" rx="2" fill="#3a3f46"/>' + "".join(f'<rect x="{184+k*14}" y="134" width="8" height="10" fill="#5b636b"/>' for k in range(4))
                + f'<circle class="blink" cx="256" cy="139" r="3" fill="{GRN}"/>')

# s9 The long pole: Monday of week fourteen, Tiago's integration sequence laid across the conference table. A long strip of steps with
# the rack's install marked in week twenty four, a stand-in box sketched beside it in pencil, and Amara's index card in a badge holder.
seq = "".join(f'<rect x="{60+i*42}" y="{124+(i%2)*4}" width="38" height="18" rx="2" fill="{"#e0a83c" if i == 7 else "#dfe9f2"}" stroke="{NAVY}" stroke-width=".8"/>' for i in range(12))
A["f6s9"] = svg("f6s9", office_wall("#d9d4c8", 110, "#6a5a48") + f'<path d="M0 110H640V220H0Z" fill="#8a6a4c"/>'
                + f'<g transform="rotate(-1.5 320 140)"><rect x="40" y="108" width="540" height="56" fill="#fbfaf6" stroke="#d9d4c8"/><text x="50" y="120" {FONT} font-size="7" fill="{NAVY}">HEARTH INTEGRATION SEQUENCE</text>{seq}'
                + f'<text x="358" y="158" {FONT} font-size="6.5" fill="#8a5a1a">WK 24 RACK IN</text></g>'
                + f'<g transform="rotate(4 420 190)"><rect x="380" y="172" width="90" height="40" fill="#fbfaf6" stroke="#d9d4c8"/><path d="M398 186l20 -8l30 6l-20 8z M398 186v14l20 8v-14 M418 192v14l30 -6v-14" stroke="#6b6f75" stroke-width="1.4" fill="none"/>'
                + f'<text x="388" y="208" {HAND} font-size="6.5" fill="#5b636b">stand-in?</text></g>'
                + f'<g transform="rotate(-8 160 186)"><rect x="120" y="164" width="70" height="46" rx="5" fill="#cfe0ea" opacity=".8" stroke="#9fb4c4"/><rect x="128" y="172" width="54" height="32" fill="#fbfaf6"/>'
                + f'<text x="132" y="184" {HAND} font-size="6" fill="#3a3f46">6 WEEKS LATE</text><text x="132" y="196" {HAND} font-size="6" fill="#3a3f46">4 OUT</text><rect x="148" y="158" width="14" height="8" rx="2" fill="#5b636b"/></g>'
                + window_view("f6s9", 240, 14, 180, 80, ground="#a7a87a") + mug(560, 196, TEAL, .9))

# s11 The next one: Wednesday, Jun's chart of every change notice so far on the HEARTH room screen. Each notice a short dark bar of
# forty minutes of work and a long pale stretch of days waiting in the signature queue, row after row. A sticky with Amara's question.
rows = ""
for r in range(6):
    x = 60
    for k in range(4):
        rows += f'<rect x="{x}" y="{24+r*15}" width="5" height="9" fill="{NAVY}"/>'
        wait = 20 + (r * 13 + k * 29) % 34
        rows += f'<rect x="{x+6}" y="{27+r*15}" width="{wait}" height="3" fill="#c9d0d6"/>'
        x += wait + 8
rows += f'<g {FONT} font-size="6" fill="#5b636b"><text x="8" y="12">CHANGE NOTICES · WORK VS. WAITING</text>' + "".join(f'<text x="8" y="{32+r*15}">CN-{r+1}</text>' for r in range(6)) + '</g>'
rows += f'<rect x="200" y="112" width="5" height="6" fill="{NAVY}"/><text x="208" y="118" {FONT} font-size="5.5" fill="#5b636b">40 min work</text><rect x="248" y="114" width="16" height="3" fill="#c9d0d6"/><text x="268" y="118" {FONT} font-size="5.5" fill="#5b636b">days waiting</text>'
A["f6s11"] = svg("f6s11", office_wall("#dcd8cf") + f'<rect x="150" y="14" width="340" height="140" rx="4" fill="#23272d"/><g transform="translate(170 23)"><rect width="300" height="122" fill="#fbfcfd"/>{rows}</g>'
                 + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                 + sticky(510, 40, ("HEARTH's,", "or ours?", "- A"), rot=5, size=8, w=66, h=50) + laptop(240, 198, .5) + mug(470, 200, "#3f7fc8", .9))

# s12 Out loud: Thursday, Halo's schedule review just for the rack. Halo's assembly chart on the wall screen with the rack still pinned in
# week twenty two, the speakerphone with Frederick on the line, and two empty chairs at FRO's end. The phone's light blinks.
asm = (f'<rect width="300" height="120" fill="#fbfcfd"/><rect width="300" height="13" fill="#2f4a6a"/><text x="6" y="9.5" {FONT} font-size="7.5" fill="#fff">HALO STATION ASSEMBLY</text>'
       + "".join(f'<text x="{64+i*46}" y="24" {FONT} font-size="6" fill="#5b636b">WK {16+i*6}</text><path d="M{62+i*46} 28V114" stroke="#e1e5e8"/>' for i in range(5))
       + f'<g {FONT} font-size="6.5" fill="#3a3f46"><text x="6" y="44">HEARTH</text><text x="6" y="64">AIR RACK</text><text x="6" y="84">NODE</text><text x="6" y="104">CREW</text></g>'
       + f'<rect x="64" y="37" width="200" height="8" rx="2" fill="{TEAL}"/><path d="M124 56l6 6l-6 6l-6-6z" fill="#e0a83c"/><rect x="200" y="77" width="70" height="8" rx="2" fill="#9fb4c4"/><path d="M280 96l5 5l-5 5l-5-5z" fill="{NAVY}"/>')
A["f6s12"] = svg("f6s12", office_wall("#d9d4c8") + f'<rect x="150" y="16" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(170 26)">{asm}</g>'
                 + f'<path d="M20 220L70 170H570L620 220Z" fill="#7e6248"/><path d="M70 170H570" stroke="#9a7a5a" stroke-width="3"/>'
                 + f'<path d="M290 196L306 184H334L350 196Z" fill="#2b2f36"/><circle class="blink" cx="320" cy="189" r="3" fill="{GRN}"/>'
                 + chair(110, 172, "#3b4450") + chair(530, 172, "#3b4450") + paper(180, 182, 60, 30, rot=-6, lines=3) + mug(430, 206, "#c0473b", .9, False))

# End, Revision B: Friday of week fourteen on a workbench outside Tamarack's clean room. The ICD folder open to its signature page with
# two signatures, Jun's laptop showing four black MATCH lines, and through the clean room window two technicians in coveralls at the rack.
icd = (f'<g transform="rotate(-3 220 176)"><rect x="140" y="140" width="80" height="70" fill="#3f6a9a"/><rect x="146" y="136" width="150" height="76" fill="#fbfaf6" stroke="#d9d4c8"/>'
       f'<text x="154" y="150" {FONT} font-size="7" fill="{NAVY}">ICD REV B · SIGNATURES</text><path d="M156 172h60M156 196h60" stroke="#5b636b"/>'
       f'<path d="M158 170q8-10 14 0t12 -4q6 6 12 -2" stroke="{NAVY}" stroke-width="1.4" fill="none"/><path d="M158 194q10-8 16 -2t14 -2q4 4 10 0" stroke="{NAVY}" stroke-width="1.4" fill="none"/></g>')
match = "".join(f'<text x="6" y="{14+i*12}" {FONT} font-size="6.5" fill="#2b2b2b">{t}</text><text x="72" y="{14+i*12}" {FONT} font-size="6.5" fill="#1d1d1d">MATCH</text>' for i, t in enumerate(("Power", "Coolant", "Data", "Structure")))
A["f6-end"] = svg("f6-end", f'<rect width="{W}" height="{H}" fill="#cfd3d4"/><rect x="40" y="16" width="560" height="104" fill="#8d969f"/>'
                  + f'<rect x="48" y="24" width="544" height="88" fill="#e9f0f2"/><path d="M230 24V112M412 24V112" stroke="#8d969f" stroke-width="5"/>'
                  + c6_rack(300, 34, .7) + figure(270, 108, 64, garb="bunny") + figure(372, 110, 62, garb="bunny")
                  + f'<rect x="70" y="80" width="120" height="8" fill="#b4bcc4"/><rect x="460" y="70" width="80" height="40" fill="#cfd6da"/><circle class="glow" cx="140" cy="30" r="6" fill="#fff6dc"/>'
                  + f'<rect y="130" width="{W}" height="12" fill="#6b5a44"/><rect y="142" width="{W}" height="78" fill="#a08460"/>' + icd
                  + laptop(420, 190, .9, f'<rect width="100" height="62" fill="#fff"/>{match}') + mug(560, 190, TEAL, .9))

# ---------------------------------------------------------------- Chapter 7
# Chapter 7 keys: f7-lesson, f7s1, f7s2, f7s3, f7s4, f7s5, f7s6, f7s8, f7s11, f7s12, f7-end. Weeks 14 to 17, April into May: green
# plains, the snow pulling back up the peaks. Skipped: f7s7 (Tiago's photo of Tamarack's magnet board; f6s6 already shows that wall),
# f7s9 (Helen's call about year twelve; a phone call, and the hatch she means is drawn in f7s4) and f7s10 (the chair's note asking for one
# number; a note at a desk, and the board room has its own picture in f7s12).

def c7_ring(cx, cy, r=46, seal="#1d2024", traveler=False, hold=False):
    """The seal fixture: a machined steel ring with the hatch's groove cut into it and a black silicone seal pressed in."""
    out = (f'<ellipse cx="{cx}" cy="{cy+6}" rx="{r}" ry="{r*.36:.1f}" fill="#7d868f"/><ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r*.36:.1f}" fill="{ALU2}"/>'
           f'<ellipse cx="{cx}" cy="{cy}" rx="{r*.78:.1f}" ry="{r*.28:.1f}" fill="none" stroke="{seal}" stroke-width="{max(3, r/10):.1f}"/>'
           f'<ellipse cx="{cx}" cy="{cy}" rx="{r*.6:.1f}" ry="{r*.2:.1f}" fill="#9aa3ab"/>'
           + "".join(f'<circle cx="{cx+r*.9*math.cos(math.radians(a)):.1f}" cy="{cy+r*.32*math.sin(math.radians(a)):.1f}" r="1.6" fill="#5b636b"/>' for a in range(0, 360, 30)))
    if traveler:
        out += (f'<path d="M{cx+r*.9:.1f} {cy}q14 4 18 18" stroke="#9aa4ad" stroke-width="1.2" fill="none"/>'
                f'<g transform="rotate(10 {cx+r+14:.1f} {cy+30})"><rect x="{cx+r+2:.1f}" y="{cy+18}" width="36" height="24" fill="#f2efe4" stroke="#c9c2b2"/>'
                f'<path d="M{cx+r+7:.1f} {cy+26}h24M{cx+r+7:.1f} {cy+32}h18M{cx+r+7:.1f} {cy+37}h22" stroke="#7d868f" stroke-width="1.4"/></g>')
    if hold:
        out += (f'<g class="sway" style="--o:{cx-r*.7:.1f}px {cy}px"><path d="M{cx-r*.7:.1f} {cy}v10" stroke="#6b6f75" stroke-width="1.2"/>'
                f'<rect x="{cx-r*.7-9:.1f}" y="{cy+10}" width="18" height="26" rx="2" fill="{RED}"/><text x="{cx-r*.7:.1f}" y="{cy+26}" text-anchor="middle" {FONT} font-size="5.5" fill="#fff">HOLD</text></g>')
    return out


def c7_matrix(x, y, cell=18, dot=None):
    """A five by five likelihood and consequence grid in green, yellow and red."""
    out = ""
    for r in range(5):
        for c in range(5):
            score = (5 - r) * (c + 1)
            col = "#9fd0a4" if score <= 4 else ("#f2d27a" if score <= 11 else "#ee9a86")
            out += f'<rect x="{x+c*cell}" y="{y+r*cell}" width="{cell-2}" height="{cell-2}" fill="{col}"/>'
    out += f'<path d="M{x-4} {y}V{y+5*cell}H{x+5*cell}" stroke="{NAVY}" stroke-width="1.5" fill="none"/>'
    if dot:
        c, r = dot
        out += f'<circle cx="{x+(c-1)*cell+cell/2-1}" cy="{y+(5-r)*cell+cell/2-1}" r="{cell*.3:.1f}" fill="{NAVY}"/>'
    return out


# Lesson: the right seat of Colleen's blue and white airplane on the Erie ramp, the morning she first flies it as its owner. Her
# laminated personal minimums card on her knee, each line with a number, the panel and yoke, and the green plains and the Range out
# the windshield. The clouds drift.
card = (f'<g transform="rotate(-6 470 176)"><rect x="410" y="132" width="122" height="84" rx="6" fill="#e9f2f6" stroke="#9fb4c4" stroke-width="2"/>'
        f'<text x="420" y="148" {FONT} font-size="8" fill="{NAVY}">PERSONAL MINIMUMS</text>'
        + "".join(f'<text x="420" y="{162+i*12}" {FONT} font-size="6.5" fill="#3a3f46">{t}</text><text x="522" y="{162+i*12}" text-anchor="end" {FONT} font-size="6.5" fill="{NAVY}">{v}</text>' for i, (t, v) in enumerate((("Ceiling", "3000"), ("Visibility", "5"), ("Crosswind", "12"), ("Sleep", "7 h"))))
        + '</g>')
A["f7-lesson"] = svg("f7-lesson", f'<rect width="{W}" height="{H}" fill="url(#f7-lesson-sky)"/>' + clouds(pts=((120, 20, .8), (420, 30, .7)))
                     + f'<g transform="translate(0 6) scale(1 .8)">{mountains(far="#8a95b0", near="#6f7f94")}</g><rect y="112" width="{W}" height="40" fill="#9aae74"/><rect y="118" width="{W}" height="10" fill="#7d8184"/>'
                     + small_plane(520, 108, .45, stripe="#8a3a32")
                     + f'<path d="M0 0H640V14Q320 4 0 14Z" fill="#2b2f36"/><path d="M0 0V140L24 140L50 0Z" fill="#e9ecef"/><path d="M640 0V140L616 140L590 0Z" fill="#e9ecef"/>'
                     + f'<path d="M0 132Q320 112 640 132V220H0Z" fill="#2b2f36"/>' + "".join(f'<circle cx="{110+c*40}" cy="{158+r*0}" r="15" fill="#15181c" stroke="#4a4f57" stroke-width="2"/><path d="M{110+c*40} 158l0 -10" stroke="#e8e6e0" stroke-width="1.5" transform="rotate({c*55-40} {110+c*40} 158)"/>' for c in range(3) for r in range(1))
                     + f'<rect x="250" y="146" width="70" height="16" fill="#15181c"/><rect x="250" y="166" width="70" height="16" fill="#15181c"/><rect x="254" y="150" width="30" height="8" fill="#5fa37a" opacity=".8"/>'
                     + f'<path d="M180 220V196H220V220" fill="#3a3f46"/><path d="M160 196Q200 180 240 196" stroke="#1b1d21" stroke-width="9" fill="none" stroke-linecap="round"/>'
                     + f'<path d="M360 220Q380 160 470 158Q560 160 600 220Z" fill="#3a4a5c"/>' + card,
                     sky("f7-lesson", "#4f88c0", "#a3c4de", "#e3eadf"))

# s1 Thirty one lines: Monday of week fifteen, HEARTH's risk register on Nadia's screen. Rows of cost and schedule lines with eleven empty
# owner cells, Jun's new watch item near the top, and at the bottom one fresh line being typed. The cursor blinks.
reg = f'<rect width="152" height="92" fill="#fff"/><rect width="152" height="10" fill="{NAVY}"/><text x="4" y="7.5" {FONT} font-size="5.5" fill="#fff">HEARTH RISK REGISTER</text>'
for i in range(9):
    y = 13 + i * 8
    blank = i in (1, 3, 4, 6)
    reg += f'<rect x="2" y="{y}" width="148" height="7" fill="{"#eef4f8" if i % 2 else "#fff"}"/><text x="4" y="{y+5.5}" {FONT} font-size="4.5" fill="#5b636b">R-0{10+i}</text>'
    reg += f'<rect x="24" y="{y+2}" width="{60+(i*13)%30}" height="3" fill="#c9d0d6"/>'
    reg += f'<rect x="116" y="{y+1}" width="30" height="5" fill="{"#fff" if blank else "#dfe9f2"}" stroke="{"#e0a83c" if blank else "none"}" stroke-width=".6"/>'
reg += f'<rect x="2" y="85" width="148" height="7" fill="#fff8d8"/><text x="4" y="90.5" {FONT} font-size="4.5" fill="{NAVY}">R-032 hatch seal</text><rect class="cursor" x="48" y="86" width="1" height="5" fill="#333"/>'
A["f7s1"] = svg("f7s1", office_wall("#e6e2d8") + window_view("f7s1", 470, 20, 140, 80, snow=True, ground="#9aae74")
                + monitor(210, 30, 160, 100, reg) + table(0, 170, 640, legs=False) + f'<rect x="240" y="178" width="100" height="12" rx="3" fill="#3a3f46"/>'
                + paper(60, 146, 110, 40, rot=-4, lines=4) + sticky(390, 120, ("aft node", "watch item", "- Jun"), rot=4, size=7, w=60, h=44) + paper_cup(590, 172, .9))

# s2 The cage: the parts cage off the test cell, chain link on a steel frame, shelves of bagged hardware, one old spare hatch seal coiled
# in a bag with a paper tag, and the coffee urn on its table outside the door, empty now.
mesh = "".join(f'<path d="M{x} 30L{x+60} 170M{x+60} 30L{x} 170"/>' for x in range(170, 444, 16))
A["f7s2"] = svg("f7s2", highbay("f7s2", floor_y=170, lights=True)
                + f'<rect x="170" y="44" width="330" height="126" fill="#c9cdd0" opacity=".6"/>'
                + "".join(f'<rect x="180" y="{y}" width="200" height="4" fill="#7d868f"/>' for y in (80, 120, 160))
                + "".join(f'<rect x="{186+k*30}" y="{62+((k*7)%3)*4}" width="24" height="{18-((k*7)%3)*4}" rx="2" fill="#e9f0f4" stroke="#b9c6cf"/>' for k in range(6))
                + "".join(f'<rect x="{186+k*44}" y="94" width="36" height="26" fill="#b8915e"/>' for k in range(4))
                + f'<rect x="230" y="128" width="60" height="32" rx="3" fill="#e9f0f4" opacity=".85" stroke="#b9c6cf"/><ellipse cx="260" cy="146" rx="22" ry="9" fill="none" stroke="#1d2024" stroke-width="4"/><ellipse cx="258" cy="144" rx="18" ry="7" fill="none" stroke="#1d2024" stroke-width="3"/>'
                + f'<path d="M290 136l14 8" stroke="#9aa4ad" stroke-width="1"/><rect x="300" y="140" width="22" height="14" fill="#f2efe4" stroke="#c9c2b2" transform="rotate(12 311 147)"/>'
                + f'<g stroke="#8d969f" stroke-width="1.1" opacity=".75">{mesh}</g><rect x="166" y="40" width="338" height="130" fill="none" stroke="#5b636b" stroke-width="5"/><path d="M400 40V170" stroke="#5b636b" stroke-width="4"/><rect x="390" y="100" width="6" height="14" fill="#e2a531"/>'
                + c5_urn(570, 150, 1.0) + table(530, 150, 80, h=46) + paper_cup(540, 150, .7))

# s3 Where it sits: Wednesday, rating the new lines. Amara's five by five scales on the HEARTH room whiteboard, the probability bands and
# consequence columns written in beside them, and a magnet labeled SEAL waiting at the edge of the grid. The marker underline draws.
scales = (c7_matrix(250, 46, 18) + f'<text x="236" y="98" {HAND} font-size="8" fill="{NAVY}" transform="rotate(-90 236 98)">LIKELIHOOD</text>'
          f'<text x="272" y="152" {HAND} font-size="8" fill="{NAVY}">CONSEQUENCE</text>'
          + "".join(f'<text x="360" y="{58+i*18}" {HAND} font-size="7.5" fill="#3a3f46">{n}: {t}</text>' for i, (n, t) in enumerate(((5, "over 50%"), (4, "25-50%"), (3, "10-25%"), (2, "1-10%"), (1, "under 1%"))))
          + f'<text x="440" y="58" {HAND} font-size="8" fill="{NAVY}">COST · SLIP · PERF · CREW</text><path class="draw" d="M440 62H560" stroke="{NAVY}" stroke-width="1.5"/>'
          + "".join(f'<path d="M440 {74+i*14}h{90+(i*17)%30}" stroke="#9aa4ad" stroke-width="2" stroke-linecap="round"/>' for i in range(5))
          + f'<circle cx="186" cy="130" r="11" fill="{RED}"/><text x="186" y="133" text-anchor="middle" {FONT} font-size="6" fill="#fff">SEAL</text>')
A["f7s3"] = svg("f7s3", office_wall("#dfdbd2") + whiteboard(150, 26, 440, 140, scales) + c5_board133(30, 30, 100, 64)
                + table(20, 186, 600, legs=False) + mug(90, 186, "#c0473b") + paper(420, 176, 70, 30, rot=4, lines=3))

# s4 Four ways: the forward hatch bolted to Tiago's stand in the test cell, bare aluminum with blue tape on its edges and the black
# silicone seal around the door, the way it looked in the photo Nadia sent home. A leak test traveler on the stand lists two tests.
A["f7s4"] = svg("f7s4", test_cell("f7s4", floor_y=184) + test_stand(290, 196, 220, 26)
                + f'<rect x="210" y="166" width="160" height="6" fill="#24527e"/>' + module_end(290, 96, 84, hatch=True, seal=True)
                + f'<path d="M226 34H354M226 158H354" stroke="{TAPE}" stroke-width="5" opacity=".85"/>'
                + clipboard(440, 70, 70, 90, rot=4, lines=0, inner=f'<text x="452" y="94" {FONT} font-size="6.5" fill="{NAVY}">LEAK TESTS</text><text x="452" y="112" {FONT} font-size="6" fill="#3a3f46">1. QUAL</text><text x="452" y="126" {FONT} font-size="6" fill="#3a3f46">2. FLIGHT</text><rect x="494" y="105" width="7" height="7" fill="none" stroke="#5b636b"/><rect x="494" y="119" width="7" height="7" fill="none" stroke="#5b636b"/>')
                + valve_panel(70, 70, 100, 70) + lockout_tags(84, 140, 6, 14) + f'<rect x="64" y="138" width="112" height="4" fill="#5b636b"/>')

# s5 Four passes: Monday of week sixteen, Brannock's certificates for the last four lots fanned out on the receiving desk, a PASS stamp
# on each, a few aged test buttons of black compound in a dish, and a pair of calipers.
certs = ""
for i in range(4):
    cx, rot = 150 + i * 70, -12 + i * 6
    certs += (f'<g transform="rotate({rot} {cx+60} 110)"><rect x="{cx}" y="30" width="120" height="160" fill="#fbfaf6" stroke="#d9d4c8"/><text x="{cx+10}" y="48" {FONT} font-size="7" fill="{NAVY}">CERT. OF TEST</text>'
              + "".join(f'<path d="M{cx+10} {60+k*12}h{70+(k*19)%30}" stroke="#b9c0c6" stroke-width="2.5" stroke-linecap="round"/>' for k in range(5))
              + f'<g transform="rotate(-14 {cx+80} 160)"><rect x="{cx+56}" y="148" width="50" height="22" rx="3" fill="none" stroke="{GRN}" stroke-width="2.5"/><text x="{cx+81}" y="164" text-anchor="middle" {FONT} font-size="11" fill="{GRN}">PASS</text></g></g>')
A["f7s5"] = svg("f7s5", f'<rect width="{W}" height="{H}" fill="#9fa6a9"/>' + "".join(f'<path d="M0 {y}H640" stroke="#959c9f" stroke-width="1.5"/>' for y in range(10, 220, 20))
                + certs + f'<ellipse cx="560" cy="170" rx="44" ry="14" fill="#e9ecef" stroke="#c9ced4"/>' + "".join(f'<ellipse cx="{540+k*14}" cy="{168+(k%2)*4}" rx="6" ry="3" fill="#1d2024"/>' for k in range(4))
                + f'<g transform="rotate(-20 80 150)"><rect x="40" y="140" width="100" height="10" fill="#c9ced4"/><path d="M60 140V110h8v30M100 140V118h8v22" fill="#aeb5bd"/><rect x="70" y="142" width="40" height="6" fill="#2b2f36"/></g>')

# s6 The line down: Tuesday, R-032 on the HEARTH room screen. Its rating today, and a burn-down chart stepping the score down at three
# dated handling steps (the lot result, a backup compound, the fifteen year aging result) to the line it can be called handled.
bd = (f'<rect width="300" height="122" fill="#fbfcfd"/><rect width="300" height="13" fill="{NAVY}"/><text x="6" y="9.5" {FONT} font-size="7.5" fill="#fff">R-032 HATCH SEAL · BURN-DOWN</text>'
      + c7_matrix(12, 26, 14, (4, 3))
      + f'<path d="M100 104H290M100 104V26" stroke="#5b636b" stroke-width="1.2"/>'
      + f'<path d="M100 40H150V60H200V78H260V92H290" stroke="{TEAL}" stroke-width="2.5" fill="none"/><path d="M100 94H290" stroke="{GRN}" stroke-width="1.4" stroke-dasharray="4 3"/>'
      + "".join(f'<circle cx="{x}" cy="{y}" r="3" fill="{NAVY}"/><text x="{x-2}" y="114" {FONT} font-size="5.5" fill="#5b636b">{t}</text>' for x, y, t in ((150, 60, "LOT"), (200, 78, "BACKUP"), (260, 92, "15 YR")))
      + f'<text x="106" y="36" {FONT} font-size="6" fill="#5b636b">12</text>')
A["f7s6"] = svg("f7s6", office_wall("#dcd8cf") + f'<rect x="150" y="14" width="340" height="140" rx="4" fill="#23272d"/><g transform="translate(170 23)">{bd}</g>'
                + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                + laptop(300, 198, .5) + paper(120, 176, 60, 36, rot=-8, lines=3) + mug(480, 200, TEAL, .9))

# s8 One pumpdown: Thursday in the test cell. The forward hatch's qualification article on its stand, the seal fixture ring on the bench
# beside it, and Tiago's schedule on the whiteboard by the valve panel, two three day leak tests with an arrow folding them into one. The tags sway.
sched = (f'<text x="36" y="40" {HAND} font-size="8" fill="{NAVY}">CELL</text><rect x="36" y="48" width="44" height="14" fill="#9fb4c4"/><text x="40" y="58" {HAND} font-size="7" fill="{NAVY}">HATCH</text>'
         f'<rect x="100" y="48" width="44" height="14" fill="#f2d27a"/><text x="103" y="58" {HAND} font-size="7" fill="{NAVY}">FIXTURE</text>'
         f'<path class="draw" d="M122 66Q100 86 62 70" stroke="{RED}" stroke-width="2" fill="none"/><path d="M62 70l8 -1l-3 7z" fill="{RED}"/>'
         f'<text x="36" y="96" {HAND} font-size="8" fill="{RED}">ONE PUMPDOWN?</text>')
A["f7s8"] = svg("f7s8", test_cell("f7s8", floor_y=180) + whiteboard(24, 24, 160, 90, sched, tray=False) + valve_panel(40, 120, 110, 50) + lockout_tags(56, 170, 6, 14)
                + test_stand(330, 196, 170, 22) + f'<g transform="translate(330 96) scale(.95)">{module_end(0, 0, 80)}</g>'
                + f'<path d="M262 34H398" stroke="{TAPE}" stroke-width="4" opacity=".8"/>'
                + f'<rect x="460" y="150" width="150" height="8" fill="#5b636b"/><path d="M470 158V200M600 158V200" stroke="#5b636b" stroke-width="5"/>' + c7_ring(535, 138, 50)
                + f'<path d="M200 178Q240 186 252 196" stroke="#5b636b" stroke-width="3" fill="none"/>')

# s11 Five lines: Tuesday, Amara's board deck printed and laid out on the HEARTH room table. Five risk cards in a row, the seal's card at
# twelve among them, and Wes's sticky on it: RESULT FRI.
cards = ""
for i, (tag, sc) in enumerate((("R-004", "15"), ("R-011", "12"), ("R-032", "12"), ("R-019", "10"), ("R-027", "9"))):
    cx = 70 + i * 104
    cards += (f'<g transform="rotate({(i*3)%5-2} {cx+44} 120)"><rect x="{cx}" y="70" width="88" height="100" fill="#fbfaf6" stroke="#d9d4c8"/><text x="{cx+8}" y="86" {FONT} font-size="8" fill="{NAVY}">{tag}</text>'
              f'<rect x="{cx+56}" y="76" width="24" height="14" rx="2" fill="{"#ee9a86" if int(sc) > 11 else "#f2d27a"}"/><text x="{cx+68}" y="86" text-anchor="middle" {FONT} font-size="8" fill="#2b2b2b">{sc}</text>'
              + "".join(f'<path d="M{cx+8} {100+k*12}h{56+(k*13+i*7)%20}" stroke="#b9c0c6" stroke-width="2.5" stroke-linecap="round"/>' for k in range(5)) + '</g>')
A["f7s11"] = svg("f7s11", f'<rect width="{W}" height="{H}" fill="#7e6248"/>' + "".join(f'<path d="M0 {y}H640" stroke="#76593f" stroke-width="1.5"/>' for y in range(12, 220, 24))
                 + cards + sticky(278, 140, ("RESULT FRI.", "- W"), rot=8, size=8, w=64, h=34)
                 + f'<path d="M560 196L612 182" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>' + mug(40, 210, TEAL, .9))

# s12 Thursday's vote: the board room over the lobby. A long table with seven chairs, the risk slide on the wall screen, the chair's pen
# set down square to the table's edge, and through the window the lot and the old factory sign's frame against the Range.
slide = (f'<rect width="172" height="96" fill="#fbfcfd"/><rect width="172" height="11" fill="{NAVY}"/><text x="5" y="8.5" {FONT} font-size="6" fill="#fff">HEARTH · TOP FIVE RISKS</text>'
         + "".join(f'<rect x="8" y="{18+i*15}" width="120" height="10" fill="#eef2f6"/><rect x="134" y="{18+i*15}" width="28" height="10" fill="{"#ee9a86" if i < 3 else "#f2d27a"}"/>' for i in range(5)))
A["f7s12"] = svg("f7s12", office_wall("#d9d4c8", 150, "#6a5a48") + window_view("f7s12", 420, 20, 190, 100, ground="#8f8f88",
                 extra=f'<path d="M500 86V120M570 86V120" stroke="#5b5f66" stroke-width="3"/><rect x="494" y="72" width="82" height="16" fill="none" stroke="#5b5f66" stroke-width="3"/>')
                 + f'<rect x="60" y="20" width="190" height="112" rx="4" fill="#23272d"/><g transform="translate(69 28)">{slide}</g>'
                 + f'<path d="M80 220L150 160H500L570 220Z" fill="#5a3f2c"/><path d="M150 160H500" stroke="#6f513a" stroke-width="3"/>'
                 + "".join(chair(x, 162, "#2f3640", .75) for x in (164, 218, 272, 326, 380, 434, 488))
                 + f'<path d="M330 196H382" stroke="#1d1d1d" stroke-width="3" stroke-linecap="round"/><path d="M320 200H392" stroke="#7a5a42" stroke-width="1"/>'
                 + paper(200, 182, 56, 28, rot=-4, lines=3) + paper(420, 184, 56, 28, rot=5, lines=3) + mug(520, 210, "#3f7fc8", .9, False))

# End, the lot on hold: Friday afternoon in the test cell. The seal fixture on the bench beside the hatch stand, finished and leak checked
# that morning, its traveler tag wired on and a red HOLD tag added, the pumpdown lines coiled for Monday, Nadia's phone face up with the email.
A["f7-end"] = svg("f7-end", test_cell("f7-end", floor_y=150) + test_stand(150, 160, 170, 22) + f'<g transform="translate(150 70) scale(.8)">{module_end(0, 0, 80)}</g>'
                  + f'<rect y="150" width="{W}" height="70" fill="#6f767a"/><rect x="260" y="150" width="380" height="10" fill="#8a9094"/>'
                  + f'<rect x="250" y="160" width="390" height="60" fill="#5b636b"/>' + c7_ring(400, 150, 70, traveler=True, hold=True)
                  + f'<g fill="none" stroke="#3a3f46" stroke-width="4"><ellipse cx="560" cy="160" rx="26" ry="8"/><ellipse cx="560" cy="156" rx="24" ry="7"/></g>'
                  + phone(530, 196, .9, f'<rect width="26" height="50" fill="#fff"/><rect width="26" height="8" fill="{NAVY}"/>' + "".join(f'<rect x="3" y="{12+k*6}" width="{16+(k*5)%6}" height="2.5" fill="#b9c0c6"/>' for k in range(6)), rot=84)
                  + valve_panel(500, 30, 90, 60))

# ---------------------------------------------------------------- Chapter 8
# Chapter 8 keys: f8-lesson, f8s1, f8s2, f8s3, f8s4, f8s7, f8s8, f8s9, f8s10, f8s11, f8s12, f8-end. Weeks 17 to 21, May: green
# grass at the airports, the last snow on the high peaks. Skipped: f8s5 (a phone promise and a purchase order; the order and its
# missing line are the picture in f8s7) and f8s6 (Ines scoping the audit in the HEARTH room; the same room and findings as f8s7).


def c8_room_over_lobby(key):
    """The conference room over the lobby: a long table seen end on, a window wall onto the lot and the Range, a whiteboard."""
    return (office_wall("#e2ddd2", 150, "#6f6458")
            + window_view(key, 420, 18, 200, 100, top="#6fa0cc", low="#e3ebe8", ground="#8fa070", snow=True)
            + f'<path d="M40 220L120 150H560L620 220Z" fill="#6e5440"/><path d="M120 150H560" stroke="#8c6c50" stroke-width="3"/>')


def c8_hatch_article(cx, cy, R=58):
    """The forward hatch qualification article: a short ring section of HEARTH's end with the hatch, standing on a yoke."""
    return (f'<path d="M{cx-R-10} {cy}V{cy+R+20}M{cx+R+10} {cy}V{cy+R+20}" stroke="#2f6aa3" stroke-width="8"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{R+8}" fill="{ALU3}"/>' + module_end(cx, cy, R)
            + test_stand(cx, cy + R + 34, w=R * 2.8, h=16))


def c8_scale(x, y, w=46):
    """A low platform scale pad with its cord."""
    return f'<rect x="{x-w/2}" y="{y}" width="{w}" height="8" rx="2" fill="#4b5157"/><rect x="{x-w/2+3}" y="{y-2}" width="{w-6}" height="4" fill="#6b7279"/>'


# Lesson: Colleen's blue and white airplane in a hangar at the Erie airport, drained and rolled onto three platform scales, one under
# each wheel, cords running to the gray readout box on a cart, and the clipboard with the old paper empty weight. The readout blinks.
A["f8-lesson"] = svg("f8-lesson", highbay("f8-lesson", floor_y=168, door=(380, 240))
                     + f'<path d="M0 204H640" stroke="#e0b25c" stroke-width="2" opacity=".5"/>'
                     + c8_scale(262, 179, 40) + c8_scale(250, 182) + c8_scale(160, 182, 32)
                     + small_plane(250, 134, 1.95, stripe="#2d5a9a")
                     + f'<path d="M262 186Q360 200 470 196M250 190Q380 206 470 198M160 190Q300 214 470 200" stroke="#2a2d33" stroke-width="1.5" fill="none"/>'
                     + f'<rect x="460" y="172" width="80" height="8" fill="#5b636b"/><circle cx="470" cy="204" r="5" fill="#2a2d33"/><circle cx="530" cy="204" r="5" fill="#2a2d33"/><path d="M466 180V200M534 180V200" stroke="#5b636b" stroke-width="3"/>'
                     + f'<rect x="470" y="142" width="60" height="32" rx="3" fill="#8a939b"/><rect x="476" y="148" width="48" height="16" fill="#1c2a22"/><text class="blink" x="520" y="161" text-anchor="end" {MONO} font-size="11" fill="#7fe0a0">1494</text>'
                     + clipboard(560, 150, 40, 52, rot=8, lines=5))

# s1 Monday's pumpdown: the pressure test cell. The forward hatch qualification article on Tiago's blue stand, the round door of the
# vacuum chamber open behind it, the valve panel with its lockout tags, and the seal fixture beside the stand under a red tag. Tags sway.
A["f8s1"] = svg("f8s1", test_cell("f8s1") + f'<circle cx="520" cy="96" r="70" fill="#7d868f"/><circle cx="520" cy="96" r="60" fill="#2a3036"/><circle cx="520" cy="96" r="44" fill="#1e2328"/>'
                + "".join(f'<circle cx="{520+65*math.cos(math.radians(a)):.1f}" cy="{96+65*math.sin(math.radians(a)):.1f}" r="2.4" fill="#5b636b"/>' for a in range(0, 360, 20))
                + f'<path d="M454 96h-14" stroke="#7d868f" stroke-width="10"/>'
                + c8_hatch_article(300, 86, 52)
                + valve_panel(40, 50, 110, 76) + lockout_tags(52, 132, 6, 16)
                + f'<rect x="392" y="146" width="44" height="24" rx="3" fill="#9aa3ab"/><circle cx="414" cy="146" r="14" fill="#1d2024"/><circle cx="414" cy="146" r="9" fill="#9aa3ab"/>'
                + f'<g class="sway" style="--o:436px 150px"><path d="M436 150l10 8" stroke="#6b6f75" stroke-width="1.5"/><rect x="440" y="156" width="12" height="20" rx="2" fill="{RED}"/></g>')

# s2 The package: Amara's laptop on the HEARTH room table with the review package index, two rows marked open in red (aft loads,
# seal lot), the contract schedule printed beside it with Thursday circled, and Wes's reading glasses on the stack. The cursor blinks.
pkg = (f'<rect width="100" height="64" fill="#fff"/><rect width="100" height="9" fill="{NAVY}"/><text x="4" y="7" {FONT} font-size="5" fill="#fff">PDR PACKAGE</text>'
       + "".join(f'<rect x="6" y="{13+i*7}" width="5" height="5" fill="{GRN if i not in (3, 5) else RED}"/><rect x="14" y="{14+i*7}" width="{50+(i*13)%30}" height="3" fill="#b9c0c6"/>' for i in range(7)))
A["f8s2"] = svg("f8s2", office_wall("#dfe3e2", 140) + whiteboard(60, 16, 220, 110, f'<text x="78" y="44" {HAND} font-size="14" fill="{RED}">PDR THU</text><text x="78" y="70" {HAND} font-size="10" fill="{NAVY}">aft loads?</text><text x="78" y="88" {HAND} font-size="10" fill="{NAVY}">seal lot - HOLD</text>')
                + f'<path d="M0 150H640V220H0Z" fill="#8a6a4c"/><path d="M0 150H640" stroke="#a5835f" stroke-width="3"/>'
                + laptop(330, 186, 1.15, pkg)
                + paper(440, 150, 120, 56, rot=4, lines=0, inner=''.join(f'<rect x="{452+i*16}" y="166" width="12" height="30" fill="{"#dfe9f2" if i != 3 else "#fbe3df"}" stroke="#9aa4ad"/>' for i in range(6)) + f'<text x="452" y="162" {FONT} font-size="6" fill="{NAVY}">CONTRACT SCHEDULE</text><ellipse cx="506" cy="181" rx="12" ry="19" fill="none" stroke="{RED}" stroke-width="2"/>')
                + f'<g transform="translate(150 182)"><circle cx="-12" cy="0" r="9" fill="none" stroke="#3a3f46" stroke-width="2.5"/><circle cx="12" cy="0" r="9" fill="none" stroke="#3a3f46" stroke-width="2.5"/><path d="M-3 0h6M-21 -2l-12 -6M21 -2l12 -6" stroke="#3a3f46" stroke-width="2.5"/></g>'
                + mug(600, 196, "#c0473b", .9))

# s3 Fifty two rows: Jun's two screens. On the left the model's long table of technical measures, fifty two rows of predictions; on
# the right the one slide he has to build, four empty measure tiles waiting to be filled. Rows highlight one at a time.
rows = "".join(f'<rect x="4" y="{6+i*4.2:.1f}" width="{40+(i*17)%40}" height="2.4" fill="#b9c0c6"/><rect x="104" y="{6+i*4.2:.1f}" width="20" height="2.4" fill="#d0d6db"/>' for i in range(20))
tiles = "".join(f'<rect x="{8+(i%2)*68}" y="{16+(i//2)*40}" width="60" height="34" rx="3" fill="#f2f5f8" stroke="#9aa4ad" stroke-dasharray="3 2"/>' for i in range(4))
A["f8s3"] = svg("f8s3", office_wall("#e3e1da", 170) + monitor(110, 24, 200, 130, f'<rect width="192" height="122" fill="#fbfcfd"/>{rows}<rect class="shine" x="2" y="38" width="188" height="6" fill="{AMB}" opacity=".35"/>')
                + monitor(330, 24, 200, 130, f'<rect width="192" height="122" fill="#fff"/><rect width="192" height="12" fill="{NAVY}"/><text x="6" y="9" {FONT} font-size="7" fill="#fff">TECHNICAL MEASURES</text>{tiles}')
                + table(0, 170, 640, legs=False) + f'<rect x="270" y="180" width="110" height="12" rx="3" fill="#3a3f46"/>' + mug(80, 178, "#3f7fc8") + sticky(560, 120, ("mass", "power", "heat", "leak?"), rot=5, size=7, w=52, h=50))

# s4 Thirty one items: PDR in the conference room over the lobby at five o'clock. The whiteboard full of numbered review items, 1
# to 31 in three columns, the table with binders, name cards and water bottles, the long light of a May evening on the window wall.
items = "".join(f'<text x="{92+(i//11)*92}" y="{40+(i%11)*10}" {HAND} font-size="7" fill="{NAVY}">{i+1}.</text><path d="M{106+(i//11)*92} {38+(i%11)*10}h{40+(i*23)%34}" stroke="{NAVY}" stroke-width="1.3"/>' for i in range(31))
A["f8s4"] = svg("f8s4", c8_room_over_lobby("f8s4") + whiteboard(76, 20, 300, 130, items)
                + binder(160, 162, 60, 16, "#2d4f7a") + binder(420, 166, 60, 14, "#c0473b")
                + "".join(f'<path d="M{x} 182l10 -8h30l-6 8z" fill="#f3f1ec"/>' for x in (230, 340))
                + "".join(f'<rect x="{x}" y="{y}" width="8" height="18" rx="3" fill="#bfe0ef" opacity=".85"/>' for x, y in ((300, 160), (500, 178), (130, 190)))
                + f'<path d="M600 18L620 18L620 118L540 118Z" fill="#f0d79a" opacity=".35"/>')

# s7 What the order asked: Ines's findings on the HEARTH room screen, one cause at each end of the order: on the left a molding
# press and its post-cure oven with a timer, on the right FRO's purchase order with an empty line where aging should have been.
oven = (f'<rect x="12" y="26" width="70" height="66" rx="3" fill="#9aa3ab"/><rect x="20" y="34" width="54" height="40" fill="#3a4148"/><rect x="26" y="40" width="42" height="28" fill="#c87a3a" opacity=".6"/>'
        f'<circle cx="34" cy="82" r="5" fill="#5b636b"/><rect x="48" y="78" width="26" height="9" fill="#1c2a22"/><text x="72" y="85" text-anchor="end" {MONO} font-size="7" fill="#7fe0a0">2:10</text>')
po = (f'<rect x="200" y="22" width="76" height="78" fill="#fbfaf6" stroke="#cfd5da"/><text x="206" y="34" {FONT} font-size="6.5" fill="{NAVY}">PURCHASE ORDER</text>'
      + "".join(f'<rect x="206" y="{42+i*10}" width="{44+(i*11)%20}" height="3" fill="#b9c0c6"/>' for i in range(3))
      + f'<rect x="205" y="72" width="66" height="10" fill="none" stroke="{RED}" stroke-dasharray="3 2"/><text x="208" y="94" {FONT} font-size="6" fill="{GRN}">C of C: PASS</text>')
A["f8s7"] = svg("f8s7", office_wall("#dcd8cf") + f'<rect x="150" y="16" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(170 26)"><rect width="300" height="118" fill="#fbfcfd"/>'
                + f'<rect width="300" height="13" fill="{NAVY}"/><text x="6" y="10" {FONT} font-size="7.5" fill="#fff">QUALITY AUDIT: HATCH SEAL LOT</text>{oven}{po}'
                + f'<path d="M96 60H186" stroke="#5b636b" stroke-width="2" stroke-dasharray="5 4"/><path d="M186 60l-7 -4v8z" fill="#5b636b"/><text x="141" y="54" text-anchor="middle" {FONT} font-size="6.5" fill="#5b636b">ORDER</text>'
                + f'<text x="47" y="110" text-anchor="middle" {FONT} font-size="7" fill="{RED}">CAUSE 1</text><text x="238" y="110" text-anchor="middle" {FONT} font-size="7" fill="{RED}">CAUSE 2</text></g>'
                + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                + clipboard(120, 170, 40, 46, rot=-10, lines=4) + mug(500, 200, TEAL, .9))

# s8 Forty kilograms: the stand-in rack in the high bay, a steel frame being stacked with ballast plates to the ICD number, Tamarack's
# real connectors bolted to its back, Tiago's clipboard with the ICD page on the frame, and a phone on the bench lit with a call.
plates = "".join(f'<rect x="248" y="{148-i*9}" width="84" height="7" fill="#5b636b"/><rect x="250" y="{148-i*9}" width="80" height="2" fill="#7d868f"/>' for i in range(6))
A["f8s8"] = svg("f8s8", highbay("f8s8", floor_y=176) + f'<rect x="236" y="70" width="108" height="100" fill="none" stroke="#2f6aa3" stroke-width="7"/><path d="M236 120H344" stroke="#2f6aa3" stroke-width="5"/>'
                + plates + f'<rect x="344" y="80" width="10" height="34" fill="#8d969f"/><circle cx="349" cy="88" r="3.5" fill="#e2a531"/><circle cx="349" cy="104" r="3.5" fill="#3f7fc8"/>'
                + f'<rect x="230" y="168" width="120" height="8" fill="#24527e"/><circle cx="244" cy="180" r="5" fill="#2a2d33"/><circle cx="336" cy="180" r="5" fill="#2a2d33"/>'
                + clipboard(256, 76, 40, 40, rot=0, lines=3, inner=f'<text x="276" y="110" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">560</text>')
                + table(420, 140, 180, h=36) + phone(500, 113, .9, f'<rect width="26" height="50" fill="#20262e"/><text x="13" y="20" text-anchor="middle" {FONT} font-size="5" fill="#fff">PAVEL</text><text x="13" y="32" text-anchor="middle" {FONT} font-size="6" fill="#9fb">600 kg</text>', rot=0)
                + tool_cart(80, 126, "#c0473b") + paper_cup(560, 140, .7))

# s9 Measured, calculated, estimated: Jun's mass roll-up printed on Nadia's desk, three rows with their maturity and growth, and beside
# it Halo's stowage list, a scanned printout with a coffee ring on one corner.
roll = (f'<text x="98" y="44" {FONT} font-size="8" fill="{NAVY}">MASS ROLL-UP, CDR</text>'
        + "".join(f'<text x="98" y="{66+i*20}" {FONT} font-size="7.5" fill="#3a3f46">{lab}</text><rect x="176" y="{59+i*20}" width="{bw}" height="8" fill="{c}"/><text x="{180+bw}" y="{66+i*20}" {FONT} font-size="7" fill="#5b636b">+{g}%</text>'
                  for i, (lab, bw, c, g) in enumerate((("Measured", 34, "#5fa37a", 2), ("Calculated", 96, "#3f7fc8", 6), ("Estimated", 22, "#e0b25c", 15))))
        + f'<path d="M98 126H270" stroke="#9aa4ad" stroke-width="1.5"/><text x="98" y="140" {FONT} font-size="7" fill="#3a3f46">Allocation 15,000 kg</text>')
A["f8s9"] = svg("f8s9", f'<rect width="{W}" height="{H}" fill="#b9a383"/>' + "".join(f'<path d="M0 {y}H640" stroke="#a8916f" stroke-width="1.5"/>' for y in range(14, 220, 22))
                + paper(86, 22, 220, 180, rot=-2, lines=0, inner=roll)
                + paper(350, 30, 170, 170, rot=4, lines=11, col="#f1efe8", ink="#a9aeb3", inner=f'<text x="362" y="44" {FONT} font-size="7" fill="#5b636b">CREW STOWAGE LIST</text><circle cx="492" cy="176" r="18" fill="none" stroke="#a07848" stroke-width="3" opacity=".55"/>')
                + mug(570, 200, "#3f7fc8") + f'<path d="M40 190L90 160" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>')

# s10 Wes's pocket: Jun's laptop open on the CDR mass slide. One bar, the margin, with the growth allowance drawn as its own segment
# on top and the five percent floor as a dashed line, Jun's name small in the corner. The floor line glows.
slide = (f'<rect width="100" height="64" fill="#fff"/><text x="5" y="9" {FONT} font-size="5.5" fill="{NAVY}">MASS MARGIN AT CDR</text>'
         f'<rect x="30" y="46" width="22" height="10" fill="#3f7fc8"/><rect x="30" y="22" width="22" height="24" fill="#e0b25c"/>'
         f'<path class="glow" d="M20 40H80" stroke="{RED}" stroke-width="1" stroke-dasharray="3 2"/><text x="56" y="38" {FONT} font-size="4" fill="{RED}">5% floor</text>'
         f'<text x="56" y="30" {FONT} font-size="4" fill="#8a6a2a">growth</text><text x="56" y="54" {FONT} font-size="4" fill="#2d5a9a">margin</text><text x="95" y="61" text-anchor="end" {FONT} font-size="3.6" fill="#9aa4ad">J. Takeda</text>')
A["f8s10"] = svg("f8s10", office_wall("#e6e2d8", 168) + window_view("f8s10", 450, 22, 150, 90, ground="#8fa070")
                 + table(0, 168, 640, legs=False) + laptop(300, 172, 1.45, slide) + mug(110, 176, TEAL)
                 + sticky(470, 128, ("growth is", "his pocket"), rot=5, size=7, w=60, h=34))

# s11 What it's built with: the ground support gear left out of the CDR package, together on the high bay floor: the yellow lifting
# fixture hanging from the crane hook, the blue transport cradle, and a round leak test fixture on its cart.
A["f8s11"] = svg("f8s11", highbay("f8s11", floor_y=168) + f'<path d="M0 34H640" stroke="#5f6a72" stroke-width="6"/><rect x="132" y="30" width="40" height="14" fill="#e0a83c"/>'
                 + f'<path d="M152 44V70" stroke="#3a3f46" stroke-width="2.5"/><path d="M146 70q6 10 12 0" stroke="#3a3f46" stroke-width="3" fill="none"/>'
                 + f'<path d="M152 76L92 110M152 76L212 110" stroke="#3a3f46" stroke-width="2"/><rect x="70" y="108" width="164" height="12" fill="#e0b25c"/><rect x="70" y="108" width="164" height="3" fill="#f0c86a"/>'
                 + "".join(f'<path d="M{x} 120v10" stroke="#3a3f46" stroke-width="2"/><circle cx="{x}" cy="132" r="3" fill="#3a3f46"/>' for x in (80, 224))
                 + "".join(f'<path d="M{c-34} 140Q{c} 158 {c+34} 140L{c+30} 176H{c-30}Z" fill="#2f6aa3"/>' for c in (300, 410))
                 + f'<rect x="262" y="172" width="186" height="8" fill="#24527e"/>' + "".join(f'<circle cx="{c}" cy="186" r="5" fill="#2a2d33"/>' for c in (272, 340, 372, 438))
                 + f'<rect x="490" y="150" width="100" height="22" fill="#8a939b"/><circle cx="540" cy="124" r="32" fill="{ALU2}"/><circle cx="540" cy="124" r="24" fill="{ALU}"/><circle cx="540" cy="124" r="20" fill="none" stroke="#1d2024" stroke-width="3"/>'
                 + f'<circle cx="500" cy="180" r="4.5" fill="#2a2d33"/><circle cx="580" cy="180" r="4.5" fill="#2a2d33"/>'
                 + gauge(586, 104, 9, 20))

# s12 Ten past six: CDR's second day in the room over the lobby, the wall clock at twenty to six, the mass chart up on the screen:
# allocation line, the estimate with its growth on its own segment, the floor dashed, a hundred and ten kilograms between them.
mchart = (f'<rect width="230" height="110" fill="#fbfcfd"/><rect width="230" height="12" fill="{NAVY}"/><text x="6" y="9" {FONT} font-size="7" fill="#fff">HEARTH MASS, CDR</text>'
          f'<rect x="40" y="70" width="36" height="30" fill="#3f7fc8"/><rect x="40" y="44" width="36" height="26" fill="#e0b25c"/>'
          f'<path d="M24 54H210" stroke="{RED}" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M24 26H210" stroke="#3a3f46" stroke-width="1.5"/>'
          f'<text x="120" y="24" {FONT} font-size="6.5" fill="#3a3f46">allocation 15,000 kg</text><text x="120" y="52" {FONT} font-size="6.5" fill="{RED}">5% floor</text>'
          f'<text x="86" y="62" {FONT} font-size="7.5" fill="#3a3f46">margin 860 kg</text><text x="86" y="84" {FONT} font-size="6.5" fill="#5b636b">growth own line</text>')
A["f8s12"] = svg("f8s12", c8_room_over_lobby("f8s12") + f'<rect x="96" y="16" width="250" height="128" rx="4" fill="#23272d"/><g transform="translate(106 24)">{mchart}</g>'
                 + f'<circle cx="380" cy="40" r="20" fill="#f6f4ee" stroke="#3a3f46" stroke-width="3"/><path d="M380 40V26" stroke="#2b2b2b" stroke-width="2" transform="rotate(240 380 40)"/><path d="M380 40V30" stroke="#2b2b2b" stroke-width="2.5" transform="rotate(170 380 40)"/>'
                 + binder(200, 164, 70, 14, "#2d4f7a") + binder(380, 168, 64, 14, "#5fa37a")
                 + f'<path d="M300 186L340 178" stroke="#2b2f36" stroke-width="3" stroke-linecap="round"/>' + paper_cup(480, 196, .7) + paper_cup(150, 204, .7))

# End, Nine oh six: the high bay after CDR, the forward hatch qualification article hanging from the crane on its sling, a load cell
# between the hook and the sling with its readout at 906, a technician from behind holding the tag line. The readout blinks.
A["f8-end"] = svg("f8-end", highbay("f8-end", floor_y=176, door=(470, 150)) + f'<path d="M0 34H640" stroke="#5f6a72" stroke-width="6"/><rect x="266" y="30" width="48" height="14" fill="#e0a83c"/>'
                  + f'<path d="M290 44V58" stroke="#3a3f46" stroke-width="2.5"/><rect x="274" y="58" width="32" height="18" rx="3" fill="#8a939b"/><rect x="278" y="62" width="24" height="10" fill="#1c2a22"/>'
                  + f'<text class="blink" x="300" y="70.5" text-anchor="end" {MONO} font-size="8" fill="#7fe0a0">906</text><path d="M290 76V84" stroke="#3a3f46" stroke-width="2.5"/><path d="M284 84q6 8 12 0" stroke="#3a3f46" stroke-width="3" fill="none"/>'
                  + f'<path d="M290 88L262 110M290 88L318 110" stroke="#e0a83c" stroke-width="3"/>'
                  + f'<g transform="translate(290 140)"><circle r="40" fill="{ALU3}"/>{module_end(0, 0, 36)}</g>'
                  + f'<path d="M290 180Q340 188 380 168" stroke="#d9d2bf" stroke-width="1.6" fill="none"/>'
                  + figure(392, 196, 58, top="#4a6a8a", legs="#2f3a46", hair="#6b6b6b")
                  + test_stand(140, 192, 110, 18) + tool_cart(540, 140, "#c0473b"))

# ---------------------------------------------------------------- Chapter 9
# Chapter 9 keys: f9-lesson, f9s1, f9s2, f9s3, f9s4, f9s6, f9s7, f9s8, f9s9, f9s10, f9s12, f9-end. Weeks 21 to 24, June: dry gold
# grass around Pueblo, tomatoes ripening, only a little snow left on the high peaks. Skipped: f9s5 (a list of crew hours against a
# budget, a spreadsheet with nothing new to see) and f9s11 (a stack of standard pages on the HEARTH room table, the same room and
# paperwork as the hazard report pictures).


def c9_bomber(x, y, s=1.0, col="#6b6a4a"):
    """A generic old twin engine bomber on a museum ramp, side view, glass nose left, plain paint, no markings."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-70 0Q-78 -8 -66 -12L60 -14L84 -10L84 -2L60 4L-60 6Z" fill="{col}"/>'
            f'<path d="M-70 0Q-78 -8 -66 -12L-56 -12L-56 4L-62 5Z" fill="#9fb8c4" opacity=".8"/><path d="M-20 -14Q-12 -22 4 -22L10 -14Z" fill="#9fb8c4" opacity=".8"/>'
            f'<path d="M70 -12L80 -36H90L88 -10Z" fill="{col}"/><path d="M60 -10L92 -12V-8L60 -6Z" fill="#5a593c"/>'
            f'<rect x="-30" y="-6" width="34" height="9" rx="4" fill="#5a593c"/><path d="M-36 -6v9" stroke="#3a3a2a" stroke-width="2"/>'
            f'<path d="M-20 3V14M40 4V12" stroke="#4a4a3a" stroke-width="2"/><circle cx="-20" cy="16" r="4" fill="#1e1a18"/><circle cx="40" cy="13" r="2.5" fill="#1e1a18"/></g>')


def c9_valve(x, y, s=1.0, tag=True):
    """A small spring loaded pressure relief valve with a vent cap and a bench test tag on a wire."""
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="-10" y="-6" width="20" height="26" rx="3" fill="{ALU2}"/><rect x="-7" y="-26" width="14" height="22" rx="2" fill="{ALU}"/>'
            f'<rect x="-11" y="-32" width="22" height="7" rx="3" fill="#3a3f46"/><path d="M-6 -20h12M-6 -14h12" stroke="{ALU3}" stroke-width="1.4"/>'
            + (f'<g class="sway" style="--o:{x+10}px {y-6}px"><path d="M10 -2q10 2 12 12" stroke="#6b6f75" stroke-width="1" fill="none"/><rect x="16" y="10" width="14" height="10" rx="1.5" fill="#f6f1d6" stroke="#b8ae86"/></g>' if tag else '')
            + '</g>')


# Lesson: the museum ramp at the Pueblo airport on a June afternoon. Old bombers in a row on the dry grass, the big sky, Pikes Peak far
# to the north, and Colleen's blue and white airplane tied down in front with its cowling, where the two magnetos live. Clouds drift.
A["f9-lesson"] = svg("f9-lesson", f'<rect width="{W}" height="{H}" fill="url(#f9-lesson-sky)"/>{clouds(pts=((60, 30, .9), (380, 18, .7)))}'
                     + f'<path d="M0 120L150 112L230 96L262 84L300 98L380 110L640 114V130H0Z" fill="#8a94b0"/><path d="M262 84L276 92L268 91L258 90Z" fill="#eef1f5"/>'
                     + f'<rect y="124" width="{W}" height="96" fill="#c9b27a"/><rect y="150" width="{W}" height="70" fill="#9a9a94"/><path d="M0 150H640" stroke="#b9b49e" stroke-width="2"/>'
                     + c9_bomber(110, 134, 1.0) + c9_bomber(300, 132, .85, "#7a7a7a") + c9_bomber(470, 133, .75, "#6b6a4a")
                     + small_plane(330, 172, 1.55, stripe="#2d5a9a", nose_left=True)
                     + f'<path d="M262 196L270 210M370 196L362 210" stroke="#d9d2bf" stroke-width="1.5"/>'
                     + f'<path d="M570 126V176" stroke="#9aa4ad" stroke-width="3"/><path d="M570 128L604 132L603 140L570 143Z" fill="#e8743b"/>',
                     sky("f9-lesson", "#4f88c0", "#a3c4de", "#ede6d2"))

# s1 Eleven modules: the hallway outside the HEARTH room. Eleven framed photos of FRO's cargo modules in a row, each a plain white
# cylinder on its cradle, and the tailoring draft open on a laptop on the credenza below, one line highlighted.
frames = "".join(f'<rect x="{20+i*48}" y="{40+(i%2)*6}" width="46" height="34" fill="#3a3f46"/><rect x="{23+i*48}" y="{43+(i%2)*6}" width="40" height="28" fill="#dfe7ee"/>'
                 f'<rect x="{29+i*48}" y="{52+(i%2)*6}" width="28" height="11" rx="5" fill="#f3f1ec" stroke="#9aa4ad"/><rect x="{32+i*48}" y="{63+(i%2)*6}" width="22" height="3" fill="#2f6aa3"/>' for i in range(11))
tail = (f'<rect width="100" height="64" fill="#fff"/><rect width="100" height="9" fill="{NAVY}"/><text x="4" y="7" {FONT} font-size="5" fill="#fff">TAILORING</text>'
        + "".join(f'<rect x="6" y="{14+i*8}" width="{60+(i*13)%28}" height="3" fill="#b9c0c6"/>' for i in range(6))
        + '<rect x="4" y="28" width="92" height="7" fill="#f4e66b" opacity=".8"/>')
A["f9s1"] = svg("f9s1", office_wall("#e4e0d6", 176, "#7f7466") + frames + f'<rect x="200" y="124" width="300" height="52" fill="{WOOD2}"/><rect x="200" y="120" width="300" height="6" fill="{WOOD}"/>'
                + laptop(350, 122, .7, tail) + mug(460, 120, "#5fa37a") + f'<rect x="560" y="60" width="50" height="116" fill="#c4a47e"/><circle cx="568" cy="120" r="2.5" fill="#d9c08a"/>')

# s2 Twenty thousand hours: the rack's main fan on Nadia's desk, a squat round blower with its connector, beside Tamarack's data sheet
# with 20,000 HRS circled and Halo's requirement page with the same number highlighted. The fan's blades turn slowly.
A["f9s2"] = svg("f9s2", f'<rect width="{W}" height="{H}" fill="#b9a383"/>' + "".join(f'<path d="M0 {y}H640" stroke="#a8916f" stroke-width="1.5"/>' for y in range(14, 220, 22))
                + paper(60, 24, 170, 170, rot=-3, lines=8, inner=f'<text x="72" y="40" {FONT} font-size="8" fill="{NAVY}">FAN DATA SHEET</text><text x="80" y="174" {FONT} font-size="11" fill="#2b2b2b">MTBF 20,000 HRS</text><ellipse cx="146" cy="170" rx="72" ry="12" fill="none" stroke="{RED}" stroke-width="2"/>')
                + paper(250, 34, 150, 160, rot=3, lines=7, inner=f'<text x="262" y="50" {FONT} font-size="7" fill="{NAVY}">HALO REQUIREMENT</text><rect x="258" y="150" width="134" height="12" fill="#f4e66b" opacity=".85"/><text x="262" y="159" {FONT} font-size="7.5" fill="#2b2b2b">vent. MTBF ≥ 20,000 h</text>')
                + f'<g transform="translate(510 120)"><rect x="-56" y="-56" width="112" height="112" rx="10" fill="#5b636b"/><circle r="46" fill="#2a2d33"/>'
                + f'<g class="creep" style="--o:510px 120px">' + "".join(f'<path d="M0 0L{40*math.cos(math.radians(a)):.1f} {40*math.sin(math.radians(a)):.1f}" stroke="#8d969f" stroke-width="9" stroke-linecap="round"/>' for a in range(0, 360, 51)) + '</g>'
                + f'<circle r="12" fill="#9aa3ab"/>' + "".join(f'<circle cx="{dx}" cy="{dy}" r="3" fill="#9aa3ab"/>' for dx, dy in ((-46, -46), (46, -46), (-46, 46), (46, 46))) + '</g>'
                + f'<path d="M566 150q30 10 40 40" stroke="#2a2d33" stroke-width="4" fill="none"/><rect x="598" y="186" width="18" height="12" rx="2" fill="#e0a83c"/>')

# s3 Ninety days: the rack's spare controller card in its pink antistatic bag on a bench scale reading 9 kg, and a wall calendar with
# supply flights marked every ninety days, long empty gaps between the rocket stickers.
cal3 = "".join(f'<rect x="{352+(i%6)*44}" y="{50+(i//6)*48}" width="40" height="44" fill="#fbfcfd" stroke="#cfd5da"/><text x="{356+(i%6)*44}" y="{60+(i//6)*48}" {FONT} font-size="6.5" fill="#5b636b">{("JUL","AUG","SEP","OCT","NOV","DEC","JAN","FEB","MAR","APR","MAY","JUN")[i]}</text>' for i in range(12))
rockets = "".join(f'<path d="M{374+(i%6)*44} {70+(i//6)*48}l5 8v14h-10v-14z" fill="{RED}"/><path d="M{369+(i%6)*44} {88+(i//6)*48}h10l-5 6z" fill="#e0a83c"/>' for i in (0, 3, 6, 9))
A["f9s3"] = svg("f9s3", office_wall("#dfe3e2", 160) + f'<rect x="340" y="24" width="276" height="130" fill="#e8ecef"/><text x="346" y="40" {FONT} font-size="8" fill="{NAVY}">SUPPLY FLIGHTS</text>{cal3}{rockets}'
                + table(0, 160, 640, legs=False)
                + f'<rect x="80" y="140" width="150" height="20" rx="3" fill="#8a939b"/><rect x="92" y="128" width="126" height="12" fill="#5b636b"/><rect x="190" y="143" width="32" height="12" fill="#1c2a22"/><text x="218" y="153" text-anchor="end" {MONO} font-size="9" fill="#7fe0a0">9.0</text>'
                + f'<g transform="rotate(-4 155 104)"><rect x="100" y="76" width="110" height="56" rx="3" fill="#e8a6b4" opacity=".85"/><rect x="108" y="84" width="94" height="40" fill="#2f6a4a"/>'
                + "".join(f'<rect x="{114+(i%5)*17}" y="{90+(i//5)*14}" width="10" height="8" fill="#1e2328"/>' for i in range(10)) + f'<rect x="108" y="120" width="94" height="4" fill="#c9a04a"/></g>'
                + paper_cup(270, 160, .8))

# s4 Behind the card: Tamarack's maintenance drawing spread on the HEARTH room table, an exploded view of the rack: the 120 volt card
# lifted off the front with its ring of fasteners, the main fan sitting behind it, and two odd tools drawn in the margin.
expl = (f'<rect x="150" y="40" width="120" height="130" fill="none" stroke="{NAVY}" stroke-width="2"/><circle cx="210" cy="104" r="34" fill="none" stroke="{NAVY}" stroke-width="2"/>'
        + "".join(f'<path d="M210 104l{28*math.cos(math.radians(a)):.1f} {28*math.sin(math.radians(a)):.1f}" stroke="{NAVY}" stroke-width="1.2"/>' for a in range(0, 360, 60))
        + f'<g transform="translate(110 -16)"><rect x="196" y="60" width="96" height="110" fill="#e9f0f6" stroke="{NAVY}" stroke-width="2"/>'
        + "".join(f'<circle cx="{200+(i%6)*18}" cy="{64 if i < 6 else 166}" r="2" fill="{NAVY}"/>' for i in range(12))
        + "".join(f'<circle cx="{200 if i < 5 else 288}" cy="{80+(i%5)*20}" r="2" fill="{NAVY}"/>' for i in range(10))
        + f'<text x="244" y="118" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">120 V CARD</text></g>'
        + f'<path d="M272 104H300" stroke="{NAVY}" stroke-width="1" stroke-dasharray="4 3"/><text x="210" y="186" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">MAIN FAN</text>'
        + f'<text x="320" y="186" {FONT} font-size="8" fill="{RED}">22 FASTENERS</text>'
        + f'<g stroke="#5b636b" stroke-width="2" fill="none"><path d="M460 60v40M452 60h16"/><path d="M490 60l8 40l8-40z"/></g><text x="452" y="118" {FONT} font-size="6.5" fill="#5b636b">SPECIAL TOOLS</text>')
A["f9s4"] = svg("f9s4", f'<rect width="{W}" height="{H}" fill="#7e6248"/>' + f'<rect x="120" y="20" width="420" height="190" fill="#eef3f7" stroke="#c9d3db" transform="rotate(-1 330 115)"/>'
                + f'<g transform="rotate(-1 330 115)">{expl}<rect x="440" y="170" width="94" height="34" fill="none" stroke="{NAVY}"/><text x="446" y="184" {FONT} font-size="6" fill="{NAVY}">TAMARACK LIFE SYSTEMS</text><text x="446" y="196" {FONT} font-size="6" fill="{NAVY}">RACK MAINT. DWG</text></g>'
                + mug(70, 200, TEAL) + f'<path d="M560 200L610 180" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>')

# s6 Two fans, one box: Jun's reliability block diagram on the HEARTH room screen. Fan A and fan B in parallel, both feeding into the one
# fan controller in series, and the loop's number under the requirement's. The parallel paths light in turn.
rbd = (f'<rect width="300" height="118" fill="#fbfcfd"/><rect width="300" height="13" fill="{NAVY}"/><text x="6" y="10" {FONT} font-size="7.5" fill="#fff">CABIN AIR LOOP, ONE MISSION</text>'
       f'<path d="M14 62H44M44 36V88M44 36H64M44 88H64M124 36H144M124 88H144M144 36V88M144 62H176M246 62H286" stroke="#3a3f46" stroke-width="2" fill="none"/>'
       f'<rect x="64" y="24" width="60" height="24" fill="#dfe9f2" stroke="{NAVY}"/><text x="94" y="40" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">FAN A .90</text>'
       f'<rect x="64" y="76" width="60" height="24" fill="#dfe9f2" stroke="{NAVY}"/><text x="94" y="92" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">FAN B .90</text>'
       f'<rect x="176" y="48" width="70" height="28" fill="#fbe3df" stroke="{RED}"/><text x="211" y="66" text-anchor="middle" {FONT} font-size="7.5" fill="{RED}">CTRL .98</text>'
       f'<rect class="shine" x="64" y="24" width="60" height="24" fill="{AMB}" opacity=".2"/>'
       f'<text x="14" y="112" {FONT} font-size="7.5" fill="#3a3f46">loop .9702   need .98</text>')
A["f9s6"] = svg("f9s6", office_wall("#dcd8cf") + f'<rect x="150" y="16" width="340" height="138" rx="4" fill="#23272d"/><g transform="translate(170 26)">{rbd}</g>'
                + f'<path d="M20 220L70 168H570L620 220Z" fill="#8a6a4c"/><path d="M70 168H570" stroke="#a5835f" stroke-width="3"/>'
                + paper(130, 174, 70, 36, rot=-6, lines=3) + mug(480, 200, "#c0473b", .9))

# s7 Separate how: Saturday supper at the kitchen table in Pueblo, from above. Three plates, Mom's good yellow bowl of potato salad,
# a fork laid tines down, and Frank's left hand flat on the table, the fingers not quite closed and the old burn scar up the forearm.
# Rosie's purple rocket on the fridge, the tomatoes outside the window in the evening light.
A["f9s7"] = svg("f9s7", f'<rect width="{W}" height="{H}" fill="#e6d7b8"/>' + window_view("f9s7", 40, 12, 170, 66, top="#e9b77a", low="#f3dfb4", snow=False, ground="#7a8a4a", extra=tomato_plants(64, 78, 4, 40, .6))
                + f'<rect x="520" y="0" width="90" height="80" rx="6" fill="#e8ebe8"/><g transform="translate(565 40) rotate(6)"><rect x="-16" y="-24" width="32" height="42" fill="#fbfaf6"/><path d="M0 -18L6 -6V10H-6V-6Z" fill="#8a5bb5"/><circle cx="0" cy="-2" r="3" fill="#cfe4f2"/></g>'
                + f'<rect y="84" width="{W}" height="136" fill="#c9a77a"/>' + "".join(f'<path d="M0 {y}H640" stroke="#b8956a" stroke-width="1.2"/>' for y in range(100, 220, 24))
                + "".join(f'<ellipse cx="{x}" cy="{y}" rx="44" ry="20" fill="#f6f4ee" stroke="#d9d4c8" stroke-width="2"/><ellipse cx="{x}" cy="{y}" rx="28" ry="12" fill="#efeadd"/>' for x, y in ((150, 120), (470, 120), (310, 196)))
                + f'<ellipse cx="310" cy="124" rx="50" ry="22" fill="#e8c23a"/><ellipse cx="310" cy="120" rx="40" ry="15" fill="#f1e2a8"/>'
                + "".join(f'<circle cx="{296+(i*13)%30}" cy="{116+(i*7)%9}" r="2.4" fill="#d9c27a"/>' for i in range(8))
                + f'<path d="M372 192h42M414 189v6M414 192l10 -3M414 192l10 0M414 192l10 3" stroke="#9aa4ad" stroke-width="2.4" stroke-linecap="round"/>'
                + f'<g transform="translate(500 178) rotate(-8) scale(1.35)"><path d="M120 -18L0 -14Q-30 -14 -40 -6L-52 -6Q-60 -4 -58 2L-40 4Q-28 12 0 14L120 16Z" fill="{SKIN[1]}"/>'
                + f'<path d="M-52 -6q-8 2-12 8M-50 -1q-10 3-12 8M-46 4q-8 4-8 10" stroke="{SKIN[1]}" stroke-width="7" stroke-linecap="round" fill="none"/>'
                + f'<path d="M10 -10q20 4 40 -2q24 6 46 0M14 2q22 6 44 0q20 4 40 2" stroke="#9a6248" stroke-width="3" fill="none" opacity=".85"/>'
                + f'<path d="M70 -18H120V16H70Z" fill="#6a5a48"/></g>'
                + f'<path d="M0 220L40 176H92L80 220Z" fill="#c9b7e0" opacity=".0"/>')

# s8 Who's asking: the flight software lead's sketch on the HEARTH room whiteboard: Halo's ground antenna, an arrow up to the station's
# network, across to HEARTH and down to the rack, every command arriving the same way, with a question mark where nobody checks.
cmd = (f'<path d="M100 150l18 -30l18 30z" fill="none" stroke="{NAVY}" stroke-width="2.5"/><path d="M104 120q14 -16 28 0" stroke="{NAVY}" stroke-width="2.5" fill="none"/><text x="96" y="166" {HAND} font-size="9" fill="{NAVY}">GROUND</text>'
       f'<rect x="200" y="48" width="90" height="34" stroke="{NAVY}" stroke-width="2.5" fill="none"/><text x="212" y="70" {HAND} font-size="9" fill="{NAVY}">STATION NET</text>'
       f'<rect x="340" y="48" width="70" height="34" stroke="{NAVY}" stroke-width="2.5" fill="none"/><text x="352" y="70" {HAND} font-size="9" fill="{NAVY}">HEARTH</text>'
       f'<rect x="440" y="110" width="60" height="34" stroke="{NAVY}" stroke-width="2.5" fill="none"/><text x="452" y="132" {HAND} font-size="9" fill="{NAVY}">RACK</text>'
       f'<path class="draw" d="M126 116L200 70M290 65H340M410 70L470 110" stroke="{NAVY}" stroke-width="2" fill="none"/>'
       f'<text x="420" y="104" {HAND} font-size="18" fill="{RED}">?</text><text x="214" y="122" {HAND} font-size="9" fill="{TEAL}">mode cmds</text>')
A["f9s8"] = svg("f9s8", office_wall() + whiteboard(70, 24, 500, 150, cmd) + table(40, 190, 560, legs=False) + laptop(560, 192, .45) + mug(90, 190, "#5fa37a"))

# s9 Three names: three screens side by side for one fan: the rack's own panel showing E-47, Halo's ground display reading ARS FLT 47,
# and HEARTH's draft procedure page titled RACK FAN TRIP. The fault boxes blink together.
def c9_scr(x, title, text, col):
    return (f'<rect x="{x}" y="40" width="170" height="104" rx="4" fill="#23272d"/><rect x="{x+5}" y="45" width="160" height="94" fill="{col}"/>'
            f'<text x="{x+12}" y="60" {FONT} font-size="7" fill="#9aa4ad">{title}</text>')
A["f9s9"] = svg("f9s9", office_wall("#d9dbd6", 168) + c9_scr(30, "RACK PANEL", "", "#1c2a22") + f'<text class="blink" x="115" y="108" text-anchor="middle" {MONO} font-size="24" fill="#f0a24a">E-47</text>'
                + c9_scr(235, "HALO GROUND", "", "#1d2a3a") + f'<rect class="blink" x="252" y="88" width="126" height="26" fill="#7a2e2e"/><text x="315" y="106" text-anchor="middle" {MONO} font-size="13" fill="#fff">ARS FLT 47</text>'
                + c9_scr(440, "HEARTH PROCEDURE", "", "#fbfcfd") + f'<text x="525" y="84" text-anchor="middle" {FONT} font-size="11" fill="{NAVY}">RACK FAN TRIP</text>'
                + "".join(f'<rect x="456" y="{96+i*9}" width="{90+(i*17)%40}" height="3" fill="#b9c0c6"/>' for i in range(4))
                + table(0, 168, 640, legs=False) + paper_cup(320, 168, .8))

# s10 Sleep period: the HEARTH room whiteboard with three swim lanes across a 24 hour line, the crew's eight hours of sleep shaded
# with a small moon, Halo's ground staffed all the way across, FRO on call, and a fault mark at two in the morning. Helen's untouched
# coffee in a travel cup on the table.
lanes = (f'<text x="80" y="54" {HAND} font-size="9" fill="{NAVY}">CREW</text><text x="80" y="88" {HAND} font-size="9" fill="{NAVY}">GROUND</text><text x="80" y="122" {HAND} font-size="9" fill="{NAVY}">FRO</text>'
         f'<rect x="200" y="42" width="140" height="18" fill="#c9d6e8"/><path d="M220 46a6 6 0 1 0 6 10a5 5 0 1 1 -6 -10z" fill="{NAVY}"/>'
         f'<path d="M140 50H520M140 84H520M140 118H520" stroke="{NAVY}" stroke-width="2"/><path d="M140 84H520" stroke="{TEAL}" stroke-width="7" opacity=".5"/>'
         f'<path d="M140 118H520" stroke="#e0b25c" stroke-width="3" stroke-dasharray="8 6"/>'
         f'<path d="M262 36V130" stroke="{RED}" stroke-width="2" stroke-dasharray="4 3"/><text x="252" y="146" {HAND} font-size="9" fill="{RED}">0200</text>'
         + "".join(f'<path d="M{140+i*47.5:.1f} 132v6" stroke="#9aa4ad" stroke-width="1.5"/>' for i in range(9)))
A["f9s10"] = svg("f9s10", office_wall() + whiteboard(60, 22, 500, 140, lanes) + table(30, 186, 580, legs=False)
                 + f'<rect x="440" y="150" width="20" height="36" rx="5" fill="#3f6a8a"/><rect x="438" y="146" width="24" height="7" rx="3" fill="#2a2d33"/>'
                 + mug(150, 186, "#e0b25c") + paper(250, 176, 80, 30, rot=3, lines=3))

# s12 Cabin to vacuum: hazard report HR-22 on Odette's desk with its three controls, and beside it an old cargo module drawing marked
# up in pencil: one relief valve on the shell, and a second one sketched in on a tee behind it.
A["f9s12"] = svg("f9s12", f'<rect width="{W}" height="{H}" fill="#b9a383"/>' + "".join(f'<path d="M0 {y}H640" stroke="#a8916f" stroke-width="1.5"/>' for y in range(14, 220, 22))
                 + paper(60, 20, 220, 186, rot=-2, lines=0, inner=f'<text x="74" y="40" {FONT} font-size="8" fill="{RED}">HR-22 CABIN OVERPRESSURE</text><text x="74" y="54" {FONT} font-size="7" fill="#5b636b">Severity: catastrophic</text>'
                         + "".join(f'<text x="74" y="{82+i*34}" {FONT} font-size="7.5" fill="{NAVY}">Control {i+1}</text><rect x="74" y="{88+i*34}" width="{150-(i*20)}" height="3" fill="#b9c0c6"/><rect x="74" y="{96+i*34}" width="{120}" height="3" fill="#d0d6db"/>' for i in range(3)))
                 + paper(320, 30, 260, 170, rot=2, lines=0, col="#eef3f7", inner=f'<rect x="350" y="80" width="190" height="70" rx="30" fill="none" stroke="{NAVY}" stroke-width="2"/>'
                         + f'<path d="M440 80V58M440 58h-14M440 58h36" stroke="{NAVY}" stroke-width="2"/><rect x="420" y="48" width="12" height="16" fill="none" stroke="{NAVY}" stroke-width="2"/>'
                         + f'<rect x="470" y="48" width="12" height="16" fill="none" stroke="#7a6a4a" stroke-width="2" stroke-dasharray="3 2"/><text x="486" y="44" {HAND} font-size="8" fill="#7a6a4a">2nd (PDR)</text>'
                         + f'<text x="334" y="186" {FONT} font-size="6.5" fill="{NAVY}">CARGO MODULE SHELL, RELIEF PORT</text>')
                 + f'<path d="M560 210L610 186" stroke="#e8c84a" stroke-width="6" stroke-linecap="round"/>')

# End, the relief plate: inside HEARTH by the forward hatch at shoulder height after the stand-in rack goes in. Two relief valves side
# by side on one short pipe, each with its vent cap and bench test tag, and upstream of both a manual valve with a red handle and a
# tag; Tiago's procedure clipped to the bulkhead beside it, open at step one. The tags sway.
A["f9-end"] = svg("f9-end", f'<rect width="{W}" height="{H}" fill="#e4e1d8"/>' + "".join(f'<path d="M{x} 0V220" stroke="#d2cec3" stroke-width="2"/>' for x in range(0, 640, 80))
                  + f'<path d="M0 196H640" stroke="#c9c4b6" stroke-width="3"/>'
                  + f'<g transform="translate(-40 0)"><circle cx="110" cy="110" r="96" fill="{ALU2}"/>' + module_end(110, 110, 88, ring=False) + '</g>'
                  + f'<rect x="250" y="50" width="250" height="130" rx="6" fill="{ALU}"/><rect x="250" y="50" width="250" height="130" rx="6" fill="none" stroke="{ALU3}" stroke-width="2"/>'
                  + "".join(f'<circle cx="{x}" cy="{y}" r="3" fill="{ALU3}"/>' for x in (262, 488) for y in (62, 168))
                  + f'<path d="M280 130H460M380 130V100M440 130V100" stroke="#8d969f" stroke-width="9" stroke-linecap="round"/>'
                  + c9_valve(380, 96, 1.1) + c9_valve(440, 96, 1.1)
                  + f'<rect x="300" y="120" width="26" height="20" rx="4" fill="#9aa3ab"/><rect x="290" y="114" width="46" height="7" rx="3" fill="{RED}"/>'
                  + f'<g class="sway" style="--o:313px 140px"><path d="M313 140v10" stroke="#6b6f75" stroke-width="1"/><rect x="298" y="150" width="30" height="20" rx="2" fill="#f4dd6b" stroke="#b8a040"/><path d="M302 156h22M302 162h16" stroke="#7a6a2a" stroke-width="1.4"/></g>'
                  + clipboard(540, 54, 66, 90, rot=2, lines=8, inner=f'<text x="551" y="80" {FONT} font-size="7" fill="{NAVY}">STEP 1</text><rect x="548" y="83" width="50" height="7" fill="#f4e66b" opacity=".6"/>'))

# ---------------------------------------------------------------- Chapter 10
# Chapter 10 keys: f10-lesson, f10s1, f10s2, f10s3, f10s4, f10s5, f10s6, f10s8, f10s9, f10s10, f10s12, f10-end. Weeks 24 to 28,
# July: summer haze, the peaks nearly bare. Skipped: f10s7 (a software build on a branch, nothing to see but a screen) and f10s11
# (the same rack bay and harnesses as f10s9 and f10s10; the swapped harness itself is the debrief picture).


def c10_pegboard(x, y, w, h, wires=True):
    """A harness board: pegboard with a nail at every branch, the drawing taped above, wires laid in and tied, white labels."""
    pid = f"c10pb{x}{y}"
    out = (f'<defs><pattern id="{pid}" x="{x+2}" y="{y+2}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1.2" fill="#8a6a46"/></pattern></defs>'
           f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#c9a06c"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#{pid})"/>')
    if wires:
        ym = y + h * .55
        out += (f'<path d="M{x+20} {ym}H{x+w-20}M{x+w*.3} {ym}L{x+w*.22} {y+h*.2}M{x+w*.55} {ym}L{x+w*.6} {y+h*.88}M{x+w*.75} {ym}L{x+w*.84} {y+h*.22}" stroke="#e8e6e0" stroke-width="6" stroke-linecap="round" fill="none"/>'
                f'<path d="M{x+20} {ym}H{x+w-20}" stroke="{RED}" stroke-width="1.5" stroke-dasharray="10 30"/>'
                + "".join(f'<circle cx="{px}" cy="{py}" r="2.5" fill="#5b636b"/>' for px, py in ((x+20, ym), (x+w-20, ym), (x+w*.3, ym), (x+w*.55, ym), (x+w*.75, ym), (x+w*.22, y+h*.2), (x+w*.6, y+h*.88), (x+w*.84, y+h*.22)))
                + "".join(f'<rect x="{px-7}" y="{ym-11}" width="14" height="7" fill="#fbfaf6" stroke="#9aa4ad" stroke-width=".8"/>' for px in (x + w * .15, x + w * .45, x + w * .66, x + w * .9))
                + "".join(f'<path d="M{x+w*f:.1f} {ym-4}v8" stroke="#2a2d33" stroke-width="2"/>' for f in (.2, .38, .5, .63, .8)))
    return out


def c10_spool(x, y, r=26, col=RED, full=True):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#5b636b"/><circle cx="{x}" cy="{y}" r="{r*.86:.1f}" fill="{col if full else "#8d969f"}"/>'
            + ("".join(f'<circle cx="{x}" cy="{y}" r="{r*k:.1f}" fill="none" stroke="#000" stroke-width=".8" opacity=".18"/>' for k in (.75, .62, .5)) if full else '')
            + f'<circle cx="{x}" cy="{y}" r="{r*.36:.1f}" fill="#d3d8dd"/><circle cx="{x}" cy="{y}" r="{r*.12:.1f}" fill="#3a3f46"/>')


# Lesson: the avionics shop at the Erie airport on a Saturday. A technician's harness board: the drawing taped above, a nail at every
# branch, wires cut, labeled and tied in place; beyond it Colleen's blue and white airplane with its instrument panel open. A wire draws in.
A["f10-lesson"] = svg("f10-lesson", highbay("f10-lesson", floor_y=176, door=(470, 150))
                      + small_plane(548, 162, 1.1, stripe="#2d5a9a") + f'<rect x="478" y="138" width="22" height="12" fill="#2a3036"/>'
                      + paper(60, 34, 300, 30, rot=0, lines=0, col="#eef3f7", inner=f'<path d="M80 50H330M140 50L120 40M200 50L210 60M270 50L290 40" stroke="{NAVY}" stroke-width="1.6" fill="none"/><text x="70" y="44" {FONT} font-size="6" fill="{NAVY}">BACKUP RADIO HARNESS</text>')
                      + c10_pegboard(50, 70, 320, 110)
                      + f'<path class="draw" d="M120 130L104 92" stroke="#3f7fc8" stroke-width="3" fill="none"/>'
                      + table(40, 180, 340, h=40) + f'<rect x="300" y="168" width="40" height="12" rx="2" fill="#c0473b"/><path d="M90 176l22 -8" stroke="#2b2f36" stroke-width="3"/>'
                      + c10_spool(400, 160, 18, "#e0a83c"))

# s1 Twenty one steps: Tiago's office off the high bay. Twenty one numbered cards across the wall in a winding line from FIRST BREAKER
# to RACK MAKING AIR, and through his window HEARTH on its cradle with the stand-in rack inside.
cards = "".join(f'<rect x="{30+(i%7)*62}" y="{24+(i//7)*44}" width="50" height="32" fill="{("#f4dd6b", "#bfe0ef", "#f6c7b6")[i//7]}" transform="rotate({(i*7)%5-2} {55+(i%7)*62} {40+(i//7)*44})"/><text x="{36+(i%7)*62}" y="{38+(i//7)*44}" {HAND} font-size="9" fill="#4a4030">{i+1}</text>' for i in range(21))
A["f10s1"] = svg("f10s1", office_wall("#e2ddd2", 170) + cards
                 + f'<path d="M80 72V68M420 116V112" stroke="#9aa4ad"/><text x="34" y="164" {HAND} font-size="9" fill="{NAVY}">first breaker</text><text x="360" y="164" {HAND} font-size="9" fill="{NAVY}">rack makes air</text>'
                 + f'<rect x="466" y="20" width="160" height="120" fill="#c9c2b2"/><rect x="472" y="26" width="148" height="108" fill="#d7dad5"/>'
                 + f'<g transform="translate(470 26) scale(.55)">{module_side("f10s1m", 60, 40, L=170, D=80)}</g><rect x="472" y="120" width="148" height="14" fill="#9aa0a3"/>'
                 + table(0, 176, 640, legs=False) + mug(560, 176, "#3f7fc8") + clipboard(250, 150, 40, 30, rot=-8, lines=2))

# s2 Cargo stock: the harness shop door. Pegboards with harnesses half laid, the flight wire spool on the shelf nearly empty and
# tagged, and beside it a full spool of cargo stock, same gauge, same colors.
A["f10s2"] = svg("f10s2", office_wall("#d9dbd6", 176, "#8a9094") + c10_pegboard(30, 30, 230, 120) + c10_pegboard(280, 30, 150, 120, wires=False)
                 + f'<path d="M290 80H420" stroke="#e8e6e0" stroke-width="6" stroke-linecap="round"/>'
                 + f'<rect x="450" y="118" width="170" height="8" fill="{WOOD2}"/><path d="M460 126V176M610 126V176" stroke="{WOOD2}" stroke-width="5"/>'
                 + c10_spool(490, 92, 26, "#3f7fc8", full=False) + c10_spool(568, 90, 28, "#3f7fc8", True)
                 + f'<rect x="474" y="122" width="34" height="12" fill="#f6f1d6" stroke="#b8ae86"/><text x="491" y="131" text-anchor="middle" {FONT} font-size="6.5" fill="{NAVY}">FLIGHT</text>'
                 + f'<rect x="550" y="122" width="36" height="12" fill="#f6f1d6" stroke="#b8ae86"/><text x="568" y="131" text-anchor="middle" {FONT} font-size="6.5" fill="{NAVY}">CARGO</text>'
                 + table(30, 160, 400, h=50) + f'<path d="M120 156q30 -14 60 0t60 0" stroke="#e8e6e0" stroke-width="5" fill="none"/>')

# s3 Document two hundred and fifteen: the shelf over Wes's desk, the red handled valve from the relief line sitting there with its
# tag still on, and on his monitor below the lessons learned folder, two hundred and fourteen files and an empty new one.
files = "".join(f'<rect x="8" y="{14+i*9}" width="7" height="6" fill="#e0b25c"/><rect x="19" y="{15+i*9}" width="{60+(i*17)%50}" height="3" fill="#b9c0c6"/><text x="140" y="{19+i*9}" {FONT} font-size="5" fill="#9aa4ad">{2016-i % 3}</text>' for i in range(5))
A["f10s3"] = svg("f10s3", office_wall("#e6e2d8", 170) + window_view("f10s3", 470, 30, 140, 90, snow=False, ground="#8fa070")
                 + f'<rect x="120" y="60" width="260" height="8" fill="{WOOD2}"/>'
                 + f'<g transform="translate(250 52)"><rect x="-22" y="-8" width="44" height="12" rx="3" fill="#9aa3ab"/><rect x="-14" y="-20" width="28" height="14" rx="4" fill="#8d969f"/><rect x="-28" y="-26" width="56" height="7" rx="3" fill="{RED}"/></g>'
                 + f'<g class="sway" style="--o:270px 50px"><path d="M270 50v10" stroke="#6b6f75" stroke-width="1"/><rect x="258" y="60" width="38" height="22" rx="2" fill="#f4dd6b" stroke="#b8a040"/><text x="262" y="69" {FONT} font-size="4.6" fill="#5a4a2a">CLOSE FOR</text><text x="262" y="76" {FONT} font-size="4.6" fill="#5a4a2a">PROOF TEST</text></g>'
                 + binder(140, 26, 30, 34, "#2d4f7a") + binder(172, 30, 26, 30, "#5fa37a")
                 + monitor(150, 90, 200, 74, f'<rect width="192" height="66" fill="#fff"/><rect width="192" height="9" fill="#dfe5ea"/><text x="4" y="7" {FONT} font-size="5.5" fill="{NAVY}">Lessons Learned (214)</text>{files}', stand=False)
                 + table(0, 170, 640, legs=False) + f'<rect x="200" y="176" width="100" height="10" rx="3" fill="#3a3f46"/>' + mug(420, 176, "#5a6f86"))

# s4 Built for cargo: outside the pressure test cell. The nitrogen supply, a row of tall gas cylinders on a manifold, the line running
# into the cell wall, the compressor on its pad, and the cell's gauge with its calibration sticker. A facilities calendar by the door.
A["f10s4"] = svg("f10s4", test_cell("f10s4") + "".join(f'<rect x="{40+i*26}" y="60" width="20" height="110" rx="9" fill="#5f8a6a"/><rect x="{44+i*26}" y="52" width="12" height="10" rx="2" fill="#8d969f"/>' for i in range(6))
                 + f'<path d="M50 56H186V40H330V96" stroke="#9aa3ab" stroke-width="5" fill="none"/><rect x="320" y="96" width="20" height="16" fill="#7d868f"/>'
                 + f'<rect x="360" y="70" width="100" height="100" fill="#6b747c"/><rect x="366" y="76" width="88" height="94" fill="#7d868f"/><rect x="440" y="116" width="8" height="20" rx="2" fill="#e2a531"/>'
                 + gauge(520, 70, 22, 50, red_from=95) + f'<rect x="506" y="96" width="28" height="12" fill="#f4f1d0" stroke="#c9b86a"/><text x="520" y="104.5" text-anchor="middle" {FONT} font-size="5.5" fill="#5a4a2a">CAL DUE</text>'
                 + f'<rect x="210" y="130" width="96" height="40" rx="4" fill="#3f6a8a"/><rect x="216" y="136" width="40" height="28" fill="#2f5a7a"/>' + "".join(f'<path d="M{264+k*8} 136v28" stroke="#2f5a7a" stroke-width="3"/>' for k in range(5))
                 + f'<rect x="560" y="40" width="64" height="70" fill="#fbfcfd"/><rect x="560" y="40" width="64" height="12" fill="{RED}"/>' + "".join(f'<rect x="{564+(i%5)*12}" y="{56+(i//5)*12}" width="10" height="10" fill="#eef1f3"/>' for i in range(20))
                 + f'<rect x="588" y="80" width="10" height="10" fill="#f6c7b6"/><rect x="600" y="80" width="10" height="10" fill="#f6c7b6"/>')

# s5 Off the pegboard: a Sunday in July north of Pueblo. The utility's control center, a low tan building with no sign on it, a chain
# link fence all the way around and a gate, a few cars in the lot, the dry plains and the mountains to the west. Clouds drift.
mesh = "".join(f'<path d="M{x} 140L{x+20} 176M{x+20} 140L{x} 176"/>' for x in range(0, 640, 10))
A["f10s5"] = svg("f10s5", f'<rect width="{W}" height="{H}" fill="url(#f10s5-sky)"/>{clouds(pts=((60, 26, .9), (440, 18, .7)))}'
                 + mountains(0, far="#9aa4bc", near="#8a8f9a", snowy=False)
                 + f'<rect y="132" width="{W}" height="88" fill="#cbb98a"/>'
                 + f'<rect x="150" y="96" width="340" height="44" fill="#d6c3a0"/><rect x="150" y="92" width="340" height="6" fill="#b9a684"/>'
                 + "".join(f'<rect x="{170+i*42}" y="108" width="22" height="10" fill="#6f7f8a"/>' for i in range(8)) + f'<rect x="300" y="116" width="26" height="24" fill="#8a7a62"/>'
                 + f'<rect x="440" y="76" width="4" height="20" fill="#8d969f"/><path d="M430 80h24" stroke="#8d969f" stroke-width="2"/>'
                 + f'<rect y="176" width="{W}" height="44" fill="#6b6f72"/><path d="M0 196H640" stroke="#e8e6e0" stroke-width="1.5" stroke-dasharray="20 14"/>'
                 + "".join(f'<rect x="{x}" y="146" width="30" height="12" rx="4" fill="{c}"/><circle cx="{x+7}" cy="158" r="3" fill="#222"/><circle cx="{x+23}" cy="158" r="3" fill="#222"/>' for x, c in ((190, "#8a3a32"), (240, "#d6dade"), (420, "#3f5a7a")))
                 + f'<g stroke="#8a9096" stroke-width="1" opacity=".75">{mesh}</g><path d="M0 140H280M360 140H640" stroke="#8a9096" stroke-width="2.5"/>'
                 + "".join(f'<rect x="{x}" y="138" width="3" height="38" fill="#7a8088"/>' for x in range(0, 640, 70))
                 + f'<rect x="280" y="138" width="4" height="40" fill="#7a8088"/><rect x="356" y="138" width="4" height="40" fill="#7a8088"/>'
                 + f'<rect x="80" y="168" width="34" height="14" rx="5" fill="#5f6f7a"/><circle cx="88" cy="182" r="3.5" fill="#222"/><circle cx="106" cy="182" r="3.5" fill="#222"/>',
                 sky("f10s5", "#5d92c4", "#b1cde0", "#ece6d4"))

# s6 Fit isn't function: Tamarack's rack in FRO's high bay on its dolly under a clean tent, the box truck backed up at the open door
# behind it with the summer haze on the Range, and Irena's own torque wrench on the rack's crate lid. The tent's light glows.
A["f10s6"] = svg("f10s6", highbay("f10s6", floor_y=170, door=(400, 220))
                 + f'<rect x="420" y="96" width="120" height="74" fill="#e8e6e0"/><rect x="540" y="114" width="60" height="56" fill="#d3d6da"/><rect x="552" y="122" width="34" height="22" fill="#5f7f9a"/><circle cx="452" cy="172" r="9" fill="#222"/><circle cx="572" cy="172" r="9" fill="#222"/>'
                 + f'<path d="M110 60H330L346 176H94Z" fill="#eef4f8" opacity=".75"/><path d="M110 60H330" stroke="#9aa4ad" stroke-width="3"/><path d="M110 60L94 176M330 60L346 176" stroke="#9aa4ad" stroke-width="2"/>'
                 + f'<rect class="glow" x="150" y="64" width="140" height="4" fill="#fff6dc"/>'
                 + f'<rect x="170" y="80" width="100" height="82" fill="#9aa3ab"/><g fill="#6c7680">' + "".join(f'<rect x="178" y="{88+k*14}" width="84" height="9"/>' for k in range(5)) + '</g>'
                 + f'<rect x="246" y="90" width="14" height="10" fill="#1c2a22"/><rect x="160" y="162" width="120" height="8" fill="#24527e"/><circle cx="172" cy="174" r="4" fill="#222"/><circle cx="268" cy="174" r="4" fill="#222"/>'
                 + f'<rect x="20" y="150" width="70" height="26" fill="#c9a06c"/><path d="M28 146l40 -6" stroke="#5b636b" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="140" r="5" fill="#5b636b"/>')

# s8 Three hundred photos: the integration table at noon on install day. Tiago's as-run binder open with pencil marks, Gus's phone with
# a grid of photos, Jun's laptop on the model check, and Tamarack's thumb drive lying beside its stamped printout.
grid = "".join(f'<rect x="{2+(i%3)*8}" y="{4+(i//3)*8}" width="7" height="7" fill="{("#9fb4c4", "#c9b48a", "#8d969f")[i%3]}"/>' for i in range(15))
A["f10s8"] = svg("f10s8", f'<rect width="{W}" height="{H}" fill="#9aa0a3"/>' + f'<rect x="20" y="10" width="600" height="200" rx="6" fill="#c8b89a"/>'
                 + f'<path d="M60 40L200 30L204 190L56 196Z" fill="#fbfaf6"/><path d="M200 30L330 40L334 194L204 190Z" fill="#f6f4ee"/><path d="M200 30L204 190" stroke="#2d4f7a" stroke-width="6"/>'
                 + "".join(f'<path d="M{72+(i%2)*142} {54+(i//2)*14}h{70+(i*13)%40}" stroke="#7d868f" stroke-width="1.6"/>' for i in range(18))
                 + f'<path d="M90 110l8 6l14 -14M230 82l8 6l14 -14" stroke="#555" stroke-width="2" fill="none"/>'
                 + laptop(450, 150, 1.0, model_blocks([(10, 10, 24, 12, "RACK"), (60, 10, 30, 12, "HEARTH"), (10, 40, 24, 12, "PWR"), (60, 40, 30, 12, "DATA")], [(0, 1), (2, 3), (0, 2), (1, 3)]))
                 + phone(380, 168, 1.1, f'<rect width="26" height="50" fill="#20262e"/>{grid}', rot=-14)
                 + paper(510, 160, 90, 44, rot=6, lines=3, inner=f'<text x="520" y="174" {FONT} font-size="7" fill="{RED}">PROPRIETARY</text>')
                 + f'<rect x="470" y="186" width="22" height="9" rx="2" fill="#3a3f46"/><rect x="492" y="188" width="8" height="5" fill="#9aa4ad"/>')

# s9 First power: inside HEARTH at the rack bay in the evening. The power panel with its row of breakers and the procedure clipped open
# beside it, the two flight harnesses running down from the overhead channel to the rack's back, and the rack controller's screen dark,
# waiting. One breaker's light blinks.
A["f10s9"] = svg("f10s9", f'<rect width="{W}" height="{H}" fill="#e4e1d8"/><rect width="{W}" height="26" fill="#cfcbbf"/><rect x="0" y="22" width="{W}" height="8" fill="#b4ad9f"/>'
                 + f'<path d="M0 196H640" stroke="#c9c4b6" stroke-width="3"/>'
                 + f'<rect x="60" y="50" width="150" height="120" rx="4" fill="#5b636b"/><rect x="68" y="58" width="134" height="104" fill="#7d868f"/>'
                 + "".join(f'<rect x="{78+(i%6)*20}" y="{70+(i//6)*30}" width="12" height="20" rx="2" fill="#2a2d33"/><rect x="{81+(i%6)*20}" y="{74+(i//6)*30}" width="6" height="7" fill="#d3d8dd"/>' for i in range(12))
                 + f'<circle class="blink" cx="84" cy="138" r="3" fill="{GRN}"/><text x="135" y="155" text-anchor="middle" {FONT} font-size="7" fill="#eef1f3">PDU</text>'
                 + clipboard(230, 70, 54, 76, rot=-3, lines=7, inner=f'<text x="240" y="92" {FONT} font-size="6" fill="{NAVY}">FIRST POWER</text>')
                 + f'<rect x="380" y="40" width="200" height="150" fill="#9aa3ab"/><g fill="#6c7680">' + "".join(f'<rect x="392" y="{56+k*26}" width="176" height="18"/>' for k in range(5)) + '</g>'
                 + f'<rect x="500" y="52" width="60" height="36" fill="#1c2a22"/>'
                 + f'<path d="M330 30V120Q330 140 380 140" stroke="#2a2d33" stroke-width="7" fill="none"/><path d="M350 30V100Q350 116 380 116" stroke="#4a5058" stroke-width="7" fill="none"/>'
                 + f'<rect x="312" y="60" width="34" height="11" fill="#fbfaf6" stroke="#9aa4ad"/><text x="329" y="68.5" text-anchor="middle" {FONT} font-size="6.5" fill="{NAVY}">W-114</text>'
                 + f'<rect x="336" y="84" width="34" height="11" fill="#fbfaf6" stroke="#9aa4ad"/><text x="353" y="92.5" text-anchor="middle" {FONT} font-size="6.5" fill="{NAVY}">W-117</text>')

# s10 Nine drops: first shift on Wednesday. The anomaly report left on the clipboard at the rack bay, a small strip chart of the network
# dropping out each time the fan speed steps up, and Gus's spare harness coiled over the cart rail.
strip = ("".join(f'<path d="M{20+i*28} 70h18v-14h10" stroke="#3f7fc8" stroke-width="1.6" fill="none"/>' for i in range(8))
         + "".join(f'<path d="M{20+i*28} 104h18v8h4v-8h6" stroke="{RED}" stroke-width="1.6" fill="none"/>' for i in range(8)))
A["f10s10"] = svg("f10s10", highbay("f10s10", floor_y=176) + f'<rect x="40" y="10" width="290" height="196" rx="5" fill="{WOOD2}" transform="rotate(-2 185 108)"/><rect x="165" y="4" width="40" height="14" rx="3" fill="#9aa4ad"/>' + paper(50, 24, 270, 170, rot=-2, lines=0, inner=f'<text x="62" y="44" {FONT} font-size="8" fill="{RED}">IAR-27-03  OPEN</text><text x="62" y="58" {FONT} font-size="7" fill="#5b636b">rack controller drops off network</text>'
                                                                                                 + f'<g transform="translate(46 30)">{strip}</g><text x="66" y="96" {FONT} font-size="6" fill="#3f7fc8">fans</text><text x="66" y="132" {FONT} font-size="6" fill="{RED}">network</text>'
                                                                                                 + "".join(f'<rect x="62" y="{150+i*10}" width="{180-(i*30)}" height="3" fill="#b9c0c6"/>' for i in range(3)))
                  + tool_cart(420, 126, "#c0473b") + f'<path d="M412 126H500" stroke="#7d868f" stroke-width="4"/>'
                  + "".join(f'<ellipse cx="456" cy="{140+k*2}" rx="{30-k*3}" ry="{18-k*2}" fill="none" stroke="#2a2d33" stroke-width="3"/>' for k in range(3))
                  + f'<rect x="470" y="150" width="20" height="10" fill="#e0a83c"/>' + paper_cup(560, 176, .8))

# s12 What's in it: HEARTH on its cradle outside the test cell door the week before proof, access panels open along the side and a
# printed as-built list on a stand beside it, every line checked. The clean tent lights glow.
A["f10s12"] = svg("f10s12", highbay("f10s12", floor_y=176) + f'<rect x="460" y="40" width="160" height="136" fill="#b9bbb4"/><rect x="510" y="76" width="70" height="100" fill="#6b747c"/><path d="M460 40H620" stroke="#e0a83c" stroke-width="5" stroke-dasharray="14 10"/>'
                  + module_side("f10s12m", 90, 54, L=280, D=86, aft=True, panels_open=True)
                  + f'<path d="M420 196V130" stroke="#5b636b" stroke-width="3"/><rect x="398" y="108" width="50" height="62" fill="#fbfaf6" stroke="#9aa4ad"/>'
                  + "".join(f'<path d="M404 {118+i*9}l3 3l5 -5" stroke="{GRN}" stroke-width="1.5" fill="none"/><rect x="414" y="{117+i*9}" width="28" height="3" fill="#b9c0c6"/>' for i in range(5))
                  + f'<text x="423" y="105" text-anchor="middle" {FONT} font-size="6" fill="{NAVY}">AS-BUILT</text>')

# End, Dash three: Tiago's desk on Friday afternoon. The rack's flight power harness coiled in a clear bag with its traveler folded inside
# and the label turned up, W-114-3, lying between the proof test procedure and Nadia's phone face down; the wiped whiteboard behind now
# holds only the proof test schedule.
A["f10-end"] = svg("f10-end", office_wall("#e3e1da", 150) + whiteboard(120, 14, 400, 104, f'<text x="140" y="44" {HAND} font-size="13" fill="{NAVY}">PROOF TEST WK 29</text>'
                                                                                         + "".join(f'<path d="M140 {62+i*14}h{200-(i*40)%120}" stroke="{NAVY}" stroke-width="1.6"/>' for i in range(3)) + f'<path d="M400 40q40 30 80 0" stroke="#d9dadc" stroke-width="12" fill="none" opacity=".6"/>')
                  + f'<rect y="150" width="{W}" height="70" fill="#8a6a4c"/><path d="M0 150H640" stroke="#a5835f" stroke-width="3"/>'
                  + paper(70, 160, 120, 52, rot=-4, lines=4, inner=f'<text x="80" y="172" {FONT} font-size="6.5" fill="{NAVY}">PROOF PROCEDURE</text>')
                  + f'<rect x="230" y="156" width="170" height="58" rx="6" fill="#e9f2f7" opacity=".7" stroke="#b9cbd6"/>'
                  + "".join(f'<ellipse cx="315" cy="{185+k}" rx="{70-k*8}" ry="{20-k*2}" fill="none" stroke="#2a2d33" stroke-width="4"/>' for k in range(3))
                  + f'<rect x="276" y="168" width="22" height="16" fill="#f6f1d6" stroke="#b8ae86"/>'
                  + f'<rect x="318" y="182" width="58" height="16" fill="#fbfaf6" stroke="#9aa4ad"/><text x="347" y="193.5" text-anchor="middle" {FONT} font-size="8" fill="{NAVY}">W-114-3</text>'
                  + f'<rect x="440" y="160" width="34" height="54" rx="5" fill="#1e2126" transform="rotate(-8 457 187)"/>' + paper_cup(560, 196, .8))

# ---------------------------------------------------------------- Chapter 11
# Chapter 11 keys: f11-lesson, f11s1, f11s2, f11s3, f11s4, f11s5, f11s7, f11s8, f11s9, f11s11, f11s12, f11-end. Weeks 28 to 33,
# July into August: dry summer plains, a little snow left only on the highest peaks.
# Skipped: f11s6 (a phone call while Halo's verification lead sits with the matrix laptop; f11s1 already shows the matrix) and
# f11s10 (Jun asks Nadia a question at the coffee urn; no new place or object, and the review itself is the debrief's room).

# Lesson: the right seat of Colleen's blue and white airplane on the radio check flight at 6,500 feet over Barr Lake. The glare
# shield and the new radio in the stack, a borrowed headset hanging off the yoke, the lake and the summer plains below, the
# mountains far off to the west. The clouds drift and the radio's display blinks.
A["f11-lesson"] = svg("f11-lesson", f'''<rect width="{W}" height="{H}" fill="url(#f11-lesson-sky)"/>{clouds(pts=((60, 24, .8), (380, 14, .7), (540, 40, .5)))}
<g transform="translate(0 30) scale(1 .5)" opacity=".7">{mountains(far="#8c96b0", near="#77839b")}</g>
<path d="M0 104H640V150H0Z" fill="#b7ab7c"/>{"".join(f'<rect x="{(i*71)%640}" y="{106+(i*13)%34}" width="{40+(i*17)%30}" height="{6+(i*7)%6}" fill="{("#a99d6c","#c3b98c","#9fa36c","#b0a475")[i%4]}"/>' for i in range(22))}
<ellipse cx="300" cy="122" rx="120" ry="14" fill="#5f8fb2"/><ellipse cx="290" cy="119" rx="90" ry="8" fill="#76a3c2" opacity=".7"/><path d="M200 128q40 6 80 2" stroke="#4d7a9c" stroke-width="2" fill="none"/>
<path d="M0 0H640V10Q320 0 0 10Z" fill="#26292f"/><path d="M0 0V150L24 150L48 0Z" fill="#2b2f36"/><path d="M640 0V150L616 150L592 0Z" fill="#2b2f36"/><path d="M320 0V150" stroke="#2b2f36" stroke-width="7"/>
<path d="M0 150Q320 136 640 150V220H0Z" fill="#33373e"/><path d="M0 150Q320 136 640 150" stroke="#454a52" stroke-width="5" fill="none"/>
<rect x="282" y="160" width="76" height="60" fill="#22262b"/><rect x="288" y="166" width="64" height="16" rx="2" fill="#1a1d22"/><rect x="292" y="169" width="40" height="10" fill="#2b4a36"/>
<text x="295" y="177.5" {MONO} font-size="8" fill="#8fe0a8" class="blink">124.80</text><circle cx="342" cy="174" r="4" fill="#4b5058"/>
<rect x="288" y="188" width="64" height="14" rx="2" fill="#1a1d22"/><rect x="292" y="191" width="30" height="8" fill="#2b4a36"/><circle cx="342" cy="195" r="4" fill="#4b5058"/>
{gauge(220, 182, 22, 18, face="#20252b", ink="#e8e6e0")}{gauge(420, 182, 22, -30, face="#20252b", ink="#e8e6e0")}
<rect x="530" y="196" width="16" height="24" fill="#1b1d21"/><path d="M490 176Q490 196 538 196Q586 196 586 176" stroke="#1b1d21" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M528 180q-8 18 4 30" stroke="#3a3f46" stroke-width="3" fill="none"/><path d="M516 176Q540 150 564 176" stroke="#5b636b" stroke-width="5" fill="none"/>
<rect x="508" y="172" width="14" height="22" rx="6" fill="#3a3f46"/><rect x="558" y="172" width="14" height="22" rx="6" fill="#3a3f46"/>''',
 sky("f11-lesson", "#4a86bf", "#9cc2de", "#e3ead8"))

# s1 Six hundred and twelve rows: Jun's verification matrix on the laptop, turned around on the conference table. Columns for
# requirement, method, level, event and pass criteria; most rows filled, and a run of rows that say TEST and nothing else,
# their empty cells tinted. The cursor blinks in an empty cell.
cols = (("REQ", 8), ("METHOD", 46), ("LEVEL", 92), ("EVENT", 132), ("PASS CRITERIA", 176))
rows = ""
for i in range(9):
    y = 31 + i * 11
    bare = i in (3, 4, 5, 7)
    rows += f'<rect x="4" y="{y-8}" width="292" height="10" fill="{"#fbf1d6" if bare else ("#f6f8fa" if i % 2 else "#fff")}"/>'
    rows += f'<text x="8" y="{y}" {MONO} font-size="6.4" fill="#3a3f46">3.{4+i//3}.{i%3+1}</text><text x="46" y="{y}" {FONT} font-size="6.4" fill="{NAVY}">{"TEST" if i % 3 != 1 else "ANALYSIS"}</text>'
    if not bare:
        rows += f'<rect x="92" y="{y-5}" width="28" height="3.5" rx="1" fill="#b9c0c6"/><rect x="132" y="{y-5}" width="34" height="3.5" rx="1" fill="#b9c0c6"/><rect x="176" y="{y-5}" width="{70+(i*13)%40}" height="3.5" rx="1" fill="#b9c0c6"/>'
mtx = (f'<rect width="300" height="128" fill="#fff"/><rect width="300" height="12" fill="{NAVY}"/><text x="5" y="9" {FONT} font-size="7" fill="#fff">HEARTH VERIFICATION MATRIX · 612 ROWS</text>'
       + "".join(f'<text x="{x}" y="20" {FONT} font-size="5.6" fill="#5b636b">{n}</text>' for n, x in cols) + rows
       + f'<rect class="cursor" x="93" y="60" width="1.4" height="7" fill="#333"/>')
A["f11s1"] = svg("f11s1", office_wall("#dcd8cf") + window_view("f11s1", 30, 20, 120, 80, snow=False, ground="#b9ab7c")
                 + f'<path d="M0 220L40 160H600L640 220Z" fill="#8a6a4c"/><path d="M40 160H600" stroke="#a5835f" stroke-width="3"/>'
                 + f'<g transform="translate(320 168)"><path d="M-170 0H170L184 14H-184Z" fill="#8a929a"/><rect x="-166" y="-138" width="332" height="138" rx="5" fill="#4a4f57"/>'
                 + f'<g transform="translate(-150 -132)">{mtx}</g></g>'
                 + paper_cup(560, 200, .9) + paper(56, 176, 80, 34, rot=-6, lines=3))

# s2 Witness: Ines's proof procedure on a clipboard at the cell's valve panel, five steps marked in green, and beside it a
# pressure gauge with a fresh calibration sticker. The cell's heavy door and window behind. The tags on the panel sway.
proc = "".join(f'<path d="M150 {72+i*14}h{60+(i*17)%30}" stroke="#9aa4ad" stroke-width="2.4" stroke-linecap="round"/>' + (f'<rect x="136" y="{66+i*14}" width="9" height="9" fill="none" stroke="{GRN}" stroke-width="2"/><path d="M138 {70+i*14}l3 3l5 -6" stroke="{GRN}" stroke-width="1.8" fill="none"/>' if i in (0, 2, 4, 5, 7) else f'<rect x="136" y="{66+i*14}" width="9" height="9" fill="none" stroke="#b9c0c6" stroke-width="1.5"/>') for i in range(8))
A["f11s2"] = svg("f11s2", test_cell("f11s2") + f'<rect x="420" y="40" width="90" height="130" fill="#6b747c"/><rect x="426" y="46" width="78" height="124" fill="#7d868f"/><rect x="490" y="96" width="8" height="22" rx="2" fill="#e2a531"/>'
                 + f'<rect x="530" y="50" width="90" height="56" fill="#2c3a46"/><rect x="535" y="55" width="80" height="46" fill="#4b5d6b"/>'
                 + valve_panel(250, 70, 140, 90) + lockout_tags(268, 50, 6, 16)
                 + f'<g transform="rotate(-4 175 112)"><rect x="120" y="40" width="112" height="146" rx="4" fill="{WOOD2}"/><rect x="126" y="52" width="100" height="128" fill="#fbfaf6"/>'
                 + f'<rect x="160" y="36" width="32" height="12" rx="3" fill="#9aa4ad"/><text x="134" y="62" {FONT} font-size="7" fill="{NAVY}">PROOF PROCEDURE</text>{proc}</g>'
                 + f'<rect x="34" y="150" width="50" height="40" rx="3" fill="#3a3f46"/>' + gauge(59, 168, 15, -60)
                 + f'<rect x="72" y="176" width="22" height="12" fill="{GRN}"/><text x="83" y="184.5" text-anchor="middle" {FONT} font-size="6" fill="#fff">CAL</text>')

# s3 Plugs: HEARTH in the pressure test cell during the hold, the nitrogen line running in, the cell's pressure gauge steady
# on its mark. On Tiago's bench, the two flight relief valves with bench test tags, and the ground plugs' long red handles
# sticking out of the relief ports on the forward bulkhead. The gauge needle barely moves.
A["f11s3"] = svg("f11s3", test_cell("f11s3", floor_y=176) + module_side("f11s3m", 150, 50, L=250, D=104, aft=True, cradle=True)
                 + f'<path d="M0 64H90Q110 64 110 84V98H128" stroke="#5f8a5a" stroke-width="7" fill="none"/><path d="M0 64H90Q110 64 110 84V98H128" stroke="#7fae78" stroke-width="2" fill="none"/>'
                 + f'<rect x="120" y="92" width="10" height="14" fill="#6b737b"/>'
                 + f'<path d="M122 120h-30M122 132h-30" stroke="{RED}" stroke-width="5" stroke-linecap="round"/><rect x="118" y="114" width="10" height="24" fill="#5b636b"/>'
                 + f'<rect x="440" y="40" width="80" height="80" rx="4" fill="#3a3f46"/>' + gauge(480, 80, 30, 52, cls="creep")
                 + f'<text x="480" y="132" text-anchor="middle" {FONT} font-size="7" fill="#3a3f46">HOLD 24 H</text>'
                 + f'<rect x="460" y="168" width="170" height="8" fill="{WOOD2}"/><path d="M474 176v30M616 176v30" stroke="#5a5f66" stroke-width="5"/>'
                 + "".join(f'<g transform="translate({500+i*60} 168)"><rect x="-12" y="-26" width="24" height="26" rx="3" fill="{ALU2}"/><rect x="-7" y="-36" width="14" height="10" fill="{ALU3}"/>'
                           f'<path d="M12 -18l10 6" stroke="#6b6f75" stroke-width="1"/><rect x="20" y="-14" width="12" height="16" rx="1.5" fill="#f4dd6b"/></g>' for i in range(2)))

# s4 Cold side: the flight forward hatch riding north on a flatbed up the highway to Longmont, wrapped in moving blankets and
# strapped down, a summer morning with the foothills to the west. The road dashes roll by.
A["f11s4"] = svg("f11s4", f'''<rect width="{W}" height="{H}" fill="url(#f11s4-sky)"/>{clouds()}
<g transform="translate(0 10) scale(1 .8)">{mountains(snowy=False, far="#8a93ad", near="#6f7d84")}</g>
<rect y="128" width="{W}" height="92" fill="#c2b583"/><path d="M0 150H640V200H0Z" fill="#5b5f64"/><path d="M0 152H640M0 198H640" stroke="#e8e6e0" stroke-width="2"/>
<g class="roll">{"".join(f'<rect x="{x}" y="174" width="34" height="3" fill="#e8d27a"/>' for x in range(0, 760, 80))}</g>
<g transform="translate(150 0)"><rect x="0" y="152" width="250" height="12" fill="#3a3f46"/><rect x="250" y="112" width="70" height="52" rx="5" fill="#e8e6e0"/>
<path d="M262 118H300L312 136H262Z" fill="#2a4a5c"/><rect x="316" y="144" width="8" height="12" fill="#f2d58e"/>
{"".join(f'<circle cx="{cx}" cy="168" r="10" fill="#1e1a18"/><circle cx="{cx}" cy="168" r="4" fill="#6b6f75"/>' for cx in (30, 56, 200, 290))}
<rect x="40" y="80" width="160" height="72" rx="10" fill="#4f6d8f"/>{"".join(f'<path d="M{52+k*22} 82V150" stroke="#43607f" stroke-width="2"/>' for k in range(7))}
<path d="M40 104H200M40 128H200" stroke="#e0a83c" stroke-width="4"/><path d="M48 80L30 152M192 80L214 152" stroke="#e0a83c" stroke-width="3"/>
<rect x="30" y="146" width="180" height="6" fill="#24527e"/></g>''', sky("f11s4", "#4f8cc6", "#a9cbe2", "#ecebd6"))

# s5 Green: the galley ceiling inside HEARTH. The cabin smoke sensor in the main air return grille above the galley table, a
# calibrated smoke source on a pole held up under it, a thin gray wisp, and the stopwatch on the table at four seconds.
A["f11s5"] = svg("f11s5", aisle("f11s5", rack=False) + f'<rect x="250" y="62" width="140" height="18" rx="3" fill="#aab3ba"/>' + "".join(f'<path d="M{258+k*10} 64v14" stroke="#7d868f" stroke-width="2"/>' for k in range(13))
                 + f'<circle cx="320" cy="88" r="9" fill="#f3f1ec" stroke="#9aa4ad" stroke-width="2"/><circle class="blink" cx="325" cy="85" r="2" fill="{RED}"/>'
                 + f'<path d="M314 160V112" stroke="#6b6f75" stroke-width="4"/><path d="M304 100h20l-4 12h-12z" fill="#3a3f46"/>'
                 + f'<path class="steam" d="M312 98q4-4 0-8q-4-4 2-6" stroke="#9aa0a6" stroke-width="3" fill="none" opacity=".55"/>'
                 + f'<g transform="translate(348 107)"><circle r="12" fill="#e8e6e0" stroke="#5b636b" stroke-width="2.5"/><rect x="-3" y="-17" width="6" height="5" fill="#5b636b"/><path d="M0 0L5 -7" stroke="{RED}" stroke-width="1.6"/><text x="0" y="8" text-anchor="middle" {MONO} font-size="5" fill="#333">0:04</text></g>')

# s7 Bunk four: the far quarter on Wednesday morning. The bunk made up, Tess's duffel dropped on it, and taped to the wall
# beside the pillow a small snapshot of a dock on a lake. The reading light breathes.
A["f11s7"] = svg("f11s7", c11_quarter("f11s7", photo=True, duffel=True))

# s8 Sleep period: Thursday night in the high bay. HEARTH dark on its cradle with the aft hatch open to a duct fan, and at
# Tiago's console four small screens, one particle counter per quarter: three lines flat, the fourth rising gently. A headset
# on the desk, a stop button with its cover. The screens' status lights blink.
def c11_trace(rise):
    pts = " ".join(f"{4+i*4},{40 - (0 if (not rise or i < 9) else min(26, (i-9)**1.6)):.1f}" for i in range(19))
    return f'<rect width="80" height="48" fill="#121a22"/><polyline points="{pts}" fill="none" stroke="{"#e0b25c" if rise else "#7fe0a0"}" stroke-width="1.6"/>'
A["f11s8"] = svg("f11s8", f'<rect width="{W}" height="{H}" fill="#2a2f38"/>' + "".join(f'<path d="M{x} 0V150" stroke="#323843" stroke-width="2"/>' for x in range(0, 640, 28))
                 + f'<rect y="150" width="{W}" height="70" fill="#3a3f47"/>' + module_side("f11s8m", 70, 30, L=220, D=96, aft=True)
                 + f'<rect x="318" y="62" width="18" height="30" rx="3" fill="#5b636b"/><circle cx="327" cy="77" r="7" fill="#3a3f46" stroke="#8a929a"/>'
                 + f'<rect x="0" y="0" width="{W}" height="150" fill="#000" opacity=".25"/>'
                 + table(360, 150, 270, top="#5a5f66", edge="#4a4f56", h=60)
                 + "".join(f'<g transform="translate({372+i*64} 78)"><rect x="25" y="40" width="6" height="32" fill="#1b1d21"/><rect x="14" y="68" width="28" height="4" fill="#1b1d21"/><rect x="-2" y="-2" width="60" height="44" rx="2" fill="#1b1d21"/><g transform="scale(.7)">{c11_trace(i == 3)}</g>'
                           f'<text x="4" y="48" {FONT} font-size="7" fill="#c9ccd1">Q{i+1}</text><circle class="blink" cx="52" cy="46" r="2" fill="{GRN}"/></g>' for i in range(4))
                 + f'<path d="M420 146Q440 128 460 146" stroke="#5b636b" stroke-width="4" fill="none"/><rect x="414" y="140" width="10" height="11" rx="4" fill="#3a3f46"/><rect x="456" y="140" width="10" height="11" rx="4" fill="#3a3f46"/>'
                 + f'<rect x="560" y="138" width="30" height="12" fill="#e0b25c"/><circle cx="575" cy="141" r="5" fill="{RED}"/>' + mug(520, 150, "#5b636b", .7, False))

# s9 What kind of problem: a quarter to one in the morning, parked in FRO's lot. Through the windshield, the old lighting works
# with the high bay lights still on, the sodium lamps over the lot, and a phone on the vent with a call to CAL running.
A["f11s9"] = svg("f11s9", f'<rect width="{W}" height="{H}" fill="url(#f11s9-sky)"/>'
                 + "".join(f'<circle class="twinkle" cx="{(i*97)%640}" cy="{12+(i*23)%50}" r="1" fill="#e8ecf4" opacity=".7"/>' for i in range(12))
                 + factory(140, 34, 1.15, lit=True) + f'<rect y="158" width="{W}" height="62" fill="#2b2e33"/>'
                 + "".join(f'<path d="M{x} 70V160" stroke="#3a3f46" stroke-width="3"/><path d="M{x-8} 70h16" stroke="#3a3f46" stroke-width="3"/><ellipse class="glow" cx="{x}" cy="74" rx="10" ry="3" fill="#f2c27a"/><path d="M{x-6} 76L{x-30} 160H{x+30}L{x+6} 76Z" fill="#f2c27a" opacity=".08"/>' for x in (80, 560))
                 + f'<g fill="#e8e6e0"><path d="M120 156h40M240 156h40M360 156h40"/></g><path d="M100 160H500" stroke="#e8e6e0" stroke-width="1.2" stroke-dasharray="30 30" opacity=".5"/>'
                 + car_dash("f11s9")
                 + phone(470, 140, 1.5, f'<rect width="26" height="50" fill="#20262e"/><text x="13" y="18" text-anchor="middle" {FONT} font-size="6" fill="#fff">CAL</text><text x="13" y="27" text-anchor="middle" {FONT} font-size="4" fill="#9fb">3:10</text><circle cx="13" cy="40" r="5" fill="#c0473b"/>')
                 + f'<rect x="440" y="186" width="60" height="7" fill="#1b1d21"/>',
                 vgrad("f11s9-sky", (0, "#0e1424"), (1, "#2a3552")))

# s11 Pie: Thursday night at the diner on Arapahoe Road, the window dark and the road lit. Two slices, one with a corner cut
# off and left on the plate, a fork set down, two coffees. The coffee steams and headlights pass.
A["f11s11"] = svg("f11s11", diner_booth("f11s11", night=True) + f'''<rect x="40" y="18" width="560" height="100" fill="#0e1424" opacity=".25"/>
<g class="roll"><rect x="200" y="99" width="40" height="13" rx="4" fill="#3a3f46"/><circle cx="238" cy="104" r="2.5" fill="#fff4c0"/><circle cx="208" cy="113" r="3.2" fill="#111"/><circle cx="232" cy="113" r="3.2" fill="#111"/></g>
{pie_plate(200, 190, 1.15)}{pie_plate(450, 190, 1.15)}
<path d="M462 184l8 -2l1 4l-8 2z" fill="#e8c27a"/><path d="M462 184l8 -2v-4l-8 2z" fill="#c98a4a"/>
<path d="M380 204L420 196" stroke="#b9bec4" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(300 200)"><ellipse rx="22" ry="6" fill="#f6f4ee" stroke="#d9d4c8"/><path d="M-12 -2L-14 -24H14L12 -2Z" fill="#f6f4ee" stroke="#d9d4c8"/><ellipse cx="0" cy="-23" rx="13" ry="3" fill="#5a3a24"/></g>{steam(296, 170)}
<g transform="translate(560 198) rotate(-8)"><ellipse rx="22" ry="6" fill="#f6f4ee" stroke="#d9d4c8"/><path d="M-12 -2L-14 -24H14L12 -2Z" fill="#f6f4ee" stroke="#d9d4c8"/><ellipse cx="0" cy="-23" rx="13" ry="3" fill="#5a3a24"/></g>''', sky("f11s11"))

# s12 My row: Sunday evening at Nadia's kitchen table. The laptop split between a video call, where a child's hand holds up a
# purple paper rocket with its green door open, and the TRR package open at the fire detection row: PASS, N. BROOKS.
call = (f'<rect width="50" height="62" fill="#e9dcc4"/><rect x="0" y="40" width="50" height="22" fill="#c9b48e"/>'
        f'<g transform="translate(25 30) rotate(-10)"><rect x="-13" y="-22" width="26" height="40" fill="#fbfaf6"/><path d="M0 -17L6 -6V10H-6V-6Z" fill="#8a5bb5"/><path d="M-6 4L-10 10H-6ZM6 4L10 10H6Z" fill="#8a5bb5"/>'
        f'<rect x="-3" y="-2" width="6" height="8" fill="{GRN}"/><path d="M3 -2L8 0V8L3 6Z" fill="#4f8a5e"/></g><path d="M18 62Q16 48 22 44L30 46Q34 54 32 62Z" fill="{SKIN[1]}"/>')
pkg = (f'<rect width="50" height="62" fill="#fff"/><rect width="50" height="8" fill="{NAVY}"/><text x="2" y="6" {FONT} font-size="4.5" fill="#fff">TRR PACKAGE</text>'
       + "".join(f'<rect x="3" y="{12+i*7}" width="{30+(i*7)%14}" height="2.6" rx="1" fill="#b9c0c6"/>' for i in range(3))
       + f'<rect x="1" y="33" width="48" height="12" fill="#e7f3ea"/><text x="3" y="38" {FONT} font-size="3.6" fill="#2b2b2b">FIRE DETECTION</text><text x="3" y="43" {FONT} font-size="3.6" fill="#2f7a44">PASS · N. BROOKS</text>'
       + "".join(f'<rect x="3" y="{50+i*6}" width="{26+(i*9)%14}" height="2.6" rx="1" fill="#b9c0c6"/>' for i in range(2)))
A["f11s12"] = svg("f11s12", f'<rect width="{W}" height="{H}" fill="#4a4e5c"/>' + window_view("f11s12", 40, 20, 150, 92, top="#3b4f78", low="#d69a6a", snow=False, ground="#3a3f4a", frame="#5b5f6c")
                  + f'<rect x="520" y="10" width="90" height="140" rx="6" fill="#d9dde0"/><path d="M520 60H610" stroke="#b9bec4" stroke-width="2"/>'
                  + f'<g transform="translate(560 64) rotate(8)"><rect x="-22" y="-34" width="44" height="58" fill="#fbfaf6"/><path d="M0 -26L8 -10V12H-8V-10Z" fill="#8a5bb5"/><circle cx="0" cy="-4" r="4" fill="#cfe4f2"/></g>'
                  + f'<path d="M0 150H640V220H0Z" fill="{WOOD}"/><path d="M0 150H640" stroke="{WOOD2}" stroke-width="3"/>'
                  + laptop(330, 196, 1.45, f'<rect width="100" height="62" fill="#20262e"/>{call}<g transform="translate(50 0)">{pkg}</g>') + mug(500, 200, "#8a5bb5"))

# End, the TRR: Monday of week thirty three in the big conference room off the lobby. The long table and its chairs, the wall
# screen on one row of the matrix, the glass wall with the old lighting works' emblem still etched in it (a plain lamp shape),
# a coffee service by the wall. The screen's cursor blinks.
row = (f'<rect width="260" height="110" fill="#fbfcfd"/><rect width="260" height="13" fill="{NAVY}"/><text x="6" y="9.5" {FONT} font-size="7.5" fill="#fff">TEST READINESS REVIEW · OPEN ITEMS 23</text>'
       + "".join(f'<rect x="6" y="{20+i*12}" width="248" height="9" fill="{"#f1f4f6" if i % 2 else "#fff"}"/><rect x="10" y="{23+i*12}" width="{80+(i*31)%90}" height="3" rx="1" fill="#b9c0c6"/>' for i in range(7))
       + f'<rect x="6" y="56" width="248" height="10" fill="#fbeed0"/><text x="10" y="63.5" {FONT} font-size="6.5" fill="#2b2b2b">3.6.2 FIRE DETECTION</text><rect class="cursor" x="100" y="58" width="1.3" height="7" fill="#333"/>')
A["f11-end"] = svg("f11-end", office_wall("#d6d2c8", 160, "#6f6458")
                   + f'<rect x="0" y="0" width="150" height="160" fill="#c7d6dc" opacity=".55"/><path d="M150 0V160" stroke="#9aa4ad" stroke-width="5"/>'
                   + f'<g fill="none" stroke="#f6fafb" stroke-width="3" opacity=".9"><circle cx="75" cy="62" r="22"/><path d="M63 84h24M65 92h20M69 100h12M75 40v-10M53 48l-8-6M97 48l8-6"/></g>'
                   + f'<rect x="200" y="14" width="280" height="122" rx="4" fill="#23272d"/><g transform="translate(210 20)">{row}</g>'
                   + f'<path d="M60 220L150 166H560L640 220Z" fill="#7e6248"/><path d="M150 166H560" stroke="#9a7a5a" stroke-width="3"/>'
                   + "".join(chair(x, 172, "#3b4450", .8) for x in (190, 260, 330, 400, 470, 540))
                   + "".join(paper(x, 186, 44, 22, rot=(x % 7) - 3, lines=2) for x in (200, 330, 460))
                   + f'<rect x="560" y="120" width="70" height="40" fill="{WOOD2}"/>' + paper_cup(578, 120, .7) + paper_cup(596, 120, .7) + f'<rect x="604" y="92" width="18" height="28" rx="3" fill="#b9bec4"/>')

# ---------------------------------------------------------------- Chapter 12
# Chapter 12 keys: f12-lesson, f12s1 to f12s8, f12s10, f12s11, f12s12, f12-end. Weeks 33 to 38, August into late September:
# the first snow back on the high peaks, cold nights.
# Skipped: f12s9 (the pre-ship review is another table and screen in the big conference room, already drawn for the chapter 11
# debrief and for f12s5; its result, the weigh, is f12s7).

def c12_container(x, y, s=1.0, nitro=True, trailer=True):
    """HEARTH's shipping container on a low multi-axle trailer: a ribbed white environmental container with lifting points,
    two shock and humidity recorders with blinking lights, and a dry nitrogen purge line coming off one end. 300 wide at s=1."""
    out = (f'<rect x="0" y="0" width="300" height="96" rx="8" fill="#e9ecee"/>'
           + "".join(f'<path d="M{20+k*26} 4V92" stroke="#cfd4d8" stroke-width="3"/>' for k in range(11))
           + f'<path d="M0 46H300" stroke="#cfd4d8" stroke-width="2"/><rect x="0" y="86" width="300" height="10" rx="3" fill="#b4bcc4"/>'
           + "".join(f'<rect x="{lx}" y="-8" width="14" height="10" rx="2" fill="#e0a83c"/>' for lx in (30, 256))
           + f'<rect x="120" y="54" width="26" height="18" rx="2" fill="#3a3f46"/><circle class="blink" cx="140" cy="60" r="2.4" fill="{RED}"/>'
           f'<rect x="156" y="54" width="26" height="18" rx="2" fill="#3a3f46"/><circle class="blink" cx="176" cy="60" r="2.4" fill="{GRN}" style="animation-delay:-.9s"/>'
           f'<rect x="40" y="20" width="50" height="14" fill="#f4dd6b"/><path d="M46 27h38" stroke="#7a6a2a" stroke-width="2"/>')
    if nitro:
        out += f'<rect x="300" y="30" width="10" height="14" fill="#6b737b"/><path d="M310 37Q340 37 340 70V110" stroke="#5f8a5a" stroke-width="5" fill="none"/>'
    if trailer:
        out += (f'<rect x="-20" y="96" width="340" height="12" fill="#3a3f46"/><rect x="320" y="90" width="40" height="10" fill="#3a3f46"/>'
                + "".join(f'<circle cx="{wx}" cy="116" r="9" fill="#1e1a18"/><circle cx="{wx}" cy="116" r="3.5" fill="#6b6f75"/>' for wx in (10, 34, 58, 82, 220, 244, 268, 292)))
    return f'<g transform="translate({x} {y}) scale({s})">{out}</g>'


def c12_jet(x, y, s=1.0):
    """A retired two seat trainer jet, side view, wings off: fuselage, canopy, tail, painted plain gray and white."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 20Q10 8 50 6L200 4Q240 6 250 14L250 26Q240 30 200 30L40 32Q6 30 0 20Z" fill="#dfe3e6"/>'
            f'<path d="M4 22L250 22V26Q240 30 200 30L40 32Q6 30 4 22Z" fill="#9aa4ad"/><path d="M60 6Q80 -12 120 -10Q140 -8 146 6Z" fill="#7fa6c4" stroke="#5b636b" stroke-width="1.5"/>'
            f'<path d="M96 -10V6" stroke="#5b636b" stroke-width="1.5"/><path d="M210 4L236 -34H252L250 10Z" fill="#dfe3e6"/><path d="M200 22L238 26L236 30L200 30Z" fill="#c9ced3"/>'
            f'<rect x="150" y="12" width="40" height="8" rx="2" fill="#3a3f46"/></g>')


# Lesson: the air museum at old Lowry on a Saturday. A flatbed backed up to the hangar door with a retired trainer jet on it,
# its wings off and strapped down alongside, and Colleen's clipboard on the fender. The clouds drift.
A["f12-lesson"] = svg("f12-lesson", f'''<rect width="{W}" height="{H}" fill="url(#f12-lesson-sky)"/>{clouds()}
<path d="M300 150V60Q450 20 640 60V150Z" fill="#9aa1a6"/><path d="M300 60Q450 20 640 60" stroke="#7d868f" stroke-width="4" fill="none"/>
<rect x="400" y="80" width="200" height="70" fill="#3a3f46"/><rect x="400" y="80" width="200" height="70" fill="#000" opacity=".2"/>{"".join(f'<path d="M{400+k*40} 80V150" stroke="#2b2f36" stroke-width="2"/>' for k in range(6))}
<rect y="150" width="{W}" height="70" fill="#9a9a92"/><path d="M0 150H640" stroke="#7d8488" stroke-width="2"/>
<rect x="40" y="148" width="330" height="12" fill="#3a3f46"/><rect x="20" y="108" width="60" height="52" rx="5" fill="#c0473b"/><path d="M28 114H64L74 132H28Z" fill="#2a4a5c"/>
{"".join(f'<circle cx="{cx}" cy="166" r="10" fill="#1e1a18"/><circle cx="{cx}" cy="166" r="4" fill="#6b6f75"/>' for cx in (50, 260, 286, 344))}
<rect x="130" y="130" width="16" height="18" fill="#8f6c46"/><rect x="270" y="128" width="16" height="20" fill="#8f6c46"/>{c12_jet(90, 104, .95)}
<path d="M100 146L330 142L330 148L100 150Z" fill="#c9ced3"/><path d="M110 140L300 136L300 142L110 144Z" fill="#b4bcc4"/>
<path d="M120 112L106 150M280 110L300 148" stroke="#e0a83c" stroke-width="3"/>
{clipboard(388, 150, 36, 46, rot=8, lines=5)}''', sky("f12-lesson", "#4f8cc6", "#a9cbe2", "#e9ebe0"))

# s1 A crate and a truck: the HEARTH room whiteboard with SHIP and the date in Wes's square capitals, underlined twice, and the
# launch site team's forty questions printed and taped beside it. The marker underline draws.
qs = "".join(f'<text x="420" y="{58+i*11}" {FONT} font-size="6.4" fill="#3a3f46">{i+1}.</text><rect x="432" y="{53+i*11}" width="{60+(i*23)%50}" height="3" rx="1" fill="#b9c0c6"/>' for i in range(9))
A["f12s1"] = svg("f12s1", office_wall() + whiteboard(60, 26, 330, 140, f'''<text x="225" y="92" text-anchor="middle" {HAND} font-size="46" fill="{NAVY}">SHIP</text>
<text x="225" y="124" text-anchor="middle" {HAND} font-size="15" fill="{NAVY}">FRI · WEEK 38</text>
<path class="draw" d="M140 134H310M146 142H304" stroke="{RED}" stroke-width="3" stroke-linecap="round"/>''')
                 + paper(410, 30, 140, 132, rot=2, lines=0, inner=f'<text x="420" y="44" {FONT} font-size="7" fill="{NAVY}">LAUNCH SITE · 40 QUESTIONS</text>{qs}<rect x="460" y="26" width="40" height="8" fill="#f3efd8" opacity=".85"/>')
                 + table(0, 184, 640, legs=False) + mug(570, 184) + binder(90, 160, 60, 24, "#5fa37a"))

# s2 Who flies it: inside HEARTH, a visitor from Halo's control center walking the aisle with a notebook, seen from behind,
# stopped at quarter four. The galley table and the aft hatch beyond. The ceiling lights breathe.
A["f12s2"] = svg("f12s2", aisle("f12s2") + figure(452, 196, 92, top="#4f6a52", legs="#2f3a46", hair="#2b2420")
                 + f'<rect x="466" y="132" width="14" height="18" rx="1.5" fill="#f3f1ec" transform="rotate(10 473 141)"/>'
                 + f'<path d="M548 46l14 10" stroke="#e0a83c" stroke-width="2" stroke-dasharray="3 3"/><circle cx="562" cy="40" r="7" fill="none" stroke="#e0a83c" stroke-width="2" stroke-dasharray="3 3"/>')

# s3 Six and a half fans: Tamarack's parts list spread on the HEARTH room table, one of the rack's spare fans and a controller
# card on it, a calculator showing 6.5, and a pencil. Seen from above.
A["f12s3"] = svg("f12s3", f'<rect width="{W}" height="{H}" fill="#b9a383"/>' + "".join(f'<path d="M0 {y}H640" stroke="#a8916f" stroke-width="1.5"/>' for y in range(14, 220, 22))
                 + paper(60, 20, 200, 180, rot=-3, lines=12, inner=f'<text x="72" y="38" {FONT} font-size="8" fill="{NAVY}">RACK SPARES · PARTS LIST</text><rect x="68" y="70" width="180" height="12" fill="#f4e66b" opacity=".7"/>')
                 + f'<g transform="translate(330 60)"><rect width="110" height="110" rx="8" fill="#5b636b"/><circle cx="55" cy="55" r="44" fill="#3a3f46"/>'
                 + "".join(f'<path d="M55 55L{55+40*math.cos(math.radians(a)):.1f} {55+40*math.sin(math.radians(a)):.1f}" stroke="#8a929a" stroke-width="9" stroke-linecap="round"/>' for a in range(0, 360, 60))
                 + f'<circle cx="55" cy="55" r="12" fill="#9aa4ad"/>' + "".join(f'<circle cx="{cx}" cy="{cy}" r="4" fill="#3a3f46"/>' for cx, cy in ((10, 10), (100, 10), (10, 100), (100, 100))) + '</g>'
                 + f'<g transform="rotate(10 520 80)"><rect x="470" y="30" width="110" height="70" rx="3" fill="#2f6a4a"/>' + "".join(f'<rect x="{482+(i%4)*24}" y="{40+(i//4)*20}" width="16" height="12" fill="#1e2126"/>' for i in range(8)) + f'<rect x="470" y="96" width="110" height="6" fill="#c9a04a"/></g>'
                 + f'<g transform="rotate(-6 540 170)"><rect x="508" y="130" width="62" height="84" rx="5" fill="#3a3f46"/><rect x="514" y="138" width="50" height="16" fill="#b7c7a2"/><text x="560" y="151" text-anchor="end" {MONO} font-size="12" fill="#2b3a2b">6.5</text>'
                 + "".join(f'<rect x="{516+(i%4)*12}" y="{160+(i//4)*12}" width="9" height="8" rx="1.5" fill="#6b737b"/>' for i in range(16)) + '</g>'
                 + f'<path d="M290 200L420 180" stroke="#e8c84a" stroke-width="7" stroke-linecap="round"/><path d="M416 181L426 179" stroke="#555" stroke-width="7"/>')

# s4 The second one: the hallway wall where Wes taped HEARTH's drawing tree in a long strip, boxes and branches, and at its
# start a new sticky note for the second module: three quarters. The hallway lights glow.
def c12_tree():
    out = ""
    for lvl, n in enumerate((1, 3, 7, 12)):
        y = 40 + lvl * 34
        for i in range(n):
            x = 320 - (n - 1) * 26 + i * 52
            out += f'<rect x="{x-20}" y="{y}" width="40" height="18" fill="#fbfaf6" stroke="#9aa4ad"/><rect x="{x-14}" y="{y+7}" width="28" height="3" fill="#b9c0c6"/>'
            if lvl:
                px = 320 - ((1, 3, 7, 12)[lvl-1] - 1) * 26 + min(i * (1, 3, 7, 12)[lvl-1] // n, (1, 3, 7, 12)[lvl-1] - 1) * 52
                out += f'<path d="M{x} {y}V{y-8}H{px}V{y-16}" stroke="#7d868f" stroke-width="1.2" fill="none"/>'
    return out
A["f12s4"] = svg("f12s4", office_wall("#e8e4da", 180, "#8a8e86") + f'<rect x="0" y="34" width="640" height="2" fill="#d0c9bb"/>'
                 + "".join(f'<ellipse class="glow" cx="{x}" cy="8" rx="30" ry="4" fill="#fff6dc"/>' for x in (110, 320, 530))
                 + f'<rect x="0" y="36" width="640" height="130" fill="#f6f5f0" opacity=".6"/>' + c12_tree()
                 + "".join(f'<rect x="{x}" y="34" width="22" height="7" fill="#f3efd8" opacity=".9"/>' for x in (40, 300, 590))
                 + sticky(14, 50, ("NEXT ONE:", "3 QUARTERS"), rot=-4, size=7.5, w=72, h=38, col="#a8d8a0"))

# s5 Three asks, one cell: the board room over the lobby. The screen shows three boxes (second module, sustaining option,
# cargo modules) with lines all running to the same three shared resources at the bottom. Seven chairs, a water pitcher.
board = model_blocks([(6, 6, 26, 12, "MODULE 2"), (37, 6, 26, 12, "SUSTAIN"), (68, 6, 26, 12, "CARGO x2"),
                      (6, 44, 26, 12, "TEST CELL"), (37, 44, 26, 12, "HIGH BAY"), (68, 44, 26, 12, "PEOPLE")],
                     [(a, b) for a in (0, 1, 2) for b in (3, 4, 5)], w=100, h=64)
A["f12s5"] = svg("f12s5", office_wall("#d6d0c4", 160, "#6f6458") + window_view("f12s5", 30, 24, 110, 90, snow=True, ground="#b8aa7a")
                 + f'<rect x="190" y="12" width="290" height="140" rx="4" fill="#23272d"/><g transform="translate(198 20) scale(2.74 1.94)">{board}</g>'
                 + f'<path d="M80 220L170 166H520L600 220Z" fill="#6e5440"/><path d="M170 166H520" stroke="#8d6d50" stroke-width="3"/>'
                 + "".join(chair(x, 172, "#4a3a32", .8) for x in (200, 250, 300, 350, 400, 450, 500))
                 + f'<path d="M326 206L330 186H346L350 206Z" fill="#cfe0ea" opacity=".9"/>' + paper(220, 190, 44, 22, rot=-4, lines=2) + paper(410, 190, 44, 22, rot=3, lines=2))

# s6 The last box: the disposal planner's laptop open on a chart of the South Pacific, the open ocean in blue with no land in the
# middle, a long thin reentry footprint drawn far from any coast, and her short list of three on a notepad.
pac = (f'<rect width="100" height="62" fill="#3d76a6"/><path d="M0 0H22Q16 14 8 18Q2 22 0 30Z" fill="#c9b98a"/><path d="M100 0V40Q92 30 88 18Q90 6 84 0Z" fill="#c9b98a"/>'
       f'<path d="M0 50Q8 48 12 62H0Z" fill="#c9b98a"/>' + "".join(f'<path d="M0 {y}H100" stroke="#5a8fbc" stroke-width=".5"/>' for y in (15, 31, 47))
       + "".join(f'<path d="M{x} 0V62" stroke="#5a8fbc" stroke-width=".5"/>' for x in (25, 50, 75))
       + f'<ellipse cx="52" cy="34" rx="22" ry="3.5" fill="#e0b25c" opacity=".55" transform="rotate(-18 52 34)"/><ellipse cx="52" cy="34" rx="22" ry="3.5" fill="none" stroke="#e0b25c" stroke-width=".8" transform="rotate(-18 52 34)"/>')
A["f12s6"] = svg("f12s6", office_wall("#dcd8cf") + table(0, 168, 640, legs=False) + laptop(300, 170, 1.55, pac)
                 + f'<g transform="rotate(-5 120 160)"><rect x="70" y="118" width="100" height="74" fill="#fbf6d8"/>'
                 + "".join(f'<text x="80" y="{136+i*16}" {HAND} font-size="9" fill="#3a3f46">{i+1}.</text><path d="M92 {133+i*16}h{50+(i*13)%20}" stroke="#7d868f" stroke-width="2"/>' for i in range(3)) + '</g>'
                 + mug(520, 172, "#2d6b7a"))

# s7 On a scale: HEARTH in flight configuration, white shielding on, hanging level from its lifting fixture under the crane, with
# the three load cells between fixture and hook and the readout box on a cable. Technicians in clean room garb at the edges.
A["f12s7"] = svg("f12s7", highbay("f12s7", floor_y=178) + f'<rect x="0" y="22" width="640" height="10" fill="#e0a83c"/><rect x="300" y="22" width="40" height="22" fill="#5b636b"/>'
                 + f'<path d="M320 44V60" stroke="#2b2f36" stroke-width="3"/><path d="M320 60L240 80M320 60L320 80M320 60L400 80" stroke="#2b2f36" stroke-width="2"/>'
                 + "".join(f'<rect x="{x-7}" y="78" width="14" height="12" rx="2" fill="#2f6aa3"/>' for x in (240, 320, 400))
                 + f'<rect x="200" y="88" width="240" height="8" fill="#e0a83c"/><path d="M220 96V106M420 96V106" stroke="#2b2f36" stroke-width="2"/>'
                 + module_side("f12s7m", 210, 104, L=220, D=60, aft=True, finish="blanket", cradle=False)
                 + f'<path d="M400 84Q470 100 500 130" stroke="#2b2f36" stroke-width="1.5" fill="none"/><rect x="494" y="126" width="46" height="30" rx="3" fill="#3a3f46"/><rect x="499" y="131" width="36" height="14" fill="#1c2a22"/>'
                 + f'<text x="533" y="142" text-anchor="end" {MONO} font-size="9" fill="#7fe0a0" class="blink">- - - -</text><text x="517" y="153" text-anchor="middle" {FONT} font-size="5" fill="#c9ccd1">kg</text>'
                 + figure(110, 200, 70, garb="bunny") + figure(580, 202, 70, garb="bunny"))

# s8 What's left on the floor: the end of acceptance, the high bay emptying. The steel stand-in rack with connectors on its back,
# the coiled cargo wire harness set, the forward hatch qualification article on its stand, the seal fixture, two pallets of foam.
A["f12s8"] = svg("f12s8", highbay("f12s8", floor_y=150, door=(430, 160))
                 + f'<rect x="40" y="96" width="70" height="100" fill="#6b737b"/><rect x="46" y="102" width="58" height="88" fill="#7d868f"/>' + "".join(f'<rect x="54" y="{110+k*16}" width="42" height="8" fill="#5b636b"/>' for k in range(5))
                 + f'<rect x="100" y="120" width="14" height="10" fill="#e0a83c"/><rect x="100" y="140" width="14" height="10" fill="#3f7fc8"/><rect x="36" y="196" width="78" height="8" fill="#3a3f46"/>'
                 + "".join(f'<ellipse cx="170" cy="{198-k*6}" rx="{32-k*2}" ry="8" fill="none" stroke="{("#c0473b","#e8e6e0","#3a3f46")[k%3]}" stroke-width="3"/>' for k in range(4))
                 + test_stand(280, 196, 110, 18) + module_end(280, 132, R=48, hatch=True, open_=False)
                 + f'<rect x="360" y="160" width="70" height="38" rx="3" fill="#9aa3ab"/><rect x="372" y="168" width="46" height="22" rx="8" fill="none" stroke="#1d2024" stroke-width="4"/>'
                 + "".join(f'<g transform="translate({470+i*80} 0)"><rect x="0" y="186" width="66" height="10" fill="{WOOD}"/><rect x="2" y="146" width="62" height="40" fill="#e6dcc0"/><path d="M2 160H64M2 172H64" stroke="#3a3f46" stroke-width="2"/></g>' for i in range(2)))

# s10 The binder: Wes's three inch Product Development Process binder on Nadia's desk, its crewed programs tab grown fat with
# added pages, and next to it a thin new folder for the second module. A coffee steams.
A["f12s10"] = svg("f12s10", office_wall("#e3dfd5") + window_view("f12s10", 460, 20, 150, 90, snow=True, ground="#b9ab7c") + table(0, 160, 640, legs=False)
                  + "".join(f'<rect x="{x}" y="{y}" width="{w}" height="22" rx="2" fill="{c}"/>' for x, y, w, c in ((170, 78, 14, "#e0b25c"), (196, 80, 14, "#5fa37a"), (222, 78, 14, "#3f7fc8"), (300, 82, 14, "#8a5bb5")))
                  + f'<rect x="246" y="70" width="44" height="30" rx="2" fill="#c0473b"/><text x="268" y="84" text-anchor="middle" {FONT} font-size="7" fill="#fff">CREWED</text>'
                  + f'<path d="M150 96H360V106H150Z" fill="#fbfaf6"/>' + "".join(f'<path d="M150 {98+k*2}H360" stroke="#d9d4c8" stroke-width=".8"/>' for k in range(4))
                  + f'<path d="M244 96Q268 88 292 96V106H244Z" fill="#fbfaf6"/>'
                  + f'<rect x="146" y="104" width="218" height="58" rx="5" fill="#2d4f7a"/><rect x="146" y="104" width="218" height="8" fill="#24406a"/>'
                  + f'<rect x="170" y="122" width="170" height="24" fill="{CRM}"/><text x="255" y="138" text-anchor="middle" {FONT} font-size="9" fill="{NAVY}">PRODUCT DEVELOPMENT PROCESS</text>'
                  + f'<rect x="400" y="150" width="90" height="12" fill="#e8c27a"/><rect x="400" y="146" width="40" height="6" fill="#e8c27a"/>'
                  + mug(540, 162, TEAL))

# s11 Remove before flight: quarter four in its last week. The station smoke detector now over the pillow, the snapshot still
# taped beside it, the bunk made, and a red REMOVE BEFORE FLIGHT streamer clipped to the handrail. The streamer sways.
A["f12s11"] = svg("f12s11", c11_quarter("f12s11", photo=True, detector=True, streamer=True))

# s12 Thirty nine lessons: the big room's whiteboard full of short lines in several hands, the first one readable at the top,
# a count of 39 circled in the corner, marker caps on the tray. The first line draws.
lines = "".join(f'<path d="M{110+(i%2)*230} {78+(i//2)*13}h{120+(i*29)%80}" stroke="{(NAVY, "#3a6a3a", RED, "#5a3a7a")[i%4]}" stroke-width="2.4" stroke-linecap="round"/>' for i in range(16))
A["f12s12"] = svg("f12s12", office_wall("#dcd8cf") + whiteboard(70, 18, 500, 160, f'''<text x="96" y="52" {HAND} font-size="13" fill="{NAVY}">1. Put verification points where the crew will be</text>
<path class="draw" d="M96 58H470" stroke="{NAVY}" stroke-width="1.5"/>{lines}<circle cx="534" cy="44" r="18" fill="none" stroke="{RED}" stroke-width="2.5"/><text x="534" y="50" text-anchor="middle" {HAND} font-size="16" fill="{RED}">39</text>''')
                  + table(0, 194, 640, legs=False) + paper_cup(36, 194, .8) + paper_cup(606, 194, .8))

# End, ship night: Friday of week thirty eight at ten. The big high bay doors rolled open on a cold clear night, HEARTH in its
# container on the low trailer with the dry nitrogen line and the recorders blinking, the old crate by the door, people standing
# around in jackets, small and seen from behind. Stars twinkle and the recorder lights blink.
crowd = "".join(figure(x, 206, h, top=t, legs="#2a2f38", hair=hc) for x, h, t, hc in ((60, 58, "#5a4a6a", "#2b2420"), (88, 54, "#3f5a72", "#6b4a2a"), (112, 36, "#c0473b", "#3a2c24"),
                                                                                        (520, 60, "#4f6a52", "#1e1a18"), (548, 56, "#6a5a3a", "#3a2c24"), (576, 40, "#3f7fc8", "#6b4a2a"), (604, 58, "#5a6f86", "#2b2420")))
A["f12-end"] = svg("f12-end", f'<rect width="{W}" height="{H}" fill="#3a3f47"/>' + "".join(f'<path d="M{x} 0V150" stroke="#444a53" stroke-width="2"/>' for x in range(0, 640, 28))
                   + f'<rect x="150" y="16" width="340" height="140" fill="url(#f12-end-sky)"/>'
                   + "".join(f'<circle class="twinkle" cx="{160+(i*67)%320}" cy="{24+(i*29)%60}" r="1.1" fill="#e8ecf4"/>' for i in range(14))
                   + f'<g transform="translate(150 70) scale(.53 .4)">{mountains(far="#20283c", near="#1a2030", snow="#5a6680")}</g><rect x="150" y="128" width="340" height="28" fill="#2a2e36"/>'
                   + "".join(f'<ellipse class="glow" cx="{x}" cy="132" rx="8" ry="2.5" fill="#f2c27a"/>' for x in (180, 460))
                   + f'<rect x="140" y="8" width="360" height="12" fill="#5b636b"/>' + "".join(f'<path d="M150 {10+k*2}H490" stroke="#6b747c" stroke-width="1"/>' for k in range(4))
                   + f'<path d="M140 8V156M500 8V156" stroke="#5b636b" stroke-width="10"/><rect y="156" width="{W}" height="64" fill="#6f777c"/><path d="M0 156H640" stroke="#5a6266" stroke-width="2"/>'
                   + c12_container(190, 70, .8)
                   + f'<rect x="20" y="168" width="70" height="34" fill="#a58a62"/><path d="M20 176H90M20 194H90" stroke="#8a7050" stroke-width="2"/>'
                   + crowd, vgrad("f12-end-sky", (0, "#0b1222"), (1, "#25304a")))

if __name__ == "__main__":
    out = os.path.join(ROOT, "courses", "asep", "art", "scenes")
    os.makedirs(out, exist_ok=True)
    only = sys.argv[1:]  # optional chapter filters, e.g. f3 writes only f3-lesson, f3s<n> and f3-end
    keys = [k for k in A if not only or any(k.startswith(c + "s") or k.startswith(c + "-") for c in only)]
    for k in keys:
        open(os.path.join(out, f"{k}.svg"), "w").write(A[k])
    print(len(keys), "asep scene pictures ->", out)
