"""Draw small scene pictures for Danny's Logbook (course id `pilot`) -> courses/pilot/art/scenes/<key>.svg.

Same flat, code drawn look as the chapter banners (tools/chapter_art_pilot.py): it borrows the palette and Biscuit
(the club's 1978 Cessna 172N, maroon stripe) from there without running its banner writer. Each picture is a wide,
short strip (viewBox 640x220) that sits above a page heading. Everyday setting only: the Colorado Front Range in each chapter's
season (its weeks field), daylight, objects and places, no faces. Animation is gentle and lives inside a prefers-reduced-motion guard.

Chapter 1 keys: f1-lesson, f1s2, f1s4 to f1s12, f1-end. Skipped: f1s1 (a fire station day room at night, and its
whiteboard repeats the lesson picture) and f1s3 (the page already shows Russ's chat message as a prop).
Chapters 2 to 12: each chapter's block below opens with its keys and the pages skipped, with the reason.
Run from anywhere: python3 tools/scene_art_pilot.py
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_src = open(os.path.join(ROOT, "tools", "chapter_art_pilot.py")).read()
ns = {"__file__": os.path.join(ROOT, "tools", "chapter_art_pilot.py")}
exec(_src.split("\nA = {}\n")[0], ns)  # palette and biscuit(); the banners are not rewritten
DK, MID, TEAL, LT, AMB, CRM, RED, GRN, MAR = (ns[k] for k in ("DK", "MID", "TEAL", "LT", "AMB", "CRM", "RED", "GRN", "MAR"))
biscuit = ns["biscuit"]
W, H = 640, 220
NAVY = "#23395b"
FONT = 'font-family="Arial, Helvetica, sans-serif" font-weight="700"'

STYLE = ('<style>@media (prefers-reduced-motion:no-preference){\n'
 '.steam{animation:steam 3s ease-in-out infinite}@keyframes steam{0%{opacity:0;transform:translateY(6px)}50%{opacity:.8}100%{opacity:0;transform:translateY(-10px)}}\n'
 '.glow{animation:glow 3s ease-in-out infinite}@keyframes glow{50%{opacity:.55}}\n'
 '.draw{stroke-dasharray:200;animation:draw 6s ease-out infinite}@keyframes draw{0%{stroke-dashoffset:200}45%,100%{stroke-dashoffset:0}}\n'
 '.sock{animation:sock 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:0 50%}@keyframes sock{50%{transform:rotate(6deg) scaleX(.94)}}\n'
 '.drift{animation:drift 18s ease-in-out infinite alternate}@keyframes drift{to{transform:translateX(30px)}}\n'
 '.drift2{animation:drift 13s ease-in-out infinite alternate-reverse}\n'
 '.rock{animation:rock 7s ease-in-out infinite;transform-box:view-box;transform-origin:var(--o)}@keyframes rock{50%{transform:rotate(-3deg)}}\n'
 '.jig{animation:jig 2.6s ease-in-out infinite;transform-box:view-box;transform-origin:var(--o)}@keyframes jig{0%,40%,100%{transform:rotate(0)}55%{transform:rotate(4deg)}70%{transform:rotate(1deg)}}\n'
 '.creep{animation:creep 9s ease-in-out infinite alternate;transform-box:view-box;transform-origin:var(--o)}@keyframes creep{to{transform:rotate(14deg)}}\n'
 '.shine{animation:shine 5s ease-in-out infinite}@keyframes shine{50%{opacity:.35}}\n'
 '}</style>')


def svg(key, inner, defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img">' + STYLE
            + (f'<defs>{defs}</defs>' if defs else '') + inner + '</svg>')


def vgrad(id, *stops):
    s = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'<linearGradient id="{id}" x1="0" y1="0" x2="0" y2="1">{s}</linearGradient>'


def sky(key, top="#5f8fb8", mid="#9fc0d6", low="#dfe6e2"):
    return vgrad(f"{key}-sky", (0, top), (.7, mid), (1, low))


# The Front Range in April: snow still on the peaks, darker foothills in front.
PEAKS = [(110, 78), (232, 66), (318, 72), (480, 76), (560, 70)]
def mountains(dy=0, far="#7c87a5", near="#5d6c80", snow="#eef1f5"):
    caps = "".join(f'<path d="M{x} {y}L{x+16} {y+11}L{x+7} {y+8}L{x+1} {y+13}L{x-6} {y+8}L{x-14} {y+10}Z"/>' for x, y in PEAKS)
    return (f'<g transform="translate(0 {dy})"><path d="M0 110L40 92L72 100L110 78L150 96L190 84L232 66L270 88L318 72L360 92L400 80L440 98L480 76L520 90L560 70L600 88L640 80V150H0Z" fill="{far}"/>'
            f'<g fill="{snow}" opacity=".9">{caps}</g>'
            f'<path d="M0 124L60 112L120 122L180 108L240 120L300 110L360 122L420 112L480 124L540 114L600 122L640 116V160H0Z" fill="{near}"/></g>')


def clouds(cls="drift", op=".9", pts=((90, 40, 1), (420, 28, .8))):
    out = ""
    for x, y, s in pts:
        out += (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 14q8-14 26-8q10-12 28-2q18-2 20 12q-36 6-74-2z" fill="#f6f8f9"/></g>')
    return f'<g class="{cls}" opacity="{op}">{out}</g>'


def windsock(x, y, h=70, s=1.0):
    return (f'<path d="M{x} {y}V{y+h}" stroke="#9aa4ad" stroke-width="{3*s}"/><circle cx="{x}" cy="{y}" r="{2.5*s}" fill="#9aa4ad"/>'
            f'<g class="sock"><path d="M{x} {y+3*s}L{x+40*s} {y+8*s}L{x+39*s} {y+16*s}L{x} {y+20*s}Z" fill="#e8743b"/>'
            f'<path d="M{x+13*s} {y+5*s}V{y+18*s}M{x+26*s} {y+7*s}V{y+17*s}" stroke="{CRM}" stroke-width="{4.5*s}"/></g>')


def steam(x, y, n=2, gap=10, col=CRM):
    d = "".join(f'M{x+i*gap} {y}q5-8 0-16' for i in range(n))
    return f'<path class="steam" d="{d}" stroke="{col}" stroke-width="2.5" fill="none" opacity=".6"/>'


def paper_cup(x, y, s=1.0):
    """Paper coffee cup with a lid and a sleeve, bottom center at (x, y)."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-11 0L-14 -34H14L11 0Z" fill="#f3f1ec"/>'
            f'<path d="M-13 -24H13L12 -12H-12Z" fill="#9a6a44"/><rect x="-16" y="-40" width="32" height="7" rx="3" fill="#e2ddd2"/>'
            f'<rect x="-12" y="-44" width="24" height="5" rx="2" fill="#e2ddd2"/></g>')


def gauge(cx, cy, r, kind):
    """Small analog gauge. kind: asi, ai, alt, tc, hi, vsi."""
    g = f'<circle cx="{cx}" cy="{cy}" r="{r+3}" fill="#15181c"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="#20252b"/>'
    if kind == "ai":
        g += (f'<clipPath id="ai{cx}{cy}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath><g clip-path="url(#ai{cx}{cy})">'
              f'<rect x="{cx-r}" y="{cy-r}" width="{2*r}" height="{r+2}" fill="#3f7fb8"/><rect x="{cx-r}" y="{cy+2}" width="{2*r}" height="{r}" fill="#8a5a34"/>'
              f'<path d="M{cx-r} {cy+2}H{cx+r}" stroke="#f3f1ec" stroke-width="1.2"/></g>'
              f'<path d="M{cx-r*.55} {cy}H{cx-r*.18}L{cx} {cy+r*.18}L{cx+r*.18} {cy}H{cx+r*.55}" stroke="#f08a24" stroke-width="{max(1.6, r/9)}" fill="none"/>')
        return g
    ticks = "".join(f'<path d="M{cx} {cy-r+1}v{r*.18}" transform="rotate({a} {cx} {cy})"/>' for a in range(0, 360, 36))
    g += f'<g stroke="#e8e6e0" stroke-width="1">{ticks}</g>'
    if kind == "asi":
        g += f'<path d="M{cx} {cy}m-{r*.82} 0a{r*.82} {r*.82} 0 0 1 {r*.6} -{r*.56}" stroke="{GRN}" stroke-width="{max(1.5, r/10)}" fill="none"/>'
        ang = -60
    elif kind == "tc":
        g += f'<path d="M{cx-r*.6} {cy}H{cx+r*.6}" stroke="#e8e6e0" stroke-width="{max(1.5, r/10)}"/><rect x="{cx-r*.35}" y="{cy+r*.4}" width="{r*.7}" height="{r*.2}" rx="{r*.1}" fill="#3a3f46"/><circle cx="{cx}" cy="{cy+r*.5}" r="{r*.1}" fill="#111"/>'
        return g
    elif kind == "hi":
        g += f'<path d="M{cx} {cy-r*.6}l{r*.12} {r*.3}h-{r*.24}z" fill="#f08a24"/>'
        ang = 25
    elif kind == "vsi":
        ang = -90
    else:  # alt
        g += f'<path d="M{cx} {cy}l0 -{r*.5}" stroke="#e8e6e0" stroke-width="{max(1.6, r/9)}" stroke-linecap="round" transform="rotate(-140 {cx} {cy})"/>'
        ang = 10
    g += f'<path d="M{cx} {cy}l0 -{r*.8}" stroke="#e8e6e0" stroke-width="{max(1, r/16)}" stroke-linecap="round" transform="rotate({ang} {cx} {cy})"/><circle cx="{cx}" cy="{cy}" r="{max(1.2, r/12)}" fill="#e8e6e0"/>'
    return g


def six_pack(x0, y0, r=19, gap=46):
    kinds = [["asi", "ai", "alt"], ["tc", "hi", "vsi"]]
    return "".join(gauge(x0 + c * gap, y0 + row * gap, r, kinds[row][c]) for row in range(2) for c in range(3))


def plains(y0, key, tilt=0):
    """Eastern plains from the air: brown and tan squares, a few green center pivots."""
    cols = ["#b9a77f", "#a8956c", "#c4b48d", "#9c8a62", "#b3a173"]
    rows = ""
    yy, hgt, i = y0, 6, 0
    while yy < 240:
        n = 0
        x = -200
        w = 40 + (yy - y0) * 1.6
        while x < 840:
            rows += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{cols[(i + n * 3) % 5]}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 2
    piv = "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.28:.1f}" fill="#7f9060"/>' for x, y, rx in ((120, y0 + 14, 14), (430, y0 + 10, 9), (560, y0 + 30, 22), (260, y0 + 48, 30)))
    return rows + piv


A = {}

# Lesson: Abby's briefing room. A whiteboard with a line from YOU to PRIVATE PILOT, a folding table, an old coffee maker,
# the ramp and the mountains through the window. The marker line draws itself; the coffee steams.
A["f1-lesson"] = svg("f1-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="186" width="{W}" height="34" fill="#7a6a58"/><rect y="182" width="{W}" height="5" fill="#bfb29c"/>
<rect x="478" y="22" width="140" height="112" fill="#bfb29c"/><g clip-path="url(#f1l-w)"><rect x="484" y="28" width="128" height="100" fill="url(#f1-lesson-sky)"/>
<g transform="translate(330 0) scale(.5) translate(0 70)">{mountains()}</g><rect x="484" y="104" width="128" height="24" fill="#6b6f72"/>
<g transform="translate(520 80) scale(.32)">{biscuit()}</g></g><path d="M548 28V128M484 78H612" stroke="#bfb29c" stroke-width="5"/>
<rect x="114" y="16" width="334" height="134" rx="4" fill="#9aa4ad"/><rect x="119" y="21" width="324" height="124" fill="{CRM}"/><rect x="128" y="150" width="306" height="6" rx="2" fill="#8a8f96"/>
<rect x="150" y="146" width="22" height="5" rx="2" fill="{NAVY}"/><rect x="178" y="146" width="22" height="5" rx="2" fill="{RED}"/>
<g fill="none" stroke="{NAVY}" stroke-width="2.6"><rect x="140" y="58" width="64" height="34" rx="5"/><rect x="314" y="52" width="114" height="46" rx="6"/></g>
<g {FONT} fill="{NAVY}" text-anchor="middle"><text x="172" y="80" font-size="15">YOU</text><text x="371" y="80" font-size="12.5">PRIVATE PILOT</text></g>
<path class="draw" d="M204 75H314" stroke="{TEAL}" stroke-width="3" stroke-linecap="round"/>
<path d="M226 70v10M250 70v10M274 70v10M298 70v10" stroke="{TEAL}" stroke-width="2"/>
<g stroke="#9aa4ad" stroke-width="3" stroke-linecap="round"><path d="M150 112h70M150 124h50M246 108h60M246 120h44M332 112h70M332 124h40"/></g>
<path d="M30 164h330l-6 8H36z" fill="#e6e1d6"/><g stroke="#8a8f96" stroke-width="4"><path d="M60 172L110 208M110 172L60 208M290 172L340 208M340 172L290 208"/></g>
<rect x="56" y="110" width="50" height="10" rx="3" fill="#2b2b2b"/><rect x="88" y="120" width="18" height="44" fill="#2b2b2b"/><rect x="54" y="158" width="54" height="7" rx="2" fill="#2b2b2b"/>
<path d="M60 128h28v30q0 6-6 6H66q-6 0-6-6z" fill="#cfe0e8" opacity=".55"/><path d="M60 142h28v16q0 6-6 6H66q-6 0-6-6z" fill="#5a3a24"/><circle class="glow" cx="97" cy="150" r="2.4" fill="#e04a3b"/>
{steam(68, 108, 2, 12, "#9aa4ad")}
<path d="M200 150h22v14h-22z" fill="{TEAL}"/><path d="M222 154q8 0 8 5t-8 5" fill="none" stroke="{TEAL}" stroke-width="3"/>
''',
 sky("f1-lesson") + '<clipPath id="f1l-w"><rect x="484" y="28" width="128" height="100"/></clipPath>')

# s2 Which medical: a kitchen table on a weekday afternoon, the laptop on a medical application with three choices
# and none picked yet, the phone face up after Abby's call, the mountains out the window.
A["f1s2"] = svg("f1s2", f'''<rect width="{W}" height="{H}" fill="#e4d9c4"/>
<rect x="24" y="16" width="200" height="120" fill="#c7b9a0"/><g clip-path="url(#f1s2-w)"><rect x="30" y="22" width="188" height="108" fill="url(#f1s2-sky)"/>
<g transform="translate(-30 -2) scale(.6) translate(0 70)">{mountains()}</g>
<g fill="#8b7d6a"><path d="M30 112h40v-12l14-8 14 8v12h30v-10l12-7 12 7v10h66v18H30z"/></g>{clouds(pts=((60, 34, .5), (150, 30, .4)))}</g>
<path d="M124 22V130M30 76H218" stroke="#c7b9a0" stroke-width="6"/>
<rect y="150" width="{W}" height="70" fill="#a77d55"/><path d="M0 150H640" stroke="#8a6444" stroke-width="3"/><g stroke="#946a46" stroke-width="1.5" opacity=".7"><path d="M0 172H640M0 196H640"/></g>
<rect x="268" y="22" width="232" height="140" rx="8" fill="#2b2f36"/><rect x="278" y="32" width="212" height="118" fill="#f3f5f7"/>
<rect x="278" y="32" width="212" height="16" fill="#2d4f7a"/><circle cx="288" cy="40" r="3" fill="#cfe0e8"/>
<g stroke="#c4ccd3" stroke-width="5" stroke-linecap="round"><path d="M292 60h120"/></g>
<g fill="none" stroke="#5a6470" stroke-width="2">{"".join(f'<circle cx="300" cy="{78+i*20}" r="6"/>' for i in range(3))}</g>
<g stroke="#9aa4ad" stroke-width="5" stroke-linecap="round">{"".join(f'<path d="M314 {78+i*20}h{110-i*14}"/>' for i in range(3))}</g>
<rect x="430" y="132" width="48" height="12" rx="3" fill="#2d4f7a"/>
<path d="M248 162h272l18 18H230z" fill="#8a8f96"/><path d="M230 180h308v5H230z" fill="#6b6f75"/><rect x="350" y="170" width="64" height="7" rx="2" fill="#7a7f86"/>
<g transform="rotate(-14 580 176)"><rect x="560" y="146" width="40" height="70" rx="7" fill="#1e2228"/><rect x="564" y="154" width="32" height="54" rx="3" fill="#3a4a54"/><circle cx="580" cy="196" r="6" fill="{GRN}" class="glow"/></g>
<path d="M120 168h34v22q0 8-8 8h-18q-8 0-8-8z" fill="{CRM}"/><path d="M154 174q10 0 10 7t-10 7" fill="none" stroke="{CRM}" stroke-width="3.5"/>{steam(128, 160, 2, 12, "#ffffff")}''',
 sky("f1s2") + '<clipPath id="f1s2-w"><rect x="30" y="22" width="188" height="108"/></clipPath>')

# s4 Anything I should know: the club office on a clear, cold Saturday morning. Abby's clipboard with the pencil on it,
# her coffee, a sectional chart pinned to the wall, and through the window the row of Cessnas and the snowy Front Range.
A["f1s4"] = svg("f1s4", f'''<rect width="{W}" height="{H}" fill="#c9cfd2"/>
<rect x="166" y="14" width="330" height="140" fill="#9aa4ad"/><g clip-path="url(#f1s4-w)"><rect x="172" y="20" width="318" height="128" fill="url(#f1s4-sky)"/>
<g transform="translate(-10 4)">{mountains(-12, "#8590ad", "#66758a")}</g><rect x="172" y="108" width="318" height="40" fill="#74787b"/>
<g transform="translate(190 82) scale(.34)" opacity=".85">{biscuit()}</g><g transform="translate(268 82) scale(.34)" opacity=".85">{biscuit()}</g><g transform="translate(346 82) scale(.34)">{biscuit()}</g>
{windsock(456, 70, 52, .7)}</g><path d="M330 20V148M172 84H490" stroke="#9aa4ad" stroke-width="5"/>
<rect x="24" y="24" width="112" height="96" fill="#dfe6c8"/><g opacity=".8"><path d="M24 70q30-10 56 4t56-6V120H24z" fill="#cfd7a6"/><circle cx="74" cy="62" r="22" fill="none" stroke="#3f6fb0" stroke-width="2"/>
<circle cx="74" cy="62" r="12" fill="none" stroke="#3f6fb0" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M40 40l80 60" stroke="#8a5aa0" stroke-width="1.5"/><path d="M98 34q8 10 0 24" stroke="#3f6fb0" stroke-width="3" fill="none"/></g>
<g fill="{RED}"><circle cx="30" cy="28" r="3"/><circle cx="130" cy="28" r="3"/></g>
<circle cx="568" cy="56" r="26" fill="{CRM}" stroke="#5a6470" stroke-width="3"/><path d="M568 56V38M568 56l14 4" stroke="{DK}" stroke-width="3" stroke-linecap="round"/>
<rect y="158" width="{W}" height="62" fill="#6b5a4a"/><rect y="154" width="{W}" height="8" fill="#85705c"/>
<g transform="rotate(-6 250 188)"><rect x="196" y="166" width="104" height="70" rx="4" fill="#b08a5a"/><rect x="204" y="176" width="88" height="60" fill="#f6f4ee"/>
<rect x="232" y="162" width="32" height="12" rx="3" fill="#b9bec4"/><g stroke="#9aa4ad" stroke-width="3" stroke-linecap="round"><path d="M212 188h70M212 198h58M212 208h66M212 218h44"/></g>
<path d="M216 184l70 10" stroke="#e0b25c" stroke-width="5" stroke-linecap="round"/><path d="M286 194l7 1" stroke="#2b2b2b" stroke-width="3"/></g>
<path d="M372 168h32v30q0 7-7 7h-18q-7 0-7-7z" fill="{TEAL}"/><path d="M404 174q10 0 10 8t-10 8" fill="none" stroke="{TEAL}" stroke-width="3.5"/>{steam(380, 160, 2, 12, "#ffffff")}''',
 sky("f1s4", "#5a8fc4", "#a9c8de", "#e2eaee") + '<clipPath id="f1s4-w"><rect x="172" y="20" width="318" height="128"/></clipPath>')

# s5 The walkaround: Biscuit tied down in the row on the Centennial ramp, chocks in, the Front Range behind, and the club's
# laminated preflight checklist, soft at the corners. The windsock moves and the clouds drift.
row = "".join(f'<g transform="translate({x} 92) scale(.36)" opacity=".8">{biscuit()}</g>' for x in (-14, 60, 134))
A["f1s5"] = svg("f1s5", f'''<rect width="{W}" height="{H}" fill="url(#f1s5-sky)"/>{clouds()}
{mountains(4)}<rect y="134" width="{W}" height="86" fill="url(#f1s5-ramp)"/><g fill="#5a6470"><rect x="0" y="122" width="120" height="16"/><rect x="126" y="118" width="90" height="20"/></g>
{row}<path d="M0 170H640" stroke="#e0b25c" stroke-width="2" opacity=".5"/>
<g transform="translate(262 -28) scale(1.18)">{biscuit()}</g>
<path d="M402 150L408 206M330 140L316 205" stroke="#d9d2bf" stroke-width="1.6"/><circle cx="408" cy="207" r="3" fill="none" stroke="#9aa4ad" stroke-width="1.5"/><circle cx="316" cy="206" r="3" fill="none" stroke="#9aa4ad" stroke-width="1.5"/>
<g fill="#e0b25c"><path d="M304 125l6-8h8l6 8z" transform="translate(-5 69)"/><path d="M370 125l6-8h8l6 8z" transform="translate(-1 70)"/></g>
{windsock(596, 96, 64, .9)}
<g transform="rotate(-8 92 176)"><rect x="34" y="130" width="116" height="96" rx="9" fill="#f6f4ee"/><rect x="34" y="130" width="116" height="96" rx="9" fill="none" stroke="#c9ccd1" stroke-width="2"/>
<text x="92" y="150" text-anchor="middle" {FONT} font-size="11" fill="{NAVY}">PREFLIGHT</text><path d="M46 156h92" stroke="{MAR}" stroke-width="2"/>
<g fill="none" stroke="#9aa4ad" stroke-width="1.5">{"".join(f'<rect x="46" y="{162+i*13}" width="7" height="7"/>' for i in range(5))}</g>
<g stroke="#9aa4ad" stroke-width="3" stroke-linecap="round">{"".join(f'<path d="M60 {166+i*13}h{70-(i*9)%30}"/>' for i in range(5))}</g>
<path class="shine" d="M40 136l40 0-34 40z" fill="#ffffff" opacity=".6"/></g>''',
 sky("f1s5") + vgrad("f1s5-ramp", (0, "#7b7f80"), (1, "#4f5457")))

# s6 The bead in the cup: under Biscuit's left wing, the clear fuel tester held up to the light. Pale blue 100LL, and on the
# bottom one clear bead of water that won't mix. The light behind it breathes.
A["f1s6"] = svg("f1s6", f'''<rect width="{W}" height="{H}" fill="url(#f1s6-sky)"/>{mountains(30)}<rect y="160" width="{W}" height="60" fill="url(#f1s6-ramp)"/>
<path d="M0 0H640V30Q470 52 300 50Q140 48 0 40Z" fill="#e8e6e0"/><path d="M0 34Q150 44 300 44Q470 46 640 26V30Q470 52 300 50Q140 48 0 40Z" fill="#c9ccd1"/>
<path d="M520 44L600 220" stroke="#c9ccd1" stroke-width="10"/>
<rect x="306" y="48" width="12" height="8" rx="2" fill="#8a8f96"/>
<circle class="glow" cx="330" cy="120" r="80" fill="url(#f1s6-light)"/>
<g transform="rotate(-5 330 130)"><rect x="328" y="40" width="4" height="34" rx="2" fill="#9aa4ad"/><rect x="316" y="70" width="28" height="10" rx="3" fill="#d9dde3"/>
<rect x="298" y="78" width="64" height="122" rx="10" fill="#eaf3f8" opacity=".55" stroke="#b7c8d4" stroke-width="2.5"/>
<path d="M302 116Q330 112 358 116V188Q358 196 350 196H310Q302 196 302 188Z" fill="#7fb6e2" opacity=".85"/>
<ellipse cx="330" cy="116" rx="28" ry="4" fill="#a8d0ee"/>
<ellipse cx="332" cy="188" rx="10" ry="7.5" fill="#f2f8fc" stroke="#4a86b8" stroke-width="1.6"/><ellipse cx="329" cy="185.5" rx="3" ry="2" fill="#ffffff"/>
<path d="M306 86V188" stroke="#ffffff" stroke-width="5" opacity=".5" stroke-linecap="round"/></g>''',
 sky("f1s6") + vgrad("f1s6-ramp", (0, "#7b7f80"), (1, "#55595c"))
 + '<radialGradient id="f1s6-light"><stop offset="0" stop-color="#fff6d8" stop-opacity=".8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>')

# s7 The sticky selector: Danny's side of the panel. Six round gauges, the radio stack, the bolted-in GPS, silver tape over
# the crack in the glare shield, a small HI DAD sticker by the mag switch, and on the floor between the seats the red fuel
# selector stuck a few degrees short of BOTH. The handle gives a small stuck nudge.
A["f1s7"] = svg("f1s7", f'''<rect width="{W}" height="36" fill="url(#f1s7-sky)"/><g transform="translate(0 -84)">{mountains()}</g>
<path d="M0 30H640V48H0Z" fill="#26292e"/><path d="M180 34l30 6 22-3 26 7" stroke="#55595e" stroke-width="1.5" fill="none"/><rect x="196" y="32" width="54" height="10" rx="1" fill="#c9ccd1" transform="rotate(4 223 37)"/>
<rect y="48" width="{W}" height="104" fill="#3a3f46"/>
{six_pack(92, 74, 18, 44)}
<rect x="262" y="58" width="98" height="78" rx="3" fill="#1e2228"/>{"".join(f'<rect x="268" y="{64+i*25}" width="86" height="19" rx="2" fill="#2b3036"/><rect x="276" y="{70+i*25}" width="30" height="7" fill="#58c070" opacity=".75"/><circle cx="340" cy="{73+i*25}" r="5" fill="#4a4f56"/>' for i in range(3))}
<rect x="376" y="60" width="90" height="56" rx="4" fill="#1e2228"/><rect x="382" y="66" width="62" height="44" fill="#3d5a4a"/><path d="M388 100l14-12 12 6 14-16" stroke="#e0b25c" stroke-width="2" fill="none"/><circle cx="455" cy="76" r="3.5" fill="#4a4f56"/><circle cx="455" cy="100" r="3.5" fill="#4a4f56"/>
<circle cx="66" cy="138" r="8" fill="#1e2228"/><rect x="64" y="132" width="4" height="10" fill="#c9ccd1"/>
<g transform="rotate(-4 98 138)"><rect x="80" y="131" width="38" height="15" rx="2" fill="#f4e48a"/><text x="99" y="142" text-anchor="middle" font-family="'Comic Sans MS', 'Chalkboard', Arial" font-size="9" fill="#c0473b">HI DAD</text></g>
<rect y="152" width="{W}" height="68" fill="#2a2d31"/>
<path d="M0 220V170Q60 156 160 162L190 220Z" fill="#5a4a3c"/><path d="M640 220V170Q580 156 480 162L450 220Z" fill="#5a4a3c"/>
<circle cx="320" cy="194" r="44" fill="#e8e2d2"/><circle cx="320" cy="194" r="44" fill="none" stroke="#9aa4ad" stroke-width="2"/>
<g {FONT} font-size="8" fill="{DK}" text-anchor="middle"><text x="320" y="164">BOTH</text><text x="290" y="200">LEFT</text><text x="350" y="200">RIGHT</text></g>
<g class="jig" style="--o:320px 194px"><g transform="rotate(-14 320 194)"><path d="M320 168Q327 194 322 216H318Q313 194 320 168Z" fill="{RED}"/><circle cx="320" cy="194" r="7" fill="#8f2c24"/></g></g>''',
 sky("f1s7"))

# s8 Explain it back: the yoke in front of the left seat, the eastern plains in brown squares and green center pivots out the
# windshield, Abby's chart on the glare shield. The horizon tilts gently as the airplane rolls left.
A["f1s8"] = svg("f1s8", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f1s8-w)"><g class="rock" style="--o:320px 90px"><g transform="rotate(5 320 90)"><rect x="-200" y="-200" width="1040" height="290" fill="url(#f1s8-sky)"/>
<g transform="translate(0 -4)">{clouds(pts=((140, 40, .8), (470, 30, .7)))}</g>
<g transform="translate(0 0)">{plains(86, "f1s8")}</g></g></g></g>
<path d="M0 0H640V14Q320 6 0 14Z" fill="#3a3f46"/><path d="M0 0V130L24 14Z M640 0V130L616 14Z" fill="#3a3f46"/>
<rect x="306" y="8" width="28" height="18" rx="4" fill="#1e2228"/><rect x="311" y="12" width="18" height="10" rx="2" fill="#d8cdb8"/>
<path d="M0 118Q320 104 640 118V140H0Z" fill="#26292e"/>
<g transform="rotate(-4 470 112)"><rect x="418" y="98" width="110" height="22" fill="#dfe6c8"/><path d="M418 110q30-6 56 2t54-4V120H418z" fill="#cfd7a6"/><circle cx="470" cy="108" r="10" fill="none" stroke="#3f6fb0" stroke-width="2"/><path d="M432 100v20M472 98v22" stroke="#b9bfa0" stroke-width="1"/></g>
<rect y="136" width="{W}" height="84" fill="#3a3f46"/>{six_pack(46, 160, 15, 38)}<rect x="440" y="146" width="150" height="62" rx="4" fill="#1e2228"/>{"".join(f'<rect x="448" y="{152+i*18}" width="134" height="13" rx="2" fill="#2b3036"/><rect x="456" y="{155+i*18}" width="28" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<path d="M300 220V196h20v24z" fill="#1e2228"/>
<g transform="translate(310 186)"><path d="M-72 -4Q-72 8 -58 8H58Q72 8 72 -4V-30Q72 -38 64 -38Q56 -38 56 -30V-10H-56V-30Q-56 -38 -64 -38Q-72 -38 -72 -30Z" fill="#1e2228"/>
<rect x="-16" y="-14" width="32" height="20" rx="5" fill="#2b2f36"/><circle cx="0" cy="-4" r="5" fill="#8a8f96"/><rect x="-60" y="-36" width="6" height="22" rx="3" fill="#3a3f46"/><rect x="54" y="-36" width="6" height="22" rx="3" fill="#3a3f46"/></g>''',
 sky("f1s8", "#5f8fb8", "#a9c6da", "#d9e3e6") + '<clipPath id="f1s8-w"><path d="M24 14Q320 4 616 14L640 130V118Q320 104 0 118V130Z"/></clipPath>')

# s9 Look first: a clearing turn seen from the left seat. Biscuit's high wing and strut out the side window, the plains below,
# fair weather cumulus, and low in the right corner of the windshield a small dot: another airplane, far off.
A["f1s9"] = svg("f1s9", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f1s9-w)"><g transform="rotate(-6 320 100)"><rect x="-200" y="-200" width="1040" height="300" fill="url(#f1s9-sky)"/>
{clouds("drift", ".95", ((80, 46, 1), (300, 34, .8), (520, 52, .9)))}{plains(98, "f1s9")}</g>
<path d="M0 0H200L190 40H0Z" fill="#e8e6e0"/><path d="M0 40H190L186 50H0Z" fill="#c9ccd1"/><path d="M182 48L40 190" stroke="#c9ccd1" stroke-width="9"/>
<g transform="translate(560 148) rotate(-6) scale(1.6)"><path d="M-7 0h14M0 -1.5v3" stroke="#3a3f46" stroke-width="2.2" stroke-linecap="round"/><path d="M-2 -1L-1 -3H1L2 -1Z" fill="#3a3f46"/></g></g>
<path d="M200 0L214 160" stroke="#3a3f46" stroke-width="12"/><path d="M0 0H640V10Q420 4 200 10Z" fill="#3a3f46"/>
<path d="M0 166Q320 150 640 166V220H0Z" fill="#26292e"/><rect y="176" width="{W}" height="44" fill="#3a3f46"/>
<g transform="translate(0 -6)">{gauge(300, 206, 16, "ai")}{gauge(340, 206, 16, "alt")}{gauge(260, 206, 16, "asi")}</g>''',
 sky("f1s9", "#5f8fb8", "#a9c6da", "#d9e3e6") + '<clipPath id="f1s9-w"><path d="M0 0H640V168Q320 152 0 168Z"/></clipPath>')

# s10 Heavy hands: the attitude indicator a hair nose high, the altimeter needle creeping, the elevator trim wheel between the
# seats, untouched, and Abby's coffee on the floor. The altimeter needle drifts up slowly and the coffee steams.
A["f1s10"] = svg("f1s10", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/><rect width="{W}" height="18" fill="url(#f1s10-sky)"/><path d="M0 14H640V26H0Z" fill="#26292e"/>
<rect y="26" width="{W}" height="94" fill="#3a3f46"/>
<circle cx="150" cy="72" r="42" fill="#15181c"/><clipPath id="f1s10-ai"><circle cx="150" cy="72" r="38"/></clipPath><g clip-path="url(#f1s10-ai)"><rect x="100" y="20" width="100" height="58" fill="#3f7fb8"/><rect x="100" y="78" width="100" height="40" fill="#8a5a34"/><path d="M100 78H200" stroke="#f3f1ec" stroke-width="2"/>
<g stroke="#f3f1ec" stroke-width="1.5"><path d="M140 66h20M144 56h12"/></g></g><path d="M126 72H142L150 80L158 72H174" stroke="#f08a24" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="150" cy="73" r="2.5" fill="#f08a24"/>
<circle cx="250" cy="72" r="42" fill="#15181c"/><circle cx="250" cy="72" r="38" fill="#20252b"/>
<g stroke="#e8e6e0" stroke-width="2">{"".join(f'<path d="M250 36v7" transform="rotate({a} 250 72)"/>' for a in range(0, 360, 36))}</g>
<path d="M250 72v-20" stroke="#e8e6e0" stroke-width="4" stroke-linecap="round" transform="rotate(-80 250 72)"/>
<g class="creep" style="--o:250px 72px"><path d="M250 72v-32" stroke="#e8e6e0" stroke-width="2.5" stroke-linecap="round" transform="rotate(40 250 72)"/></g><circle cx="250" cy="72" r="3" fill="#e8e6e0"/>
{gauge(350, 72, 30, "vsi")}
<rect x="410" y="40" width="190" height="66" rx="4" fill="#1e2228"/>{"".join(f'<rect x="418" y="{48+i*20}" width="174" height="14" rx="2" fill="#2b3036"/><rect x="426" y="{52+i*20}" width="34" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<rect y="120" width="{W}" height="100" fill="#2a2d31"/><path d="M0 220V160Q80 146 200 152L236 220Z" fill="#5a4a3c"/><path d="M640 220V160Q560 146 440 152L404 220Z" fill="#5a4a3c"/>
<path d="M290 120H350L362 220H278Z" fill="#33373c"/>
<rect x="306" y="136" width="28" height="72" rx="14" fill="#15181c"/><g stroke="#3a3f46" stroke-width="3">{"".join(f'<path d="M309 {146+i*8}h22"/>' for i in range(8))}</g>
<rect x="340" y="150" width="8" height="40" rx="2" fill="#1e2228"/><path d="M340 162h8" stroke="#e8e6e0" stroke-width="2"/>
{paper_cup(468, 206, 1.1)}{steam(462, 154, 2, 12, "#ffffff")}''',
 sky("f1s10"))

# s11 Power to idle: the plains east of the airport doing nothing at all out the windshield, the propeller slowed to a faint
# disc, and on the lower panel the carb heat knob pulled out and the throttle back against its stop, the red mixture still in.
A["f1s11"] = svg("f1s11", f'''<rect width="{W}" height="{H}" fill="url(#f1s11-sky)"/>{clouds("drift", ".95", ((60, 40, .9), (300, 54, .7)))}{plains(110, "f1s11")}
<path d="M0 220V196Q180 168 360 190V220Z" fill="#e8e6e0"/><path d="M0 202Q180 176 360 196" stroke="#c9ccd1" stroke-width="2" fill="none"/><ellipse class="shine" cx="180" cy="128" rx="150" ry="70" fill="#2a2d31" opacity=".07"/><path d="M176 186L184 74" stroke="#2a2d31" stroke-width="6" stroke-linecap="round" opacity=".22"/><circle cx="180" cy="190" r="9" fill="#d9dde3"/>
<path d="M0 0H380V10Q190 4 0 10Z" fill="#3a3f46"/>
<path d="M372 0H640V220H350Z" fill="#3a3f46"/><path d="M372 0L350 220" stroke="#26292e" stroke-width="10"/>
<g {FONT} font-size="8.5" fill="#d9dde3" text-anchor="middle"><text x="430" y="72">CARB HEAT</text><text x="510" y="72">THROTTLE</text><text x="590" y="72">MIXTURE</text></g>
<circle cx="430" cy="92" r="10" fill="#1e2228"/><rect x="426" y="92" width="8" height="54" fill="#c9ccd1"/><rect x="414" y="144" width="32" height="16" rx="6" fill="#d9dde3"/><rect x="414" y="156" width="32" height="6" rx="3" fill="#9aa4ad"/>
<circle cx="510" cy="92" r="11" fill="#1e2228"/><rect x="505" y="92" width="10" height="84" fill="#c9ccd1"/><circle cx="510" cy="184" r="20" fill="#15181c"/><circle cx="504" cy="178" r="6" fill="#3a3f46"/>
<circle cx="590" cy="92" r="14" fill="{RED}"/><g stroke="#8f2c24" stroke-width="1.5">{"".join(f'<path d="M{580+i*4} 80v24"/>' for i in range(6))}</g>
<path d="M390 196h240" stroke="#26292e" stroke-width="2"/>''',
 sky("f1s11", "#5f8fb8", "#a9c6da", "#d9e3e6"))

# s12 Answering Walt: the open door of Hangar Six at midday, two paper coffees waiting on an oil drum by the door, Biscuit tied
# down on the ramp beside it, the mountains behind. The coffee steams and the windsock moves.
corr = "".join(f'<path d="M{x} 50V168" stroke="#7a8792" stroke-width="2"/>' for x in range(14, 330, 12))
A["f1s12"] = svg("f1s12", f'''<rect width="{W}" height="{H}" fill="url(#f1s12-sky)"/>{clouds(pts=((380, 30, .9), (560, 46, .7)))}{mountains(10)}
<rect y="160" width="{W}" height="60" fill="url(#f1s12-ramp)"/>
<path d="M0 40L170 22L340 40V168H0Z" fill="#9aa6b1"/>{corr}<path d="M0 40L170 22L340 40" stroke="#7a8792" stroke-width="4" fill="none"/>
<rect x="60" y="70" width="210" height="98" fill="#1d2a33"/><rect x="60" y="70" width="210" height="98" fill="url(#f1s12-in)"/>
<rect x="72" y="132" width="70" height="8" fill="#5a4a3c"/><path d="M76 140v28M138 140v28" stroke="#5a4a3c" stroke-width="4"/><rect x="200" y="112" width="40" height="56" rx="3" fill="#b23a30"/>
<rect x="54" y="66" width="8" height="102" fill="#7a8792"/><rect x="268" y="66" width="8" height="102" fill="#7a8792"/>
<text x="296" y="64" text-anchor="middle" {FONT} font-size="20" fill="{CRM}">6</text>
<rect x="286" y="134" width="34" height="44" rx="3" fill="#3f6a8a"/><path d="M286 146h34M286 166h34" stroke="#2d4f7a" stroke-width="2"/><ellipse cx="303" cy="134" rx="17" ry="3" fill="#2d4f7a"/>
{paper_cup(296, 134, .55)}{paper_cup(311, 134, .55)}{steam(294, 108, 2, 14, "#ffffff")}
<g transform="translate(360 30) scale(.98)">{biscuit()}</g><path d="M492 118L498 166M416 114L410 166" stroke="#d9d2bf" stroke-width="1.4"/>
{windsock(604, 92, 70, .8)}''',
 sky("f1s12") + vgrad("f1s12-ramp", (0, "#7b7f80"), (1, "#55595c")) + vgrad("f1s12-in", (0, "#0f1a21"), (1, "#3a4a54")))

# End, The first entry: Jordan's new logbook open on Biscuit's right seat after the flight, the one row filled in, and on the
# lower panel the Hobbs meter at 2,815.2. Afternoon light on the ramp through the windshield.
digits = "".join(f'<rect x="{506+i*17}" y="78" width="15" height="24" rx="2" fill="{"#f3f1ec" if i == 4 else "#1e1a18"}"/><text x="{513.5+i*17}" y="96" text-anchor="middle" font-family="Courier New, Courier, monospace" font-weight="700" font-size="17" fill="{"#1e1a18" if i == 4 else "#f3f1ec"}">{d}</text>' for i, d in enumerate("28152"))
logrows = "".join(f'<path d="M{x} 132V206" stroke="#b9c4cc" stroke-width="1"/>' for x in (210, 248, 290, 332, 374)) + "".join(f'<path d="M150 {y}H418" stroke="#b9c4cc" stroke-width="1"/>' for y in range(144, 210, 12))
A["f1-end"] = svg("f1-end", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f1e-w)"><rect width="{W}" height="60" fill="url(#f1-end-sky)"/><g transform="translate(0 -64)">{mountains()}</g><rect y="44" width="{W}" height="16" fill="#74787b"/>
<g transform="translate(60 22) scale(.18)" opacity=".8">{biscuit()}</g><g transform="translate(98 22) scale(.18)" opacity=".8">{biscuit()}</g></g>
<path d="M0 50Q320 40 640 50V62H0Z" fill="#26292e"/><rect y="62" width="{W}" height="64" fill="#3a3f46"/>
{gauge(50, 94, 20, "asi")}{gauge(98, 94, 20, "ai")}{gauge(146, 94, 20, "alt")}
<rect x="494" y="70" width="104" height="40" rx="4" fill="#15181c"/>{digits}<text x="546" y="121" text-anchor="middle" {FONT} font-size="7.5" fill="#d9dde3">HOURS</text>
<path d="M0 220V150Q120 128 300 134Q480 128 640 150V220Z" fill="#5a4a3c"/>
<g transform="rotate(-3 284 170)"><path d="M150 124H284V212H150Z" fill="#f6f4ee"/><path d="M284 124H418V212H284Z" fill="#efece4"/><path d="M284 124V212" stroke="#c9ccd1" stroke-width="3"/>
<rect x="150" y="124" width="268" height="10" fill="#2d4f7a"/>{logrows}
<path class="draw" d="M156 141q6-4 10 0t10-1M214 141q8-5 14-1t10 0M252 141h28M296 141q8-4 14 0t12-1" stroke="#23395b" stroke-width="1.8" fill="none"/>
<path d="M156 216H412L418 212H150Z" fill="#1d2f4a"/></g>
<g transform="rotate(28 470 170)"><rect x="410" y="166" width="96" height="7" rx="3" fill="{NAVY}"/><path d="M506 166l10 3.5-10 3.5z" fill="#c9ccd1"/></g>''',
 sky("f1-end", "#5f8fb8", "#a9c6da", "#e0d6bf") + '<clipPath id="f1e-w"><rect width="640" height="60"/></clipPath>')


# ---------------------------------------------------------------- Chapter 2
# Chapter 2 keys: f2-lesson, f2s1 to f2s8, f2s11, f2s12, f2-end. April to May: snow still on the peaks, the plains turning green.
# Skipped: f2s9 (the page shows the partners' chat as a prop and the scene is a phone call to a parts counter) and f2s10
# (Walt reading paperwork at the bench; the logbooks and the legal pad would repeat f2s7 and the drill numbers).

def c2_corr(x0, x1, y0, y1, step=14, col="#56636d"):
    """Corrugated hangar wall seen from inside: vertical ribs."""
    return "".join(f'<path d="M{x} {y0}V{y1}" stroke="{col}" stroke-width="2"/>' for x in range(x0, x1, step))


def c2_floor(key, y=176):
    return f'<rect y="{y}" width="{W}" height="{H-y}" fill="url(#{key}-floor)"/>' + f'<path d="M0 {y}H640" stroke="#5c615f" stroke-width="2"/>'


def c2_floorgrad(key):
    return vgrad(f"{key}-floor", (0, "#8d908c"), (1, "#686c69"))


def c2_cyl(cx, cy, r=26):
    """A finned cylinder head seen end on: rings of fins, a rocker cover on top."""
    rings = "".join(f'<circle cx="{cx}" cy="{cy}" r="{r-k}" fill="none" stroke="#5d6268" stroke-width="2"/>' for k in (4, 9, 14))
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#8a8f96"/>{rings}<circle cx="{cx}" cy="{cy}" r="{r*.35:.1f}" fill="#9aa1a8"/>'
            f'<rect x="{cx-r*.8:.1f}" y="{cy-r-9:.1f}" width="{r*1.6:.1f}" height="11" rx="4" fill="#a7adb4"/>')


def c2_plains(y0, cols=("#9fae74", "#8ea064", "#b3b884", "#7f9458", "#a9a874")):
    """The plains from the air in May: green wheat and new grass, a few darker pivots."""
    rows, yy, hgt, i = "", y0, 6, 0
    while yy < 240:
        n, x, w = 0, -200, 40 + (yy - y0) * 1.6
        while x < 840:
            rows += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{cols[(i + n * 3) % 5]}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 2
    return rows + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.28:.1f}" fill="#6b8a4c"/>' for x, y, rx in ((120, y0 + 14, 14), (430, y0 + 10, 9), (560, y0 + 30, 22), (260, y0 + 48, 30)))


# Lesson: Hangar Six on a spring Saturday with the cowling off. Biscuit's nose is open to the finned cylinders, the cowling
# lies on a blue moving blanket, a drain pan under the engine, the rolling stool, the radio on the workbench, and the big door
# open to the ramp and the snowy Front Range. The work light breathes.
A["f2-lesson"] = svg("f2-lesson", f'''<rect width="{W}" height="{H}" fill="#6f7d88"/>{c2_corr(0, 640, 0, 176)}
<rect x="452" y="18" width="188" height="158" fill="#2e3a42"/><g clip-path="url(#f2l-d)"><rect x="458" y="24" width="182" height="152" fill="url(#f2-lesson-sky)"/>
<g transform="translate(300 10) scale(.6)">{mountains()}</g><rect x="458" y="112" width="182" height="64" fill="#7b7f80"/>{clouds(pts=((480, 40, .5), (580, 54, .4)))}
{windsock(610, 86, 40, .55)}</g><rect x="452" y="18" width="8" height="158" fill="#56636d"/>
{c2_floor("f2-lesson")}
<rect x="14" y="104" width="120" height="8" fill="#5a4a3c"/><path d="M22 112v64M126 112v64" stroke="#5a4a3c" stroke-width="5"/>
<rect x="28" y="86" width="38" height="18" rx="3" fill="#2b2f36"/><circle cx="38" cy="95" r="5" fill="#8a8f96"/><rect x="48" y="90" width="14" height="4" fill="#58c070" opacity=".7"/>
<rect x="76" y="80" width="12" height="24" rx="2" fill="#c0473b"/><rect x="96" y="92" width="26" height="12" rx="2" fill="#9a8a60"/>
<path d="M230 0V40" stroke="#1e1a18" stroke-width="2"/><path d="M216 40h28l6 10h-40z" fill="#c9a04a"/><circle class="glow" cx="230" cy="52" r="7" fill="#fff4d0"/>
<path class="glow" d="M214 54L160 176H330L246 54Z" fill="#fff1c2" opacity=".14"/>
<g transform="translate(206 14) scale(1.25)">{biscuit()}
<path d="M34 92L60 88L66 108L40 113Q34 111 34 104Z" fill="#3a3f46"/>
<rect x="40" y="90" width="20" height="9" rx="2" fill="#8a8f96"/><path d="M43 90v9M47 90v9M51 90v9M55 90v9" stroke="#5d6268" stroke-width="1"/>
<rect x="40" y="101" width="20" height="8" rx="2" fill="#8a8f96"/><path d="M43 101v8M47 101v8M51 101v8M55 101v8" stroke="#5d6268" stroke-width="1"/>
<path d="M58 95q4 4 2 10" stroke="#e8743b" stroke-width="1" fill="none"/></g>
<ellipse cx="262" cy="190" rx="26" ry="5" fill="#2b2f36"/><path d="M238 186h48l-4 6h-40z" fill="#3a3f46"/>
<path d="M300 192h150l14 22H286z" fill="#3f6a8a"/><path d="M320 192l-8 22M350 192v22M380 192v22M410 192l6 22M440 192l12 22" stroke="#2d4f7a" stroke-width="2"/>
<path d="M316 206Q340 176 390 176Q432 178 446 206Z" fill="{CRM}"/><path d="M330 198Q384 186 436 198" stroke="#c9ccd1" stroke-width="2" fill="none"/>
<rect x="160" y="176" width="34" height="8" rx="3" fill="#2b2b2b"/><path d="M177 184v18M166 206h22" stroke="#3a3f46" stroke-width="4"/><circle cx="166" cy="208" r="3" fill="#1e1a18"/><circle cx="188" cy="208" r="3" fill="#1e1a18"/>''',
 sky("f2-lesson") + c2_floorgrad("f2-lesson") + '<clipPath id="f2l-d"><rect x="458" y="24" width="182" height="152"/></clipPath>')

# s1 Treat it like it's live: close on Biscuit's open nose. The spinner and one propeller blade in front, two finned cylinder
# heads, the magnetos on the back of the engine with their leads, and the ignition key lying up on the glare shield.
A["f2s1"] = svg("f2s1", f'''<rect width="{W}" height="{H}" fill="#66737e"/>{c2_corr(0, 640, 0, 180)}{c2_floor("f2s1", 182)}
<path d="M430 20H640V200H430Z" fill="{CRM}"/><path d="M430 150H640V164H430Z" fill="{MAR}"/>
<path d="M440 22L640 12V70L456 82Z" fill="#2a4a5c"/><path d="M448 78L640 68" stroke="#26292e" stroke-width="10"/>
<g transform="rotate(-8 520 68)"><circle cx="512" cy="68" r="5" fill="none" stroke="#c9ccd1" stroke-width="2.2"/><path d="M516 68h18l3 3-3 3h-3l-2-2-2 2h-3l-2-2h-6z" fill="#c9ccd1"/></g>
<path d="M150 46H432V176H170Q150 176 150 156Z" fill="#3a3f46"/>
<rect x="160" y="112" width="270" height="40" rx="8" fill="#6b6f75"/>
{c2_cyl(222, 86)}{c2_cyl(316, 86)}{c2_cyl(222, 150, 22)}{c2_cyl(316, 150, 22)}
<rect x="378" y="62" width="34" height="26" rx="4" fill="#4a4f56"/><rect x="378" y="96" width="34" height="26" rx="4" fill="#4a4f56"/><circle cx="395" cy="75" r="5" fill="#2b2f36"/><circle cx="395" cy="109" r="5" fill="#2b2f36"/>
<g fill="none" stroke="#e8743b" stroke-width="2.2"><path d="M378 72Q300 50 238 66"/><path d="M378 80Q320 70 330 66"/><path d="M378 106Q290 120 238 132"/><path d="M378 114Q340 128 330 132"/></g>
<path d="M412 70q14-4 20 8M412 108q14 4 20-6" stroke="#2b2b2b" stroke-width="2" fill="none"/>
<ellipse cx="126" cy="110" rx="34" ry="40" fill="#d9dde3"/><ellipse cx="118" cy="104" rx="12" ry="18" fill="#ffffff" opacity=".5"/>
<g class="shine"><path d="M112 -10H140L136 110L120 110Z" fill="#3a3d44"/><path d="M118 110H138L142 236H114Z" fill="#3a3d44"/></g>
<path d="M112 -10H140L139 10H113Z" fill="#f3f1ec"/><path d="M114 216H142L142 236H114Z" fill="#f3f1ec"/>
<ellipse cx="290" cy="200" rx="60" ry="9" fill="#2b2f36"/><path d="M232 194h116l-6 8H238z" fill="#3a3f46"/>''',
 c2_floorgrad("f2s1"))

# s2 The venturi: the carburetor's parts laid on a red shop rag on the workbench. A cutaway throat pinched in the middle, the
# float bowl, the butterfly valve on its shaft, and the screwdriver Marisol tapped it with. Air arrows draw through the throat.
A["f2s2"] = svg("f2s2", f'''<rect width="{W}" height="{H}" fill="#6f7d88"/>{c2_corr(0, 640, 0, 70)}<rect y="60" width="{W}" height="12" fill="#5a4a3c"/>
<rect y="72" width="{W}" height="148" fill="#8a7158"/><g stroke="#7a634c" stroke-width="1.5" opacity=".7"><path d="M0 110H640M0 150H640M0 190H640"/></g>
<path d="M90 90L560 82L590 206L70 212Z" fill="#b23a30"/><path d="M90 90L560 82L590 206L70 212Z" fill="none" stroke="#8f2c24" stroke-width="3"/>
<g stroke="#9b3229" stroke-width="1.5"><path d="M84 130L574 120M78 170L584 160"/></g>
<path d="M150 102H250L232 146L250 190H150L168 146Z" fill="#c9ccd1"/><path d="M162 110H238L222 146L238 182H162L178 146Z" fill="#eef1f3"/>
<path class="draw" d="M200 180V112M186 176Q190 146 196 116M214 176Q210 146 204 116" stroke="{TEAL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M196 118l4-8 4 8" stroke="{TEAL}" stroke-width="2.4" fill="none"/>
<path d="M232 146H262" stroke="#8a8f96" stroke-width="4"/><circle cx="234" cy="146" r="4" fill="#6b6f75"/>
<rect x="298" y="112" width="82" height="62" rx="8" fill="#a7adb4"/><rect x="298" y="112" width="82" height="12" rx="4" fill="#8a8f96"/><ellipse cx="339" cy="152" rx="22" ry="10" fill="#d9dde3"/>
<path d="M420 150H530" stroke="#8a8f96" stroke-width="5" stroke-linecap="round"/><ellipse cx="470" cy="150" rx="10" ry="26" fill="#c9ccd1" transform="rotate(-24 470 150)"/><path d="M470 126v48" stroke="#8a8f96" stroke-width="2" transform="rotate(-24 470 150)"/>
<g transform="rotate(-14 470 196)"><rect x="380" y="188" width="70" height="16" rx="6" fill="#e0b25c"/><path d="M390 188v16M400 188v16M410 188v16" stroke="#b98d3c" stroke-width="2"/><rect x="450" y="193" width="86" height="6" fill="#c9ccd1"/><path d="M536 193h8v6h-8z" fill="#9aa4ad"/></g>''')

# s3 Black plug: Marisol's spark plug tray with numbered holes, seven plugs standing in it, and the eighth held up to the hangar
# light, its firing end crusted black and dry. The light behind it breathes.
plugs = "".join(f'<g transform="translate({126+(i%4)*56} {124+(i//4)*48})"><rect x="-6" y="-22" width="12" height="18" rx="3" fill="#f3f1ec"/><rect x="-8" y="-6" width="16" height="9" fill="#9aa4ad"/></g>' for i in range(8) if i != 6)
holes = "".join(f'<ellipse cx="{126+(i%4)*56}" cy="{128+(i//4)*48}" rx="9" ry="4" fill="#3a3f46"/><text x="{126+(i%4)*56}" y="{146+(i//4)*48}" text-anchor="middle" {FONT} font-size="9" fill="#2b2f36">{i//2+1}{"TB"[i%2]}</text>' for i in range(8))
A["f2s3"] = svg("f2s3", f'''<rect width="{W}" height="{H}" fill="#6f7d88"/>{c2_corr(0, 640, 0, 80)}<rect y="72" width="{W}" height="148" fill="#8a7158"/><rect y="68" width="{W}" height="8" fill="#5a4a3c"/>
<path d="M500 0V30" stroke="#1e1a18" stroke-width="2"/><path d="M486 30h28l6 10h-40z" fill="#c9a04a"/><circle class="glow" cx="500" cy="64" r="70" fill="url(#f2s3-l)"/><circle cx="500" cy="42" r="7" fill="#fff4d0"/>
<path d="M90 92H350L362 214H78Z" fill="#a7adb4"/><path d="M90 92H350L352 102H88Z" fill="#c9ccd1"/>{holes}{plugs}
<g transform="rotate(-28 470 140)"><rect x="456" y="70" width="28" height="56" rx="6" fill="#f3f1ec"/><path d="M460 82h20M460 92h20M460 102h20" stroke="#d9dde3" stroke-width="2"/>
<path d="M452 126h36v14l-4 6h-28l-4-6z" fill="#9aa4ad"/><path d="M456 132h28M456 138h28" stroke="#7a8792" stroke-width="1.5"/>
<rect x="458" y="146" width="24" height="26" fill="#8a8f96"/><path d="M458 152h24M458 158h24M458 164h24" stroke="#6b6f75" stroke-width="2"/>
<path d="M460 172h20v10q-10 6-20 0z" fill="#1e1a18"/><circle cx="465" cy="178" r="2.5" fill="#33302c"/><circle cx="474" cy="180" r="2" fill="#33302c"/><path d="M466 184h8v6h-8z" fill="#2b2622"/></g>''',
 '<radialGradient id="f2s3-l"><stop offset="0" stop-color="#fff6d8" stop-opacity=".6"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>')

# s4 The mud dauber: under Biscuit's left wing, behind the strut, the little bent fuel vent tube packed with a gray papery nest.
# One wasp drifts off over the ramp. Spring sky, snow on the peaks.
A["f2s4"] = svg("f2s4", f'''<rect width="{W}" height="{H}" fill="url(#f2s4-sky)"/>{clouds(pts=((440, 70, .8), (560, 92, .6)))}{mountains(40)}<rect y="170" width="{W}" height="50" fill="url(#f2s4-ramp)"/>
<path d="M0 0H640V52Q320 64 0 58Z" fill="#e8e6e0"/><path d="M0 52Q320 60 640 46V52Q320 64 0 58Z" fill="#c9ccd1"/><g stroke="#d4d2cc" stroke-width="1.2"><path d="M60 4V58M160 4V60M260 4V62M360 4V62M460 4V60M560 4V54"/></g>
<path d="M70 58L250 220" stroke="#c9ccd1" stroke-width="12"/><path d="M76 56L256 218" stroke="#e8e6e0" stroke-width="3"/>
<path d="M330 60V92Q330 110 312 112H300" stroke="#a7adb4" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="320" y="56" width="20" height="8" rx="2" fill="#8a8f96"/>
<path d="M302 100q-14-4-20 6q-8 4-6 12q0 10 10 10q10 2 16-6q4-8 0-22z" fill="#b8b3a8"/><path d="M286 106q6 2 6 8M282 116q8 0 10 6M296 104q4 6 2 12" stroke="#9a958a" stroke-width="1.4" fill="none"/><ellipse cx="300" cy="112" rx="4" ry="5" fill="#7d786e"/>
<g class="drift"><g transform="translate(372 128) rotate(-12) scale(1.5)"><ellipse cx="0" cy="0" rx="7" ry="2.6" fill="#2b2b2b"/><ellipse cx="-8" cy="0" rx="3" ry="2.4" fill="#d9a03a"/><ellipse cx="7" cy="0" rx="2.4" ry="2.2" fill="#2b2b2b"/>
<ellipse cx="0" cy="-5" rx="6" ry="2.6" fill="#ffffff" opacity=".7" transform="rotate(-20)"/><ellipse cx="2" cy="-4" rx="5" ry="2" fill="#ffffff" opacity=".6" transform="rotate(16)"/></g></g>''',
 sky("f2s4", "#5a8fc4", "#a9c8de", "#e2eaee") + vgrad("f2s4-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s5 The battery is a clock: Marisol's second try at the oil filter. The filter on the back of the engine with a fresh braid of
# safety wire, the first try snipped off and curled on the rag with the dikes, and through the hangar door the fuel truck backing up.
A["f2s5"] = svg("f2s5", f'''<rect width="{W}" height="{H}" fill="#66737e"/>{c2_corr(0, 640, 0, 180)}
<rect x="440" y="14" width="200" height="140" fill="#2e3a42"/><g clip-path="url(#f2s5-d)"><rect x="446" y="20" width="194" height="134" fill="url(#f2s5-sky)"/><g transform="translate(300 6) scale(.6)">{mountains()}</g><rect x="446" y="104" width="194" height="50" fill="#7b7f80"/>
<g transform="translate(480 82)"><rect x="0" y="12" width="70" height="30" rx="4" fill="#d9dde3"/><ellipse cx="35" cy="14" rx="35" ry="10" fill="#e8e6e0"/><rect x="70" y="8" width="36" height="34" rx="3" fill="#c0473b"/><rect x="88" y="12" width="14" height="12" fill="#2a4a5c"/>
<circle cx="18" cy="44" r="6" fill="#1e1a18"/><circle cx="90" cy="44" r="6" fill="#1e1a18"/><circle class="glow" cx="2" cy="20" r="2.5" fill="#e0b25c"/></g></g>
{c2_floor("f2s5", 180)}
<path d="M0 30H330Q360 30 360 60V180H0Z" fill="#3a3f46"/><rect x="0" y="40" width="70" height="120" fill="#4a4f56"/>{c2_cyl(36, 64, 22)}
<rect x="166" y="60" width="84" height="56" rx="8" fill="#1d3a5a"/><rect x="236" y="56" width="16" height="64" rx="3" fill="#8a8f96"/><path d="M178 66v44M192 66v44M206 66v44M220 66v44" stroke="#24406a" stroke-width="3"/><path d="M160 74h8v28h-8z" fill="#6b6f75"/><path d="M250 72h26" stroke="#8a8f96" stroke-width="6"/>
<path class="draw" d="M250 64q6-4 10 0t10 0t10 0t10 4" stroke="#d9dde3" stroke-width="2.2" fill="none"/><path d="M250 68q6 4 10 0t10 0t10 0t10 0" stroke="#c9ccd1" stroke-width="1.6" fill="none"/>
<path d="M284 60V84" stroke="#6b6f75" stroke-width="4"/>
<path d="M120 192h220l12 18H110z" fill="#b23a30"/>
<path d="M150 198q8-6 14 0t14 0t12 2q6 6 14 0" stroke="#d9dde3" stroke-width="2" fill="none"/>
<g transform="rotate(-10 276 200)"><path d="M250 196l26 4 26-6" stroke="#c0473b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M276 200l-14-8M276 200l-14 10" stroke="#8a8f96" stroke-width="4"/></g>''',
 sky("f2s5") + c2_floorgrad("f2s5") + '<clipPath id="f2s5-d"><rect x="446" y="20" width="194" height="134"/></clipPath>')

# s6 Tape on the port: Biscuit's side, freshly washed. Cream skin and rivet lines, the maroon stripe, water beads, and a square of
# blue painter's tape neatly over the tiny static port. The wet shine slides.
beads = "".join(f'<ellipse cx="{x}" cy="{y}" rx="2.6" ry="3.4" fill="#ffffff" opacity=".75"/>' for x, y in ((80, 40), (150, 96), (226, 52), (300, 150), (420, 48), (488, 110), (566, 70), (606, 160), (120, 170), (520, 40)))
A["f2s6"] = svg("f2s6", f'''<rect width="{W}" height="{H}" fill="#ecebe6"/><rect y="124" width="{W}" height="30" fill="{MAR}"/><path d="M0 120H640M0 158H640" stroke="#c9ccd1" stroke-width="2"/>
<g stroke="#d6d4cd" stroke-width="2"><path d="M110 0V220M330 0V220M550 0V220"/></g>
<g fill="#cfcdc6">{"".join(f'<circle cx="{x}" cy="{y}" r="1.6"/>' for x in (104, 116, 324, 336, 544, 556) for y in range(8, 220, 16))}</g>
<rect x="0" y="0" width="{W}" height="24" fill="#2a4a5c" opacity=".9"/><path d="M0 24H640" stroke="#c9ccd1" stroke-width="3"/>
{beads}<path class="shine" d="M-40 220L120 0H200L40 220Z" fill="#ffffff" opacity=".35"/>
<circle cx="440" cy="92" r="11" fill="#d9dde3"/><circle cx="440" cy="92" r="3" fill="#2b2b2b"/>
<g transform="rotate(4 440 92)"><rect x="420" y="72" width="40" height="40" fill="#4f8fd0" opacity=".92"/><path d="M420 72l3 4-3 4 3 4-3 4M460 72l-3 4 3 4-3 4 3 4" stroke="#3b78b8" stroke-width="1.2" fill="none"/><path d="M424 78h32" stroke="#ffffff" stroke-width="2" opacity=".35"/></g>''')

# s7 Nobody reads those: noon in the hangar. Two overturned buckets with gas station sandwiches, the fireproof file box on the
# workbench with the airframe, engine and prop logbooks standing in it, and Jordan's kneeboard with the square of blue tape.
A["f2s7"] = svg("f2s7", f'''<rect width="{W}" height="{H}" fill="#6f7d88"/>{c2_corr(0, 640, 0, 176)}{c2_floor("f2s7")}
<rect x="300" y="92" width="320" height="10" fill="#5a4a3c"/><path d="M312 102v74M608 102v74" stroke="#5a4a3c" stroke-width="6"/>
<rect x="400" y="46" width="120" height="46" rx="4" fill="#4a4f56"/><rect x="396" y="40" width="128" height="10" rx="3" fill="#5a6068"/><rect x="452" y="60" width="16" height="10" rx="2" fill="#8a8f96"/>
<g transform="translate(412 22)"><rect x="0" y="0" width="22" height="26" fill="#2d4f7a"/><rect x="28" y="6" width="22" height="20" fill="#3d5a4a"/><rect x="56" y="2" width="22" height="24" fill="#7a2e3a"/><rect x="82" y="8" width="12" height="18" fill="#9a8a60"/></g>
<rect x="540" y="62" width="36" height="30" rx="2" fill="#2b2f36"/><circle cx="552" cy="77" r="6" fill="#8a8f96"/>
<g transform="translate(110 176)"><path d="M-30 0L-24 -54H24L30 0Z" fill="#e8743b"/><rect x="-26" y="-58" width="52" height="7" rx="2" fill="#c85f2c"/><path d="M-26 -36h52" stroke="#c85f2c" stroke-width="2"/></g>
<g transform="translate(206 176)"><path d="M-30 0L-24 -54H24L30 0Z" fill="#f3f1ec"/><rect x="-26" y="-58" width="52" height="7" rx="2" fill="#d9d4c8"/><path d="M-26 -36h52" stroke="#d9d4c8" stroke-width="2"/></g>
<g transform="rotate(-6 110 114)"><path d="M86 114h48l-6 10H92z" fill="#e8c27a"/><path d="M84 112h52" stroke="#e8e6e0" stroke-width="5" stroke-linecap="round"/></g>
<path d="M190 116h34v-4h-34z" fill="#d9d4c8"/><path d="M188 114q18-12 38 0" fill="#e8c27a"/>
<g transform="rotate(-8 250 196)"><rect x="216" y="180" width="80" height="40" rx="4" fill="#2b2f36"/><rect x="222" y="186" width="68" height="34" fill="#f6f4ee"/><rect x="262" y="190" width="18" height="18" fill="#4f8fd0"/></g>''',
 c2_floorgrad("f2s7"))

# s8 03/2026: Biscuit's tail cone with the access panel open, the orange ELT transmitter inside, its printed battery label,
# and the antenna lead. Outside the hangar door, May sky.
A["f2s8"] = svg("f2s8", f'''<rect width="{W}" height="{H}" fill="#66737e"/>{c2_corr(0, 640, 0, 180)}{c2_floor("f2s8", 182)}
<path d="M0 30L640 70V170L0 200Z" fill="{CRM}"/><path d="M0 168L640 146V158L0 182Z" fill="{MAR}"/><path d="M0 30L640 70" stroke="#c9ccd1" stroke-width="2"/>
<g fill="#cfcdc6">{"".join(f'<circle cx="{x}" cy="{y}" r="1.6"/>' for x in (120, 520) for y in range(44, 170, 14))}</g>
<rect x="220" y="62" width="190" height="96" rx="6" fill="#2b2f36"/><rect x="226" y="68" width="178" height="84" fill="#3a3f46"/>
<path d="M220 158L204 210H396L410 158" fill="#e8e6e0" stroke="#c9ccd1" stroke-width="2" opacity=".95"/><circle cx="230" cy="196" r="3" fill="#9aa4ad"/><circle cx="380" cy="196" r="3" fill="#9aa4ad"/>
<rect x="250" y="80" width="112" height="62" rx="5" fill="#e8743b"/><rect x="250" y="80" width="112" height="10" rx="4" fill="#c85f2c"/>
<rect x="262" y="98" width="88" height="30" fill="#f6f4ee"/><text x="306" y="110" text-anchor="middle" {FONT} font-size="7.5" fill="#2b2b2b">REPLACE BATTERY</text><text x="306" y="122" text-anchor="middle" {FONT} font-size="9" fill="#2b2b2b">03/2026</text>
<path d="M362 100Q392 100 396 72" stroke="#1e1a18" stroke-width="3" fill="none"/><circle cx="396" cy="72" r="4" fill="#9aa4ad"/>
<circle class="glow" cx="352" cy="88" r="2.5" fill="#58c070"/>''',
 c2_floorgrad("f2s8"))

# s11 Twenty minutes: a gray, damp spring morning after overnight rain. The ramp dark and wet, puddles in the tie down rings,
# Biscuit tied down with her reflection under her, and the windsock hanging limp. Light overcast, not a storm.
A["f2s11"] = svg("f2s11", f'''<rect width="{W}" height="{H}" fill="url(#f2s11-sky)"/><g opacity=".9">{mountains(14, "#8a93a6", "#6d7888", "#e4e7ec")}</g>
<path class="drift" d="M-40 40q80-22 180-6q90-18 190 0q100-16 200 4q60 0 120 8q-30 14-80 8q-60 10-120 0q-70 12-140 0q-70 10-150-2q-60 4-80-4Z" fill="#c8ced3" opacity=".7"/>
<rect y="140" width="{W}" height="80" fill="url(#f2s11-ramp)"/>
<g transform="translate(170 54) scale(1.02)">{biscuit()}</g>
<g transform="translate(170 328) scale(1.02 -1.02)" opacity=".22">{biscuit()}</g>
<g fill="#7f8a92" opacity=".55"><ellipse cx="226" cy="204" rx="40" ry="6"/><ellipse cx="408" cy="200" rx="30" ry="5"/><ellipse cx="560" cy="210" rx="44" ry="6"/><ellipse cx="80" cy="196" rx="34" ry="5"/></g>
<g fill="none" stroke="#2f3438" stroke-width="2.5"><ellipse cx="226" cy="204" rx="7" ry="2.6"/><ellipse cx="408" cy="200" rx="7" ry="2.6"/><ellipse cx="80" cy="196" rx="7" ry="2.6"/></g>
<path d="M226 202L282 136M408 198L346 156" stroke="#d9d2bf" stroke-width="1.4"/>
<path d="M592 70V170" stroke="#9aa4ad" stroke-width="3"/><circle cx="592" cy="70" r="2.5" fill="#9aa4ad"/><path d="M592 73L600 110L592 112L586 76Z" fill="#e8743b"/><path d="M590 84l6 1M592 96l6 1" stroke="{CRM}" stroke-width="3.5"/>''',
 sky("f2s11", "#9aa6b1", "#c2c9ce", "#d9dcdc") + vgrad("f2s11-ramp", (0, "#5a5f61"), (1, "#3e4345")))

# s12 Rough: the long, smooth descent over the plains gone green in May, seen from the left seat, with Jordan's kneeboard on her
# leg: two pencil lines from the ATIS and the strip of blue tape beside them.
A["f2s12"] = svg("f2s12", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f2s12-w)"><rect width="{W}" height="200" fill="url(#f2s12-sky)"/>{clouds("drift", ".8", ((90, 40, .8), (360, 30, .6)))}{c2_plains(92)}</g>
<path d="M0 0H640V12Q320 4 0 12Z" fill="#3a3f46"/><path d="M0 0V124L22 12Z M640 0V124L618 12Z" fill="#3a3f46"/>
<path d="M0 116Q320 102 640 116V140H0Z" fill="#26292e"/><rect y="134" width="{W}" height="86" fill="#3a3f46"/>{six_pack(150, 158, 14, 36)}
<rect x="300" y="146" width="100" height="56" rx="4" fill="#1e2228"/>{"".join(f'<rect x="306" y="{152+i*16}" width="88" height="12" rx="2" fill="#2b3036"/><rect x="312" y="{155+i*16}" width="24" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<path d="M420 220V176Q520 160 640 168V220Z" fill="#4a5a6a"/>
<g transform="rotate(-6 540 192)"><rect x="470" y="150" width="130" height="90" rx="5" fill="#2b2f36"/><rect x="478" y="158" width="114" height="80" fill="#f6f4ee"/>
<path d="M486 174q6-4 12 0t12-1t10 1M486 188q8-4 14 0t12 0" stroke="#5a6470" stroke-width="2" fill="none"/><rect x="540" y="168" width="42" height="12" fill="#4f8fd0"/></g>''',
 sky("f2s12", "#5f8fb8", "#a9c6da", "#dfe6e2") + '<clipPath id="f2s12-w"><path d="M22 12Q320 2 618 12L640 124V116Q320 102 0 116V124Z"/></clipPath>')

# End, the board: Danny's DUE LIST in his big block capitals at the top of the hangar whiteboard, and under it Marisol's new list
# in small neat lines, the ELT line boxed with a fresh date beside it. The stepladder, and the coffee can of spare fuel caps on the shelf.
A["f2-end"] = svg("f2-end", f'''<rect width="{W}" height="{H}" fill="#6f7d88"/>{c2_corr(0, 640, 0, 176)}{c2_floor("f2-end")}
<rect x="150" y="12" width="340" height="150" rx="4" fill="#9aa4ad"/><rect x="155" y="17" width="330" height="140" fill="{CRM}"/>
<text x="172" y="44" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="20" fill="{NAVY}">DUE LIST</text>
<g stroke="{NAVY}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M172 60l8-6 8 6 8-6M204 60h44M262 60l6-6 6 6h20"/><path d="M172 78h30l6-6 8 6M230 78h70"/><path d="M172 96l8-6 8 6M196 96h46M260 96l6-6 8 6h22"/></g>
<path d="M168 108H472" stroke="#c9ccd1" stroke-width="1.5"/>
<g stroke="#2d4f7a" stroke-width="2" stroke-linecap="round" fill="none"><path class="draw" d="M172 120h60M240 120h40M172 132h80M262 132h30M172 144h50M232 144h70"/></g>
<rect x="166" y="88" width="140" height="14" fill="none" stroke="{RED}" stroke-width="2.4"/><path d="M314 98q6-6 12 0t12 0" stroke="{RED}" stroke-width="2" fill="none"/>
<rect x="164" y="162" width="300" height="6" rx="2" fill="#8a8f96"/><rect x="190" y="158" width="20" height="5" rx="2" fill="{NAVY}"/><rect x="216" y="158" width="20" height="5" rx="2" fill="#2d4f7a"/>
<g stroke="#9aa4ad" stroke-width="5" fill="none"><path d="M520 60L500 200M560 60L580 200"/><path d="M516 90h48M512 120h56M508 150h64M504 180h72" stroke-width="4"/></g><rect x="512" y="54" width="56" height="8" rx="2" fill="#8a8f96"/>
<rect x="20" y="120" width="110" height="7" fill="#5a4a3c"/><rect x="36" y="88" width="34" height="32" rx="2" fill="#c0473b"/><rect x="36" y="94" width="34" height="9" fill="#e0b25c"/>
<g fill="#3a3f46"><circle cx="46" cy="86" r="4"/><circle cx="58" cy="85" r="4"/></g>''',
 c2_floorgrad("f2-end"))


# ---------------------------------------------------------------- Chapter 3
# Chapter 3 keys: f3-lesson, f3s1, f3s2, f3s3, f3s7, f3s8, f3s9, f3s10, f3s11, f3-end. May to June: the last snow on the peaks,
# green yards, cumulus off the foothills.
# Skipped: f3s4 (a clock would show the Zulu answer, and the straining Warrior is already in the lesson picture), f3s5 (the winds
# aloft table is the page's prop), f3s6 (the chat is the prop and the graphical AIRMET would be a copy of an FAA product), and f3s12
# (a building thunderstorm; the debrief shows the same southern view once it has passed).

def c3_house(x, y, w, col, roof="#6b5a4a"):
    """A plain suburban house front, bottom left at (x, y)."""
    h = w * .55
    return (f'<path d="M{x} {y}V{y-h:.0f}L{x+w/2:.0f} {y-h-w*.28:.0f}L{x+w} {y-h:.0f}V{y}Z" fill="{col}"/>'
            f'<path d="M{x-4} {y-h+2:.0f}L{x+w/2:.0f} {y-h-w*.3:.0f}L{x+w+4} {y-h+2:.0f}" stroke="{roof}" stroke-width="5" fill="none"/>'
            f'<rect x="{x+w*.14:.0f}" y="{y-h*.7:.0f}" width="{w*.22:.0f}" height="{h*.3:.0f}" fill="#d9e3ea"/><rect x="{x+w*.6:.0f}" y="{y-h*.62:.0f}" width="{w*.2:.0f}" height="{h*.62:.0f}" fill="#5a4a3c"/>')


def c3_cumulus(x, y, s=1.0):
    """Fair weather cumulus with a flat base."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0Q-4 -18 14 -22Q16 -40 38 -40Q52 -54 70 -42Q92 -46 94 -26Q110 -22 106 0Z" fill="#f6f8f9"/>'
            f'<path d="M0 0H106" stroke="#d6dde2" stroke-width="3"/></g>')


# Lesson: the club briefing room the morning Jordan canceled. Coffee on, and through the window the windsock standing straight
# out and a Piper Warrior tugging at its tiedowns. The sock and the Piper move with the gusts.
A["f3-lesson"] = svg("f3-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="186" width="{W}" height="34" fill="#7a6a58"/><rect y="182" width="{W}" height="5" fill="#bfb29c"/>
<rect x="150" y="16" width="420" height="140" fill="#bfb29c"/><g clip-path="url(#f3l-w)"><rect x="156" y="22" width="408" height="128" fill="url(#f3-lesson-sky)"/>
<g transform="translate(0 -6)">{mountains(0, "#7c87a5", "#5d6c80", "#e4e9ef")}</g><rect x="156" y="118" width="408" height="32" fill="#74787b"/>{clouds("drift", ".9", ((200, 34, .6), (430, 42, .5)))}
<g class="rock" style="--o:290px 132px"><g transform="translate(240 100) scale(.72)"><path d="M10 40L30 32H90L104 26H110L112 40L100 46H20Z" fill="#e8e6e0"/><path d="M100 26L112 4H120L116 28Z" fill="#e8e6e0"/><path d="M36 32L46 24H66L62 32Z" fill="#2a4a5c"/><path d="M14 44H104" stroke="#2d4f7a" stroke-width="2.5"/><path d="M30 46H80L78 50H32Z" fill="#c9ccd1"/><circle cx="30" cy="54" r="4" fill="#1e1a18"/><circle cx="66" cy="54" r="4.5" fill="#1e1a18"/><path d="M8 30v24" stroke="#3a3d44" stroke-width="2.5"/></g></g><path d="M266 136l-6 12M300 136l4 12" stroke="#d9d2bf" stroke-width="1.2"/>
<g transform="translate(470 66)">{windsock(0, 0, 70, .9)}</g></g><path d="M360 22V150M156 86H564" stroke="#bfb29c" stroke-width="6"/>
<path d="M60 164h150l-4 8H64z" fill="#e6e1d6"/><path d="M80 172L110 208M110 172L80 208" stroke="#8a8f96" stroke-width="4"/>
<rect x="70" y="112" width="46" height="9" rx="3" fill="#2b2b2b"/><rect x="100" y="121" width="16" height="43" fill="#2b2b2b"/><rect x="68" y="158" width="50" height="7" rx="2" fill="#2b2b2b"/>
<path d="M74 128h26v28q0 6-6 6H80q-6 0-6-6z" fill="#cfe0e8" opacity=".55"/><path d="M74 140h26v16q0 6-6 6H80q-6 0-6-6z" fill="#5a3a24"/><circle class="glow" cx="108" cy="150" r="2.4" fill="#e04a3b"/>
{steam(80, 108, 2, 12, "#9aa4ad")}
<path d="M150 150h22v14h-22z" fill="{TEAL}"/><path d="M172 154q8 0 8 5t-8 5" fill="none" stroke="{TEAL}" stroke-width="3"/>''',
 sky("f3-lesson", "#5a8fc4", "#a9c8de", "#e2eaee") + '<clipPath id="f3l-w"><rect x="156" y="22" width="408" height="128"/></clipPath>')

# s1 Sixteen gusting twenty seven: 6 a.m. at Jordan's bedroom window in Aurora. Low early sun on the houses across the street,
# the trees leaning, and the neighbor's recycling bin tipped on the sidewalk, being shoved along by the wind. Her phone face down
# on the sill. The bin rocks, the tree sways.
A["f3s1"] = svg("f3s1", f'''<rect width="{W}" height="{H}" fill="#e4d9c4"/>
<rect x="60" y="12" width="460" height="168" fill="#c7b9a0"/><g clip-path="url(#f3s1-w)"><rect x="66" y="18" width="448" height="156" fill="url(#f3s1-sky)"/>
{clouds("drift", ".85", ((120, 34, .7), (380, 26, .6)))}
<rect x="66" y="126" width="448" height="48" fill="#8fa86a"/><rect x="66" y="138" width="448" height="16" fill="#b9bfc2"/><rect x="66" y="154" width="448" height="20" fill="#6f7478"/>
{c3_house(90, 128, 110, "#d8c8a8")}{c3_house(250, 128, 120, "#b9c4c8", "#5d6c80")}{c3_house(420, 128, 100, "#e2d6bf")}
<g class="rock" style="--o:226px 130px"><path d="M226 130V84" stroke="#6b5a4a" stroke-width="6"/><ellipse cx="236" cy="72" rx="26" ry="20" fill="#6f9a58"/><ellipse cx="220" cy="80" rx="18" ry="14" fill="#5f8a4a"/></g>
<g class="jig" style="--o:400px 152px"><g transform="rotate(-72 400 152)"><rect x="388" y="118" width="26" height="34" rx="2" fill="#3f6fb0"/><rect x="385" y="114" width="32" height="7" rx="2" fill="#2d4f7a"/></g></g>
<g stroke="#ffffff" stroke-width="1.5" opacity=".6"><path class="drift2" d="M300 140h30M330 146h20M440 132h26"/></g></g>
<path d="M290 18V174M66 96H514" stroke="#c7b9a0" stroke-width="6"/>
<rect x="40" y="178" width="500" height="12" rx="2" fill="#f3f1ec"/><rect y="190" width="{W}" height="30" fill="#bba98d"/>
<rect x="420" y="168" width="44" height="12" rx="3" fill="#1e2228"/><path d="M530 8Q560 6 600 8Q592 60 604 120Q596 170 610 190H548Q556 140 544 90Q552 40 530 8Z" fill="#8aa0b4" opacity=".6"/><path d="M560 14Q566 90 560 186M584 12Q588 100 584 188" stroke="#7a8fa2" stroke-width="2" fill="none" opacity=".6"/>''',
 sky("f3s1", "#6f9fcc", "#cfdde6", "#f2e4c8") + '<clipPath id="f3s1-w"><rect x="66" y="18" width="448" height="156"/></clipPath>')

# s2 After RMK: the briefing room whiteboard with the morning METAR copied across it in red marker (squiggles, not a readable
# report), a fat lopsided box drawn around the end, the capped red marker on the tray, and the hand lettered sign over the light switch.
A["f3s2"] = svg("f3s2", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="186" width="{W}" height="34" fill="#7a6a58"/><rect y="182" width="{W}" height="5" fill="#bfb29c"/>
<rect x="70" y="14" width="420" height="148" rx="4" fill="#9aa4ad"/><rect x="75" y="19" width="410" height="138" fill="{CRM}"/>
<g stroke="{RED}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M96 52h34M140 52q6-6 12 0t12 0t12 0M190 52h46M248 52q6-6 12 0t12 0M286 52h30M326 52h40M378 52q6-6 12 0t12 0t12 0"/>
<path d="M96 82h30M136 82q6-6 12 0t12 0M178 82h40M228 82h24M262 82q6-6 12 0t12 0M300 82h30"/><path d="M346 82h28M384 82q6-6 12 0t12 0M422 82h30"/>
<path d="M96 112h40M146 112q6-6 12 0t12 0"/><path d="M196 112h40M246 112q6-6 12 0M276 112h48"/></g>
<path class="draw" d="M336 66Q470 58 466 96Q464 126 330 124Q180 130 186 102Q184 72 336 66Z" stroke="{RED}" stroke-width="4" fill="none"/>
<rect x="88" y="162" width="384" height="6" rx="2" fill="#8a8f96"/><rect x="150" y="157" width="24" height="6" rx="2" fill="{RED}"/><rect x="174" y="158" width="6" height="4" fill="#e8e6e0"/>
<rect x="530" y="80" width="40" height="58" rx="3" fill="#ecebe6" stroke="#c9ccd1" stroke-width="2"/><rect x="545" y="96" width="10" height="20" rx="2" fill="#d9dde3"/>
<g transform="rotate(-3 550 62)"><rect x="508" y="40" width="86" height="38" fill="#f4e48a"/><g {FONT} font-size="7.5" fill="#2b2b2b" text-anchor="middle"><text x="551" y="54">DO NOT TOUCH</text><text x="551" y="64">THERMOSTAT</text><text x="551" y="73">(RUSS)</text></g>
<rect x="540" y="36" width="22" height="8" fill="#e9dfb0" opacity=".8"/></g>''')

# s3 Twelve hundred: Walt's box of grocery store donuts open on the briefing room table, a red marker lying beside it, and a mug.
A["f3s3"] = svg("f3s3", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect x="0" y="16" width="{W}" height="6" fill="#bfb29c"/>
<rect y="88" width="{W}" height="132" fill="#e6e1d6"/><path d="M0 88H640" stroke="#c9c1b0" stroke-width="3"/>
<path d="M150 112H430L460 206H120Z" fill="#f3e6cc"/><path d="M150 112H430L432 118H148Z" fill="#e0cfa8"/><path d="M150 112L170 40H410L430 112Z" fill="#f6ecd6" stroke="#e0cfa8" stroke-width="2"/>
<rect x="250" y="60" width="80" height="26" rx="3" fill="#c0473b" opacity=".85"/><path d="M262 73h56" stroke="#f3f1ec" stroke-width="3" stroke-linecap="round"/>
{"".join(f'<g transform="translate({x} {y})"><ellipse rx="34" ry="16" fill="#c98a4a"/><ellipse rx="30" ry="13" fill="{c}"/><ellipse rx="9" ry="4" fill="#f3e6cc"/></g>' for x, y, c in ((190, 136, "#f2b6c4"), (270, 136, "#5a3a24"), (350, 136, "#e8d9b8"), (410, 176, "#5a3a24"), (230, 178, "#f3f1ec")))}
<g transform="rotate(14 500 180)"><rect x="470" y="174" width="70" height="12" rx="5" fill="{RED}"/><rect x="540" y="176" width="10" height="8" rx="2" fill="#8f2c24"/></g>
<path d="M60 150h34v32q0 8-8 8H68q-8 0-8-8z" fill="{TEAL}"/><path d="M94 156q10 0 10 8t-10 8" fill="none" stroke="{TEAL}" stroke-width="3.5"/>{steam(68, 140, 2, 12, "#ffffff")}''')

# s7 Sugar on the wing: sunrise on the ramp, Biscuit's wing close up and furred with frost, one clean finger wide stripe wiped
# through it, the strut below, the Front Range catching the first light. The frost glints.
crys = "".join(f'<path d="M{(i*53)%640} {(i*29)%34+104}l{2+i%3} -{1+i%2}" stroke="#ffffff" stroke-width="1.4"/>' for i in range(90))
A["f3s7"] = svg("f3s7", f'''<rect width="{W}" height="{H}" fill="url(#f3s7-sky)"/>{mountains(-4, "#8f8aa8", "#66708a", "#f6dccb")}<rect y="150" width="{W}" height="70" fill="url(#f3s7-ramp)"/>
<path d="M-20 96L660 84V136Q320 150 -20 146Z" fill="#dfe8ee"/><path d="M-20 140Q320 146 660 130V140Q320 160 -20 156Z" fill="#cfdae3"/>
<g class="shine">{crys}</g>
<path d="M350 92L366 92L370 152L352 154Z" fill="#f6f4ee"/><path d="M354 92L360 92L362 152L356 153Z" fill="#ffffff" opacity=".9"/><ellipse cx="362" cy="156" rx="3" ry="4" fill="#ffffff" opacity=".8"/>
<path d="M120 154L300 220" stroke="#c9ccd1" stroke-width="12"/><path d="M124 152L304 218" stroke="#dfe9f0" stroke-width="3" opacity=".8"/>
<path d="M560 150V220" stroke="#c9ccd1" stroke-width="7"/><circle cx="560" cy="214" r="6" fill="none" stroke="#9aa4ad" stroke-width="2"/>''',
 sky("f3s7", "#6d8fb8", "#d8c7c4", "#f2d2b0") + vgrad("f3s7-ramp", (0, "#7d7f86"), (1, "#55595e")))

# s8 Flat on the bottom: Claire's backyard in Parker on a Sunday. The trampoline, Danny's big grill, the patio umbrella still in
# its winter cover, his orange camp chair folded against the back fence, one small sock on the grass, and above the foothills a herd
# of cumulus with bases flat as a shelf. The clouds drift; the grill smokes.
A["f3s8"] = svg("f3s8", f'''<rect width="{W}" height="{H}" fill="url(#f3s8-sky)"/>
<g class="drift">{c3_cumulus(40, 70, .9)}{c3_cumulus(190, 66, 1.1)}{c3_cumulus(360, 70, .8)}{c3_cumulus(500, 68, 1)}</g>
<path d="M0 112L80 96L160 106L240 92L320 104L400 94L480 106L560 96L640 104V130H0Z" fill="#6f7f8a"/>
<rect y="120" width="{W}" height="100" fill="#7fa25e"/><rect y="104" width="{W}" height="40" fill="#b48a5a"/><g stroke="#9a7448" stroke-width="2">{"".join(f'<path d="M{x} 104V144"/>' for x in range(10, 640, 20))}</g>
<g transform="rotate(-8 470 132)"><rect x="456" y="104" width="34" height="44" rx="3" fill="#e8743b"/><path d="M456 116h34M473 104v44" stroke="#c85f2c" stroke-width="2"/></g>
<ellipse cx="220" cy="172" rx="120" ry="22" fill="#2b2f36"/><ellipse cx="220" cy="168" rx="112" ry="18" fill="#3a3f46"/><path d="M110 172l-6 36M330 172l6 36M180 188l-4 26M262 188l4 26" stroke="#6b6f75" stroke-width="4"/>
<ellipse cx="220" cy="168" rx="112" ry="18" fill="none" stroke="#2d4f7a" stroke-width="5"/>
<rect x="514" y="150" width="84" height="44" rx="3" fill="#2b2f36"/><path d="M514 150Q514 120 556 120Q598 120 598 150Z" fill="#3a3f46"/><path d="M536 128h40" stroke="#c9ccd1" stroke-width="4" stroke-linecap="round"/>
<rect x="598" y="148" width="30" height="6" fill="#4a4f56"/><rect x="492" y="148" width="22" height="6" fill="#4a4f56"/><path d="M520 194v18M592 194v18" stroke="#2b2b2b" stroke-width="4"/><circle cx="520" cy="212" r="4" fill="#1e1a18"/><path d="M522 162h72M522 176h72" stroke="#4a4f56" stroke-width="2"/>
<path class="steam" d="M546 116q6-8 0-16M568 114q6-8 0-16" stroke="#d9dde3" stroke-width="2.5" fill="none" opacity=".6"/>
<path d="M392 214V130" stroke="#6b6f75" stroke-width="4"/><path d="M380 70Q392 60 404 70L410 136H374Z" fill="#b9a98e"/><path d="M378 100h28M376 118h32" stroke="#a5957a" stroke-width="2"/>
<path d="M90 206q6-6 10-2l8 2q4 4-2 6h-14z" fill="#f3f1ec"/>''',
 sky("f3s8", "#4f86c0", "#9cc2de", "#dfe9ee"))

# s9 UFO clouds: a calm late May morning on the ramp. Out west over the foothills three smooth gray lenticular clouds stacked like
# plates, not moving. The windsock hangs limp, a Mooney sits at the fuel pump, Biscuit tied down in front.
A["f3s9"] = svg("f3s9", f'''<rect width="{W}" height="{H}" fill="url(#f3s9-sky)"/>
<g fill="#e9edf0" stroke="#c4ccd3" stroke-width="2"><path d="M220 46Q320 26 430 46Q320 56 220 46Z"/><path d="M200 60Q320 38 450 60Q320 72 200 60Z"/><path d="M226 76Q320 58 420 76Q320 86 226 76Z"/></g>
{mountains(20, "#7c87a5", "#5d6c80", "#e8ecf1")}<rect y="146" width="{W}" height="74" fill="url(#f3s9-ramp)"/>
<g transform="translate(470 104) scale(.62)"><path d="M10 40L30 32H90L104 26H110L112 40L100 46H20Z" fill="#dfe3e8"/><path d="M100 26L112 4H120L116 28Z" fill="#dfe3e8"/><path d="M36 32L46 24H66L62 32Z" fill="#2a4a5c"/><path d="M20 42H104" stroke="#3f6a8a" stroke-width="3"/><circle cx="28" cy="52" r="4" fill="#1e1a18"/><circle cx="72" cy="52" r="4.5" fill="#1e1a18"/><path d="M8 30v24" stroke="#3a3d44" stroke-width="2.5"/></g>
<rect x="566" y="116" width="22" height="40" rx="3" fill="#c0473b"/><rect x="570" y="122" width="14" height="10" fill="#e8e6e0"/><path d="M566 136q-24 0-30 6" stroke="#2b2b2b" stroke-width="2" fill="none"/>
<path d="M620 98V156" stroke="#9aa4ad" stroke-width="2.5"/><circle cx="620" cy="98" r="2" fill="#9aa4ad"/><path d="M620 100L626 128L620 129L615 102Z" fill="#e8743b"/><path d="M618 110l6 1M620 120l5 1" stroke="{CRM}" stroke-width="3"/>
<g transform="translate(60 22) scale(1.04)">{biscuit()}</g><path d="M196 150L202 196M122 146L116 198" stroke="#d9d2bf" stroke-width="1.4"/>''',
 sky("f3s9", "#5a8fc4", "#a9c8de", "#e2eaee") + vgrad("f3s9-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s10 Moderate: the floor of the cockpit over hot June wheat east of the airport. Out the windshield the plains turned gold and
# green; down by the rudder pedals the paper coffee cup that jumped out of the side pocket. The horizon bumps.
A["f3s10"] = svg("f3s10", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f3s10-w)"><g class="rock" style="--o:320px 60px"><rect x="-100" y="-100" width="840" height="190" fill="url(#f3s10-sky)"/>{clouds("drift", ".9", ((100, 24, .6), (420, 18, .5)))}
<g transform="translate(0 -40)">{plains(96, "f3s10")}</g></g></g>
<path d="M0 0H640V8Q320 2 0 8Z" fill="#3a3f46"/><path d="M0 0V82L20 8Z M640 0V82L620 8Z" fill="#3a3f46"/>
<path d="M0 76Q320 64 640 76V96H0Z" fill="#26292e"/><rect y="92" width="{W}" height="36" fill="#3a3f46"/>{gauge(250, 110, 13, "asi")}{gauge(286, 110, 13, "ai")}{gauge(322, 110, 13, "alt")}
<rect y="128" width="{W}" height="92" fill="#2a2d31"/><path d="M0 220V150Q80 140 160 146L200 220Z" fill="#4a3c30"/><path d="M640 220V150Q560 140 480 146L440 220Z" fill="#4a3c30"/>
<g fill="#1e2228"><rect x="214" y="150" width="30" height="46" rx="4" transform="rotate(-10 229 173)"/><rect x="262" y="150" width="30" height="46" rx="4" transform="rotate(-10 277 173)"/></g>
<g stroke="#55595e" stroke-width="2"><path d="M220 160h22M220 170h22M268 160h22M268 170h22" transform="rotate(-10 250 165)"/></g>
<g transform="rotate(-82 360 200)">{paper_cup(360, 216, .9)}</g><path d="M326 206q6 3 2 8q-10 4-22 0" fill="#5a3a24" opacity=".7"/>''',
 sky("f3s10", "#4f86c0", "#a9c6da", "#e2e6dc") + '<clipPath id="f3s10-w"><path d="M20 8Q320 0 620 8L640 82V76Q320 64 0 76V82Z"/></clipPath>')

# s11 East wind: a Saturday morning in June under a low gray lid after the front. Jordan's street in Aurora, the near houses plain
# and the street disappearing into gray after about four houses. Porch light off, a newspaper on the walk. The mist drifts.
streetrow = "".join(f'<g opacity="{op}">{c3_house(x, y, w, "#cfc6b4")}</g>' for x, y, w, op in ((20, 168, 150, 1), (200, 150, 110, .7), (340, 136, 80, .42), (450, 126, 56, .22), (540, 120, 40, .1)))
A["f3s11"] = svg("f3s11", f'''<rect width="{W}" height="{H}" fill="url(#f3s11-sky)"/>
<path d="M0 220L250 220L560 118L600 118Z" fill="#8d9296"/><path d="M0 220L250 220L560 118" fill="none"/><rect y="170" width="{W}" height="50" fill="#8fa087" opacity=".7"/>
{streetrow}<path d="M250 220L560 118L600 118L470 220Z" fill="#8a8f92"/><path d="M360 220L578 118" stroke="#e0dcc8" stroke-width="2" stroke-dasharray="10 12" opacity=".7"/>
<rect class="drift" x="-60" y="96" width="760" height="70" fill="#c9cdcf" opacity=".45"/><rect class="drift2" x="-60" y="60" width="760" height="60" fill="#d2d5d6" opacity=".5"/>
<g transform="rotate(-12 130 196)"><rect x="112" y="190" width="38" height="12" rx="5" fill="#e6e1d6"/><rect x="124" y="190" width="6" height="12" fill="#c0473b"/></g>''',
 vgrad("f3s11-sky", (0, "#b3b9bd"), (.6, "#c6cacb"), (1, "#cfd2d1")))

# End, after it passed: Claire's kitchen in Parker. The window faces south over the back fence, the roofs shining wet, the dark
# base lifting off the Palmer Divide and a strip of rinsed blue under it. On the counter Danny's green notebook, a dish towel,
# a kitchen chair pulled up to the glass. Raindrops slide down the pane.
drops = "".join(f'<path d="M{x} {y}v{6+i%3*3}" stroke="#ffffff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>' for i, (x, y) in enumerate(((180, 40), (240, 70), (300, 36), (350, 92), (410, 52), (470, 80), (520, 46), (210, 110), (440, 112), (560, 100))))
A["f3-end"] = svg("f3-end", f'''<rect width="{W}" height="{H}" fill="#e4d9c4"/>
<rect x="130" y="10" width="460" height="152" fill="#c7b9a0"/><g clip-path="url(#f3e-w)"><rect x="136" y="16" width="448" height="140" fill="url(#f3-end-sky)"/>
<path class="drift" d="M100 16H640V58Q560 70 470 62Q380 72 290 62Q200 70 100 60Z" fill="#7a8794" opacity=".85"/>
<path d="M136 104L200 92L270 100L340 88L420 98L500 90L584 100V156H136Z" fill="#5d6c6a"/>
<g fill="#8a8274">{c3_house(150, 150, 90, "#a59a88", "#6b6f72")}{c3_house(300, 146, 80, "#b0a692", "#6b6f72")}{c3_house(470, 150, 96, "#a59a88", "#6b6f72")}</g>
<rect x="136" y="140" width="448" height="16" fill="#9a7a52"/><g stroke="#86683f" stroke-width="2">{"".join(f'<path d="M{x} 140v16"/>' for x in range(140, 584, 14))}</g>
<g class="shine">{drops}</g></g><path d="M360 16V156M136 86H584" stroke="#c7b9a0" stroke-width="6"/>
<rect y="166" width="{W}" height="54" fill="#5a6a72"/><rect y="160" width="{W}" height="10" fill="#d9d4c8"/>
<g transform="rotate(-6 250 176)"><rect x="200" y="158" width="100" height="40" rx="2" fill="#3d6a4a"/><g fill="#f3f1ec" opacity=".85"><rect x="214" y="166" width="30" height="16"/></g><path d="M200 158v40" stroke="#2d4f3a" stroke-width="5"/></g>
<path d="M420 156h70l4 34h-78z" fill="#e6e1d6"/><path d="M420 166h74M420 176h74" stroke="{RED}" stroke-width="3" opacity=".7"/>
<path d="M600 220V120h30v100" stroke="#8a6a48" stroke-width="7" fill="none"/><path d="M596 160h40" stroke="#8a6a48" stroke-width="7"/>''',
 vgrad("f3-end-sky", (0, "#6b7d8e"), (.45, "#8fb5d4"), (.6, "#bcd6e8"), (1, "#e2e6dc")) + '<clipPath id="f3e-w"><rect x="136" y="16" width="448" height="140"/></clipPath>')


# ---------------------------------------------------------------- Chapter 4
# Chapter 4 keys: f4-lesson, f4s2, f4s3, f4s4, f4s5, f4s9, f4s10, f4s11, f4s12, f4-end. June to July: only thin snow left on
# the high peaks, green and gold plains, summer haze.
# Skipped: f4s1 (the sectional taped to the wall repeats the lesson picture, and the number on it is the question), f4s6 (a radio
# call in flight; the panel and kneeboard are already drawn for s3 and s4), f4s7 (a smoke day from a wildfire, and the page shows
# the METAR as a prop), f4s8 (the chat and the TFR are the page's props).

SUMMER = "#d3d9e4"  # the last thin snow on the peaks in summer


def c4_chart(x, y, w, h, key, rot=0):
    """A sectional chart, stylized: pale green terrain, a yellow city splotch, blue airport circles and magenta rings, no copy of
    any real chart and nothing readable."""
    return (f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#e6ead2"/>'
            f'<clipPath id="{key}-c"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath><g clip-path="url(#{key}-c)">'
            f'<path d="M{x} {y+h*.7}q{w*.2} -{h*.2} {w*.4} -{h*.05}t{w*.6} -{h*.1}V{y+h}H{x}Z" fill="#d6dcb4"/>'
            f'<path d="M{x+w*.38} {y+h*.3}q{w*.08} -{h*.12} {w*.16} -{h*.02}q{w*.06} {h*.14} -{w*.04} {h*.24}q-{w*.12} {h*.06} -{w*.12} -{h*.22}z" fill="#f0d36a" opacity=".85"/>'
            f'<g fill="none" stroke="#3f6fb0" stroke-width="1.6"><circle cx="{x+w*.62}" cy="{y+h*.26}" r="{w*.05:.1f}"/><circle cx="{x+w*.46}" cy="{y+h*.62}" r="{w*.035:.1f}"/>'
            f'<circle cx="{x+w*.46}" cy="{y+h*.62}" r="{w*.09:.1f}" stroke-dasharray="4 3"/></g>'
            f'<g fill="none" stroke="#8a4a9a" stroke-width="1.4" opacity=".8"><circle cx="{x+w*.56}" cy="{y+h*.36}" r="{w*.16:.1f}"/><circle cx="{x+w*.56}" cy="{y+h*.36}" r="{w*.28:.1f}"/><circle cx="{x+w*.56}" cy="{y+h*.36}" r="{w*.42:.1f}"/></g>'
            f'<path d="M{x} {y+h*.15}L{x+w} {y+h*.85}" stroke="#8a4a9a" stroke-width="1"/><path d="M{x+w*.1} {y}V{y+h}M{x+w*.85} {y}V{y+h}" stroke="#b9bfa0" stroke-width="1"/></g></g>')


# Lesson: the whole sectional unfolded across the briefing room table, Denver hanging off the edge, its corners weighed down with
# coffee cups, a pencil, and out the window the ramp in July. Only shapes and colors, no real chart detail. The coffee steams.
A["f4-lesson"] = svg("f4-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>
<rect x="420" y="10" width="200" height="90" fill="#bfb29c"/><g clip-path="url(#f4l-w)"><rect x="426" y="16" width="188" height="78" fill="url(#f4-lesson-sky)"/><g transform="translate(290 -8) scale(.6)">{mountains(0, "#7c87a5", "#5d6c80", SUMMER)}</g><rect x="426" y="72" width="188" height="22" fill="#74787b"/>
<g transform="translate(470 48) scale(.26)">{biscuit()}</g></g><path d="M520 16V94M426 55H614" stroke="#bfb29c" stroke-width="5"/>
<path d="M0 112H640V220H0Z" fill="#a77d55"/><path d="M0 112H640" stroke="#8a6444" stroke-width="3"/>
<g transform="translate(0 0)">{c4_chart(60, 104, 500, 140, "f4l", -3)}</g>
<path d="M58 118h32v26q0 7-7 7H65q-7 0-7-7z" fill="{TEAL}"/><path d="M90 124q9 0 9 7t-9 7" fill="none" stroke="{TEAL}" stroke-width="3"/>{steam(66, 110, 2, 12, "#ffffff")}
{paper_cup(536, 140, .8)}
<g transform="rotate(-24 320 184)"><rect x="270" y="180" width="96" height="7" rx="3" fill="#e0b25c"/><path d="M366 180l10 3.5-10 3.5z" fill="#2b2b2b"/></g>''',
 sky("f4-lesson", "#5a8fc4", "#a9c8de", "#e2eaee") + '<clipPath id="f4l-w"><rect x="426" y="16" width="188" height="78"/></clipPath>')

# s2 Ninety days: Abby's side view of the Class B on the briefing room whiteboard in blue marker, a lopsided upside down wedding
# cake that looks like dropped pancakes, with no numbers on it. The marker lines draw in.
A["f4s2"] = svg("f4s2", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="186" width="{W}" height="34" fill="#7a6a58"/><rect y="182" width="{W}" height="5" fill="#bfb29c"/>
<rect x="90" y="14" width="460" height="150" rx="4" fill="#9aa4ad"/><rect x="95" y="19" width="450" height="140" fill="{CRM}"/>
<path d="M150 42Q320 38 490 42L491 70H441L440 90H391L392 112H351L350 140H291L290 112H249L250 90H199L200 70H151Z" fill="#cfe0f0" stroke="#2d6bb0" stroke-width="3" stroke-linejoin="round"/>
<path d="M200 70V42M250 90V42M290 112V42M350 112V42M391 90V42M441 70V42" stroke="#2d6bb0" stroke-width="1.5" stroke-dasharray="4 4" fill="none" opacity=".6"/>
<path d="M120 140H520" stroke="#5a6470" stroke-width="2.5"/><path d="M314 140l6-8 6 8" stroke="#5a6470" stroke-width="2" fill="none"/>
<rect x="110" y="164" width="420" height="6" rx="2" fill="#8a8f96"/><rect x="200" y="159" width="24" height="6" rx="2" fill="#2d6bb0"/>
<g transform="translate(560 120) rotate(30)"><rect x="0" y="0" width="56" height="14" rx="3" fill="#ecebe6"/><path d="M0 0h18v14H0z" fill="#2d6bb0" opacity=".25"/></g>''')

# s3 The veil: Biscuit's radio stack on a calm Sunday morning with the master on. The transponder in its window, its small reply
# light blinking on the test, and beside it a small amber annunciator labeled ADS-B with Marisol's label maker strip under it.
A["f4s3"] = svg("f4s3", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/><rect width="{W}" height="30" fill="url(#f4s3-sky)"/><g transform="translate(0 -96)">{mountains(0, "#7c87a5", "#5d6c80", SUMMER)}</g><path d="M0 24H640V42H0Z" fill="#26292e"/>
<rect y="42" width="{W}" height="140" fill="#3a3f46"/>{six_pack(50, 74, 16, 40)}
<rect x="180" y="52" width="290" height="124" rx="4" fill="#1e2228"/>
<rect x="190" y="60" width="270" height="30" rx="2" fill="#2b3036"/><rect x="200" y="68" width="50" height="12" fill="#58c070" opacity=".7"/><rect x="290" y="68" width="50" height="12" fill="#58c070" opacity=".45"/><circle cx="440" cy="75" r="7" fill="#4a4f56"/>
<rect x="190" y="96" width="270" height="34" rx="2" fill="#2b3036"/><rect x="200" y="104" width="86" height="18" fill="#1a1d20"/>
<text x="243" y="118" text-anchor="middle" font-family="Courier New, Courier, monospace" font-weight="700" font-size="15" fill="#e0b25c">1200</text>
<circle class="glow" cx="300" cy="113" r="3.5" fill="#58c070"/><g fill="#4a4f56"><circle cx="330" cy="113" r="6"/><circle cx="352" cy="113" r="6"/><circle cx="374" cy="113" r="6"/><circle cx="396" cy="113" r="6"/></g><circle cx="436" cy="113" r="8" fill="#4a4f56"/>
<rect x="190" y="136" width="270" height="32" rx="2" fill="#2b3036"/><rect x="200" y="144" width="40" height="10" fill="#58c070" opacity=".45"/><circle cx="440" cy="152" r="6" fill="#4a4f56"/>
<rect x="494" y="90" width="60" height="30" rx="3" fill="#15181c"/><rect class="glow" x="500" y="96" width="48" height="18" rx="2" fill="#f0a030"/>
<text x="524" y="109" text-anchor="middle" {FONT} font-size="9" fill="#3a2410">ADS-B</text>
<rect x="500" y="126" width="48" height="12" fill="#f3f1ec"/><text x="524" y="135" text-anchor="middle" font-family="Courier New, Courier, monospace" font-weight="700" font-size="8.5" fill="#1e1a18">FAULT</text>
<rect y="182" width="{W}" height="38" fill="#2a2d31"/><path d="M0 220V196Q80 186 180 190L196 220Z M640 220V196Q560 186 460 190L444 220Z" fill="#5a4a3c"/>''',
 sky("f4s3", "#5a8fc4", "#a9c8de", "#e2eaee"))

# s4 Ground, Cessna: radio day. Jordan's kneeboard with the ATIS jotted at the top and a script under it, crossed out and written
# again, the yoke's left horn with the push to talk switch under her thumb's spot, and the ramp out the windshield.
A["f4s4"] = svg("f4s4", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/><rect width="{W}" height="64" fill="url(#f4s4-sky)"/><g transform="translate(0 -60)">{mountains(0, "#7c87a5", "#5d6c80", SUMMER)}</g>
<rect y="48" width="{W}" height="16" fill="#74787b"/><g transform="translate(470 22) scale(.2)" opacity=".85"><path d="M10 40L30 32H90L104 26H110L112 40L100 46H20Z" fill="#e8e6e0"/><path d="M100 26L112 4H120L116 28Z" fill="#e8e6e0"/></g>
<path d="M0 58Q320 48 640 58V72H0Z" fill="#26292e"/><rect y="70" width="{W}" height="60" fill="#3a3f46"/>{gauge(80, 100, 16, "asi")}{gauge(124, 100, 16, "ai")}{gauge(168, 100, 16, "alt")}
<rect y="130" width="{W}" height="90" fill="#2a2d31"/>
<g transform="translate(150 196)"><path d="M-70 -4Q-70 8 -56 8H56Q70 8 70 -4V-32Q70 -40 62 -40Q54 -40 54 -32V-12H-54V-32Q-54 -40 -62 -40Q-70 -40 -70 -32Z" fill="#1e2228"/>
<rect x="-16" y="-16" width="32" height="20" rx="5" fill="#2b2f36"/><rect x="-68" y="-38" width="12" height="7" rx="2" fill="#8a2c24"/><rect x="-66" y="-30" width="8" height="16" rx="3" fill="#3a3f46"/></g>
<path d="M150 220V200" stroke="#1e2228" stroke-width="16"/>
<g transform="rotate(-5 460 170)"><rect x="370" y="104" width="180" height="140" rx="6" fill="#2b2f36"/><rect x="380" y="114" width="160" height="130" fill="#f6f4ee"/><rect x="430" y="106" width="60" height="12" rx="3" fill="#9aa4ad"/>
<g stroke="#5a6470" stroke-width="2" fill="none" stroke-linecap="round"><path d="M392 134q6-4 12 0t12 0M424 134h30M462 134q5-4 10 0t10 0"/><path d="M392 148h40M440 148q6-4 12 0t10 0"/></g>
<path d="M386 158H534" stroke="#c9ccd1" stroke-width="1.5"/>
<g stroke="#2d4f7a" stroke-width="2" fill="none" stroke-linecap="round"><path d="M392 172h50M450 172q6-4 12 0t14 0M392 184h70"/><path d="M392 204h44M444 204q6-4 12 0t12 0M392 216h66M466 216h30"/></g>
<path d="M388 170L500 188M388 188L500 170" stroke="{RED}" stroke-width="2.2"/></g>''',
 sky("f4s4", "#5a8fc4", "#a9c8de", "#e2eaee"))

# s5 Monitor: holding short of 35R at Alpha. Seen over Biscuit's nose, the hold short marking, two solid yellow lines on this side
# and two dashed beyond, the empty runway with its edge running off toward the mountains, the sign beside the taxiway.
A["f4s5"] = svg("f4s5", f'''<rect width="{W}" height="{H}" fill="url(#f4s5-sky)"/>{clouds()}{mountains(4, "#7c87a5", "#5d6c80", SUMMER)}
<rect y="130" width="{W}" height="90" fill="#a3a874"/>
<path d="M-60 220L180 132H460L700 220Z" fill="#5f6365"/><path d="M180 132H460" stroke="#f3f1ec" stroke-width="1.5"/>
<path d="M320 134V220" stroke="#f3f1ec" stroke-width="3" stroke-dasharray="14 12"/>
<path d="M-80 220L200 150H440L720 220" fill="none"/>
<g stroke="#e8c23a"><path d="M40 196H600" stroke-width="4"/><path d="M50 188H590" stroke-width="4"/><path d="M60 178H580" stroke-width="4" stroke-dasharray="16 10"/><path d="M68 170H572" stroke-width="4" stroke-dasharray="16 10"/></g>
<rect x="560" y="140" width="64" height="22" fill="#c0473b"/><text x="592" y="156" text-anchor="middle" {FONT} font-size="12" fill="#ffffff">35R</text><path d="M570 162v14M614 162v14" stroke="#6b6f75" stroke-width="3"/>
<path d="M0 220Q320 206 640 220Z" fill="#e8e6e0"/><path d="M290 220Q320 200 350 220Z" fill="#d9dde3"/>''',
 sky("f4s5", "#5a8fc4", "#a9c8de", "#e2eaee"))

# s9 Flight following: a dual cross country the long way around the west side of Denver on a clear July Saturday. From the left
# seat, the foothills on the left, the city and its downtown towers off to the right in summer haze, the plains green and gold.
towers = "".join(f'<rect x="{x}" y="{118-h}" width="{w}" height="{h}" fill="{c}"/>' for x, w, h, c in ((470, 10, 26, "#8792a4"), (482, 8, 36, "#7a879a"), (492, 12, 30, "#8a96a8"), (506, 7, 42, "#76849a"), (515, 10, 24, "#8792a4"), (527, 9, 32, "#7f8ca0")))
A["f4s9"] = svg("f4s9", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f4s9-w)"><rect width="{W}" height="170" fill="url(#f4s9-sky)"/>{clouds("drift", ".9", ((200, 30, .6), (480, 20, .5)))}
<path d="M0 60L40 70L80 54L130 80L170 96L210 112L240 118V170H0Z" fill="#6f7f72"/><path d="M0 92L60 96L120 108L180 120L240 124V170H0Z" fill="#5f7360"/>
<rect x="200" y="116" width="440" height="60" fill="#b0b47e"/><path d="M200 118H640" stroke="#c9c8a0" stroke-width="2"/>{towers}
<rect x="380" y="120" width="260" height="10" fill="#a9a28a" opacity=".8"/><path d="M220 140Q320 130 400 152T640 150" stroke="#9aa0a2" stroke-width="2" fill="none"/>
<rect x="0" y="90" width="640" height="44" fill="url(#f4s9-haze)"/></g>
<path d="M0 0H640V10Q320 2 0 10Z" fill="#3a3f46"/><path d="M0 0V160L22 10Z M640 0V160L618 10Z" fill="#3a3f46"/>
<path d="M0 156Q320 142 640 156V176H0Z" fill="#26292e"/><rect y="172" width="{W}" height="48" fill="#3a3f46"/>
<g transform="translate(0 -4)">{gauge(260, 200, 14, "asi")}{gauge(296, 200, 14, "ai")}{gauge(332, 200, 14, "alt")}</g>
<rect x="420" y="180" width="140" height="34" rx="4" fill="#1e2228"/><rect x="428" y="188" width="124" height="18" rx="2" fill="#2b3036"/><rect x="434" y="193" width="30" height="7" fill="#58c070" opacity=".75"/>''',
 sky("f4s9", "#5a8fc4", "#a9c6da", "#e6e2d4") + '<linearGradient id="f4s9-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e2d6" stop-opacity="0"/><stop offset=".6" stop-color="#e8e2d6" stop-opacity=".45"/><stop offset="1" stop-color="#e8e2d6" stop-opacity="0"/></linearGradient>' + '<clipPath id="f4s9-w"><path d="M22 10Q320 0 618 10L640 160V156Q320 142 0 156V160Z"/></clipPath>')

# s10 Steady red: Centennial's control tower seen from the downwind for 35R on a clear morning, the cab windows catching the light
# and one point of light from the cab. The light glows steady (the text names its color; nothing here says what it means).
A["f4s10"] = svg("f4s10", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f4s10-w)"><rect width="{W}" height="200" fill="url(#f4s10-sky)"/>{clouds("drift", ".9", ((60, 26, .6), (480, 34, .5)))}<g transform="translate(0 30)">{mountains(0, "#7c87a5", "#5d6c80", SUMMER)}</g>
<rect y="150" width="{W}" height="60" fill="#a9ac80"/><path d="M0 172L640 150V158L0 182Z" fill="#6b6f72"/><path d="M0 177L640 154" stroke="#f3f1ec" stroke-width="1" stroke-dasharray="8 8"/>
<g fill="#b9b2a0"><rect x="400" y="136" width="70" height="20"/><rect x="480" y="140" width="50" height="14"/></g>
<rect x="330" y="76" width="16" height="82" fill="#cfc8b6"/><rect x="326" y="152" width="24" height="6" fill="#b9b2a0"/>
<path d="M318 64H358L354 78H322Z" fill="#3a4a54"/><path d="M322 66H354" stroke="#8fb0c8" stroke-width="5"/><rect x="316" y="58" width="44" height="7" rx="2" fill="#cfc8b6"/><path d="M338 58V48" stroke="#9aa4ad" stroke-width="2"/>
<circle class="glow" cx="330" cy="72" r="9" fill="#ff5a4a" opacity=".35"/><circle cx="330" cy="72" r="3" fill="#ff5a4a"/></g>
<path d="M0 0H640V12Q320 4 0 12Z" fill="#3a3f46"/><path d="M0 0V196L22 12Z M640 0V196L618 12Z" fill="#3a3f46"/>
<path d="M600 12L580 200" stroke="#3a3f46" stroke-width="12"/>
<path d="M0 196Q320 184 640 196V220H0Z" fill="#26292e"/>''',
 sky("f4s10", "#5a8fc4", "#a9c8de", "#e2eaee") + '<clipPath id="f4s10-w"><path d="M22 12Q320 2 618 12L640 196Q320 184 0 196Z"/></clipPath>')

# s11 A phone number: a summer evening in Hangar Six, still daylight through the door. On the workbench Walt's safety meeting
# pamphlet with NASA on the front, Jordan's logbook closed beside it, his reading glasses folded on top.
A["f4s11"] = svg("f4s11", f'''<rect width="{W}" height="{H}" fill="#6f7d88"/>{"".join(f'<path d="M{x} 0V100" stroke="#56636d" stroke-width="2"/>' for x in range(0, 640, 14))}
<rect x="430" y="0" width="210" height="100" fill="#2e3a42"/><g clip-path="url(#f4s11-d)"><rect x="436" y="0" width="204" height="100" fill="url(#f4s11-sky)"/><g transform="translate(300 -40) scale(.6)">{mountains(0, "#8a8aa6", "#66708a", SUMMER)}</g><rect x="436" y="78" width="204" height="22" fill="#7b7f80"/></g>
<rect y="94" width="{W}" height="12" fill="#5a4a3c"/><rect y="106" width="{W}" height="114" fill="#8a7158"/><g stroke="#7a634c" stroke-width="1.5" opacity=".7"><path d="M0 140H640M0 180H640"/></g>
<g transform="rotate(-5 250 160)"><rect x="180" y="118" width="130" height="92" fill="#f6f4ee"/><rect x="180" y="118" width="130" height="26" fill="#1f3f7a"/>
<text x="245" y="137" text-anchor="middle" {FONT} font-size="15" fill="#ffffff">NASA</text><g stroke="#9aa4ad" stroke-width="3" stroke-linecap="round"><path d="M194 160h90M194 172h100M194 184h70M194 196h86"/></g></g>
<g transform="rotate(6 410 166)"><rect x="350" y="128" width="120" height="78" rx="3" fill="#2d4f7a"/><rect x="350" y="128" width="10" height="78" fill="#1d2f4a"/><rect x="380" y="150" width="64" height="16" fill="#e8e6e0" opacity=".85"/></g>
<g fill="none" stroke="#2b2b2b" stroke-width="2.5"><circle cx="392" cy="122" r="11"/><circle cx="420" cy="122" r="11"/><path d="M403 122h6M381 120l-12 -6M431 120l12 -6"/></g>
<path d="M80 170h30v24q0 6-6 6H86q-6 0-6-6z" fill="{TEAL}"/><path d="M110 176q8 0 8 6t-8 6" fill="none" stroke="{TEAL}" stroke-width="3"/>''',
 sky("f4s11", "#6f96c4", "#b9cde0", "#efe0c8") + '<clipPath id="f4s11-d"><rect x="436" y="0" width="204" height="100"/></clipPath>')

# s12 Seven thousand eight hundred: climbing out east on a clear calm Saturday, out the left side window under the high wing and
# strut, the reservoir too blue for Colorado among the suburbs and green. The view rocks gently. No instruments in the frame.
A["f4s12"] = svg("f4s12", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f4s12-w)"><g class="rock" style="--o:320px 110px"><rect x="-100" y="-100" width="840" height="400" fill="url(#f4s12-sky)"/>{clouds("drift", ".9", ((420, 40, .7), (560, 60, .5)))}
<rect x="-100" y="96" width="840" height="200" fill="#9aa86e"/>
<g fill="#b8ad94" opacity=".8">{"".join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}"/>' for x, y, w, h in ((-20, 100, 160, 14), (180, 98, 120, 12), (420, 100, 200, 16), (-20, 150, 120, 30), (480, 150, 180, 34)))}</g>
<path d="M150 130Q190 108 270 112Q360 110 400 128Q420 150 360 166Q290 180 220 170Q150 160 150 130Z" fill="#2f86c8"/><path d="M190 132Q250 118 330 124" stroke="#6fb4e4" stroke-width="3" fill="none" opacity=".7"/>
<path d="M140 150Q130 170 160 190" stroke="#7e9460" stroke-width="10" fill="none"/></g>
<path d="M0 0H640V36Q320 50 0 44Z" fill="#e8e6e0"/><path d="M0 40Q320 46 640 32V36Q320 50 0 44Z" fill="#c9ccd1"/><path d="M60 44L240 220" stroke="#c9ccd1" stroke-width="10"/></g>
<path d="M0 0V220H22V20Q320 6 618 20V220H640V0Z" fill="#3a3f46"/><path d="M22 200H618V220H22Z" fill="#3a3f46"/>''',
 sky("f4s12", "#4f86c0", "#a9c6da", "#e6e2d4") + '<clipPath id="f4s12-w"><path d="M22 20Q320 6 618 20V200H22Z"/></clipPath>')

# End, his rule and hers: Biscuit's right seat after the flight. Danny's old sectional folded soft as cloth with a coffee ring,
# Jordan's newer chart beside it, and her kneeboard with the strip of blue tape and three new lines in her small handwriting
# (squiggles only). Afternoon light through the windshield.
A["f4-end"] = svg("f4-end", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f4e-w)"><rect width="{W}" height="60" fill="url(#f4-end-sky)"/><g transform="translate(0 -64)">{mountains(0, "#7c87a5", "#5d6c80", SUMMER)}</g><rect y="44" width="{W}" height="16" fill="#74787b"/></g>
<path d="M0 50Q320 40 640 50V62H0Z" fill="#26292e"/><rect y="62" width="{W}" height="54" fill="#3a3f46"/>{gauge(470, 88, 17, "asi")}{gauge(512, 88, 17, "ai")}{gauge(554, 88, 17, "alt")}
<path d="M0 220V140Q120 116 320 122Q520 116 640 140V220Z" fill="#5a4a3c"/>
<g transform="rotate(-8 150 170)"><rect x="80" y="128" width="150" height="84" fill="#e6ead2"/><path d="M130 128v84M180 128v84M80 170h150" stroke="#c9ccb0" stroke-width="2"/>
<path d="M90 150q30-14 60 0t70-6" stroke="#3f6fb0" stroke-width="1.5" fill="none"/><circle cx="196" cy="190" r="14" fill="none" stroke="#a8875a" stroke-width="3" opacity=".6"/><path d="M90 196L150 140" stroke="#5a6470" stroke-width="1" opacity=".7"/></g>
<g transform="rotate(4 290 176)"><rect x="240" y="136" width="96" height="70" fill="#f0f2e0"/><rect x="240" y="136" width="96" height="16" fill="#2d6bb0"/></g>
<g transform="rotate(-4 470 178)"><rect x="390" y="128" width="160" height="100" rx="6" fill="#2b2f36"/><rect x="400" y="138" width="140" height="90" fill="#f6f4ee"/>
<rect x="408" y="146" width="44" height="12" fill="#4f8fd0"/>
<path class="draw" d="M410 172q6-4 12 0t12-1t12 1h20M410 186q6-4 12 0t12 0h30M410 200q6-4 12 0t12-1t12 1t12 0" stroke="#23395b" stroke-width="2" fill="none"/></g>''',
 sky("f4-end", "#5f8fb8", "#a9c6da", "#e6dcc4") + '<clipPath id="f4e-w"><rect width="640" height="60"/></clipPath>')


# ---------------------------------------------------------------- Chapter 5
# Chapter 5 keys: f5-lesson, f5s2, f5s3, f5s4, f5s6, f5s7, f5s8, f5s9, f5s12, f5-end. August: hazy hot sky, only a trace of snow left on
# the peaks, brown plains. Skipped: f5s1 (the page shows the KAPA weather lines as a prop, and the answer is a number), f5s5 (the page
# shows the POH takeoff table as a prop), f5s10 (Russ's loading sheet is the prop), f5s11 (the one object it turns on, the mixture knob
# pushed full rich, is the answer).

def c5_sky(key):
    return sky(key, "#6d9cc4", "#b7cfdc", "#ece4cc")


def c5_mtn(dy=0):
    return mountains(dy, "#8b94ae", "#6d7888", "#b9c0d2")


def c5_shimmer(y0, x0=0, x1=640, n=3):
    d = "".join(f'M{x0} {y0+i*7}q20-4 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0' for i in range(n))
    return f'<path class="shine" d="{d}" transform="translate({x0} 0) scale({(x1-x0)/640:.3f} 1) translate({-x0} 0)" stroke="#fff6dc" stroke-width="1.2" fill="none" opacity=".22"/>'


def c5_shaded(tr):
    """Biscuit with the silver sunshade up in the windshield (same 200 unit box as biscuit())."""
    return (f'<g transform="{tr}">{biscuit()}<path d="M60 89L74 78H82L74 93Z" fill="#dfe3e8"/><path d="M63 88L74 80M66 90L77 81M69 92L79 83" stroke="#b9bec4" stroke-width=".8"/>'
            f'<path d="M108 80H125L120 93H108Z" fill="#dfe3e8"/></g>')


def c5_lines(x, y, n, w, gap=10, col="#9aa4ad", sw=2.4):
    return f'<g stroke="{col}" stroke-width="{sw}" stroke-linecap="round">' + "".join(f'<path d="M{x} {y+i*gap}h{w-(i*13)%(w//3)}"/>' for i in range(n)) + '</g>'


A = A  # noqa (fragment runs inside scene_art_pilot's namespace)

# Lesson: the briefing room at eight in the morning, the window air conditioner losing, and Biscuit's POH open to Section 5 with
# the tape on its spine and Danny's pencil box around one row of the takeoff table (rows drawn as squiggles). The ramp outside
# already shimmers; the AC ribbons flutter.
rows = "".join(f'<path d="M352 {120+i*9}h40" stroke="#9aa4ad" stroke-width="2"/>' + "".join(f'<path d="M{402+c*26} {120+i*9}h16" stroke="#b9c0c6" stroke-width="2"/>' for c in range(4)) for i in range(8))
A["f5-lesson"] = svg("f5-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>
<rect x="26" y="18" width="220" height="130" fill="#bfb29c"/><g clip-path="url(#f5l-w)"><rect x="32" y="24" width="208" height="118" fill="url(#f5-lesson-sky)"/>
<g transform="translate(-60 -14) scale(.8) translate(0 40)">{c5_mtn()}</g><rect x="32" y="96" width="208" height="46" fill="#8a8a84"/>
{c5_shaded("translate(70 50) scale(.5)")}{c5_shimmer(104, 32, 240)}</g>
<rect x="40" y="104" width="190" height="44" rx="3" fill="#c9ccd1"/><g stroke="#9aa4ad" stroke-width="2">{"".join(f'<path d="M{52+i*8} 112v28"/>' for i in range(14))}</g>
<g class="glow" fill="#e8f1f6">{"".join(f'<path d="M{60+i*30} 148l3 16-6 0z"/>' for i in range(5))}</g><rect x="186" y="112" width="34" height="10" rx="2" fill="#7a7f86"/>
<path d="M136 24V104M32 70H240" stroke="#bfb29c" stroke-width="5"/>
<rect x="420" y="20" width="180" height="70" rx="3" fill="#9aa4ad"/><rect x="424" y="24" width="172" height="62" fill="{CRM}"/>{c5_lines(436, 40, 3, 120, 14, "#9aa4ad", 3)}
<rect y="170" width="{W}" height="50" fill="#a77d55"/><path d="M0 170H640" stroke="#8a6444" stroke-width="3"/>
<g transform="rotate(-3 440 160)"><path d="M318 104Q380 98 440 108V202Q380 194 318 200Z" fill="#f6f4ee"/><path d="M440 108Q500 98 562 104V200Q500 194 440 202Z" fill="#efece4"/>
<path d="M440 108V202" stroke="#c4b7a0" stroke-width="5"/><path d="M437 106V204" stroke="#e8eef2" stroke-width="2" opacity=".8"/>
<g stroke="#9aa4ad" stroke-width="2.4" stroke-linecap="round"><path d="M330 120h90M330 132h70M330 144h96M330 156h60M330 168h84M330 180h72"/></g>
<g transform="translate(108 0)">{rows}</g><rect x="456" y="172" width="98" height="12" fill="none" stroke="#5a5f66" stroke-width="1.4"/>
<text x="536" y="196" text-anchor="middle" font-family="Arial" font-size="7" font-style="italic" fill="#5a5f66">AUGUST</text></g>
<g transform="rotate(-8 150 196)"><rect x="96" y="172" width="110" height="60" fill="#f4e48a"/><path d="M96 172h110" stroke="{RED}" stroke-width="3"/>{c5_lines(104, 186, 3, 80, 10, "#9aa4ad", 2.2)}</g>
<g transform="rotate(20 600 190)"><rect x="560" y="186" width="80" height="6" rx="2" fill="#e0b25c"/><path d="M640 186l8 3-8 3z" fill="#2b2b2b"/></g>''',
 c5_sky("f5-lesson") + '<clipPath id="f5l-w"><rect x="32" y="24" width="208" height="118"/></clipPath>')

# s2 Thirty one degrees above standard: one o'clock on the hangar row. The round dial thermometer screwed to the sunny corrugated wall,
# its needle well up toward the hot end, and the ramp beyond wobbling in heat shimmer with Biscuit under her sunshade.
corr5 = "".join(f'<path d="M{x} 0V176" stroke="#c2c8cc" stroke-width="2"/>' for x in range(6, 270, 11))
ticks5 = "".join(f'<path d="M140 48v{9 if i % 5 == 0 else 5}" transform="rotate({-135+i*9} 140 100)"/>' for i in range(31))
A["f5s2"] = svg("f5s2", f'''<rect width="{W}" height="{H}" fill="url(#f5s2-sky)"/><circle class="glow" cx="560" cy="34" r="34" fill="#fff6d8" opacity=".6"/><circle cx="560" cy="34" r="16" fill="#fffbea"/>
{c5_mtn(6)}<rect y="146" width="{W}" height="74" fill="url(#f5s2-ramp)"/>
{c5_shaded("translate(380 52) scale(.8)")}<path d="M470 140L474 166M412 138L408 166" stroke="#d9d2bf" stroke-width="1.3"/>
{c5_shimmer(152, 280, 640, 2)}
<rect width="280" height="186" fill="#dfe3e6"/>{corr5}<rect x="0" y="176" width="280" height="10" fill="#b9bfc4"/><path d="M280 0V186" stroke="#9aa6b1" stroke-width="6"/>
<rect width="280" height="186" fill="#fff4d8" opacity=".18"/>
<circle cx="140" cy="100" r="62" fill="#5a6470"/><circle cx="140" cy="100" r="56" fill="{CRM}"/>
<path d="M140 100m-46 30a52 52 0 0 1 0 -60" stroke="#7fb6e2" stroke-width="7" fill="none" opacity=".7"/><path d="M140 100m46 -30a52 52 0 0 1 0 60" stroke="{RED}" stroke-width="7" fill="none" opacity=".55"/>
<g stroke="{DK}" stroke-width="1.6">{ticks5}</g>
<text x="140" y="140" text-anchor="middle" {FONT} font-size="11" fill="{DK}">°C</text>
<g transform="rotate(68 140 100)"><path d="M137 106L140 56L143 106Z" fill="{RED}"/></g><circle cx="140" cy="100" r="5" fill="{DK}"/>
<path d="M98 66Q130 44 172 54" stroke="#ffffff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
<g fill="#7a8792"><circle cx="86" cy="100" r="2.5"/><circle cx="194" cy="100" r="2.5"/></g>''',
 c5_sky("f5s2") + vgrad("f5s2-ramp", (0, "#8a8a84"), (1, "#5c5f60")))

# s3 The old sheet: Marisol's bench in Hangar Six, a carburetor in pieces on a red shop towel, and Danny's index card in its plastic
# sleeve laid next to it, his BISCUIT W&B heading over a column of squiggles and a small smiley face. The open door glows with August.
A["f5s3"] = svg("f5s3", f'''<rect width="{W}" height="{H}" fill="#24323b"/>{"".join(f'<path d="M{x} 0V150" stroke="#1d2a33" stroke-width="2"/>' for x in range(8, 640, 14))}
<rect x="440" y="10" width="200" height="140" fill="url(#f5s3-sky)"/><g clip-path="url(#f5s3-d)">{c5_mtn(30)}<rect x="440" y="120" width="200" height="30" fill="#8a8a84"/></g><rect x="434" y="10" width="8" height="140" fill="#3a4a54"/>
<rect x="20" y="20" width="300" height="110" fill="#8a6a48"/><g fill="#6b5034">{"".join(f'<circle cx="{34+(i%14)*20}" cy="{32+(i//14)*20}" r="2"/>' for i in range(70))}</g>
<g stroke="#c9ccd1" stroke-width="5" stroke-linecap="round"><path d="M60 40v40M90 44v34M140 40l20 40"/></g><path d="M220 40h40v20h-40z" fill="#b23a30"/><circle cx="290" cy="70" r="14" fill="none" stroke="#c9ccd1" stroke-width="4"/>
<rect y="150" width="{W}" height="70" fill="#6b5a4a"/><rect y="144" width="{W}" height="10" fill="#85705c"/>
<path d="M60 160L250 154L262 214L48 218Z" fill="#b23a30"/><path d="M60 160L250 154" stroke="#8f2c24" stroke-width="2"/>
<ellipse cx="110" cy="184" rx="30" ry="18" fill="#9aa4ad"/><ellipse cx="110" cy="180" rx="22" ry="11" fill="#6b6f75"/>
<rect x="160" y="170" width="40" height="22" rx="4" fill="#c9ccd1"/><circle cx="216" cy="200" r="7" fill="#d9b04a"/><circle cx="234" cy="176" r="4" fill="#d9dde3"/>
<g fill="#d9dde3"><rect x="78" y="204" width="18" height="4" rx="2"/><rect x="140" y="206" width="12" height="4" rx="2"/><rect x="176" y="200" width="20" height="4" rx="2"/></g>
<g transform="rotate(5 420 186)"><rect x="330" y="150" width="170" height="74" rx="4" fill="#eef5f8" opacity=".55" stroke="#c9d6de" stroke-width="2"/>
<rect x="338" y="156" width="154" height="66" fill="#f6f1df"/><path d="M338 172h154" stroke="#d07a7a" stroke-width="1.2"/>
<text x="346" y="168" {FONT} font-size="10" fill="#2b2b2b">BISCUIT W&amp;B</text>
{c5_lines(346, 182, 4, 96, 9, "#5a5f66", 1.8)}<circle cx="470" cy="208" r="6" fill="none" stroke="#5a5f66" stroke-width="1.4"/><path d="M467 210q3 3 6 0" stroke="#5a5f66" stroke-width="1.2" fill="none"/>
<path class="shine" d="M336 154l50 0-40 60z" fill="#ffffff" opacity=".5"/></g>''',
 c5_sky("f5s3") + '<clipPath id="f5s3-d"><rect x="440" y="10" width="200" height="140"/></clipPath>')

# s4 Two of us and forty gallons: the briefing room table, the blank weight and balance worksheet with Abby's pencil on it, and what
# the afternoon is carrying: two flight bags and a gallon jug of water, sweating.
A["f5s4"] = svg("f5s4", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect x="440" y="16" width="170" height="96" fill="#bfb29c"/><rect x="446" y="22" width="158" height="84" fill="url(#f5s4-sky)"/>
<g clip-path="url(#f5s4-w)"><g transform="translate(300 0) scale(.6) translate(0 40)">{c5_mtn()}</g><rect x="446" y="88" width="158" height="18" fill="#8a8a84"/></g><path d="M525 22V106M446 64H604" stroke="#bfb29c" stroke-width="4"/>
<rect y="124" width="{W}" height="96" fill="#a77d55"/><path d="M0 124H640" stroke="#8a6444" stroke-width="3"/>
<g transform="rotate(-4 250 170)"><rect x="170" y="130" width="170" height="86" fill="#f6f4ee"/><rect x="170" y="130" width="170" height="12" fill="#2d4f7a"/>
<g stroke="#b9c4cc" stroke-width="1">{"".join(f'<path d="M176 {154+i*10}H334"/>' for i in range(6))}<path d="M236 146V214M280 146V214"/></g>
{c5_lines(180, 150, 6, 46, 10, "#9aa4ad", 2)}</g>
<g transform="rotate(14 300 200)"><rect x="250" y="196" width="96" height="6" rx="2" fill="#e0b25c"/><path d="M346 196l9 3-9 3z" fill="#2b2b2b"/></g>
<path d="M30 150Q30 92 70 88H130Q150 90 150 150V200H30Z" fill="{NAVY}"/><path d="M58 88Q60 62 90 62Q120 62 122 88" stroke="#1d2f4a" stroke-width="6" fill="none"/><path d="M30 130H150" stroke="#e0b25c" stroke-width="3"/>
<path d="M370 120H470Q484 120 484 134V204H360V132Q360 120 370 120Z" fill="{MAR}"/><path d="M396 120V106H448V120" stroke="#5a1f29" stroke-width="6" fill="none"/><path d="M360 160H484" stroke="#5a1f29" stroke-width="3"/>
<path d="M520 128h56v12l6 8v56q0 8-8 8h-52q-8 0-8-8v-56l6-8z" fill="#dbeef7" opacity=".75" stroke="#a9c8d8" stroke-width="2"/><rect x="536" y="118" width="24" height="12" rx="3" fill="#2d6bb0"/>
<path d="M518 160h64v44q0 8-8 8h-48q-8 0-8-8z" fill="#9fcbe6" opacity=".6"/><path d="M570 136v60" stroke="#ffffff" stroke-width="4" opacity=".6" stroke-linecap="round"/>
<g class="shine" fill="#ffffff"><circle cx="530" cy="176" r="2"/><circle cx="560" cy="190" r="1.6"/><circle cx="544" cy="198" r="2.2"/></g>''',
 c5_sky("f5s4") + '<clipPath id="f5s4-w"><rect x="446" y="22" width="158" height="84"/></clipPath>')

# s6 Where she quits: 12:50 on the ramp. Biscuit tied down with the sunshade in her windshield and a tie down rope coiled hot on the
# concrete; two rows over a small figure hoses off a V tail Bonanza. Heat comes off the ramp in sheets.
A["f5s6"] = svg("f5s6", f'''<rect width="{W}" height="{H}" fill="url(#f5s6-sky)"/><circle class="glow" cx="90" cy="30" r="30" fill="#fff6d8" opacity=".6"/><circle cx="90" cy="30" r="14" fill="#fffbea"/>{clouds(pts=((300, 24, .6),))}
{c5_mtn(4)}<rect y="132" width="{W}" height="88" fill="url(#f5s6-ramp)"/>
<g transform="translate(420 108) scale(.9)" opacity=".85"><path d="M0 12L14 6H70L80 2L86 8L80 13L60 16H10Z" fill="#e8e6e0"/><path d="M76 6L94 -6M76 6L92 14" stroke="#e8e6e0" stroke-width="4" stroke-linecap="round"/>
<path d="M18 13L70 15" stroke="#c9ccd1" stroke-width="10" stroke-linecap="round"/><path d="M26 6L32 1H48L46 7Z" fill="#2a4a5c"/><circle cx="20" cy="22" r="3" fill="#1e1a18"/><circle cx="50" cy="22" r="3" fill="#1e1a18"/></g>
<g transform="translate(518 102)" fill="#3a3f46"><circle cx="0" cy="0" r="4"/><path d="M-4 5h8l2 20h-12z"/><path d="M4 9l10 6" stroke="#3a3f46" stroke-width="3"/></g>
<path class="shine" d="M532 112q-10 6-22 4" stroke="#bfe0f2" stroke-width="2" fill="none"/><rect x="530" y="122" width="12" height="12" fill="#3f6a8a"/>
{c5_shaded("translate(120 -10) scale(1.15)")}<path d="M246 140L250 204M178 136L170 204" stroke="#d9d2bf" stroke-width="1.6"/>
<path d="M320 206q20-8 40 0t-20 6q-30 2-20-6z" fill="none" stroke="#d9d2bf" stroke-width="3"/><path d="M360 206q18 4 36-2" stroke="#d9d2bf" stroke-width="3" fill="none"/>
{c5_shimmer(150, 0, 640, 2)}''',
 c5_sky("f5s6") + vgrad("f5s6-ramp", (0, "#8f8d86"), (1, "#5a5d5e")))

# s7 Twenty feet: over Biscuit's nose off 35L, the shorter runway. Plenty of concrete left ahead, and past its end the fence, a road and
# a business park of beige roofs cooking in the sun. The stall horn and the drama stay out; this is just what she was looking at.
A["f5s7"] = svg("f5s7", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f5s7-w)"><rect width="{W}" height="120" fill="url(#f5s7-sky)"/><g transform="translate(0 -30)">{c5_mtn()}</g>
<rect y="92" width="{W}" height="130" fill="#b9a77f"/><rect y="92" width="{W}" height="10" fill="#a8956c"/>
<g fill="#d8cdb4">{"".join(f'<rect x="{x}" y="{y}" width="{w}" height="7"/>' for x, y, w in ((60, 84, 70), (150, 86, 50), (420, 84, 90), (530, 86, 60), (230, 82, 40)))}</g>
<path d="M0 98H640" stroke="#6b6f75" stroke-width="2"/><path d="M0 102H640" stroke="#9aa4ad" stroke-width="1" stroke-dasharray="2 3"/>
<path d="M296 104H344L560 222H80Z" fill="#6f7375"/><path d="M290 106H350" stroke="#d9dde3" stroke-width="2"/>
<g fill="#f3f1ec">{"".join(f'<path d="M{318-i*1.5:.1f} {110+i*i*6}h{4+3*i}v{4+4*i}h-{4+3*i}z"/>' for i in range(5))}</g>
{c5_shimmer(96, 0, 640, 2)}</g>
<path d="M0 0H640V12Q320 4 0 12Z" fill="#3a3f46"/><path d="M0 0V140L22 12Z M640 0V140L618 12Z" fill="#3a3f46"/>
<path d="M0 150Q320 118 640 150V220H0Z" fill="#26292e"/><path d="M220 150Q320 128 420 150L410 162H230Z" fill="{CRM}"/>
<rect y="160" width="{W}" height="60" fill="#3a3f46"/>{gauge(80, 190, 18, "asi")}{gauge(124, 190, 18, "ai")}{gauge(168, 190, 18, "alt")}''',
 c5_sky("f5s7") + '<clipPath id="f5s7-w"><path d="M22 12Q320 4 618 12L640 140V150Q320 118 0 150V140Z"/></clipPath>')

# s8 Nose heavy: climbing east toward Bennett over plains already brown in August, wheat stubble and a dust devil marking a bump. On
# Jordan's knee, the kneeboard with three numbers' worth of pencil squiggles; a water bottle on the floor. The horizon rocks a little.
def c5_plains(y0):
    cols = ["#c2a874", "#b39765", "#cdb789", "#a88d5c", "#bca06c"]
    out = ""; yy, hgt, i = y0, 6, 0
    while yy < 240:
        n = 0; x = -200; w = 40 + (yy - y0) * 1.6
        while x < 840:
            out += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{cols[(i + n * 3) % 5]}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 2
    return out


A["f5s8"] = svg("f5s8", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f5s8-w)"><g class="rock" style="--o:320px 90px"><rect x="-200" y="-200" width="1040" height="290" fill="url(#f5s8-sky)"/>
{clouds(pts=((120, 34, .7), (300, 24, .6)))}{c5_plains(84)}
<g transform="translate(470 92)"><path d="M0 0q-3 -5 1 -9q-5 -5 1 -10q-4 -5 3 -9" stroke="#d8c59c" stroke-width="3" fill="none" opacity=".7" class="shine"/><ellipse cx="0" cy="2" rx="9" ry="2.5" fill="#d2bd92" opacity=".6"/></g>
<g transform="translate(180 100) scale(.7)"><path d="M0 0q-3 -5 1 -9q-5 -5 1 -10" stroke="#d8c59c" stroke-width="3" fill="none" opacity=".55"/></g></g></g>
<path d="M0 0H640V14Q320 6 0 14Z" fill="#3a3f46"/><path d="M0 0V130L24 14Z M640 0V130L616 14Z" fill="#3a3f46"/>
<path d="M0 118Q320 104 640 118V140H0Z" fill="#26292e"/>
<rect y="136" width="{W}" height="84" fill="#3a3f46"/>{six_pack(46, 160, 15, 38)}
<rect x="190" y="146" width="120" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="196" y="{152+i*16}" width="108" height="11" rx="2" fill="#2b3036"/><rect x="202" y="{154+i*16}" width="24" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<path d="M380 220Q390 176 470 168Q560 164 600 190L620 220Z" fill="#4a5a6a"/>
<g transform="rotate(-8 500 190)"><rect x="446" y="150" width="96" height="70" rx="5" fill="#2b2f36"/><rect x="454" y="158" width="80" height="60" fill="#f6f4ee"/><rect x="478" y="146" width="32" height="10" rx="3" fill="#9aa4ad"/>
{c5_lines(462, 172, 4, 60, 11, "#5a5f66", 2)}</g>
<g transform="rotate(70 350 206)"><rect x="330" y="196" width="44" height="20" rx="8" fill="#9fcbe6" opacity=".85"/><rect x="372" y="200" width="8" height="12" rx="2" fill="#2d6bb0"/></g>''',
 c5_sky("f5s8") + '<clipPath id="f5s8-w"><path d="M24 14Q320 4 616 14L640 130V118Q320 104 0 118V130Z"/></clipPath>')

# s9 Tired: 97 degrees in Parker, Claire's kitchen, the freezer door hanging open with its cold pouring out, a box of grape popsicles
# on the tile floor and a little box fan doing its best. The cold breathes out of the freezer.
A["f5s9"] = svg("f5s9", f'''<rect width="{W}" height="{H}" fill="#e6dcc8"/><rect y="150" width="{W}" height="70" fill="#cfc6b4"/>
<g stroke="#bdb3a0" stroke-width="1.5">{"".join(f'<path d="M{x} 150L{x*1.4-128} 220"/>' for x in range(0, 700, 60))}<path d="M0 176H640M0 204H640"/></g>
<rect x="430" y="20" width="160" height="90" fill="#cfc2a8"/><rect x="436" y="26" width="148" height="78" fill="url(#f5s9-sky)"/><g clip-path="url(#f5s9-w)"><g transform="translate(300 10) scale(.5) translate(0 40)">{c5_mtn()}</g><path d="M436 86h40v-10l14-7 14 7v10h80v18H436z" fill="#9a8a72"/></g><path d="M510 26V104M436 64H584" stroke="#cfc2a8" stroke-width="4"/>
<rect x="430" y="110" width="160" height="10" fill="#b9a98e"/>
<rect x="60" y="6" width="170" height="194" rx="6" fill="#e9ecee"/><rect x="60" y="74" width="170" height="4" fill="#c9ccd1"/>
<rect x="70" y="10" width="150" height="62" rx="3" fill="#c9dbe6"/><rect x="76" y="16" width="138" height="20" fill="#e3eef4"/><rect x="82" y="44" width="50" height="22" rx="2" fill="#f4f8fa"/><rect x="140" y="40" width="40" height="26" rx="3" fill="#b9cfdc"/>
<path d="M230 8L330 0V88L230 72Z" fill="#dfe3e6"/><path d="M240 18L320 12V70L240 62Z" fill="#cfd5d9"/><rect x="226" y="86" width="6" height="40" rx="3" fill="#9aa4ad"/>
<g class="steam" stroke="#ffffff" stroke-width="4" fill="none" opacity=".6"><path d="M150 76q10 14 0 28M180 76q10 14 0 28M120 76q10 14 0 28"/></g>
<path d="M150 186h120l-10 20H160Z" fill="#6a3f86"/><rect x="152" y="176" width="116" height="12" rx="2" fill="#8a5aa8"/>
<g transform="rotate(-24 120 196)"><rect x="96" y="186" width="30" height="16" rx="7" fill="#6a3f86"/><rect x="124" y="192" width="20" height="4" fill="#e6d7b5"/></g>
<g transform="rotate(10 300 204)"><rect x="288" y="194" width="30" height="16" rx="7" fill="#7b4c98"/><rect x="316" y="200" width="18" height="4" fill="#e6d7b5"/></g>
<rect x="400" y="132" width="60" height="64" rx="6" fill="#4a5a6a"/><circle cx="430" cy="162" r="24" fill="#2b3036"/><g class="creep" style="--o:430px 162px" fill="#9aa4ad"><path d="M430 162l0-20 6 4z M430 162l18 8-2 6z M430 162l-18 10-2-6z"/></g><circle cx="430" cy="162" r="4" fill="#c9ccd1"/><rect x="410" y="196" width="40" height="8" rx="2" fill="#3a3f46"/>''',
 c5_sky("f5s9") + '<clipPath id="f5s9-w"><rect x="436" y="26" width="148" height="78"/></clipPath>')

# s12 The scale: Marisol's big flat scale on casters against the hangar wall, its readout blank, with Ellie's booster cushion, a small
# pair of soccer cleats and Danny's old Hangar Six cap waiting beside it. Through the hangar door, the hot ramp.
A["f5s12"] = svg("f5s12", f'''<rect width="{W}" height="{H}" fill="#24323b"/>{"".join(f'<path d="M{x} 0V168" stroke="#1d2a33" stroke-width="2"/>' for x in range(8, 640, 14))}
<rect x="20" y="10" width="190" height="158" fill="url(#f5s12-sky)"/><g clip-path="url(#f5s12-d)">{c5_mtn(36)}<rect x="20" y="140" width="190" height="28" fill="#8a8a84"/>{c5_shaded("translate(40 70) scale(.5)")}</g><rect x="208" y="10" width="8" height="158" fill="#3a4a54"/>
<rect y="168" width="{W}" height="52" fill="#3a4148"/><path d="M0 168H640" stroke="#4a545c" stroke-width="3"/>
<path d="M268 140H520L540 176H248Z" fill="#8a8f96"/><path d="M248 176H540V188H248Z" fill="#6b6f75"/><g fill="#1e1a18"><circle cx="266" cy="194" r="7"/><circle cx="522" cy="194" r="7"/></g>
<rect x="560" y="70" width="60" height="40" rx="4" fill="#1e2228"/><rect x="568" y="80" width="44" height="18" fill="#2f4a3a"/><g fill="#58c070" opacity=".6"><rect x="572" y="88" width="8" height="3"/><rect x="584" y="88" width="8" height="3"/><rect x="596" y="88" width="8" height="3"/></g>
<path d="M590 110V150Q590 160 560 166" stroke="#1e1a18" stroke-width="3" fill="none"/>
<rect x="320" y="116" width="96" height="30" rx="8" fill="#e8743b"/><rect x="320" y="132" width="96" height="14" rx="6" fill="#c9602e"/>
<g transform="translate(450 156)"><path d="M0 0q0-14 12-16h10q6 6 14 8q8 2 8 8z" fill="#2b2f36"/><path d="M0 0h44" stroke="#f3f1ec" stroke-width="3"/><g fill="#9aa4ad"><circle cx="8" cy="4" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="32" cy="4" r="2"/></g>
<path d="M20 0q0-14 12-16h10q6 6 14 8q8 2 8 8z" fill="#3a3f46" transform="translate(30 6)"/><path d="M50 6h44" stroke="#f3f1ec" stroke-width="3"/></g>
<g transform="translate(300 206)"><path d="M-40 0Q-40 -30 0 -30Q40 -30 40 0Z" fill="{NAVY}"/><path d="M30 -2Q60 -4 74 4L40 4Z" fill="#1d2f4a"/><text x="0" y="-10" text-anchor="middle" {FONT} font-size="8" fill="{CRM}">HANGAR 6</text></g>''',
 c5_sky("f5s12") + '<clipPath id="f5s12-d"><rect x="20" y="10" width="190" height="158"/></clipPath>')

# End, Not today: Biscuit's left seat with the door open and the sunshade folded on the right seat, the green notebook open on the hot
# vinyl, and by the mag switch the HI DAD sticker with its corners curling up in the heat. The ramp shimmers through the windshield.
A["f5-end"] = svg("f5-end", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f5e-w)"><rect width="{W}" height="70" fill="url(#f5-end-sky)"/><g transform="translate(0 -58)">{c5_mtn()}</g><rect y="52" width="{W}" height="18" fill="#8a8a84"/>
<g transform="translate(470 30) scale(.2)" opacity=".85">{biscuit()}</g>{c5_shimmer(56, 0, 640, 2)}</g>
<path d="M0 58Q320 48 640 58V70H0Z" fill="#26292e"/><rect y="70" width="{W}" height="62" fill="#3a3f46"/>
{gauge(70, 98, 18, "asi")}{gauge(114, 98, 18, "ai")}{gauge(158, 98, 18, "alt")}
<circle cx="214" cy="116" r="8" fill="#1e2228"/><rect x="212" y="110" width="4" height="10" fill="#c9ccd1"/>
<g transform="rotate(-4 250 118)"><path d="M232 110h38v15h-38z" fill="#f4e48a"/><path d="M232 110l7 0-7 6z" fill="#e9dca0"/><path d="M270 125l-6 0 6-5z" fill="#e9dca0"/><text x="251" y="121" text-anchor="middle" font-family="'Comic Sans MS', 'Chalkboard', Arial" font-size="9" fill="#7a4aa0">HI DAD</text></g>
<path d="M0 220V150Q140 130 300 138Q460 130 640 150V220Z" fill="#5a4a3c"/>
<g transform="rotate(4 300 176)"><rect x="232" y="146" width="140" height="66" fill="#f6f4ee"/><rect x="230" y="144" width="144" height="4" fill="#2e6b3e"/><path d="M302 146V212" stroke="#c9ccd1" stroke-width="2.5"/>
{c5_lines(240, 160, 5, 54, 10, "#3a3f46", 1.6)}{c5_lines(310, 160, 4, 54, 10, "#3a3f46", 1.6)}</g>
<g transform="rotate(-10 520 176)"><rect x="440" y="150" width="150" height="30" rx="3" fill="#dfe3e8"/><g stroke="#b9bec4" stroke-width="1.5">{"".join(f'<path d="M{450+i*14} 150v30"/>' for i in range(10))}</g></g>''',
 c5_sky("f5-end") + '<clipPath id="f5e-w"><rect width="640" height="70"/></clipPath>')


# ---------------------------------------------------------------- Chapter 6
# Chapter 6 keys: f6-lesson, f6s1, f6s2, f6s3, f6s4, f6s6, f6s7, f6s10, f6s11, f6s12, f6-end. September into October: crisp blue
# mornings, fresh snow on the peaks, gold cottonwoods, stubble on the plains. Skipped: f6s5 (another airplane ahead through the
# windshield, the same picture as f6s4), f6s8 and f6s9 (runway 28 again through the windshield, same picture as f6s7, and s9 is a
# gust balloon in the flare), the light gun and the transponder stay out of f6s11 because they are the answer and the exercise.

def c6_sky(key):
    return sky(key, "#4f86c0", "#9cc2dc", "#e4ebec")


def c6_trees(x, y, n=4, s=1.0):
    """A clump of cottonwoods gone gold."""
    out = ""
    for i in range(n):
        cx = x + i * 16 * s; r = (9 + (i * 5) % 6) * s
        out += f'<path d="M{cx} {y}v{-r*.9}" stroke="#6b5a44" stroke-width="{2*s}"/><circle cx="{cx}" cy="{y-r*1.5:.1f}" r="{r:.1f}" fill="{("#d9a63a", "#c98f2e", "#e2b84a")[i % 3]}"/>'
    return out


def c6_plains(y0):
    cols = ["#c9b27a", "#b59c64", "#d3bf8a", "#a8955f", "#8f9a62"]
    out = ""; yy, hgt, i = y0, 6, 0
    while yy < 240:
        n = 0; x = -200; w = 40 + (yy - y0) * 1.6
        while x < 840:
            out += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{cols[(i + n * 3) % 5]}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 2
    return out


def c6_cub(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-14 0L-6 -2H10L14 -1L13 2H-12Z" fill="#f2c230"/><path d="M-20 -4H14" stroke="#e0b020" stroke-width="2.4"/>'
            f'<path d="M10 -1L14 -6H16L15 0Z" fill="#f2c230"/><path d="M-6 -2L-2 -4H4L2 -1Z" fill="#2a4a5c"/><path d="M-8 2l-2 4M2 2l2 4" stroke="#3a3f46" stroke-width="1"/></g>')


def c6_windshield(key, view, panel_extra=""):
    """Biscuit's windshield frame and a strip of panel, like f1s8."""
    return svg(key, f'''<rect width="{W}" height="{H}" fill="#2a2d31"/><g clip-path="url(#{key}-w)">{view}</g>
<path d="M0 0H640V14Q320 6 0 14Z" fill="#3a3f46"/><path d="M0 0V130L24 14Z M640 0V130L616 14Z" fill="#3a3f46"/>
<path d="M0 118Q320 104 640 118V140H0Z" fill="#26292e"/><rect y="136" width="{W}" height="84" fill="#3a3f46"/>{six_pack(46, 160, 15, 38)}
<rect x="440" y="146" width="150" height="62" rx="4" fill="#1e2228"/>{"".join(f'<rect x="448" y="{152+i*18}" width="134" height="13" rx="2" fill="#2b3036"/><rect x="456" y="{155+i*18}" width="28" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}{panel_extra}''',
               c6_sky(key) + f'<clipPath id="{key}-w"><path d="M24 14Q320 4 616 14L640 130V118Q320 104 0 118V130Z"/></clipPath>')


# Lesson: the briefing room whiteboard on a cool September morning. Abby's runway with the rectangle drawn around it in marker and
# arrows going around the box, no labels; a little windsock doodle in the corner; the ramp and gold cottonwoods out the window.
A["f6-lesson"] = svg("f6-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="186" width="{W}" height="34" fill="#7a6a58"/><rect y="182" width="{W}" height="5" fill="#bfb29c"/>
<rect x="24" y="22" width="150" height="112" fill="#bfb29c"/><g clip-path="url(#f6l-w)"><rect x="30" y="28" width="138" height="100" fill="url(#f6-lesson-sky)"/>
<g transform="translate(-80 0) scale(.55) translate(0 60)">{mountains()}</g><rect x="30" y="100" width="138" height="28" fill="#6b6f72"/>{c6_trees(36, 102, 3, .7)}
<g transform="translate(80 78) scale(.3)">{biscuit()}</g></g><path d="M99 28V128M30 78H168" stroke="#bfb29c" stroke-width="5"/>
<rect x="210" y="14" width="400" height="148" rx="4" fill="#9aa4ad"/><rect x="215" y="19" width="390" height="138" fill="{CRM}"/><rect x="224" y="162" width="372" height="6" rx="2" fill="#8a8f96"/>
<rect x="250" y="158" width="22" height="5" rx="2" fill="{NAVY}"/><rect x="278" y="158" width="22" height="5" rx="2" fill="{GRN}"/>
<rect x="330" y="78" width="160" height="16" fill="none" stroke="#5a6470" stroke-width="2.4"/><path d="M340 86h140" stroke="#5a6470" stroke-width="1.4" stroke-dasharray="8 6"/>
<path d="M300 106H520Q540 106 540 86V68Q540 48 520 48H300Q280 48 280 68V86Q280 106 300 106Z" stroke="{TEAL}" stroke-width="3" fill="none"/>
<g fill="{TEAL}"><path d="M410 48l-10-5v10z"/><path d="M410 106l10-5v10z"/><path d="M280 77l-5 10h10z"/><path d="M540 77l5-10h-10z"/></g>
<path d="M556 34V60" stroke="{NAVY}" stroke-width="2"/><path d="M556 36l26 4v8l-26 4z" fill="none" stroke="#e8743b" stroke-width="2.4"/>
<path d="M60 164h300l-6 8H66z" fill="#e6e1d6"/><g stroke="#8a8f96" stroke-width="4"><path d="M90 172L140 208M140 172L90 208M290 172L340 208M340 172L290 208"/></g>
<path d="M210 146h22v16h-22z" fill="{TEAL}"/><path d="M232 150q8 0 8 5t-8 5" fill="none" stroke="{TEAL}" stroke-width="3"/>{steam(214, 140, 2, 10, "#9aa4ad")}''',
 c6_sky("f6-lesson") + '<clipPath id="f6l-w"><rect x="30" y="28" width="138" height="100"/></clipPath>')

# s1 Cord: 6:40 on a cool September morning, Biscuit's left main wheel up close, chocked, its tire turned a little so the worn patch on
# the inside shoulder shows a thumbnail of white cord. Walt's coffee waits on the ramp by the tail.
A["f6s1"] = svg("f6s1", f'''<rect width="{W}" height="{H}" fill="url(#f6s1-sky)"/>{clouds(pts=((440, 26, .8),))}{mountains(10)}{c6_trees(40, 136, 5, 1.1)}
<rect y="140" width="{W}" height="80" fill="url(#f6s1-ramp)"/>
<path d="M0 0H640V36Q360 52 0 44Z" fill="{CRM}"/><path d="M0 40Q360 48 640 32V36Q360 52 0 44Z" fill="{MAR}"/>
<path d="M230 44L300 132" stroke="#8a8f96" stroke-width="12" stroke-linecap="round"/>
<path d="M240 140Q250 98 310 96H350Q410 98 420 140Z" fill="{CRM}"/><path d="M246 128H414" stroke="{MAR}" stroke-width="3"/>
<circle cx="330" cy="160" r="46" fill="#1e1a18"/><circle cx="330" cy="160" r="22" fill="#8a8f96"/><circle cx="330" cy="160" r="9" fill="#5a5f66"/>
<path d="M296 134Q290 146 291 158" stroke="#f3f1ec" stroke-width="5" stroke-linecap="round" opacity=".9"/><g stroke="#d9d4c8" stroke-width="1" opacity=".9"><path d="M293 138l5 3M291 146l6 2M291 153l6 1"/></g>
<circle cx="296" cy="146" r="14" fill="none" stroke="#e0b25c" stroke-width="1.6" opacity=".6" class="glow"/>
<path d="M248 204h40l-8-16h-24z" fill="#e0b25c"/><path d="M372 204h40l-8-16h-24z" fill="#e0b25c"/>
<g transform="translate(560 202)"><path d="M-10 0L-12 -26H12L10 0Z" fill="{TEAL}"/><path d="M12 -20q8 0 8 6t-8 6" fill="none" stroke="{TEAL}" stroke-width="3"/></g>{steam(554, 168, 2, 10, "#ffffff")}''',
 c6_sky("f6s1") + vgrad("f6s1-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s2 Monitor: at the hold short line for 35R, the two solid yellow lines across the taxiway and the red runway sign with 35R in white,
# the runway beyond, and far down it a Cirrus on a mile final, a small shape over the numbers.
A["f6s2"] = svg("f6s2", f'''<rect width="{W}" height="{H}" fill="url(#f6s2-sky)"/>{clouds()}{mountains(-4)}
<rect y="118" width="{W}" height="102" fill="#a8a67a"/><path d="M0 128H640L640 152H0Z" fill="#6f7375"/><path d="M0 140H640" stroke="#f3f1ec" stroke-width="2" stroke-dasharray="26 18"/>
<path d="M210 152H430L520 220H120Z" fill="#7b7f80"/><path d="M320 152V220" stroke="#e0b25c" stroke-width="3"/>
<g stroke="#e8c23a" stroke-width="4"><path d="M180 186H460M172 194H468"/><path d="M196 166H444M186 174H454" stroke-dasharray="14 10"/></g>
<g transform="translate(474 134)"><rect x="0" y="0" width="70" height="34" rx="3" fill="#2b2f36"/><rect x="4" y="4" width="62" height="26" fill="#c0392b"/><text x="35" y="24" text-anchor="middle" {FONT} font-size="18" fill="#ffffff">35R</text><path d="M14 34v18M56 34v18" stroke="#5a5f66" stroke-width="3"/></g>
<g class="drift2"><g transform="translate(120 104) scale(.9)"><path d="M-14 0L-6 -2H10L16 -3L14 1H-12Z" fill="#e8ecef"/><path d="M-16 -1H12" stroke="#d9dde3" stroke-width="2"/><path d="M12 -2L16 -8H18L17 0Z" fill="#e8ecef"/></g></g>''',
 c6_sky("f6s2"))

# s3 Seven hundred feet: climbing out off 35R, out the left side window past the strut, the parallel runway 35L closer than it should
# be, with a small business jet rolling on it, the reservoir and the gold plains beyond.
A["f6s3"] = svg("f6s3", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f6s3-w)"><rect width="{W}" height="{H}" fill="url(#f6s3-sky)"/>{clouds(pts=((420, 24, .8),))}<g transform="translate(0 -40)">{mountains()}</g>
{c6_plains(84)}<ellipse cx="520" cy="96" rx="70" ry="7" fill="#5f87a8"/>
<path d="M40 210L250 96H276L120 220Z" fill="#6f7375"/><path d="M150 214L262 98" stroke="#f3f1ec" stroke-width="1.6" stroke-dasharray="8 6"/>
<g transform="translate(212 136) rotate(-28)"><path d="M-14 0L-4 -3H12L16 -2L14 2H-12Z" fill="#f3f5f7"/><path d="M-2 -1L-8 -8H-4L4 -1Z" fill="#dfe3e8"/><path d="M8 -1L12 -8H15L14 0Z" fill="#f3f5f7"/></g>
{c6_trees(560, 110, 4, .6)}</g>
<path d="M0 0H640V12Q320 4 0 12Z" fill="#3a3f46"/><path d="M0 0L18 220H0Z" fill="#3a3f46"/><path d="M640 0V220H560Q600 120 610 0Z" fill="#3a3f46"/>
<path d="M600 12L150 0" stroke="#c9ccd1" stroke-width="0"/><path d="M590 14L380 180" stroke="#c9ccd1" stroke-width="10"/>
<path d="M0 196Q320 182 640 196V220H0Z" fill="#26292e"/>''',
 c6_sky("f6s3") + '<clipPath id="f6s3-w"><path d="M18 12H610Q600 120 560 220H18Z"/></clipPath>')

# s4 The Cub: right downwind at 6,900, Biscuit trimmed and quiet, and out ahead and below, a little yellow Cub turning base, slow as a
# bicycle, the runway off to the right and the plains in their October stubble.
A["f6s4"] = c6_windshield("f6s4", f'''<rect x="-200" y="-200" width="1040" height="290" fill="url(#f6s4-sky)"/>{clouds(pts=((120, 34, .8), (470, 26, .7)))}
<g transform="translate(0 -6)">{mountains(-30)}</g>{c6_plains(92)}<path d="M470 118L600 100L612 104L486 124Z" fill="#6f7375"/><path d="M478 120L604 102" stroke="#f3f1ec" stroke-width="1" stroke-dasharray="6 5"/>
<g class="drift2">{c6_cub(380, 104, 1.6)}</g>''')

# s6 Fourteen gusting twenty: the car at the gate at 6:55, engine off. On the dash the kneeboard with Jordan's STUDENT LIMITS card (the
# numbers as squiggles) and the phone with the weather up, and through the windshield the windsock at the end of the hangar row
# standing out stiff. A small figure in a canvas jacket at the fence.
A["f6s6"] = svg("f6s6", f'''<rect width="{W}" height="{H}" fill="#2b2f36"/>
<g clip-path="url(#f6s6-w)"><rect width="{W}" height="150" fill="url(#f6s6-sky)"/>{clouds("drift", ".9", ((80, 30, .9), (380, 18, .7)))}{mountains(-6)}<rect y="120" width="{W}" height="40" fill="#7b7f80"/>
<path d="M0 74L120 66L240 74V124H0Z" fill="#9aa6b1"/>{"".join(f'<path d="M{x} 70V124" stroke="#7a8792" stroke-width="1.6"/>' for x in range(10, 240, 12))}
<g stroke="#9aa4ad" stroke-width="1" opacity=".8">{"".join(f'<path d="M{x} 104L{x+14} 124M{x+14} 104L{x} 124"/>' for x in range(250, 470, 10))}</g><path d="M250 104H470" stroke="#9aa4ad" stroke-width="2"/>
<g transform="translate(330 98)" fill="#5a4a3c"><circle cx="0" cy="0" r="3.5"/><path d="M-5 4h10l1 20h-12z"/></g>
{windsock(540, 58, 64, 1.1)}{c6_trees(580, 120, 3, .7)}</g>
<path d="M0 0H640V18Q320 8 0 18Z" fill="#2b2f36"/><path d="M0 0V150L30 18Z M640 0V150L610 18Z" fill="#2b2f36"/>
<path d="M0 140Q320 116 640 140V220H0Z" fill="#3a3f46"/><path d="M0 140Q320 116 640 140" stroke="#4a5058" stroke-width="3" fill="none"/>
<g transform="rotate(-6 200 170)"><rect x="140" y="130" width="120" height="86" rx="6" fill="#2b2f36"/><rect x="148" y="140" width="104" height="72" fill="#f6f4ee"/><rect x="180" y="126" width="40" height="10" rx="3" fill="#9aa4ad"/>
<text x="200" y="156" text-anchor="middle" {FONT} font-size="9" fill="{NAVY}">STUDENT LIMITS</text><g stroke="#5a5f66" stroke-width="2" stroke-linecap="round"><path d="M158 170h50M158 184h66M158 198h44"/></g></g>
<g transform="rotate(8 430 168)"><rect x="400" y="128" width="58" height="96" rx="8" fill="#1e2228"/><rect x="405" y="136" width="48" height="76" rx="3" fill="#e8eef2"/>
<g stroke="#5a6470" stroke-width="2.4" stroke-linecap="round"><path d="M412 148h34M412 158h28M412 168h34M412 178h20"/></g></g>''',
 c6_sky("f6s6") + '<clipPath id="f6s6-w"><path d="M30 18Q320 8 610 18L640 150V140Q320 116 0 140V150Z"/></clipPath>')

# s7 Hands into the wind: from the hold short line, runway 28 runs away ahead, narrower than the 35s with its smaller 28, the far end in
# plain sight, and the windsock beside it standing full and leaning left in the west wind.
A["f6s7"] = svg("f6s7", f'''<rect width="{W}" height="{H}" fill="url(#f6s7-sky)"/>{clouds("drift", ".9", ((60, 30, .9), (330, 20, .7)))}{mountains(-8)}
<rect y="112" width="{W}" height="108" fill="#a8a67a"/>{c6_trees(40, 118, 4, .7)}{c6_trees(560, 116, 3, .6)}
<path d="M300 112H340L470 220H170Z" fill="#7b7f80"/><path d="M320 116V176" stroke="#f3f1ec" stroke-width="3" stroke-dasharray="14 12"/>
<text x="320" y="206" text-anchor="middle" {FONT} font-size="26" fill="#f3f1ec" transform="translate(320 206) scale(1 .6) translate(-320 -206)">28</text>
<g fill="#f3f1ec">{"".join(f'<rect x="{200+i*14}" y="214" width="7" height="6"/>' for i in range(4))}{"".join(f'<rect x="{390+i*14}" y="214" width="7" height="6"/>' for i in range(4))}</g>
<g transform="translate(560 80) scale(-1 1) translate(-560 0)">{windsock(560, 80, 60, 1.1)}</g>''',
 c6_sky("f6s7"))

# s10 The breaker: Biscuit's row of round circuit breakers on the lower panel, every one flush except the one marked FLAP, standing a
# quarter inch proud of its neighbors, and beside it the flap switch and its indicator still at the top.
labels = ["ALT", "FLAP", "NAV", "COM", "INST", "BCN", "LDG"]
brk = "".join(f'<g transform="translate({120+i*64} 112)"><circle r="17" fill="#15181c"/><circle r="12" fill="#2b2f36"/>'
              + (f'<rect x="-7" y="-14" width="14" height="14" fill="#f3f1ec"/><rect x="-8" y="-26" width="16" height="13" rx="4" fill="#6b7178"/><ellipse cx="0" cy="-26" rx="8" ry="3" fill="#8a8f96"/>' if l == "FLAP" else f'<circle r="7" fill="#3a3f46"/>')
              + f'<text y="34" text-anchor="middle" {FONT} font-size="9" fill="#d9dde3">{l}</text></g>' for i, l in enumerate(labels))
A["f6s10"] = svg("f6s10", f'''<rect width="{W}" height="{H}" fill="#3a3f46"/><rect width="{W}" height="40" fill="url(#f6s10-sky)"/><g transform="translate(0 -80)">{mountains()}</g><path d="M0 34H640V52H0Z" fill="#26292e"/>
<rect y="52" width="{W}" height="40" fill="#3a3f46"/><rect y="52" width="{W}" height="4" fill="#4a5058"/>{brk}
<rect x="40" y="170" width="560" height="50" fill="#2a2d31"/><path d="M0 170H640" stroke="#4a5058" stroke-width="3"/>
<rect x="540" y="78" width="56" height="70" rx="4" fill="#1e2228"/><rect x="560" y="86" width="16" height="40" rx="3" fill="#3a3f46"/><rect x="556" y="90" width="24" height="12" rx="3" fill="#d9dde3"/>
<path d="M590 86v44" stroke="#5a6470" stroke-width="2"/><path d="M584 88l6 3-6 3z" fill="#e8e6e0"/><g stroke="#5a6470" stroke-width="1.5"><path d="M592 100h4M592 112h4M592 124h4"/></g>''',
 c6_sky("f6s10"))

# s11 Steady green: the right side of the panel where Biscuit's old com radio sits, its frequency window blank, the hand mic hanging
# on its hook, and out the windshield the tower standing small and quiet beyond the downwind.
A["f6s11"] = svg("f6s11", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f6s11-w)"><rect width="{W}" height="120" fill="url(#f6s11-sky)"/>{clouds(pts=((60, 30, .8), (360, 22, .7)))}<g transform="translate(0 -32)">{mountains()}</g>{c6_plains(92)}
<path d="M120 100L520 92L524 96L124 106Z" fill="#6f7375"/><g transform="translate(280 70)"><rect x="-3" y="0" width="6" height="26" fill="#d9d4c8"/><path d="M-9 0h18l-3-8h-12z" fill="#5a6470"/><rect x="-8" y="-12" width="16" height="5" fill="#9fc0d6"/></g></g>
<path d="M0 0H640V12Q320 4 0 12Z" fill="#3a3f46"/><path d="M0 100Q320 86 640 100V120H0Z" fill="#26292e"/>
<rect y="118" width="{W}" height="102" fill="#3a3f46"/>{gauge(60, 150, 18, "asi")}{gauge(104, 150, 18, "ai")}{gauge(148, 150, 18, "alt")}
<rect x="300" y="128" width="230" height="74" rx="4" fill="#1e2228"/><rect x="310" y="136" width="210" height="58" rx="3" fill="#2b3036"/>
<rect x="326" y="148" width="74" height="24" rx="2" fill="#141719"/><rect x="420" y="148" width="74" height="24" rx="2" fill="#141719"/>
<g stroke="#3a4048" stroke-width="2"><path d="M334 160h58M428 160h58"/></g><circle cx="340" cy="184" r="6" fill="#4a4f56"/><circle cx="480" cy="184" r="6" fill="#4a4f56"/><circle cx="410" cy="184" r="4" fill="#4a4f56"/>
<path d="M566 132q6 0 6 8" stroke="#8a8f96" stroke-width="3" fill="none"/><rect x="560" y="138" width="22" height="34" rx="6" fill="#15181c"/><rect x="574" y="146" width="6" height="12" rx="2" fill="#4a4f56"/>
<path class="shine" d="M571 172q-6 20 10 40" stroke="#15181c" stroke-width="3" fill="none"/>''',
 c6_sky("f6s11") + '<clipPath id="f6s11-w"><rect width="640" height="104"/></clipPath>')

# s12 Every part of the airplane: the chain link fence at the end of the hangar row on a cold October morning, two small silhouettes at
# it, one tall with his collar up and one nine years old in a too-big cap, watching a school Skyhawk climb out over the reservoir.
mesh6 = "".join(f'<path d="M{x} 120L{x+50} 220M{x+50} 120L{x} 220"/>' for x in range(-50, 640, 16))
A["f6s12"] = svg("f6s12", f'''<rect width="{W}" height="{H}" fill="url(#f6s12-sky)"/>{clouds()}{mountains(0)}<rect y="128" width="{W}" height="92" fill="#a8a67a"/>
<path d="M0 140H640V160H0Z" fill="#6f7375"/><ellipse cx="560" cy="130" rx="70" ry="5" fill="#6f95b4"/>{c6_trees(20, 134, 5, .8)}
<g class="drift"><g transform="translate(440 60) rotate(-10) scale(.5)">{biscuit()}</g></g>
<g transform="translate(250 118)" fill="#3a3530"><circle cx="0" cy="0" r="7"/><path d="M-11 8h22l3 48h-28z"/><path d="M-7 4h14v5h-14z" fill="#4a4036"/></g>
<g transform="translate(282 146)" fill="#3a3530"><circle cx="0" cy="0" r="5.5"/><path d="M-6 -4h12l4 3h-16z" fill="#23395b"/><path d="M-8 6h16l2 28h-20z"/></g>
<g stroke="#b9bfc4" stroke-width="1" opacity=".75">{mesh6}</g><path d="M0 120H640M0 220H640" stroke="#9aa4ad" stroke-width="3"/><g fill="#8a8f96">{"".join(f'<rect x="{x}" y="116" width="5" height="104"/>' for x in range(60, 640, 160))}</g>''',
 c6_sky("f6s12"))

# End, Three. Full stop: 8:40, Biscuit shut down at her tie down, the right door open the way Abby left it, the quiet of a still October
# morning, frost gone off the grass, gold cottonwoods behind the hangar row and new snow on the peaks.
A["f6-end"] = svg("f6-end", f'''<rect width="{W}" height="{H}" fill="url(#f6-end-sky)"/>{clouds(pts=((120, 26, .8), (500, 40, .7)))}{mountains(6)}
<path d="M0 150L0 112L160 100L320 112V150Z" fill="#9aa6b1"/>{"".join(f'<path d="M{x} 106V150" stroke="#7a8792" stroke-width="1.6"/>' for x in range(10, 320, 12))}{c6_trees(330, 140, 6, 1)}
<rect y="148" width="{W}" height="72" fill="url(#f6-end-ramp)"/>
<g transform="translate(220 20) scale(1.05)">{biscuit("open")}</g>
<path d="M330 152L322 204M408 150L416 204" stroke="#d9d2bf" stroke-width="1.5"/>
{windsock(590, 100, 66, .8)}''',
 c6_sky("f6-end") + vgrad("f6-end-ramp", (0, "#7b7f80"), (1, "#55595c")))


# ---------------------------------------------------------------- Chapter 7
# Chapter 7 keys: f7-lesson, f7s2, f7s4, f7s5, f7s7, f7s9, f7s10, f7s11, f7-end. October: cold clear mornings, new snow on the peaks,
# the plains the color of a paper bag. Skipped: f7s1 (the graded pre-solo test is the page's prop and its red marks are the answers),
# f7s3 (a FaceTime call is a face), f7s6 (a wing dropping in a stall, and the recovery is the answer), f7s8 (a third view of the same
# plains from the air), f7s12 (the PAPI on a fast, high final: a quiz topic and the dramatic moment).

def c7_sky(key):
    return sky(key, "#4a82be", "#9dc3dc", "#e6ece9")


def c7_plains(y0):
    cols = ["#c2a97c", "#b49b6c", "#cbb58c", "#a89067", "#baa072"]
    out = ""; yy, hgt, i = y0, 6, 0
    while yy < 240:
        n = 0; x = -200; w = 40 + (yy - y0) * 1.6
        while x < 840:
            out += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{cols[(i + n * 3) % 5]}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 2
    return out


def c7_lines(x, y, n, w, gap=10, col="#9aa4ad", sw=2.4):
    return f'<g stroke="{col}" stroke-width="{sw}" stroke-linecap="round">' + "".join(f'<path d="M{x} {y+i*gap}h{w-(i*13)%(w//3)}"/>' for i in range(n)) + '</g>'


# Lesson: the briefing room table, and the little desk model 172 Abby teaches with, tipped into a bank on its stand. Behind it the
# whiteboard with a dot and a circle drawn around it, and a wing with an arrow for the angle of attack, no numbers. The model rocks.
A["f7-lesson"] = svg("f7-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="186" width="{W}" height="34" fill="#7a6a58"/><rect y="182" width="{W}" height="5" fill="#bfb29c"/>
<rect x="40" y="14" width="360" height="126" rx="4" fill="#9aa4ad"/><rect x="45" y="19" width="350" height="116" fill="{CRM}"/><rect x="54" y="140" width="332" height="6" rx="2" fill="#8a8f96"/>
<circle cx="130" cy="74" r="38" fill="none" stroke="{TEAL}" stroke-width="2.6" stroke-dasharray="10 6"/><circle cx="130" cy="74" r="4" fill="{NAVY}"/><path d="M168 74l-5 9h10z" fill="{TEAL}"/>
<path d="M230 84Q260 60 330 70Q300 82 230 84Z" fill="none" stroke="{NAVY}" stroke-width="2.6"/><path d="M200 96L236 84" stroke="{RED}" stroke-width="2.4"/><path d="M200 96l8-6v8z" fill="{RED}"/>
<path d="M230 84L340 84" stroke="#9aa4ad" stroke-width="1.6" stroke-dasharray="4 4"/>
<g stroke="#9aa4ad" stroke-width="3" stroke-linecap="round"><path d="M70 120h60M220 116h90M220 126h60"/></g>
<rect x="440" y="26" width="160" height="100" fill="#bfb29c"/><g clip-path="url(#f7l-w)"><rect x="446" y="32" width="148" height="88" fill="url(#f7-lesson-sky)"/>
<g transform="translate(320 4) scale(.5) translate(0 60)">{mountains()}</g><rect x="446" y="102" width="148" height="18" fill="#6b6f72"/></g><path d="M520 32V120M446 76H594" stroke="#bfb29c" stroke-width="4"/>
<path d="M300 170h300l-6 8H306z" fill="#e6e1d6"/><g stroke="#8a8f96" stroke-width="4"><path d="M330 178L370 214M370 178L330 214M530 178L570 214M570 178L530 214"/></g>
<rect x="436" y="160" width="40" height="10" rx="3" fill="#3a3f46"/><path d="M456 160V128" stroke="#5a5f66" stroke-width="3"/>
<g class="rock" style="--o:456px 120px"><g transform="translate(456 122) rotate(-16) scale(.72)">
<path d="M-56 -4H56L54 2H-54Z" fill="{CRM}"/><path d="M-56 -4H-44V2H-54Z" fill="{MAR}"/><path d="M-10 -6Q0 -12 10 -6V12Q0 16 -10 12Z" fill="#e8e6e0"/><path d="M-4 12L-3 26H3L4 12Z" fill="#e8e6e0"/><path d="M-14 24H14" stroke="{CRM}" stroke-width="3"/><path d="M-1 24V16H1V24Z" fill="{MAR}"/>
<path d="M-7 -4H7V2H-7Z" fill="#2a4a5c"/></g></g>''',
 c7_sky("f7-lesson") + '<clipPath id="f7l-w"><rect x="446" y="32" width="148" height="88"/></clipPath>')

# s2 What goes in the pocket: Monday night on the kitchen counter, laid out like a rig check: the plastic student pilot certificate
# (the photo just a gray square), the third class medical, a driver's license, the logbook, and the green composition notebook beside them.
A["f7s2"] = svg("f7s2", f'''<rect width="{W}" height="{H}" fill="#e4d9c4"/><rect x="430" y="14" width="190" height="100" fill="#c7b9a0"/><rect x="436" y="20" width="178" height="88" fill="url(#f7s2-sky)"/>
<g clip-path="url(#f7s2-w)"><g transform="translate(300 6) scale(.55) translate(0 50)">{mountains()}</g><path d="M436 92h50v-10l14-7 14 7v10h100v16H436z" fill="#8b7d6a"/></g><path d="M525 20V108M436 64H614" stroke="#c7b9a0" stroke-width="5"/>
<rect y="120" width="{W}" height="100" fill="#b9b2a4"/><rect y="116" width="{W}" height="6" fill="#d8d2c6"/><g transform="rotate(-4 90 168)"><rect x="40" y="140" width="100" height="62" rx="5" fill="#f6f6f2"/><rect x="40" y="140" width="100" height="14" rx="5" fill="#2d5f9a"/><rect x="48" y="162" width="26" height="32" fill="#9aa4ad"/>{c7_lines(82, 166, 4, 50, 8, "#9aa4ad", 2)}</g>
<g transform="rotate(3 210 170)"><rect x="160" y="136" width="96" height="68" fill="#fbfaf4"/><rect x="160" y="136" width="96" height="10" fill="#c9ccd1"/>{c7_lines(168, 156, 5, 78, 9, "#9aa4ad", 2)}</g>
<g transform="rotate(-2 310 176)"><rect x="276" y="150" width="76" height="48" rx="5" fill="#d6e4dc"/><rect x="282" y="158" width="20" height="26" fill="#9aa4ad"/>{c7_lines(308, 162, 3, 36, 8, "#7a8792", 2)}</g>
<g transform="rotate(5 430 172)"><rect x="372" y="132" width="116" height="78" rx="2" fill="#2d4f7a"/><rect x="376" y="136" width="108" height="70" fill="#34598a"/><rect x="400" y="152" width="60" height="14" fill="#f3f1ec" opacity=".85"/></g>
<g transform="rotate(-6 560 170)"><rect x="510" y="128" width="100" height="84" fill="#2e6b3e"/><g fill="#1f4f2c">{"".join(f'<rect x="{512+(i*37)%96}" y="{132+(i*23)%76}" width="6" height="4"/>' for i in range(30))}</g><rect x="510" y="128" width="14" height="84" fill="#1d2a20"/><rect x="536" y="150" width="56" height="20" fill="#f3f1ec"/></g>''',
 c7_sky("f7s2") + '<clipPath id="f7s2-w"><rect x="436" y="20" width="178" height="88"/></clipPath>')

# s4 Six hundred fifteen feet: 7:20 on a cold Tuesday, east of Centennial over Bennett, the plains gone the color of a paper bag, a
# water tower, a grain elevator and the interstate ruled straight through town. On the kneeboard, squiggles under a heading.
A["f7s4"] = svg("f7s4", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f7s4-w)"><rect x="-200" y="-200" width="1040" height="290" fill="url(#f7s4-sky)"/>{clouds(pts=((90, 30, .7), (470, 24, .6)))}{c7_plains(84)}
<path d="M-20 118L660 96" stroke="#7a7f86" stroke-width="4"/><path d="M-20 118L660 96" stroke="#c9ccd1" stroke-width="1" stroke-dasharray="6 6"/>
<g fill="#8a7d6a">{"".join(f'<rect x="{x}" y="{y}" width="{w}" height="5"/>' for x, y, w in ((210, 100, 14), (230, 98, 10), (250, 102, 18), (274, 99, 12), (296, 101, 16)))}</g>
<g transform="translate(232 98)"><path d="M-2 0V-14M2 0V-14" stroke="#9aa4ad" stroke-width="1.4"/><ellipse cx="0" cy="-17" rx="7" ry="4" fill="#d9dde3"/></g>
<g transform="translate(302 100)"><rect x="-8" y="-22" width="16" height="22" fill="#d9d4c8"/><rect x="-4" y="-30" width="8" height="8" fill="#c9c3b6"/><rect x="8" y="-12" width="10" height="12" fill="#bfb7a6"/></g></g>
<path d="M0 0H640V14Q320 6 0 14Z" fill="#3a3f46"/><path d="M0 0V130L24 14Z M640 0V130L616 14Z" fill="#3a3f46"/>
<path d="M0 118Q320 104 640 118V140H0Z" fill="#26292e"/><rect y="136" width="{W}" height="84" fill="#3a3f46"/>{six_pack(46, 160, 15, 38)}
<rect x="190" y="146" width="120" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="196" y="{152+i*16}" width="108" height="11" rx="2" fill="#2b3036"/><rect x="202" y="{154+i*16}" width="24" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<path d="M380 220Q390 176 470 168Q560 164 600 190L620 220Z" fill="#4a5a6a"/>
<g transform="rotate(-8 500 190)"><rect x="446" y="150" width="96" height="70" rx="5" fill="#2b2f36"/><rect x="454" y="158" width="80" height="60" fill="#f6f4ee"/><rect x="478" y="146" width="32" height="10" rx="3" fill="#9aa4ad"/>
<path d="M462 170h40" stroke="{NAVY}" stroke-width="2.6" stroke-linecap="round"/>{c7_lines(462, 184, 3, 60, 11, "#5a5f66", 2)}</g>''',
 c7_sky("f7s4") + '<clipPath id="f7s4-w"><path d="M24 14Q320 4 616 14L640 130V118Q320 104 0 118V130Z"/></clipPath>')

# s5 The kazoo: on the ramp, the leading edge of Biscuit's left wing up close, and in it the small square opening of the stall warning,
# the reed that chirps like a kazoo when the wing gets near its critical angle. Cold morning light, the tie down row behind.
A["f7s5"] = svg("f7s5", f'''<rect width="{W}" height="{H}" fill="url(#f7s5-sky)"/>{clouds()}{mountains(6)}<rect y="140" width="{W}" height="80" fill="url(#f7s5-ramp)"/>
{"".join(f'<g transform="translate({x} 102) scale(.34)" opacity=".8">{biscuit()}</g>' for x in (380, 460, 540))}
<path d="M-10 70Q200 40 660 56V118Q200 128 -10 130Z" fill="#e8e6e0"/><path d="M-10 70Q200 40 660 56Q240 66 -10 86Z" fill="{CRM}"/>
<path d="M-10 124Q200 116 660 112" stroke="#c9ccd1" stroke-width="3" fill="none"/><path d="M0 98Q200 90 650 86" stroke="#d9dde3" stroke-width="1.5" fill="none"/>
<g transform="translate(250 70)"><rect x="-12" y="-6" width="24" height="12" rx="2" fill="#c9ccd1"/><rect x="-8" y="-3" width="16" height="6" rx="1" fill="#2a2d31"/><g fill="#8a8f96"><circle cx="-10" cy="0" r="1.2"/><circle cx="10" cy="0" r="1.2"/></g></g>
<circle class="glow" cx="250" cy="70" r="22" fill="none" stroke="#e0b25c" stroke-width="1.6" opacity=".7"/>
<path d="M120 130L180 220" stroke="#c9ccd1" stroke-width="10"/>''',
 c7_sky("f7s5") + vgrad("f7s5-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s7 Walt's napkin: the October safety meeting in Hangar Six. Folding chairs, a few small silhouettes, a phone propped against a quart
# of oil for Russ, and on the whiteboard Walt's runway with a base leg, a wind arrow from behind, and the path curling past the centerline.
A["f7s7"] = svg("f7s7", f'''<rect width="{W}" height="{H}" fill="#24323b"/>{"".join(f'<path d="M{x} 0V156" stroke="#1d2a33" stroke-width="2"/>' for x in range(8, 640, 14))}
<path d="M300 0h40l26 22h-92z" fill="#c9a04a"/><circle class="glow" cx="320" cy="22" r="10" fill="#fff4d0"/><path d="M200 22L120 156H520L440 22Z" fill="url(#f7s7-beam)"/>
<rect x="140" y="30" width="360" height="110" rx="4" fill="#9aa4ad"/><rect x="145" y="35" width="350" height="100" fill="{CRM}"/>
<g stroke="#9aa4ad" stroke-width="2.4" stroke-linecap="round"><path d="M160 50h70M160 60h56M160 70h64M160 80h40"/></g>
<rect x="286" y="62" width="16" height="70" fill="none" stroke="{NAVY}" stroke-width="2.4"/><path d="M294 70v54" stroke="{NAVY}" stroke-width="1.2" stroke-dasharray="6 5"/>
<path d="M470 48H330Q296 48 276 66Q262 80 272 92" stroke="{TEAL}" stroke-width="2.6" fill="none" stroke-dasharray="7 4"/>
<path d="M476 70h-44" stroke="{RED}" stroke-width="2.6"/><path d="M426 70l10-6v12z" fill="{RED}"/>
<rect y="156" width="{W}" height="64" fill="#3a4148"/><path d="M0 156H640" stroke="#4a545c" stroke-width="3"/>
{"".join(f'<g transform="translate({x} 170)"><path d="M0 0h30v4H0z" fill="#8a8f96"/><path d="M2 0v-22h26v22" stroke="#8a8f96" stroke-width="3" fill="none"/><path d="M4 4L-2 40M26 4L32 40M4 4L28 40M26 4L2 40" stroke="#6b6f75" stroke-width="2"/></g>' for x in (90, 160, 230, 330, 400, 470))}
<g fill="#151c22"><g transform="translate(175 150)"><circle r="9"/><path d="M-13 10h26l4 30h-34z"/></g><g transform="translate(415 152)"><circle r="8"/><path d="M-12 9h24l4 28h-32z"/></g><g transform="translate(485 150)"><circle r="9"/><path d="M-13 10h26l4 30h-34z"/></g></g>
<rect x="560" y="176" width="34" height="40" rx="4" fill="#2d4f7a"/><rect x="566" y="170" width="10" height="8" fill="#e0b25c"/><text x="577" y="200" text-anchor="middle" {FONT} font-size="7" fill="{CRM}">OIL</text>
<g transform="rotate(-10 560 170)"><rect x="530" y="136" width="26" height="46" rx="4" fill="#1e2228"/><rect x="533" y="141" width="20" height="36" rx="2" fill="#3a4a54"/></g>''',
 '<linearGradient id="f7s7-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c2" stop-opacity=".22"/><stop offset="1" stop-color="#fff1c2" stop-opacity="0"/></linearGradient>')

# s9 The pivot: 800 feet over a wheat stubble field south of Bennett, out the right side window past the strut, the steel hub of a center
# pivot sprinkler alone in its big circle, a farm truck on a dirt road throwing a tan plume east like a flag. No house, no cows.
A["f7s9"] = svg("f7s9", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f7s9-w)"><g transform="rotate(8 320 100)"><rect x="-200" y="-200" width="1040" height="240" fill="url(#f7s9-sky)"/><rect x="-200" y="34" width="1040" height="300" fill="#c2a97c"/>
<g fill="#b49b6c">{"".join(f'<path d="M-200 {44+i*14}H840" stroke="#b39a6a" stroke-width="1" opacity=".6"/>' for i in range(14))}</g>
<ellipse cx="330" cy="130" rx="210" ry="74" fill="#cbb58c"/><g stroke="#b9a175" stroke-width="1.2" fill="none">{"".join(f'<ellipse cx="330" cy="130" rx="{210-i*30}" ry="{74-i*10.5:.1f}"/>' for i in range(1, 7))}</g>
<path d="M330 130L520 102" stroke="#8a8f96" stroke-width="2.4"/>{"".join(f'<path d="M{330+i*38} {130-i*5.6:.1f}l0 -6" stroke="#8a8f96" stroke-width="1.6"/>' for i in range(1, 6))}
<g transform="translate(330 130)"><path d="M-4 0L0 -16L4 0Z" fill="#9aa4ad"/><rect x="-3" y="-3" width="6" height="5" fill="#6b6f75"/></g>
<path d="M-200 214L840 190" stroke="#a88f62" stroke-width="5"/><g transform="translate(150 203)"><rect x="-6" y="-4" width="12" height="6" fill="#b23a30"/></g>
<path d="M156 200Q190 192 230 196Q260 199 290 192" stroke="#d8c59c" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round" class="shine"/></g>
<path d="M140 0L60 220" stroke="#c9ccd1" stroke-width="10"/></g>
<path d="M0 0H640V12Q320 4 0 12Z" fill="#3a3f46"/><path d="M0 0V220H22L40 12Z" fill="#3a3f46"/><path d="M640 0V220H612L600 12Z" fill="#3a3f46"/><path d="M0 196Q320 184 640 196V220H0Z" fill="#26292e"/>''',
 c7_sky("f7s9") + '<clipPath id="f7s9-w"><path d="M40 12H600L612 196H22Z"/></clipPath>')

# s10 Four ten AM: 7:25 in the station parking lot after the long shift. The open ambulance bay with the rig backed in, a car with
# frost just gone off it, and over the low roofs a perfect October sky clear to Kansas, no wind at all.
A["f7s10"] = svg("f7s10", f'''<rect width="{W}" height="{H}" fill="url(#f7s10-sky)"/><circle cx="560" cy="96" r="30" fill="#fff6d8" opacity=".5" class="glow"/>
<path d="M0 128L60 122L140 126L220 120L320 124L420 118L520 124L640 120V140H0Z" fill="#8a8f80"/>
<rect x="40" y="56" width="330" height="96" fill="#b9a690"/><rect x="40" y="50" width="330" height="10" fill="#8a7a66"/>
<rect x="70" y="72" width="120" height="80" fill="#2b3036"/><rect x="210" y="72" width="120" height="80" fill="#c9ccd1"/>{"".join(f'<path d="M210 {78+i*10}H330" stroke="#aeb3b8" stroke-width="2"/>' for i in range(7))}
<g transform="translate(78 100)"><rect x="0" y="0" width="104" height="44" rx="4" fill="#f3f1ec"/><rect x="0" y="18" width="104" height="6" fill="{RED}"/><rect x="70" y="4" width="30" height="14" fill="#2a4a5c"/><circle cx="22" cy="46" r="7" fill="#1e1a18"/><circle cx="82" cy="46" r="7" fill="#1e1a18"/><rect x="30" y="-4" width="24" height="5" fill="#b23a30"/></g>
<rect y="150" width="{W}" height="70" fill="#6b6f72"/><g stroke="#e8e6e0" stroke-width="2.5">{"".join(f'<path d="M{x} 166L{x-24} 220"/>' for x in range(420, 660, 70))}</g>
<g transform="translate(460 156)"><path d="M0 34Q0 14 20 12L44 0H92L112 14Q128 16 128 34Z" fill="#3f6a8a"/><path d="M48 4H70V14H40Z M74 4H90L104 14H74Z" fill="#9fc0d6"/><circle cx="26" cy="36" r="10" fill="#1e1a18"/><circle cx="104" cy="36" r="10" fill="#1e1a18"/></g>
<path d="M600 150V60" stroke="#9aa4ad" stroke-width="3"/><path d="M600 62q16 0 20 6" stroke="#9aa4ad" stroke-width="3" fill="none"/><rect x="614" y="66" width="12" height="5" fill="#d9dde3"/>''',
 sky("f7s10", "#3f7bbf", "#9fc6e0", "#f0e6cc"))

# s11 The right door: from the left seat at the runup on the first solo, the empty right seat with the laminated checklist lying on it,
# the right door shut, and its top latch, the little lever up by the window frame. Cold low sun on the ramp outside.
A["f7s11"] = svg("f7s11", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f7s11-w)"><rect width="{W}" height="{H}" fill="url(#f7s11-sky)"/>{mountains(-4)}<rect y="128" width="{W}" height="92" fill="#7b7f80"/>
<path d="M0 150H640" stroke="#e0b25c" stroke-width="3" opacity=".7"/>{"".join(f'<g transform="translate({x} 98) scale(.3)" opacity=".85">{biscuit()}</g>' for x in (200, 300))}</g>
<path d="M60 0H640V24H118Z" fill="#3a3f46"/><path d="M60 0L118 24L132 190L40 220H0V0Z" fill="#4a4f56"/>
<path d="M118 24H600V40H124Z" fill="#c9ccd1"/>
<g transform="translate(470 30)"><rect x="-20" y="-6" width="40" height="14" rx="3" fill="#8a8f96"/><path d="M-14 1H18" stroke="#2b2f36" stroke-width="5" stroke-linecap="round"/><circle cx="-14" cy="1" r="4" fill="#5a5f66"/></g>
<circle class="glow" cx="470" cy="32" r="26" fill="none" stroke="#e0b25c" stroke-width="1.6" opacity=".6"/>
<path d="M600 0H640V220H580L600 40Z" fill="#4a4f56"/><path d="M124 150H596L600 220H120Z" fill="#5f5a54"/>
<path d="M300 220Q290 140 340 110H470Q520 118 520 220Z" fill="#6b5e50"/><path d="M330 126Q360 96 430 98Q470 100 480 126Z" fill="#7a6c5c"/>
<g transform="rotate(-12 410 176)"><rect x="360" y="150" width="96" height="70" rx="8" fill="#f6f4ee"/><text x="408" y="170" text-anchor="middle" {FONT} font-size="9" fill="{NAVY}">CHECKLIST</text>
<path d="M370 176h76" stroke="{MAR}" stroke-width="1.6"/>{c7_lines(376, 186, 3, 60, 10, "#9aa4ad", 2.4)}<path class="shine" d="M366 154l40 0-34 40z" fill="#ffffff" opacity=".5"/></g>
<path d="M0 190Q60 176 130 186V220H0Z" fill="#2b2f36"/>''',
 c7_sky("f7s11") + '<clipPath id="f7s11-w"><path d="M118 24H600L596 150H124Z"/></clipPath>')

# End, First solo: the corkboard by the hangar door with a dozen faded shirt tails pinned up from twenty years of club members and the
# new one, a ragged navy rectangle with half a word and Sharpie lines, four pins at its corners. On the bench below, Danny's gray
# headset with the black tape on its ear seal and a clothespin on the cord.
tails = "".join(f'<g transform="translate({x} {y}) rotate({r})"><path d="M0 0H{w}L{w-4} {h}L{w*.6:.0f} {h-6}L{w*.3:.0f} {h}L2 {h-4}Z" fill="{c}"/><path d="M8 12h{w-20}M8 20h{w-28}" stroke="#5a5f66" stroke-width="1.6" opacity=".5"/><circle cx="4" cy="4" r="2" fill="{RED}"/><circle cx="{w-4}" cy="4" r="2" fill="{RED}"/></g>'
                for x, y, r, w, h, c in ((40, 22, -4, 70, 44, "#d9d2bf"), (124, 18, 3, 64, 40, "#b9c8cf"), (200, 26, -2, 74, 46, "#d6c6b4"), (40, 82, 5, 66, 40, "#cfd6c2"),
                                         (120, 78, -3, 72, 44, "#e0d6c6"), (206, 86, 2, 60, 40, "#c4cbd2"), (284, 20, 4, 60, 40, "#d9cfc0"), (290, 80, -5, 66, 42, "#cad2c8")))
A["f7-end"] = svg("f7-end", f'''<rect width="{W}" height="{H}" fill="#24323b"/>{"".join(f'<path d="M{x} 0V150" stroke="#1d2a33" stroke-width="2"/>' for x in range(8, 640, 14))}
<rect x="480" y="8" width="160" height="142" fill="url(#f7-end-sky)"/><g clip-path="url(#f7e-d)"><g transform="translate(300 10) scale(.8) translate(0 40)">{mountains()}</g><rect x="480" y="120" width="160" height="30" fill="#7b7f80"/>
<g transform="translate(520 84) scale(.4)">{biscuit()}</g></g><rect x="472" y="8" width="8" height="142" fill="#3a4a54"/>
<rect x="24" y="10" width="420" height="136" fill="#b08a5a"/><rect x="30" y="16" width="408" height="124" fill="#c9a476"/><g fill="#b8935f" opacity=".6">{"".join(f'<circle cx="{40+(i*53)%400}" cy="{24+(i*31)%110}" r="2"/>' for i in range(30))}</g>
{tails}
<g transform="translate(364 40) rotate(-3)"><path d="M0 0H72L68 58L50 52L34 60L16 52L2 58Z" fill="#2d4f7a"/><text x="36" y="22" text-anchor="middle" {FONT} font-size="11" fill="#7d9bbf" opacity=".9">CHI</text>
<g stroke="#101820" stroke-width="2" stroke-linecap="round"><path d="M8 32h56M8 40h44M8 48h50"/></g><g fill="{RED}"><circle cx="4" cy="4" r="2.4"/><circle cx="68" cy="4" r="2.4"/><circle cx="6" cy="54" r="2.4"/><circle cx="64" cy="54" r="2.4"/></g></g>
<rect y="150" width="{W}" height="70" fill="#6b5a4a"/><rect y="146" width="{W}" height="8" fill="#85705c"/>
<g transform="translate(250 186)"><path d="M-40 6Q-40 -40 0 -40Q40 -40 40 6" stroke="#6b6f75" stroke-width="7" fill="none"/><path d="M-30 -28Q0 -46 30 -28" stroke="#3a3f46" stroke-width="5" fill="none"/>
<ellipse cx="-40" cy="14" rx="14" ry="18" fill="#5a5f66"/><ellipse cx="40" cy="14" rx="14" ry="18" fill="#5a5f66"/><ellipse cx="-40" cy="14" rx="9" ry="13" fill="#2b2f36"/><ellipse cx="40" cy="14" rx="9" ry="13" fill="#2b2f36"/>
<path d="M-50 4l16 18" stroke="#111" stroke-width="5"/><path d="M40 30Q60 40 110 30" stroke="#2b2f36" stroke-width="3" fill="none"/><rect x="80" y="26" width="18" height="6" rx="1" fill="#d9b98a" transform="rotate(-8 89 29)"/></g>''',
 c7_sky("f7-end") + '<clipPath id="f7e-d"><rect x="480" y="8" width="160" height="142"/></clipPath>')


# ---------------------------------------------------------------- Chapter 8
# Chapter 8 keys (October to November: first hard frosts, more snow on the peaks, brown stubble on the plains): f8-lesson, f8s1, f8s2,
# f8s3, f8s5, f8s6, f8s8 to f8s12, f8-end. Skipped: f8s4 (the page is the club chat about 13,500 feet, already a prop) and f8s7 (another
# view out of the cockpit over the plains; f8s6 and f8s8 already cover the practice area and the way home).

def c8_window(key, x, y, w, h, frame="#c7b9a0", dy=0, ground="#8b7d6a", sk=None):
    """A framed window with sky, the Front Range and a strip of ground, clipped to the glass."""
    return (f'<rect x="{x-6}" y="{y-6}" width="{w+12}" height="{h+12}" fill="{frame}"/><g clip-path="url(#{key}-w)">'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#{key}-sky)"/>'
            f'<g transform="translate({x} {y+dy}) scale({w/640:.3f})">{mountains(0)}</g>'
            f'<rect x="{x}" y="{y+h*.78:.0f}" width="{w}" height="{h*.22+1:.0f}" fill="{ground}"/></g>'
            f'<path d="M{x+w/2} {y}V{y+h}M{x} {y+h/2}H{x+w}" stroke="{frame}" stroke-width="5"/>')


def c8_clip(key, x, y, w, h):
    return f'<clipPath id="{key}-w"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath>'


def c8_card(x, y, ang=0, w=74, h=46):
    """A lined white index card with pencil squiggles, nothing legible."""
    lines = "".join(f'<path d="M{x+5} {y+12+i*8}H{x+w-5}" stroke="#a9c6da" stroke-width=".8"/>' for i in range(4))
    return (f'<g transform="rotate({ang} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fbfaf6"/>'
            f'<path d="M{x+5} {y+7}H{x+w-5}" stroke="#d98a8a" stroke-width=".9"/>{lines}'
            f'<path d="M{x+7} {y+11}q5-3 9 0t9 0 9-1M{x+7} {y+19}q6-3 11 0t10 0M{x+7} {y+27}q5-3 9 0t12 0 8 0" stroke="#4a4f56" stroke-width="1.1" fill="none"/></g>')


# Lesson, the part of the airplane that's you: Biscuit's left seat seen through the open door on a cold late October afternoon. The
# empty seat and lap belt, Danny's gray headset hung on the yoke, the panel with the darker rectangle above the mag switch where a picture
# used to be and the HI DAD sticker under it. Low sun comes across the panel and breathes.
A["f8-lesson"] = svg("f8-lesson", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f8-lesson-ws)"><rect width="{W}" height="48" fill="url(#f8-lesson-sky)"/><g transform="translate(0 -78)">{mountains()}</g><rect y="40" width="{W}" height="10" fill="#8a7a62"/></g>
<path d="M0 40Q320 30 640 40V54H0Z" fill="#26292e"/><rect y="54" width="{W}" height="70" fill="#3a3f46"/>
{six_pack(392, 70, 13, 32)}<rect x="494" y="58" width="80" height="54" rx="3" fill="#1e2228"/>{"".join(f'<rect x="499" y="{63+i*16}" width="70" height="12" rx="2" fill="#2b3036"/><rect x="505" y="{66+i*16}" width="22" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}
<rect x="300" y="62" width="44" height="30" fill="#33373d"/><g fill="#d8c98a" opacity=".85"><path d="M300 62h7v3h-7z"/><path d="M337 89h7v3h-7z"/></g>
<circle cx="322" cy="104" r="7" fill="#1e2228"/><rect x="320" y="99" width="4" height="9" fill="#c9ccd1"/>
<g transform="rotate(-4 352 106)"><rect x="336" y="100" width="30" height="12" rx="2" fill="#f4e48a"/><text x="351" y="109" text-anchor="middle" font-family="'Comic Sans MS', 'Chalkboard', Arial" font-size="7" fill="#c0473b">HI DAD</text></g>
<path class="shine" d="M250 54L640 54L640 96L330 124H250Z" fill="#ffe2a8" opacity=".14"/>
<rect y="124" width="{W}" height="96" fill="#2a2d31"/>
<path d="M430 124v40" stroke="#1e2228" stroke-width="10"/><g transform="translate(430 156)"><path d="M-46 -2Q-46 8 -36 8H36Q46 8 46 -2V-20Q46 -26 40 -26Q34 -26 34 -20V-6H-34V-20Q-34 -26 -40 -26Q-46 -26 -46 -20Z" fill="#1e2228"/><rect x="-10" y="-10" width="20" height="14" rx="4" fill="#2b2f36"/></g>
<g transform="translate(466 136)"><path d="M0 0Q16 -30 32 0" stroke="#7a7f86" stroke-width="5" fill="none"/><ellipse cx="0" cy="12" rx="9" ry="13" fill="#5a5f66"/><ellipse cx="32" cy="12" rx="9" ry="13" fill="#5a5f66"/><path d="M-4 22q-6 16 4 30" stroke="#4a4f56" stroke-width="2" fill="none"/></g>
<path d="M150 220V112Q150 92 172 92H270Q292 92 292 112V220Z" fill="#6b5f52"/><path d="M162 120H280M162 150H280M162 180H280" stroke="#5a4f44" stroke-width="2"/>
<path d="M120 220Q130 186 170 182H320Q350 186 356 220Z" fill="#7a6d5e"/><path d="M178 112L300 214" stroke="#8a8f96" stroke-width="6"/><rect x="236" y="160" width="16" height="10" rx="2" fill="#c9ccd1" transform="rotate(40 244 165)"/>
<path d="M0 0H70L58 220H0Z" fill="#c9ccd1"/><path d="M70 0L58 220" stroke="#9aa4ad" stroke-width="4"/><path d="M8 120h30" stroke="#6b6f75" stroke-width="6" stroke-linecap="round"/>
<path d="M600 0H640V220H586Z" fill="#33373c"/>''',
 sky("f8-lesson", "#6a9ac2", "#b4cddd", "#e6e3d6") + '<clipPath id="f8-lesson-ws"><rect width="640" height="50"/></clipPath>')

# s1 Wet cement: the bathroom cabinet at first light, door open on three things side by side, a box of allergy tablets, a nasal spray
# and an old blister pack with two left, plus the toothbrush cup. Pink dawn over the plains in the small window. Nothing picked.
blister = "".join(f'<circle cx="{358+c*12}" cy="{104+r*12}" r="4" fill="{"#e6e8ea" if r*3+c < 2 else "#b9bfc6"}" stroke="#9aa4ad" stroke-width=".8"/>' for r in range(2) for c in range(3))
A["f8s1"] = svg("f8s1", f'''<rect width="{W}" height="{H}" fill="#dde3e6"/><g stroke="#c9d1d6" stroke-width="1.5">{"".join(f'<path d="M0 {y}H640"/>' for y in range(14, 220, 22))}{"".join(f'<path d="M{x} 0V220"/>' for x in range(20, 640, 22))}</g>
<rect x="36" y="30" width="110" height="96" fill="#b9c2c8"/><rect x="42" y="36" width="98" height="84" fill="url(#f8s1-sky)"/><rect x="42" y="104" width="98" height="16" fill="#8a7d70"/><path d="M42 104H140" stroke="#a89a88" stroke-width="2"/>
<circle cx="112" cy="102" r="7" fill="#ffe6c4" opacity=".9"/><path d="M91 36V120" stroke="#b9c2c8" stroke-width="4"/>
<rect x="232" y="14" width="236" height="150" rx="3" fill="#f3f1ec" stroke="#c9ccd1" stroke-width="3"/><rect x="242" y="24" width="216" height="130" fill="#e9e6df"/>
<path d="M242 76H458M242 128H458" stroke="#c9ccd1" stroke-width="4"/>
<rect x="258" y="40" width="22" height="36" rx="3" fill="#9fc3d8"/><rect x="286" y="50" width="16" height="26" rx="2" fill="#e8743b"/><rect x="420" y="46" width="24" height="30" rx="4" fill="#c9ccd1"/>
<rect x="262" y="88" width="56" height="40" rx="2" fill="#d98aa8"/><rect x="262" y="88" width="56" height="10" fill="#c06a8e"/><path d="M270 112h40M270 120h28" stroke="#f3f1ec" stroke-width="3"/>
<rect x="334" y="96" width="14" height="32" rx="4" fill="#f6f8f9" stroke="#c9ccd1"/><path d="M337 96l3-12h2l3 12z" fill="#f6f8f9" stroke="#c9ccd1"/><rect x="334" y="110" width="14" height="8" fill="#3f6fb0"/>
<g transform="rotate(-6 376 110)"><rect x="352" y="96" width="48" height="28" rx="3" fill="#d9dde3" stroke="#9aa4ad"/>{blister}</g>
<path d="M412 128v-26h20v26z" fill="#9fc3d8" opacity=".8"/><path d="M416 102l-4-26M426 102l4-28" stroke="#2d6b7a" stroke-width="3"/>
<path d="M468 14L540 34V150L468 164Z" fill="#c9d4da" stroke="#c9ccd1" stroke-width="3"/><path class="shine" d="M478 30L530 44V80L478 70Z" fill="#ffffff" opacity=".5"/>
<rect y="180" width="{W}" height="40" fill="#f0eee8"/><rect y="176" width="{W}" height="6" fill="#c9ccd1"/><ellipse cx="350" cy="196" rx="90" ry="14" fill="#e1e4e6"/>
<path d="M340 176v-12h20v6" stroke="#9aa4ad" stroke-width="5" fill="none"/>''',
 sky("f8s1", "#9fb6d4", "#e7b9b4", "#f4d6b8"))

# s2 The card by the compass: Biscuit's glare shield on the first hard cold morning, the whiskey compass on top, the little CO detector
# card stuck beside it, the CABIN HT knob pulled all the way out on the lower panel and warm air rising around it. Frost-blue sky,
# brown stubble and the snowy Front Range out the windshield.
A["f8s2"] = svg("f8s2", f'''<rect width="{W}" height="{H}" fill="url(#f8s2-sky)"/>{mountains(-14, "#8590ad", "#5d6c80")}<rect y="120" width="{W}" height="20" fill="#9c8a66"/><rect y="128" width="{W}" height="12" fill="#8a7a5a"/>
<path d="M0 100Q320 82 640 100V126H0Z" fill="#26292e"/>
<rect x="296" y="62" width="56" height="34" rx="6" fill="#1e2228"/><rect x="304" y="68" width="40" height="20" rx="3" fill="#e8e2d2"/>
<g stroke="#2a2d31" stroke-width="1.2">{"".join(f'<path d="M{308+i*4} 70v{4 if i%3 else 7}"/>' for i in range(9))}</g><path d="M324 68V88" stroke="{RED}" stroke-width="1.5"/><rect x="314" y="96" width="20" height="10" fill="#1e2228"/>
<rect y="124" width="{W}" height="96" fill="#3a3f46"/>
<rect x="364" y="130" width="40" height="30" rx="2" fill="#f6f4ee"/><circle cx="384" cy="145" r="8" fill="#a3a6a6"/><circle cx="384" cy="145" r="8" fill="none" stroke="#7d8183" stroke-width="1.2"/>
<rect x="250" y="130" width="40" height="22" rx="2" fill="#f6f4ee" transform="rotate(2 270 141)"/><path d="M256 137h28M256 143h22M256 149h26" stroke="#9aa4ad" stroke-width="1.5" transform="rotate(2 270 141)"/>
{six_pack(80, 150, 14, 34)}
<rect x="440" y="136" width="150" height="54" rx="3" fill="#1e2228"/>{"".join(f'<rect x="446" y="{141+i*16}" width="138" height="12" rx="2" fill="#2b3036"/><rect x="452" y="{144+i*16}" width="26" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}
<rect y="196" width="{W}" height="24" fill="#2a2d31"/>
<text x="300" y="210" text-anchor="middle" {FONT} font-size="7.5" fill="#d9dde3">CABIN HT</text>
<circle cx="340" cy="206" r="6" fill="#1e2228"/><rect x="337" y="190" width="6" height="16" fill="#c9ccd1"/><rect x="330" y="182" width="20" height="10" rx="4" fill="#d9dde3"/>
{steam(380, 216, 3, 12, "#f0c27a")}''',
 sky("f8s2", "#4f86c0", "#9cc0dc", "#dde8ee"))

# s3 Ellie is Biscuit: Claire's kitchen in Parker on Halloween afternoon. On the floor, a moving box with arm holes, two cardboard wings,
# a marker stripe and N4791E in Sharpie, a paper plate propeller on a brass fastener that spins, HI DAD in
# purple on the front, and a pillowcase. On the fridge a pizza magnet holds a small school picture with two old yellowed tape corners.
A["f8s3"] = svg("f8s3", f'''<rect width="{W}" height="{H}" fill="#e8dcc4"/>{c8_window("f8s3", 40, 26, 150, 96, "#c7b9a0", 14, "#9a8a6a")}
<rect y="172" width="{W}" height="48" fill="#b48a5e"/><path d="M0 172H640" stroke="#93704a" stroke-width="3"/><g stroke="#a07a50" stroke-width="1.2" opacity=".7">{"".join(f'<path d="M{x} 172V220"/>' for x in range(0, 640, 64))}</g>
<rect x="470" y="10" width="140" height="170" rx="6" fill="#eef0f1"/><path d="M470 72H610" stroke="#c9ccd1" stroke-width="2"/><rect x="480" y="36" width="5" height="26" rx="2" fill="#c9ccd1"/><rect x="480" y="84" width="5" height="40" rx="2" fill="#c9ccd1"/>
<rect x="526" y="86" width="40" height="50" fill="#f6f4ee"/><rect x="530" y="90" width="32" height="34" fill="#9fb6c4"/><circle cx="546" cy="104" r="6" fill="#6b5a4a" opacity=".55"/><path d="M534 124q12-14 24 0z" fill="#4f8a5c"/>
<g fill="#d8c98a" opacity=".85"><path d="M524 84l8 0 0 5-8 0z"/><path d="M560 134l8 0 0 5-8 0z"/></g><circle cx="546" cy="84" r="9" fill="#c0473b"/><circle cx="546" cy="84" r="6" fill="#e0b25c"/>
<rect x="500" y="30" width="16" height="16" rx="3" fill="{TEAL}"/><rect x="576" y="40" width="18" height="12" rx="3" fill="#e0b25c"/>
<path d="M258 92L340 92L376 74L294 74Z" fill="#c9a36e"/><path d="M340 92V176L376 160V74Z" fill="#b08a58"/><rect x="258" y="92" width="82" height="84" fill="#d1ad78"/>
<path d="M276 74q20-8 40 0" stroke="#8a6a44" stroke-width="2" fill="none"/>
<path d="M340 116L376 102" stroke="{MAR}" stroke-width="5"/><text x="0" y="0" font-family="Arial" font-weight="700" font-size="8.5" fill="#1e1a18" transform="translate(344 134) skewY(-22)">N4791E</text>
<path d="M258 112L176 98L174 112L258 128Z" fill="#c9a36e"/><path d="M376 96L452 84L454 98L376 112Z" fill="#b08a58"/><path d="M200 102h30" stroke="#8a8f96" stroke-width="5" opacity=".5"/>
<text x="299" y="164" text-anchor="middle" font-family="'Comic Sans MS', 'Chalkboard', Arial" font-weight="700" font-size="13" fill="#7a3fa0">HI DAD</text>
<g class="rock" style="--o:299px 128px"><ellipse cx="299" cy="128" rx="26" ry="26" fill="#f6f4ee" stroke="#d9d4c8" stroke-width="2"/><path d="M299 106V150M277 128H321" stroke="#e0dbd0" stroke-width="5"/></g><circle cx="299" cy="128" r="3.5" fill="#c9a04a"/>
<path d="M392 204q-6-18 6-26l30-4q14 8 10 30z" fill="#f3f1ec"/><path d="M398 180l-8-10 10 4M426 176l10-8-4 10" stroke="#d9d4c8" stroke-width="3" fill="none"/><circle cx="446" cy="200" r="4" fill="#e8743b"/><rect x="452" y="200" width="8" height="4" rx="1" fill="#7a3fa0"/><rect x="384" y="204" width="7" height="4" rx="1" fill="#e0b25c"/>''',
 sky("f8s3", "#6a9ac2", "#b4cddd", "#e9e0c8") + c8_clip("f8s3", 40, 26, 150, 96))

# s5 Sleep, meds, sick, anything: 6:50 on a still November morning, standing on the step looking across the top of Biscuit's left wing.
# The outboard half still feathered with frost, the inboard half toweled clean, the towel over the fuel cap, and Abby's coffee and the
# canvas hood bag set on the ramp by the tire. The sun is just up and the frost glints.
frost = "".join(f'<path d="M{x} {y}l4 -3M{x+2} {y-3}l3 3" stroke="#ffffff" stroke-width="1.1"/>' for x, y in [(x, y) for y in range(118, 166, 9) for x in range(330 + (y % 2) * 6, 640, 15)])
A["f8s5"] = svg("f8s5", f'''<rect width="{W}" height="{H}" fill="url(#f8s5-sky)"/>{mountains(-4, "#8590ad", "#5d6c80")}<rect y="144" width="{W}" height="76" fill="url(#f8s5-ramp)"/>
<g transform="translate(28 104) scale(.36)" opacity=".8">{biscuit()}</g>
<path d="M120 170L640 112V178L140 196Z" fill="#e8e6e0"/><path d="M120 170L640 112" stroke="#f6f8f9" stroke-width="3"/><path d="M140 196L640 178" stroke="#c9ccd1" stroke-width="3"/>
<g clip-path="url(#f8s5-f)"><rect x="330" y="100" width="320" height="100" fill="#dfe9f0" opacity=".85"/><g class="shine">{frost}</g></g>
<path d="M330 148L332 190" stroke="#c9ccd1" stroke-width="1" stroke-dasharray="3 3"/>
<ellipse cx="246" cy="172" rx="14" ry="4" fill="#9aa4ad"/><path d="M226 166q20-12 44 -6l-4 22q-18 6-36 0z" fill="#3f8a8a"/><path d="M232 170h30M234 176h26" stroke="#2d6b6b" stroke-width="2"/>
<rect x="44" y="190" width="66" height="26" rx="5" fill="#5a6470"/><path d="M52 190q25-14 50 0" stroke="#3a3f46" stroke-width="4" fill="none"/>
{paper_cup(140, 214, .9)}{steam(134, 168, 2, 12, "#ffffff")}''',
 sky("f8s5", "#7fa6cc", "#c9d9e4", "#f4dcc0") + vgrad("f8s5-ramp", (0, "#80848a"), (1, "#5a5f63")) + '<clipPath id="f8s5-f"><path d="M330 158L640 112V178L330 186Z"/></clipPath>')

# s6 Eyes closed: under the hood east of Bennett. The upper half of the view is the foggles' frosted lens, the stubble fields and the low
# white sun only a blur through it; below, sharp and calm, the panel, which is the only thing in the world.
A["f8s6"] = svg("f8s6", f'''<rect width="{W}" height="{H}" fill="url(#f8s6-sky)"/><rect y="56" width="{W}" height="50" fill="#b3a27a"/><g opacity=".6"><rect y="70" width="{W}" height="8" fill="#a8956c"/><rect y="84" width="{W}" height="12" fill="#c4b48d"/></g>
<circle cx="420" cy="40" r="30" fill="#ffffff" opacity=".7"/><circle class="glow" cx="420" cy="40" r="54" fill="#ffffff" opacity=".35"/>
<path d="M0 0H640V78Q320 94 0 78Z" fill="#d6dde2" opacity=".78"/><path d="M0 78Q320 94 640 78" stroke="#2a2d31" stroke-width="5" fill="none"/>
<path d="M0 82Q320 94 640 82V104H0Z" fill="#26292e"/><rect y="102" width="{W}" height="118" fill="#3a3f46"/>
{six_pack(130, 138, 24, 60)}
<rect x="330" y="124" width="120" height="66" rx="4" fill="#1e2228"/>{"".join(f'<rect x="336" y="{130+i*20}" width="108" height="14" rx="2" fill="#2b3036"/><rect x="342" y="{134+i*20}" width="26" height="6" fill="#58c070" opacity=".7"/>' for i in range(3))}
<rect x="470" y="126" width="100" height="62" rx="4" fill="#1e2228"/><rect x="476" y="132" width="70" height="50" fill="#3d5a4a"/><path d="M482 170l16-14 12 6 16-18" stroke="#e0b25c" stroke-width="2" fill="none"/>''',
 sky("f8s6", "#8fb2d0", "#d8e2e8", "#eef1f2"))

# s8 Three five right: on the way home from the east at 7,500. Centennial's two long parallel runways coming up in the windshield, the
# suburbs and the Front Range beyond, and Jordan's kneeboard on her right leg with the morning's notes in pencil, nothing legible.
A["f8s8"] = svg("f8s8", f'''<rect width="{W}" height="{H}" fill="url(#f8s8-sky)"/>{clouds(pts=((100, 30, .7), (470, 22, .6)))}{mountains(-26, "#8590ad", "#66758a")}
<rect y="96" width="{W}" height="44" fill="#a89878"/><g fill="#9a9184" opacity=".8">{"".join(f'<rect x="{x}" y="{98+(x*7)%30}" width="{18+(x*3)%16}" height="5"/>' for x in range(0, 640, 26))}</g>
<path d="M302 100L309 100L290 136H264Z" fill="#5f6366"/><path d="M322 100L328 100L334 136H312Z" fill="#5f6366"/><path d="M296 112h28M292 122h34" stroke="#6b6f72" stroke-width="1.5"/><path d="M305 104L278 134M325 104L323 134" stroke="#e8e6e0" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M0 132Q320 118 640 132V150H0Z" fill="#26292e"/><rect y="148" width="{W}" height="72" fill="#3a3f46"/>{six_pack(58, 168, 12, 30)}
<rect x="180" y="156" width="110" height="50" rx="4" fill="#1e2228"/>{"".join(f'<rect x="186" y="{161+i*15}" width="98" height="11" rx="2" fill="#2b3036"/><rect x="192" y="{164+i*15}" width="22" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}
<g transform="rotate(-8 520 190)"><rect x="452" y="150" width="140" height="92" rx="6" fill="#2b2f36"/><rect x="460" y="158" width="124" height="80" fill="#f6f4ee"/><rect x="500" y="146" width="44" height="12" rx="3" fill="#9aa4ad"/>
<path class="draw" d="M468 172q8-4 14 0t14 0 12 0M468 186q10-5 18 0t16 0M468 200q8-4 16 0t12-1M520 200q6 4 12 0" stroke="#4a4f56" stroke-width="1.6" fill="none"/></g>''',
 sky("f8s8", "#5f8fb8", "#a9c6da", "#e0e6e4"))

# s9 Window: the back step of Claire's house in Parker late on a November afternoon. Two mugs of tea on the concrete step with their tags
# hanging out, the kitchen door with its light on, a soccer ball by the fence, a bare cottonwood, and the mountains far off.
A["f8s9"] = svg("f8s9", f'''<rect width="{W}" height="{H}" fill="url(#f8s9-sky)"/>{mountains(14, "#8f8aa5", "#6d7088")}
<rect y="140" width="{W}" height="80" fill="#9a9a6a"/><rect y="132" width="{W}" height="12" fill="#8a7a5e"/><g stroke="#a58c66" stroke-width="5">{"".join(f'<path d="M{x} 104V142"/>' for x in range(250, 640, 22))}</g><path d="M240 112H640M240 130H640" stroke="#a58c66" stroke-width="5"/>
<g stroke="#5e5048" stroke-linecap="round" fill="none"><path d="M520 140V60" stroke-width="10"/><path d="M520 90L486 50M520 80L556 40M520 70L520 24M500 66L478 64M540 56L566 60M486 50L470 42M556 40L574 30" stroke-width="4"/></g>
<circle cx="470" cy="164" r="12" fill="#f3f1ec"/><path d="M466 156l8 0 3 7-7 5-7-5z" fill="#2b2b2b"/>
<rect x="0" y="0" width="200" height="220" fill="#c9b9a0"/><rect x="40" y="22" width="110" height="160" fill="#8a6a4a"/><rect x="54" y="36" width="82" height="62" fill="#f4d78e" opacity=".9" class="glow"/><path d="M95 36V98" stroke="#8a6a4a" stroke-width="4"/><circle cx="136" cy="118" r="4" fill="#c9ccd1"/>
<rect x="20" y="182" width="300" height="20" fill="#b9b5ac"/><rect x="0" y="200" width="360" height="20" fill="#a5a198"/><path d="M20 182H320" stroke="#d6d2c8" stroke-width="2"/>
<path d="M168 166h22v14q0 6-6 6h-10q-6 0-6-6z" fill="{TEAL}"/><path d="M190 170q7 0 7 5t-7 5" fill="none" stroke="{TEAL}" stroke-width="2.5"/><path d="M174 166q-2 10 -6 14" stroke="#e8e6e0" stroke-width="1"/><rect x="164" y="178" width="5" height="6" fill="#e0b25c"/>
<path d="M226 166h22v14q0 6-6 6h-10q-6 0-6-6z" fill="#c0473b"/><path d="M248 170q7 0 7 5t-7 5" fill="none" stroke="#c0473b" stroke-width="2.5"/><path d="M232 166q-2 10 -6 14" stroke="#e8e6e0" stroke-width="1"/><rect x="222" y="178" width="5" height="6" fill="#e0b25c"/>
{steam(176, 160, 1, 0, "#ffffff")}{steam(236, 160, 1, 0, "#ffffff")}''',
 sky("f8s9", "#6e8fb8", "#d8b49a", "#f0d2a8"))

# s10 Forty two: Hangar Six set up for the November safety meeting. Rows of folding chairs, the whiteboard with three people's handwriting
# on it, and on the folding table by the coffee a pink box of a dozen donuts, open. The coffee steams.
chairs = "".join(f'<g transform="translate({x} {y})"><rect x="0" y="0" width="30" height="22" rx="3" fill="#6b6f75"/><rect x="-2" y="24" width="34" height="6" rx="2" fill="#7a7f86"/><path d="M2 30L-2 {44+s}M28 30L32 {44+s}" stroke="#4a4f56" stroke-width="2.5"/></g>' for x, y, s in [(x, 128, 0) for x in (60, 112, 164, 216, 268)] + [(x, 150, 6) for x in (86, 138, 190, 242)])
A["f8s10"] = svg("f8s10", f'''<rect width="{W}" height="{H}" fill="#3a4a54"/>{"".join(f'<path d="M{x} 0V176" stroke="#33424b" stroke-width="3"/>' for x in range(0, 640, 18))}
<path class="glow" d="M120 0L20 176H420L320 0Z" fill="#fff4d0" opacity=".08"/>
<rect x="70" y="14" width="250" height="100" rx="3" fill="#9aa4ad"/><rect x="74" y="18" width="242" height="92" fill="{CRM}"/>
<g stroke="{NAVY}" stroke-width="2.2" stroke-linecap="round"><path d="M86 32h60M86 44h70M86 56h50"/></g><g stroke="#5a6470" stroke-width="1.6" stroke-linecap="round"><path d="M176 32h40M176 42h52M176 52h44M176 62h36"/></g>
<g stroke="#c0473b" stroke-width="2.6" stroke-linecap="round"><path d="M240 32h56M240 46h44M240 60h60M240 74h48M240 88h40"/></g>
<rect y="176" width="{W}" height="44" fill="#55595c"/><path d="M0 176H640" stroke="#6b6f72" stroke-width="2"/>
{chairs}
<path d="M392 140h200l-4 6H396z" fill="#e6e1d6"/><path d="M410 146L440 196M440 146L410 196M550 146L580 196M580 146L550 196" stroke="#8a8f96" stroke-width="3.5"/>
<path d="M440 112L520 112L530 126L450 126Z" fill="#f2b8c6"/><rect x="440" y="126" width="80" height="14" fill="#f2a6b8"/>
<g>{"".join(f'<circle cx="{456+c*16}" cy="{116+r*7}" r="5.5" fill="{["#c98a4a","#e8c08a","#7a4a2a","#f0d6e0"][(r+c)%4]}"/><circle cx="{456+c*16}" cy="{116+r*7}" r="1.8" fill="#f2b8c6"/>' for r in range(2) for c in range(5))}</g>
<rect x="548" y="96" width="30" height="44" rx="4" fill="#9aa4ad"/><rect x="552" y="88" width="22" height="9" rx="3" fill="#6b6f75"/><rect x="574" y="118" width="8" height="5" fill="#4a4f56"/>{steam(556, 84, 2, 10, "#e8e6e0")}
<g fill="#f3f1ec"><rect x="530" y="126" width="9" height="13" rx="1"/><rect x="518" y="128" width="9" height="11" rx="1"/></g>''')

# s11 Every box: the briefing room table on Friday afternoon. The stapled personal minimums packet with a coffee ring on its cover,
# a blank lined index card and a pencil, Jordan's logbook open beside it, and Abby's logbook across the table. Ramp out the window.
A["f8s11"] = svg("f8s11", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>{c8_window("f8s11", 380, 18, 230, 92, "#bfb29c", 20, "#74787b")}
<g transform="translate(440 82) scale(.26)">{biscuit()}</g>
<rect y="120" width="{W}" height="100" fill="#8a7458"/><path d="M0 120H640" stroke="#6e5c46" stroke-width="3"/>
<g transform="rotate(-5 150 168)"><rect x="80" y="128" width="140" height="90" fill="#f6f4ee"/><rect x="84" y="132" width="140" height="90" fill="#efece4" opacity=".6"/>
<rect x="96" y="140" width="108" height="10" fill="{NAVY}"/><path d="M96 160h90M96 168h70" stroke="#9aa4ad" stroke-width="3"/><rect x="88" y="130" width="10" height="3" fill="#8a8f96"/>
<circle cx="180" cy="192" r="16" fill="none" stroke="#b08a5a" stroke-width="3" opacity=".55"/></g>
<g transform="rotate(4 298 168)"><rect x="258" y="144" width="84" height="52" fill="#fbfaf6"/><path d="M262 152H338" stroke="#d98a8a" stroke-width=".9"/>{"".join(f'<path d="M262 {160+i*8}H338" stroke="#a9c6da" stroke-width=".8"/>' for i in range(4))}</g>
<g transform="rotate(-24 360 196)"><rect x="306" y="192" width="100" height="6" rx="2" fill="#e0b25c"/><path d="M406 192l9 3-9 3z" fill="#d9b48a"/><rect x="300" y="192" width="8" height="6" fill="#d98a8a"/></g>
<g transform="rotate(2 500 172)"><path d="M420 140H500V206H420Z" fill="#f6f4ee"/><path d="M500 140H580V206H500Z" fill="#efece4"/><path d="M500 140V206" stroke="#c9ccd1" stroke-width="2"/><rect x="420" y="140" width="160" height="7" fill="#2d4f7a"/>
{"".join(f'<path d="M424 {156+i*10}H576" stroke="#b9c4cc" stroke-width="1"/>' for i in range(5))}<path d="M430 153q6-3 10 0t10 0M470 153h20M512 153q6-3 12 0" stroke="{NAVY}" stroke-width="1.5" fill="none"/></g>
<g transform="rotate(-10 610 150)"><rect x="590" y="124" width="70" height="50" fill="#5a3a2a"/><rect x="594" y="128" width="62" height="42" fill="#6b4a36"/></g>''',
 sky("f8s11") + c8_clip("f8s11", 380, 18, 230, 92))

# s12 Nine o'clock: Jordan's kitchen table at first light on Saturday. The minimums card propped against the sugar bowl, a mug of coffee,
# her phone face up, the kneeboard and a pencil, and the sky just turning pale over the rooftops.
A["f8s12"] = svg("f8s12", f'''<rect width="{W}" height="{H}" fill="#d7d0c2"/>{c8_window("f8s12", 70, 20, 200, 100, "#bdb3a2", 22, "#6b6560")}
<g fill="#5f5a58" clip-path="url(#f8s12-w)"><path d="M70 120v-14l20-10 20 10v-6l22-12 22 12v20h40v-12l16-8 16 8v12h44v20H70z"/></g>
<rect y="130" width="{W}" height="90" fill="#9c7a56"/><path d="M0 130H640" stroke="#7e6244" stroke-width="3"/>
<path d="M300 178q0-22 30-22t30 22v14q0 8-8 8h-44q-8 0-8-8z" fill="#f3f1ec"/><ellipse cx="330" cy="156" rx="22" ry="5" fill="#e2ddd2"/><circle cx="330" cy="150" r="4" fill="#e2ddd2"/>
{c8_card(286, 132, -10)}
<path d="M396 166h30v26q0 7-7 7h-16q-7 0-7-7z" fill="#5a6f8a"/><path d="M426 172q9 0 9 7t-9 7" fill="none" stroke="#5a6f8a" stroke-width="3"/>{steam(404, 158, 2, 11, "#ffffff")}
<g transform="rotate(12 480 186)"><rect x="462" y="160" width="34" height="60" rx="6" fill="#1e2228"/><rect x="466" y="166" width="26" height="46" rx="2" fill="#3a4a54"/></g>
<g transform="rotate(-6 160 186)"><rect x="100" y="152" width="120" height="70" rx="5" fill="#2b2f36"/><rect x="108" y="160" width="104" height="60" fill="#f6f4ee"/><path d="M116 172h70M116 184h56M116 196h80" stroke="#9aa4ad" stroke-width="2.5" stroke-linecap="round"/></g>''',
 sky("f8s12", "#8fa6c8", "#d9c7b4", "#f2dcc0") + c8_clip("f8s12", 70, 20, 200, 100))

# End, the card: Saturday at nine, Biscuit at the tie down in a hard northwest wind with her chains tight, the windsock straight out, the
# clouds racing over the Front Range, and two headsets hung on the open door. Nobody flies today, on purpose.
A["f8-end"] = svg("f8-end", f'''<rect width="{W}" height="{H}" fill="url(#f8-end-sky)"/>{clouds("drift", ".95", ((40, 26, .9), (260, 40, .7), (470, 20, 1)))}{mountains(6, "#8590ad", "#5d6c80")}
<g fill="#5a6470"><rect x="430" y="120" width="130" height="22"/></g><rect y="138" width="{W}" height="82" fill="url(#f8-end-ramp)"/>
<g transform="translate(110 -6) scale(1.12)">{biscuit("open")}</g>
<path d="M300 129L292 204M232 132L240 204" stroke="#9aa4ad" stroke-width="2" stroke-dasharray="4 2"/><path d="M286 204h14M234 204h14" stroke="#e0b25c" stroke-width="4"/>
<g transform="translate(222 108)"><path d="M0 0q6-10 12 0" stroke="#7a7f86" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="5" rx="3" ry="5" fill="#5a5f66"/><ellipse cx="12" cy="5" rx="3" ry="5" fill="#5a5f66"/></g>
<g transform="translate(206 112)"><path d="M0 0q6-10 12 0" stroke="#2d4f7a" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="5" rx="3" ry="5" fill="#23395b"/><ellipse cx="12" cy="5" rx="3" ry="5" fill="#23395b"/></g>
{windsock(560, 84, 74, 1.05)}''',
 sky("f8-end", "#4f86c0", "#9cc0dc", "#e2eaee") + vgrad("f8-end-ramp", (0, "#7b7f80"), (1, "#4f5457")))


# ---------------------------------------------------------------- Chapter 9
# Chapter 9 keys (November: tan stubble and patches of old snow on the plains, fresh snow low on the Front Range): f9-lesson, f9s1,
# f9s2, f9s4, f9s5, f9s7, f9s8, f9s9, f9s10, f9s12, f9-end. Skipped: f9s3 (the page shows the kneeboard of altitude floors as a prop, and
# its kitchen table repeats f9s2), f9s6 (the nav log and the flight plan are both props on that page) and f9s11 (the scene turns on a snow
# shower across the route; a weather picture would break the no storms rule, and the diversion itself is the quiz).

def c9_plains(y0, snow=True):
    """The plains in November from the air: tan and brown stubble, a few white patches of old snow, dull green pivots."""
    cols = ["#b9a682", "#a6926c", "#c6b896", "#968461", "#b0a07a"]
    rows, yy, hgt, i = "", y0, 6, 0
    while yy < 240:
        n, x, w = 0, -200, 40 + (yy - y0) * 1.6
        while x < 840:
            c = "#dcdfdc" if snow and (i * 7 + n * 5) % 13 == 0 else cols[(i + n * 3) % 5]
            rows += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{c}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 2
    return rows + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.28:.1f}" fill="#8f9470"/>' for x, y, rx in ((140, y0 + 14, 12), (470, y0 + 10, 9), (580, y0 + 34, 20)))


def c9_cockpit_top(key, y=150):
    """Glare shield and the top of Biscuit's panel along the bottom of a windshield view."""
    return (f'<path d="M0 {y-14}Q320 {y-28} 640 {y-14}V{y+4}H0Z" fill="#26292e"/><rect y="{y}" width="{W}" height="{H-y}" fill="#3a3f46"/>'
            f'<path d="M0 0H640V10Q320 2 0 10Z" fill="#3a3f46"/><path d="M0 0V{y-10}L22 10Z M640 0V{y-10}L618 10Z" fill="#3a3f46"/>')


def c9_cup(x, y, col=TEAL, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0h28v24q0 7-7 7H7q-7 0-7-7z" fill="{col}"/>'
            f'<path d="M28 6q9 0 9 7t-9 7" fill="none" stroke="{col}" stroke-width="3"/></g>')


# Lesson, going somewhere: the two tools on the kneeboard. The new clear plotter with its ruler edge and half moon of degrees, and
# Danny's aluminum E6B from the door pocket, wind side up with one small pencil dot circled in the grid, and a pencil you don't love.
grid = "".join(f'<path d="M{392+i*14} 40V186" stroke="#9aa4ad" stroke-width=".8"/>' for i in range(9)) + "".join(f'<path d="M386 {48+i*14}H520" stroke="#9aa4ad" stroke-width=".8"/>' for i in range(10))
A["f9-lesson"] = svg("f9-lesson", f'''<rect width="{W}" height="{H}" fill="#7a6a58"/><g stroke="#6e5f4e" stroke-width="2" opacity=".7"><path d="M0 60H640M0 140H640"/></g>
<g transform="rotate(-3 320 110)"><rect x="40" y="16" width="560" height="190" rx="6" fill="#2b2f36"/><rect x="52" y="26" width="536" height="172" fill="#ece6d4"/>
<path d="M52 96q90-24 180 8t180-6 176 4V198H52z" fill="#e0dcc0" opacity=".8"/><path d="M60 60L580 170" stroke="#c9c3a8" stroke-width="1"/></g>
<g transform="rotate(-10 200 110)"><path d="M60 130H330V150H60Z" fill="#dfeef4" opacity=".75" stroke="#9fbfd0" stroke-width="1.5"/>{"".join(f'<path d="M{66+i*9} 130v{6 if i%5 else 10}" stroke="#3a5a74" stroke-width="1"/>' for i in range(30))}
<path d="M120 130A76 76 0 0 1 272 130Z" fill="#dfeef4" opacity=".6" stroke="#9fbfd0" stroke-width="1.5"/>{"".join(f'<path d="M196 130l0 -{70 if k%3 else 62}" transform="rotate({k*10-90} 196 130)" stroke="#3a5a74" stroke-width=".8" stroke-dasharray="0 {62 if k%3 else 56} 8 200"/>' for k in range(19))}
<circle cx="196" cy="130" r="3" fill="none" stroke="#3a5a74"/></g>
<g transform="rotate(8 452 112)"><rect x="370" y="28" width="164" height="170" rx="8" fill="#b9bec4"/><rect x="376" y="34" width="152" height="158" rx="5" fill="#cfd4d9"/>
<rect x="386" y="40" width="134" height="146" fill="#eef1f2" opacity=".9"/>{grid}<path d="M453 40V186" stroke="#c0473b" stroke-width="1.2"/>
<circle cx="453" cy="113" r="9" fill="none" stroke="#3a5a74" stroke-width="2"/><circle cx="478" cy="94" r="2.2" fill="#2b2b2b"/><circle class="glow" cx="478" cy="94" r="6" fill="none" stroke="#2b2b2b" stroke-width="1.2"/>
<rect x="424" y="190" width="58" height="12" rx="3" fill="#9aa4ad"/></g>
<g transform="rotate(-28 300 190)"><rect x="244" y="186" width="110" height="7" rx="2" fill="#e0b25c"/><path d="M354 186l10 3.5-10 3.5z" fill="#d9b48a"/><rect x="236" y="186" width="9" height="7" fill="#d98a8a"/></g>''')

# s1 A straight line: the Denver sectional unfolded across two briefing room tables with a coffee mug pinning each corner, the new plotter
# on it and one pencil line from Centennial northeast that runs straight into the middle of a set of blue rings. Generic chart, not a copy.
A["f9s1"] = svg("f9s1", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/><rect y="160" width="{W}" height="60" fill="#7a6a58"/>
<rect x="20" y="18" width="600" height="176" fill="#e6e4cc"/><path d="M20 120q80-30 170 4t180-14 250 10V194H20z" fill="#dcdcb4"/><path d="M320 18V194" stroke="#c9c7ae" stroke-width="2"/>
<g fill="none" stroke="#3f6fb0"><circle cx="360" cy="70" r="30" stroke-width="2.5"/><circle cx="360" cy="70" r="56" stroke-width="2.5"/><circle cx="360" cy="70" r="86" stroke-width="2.5" opacity=".8"/></g>
<g fill="none" stroke="#8a5aa0" stroke-width="1.6" stroke-dasharray="5 3"><circle cx="210" cy="140" r="24"/></g>
<path d="M90 60q40 20 60 70t80 56" stroke="#6b8ac0" stroke-width="2" fill="none"/><path d="M40 170q120-20 200-80t220-60" stroke="#c46a5a" stroke-width="1.5" fill="none"/>
<circle cx="210" cy="140" r="4" fill="#8a5aa0"/><circle cx="470" cy="34" r="4" fill="#8a5aa0"/>
<path d="M210 140L470 34" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
<g transform="rotate(-22 340 100)"><rect x="200" y="96" width="270" height="18" fill="#dfeef4" opacity=".6" stroke="#9fbfd0"/></g>
{c9_cup(26, 12, TEAL, .9)}{c9_cup(584, 10, "#c0473b", .9)}{c9_cup(24, 172, "#e0b25c", .9)}{c9_cup(586, 172, "#5a6f8a", .9)}''')

# s2 East is least: Claire's kitchen table in the evening light. Ellie's little plastic cereal-box compass on her math worksheet next to a
# protractor, Jordan's nav log and pencil on the other side, a plate of tamales in the middle, and the neighbors' garage out the window.
A["f9s2"] = svg("f9s2", f'''<rect width="{W}" height="{H}" fill="#e8dcc4"/>
<rect x="380" y="16" width="220" height="100" fill="#c7b9a0"/><g clip-path="url(#f9s2-w)"><rect x="386" y="22" width="208" height="88" fill="url(#f9s2-sky)"/><rect x="386" y="80" width="208" height="30" fill="#9a8f7c"/>
<path d="M430 92v-30l30-18 30 18v30z" fill="#b8a48a"/><rect x="444" y="72" width="34" height="20" fill="#8a7a66"/><path d="M500 110V60l20-10 20 10v50z" fill="#c8b8a0"/></g><path d="M490 22V110M386 66H594" stroke="#c7b9a0" stroke-width="5"/>
<path class="glow" d="M300 0L240 40H400L340 0Z" fill="#fff1c2" opacity=".35"/><path d="M300 0h40v14h-40z" fill="#8a8f96"/>
<rect y="126" width="{W}" height="94" fill="#a77d55"/><path d="M0 126H640" stroke="#8a6444" stroke-width="3"/>
<g transform="rotate(-6 130 170)"><rect x="70" y="136" width="120" height="80" fill="#f6f4ee"/>{"".join(f'<path d="M80 {150+i*12}h{70+(i*13)%30}" stroke="#9aa4ad" stroke-width="2"/>' for i in range(5))}
<path d="M90 206A40 40 0 0 1 170 206Z" fill="#e8f2f6" opacity=".7" stroke="#8ab0c4" stroke-width="1.5"/></g>
<circle cx="236" cy="158" r="20" fill="#e0b25c"/><circle cx="236" cy="158" r="15" fill="#fbfaf6"/><g class="creep" style="--o:236px 158px"><path d="M236 145l3 13h-6z" fill="#c0473b"/><path d="M236 171l3-13h-6z" fill="#3a3f46"/></g><circle cx="236" cy="158" r="2" fill="#2b2b2b"/>
<ellipse cx="330" cy="176" rx="50" ry="16" fill="#f3f1ec"/><g fill="#d8b46a">{"".join(f'<path d="M{306+i*16} 168l14 4-2 10-14-4z"/>' for i in range(3))}</g>
<g transform="rotate(4 480 172)"><rect x="410" y="138" width="140" height="80" fill="#f6f4ee"/><rect x="410" y="138" width="140" height="10" fill="#2d4f7a"/>{"".join(f'<path d="M410 {160+i*12}H550" stroke="#b9c4cc"/>' for i in range(5))}{"".join(f'<path d="M{440+i*24} 148V218" stroke="#b9c4cc"/>' for i in range(5))}
<path d="M416 156q5-3 9 0t9 0M446 156q6-3 12 0M470 156q5-3 9 0t8 0" stroke="#23395b" stroke-width="1.4" fill="none"/></g>
<g transform="rotate(-30 580 190)"><rect x="530" y="186" width="90" height="6" rx="2" fill="#e0b25c"/><path d="M620 186l9 3-9 3z" fill="#d9b48a"/></g>''',
 sky("f9s2", "#6f8fb8", "#c9b8a8", "#efd6b4") + '<clipPath id="f9s2-w"><rect x="386" y="22" width="208" height="88"/></clipPath>')

# s4 Sticky note: north of I-70 after Abby's turns under the hood. A yellow sticky note with a frown doodled on it stuck over the GPS screen,
# and below, brown and white fields, a dirt road and a center pivot laid out in a circle. Nothing out there to recognize.
A["f9s4"] = svg("f9s4", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f9s4-w)"><rect width="{W}" height="140" fill="url(#f9s4-sky)"/>{clouds(pts=((80, 24, .7), (420, 18, .6)))}{c9_plains(70)}
<path d="M-20 130L660 96" stroke="#d8ccb0" stroke-width="3"/><g transform="translate(330 104)"><ellipse rx="46" ry="12" fill="#a8a07c" stroke="#8f9470" stroke-width="2"/><path d="M0 0L44 -3" stroke="#c9ccd1" stroke-width="2"/></g></g>
{c9_cockpit_top("f9s4", 150)}{six_pack(70, 172, 13, 32)}
<rect x="300" y="152" width="160" height="62" rx="4" fill="#1e2228"/><rect x="308" y="158" width="114" height="50" fill="#3d5a4a"/><circle cx="440" cy="170" r="4" fill="#4a4f56"/><circle cx="440" cy="196" r="4" fill="#4a4f56"/>
<g transform="rotate(-5 365 183)"><rect x="334" y="154" width="62" height="58" fill="#f4e46a"/><path d="M334 154h62v8h-62z" fill="#e8d55a"/>
<circle cx="356" cy="178" r="2.5" fill="#2b2b2b"/><circle cx="374" cy="178" r="2.5" fill="#2b2b2b"/><path d="M352 198q13-10 26 0" stroke="#2b2b2b" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
<rect x="500" y="156" width="110" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="506" y="{161+i*16}" width="98" height="12" rx="2" fill="#2b3036"/><rect x="512" y="{164+i*16}" width="22" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}''',
 sky("f9s4", "#5f8fb8", "#a9c6da", "#dde4e4") + '<clipPath id="f9s4-w"><path d="M22 10Q320 2 618 10L640 136Q320 122 0 136Z"/></clipPath>')

# s5 Thirty five preferred: Greeley on a calm, clear November morning from twelve miles out. The city spread on the left, the airport on
# its east side with two long runways in an L, a limp windsock by the field, and the plains going on forever to the east.
A["f9s5"] = svg("f9s5", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f9s5-w)"><rect width="{W}" height="140" fill="url(#f9s5-sky)"/><g transform="translate(0 -40) scale(1 .8)">{mountains(0, "#9098b2", "#7a86a0")}</g>{c9_plains(64)}
<g fill="#9c9488">{"".join(f'<rect x="{x}" y="{70+(x*7)%16}" width="{10+(x*5)%12}" height="{5+(x*3)%5}"/>' for x in range(20, 300, 14))}</g><g fill="#6f8c64">{"".join(f'<circle cx="{x}" cy="{74+(x*11)%18}" r="3"/>' for x in range(30, 300, 23))}</g>
<path d="M340 104L520 100L518 106L340 110Z" fill="#6b6f72"/><path d="M372 76L380 76L366 112L356 112Z" fill="#6b6f72"/><path d="M350 107h160" stroke="#e8e6e0" stroke-width=".8" stroke-dasharray="4 4"/>
<rect x="396" y="84" width="30" height="8" fill="#8a8f96"/><path d="M440 86v8" stroke="#9aa4ad" stroke-width="1.2"/><path d="M440 86l6 4-6 1z" fill="#e8743b"/></g>
{c9_cockpit_top("f9s5", 150)}{six_pack(70, 172, 13, 32)}
<rect x="300" y="156" width="110" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="306" y="{161+i*16}" width="98" height="12" rx="2" fill="#2b3036"/><rect x="312" y="{164+i*16}" width="22" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}
<rect x="440" y="156" width="100" height="54" rx="4" fill="#1e2228"/><rect x="446" y="162" width="72" height="42" fill="#3d5a4a"/><path d="M452 196l14-12 12 6 14-16" stroke="#e0b25c" stroke-width="2" fill="none"/>''',
 sky("f9s5", "#5f8fb8", "#a9c6da", "#dfe4e2") + '<clipPath id="f9s5-w"><path d="M22 10Q320 2 618 10L640 136Q320 122 0 136Z"/></clipPath>')

# s7 The known conditions: the briefing room early on Sunday, the window just going pale. Two breakfast burritos in foil from the place
# on Arapahoe Road, one pushed across the table, the printed weather sheet between them, and the coffee.
A["f9s7"] = svg("f9s7", f'''<rect width="{W}" height="{H}" fill="#d0c6b4"/>
<rect x="420" y="18" width="190" height="104" fill="#bfb29c"/><g clip-path="url(#f9s7-w)"><rect x="426" y="24" width="178" height="92" fill="url(#f9s7-sky)"/><g transform="translate(426 30) scale(.28)">{mountains(0, "#7a7f9c", "#5c6378")}</g><rect x="426" y="96" width="178" height="20" fill="#5f6366"/></g><path d="M515 24V116M426 70H604" stroke="#bfb29c" stroke-width="5"/>
<rect y="134" width="{W}" height="86" fill="#7a6a58"/><path d="M0 134H640" stroke="#665746" stroke-width="3"/>
<g transform="rotate(-4 300 176)"><rect x="240" y="140" width="120" height="76" fill="#f6f4ee"/><g font-family="Courier New, Courier, monospace" font-size="6" fill="#4a4f56">{"".join(f'<path d="M248 {152+i*9}h{80+(i*17)%30}" stroke="#7a7f86" stroke-width="2.2" stroke-dasharray="{3+i%3} 2"/>' for i in range(7))}</g></g>
<g transform="rotate(-14 130 178)"><path d="M70 168q0-14 14-14h96q14 0 14 14v8q0 14-14 14H84q-14 0-14-14z" fill="#c9ccd1"/><path d="M84 160l20 26M120 158l18 28M156 158l16 26" stroke="#e8eaec" stroke-width="3"/><path d="M180 154q14 0 14 14v8q0 14-14 14" fill="#e0b25c" opacity=".8"/></g>
<g transform="rotate(10 470 180)"><path d="M410 172q0-14 14-14h96q14 0 14 14v8q0 14-14 14h-96q-14 0-14-14z" fill="#c9ccd1"/><path d="M424 164l20 26M460 162l18 28M496 162l16 26" stroke="#e8eaec" stroke-width="3"/></g>
{c9_cup(560, 150, TEAL)}{steam(568, 142, 2, 11, "#ffffff")}''',
 sky("f9s7", "#7f93b4", "#c6bfc2", "#f0d4b4") + '<clipPath id="f9s7-w"><rect x="426" y="24" width="178" height="92"/></clipPath>')

# s8 Twenty four gallons: 7:35 on a cold, clean Sunday morning at the tie down. Standing at Biscuit's wing root, the clear fuel dipping tube
# held up out of the left tank with a band of blue fuel in it, the fuel cap hanging on its chain, and Walt's two coffees on the wing.
A["f9s8"] = svg("f9s8", f'''<rect width="{W}" height="{H}" fill="url(#f9s8-sky)"/>{mountains(2, "#8590ad", "#5d6c80")}<rect y="146" width="{W}" height="74" fill="url(#f9s8-ramp)"/>
<g transform="translate(470 92) scale(.36)" opacity=".8">{biscuit()}</g>
<path d="M0 130L640 104V138L0 176Z" fill="#e8e6e0"/><path d="M0 130L640 104" stroke="#f6f8f9" stroke-width="3"/><path d="M0 176L640 138" stroke="#c9ccd1" stroke-width="4"/>
<ellipse cx="250" cy="134" rx="20" ry="6" fill="#9aa4ad"/><ellipse cx="250" cy="132" rx="14" ry="4" fill="#6b6f75"/><path d="M230 134q-12 16 6 26" stroke="#8a8f96" stroke-width="2" fill="none"/><circle cx="238" cy="160" r="8" fill="#9aa4ad"/><circle cx="238" cy="160" r="4" fill="#6b6f75"/>
<g class="rock" style="--o:290px 200px"><rect x="282" y="24" width="16" height="118" rx="5" fill="#eaf3f8" opacity=".55" stroke="#b7c8d4" stroke-width="2"/><rect x="284" y="80" width="12" height="58" rx="3" fill="#7fb6e2" opacity=".85"/><path d="M286 30V136" stroke="#ffffff" stroke-width="2" opacity=".6"/>
{"".join(f'<path d="M298 {40+i*10}h-5" stroke="#5a7a94" stroke-width="1"/>' for i in range(10))}</g>
{paper_cup(410, 124, .7)}{paper_cup(432, 122, .7)}{steam(404, 90, 2, 14, "#ffffff")}''',
 sky("f9s8", "#6a9ac2", "#b8d0e0", "#e8ecec") + vgrad("f9s8-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s9 Ready for departure: climbing out of Centennial eastbound on a bright, cold morning, Cherry Creek Reservoir coming up blue and flat on
# the left of the nose, the suburbs spread around it and the plains beyond. The airplane rocks a little in the climb.
A["f9s9"] = svg("f9s9", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f9s9-w)"><g class="rock" style="--o:320px 90px"><rect x="-100" y="-100" width="840" height="200" fill="url(#f9s9-sky)"/>{clouds(pts=((120, 24, .7), (450, 30, .6)))}
<rect x="-100" y="62" width="840" height="200" fill="#a89a80"/><g fill="#9a9184">{"".join(f'<rect x="{x}" y="{66+(x*7)%40}" width="{10+(x*5)%14}" height="{5+(x*3)%6}"/>' for x in range(-40, 680, 13))}</g>
<g fill="#7f8f6a" opacity=".7">{"".join(f'<circle cx="{x}" cy="{70+(x*11)%40}" r="3.5"/>' for x in range(0, 640, 19))}</g>
<path d="M120 84q50-14 110-4q30 12 10 24q-60 12-130 0q-20-10 10-20z" fill="#5f97c4"/><path d="M140 86q40-8 80-2" stroke="#9fc7e2" stroke-width="2" fill="none"/>
<path d="M-40 120L700 90" stroke="#8a8f96" stroke-width="3"/></g></g>
{c9_cockpit_top("f9s9", 150)}{six_pack(70, 172, 13, 32)}
<rect x="300" y="156" width="110" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="306" y="{161+i*16}" width="98" height="12" rx="2" fill="#2b3036"/><rect x="312" y="{164+i*16}" width="22" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}
<path d="M520 220v-36h22v36z" fill="#1e2228"/>''',
 sky("f9s9", "#5f8fb8", "#a9c6da", "#dfe4e2") + '<clipPath id="f9s9-w"><path d="M22 10Q320 2 618 10L640 136Q320 122 0 136Z"/></clipPath>')

# s10 A mile left: Strasburg on time. The interstate running across the plains, the grain elevator and the little grid of streets below,
# and far off on the left horizon the white tent roof of Denver International, like laundry somebody forgot to bring in.
A["f9s10"] = svg("f9s10", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f9s10-w)"><rect width="{W}" height="140" fill="url(#f9s10-sky)"/>{clouds(pts=((260, 20, .6), (520, 30, .7)))}{c9_plains(60)}
<g transform="translate(70 56)"><path d="M0 4l6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6v4H0z" fill="#f3f5f6"/><path d="M14 -2V-8M38 -2V-10" stroke="#e8eaec" stroke-width="1.2"/></g>
<path d="M-20 92L660 72" stroke="#7f8387" stroke-width="5"/><path d="M-20 92L660 72" stroke="#c9ccd1" stroke-width="1" stroke-dasharray="6 6"/>
<g transform="translate(360 96)"><g fill="#a49c90">{"".join(f'<rect x="{c*16}" y="{r*7}" width="12" height="5"/>' for r in range(3) for c in range(6))}</g><g fill="#6f8c64">{"".join(f'<circle cx="{c*16+14}" cy="{r*7+6}" r="2"/>' for r in range(3) for c in range(5))}</g>
<rect x="-30" y="-18" width="10" height="30" fill="#d8d4cc"/><rect x="-20" y="-12" width="10" height="24" fill="#cfcbc2"/><rect x="-36" y="-26" width="12" height="10" fill="#bdb8ae"/></g></g>
{c9_cockpit_top("f9s10", 150)}{gauge(70, 180, 17, "hi")}{gauge(118, 180, 17, "alt")}
<rect x="300" y="156" width="110" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="306" y="{161+i*16}" width="98" height="12" rx="2" fill="#2b3036"/><rect x="312" y="{164+i*16}" width="22" height="5" fill="#58c070" opacity=".7"/>' for i in range(3))}
<g transform="rotate(-6 540 196)"><rect x="480" y="160" width="130" height="80" rx="5" fill="#2b2f36"/><rect x="488" y="168" width="114" height="70" fill="#f6f4ee"/>{"".join(f'<path d="M488 {180+i*10}H602" stroke="#b9c4cc"/>' for i in range(5))}<path d="M494 176q5-3 9 0t9 0M530 176h16" stroke="#4a4f56" stroke-width="1.4" fill="none"/></g>''',
 sky("f9s10", "#5f8fb8", "#a9c6da", "#e2e6e2") + '<clipPath id="f9s10-w"><path d="M22 10Q320 2 618 10L640 136Q320 122 0 136Z"/></clipPath>')

# s12 Caution wake turbulence: on the right downwind at the Space Port, the long runway off the right wing, the tower beside it, and a small
# white business jet low on final with its gear down, catching the sun. It looks harmless from here.
A["f9s12"] = svg("f9s12", f'''<rect width="{W}" height="{H}" fill="url(#f9s12-sky)"/>{clouds("drift", ".9", ((60, 30, .8), (300, 18, .6)))}
<g transform="translate(0 -18) scale(1 .7)">{mountains(0, "#9098b2", "#7a86a0")}</g>{c9_plains(92, False)}
<path d="M110 150L560 118L590 126L150 172Z" fill="#6b6f72"/><path d="M140 160L570 124" stroke="#e8e6e0" stroke-width="1.5" stroke-dasharray="10 8"/>
<rect x="300" y="104" width="10" height="34" fill="#c9ccd1"/><path d="M294 96h22l-4 10h-14z" fill="#3d5a6a"/><rect x="330" y="122" width="44" height="14" fill="#9aa4ad"/>
<g transform="translate(470 96) rotate(-5) scale(1.5)"><path d="M-22 0Q-22 -4 -14 -4H16L24 -14H28L26 -3L22 2H-16Q-22 2 -22 0Z" fill="#f3f5f6"/><path d="M-14 -3h4v2h-4zM-8 -3h3v2h-3zM-3 -3h3v2h-3z" fill="#3d5a6a"/><rect x="10" y="-7" width="10" height="4" rx="2" fill="#d9dde3"/><path d="M-4 1L8 6H12L6 1Z" fill="#d9dde3"/><path d="M-14 2v4M4 2v5" stroke="#6b6f75" stroke-width="1.1"/><circle cx="-14" cy="6.5" r="1.3" fill="#2b2b2b"/><circle cx="4" cy="7.5" r="1.3" fill="#2b2b2b"/><path class="shine" d="M-18 -3H16" stroke="#ffffff" stroke-width="1"/></g>
<path d="M0 0H640V18Q320 6 0 18Z" fill="#e8e6e0"/><path d="M0 18Q320 6 640 18V24Q320 12 0 24Z" fill="#c9ccd1"/>
<path d="M520 24L600 220" stroke="#c9ccd1" stroke-width="9"/>''',
 sky("f9s12", "#5f8fb8", "#a9c6da", "#e0e6e4"))

# End, three and a half hours: the FBO at the Space Port close to eleven. A leather chair by the window, a vending machine hot chocolate
# steaming on the sill, Danny's gray headset on the seat beside it, and through the glass Biscuit parked on the ramp in the sunshine.
A["f9-end"] = svg("f9-end", f'''<rect width="{W}" height="{H}" fill="#d8cdb8"/>
<rect x="150" y="14" width="400" height="130" fill="#a89a82"/><g clip-path="url(#f9-end-w)"><rect x="156" y="20" width="388" height="118" fill="url(#f9-end-sky)"/>{c9_plains(80, False)}<rect x="156" y="96" width="388" height="42" fill="#7b7f80"/>
<g transform="translate(300 48) scale(.62)">{biscuit()}</g>{windsock(510, 62, 40, .55)}</g><path d="M350 20V138" stroke="#a89a82" stroke-width="6"/>
<rect x="140" y="144" width="420" height="10" fill="#bfb29c"/>
<path d="M276 130h24v14h-24z" fill="#f3f1ec"/><path d="M276 130h24v4h-24z" fill="#9a6a44"/>{steam(282, 122, 2, 9, "#ffffff")}
<rect y="196" width="{W}" height="24" fill="#8a7a62"/>
<path d="M30 220V140Q30 112 58 112H150Q178 112 178 140V220Z" fill="#6a3f2c"/><path d="M18 220V170Q18 156 34 156H174Q190 156 190 170V220Z" fill="#7a4a34"/><path d="M40 176H170" stroke="#5e3826" stroke-width="2"/>
<g transform="translate(88 150)"><path d="M0 0Q20 -30 40 0" stroke="#7a7f86" stroke-width="5" fill="none"/><ellipse cx="0" cy="8" rx="9" ry="12" fill="#5a5f66"/><ellipse cx="40" cy="8" rx="9" ry="12" fill="#5a5f66"/></g>
<rect x="580" y="40" width="54" height="160" rx="4" fill="#3d5a6a"/><rect x="588" y="50" width="38" height="70" fill="#c9d4da" opacity=".6"/>{"".join(f'<rect x="592" y="{56+i*14}" width="10" height="8" fill="#{["c0473b","e0b25c","5fa37a","f3f1ec"][i%4]}"/><rect x="608" y="{56+i*14}" width="10" height="8" fill="#{["e0b25c","f3f1ec","c0473b","5fa37a"][i%4]}"/>' for i in range(4))}<rect x="592" y="140" width="30" height="16" fill="#1e2228"/>''',
 sky("f9-end", "#5f8fb8", "#a9c6da", "#e2e6e2") + '<clipPath id="f9-end-w"><rect x="156" y="20" width="388" height="118"/></clipPath>')


# ---------------------------------------------------------------- Chapter 10
# Chapter 10 keys (late November into December: short days, snow on the foothills, bare cottonwoods; the night flying and the weather
# are told through the everyday objects, in daylight): f10-lesson, f10s1, f10s4, f10s6 to f10s12, f10-end. Skipped: f10s2 (the scene is
# the night sky and ranch lights itself, nothing daylight fits), f10s3 (any picture of the PAPI would show or hint the light reading the
# question turns on) and f10s5 (a night practice area over unlit fields, the glide card is already a prop, and the idle throttle repeats f1s11).

def c10_cup(x, y, col=TEAL, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0h28v24q0 7-7 7H7q-7 0-7-7z" fill="{col}"/>'
            f'<path d="M28 6q9 0 9 7t-9 7" fill="none" stroke="{col}" stroke-width="3"/></g>')


def c10_win(key, x, y, w, h, frame="#bfb29c", ground="#7a7466"):
    """A framed window onto a cold clear sky, the snowy Front Range and the ground."""
    return (f'<rect x="{x-6}" y="{y-6}" width="{w+12}" height="{h+12}" fill="{frame}"/><g clip-path="url(#{key}-w)">'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#{key}-sky)"/><g transform="translate({x} {y+h*.12:.0f}) scale({w/640*1.6:.3f})">{mountains(0, "#8a92ae", "#66708a", "#f6f8fa")}</g>'
            f'<rect x="{x}" y="{y+h*.72:.0f}" width="{w}" height="{h*.28+1:.0f}" fill="{ground}"/></g>'
            f'<path d="M{x+w/2} {y}V{y+h}M{x} {y+h/2}H{x+w}" stroke="{frame}" stroke-width="5"/>'), f'<clipPath id="{key}-w"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath>'


# Lesson, after dark and when it goes wrong: Abby's two flashlights set out on the briefing room table in the afternoon. The long one with
# the red lens flipped down on its hinge over the white one, the small one on a lanyard, a spare set of batteries and the POH.
lw, lc = c10_win("f10-lesson", 420, 18, 190, 96)
A["f10-lesson"] = svg("f10-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>{lw}
<rect y="128" width="{W}" height="92" fill="#7a6a58"/><path d="M0 128H640" stroke="#665746" stroke-width="3"/>
<g transform="rotate(-8 230 168)"><rect x="110" y="152" width="200" height="34" rx="10" fill="#2b2f36"/><rect x="120" y="156" width="150" height="26" fill="#3a3f46"/>{"".join(f'<path d="M{130+i*10} 156v26" stroke="#2b2f36" stroke-width="3"/>' for i in range(14))}
<rect x="300" y="146" width="34" height="46" rx="6" fill="#2b2f36"/><ellipse cx="334" cy="169" rx="6" ry="22" fill="#f6f0d8"/>
<g class="rock" style="--o:328px 147px"><path d="M328 147h14v44h-14z" fill="#c0473b" opacity=".85" transform="rotate(-12 328 147)"/></g><rect x="200" y="148" width="18" height="6" rx="2" fill="#6b6f75"/></g>
<g transform="rotate(14 440 178)"><rect x="410" y="168" width="70" height="20" rx="6" fill="#e0b25c"/><ellipse cx="480" cy="178" rx="4" ry="10" fill="#f6f0d8"/></g>
<path d="M410 176q-40 30 -10 40q30 6 60 -8" stroke="#2d6b7a" stroke-width="3" fill="none"/>
<g fill="#c9ccd1">{"".join(f'<rect x="{530+i*14}" y="{170+(i%2)*4}" width="10" height="28" rx="2"/>' for i in range(3))}</g><g fill="#e0b25c">{"".join(f'<rect x="{530+i*14}" y="{170+(i%2)*4}" width="10" height="6" rx="1"/>' for i in range(3))}</g>
<g transform="rotate(-4 70 160)"><rect x="20" y="132" width="96" height="70" rx="3" fill="#2d4f7a"/><rect x="26" y="138" width="84" height="58" fill="#36598a"/><path d="M36 154h60M36 164h44" stroke="#cfe0e8" stroke-width="3"/></g>''',
 sky("f10-lesson", "#5f8fb8", "#a9c6da", "#e2e8ec") + lc)

# s1 Thirty minutes: 4:15 on a late November afternoon on the ramp. Low gold sun on the snowy foothills, the hangar row throwing long
# shadows clear across the taxiway onto the brown grass, and Biscuit tied down in the last of the light. The windsock barely moves.
A["f10s1"] = svg("f10s1", f'''<rect width="{W}" height="{H}" fill="url(#f10s1-sky)"/>{clouds(pts=((120, 30, .8), (430, 20, .6)))}
<g transform="translate(0 6)">{mountains(0, "#9a8fa8", "#7d6f7e", "#fbe8cc")}</g>
<rect y="134" width="{W}" height="22" fill="#a8946a"/><rect y="152" width="{W}" height="68" fill="#8a8578"/>
<path d="M0 150H640" stroke="#c9b48a" stroke-width="2"/><path d="M0 182H640" stroke="#e0b25c" stroke-width="2" opacity=".6"/>
<rect x="0" y="86" width="250" height="70" fill="#8d97a1"/>{"".join(f'<path d="M{x} 92V156" stroke="#76808a" stroke-width="2"/>' for x in range(8, 250, 12))}<path d="M0 86L125 74L250 86" fill="#9aa6b1" stroke="#76808a" stroke-width="3"/>
<path d="M0 156H250L420 220H0Z" fill="#3a3f46" opacity=".35"/>
<g transform="translate(330 44) scale(.82)">{biscuit()}</g><path d="M360 160L520 166L500 176L340 170Z" fill="#3a3f46" opacity=".18"/>
{windsock(600, 104, 52, .7)}''',
 sky("f10s1", "#6f92bc", "#e6c49a", "#f6d6a6"))

# s4 Tap the light: Biscuit's left wingtip seen close, the red position light in its clear cover at the tip, the hangar door behind it
# not quite meeting its frame, a radio on inside. Early December, cold and dry, the snowy foothills beyond.
A["f10s4"] = svg("f10s4", f'''<rect width="{W}" height="{H}" fill="url(#f10s4-sky)"/>{mountains(-2, "#8a92ae", "#66708a", "#f6f8fa")}<rect y="146" width="{W}" height="74" fill="url(#f10s4-ramp)"/>
<rect x="330" y="40" width="310" height="120" fill="#9aa6b1"/>{"".join(f'<path d="M{x} 44V160" stroke="#7a8792" stroke-width="2"/>' for x in range(336, 640, 12))}<path d="M330 40L640 28" stroke="#7a8792" stroke-width="4"/>
<rect x="460" y="70" width="180" height="90" fill="#7f8b96"/><rect x="452" y="70" width="10" height="90" fill="#33424b"/><rect class="glow" x="454" y="72" width="5" height="86" fill="#f6dc9a" opacity=".6"/>
<path d="M0 74L430 96L438 116L0 132Z" fill="#e8e6e0"/><path d="M0 128L438 114" stroke="#c9ccd1" stroke-width="4"/>
<path d="M430 96Q470 104 466 114L438 116Z" fill="#d9dde3"/><path d="M432 98Q462 104 460 112L440 113Z" fill="#c0473b"/><path class="glow" d="M436 100Q456 104 454 110L442 110Z" fill="#ff8a7a"/>
<path d="M434 97Q470 103 466 114" stroke="#eef3f6" stroke-width="2" fill="none" opacity=".8"/>
<path d="M120 132L150 210" stroke="#c9ccd1" stroke-width="7"/>''',
 sky("f10s4", "#6a9ac2", "#b8d0e0", "#e8ecec") + vgrad("f10s4-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s6 Seven clicks: the Space Port seen from the ramp on a December afternoon. The rotating beacon on its tower, turning green and white,
# and a long row of runway edge lights standing in the brown grass along the eight thousand foot runway, all of them waiting.
A["f10s6"] = svg("f10s6", f'''<rect width="{W}" height="{H}" fill="url(#f10s6-sky)"/>{clouds(pts=((60, 30, .8), (330, 22, .6)))}<g transform="translate(0 20) scale(1 .7)">{mountains(0, "#9098b2", "#7a86a0", "#f6f8fa")}</g>
<rect y="122" width="{W}" height="98" fill="#a8946a"/><path d="M0 150L640 132V160L0 190Z" fill="#6b6f72"/><path d="M0 170L640 146" stroke="#e8e6e0" stroke-width="2" stroke-dasharray="14 10"/>
{"".join(f'<g transform="translate({x} {146-x*0.028:.1f})"><rect x="-1.5" y="0" width="3" height="9" fill="#e0b25c"/><circle cx="0" cy="-1" r="3" fill="#f3f1ec" stroke="#c9ccd1"/></g>' for x in range(10, 640, 56))}
{"".join(f'<g transform="translate({x} {196-x*0.047:.1f})"><rect x="-2" y="0" width="4" height="12" fill="#e0b25c"/><circle cx="0" cy="-1.5" r="4" fill="#f3f1ec" stroke="#c9ccd1"/></g>' for x in range(30, 640, 70))}
<path d="M520 132L540 30H550L570 132Z" fill="none" stroke="#9aa4ad" stroke-width="3"/><path d="M526 104H564M531 78H559M536 54H554" stroke="#9aa4ad" stroke-width="2"/><path d="M526 104L559 78M531 78L554 54" stroke="#9aa4ad" stroke-width="1.5"/>
<rect x="532" y="18" width="26" height="14" rx="3" fill="#3a3f46"/><circle class="glow" cx="539" cy="25" r="5" fill="#5fd38a"/><circle class="glow" cx="551" cy="25" r="5" fill="#f6f8f9" style="animation-delay:1.5s"/>
<rect x="560" y="120" width="60" height="14" fill="#c9ccd1"/>''',
 sky("f10s6", "#5f8fb8", "#a9c6da", "#e2e6e2"))

# s7 Discharge: the lower left of Biscuit's panel in close-up. The red split master switch, BAT and ALT, with the ALT half flipped down,
# the key in the mag switch, and the ammeter beside them, its needle resting a little left of center.
A["f10s7"] = svg("f10s7", f'''<rect width="{W}" height="{H}" fill="#3a3f46"/><rect width="{W}" height="26" fill="url(#f10s7-sky)"/><path d="M0 22Q320 12 640 22V40H0Z" fill="#26292e"/>
{gauge(470, 96, 34, "alt")}{gauge(560, 96, 34, "vsi")}
<rect x="80" y="70" width="120" height="96" rx="6" fill="#2b2f36"/><g {FONT} font-size="10" fill="#d9dde3" text-anchor="middle"><text x="112" y="88">BAT</text><text x="168" y="88">ALT</text></g>
<rect x="94" y="94" width="36" height="58" rx="4" fill="#9e2f26"/><rect x="96" y="96" width="32" height="26" rx="3" fill="#c0473b"/>
<rect x="150" y="94" width="36" height="58" rx="4" fill="#9e2f26"/><rect x="152" y="124" width="32" height="26" rx="3" fill="#c0473b"/>
<circle cx="290" cy="118" r="44" fill="#15181c"/><circle cx="290" cy="118" r="40" fill="#20252b"/><path d="M262 132A32 32 0 0 1 318 132" stroke="#e8e6e0" stroke-width="2" fill="none"/>
<g stroke="#e8e6e0" stroke-width="2">{"".join(f'<path d="M290 88v7" transform="rotate({a} 290 120)"/>' for a in (-60, -30, 0, 30, 60))}</g>
<g font-family="Arial" font-weight="700" font-size="12" fill="#e8e6e0" text-anchor="middle"><text x="262" y="110">-</text><text x="318" y="112">+</text></g>
<path d="M290 122l0-30" stroke="#f3f1ec" stroke-width="3" stroke-linecap="round" transform="rotate(-24 290 122)"/><circle cx="290" cy="122" r="4" fill="#e8e6e0"/>
<circle cx="380" cy="160" r="16" fill="#1e2228"/><rect x="376" y="146" width="8" height="28" rx="2" fill="#c9ccd1"/><rect x="372" y="170" width="16" height="22" rx="3" fill="#9aa4ad"/>
<rect y="196" width="{W}" height="24" fill="#2a2d31"/>''',
 sky("f10s7", "#5f8fb8", "#a9c6da", "#dfe4e2"))

# s8 Fuel off: Hangar Six on a Monday morning with Biscuit's cowling off again on its moving blanket. The little red extinguisher from under
# the left seat stands on the workbench by its bracket, gauge needle in the green, next to Marisol's coffee, with daylight in the open door.
A["f10s8"] = svg("f10s8", f'''<rect width="{W}" height="{H}" fill="#3a4a54"/>{"".join(f'<path d="M{x} 0V170" stroke="#33424b" stroke-width="3"/>' for x in range(0, 640, 18))}
<rect x="440" y="24" width="200" height="146" fill="url(#f10s8-sky)"/><g clip-path="url(#f10s8-d)"><g transform="translate(440 50) scale(.5)">{mountains(0, "#8a92ae", "#66708a", "#f6f8fa")}</g><rect x="440" y="130" width="200" height="40" fill="#7b7f80"/></g><rect x="432" y="20" width="10" height="150" fill="#7a8792"/>
<rect y="170" width="{W}" height="50" fill="#55595c"/>
<path d="M70 196Q70 150 150 146Q230 150 230 196Z" fill="#2d4f7a"/><path d="M80 194Q86 158 150 156Q214 158 220 194Z" fill="#e8e6e0"/><path d="M110 184Q150 170 190 184" stroke="#c9ccd1" stroke-width="3" fill="none"/>
<rect x="250" y="112" width="170" height="10" fill="#6b5a4a"/><path d="M262 122v58M408 122v58" stroke="#5a4a3c" stroke-width="6"/>
<rect x="300" y="58" width="30" height="54" rx="8" fill="#c0473b"/><rect x="304" y="44" width="22" height="16" rx="3" fill="#2b2b2b"/><path d="M326 50h14l2 4h-16z" fill="#2b2b2b"/><path d="M304 48q-14 6 -12 24" stroke="#2b2b2b" stroke-width="3" fill="none"/>
<circle cx="315" cy="78" r="8" fill="#f3f1ec"/><path d="M309 80A7 7 0 0 1 321 80" stroke="#5fa37a" stroke-width="2.5" fill="none"/><path d="M315 79l3-5" stroke="#2b2b2b" stroke-width="1.2"/>
<rect x="306" y="92" width="18" height="12" fill="#f3f1ec"/><path d="M309 96h12M309 100h9" stroke="#9aa4ad" stroke-width="1.2"/>
<path d="M346 94h14v14h-14zM352 94V86" stroke="#8a8f96" stroke-width="2" fill="none"/>
{c10_cup(376, 82, "#c0473b", .9)}{steam(382, 76, 2, 10, "#e8e6e0")}''',
 sky("f10s8", "#5f8fb8", "#a9c6da", "#e2e6e2") + '<clipPath id="f10s8-d"><rect x="440" y="24" width="200" height="146"/></clipPath>')

# s9 The number you don't plan to: the briefing room on a December afternoon. The Pueblo nav log, two pages in pencil, with Walt's reading
# glasses folded on top, the chart folded to the I-25 corridor, a coffee, and the ramp out the window.
lw9, lc9 = c10_win("f10s9", 30, 18, 190, 96)
A["f10s9"] = svg("f10s9", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>{lw9}
<rect y="128" width="{W}" height="92" fill="#7a6a58"/><path d="M0 128H640" stroke="#665746" stroke-width="3"/>
<g transform="rotate(-3 330 176)"><rect x="240" y="134" width="96" height="80" fill="#f6f4ee"/><rect x="340" y="136" width="96" height="80" fill="#f2efe6"/>
{"".join(f'<path d="M240 {148+i*11}H336M340 {150+i*11}H436" stroke="#b9c4cc"/>' for i in range(6))}{"".join(f'<path d="M{262+i*22} 134V214" stroke="#b9c4cc"/>' for i in range(3))}
<path d="M246 144q4-3 8 0t8 0M268 144h14M290 144q4-3 8 0M346 146q4-3 8 0t8 0" stroke="#4a4f56" stroke-width="1.3" fill="none"/></g>
<g transform="translate(330 150) rotate(-10)"><circle cx="0" cy="0" r="13" fill="#cfe0e8" opacity=".5" stroke="#2b2b2b" stroke-width="3"/><circle cx="32" cy="0" r="13" fill="#cfe0e8" opacity=".5" stroke="#2b2b2b" stroke-width="3"/><path d="M13 -2q3-4 6 0" stroke="#2b2b2b" stroke-width="3" fill="none"/><path d="M-13 -2l-22 -8M45 -2l20 -10" stroke="#2b2b2b" stroke-width="2.5"/></g>
<g transform="rotate(6 540 176)"><rect x="470" y="140" width="140" height="70" fill="#e6e4cc"/><path d="M470 176q40-10 70 4t70-6V210H470z" fill="#dcdcb4"/><path d="M500 140q20 30 12 70" stroke="#c46a5a" stroke-width="2" fill="none"/><path d="M540 140V210" stroke="#c9c7ae" stroke-width="2"/></g>
{c10_cup(160, 160, TEAL)}{steam(168, 152, 2, 11, "#ffffff")}''',
 sky("f10s9", "#5f8fb8", "#a9c6da", "#e2e8ec") + lc9)

# s10 FM140400: Jordan's kitchen counter on the morning of her mother's birthday. The white bakery cake box tied with string, her car
# keys beside it, and her flight bag with Danny's headset, side by side. Clear blue sky over the rooftops for now.
lw10, lc10 = c10_win("f10s10", 380, 16, 220, 100, "#bdb3a2", "#6b6560")
A["f10s10"] = svg("f10s10", f'''<rect width="{W}" height="{H}" fill="#d7d0c2"/>{lw10}
<rect y="126" width="{W}" height="94" fill="#c9c3b6"/><rect y="122" width="{W}" height="8" fill="#e6e1d6"/><rect y="150" width="{W}" height="70" fill="#a89c88"/>{"".join(f'<path d="M{x} 150V220" stroke="#978b78" stroke-width="2"/>' for x in range(0, 640, 120))}
<path d="M70 126L150 126L176 110L96 110Z" fill="#f6f4ee"/><rect x="70" y="126" width="80" height="50" fill="#efece4"/><path d="M150 126V176L176 160V110Z" fill="#e2ddd2"/>
<path d="M110 110V176M70 150H150M123 126L176 136" stroke="#c0473b" stroke-width="1.5" fill="none"/><path d="M104 104q6 8 6 6q0 0 6-8" stroke="#c0473b" stroke-width="1.5" fill="none"/>
<g transform="translate(212 154)"><circle cx="0" cy="0" r="7" fill="none" stroke="#c9ccd1" stroke-width="2.5"/><rect x="4" y="-3" width="22" height="6" rx="2" fill="#9aa4ad"/><rect x="-8" y="4" width="14" height="14" rx="3" fill="#2b2f36"/></g>
<path d="M270 176V128Q270 116 282 116H368Q380 116 380 128V176Z" fill="#3d4a5a"/><path d="M270 140H380" stroke="#2f3a48" stroke-width="3"/><path d="M296 116q29-26 58 0" stroke="#2f3a48" stroke-width="5" fill="none"/>
<g transform="translate(304 100)"><path d="M0 16Q20 -14 40 16" stroke="#7a7f86" stroke-width="5" fill="none"/><ellipse cx="0" cy="22" rx="8" ry="11" fill="#5a5f66"/><ellipse cx="40" cy="22" rx="8" ry="11" fill="#5a5f66"/></g>
<rect x="296" y="148" width="58" height="12" rx="2" fill="#2f3a48"/>''',
 sky("f10s10", "#4f86c0", "#9cc0dc", "#e2eaee") + lc10)

# s11 Face up on the table: the back room at Velarde's in Pueblo, the way it's been every year. A red vinyl booth, a bread basket, a plate
# of enchiladas, and a phone lying face up on the tablecloth next to the bread, where the waiters know not to move it.
A["f10s11"] = svg("f10s11", f'''<rect width="{W}" height="{H}" fill="#e6c9a0"/><rect y="0" width="{W}" height="24" fill="#c9a070"/>{"".join(f'<rect x="{x}" y="34" width="60" height="44" rx="3" fill="#d8b488" opacity=".6"/>' for x in range(30, 640, 150))}
<path d="M0 60H640" stroke="#b9895a" stroke-width="3"/>
<rect x="20" y="64" width="600" height="60" rx="14" fill="#b23a30"/><g stroke="#9a2f26" stroke-width="3">{"".join(f'<path d="M{x} 70V120"/>' for x in range(60, 620, 50))}</g>
<rect y="124" width="{W}" height="96" fill="#f3f1ec"/><g fill="#e6e2d8">{"".join(f'<rect x="{x}" y="124" width="20" height="96"/>' for x in range(0, 640, 40))}</g>
<ellipse cx="170" cy="168" rx="56" ry="20" fill="#b07a4a"/><ellipse cx="170" cy="162" rx="50" ry="16" fill="#c98a4a"/><g fill="#e8c78a">{"".join(f'<ellipse cx="{140+i*22}" cy="{156+(i%2)*6}" rx="14" ry="7"/>' for i in range(3))}</g><path d="M130 152q20-10 40-4" stroke="#f3f1ec" stroke-width="3" fill="none"/>
<g transform="rotate(-8 290 172)"><rect x="262" y="150" width="54" height="94" rx="9" fill="#1e2228"/><rect x="267" y="158" width="44" height="78" rx="4" fill="#3a4a54"/><rect class="glow" x="267" y="158" width="44" height="78" rx="4" fill="#5f86a3" opacity=".5"/></g>
<ellipse cx="450" cy="176" rx="70" ry="24" fill="#f6f4ee" stroke="#d9d4c8" stroke-width="2"/><path d="M410 172q20-14 40-2t40 0" stroke="#c0473b" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M414 168q20-12 40 0t32-2" stroke="#e8d08a" stroke-width="3" fill="none"/><ellipse cx="480" cy="188" rx="16" ry="6" fill="#6a8a3a"/>
<rect x="560" y="132" width="26" height="44" rx="4" fill="#dfeef4" opacity=".7" stroke="#b7c8d4"/><rect x="562" y="148" width="22" height="26" fill="#cfe4ee" opacity=".8"/>''')

# s12 The Divide: 4:45 on her mother's birthday at the tie down, preflight done in the last of the light. Biscuit with her door open and her
# tanks topped, a flashlight laid on the wing root, under a high, flat, gray-white December overcast.
A["f10s12"] = svg("f10s12", f'''<rect width="{W}" height="{H}" fill="url(#f10s12-sky)"/><path d="M0 0H640V40Q480 52 320 44T0 46Z" fill="#c9ced4" opacity=".7"/>
{mountains(4, "#8f95a6", "#6f7686", "#f3f4f6")}<g fill="#6b7078"><rect x="0" y="120" width="130" height="18"/><rect x="520" y="118" width="120" height="20"/></g><rect y="136" width="{W}" height="84" fill="url(#f10s12-ramp)"/>
<g transform="translate(150 -14) scale(1.12)">{biscuit("open")}</g>
<g transform="translate(262 61) rotate(-3) scale(.45)"><rect x="0" y="0" width="40" height="10" rx="4" fill="#2b2f36"/><ellipse cx="40" cy="5" rx="2.5" ry="6" fill="#f6f0d8"/></g>
<path d="M254 206h18M348 206h18" stroke="#e0b25c" stroke-width="4"/>
{windsock(590, 96, 56, .8)}''',
 sky("f10s12", "#aab4c0", "#c9ced4", "#dde0e2") + vgrad("f10s12-ramp", (0, "#74787b"), (1, "#4f5457")))

# End, You drove: the back room door at Velarde's propped open with a chair. Ellie's sign taped beside it with one corner curling, purple
# marker, a Cessna with a backward 4 and, added in another purple, a car with wings. Balloons on the last chair, one sagging, and the cake box.
A["f10-end"] = svg("f10-end", f'''<rect width="{W}" height="{H}" fill="#e6c9a0"/><rect y="0" width="{W}" height="20" fill="#c9a070"/><rect y="176" width="{W}" height="44" fill="#8a5a3a"/><path d="M0 176H640" stroke="#6e4630" stroke-width="3"/>
<rect x="60" y="30" width="150" height="146" fill="#6b4a32"/><rect x="70" y="40" width="130" height="136" fill="#3a2a20"/><path d="M200 40L240 52V176L200 176Z" fill="#8a6244"/>
<g transform="translate(150 150)"><rect x="-26" y="-6" width="52" height="8" fill="#b23a30"/><rect x="-24" y="-40" width="6" height="36" fill="#7a7f86"/><path d="M-22 2L-26 26M22 2L26 26" stroke="#7a7f86" stroke-width="4"/></g>
<g transform="rotate(-2 330 100)"><rect x="262" y="44" width="150" height="104" fill="#fbfaf6"/><path class="jig" style="--o:262px 44px" d="M262 44h14l-14 14z" fill="#e8e6e0"/>
<rect x="398" y="40" width="18" height="8" fill="#e9dfb0" opacity=".9"/><rect x="258" y="140" width="18" height="8" fill="#e9dfb0" opacity=".9"/><rect x="398" y="140" width="18" height="8" fill="#e9dfb0" opacity=".9"/>
<path d="M276 62q10-5 20 0t20 0 20 0 20 0 20 0M282 76q10-5 20 0t20 0 20 0 18 0" stroke="#7a3fa0" stroke-width="3" fill="none"/>
<g transform="translate(278 88) scale(.34)" stroke="#7a3fa0" stroke-width="5" fill="none"><path d="M34 97L58 89L74 77H128L172 89L172 99L128 108Q110 116 92 116L46 115Q34 113 34 105Z"/><path d="M150 87L166 50h12l-3 42"/><path d="M66 77Q70 68 86 67.5L130 69.5L132 77Z"/><circle cx="46" cy="129" r="5"/><circle cx="108" cy="129" r="6"/></g>
<g transform="translate(350 104)" stroke="#9a5ad0" stroke-width="2.4" fill="none"><path d="M0 22h40v-10l-8-10H10L2 12Z"/><circle cx="10" cy="24" r="5"/><circle cx="32" cy="24" r="5"/><path d="M14 8L-6 -4M26 8L46 -4"/></g></g>
<g transform="translate(520 120)"><rect x="-26" y="20" width="52" height="8" fill="#b23a30"/><rect x="-24" y="-16" width="6" height="36" fill="#7a7f86"/><path d="M-22 28L-26 56M22 28L26 56" stroke="#7a7f86" stroke-width="4"/>
<path d="M-16 -16L-30 -70M0 -16L6 -80M14 -16L36 -60" stroke="#9aa4ad" stroke-width="1.2"/>
<g class="drift2"><ellipse cx="-30" cy="-82" rx="15" ry="18" fill="#c0473b"/><ellipse cx="6" cy="-94" rx="15" ry="18" fill="#e0b25c"/><ellipse cx="36" cy="-68" rx="13" ry="14" fill="#5a8fc4"/></g></g>
<g transform="translate(440 140)"><path d="M0 36V12h70v24z" fill="#efece4"/><path d="M0 12l10-10h70l-10 10z" fill="#f6f4ee"/><path d="M70 12l10-10v24l-10 10z" fill="#e2ddd2"/><path d="M35 2v34M0 24h70" stroke="#c0473b" stroke-width="1.5"/></g>''')


# ---------------------------------------------------------------- Chapter 11
# Chapter 11 keys: f11-lesson, f11s2 to f11s7, f11s9, f11s10, f11-end. December and January: snow on the peaks and in
# rags on the ground, low winter sun, bare grass. Skipped: f11s1 (a station kitchen at two in the morning, and the shift
# calendar would point at the date to book), f11s8 (a kitchen at night, and the page already shows both logbook props),
# f11s11 (the same testing room and screen as f11s10), f11s12 (the page already shows the knowledge test report as a prop).

# Winter ground: dry grass with snow lying in long rags, for any outdoor strip.
def c11_snow(y0, w=W, col="#f1f3f5"):
    return (f'<rect y="{y0}" width="{w}" height="{H-y0}" fill="#9c9074"/>'
            f'<g fill="{col}" opacity=".9"><path d="M0 {y0+4}q60-6 130 0t150 2v6q-80 4-160 0t-120 2z"/><path d="M300 {y0+10}q70-5 150 0t190 -2v8q-100 6-190 1t-150 2z"/>'
            f'<path d="M40 {y0+22}q90-4 200 2v7q-110 3-200 -1z"/><path d="M420 {y0+26}q80-4 220 0v8q-120 3-220 -1z"/></g>')


# A winter window: blue sky, the Front Range with more snow on it, the ramp, a parked Cessna or two.
def c11_window(key, x, y, w, h, planes=True):
    return (f'<rect x="{x-6}" y="{y-6}" width="{w+12}" height="{h+12}" fill="#bfb29c"/><g clip-path="url(#{key}-w)"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#{key}-sky)"/>'
            f'<g transform="translate({x} {y+h*.02}) scale({w/640:.3f} {h/170:.3f})">{mountains(0, "#8a95b2", "#66758a", "#f6f8fa")}</g>'
            f'<rect x="{x}" y="{y+h*.72}" width="{w}" height="{h*.28}" fill="#7b7f80"/><rect x="{x}" y="{y+h*.7}" width="{w}" height="{h*.04}" fill="#eef1f4"/>'
            + (f'<g transform="translate({x+w*.18} {y+h*.42}) scale({w/560:.3f})">{biscuit()}</g>' if planes else '')
            + f'</g><path d="M{x+w/2} {y}V{y+h}" stroke="#bfb29c" stroke-width="5"/>'), f'<clipPath id="{key}-w"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath>'


# Lesson: the club table in January. The fat paperback of regulations, a printout of Part 61 with highlighter stripes, a
# yellow highlighter and Abby's green pen, a plastic E6B, coffee, and the snowy ramp out the window. The coffee steams.
win, cp = c11_window("f11-lesson", 34, 20, 200, 112)
A["f11-lesson"] = svg("f11-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>{win}
<rect y="146" width="{W}" height="74" fill="#a77d55"/><path d="M0 146H640" stroke="#8a6444" stroke-width="3"/><g stroke="#946a46" stroke-width="1.5" opacity=".7"><path d="M0 172H640M0 198H640"/></g>
<g transform="rotate(-4 330 150)"><rect x="268" y="72" width="128" height="96" rx="3" fill="#2d4f7a"/><rect x="268" y="72" width="12" height="96" fill="#23395b"/>
<rect x="290" y="88" width="90" height="26" fill="{CRM}"/><text x="335" y="106" text-anchor="middle" {FONT} font-size="13" fill="{NAVY}">FAR / AIM</text>
<rect x="268" y="166" width="128" height="8" fill="#f3f1ec"/><path d="M290 132h80M290 142h60" stroke="#6b84a6" stroke-width="3"/></g>
<g transform="rotate(5 470 170)"><rect x="410" y="112" width="128" height="96" fill="#f6f4ee"/><rect x="404" y="106" width="128" height="96" fill="#fbfaf6" stroke="#d9d4c8"/>
<g stroke="#b9bfc6" stroke-width="3" stroke-linecap="round"><path d="M416 122h100M416 134h90M416 146h104M416 158h84M416 170h98M416 182h70"/></g>
<rect x="414" y="140" width="96" height="9" fill="#f2df52" opacity=".6"/><rect x="414" y="164" width="76" height="9" fill="#f2df52" opacity=".6"/>
</g>
<g transform="rotate(-24 520 196)"><rect x="470" y="190" width="80" height="11" rx="4" fill="#e9d84a"/><rect x="540" y="190" width="18" height="11" rx="2" fill="#d6c23a"/></g>
<g transform="rotate(12 210 186)"><rect x="160" y="182" width="86" height="7" rx="3" fill="#2f8a56"/><path d="M246 182l10 3.5-10 3.5z" fill="#c9ccd1"/><rect x="160" y="181" width="16" height="9" rx="2" fill="#226b42"/></g>
<g transform="translate(84 182)"><circle r="30" fill="#e8e6e0" stroke="#b9bfc6" stroke-width="2"/><circle r="20" fill="none" stroke="#9aa4ad" stroke-width="1.5"/><circle r="3" fill="#5a6470"/><path d="M0 -28V-20M28 0H20M0 28V20M-28 0H-20" stroke="#5a6470" stroke-width="1.5"/></g>
<path d="M570 158h34v24q0 8-8 8h-18q-8 0-8-8z" fill="{TEAL}"/><path d="M604 164q10 0 10 7t-10 7" fill="none" stroke="{TEAL}" stroke-width="3.5"/>{steam(578, 150, 2, 12, "#ffffff")}''',
 sky("f11-lesson", "#4f88c0", "#a3c4de", "#e6edf1") + cp)

# s2 The blue stain: after the long cross-country, the top of Biscuit's left wing near the root. The fuel cap is off and
# lying beside the filler with its cracked rubber gasket showing, and a thin blue streak of dried 100LL fans back from the
# filler toward the trailing edge. Behind, the winter ramp and the Front Range. The windsock moves.
A["f11s2"] = svg("f11s2", f'''<rect width="{W}" height="{H}" fill="url(#f11s2-sky)"/>{clouds(pts=((60, 30, .8), (500, 22, .7)))}{mountains(6, "#8a95b2", "#66758a", "#f6f8fa")}
<rect y="136" width="{W}" height="84" fill="url(#f11s2-ramp)"/><g fill="#eef1f4" opacity=".85"><path d="M0 134h220v5H0zM420 133h220v5H420z"/></g>
<g transform="translate(34 98) scale(.34)" opacity=".8">{biscuit()}</g>{windsock(596, 92, 60, .8)}
<path d="M0 150L560 122Q604 120 606 140Q606 156 586 160L0 218Z" fill="#eceae4"/><path d="M0 150L560 122Q600 120 604 132" stroke="#c9ccd1" stroke-width="3" fill="none"/><path d="M0 206L586 156" stroke="#c9ccd1" stroke-width="2"/><path d="M300 180L586 156M300 180L300 192" stroke="#b9bfc6" stroke-width="1.5"/><g stroke="#dcdad4" stroke-width="1"><path d="M140 144L150 210M330 135L336 186M480 128L484 166"/></g><path d="M0 116Q30 110 60 112L66 150L0 154Z" fill="#e8e6e0"/><path d="M0 120H58" stroke="{MAR}" stroke-width="2"/><path d="M4 124L54 122L58 146L4 150Z" fill="#2a4a5c" opacity=".85"/><path d="M240 152Q300 160 380 168L330 190Q270 186 232 160Z" fill="#6f9fd0" opacity=".22"/>
<path d="M248 152Q290 168 330 184" stroke="#4f86c4" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round"/><path d="M254 151Q310 160 368 168" stroke="#4f86c4" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/>
<ellipse cx="246" cy="150" rx="22" ry="8" fill="#b9bfc6"/><ellipse cx="246" cy="149" rx="14" ry="5" fill="#2b2f36"/><ellipse cx="246" cy="148" rx="14" ry="4" fill="#3a4a5c" opacity=".7"/>
<g transform="translate(160 176)"><ellipse rx="24" ry="9" fill="#9aa4ad"/><ellipse rx="18" ry="6.5" fill="#1e1a18"/><ellipse rx="11" ry="3.8" fill="#9aa4ad"/>
<path d="M-17 -2l3 2-2 2 3 2" stroke="#c9ccd1" stroke-width="1.4" fill="none"/><rect x="-3" y="-14" width="6" height="12" rx="2" fill="#8a8f96"/></g>
<path class="shine" d="M380 140l120 -8" stroke="#ffffff" stroke-width="4" opacity=".5" stroke-linecap="round"/>''',
 sky("f11s2", "#4f88c0", "#a3c4de", "#e6edf1") + vgrad("f11s2-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s3 Do I count: Claire's kitchen in Parker on Christmas afternoon. The tamale pot steaming on the stove, the good
# tablecloth, and on the counter an envelope marked AKRON GAS with twenties inside and a sandwich bag of quarters set on top.
# A string of lights over the window, snow in the yard outside.
lights = "".join(f'<circle cx="{40+i*16}" cy="{18+ (i%2)*3}" r="3.2" fill="{c}" class="glow" style="animation-delay:{i%4*.6}s"/>' for i, c in enumerate(["#e04a3b", "#58c070", "#e0b25c", "#4f86c4"] * 4))
A["f11s3"] = svg("f11s3", f'''<rect width="{W}" height="{H}" fill="#e4d9c4"/>
<rect x="30" y="26" width="230" height="104" fill="#c7b9a0"/><g clip-path="url(#f11s3-w)"><rect x="36" y="32" width="218" height="92" fill="url(#f11s3-sky)"/>
<g transform="translate(-20 0) scale(.6) translate(0 40)">{mountains(0, "#8a95b2", "#66758a", "#f6f8fa")}</g><rect x="36" y="98" width="218" height="26" fill="#eef1f4"/>
<path d="M60 98v-14h16v14M196 98v-22l12-8 12 8v22" fill="#8b7d6a"/><path d="M110 104q30-10 70 0" stroke="#d9dde3" stroke-width="3" fill="none"/></g>
<path d="M145 32V124M36 78H254" stroke="#c7b9a0" stroke-width="5"/><path d="M30 18Q145 28 262 18" stroke="#3a5a3a" stroke-width="1.5" fill="none"/>{lights}
<rect x="300" y="20" width="86" height="150" rx="4" fill="#e8e6e0" stroke="#c9ccd1" stroke-width="2"/><path d="M300 82H386" stroke="#c9ccd1" stroke-width="2"/><rect x="376" y="40" width="4" height="30" rx="2" fill="#9aa4ad"/><rect x="376" y="94" width="4" height="40" rx="2" fill="#9aa4ad"/>
<rect x="316" y="94" width="40" height="52" fill="#f6f4ee" transform="rotate(-3 336 120)"/><g stroke="#b9bfc6" stroke-width="2"><path d="M322 104h28M322 112h24M322 120h28M322 128h20M322 136h26" transform="rotate(-3 336 120)"/></g><circle cx="336" cy="92" r="5" fill="#c0473b"/>
<rect x="320" y="40" width="22" height="16" rx="3" fill="#e0b25c"/>
<rect x="420" y="96" width="200" height="74" fill="#5a5f66"/><rect x="420" y="90" width="200" height="8" fill="#3a3f46"/><circle cx="470" cy="134" r="4" fill="#2b2f36"/><circle cx="500" cy="134" r="4" fill="#2b2f36"/>
<path d="M520 56h76v30q0 6-6 6h-64q-6 0-6-6z" fill="#8a8f96"/><rect x="514" y="50" width="88" height="8" rx="3" fill="#6b6f75"/><rect x="550" y="42" width="16" height="8" rx="3" fill="#3a3f46"/><path d="M520 92h76v4h-76z" fill="#2b2f36"/>
{steam(536, 40, 3, 16, "#ffffff")}
<rect y="170" width="{W}" height="50" fill="#b9a98e"/><path d="M0 170H640" stroke="#9a8a70" stroke-width="3"/>
<g transform="rotate(-5 230 184)"><rect x="168" y="152" width="124" height="66" rx="2" fill="#f4ecd8"/><path d="M168 152l62 30 62-30" fill="none" stroke="#d9cfb6" stroke-width="2"/>
<rect x="176" y="146" width="62" height="14" fill="#7e9a6e"/><rect x="182" y="142" width="62" height="14" fill="#8aa67a"/>
<text x="230" y="206" text-anchor="middle" font-family="'Bradley Hand', 'Segoe Print', Arial" font-weight="700" font-size="14" fill="#2d4f7a">AKRON GAS</text></g>
<g transform="translate(272 160) rotate(8)"><rect x="-26" y="-18" width="52" height="36" rx="5" fill="#eaf3f8" opacity=".75" stroke="#b7c8d4" stroke-width="1.5"/><rect x="-26" y="-18" width="52" height="5" fill="#4f86c4" opacity=".6"/>
<g fill="#c9ccd1" stroke="#9aa4ad" stroke-width="1"><circle cx="-12" cy="4" r="6"/><circle cx="2" cy="8" r="6"/><circle cx="12" cy="0" r="6"/><circle cx="-2" cy="-4" r="6"/><circle cx="-14" cy="12" r="5"/></g></g>''',
 sky("f11s3", "#4f88c0", "#a3c4de", "#e6edf1") + '<clipPath id="f11s3-w"><rect x="36" y="32" width="218" height="92"/></clipPath>')

# s4 Lone Tree: a Monday morning on the couch. The Part 61 printout open on the cushion with one line just highlighted
# in orange, the cap off the highlighter, a mug on the side table, the winter sun coming through the blinds.
A["f11s4"] = svg("f11s4", f'''<rect width="{W}" height="{H}" fill="#d6cdbd"/>
<rect x="380" y="14" width="210" height="108" fill="#c7b9a0"/><g clip-path="url(#f11s4-w)"><rect x="386" y="20" width="198" height="96" fill="url(#f11s4-sky)"/>
<g transform="translate(330 4) scale(.5) translate(0 60)">{mountains(0, "#8a95b2", "#66758a", "#f6f8fa")}</g><rect x="386" y="94" width="198" height="22" fill="#eef1f4"/>
<g fill="#8b7d6a"><rect x="410" y="80" width="18" height="16"/><rect x="520" y="76" width="26" height="20"/></g></g>
<g stroke="#e8e2d2" stroke-width="3">{"".join(f'<path d="M386 {26+i*10}H584"/>' for i in range(9))}</g>
<g class="shine"><path d="M386 116L300 220H440L520 116Z" fill="#fff4d0" opacity=".25"/></g>
<path d="M20 90q0-16 16-16h300q16 0 16 16v40H20z" fill="#5f7d8c"/><rect x="0" y="126" width="376" height="66" rx="12" fill="#6d8c9b"/><rect x="10" y="190" width="18" height="20" fill="#3a3f46"/><rect x="348" y="190" width="18" height="20" fill="#3a3f46"/>
<path d="M18 126q80-10 160 0M190 126q80-10 160 0" stroke="#5a7886" stroke-width="2" fill="none"/>
<g transform="rotate(-6 150 140)"><rect x="96" y="114" width="96" height="64" fill="#fbfaf6" stroke="#d9d4c8"/><rect x="108" y="108" width="96" height="64" fill="#fbfaf6" stroke="#d9d4c8"/>
<g stroke="#b9bfc6" stroke-width="2.5" stroke-linecap="round"><path d="M116 120h76M116 130h66M116 140h80M116 150h70M116 160h60"/></g>
<rect x="114" y="136" width="84" height="8" fill="#f0913a" opacity=".55"/></g>
<g transform="rotate(30 244 160)"><rect x="210" y="156" width="64" height="9" rx="4" fill="#f0913a"/><rect x="270" y="157" width="10" height="7" rx="2" fill="#c96b22"/></g>
<rect x="400" y="150" width="140" height="10" rx="3" fill="#8a6444"/><path d="M412 160v50M528 160v50" stroke="#8a6444" stroke-width="6"/><rect y="208" width="{W}" height="12" fill="#9a8a70"/>
<path d="M446 118h32v26q0 6-6 6h-20q-6 0-6-6z" fill="{CRM}"/><path d="M478 124q10 0 10 7t-10 7" fill="none" stroke="{CRM}" stroke-width="3.5"/>{steam(454, 110, 2, 12, "#ffffff")}''',
 sky("f11s4", "#4f88c0", "#a3c4de", "#e6edf1") + '<clipPath id="f11s4-w"><rect x="386" y="20" width="198" height="96"/></clipPath>')

# s5 The selector: the hangar workbench on a Sunday morning. A new airworthiness directive printout with a coffee ring
# already on it, Marisol's coffee, Russ's pastry box with one missing, and Biscuit's nose behind with the cowling on.
# Only lines on the printout, never the AD's numbers. The coffee steams.
A["f11s5"] = svg("f11s5", f'''<rect width="{W}" height="{H}" fill="#1d2a33"/>{"".join(f'<path d="M{x} 0V150" stroke="#16242c" stroke-width="2"/>' for x in range(0, 640, 14))}
<rect x="30" y="18" width="170" height="96" rx="3" fill="{CRM}"/><g stroke="#23395b" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M42 34h70M42 50h100M42 64h86M42 78h104"/></g><g stroke="#2f6a4a" stroke-width="2" stroke-linecap="round" opacity=".8"><path d="M50 92h80M50 102h60"/></g>
<rect y="150" width="{W}" height="70" fill="#24323b"/><g transform="translate(330 -14) scale(1.4)">{biscuit()}</g>
<rect x="0" y="138" width="300" height="10" fill="#6b5a4a"/><rect x="0" y="146" width="300" height="74" fill="#3a4a54"/><path d="M10 146v74M290 146v74" stroke="#2b3a44" stroke-width="4"/>
<g transform="rotate(-5 120 122)"><rect x="62" y="94" width="116" height="52" fill="#f6f4ee"/><rect x="72" y="100" width="40" height="6" fill="#23395b"/>
<g stroke="#b9bfc6" stroke-width="2.5" stroke-linecap="round"><path d="M72 114h92M72 122h84M72 130h96M72 138h70"/></g>
<circle cx="150" cy="126" r="13" fill="none" stroke="#9a6a44" stroke-width="2.5" opacity=".6"/></g>
<path d="M200 112h28v28q0 6-6 6h-16q-6 0-6-6z" fill="#b23a30"/><path d="M228 118q9 0 9 7t-9 7" fill="none" stroke="#b23a30" stroke-width="3"/>{steam(206, 104, 2, 12, "#ffffff")}
<path d="M240 118h56v20h-56z" fill="#f2ead8"/><path d="M240 118l8-14h56l-8 14z" fill="#fbf6ea"/><g fill="#d9a45c"><ellipse cx="252" cy="118" rx="8" ry="4"/><ellipse cx="270" cy="118" rx="8" ry="4"/><ellipse cx="286" cy="118" rx="8" ry="4" opacity="0"/></g>
''',
 "")

# s6 Show me she's legal: the hangar after the lesson. An upturned orange bucket with Abby's coffee and clipboard on it,
# the club binder on the wing root, the left door open with the document sleeve on the door post. Nothing readable.
A["f11s6"] = svg("f11s6", f'''<rect width="{W}" height="{H}" fill="#1d2a33"/>{"".join(f'<path d="M{x} 0V160" stroke="#16242c" stroke-width="2"/>' for x in range(0, 640, 14))}
<path d="M0 0H640V18H0z" fill="#2b3a44"/><g class="glow"><path d="M200 18L80 160H560L440 18Z" fill="url(#f11s6-beam)"/></g>
<rect y="160" width="{W}" height="60" fill="#3a4a54"/><path d="M0 160H640" stroke="#4a5a64" stroke-width="2"/>
<g transform="translate(150 -86) scale(1.86)">{biscuit("open")}</g>
<rect x="300" y="30" width="44" height="10" rx="2" fill="#2d4f7a"/><rect x="300" y="28" width="44" height="4" fill="#23395b"/>
<rect x="336" y="72" width="8" height="18" rx="2" fill="#eaf3f8" opacity=".7" stroke="#b7c8d4"/>
<path d="M60 214l8-48h44l8 48z" fill="#e8743b"/><rect x="62" y="162" width="56" height="8" rx="3" fill="#c95f2c"/>
<g transform="rotate(-6 84 156)"><rect x="66" y="140" width="40" height="22" rx="2" fill="#b08a5a"/><rect x="70" y="144" width="32" height="18" fill="#f6f4ee"/><rect x="80" y="137" width="12" height="6" rx="2" fill="#b9bec4"/></g>
<path d="M110 146h18v16q0 4-4 4h-10q-4 0-4-4z" fill="{TEAL}"/>{steam(114, 138, 1, 10, "#ffffff")}''',
 '<linearGradient id="f11s6-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c2" stop-opacity=".28"/><stop offset="1" stop-color="#fff1c2" stop-opacity="0"/></linearGradient>')

# s7 Change the number: the briefing room on a January afternoon. Abby's fat logbook and Jordan's thin one open side by
# side, sums in pencil in the margin, Abby's phone face down half under her clipboard, giving a buzz. No numbers anywhere.
win7, cp7 = c11_window("f11s7", 430, 18, 180, 104)
A["f11s7"] = svg("f11s7", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>{win7}
<rect x="40" y="20" width="160" height="96" rx="3" fill="#9aa4ad"/><rect x="44" y="24" width="152" height="88" fill="{CRM}"/><g stroke="#9aa4ad" stroke-width="3" stroke-linecap="round"><path d="M58 44h80M58 58h110M58 72h60"/></g>
<rect y="140" width="{W}" height="80" fill="#a77d55"/><path d="M0 140H640" stroke="#8a6444" stroke-width="3"/>
<g transform="rotate(-3 180 176)"><rect x="70" y="150" width="220" height="62" fill="#1d2f4a"/><rect x="74" y="146" width="104" height="62" fill="#f6f4ee"/><rect x="182" y="146" width="104" height="62" fill="#efece4"/>
<rect x="74" y="146" width="212" height="7" fill="#2d4f7a"/>{"".join(f'<path d="M74 {160+i*9}H286" stroke="#c9d1d8" stroke-width="1"/>' for i in range(5))}
<path d="M80 166q6-3 10 0t10-1M120 166h20M196 166q8-3 12 0M80 184q6-3 10 0M196 184h20" stroke="#23395b" stroke-width="1.5" fill="none"/>
<path d="M262 160v40M268 176h10" stroke="#5a6470" stroke-width="1.2"/></g>
<g transform="rotate(4 390 180)"><rect x="320" y="152" width="140" height="56" fill="#3a2a22"/><rect x="324" y="148" width="64" height="56" fill="#f6f4ee"/><rect x="392" y="148" width="64" height="56" fill="#efece4"/>
<rect x="324" y="148" width="132" height="6" fill="#6b3a2a"/>{"".join(f'<path d="M324 {160+i*9}H456" stroke="#c9d1d8" stroke-width="1"/>' for i in range(5))}</g>
<g transform="rotate(-8 540 176)"><rect x="500" y="148" width="72" height="34" rx="5" fill="#1e2228"/><rect class="glow" x="496" y="144" width="80" height="42" rx="7" fill="none" stroke="#cfe0e8" stroke-width="1.5" opacity=".5"/>
<rect x="520" y="156" width="96" height="62" rx="3" fill="#b08a5a"/><rect x="526" y="162" width="84" height="56" fill="#f6f4ee"/><rect x="556" y="152" width="24" height="8" rx="2" fill="#b9bec4"/></g>''',
 sky("f11s7", "#4f88c0", "#a3c4de", "#e6edf1") + cp7)

# s9 The pencil dot: the testing center counter in an office park. Under the proctor's desk lamp, Danny's heavy metal E6B
# with its wind side up and one small gray pencil dot; beside it a plastic E6B, a plotter and a calculator cleared to
# zero, and a row of lockers behind. The lamp light breathes.
A["f11s9"] = svg("f11s9", f'''<rect width="{W}" height="{H}" fill="#cfd3d2"/>
<rect x="24" y="22" width="190" height="106" fill="#9aa4ad"/><g clip-path="url(#f11s9-w)"><rect x="30" y="28" width="178" height="94" fill="url(#f11s9-sky)"/><g transform="translate(-10 6) scale(.4) translate(0 60)">{mountains(0, "#8a95b2", "#66758a", "#f6f8fa")}</g>
<rect x="30" y="96" width="178" height="26" fill="#8b8d88"/><rect x="40" y="88" width="60" height="22" fill="#c9b99a"/><rect x="130" y="84" width="70" height="26" fill="#bfae8e"/><path d="M30 112h178" stroke="#eef1f4" stroke-width="5"/></g><path d="M119 28V122" stroke="#9aa4ad" stroke-width="5"/>
{"".join(f'<rect x="{250+i*46}" y="20" width="42" height="108" rx="2" fill="#7f8d99"/><path d="M{256+i*46} 30h30M{256+i*46} 36h30M{256+i*46} 42h30" stroke="#6b7883" stroke-width="2"/><circle cx="{284+i*46}" cy="80" r="3" fill="#c9ccd1"/>' for i in range(8))}
<rect y="138" width="{W}" height="82" fill="#8a8f96"/><rect y="132" width="{W}" height="10" fill="#a9aeb4"/>
<path d="M520 30L548 74" stroke="#3a3f46" stroke-width="5"/><path d="M548 74L520 110" stroke="#3a3f46" stroke-width="5"/><ellipse cx="520" cy="138" rx="30" ry="6" fill="#3a3f46"/>
<path d="M500 22h44l14 22h-72z" fill="#2b2f36" transform="rotate(-14 520 30)"/>
<g class="glow"><path d="M470 44L340 214H600L560 44Z" fill="url(#f11s9-lamp)"/></g>
<g transform="translate(440 178)"><circle r="40" fill="#b9bec4"/><circle r="40" fill="none" stroke="#8a8f96" stroke-width="3"/><circle r="30" fill="#e8e6e0"/>
<g stroke="#9aa4ad" stroke-width="1">{"".join(f'<path d="M0 -30V-24" transform="rotate({a})"/>' for a in range(0, 360, 15))}</g><path d="M-26 0H26M0 -26V26" stroke="#c9ccd1" stroke-width="1"/><circle r="3" fill="#5a6470"/>
<circle cx="9" cy="-11" r="1.8" fill="#6b6f75"/><circle cx="9" cy="-11" r="4" fill="none" stroke="#6b6f75" stroke-width=".8"/></g>
<g transform="rotate(-8 250 184)"><rect x="200" y="160" width="110" height="46" rx="4" fill="#eaf3f8" opacity=".85" stroke="#b7c8d4"/><path d="M210 170h90M210 180h70M210 190h80" stroke="#9aa4ad" stroke-width="1.5"/></g>
<g transform="translate(110 182)"><circle r="28" fill="#f3f1ec" stroke="#c9ccd1" stroke-width="2"/><circle r="18" fill="none" stroke="#b9bfc6" stroke-width="1.5"/><path d="M-18 18L18 -18" stroke="#9aa4ad" stroke-width="1"/></g>
<g transform="rotate(6 580 184)"><rect x="556" y="152" width="48" height="66" rx="5" fill="#2b2f36"/><rect x="562" y="158" width="36" height="14" rx="2" fill="#b9c8a6"/><text x="593" y="169" text-anchor="end" font-family="Courier New, monospace" font-weight="700" font-size="11" fill="#2b2f36">0</text>
<g fill="#5a5f66">{"".join(f'<rect x="{563+c*12}" y="{178+r*10}" width="9" height="7" rx="1.5"/>' for c in range(3) for r in range(3))}</g></g>''',
 sky("f11s9", "#4f88c0", "#a3c4de", "#e6edf1") + '<clipPath id="f11s9-w"><rect x="30" y="28" width="178" height="94"/></clipPath>'
 + '<linearGradient id="f11s9-lamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d0" stop-opacity=".1"/></linearGradient>')

# s10 Figure 20-something: the testing carrel. A monitor with a question and three blank choices, a small clock in the
# corner, the spiral bound supplement soft at the corners and open to a made up map (never a copy of an FAA figure), scratch
# paper and a pencil. The clock's hand creeps.
A["f11s10"] = svg("f11s10", f'''<rect width="{W}" height="{H}" fill="#c9ced2"/><path d="M0 0H60V150H0zM580 0H640V150H580z" fill="#b3b9be"/>
<rect x="150" y="10" width="300" height="160" rx="8" fill="#2b2f36"/><rect x="160" y="20" width="280" height="132" fill="#f3f5f7"/><rect x="160" y="20" width="280" height="14" fill="#5a6470"/>
<g stroke="#9aa4ad" stroke-width="4" stroke-linecap="round"><path d="M176 50h200M176 62h160"/></g>
<g fill="none" stroke="#5a6470" stroke-width="2">{"".join(f'<circle cx="184" cy="{86+i*20}" r="6"/>' for i in range(3))}</g>
<g stroke="#c4ccd3" stroke-width="4" stroke-linecap="round">{"".join(f'<path d="M198 {86+i*20}h{120-i*18}"/>' for i in range(3))}</g>
<circle cx="420" cy="27" r="5" fill="none" stroke="#f3f5f7" stroke-width="1.5"/><g class="creep" style="--o:420px 27px"><path d="M420 27v-3.5" stroke="#f3f5f7" stroke-width="1.5"/></g>
<rect x="282" y="170" width="36" height="16" fill="#3a3f46"/><rect x="250" y="184" width="100" height="6" rx="2" fill="#3a3f46"/>
<rect y="150" width="{W}" height="70" fill="#9a8f80"/><path d="M0 150H640" stroke="#7d7365" stroke-width="3"/>
<rect x="210" y="194" width="180" height="22" rx="3" fill="#3a3f46"/>
<g transform="rotate(-4 520 180)"><rect x="444" y="148" width="74" height="64" fill="#f2efe6"/><rect x="520" y="148" width="74" height="64" fill="#efece4"/>
<g fill="#d9d4b6"><path d="M450 156h62v50h-62z"/><path d="M526 156h62v50h-62z"/></g><path d="M450 180q20-8 40 2t22-6v30h-62z" fill="#c4cfa0" opacity=".8"/><path d="M526 170q30 10 62 -4v40h-62z" fill="#c4cfa0" opacity=".7"/>
<circle cx="498" cy="172" r="9" fill="none" stroke="#c060a0" stroke-width="1.6" opacity=".8"/><path d="M546 188h10" stroke="#3f6fb0" stroke-width="2"/><path d="M460 200L580 160" stroke="#8a9a6a" stroke-width="1" opacity=".6"/>
{"".join(f'<circle cx="519" cy="{152+i*7}" r="2" fill="none" stroke="#5a6470" stroke-width="1.2"/>' for i in range(9))}</g>
<g transform="rotate(8 110 186)"><rect x="70" y="160" width="84" height="56" fill="#fbfaf6"/><path d="M78 172q10-4 20 0t20 0M78 184h30" stroke="#5a6470" stroke-width="1.2" fill="none"/></g>
<g transform="rotate(-30 150 204)"><rect x="120" y="200" width="64" height="6" rx="2" fill="#e0b25c"/><path d="M184 200l8 3-8 3z" fill="#2b2b2b"/></g>''')

# End, Ninety five: the car in the office park lot after the test, engine running and the heater on. The windshield
# fogging at the edges, the tan office building and its snowbanks through the clear middle, the phone on the console with
# a short text bubble, and the flight bag on the passenger seat with Danny's green notebook in it. The fog breathes.
A["f11-end"] = svg("f11-end", f'''<rect width="{W}" height="{H}" fill="url(#f11-end-sky)"/><g transform="translate(0 -20)">{mountains(0, "#8a95b2", "#66758a", "#f6f8fa")}</g>
<rect x="150" y="46" width="300" height="80" fill="#c9b99a"/>{"".join(f'<rect x="{164+i*36}" y="{58+r*30}" width="24" height="18" fill="#7f97a8"/>' for i in range(8) for r in range(2))}<rect x="282" y="104" width="34" height="22" fill="#5a6470"/>
<rect y="124" width="{W}" height="40" fill="#7b7f80"/><g fill="#eef1f4"><path d="M0 128q40-10 90 0v8H0zM520 126q60-12 120 0v10H520z"/></g><path d="M100 148h60M240 148h60M380 148h60" stroke="#e0dcc8" stroke-width="2"/>
<rect x="470" y="120" width="70" height="22" rx="6" fill="#6b3a2a"/><circle cx="484" cy="142" r="5" fill="#1e1a18"/><circle cx="526" cy="142" r="5" fill="#1e1a18"/>
<rect class="shine" width="{W}" height="160" fill="url(#f11-end-fog)"/>
<path d="M0 0H640V12Q320 2 0 12Z" fill="#2b2f36"/><path d="M0 0V160L30 12Z M640 0V160L610 12Z" fill="#2b2f36"/>
<path d="M0 150Q320 132 640 150V220H0Z" fill="#33373c"/><path d="M0 160Q320 142 640 160" stroke="#2b2f36" stroke-width="3" fill="none"/>
<path d="M60 220Q60 168 140 160Q220 168 220 220" stroke="#1e2228" stroke-width="12" fill="none"/>
<g fill="#26292e"><rect x="270" y="158" width="40" height="10" rx="3"/><rect x="330" y="158" width="40" height="10" rx="3"/></g>
<g transform="rotate(-6 300 196)"><rect x="276" y="176" width="44" height="76" rx="6" fill="#1e2228"/><rect x="280" y="182" width="36" height="60" rx="3" fill="#e6edf1"/>
<rect x="296" y="196" width="18" height="8" rx="4" fill="#4f86c4"/><rect x="284" y="210" width="20" height="8" rx="4" fill="#c9d1d8"/></g>
<path d="M440 220v-40q0-16 16-18h130q16 2 16 18v40z" fill="#2d4f7a"/><path d="M470 162q40-26 100 0" stroke="#23395b" stroke-width="6" fill="none"/>
<rect x="480" y="170" width="38" height="44" rx="2" fill="#3f7a4a"/><rect x="480" y="170" width="6" height="44" fill="#2f5e38"/>''',
 sky("f11-end", "#7f9fbb", "#c4d4de", "#e6ebee")
 + '<radialGradient id="f11-end-fog" cx=".5" cy=".55" r=".7"><stop offset=".45" stop-color="#eef2f5" stop-opacity="0"/><stop offset="1" stop-color="#eef2f5" stop-opacity=".85"/></radialGradient>')


# ---------------------------------------------------------------- Chapter 12
# Chapter 12 keys: f12-lesson, f12s1 to f12s4, f12s8 to f12s12, f12-end. February to early April: hard frost and snow in
# February, the morning after the March upslope storm, then a cool clear April Saturday with snow left in rags along the
# fences. Skipped: f12s5 and f12s6 (the oral at the same round table as f12s4, and a weight form or a scale would point at
# the answer), f12s7 (the upslope snow itself, and the page already shows the 10:12 weather as a prop).

# The Front Range after a snow: more white on the peaks and a low white skirt along the foothills.
def c12_mtn(dy=0):
    return mountains(dy, "#8a95b2", "#66758a", "#f8fafb") + f'<path d="M0 {130+dy}q80-6 160 0t160 0t160 0t160 0v8H0z" fill="#eef1f4" opacity=".7"/>'


# Snowy plains from the air: brown and white strips with the plow lines, a few buried center pivots.
def c12_plains(y0):
    cols = ["#a8956c", "#e9edf0", "#b9a77f", "#9c8a62", "#dfe3e5"]
    rows, yy, hgt, i = "", y0, 6, 0
    while yy < 240:
        x, n, w = -200, 0, 40 + (yy - y0) * 1.6
        while x < 840:
            rows += f'<rect x="{x:.0f}" y="{yy:.0f}" width="{w:.0f}" height="{hgt:.0f}" fill="{cols[(i + n * 2) % 5]}"/>'
            x += w; n += 1
        yy += hgt; hgt *= 1.35; i += 3
    piv = "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.28:.1f}" fill="#f6f8fa" stroke="#b9a77f" stroke-width="1"/>' for x, y, rx in ((150, y0 + 14, 12), (470, y0 + 22, 18)))
    return rows + piv


# Biscuit's cockpit frame from the left seat: glare shield, posts, and a lower panel with the small six pack.
def c12_cockpit(top=150):
    return (f'<path d="M0 0H640V12Q320 2 0 12Z" fill="#3a3f46"/><path d="M0 0V{top}L24 12Z M640 0V{top}L616 12Z" fill="#3a3f46"/>'
            f'<path d="M0 {top-12}Q320 {top-28} 640 {top-12}V{top+10}H0Z" fill="#26292e"/><rect y="{top+6}" width="{W}" height="{H-top}" fill="#3a3f46"/>')


# Lesson: what goes in the bag. The navy flight bag open on the club table in February: the logbook, the plastic student
# certificate and the medical, the knowledge test report in its clear sleeve, Danny's gray headset coiled on top, and frost
# on the window behind. The coffee steams.
A["f12-lesson"] = svg("f12-lesson", f'''<rect width="{W}" height="{H}" fill="#d9cfbd"/>
<rect x="400" y="16" width="216" height="118" fill="#bfb29c"/><g clip-path="url(#f12l-w)"><rect x="406" y="22" width="204" height="106" fill="url(#f12-lesson-sky)"/>
<g transform="translate(330 -10) scale(.55) translate(0 70)">{c12_mtn()}</g><rect x="406" y="100" width="204" height="28" fill="#eef1f4"/><rect x="406" y="108" width="204" height="20" fill="#7b7f80"/>
<g transform="translate(470 66) scale(.3)">{biscuit()}</g></g><path d="M508 22V128M406 75H610" stroke="#bfb29c" stroke-width="5"/>
<path d="M406 22l20 0-20 20zM610 128l-24 0 24-22z" fill="#ffffff" opacity=".6"/>
<rect y="146" width="{W}" height="74" fill="#a77d55"/><path d="M0 146H640" stroke="#8a6444" stroke-width="3"/>
<path d="M70 210l16-96h190l16 96z" fill="#2d4f7a"/><path d="M86 114q90-26 190 0" fill="#23395b"/><path d="M110 110q70-34 140 0" stroke="#1d2f4a" stroke-width="7" fill="none"/>
<rect x="110" y="92" width="62" height="60" rx="2" fill="#1d2f4a" transform="rotate(-8 140 120)"/><rect x="116" y="96" width="52" height="8" fill="#2d4f7a" transform="rotate(-8 140 120)"/>
<rect x="180" y="86" width="64" height="68" fill="#eaf3f8" opacity=".85" stroke="#b7c8d4" transform="rotate(6 212 120)"/><g stroke="#b9bfc6" stroke-width="2.5" transform="rotate(6 212 120)"><path d="M188 100h40M188 110h48M188 120h36M188 130h44"/></g>
<g transform="translate(218 84)"><path d="M-30 30Q-30 -12 0 -12Q30 -12 30 30" stroke="#8a8f96" stroke-width="8" fill="none"/><rect x="-40" y="22" width="20" height="30" rx="8" fill="#6b6f75"/><rect x="20" y="22" width="20" height="30" rx="8" fill="#6b6f75"/><rect x="22" y="34" width="16" height="6" fill="#1e1a18"/></g>
<g transform="rotate(-12 360 186)"><rect x="330" y="168" width="58" height="36" rx="4" fill="#e6edf1" stroke="#9aa4ad"/><rect x="336" y="176" width="16" height="18" rx="2" fill="#b9c4cc"/><path d="M358 178h24M358 186h20M358 194h22" stroke="#9aa4ad" stroke-width="2"/></g>
<g transform="rotate(8 432 184)"><rect x="404" y="166" width="56" height="38" fill="#f6f4ee" stroke="#d9d4c8"/><path d="M410 176h40M410 184h32M410 192h36" stroke="#b9bfc6" stroke-width="2"/></g>
<path d="M540 162h34v26q0 8-8 8h-18q-8 0-8-8z" fill="{TEAL}"/><path d="M574 168q10 0 10 7t-10 7" fill="none" stroke="{TEAL}" stroke-width="3.5"/>{steam(548, 154, 2, 12, "#ffffff")}''',
 sky("f12-lesson", "#4f88c0", "#a3c4de", "#e6edf1") + '<clipPath id="f12l-w"><rect x="406" y="22" width="204" height="106"/></clipPath>')

# s1 Dual or nothing: a cold February morning at the tie down. Biscuit under her cabin cover, the tail rope frosted white,
# chocks in, snow lying along the row, the left door just opened. The windsock barely moves.
cover = '<path d="M56 90L72 76L84 67H132L142 84L138 100H60Z" fill="#4f6f8a"/><path d="M84 67H132" stroke="#3f5a72" stroke-width="2"/><path d="M90 70V98M120 70V98" stroke="#3f5a72" stroke-width="1.5"/>'
A["f12s1"] = svg("f12s1", f'''<rect width="{W}" height="{H}" fill="url(#f12s1-sky)"/>{clouds(pts=((480, 26, .7),))}{c12_mtn(4)}
<rect y="134" width="{W}" height="86" fill="url(#f12s1-ramp)"/><path d="M0 132H640" stroke="#eef1f4" stroke-width="6"/>
{"".join(f'<g transform="translate({x} 92) scale(.36)" opacity=".8">{biscuit()}{cover}</g>' for x in (-20, 470))}
<g transform="translate(150 -30) scale(1.2)">{biscuit()}{cover}</g>
<path d="M348 88L372 200" stroke="#f2f6f9" stroke-width="5"/><path d="M348 88L372 200" stroke="#c9d4dc" stroke-width="2" stroke-dasharray="3 4"/><rect x="362" y="198" width="22" height="8" rx="2" fill="#5a6470"/>
<path d="M292 172L286 206M208 166L214 206" stroke="#e9eef2" stroke-width="2.4"/>
<g fill="#e0b25c"><path d="M198 196l6-8h8l6 8z"/><path d="M270 194l6-8h8l6 8z"/></g>
<g fill="#f6f8fa"><path d="M0 214q60-14 120-4t100 2v8H0zM420 212q80-12 220 -2v10H420z"/></g>
{windsock(604, 94, 64, .8)}''',
 sky("f12s1", "#5f8fb8", "#b4cbdb", "#e9eef1") + vgrad("f12s1-ramp", (0, "#80878b"), (1, "#5a6064")))

# s2 Two point one: Danny's 2018 sectional, folded soft along the creases on the kitchen table, a coffee ring near one
# corner and pencil lines running out from one airport like spokes. A made up map in the sectional's colors, never a copy
# of the FAA's; no names, no numbers. A fresh roll of white tape and the pen beside it.
A["f12s2"] = svg("f12s2", f'''<rect width="{W}" height="{H}" fill="#a77d55"/><g stroke="#946a46" stroke-width="1.5" opacity=".7"><path d="M0 40H640M0 90H640M0 140H640M0 190H640"/></g>
<g transform="rotate(-3 320 110)"><rect x="96" y="14" width="420" height="190" fill="#e2e6c8"/>
<path d="M96 60q60-20 120 0t110 -10t90 20t100 -6V14H96z" fill="#d3dcae"/><path d="M96 150q80-20 160 4t140 -6t120 10V204H96z" fill="#e8dfb8"/>
<path d="M96 30q40 40 30 100" stroke="#b9c48c" stroke-width="14" fill="none" opacity=".6"/>
<ellipse cx="270" cy="62" rx="14" ry="7" fill="#9cc3dc"/><path d="M380 30q10 60 -10 170" stroke="#9cc3dc" stroke-width="2" fill="none"/><path d="M120 120h390" stroke="#d27aa8" stroke-width="1" opacity=".5"/>
<g fill="none" stroke="#5a7fb0" stroke-width="1.6" opacity=".55"><circle cx="230" cy="120" r="70" stroke-dasharray="6 3"/><circle cx="230" cy="120" r="42"/></g>
<circle cx="230" cy="128" r="6" fill="none" stroke="#3f6fb0" stroke-width="2"/>
<g stroke="#5a5a5a" stroke-width="1.3" opacity=".75"><path d="M230 128L120 60M230 128L132 196M230 128L468 48"/></g>
<circle cx="468" cy="48" r="6" fill="none" stroke="#c060a0" stroke-width="2"/><g stroke="#c060a0" stroke-width="1.6">{"".join(f'<path d="M468 48m0 -8v-3" transform="rotate({a} 468 48)"/>' for a in range(0, 360, 45))}</g>
<circle cx="168" cy="150" r="16" fill="none" stroke="#9a6a44" stroke-width="3" opacity=".45"/>
<path d="M236 14V204M376 14V204M96 110H516" stroke="#c9c8a8" stroke-width="2" opacity=".8"/><path d="M236 14V204" stroke="#ffffff" stroke-width="5" opacity=".25"/></g>
<g transform="translate(570 70)"><circle r="26" fill="#f6f8fa"/><circle r="12" fill="#a77d55"/><circle r="26" fill="none" stroke="#d9dde3" stroke-width="3"/></g>
<g transform="rotate(70 576 160)"><rect x="540" y="156" width="74" height="7" rx="3" fill="#2f8a56"/><path d="M614 156l10 3.5-10 3.5z" fill="#c9ccd1"/></g>''')

# s3 The offer: a grocery store lot on the first evening of daylight time, the sun still above the mountains, a stray cart
# rolling slowly toward a parked car and a paper grocery bag in the foreground. The cart creeps.
A["f12s3"] = svg("f12s3", f'''<rect width="{W}" height="{H}" fill="url(#f12s3-sky)"/><circle class="glow" cx="470" cy="84" r="40" fill="#ffe6a8" opacity=".5"/><circle cx="470" cy="84" r="18" fill="#fff1c8"/>
{mountains(4, "#7b7ea0", "#5d6580", "#f3ecea")}
<rect x="0" y="70" width="230" height="70" fill="#b9a98e"/><rect x="0" y="60" width="240" height="14" fill="#8a7a62"/><rect x="40" y="96" width="90" height="44" fill="#5a6a74"/><rect x="150" y="90" width="64" height="30" fill="#7f97a8"/><path d="M85 96v44" stroke="#8a7a62" stroke-width="3"/>
<rect y="136" width="{W}" height="84" fill="url(#f12s3-lot)"/>{"".join(f'<path d="M{x} 150l-30 70" stroke="#e8e2cc" stroke-width="2.5" opacity=".7"/>' for x in range(260, 660, 80))}
<g fill="#f1f3f5" opacity=".75"><path d="M560 136q40-8 80 0v6h-80z"/></g>
<g transform="translate(400 118)"><path d="M0 20L14 4H72L90 18L96 22V38H0Z" fill="#3f6a8a"/><path d="M20 8L14 18H44V8ZM50 8V18H80L70 8Z" fill="#cfe0e8"/><circle cx="20" cy="40" r="8" fill="#1e1a18"/><circle cx="76" cy="40" r="8" fill="#1e1a18"/></g>
<g style="animation-duration:14s" class="drift"><g transform="translate(300 156)"><path d="M0 0H44L38 26H6Z" fill="none" stroke="#c9ccd1" stroke-width="2.5"/><path d="M6 8H40M8 16H38M14 0V26M22 0V26M30 0V26" stroke="#c9ccd1" stroke-width="1.2"/><path d="M0 0L-10 -8" stroke="#c9ccd1" stroke-width="3"/><circle cx="8" cy="32" r="3.5" fill="#3a3f46"/><circle cx="36" cy="32" r="3.5" fill="#3a3f46"/><path d="M6 26v6M38 26v6" stroke="#c9ccd1" stroke-width="2"/></g></g>
<g transform="translate(110 162)"><path d="M-30 60L-26 0H26L30 60Z" fill="#c9a77a"/><path d="M-26 0H26" stroke="#b08a5a" stroke-width="3"/><path d="M-14 0q-4-24 4-30M2 0q0-20 8-26" stroke="{GRN}" stroke-width="5" fill="none"/><rect x="8" y="-12" width="14" height="14" rx="3" fill="#e8743b"/></g>''',
 vgrad("f12s3-sky", (0, "#6f8fb0"), (.6, "#d6b98e"), (1, "#f1d6a6")) + vgrad("f12s3-lot", (0, "#6b6662"), (1, "#45484b")))

# s4 The column: the FBO's second briefing room at 7:24 in the morning. A round table and mismatched chairs, a whiteboard
# with the ghost of a holding pattern on it, the examiner's rolling bag, a laptop and a thermos with a fishing lure sticker,
# and a low flat gray sky over the ramp, the windsock out straight.
A["f12s4"] = svg("f12s4", f'''<rect width="{W}" height="{H}" fill="#d4ccbc"/>
<rect x="30" y="20" width="170" height="104" rx="3" fill="#9aa4ad"/><rect x="34" y="24" width="162" height="96" fill="{CRM}"/>
<g fill="none" stroke="#9aa4ad" stroke-width="2.5" opacity=".35"><path d="M70 60h80a18 18 0 0 1 0 36h-80a18 18 0 0 1 0 -36z"/><path d="M150 60l20 -20"/></g>
<rect x="350" y="16" width="260" height="114" fill="#bfb29c"/><g clip-path="url(#f12s4-w)"><rect x="356" y="22" width="248" height="102" fill="url(#f12s4-sky)"/>
<g transform="translate(356 60) scale(.39 .4)" opacity=".5">{mountains(0, "#9aa3b4", "#7d8796", "#e6e9ee")}</g><rect x="356" y="98" width="248" height="26" fill="#7b7f80"/>
<g transform="translate(380 70) scale(.3)">{biscuit()}</g><g transform="translate(470 70) scale(.3)">{biscuit()}</g>{windsock(566, 66, 34, .6)}</g><path d="M480 22V124" stroke="#bfb29c" stroke-width="5"/>
<rect y="176" width="{W}" height="44" fill="#8a7f70"/>
<path d="M100 130q0-18 18-18h4q18 0 18 18v40h-40z" fill="#6b5a4a"/><rect x="96" y="160" width="48" height="10" rx="2" fill="#5a4a3c"/><path d="M100 170v40M140 170v40" stroke="#5a4a3c" stroke-width="4"/>
<path d="M500 120h44v52h-44z" fill="#3f6a8a"/><rect x="496" y="166" width="52" height="8" rx="2" fill="#2d4f7a"/><path d="M500 174v38M544 174v38" stroke="#2d4f7a" stroke-width="4"/>
<ellipse cx="320" cy="160" rx="160" ry="22" fill="#a77d55"/><ellipse cx="320" cy="164" rx="160" ry="22" fill="#8a6444" opacity=".6"/><path d="M314 180v34M326 180v34" stroke="#5a4a3c" stroke-width="6"/><ellipse cx="320" cy="214" rx="40" ry="5" fill="#5a4a3c"/>
<path d="M250 156l20-34h62l-10 34z" fill="#2b2f36"/><path d="M256 150l16-24h52l-8 24z" fill="#5a6a7a"/><path d="M240 156h96v5h-96z" fill="#3a3f46"/>
<rect x="370" y="122" width="16" height="36" rx="5" fill="#5a6f5a"/><path d="M372 136l6-4 6 4-6 4z" fill="#e8743b"/><rect x="368" y="118" width="20" height="7" rx="2" fill="#3a3f46"/>
<rect x="180" y="148" width="40" height="10" rx="2" fill="#f6f4ee" transform="rotate(-6 200 153)"/>
<g transform="translate(560 176)"><rect x="0" y="-60" width="40" height="64" rx="5" fill="#2b2f36"/><rect x="14" y="-74" width="12" height="16" fill="none" stroke="#8a8f96" stroke-width="3"/><circle cx="8" cy="8" r="4" fill="#1e1a18"/><circle cx="32" cy="8" r="4" fill="#1e1a18"/></g>''',
 vgrad("f12s4-sky", (0, "#9aa2aa"), (1, "#c4c9cd")) + '<clipPath id="f12s4-w"><rect x="356" y="22" width="248" height="102"/></clipPath>')

# s8 Clean wings: Monday after the storm, clear and still at minus four, eight inches of new snow banked around the ramp.
# Close on Biscuit's tail: the horizontal stabilizer and elevator dusted with thin, gritty frost. Far off by the FBO, behind
# the painted line, three small figures with coffee, and one more at the fence. The frost glints.
frost = "".join(f'<circle cx="{120 + (i*53) % 380}" cy="{126 + (i*29) % 22}" r="{.8 + (i % 3)*.5}" fill="#ffffff"/>' for i in range(90))
A["f12s8"] = svg("f12s8", f'''<rect width="{W}" height="{H}" fill="url(#f12s8-sky)"/>{c12_mtn(8)}
<rect y="140" width="{W}" height="80" fill="url(#f12s8-ramp)"/><path d="M0 142q80-12 170-4t180 -2t160 2t130 -4v10H0z" fill="#f6f8fa"/>
<rect x="430" y="100" width="150" height="42" fill="#c9b99a"/><rect x="430" y="94" width="150" height="8" fill="#8a7a62"/><rect x="470" y="112" width="26" height="30" fill="#5a6a74"/><rect x="510" y="110" width="50" height="16" fill="#7f97a8"/>
<path d="M420 152H596" stroke="#e0b25c" stroke-width="2.5"/>
<g fill="#2f3a44">{"".join(f'<rect x="{x}" y="136" width="5" height="14" rx="2"/><circle cx="{x+2.5}" cy="133" r="3"/>' for x in (444, 456, 470))}<rect x="606" y="132" width="5" height="16" rx="2"/><circle cx="608.5" cy="129" r="3"/></g>
<path d="M596 120V150M590 120h46M590 132h46" stroke="#9aa4ad" stroke-width="1.5"/>
<path d="M0 40L60 30L130 104L60 120Z" fill="#e8e6e0"/><path d="M60 30L76 26L150 102L130 104Z" fill="#7a2e3a"/>
<path d="M90 118L520 128Q536 130 530 142L96 150Z" fill="#eceae4"/><path d="M96 150L530 142L524 158L100 166Z" fill="#dcdad4"/><path d="M96 150L530 142" stroke="#b9bfc6" stroke-width="2"/>
<g class="shine">{frost}</g><g opacity=".55" fill="#ffffff"><path d="M100 120L520 129V136L100 128Z"/></g>
<path d="M0 120L130 104L150 172L0 190Z" fill="#e8e6e0"/><path d="M0 150L140 136" stroke="#7a2e3a" stroke-width="6"/>
<rect x="0" y="196" width="{W}" height="24" fill="#6b7174"/><path d="M0 196h640" stroke="#f6f8fa" stroke-width="2" opacity=".6"/>''',
 sky("f12s8", "#3f7fc4", "#9cc4e4", "#e6f0f6") + vgrad("f12s8-ramp", (0, "#80878b"), (1, "#5a6064")))

# s9 Akron goes low: east of Strasburg at seventy five hundred. Snowy plains in long plowed stripes, I-70 with a truck stop
# under the left wing, Kendra's binder closed on the glare shield. A plain clear morning; the horizon rocks gently.
A["f12s9"] = svg("f12s9", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f12s9-w)"><g class="rock" style="--o:320px 90px"><rect x="-200" y="-200" width="1040" height="290" fill="url(#f12s9-sky)"/>{clouds(pts=((120, 34, .6), (500, 26, .5)))}
{c12_plains(62)}<path d="M-40 116L700 80" stroke="#4a4f56" stroke-width="5"/><path d="M-40 116L700 80" stroke="#e0dcc8" stroke-width=".9" stroke-dasharray="6 6"/>
<rect x="120" y="96" width="30" height="9" fill="#c9b99a"/><rect x="154" y="94" width="16" height="11" fill="#9aa4ad"/><rect x="118" y="104" width="56" height="5" fill="#6b6f72"/></g></g>
{c12_cockpit(130)}
<rect x="200" y="110" width="80" height="16" rx="2" fill="#3f6a8a" transform="rotate(-2 240 118)"/>
{six_pack(60, 160, 15, 38)}<rect x="250" y="148" width="130" height="58" rx="4" fill="#1e2228"/>{"".join(f'<rect x="258" y="{154+i*17}" width="114" height="12" rx="2" fill="#2b3036"/><rect x="264" y="{157+i*17}" width="26" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<g transform="rotate(4 520 180)"><rect x="460" y="146" width="120" height="74" rx="3" fill="#b08a5a"/><rect x="466" y="154" width="108" height="66" fill="#f6f4ee"/>{"".join(f'<path d="M466 {164+i*10}H574" stroke="#c9d1d8" stroke-width="1"/>' for i in range(6))}<path d="M500 154V220M536 154V220" stroke="#c9d1d8" stroke-width="1"/></g>''',
 sky("f12s9", "#4f88c0", "#a3c4de", "#e6edf1") + '<clipPath id="f12s9-w"><path d="M24 12Q320 2 616 12L640 130V118Q320 102 0 118V130Z"/></clipPath>')

# s10 Two hundred feet: short final for 35R at Centennial after the storm, the runway in the windshield with its numbers
# and threshold bars, snow plowed into long banks along both edges, the Front Range off to the left.
A["f12s10"] = svg("f12s10", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f12s10-w)"><rect width="{W}" height="140" fill="url(#f12s10-sky)"/><g transform="translate(-180 -46) scale(.9)">{c12_mtn()}</g>
<path d="M0 64H640V150H0Z" fill="#e9eef1"/><path d="M0 64H640" stroke="#c9d1d8" stroke-width="1"/><g fill="#d8dde1"><path d="M0 82h640v3H0zM0 100h640v5H0z"/></g>
<path d="M304 64H336L476 122H164Z" fill="#5e6266"/><path d="M302 64L156 122M338 64L484 122" stroke="#ffffff" stroke-width="8" opacity=".9"/>
<path d="M319.5 66V70M319.5 74V80M319.5 86V94" stroke="#f3f1ec" stroke-width="2"/>
<g fill="#f3f1ec">{"".join(f'<path d="M{226+i*18 + (8 if i>4 else 0)} 116l{(i-4.5)*1.1:.1f} -6h8l{(i-4.5)*1.1:.1f} 6z"/>' for i in range(10))}</g>
<g transform="translate(320 107) scale(1.3 .5)" {FONT} font-size="22" fill="#f3f1ec" text-anchor="middle"><text>35R</text></g></g>
{c12_cockpit(130)}{six_pack(60, 160, 15, 38)}
<rect x="420" y="150" width="150" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="428" y="{156+i*16}" width="134" height="11" rx="2" fill="#2b3036"/><rect x="434" y="{158+i*16}" width="28" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}''',
 sky("f12s10", "#3f7fc4", "#9cc4e4", "#e6f0f6") + '<clipPath id="f12s10-w"><path d="M24 12Q320 2 616 12L640 130V118Q320 102 0 118V130Z"/></clipPath>')

# s11 Prop's still turning: taxiing in past the FBO late in the morning, snow along the edges going gold. Behind the
# painted line by the door, three small figures waiting, one in a long coat; one more at the fence by the gate. Biscuit's
# idling propeller is a gray blur at the left edge.
A["f12s11"] = svg("f12s11", f'''<rect width="{W}" height="{H}" fill="url(#f12s11-sky)"/>{c12_mtn(0)}
<rect x="200" y="62" width="300" height="88" fill="#c9b99a"/><rect x="200" y="54" width="300" height="10" fill="#8a7a62"/>{"".join(f'<rect x="{220+i*44}" y="80" width="30" height="24" fill="#7f97a8"/>' for i in range(7))}<rect x="330" y="110" width="40" height="40" fill="#5a6a74"/>
<path d="M520 100V150M510 104h130M510 122h130M510 140h130" stroke="#9aa4ad" stroke-width="1.5"/>
<rect y="148" width="{W}" height="72" fill="url(#f12s11-ramp)"/><path d="M0 150q100-10 200-2" stroke="#f6e7c2" stroke-width="7" fill="none"/><path d="M500 150q80-8 140 0" stroke="#f6e7c2" stroke-width="7" fill="none"/>
<path d="M190 178H520" stroke="#e0b25c" stroke-width="4"/>
<g fill="#2f3a44"><rect x="300" y="150" width="9" height="24" rx="3"/><circle cx="304.5" cy="145" r="5"/><path d="M324 176l3-26h10l3 26z"/><circle cx="332" cy="145" r="5"/><rect x="352" y="150" width="9" height="24" rx="3"/><circle cx="356.5" cy="145" r="5"/>
<rect x="588" y="128" width="8" height="22" rx="3"/><circle cx="592" cy="123" r="4.5"/></g>
<path d="M0 112Q50 104 70 130L66 168Q40 200 0 202Z" fill="#e8e6e0"/><path d="M0 120L30 112L40 132H0Z" fill="#2a4a5c"/><path d="M0 172L66 166" stroke="{MAR}" stroke-width="5"/><ellipse cx="68" cy="146" rx="9" ry="12" fill="#c9ccd1"/><g class="shine"><ellipse cx="74" cy="146" rx="7" ry="60" fill="#c9ccd1" opacity=".4"/></g><path d="M20 200L14 216M54 196L60 216" stroke="#6b6f75" stroke-width="4"/><circle cx="60" cy="216" r="6" fill="#1e1a18"/>''',
 sky("f12s11", "#4f88c0", "#a8c8e0", "#f0e6cf") + vgrad("f12s11-ramp", (0, "#7b7f80"), (1, "#55595c")))

# s12 Over the panel: from the left seat on the Akron morning, looking across at the right seat. Marisol's cushion on it,
# Danny's gray headset with the taped ear seal resting there, the right side of the panel, and out the windshield the ramp
# and the mountains with snow, clear and still.
A["f12s12"] = svg("f12s12", f'''<rect width="{W}" height="{H}" fill="#2a2d31"/>
<g clip-path="url(#f12s12-w)"><rect width="{W}" height="120" fill="url(#f12s12-sky)"/><g transform="translate(0 -26)">{c12_mtn()}</g><rect y="98" width="{W}" height="30" fill="#7b7f80"/><path d="M0 100H640" stroke="#eef1f4" stroke-width="4" opacity=".7"/>
<rect x="40" y="70" width="120" height="30" fill="#9aa6b1"/><rect x="170" y="74" width="100" height="26" fill="#a3adb7"/></g>
<path d="M0 0H640V10Q320 2 0 10Z" fill="#3a3f46"/><path d="M0 0V110L18 10Z M640 0V110L622 10Z" fill="#3a3f46"/><path d="M420 0L436 110" stroke="#3a3f46" stroke-width="9"/>
<path d="M0 104Q320 90 640 104V124H0Z" fill="#26292e"/><rect y="118" width="{W}" height="102" fill="#3a3f46"/>
<rect x="30" y="128" width="150" height="54" rx="4" fill="#1e2228"/>{"".join(f'<rect x="38" y="{134+i*16}" width="134" height="11" rx="2" fill="#2b3036"/><rect x="44" y="{136+i*16}" width="28" height="6" fill="#58c070" opacity=".75"/>' for i in range(3))}
<rect x="200" y="130" width="60" height="44" rx="3" fill="#2b2f36"/><circle cx="216" cy="146" r="6" fill="#1e2228"/><circle cx="244" cy="146" r="6" fill="#1e2228"/>
<path d="M330 220V170q0-24 24-28h190q24 4 24 28v50z" fill="#5a4a3c"/><path d="M370 150V96q0-16 16-16h120q16 0 16 16v54" fill="#5a4a3c"/>
<rect x="356" y="150" width="190" height="30" rx="10" fill="#7a2e3a"/><path d="M366 156h170" stroke="#8f3a48" stroke-width="3"/>
<g transform="translate(450 136)"><path d="M-36 14Q-36 -26 0 -26Q36 -26 36 14" stroke="#8a8f96" stroke-width="7" fill="none"/><text x="0" y="-15" text-anchor="middle" {FONT} font-size="6" fill="#4a4f56">D.R.</text>
<rect x="-48" y="4" width="22" height="30" rx="9" fill="#6b6f75"/><rect x="26" y="4" width="22" height="30" rx="9" fill="#6b6f75"/><rect x="28" y="14" width="18" height="7" fill="#1e1a18"/>
<path d="M-38 30Q-50 44 -30 44" stroke="#3a3d44" stroke-width="2.5" fill="none"/><circle cx="-28" cy="44" r="3" fill="#2b2f36"/></g>''',
 sky("f12s12", "#4f88c0", "#a3c4de", "#e6edf1") + '<clipPath id="f12s12-w"><path d="M18 10Q320 2 622 10L640 110V104Q320 90 0 104V110Z"/></clipPath>')

# End, Akron: Biscuit on the little ramp at Colorado Plains Regional with both doors open, the long gray runway ruled across
# the prairie, the grain elevator over town, snow hanging on in the draws, and the mountains a faint blue line in the west.
# Clouds drift and the windsock moves.
A["f12-end"] = svg("f12-end", f'''<rect width="{W}" height="{H}" fill="url(#f12-end-sky)"/>{clouds(pts=((80, 30, .8), (420, 20, .6)))}
<path d="M0 118L60 112L110 116L170 110L240 115L300 111L360 116L420 112L480 116L540 111L600 115L640 113V124H0Z" fill="#a7b3cc"/>
<rect y="120" width="{W}" height="100" fill="url(#f12-end-grass)"/><g fill="#eef1f4" opacity=".75"><path d="M40 132q30-4 70 0v3H40zM380 128q40-3 80 0v3h-80zM560 138q30-3 60 0v3h-60z"/></g>
<rect x="470" y="70" width="22" height="56" fill="#c9ccd1"/><rect x="494" y="80" width="14" height="46" fill="#b9bec4"/><path d="M468 70l13-10 13 10z" fill="#9aa4ad"/><rect x="478" y="48" width="8" height="14" fill="#9aa4ad"/>
<g fill="#8b7d6a"><rect x="420" y="112" width="30" height="14"/><rect x="514" y="108" width="40" height="18"/><rect x="560" y="114" width="20" height="12"/></g>
<path d="M0 146L640 136V146L0 158Z" fill="#6b6f72"/><path d="M0 152L640 141" stroke="#e8e6e0" stroke-width="1" stroke-dasharray="14 12"/>
<rect y="160" width="{W}" height="60" fill="url(#f12-end-ramp)"/>
<g transform="translate(160 26) scale(1.05)">{biscuit("open")}</g>
<path d="M266 148L276 202M178 146L172 202" stroke="#d9d2bf" stroke-width="1.6"/>
{windsock(600, 106, 52, .7)}''',
 sky("f12-end", "#4f88c0", "#a8c8e0", "#e6edf1") + vgrad("f12-end-grass", (0, "#b5a47a"), (1, "#9c8a62")) + vgrad("f12-end-ramp", (0, "#7b7f80"), (1, "#55595c")))


if __name__ == "__main__":
    out = os.path.join(ROOT, "courses", "pilot", "art", "scenes")
    os.makedirs(out, exist_ok=True)
    for k, s in A.items():
        open(os.path.join(out, f"{k}.svg"), "w").write(s)
    print(len(A), "pilot scene pictures ->", out)
