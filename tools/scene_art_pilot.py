"""Draw small scene pictures for Danny's Logbook (course id `pilot`) -> courses/pilot/art/scenes/<key>.svg.

Same flat, code drawn look as the chapter banners (tools/chapter_art_pilot.py): it borrows the palette and Biscuit
(the club's 1978 Cessna 172N, maroon stripe) from there without running its banner writer. Each picture is a wide,
short strip (viewBox 640x220) that sits above a page heading. Everyday setting only: April on the Colorado Front Range,
daylight, objects and places, no faces. Animation is gentle and lives inside a prefers-reduced-motion guard.

Chapter 1 keys: f1-lesson, f1s2, f1s4 to f1s12, f1-end. Skipped: f1s1 (a fire station day room at night, and its
whiteboard repeats the lesson picture) and f1s3 (the page already shows Russ's chat message as a prop).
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


if __name__ == "__main__":
    out = os.path.join(ROOT, "courses", "pilot", "art", "scenes")
    os.makedirs(out, exist_ok=True)
    for k, s in A.items():
        open(os.path.join(out, f"{k}.svg"), "w").write(s)
    print(len(A), "pilot scene pictures ->", out)
