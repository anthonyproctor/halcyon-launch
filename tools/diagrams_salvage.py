"""Draw the teaching diagrams for No Cure, No Pay, the PMP salvage book (course `salvage`) -> courses/salvage/figs/dia-cN-<name>.svg.

Same light card as Hearth's diagrams: the drawing helpers come from tools/diagrams_asep.py (its primitives only, none of its pictures).
640 units wide, smallest text 21 units, so it reads on a 390 px phone and on a light or dark page. Labels use the lesson's own words.
Every picture is drawn here from scratch; no PMI or PMBOK figure is traced or copied.

  python3 tools/diagrams_salvage.py            write the SVGs
  python3 tools/diagrams_salvage.py --meta F   also write placement, alt text and claims as JSON to F
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_src = open(os.path.join(ROOT, "tools", "diagrams_asep.py")).read().split("# ================================================================ Chapter 1")[0]
_ns = {"__file__": os.path.join(ROOT, "tools", "diagrams_asep.py"), "__name__": "asep_helpers"}
exec(_src, _ns)
for _k in ("wrapw", "table", "axes", "pathd", "card", "T", "arrow", "poly_arrow", "line", "rect", "title", "chip", "tag", "note", "block", "grid", "flow", "done", "dia",
           "DIAGRAMS", "TINT", "TEAL", "LT", "AMB", "RED", "GRN", "GRND", "GOLD", "BLU", "INK", "INK2", "EDGE", "PANEL"):
    globals()[_k] = _ns[_k]
OUT = os.path.join(ROOT, "courses", "salvage", "figs")
NAVY, RUST, SEA, SEA2 = "#23395b", "#a2452f", "#5f8f8c", "#d5e4e1"
TINT.update({NAVY: "#dfe5ee", RUST: "#f4e1d9", SEA: SEA2})
_ns["TINT"] = TINT


def small(x, y, s, anchor="start", fill=INK2, size=21, weight=400, lh=None):
    return T(x, y, s, size, anchor, fill, weight, lh)


def house(x, y, w, body="#ffffff", roof=NAVY, dash=False):
    d = ' stroke-dasharray="6 6"' if dash else ''
    return (f'<path d="M{x} {y}V{y - w * .62:.0f}H{x + w}V{y}Z" fill="{body}" stroke="{roof}" stroke-width="3"{d}/>'
            f'<path d="M{x - 7} {y - w * .6:.0f}L{x + w / 2} {y - w * 1.05:.0f}L{x + w + 7} {y - w * .6:.0f}Z" fill="{"none" if dash else roof}" stroke="{roof}" stroke-width="3" stroke-linejoin="round"{d}/>'
            + ("" if dash else f'<rect x="{x + w * .4:.0f}" y="{y - w * .36:.0f}" width="{w * .22:.0f}" height="{w * .36:.0f}" fill="{RUST}"/>'))


def person(x, y, color=NAVY, k=1.0):
    """A plain figure, head and shoulders; x is the middle, y the bottom."""
    return (f'<circle cx="{x}" cy="{y - 44 * k:.0f}" r="{13 * k:.0f}" fill="{color}"/>'
            f'<path d="M{x - 24 * k:.0f} {y}V{y - 10 * k:.0f}a{24 * k:.0f} {20 * k:.0f} 0 0 1 {48 * k:.0f} 0V{y}Z" fill="{color}"/>')


def full(y, head, body, color=NAVY, size=22, **k):
    """A block right across the card; returns its svg and the y under it."""
    s, h = block(30, y, 580, head, body, color, size=size, **k)
    return s, y + h


def tick(x, y, color=GRND, sw=5):
    return f'<path d="M{x - 11} {y}l8 9l15 -19" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'


def cross(x, y, color=RUST, sw=5):
    return f'<path d="M{x - 9} {y - 9}l18 18m0 -18l-18 18" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round"/>'


def dot(x, y, r=10, fill=NAVY, stroke="none", sw=4):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


# ================================================================ Chapter 1
@dia("c1-kinds", 1, 0, 2, "Diagram: Project, program, portfolio",
     "One big box is the portfolio: everything an organization has picked to meet its goals. Inside it are three things. A program holds three projects, wreck one, wreck two and wreck three, "
     "run together for a gain you can't get one at a time. Here they share one crane barge. A single project on its own, a new "
     "kitchen. And operations, running a harbor, which doesn't finish. Below, two questions. A program asks, are these working together? A "
     "portfolio asks, are these the right things to be doing at all?",
     "Portfolio holds projects, programs and operations; program is related projects run together for shared benefit; operations is ongoing.", "ch01 S0[1], S0[2] and terms")
def c1_kinds():
    g, y = title("Project, program, portfolio")
    g += rect(30, y, 580, 396, TINT[NAVY], NAVY, 3, 16) + T(50, y + 38, "Portfolio", 26, fill=NAVY)
    g += small(50, y + 68, "Everything we've picked to meet our goals")
    g += rect(50, y + 88, 540, 160, "#ffffff", RUST, 3) + T(68, y + 120, "Program", 24, fill=RUST) + small(182, y + 120, "say, sharing one crane barge")
    for i in range(3):
        g += chip(68 + i * 172, y + 142, 160, 46, TEAL, f"Wreck {i + 1}", size=22)
    g += small(320, y + 224, "Run together for a gain you can't get one at a time", "middle")
    g += rect(50, y + 264, 260, 112, "#ffffff", TEAL, 3) + T(68, y + 298, "Project", 24, fill=TEAL) + small(68, y + 328, ["A new kitchen.", "Starts, then finishes."], lh=28)
    g += rect(330, y + 264, 260, 112, "#ffffff", GOLD, 3) + T(348, y + 298, "Operations", 24, fill=GOLD) + small(348, y + 328, ["Running a harbor.", "Doesn't finish."], lh=28)
    y += 412
    s, y = grid(y, [("A program asks", "Are these working together?", RUST), ("A portfolio asks", "Are these the right things to be doing at all?", NAVY)], 2)
    return done(g + s, y)


@dia("c1-pmo", 1, 0, 3, "Diagram: How strong is your PMO?",
     "Three kinds of project management office, drawn as steps that go up as the PMO takes more control. Lowest step, supportive: it hands you templates, "
     "training and advice, and leaves you to it. Middle step, controlling, which is an older name: it asks you to follow certain methods and checks that you do. Top step, "
     "directive: it runs the projects itself, and the project managers work for it. A note says newer ones help teams work in an agile way, with "
     "coaching instead of forms, and many are a mix.",
     "Supportive, controlling and directive PMOs in rising order of control.", "ch01 S0[3] and terms")
def c1_pmo():
    g, y = title("How strong is your PMO?")
    b = y + 356
    for i, (n, ls, c, h) in enumerate([("Supportive", ["Templates,", "training and", "advice. Leaves", "you to it."], SEA, 200),
                                       ("Controlling", ["(older name)", "Asks you to", "follow certain", "methods, and", "checks you do."], TEAL, 270),
                                       ("Directive", ["Runs the", "projects itself.", "The PMs work", "for it."], NAVY, 340)]):
        x = 30 + i * 196
        g += f'<rect x="{x}" y="{b - h}" width="188" height="{h}" rx="10" fill="{TINT[c]}"/><rect x="{x}" y="{b - h}" width="188" height="14" rx="6" fill="{c}"/>'
        g += T(x + 14, b - h + 48, n, 24, fill=c if c != SEA else "#3c6b68") + small(x + 14, b - h + 82, ls, size=22, lh=30, fill=INK)
    g += arrow(48, b - 236, 360, b - 352, RUST, 4) + T(40, y + 36, "More control", 22, fill=RUST)
    s, y = note(b + 18, "Newer ones help teams work in an agile way, with coaching instead of forms. Many are a mix.")
    return done(g + s, y)


@dia("c1-papers", 1, 1, 3, "Diagram: The paper that puts you in charge",
     "Three papers on the left: the business case, which says why it's worth the money, the mandate, where somebody with power says it's got to happen, and the statement of work, which says what a "
     "supplier's going to do. Arrows from all three feed one page on the right, the project charter, signed by the sponsor. It says the project exists, names the "
     "project manager and lets them use people and money. Below is the contract: what two organizations owe each other. It feeds the charter too, but it doesn't put you in charge of anybody.",
     "Business case, mandate and SOW feed the charter; the sponsor issues it; it names and authorizes the PM; the contract is between organizations, is an input to the charter and gives the PM no authority.", "ch01 S1[1], S1[3] and terms")
def c1_papers():
    g, y = title("The paper that puts you in charge")
    for i, (a, b) in enumerate([("Business case", "Why it's worth the money"), ("Mandate", "It's got to happen"), ("Statement of work", "What a supplier's going to do")]):
        hh = [108, 108, 136][i]
        s, _ = block(30, y + i * 122, 252, a, b, TEAL, h=hh)
        g += s + arrow(288, y + i * 122 + hh / 2, 338, y + 176 + (i - 1) * 40, INK2)
    g += f'<path d="M346 {y}H580L610 {y + 30}V{y + 380}H346Z" fill="#ffffff" stroke="{NAVY}" stroke-width="4" stroke-linejoin="round"/><path d="M580 {y}V{y + 30}H610" fill="{TINT[NAVY]}" stroke="{NAVY}" stroke-width="3"/>'
    g += T(366, y + 44, ["Project", "charter"], 27, fill=NAVY, lh=32)
    for i, s in enumerate([["This project exists"], ["You're running it"], ["You can use our", "people and money"]]):
        yy = y + 128 + i * 44
        g += f'<path d="M368 {yy - 7}l6 7l11 -14" fill="none" stroke="{GRND}" stroke-width="4" stroke-linecap="round"/>' + small(394, yy, s, fill=INK, lh=27)
    g += line(366, y + 320, 588, y + 320, INK2, 2) + f'<path d="M376 {y + 312}c12 -34 20 -30 18 -8s14 -24 24 -16s2 20 16 8s18 -14 26 4s20 -6 40 -4" fill="none" stroke="{BLU}" stroke-width="3.5" stroke-linecap="round"/>'
    g += T(366, y + 352, "Signed by the sponsor", 21, fill=INK)
    y += 430
    g += arrow(478, y - 2, 478, y - 44, INK2)
    s, h = block(30, y, 580, "Contract", "What two organizations owe each other. It feeds the charter, but it doesn't put you in charge of anybody.", RUST)
    return done(g + s, y + h)


@dia("c1-assume", 1, 1, 5, "Diagram: Constraint or assumption?",
     "Two cards from the first day. Constraint: noon on the 31st. It limits you whether you like it or not, and nobody on that hull could move it. Assumption: what's in the hold. "
     "It came off a list and nobody had been in to look, so it's something you treat as true and haven't proved. Both go in the assumption log. Every assumption gets a name beside it and "
     "a date to check it by. If an assumption turns out wrong you've got a risk or a problem.",
     "Constraint limits; assumption is unproved; both kept in the assumption log; each assumption has an owner and a check date.", "ch01 S1[5] and terms")
def c1_assume():
    g, y = title("Constraint or assumption?")
    s, y2 = grid(y, [("Constraint", "It limits you, whether you like it or not.", RUST), ("Assumption", "You treat it as true. You haven't proved it.", TEAL)], 2)
    g += s
    y = y2 + 14
    g += rect(30, y, 283, 150, TINT[RUST], RUST, 0) + T(171, y + 62, "Noon on the 31st", 24, "middle", RUST) + small(171, y + 98, ["Nobody on that hull", "could move it."], "middle", INK, 22, lh=28)
    g += rect(327, y, 283, 150, TINT[TEAL], TEAL, 0) + T(468, y + 62, "What's in the hold", 24, "middle", TEAL) + small(468, y + 98, ["It's off a list. Nobody", "had been in to look."], "middle", INK, 22, lh=28)
    g += arrow(171, y + 156, 171, y + 192) + arrow(468, y + 156, 468, y + 192)
    y += 198
    s, h = block(30, y, 580, "Assumption log", "Both go in here. Every assumption gets a name beside it and a date to check it by.", NAVY)
    g += s + arrow(320, y + h + 4, 320, y + h + 38)
    s, y = note(y + h + 44, "An assumption turned out wrong? Now you've got a risk or a problem. Find out while you've still got time.")
    return done(g + s, y)


@dia("c1-threshold", 1, 2, 2, "Diagram: Under the line, over the line",
     "A line across the middle is the threshold: a number or a condition, like ten thousand dollars, three days late, or anybody hurt. Under the line, you decide. Over the line, "
     "it goes up the escalation path, usually to a steering committee, which can change money, dates or direction. If somebody could be hurt, make it safe first, then send it up. When you send it up you send four things: what's happened, what it does to the job, "
     "the choices, and which one you'd pick.",
     "Threshold separates PM authority from escalation; the steering committee is the usual next stop; an escalation carries facts, impact, options and a recommendation.", "ch01 S2[2] and terms")
def c1_threshold():
    g, y = title("Under the line, over the line")
    g += f'<rect x="30" y="{y}" width="580" height="190" rx="12" fill="{TINT[RUST]}"/><rect x="30" y="{y + 196}" width="580" height="96" rx="12" fill="{SEA2}"/>'
    g += T(50, y + 40, "Over it: it goes up", 25, fill=RUST) + small(50, y + 72, ["Usually to a steering committee. It can", "change money, dates or direction."], fill=INK, size=22, lh=28)
    g += T(50, y + 142, "Threshold", 23, fill=NAVY) + small(50, y + 172, "$10,000, or three days late, or anybody hurt", fill=INK, size=22)
    g += f'<path d="M30 {y + 193}H610" stroke="{NAVY}" stroke-width="7"/>'
    g += T(50, y + 236, "Under it: you decide", 25, fill="#2f625f") + small(50, y + 268, "Make the call and get on with it.", fill=INK, size=22)
    g += arrow(578, y + 278, 578, y + 40, RUST, 7, 24)
    s, y = note(y + 308, "Somebody could be hurt? Make it safe first, then send it up.", 23, fill=RUST, color="#ffffff")
    g += s
    y += 44
    g += T(30, y, "Send a decision up, not a mess", 24)
    s, y = grid(y + 16, [("1. What", "What's happened", NAVY), ("2. So what", "What it does to the job", NAVY), ("3. Choices", "What we could do", NAVY), ("4. Your pick", "Which one you'd choose", NAVY)], 2)
    return done(g + s, y)


@dia("c1-opaeef", 1, 2, 4, "Diagram: OPA or EEF?",
     "One question sorts them: is it a method, a template or a record your organization keeps for running projects? Yes, it's an OPA, an organizational process asset: policies, procedures, templates, and notes from the last job. "
     "No, it's something round you that you have to work with, so it's an EEF, an enterprise environmental factor. Some are outside: the law, the weather, the market. Some are inside: how people behave in that company, and the company's own software, buildings and staff skills.",
     "OPA versus EEF and examples, including EEFs inside the organization.", "ch01 S2[4] and terms; art/dia-c1-check.md 1")
def c1_opaeef():
    g, y = title("OPA or EEF?")
    s, y = note(y, "Is it a method, a template or a record your organization keeps for running projects?", 24, fill=NAVY, color="#ffffff")
    g += s + arrow(171, y + 6, 171, y + 66, GRND) + arrow(468, y + 6, 468, y + 66, RUST)
    g += T(190, y + 44, "Yes", 24, fill=GRND) + T(488, y + 44, "No", 24, fill=RUST)
    s, y = grid(y + 72, [("OPA: organizational process assets", ["Policies", "Procedures", "Templates", "Notes from the last job"], GRND),
                         ("EEF: enterprise environmental factors", ["The law, the weather, the market", "How people behave in that company", "Your company's software, buildings and staff skills"], RUST)], 2, size=22)
    s2, y = note(y + 14, "An EEF can be inside your own company.", 23)
    return done(g + s + s2, y)


@dia("c1-vision", 1, 3, 1, "Diagram: Three jobs, or one",
     "Ask three people about a new hospital wing. The builder says, I'm putting up a building. The surgeon says, I'm getting two more theaters. The finance man says, I'm saving on rent. Their arrows "
     "point three different ways. Below, the same three have arrows that meet on one shared vision: who this is for, and what's going to be different when it's done. Then four things to do. Build it "
     "with the key stakeholders. Tell people, more than once. Keep it current. If somebody's got it wrong, find out why first.",
     "Shared vision states who it's for and what will differ; four actions: build, tell, keep current, find the cause of misunderstanding.", "ch01 S3[0], S3[1]")
def c1_vision():
    g, y = title("Three jobs, or one")
    y += 14
    g += T(30, y + 6, "Everybody's a bit right", 23, fill=RUST)
    who = [("Builder", ["Putting up", "a building"]), ("Surgeon", ["Two more", "theaters"]), ("Finance man", ["Saving on", "rent"])]
    for i, (a, b) in enumerate(who):
        x = 30 + i * 198
        g += chip(x, y + 24, 184, 46, TEAL, a, size=22) + small(x + 92, y + 98, b, "middle", INK, 22, lh=28)
    ay = y + 142
    g += arrow(122, ay, 48, ay + 48, RUST, 5, 18) + arrow(320, ay, 320, ay + 54, RUST, 5, 18) + arrow(518, ay, 594, ay + 48, RUST, 5, 18)
    y = ay + 92
    g += T(30, y, "Now they're pulling the same way", 23, fill=GRND)
    for i, (a, _) in enumerate(who):
        x = 30 + i * 198
        g += chip(x, y + 18, 184, 46, TEAL, a, size=22) + arrow(x + 92, y + 70, 320 + (i - 1) * 70, y + 112, GRND, 5, 18)
    g += rect(90, y + 118, 460, 112, NAVY, NAVY, 0, 14) + T(320, y + 154, "One shared vision", 26, "middle", "#ffffff") + small(320, y + 184, ["Who it's for, and what's going to", "be different when it's done"], "middle", "#ffffff", 22, lh=28)
    s, y = grid(y + 248, [("Build it", "With the key stakeholders", GRND), ("Tell people", "More than once", GRND), ("Keep it current", "Go back to it when things change", GRND), ("Somebody's got it wrong?", "Find out why first", GRND)], 2)
    return done(g + s, y)


@dia("c1-iterinc", 1, 4, 3, "Diagram: Again, or in pieces",
     "Two rows of drawings. Iterative: the same sketch of a face three times, first a rough oval, then with eyes and a mouth, then finished with hair. Going round again on the same thing and making it better. "
     "Incremental: a row of three houses. First one house is finished and people can move in, then two, then three. Handing it over in finished pieces. A note says most agile work does both.",
     "Iterative repeats to improve; incremental delivers in finished pieces; most agile work does both.", "ch01 S4[3] and terms")
def c1_iterinc():
    def face(cx, cy, st):
        dash = '' if st else ' stroke-dasharray="9 6"'
        o = f'<ellipse cx="{cx}" cy="{cy}" rx="44" ry="55" fill="{"#f1d3bd" if st == 2 else "none"}" stroke="{INK2}" stroke-width="{3 if st else 2.5}"{dash}/>'
        if st == 0:
            return o + line(cx, cy - 54, cx, cy + 54, LT, 2) + line(cx - 43, cy - 4, cx + 43, cy - 4, LT, 2)
        for d in (-1, 1):
            if st == 2:
                o += (f'<path d="M{cx + d * 18 - 10} {cy - 4}q10 -10 20 0q-10 8 -20 0Z" fill="#ffffff" stroke="{INK}" stroke-width="2"/><circle cx="{cx + d * 18}" cy="{cy - 5}" r="4" fill="{INK}"/>'
                      f'<path d="M{cx + d * 18 - 11} {cy - 17}q11 -7 22 0" fill="none" stroke="#3a2a22" stroke-width="4" stroke-linecap="round"/>')
            else:
                o += f'<circle cx="{cx + d * 18}" cy="{cy - 4}" r="4.5" fill="{INK2}"/>'
        o += f'<path d="M{cx} {cy}l-6 17h9" fill="none" stroke="{INK2}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M{cx - 16} {cy + 30}q16 {12 if st == 2 else 6} 32 0" fill="none" stroke="{RUST if st == 2 else INK2}" stroke-width="3.5" stroke-linecap="round"/>'
        if st == 2:
            o += f'<path d="M{cx - 47} {cy + 2}C{cx - 58} {cy - 50} {cx - 30} {cy - 72} {cx + 4} {cy - 68}C{cx + 44} {cy - 66} {cx + 56} {cy - 36} {cx + 47} {cy + 2}C{cx + 42} {cy - 18} {cx + 36} {cy - 28} {cx + 22} {cy - 34}C{cx} {cy - 26} {cx - 26} {cy - 28} {cx - 36} {cy - 24}C{cx - 42} {cy - 16} {cx - 45} {cy - 8} {cx - 47} {cy + 2}Z" fill="#3a2a22"/>'
        return o
    g, y = title("Again, or in pieces")
    g += rect(30, y, 580, 262) + T(50, y + 36, "Iterative", 25, fill=TEAL) + small(50, y + 66, "The same thing again, better each time", size=22)
    for i in range(3):
        g += face(130 + i * 190, y + 162, i) + (arrow(192 + i * 190, y + 162, 256 + i * 190, y + 162, TEAL) if i < 2 else "")
    g += "".join(small(130 + i * 190, y + 246, f"Go {i + 1}", "middle", INK, 21, 700) for i in range(3))
    y += 278
    g += rect(30, y, 580, 224) + T(50, y + 36, "Incremental", 25, fill=RUST) + small(50, y + 66, "Handed over in finished pieces", size=22)
    for i in range(3):
        x0 = 54 + i * 190
        for k in range(3):
            g += house(x0 + k * 54, y + 164, 36, dash=k > i)
        g += small(x0 + 73, y + 200, ["First one done", "Then two", "Then three"][i], "middle", INK, 21, 700)
    s, y = note(y + 240, "Most agile work does both.", 23)
    return done(g + s, y)


@dia("c1-hybrid", 1, 4, 4, "Diagram: A new library, two ways at once",
     "Two tracks run left to right through one plan. The top track, the building, is predictive: drawing, build, inspect, one step after another, to a fixed price. The bottom track, the website, is agile: a chain of two week goes, "
     "each tried by readers. Two dotted lines run between the tracks. They're the joins, the days when one needs something from the other. A note says to put those days in one plan everybody can see. Below: predictive suits clear needs, costly change and one go. "
     "Agile suits unclear needs, cheap change and quick feedback.",
     "Hybrid: predictive for some parts, agile for others, joined at agreed points in one plan; what suits each.", "ch01 S4[1], S4[2], S4[4] and terms")
def c1_hybrid():
    g, y = title("A new library, two ways at once")
    g += rect(30, y, 580, 330, "#ffffff", EDGE)
    g += T(48, y + 38, "The building: predictive", 23, fill=NAVY) + small(592, y + 38, "Fixed price", "end", INK, 22)
    b = y + 236
    for x in (204, 436):
        g += line(x, y + 122, x, b - 44, GOLD, 5, "2 11") + tag(x, y + 142, "Join", GOLD)
    for n, x, w in (("Drawing", 48, 148), ("Build", 214, 206), ("Inspect", 438, 138)):
        g += f'<path d="M{x} {y + 58}H{x + w}L{x + w + 14} {y + 86}L{x + w} {y + 114}H{x}Z" fill="{NAVY}"/>' + T(x + w / 2 + 3, y + 94, n, 22, "middle", "#ffffff")
    for i in range(5):
        cx = 88 + i * 116
        g += f'<path d="M{cx - 27} {b - 17}A32 32 0 1 1 {cx - 32} {b + 2}" fill="none" stroke="{RUST}" stroke-width="6"/><path d="M{cx - 42} {b + 6}L{cx - 32} {b - 12}L{cx - 21} {b + 6}Z" fill="{RUST}"/>' + small(cx + 2, b - 2, ["2", "wks"], "middle", INK, 21, 700, 20)
    g += T(48, y + 308, "The website: agile", 23, fill=RUST) + small(592, y + 308, "Readers try each one", "end", INK, 22)
    y += 344
    s, y = note(y, "The joins are the days when one needs something from the other. Put them in one plan everybody can see.")
    g += s
    s, y = grid(y + 14, [("Predictive suits", ["Clear needs", "Costly change", "One go at it"], NAVY), ("Agile suits", ["Unclear needs", "Cheap change", "Quick feedback"], RUST)], 2, size=22)
    return done(g + s, y)


@dia("c1-sprint", 1, 5, 3, "Diagram: Once round a sprint",
     "On the left is the backlog, a stack of jobs in order with the most important at the top. The product owner keeps the order. An arrow takes the top few into the sprint, a loop of a month or less, often two weeks. Going round it: "
     "one, plan, with one goal and the top few jobs. Two, do the work, with a standup each day of 15 minutes at most. Three, review, show what's finished. Four, retrospective, pick something to do better. Then round again. What people say at the review changes the list. "
     "A note says the length doesn't stretch. If you've taken on too much, do less of it.",
     "Sprint a month or less, fixed length; planning with sprint goal; daily standup 15 minutes; review feeds the backlog; retrospective improves how the team works; product owner orders the backlog.", "ch01 S5[1], S5[2], S5[3] and terms")
def c1_sprint():
    g, y = title("Once round a sprint")
    g += T(30, y + 14, "Backlog", 25, fill=NAVY) + small(30, y + 42, "Most important on top", size=21)
    for i in range(6):
        g += f'<rect x="30" y="{y + 60 + i * 40}" width="{170}" height="32" rx="6" fill="{NAVY}" opacity="{[1, .88, .76, .5, .36, .24][i]}"/>'
        if i < 3:
            g += T(115, y + 84 + i * 40, f"Job {i + 1}", 21, "middle", "#ffffff")
    g += small(30, y + 326, ["The product owner", "keeps the order"], fill=INK, size=21, lh=27)
    g += f'<path d="M208 {y + 62}h12v110h-12" fill="none" stroke="{NAVY}" stroke-width="4"/>' + arrow(222, y + 117, 264, y + 117, NAVY, 5, 17)
    s4 = [("1. Plan", "One goal, and the top few jobs", TEAL), ("2. Do the work", "A 15 minute standup each day", TEAL), ("3. Review", "Show what's finished", RUST), ("4. Retrospective", "Pick something to do better", GRND)]
    g += rect(268, y - 4, 342, 584, TINT[TEAL], TEAL, 3, 16) + T(439, y + 32, "Sprint: a month or less", 23, "middle", TEAL)
    yy = y + 50
    for i, (a, b, c) in enumerate(s4):
        s, h = block(284, yy, 280, a, b, c, h=110)
        g += s
        if i < 3:
            g += arrow(424, yy + 112, 424, yy + 130, INK2, 4, 13)
        yy += 132
    g += poly_arrow([(566, yy - 78), (592, yy - 78), (592, y + 96), (568, y + 96)], GRND, 5, 17)
    g += poly_arrow([(282, y + 370), (244, y + 370), (244, y + 230), (224, y + 230)], RUST, 5, 17) + f'<path d="M208 {y + 180}h12v112h-12" fill="none" stroke="{RUST}" stroke-width="4"/>'
    g += T(30, y + 424, ["What people", "say at the review", "changes the list"], 21, fill=RUST, lh=27)
    s, y = note(y + 596, "The length doesn't stretch. Taken on too much? Do less of it.", 23)
    return done(g + s, y)


@dia("c1-rolling", 1, 5, 6, "Diagram: Sharp up close, blurry far off",
     "A road goes away toward a low hill on the horizon. The near stretch is drawn in full, with every stone and marker, and it's labeled the next stretch, planned in detail. The middle is lighter and labeled keep it rough. The far part "
     "fades out and is labeled fill it in as you get closer. This is a roadmap, the rough picture of the whole trip, and planning this way is called rolling wave planning.",
     "Roadmap: near part sharp, far part blurry. Rolling wave planning: next stretch in detail, rest rough, filled in as you get closer.", "ch01 S5[6] and terms")
def c1_rolling():
    g, y = title("Sharp up close, blurry far off")
    h = 430
    g += f'<clipPath id="r"><rect x="30" y="{y}" width="580" height="{h}" rx="14"/></clipPath><g clip-path="url(#r)">'
    g += f'<rect x="30" y="{y}" width="580" height="{h}" fill="#dbe6ea"/><path d="M30 {y + 84}C130 {y + 76} 200 {y + 40} 300 {y + 46}C400 {y + 42} 500 {y + 78} 610 {y + 82}V{y + 100}H30Z" fill="#a9bba4"/>'
    g += f'<rect x="30" y="{y + 92}" width="580" height="{h}" fill="#c4d2b4"/><rect x="30" y="{y + 196}" width="580" height="{h}" fill="#abc09a"/><rect x="30" y="{y + 306}" width="580" height="{h}" fill="#8fab80"/>'
    X = lambda t, s: 320 + s * (16 + 164 * t)
    Y = lambda t: y + 92 + (h - 92) * t
    seg = lambda a, b, f, e="": f'<path d="M{X(a, -1):.0f} {Y(a):.0f}L{X(a, 1):.0f} {Y(a):.0f}L{X(b, 1):.0f} {Y(b):.0f}L{X(b, -1):.0f} {Y(b):.0f}Z" fill="{f}"{e}/>'
    g += seg(0, .308, "#d3d8c8") + seg(.308, .633, "#d9d2bf") + seg(.633, 1, "#efe6d2")
    g += f'<path d="M320 {Y(0):.0f}V{Y(.633):.0f}" stroke="#ffffff" stroke-width="3" stroke-dasharray="7 12" opacity=".7"/>'
    for sd in (-1, 1):
        g += f'<path d="M{X(.633, sd):.0f} {Y(.633):.0f}L{X(1, sd):.0f} {Y(1):.0f}" stroke="{INK}" stroke-width="4"/>'
        for t in (.67, .78, .91):
            r = 7 + 12 * (t - .6) * 2
            g += f'<ellipse cx="{X(t, sd) + sd * 20:.0f}" cy="{Y(t):.0f}" rx="{r * 1.4:.0f}" ry="{r:.0f}" fill="#c9ccc9" stroke="{INK}" stroke-width="3"/>'
    g += '</g>'
    g += tag(320, y + 118, "Far off: fill it in as you get closer", "#5c6f63") + tag(320, y + 232, "Further on: keep it rough", GRND)
    g += T(320, y + 356, ["The next stretch:", "planned in detail"], 24, "middle", INK, lh=32)
    y += h + 16
    s, y = grid(y, [("Roadmap", "The rough picture of the whole trip", NAVY), ("Rolling wave planning", "Plan near in detail, keep the rest rough", GRND)], 2, size=22)
    return done(g + s, y)


@dia("c1-pestle", 1, 7, 2, "Diagram: Six corners to look in",
     "The PESTLE checklist with this wreck's own example for each. Political: a missile range. Economic: the price of scrap. Social: an island full of people. Technological: a new kind of pump. Legal: a government officer. "
     "Environmental: winter. A note says to give each corner to somebody who'd hear about it anyway, and ask them the same thing every time: what's changed, and does it touch us?",
     "PESTLE letters and the wreck's example for each.", "ch01 S7[2] and terms")
def c1_pestle():
    g, y = title("Six corners to look in")
    for i, (a, b, c) in enumerate([("Political", "A missile range", NAVY), ("Economic", "The price of scrap", TEAL), ("Social", "An island full of people", "#3f716e"),
                                   ("Technological", "A new kind of pump", GRND), ("Legal", "A government officer", GOLD), ("Environmental", "Winter", RUST)]):
        yy = y + i * 70
        g += rect(30, yy, 580, 60) + f'<rect x="30" y="{yy}" width="62" height="60" rx="12" fill="{c}"/>' + T(61, yy + 42, a[0], 34, "middle", "#ffffff")
        g += T(108, yy + 38, a, 23, fill=c) + small(318, yy + 38, b, fill=INK, size=23)
    s, y = note(y + 432, "Give each corner to somebody who'd hear about it anyway. Ask every time: what's changed, and does it touch us?")
    return done(g + s, y)


@dia("c1-outside", 1, 7, 3, "Diagram: When something outside changes",
     "Four steps down the page. One, go to the source: what does it say, and when does it start? Two, assess the impact on scope, dates and money. Three, put the changes in order of how much they matter. Four, bring the big ones in. On an agile team it goes "
     "on the backlog and the product owner reprioritizes. If it hits a locked baseline, it's a change request to whoever approves it. It can be both. An arrow runs from both boxes back to the top: keep looking. Two ways to go wrong: ignore it because it's outside, or rip up "
     "the plan because of a headline.",
     "Confirm at source, impact assessment, prioritize, take through the change process, keep scanning; two wrong moves.", "ch01 S7[1], S7[3]")
def c1_outside():
    g, y = title("When something outside changes")
    y0 = y
    s, y = flow(y, [("1. Go to the source", "What does it say, and when does it start?", NAVY), ("2. Assess the impact", "What does it do to the scope, the dates, the money?", NAVY), ("3. Put them in order", "How much does each one matter?", NAVY)], w=520, size=22)
    g += s + arrow(290, y + 4, 290, y + 34)
    top = y + 40
    s, yb = grid(top + 66, [("Agile team", "On the backlog. The product owner reprioritizes.", GRND), ("Locked baseline", "Change request, to whoever approves it.", GOLD)], 2, x=46, w=488, size=22)
    g += rect(30, top, 520, yb - top + 16, TINT[NAVY], NAVY, 2.5) + T(50, top + 32, "4. Bring the big ones in", 23, fill=NAVY) + small(50, top + 58, "It can be both", size=21) + s
    y = yb + 16
    g += poly_arrow([(554, y - 40), (588, y - 40), (588, y0 + 40), (556, y0 + 40)], TEAL, 5, 18)
    g += f'<g transform="translate(612 {(y + y0) / 2:.0f}) rotate(-90)">' + T(0, 0, "Keep looking", 21, "middle", TEAL) + '</g>'
    y += 38
    g += T(30, y, "Two ways to go wrong", 23, fill=RUST)
    s, y = grid(y + 14, [(None, "Ignore it because it's outside", RUST), (None, "Rip up the plan because of a headline", RUST)], 2, size=22)
    return done(g + s, y)


@dia("c1-conflict", 1, 8, 2, "Diagram: Your cousin's firm puts in a bid",
     "Three steps. One, spot it: if it could look like a conflict from the outside, treat it as one. Two, tell the right people, all of it, before anybody has to ask. Three, stay out of any decision it could bend, even if you're sure you can be fair, "
     "until they've agreed a plan for it. A note says gifts work the same way: find out the company's rule, follow it, and don't let it be a secret.",
     "Conflict of interest: appearance counts, disclose fully and proactively, stay out of affected decisions until an agreed plan; gifts follow company policy openly.", "ch01 S8[2] and terms")
def c1_conflict():
    g, y = title("Your cousin's firm puts in a bid")
    s, y = flow(y, [("1. Spot it", "If it could look like a conflict from the outside, treat it as one.", NAVY), ("2. Tell the right people", "All of it, before anybody has to ask.", GRND),
                    ("3. Stay out", "Leave any decision it could bend until they've agreed a plan for it, even if you're sure you can be fair.", RUST)], size=22)
    g += s
    s, y = note(y + 18, "Gifts are the same. Find out your company's rule, follow it, and don't let it be a secret.")
    return done(g + s, y)


# ================================================================ writer
# ================================================================ Chapter 2
@dia("c2-round", 2, 0, 2, "Diagram: Look all the way round",
     "You're in the middle, with an arrow each way. Up: the sponsor, and whoever they answer to. Down: the team and the suppliers. Sideways: other projects that want the same crane. Outward: neighbors, regulators, families, the press and "
     "the people who'll use it. That's the one that gets missed. A note says to put each of them in the stakeholder register, with what they need, what they expect, how much they can help or hurt, and how they feel today.",
     "Identify stakeholders in all directions; the stakeholder register holds needs, expectations, influence and attitude.", "ch02 S0[2], S0[3]")
def c2_round():
    g, y = title("Look all the way round")
    c = y + 252
    s, h = block(130, y, 276, "Up", "Your sponsor, and whoever they answer to", NAVY)
    g += s + arrow(320, c - 58, 320, y + h + 6, NAVY)
    s, h = block(30, c - 62, 190, "Sideways", "Other projects after the same crane", TEAL, h=140)
    g += s + arrow(280, c, 226, c, TEAL)
    s, h = block(420, c - 160, 190, "Outward, often missed", ["Neighbors", "Regulators", "Families", "The press", "The users"], RUST)
    g += s + arrow(360, c, 414, c, RUST)
    g += person(320, c + 26, INK, 1.2) + T(320, c + 56, "You", 23, "middle")
    s, h = block(130, c + 130, 276, "Down", "The team and the suppliers", GRND)
    g += s + arrow(320, c + 70, 320, c + 124, GRND)
    y = c + 130 + h + 16
    s, y = block(30, y, 580, "Stakeholder register", ["What they need and what they expect", "How much they can help or hurt", "How they feel about it today"], GOLD)[0], y + block(30, y, 580, "Stakeholder register", ["What they need and what they expect", "How much they can help or hurt", "How they feel about it today"], GOLD)[1]
    return done(g + s, y)


@dia("c2-salience", 2, 1, 4, "Diagram: Power, urgency, a fair claim",
     "A table with four kinds of stakeholder and three questions. Can they make you do something? That's power. Can't it wait? That's urgency. Have they got a fair claim? That's legitimacy. Definitive: all three, so they come first. "
     "Dominant: power and a fair claim, no hurry. Dependent: a fair claim that can't wait, and no power, so they need somebody to speak up for them. Dangerous: power and hurry, without a fair claim.",
     "Salience model classes: definitive P+U+L, dominant P+L, dependent U+L, dangerous P+U.", "ch02 S1[4] and terms")
def c2_salience():
    g, y = title("Power, urgency, a fair claim")
    xs = [300, 420, 540]
    g += rect(30, y, 580, 92, NAVY, NAVY, 0, 10)
    for x, a, b in zip(xs, ["Power", "Urgency", "Legitimacy"], [["Can they", "make you?"], ["Can't", "it wait?"], ["A fair", "claim?"]]):
        g += T(x, y + 30, a, 22, "middle", "#ffffff") + T(x, y + 56, b, 21, "middle", "#ffffff", 400, 25)
    y += 98
    for a, b, v, c in [("Definitive", "They come first", (1, 1, 1), RUST), ("Dominant", "No hurry", (1, 0, 1), NAVY), ("Dependent", "Speak up for them", (0, 1, 1), GRND), ("Dangerous", "No fair claim", (1, 1, 0), GOLD)]:
        g += rect(30, y, 580, 84) + f'<rect x="30" y="{y}" width="11" height="84" rx="5" fill="{c}"/>' + T(54, y + 36, a, 24, fill=c) + small(54, y + 65, b)
        for x, k in zip(xs, v):
            g += tick(x, y + 42) if k else line(x - 9, y + 42, x + 9, y + 42, "#b9b4a6", 4)
        y += 92
    s, y = note(y + 6, "It's a photograph. At every review, ask who's moved.", 23)
    return done(g + s, y)


@dia("c2-engage", 2, 2, 1, "Diagram: Where they are, and where you need them",
     "A grid with five columns: unaware, resistant, neutral, supportive, leading. A filled dot is where somebody is now and a ring is where you need them. A new neighbor goes from unaware to neutral, so tell them. A shopkeeper goes from resistant to supportive, "
     "so ask what's wrong and listen. The safety inspector's dot and ring are both on neutral, and that's right. The sponsor's are both on supportive. The gap's your job.",
     "Engagement assessment matrix: current against desired for five levels; the gap drives the engagement plan.", "ch02 S2[0], S2[1], S2[2]")
def c2_engage():
    g, y = title("Where they are, and where you need them")
    xs = [232, 312, 392, 472, 552]
    for x, a in zip(xs, ["Unaware", "Resistant", "Neutral", "Supportive", "Leading"]):
        g += f'<g transform="translate({x + 8} {y + 110}) rotate(-50)">' + T(0, 0, a, 21, fill=NAVY) + '</g>'
    y += 124
    for a, b, n, w, c in [("New neighbor", "Tell them", 0, 2, TEAL), ("Shopkeeper", "Ask, and listen", 1, 3, RUST), ("Inspector", "Right as it is", 2, 2, GRND), ("Sponsor", "Right as it is", 3, 3, GRND)]:
        g += rect(30, y, 580, 78) + T(46, y + 34, a, 22, fill=c) + small(46, y + 62, b)
        for x in xs:
            g += line(x, y + 12, x, y + 66, "#e3ded0", 2)
        if n != w:
            g += arrow(xs[n] + 14, y + 39, xs[w] - 16, y + 39, c, 5, 17)
        g += dot(xs[w], y + 39, 17, "#ffffff" if n != w else "none", c, 4) + dot(xs[n], y + 39, 9, c)
        y += 86
    g += dot(46, y + 24, 9, INK) + small(64, y + 32, "Now", fill=INK) + dot(158, y + 24, 14, "none", INK) + small(182, y + 32, "Where you need them", fill=INK)
    s, y = note(y + 50, "The gap's your job. Don't try to get everybody to leading.", 23)
    return done(g + s, y)


@dia("c2-joan", 2, 3, 3, "Diagram: Would Joan find it?",
     "A card for a persona called Joan. She's 71, she's got one good eye and an old phone, and she'll only ring you if it's bad. She stands for a real group of users, and she's built from talking to them. Beside her is a loop with three steps. "
     "One, hold it up to a real person. Two, watch what they do next. Three, change your words. Then round again. A note says not to ask if it's clear, because everybody says yes to that.",
     "Persona stands for a user group and is built from real users; test with real people and iterate.", "ch02 S3[2], S3[3]")
def c2_joan():
    g, y = title("Would Joan find it?")
    g += rect(30, y, 250, 330, "#ffffff", RUST, 3, 14) + f'<rect x="30" y="{y}" width="250" height="118" rx="14" fill="{TINT[RUST]}"/>' + person(155, y + 112, RUST, 1.7)
    g += T(155, y + 150, "Joan, 71", 25, "middle", RUST) + small(50, y + 184, ["One good eye", "An old phone", "Only rings if it's bad"], fill=INK, size=22, lh=31)
    g += T(155, y + 290, ["Built from talking", "to real users"], 21, "middle", GRND, lh=26)
    s, yy = flow(y, [("1. Hold it up", "To a real person", TEAL), ("2. Watch their hands", "What do they do next?", TEAL), ("3. Change your words", "They did the wrong thing? It's your words.", GRND)], 306, 262, 26, size=21)
    g += s + poly_arrow([(570, yy - 40), (596, yy - 40), (596, y + 36), (572, y + 36)], GRND, 5, 17)
    y = max(y + 330, yy) + 16
    s, y = note(y, "Don't ask if it's clear. Everybody says yes to that.", 23)
    return done(g + s, y)


@dia("c2-reasons", 2, 4, 5, "Diagram: Get them off their answers",
     "Two people start from two answers for a cafe: open plan, or walls. An arrow from each, marked why, goes to the same reason underneath: the noise from the coffee machine. From there it goes down in steps. Agree what matters most. "
     "Write acceptance criteria, things you can check yes or no, before the work starts. If they still can't agree, run a small test with an end to it, and say first how long it's got and what you'll look for. Then stop, look and choose.",
     "Move from positions to interests; acceptance criteria agreed first and checkable; timeboxed test settles it.", "ch02 S4[3], S4[4], S4[5]")
def c2_reasons():
    g, y = title("Get them off their answers")
    g += person(120, y + 76, NAVY, 1.3) + person(520, y + 76, RUST, 1.3) + chip(180, y + 14, 130, 50, NAVY, "Open plan") + chip(330, y + 14, 130, 50, RUST, "Walls")
    y += 92
    g += arrow(170, y, 236, y + 52, NAVY) + arrow(470, y, 404, y + 52, RUST) + T(150, y + 42, "Why?", 23, "middle", NAVY) + T(492, y + 42, "Why?", 23, "middle", RUST)
    s, y = note(y + 60, "The same worry: noise from the coffee machine", 23, 100, 440, "#f6ead0", INK)
    g += s + arrow(320, y + 4, 320, y + 34)
    s, y = flow(y + 38, [("1. What matters most?", "Agree it, and hold it up against what the project's for.", TEAL), ("2. Acceptance criteria", "Things you can check, yes or no. Agreed before the work starts.", TEAL), ("3. Still stuck? A timeboxed test", "Say first how long it's got and what you'll look for. Then stop, look and choose.", GRND)], gap=34, size=22)
    return done(g + s, y)


@dia("c2-loop", 2, 5, 2, "Diagram: Say it back",
     "Two people with a channel between them. The sender has an idea, puts it into words, which is encoding, and sends it. In the middle is noise: an engine, a bad line, fear, or a word that means something else. The receiver turns the words back into an idea, which is decoding. "
     "An arrow comes back along the bottom: say it back. That's the feedback loop. Got it only means they heard a noise. The sender's job is to make it clear and check it's landed. The receiver's job is to say it's arrived, and say it back.",
     "Communication model: encode, channel, noise, decode, feedback; duties of sender and receiver.", "ch02 S5[1], S5[2]")
def c2_loop():
    g, y = title("Say it back")
    g += person(100, y + 96, NAVY, 1.7) + person(540, y + 96, TEAL, 1.7)
    g += arrow(156, y + 60, 482, y + 60, INK, 6, 20)
    g += f'<path d="M236 {y + 60}l14 -22l16 44l16 -46l16 48l16 -46l16 44l16 -46l16 40l14 -16" fill="none" stroke="{RUST}" stroke-width="6" stroke-linejoin="round"/>'
    g += T(320, y + 14, "Noise", 24, "middle", RUST)
    g += T(100, y + 126, "Encode", 23, "middle", NAVY) + T(540, y + 126, "Decode", 23, "middle", TEAL)
    g += small(100, y + 152, ["Idea into", "words"], "middle", lh=26) + small(540, y + 152, ["Words into", "an idea"], "middle", lh=26)
    g += small(320, y + 122, ["An engine, a bad line,", "fear, or a word that", "means something else"], "middle", lh=27)
    y += 196
    g += poly_arrow([(540, y), (540, y + 44), (100, y + 44), (100, y + 2)], GRND, 6, 20) + rect(196, y + 20, 248, 48, GRND, GRND, 0, 10) + T(320, y + 52, "Say it back", 24, "middle", "#ffffff")
    s, y = grid(y + 88, [("The sender", "Make it clear, and check it's landed", NAVY), ("The receiver", "Say it's arrived, and say it back", TEAL)], 2, size=22)
    s2, y = note(y + 14, "Got it only means they heard a noise.", 23)
    return done(g + s + s2, y)


@dia("c2-push", 2, 5, 3, "Diagram: Live, sent, or left out for them",
     "Three ways to get news to people. Interactive: arrows go both ways between two people. It's live, a call or a meeting. Use it when it's urgent or touchy, or you need an answer. Push: one arrow out from you, an email, a letter or a text. You know it went and that's all you know. "
     "Pull: they come to a board and fetch it, a shared drive or a web page. It's good for lots of people and lots of detail, and no good for get out now.",
     "Interactive, push and pull communication and when to use each.", "ch02 S5[3] and terms")
def c2_push():
    g, y = title("Live, sent, or left out for them")
    for i, (a, b, c, d) in enumerate([("Interactive", "A call or a meeting. Live, both ways.", "Urgent, touchy, or you need an answer", RUST), ("Push", "An email, a letter or a text.", "You know it went. That's all you know.", NAVY), ("Pull", "A shared drive, a web page or a board.", "Lots of people and detail. Not for get out now.", GRND)]):
        g += rect(30, y, 580, 166) + f'<rect x="30" y="{y}" width="190" height="166" rx="12" fill="{TINT[d]}"/>'
        g += person(72, y + 112, d, 1.1)
        if i == 0:
            g += person(178, y + 112, d, 1.1) + arrow(104, y + 66, 146, y + 66, d, 5) + arrow(146, y + 92, 104, y + 92, d, 5)
        elif i == 1:
            g += person(178, y + 112, d, 1.1) + arrow(104, y + 80, 146, y + 80, d, 6, 18)
        else:
            g += rect(140, y + 50, 62, 58, "#ffffff", d, 4, 5) + line(152, y + 68, 190, y + 68, d) + line(152, y + 84, 180, y + 84, d) + arrow(102, y + 80, 136, y + 80, d, 5) + line(171, y + 108, 171, y + 128, d, 5)
        g += T(240, y + 36, a, 25, fill=d) + small(240, y + 66, wrapw(b, 350, 21), fill=INK, lh=27) + T(240, y + 66 + 27 * len(wrapw(b, 350, 21)) + 6, wrapw(c, 350, 21, True), 21, fill=INK2, lh=26)
        y += 178
    return done(g, y - 12)


@dia("c2-channels", 2, 5, 5, "Diagram: Why it gets loud so fast",
     "Three rings of people, with a line between every pair. Four people have 6 lines. Six people have 15. Nine people have 36. The sum is n times n minus 1, divided by 2. Worked for nine: 9 times 8 is 72, and half of that is 36. If you're asked how many were added going from six to nine, "
     "work out both and take one from the other: 36 take away 15 is 21.",
     "Communication channels n(n-1)/2: 4 gives 6, 6 gives 15, 9 gives 36; added channels 21.", "ch02 S5[5] and exam note; computed")
def c2_channels():
    g, y = title("Why it gets loud so fast")
    import math as m
    for cx, n, c in [(118, 4, TEAL), (320, 6, NAVY), (522, 9, RUST)]:
        p = [(cx + 74 * m.sin(2 * m.pi * k / n), y + 92 - 74 * m.cos(2 * m.pi * k / n)) for k in range(n)]
        k = 0
        for a in range(n):
            for b in range(a + 1, n):
                g += f'<path d="M{p[a][0]:.0f} {p[a][1]:.0f}L{p[b][0]:.0f} {p[b][1]:.0f}" stroke="{c}" stroke-width="2" opacity=".6"/>'
                k += 1
        assert k == n * (n - 1) // 2
        g += "".join(dot(round(a), round(b), 11, c) for a, b in p)
        g += T(cx, y + 206, f"{n} people", 23, "middle", INK) + T(cx, y + 240, f"{k} channels", 24, "middle", c)
    y += 262
    s, y = note(y, ["n x (n - 1) / 2", "9 x 8 = 72, and half of that is 36"], 24, fill=NAVY, color="#ffffff")
    s2, y = note(y + 14, "How many were added, from 6 people to 9? 36 take away 15 is 21.", 23)
    return done(g + s + s2, y)


@dia("c2-standup", 2, 6, 2, "Diagram: Fifteen minutes, standing up",
     "A ring of five people round one board. It's fifteen minutes or less, at the same time and place every day, for the people doing the work. Three questions get you started. What have we got done towards the goal? What's next? What's stuck? Then two signs next to it. "
     "Somebody's stuck: you and me, straight after. A boss with a notebook: point them at the board and the review.",
     "Daily standup: 15 minutes or less, same time and place, team owned; impediments solved after; managers read the board.", "ch02 S6[1], S6[2] and exam note")
def c2_standup():
    g, y = title("Fifteen minutes, standing up")
    g += f'<rect x="30" y="{y}" width="580" height="206" rx="14" fill="{SEA2}"/>'
    g += rect(232, y + 20, 176, 104, "#ffffff", NAVY, 4, 6)
    for i in range(3):
        g += line(250 + i * 50, y + 38, 284 + i * 50, y + 38, NAVY, 4)
        for j in range(3 - i):
            g += f'<rect x="{250 + i * 50}" y="{y + 50 + j * 22}" width="34" height="16" rx="3" fill="{[GOLD, TEAL, GRND][i]}"/>'
    for x, yy, c in [(90, 150, TEAL), (178, 186, RUST), (320, 194, NAVY), (462, 186, GRND), (550, 150, GOLD)]:
        g += person(x, y + yy, c, 1.15)
    y += 220
    s, y = grid(y, [("Done", "What have we got done towards the goal?", GRND), ("Next", "What's next?", TEAL), ("Stuck", "What's stuck?", RUST)], 3, size=21, stripe=False)
    s2, y = grid(y + 14, [("Somebody's stuck", "You and me, straight after. Don't fix it with everybody watching.", RUST), ("A boss with a notebook", "Point them at the board and the review. This one's the team's.", NAVY)], 2)
    return done(g + s + s2, y)


@dia("c2-badnews", 2, 9, 4, "Diagram: Bad news has an order",
     "Four steps, one after another. One, anybody who can stop it getting worse. Two, the people it's happening to. Three, your sponsor and whoever governs the job, before they hear it from somebody else. Four, everybody else. The example is a bakery with glass in its loaves: the shops that can take them off the shelf come before the chairman, "
     "and before the newspaper. Below is what to say: what's happened, what you know, what you don't know, and when they'll hear from you again. No guessing.",
     "Order for bad news: harm limiters, affected people, sponsor and governance, then the public; content of the message.", "ch02 S9[3], S9[4] and exam note")
def c2_badnews():
    g, y = title("Bad news has an order")
    for i, (a, b, c) in enumerate([("1. Who can stop it getting worse?", "The shops, so the loaves come off the shelf", RUST), ("2. Who's it happening to?", "The people who bought them", GOLD), ("3. Your sponsor and governance", "Before somebody else tells them", NAVY), ("4. Everybody else", "The newspaper", TEAL)]):
        s, h = block(30 + i * 34, y, 580 - i * 34, a, b, c, size=22)
        g += s
        if i < 3:
            g += poly_arrow([(44 + i * 34, y + h + 2), (44 + i * 34, y + h + 44), (60 + i * 34, y + h + 44)], INK2, 4, 13)
        y += h + 14
    y += 4
    g += rect(30, y, 580, 172, PANEL, PANEL, 0) + T(50, y + 38, "What to say", 24)
    for k, (a, b) in enumerate([("What's happened", GRND), ("What you know", GRND), ("What you don't know", GRND), ("When they'll hear next", GRND)]):
        g += tick(64 + (k % 2) * 270, y + 70 + (k // 2) * 38, b) + small(86 + (k % 2) * 270, y + 78 + (k // 2) * 38, a, fill=INK, size=22)
    g += cross(64, y + 144) + small(86, y + 152, "Guesses", fill=INK, size=22)
    return done(g, y + 172)


# ================================================================ Chapter 3
@dia("c3-output", 3, 0, 2, "Diagram: The pump isn't the point",
     "Three boxes in a chain. Output, the thing you make: a new pump. Outcome, what changes because of it: a dry engine room. Benefit, what somebody gains from the change: a ship you can sell. A note says people pay for benefits and then spend a year arguing about pumps.",
     "Output, outcome, benefit defined with examples.", "ch03 S0[2] and terms")
def c3_output():
    g, y = title("The pump isn't the point")
    for i, (a, b, c, d) in enumerate([("Output", "The thing you make", "A new pump", TEAL), ("Outcome", "What changes because of it", "A dry engine room", NAVY), ("Benefit", "What somebody gains", "A ship you can sell", GRND)]):
        w = 420 + i * 80
        g += rect(30, y, w, 96, TINT[d], d, 3) + T(50, y + 38, a, 25, fill=d) + small(50, y + 72, b) + T(w + 14, y + 38 if i < 2 else y + 38, "", 21)
        g += T(w + 10, y + 56, wrapw(c, 180, 23, True), 23, "end", INK, lh=27)
        y += 96
        if i < 2:
            g += arrow(120, y + 4, 120, y + 40, INK2, 5, 17)
            y += 44
    s, y = note(y + 16, "People pay for benefits, then spend a year arguing about pumps.", 23)
    return done(g + s, y)


@dia("c3-npv", 3, 1, 3, "Diagram: What's later money worth today?",
     "A line with three points: today, end of year one, end of year two. Today you pay out $150,000. At the end of year one $110,000 comes in, and an arrow brings it back to today, divided by 1.1, as $100,000. At the end of year two $121,000 comes in, and it comes back divided by 1.1 twice, also as $100,000. "
     "Add them up and take off the cost: 100 plus 100 less 150 is 50, so the net present value is $50,000. Above zero, it's worth doing. The benefit cost ratio is 200 over 150, which is 1.33. Over one is good. The rate here is 10 percent.",
     "PV at 10%: 110/1.1=100; 121/1.21=100; NPV 50; BCR 1.33.", "ch03 S1[0] to S1[3]; recomputed")
def c3_npv():
    assert round(110 / 1.1, 6) == 100 and round(121 / 1.1 / 1.1, 6) == 100 and round(200 / 150, 2) == 1.33
    g, y = title("What's later money worth today?")
    b = y + 214
    X = [96, 326, 546]
    g += line(50, b, 600, b, INK, 5)
    for x, a in zip(X, ["Today", "End of year 1", "End of year 2"]):
        g += line(x, b - 9, x, b + 9, INK, 5) + T(x, b + 38, a, 21, "middle")
    g += rect(X[1] - 32, b - 100, 64, 96, TEAL, TEAL, 0, 5) + T(X[1], b - 110, "$110,000", 23, "middle", TEAL)
    g += rect(X[2] - 32, b - 110, 64, 106, NAVY, NAVY, 0, 5) + T(X[2], b - 120, "$121,000", 23, "middle", NAVY)
    g += poly_arrow([(X[1] - 40, b - 56), (X[0] + 48, b - 56)], TEAL, 5, 17) + T(214, b - 68, "/ 1.1", 22, "middle", TEAL)
    g += poly_arrow([(X[2], b - 150), (X[2], b - 178), (X[0], b - 178), (X[0], b - 118)], NAVY, 5, 17) + T(320, b - 188, "/ 1.1, then / 1.1 again", 22, "middle", NAVY)
    g += rect(X[0] - 34, b - 58, 68, 50, TEAL, TEAL, 0, 5) + rect(X[0] - 34, b - 112, 68, 50, NAVY, NAVY, 0, 5) + T(X[0], b - 26, "$100k", 21, "middle", "#ffffff") + T(X[0], b - 80, "$100k", 21, "middle", "#ffffff")
    y = b + 60
    s, y = note(y, ["$100,000 + $100,000 - $150,000", "Net present value: $50,000"], 25, fill=NAVY, color="#ffffff")
    s2, y = grid(y + 14, [("NPV: above zero is good", "Can only do one job? The biggest NPV wins, even if it's longer.", GRND), ("BCR: over 1 is good", "$200,000 / $150,000 is 1.33. A tiny job can have a lovely ratio.", TEAL)], 2)
    return done(g + s + s2, y)


@dia("c3-payback", 3, 1, 5, "Diagram: When have you got it back?",
     "A line on a chart. It starts at $150,000 below zero, today. At the end of year one it's $40,000 below. At the end of year two it's $81,000 above. It crosses zero a third of the way through year two, so payback is about 1.3 years. The $81,000 gain over the $150,000 cost is a return on investment of 54 percent. "
     "Below: higher is better for NPV, IRR, BCR and ROI. Lower is better for payback, and it doesn't care what happens afterwards.",
     "Cumulative cash flow -150, -40, +81; payback 1.33; ROI 54%; direction of goodness per measure.", "ch03 S1[5], exam note; recomputed")
def c3_payback():
    cum = [-150, -40, 81]
    pb = 1 + 40 / 121
    assert cum[1] == -150 + 110 and cum[2] == cum[1] + 121 and round(81 / 150 * 100) == 54 and round(pb, 1) == 1.3
    g, y = title("When have you got it back?")
    Y = lambda v: y + 118 - v * .92
    X = lambda t: 120 + t * 210
    g += line(100, Y(0), 590, Y(0), INK, 4) + T(92, Y(0) + 8, "$0", 21, "end")
    g += f'<path d="M{X(0)} {Y(-150):.0f}L{X(1)} {Y(-40):.0f}L{X(2)} {Y(81):.0f}" fill="none" stroke="{TEAL}" stroke-width="7" stroke-linejoin="round"/>'
    for t, v, a, dx, dy in [(0, -150, "-$150,000", 18, 10), (1, -40, "-$40,000", 14, 32), (2, 81, "+$81,000", -14, -14)]:
        g += dot(X(t), round(Y(v)), 10, TEAL) + T(X(t) + dx, Y(v) + dy, a, 22, "start" if dx > 0 else "end", TEAL)
    g += dot(round(X(pb)), round(Y(0)), 13, "#ffffff", RUST, 5) + T(X(pb) + 20, Y(0) + 34, "Back at 1.3 years", 23, "start", RUST)
    for t, a in enumerate(["Today", "Year 1", "Year 2"]):
        g += small(X(t), Y(-150) + 46, a, "middle", INK)
    y = round(Y(-150) + 66)
    s, y = note(y, "ROI: $81,000 gain on $150,000 is 54 percent", 23, fill=NAVY, color="#ffffff")
    g += s
    s, y = grid(y + 14, [("Higher is better", "NPV, IRR, BCR and ROI", GRND), ("Lower is better", "Payback. But it doesn't care what comes after.", RUST)], 2, size=22)
    return done(g + s, y)


@dia("c3-scope", 3, 2, 5, "Diagram: What's in, what's out",
     "A fence round a small yard. Inside is what you've agreed to make, and what has to be true for it to be accepted. Outside, on a sign, is what you're not doing and why. Those are exclusions, and they're what people leave off. Two arrows try to make the yard bigger. Scope creep: people keep asking and nobody says that's a change. "
     "Gold plating: the team adds something nice that nobody asked for.",
     "Scope statement: deliverables, acceptance criteria, exclusions; creep against gold plating.", "ch03 S2[2], S2[5]")
def c3_scope():
    g, y = title("What's in, what's out")
    g += rect(30, y, 580, 250, SEA2, SEA2, 0, 14) + rect(50, y + 34, 300, 196, "#ffffff", "none", 0, 4)
    for i in range(11):
        for yy in (y + 24, y + 212):
            g += f'<path d="M{50 + i * 28.6:.0f} {yy + 34}v-24l6 -8l6 8v24z" fill="{TEAL}"/>'
    for k in range(6):
        for x in (48, 340):
            g += f'<path d="M{x} {y + 62 + k * 26}v16h12v-16z" fill="{TEAL}"/>'
    g += T(74, y + 94, "In", 27, fill=TEAL) + small(74, y + 126, ["What you're making", "How you'll know", "it's accepted"], fill=INK, size=22, lh=29)
    g += rect(384, y + 44, 206, 134, "#ffffff", RUST, 4, 8) + line(487, y + 178, 487, y + 230, RUST, 8) + T(402, y + 80, "Out: exclusions", 23, fill=RUST) + small(402, y + 110, ["We aren't doing", "this, and why"], fill=INK, lh=27)
    y += 264
    s, y = grid(y, [("Scope creep", "People keep asking, and nobody says that's a change. It can come from anybody.", RUST), ("Gold plating", "Something nice they never asked for. It comes from the team.", GOLD)], 2, size=22)
    s2, y = note(y + 14, "Tell the person who wanted it to their face, before they read it.", 23)
    return done(g + s + s2, y)


@dia("c3-trace", 3, 2, 4, "Diagram: Follow each line across",
     "A table with three columns: requirement, work, check. Holds two people and a stretcher: cut the steel, then a load test. Works in the dark: fit the lamps, then nothing, so it needs a test and an owner. Opens from the inside: no work beside it, so somebody's forgotten it. Paint a stripe: work with no requirement, so nobody asked for it. "
     "This is a requirements traceability matrix.",
     "Traceability: requirement to work to verification; gaps show missing work, missing test, unrequested work.", "ch03 S2[4], S2[1], exam note")
def c3_trace():
    g, y = title("Follow each line across")
    cols = [196, 184, 184]
    xs = [30, 234, 426]
    for x, w, a in zip(xs, cols, ["Requirement", "Work", "Check"]):
        g += chip(x, y, w, 44, NAVY, a, size=23)
    y += 54
    rows = [("Holds two people and a stretcher", "Cut the steel", "Load test", None), ("Works in the dark", "Fit the lamps", None, "It needs a test, with an owner"), ("Opens from the inside", None, None, "You've forgotten something"), (None, "Paint a stripe", None, "Nobody asked for it")]
    for a, b, c, n in rows:
        h = 92
        for x, w, v in zip(xs, cols, (a, b, c)):
            if v:
                ls = wrapw(v, w - 20, 21, True)
                g += rect(x, y, w, h, "#ffffff", TEAL, 3, 8) + T(x + w / 2, y + h / 2 + 8 - (len(ls) - 1) * 13, ls, 21, "middle", INK, lh=26)
            else:
                g += rect(x, y, w, h, "none", RUST, 3, 8, "8 7") + T(x + w / 2, y + h / 2 + 10, "?", 30, "middle", RUST)
        for x, w, u, v in ((xs[0], cols[0], a, b), (xs[1], cols[1], b, c)):
            if u and v:
                g += line(x + w, y + h / 2, x + w + 8, y + h / 2, TEAL, 5)
        y += h + 6
        if n:
            g += T(610, y + 18, n, 21, "end", RUST)
            y += 28
        y += 6
    s, y = note(y + 4, "Requirements traceability matrix", 24)
    return done(g + s, y)


@dia("c3-wbs", 3, 3, 2, "Diagram: One small job, all of it",
     "A tree for one small job, a ramp for a shop door. The top box is the ramp. Under it are three parts, split by what's handed over: the ramp itself, the permission, and handing over. Under those are the work packages: base, slope and handrail; drawing and permit; staff shown how it folds, and rubbish taken away. "
     "The 100 percent rule: the pieces add up to all of it, and nothing that isn't in it. The forgotten ones are at the edges. Then three tests for small enough: can one person say it's mine, can it be finished in one go, and could somebody else tell it was done?",
     "WBS is deliverable oriented; work packages at the bottom; 100 percent rule; small enough test.", "ch03 S3[1], S3[2], S3[5]")
def c3_wbs():
    g, y = title("One small job, all of it")
    g += chip(200, y, 240, 52, NAVY, "Ramp for a shop", size=22)
    cx = [122, 320, 518]
    g += line(320, y + 52, 320, y + 74, INK2, 4) + line(cx[0], y + 74, cx[2], y + 74, INK2, 4)
    t = [("The ramp", ["Base", "Slope", "Handrail"], TEAL), ("Permission", ["Drawing", "Permit"], TEAL), ("Handing over", ["Staff shown how it folds", "Rubbish taken away"], RUST)]
    for x, (a, k, c) in zip(cx, t):
        g += line(x, y + 74, x, y + 92, INK2, 4) + chip(x - 92, y + 92, 184, 48, c, a, size=22)
        yy = y + 152
        for b in k:
            ls = wrapw(b, 150, 21)
            h = 24 + 26 * len(ls)
            g += line(x - 80, yy - 12, x - 80, yy + h / 2, c, 3) + line(x - 80, yy + h / 2, x - 66, yy + h / 2, c, 3) + rect(x - 66, yy, 158, h, "#ffffff", c, 3, 8) + T(x + 13, yy + 32, ls, 21, "middle", INK, 400, 26)
            yy += h + 10
    y += 338
    s, y = note(y, "The 100 percent rule: all of the work, and nothing that isn't in it. The forgotten bits are at the edges.", 23, fill="#f6ead0")
    s2, y = grid(y + 14, [("Mine?", "Can one person say so?", GRND), ("One go?", "One shift, or one dive", GRND), ("Done?", "Could somebody else tell?", GRND)], 3, size=21, stripe=False)
    return done(g + s + s2, y)


@dia("c3-moscow", 3, 4, 3, "Diagram: Must, should, could, won't",
     "Four boxes, one under another, with a band on the left that gets thinner as they matter less: must have, should have, could have, and won't have this time. Must: without it you might as well not have bothered. Should: it hurts to leave it out, but the job still works. Could: nice, if there's room. Won't have this time: a proper answer, and people take it better than silence. "
     "The test for a must is, would we stop the whole job over this one?",
     "MoSCoW categories and the test for a must.", "ch03 S4[3] and terms")
def c3_moscow():
    g, y = title("Must, should, could, won't")
    for a, b, c, n in [("Must have", "Without it you might as well not have bothered", RUST, 3), ("Should have", "It hurts to leave it out, but the job still works", GOLD, 2), ("Could have", "Nice, if there's room", TEAL, 1), ("Won't have this time", "A proper answer. People take it better than silence.", INK2, 0)]:
        g += rect(30, y, 580, 88, "#ffffff", c, 3) + f'<rect x="30" y="{y}" width="{n * 16}" height="88" rx="6" fill="{c}"/>'
        g += T(96, y + 36, a, 25, fill=c) + small(96, y + 67, b, size=21)
        y += 98
    s, y = note(y + 2, "Is it really a must? Would we stop the whole job over this one?", 23)
    return done(g + s, y)


@dia("c3-wsjf", 3, 4, 4, "Diagram: The little one first",
     "Two jobs side by side. The first scores 24 for cost of delay and it's a size 3, so 24 divided by 3 is 8. The second scores 30 and it's a size 10, so 30 divided by 10 is 3. The highest number goes first, so you do the little one, even though the big one's worth more. Cost of delay is how much it's worth, how fast it goes off, and what risk it gets rid of, added up.",
     "WSJF = cost of delay / job size; 24/3=8, 30/10=3; highest first.", "ch03 S4[4] and terms; recomputed")
def c3_wsjf():
    g, y = title("The little one first")
    for x, d, z, c, o in [(30, 24, 3, GRND, "First"), (330, 30, 10, NAVY, "Second")]:
        r = d // z
        assert r * z == d
        g += rect(x, y, 280, 310, "#ffffff", c, 3, 14) + tag(x + 140, y + 14, o, c, 22)
        g += rect(x + 24, y + 126 - d * 1.6, 100, d * 1.6 + 24, RUST, RUST, 0, 4) + T(x + 74, y + 134, str(d), 25, "middle", "#ffffff") + small(x + 74, y + 178, ["Cost of", "delay"], "middle", lh=25)
        g += rect(x + 202 - z * 5, y + 150 - z * 10, z * 10, z * 10, c, c, 0, 4) + T(x + 202, y + 190, f"Size {z}", 22, "middle", c)
        g += T(x + 140, y + 270, f"{d} / {z} = {r}", 32, "middle", c)
    y += 326
    s, y = block(30, y, 580, "Cost of delay is three things added up", ["How much it's worth", "How fast it goes off", "What risk it gets rid of"], RUST)[0], y + block(30, y, 580, "Cost of delay is three things added up", ["a", "b", "c"], RUST)[1]
    s2, y = note(y + 14, "Weighted shortest job first: the highest number goes first.", 23)
    return done(g + s + s2, y)


@dia("c3-sink", 3, 5, 1, "Diagram: A sink and one ring",
     "Two rows over the same two years. Top row, all at once: a camping stove the whole way along, and one finished kitchen at the very end. Bottom row, in pieces: a sink and one ring by the first weekend, then an oven, then cupboards, then the rest. Each piece works by itself. The shaded area shows the use you've had out of it, and it starts straight away in the bottom row. "
     "A note says if the money stops, you've got something and not half of everything.",
     "Incremental delivery: usable pieces early against one delivery at the end.", "ch03 S5[0], S5[1]")
def c3_sink():
    g, y = title("A sink and one ring")
    def pot(x, yy, c):
        return f'<path d="M{x - 20} {yy - 24}h40v18a6 6 0 0 1 -6 6h-28a6 6 0 0 1 -6 -6z" fill="{c}"/>' + line(x - 28, yy - 20, x + 28, yy - 20, c, 5)
    g += T(30, y + 16, "All at once", 24, fill=RUST) + rect(30, y + 28, 580, 116, "#ffffff")
    g += line(50, y + 118, 590, y + 118, INK2, 4) + small(300, y + 84, "Two years on a camping stove", "middle", fill=INK, size=22)
    g += rect(536, y + 44, 54, 72, RUST, RUST, 0, 4) + small(520, y + 60, "", "end")
    y += 166
    g += T(30, y + 16, "In pieces that each work", 24, fill=GRND) + rect(30, y + 28, 580, 196, "#ffffff")
    st = [(56, 40, ["Sink and", "one ring"]), (196, 70, ["Oven"]), (336, 98, ["Cupboards"]), (476, 126, ["The rest"])]
    for i, (x, h, a) in enumerate(st):
        g += f'<rect x="{x}" y="{y + 198 - h}" width="{590 - x if i == 3 else 140}" height="{h}" fill="{GRND}" opacity="{.35 + i * .16}"/>'
        g += T(x + 6, y + 190 - h - (26 if len(a) > 1 else 0), a, 21, "start", GRND, lh=25)
    g += line(50, y + 198, 590, y + 198, INK2, 4)
    g += small(50, y + 252, "First weekend", fill=INK) + small(590, y + 252, "Two years", "end", fill=INK)
    s, y = note(y + 272, "If the money stops, you've got something and not half of everything.", 23)
    return done(g + s, y)


@dia("c3-dontknow", 3, 5, 4, "Diagram: What don't you know yet?",
     "Pick by the question you've got. Can it be done at all? A proof of concept. Will they like how it works? A prototype, a rough one they can poke. Will it stand up to a real Tuesday? A pilot, the real thing with a few real people. Are we right about the thing we're most worried about? A minimum viable product, the smallest version that works from end to end. "
     "Is this piece worth releasing for its own sake? A minimum business increment.",
     "Proof of concept, prototype, pilot, MVP (learning), MBI (earning) and the question each answers.", "ch03 S5[2] to S5[4]")
def c3_dontknow():
    g, y = title("What don't you know yet?")
    for q, a, b, c in [("Can it be done at all?", "Proof of concept", "Shows it's possible", TEAL), ("Will they like how it works?", "Prototype", "Rough, to poke at", TEAL), ("Will it stand up to a real Tuesday?", "Pilot", "Real thing, few users", TEAL), ("Are we right about our biggest worry?", "MVP", "Smallest that works", RUST), ("Is this piece worth having by itself?", "MBI", "Worth releasing alone", GRND)]:
        ql = wrapw(q, 220, 22, True)
        g += rect(30, y, 252, 88, TINT[c], TINT[c], 0) + T(46, y + 52 - (len(ql) - 1) * 14, ql, 22, fill=INK, lh=28) + arrow(286, y + 44, 316, y + 44, c, 5, 17)
        g += rect(322, y, 288, 88, "#ffffff", c, 3) + T(338, y + 32, a, 23, fill=c) + small(338, y + 58, wrapw(b, 262, 21), lh=24)
        y += 98
    s, y = grid(y + 2, [("Minimum viable product", "Mainly for learning", RUST), ("Minimum business increment", "Mainly for earning", GRND)], 2, size=22)
    return done(g + s, y)


@dia("c3-weighted", 3, 6, 1, "Diagram: Best at what?",
     "A decision table for getting a piano into a house. Each measure has a weight: safe counts 5, quick counts 3, cheap counts 2. The stairs score 4 for safe, 2 for quick and 5 for cheap. That's 20 plus 6 plus 10, which is 36. The window scores 3, 5 and 2. That's 15 plus 15 plus 4, which is 34. Set the measures and weights before you compare anything. "
     "Then say what would make you drop your choice. That's the trigger.",
     "Weighted scoring model worked: 36 against 34; trigger agreed in advance.", "ch03 S6[1], S6[2]; numbers ours, computed")
def c3_weighted():
    W_ = [5, 3, 2]
    A, B = [4, 2, 5], [3, 5, 2]
    ta, tb = sum(a * w for a, w in zip(A, W_)), sum(a * w for a, w in zip(B, W_))
    assert (ta, tb) == (36, 34)
    g, y = title("Best at what?")
    g += small(30, y + 12, "Getting a piano into a house", fill=INK, size=22)
    y += 28
    g += chip(30, y, 200, 44, NAVY, "Weight first") + chip(240, y, 180, 44, TEAL, "The stairs") + chip(430, y, 180, 44, RUST, "The window")
    y += 52
    for n, w, a, b in zip(["Safe", "Quick", "Cheap"], W_, A, B):
        g += rect(30, y, 200, 58) + T(48, y + 38, n, 23) + T(212, y + 38, f"x {w}", 24, "end", NAVY)
        g += rect(240, y, 180, 58) + T(330, y + 38, f"{a} x {w} = {a * w}", 23, "middle", TEAL) + rect(430, y, 180, 58) + T(520, y + 38, f"{b} x {w} = {b * w}", 23, "middle", RUST)
        y += 66
    g += T(212, y + 38, "Add up", 24, "end") + chip(240, y, 180, 56, TEAL, str(ta), size=30) + chip(430, y, 180, 56, RUST, str(tb), size=30)
    y += 72
    s, y = flow(y, [("It doesn't decide for you", "It stops the loudest person deciding for you.", NAVY), ("Then agree the trigger", "If we're stuck by noon, we go to the window. No second meeting.", GRND)], gap=34, size=22)
    return done(g + s, y)


@dia("c3-sunk", 3, 6, 3, "Diagram: Only look ahead",
     "A road with a line drawn across it, marked today. Behind the line, faded out, is money already spent on a kitchen. It's gone if you carry on and it's gone if you stop, so it isn't allowed in the sum. In front of the line are two ways on. For each one there are only two questions: what will it cost from here, and what will it get us from here?",
     "Sunk cost excluded; compare cost to finish and value from here.", "ch03 S6[3] and exam note")
def c3_sunk():
    g, y = title("Only look ahead")
    g += rect(30, y, 190, 250, "#dcd8cc", "#dcd8cc", 0, 14) + T(125, y + 44, "Spent", 25, "middle", "#6d6a60") + small(125, y + 82, ["Gone if you", "carry on.", "Gone if you", "stop."], "middle", "#6d6a60", 22, lh=30)
    g += T(125, y + 226, "Sunk cost", 23, "middle", "#6d6a60")
    g += line(236, y - 4, 236, y + 254, RUST, 7) + tag(290, y + 108, "Today", RUST, 22)
    for yy, a, c in [(0, "Carry on", TEAL), (134, "Something else", GRND)]:
        g += arrow(300, y + 125 + (-18 if yy == 0 else 34), 344, y + yy + 66, c, 6, 19) + rect(350, y + yy, 260, 116, "#ffffff", c, 3) + T(370, y + yy + 36, a, 24, fill=c) + small(370, y + yy + 66, ["Cost from here?", "Worth from here?"], fill=INK, size=22, lh=29)
    y += 266
    s, y = note(y, "We've paid for half of it. We've wasted a fortune. Neither one's a reason.", 23)
    return done(g + s, y)


@dia("c3-tailor", 3, 7, 4, "Diagram: One job, two ways of working",
     "A hospital's moving its records to a new system. Two pieces of the same job sit side by side. The switch over night: you know how, and a mistake can't be undone, so it's planned to the minute and rehearsed. That's a predictive approach. Teaching 400 nurses: nobody knows what will work, so it goes a ward at a time and the lesson changes after each one. That's an adaptive, or agile, approach. "
     "Together it's hybrid. Picking what fits each piece and saying why is tailoring, and it goes in the project management plan.",
     "Tailoring by piece: predictive cutover, adaptive training, hybrid overall; recorded in the project management plan.", "ch03 S7[3], S7[4], exam note")
def c3_tailor():
    g, y = title("One job, two ways of working")
    g += rect(30, y, 580, 350, TINT[NAVY], NAVY, 3, 16) + T(320, y + 36, "New records system for a hospital", 24, "middle", NAVY)
    for x, a, b, c, d in [(48, "Switch over night", ["We know how to do it.", "Can't undo a mistake."], "Predictive", TEAL), (328, "Teach 400 nurses", ["We don't know yet", "what'll work."], "Adaptive (agile)", RUST)]:
        g += rect(x, y + 54, 264, 278) + T(x + 132, y + 90, a, 24, "middle", d) + small(x + 132, y + 122, b, "middle", INK, lh=27)
        if d == TEAL:
            for k in range(8):
                g += line(x + 34 + k * 28, y + 182, x + 34 + k * 28, y + 212, d, 5)
            g += line(x + 34, y + 197, x + 230, y + 197, d, 4) + small(x + 132, y + 250, "To the minute, rehearsed", "middle")
        else:
            for k in range(4):
                g += f'<circle cx="{x + 48 + k * 56}" cy="{y + 196}" r="19" fill="none" stroke="{d}" stroke-width="5" stroke-dasharray="92 28"/>'
            g += small(x + 132, y + 250, "A ward at a time", "middle")
        g += rect(x + 16, y + 272, 232, 46, d, d, 0, 9) + T(x + 132, y + 303, c, 22, "middle", "#ffffff")
    s, y = grid(y + 364, [("Hybrid", "Both on one job. The fixed bit makes the loose bit safe.", NAVY), ("Tailoring", "Pick what fits each piece, say why, and put it in the project management plan.", GRND)], 2)
    return done(g + s, y)


@dia("c3-verify", 3, 8, 3, "Diagram: Built right, or the right thing?",
     "Two gates, one after the other. First the team's gate, verify: did we build it right, does it match the drawing? Then the customer's gate, validate: is it the right thing, and will you take it? When they formally accept a finished piece, in writing, that's validating scope. If they won't take it, an arrow goes back to the backlog with what they told you. "
     "Below are two lists. Acceptance criteria belong to one piece: this ramp takes a wheelchair. The definition of done belongs to all of them: cut, checked, edges filed, tools out. A piece has to pass both.",
     "Verify precedes validate; validate scope is formal acceptance; acceptance criteria against definition of done.", "ch03 S8[1] to S8[3]")
def c3_verify():
    g, y = title("Built right, or the right thing?")
    for x, a, b, c, w in [(30, "1. Verify", ["Did we build it right?", "Does it match the", "drawing?"], TEAL, "The team"), (336, "2. Validate", ["Is it the right thing?", "Will you take it?", "In writing, please."], RUST, "The customer")]:
        g += rect(x, y, 274, 210, "#ffffff", c, 4, 14) + person(x + 46, y + 72, c, 1.1) + T(x + 84, y + 40, a, 26, fill=c) + small(x + 84, y + 68, w, fill=INK) + small(x + 24, y + 116, b, fill=INK, size=22, lh=30)
    g += arrow(306, y + 105, 334, y + 105, INK, 6, 18)
    g += poly_arrow([(473, y + 212), (473, y + 246), (167, y + 246), (167, y + 214)], RUST, 5, 17) + T(320, y + 274, "Won't take it? Back on the backlog.", 22, "middle", RUST)
    s, y = grid(y + 296, [("Acceptance criteria", "For one piece. This ramp takes a wheelchair.", RUST), ("Definition of done", "For every piece. Cut, checked, edges filed, tools out.", TEAL)], 2, size=22)
    s2, y = note(y + 14, "Finished means it's passed both.", 23)
    return done(g + s + s2, y)


@dia("c3-leading", 3, 10, 2, "Diagram: Don't steer by the wake",
     "A boat going from left to right. Behind it, in the wake, are lagging measures: how many tons came out today, how many people got hurt last month. They're true and it's too late. In front of it are leading measures: was the air checked before every dive, how many jobs are waiting on one person. When one of those goes bad you've still got time. "
     "Below is what makes a measure: a number, somebody's name and a date. Complaints under ten a month, counted by Rosa on the last Friday.",
     "Leading against lagging measures; a measure needs a number, an owner and a time.", "ch03 S10[1], S10[2]")
def c3_leading():
    g, y = title("Don't steer by the wake")
    g += rect(30, y, 580, 150, SEA2, SEA2, 0, 14)
    for k in range(4):
        g += f'<path d="M{60 + k * 48} {y + 112}q12 -14 24 0t24 0" fill="none" stroke="#ffffff" stroke-width="6"/>'
    g += f'<path d="M256 {y + 84}H392L368 {y + 122}H274Z" fill="{NAVY}"/><rect x="286" y="{y + 48}" width="44" height="36" rx="4" fill="#efe6d2" stroke="{NAVY}" stroke-width="3"/>'
    g += arrow(410, y + 100, 580, y + 100, GRND, 7, 24) + T(146, y + 48, "Behind you", 24, "middle", RUST) + T(496, y + 48, "Ahead of you", 24, "middle", GRND)
    s, y = grid(y + 164, [("Lagging", ["Tons out today", "People hurt last month"], RUST), ("Leading", ["Air checked before every dive?", "Jobs waiting on one person?"], GRND)], 2, size=22)
    g += s
    s, y = grid(y + 14, [(None, "True, and too late to do anything about.", RUST), (None, "When it goes bad, you've still got time.", GRND)], 2, size=22)
    s2, y = block(30, y + 14, 580, "A measure has a number, a name and a date", "Complaints under ten a month, counted by Rosa on the last Friday.", NAVY, size=22)[0], y + 14 + block(30, y, 580, "A measure has a number, a name and a date", "Complaints under ten a month, counted by Rosa on the last Friday.", NAVY, size=22)[1]
    return done(g + s + s2, y)


# ================================================================ Chapter 4
@dia("c4-wall", 4, 0, 2, "Diagram: Read across, not down",
     "Four plans pinned side by side on one wall, with the days of the week down the side. Diving wants the crane on Tuesday. Buying wants the crane on Tuesday too. If you read down any one plan it looks fine. Read across and you see the clash. A gap shows on Thursday, where everybody thinks somebody else has ordered the paint. "
     "Reading across finds dependencies, gaps, and whether it's all still worth doing. The project manager owns the wall, and the people doing the work write the plans.",
     "Integrated project management plan: look across subsidiary plans for dependencies, gaps, value.", "ch04 S0[1], S0[2] and exam note")
def c4_wall():
    g, y = title("Read across, not down")
    X = [112, 238, 364, 490]
    cols = [("Diving", [(0, "Dive", TEAL), (1, "Crane", RUST), (2, "Dive", TEAL)]), ("Buying", [(1, "Crane", RUST), (2, "Load", NAVY)]), ("People", [(0, "Train", GRND), (3, "Rest", GRND)]), ("Painting", [(2, "Clean", GOLD), (3, "Paint", GOLD)])]
    for k, d in enumerate(["Mon", "Tue", "Wed", "Thu"]):
        g += T(36, y + 86 + k * 66, d, 23, fill=RED if d == "Tue" else INK2)
    for x, (a, js) in zip(X, cols):
        g += rect(x, y, 120, 314) + T(x + 60, y + 32, a, 22, "middle") + line(x + 10, y + 44, x + 110, y + 44, EDGE, 2)
        for k, b, c in js:
            g += chip(x + 10, y + 56 + k * 66, 100, 44, c, b, size=21)
    g += f'<rect x="{X[0] + 1}" y="{y + 113}" width="244" height="62" rx="12" fill="none" stroke="{RED}" stroke-width="6"/>'
    y += 322
    s, y = note(y + 6, "Two plans want the one crane on Tuesday. And who's ordered the paint?", 23, fill="#f8dcd5")
    g += s
    s, y = grid(y + 14, [("Dependencies", "One plan needs what another makes", TEAL), ("Gaps", "Everybody thinks somebody's got it", RUST), ("Worth it?", "Five good plans can add up to a daft one", GOLD)], 3, size=21, stripe=False)
    s2, y = full(y + 14, "Integrated project management plan", "You own the wall. The people doing the work write the plans on it.", NAVY)
    return done(g + s + s2, y)


@dia("c4-spike", 4, 1, 4, "Diagram: One question and a clock",
     "One person says two days, another says twenty. Don't split the difference: they're guessing at the same hole. Send somebody to look down it. That's a spike. It has one question, one person or two, and a time limit. Out of it comes an answer, not a product. Then it's back to the list, and the real job gets sized properly.",
     "Spike: time limited research to reduce uncertainty so work can be estimated; averaging guesses is the distractor.", "ch04 S1[2] to S1[4] and exam note")
def c4_spike():
    g, y = title("One question and a clock")
    g += person(90, y + 84, TEAL, 1.3) + chip(130, y + 8, 130, 50, TEAL, "2 days") + person(550, y + 84, RUST, 1.3) + chip(380, y + 8, 130, 50, RUST, "20 days")
    g += T(320, y + 90, ["Don't split", "the difference"], 22, "middle", RUST, lh=27)
    g += arrow(320, y + 126, 320, y + 158)
    y += 164
    g += rect(30, y, 580, 186, TINT[GOLD], GOLD, 4, 14) + T(230, y + 42, "The spike", 27, "middle", GOLD)
    for i, a in enumerate(["One question, written down", "One person or two", "A time limit"]):
        g += tick(66, y + 76 + i * 38, GOLD) + small(90, y + 84 + i * 38, a, fill=INK, size=23)
    g += f'<circle cx="516" cy="{y + 94}" r="58" fill="#ffffff" stroke="{GOLD}" stroke-width="8"/>' + line(516, y + 94, 516, y + 56, INK, 6) + line(516, y + 94, 542, y + 108, INK, 6)
    y += 186
    g += arrow(320, y + 4, 320, y + 36)
    s, y = flow(y + 40, [("What comes out: an answer", "You're not building it. You're not fixing it while you're there.", TEAL), ("Back to the list", "Now the team can size the real job.", GRND)], gap=34, size=22)
    return done(g + s, y)


@dia("c4-four", 4, 2, 2, "Diagram: Four ways to a number",
     "Analogous: like that one in March, nine days, so nine, give or take. Quick and rough, for early on. Parametric: a rate times an amount. 50 meters at 2 meters an hour is 25 hours. It's as good as the rate is. Bottom up: add up all the small pieces. Slow, and the closest. Three point: best, likely and worst. It counts the bad day too.",
     "Analogous, parametric, bottom up, three point; 50/2=25.", "ch04 S2[2], S2[3] and terms")
def c4_four():
    assert 50 / 2 == 25
    g, y = title("Four ways to a number")
    for a, b, c, d in [("Analogous", "Like that one we did in March: 9 days.", "Quick and rough. Good early on.", TEAL), ("Parametric", "50 meters, at 2 meters an hour: 25 hours.", "As good as the rate is.", NAVY), ("Bottom up", "Add up all the small pieces.", "Slow, and the closest.", GRND), ("Three point", "If it goes well, most likely, if it goes badly.", "Counts the bad day too.", RUST)]:
        g += rect(30, y, 580, 116) + f'<rect x="30" y="{y}" width="11" height="116" rx="5" fill="{d}"/>' + T(56, y + 36, a, 25, fill=d) + small(56, y + 68, b, fill=INK, size=22) + small(56, y + 98, c, size=22)
        y += 126
    s, y = note(y + 2, "Ask whoever's doing the work. Then check it against the old logs.", 23)
    return done(g + s, y)


@dia("c4-three", 4, 2, 5, "Diagram: Two, four, and once it took ten",
     "A line from 0 to 12 hours. Three marks: best 2, likely 4, worst 10. Beta, which is also called PERT: 2 plus 4 times 4 plus 10 is 28, over 6 is 4.7 hours. Triangular: 2 plus 4 plus 10 is 16, over 3 is 5.3 hours. The standard deviation is 10 less 2, over 6, which is 1.3. "
     "A band from about 3.4 to 6 hours shows one of those each side of 4.7, and you'll land in it about two times in three. The bad day pulls the answer up past the likely one.",
     "Beta (2+16+10)/6=4.67; triangular 16/3=5.33; SD 8/6=1.33; band 3.33 to 6.0 (3.4 to 6 from rounded values as in the lesson).", "ch04 S2[3] to S2[5]; recomputed")
def c4_three():
    o, m_, p = 2, 4, 10
    b, t, sd = (o + 4 * m_ + p) / 6, (o + m_ + p) / 3, (p - o) / 6
    assert (round(b, 1), round(t, 1), round(sd, 1)) == (4.7, 5.3, 1.3)
    g, y = title("Two, four, and once it took ten")
    X = lambda h: 50 + h * 45
    b0 = y + 130
    g += f'<rect x="{X(b - sd):.0f}" y="{b0 - 58}" width="{X(b + sd) - X(b - sd):.0f}" height="58" fill="{TEAL}" opacity=".28"/>'
    g += line(X(0), b0, X(12), b0, INK, 5)
    for h in range(0, 13, 2):
        g += line(X(h), b0 - 6, X(h), b0 + 8, INK, 3) + small(X(h), b0 + 34, str(h), "middle", INK)
    g += small(X(12), b0 + 62, "hours", "end")
    for h, a, c in [(o, "Best", GRND), (m_, "Likely", NAVY), (p, "Worst", RUST)]:
        g += dot(X(h), b0, 11, c) + T(X(h) - (12 if h == 4 else 0), b0 - 72, a, 22, "middle", c) + line(X(h), b0 - 62, X(h), b0 - 10, c, 3)
    g += line(X(b), b0 - 96, X(b), b0, INK, 5) + T(X(b) + 10, b0 - 84, "Beta: 4.7", 22)
    y = b0 + 80
    s, y = full(y, "Beta, also called PERT: counts the likely one 4 times", ["(2 + 4 x 4 + 10) / 6 = 28 / 6 = 4.7 hours"], TEAL, 23)
    s2, y = full(y + 10, "Triangular: a plain average", ["(2 + 4 + 10) / 3 = 16 / 3 = 5.3 hours"], NAVY, 23)
    s3, y = full(y + 10, "Standard deviation: how unsure you are", ["(10 - 2) / 6 = 1.3 hours", "4.7, give or take that, is about 3.4 to 6", "You'll be in there about two times in three"], GOLD, 23)
    return done(g + s + s2 + s3, y)


@dia("c4-links", 4, 3, 1, "Diagram: What has to wait for what",
     "Six small pictures of two bars, with a red line where one holds the other. Finish to start: the first has to finish before the second starts. It's the usual one. Start to start: the second can't start till the first has. Finish to finish: the second can't finish till the first has. Start to finish: the second can't finish till the first has started, and it's rare. "
     "A lag is a wait, like glue drying. A lead is a head start, where the second begins a bit before the first is done. Below: mandatory means physics or the law says so, discretionary means it's how you like to do it, external means it's waiting on somebody outside.",
     "Four logical relationships, lead and lag, and mandatory/discretionary/external.", "ch04 S3[1] and terms")
def c4_links():
    g, y = title("What has to wait for what")
    items = [("Finish to start", "The usual one", (0, 110), (110, 220), (110, 110)), ("Start to start", "Not before it starts", (20, 170), (20, 120), (20, 20)), ("Finish to finish", "Not done before it's done", (20, 190), (90, 190), (190, 190)), ("Start to finish", "Rare", (110, 220), (0, 110), (110, 110)), ("Lag: a wait", "Glue drying", (0, 90), (140, 220), (90, 140)), ("Lead: a head start", "Begins a bit early", (0, 140), (100, 220), (140, 100))]
    for i, (a, b, p, q, l) in enumerate(items):
        x, yy = 30 + (i % 2) * 296, y + (i // 2) * 164
        g += rect(x, yy, 284, 152) + T(x + 18, yy + 34, a, 22, fill=NAVY) + small(x + 18, yy + 60, b)
        bx = x + 30
        g += rect(bx + p[0], yy + 74, p[1] - p[0], 24, TEAL, TEAL, 0, 5) + rect(bx + q[0], yy + 114, q[1] - q[0], 24, GOLD, GOLD, 0, 5)
        if l[0] == l[1]:
            g += line(bx + l[0], yy + 72, bx + l[1], yy + 140, RED, 5)
        else:
            g += line(bx + l[0], yy + 72, bx + l[0], yy + 106, RED, 5) + line(bx + l[0], yy + 106, bx + l[1], yy + 106, RED, 5) + line(bx + l[1], yy + 106, bx + l[1], yy + 140, RED, 5)
    y += 3 * 164
    g += rect(36, y + 4, 30, 20, TEAL, TEAL, 0, 4) + small(76, y + 22, "First job", fill=INK) + rect(206, y + 4, 30, 20, GOLD, GOLD, 0, 4) + small(246, y + 22, "Second job", fill=INK) + line(404, y + 14, 434, y + 14, RED, 5) + small(446, y + 22, "The link", fill=INK)
    s, y = grid(y + 42, [("Mandatory", "Physics or the law says so", RUST), ("Discretionary", "It's how you like to do it", TEAL), ("External", "Waiting on somebody outside", NAVY)], 3, size=21, hsize=22, stripe=False)
    return done(g + s, y)


@dia("c4-float", 4, 3, 6, "Diagram: Through it twice",
     "A network of five jobs for a shop sign. Strip takes 2 hours. Then two lines run side by side. The top line is Paint, 4 hours. The bottom line is Measure, 1 hour, then Cut, 1 hour. Both lines meet at Hang, 3 hours. Each box has early start and early finish on top, late start and late finish underneath. Strip 0 to 2, both ways. Paint 2 to 6, both ways. "
     "Hang 6 to 9, both ways. Those three are the critical path, 9 hours, with no float. Measure is early 2 to 3, late 4 to 5. Cut is early 3 to 4, late 5 to 6. Both have 2 hours of total float, but it's the same 2 hours. Measure has no free float, because if it slips Cut slips. Cut has 2 hours of free float, because Hang waits for Paint anyway.",
     "Forward and backward pass computed; TF = LS - ES; FF = min ES of successors - EF.", "ch04 S3[5], S3[6]; network and numbers ours, computed in code")
def c4_float():
    J = {"Strip": (2, []), "Paint": (4, ["Strip"]), "Measure": (1, ["Strip"]), "Cut": (1, ["Measure"]), "Hang": (3, ["Paint", "Cut"])}
    es, ef, ls, lf = {}, {}, {}, {}
    for k, (d, p) in J.items():
        es[k] = max([ef[q] for q in p], default=0); ef[k] = es[k] + d
    end = max(ef.values())
    suc = {k: [n for n, (_, p) in J.items() if k in p] for k in J}
    for k in reversed(list(J)):
        lf[k] = min([ls[n] for n in suc[k]], default=end); ls[k] = lf[k] - J[k][0]
    tf = {k: ls[k] - es[k] for k in J}
    ff = {k: min([es[n] for n in suc[k]], default=end) - ef[k] for k in J}
    assert end == 9 and tf == {"Strip": 0, "Paint": 0, "Measure": 2, "Cut": 2, "Hang": 0} and ff["Measure"] == 0 and ff["Cut"] == 2
    g, y = title("Through it twice")
    W_, H_ = 124, 112
    P = {"Strip": (30, y + 76), "Paint": (258, y), "Measure": (184, y + 152), "Cut": (334, y + 152), "Hang": (486, y + 76)}
    def bx(x, yy, a, b, c, d, n, du, col):
        return (rect(x, yy, W_, H_, "#ffffff", col, 4, 8) + line(x, yy + 32, x + W_, yy + 32, col, 2) + line(x, yy + 80, x + W_, yy + 80, col, 2)
                + T(x + 10, yy + 25, a, 21, fill=NAVY) + T(x + W_ - 10, yy + 25, b, 21, "end", NAVY) + T(x + W_ / 2, yy + 64, f"{n} {du}", 21, "middle", INK)
                + T(x + 10, yy + 104, c, 21, fill=GOLD) + T(x + W_ - 10, yy + 104, d, 21, "end", GOLD))
    g += poly_arrow([(92, y + 74), (92, y + 50), (254, y + 50)], RED, 6, 18) + poly_arrow([(382, y + 50), (548, y + 50), (548, y + 72)], RED, 6, 18)
    g += poly_arrow([(92, y + 190), (92, y + 208), (180, y + 208)], INK2, 4, 15) + arrow(310, y + 208, 332, y + 208, INK2, 4, 14) + poly_arrow([(460, y + 208), (548, y + 208), (548, y + 192)], INK2, 4, 15)
    for k, (x, yy) in P.items():
        g += bx(x, yy, *map(str, (es[k], ef[k], ls[k], lf[k])), k, J[k][0], RED if tf[k] == 0 else INK2)
    y += 284
    g += T(30, y + 14, "Top: earliest start and finish", 21, fill=NAVY) + T(30, y + 42, "Bottom: latest start and finish", 21, fill=GOLD) + T(610, y + 14, "Red: critical path,", 21, "end", RED) + T(610, y + 42, "9 hours", 21, "end", RED)
    s, y = grid(y + 60, [("Going right", "Two arrows in? Take the bigger number.", NAVY), ("Coming back", "Two arrows out? Take the smaller.", GOLD)], 2, size=22)
    g += s
    s, y = full(y + 12, "Total float: late start less early start", "Measure: 4 - 2 = 2. Cut: 5 - 3 = 2. It's the same 2 hours, shared.", TEAL)
    s2, y = full(y + 12, "Free float: before the next job notices", "Measure has 0. If it slips, so does Cut. Cut has 2, because Hang's waiting for Paint anyway.", GRND)
    return done(g + s + s2, y)


@dia("c4-chain", 4, 4, 3, "Diagram: Put the spare time where you can see it",
     "Two schedules. In the first, three jobs each have a faded end, which is spare time hidden inside. It gets used up and nobody gets any good from it. In the second, the same three jobs are cut to the honest number and run one after another, with one project buffer at the end that protects the date. It's about two thirds as long as the three hidden bits put together, so the whole line's shorter. A side job joins the main line through a smaller feeding buffer. "
     "Below, watch the buffer: a third of the way through and a third of it used is fine. A third of the way through and nearly all of it gone, do something.",
     "Critical chain: resource limited longest path; project buffer at end; feeding buffer where a side path joins; buffer consumption against progress.", "ch04 S4[1] to S4[3]")
def c4_chain():
    g, y = title("Put the spare time where you can see it")
    g += T(30, y + 16, "Hidden in every job", 23, fill=RUST)
    for i in range(3):
        x = 30 + i * 194
        g += rect(x, y + 28, 110, 54, NAVY, NAVY, 0, 6) + T(x + 55, y + 63, f"Job {i + 1}", 21, "middle", "#ffffff") + rect(x + 110, y + 28, 76, 54, "#e9d3cb", RUST, 2, 4, "6 5") + small(x + 148, y + 62, "spare", "middle", RUST)
    y += 104
    g += T(30, y + 16, "Critical chain", 23, fill=GRND)
    for i in range(3):
        x = 30 + i * 116
        g += rect(x, y + 28, 110, 54, NAVY, NAVY, 0, 6) + T(x + 55, y + 63, f"Job {i + 1}", 21, "middle", "#ffffff")
    g += rect(378, y + 28, 152, 54, GRND, GRND, 0, 6) + T(454, y + 50, ["Project", "buffer"], 21, "middle", "#ffffff", lh=24)
    g += rect(30, y + 116, 104, 50, TEAL, TEAL, 0, 6) + T(82, y + 149, "Side job", 21, "middle", "#ffffff") + rect(138, y + 116, 96, 50, "#cfe6d7", GRND, 3, 6) + small(250, y + 149, "Feeding buffer", fill=GRND, size=22, weight=700)
    g += poly_arrow([(234, y + 122), (254, y + 122), (254, y + 86)], GRND, 5, 16)
    y += 184
    s, y = note(y, "Same crane, same person? They go one after another, even if the jobs don't depend on each other.", 22)
    g += s
    y += 16
    g += T(30, y + 18, "Then watch the buffer", 24)
    for i, (u, a, c) in enumerate([(.33, "Fine", GRND), (.92, "Do something", RUST)]):
        yy = y + 34 + i * 112
        g += rect(30, yy, 580, 100)
        for k, (n, v, cc) in enumerate([("Work done", .33, NAVY), ("Buffer used", u, c)]):
            g += small(48, yy + 38 + k * 38, n, fill=INK) + rect(180, yy + 20 + k * 38, 240, 22, "#e6e1d4", "#e6e1d4", 0, 4) + rect(180, yy + 20 + k * 38, round(240 * v), 22, cc, cc, 0, 4)
        g += T(516, yy + 58, a, 22, "middle", c)
    return done(g, y + 34 + 212)


@dia("c4-crash", 4, 5, 3, "Diagram: Pay for it, or risk it",
     "Two ways to finish sooner. Crashing: more people on a job on the critical path, so the bar gets shorter. It costs money. Pick the cheapest day first: $6,000 for two days is $3,000 a day, and $2,000 for one day is $2,000 a day, so buy that one. Then add up the paths again. Fast tracking: two jobs you'd planned one after the other, overlapping. It costs risk, because you may do the second one twice. "
     "Never overlap a test that tells you if you've got it wrong. If neither will do, ask whoever owns the scope what could go. That's a change.",
     "Crash on critical path by lowest cost per day; fast tracking adds risk of rework; scope cut is a change request.", "ch04 S5[1] to S5[4] and exam note; recomputed")
def c4_crash():
    assert 6000 / 2 == 3000
    g, y = title("Pay for it, or risk it")
    for x, a, c, b in [(30, "Crashing", RUST, "Costs money"), (328, "Fast tracking", TEAL, "Costs risk")]:
        g += rect(x, y, 282, 268, "#ffffff", c, 4, 14) + T(x + 141, y + 38, a, 25, "middle", c)
        if x == 30:
            g += small(x + 20, y + 72, "Planned") + rect(x + 20, y + 82, 238, 32, "#d8d3c6", "#d8d3c6", 0, 5) + small(x + 20, y + 142, "With more people") + rect(x + 20, y + 152, 150, 32, c, c, 0, 5) + arrow(x + 252, y + 168, x + 180, y + 168, c, 5, 16)
        else:
            g += small(x + 20, y + 72, "Planned") + rect(x + 20, y + 82, 118, 32, "#d8d3c6", "#d8d3c6", 0, 5) + rect(x + 142, y + 82, 118, 32, "#b9b4a6", "#b9b4a6", 0, 5) + small(x + 20, y + 142, "Overlapped") + rect(x + 20, y + 150, 118, 24, c, c, 0, 5) + rect(x + 84, y + 178, 118, 24, NAVY, NAVY, 0, 5)
        g += tag(x + 141, y + 216, b, c, 23)
    y += 282
    s, y = full(y, "Crash the critical path only. Cheapest day first.", ["$6,000 for 2 days is $3,000 a day", "$2,000 for 1 day is $2,000 a day. Buy this one.", "Add up the paths again before you buy another"], RUST)
    s2, y = full(y + 12, "Overlap what's low risk", "Setting out, ordering, getting ready. Never the test that tells you if you've got it wrong.", TEAL)
    s3, y = full(y + 12, "Neither one will do?", "Taking something out changes the scope. Go and ask whoever owns it.", NAVY)
    return done(g + s + s2 + s3, y)


@dia("c4-baseline", 4, 6, 3, "Diagram: Ask before you move it",
     "A box with a padlock is the performance measurement baseline: scope, schedule and cost, agreed. Under it are five steps for a change, in order. One, write it down as a change request. Two, find out what it does to time, money, work, risks and people. Three, get a yes or a no from whoever has the authority. Four, if it's yes, change the plan and the baseline. Five, do it. "
     "Tell the person who asked either way. Being behind isn't a reason for a new baseline. Moving things round in a backlog, inside the release goal, doesn't need any of this.",
     "Integrated change control order; no rebaselining for poor performance; backlog reordering inside the release goal needs no change board.", "ch04 S6[1], S6[3] to S6[5] and exam note")
def c4_baseline():
    g, y = title("Ask before you move it")
    g += rect(30, y, 580, 104, NAVY, NAVY, 0, 12) + f'<path d="M66 {y + 48}v-12a18 18 0 0 1 36 0v12" fill="none" stroke="#ffffff" stroke-width="7"/><rect x="56" y="{y + 46}" width="56" height="40" rx="6" fill="#ffffff"/>'
    g += T(136, y + 44, "Scope, schedule and cost", 25, fill="#ffffff") + T(136, y + 78, "Performance measurement baseline", 22, fill="#ffffff", weight=400)
    y += 118
    s, y = flow(y, [("1. Write it down", "That's a change request, whoever's asking.", TEAL), ("2. What would it do?", "To the time, the money, the work, the risks and the people.", TEAL), ("3. Yes or no", "From whoever has the authority. Tell the person who asked, either way.", RUST), ("4. If it's yes, change the plan", "And the baseline.", GRND), ("5. Then do it", "Not before.", GRND)], gap=26, size=22)
    g += s
    s, y = grid(y + 16, [("Behind?", "That isn't a reason for a new baseline. It's rubbing out the evidence.", RUST), ("Shuffling a backlog?", "Inside the release goal, get on with it. That's the product owner's job.", TEAL)], 2)
    return done(g + s, y)


@dia("c4-scrums", 4, 7, 4, "Diagram: One from each team",
     "Three teams in a row, each with its own colour. One person from each steps out to stand in a ring in the middle. That's the scrum of scrums. They say what my team's done, what's next, and the one that matters most: what are we about to put in your way, or what are we waiting for? They sort it out between themselves and go back. All three teams share one product, one goal and one backlog.",
     "Scrum of scrums with one representative per team; scaled teams share a goal and backlog.", "ch04 S7[3], S7[4] and terms")
def c4_scrums():
    g, y = title("One from each team")
    g += f'<ellipse cx="320" cy="{y + 86}" rx="180" ry="82" fill="{SEA2}" stroke="{TEAL}" stroke-width="4"/>'
    for x, yy, c in [(216, 104, TEAL), (320, 82, RUST), (424, 104, GOLD)]:
        g += person(x, y + yy, c, 1.1)
    g += T(320, y + 140, "Scrum of scrums", 23, "middle", NAVY)
    t = y + 212
    for x, c, a, ex in [(30, TEAL, "Team A", 200), (226, RUST, "Team B", 320), (422, GOLD, "Team C", 440)]:
        g += arrow(x + 94, t - 4, ex, t - (54 if x != 226 else 42), c, 5, 17)
        g += rect(x, t, 188, 150, "#ffffff", c, 4, 12)
        for k in range(5):
            g += person(x + 40 + (k % 3) * 54 + (27 if k > 2 else 0), t + 58 + (k // 3) * 50, c, .72)
        g += T(x + 94, t + 140, a, 22, "middle", c)
    y = t + 164
    g += chip(30, y, 580, 50, NAVY, "One product, one goal, one backlog")
    s, y = grid(y + 62, [("What's my team done?", "And what's next?", TEAL), ("What's in the way?", "What are we about to put in yours, or waiting on from you?", RUST)], 2)
    s2, y = note(y + 14, "It's short, it's often, and nobody's reporting upwards.", 23)
    return done(g + s + s2, y)


@dia("c4-raci", 4, 8, 1, "Diagram: One A on every line",
     "A small RACI for painting a shop front. Three jobs down the side and four people across the top: Ann, Bo, Cal and Di. Order the paint: Ann is accountable, Bo is responsible, Cal is consulted, Di is informed. Paint it: Ann is accountable, Bo and Cal are both responsible, Di is informed. Close the road: Ann and Di are both marked A, and the line's ringed in red, because if you've got two you've got none. "
     "Get them together, agree which one, and write it down.",
     "RACI: exactly one accountable per line, many responsible allowed; resolve a double A with the people.", "ch04 S8[1], S8[2] and terms")
def c4_raci():
    g, y = title("One A on every line")
    X = [262, 356, 450, 544]
    for x, a in zip(X, ["Ann", "Bo", "Cal", "Di"]):
        g += T(x + 30, y + 18, a, 23, "middle")
    y += 32
    C = {"R": TEAL, "A": RUST, "C": GOLD, "I": INK2}
    for a, v in [("Order the paint", "ARCI"), ("Paint it", "ARRI"), ("Close the road", "ARIA")]:
        bad = v.count("A") != 1
        g += rect(30, y, 580, 72, "#fdf0ec" if bad else "#ffffff", RED if bad else EDGE, 5 if bad else 2) + T(48, y + 44, a, 23)
        for x, k in zip(X, v):
            g += chip(x, y + 11, 60, 50, C[k], k, size=26)
        y += 82
    g += T(610, y + 18, "Two A's? You've got none.", 23, "end", RED)
    y += 36
    s, y = grid(y, [("R: responsible", "Does it. There can be plenty.", TEAL), ("A: accountable", "Answers for it. Only ever one.", RUST), ("C: consulted", "You ask them before.", GOLD), ("I: informed", "You tell them after.", INK2)], 2, size=22)
    s2, y = note(y + 14, "Get the two of them together, agree which one, and write it down.", 23)
    return done(g + s + s2, y)


@dia("c4-blocker", 4, 9, 4, "Diagram: What's it stopping?",
     "Something's in the way. First, a note: a risk might happen, but this has, so it's an issue and it goes in the issue log with a name and a date. Then ask what it's stopping. If the job has three days of float, it can wait till after lunch. If it's on the critical path, go now. Then choose how to go at it: take it away, go round it with a workaround and write down that it's temporary, or ask somebody with more pull. "
     "If it's stopped the whole team, everybody swarms on that one thing. Then ask again tomorrow to check it's really gone.",
     "Impact first, then act; issue log; remove, workaround, escalate; swarm when the whole team is stopped; verify.", "ch04 S9[1] to S9[5] and exam note")
def c4_blocker():
    g, y = title("What's it stopping?")
    s, y = full(y, "It's happened, so it's an issue", "Put it in the issue log, with a name and a date. A risk is one that only might.", NAVY)
    g += s + arrow(320, y + 4, 320, y + 32) + T(320, y + 62, "First: what's waiting on it?", 24, "middle")
    s, y = grid(y + 76, [("A job with 3 days of float", "It can sit there till after lunch.", GRND), ("The critical path", "Go now, even if somebody's shouting about another one.", RUST)], 2, size=22)
    g += s + arrow(320, y + 4, 320, y + 32) + T(320, y + 62, "Then: how do we go at it?", 24, "middle")
    s, y = grid(y + 76, [("Take it away", "Best, if you can", TEAL), ("Go round it", "A workaround. Write down it's temporary.", TEAL), ("Ask for help", "From somebody with more pull", TEAL)], 3, size=21, stripe=False)
    g += s
    y += 14
    g += rect(30, y, 580, 128, TINT[RUST], RUST, 4, 12)
    for k in range(4):
        g += person(70 + k * 44, y + 100 - (k % 2) * 14, RUST, .9)
    g += T(250, y + 42, "Everybody's stopped? Swarm.", 24, fill=RUST) + small(250, y + 74, ["The whole team drops what it's", "got and goes at the one thing."], fill=INK, size=22, lh=28)
    s, y = note(y + 142, "Then ask again tomorrow. Is it really gone?", 23)
    return done(g + s, y)


# ================================================================ Chapter 5
@dia("c5-four", 5, 0, 1, "Diagram: Which would you let go of last?",
     "Four pairs from the Agile Manifesto, each drawn as a seesaw tipped towards the left. People who talk to each other, over process and tools. A thing that works, over a thick file about it. A customer who's in it with you, over a fight about the contract. Turning when the world turns, over sticking to the plan. The things on the right still count. It's a matter of which one you'd let go of last.",
     "The four values of the Agile Manifesto in our own words; the right hand items still have value.", "ch05 S0[1]")
def c5_four():
    g, y = title("Which would you let go of last?")
    for a, b, c in [("People who talk", "Process and tools", TEAL), ("A thing that works", "A thick file about it", GRND), ("A customer in it with you", "A row about the contract", RUST), ("Turning when it turns", "Sticking to the plan", NAVY)]:
        g += f'<path d="M320 {y + 78}l-20 30h40z" fill="{INK2}"/>' + line(60, y + 88, 580, y + 66, INK2, 6)
        g += chip(40, y + 14, 270, 62, c, a, size=22) + rect(376, y - 2, 228, 62, "#ffffff", c, 3, 9)
        ls = wrapw(b, 214, 21)
        g += T(490, y + (36 if len(ls) == 1 else 24), ls, 21, "middle", INK2, 400, 25)
        y += 124
    s, y = note(y + 2, "The ones on the right still count. People forget that.", 23)
    return done(g + s, y)


@dia("c5-roles", 5, 1, 4, "Diagram: Who says what goes on the slate?",
     "Inside one line is the Scrum Team, about ten people or fewer. The product owner decides the order of the work. The developers decide how it's done, how much they can take on, and who does which bit. The Scrum Master looks after how well the team's working and gets rid of what's in the way. They don't hand out jobs. Outside the line are the stakeholders: the sponsor, the users, the government. "
     "Their arrow goes to the product owner, or to the review. It doesn't go to whoever's holding the hose.",
     "Scrum accountabilities; stakeholders reach the team through the product owner or the review.", "ch05 S1[1] to S1[4] and exam note")
def c5_roles():
    g, y = title("Who says what goes on the slate?")
    s, h = block(130, y, 380, "Stakeholders", "The sponsor, the users, the government", GOLD, size=22, center=True)
    g += s
    t = y + h + 52
    g += arrow(420, y + h + 4, 450, y + h + 38, GOLD, 5, 17) + T(462, y + h + 36, "or at the review", 21, "start", GOLD)
    g += rect(30, t, 580, 394, SEA2, TEAL, 4, 18) + T(590, t + 36, "Scrum Team: ten or fewer", 22, "end", TEAL) + arrow(240, y + h + 4, 190, t + 48, GOLD, 5, 17)
    s, h1 = block(50, t + 54, 262, "Product owner", ["What order it goes in", "One person, not a committee"], RUST, h=172)
    s2, _ = block(328, t + 54, 262, "Developers", ["How it's done", "How much they take on", "Who does which bit"], NAVY, h=172)
    s3, h3 = block(50, t + 240, 540, "Scrum Master", ["How well the team's working, and what's in its way", "Teaches the method. Doesn't hand out jobs."], GRND)
    g += s + s2 + s3
    y = t + 410
    s, y = note(y, "A project manager on a real job looks after the money, the contracts and the parts that aren't agile.", 22)
    return done(g + s, y)


@dia("c5-invest", 5, 3, 1, "Diagram: What's on a good slate",
     "A slate with a user story on it: as a diver, I want a light on the ladder, so I can find it at night. Around it are six tests that spell INVEST. Independent: it isn't waiting on another one. Negotiable: there's room to talk about how. Valuable: to somebody who isn't you. Estimable: somebody can guess the size. Small: fits in one go with room to spare. Testable: you could tell if it was done. "
     "Too big is an epic, so split it. Split it so each piece gives somebody something, not one slate for each trade.",
     "INVEST criteria; split epics by value and not by trade.", "ch05 S3[1] and terms")
def c5_invest():
    g, y = title("What's on a good slate")
    g += rect(60, y, 520, 118, "#3c4650", "#8a6a45", 9, 10) + T(320, y + 42, ["As a diver, I want a light on the", "ladder, so I can find it at night."], 24, "middle", "#ffffff", 400, 36)
    y += 136
    for i, (a, b) in enumerate([("Independent", "Isn't waiting on another"), ("Negotiable", "Room to talk about how"), ("Valuable", "To somebody who isn't you"), ("Estimable", "Somebody can guess the size"), ("Small", "Fits in one go, with room"), ("Testable", "You could tell if it's done")]):
        yy = y + i * 60
        g += rect(30, yy, 580, 52) + chip(30, yy, 56, 52, TEAL, a[0], size=28) + T(104, yy + 34, a, 23, fill=TEAL) + small(280, yy + 34, b, fill=INK, size=22)
    y += 368
    s, y = grid(y, [("Too big? It's an epic", "Split it before anybody picks it up.", GOLD), ("Split it by use", "Each piece gives somebody something. Not a slate for each trade.", GRND)], 2)
    return done(g + s, y)


@dia("c5-storymap", 5, 3, 3, "Diagram: Draw a line across",
     "A story map for borrowing a book. Along the top, in order, are the steps a reader goes through: find it, borrow it, take it home, bring it back. Under each step hang the stories, with the ones you can't do without nearest the top. A line goes across under the first row. Above it is the first release: a paper list, a card and pen, a bag, a box by the door. It's bare, but it works from one end to the other. "
     "Below the line are the later ones: search on your phone, scan it yourself, delivered, a text to remind you, and so on.",
     "Story map: user activities across the top, stories by necessity beneath, release line gives an end to end first release.", "ch05 S3[3] and terms; example ours")
def c5_storymap():
    g, y = title("Draw a line across")
    X = [30, 178, 326, 474]
    for i, (x, a) in enumerate(zip(X, ["Find it", "Borrow it", "Take it home", "Bring it back"])):
        g += rect(x, y, 136, 66, NAVY, NAVY, 0, 8)
        ls = wrapw(a, 116, 21, True)
        g += T(x + 68, y + (41 if len(ls) == 1 else 28), ls, 21, "middle", "#ffffff", lh=25)
        if i < 3:
            g += arrow(x + 136, y + 33, x + 149, y + 33, INK2, 3, 10)
    y += 78
    rows = [["A paper list", "A card and a pen", "A bag", "A box by the door"], ["Search on a phone", "Scan it yourself", "Delivered", "A text to remind you"], ["Books like this one", None, None, "Any branch"]]
    for r, row in enumerate(rows):
        for x, a in zip(X, row):
            if a:
                ls = wrapw(a, 118, 21)
                c = GRND if r == 0 else "#a59f8f"
                g += rect(x, y, 136, 92, TINT[GRND] if r == 0 else "#ffffff", c, 3, 6) + T(x + 68, y + 54 - (len(ls) - 1) * 13, ls, 21, "middle", INK, 700 if r == 0 else 400, 26)
        y += 100
        if r == 0:
            g += line(30, y + 24, 610, y + 24, RUST, 6) + f'<rect x="170" y="{y + 4}" width="300" height="40" rx="20" fill="{RUST}"/>' + T(320, y + 32, "First release above here", 22, "middle", "#ffffff")
            y += 54
    s, y = note(y + 4, "It's a bit bare, and it works from one end to the other.", 23)
    return done(g + s, y)


@dia("c5-ready", 5, 3, 5, "Diagram: The gate in and the gate out",
     "Two gates with the work between them. The gate in is the definition of ready: ingredients in, oven free, a name on it. The gate out is the definition of done: cooked, tasted, plated, pan washed. A dish that misses one line of done goes back on the backlog. It isn't nearly done, and you don't count it. Ready's more of a kindness, so don't let it grow into a form nobody can fill in. "
     "The team owns both lists, and they have to cover the company's own standard.",
     "Definition of ready before work starts; definition of done before it counts; no part credit; team owned with organization standard as a minimum.", "ch05 S3[4] to S3[6] and exam note")
def c5_ready():
    g, y = title("The gate in and the gate out")
    for x, a, b, c in [(30, "Ready", ["Ingredients in", "Oven free", "A name on it"], TEAL), (404, "Done", ["Cooked", "Tasted", "Plated", "Pan washed"], GRND)]:
        g += rect(x, y, 206, 236, "#ffffff", c, 6, 10) + T(x + 103, y + 42, a, 28, "middle", c)
        for i, t in enumerate(b):
            g += tick(x + 28, y + 74 + i * 40, c) + small(x + 48, y + 82 + i * 40, t, fill=INK, size=22)
    g += arrow(242, y + 90, 396, y + 90, INK, 8, 24) + T(320, y + 70, "The work", 24, "middle")
    g += poly_arrow([(507, y + 240), (507, y + 280), (133, y + 280), (133, y + 244)], RUST, 6, 19) + T(320, y + 312, "Missed one line? Back on the backlog.", 23, "middle", RUST)
    s, y = grid(y + 334, [("Done is strict", "It's on or it's off. Nearly done isn't done, so you don't show it or count it.", GRND), ("Ready's a kindness", "Don't let it grow into a form nobody can ever fill in.", TEAL)], 2)
    s2, y = note(y + 14, "Both lists belong to the team. If the company has its own standard for done, cover that too.", 22)
    return done(g + s + s2, y)


@dia("c5-poker", 5, 4, 2, "Diagram: All at once, then talk",
     "Four people each hold up a card at the same moment. Three say 3, 3 and 5. One says 13. They don't average it. The highest and the lowest say why, and then everybody goes again. The odd one out has often seen the thing that'll bite you. Below: story points are for how much work, how awkward and how much you don't know, all rolled up. They aren't hours, they aren't value, and one team's 5 isn't another team's 5.",
     "Planning poker: simultaneous reveal, extremes explain, re-vote, never average; story points relative and team specific.", "ch05 S4[1], S4[2] and exam note")
def c5_poker():
    g, y = title("All at once, then talk")
    for x, n, c in [(98, "3", TEAL), (246, "3", TEAL), (394, "5", TEAL), (542, "13", RUST)]:
        g += rect(x - 36, y, 72, 92, "#ffffff", c, 5, 8) + T(x, y + 60, n, 36, "middle", c) + person(x, y + 172, c, 1.25)
    y += 188
    s, y = flow(y, [("The highest and the lowest say why", "The odd one out has often seen the thing that'll bite you.", RUST), ("Everybody goes again", "Don't average it. Don't let the skipper go first.", TEAL)], gap=32, size=22)
    g += s + T(30, y + 38, "Story points", 25)
    s, y = grid(y + 52, [("What's in them", ["How much work", "How awkward", "How much we don't know"], GRND), ("What they aren't", ["Hours", "How much it's worth", "A way to compare two teams"], RUST)], 2, size=21)
    return done(g + s, y)


@dia("c5-velocity", 5, 4, 3, "Diagram: How many more sprints?",
     "Three bars for the last three sprints: 21, 17 and 22 points finished. The average is 60 over 3, which is 20. That's the velocity. There are 90 points left, so 90 over 20 is 4.5, rounded up to 5 sprints. At the best pace, 22, it's 4.1, so 5. At the slowest, 17, it's 5.3, so 6. Say five or six. Below: velocity is what you usually finish. Capacity is who's here next week. Never make velocity a target.",
     "Velocity average 20; 90/20=4.5 rounds up to 5; range 5 to 6; velocity against capacity.", "ch05 S4[3], S4[4] and exam note; recomputed")
def c5_velocity():
    import math as m
    v = [21, 17, 22]
    assert sum(v) / 3 == 20 and m.ceil(90 / 20) == 5 and m.ceil(90 / 22) == 5 and m.ceil(90 / 17) == 6 and round(90 / 22, 1) == 4.1 and round(90 / 17, 1) == 5.3
    g, y = title("How many more sprints?")
    b = y + 196
    for i, k in enumerate(v):
        x = 70 + i * 120
        g += rect(x, b - k * 7, 84, k * 7, TEAL, TEAL, 0, 5) + T(x + 42, b - 40, str(k), 25, "middle", "#ffffff") + small(x + 42, b + 28, f"Sprint {i + 1}", "middle", INK)
    g += line(50, b, 416, b, INK, 4) + line(50, b - 140, 430, b - 140, RUST, 5) + T(440, b - 146, ["Average 20:", "the velocity"], 23, "start", RUST, lh=28)
    y = b + 48
    s, y = note(y, ["90 points left / 20 a sprint = 4.5", "Round up: 5 sprints"], 25, fill=NAVY, color="#ffffff")
    s2, y = grid(y + 14, [("Best pace, 22", "90 / 22 is 4.1, so 5", GRND), ("Slowest, 17", "90 / 17 is 5.3, so 6", RUST)], 2, size=22)
    s3, y = note(y + 14, "Tell them five or six, and do the sum again after each sprint.", 23)
    s4, y = grid(y + 14, [("Velocity", "What you usually finish. Never a target.", TEAL), ("Capacity", "Who's here. Two away next week? Take on less.", GOLD)], 2)
    return done(g + s + s2 + s3 + s4, y)


@dia("c5-kanban", 5, 5, 2, "Diagram: When it's full, help finish one",
     "A board with three columns: waiting, in hand, and done. A number over the middle column says 3, and there are three cards in it, so it's full. A person with nothing to do is standing next to it. An arrow marked no goes from the waiting column, because they don't start another. An arrow marked yes goes to a card in the middle: help finish that one. When there's a space, they pull the next one. "
     "One card in the middle has a red tag on it. It's stuck, and it's got a name on it, Bo.",
     "Kanban with WIP limit; full column means help finish; pull system; blocked items visible with owner.", "ch05 S5[1], S5[2], S5[5] and exam note")
def c5_kanban():
    g, y = title("When it's full, help finish one")
    g += rect(30, y, 580, 306, "#ffffff", NAVY, 4, 12)
    for i, (a, n, c) in enumerate([("Waiting", 4, GOLD), ("In hand", 3, TEAL), ("Done", 2, GRND)]):
        x = 42 + i * 192
        g += T(x + 86, y + 36, a, 24, "middle", c)
        if i:
            g += line(x - 10, y + 14, x - 10, y + 292, EDGE, 3)
        for k in range(n):
            g += rect(x + 14, y + 86 + k * 50, 144, 40, TINT[c], c, 3, 5)
    g += rect(264, y + 46, 112, 34, RUST, RUST, 0, 8) + T(320, y + 71, "Limit 3", 22, "middle", "#ffffff")
    g += rect(248, y + 136, 144, 40, "#ffffff", RED, 5, 5) + rect(256, y + 141, 128, 30, RED, RED, 0, 4) + T(320, y + 163, "Stuck: Bo", 21, "middle", "#ffffff")
    y += 322
    g += person(320, y + 80, INK2, 1.35)
    g += arrow(284, y + 50, 170, y + 8, RUST, 6, 19) + T(140, y + 60, ["Start another?", "No"], 23, "middle", RUST, lh=30)
    g += arrow(352, y + 40, 372, y - 24, GRND, 6, 19) + T(500, y + 40, ["Help finish", "one? Yes"], 23, "middle", GRND, lh=30)
    y += 100
    s, y = grid(y, [("WIP limit", "The most jobs you can have in hand", TEAL), ("Pull", "Take the next one when there's a space. Nobody loads it onto you.", GRND), ("Red tag", "A name and a reason, where everybody can see", RED)], 3, size=21, stripe=False)
    return done(g + s, y)


@dia("c5-little", 5, 5, 4, "Diagram: Half as much in hand, twice as quick",
     "Two crews that both finish 6 jobs a week. The first has 24 jobs open, so each one takes 24 over 6, about 4 weeks. The second has 12 open, so each one takes 12 over 6, about 2 weeks. Nobody's worked any harder. This is Little's Law: average cycle time is the work in progress divided by the throughput. Below, a line shows a job's life: asked for, started, finished. Lead time runs from asked to finished. Cycle time runs from started to finished.",
     "Little's Law 24/6=4, 12/6=2; cycle time against lead time.", "ch05 S5[3], S5[4] and terms; recomputed")
def c5_little():
    assert 24 / 6 == 4 and 12 / 6 == 2
    g, y = title("Half as much in hand, twice as quick")
    for x, n, c in [(30, 24, RUST), (328, 12, GRND)]:
        g += rect(x, y, 282, 266, "#ffffff", c, 4, 14) + T(x + 141, y + 38, f"{n} jobs open", 25, "middle", c)
        for k in range(n):
            g += rect(x + 30 + (k % 6) * 38, y + 58 + (k // 6) * 27, 31, 20, c, c, 0, 3)
        g += small(x + 141, y + 196, "Finishes 6 a week", "middle", INK, 22) + T(x + 141, y + 240, f"{n} / 6 = {n // 6} weeks each", 25, "middle", c)
    s, y = note(y + 280, ["Little's Law", "Cycle time = work in progress / throughput"], 24, fill=NAVY, color="#ffffff")
    g += s
    y += 84
    X = [70, 270, 570]
    g += line(X[0], y, X[1], y, GOLD, 8) + line(X[1], y, X[2], y, TEAL, 8)
    for x, a, an in zip(X, ["Asked for", "Started", "Finished"], ["start", "middle", "end"]):
        g += dot(x, y, 11, INK) + T(x + {"start": -20, "middle": 0, "end": 20}[an], y + 38, a, 22, an)
    g += T(320, y - 48, "Lead time: the one the customer feels", 22, "middle", GOLD) + line(X[0], y - 38, X[2], y - 38, GOLD, 4) + line(X[0], y - 46, X[0], y - 30, GOLD, 4) + line(X[2], y - 46, X[2], y - 30, GOLD, 4)
    g += T(420, y - 14, "Cycle time", 22, "middle", TEAL)
    return done(g, y + 50)


@dia("c5-cfd", 5, 6, 10, "Diagram: Reading the bands",
     "A cumulative flow diagram with three bands over five weeks: done at the bottom, checking in the middle and mending on top. The mending band stays 3 jobs thick. The checking band grows from 1 to 13, so that's the bottleneck. A line straight up at week 3 measures 10 jobs in hand, from 8 done to 18 started. A line straight across, at the 11th job, runs from when it was started to when it was done, a bit over 2 weeks. "
     "So you wouldn't hire another mender. You'd get two of them to help check.",
     "CFD: vertical distance is work in progress, horizontal distance is approximate time in the system, widening band is a bottleneck. Own data, computed.", "ch05 S6[8], S6[10] and exam note")
def c5_cfd():
    S_, M_, D_ = [6, 12, 18, 24, 30], [3, 9, 15, 21, 27], [2, 5, 8, 11, 14]
    assert {a - b for a, b in zip(S_, M_)} == {3} and [a - b for a, b in zip(M_, D_)] == [1, 4, 7, 10, 13] and S_[2] - D_[2] == 10
    t1, t2 = 1 + (11 - 6) / 6, 4
    assert round(t2 - t1, 1) == 2.2
    g, y = title("Reading the bands")
    b = y + 290
    X = lambda w: 76 + (w - 1) * 118
    Y = lambda n: b - n * 9
    P = lambda a: " ".join(f"{X(i + 1)} {Y(v):.0f}" for i, v in enumerate(a))
    R = lambda a: " ".join(f"{X(i + 1)} {Y(v):.0f}" for i, v in reversed(list(enumerate(a))))
    g += f'<path d="M{P(D_)} {X(5)} {b} {X(1)} {b}Z" fill="{GRND}"/><path d="M{P(M_)} {R(D_)}Z" fill="{RUST}" opacity=".82"/><path d="M{P(S_)} {R(M_)}Z" fill="{NAVY}"/>'
    g += line(X(1), b, X(5), b, INK, 4) + line(X(1), b, X(1), Y(31), INK, 4)
    for w in range(1, 6):
        g += small(X(w), b + 28, f"W{w}", "middle", INK)
    g += T(X(4.5), b - 42, "Done", 23, "middle", "#ffffff") + T(X(4.52), Y(16.6), "Checking", 23, "middle", "#ffffff") + T(X(5) + 8, Y(27), "", 21) + T(X(4.3), Y(30.5), "Mending", 23, "end", NAVY)
    g += line(X(3), Y(18), X(3), Y(8), "#ffffff", 9) + line(X(3), Y(18), X(3), Y(8), INK, 5) + line(X(t1), Y(11), X(t2), Y(11), "#ffffff", 9) + line(X(t1), Y(11), X(t2), Y(11), INK, 5)
    g += dot(X(3), round(Y(18)), 17, INK) + T(X(3), Y(18) + 8, "1", 22, "middle", "#ffffff") + dot(round(X(t1)), round(Y(11)), 17, INK) + T(X(t1), Y(11) + 8, "2", 22, "middle", "#ffffff")
    y = b + 46
    s, y = full(y, "1. Straight up: how many are in hand", "18 started, 8 done, so 10 at week 3.", NAVY)
    s2, y = full(y + 10, "2. Straight across: how long one takes", "The 11th job took a bit over 2 weeks.", NAVY)
    s3, y = full(y + 10, "A band getting fatter: the bottleneck", "It's checking. Don't hire another mender. Get two of them to help check.", RUST)
    return done(g + s + s2 + s3, y)


@dia("c5-debt", 5, 7, 3, "Diagram: Find it early",
     "First, technical debt: a shortcut you take today that you pay for later, with interest. Put it on the backlog and keep a bit of every sprint to pay it off. Then four habits from Extreme Programming that find mistakes early. Pairing: two people on one job, and they swap. Test first: write the check, then make the thing. Continuous integration: join your bit to the whole every day, and test it. Refactoring: tidy the inside without changing what it does. "
     "At the bottom, a bad joint found in the hour costs ten minutes. With the tide in, it costs whatever's behind it.",
     "Technical debt made visible and paid down; XP practices; cost of defects grows with delay.", "ch05 S7[1] to S7[3] and terms")
def c5_debt():
    g, y = title("Find it early")
    s, y = full(y, "Technical debt: a shortcut you pay for later", ["Put it on the backlog, where people can see it", "Keep a bit of every sprint to pay it off"], RUST)
    g += s + T(30, y + 40, "Four habits from Extreme Programming (XP)", 23)
    s, y = grid(y + 54, [("Pairing", "Two people on one job. They swap.", TEAL), ("Test first", "Write the check, then make the thing.", TEAL), ("Continuous integration", "Join your bit to the whole every day. Test it every time.", TEAL), ("Refactoring", "Tidy the inside. Don't change what it does.", TEAL)], 2, size=22)
    g += s
    y += 18
    g += T(30, y + 20, "What does a bad joint cost?", 24)
    g += rect(90, y + 110, 170, 22, GRND, GRND, 0, 4) + rect(380, y + 36, 170, 96, RUST, RUST, 0, 4) + line(30, y + 132, 610, y + 132, INK, 4)
    g += small(175, y + 160, ["Found in the hour:", "ten minutes"], "middle", INK) + small(465, y + 160, ["Found with the tide in:", "whatever's behind it"], "middle", INK)
    s, y = note(y + 204, "So check a bit all the way through. One great big test on the last day's the wrong answer.", 22)
    return done(g + s, y)


@dia("c5-pdca", 5, 8, 3, "Diagram: One small change, then round again",
     "A loop of four steps for one small change at a cafe. Plan: keep the milk by the machine. Do: try it for a week. Check: did it help? Act: keep it or drop it. Then round again with the next one. The retrospective picks the change: one or two, with a name on each, put in with the rest of the work. The first question next time is, did that help? "
     "Lots of small changes made by the people who do the work is called Kaizen.",
     "PDCA loop tied to the retrospective; one or two owned improvements; Kaizen.", "ch05 S8[2], S8[3] and exam note")
def c5_pdca():
    g, y = title("One small change, then round again")
    c = y + 178
    for x, yy, a, b, col in [(176, y, "Plan", "Milk by the machine", TEAL), (410, y + 116, "Do", "Try it for a week", NAVY), (176, y + 246, "Check", "Did it help?", GOLD), (30, y + 116, "Act", "Keep it or drop it", GRND)]:
        w = 288 if x == 176 else 200
        g += rect(x, yy, w, 108 if w == 200 else 88, "#ffffff", col, 5, 14) + T(x + w / 2, yy + 38, a, 27, "middle", col) + small(x + w / 2, yy + 70, wrapw(b, w - 20, 22), "middle", INK, 22, 400, 26)
    g += poly_arrow([(468, y + 44), (520, y + 44), (520, y + 112)], INK, 6, 19) + poly_arrow([(520, y + 228), (520, y + 292), (470, y + 292)], INK, 6, 19)
    g += poly_arrow([(172, y + 292), (120, y + 292), (120, y + 230)], INK, 6, 19) + poly_arrow([(120, y + 112), (120, y + 44), (172, y + 44)], INK, 6, 19)
    g += T(320, y + 178, "PDCA", 28, "middle", INK2)
    s, y = grid(y + 352, [("At the retrospective", "Pick one or two. Put a name on each, and put it in with the rest of the work.", TEAL), ("At the next one", "The first question is, did that help?", GOLD)], 2)
    s2, y = note(y + 14, "Kaizen: lots of small changes, made by the people who do the work.", 23)
    return done(g + s + s2, y)


@dia("c5-stepin", 5, 9, 3, "Diagram: Clear the road, or step in?",
     "Most days you clear the road: ask what's stopping them, get them the kit, keep people off their backs, and when they ask what to do, say, what do you think? Give them the result and the limits and let them decide how. Then four times you do step in. Somebody could get hurt. They're new and don't know how. They're going round and round and can't settle it. It's outside the team, like money or a supplier. "
     "A deadline getting close isn't on the list.",
     "Servant leadership by default; direct action for danger, missing skill, deadlock, external matters.", "ch05 S9[1] to S9[3] and exam note")
def c5_stepin():
    g, y = title("Clear the road, or step in?")
    s, y = full(y, "Most days: clear the road", ["What's stopping you? Then go and deal with it", "Get them the kit, and keep people off their backs", "What do you think? Then wait", "Give them the result and the limits. The how's theirs"], GRND, 22)
    g += s + T(30, y + 42, "Step in when", 25, fill=RUST)
    s, y = grid(y + 56, [("Somebody could get hurt", "Don't ask for views.", RED), ("They're new to it", "It's up to you isn't freedom if they don't know how.", RUST), ("They're going in circles", "Help them settle it.", RUST), ("It's outside the team", "Money, a supplier, somebody else's boss", RUST)], 2, size=22)
    s2, y = note(y + 14, "A deadline getting close isn't on that list.", 23)
    return done(g + s + s2, y)


@dia("c5-count", 5, 10, 4, "Diagram: What's worth counting?",
     "Three groups of measures. Worth counting: jobs finished and in use, shown as a trend. That looks back, so it's lagging. Also worth counting: jobs stuck right now, or how fast the pile's growing. That looks forward, so it's leading, and it's a warning. Not worth counting: hours worked, meetings held, slates moved. They go up on a job that's going nowhere, and they're called vanity metrics. "
     "Before you count anything, agree what winning looks like: success criteria, each with a measure and a figure to reach. Nobody hurt, no oil in the sea, afloat by the thirty first.",
     "KPIs, leading and lagging, vanity metrics, success criteria.", "ch05 S10[1] to S10[4] and exam note")
def c5_count():
    g, y = title("What's worth counting?")
    s, y = full(y, "First, what does winning look like?", ["Nobody hurt", "No oil in the sea", "Afloat by the thirty first"], NAVY, 22)
    g += s + small(30, y + 34, "Success criteria: agreed early, each with a measure", fill=INK, size=22) + arrow(320, y + 48, 320, y + 78)
    y += 86
    for a, b, d, c, k in [("Jobs finished and in use", "Lagging: it's true, and it's done", "Show the trend, not one figure", GRND, 1), ("Jobs stuck right now", "Leading: it's a warning", "There's still time to do something", GOLD, 1), ("Hours, meetings, slates moved", "Vanity metrics", "They go up on a job going nowhere", RUST, 0)]:
        g += rect(30, y, 580, 116, "#ffffff", c, 3) + (tick(66, y + 58, c, 7) if k else cross(66, y + 58, c, 7))
        g += T(104, y + 36, a, 24, fill=c) + small(104, y + 68, b, fill=INK, size=22) + small(104, y + 98, d, size=22)
        y += 126
    s, y = note(y + 2, "Pick a few. Say who counts, how often, and what number would make you do something.", 22)
    return done(g + s, y)


# ================================================================ Chapter 6
@dia("c6-sources", 6, 0, 1, "Diagram: It's never the hose",
     "An iceberg. The small part above the water says personality clash, which is what everybody says first. The big part under the water has the usual sources: scarce resources, two jobs after the same crane. Competing priorities, one's been told the date matters and the other's been told the cost does. Schedules. Unclear roles, nobody knows whose job it is. Different ideas about how it should be done. "
     "First step: talk to each of them on their own, and ask what they need. Don't ask who started it.",
     "Common sources of conflict; personality is rarely the real one; talk to each person first.", "ch06 S0[1], S0[2] and exam note")
def c6_sources():
    g, y = title("It's never the hose")
    w = y + 112
    g += rect(30, y, 580, 430, "#dcecf2", "#dcecf2", 0, 14) + f'<rect x="30" y="{w}" width="580" height="{y + 430 - w}" rx="0" fill="{SEA2}"/>'
    g += f'<path d="M206 {w}L250 {y + 30}L322 {y + 12}L402 {y + 40}L438 {w}Z" fill="#ffffff" stroke="{INK2}" stroke-width="3"/>'
    g += f'<path d="M206 {w}L96 {w + 60}L70 {w + 190}L150 {w + 292}L330 {w + 308}L500 {w + 288}L572 {w + 176}L540 {w + 54}L438 {w}Z" fill="#f4fafb" stroke="{TEAL}" stroke-width="4"/>'
    g += line(30, w, 610, w, TEAL, 4) + T(322, y + 62, ["Personality", "clash"], 22, "middle", INK2, lh=27)
    for i, (a, b) in enumerate([("Scarce resources", "Two jobs, one crane"), ("Competing priorities", "Is it the date or the cost?"), ("Schedules", "Both told they're first"), ("Unclear roles", "Whose job is it?"), ("Ways of working", "How it should be done")]):
        g += T(320, w + 40 + i * 55, a, 22, "middle", RUST) + small(320, w + 65 + i * 55, b, "middle", INK)
    s, y = full(y + 444, "First, talk to each of them, on their own", "What do you need, and what happens if you don't get it? Don't ask who started it.", GRND)
    return done(g + s, y)


@dia("c6-levels", 6, 1, 2, "Diagram: How bad has it got?",
     "A thermometer with five levels, hottest at the top. Level 5, world war: they'd burn the boat down. Separate them. Level 4, crusade: they want the other one gone. Carry messages, or bring somebody in from outside. Level 3, contest: they want to win, and you hear always and never. Put somebody in the chair, with rules. Level 2, disagreement: they're careful, and they tell their mates. Get them talking. "
     "Level 1, a problem to solve: they're still talking about the thing. Leave it with them. Below: look at the context too. How long's it gone on, who's got the power, and what's riding on it? A level 1 about whose rope's holding a diver needs you now.",
     "Speed Leas's five levels with fitting responses; context as well as level.", "ch06 S1[1], S1[2], S1[4] and terms")
def c6_levels():
    g, y = title("How bad has it got?")
    t = y
    for n, a, b, d, c in [("5", "World war", "They'd burn the boat down", "Separate them", "#8f2f24"), ("4", "Crusade", "They want the other one gone", "Carry messages, or get somebody in", RUST), ("3", "Contest", "Always, never, you people", "Somebody in the chair, and rules", GOLD), ("2", "Disagreement", "Careful. They tell their mates", "Get them in a room, get the facts", TEAL), ("1", "Problem to solve", "Still talking about the thing", "Leave it with them", GRND)]:
        g += rect(84, y, 526, 100) + T(104, y + 34, f"{n}. {a}", 24, fill=c) + small(104, y + 62, b, fill=INK) + T(104, y + 89, d, 21, fill=c)
        y += 108
    g += f'<rect x="38" y="{t}" width="26" height="{y - t - 40}" rx="13" fill="#ffffff" stroke="{INK2}" stroke-width="3"/><rect x="45" y="{t + 70}" width="12" height="{y - t - 100}" fill="{RED}"/><circle cx="51" cy="{y - 34}" r="25" fill="{RED}" stroke="{INK2}" stroke-width="3"/>'
    s, y = full(y + 4, "And look at what's round it: the context", "How long's it gone on, who's got the power, what's riding on it? A level 1 about a diver's rope needs you now.", NAVY)
    return done(g + s, y)


@dia("c6-five", 6, 2, 3, "Diagram: Five ways to settle it",
     "Five ways, each with when it's right. Withdrawing or avoiding: it doesn't matter, or they're too angry to talk and it'll keep. Smoothing or accommodating: you were wrong, or it matters more to them. Nothing's been fixed. Compromising or reconciling: you're about as strong as each other and time's short. Each gives something up. Forcing or directing: danger, a rule or no time. Go back and explain after. "
     "Collaborating or problem solving: there's time, and you've got to go on working together. It takes longest and it lasts, so start there. Write down what you agreed.",
     "Five conflict resolution approaches and when each fits; collaborate by default.", "ch06 S2[1] to S2[5] and exam note")
def c6_five():
    g, y = title("Five ways to settle it")
    for a, b, d, c, h in [("Collaborating, or problem solving", "There's time, and you've got to go on working together", "Start here. It takes longest, and it lasts.", GRND, 1), ("Compromising, or reconciling", "You're about as strong as each other, and time's short", "Each of you gives something up.", TEAL, 0), ("Smoothing, or accommodating", "You were wrong, or it matters a lot more to them", "It keeps the peace. Nothing's been fixed.", GOLD, 0), ("Withdrawing, or avoiding", "It doesn't matter, or they're too angry and it'll keep", "Wrong if you're only hoping.", INK2, 0), ("Forcing, or directing", "Danger, a rule, or no time at all", "You'll pay for it, so go back and explain.", RUST, 0)]:
        ls = wrapw(b, 548, 21)
        H_ = 80 + 27 * len(ls)
        g += rect(30, y, 580, H_, TINT[c] if h else "#ffffff", c, 5 if h else 3) + T(50, y + 35, a, 24, fill=c) + small(50, y + 65, ls, fill=INK, lh=27) + small(50, y + 65 + 27 * len(ls), d)
        y += H_ + 10
    s, y = note(y + 2, "Then write down what you agreed, and who does what.", 23)
    return done(g + s, y)


@dia("c6-crane", 6, 2, 4, "Diagram: Ask them both why",
     "One crane and two crews, shown on two timelines from eight in the morning to four in the afternoon. Compromise: the day's cut in half, and each crew has half of what it wanted. Collaborate: somebody asked why. One crew only needs one lift at noon to get a pump aboard. The other needs it all afternoon. So the pump goes up at noon and the other crew has the rest, and they've both got the lot. You only find that out if you ask why.",
     "Compromise gives each half; collaborating meets both underlying needs.", "ch06 S2[4]")
def c6_crane():
    g, y = title("Ask them both why")
    X = lambda h: 60 + (h - 8) * 65
    for a, c, bars, d in [("Compromise: split the day", GOLD, [(8, 12, "Crew A", TEAL), (12, 16, "Crew B", RUST)], "Each has half of what it wanted."), ("Collaborate: ask why", GRND, [(12, 12.6, "", TEAL), (12.6, 16, "Crew B", RUST)], "Both have all of what they needed.")]:
        g += rect(30, y, 580, 220, "#ffffff", c, 4, 14) + T(50, y + 38, a, 25, fill=c)
        for p, q, n, cc in bars:
            g += rect(X(p), y + 74, X(q) - X(p) - 3, 58, cc, cc, 0, 5) + (T((X(p) + X(q)) / 2, y + 111, n, 22, "middle", "#ffffff") if n else "")
        if c == GRND:
            g += T(X(12) - 12, y + 112, "Crew A: one lift, noon", 22, "end", TEAL)
        g += line(X(8), y + 140, X(16), y + 140, INK, 4)
        for h, n in [(8, "8"), (12, "Noon"), (16, "4")]:
            g += small(X(h), y + 166, n, "middle", INK)
        g += T(320, y + 203, d, 22, "middle", INK)
        y += 234
    s, y = grid(y, [("Crew A", "Only needs it to get a pump aboard", TEAL), ("Crew B", "Needs it all afternoon", RUST)], 2, size=22)
    s2, y = note(y + 14, "You only find that out if you ask why.", 24)
    return done(g + s + s2, y)


@dia("c6-charter", 6, 3, 4, "Diagram: Write it while you still like each other",
     "One page called the team charter, signed by the whole team. It has five parts: what we're here for, how we decide, when we meet, how we talk to each other, and what we do when we fall out. The rules for how people behave are called ground rules, or team norms. Next to it are three steps for a disagreement. One, tell the person first. Two, if it isn't sorted by tomorrow, bring in the lead. "
     "Three, if it could hurt somebody, don't wait for one or two. Raise your hand now, whoever you are. New people and suppliers hear all this before anything's gone wrong.",
     "Team charter contents, ground rules, conflict principles shared inside and outside the team, safety exception.", "ch06 S3[1] to S3[4] and exam note")
def c6_charter():
    g, y = title("Write it while you still like each other")
    g += rect(60, y, 520, 326, "#fffdf6", GOLD, 5, 6) + T(320, y + 44, "Team charter", 28, "middle", GOLD)
    for i, a in enumerate(["What we're here for", "How we decide", "When we meet", "How we talk to each other", "What we do when we fall out"]):
        g += dot(100, y + 78 + i * 38, 6, GOLD) + small(120, y + 86 + i * 38, a, fill=INK, size=23)
    for k in range(5):
        g += f'<path d="M{100 + k * 92} {y + 294}q12 -22 22 -4t20 -6t22 2" fill="none" stroke="{[NAVY, TEAL, RUST, GRND, INK][k]}" stroke-width="4"/>'
    g += line(100, y + 304, 540, y + 304, EDGE, 3)
    s, y = note(y + 340, "The team writes it. If you pin yours up, they're just yours.", 23)
    g += s + T(30, y + 42, "When we fall out", 25)
    s, y = grid(y + 56, [("1. Tell them", "The person first, just the two of you", TEAL), ("2. Tell the lead", "If it isn't sorted by tomorrow", NAVY), ("Danger? Now", "Don't wait for 1 or 2. Anybody can.", RED)], 3, size=21, stripe=False)
    s2, y = note(y + 14, "Tell suppliers and new people too, before anything's gone wrong.", 23)
    return done(g + s + s2, y)


@dia("c6-broken", 6, 4, 3, "Diagram: Somebody's broken a rule",
     "Is it dangerous? If it is, stop it now, in front of anybody. That takes three seconds and it isn't a telling off. Then, dangerous or not, comes the talk: in private, the same day or first thing tomorrow. Say what you saw and which rule. Ask what happened, and mean it. Agree what'll be different. Write it down if the rules say so. Then look at the size of it. Once, because the boat was late: a nod. "
     "Four people in a week: it's probably the rule, so take it back to the crew. Keeps happening: go through what your company does.",
     "Ground rule violations: stop danger at once, then prompt private talk; pattern shows whether the rule is at fault.", "ch06 S4[1] to S4[3], S4[6] and exam note")
def c6_broken():
    g, y = title("Somebody's broken a rule")
    s, y = full(y, "Is it dangerous? Stop it now", "In front of anybody. It takes three seconds, and it isn't a telling off.", RED)
    g += s + arrow(320, y + 4, 320, y + 34)
    s, y = full(y + 38, "Then the talk, in private", ["The same day, or first thing tomorrow", "What I saw, and which rule", "What happened? And mean it", "What'll be different", "Write it down, if the rules say so"], TEAL, 22)
    g += s + T(30, y + 42, "How big is it?", 25)
    s, y = grid(y + 56, [("Once", "The boat was late. That only wants a nod.", GRND), ("Four people, one week", "It's probably the rule. Take it back to the crew.", GOLD), ("Over and over", "It isn't a chat any more. Do what your company does.", RUST)], 3, size=21, stripe=False)
    s2, y = note(y + 14, "Not in front of the crew, and not saved up for the end of the month.", 23)
    return done(g + s + s2, y)


@dia("c6-tuckman", 6, 5, 2, "Diagram: Every crew goes through it",
     "Four steps up and a door at the end. Forming: they're polite and they look at you a lot, so tell them plainly. Storming: they push at each other and at you, so help them have it out. Norming: they help each other without being asked, so step back a bit. Performing: it runs without you, so keep things out of its way. Adjourning is the door: thank them properly. "
     "An arrow drops back from performing to storming, marked new people, a new job, or somebody's left. When a good team starts scrapping, ask what changed.",
     "Tuckman's five stages with leader behavior; regression to storming on change.", "ch06 S5[1], S5[2] and exam note")
def c6_tuckman():
    g, y = title("Every crew goes through it")
    b = y + 324
    st = [("Forming", "Polite", 92, TEAL), ("Storming", "Pushing", 136, RUST), ("Norming", "Helping", 180, GOLD), ("Performing", "It just runs", 224, GRND)]
    for i, (a, d, h, c) in enumerate(st):
        x = 30 + i * 124
        g += rect(x, b - h, 120, h, c, c, 0, 5) + T(x + 60, b - h + 36, a, 21, "middle", "#ffffff") + T(x + 60, b - h + 66, d, 21, "middle", "#ffffff", 400)
    g += rect(532, b - 150, 78, 150, "#ffffff", INK2, 5, 4) + dot(594, b - 74, 5, INK2) + T(571, b - 160, "Home", 21, "middle", INK2)
    g += poly_arrow([(462, b - 230), (462, b - 296), (214, b - 296), (214, b - 144)], RED, 6, 19) + T(338, b - 306, "New people, new job, somebody's left", 21, "middle", RED)
    g += line(30, b, 610, b, INK, 4)
    y = b + 16
    s, y = grid(y, [("Forming", "Tell them plainly.", TEAL), ("Storming", "Help them have it out. It isn't failing.", RUST), ("Norming", "Step back a bit.", GOLD), ("Performing", "Keep things out of its way.", GRND)], 2, size=22)
    s2, y = full(y + 12, "Adjourning", "It's over and they go home. Thank them properly.", INK2)
    s3, y = note(y + 14, "A good team's scrapping? Don't ask who's the trouble. Ask what changed.", 23)
    return done(g + s + s2 + s3, y)


@dia("c6-round", 6, 6, 1, "Diagram: Everybody once",
     "Six people sit round a table with numbers one to six. An arrow goes round from the first to the sixth. The sixth is the boss, who goes last, because once the boss has said it nobody disagrees. The third person has passed, and that's fine: you come back to them. Below are ways to hear more people: send the notes out the day before, let people write it down, if some are on a screen then everybody's on a screen, move the meeting time about, "
     "and ask the quiet ones on their own what would help.",
     "Round robin; boss last; inclusive meeting practices.", "ch06 S6[1], S6[2] and exam note")
def c6_round():
    import math as m
    g, y = title("Everybody once")
    cx, cy = 320, y + 176
    g += f'<ellipse cx="{cx}" cy="{cy}" rx="128" ry="74" fill="#d9c39c" stroke="{GOLD}" stroke-width="5"/>'
    pts = []
    for i in range(6):
        a = m.radians(-120 + i * 60)
        x, yy = cx + 214 * m.cos(a), cy + 128 * m.sin(a)
        pts.append((x, yy))
        c = NAVY if i == 5 else (GOLD if i == 2 else TEAL)
        g += person(round(x), round(yy) + 32, c, 1.15) + T(x, yy + 28, str(i + 1), 22, "middle", "#ffffff")
    g += f'<path d="M{cx - 70} {cy - 26}A84 44 0 1 1 {cx - 84} {cy + 10}" fill="none" stroke="{INK}" stroke-width="6"/><path d="M{cx - 96} {cy + 16}l12 -24l14 22z" fill="{INK}"/>'
    g += T(30, y + 92, ["The boss", "goes last"], 21, "start", NAVY, lh=26) + T(610, y + 92, ["Passed?", "Come back"], 21, "end", GOLD, lh=26)
    y = cy + 176
    s, y = full(y, "How to hear more of them", ["Send the notes out the day before", "Let people write it down if they'd sooner", "Some on a screen? Then everybody's on a screen", "Move the time about, so it isn't always 3 in the morning for the same one", "Ask the quiet ones what'd help, on their own"], TEAL, 22)
    s2, y = note(y + 14, "Diversity's who you've got. Inclusion's whether you ever get the good of it.", 23)
    return done(g + s + s2, y)


@dia("c6-tshape", 6, 6, 3, "Diagram: One deep, a few wide",
     "Three people, each with a letter T made of blocks. The tall part of the T is what they're very good at, and the bar across the top is what they're handy at. Ann is deep in pumps and handy with rope and radio. Bo is deep in cable and handy with pumps and rope. Cal is deep in rope and handy with cable and radio. Below, Ann's ill, and Bo can cover the pumps. Find out what people can do besides the job they came for.",
     "T shaped people allow cover across a team.", "ch06 S6[3] and terms; people ours")
def c6_tshape():
    g, y = title("One deep, a few wide")
    P = [("Ann", "Pumps", ["Rope", "Radio"], TEAL), ("Bo", "Cable", ["Pumps", "Rope"], RUST), ("Cal", "Rope", ["Cable", "Radio"], GRND)]
    for i, (n, d, w, c) in enumerate(P):
        x = 30 + i * 200
        g += person(x + 90, y + 74, c, 1.2) + T(x + 90, y + 104, n, 24, "middle", c)
        g += rect(x, y + 116, 86, 48, TINT[c], c, 3, 4) + T(x + 43, y + 147, w[0], 21, "middle", INK) + rect(x + 94, y + 116, 86, 48, TINT[c], c, 3, 4) + T(x + 137, y + 147, w[1], 21, "middle", INK)
        g += rect(x + 40, y + 170, 100, 172, c, c, 0, 5) + T(x + 90, y + 262, d, 24, "middle", "#ffffff")
    y += 358
    g += T(320, y + 16, "Across the top: handy at it. Down: very good at it.", 21, "middle", INK2)
    s, y = grid(y + 34, [("Ann's ill today", "Bo can cover the pumps.", TEAL), ("So go and ask", "What can you do, besides the job you came for?", GRND)], 2, size=22)
    return done(g + s, y)


@dia("c6-shield", 6, 7, 3, "Diagram: Stand in the door",
     "You're standing in a doorway between the team and everybody else. From outside come calls, little extras and blame. They stop at you, and new asks go on to the product owner. Real news does go through to the team, straight, from you. From the team, an arrow goes out through you to the people with the money or the say: what they need, why, and what it'll cost if the answer's no. "
     "The credit goes out by name too. You're keeping out the noise. You're not keeping out the news.",
     "Shielding the team and advocating for it; mid sprint requests go to the product owner.", "ch06 S7[1] to S7[3] and exam note")
def c6_shield():
    g, y = title("Stand in the door")
    g += rect(30, y, 190, 330, TINT[RUST], RUST, 3, 14) + T(125, y + 36, "Everybody else", 23, "middle", RUST)
    g += rect(420, y, 190, 330, TINT[GRND], GRND, 3, 14) + T(515, y + 36, "The team", 23, "middle", GRND)
    for x, yy in [(465, 120), (515, 104), (565, 120)]:
        g += person(x, y + yy, GRND, .9)
    g += rect(262, y, 116, 330, "#ffffff", NAVY, 6, 8) + person(320, y + 96, NAVY, 1.5) + T(320, y + 126, "You", 23, "middle", NAVY)
    g += T(125, y + 80, ["Calls, extras,", "blame"], 22, "middle", INK, lh=27) + arrow(60, y + 128, 250, y + 128, RUST, 7, 20)
    g += T(125, y + 178, "Real news", 22, "middle", INK) + arrow(60, y + 194, 440, y + 194, NAVY, 7, 20) + T(515, y + 201, "Straight", 22, "middle", INK)
    g += T(515, y + 262, "What we need", 22, "middle", INK) + arrow(580, y + 282, 200, y + 282, GRND, 7, 20) + T(125, y + 262, "The boss", 22, "middle", INK)
    y += 346
    s, y = grid(y, [("Shield", "A new ask in the middle of a sprint? It goes to the product owner, not whoever picked up the phone.", RUST), ("Speak up", "What they need, why, and what it'll cost if the answer's no. And say whose work it was, by name.", GRND)], 2)
    s2, y = note(y + 14, "You're keeping out the noise. You're not keeping out the news.", 23)
    return done(g + s + s2, y)


@dia("c6-situational", 6, 8, 1, "Diagram: What do they need from you today?",
     "Four rows. You ask two things about this person and this job: can they do it, and do they believe they can? New to it: directing, tell them step by step. Got the hang of it but lost their nerve: coaching, explain, listen and talk it through. Can do it but looking over at you to be sure: supporting, back them up and stay out of the way. Can do it and know it: delegating, hand it over. "
     "One person can be at the first on the crane and the last on the pumps. In an emergency you direct everybody, explain after, and give it back.",
     "Situational leadership matching skill and confidence: directing, coaching, supporting, delegating; directive in emergencies.", "ch06 S8[1], S8[2] and exam note")
def c6_situational():
    g, y = title("What do they need from you today?")
    g += T(30, y + 14, "Where they are with this job", 21, fill=INK2) + T(610, y + 14, "What you do", 21, "end", INK2)
    y += 28
    for a, b, d, c in [("New to it", "Directing", "Step by step, plainly", RUST), ("Got the hang of it, lost their nerve", "Coaching", "Explain, listen, talk it through", GOLD), ("Can do it, but looks over at you", "Supporting", "Back them up. Stay out of the way", TEAL), ("Can do it, and knows it", "Delegating", "Hand it over", GRND)]:
        ls = wrapw(a, 200, 22, True)
        g += rect(30, y, 226, 98, TINT[c], TINT[c], 0) + T(46, y + 57 - (len(ls) - 1) * 14, ls, 22, fill=INK, lh=28) + arrow(260, y + 49, 292, y + 49, c, 5, 17) + rect(298, y, 312, 98, "#ffffff", c, 4)
        g += T(316, y + 37, b, 25, fill=c) + small(316, y + 66, wrapw(d, 290, 21), fill=INK, lh=25)
        y += 108
    s, y = full(y + 4, "It's this person, this job, today", "The same one can be at the top on the crane and at the bottom on the pumps.", NAVY)
    s2, y = full(y + 12, "Emergency? Direct everybody", "Short words, one voice. Explain after, and then give it back.", RED)
    return done(g + s + s2, y)


@dia("c6-bringon", 6, 9, 2, "Diagram: Four ways to bring somebody on",
     "Training: they haven't got the skill, so teach it, in a class or out of a book. Coaching: one thing they're doing now, and you mostly ask questions. Mentoring: longer, with somebody who's been where they want to go. It's about them and not the job in hand. Pairing: the one who can sits next to the one who can't yet, on real work. Under pairing are three steps: I do it and you watch, you do it and I watch, you do it and I'm over there with a sandwich. "
     "That's how tacit knowledge moves, the sort that isn't in any book.",
     "Training, coaching, mentoring, pairing; tacit knowledge transfers by working together.", "ch06 S9[1], S9[2] and exam note")
def c6_bringon():
    g, y = title("Four ways to bring somebody on")
    s, y = grid(y, [("Training", "They haven't got the skill. A class, or a book.", NAVY), ("Coaching", "One thing, soon. You mostly ask questions.", TEAL), ("Mentoring", "A long time. Somebody who's been there, helping with all of it.", GOLD), ("Pairing", "Real work, side by side. For what's only in one person's hands.", GRND)], 2, size=22)
    g += s
    y += 14
    g += rect(30, y, 580, 214, TINT[GRND], GRND, 3, 14)
    for i, (a, k) in enumerate([(["I do it,", "you watch"], 0), (["You do it,", "I watch"], 1), (["You do it, I've", "got a sandwich"], 2)]):
        x = 126 + i * 194
        g += person(x - 34 if k < 2 else x - 40, y + 98, NAVY, 1.15 if k < 2 else .8) + person(x + 34, y + 98, GRND, 1.15)
        if k == 0:
            g += rect(x - 58, y + 104, 48, 12, INK2, INK2, 0, 3)
        else:
            g += rect(x + 10, y + 104, 48, 12, INK2, INK2, 0, 3)
        g += T(x, y + 152, a, 21, "middle", INK, lh=26)
        if i < 2:
            g += arrow(x + 76, y + 72, x + 116, y + 72, GRND, 5, 16)
    g += small(320, y + 203, "Blue: the one who can. Green: the one who's learning.", "middle")
    s, y = note(y + 228, "Tacit knowledge: what people know from doing it and can't easily write down. A manual won't catch it.", 22)
    return done(g + s, y)


@dia("c6-level", 6, 10, 3, "Diagram: Move the work, or move the date?",
     "Two pairs of bar charts for one person who has 8 hours a day. That limit's drawn as a line. Before: day two needs 12 hours, so the bar sticks up over the line. They're over-allocated. Smoothing: 4 of those hours have a day of float, and day three has room, so they move there. Every day's at 8 and it still ends on day four. Leveling: the days are already full, so the 4 hours go on the end and it finishes on day five. "
     "If the date can't move and there's float, smooth. If people can't be stretched and the date can move, level.",
     "Resource histogram; smoothing within float keeps the end date; leveling may move it. Own numbers: 8,12,4,8 to 8,8,8,8 and 8,12,8,8 to 8,8,8,8,4.", "ch06 S10[2], S10[3] and exam note; totals checked in code")
def c6_level():
    g, y = title("Move the work, or move the date?")
    for a, c, b0, b1, d, e in [("Smoothing", GRND, [8, 12, 4, 8], [8, 8, 8, 8], "Moves inside its float", "Still ends on day 4"), ("Leveling", RUST, [8, 12, 8, 8], [8, 8, 8, 8, 4], "Goes on the end", "Now ends on day 5")]:
        assert sum(b0) == sum(b1) and max(b1) == 8
        g += rect(30, y, 580, 254, "#ffffff", c, 4, 14) + T(50, y + 36, a, 25, fill=c)
        for j, (bs, n) in enumerate([(b0, "Before"), (b1, "After")]):
            x0, b = 56 + j * 290, y + 194
            for i, v in enumerate(bs):
                m_ = min(v, 8)
                g += rect(x0 + i * 46, b - m_ * 10, 38, m_ * 10, NAVY, NAVY, 0, 3)
                if v > 8:
                    g += rect(x0 + i * 46, b - v * 10, 38, 38, RED, RED, 0, 3)
                moved = j == 1 and ((a == "Smoothing" and i == 2) or (a == "Leveling" and i == 4))
                if moved:
                    g += rect(x0 + i * 46, b - v * 10, 38, 40, c, c, 0, 3)
                g += small(x0 + i * 46 + 19, b + 24, str(i + 1), "middle", INK)
            g += line(x0 - 8, b - 80, x0 + 226, b - 80, RUST, 3) + line(x0 - 8, b, x0 + 226, b, INK, 4)
            g += small(x0 + 226, y + 80, n, "end", INK)
        g += arrow(292, y + 150, 328, y + 150, c, 6, 18)
        g += T(56, y + 244, d, 21, fill=INK2) + T(590, y + 244, e, 22, "end", c)
        y += 268
    g += line(40, y + 10, 76, y + 10, RUST, 4) + small(88, y + 18, "8 hours: all there is in a day", fill=INK) + rect(424, y, 22, 20, RED, RED, 0, 3) + small(456, y + 18, "Too much", fill=INK)
    s, y = grid(y + 38, [("The date can't move", "Smooth. You might not get rid of the whole lump.", GRND), ("People can't be stretched", "Level. If the end date has to slip, it slips.", RUST)], 2, size=22)
    return done(g + s, y)


# ================================================================ Chapter 7
@dia("c7-stack", 7, 0, 1, "Diagram: What's in the budget",
     "A stack built from the bottom up. First, the cost of every piece of work added up, which is cost aggregation: people, kit, fuel, and the thing you'll have forgotten. On top of that, the contingency reserve, for risks you know about. A bracket round those two says cost baseline: it's what you measure yourself against. On top of that, the management reserve, which isn't yours to touch. A bracket round all three says the project's budget.",
     "Work estimates + contingency = cost baseline; + management reserve = budget.", "ch07 S0[1] and exam note")
def c7_stack():
    g, y = title("What's in the budget")
    g += rect(30, y, 330, 70, "#ffffff", RUST, 4, 6, "9 7") + T(195, y + 43, "Management reserve", 23, "middle", RUST)
    g += rect(30, y + 80, 330, 70, GOLD, GOLD, 0, 6) + T(195, y + 123, "Contingency reserve", 23, "middle", "#ffffff")
    for k, a in enumerate(["The bit you'll have forgotten", "Fuel", "Kit", "People"]):
        g += rect(30, y + 160 + k * 50, 330, 44, TEAL, TEAL, 0, 5) + T(195, y + 189 + k * 50, a, 21, "middle", "#ffffff")
    b = y + 354
    g += f'<path d="M372 {y + 82}h16V{b}h-16" fill="none" stroke="{NAVY}" stroke-width="5"/>' + T(400, y + 196, ["Cost baseline"], 23, fill=NAVY) + small(400, y + 226, ["What you measure", "yourself against"], fill=INK, lh=27)
    g += f'<path d="M372 {y + 2}h232V{b}h-16" fill="none" stroke="{RUST}" stroke-width="5"/>' + T(384, y + 38, "The project's", 22, fill=RUST) + T(384, y + 64, "budget", 22, fill=RUST)
    s, y = grid(b + 16, [("Contingency", "For risks on your list. Yours to use.", GOLD), ("Management reserve", "For what nobody saw coming. You've got to ask.", RUST)], 2, size=22)
    s2, y = note(y + 14, "Start at the bottom: price every small piece, then add them up.", 23)
    return done(g + s + s2, y)


@dia("c7-funding", 7, 0, 2, "Diagram: Not running out on a Wednesday",
     "A chart over six weeks. The money coming in goes up in steps, because lenders pay on dates: 40 thousand from week 1 and 80 thousand from week 5. The spending climbs steadily: 8, 18, 32, 46, 58 and 66 thousand. In week 4 the spending is 46 and only 40 has come in, so the gap's shaded red. You move some work, cut some, or ask for the money sooner. This is called funding limit reconciliation.",
     "Funding limit reconciliation: compare cumulative spending with cumulative funding by period. Own numbers.", "ch07 S0[2] and terms")
def c7_funding():
    sp, fu = [8, 18, 32, 46, 58, 66], [40, 40, 40, 40, 80, 80]
    assert [i + 1 for i in range(6) if sp[i] > fu[i]] == [4]
    g, y = title("Not running out on a Wednesday")
    b = y + 270
    Y = lambda v: b - v * 3
    for i in range(6):
        x = 96 + i * 86
        over = sp[i] > fu[i]
        g += rect(x, Y(sp[i]), 66, sp[i] * 3, TEAL, TEAL, 0, 4)
        if over:
            g += rect(x, Y(sp[i]), 66, (sp[i] - fu[i]) * 3, RED, RED, 0, 4)
        g += T(x + 33, b - 12 if i else b - 32, str(sp[i]), 22, "middle", "#ffffff" if i else TEAL) + small(x + 33, b + 28, f"W{i + 1}", "middle", INK)
    g += f'<path d="M86 {Y(40)}H430V{Y(80)}H604" fill="none" stroke="{GOLD}" stroke-width="7"/>' + line(82, b, 608, b, INK, 4)
    for v in (40, 80):
        g += small(74, Y(v) + 8, str(v), "end", INK)
    g += T(100, Y(40) - 14, "Money in, so far", 22, fill=GOLD) + T(416, Y(58), ["6 short", "in week 4"], 22, "end", RED, lh=27)
    g += small(30, b + 60, ["Thousands of dollars, added up week by week.", "The bars are what's spent."])
    s, y = grid(b + 104, [("Move work", "To after the money comes", TEAL), ("Cut work", "Do less of it", TEAL), ("Ask sooner", "For the money", TEAL)], 3, size=21, stripe=False)
    s2, y = note(y + 14, "Funding limit reconciliation: do it before the Wednesday.", 23)
    return done(g + s + s2, y)


@dia("c7-range", 7, 1, 1, "Diagram: How good's the guess?",
     "A funnel that narrows from left to right. At the wide end, early on, is a rough order of magnitude. For a job that looks like 4 million, a quarter under is 3 and three quarters over is 7, so you say between three and seven. At the narrow end, once the work's broken up and priced, is a definitive estimate, within about ten percent: 3.6 to 4.4. A note says to give a range, say which one it is, and say when a better one's coming.",
     "ROM minus 25 to plus 75 percent; definitive about plus or minus 10 as in the lesson; ranges computed on 4.", "ch07 S1[1] and exam note")
def c7_range():
    assert 4 * .75 == 3 and 4 * 1.75 == 7 and round(4 * .9, 1) == 3.6 and round(4 * 1.1, 1) == 4.4
    g, y = title("How good's the guess?")
    Y = lambda v: y + 270 - (v - 2.6) * 58
    g += f'<path d="M110 {Y(7):.0f}C260 {Y(6.6):.0f} 340 {Y(4.7):.0f} 530 {Y(4.4):.0f}V{Y(3.6):.0f}C340 {Y(3.5):.0f} 260 {Y(3.1):.0f} 110 {Y(3):.0f}Z" fill="{TINT[TEAL]}" stroke="{TEAL}" stroke-width="5"/>'
    g += f'<path d="M110 {Y(4):.0f}H530" stroke="{NAVY}" stroke-width="4" stroke-dasharray="10 8"/>'
    for x, v, a, an in [(100, 7, "7", "end"), (100, 4, "4", "end"), (100, 3, "3", "end"), (542, 4.4, "4.4", "start"), (542, 3.6, "3.6", "start")]:
        g += T(x, Y(v) + 8, a, 24, an, NAVY)
    g += small(400, y + 34, "In millions of dollars", "middle") + arrow(110, y + 288, 530, y + 288, INK2, 5, 18) + small(110, y + 318, "Early on", fill=INK) + small(530, y + 318, "Worked out", "end", INK)
    s, y = grid(y + 336, [("Rough order of magnitude", "A quarter under to three quarters over. Between 3 and 7.", RUST), ("Definitive estimate", "Every piece priced. Within about ten percent.", GRND)], 2, size=22)
    s2, y = note(y + 14, "Never just one number. Give the range, and say when a better one's coming.", 23)
    return done(g + s + s2, y)


@dia("c7-jars", 7, 2, 3, "Diagram: Was it on the list?",
     "Two jars on a shelf. Something's gone wrong, and there's one question: was it on the risk register? Yes: the first jar, contingency reserve. It's inside the cost baseline, you use it, and you write down what you took and what's left. No: the second jar, management reserve. It's outside the cost baseline, somebody above you holds it, and it comes across through change control. A note says how big it is has nothing to do with it.",
     "Contingency reserve for identified risks within the baseline; management reserve for unknown unknowns, released through change control; amount irrelevant.", "ch07 S2[1] to S2[3] and exam note")
def c7_jars():
    g, y = title("Was it on the list?")
    s, y = note(y, "Something's gone wrong. Was it on the risk register?", 24, fill=NAVY, color="#ffffff")
    g += s + arrow(200, y + 4, 172, y + 52, GRND, 6, 19) + arrow(440, y + 4, 468, y + 52, RUST, 6, 19) + T(130, y + 38, "Yes", 26, "middle", GRND) + T(512, y + 38, "No", 26, "middle", RUST)
    y += 60
    for x, c, a, f in [(80, GRND, ["The", "boiler"], .6), (376, RUST, ["No", "label"], .8)]:
        g += rect(x + 24, y, 136, 24, "#8a6a45", "#8a6a45", 0, 6) + rect(x, y + 28, 184, 166, "#ffffff", INK2, 4, 24)
        g += f'<path d="M{x + 3} {y + 192 - 150 * f:.0f}h178v{150 * f - 24:.0f}a22 22 0 0 1 -22 22h-134a22 22 0 0 1 -22 -22z" fill="{GOLD}" opacity=".55"/>'
        g += rect(x + 34, y + 76, 116, 74, "#fffdf6", c, 3, 4) + T(x + 92, y + 107, a, 22, "middle", c, lh=28)
    g += rect(30, y + 194, 580, 16, "#8a6a45", "#8a6a45", 0, 3)
    s, y = grid(y + 224, [("Contingency reserve", ["For what's on your list", "Inside the cost baseline", "You use it, and write down what's left"], GRND), ("Management reserve", ["For what nobody thought of", "Outside the cost baseline", "Knock first. It comes through change control"], RUST)], 2)
    s2, y = note(y + 14, "How big it is has nothing to do with it.", 23)
    return done(g + s + s2, y)


@dia("c7-emv", 7, 3, 2, "Diagram: How much goes in the jar?",
     "Two worked lines. A threat: a one in ten chance of losing $60,000 is minus $6,000. A lucky break: a one in four chance of being let off a $12,000 fee is plus $3,000. Added up, that's minus $3,000, so put $3,000 in the jar for these two. Below, ten boxes stand for doing the same job ten times. Nine say nothing and one says $60,000. The average is $6,000 each, but on the day it's sixty or it's nothing. "
     "For one risk that could finish you, have a plan for the day as well as the average.",
     "EMV: 0.1 x -60,000 = -6,000; 0.25 x +12,000 = +3,000; net -3,000. EMV is an average.", "ch07 S3[1] to S3[3] and exam note; recomputed")
def c7_emv():
    assert round(.1 * 60000) == 6000 and .25 * 12000 == 3000
    g, y = title("How much goes in the jar?")
    for a, b, d, c in [("A threat", "1 in 10 x -$60,000", "-$6,000", RUST), ("A lucky break", "1 in 4 x +$12,000", "+$3,000", GRND)]:
        g += rect(30, y, 580, 84, "#ffffff", c, 3) + T(50, y + 35, a, 23, fill=c) + small(50, y + 66, b, fill=INK, size=22) + T(590, y + 54, d, 30, "end", c)
        y += 94
    s, y = note(y, "Together: -$3,000. Put $3,000 in the jar.", 25, fill=NAVY, color="#ffffff")
    g += s + T(30, y + 42, "Do the same job ten times", 24)
    y += 60
    for k in range(10):
        c = k == 6
        g += rect(30 + k * 58.5, y, 52, 64, RED if c else "#ffffff", RED if c else EDGE, 3, 6) + T(56 + k * 58.5, y + 40, "$60k" if c else "0", 21, "middle", "#ffffff" if c else INK2)
    s, y = full(y + 78, "$6,000 is the average", "On the day it'll cost you sixty thousand, or it'll cost you nothing.", RUST)
    s2, y = full(y + 12, "One risk that could finish you?", "Do the sum, and have a plan for the day as well.", NAVY)
    s3, y = note(y + 14, "Expected monetary value (EMV) = how likely x how much", 23)
    return done(g + s + s2 + s3, y)


@dia("c7-monte", 7, 3, 4, "Diagram: The same job, thousands of times",
     "A pile of bars showing where the total cost landed when a computer ran the job over and over with different luck. Most runs land between 3.4 and 4 million, with a long tail up to 4.8. A line is drawn at 4 million. The bars to the left of it are green and make up 80 percent of the runs. The ones to the right are red, 20 percent. So you say there's an 80 percent chance we'll be under four million. This is a Monte Carlo simulation.",
     "Monte Carlo output as a distribution with cumulative probability. Own shares: 2,6,12,20,22,18 = 80; 10,6,3,1 = 20.", "ch07 S3[4] and terms")
def c7_monte():
    v = [2, 6, 12, 20, 22, 18, 10, 6, 3, 1]
    assert sum(v) == 100 and sum(v[:6]) == 80
    g, y = title("The same job, thousands of times")
    b = y + 262
    for i, k in enumerate(v):
        c = GRND if i < 6 else RED
        g += rect(56 + i * 53, b - k * 9, 48, k * 9, c, c, 0, 3)
    x4 = 56 + 6 * 53 - 3
    g += line(40, b, 600, b, INK, 4) + line(x4, b - 236, x4, b + 8, INK, 5) + T(x4 + 10, b - 214, "$4 million", 23)
    for i, a in [(0, "2.8"), (3, "3.4"), (6, "4.0"), (10, "4.8")]:
        g += small(53 + i * 53, b + 32, a, "middle", INK)
    g += T(120, b - 150, "80 percent", 27, "middle", GRND) + small(120, b - 122, "of the runs", "middle", INK) + T(490, b - 128, "20 percent", 25, "middle", RED)
    g += small(320, b + 62, "What it cost, in millions", "middle")
    s, y = note(b + 80, "There's an 80 percent chance we'll be under 4 million.", 24, fill=NAVY, color="#ffffff")
    s2, y = full(y + 12, "Monte Carlo simulation", "Every estimate and every risk goes in. The computer runs the job with different luck and counts where it ends up.", TEAL)
    return done(g + s + s2, y)


@dia("c7-wall", 7, 5, 4, "Diagram: Thirty panels at $3,000 each",
     "A wall of 30 panels in three rows of ten. Twelve are built and filled in. Three more are outlined in red: they should have been up by now. The other 15 are still to come. Planned value is 15 panels, $45,000. Earned value is 12 panels, $36,000. Actual cost is $48,000. Then four sums. Cost variance: 36 less 48 is minus 12 thousand. Schedule variance: 36 less 45 is minus 9 thousand. "
     "CPI: 36 over 48 is 0.75, so you're getting 75 cents of wall for each dollar. SPI: 36 over 45 is 0.80, so you're going at 80 percent of the speed. EV comes first in all of them, and under one, or under zero, is bad.",
     "PV 45, EV 36, AC 48, BAC 90; CV -12, SV -9, CPI .75, SPI .80.", "ch07 S5[1] to S5[4]; recomputed")
def c7_wall():
    pv, ev, ac = 15 * 3, 12 * 3, 48
    assert (pv, ev, ev - ac, ev - pv, ev / ac, ev / pv) == (45, 36, -12, -9, .75, .8)
    g, y = title("Thirty panels at $3,000 each")
    for k in range(30):
        x, yy = 30 + (k % 10) * 58.5, y + (k // 10) * 52
        f, st, sw = (TEAL, TEAL, 0) if k < 12 else (("#ffffff", RED, 5) if k < 15 else ("#ece8dc", "#cfc9b8", 2))
        g += rect(x, yy, 52, 46, f, st, sw, 4)
    y += 166
    g += rect(30, y, 22, 20, TEAL, TEAL, 0, 3) + small(60, y + 18, "Up: 12", fill=INK) + rect(196, y + 1, 21, 18, "#ffffff", RED, 4, 3) + small(228, y + 18, "Late: 3", fill=INK) + rect(366, y, 22, 20, "#ece8dc", "#cfc9b8", 2, 3) + small(398, y + 18, "Still to come: 15", fill=INK)
    s, y = grid(y + 38, [("PV: planned", ["15 panels", "$45,000"], NAVY), ("EV: earned", ["12 panels", "$36,000"], TEAL), ("AC: spent", ["Receipts", "$48,000"], RUST)], 3, size=22, stripe=False)
    g += s
    y += 14
    for a, b, d, c in [("CV = EV - AC", "36 - 48 = -12", "Over budget", RUST), ("CPI = EV / AC", "36 / 48 = 0.75", "75 cents a dollar", RUST), ("SV = EV - PV", "36 - 45 = -9", "Behind", NAVY), ("SPI = EV / PV", "36 / 45 = 0.80", "80 percent speed", NAVY)]:
        g += rect(30, y, 580, 50) + T(46, y + 33, a, 21, fill=c) + T(232, y + 33, b, 22) + small(596, y + 33, d, "end", INK)
        y += 56
    s, y = note(y + 6, "EV comes first every time. Under 1, or under zero, is bad.", 23)
    return done(g + s, y)


@dia("c7-late", 7, 5, 7, "Diagram: Two weeks late. So what?",
     "A library's moving its books, and two things are two weeks late. The shelves have three weeks of float, so one week's left and the opening stays where it was. Watch them, and tell the shelf people. The lift is on the critical path, with no float, so the opening moves two weeks unless you do something: crash, overlap, or ask for a new date. The order's always the same. What's late, and is it on the critical path? If not, how much float has gone? "
     "Why did it happen, and will it again? When do we finish now?",
     "Schedule variance analysis using float and the critical path; SPI alone can mislead.", "ch07 S5[5] to S5[7]")
def c7_late():
    g, y = title("Two weeks late. So what?")
    X = lambda w: 46 + w * 62
    for a, c, f, d in [("The shelves: 3 weeks of float", GRND, 3, "One week left. The opening stays put."), ("The lift: on the critical path", RUST, 0, "The opening moves two weeks, unless you act.")]:
        g += rect(30, y, 580, 202, "#ffffff", c, 4, 12) + T(50, y + 36, a, 24, fill=c)
        g += rect(X(0), y + 56, 62 * 4, 38, NAVY, NAVY, 0, 5) + T(X(2), y + 83, "Planned", 21, "middle", "#ffffff") + rect(X(4), y + 56, 124, 38, RED, RED, 0, 5) + T(X(5), y + 83, "2 late", 21, "middle", "#ffffff")
        end = 4 + f
        if f:
            g += rect(X(6), y + 56, 62, 38, "#ffffff", GRND, 3, 5, "6 5") + T(X(6.5), y + 83, "1", 22, "middle", GRND)
        g += line(X(end), y + 48, X(end), y + 128, INK, 5) + small(X(end) + (0 if f else -8), y + 152, "Opening day", "middle" if f else "end", INK)
        if not f:
            g += line(X(6), y + 48, X(6), y + 128, RED, 5) + arrow(X(4) + 6, y + 116, X(6) - 6, y + 116, RED, 5, 17) + T(X(6) - 8, y + 152, "Now here", 21, "start", RED)
        g += T(50, y + 188, d, 22, fill=INK)
        y += 214
    s, y = full(y, "Ask in the same order every time", ["What's late? Is it on the critical path?", "If it isn't, how much float has gone?", "Why did it happen, and will it happen again?", "When do we finish now?"], NAVY, 22)
    s2, y = note(y + 14, "SPI doesn't know which work's late. Look at the critical path before you shout.", 23)
    return done(g + s + s2, y)


@dia("c7-eac", 7, 6, 4, "Diagram: Why did it go wrong?",
     "Three answers for the wall, which has a budget of $90,000, $36,000 earned and $48,000 spent. If it'll carry on like this: budget over CPI, 90 over 0.75, is $120,000. That's the usual one. If it was a one time thing: spent plus what's left, 48 plus 54, is $102,000. If cost and lateness will both carry on: spent plus what's left over CPI times SPI, 48 plus 54 over 0.60, is $138,000. If the old estimates were nonsense, get new ones for what's left and add what's spent. "
     "From the usual one: estimate to complete is 120 less 48, which is $72,000. Variance at completion is 90 less 120, so $30,000 over.",
     "EAC formulas by cause; ETC = EAC - AC; VAC = BAC - EAC. 120, 102, 138, 72, -30.", "ch07 S6[1] to S6[4] and exam note; recomputed")
def c7_eac():
    assert 90 / .75 == 120 and 48 + 54 == 102 and round(48 + 54 / .6) == 138
    g, y = title("Why did it go wrong?")
    g += small(30, y + 12, "Budget (BAC) 90, earned (EV) 36, spent (AC) 48", fill=INK, size=22)
    y += 28
    for a, f, n, r, c, h in [("It'll carry on like this", "BAC / CPI", "90 / 0.75", "$120,000", RUST, 1), ("It was a one time thing", "AC + (BAC - EV)", "48 + 54", "$102,000", TEAL, 0), ("Cost and lateness both carry on", "AC + (BAC - EV) / (CPI x SPI)", "48 + 54 / 0.60", "$138,000", NAVY, 0)]:
        g += rect(30, y, 580, 118, TINT[c] if h else "#ffffff", c, 5 if h else 3) + T(50, y + 36, a, 24, fill=c) + small(50, y + 68, f, fill=INK, size=22) + small(50, y + 98, n, size=22) + T(590, y + 98, r, 30, "end", c)
        if h:
            g += tag(512, y + 12, "The usual one", c, 21)
        y += 128
    s, y = full(y, "The old numbers were nonsense", "Get new estimates for what's left, and add what you've spent.", GOLD)
    s2, y = grid(y + 14, [("ETC: still to spend", ["EAC - AC", "120 - 48 = 72"], RUST), ("VAC: over or under", ["BAC - EAC", "90 - 120 = -30, so over"], RUST)], 2, size=22)
    s3, y = note(y + 14, "Use the first one unless the question says something different.", 23)
    return done(g + s + s2 + s3, y)


@dia("c7-tcpi", 7, 6, 6, "Diagram: Can you pull it back?",
     "Three dials in a row, each showing how much wall you get for a dollar. So far: 0.75. To hit the old budget of $90,000 you'd need 1.29 from tomorrow, which is $54,000 of work left over $42,000 of money left. If the sponsor agrees to the new forecast of $120,000, you'd need 54 over 72, which is 0.75, and that's what you've been doing all along. TCPI is the work left over the money left. Well over one means the budget isn't realistic, so take the new forecast up for a decision.",
     "TCPI = (BAC - EV)/(BAC - AC) = 54/42 = 1.29; with EAC 54/72 = 0.75.", "ch07 S6[5], S6[6] and exam note; recomputed")
def c7_tcpi():
    import math as m
    assert round(54 / 42, 2) == 1.29 and 54 / 72 == .75
    g, y = title("Can you pull it back?")
    for i, (a, v, b, c) in enumerate([("So far", .75, "36 / 48", TEAL), ("To hit $90,000", 54 / 42, "54 / 42", RED), ("To hit $120,000", .75, "54 / 72", GRND)]):
        x = 30 + i * 197
        cx, cy = x + 93, y + 142
        g += rect(x, y, 186, 262, "#ffffff", c, 4, 14) + T(cx, y + 36, a, 21, "middle", c)
        g += f'<path d="M{cx - 68} {cy}A68 68 0 0 1 {cx + 68} {cy}" fill="none" stroke="#e0dbcd" stroke-width="16"/>'
        an = m.pi * (1 - v / 1.6)
        e = (cx + 68 * m.cos(an), cy - 68 * m.sin(an))
        g += f'<path d="M{cx - 68} {cy}A68 68 0 0 1 {e[0]:.0f} {e[1]:.0f}" fill="none" stroke="{c}" stroke-width="16"/>' + line(cx, cy, round(cx + 54 * m.cos(an)), round(cy - 54 * m.sin(an)), INK, 5) + dot(cx, cy, 8, INK)
        g += T(cx, y + 198, f"{v:.2f}", 34, "middle", c) + small(cx, y + 236, b, "middle", INK, 22)
    y += 278
    s, y = note(y, ["TCPI = work left / money left", "(BAC - EV) / (BAC - AC)"], 24, fill=NAVY, color="#ffffff")
    s2, y = full(y + 12, "$1.29 of wall for every dollar?", "You've been getting 75 cents. Nobody who can divide will believe you.", RED)
    s3, y = full(y + 12, "So take the new forecast up", "If the sponsor agrees to it, the new figure goes on the bottom: 54 over 72.", GRND)
    return done(g + s + s2 + s3, y)


@dia("c7-earning", 7, 7, 2, "Diagram: How does a job earn?",
     "Three rules for giving credit. 0/100: nothing until it's finished, and then all of it. It's for small jobs. 50/50: half when it starts and half when it's finished. Stages: so much at each point somebody can go and check, for long jobs. The wrong way is crossed out: percent spent. If you've spent 40 percent, that doesn't make it 40 percent done, and your CPI comes out as exactly one every time. Agree the rules first, then go and put a hand on it.",
     "Earning rules 0/100, 50/50, weighted milestones; percent spent is not percent complete.", "ch07 S7[1] to S7[3] and exam note")
def c7_earning():
    g, y = title("How does a job earn?")
    for a, b, st, c in [("0/100", "Small jobs", [("Start", 0), ("Done", 100)], TEAL), ("50/50", "Half when it starts, half at the end", [("Start", 50), ("Done", 100)], NAVY), ("Stages", "Long jobs: each stage can be checked", [("Cut", 20), ("Fitted", 60), ("Tested", 100)], GRND)]:
        g += rect(30, y, 580, 160, "#ffffff", c, 3) + T(50, y + 36, a, 25, fill=c) + small(150, y + 36, b, fill=INK)
        x0, w = 70, 470
        g += rect(x0, y + 78, w, 18, "#e6e1d4", "#e6e1d4", 0, 9)
        for i, (n, v) in enumerate(st):
            x = x0 + w * (i / (len(st) - 1) if len(st) == 2 else [.25, .62, 1][i])
            g += dot(round(x), y + 87, 14, c if v else "#ffffff", c, 5) + T(x, y + 66, str(v), 21, "middle", c) + small(x, y + 134, n, "middle", INK)
        y += 170
    g += rect(30, y, 580, 116, TINT[RED], RED, 4) + cross(66, y + 58, RED, 8) + T(104, y + 38, "Percent spent isn't percent done", 24, fill=RED) + small(104, y + 70, ["It says whatever it costs is what it's worth,", "so your CPI's exactly 1, every time."], fill=INK, lh=28)
    s, y = note(y + 130, "Agree the rule first, with everybody. Then go and put a hand on it.", 23)
    return done(g + s, y)


@dia("c7-burn", 7, 8, 1, "Diagram: The pot's fixed. The list isn't.",
     "A pot of $320,000 poured into eight equal boxes of $40,000, one for each two week sprint. That's the burn rate, and 320 over 40 is eight sprints. Next to it is a backlog with the most valuable things at the top. A line's drawn where the money runs out. What's under the line doesn't get made, and that's all right, because the best things were at the top. Then agile earned value: a release of 200 points with a budget of $500,000. "
     "60 points done earns 60 over 200 of it, $150,000. $200,000 spent makes a CPI of 0.75. Only count points that met the definition of done.",
     "Burn rate 40k per sprint; 320/40=8; agile EV 60/200x500=150; CPI 150/200=.75.", "ch07 S8[1], S8[5] and terms; recomputed")
def c7_burn():
    assert 320 / 40 == 8 and 60 / 200 * 500 == 150 and 150 / 200 == .75
    g, y = title("The pot's fixed. The list isn't.")
    g += T(30, y + 16, "$320,000 at $40,000 a sprint", 23, fill=TEAL)
    for k in range(8):
        g += rect(30 + (k % 4) * 78, y + 34 + (k // 4) * 88, 70, 80, TEAL, TEAL, 0, 6) + T(65 + (k % 4) * 78, y + 72 + (k // 4) * 88, str(k + 1), 26, "middle", "#ffffff") + T(65 + (k % 4) * 78, y + 100 + (k // 4) * 88, "$40k", 21, "middle", "#ffffff", 400)
    g += T(476, y + 16, "The list", 23, "middle", NAVY)
    for k in range(6):
        g += rect(362, y + 34 + k * 36 + (18 if k > 3 else 0), 248, 30, NAVY if k < 4 else "#d8d3c6", NAVY if k < 4 else "#d8d3c6", 0, 4)
    g += T(486, y + 56, "Worth most", 21, "middle", "#ffffff") + line(350, y + 184, 614, y + 184, RUST, 5) + T(486, y + 258, "Won't get made", 21, "middle", INK2)
    y += 284
    s, y = note(y, "320 / 40 = 8 sprints. Do the most valuable things first.", 23, fill=NAVY, color="#ffffff")
    g += s + T(30, y + 42, "Earned value in points", 25)
    s, y = grid(y + 56, [("Earned", ["60 of 200 points", "60 / 200 x $500,000", "= $150,000"], TEAL), ("CPI", ["$200,000 spent", "150 / 200 = 0.75"], RUST)], 2, size=22)
    s2, y = note(y + 14, "Only count points that met the definition of done. Nearly finished has earned nothing.", 23)
    return done(g + s + s2, y)


@dia("c7-deliver", 7, 8, 3, "Diagram: How will you hand it over?",
     "Three rows along the same length of time. All at once: one long bar and one handover at the end. It suits a bridge. Phased: three stages with a stop between each, where somebody asks if you ought to go on. Incremental: small useful pieces handed over all the way along, so people get some good out of it while the rest's being made. Below are four questions for picking: how sure are you of what they want, how soon do they need some of it, what does it cost to change your mind, and when's the money coming? "
     "You recommend one to the sponsor, with your reasons. You can mix them.",
     "Delivery strategies: single, phased with gates, incremental; factors and who recommends.", "ch07 S8[3] and terms")
def c7_deliver():
    g, y = title("How will you hand it over?")
    def box(x, yy, c):
        return f'<path d="M{x - 17} {yy - 26}h34v28h-34zM{x - 17} {yy - 16}h34M{x} {yy - 26}v28" fill="#ffffff" stroke="{c}" stroke-width="4"/>'
    for a, b, c in [("All at once", "One handover at the end. Suits a bridge.", NAVY), ("Phased", "Do a stage, stop, ask: do we go on?", GOLD), ("Incremental", "Useful pieces, all the way along.", GRND)]:
        g += rect(30, y, 580, 146, "#ffffff", c, 3) + T(50, y + 36, a, 25, fill=c) + small(50, y + 128, b, fill=INK, size=22)
        yy = y + 62
        if c == NAVY:
            g += rect(50, yy, 480, 30, c, c, 0, 5) + box(570, yy + 26, c)
        elif c == GOLD:
            for k in range(3):
                g += rect(50 + k * 172, yy, 126, 30, c, c, 0, 5)
                if k < 2:
                    g += f'<path d="M{199 + k * 172} {yy - 7}l22 22l-22 22l-22 -22z" fill="#ffffff" stroke="{c}" stroke-width="4"/>' + T(199 + k * 172, yy + 23, "?", 22, "middle", c)
            g += box(570, yy + 26, c)
        else:
            for k in range(5):
                g += rect(50 + k * 108, yy, 60, 30, c, c, 0, 5) + box(136 + k * 108, yy + 26, c)
        y += 156
    s, y = full(y, "Which one? Ask", ["How sure are you of what they want?", "How soon do they need some of it?", "What does it cost to change your mind?", "When's the money coming?"], TEAL, 22)
    s2, y = note(y + 14, "You recommend one to the sponsor, with your reasons. You can mix them.", 23)
    return done(g + s + s2, y)


@dia("c7-threshold", 7, 9, 1, "Diagram: A promise about when you'll write",
     "A forecast for a playground, week by week, against a line at ten percent over. Weeks one to four are 3, 5, 8 and 9 percent, under the line, so you deal with it. Week five's 12 percent, over the line. That week the council gets a note with four things in it: what's gone up and why, what the end figure looks like now, what the choices are, and what you'd like them to decide. "
     "Four wrong answers: round it down, wait till after the vote, quietly draw a new baseline, or cover the gap yourself.",
     "Variance threshold triggers a prompt honest report with cause, forecast, options. Own weekly numbers.", "ch07 S9[1], S9[2], S9[6] and exam note")
def c7_threshold():
    v = [3, 5, 8, 9, 12]
    g, y = title("A promise about when you'll write")
    b = y + 230
    for i, k in enumerate(v):
        c = RED if k > 10 else TEAL
        g += rect(60 + i * 88, b - k * 16, 64, k * 16, c, c, 0, 4) + T(92 + i * 88, b - 16, str(k), 23, "middle", "#ffffff") + small(92 + i * 88, b + 28, f"W{i + 1}", "middle", INK)
    g += line(44, b - 160, 504, b - 160, RUST, 5) + T(514, b - 164, ["10 percent:", "the line"], 21, "start", RUST, lh=26) + line(44, b, 504, b, INK, 4)
    g += small(44, y + 8, "Percent over, by the end of the job", fill=INK)
    s, y = full(b + 48, "That week, not later, they get a note", ["What's gone up, and why", "What the end figure looks like now", "What the choices are", "What you'd like them to decide"], GRND, 22)
    g += s
    y += 14
    g += rect(30, y, 580, 196, TINT[RED], RED, 3) + T(50, y + 38, "All wrong", 24, fill=RED)
    for i, a in enumerate(["Rounding it down a bit", "Waiting till after the vote", "Quietly drawing a new baseline", "Covering the gap with your own money"]):
        g += cross(66, y + 66 + i * 34, RED, 5) + small(90, y + 74 + i * 34, a, fill=INK, size=22)
    s, y = note(y + 210, "You can choose what order you say it in. You can't choose the number.", 23)
    return done(g + s, y)


# ================================================================ Chapter 8
@dia("c8-register", 8, 0, 3, "Diagram: One good line in the register",
     "Someone's written pumps on a slate, and it's crossed out, because nobody knows what to do about it. Under it the same risk is said in three parts. Because of this: the pumps are forty years old. That might happen: one might quit on the night. And then this: we'd lose an hour. Then the rest of the line in the risk register: what'd set it off, who's watching it, and what we'll do. The one who's watching is the risk owner, and that's a person, not the crew.",
     "Risk statement as cause, event, effect; register holds trigger, owner, response.", "ch08 S0[1], S0[3] and terms")
def c8_register():
    g, y = title("One good line in the register")
    g += rect(120, y, 400, 84, "#3c4650", "#8a6a45", 8, 8) + T(320, y + 53, "Pumps", 32, "middle", "#ffffff", 400) + cross(556, y + 42, RED, 9) + small(320, y + 116, "And do what about them?", "middle", INK, 22)
    y += 136
    s, y = flow(y, [("Because of this", "The pumps are forty years old.", TEAL), ("That might happen", "One might quit on the night.", GOLD), ("And then this", "We'd lose an hour.", RUST)], gap=30, size=23)
    g += s + T(30, y + 42, "And the rest of the line", 25)
    s, y = grid(y + 56, [("What'd set it off?", "The sign you'll look for", NAVY), ("Who's watching it?", "The risk owner. A name, not the crew.", NAVY), ("What'll we do?", "The response", NAVY)], 3, size=21, stripe=False)
    s2, y = note(y + 14, "A risk can be a good thing too. Those are opportunities, and they go in as well.", 22)
    return done(g + s + s2, y)


@dia("c8-headings", 8, 0, 2, "Diagram: Something to push against",
     "A tree of headings called a risk breakdown structure. The top box is risks on this job. Under it are five headings, each with an example. People: a diver's ill. Weather: a gale. Money: the bank's late. Supplier: a pump's stuck in port. Law: a new rule. The same headings in a plain list are a prompt list. Below are three more ways of finding risks: ask everybody, one each. "
     "SWOT: strengths, weaknesses, opportunities, threats. And a pre-mortem: imagine it's gone wrong, and ask what did it.",
     "Risk breakdown structure, prompt list, SWOT, pre-mortem.", "ch08 S0[2] and terms; examples ours")
def c8_headings():
    g, y = title("Something to push against")
    g += chip(170, y, 300, 52, NAVY, "Risks on this job", size=24) + line(52, y + 52, 52, y + 418, INK2, 4) + line(52, y + 70, 320, y + 70, INK2, 4) + line(320, y + 52, 320, y + 70, INK2, 4) + rect(48, y + 46, 8, 22, "#f3f1ea", "none", 0, 0)
    for i, (a, b, c) in enumerate([("People", "A diver's ill", TEAL), ("Weather", "A gale", TEAL), ("Money", "The bank's late", TEAL), ("Supplier", "A pump's stuck in port", TEAL), ("Law", "A new rule", TEAL)]):
        yy = y + 92 + i * 72
        g += line(52, yy + 30, 90, yy + 30, INK2, 4) + chip(90, yy, 170, 60, c, a, size=23) + line(260, yy + 30, 290, yy + 30, INK2, 4) + rect(290, yy, 320, 60) + small(308, yy + 38, b, fill=INK, size=22)
    y += 458
    s, y = grid(y, [("Tree or list?", "Drawn like this it's a risk breakdown structure. As a plain list, it's a prompt list.", NAVY), ("Pre-mortem", "Imagine it's gone wrong. What did it?", RUST), ("SWOT", "Strengths, weaknesses, opportunities, threats", GOLD), ("Everybody, one each", "The new ones see what the old hands don't.", GRND)], 2)
    return done(g + s, y)


@dia("c8-appetite", 8, 1, 1, "Diagram: How much can we stand?",
     "A river gauge beside a wall. Low down, a wide band is risk appetite: we don't mind a few days. Above it, a narrower band is tolerance: how far they'll let it swing, up to ten days. A red mark at ten days is the threshold: past ten days, ring me. The threshold's an actual number where somebody has to do something. All of this goes in the risk management plan, along with who does what, how often you look and what likely and bad mean. The risks themselves go in the register.",
     "Appetite, tolerance, threshold; risk management plan against risk register.", "ch08 S1[1], S1[3] and exam note")
def c8_appetite():
    g, y = title("How much can we stand?")
    b = y + 330
    g += rect(50, y, 90, 330, "#ffffff", INK2, 4, 6)
    Y = lambda d: b - d * 22
    g += rect(54, Y(5), 82, 5 * 22 - 4, GRND, GRND, 0, 0) + rect(54, Y(10), 82, 5 * 22, GOLD, GOLD, 0, 0) + rect(54, y + 4, 82, Y(10) - y - 4, "#f3cdc4", "#f3cdc4", 0, 0)
    for d in range(0, 15, 5):
        g += T(96, Y(d) - 6 if d else b - 10, f"{d}", 22, "middle", "#ffffff" if d < 10 else INK)
    g += line(40, Y(10), 250, Y(10), RED, 7)
    g += T(262, Y(10) - 26, "Threshold", 25, fill=RED) + small(262, Y(10) + 4, ["Past ten days, ring me.", "A number, and somebody acts."], fill=INK, size=22, lh=28)
    g += T(166, Y(6.4), "Tolerance", 25, fill=GOLD) + small(166, Y(6.4) + 30, "How far they'll let it swing", fill=INK, size=22)
    g += T(166, Y(2.6), "Appetite", 25, fill=GRND) + small(166, Y(2.6) + 30, "We don't mind a few days", fill=INK, size=22)
    g += small(95, b + 28, "Days late", "middle")
    s, y = grid(b + 46, [("Risk management plan", ["Appetite and thresholds", "What likely and bad mean", "Who does what, how often"], NAVY), ("Risk register", ["The risks themselves"], TEAL)], 2, size=22)
    s2, y = note(y + 14, "Has the boss got more careful? Change the plan first, then go back down the register.", 22)
    return done(g + s + s2, y)


@dia("c8-tornado", 8, 3, 5, "Diagram: What moves the answer most?",
     "A tornado diagram for the cost of a harbor job that's expected to be $500,000. Four bars lie across a middle line at 500, longest at the top. Price of fuel: from 420 to 610 thousand. Weather days: from 450 to 570. Hire of the barge: from 470 to 535. Length of the job: from 490 to 515. Each bar shows how far the answer moves if you change that one thing and leave the rest alone. That's sensitivity analysis. "
     "Fuel's on top, so work on fuel, and stop arguing about the length of the job.",
     "Tornado diagram, sorted by swing: 190, 120, 65, 25; one input at a time.", "ch08 S3[5] and terms; numbers ours")
def c8_tornado():
    d = [("Price of fuel", 420, 610, RUST), ("Weather days", 450, 570, GOLD), ("Hire of the barge", 470, 535, TEAL), ("Length of the job", 490, 515, NAVY)]
    assert [b - a for _, a, b, _ in d] == sorted([b - a for _, a, b, _ in d], reverse=True)
    g, y = title("What moves the answer most?")
    X = lambda v: 320 + (v - 500) * 2.05
    g += T(320, y + 16, "$500,000", 23, "middle")
    for i, (n, a, b, c) in enumerate(d):
        yy = y + 32 + i * 92
        g += T(320, yy + 22, n, 22, "middle", c)
        g += rect(X(a), yy + 32, X(b) - X(a), 44, c, c, 0, 4) + T(X(a) - 8, yy + 62, str(a), 21, "end", INK) + T(X(b) + 8, yy + 62, str(b), 21, "start", INK)
        g += line(320, yy + 32, 320, yy + 76, "#ffffff", 4)
    y += 32 + 4 * 92 + 8
    g += small(320, y + 12, "Where the cost could end up, in thousands", "middle")
    s, y = full(y + 30, "Sensitivity analysis", "Change one thing at a time, leave the rest alone, and see how far the answer moves.", TEAL)
    s2, y = note(y + 14, "Fuel's the top bar. Stop arguing about the length of the job.", 23)
    return done(g + s + s2, y)


def _five(rows, y):
    g = ""
    for a, b, d, c in rows:
        g += rect(30, y, 580, 104, "#ffffff", c, 3) + rect(30, y, 172, 104, c, c, 0, 10) + T(116, y + 60, a, 24, "middle", "#ffffff") + T(220, y + 40, b, 22, fill=c)
        g += small(220, y + 72, d, fill=INK) if isinstance(d, str) else small(220, y + 66, d, fill=INK, lh=26)
        y += 114
    return g, y


@dia("c8-threat", 8, 4, 1, "Diagram: Five answers to a threat",
     "Five rows. Avoid: change the plan so it can't happen. Don't dive that day. Mitigate: make it less likely, or less bad. A second pump, a trained spare. Transfer: somebody else carries the cost. Insurance, or a fixed price contract. It can still happen, and all you've moved is the bill. Accept: it costs more to stop than it'd cost. Active means you put money or time by, passive means you make a note. "
     "Escalate: it's bigger than your job, so somebody above you owns it. Every answer needs a name, a date and a bit of money.",
     "Threat responses avoid, mitigate, transfer, accept (active or passive), escalate.", "ch08 S4[1], S4[3] and exam note")
def c8_threat():
    g, y = title("Five answers to a threat")
    s, y = _five([("Avoid", "So it can't happen", "Change the plan. Don't dive that day.", GRND), ("Mitigate", "Less likely, or less bad", "A second pump. A trained spare.", TEAL), ("Transfer", "Somebody else gets the bill", ["Insurance, or a fixed price contract.", "It can still happen."], NAVY), ("Accept", "Live with it", ["Active: put money or time by.", "Passive: only make a note."], GOLD), ("Escalate", "It's bigger than your job", "Somebody above you owns it now.", RUST)], y)
    s2, y = note(y + 2, "Every answer needs a name, a date and a bit of money.", 23)
    return done(g + s + s2, y)


@dia("c8-opportunity", 8, 4, 2, "Diagram: Five answers to a bit of luck",
     "Five rows for an opportunity, all about a supplier who says they might finish early. Exploit: make certain it happens. Pay them to finish by Friday. Enhance: make it likelier. Send two people round to help. Share: do it with somebody who can do it better than you. Split the saving with another firm that's got the boat. Accept: take it if it comes. Escalate: it's bigger than your job, so pass it up. "
     "Exploit is the match for avoid, enhance for mitigate, and share for transfer.",
     "Opportunity responses exploit, enhance, share, accept, escalate; pairing with threat responses.", "ch08 S4[2] and terms; exploit and share examples ours")
def c8_opportunity():
    g, y = title("Five answers to a bit of luck")
    s, y = note(y, "A supplier says they might finish early.", 23, fill=NAVY, color="#ffffff")
    g += s
    s, y = _five([("Exploit", "Make certain it happens", "Pay them to finish by Friday.", GRND), ("Enhance", "Make it likelier", "Send two people round to help.", TEAL), ("Share", "With somebody who's better at it", ["Another firm's got the boat.", "Split what it saves."], NAVY), ("Accept", "Take it if it comes", "Don't chase it.", GOLD), ("Escalate", "It's bigger than your job", "Pass it up.", RUST)], y + 14)
    g += s + T(30, y + 32, "Each one's got a twin", 24)
    s, y = grid(y + 46, [("Exploit", "Its twin's avoid", GRND), ("Enhance", "Its twin's mitigate", TEAL), ("Share", "Its twin's transfer", NAVY)], 3, size=21, stripe=False)
    return done(g + s, y)


@dia("c8-leftover", 8, 4, 3, "Diagram: What's left, and what's new",
     "A chain. The risk: the pump might quit, scored 16. An arrow through the answer, a spare pump, goes to two boxes. What's left over is the residual risk: both pumps could quit, scored 4. Somebody with the right to has to look at that and say yes. What's new is a secondary risk: there's now a second fuel can in the engine room. The new one goes in the register too, with its own owner and its own answer.",
     "Residual risk after response; secondary risk caused by a response; both managed.", "ch08 S4[3] and exam note; scores ours")
def c8_leftover():
    g, y = title("What's left, and what's new")
    s, y = flow(y, [("The risk", "The pump might quit. Likely 4 x bad 4 = 16.", RED), ("What we do about it", "A spare pump, ready to go.", TEAL)], gap=34, size=23)
    g += s + arrow(230, y + 4, 176, y + 50, GOLD, 6, 19) + arrow(410, y + 4, 464, y + 50, RUST, 6, 19)
    s, y = grid(y + 56, [("Left over: residual risk", ["Both pumps could quit", "Likely 1 x bad 4 = 4"], GOLD), ("New: secondary risk", ["There's a second fuel can in the engine room"], RUST)], 2, size=22)
    g += s + arrow(176, y + 4, 176, y + 36, GOLD, 5, 17) + arrow(464, y + 4, 464, y + 36, RUST, 5, 17)
    s, y = grid(y + 42, [(None, "Somebody with the right to looks at it and says yes.", GOLD), (None, "It goes in the register, with its own owner and its own answer.", RUST)], 2, size=22)
    s2, y = note(y + 14, "You don't get to pretend it's nothing because you worked hard on it.", 23)
    return done(g + s + s2, y)


@dia("c8-trigger", 8, 5, 1, "Diagram: You had that meeting last week",
     "A line across the page called the trigger: a sign you can see, agreed ahead of time, like the forecast passing force eight. Before it, you watch, and you try the plan out. When it fires, go straight to the contingency plan: move her round to the sheltered side. If that doesn't work, the fallback plan: everybody off. Crossed out next to the trigger are three wrong answers: meet again to talk about it, wait for one more reading, or go up to the sponsor first.",
     "Trigger, contingency plan, fallback plan; act when the trigger's met.", "ch08 S5[1], S5[2] and exam note; examples ours")
def c8_trigger():
    g, y = title("You had that meeting last week")
    s, y = full(y, "While it's quiet", "Agree the plans. Try them out. Keep looking.", TEAL, 23)
    g += s + arrow(320, y + 4, 320, y + 34)
    y += 40
    g += rect(30, y, 580, 92, RED, RED, 0, 12) + T(320, y + 40, "The trigger", 27, "middle", "#ffffff") + T(320, y + 73, "The forecast passes force eight", 22, "middle", "#ffffff", 400)
    y += 92
    g += arrow(320, y + 4, 320, y + 48, RED, 8, 24) + T(342, y + 34, "Go", 25, fill=RED)
    s, y = full(y + 54, "Contingency plan", "Move her round to the sheltered side.", NAVY, 23)
    g += s + arrow(320, y + 4, 320, y + 48, INK2, 5, 17) + T(342, y + 34, "It didn't work", 23, fill=INK2)
    s, y = full(y + 54, "Fallback plan", "Everybody off.", NAVY, 23)
    g += s
    y += 16
    g += rect(30, y, 580, 160, TINT[RED], RED, 3) + T(50, y + 36, "When it fires, don't", 24, fill=RED)
    for i, a in enumerate(["Meet again to talk about it", "Wait for one more reading", "Go up to the sponsor first"]):
        g += cross(66, y + 64 + i * 34, RED, 5) + small(90, y + 72 + i * 34, a, fill=INK, size=22)
    return done(g, y + 160)


@dia("c8-phish", 8, 6, 3, "Diagram: We've changed our bank account",
     "An envelope with a message that looks as if it's from your supplier: we've changed our bank account. It might even have the logo. Four steps. One, don't answer it, and don't use the number in it. Two, ring the number you've already got. Three, tell the others, and keep the email. Four, put it in the risk register with an owner. Below are five dull habits: a password each and a second step to log in, only the access your job needs, take away old accounts, do the updates, and keep a copy somewhere else that you've tried getting back.",
     "Phishing response; basic controls: MFA, least privilege, deprovisioning, patching, tested backups.", "ch08 S6[2], S6[3] and exam note")
def c8_phish():
    g, y = title("We've changed our bank account")
    g += rect(180, y, 280, 150, "#ffffff", RED, 5, 8) + f'<path d="M182 {y + 6}L320 {y + 92}L458 {y + 6}" fill="none" stroke="{RED}" stroke-width="5"/>' + T(320, y + 130, "Your supplier?", 23, "middle", RED)
    s, y = flow(y + 166, [("1. Don't answer it", "And don't use the number that's in it.", RED), ("2. Ring the number you've already got", "Is it really them?", TEAL), ("3. Tell the others", "And keep the email for whoever's going to look into it.", TEAL), ("4. Put it in the register", "With somebody's name on it, like any other risk.", GRND)], gap=26, size=22)
    g += s
    s, y = full(y + 16, "Dull, and they work", ["A password each, and a second step to log in", "Only the access your job needs: least privilege", "Take away the old accounts, and do the updates", "A copy somewhere else, and you've tried getting it back"], NAVY, 22)
    return done(g + s, y)


@dia("c8-backlog", 8, 8, 2, "Diagram: The scary thing goes early",
     "On the left is a backlog where risk jobs and ordinary jobs hang on the same rope, in one order. The red ones, can it be done at all, and the safety line, are near the top. That's a risk-adjusted backlog. On the right is a risk burndown: the total of all the risk scores at the end of each sprint. Two lines start at 60. One falls to 44, 30, 18 and 10, which is what you want. The other stays flat: 58, 57, 55 and 54. If it's flat, you've been doing the easy jobs.",
     "Risk-adjusted backlog; risk burndown falling against flat. Own numbers.", "ch08 S8[1], S8[2] and terms")
def c8_backlog():
    g, y = title("The scary thing goes early")
    g += T(140, y + 16, "One list, one order", 22, "middle", NAVY) + line(50, y + 28, 50, y + 352, GOLD, 7)
    for i, (a, c) in enumerate([("Can it be done?", RED), ("Safety line", RED), ("Pump room door", TEAL), ("Second pump", RED), ("Paint the rail", TEAL), ("Tidy the hold", TEAL)]):
        g += rect(64, y + 34 + i * 54, 200, 46, TINT[RED] if c == RED else "#ffffff", c, 3, 5) + T(164, y + 64 + i * 54, a, 21, "middle", c)
    a_, b_ = [60, 44, 30, 18, 10], [60, 58, 57, 55, 54]
    x0, b = 336, y + 310
    X = lambda i: x0 + i * 64
    Y = lambda v: b - v * 4
    g += T(464, y + 16, "Risk burndown", 22, "middle", NAVY) + line(x0, b, 606, b, INK, 4) + line(x0, b, x0, Y(66), INK, 4)
    for v, c in ((b_, RUST), (a_, GRND)):
        g += f'<path d="M' + "L".join(f"{X(i)} {Y(k)}" for i, k in enumerate(v)) + f'" fill="none" stroke="{c}" stroke-width="7" stroke-linejoin="round"/>' + "".join(dot(X(i), Y(k), 8, c) for i, k in enumerate(v))
    g += T(600, Y(54) + 34, "Flat: easy jobs", 21, "end", RUST) + T(350, Y(12), "Falling: good", 21, "start", GRND) + small(X(2), b + 30, "Sprints", "middle", INK) + T(x0 - 14, Y(60) + 8, "60", 21, "end")
    g += rect(64, y + 372, 24, 20, TINT[RED], RED, 3, 3) + small(98, y + 390, "Risk jobs", fill=INK) + rect(216, y + 372, 24, 20, "#ffffff", TEAL, 3, 3) + small(250, y + 390, "Ordinary jobs", fill=INK)
    s, y = grid(y + 408, [("Risk-adjusted backlog", "Risk jobs in with everything else. The product owner orders the lot.", NAVY), ("Not sure it can be done?", "Find out in the first sprint, while there's still time to do something different.", RED)], 2)
    return done(g + s, y)


@dia("c8-fist", 8, 8, 4, "Diagram: Fist of five",
     "Five people hold up a hand at the same moment. They show 4, 5, 4, 1 and 4 fingers. Five is I'm sure, three's I can live with it, one's I've got a real problem, and a fist is no. The average's 3.6, and that doesn't matter. You go and ask the one with one finger up why. Two ways to spoil it: letting the boss go first, and telling somebody off for a low hand.",
     "Fist of five: simultaneous; talk to low scores rather than average.", "ch08 S8[4], S8[5] and exam note; average 18/5 = 3.6")
def c8_fist():
    g, y = title("Fist of five")
    def hand(cx, yy, n, c):
        o = ""
        hs = [58, 68, 72, 64]
        for k in range(4):
            up = {0: 0, 1: k == 0, 3: k < 3, 4: 1, 5: 1}[n]
            h = hs[k] if up else 20
            o += f'<rect x="{cx - 28 + k * 14}" y="{yy - 40 - h + 20}" width="12" height="{h}" rx="6" fill="{c}"/>'
        o += f'<rect x="{cx - 28}" y="{yy - 40}" width="54" height="48" rx="12" fill="{c}"/>'
        if n == 5:
            o += f'<path d="M{cx - 22} {yy - 8}L{cx - 48} {yy - 38}" stroke="{c}" stroke-width="13" stroke-linecap="round"/>'
        return o
    v = [4, 5, 4, 1, 4]
    assert round(sum(v) / 5, 1) == 3.6
    for i, n in enumerate(v):
        c = RED if n == 1 else TEAL
        g += hand(88 + i * 116, y + 100, n, c) + T(88 + i * 116, y + 142, str(n), 28, "middle", c)
    g += arrow(436, y + 192, 436, y + 154, RED, 6, 19)
    s, y = note(y + 198, "Ask this one why. The average's 3.6, and it doesn't matter.", 23, fill="#f8dcd5")
    g += s
    y += 12
    for a, b, c in [("5", "I'm sure", GRND), ("3", "I can live with it", GOLD), ("1", "I've got a real problem", RED), ("Fist", "No", RED)]:
        g += rect(30, y, 580, 48) + chip(30, y, 84, 48, c, a, size=24) + small(134, y + 32, b, fill=INK, size=23)
        y += 54
    s, y = grid(y + 8, [("All together", "Or they'll copy the boss", TEAL), ("A low hand's safe", "Tell somebody off for a 1 and you'll get fours till Christmas.", TEAL)], 2, size=22)
    return done(g + s, y)


@dia("c8-issue", 8, 10, 1, "Diagram: When the might goes",
     "On the left, it might rain on the wedding: a risk, in the risk register, and you review it. An arrow marked it's happened goes to the right: it's raining on the wedding, an issue, in the issue log with the date and who's got it. Then one question. Did you plan for it? Yes: carry out the plan, there's a tent and somebody whose job it is to ring the tent people. No: make something up on the spot, which is a workaround, and write it down when you can. "
     "Either way, tell the people who need to know, and afterwards change the way you work.",
     "Risk becomes issue on occurrence; planned response or workaround; issue log; follow up.", "ch08 S10[1] to S10[3] and exam note")
def c8_issue():
    g, y = title("When the might goes")
    for x, a, b, c, d in [(30, "Risk", ["It might rain on", "the wedding"], GOLD, "Risk register"), (376, "Issue", ["It's raining on", "the wedding"], RED, "Issue log")]:
        g += rect(x, y, 234, 180, "#ffffff", c, 4, 14) + T(x + 117, y + 40, a, 28, "middle", c) + small(x + 117, y + 78, b, "middle", INK, 23, lh=30) + tag(x + 117, y + 130, d, c, 21)
    g += arrow(268, y + 90, 370, y + 90, RED, 7, 21) + T(319, y + 68, "Happened", 21, "middle", RED)
    s, y = note(y + 196, "Did we plan for it?", 25, fill=NAVY, color="#ffffff")
    g += s + arrow(176, y + 4, 176, y + 34, GRND, 6, 18) + arrow(464, y + 4, 464, y + 34, RUST, 6, 18) + T(200, y + 28, "Yes", 23, fill=GRND) + T(488, y + 28, "No", 23, fill=RUST)
    s, y = grid(y + 40, [("Do the plan", "There's a tent, and somebody whose job it is to ring the tent people.", GRND), ("Workaround", "What you make up on the spot. Write it down when you can.", RUST)], 2, size=22)
    s2, y = full(y + 14, "Either way", ["Log it: the date, and who's got it", "Tell the people who need to know", "Several groups? Get them talking to each other", "Afterwards, change the way you work"], TEAL, 22)
    return done(g + s + s2, y)


# ================================================================ Chapter 9
@dia("c9-makebuy", 9, 0, 3, "Diagram: Make it or buy it?",
     "A pair of scales. On one side, make it: the wood, the tools you'd need, the time to learn, and what your own people won't be doing while they're at it. On the other, buy it: the price, the carriage, and somebody's time to look after the contract. The two prices alone are only the top line on each side. Below: lean towards making it if it's what you're known for, or you'd want to know how again. "
     "Lean towards buying if it's done better down the road, you'll only need one, or the skill's scarce.",
     "Make or buy analysis on whole cost, skill, time and risk.", "ch09 S0[2], S0[3] and exam note")
def c9_makebuy():
    g, y = title("Make it or buy it?")
    g += line(320, y + 10, 320, y + 60, INK2, 8) + line(140, y + 40, 500, y + 40, INK2, 8) + dot(320, y + 12, 12, GOLD)
    for x, a, c, top, rest in [(30, "Make it", TEAL, "The wood", ["The tools", "Time to learn", "What your own", "people won't", "be doing"]), (330, "Buy it", RUST, "Their price", ["The carriage", "Somebody's time", "to look after", "the contract"])]:
        cx = x + 140
        g += line(cx, y + 40, cx - 90, y + 84, INK2, 3) + line(cx, y + 40, cx + 90, y + 84, INK2, 3)
        g += rect(x, y + 84, 280, 268, "#ffffff", c, 4, 12) + T(cx, y + 122, a, 26, "middle", c)
        g += rect(x + 20, y + 136, 240, 42, c, c, 0, 6) + T(cx, y + 165, top, 22, "middle", "#ffffff") + small(cx, y + 208, rest, "middle", INK, 22, lh=30)
    y += 366
    s, y = note(y, "Most people compare the two prices and stop there. Count the rest.", 23)
    g += s
    s, y = grid(y + 14, [("Lean to making it", ["It's what you're known for", "You'd want to know how again"], TEAL), ("Lean to buying it", ["The skill's scarce, or your team's needed", "You'll only ever need one"], RUST)], 2, size=21)
    return done(g + s, y)


@dia("c9-request", 9, 1, 2, "Diagram: Which question are you asking?",
     "Three letters to sellers. Don't know who's out there? A request for information, RFI. You get back who does it and what's possible. Know exactly what you want? A request for quotation, RFQ. You get back a price. Want them to tell you how they'd do it as well? A request for proposal, RFP. You get back a way of doing it and a price. Before any of them, write the procurement statement of work so a stranger could price it, "
     "or a statement of objectives if you can't know it all yet. Set how you'll choose before you open anything.",
     "RFI, RFQ, RFP; SOW and statement of objectives; source selection criteria set first.", "ch09 S1[1] to S1[3] and exam note")
def c9_request():
    g, y = title("Which question are you asking?")
    s, y = grid(y, [("Procurement statement of work", "What, how many, how good, by when, and how you'll know it's right. A stranger could price it.", NAVY), ("Statement of objectives", "Can't know it all yet? What it's for, and what has to be true at the end.", GOLD)], 2)
    g += s
    y += 18
    for q, a, b, d, c in [("Who's out there?", "RFI", "Request for information", "Back comes: what's possible", TEAL), ("I know just what I want", "RFQ", "Request for quotation", "Back comes: a price", NAVY), ("How would you do it?", "RFP", "Request for proposal", "Back comes: a way, and a price", RUST)]:
        ls = wrapw(q, 158, 22, True)
        g += rect(30, y, 184, 112, TINT[c], TINT[c], 0) + T(44, y + 64 - (len(ls) - 1) * 14, ls, 22, fill=INK, lh=28) + arrow(218, y + 56, 246, y + 56, c, 5, 17)
        g += rect(252, y, 358, 112, "#ffffff", c, 4) + T(268, y + 38, a, 27, fill=c) + small(268, y + 68, b, fill=INK, size=22) + small(268, y + 97, d, size=21)
        y += 122
    s, y = note(y + 2, "Decide how you'll choose, and put a weight on each part, before you open anything.", 23)
    return done(g + s, y)


@dia("c9-bids", 9, 2, 2, "Diagram: Scoring three bids",
     "A table for a playground. Three things to judge, with weights set beforehand: skill times 5, price times 3, time times 2. Firm A, 40 thousand: skill 4, price 4, time 3, which is 20 plus 12 plus 6, 38. Firm B, 42 thousand: skill 5, price 3, time 4, which is 25 plus 9 plus 8, 42. Firm C, 19 thousand: skill 2, price 5, time 2, which is 10 plus 15 plus 4, 29. Your own estimate was 41 thousand, so C's price is far below everybody. "
     "Ring them and go through what they think they're bidding for, before you accept it or throw it out.",
     "Weighted proposal evaluation 38, 42, 29; independent estimate; query an abnormally low offer.", "ch09 S1[3], S2[2] and exam note; numbers ours, computed")
def c9_bids():
    w = [5, 3, 2]
    B = {"Firm A": ([4, 4, 3], "$40k", TEAL), "Firm B": ([5, 3, 4], "$42k", GRND), "Firm C": ([2, 5, 2], "$19k", RUST)}
    tot = {k: sum(a * b for a, b in zip(v[0], w)) for k, v in B.items()}
    assert list(tot.values()) == [38, 42, 29]
    g, y = title("Scoring three bids")
    X = [206, 344, 482]
    g += T(46, y + 30, "Weight first", 21, fill=NAVY)
    for x, (n, (m_, p, c)) in zip(X, B.items()):
        g += rect(x, y, 128, 74, c, c, 0, 9) + T(x + 64, y + 32, n, 22, "middle", "#ffffff") + T(x + 64, y + 61, p, 22, "middle", "#ffffff", 400)
    y += 84
    for i, a in enumerate(["Skill", "Price", "Time"]):
        g += rect(30, y, 166, 56) + T(46, y + 37, a, 22) + T(182, y + 37, f"x {w[i]}", 23, "end", NAVY)
        for x, (n, (m_, p, c)) in zip(X, B.items()):
            g += rect(x, y, 128, 56) + T(x + 64, y + 37, f"{m_[i]} : {m_[i] * w[i]}", 23, "middle", c)
        y += 64
    g += T(182, y + 38, "Add up", 23, "end")
    for x, (n, (m_, p, c)) in zip(X, B.items()):
        g += rect(x, y, 128, 56, c, c, 0, 9) + T(x + 64, y + 39, str(tot[n]), 29, "middle", "#ffffff")
    y += 68
    g += small(320, y + 14, "In each box: the mark out of 5, then the mark times the weight", "middle")
    s, y = full(y + 32, "Your own estimate was $41,000", "So what does Firm C know that nobody else does? Ring them and go through it, before you accept it or throw it out.", RUST)
    s2, y = note(y + 14, "Everybody bidding hears the same answers, on the same day, in writing.", 23)
    return done(g + s + s2, y)


@dia("c9-risk", 9, 3, 6, "Diagram: Who lies awake?",
     "A bar with the seller at one end and the buyer at the other, showing who carries the risk of it costing more. At the seller's end, fixed price: one number, for work a stranger could price. Sixty chairs by June. In the middle, time and materials: so much an hour, for something small, urgent or open ended. Put a ceiling on it. At the buyer's end, cost reimbursable: what it costs them, and a fee on top, for work nobody can pin down, like research. "
     "Then two kinds of fee: an incentive fee follows a formula against a target, an award fee is the buyer's judgment.",
     "Cost risk by contract family; fee types.", "ch09 S3[1] to S3[6] and exam note")
def c9_risk():
    g, y = title("Who lies awake?")
    g += f'<path d="M30 {y + 96}L610 {y + 20}V{y + 96}Z" fill="{RUST}" opacity=".85"/><path d="M30 {y + 20}H610L30 {y + 96}Z" fill="{TEAL}" opacity=".85"/>'
    g += T(48, y + 58, "Seller", 26, fill="#ffffff") + T(592, y + 82, "Buyer", 26, "end", "#ffffff") + T(320, y + 8, "Who pays if it costs more?", 22, "middle", INK2)
    y += 112
    s, y = grid(y, [("Fixed price", ["The seller says a number and that's the number"], TEAL), ("Time and materials", ["So much an hour, and whatever the parts come to"], GOLD), ("Cost reimbursable", ["What it costs them, and a fee on top"], RUST)], 3, size=21, hsize=22, stripe=False)
    g += s
    for x, c in ((122, TEAL), (320, GOLD), (518, RUST)):
        g += arrow(x, y + 4, x, y + 32, c, 5, 17)
    s, y = grid(y + 38, [(None, ["A stranger could price it", "Sixty chairs, by June"], TEAL), (None, ["Small, urgent or open ended", "Put a ceiling on it"], GOLD), (None, ["Nobody can say how much there is to do", "Look at their books"], RUST)], 3, size=21, stripe=False)
    g += s
    s, y = grid(y + 16, [("Incentive fee", "Follows a formula, against a target", NAVY), ("Award fee", "The buyer judges how well it went", NAVY)], 2, size=22)
    s2, y = note(y + 14, "You can mix them. Fix what you both know, and share what you don't.", 23)
    return done(g + s + s2, y)


@dia("c9-fpif", 9, 4, 3, "Diagram: Thirty thousand over. Who pays?",
     "A boat shed on a fixed price incentive fee contract. Target cost 200 thousand, target fee 20, so the target price is 220. The split's 60/40 with the buyer's share first, and the ceiling's 244. It comes in at 230, which is 30 over. The bar for the 30 is cut into 18 for the buyer and 12 for the seller. The buyer pays 220 plus 18, which is 238. The seller's fee is 20 less 12, which is 8. Check: 238 less 230 is 8.",
     "FPIF: overrun 30; buyer 60 percent = 18; price 238; seller fee 8; ceiling not reached.", "ch09 S4[1] to S4[3]; recomputed")
def c9_fpif():
    tc, tf, sh, ce, ac = 200, 20, .6, 244, 230
    ov = ac - tc
    assert ov * sh == 18 and tc + tf + ov * sh == 238 and 238 < ce and 238 - ac == 8 and tf - ov * .4 == 8
    g, y = title("Thirty thousand over. Who pays?")
    s, y = grid(y, [("Target cost", "200", TEAL), ("Target fee", "20", GRND), ("Target price", "220", NAVY)], 3, size=28, stripe=False)
    s2, y = grid(y + 10, [("The split, buyer first", "60/40", GOLD), ("Ceiling", "244: the most you'll pay", RUST)], 2, size=23)
    g += s + s2
    y += 20
    g += T(30, y + 16, "It cost 230 to build", 24)
    g += rect(30, y + 30, 400, 62, TEAL, TEAL, 0, 5) + T(230, y + 69, "200 they'd planned", 23, "middle", "#ffffff") + rect(436, y + 30, 174, 62, RED, RED, 0, 5) + T(523, y + 69, "30 over", 23, "middle", "#ffffff")
    g += line(436, y + 96, 60, y + 130, RED, 3) + line(610, y + 96, 580, y + 130, RED, 3)
    g += rect(60, y + 132, 312, 62, GOLD, GOLD, 0, 5) + T(216, y + 171, "Buyer: 60 percent, 18", 23, "middle", "#ffffff") + rect(376, y + 132, 204, 62, NAVY, NAVY, 0, 5) + T(478, y + 171, "Seller: 12", 23, "middle", "#ffffff")
    s, y = grid(y + 212, [("The buyer pays", ["220 + 18 = 238", "Under the ceiling, so that's it"], GOLD), ("The seller keeps", ["20 - 12 = 8", "Check: 238 - 230 = 8"], NAVY)], 2, size=22)
    s2, y = note(y + 14, "It hurts them both. That's the idea. (Thousands of dollars)", 22)
    return done(g + s + s2, y)


@dia("c9-pta", 9, 4, 5, "Diagram: The point of total assumption",
     "A graph for the boat shed. Along the bottom is what it costs to build, from 200 to 260 thousand. Up the side is what the buyer pays. The buyer's line climbs from 220 at a cost of 200 until it reaches the ceiling of 244 at a cost of 240, and then it's flat. The corner is the point of total assumption. A dotted line shows the cost itself. The gap between them is the seller's fee: 20 at a cost of 200, 4 at 240, nothing at 244, and after that they're losing money. "
     "The sum: ceiling less target price, 244 less 220, is 24. Over the buyer's share, 0.6, is 40. Plus the target cost, 200, is 240.",
     "PTA = (244-220)/0.6 + 200 = 240; fee 4 at 240, 0 at 244.", "ch09 S4[4], S4[5] and exam note; recomputed")
def c9_pta():
    price = lambda c: min(220 + (c - 200) * .6, 244)
    assert round((244 - 220) / .6 + 200) == 240 and round(price(240)) == 244 and round(price(240) - 240) == 4 and price(244) - 244 == 0
    g, y = title("The point of total assumption")
    b = y + 300
    X = lambda c: 96 + (c - 200) * 8.2
    Y = lambda p: b - (p - 196) * 4.4
    g += line(X(200), b, X(262), b, INK, 4) + line(X(200), b, X(200), y + 6, INK, 4)
    g += f'<path d="M{X(200)} {Y(220):.0f}L{X(240)} {Y(244):.0f}L{X(244)} {Y(244):.0f}L{X(200)} {Y(200):.0f}Z" fill="{TINT[GRND]}"/><path d="M{X(244)} {Y(244):.0f}H{X(260)}V{Y(260):.0f}Z" fill="{TINT[RED]}"/>'
    g += f'<path d="M{X(200)} {Y(220):.0f}L{X(240)} {Y(244):.0f}H{X(260)}" fill="none" stroke="{NAVY}" stroke-width="7"/><path d="M{X(200)} {Y(200):.0f}L{X(260)} {Y(260):.0f}" stroke="{RUST}" stroke-width="5" stroke-dasharray="11 8"/>'
    g += dot(round(X(240)), round(Y(244)), 13, "#ffffff", RED, 6) + line(X(240), Y(244) + 14, X(240), b, RED, 3)
    for c in (200, 220, 240, 260):
        g += small(X(c), b + 30, str(c), "middle", INK)
    for p in (200, 220, 244):
        g += small(X(200) - 10, Y(p) + 8, str(p), "end", INK)
    g += T(X(214), Y(238), "The buyer pays", 22, "middle", NAVY) + T(X(219), Y(209), "It costs", 22, "start", RUST) + T(X(209), Y(217), "Seller's fee", 21, "middle", GRND) + T(X(258), Y(236), "A loss", 21, "end", RED) + T(X(236), Y(251), "Here: 240", 22, "end", RED)
    y = b + 48
    s, y = note(y, ["(Ceiling - target price) / buyer's share + target cost", "(244 - 220) / 0.6 + 200 = 240"], 22, fill=NAVY, color="#ffffff")
    s2, y = full(y + 12, "What's left for the seller?", ["At 200: 20", "At 240: 4", "At 244: nothing, and then they're losing money"], RUST, 22)
    s3, y = note(y + 14, "Use the buyer's share. And talk to them before they get there.", 23)
    return done(g + s + s2 + s3, y)


@dia("c9-master", 9, 5, 1, "Diagram: The big one stays in the drawer",
     "At the top is a master agreement: the law, the rates, who owns what. It hardly ever changes. Under it hang small work orders, one for each piece of a museum's audio guide. Room one: done, visitors liked it. Room two: being made now. Room three: not ordered yet, with a dotted outline. If they don't like it, you stop, and you've bought one room. Below are ways to buy agile work: a fixed price for each piece, the team by the month, a ceiling on the lot, a new idea in for one the same size out, and stopping early for a fee you've agreed.",
     "Master agreement with work orders; agile contract forms.", "ch09 S5[1], S5[2] and exam note")
def c9_master():
    g, y = title("The big one stays in the drawer")
    g += rect(110, y, 420, 116, NAVY, NAVY, 0, 12) + T(320, y + 42, "Master agreement", 27, "middle", "#ffffff") + T(320, y + 78, "The law, the rates, who owns what", 22, "middle", "#ffffff", 400) + T(320, y + 104, "Hardly ever changes", 21, "middle", "#ffffff", 400)
    g += line(320, y + 116, 320, y + 140, INK2, 4) + line(122, y + 140, 518, y + 140, INK2, 4)
    for i, (a, b, c, d) in enumerate([("Room 1", ["Done. They", "liked it."], GRND, None), ("Room 2", ["Being made", "now"], TEAL, None), ("Room 3", ["Not ordered", "yet"], INK2, "9 7")]):
        x = 30 + i * 197
        g += line(x + 93, y + 140, x + 93, y + 160, INK2, 4) + rect(x, y + 160, 186, 140, "#ffffff", c, 4, 10, d) + T(x + 93, y + 196, a, 24, "middle", c) + small(x + 93, y + 228, b, "middle", INK, 22, lh=28) + T(x + 93, y + 286, "Work order", 21, "middle", INK2, 400)
    s, y = note(y + 316, "They don't like it? You've bought one room.", 24)
    g += s
    s, y = full(y + 14, "Other ways to buy when it'll change", ["A fixed price for each piece, or each story", "The team for a month, on what matters most", "A not to exceed: a ceiling on the whole lot", "A new idea in, one the same size out", "Stop early, for a fee you both agreed at the start"], TEAL, 22)
    s2, y = note(y + 14, "Look at each piece while there's still time to say something.", 23)
    return done(g + s + s2, y)


@dia("c9-batna", 9, 6, 1, "Diagram: What if there's no deal?",
     "A price line for buying a van, from 4 to 10 thousand. Your best alternative is a van down the road at 8, so you won't go past 8. That's your limit, and it comes from your BATNA, the best alternative to a negotiated agreement. The seller's got an offer of 6 already, so they won't go under 6. Between 6 and 8 is where a deal can happen. If you'd sold your old van that morning and had nothing to fall back on, there'd be no limit at all, and that's how you pay more than they're asking.",
     "BATNA sets the reservation point; zone of possible agreement between the two limits. Own numbers.", "ch09 S6[1] and terms")
def c9_batna():
    g, y = title("What if there's no deal?")
    X = lambda v: 60 + (v - 4) * 86
    b = y + 150
    g += rect(X(6), b - 44, X(8) - X(6), 44, GRND, GRND, 0, 0) + T(X(7), b - 14, "A deal", 23, "middle", "#ffffff") + line(X(4), b, X(10), b, INK, 5)
    for v in range(4, 11):
        g += line(X(v), b - 6, X(v), b + 8, INK, 3) + small(X(v), b + 34, str(v), "middle", INK)
    g += small(X(4) - 14, b + 66, "thousand dollars", fill=INK2)
    g += line(X(8), b - 100, X(8), b, TEAL, 6) + arrow(X(4.2), b - 84, X(8) - 8, b - 84, TEAL, 5, 17) + T(X(8) + 10, b - 116, ["Your limit: 8", "There's a van down", "the road at 8"], 21, "start", TEAL, lh=26)
    g += line(X(6), b + 42, X(6), b + 104, RUST, 6) + T(X(6) + 12, b + 72, "Their limit: 6", 21, "start", RUST) + small(X(6) + 12, b + 98, "They've got an offer of 6", "start", INK)
    y = b + 122
    s, y = full(y, "BATNA", "Best alternative to a negotiated agreement. It's what you'll do if you can't agree. Work yours out first, and make it as good as you can.", TEAL, 22)
    s2, y = grid(y + 14, [("Then you know your limit", "The worst deal that's still better. Don't go past it, however nice they are.", NAVY), ("Have a guess at theirs", "What'll they do if you walk away?", RUST)], 2)
    s3, y = note(y + 14, "Sold the old van that morning? Then you've got no alternative, and you'll pay for it.", 22)
    return done(g + s + s2 + s3, y)


@dia("c9-interests", 9, 6, 2, "Diagram: The say and the why",
     "Two people over a house sale. On top is what they say, their positions. The seller says ten thousand more. The buyer says not a penny more. Those clash. Underneath is why, their interests. The seller's got to be out by the first of the month and has nowhere to put the piano. The buyer has a garage, and doesn't mind when they move. Those fit together, so there's a deal: out by the first, and the piano goes in the garage. "
     "Below: list your concessions, and don't hand one over for nothing.",
     "Positions against interests; win-win; concessions traded.", "ch09 S6[2] to S6[4]; buyer's line ours")
def c9_interests():
    g, y = title("The say and the why")
    g += person(170, y + 84, RUST, 1.4) + person(470, y + 84, TEAL, 1.4) + T(320, y + 42, ["Selling, and", "buying"], 21, "middle", INK2, lh=26)
    y += 98
    g += T(320, y + 16, "Positions: what they say", 23, "middle")
    for x, a, c in [(30, "Ten thousand more!", RUST), (340, "Not a penny more!", TEAL)]:
        g += rect(x, y + 30, 270, 66, c, c, 0, 10) + T(x + 135, y + 71, a, 23, "middle", "#ffffff")
    g += f'<path d="M312 {y + 38}l16 14l-14 12l16 14l-14 14" fill="none" stroke="{RED}" stroke-width="5"/>'
    y += 110
    g += T(170, y + 22, "Why?", 24, "middle", RUST) + T(470, y + 22, "Why?", 24, "middle", TEAL) + arrow(120, y + 2, 120, y + 32, RUST, 5, 16) + arrow(420, y + 2, 420, y + 32, TEAL, 5, 16)
    g += T(320, y + 60, "Interests: the reason underneath", 23, "middle")
    s, y = grid(y + 74, [(None, ["Out by the first", "Nowhere for the piano"], RUST), (None, ["Has a garage", "Any day will do"], TEAL)], 2, size=22)
    g += s + arrow(320, y + 4, 320, y + 34, GRND, 6, 18)
    s, y = note(y + 40, "Out by the first, and the piano goes in the garage.", 24, fill="#dcefe3")
    s2, y = grid(y + 14, [("Win-win", "Good for both. You've got to work with them afterwards.", GRND), ("Concessions", "You can have the old one, if you'll fit the new one. Never for nothing.", GOLD)], 2)
    s3, y = note(y + 14, "Know who on your side can say yes, and up to what. Write it down the same day.", 22)
    return done(g + s + s2 + s3, y)


@dia("c9-mismatch", 9, 7, 3, "Diagram: The leaflet's for the other one",
     "Two hundred beakers have come with a leaflet that says they're safe for babies. The leaflet shows a beaker with a lid. The beakers haven't got lids. So the proof doesn't match the item, and that's no proof. Four steps. One, put them to one side with a label on. Two, find out how many. Three, say what'd happen if you used them anyway: somebody hurt, a fine, the work stopped, a name nobody trusts. Four, take it to whoever owns the rule. "
     "They can say put it right, send it back or go ahead. You can't let yourself off, and the seller can't either.",
     "Noncompliance: match certificate to item, quarantine, extent, consequences, requirement owner decides.", "ch09 S7[1] to S7[4] and exam note")
def c9_mismatch():
    g, y = title("The leaflet's for the other one")
    def cup(x, yy, c, lid):
        return f'<path d="M{x - 34} {yy - 78}h68l-10 78h-48z" fill="#ffffff" stroke="{c}" stroke-width="5"/>' + (f'<path d="M{x - 40} {yy - 80}h80v-14h-80zM{x - 10} {yy - 94}h20v-16h-20z" fill="{c}"/>' if lid else "")
    g += rect(50, y, 240, 176, "#fffdf6", GOLD, 4, 6) + T(170, y + 32, "Safe for babies", 22, "middle", GRND) + cup(170, y + 160, GOLD, True)
    g += rect(350, y, 240, 176, "#ffffff", TEAL, 4, 6) + T(470, y + 32, "What's in the box", 22, "middle", TEAL) + cup(470, y + 160, TEAL, False)
    g += T(320, y + 106, "?", 44, "middle", RED)
    s, y = note(y + 190, "Proof that doesn't match the thing is no proof.", 23, fill="#f8dcd5")
    g += s
    s, y = flow(y + 14, [("1. Put them to one side", "With a label on, so nobody uses one by accident.", RED), ("2. How many?", "Find out how far it goes.", TEAL), ("3. What'd happen if we used them?", "Somebody hurt, a fine, the work stopped, a name nobody trusts.", TEAL), ("4. Take it to whoever owns the rule", "Put it right, send it back, or make a case. They decide.", GRND)], gap=26, size=22)
    s2, y = note(y + 14, "You can't let yourself off. Nor can the seller.", 23)
    return done(g + s + s2, y)


@dia("c9-claim", 9, 8, 7, "Diagram: Was it extra or not?",
     "A ladder for a claim, from the bottom up. First, read the contract and the records. Then talk it out, because it's quickest and cheapest. Then mediation: somebody neutral helps you both find an answer, and they can't make you take it. Then arbitration: somebody neutral decides, and mostly you're stuck with it. At the top, court. The contract usually tells you which rung comes first. "
     "Below are two ways of stopping a contract. For convenience: the buyer doesn't need it any more, and pays for what's been done. For cause: one side hasn't kept its promises, and there's often a written warning first.",
     "Claims administration ladder; termination for convenience and for cause.", "ch09 S8[6], S8[7] and exam note")
def c9_claim():
    g, y = title("Was it extra or not?")
    t = y
    g += line(62, t, 62, t + 484, "#8a6a45", 10) + line(116, t, 116, t + 484, "#8a6a45", 10)
    for i, (a, b, c) in enumerate([("5. Court", "Last, slowest and dearest", RED), ("4. Arbitration", "Somebody neutral decides for you", RUST), ("3. Mediation", "Somebody neutral helps. They can't make you", GOLD), ("2. Talk it out", "Quickest and cheapest", TEAL), ("1. The contract and the records", "What does it say? Who kept the letters?", GRND)]):
        yy = t + i * 98
        g += line(62, yy + 44, 116, yy + 44, "#8a6a45", 9) + rect(140, yy, 470, 88, "#ffffff", c, 3) + T(158, yy + 37, a, 24, fill=c) + small(158, yy + 69, b, fill=INK)
    g += arrow(36, t + 440, 36, t + 30, INK2, 5, 17)
    s, y = grid(t + 504, [("Stop for convenience", "The buyer doesn't need it any more, and pays for what's been done.", NAVY), ("Stop for cause", "One side hasn't kept its promises. There's often a written warning first.", RED)], 2)
    s2, y = note(y + 14, "Read the clause, ring whoever looks after contracts, and put it in writing. It's never your first move.", 22)
    return done(g + s + s2, y)


@dia("c9-close", 9, 9, 3, "Diagram: Two questions before you close it",
     "New ticket machines for a car park. First question: did they deliver what the agreement says? Yes. Nine machines, on time, and they work. Second: did it do what we bought it for? No. The queue's the same, because the exit's narrow. That isn't the seller's fault, so pay them, and say so before somebody orders nine more. Then the closing list: accepted in writing, claims settled, last bill paid, anything borrowed sent home, how the seller did, and it's all filed.",
     "Verify contract objectives as well as deliverables; contract closure steps.", "ch09 S9[1], S9[3] and exam note")
def c9_close():
    g, y = title("Two questions before you close it")
    for a, b, c, k in [("Did they deliver what it says?", "Nine ticket machines, on time, and they work.", GRND, 1), ("Did it do what we bought it for?", "The queue's the same. The exit's too narrow.", RED, 0)]:
        g += rect(30, y, 580, 100, "#ffffff", c, 4, 12) + (tick(68, y + 50, c, 8) if k else cross(68, y + 50, c, 8)) + T(104, y + 42, a, 24, fill=c) + small(104, y + 76, b, fill=INK, size=22)
        y += 110
    s, y = full(y, "So what do you do?", ["Pay the seller. They've kept their side", "Say it didn't work, before somebody orders nine more"], NAVY, 22)
    g += s
    y += 16
    g += rect(30, y, 580, 270, "#fffdf6", GOLD, 4, 8) + T(320, y + 40, "Closing the contract", 25, "middle", GOLD)
    for i, a in enumerate(["Everything accepted, in writing", "Claims settled", "The last bill paid", "Anything borrowed gone home", "How the seller did, the good and the bad", "Filed where the next buyer'll find it"]):
        g += tick(66, y + 68 + i * 34, GRND) + small(92, y + 76 + i * 34, a, fill=INK, size=22)
    s, y = note(y + 284, "Something still odd? Write that down too. You can still close.", 23)
    return done(g + s, y)


# ================================================================ Chapter 10
@dia("c10-grade", 10, 0, 4, "Diagram: Fancy isn't the same as good",
     "Four chairs in a square. Grade goes up the side: how fancy it is. Quality goes along the bottom: how well it does what it's meant to. A plain chair that wobbles: low grade, low quality. A plain wooden chair that never wobbles: low grade, high quality, and nothing's wrong with that. A gold chair that falls over: high grade, low quality, and a lot's wrong with that. A gold chair that stands firm: high in both. Low quality's always a problem. Low grade might be just what was asked for.",
     "Quality against grade.", "ch10 S0[4] and terms")
def c10_grade():
    g, y = title("Fancy isn't the same as good")
    def chair(x, yy, c, tilt):
        p = f'<path d="M-30 -92v92M-30 -40h60M30 -40v40M-30 -88h8v44h-8z" fill="none" stroke="{c}" stroke-width="9" stroke-linecap="round"/>'
        return f'<g transform="translate({x} {yy}) rotate({tilt})">{p}</g>'
    for x, yy, c, t, a, col in [(76, 0, GOLD, -14, "Falls over. Fix it.", RED), (348, 0, GOLD, 0, "Fancy and sound", GRND), (76, 198, "#8a6a45", -14, "Wobbles. Fix it.", RED), (348, 198, "#8a6a45", 0, "Plain and sound. Fine!", GRND)]:
        g += rect(x, y + yy, 262, 188, TINT[col], col, 3, 10) + chair(x + 130, y + yy + 128, c, t) + T(x + 131, y + yy + 170, a, 22, "middle", col)
    g += f'<g transform="translate(52 {y + 194}) rotate(-90)">' + T(0, 0, "Grade: how fancy", 23, "middle") + '</g>' + arrow(64, y + 382, 64, y + 6, INK2, 4, 15)
    g += arrow(76, y + 402, 608, y + 402, INK2, 4, 15) + T(342, y + 432, "Quality: does it do what it's meant to?", 23, "middle")
    s, y = grid(y + 452, [("Low quality", "Always a problem", RED), ("Low grade", "Might be just what they asked for", GRND)], 2, size=22)
    return done(g + s, y)


@dia("c10-qaqc", 10, 1, 1, "Diagram: The recipe or the loaf?",
     "A bakery in two halves. Quality assurance looks at how you're doing the job. Is the recipe right? Is anybody following it? Are the scales telling the truth? A quality audit belongs here: somebody who doesn't bake here comes and looks. Quality control looks at what came out. Weigh the loaf. Is it between 780 and 820 grams? Is it hollow when you knock? "
     "An arrow goes back from control to assurance. The same bad loaf keeps coming, even though you catch it each time? Then look at the process.",
     "QA is process focused, audits included; QC is product focused; recurring defect points to the process.", "ch10 S0[1], S1[1], S1[2] and exam note")
def c10_qaqc():
    g, y = title("The recipe or the loaf?")
    for x, a, b, c, ls in [(30, "Assurance", "How you're doing the job", TEAL, ["Is the recipe right?", "Does anybody follow it?", "Do the scales tell", "the truth?"]), (330, "Control", "What came out", GOLD, ["Is it 780 to 820", "grams?", "Does it sound hollow?", "Any big holes?"])]:
        g += rect(x, y, 280, 330, "#ffffff", c, 4, 14) + T(x + 140, y + 40, a, 27, "middle", c) + small(x + 140, y + 70, b, "middle", INK, 22)
        if c == TEAL:
            g += rect(x + 96, y + 88, 88, 104, "#fffdf6", c, 4, 4) + "".join(line(x + 110, y + 112 + k * 18, x + 168, y + 112 + k * 18, c, 4) for k in range(4))
        else:
            g += f'<path d="M{x + 74} {y + 186}v-40a66 48 0 0 1 132 0v40z" fill="#c98f4e" stroke="#8a5a2a" stroke-width="5"/>' + "".join(f'<path d="M{x + 104 + k * 30} {y + 124}l14 20" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/>' for k in range(3))
        g += small(x + 140, y + 224, ls, "middle", INK, 22, lh=29)
    g += poly_arrow([(470, y + 334), (470, y + 368), (170, y + 368), (170, y + 336)], RED, 6, 19) + T(320, y + 398, "The same bad loaf, over and over?", 23, "middle", RED)
    s, y = grid(y + 416, [("Quality audit", "Somebody who doesn't bake here looks at whether you do what you said. That's assurance.", TEAL), ("In the exam", "Process, it's assurance. Product, it's control.", NAVY)], 2)
    return done(g + s, y)


@dia("c10-hold", 10, 1, 3, "Diagram: Look before the plaster goes on",
     "Four steps in a row for a wall: pipes, then a stop sign, then plaster, then paint. The stop is a hold point. Somebody with a name has to look at the pipes and say yes before the plaster goes on, because after that you'd need a hammer. Put hold points where the next step would hide something, or where it's very dear to go back. Below, how much to look at: sampling. For plain screws, test a handful. For the ones that hold a child's seat, a lot more. If they've all been right, look at fewer. If two of the last five were wrong, look at more.",
     "Inspection placement, hold points and statistical sampling scaled to consequence and results.", "ch10 S1[3], S1[4], S1[6]")
def c10_hold():
    import math as m
    g, y = title("Look before the plaster goes on")
    for x, a, c in [(30, "Pipes", TEAL), (356, "Plaster", NAVY), (492, "Paint", NAVY)]:
        g += rect(x, y + 34, 118, 76, c, c, 0, 8) + T(x + 59, y + 80, a, 23, "middle", "#ffffff")
    pts = " ".join(f"{252 + 62 * m.cos(m.radians(22.5 + 45 * k)):.0f},{y + 72 + 62 * m.sin(m.radians(22.5 + 45 * k)):.0f}" for k in range(8))
    g += f'<polygon points="{pts}" fill="{RED}"/>' + T(252, y + 64, ["Hold", "point"], 24, "middle", "#ffffff", lh=30)
    g += arrow(150, y + 72, 188, y + 72, INK2, 5, 17) + arrow(316, y + 72, 352, y + 72, INK2, 5, 17) + arrow(476, y + 72, 490, y + 72, INK2, 4, 12)
    s, y = note(y + 152, "Stop. Somebody with a name looks, and says yes.", 23, fill="#f8dcd5")
    s2, y = grid(y + 14, [("Put one where", ["The next step would hide something", "It's very dear to go back"], RED), ("How many to look at?", ["Plain screws: a handful", "Screws in a child's car seat: a lot more"], TEAL)], 2)
    s3, y = grid(y + 14, [("Forty right in a row", "Look at fewer.", GRND), ("Two of the last five wrong", "Look at more, and ask what's different.", RUST)], 2, size=22)
    s4, y = note(y + 14, "Testing some to judge the lot is statistical sampling.", 23)
    return done(g + s + s2 + s3 + s4, y)


@dia("c10-coq", 10, 2, 1, "Diagram: The cost of quality",
     "Four boxes in two pairs. The cost of conformance is what you spend to get it right. Prevention: training, good tools, a procedure that makes sense. Appraisal: looking at it, with tests, inspections and audits. The cost of nonconformance is what you spend because it was wrong. Internal failure: you find it first, so you do it again or bin it. External failure: they find it, so it's refunds, repairs, lawyers and people telling their friends. "
     "Below, a mistake gets dearer the later it's found: on the drawing it's a rubber and a minute, once it's cut it's a sheet of steel, in somebody's house it's a van and two men. So spend early.",
     "Cost of quality four categories; conformance against nonconformance; cost escalates with time to detect.", "ch10 S2[1], S2[2] and exam note")
def c10_coq():
    g, y = title("The cost of quality")
    g += T(30, y + 14, "To get it right: cost of conformance", 23, fill=GRND)
    s, y = grid(y + 26, [("Prevention", ["Training", "Good tools", "A procedure that makes sense"], GRND), ("Appraisal", ["Tests", "Inspections", "Audits"], TEAL)], 2, size=22)
    g += s + T(30, y + 42, "Because it was wrong: nonconformance", 23, fill=RED)
    s, y = grid(y + 54, [("Internal failure", ["You found it", "Do it again", "Or bin it"], GOLD), ("External failure", ["They found it", "Refunds, repairs, lawyers", "People tell their friends"], RED)], 2, size=22)
    g += s + T(30, y + 44, "One wrong measurement. When's it found?", 23)
    b = y + 186
    for i, (h, a, c) in enumerate([(18, ["On the drawing:", "a minute"], GRND), (54, ["Once it's cut:", "a sheet of steel"], GOLD), (116, ["In their house:", "a van, two men"], RED)]):
        x = 30 + i * 200
        g += rect(x, b - h, 180, h, c, c, 0, 4) + small(x + 90, b + 28, a, "middle", INK, lh=26)
    g += line(24, b, 616, b, INK, 4)
    s, y = note(b + 70, "The money's best spent early, and mostly on prevention.", 23)
    return done(g + s, y)


@dia("c10-seven", 10, 3, 4, "Diagram: Seven heads in a row",
     "A control chart of twelve pots of tea with the mean at 80 degrees and control limits at 74 and 86. The first five go up and down: 81, 78, 82, 79 and 78. The next seven are all above the middle: 81, 83, 82, 81, 84, 82 and 83. Every one's inside the limits, and it's still out of control, because seven in a row on one side means something's changed. Three signs side by side. Bouncing about inside: common cause, leave it alone. "
     "One outside: a special cause, stop and find it. Seven on one side: find what's changed.",
     "Rule of seven worked on own data; common against special cause.", "ch10 S3[1] to S3[4] and exam note")
def c10_seven():
    v = [81, 78, 82, 79, 78, 81, 83, 82, 81, 84, 82, 83]
    assert all(74 < k < 86 for k in v) and all(k > 80 for k in v[5:]) and len(v[5:]) == 7 and v[4] < 80
    g, y = title("Seven heads in a row")
    X = lambda i: 104 + i * 43
    Y = lambda k: y + 140 - (k - 80) * 18
    g += f'<rect x="{X(5) - 18}" y="{Y(85)}" width="{6 * 43 + 36}" height="{Y(80) - Y(85)}" rx="8" fill="{TINT[RED]}"/>'
    for k, a, c in [(86, "86", RUST), (80, "80", INK2), (74, "74", RUST)]:
        g += f'<path d="M84 {Y(k)}H600" stroke="{c}" stroke-width="4"' + (' stroke-dasharray="11 8"' if k != 80 else "") + '/>' + T(74, Y(k) + 8, a, 21, "end", c)
    g += '<path d="M' + "L".join(f"{X(i)} {Y(k)}" for i, k in enumerate(v)) + f'" fill="none" stroke="{TEAL}" stroke-width="5"/>'
    for i, k in enumerate(v):
        g += dot(X(i), Y(k), 9, RED if i > 4 else TEAL)
    g += T(X(8), Y(80) + 34, "Seven on one side", 22, "middle", RED) + small(100, Y(86) - 12, "Control limit", fill=RUST) + small(100, Y(74) + 28, "Control limit", fill=RUST) + small(600, Y(74) + 28, "Degrees, 12 pots of tea", "end")
    s, y = grid(Y(74) + 48, [("Bouncing about inside", "Common cause. Leave it alone.", GRND), ("One outside", "Special cause. Stop and find it.", RED), ("Seven on one side", "Something's changed. Find out what.", RED)], 3, size=21, hsize=22, stripe=False)
    s2, y = note(y + 14, "All twelve are inside the limits, and it's still out of control.", 23)
    return done(g + s + s2, y)


@dia("c10-limits", 10, 3, 5, "Diagram: Whose limits are they?",
     "Two small charts of loaf weights. Red solid lines are the specification, what the customer'll take: 780 to 820 grams. Dashed blue lines are the control limits, what this oven does, worked out from its own results. In the first, the oven's steady between 826 and 838, and every loaf's outside the specification. In control, and no use to anybody. In the second, the control limits are 792 to 808 and the last loaf's at 812. "
     "It's still good enough to sell, but it's out of control, and that's the best time to know.",
     "Control limits against specification limits; in control but out of spec, and the reverse. Own data.", "ch10 S3[5], S0[1] and exam note")
def c10_limits():
    g, y = title("Whose limits are they?")
    A = [832, 829, 834, 831, 828, 835, 832, 830]
    B = [799, 802, 797, 801, 803, 798, 804, 812]
    assert all(826 < v < 838 for v in A) and all(v > 820 for v in A) and all(780 < v < 820 for v in B) and B[-1] > 808 and all(792 < v < 808 for v in B[:-1])
    for v, lo, hi, t, d, c in [(A, 826, 838, "Steady, and too big", "In control, and no use to anybody", RED), (B, 792, 808, "Fine to sell, and wandering", "Out of control. The best time to know.", GOLD)]:
        g += rect(30, y, 580, 262, "#ffffff", c, 4, 12) + T(50, y + 36, t, 24, fill=c)
        Y = lambda k: y + 200 - (k - 776) * 2.35
        g += f'<rect x="100" y="{Y(820):.0f}" width="350" height="{Y(780) - Y(820):.0f}" fill="{TINT[GRND]}"/>'
        for k in (780, 820):
            g += line(100, Y(k), 450, Y(k), RED, 4) + small(92, Y(k) + 8, str(k), "end", RED)
        for k in (lo, hi):
            g += f'<path d="M100 {Y(k):.0f}H450" stroke="{NAVY}" stroke-width="4" stroke-dasharray="10 7"/>'
        g += small(458, Y(hi) + 8, "This oven", fill=NAVY) + (small(458, Y(800) + 8, "The customer", fill=GRND) if lo > 820 else small(458, Y(780) + 4, "The customer", fill=RED))
        g += '<path d="M' + "L".join(f"{122 + i * 44} {Y(k):.0f}" for i, k in enumerate(v)) + f'" fill="none" stroke="{TEAL}" stroke-width="4"/>' + "".join(dot(122 + i * 44, round(Y(k)), 8, RED if not lo < k < hi else TEAL) for i, k in enumerate(v))
        g += T(50, y + 244, d, 22, fill=INK)
        y += 274
    s, y = grid(y, [("Control limits", "What it does. They come out of its own history.", NAVY), ("Specification", "What the customer or the rule'll take.", RED)], 2, size=22)
    return done(g + s, y)


@dia("c10-whys", 10, 4, 1, "Diagram: Ask why about the answer",
     "Steps going down, like stairs into a cellar. The parcels go out late. Why? They're packed late. Why? The tape runs out. Why? Nobody orders it till it's gone. That's the root cause, the thing you'd change so it didn't come back, and it hasn't got anything to do with anybody being slow. Shouting at the packers is only mopping up under a leak. Ordering a new roll when there's one left is fixing the leak. Five whys is about what it takes. This one took three.",
     "Five whys to root cause; fix the cause and not the symptom.", "ch10 S4[0], S4[1]")
def c10_whys():
    g, y = title("Ask why about the answer")
    st = [("The parcels go out late", RUST), ("They're packed late", GOLD), ("The tape runs out", TEAL), ("Nobody orders it till it's gone", GRND)]
    for i, (a, c) in enumerate(st):
        x = 30 + i * 52
        w = 424
        g += rect(x, y, w, 68, c, c, 0, 8) + T(x + w / 2, y + 43, a, 24, "middle", "#ffffff")
        if i < 3:
            g += poly_arrow([(x + 24, y + 70), (x + 24, y + 152), (x + 48, y + 152)], INK2, 5, 16) + T(x + 60, y + 102, "Why?", 24)
        y += 118
    s, y = note(y - 34, "There's the root cause. Change that, and it doesn't come back.", 23, fill="#dcefe3")
    s2, y = grid(y + 14, [("Only shouting at the packers", "That's mopping up under a leak every morning.", RED), ("A new roll when there's one left", "That's fixing the leak.", GRND)], 2, size=22)
    s3, y = note(y + 14, "Five's about how many it takes. Stop when you've got something you can change.", 22)
    return done(g + s + s2 + s3, y)


@dia("c10-pareto", 10, 4, 4, "Diagram: Which ones matter most?",
     "A Pareto chart of 60 late parcels, sorted by cause, biggest first. Tape ran out: 27. Packed last: 18. Slow printer: 6. Wrong address: 5. Everything else: 4. A line above adds them up as a share of all 60: 45 percent, then 75, 85, 93 and 100. The first two causes make 45 of the 60, three quarters of the trouble, so fix those two first. A fishbone shows what it might be. A Pareto shows which ones are doing it.",
     "Pareto: 27,18,6,5,4 = 60; cumulative 45, 75, 85, 93, 100 percent.", "ch10 S4[4] and exam note; numbers ours, computed")
def c10_pareto():
    v = [27, 18, 6, 5, 4]
    cum = [round(sum(v[:i + 1]) / 60 * 100) for i in range(5)]
    assert sum(v) == 60 and cum == [45, 75, 85, 93, 100] and v == sorted(v, reverse=True)
    g, y = title("Which ones matter most?")
    b = y + 300
    pts = []
    for i, (k, a) in enumerate(zip(v, [["Tape", "ran out"], ["Packed", "last"], ["Slow", "printer"], ["Wrong", "address"], ["All the", "rest"]])):
        x = 40 + i * 114
        c = RUST if i < 2 else "#a59f8f"
        g += rect(x, b - k * 4.3, 104, k * 4.3, c, c, 0, 4) + T(x + 52, b - 10 if k > 6 else b - k * 4.3 - 8, str(k), 22, "middle", "#ffffff" if k > 6 else INK2) + small(x + 52, b + 28, a, "middle", INK, lh=25)
        pts.append((x + 52, b - cum[i] * 2.6))
    g += line(30, b, 610, b, INK, 4) + '<path d="M' + "L".join(f"{p} {q:.0f}" for p, q in pts) + f'" fill="none" stroke="{NAVY}" stroke-width="5"/>'
    for (p, q), k in zip(pts, cum):
        g += dot(p, round(q), 9, NAVY) + T(p, q - 18, f"{k}%", 22, "middle", NAVY)
    y = b + 72
    g += rect(30, y, 22, 20, RUST, RUST, 0, 3) + small(62, y + 18, "Late parcels, 60 in all", fill=INK) + line(330, y + 10, 366, y + 10, NAVY, 5) + small(378, y + 18, "Added up as you go", fill=INK)
    s, y = note(y + 40, "Two causes make 45 of the 60. Fix those first.", 24, fill=NAVY, color="#ffffff")
    s2, y = grid(y + 14, [("Fishbone", "What it might be", TEAL), ("Pareto", "Which ones are really doing it", RUST)], 2, size=22)
    return done(g + s + s2, y)


@dia("c10-tools", 10, 4, 5, "Diagram: Which drawing do you want?",
     "Eight small drawings, each with the question it answers. Fishbone: what might be causing it? Check sheet: how many of each kind? Pareto: which causes matter most? Control chart: is it changing over time? Histogram: is it all in the middle, or spread about? Scatter diagram: do two things go up together? That doesn't tell you one's causing the other. Flowchart: what are the steps? Value stream map: where does it wait?",
     "Quality tools matched to the question each answers.", "ch10 S4[2] to S4[5] and exam note")
def c10_tools():
    g, y = title("Which drawing do you want?")
    L = lambda *p, c=TEAL, w=4: "".join(line(*q, c, w) for q in p)
    ic = {
        "Fishbone": lambda x, q: L((x, q + 32, x + 78, q + 32), (x + 14, q + 6, x + 30, q + 32), (x + 44, q + 6, x + 60, q + 32), (x + 14, q + 58, x + 30, q + 32), (x + 44, q + 58, x + 60, q + 32)) + rect(x + 76, q + 20, 18, 24, RUST, RUST, 0, 3),
        "Check sheet": lambda x, q: "".join(line(x + 6, q + 10 + r * 24, x + 34, q + 10 + r * 24, INK2, 3) + "".join(line(x + 44 + k * 8, q + 2 + r * 24, x + 44 + k * 8, q + 18 + r * 24, RUST, 3) for k in range(n)) for r, n in enumerate((6, 2, 4))),
        "Pareto": lambda x, q: "".join(rect(x + 4 + k * 23, q + 64 - h, 19, h, RUST if k < 2 else "#a59f8f", "none", 0, 2) for k, h in enumerate((56, 38, 14, 8))),
        "Control chart": lambda x, q: L((x, q + 6, x + 94, q + 6), (x, q + 58, x + 94, q + 58), c=RUST, w=3) + f'<path d="M{x} {q + 34}l16 -10l16 18l16 -14l16 8l16 -16l14 -8" fill="none" stroke="{TEAL}" stroke-width="4"/>',
        "Histogram": lambda x, q: "".join(rect(x + 2 + k * 18, q + 64 - h, 16, h, TEAL, "none", 0, 2) for k, h in enumerate((10, 32, 58, 36, 12))),
        "Scatter": lambda x, q: "".join(dot(x + a, q + b, 5, NAVY) for a, b in ((8, 58), (22, 44), (30, 52), (44, 34), (56, 38), (64, 20), (80, 22), (88, 8))),
        "Flowchart": lambda x, q: rect(x, q + 20, 26, 24, "#ffffff", TEAL, 4, 3) + f'<path d="M{x + 52} {q + 12}l19 20l-19 20l-19 -20z" fill="#ffffff" stroke="{TEAL}" stroke-width="4"/>' + rect(x + 76, q + 20, 20, 24, "#ffffff", TEAL, 4, 3),
        "Value stream map": lambda x, q: rect(x, q + 6, 16, 24, GRND, "none", 0, 2) + rect(x + 78, q + 6, 16, 24, GRND, "none", 0, 2) + rect(x + 18, q + 34, 58, 24, RED, "none", 0, 2),
    }
    for i, (n, q) in enumerate([("Fishbone", "What might be causing it?"), ("Check sheet", "How many of each kind?"), ("Pareto", "Which causes matter most?"), ("Control chart", "Is it changing over time?"), ("Histogram", "All in the middle, or spread about?"), ("Scatter", "Do two things go up together?"), ("Flowchart", "What are the steps, and the choices?"), ("Value stream map", "Where does it sit and wait?")]):
        g += rect(30, y, 580, 80) + ic[n](50, y + 8) + T(170, y + 34, n, 23, fill=NAVY) + small(170, y + 64, q, fill=INK, size=22)
        y += 87
    s, y = note(y + 4, "Going up together doesn't mean one's causing the other. Ice cream and sunburn do.", 22)
    return done(g + s, y)


@dia("c10-stream", 10, 4, 6, "Diagram: Where does the parcel wait?",
     "A value stream map for one parcel. Three jobs with the time each takes: pick it, 3 minutes. Pack it, 4 minutes. Label it, 2 minutes. Between them it waits: 1 day before packing, and 2 days before labeling. The working adds up to 9 minutes and the waiting to 3 days. The waiting's nearly always the big number, so that's where to look. Change one thing, then see if it worked.",
     "Value stream map: process time 9 minutes against 3 days waiting.", "ch10 S4[5], S4[6]; pick and label times ours")
def c10_stream():
    assert 3 + 4 + 2 == 9 and 1 + 2 == 3
    g, y = title("Where does the parcel wait?")
    X = [30, 252, 474]
    for x, a, t in zip(X, ["Pick it", "Pack it", "Label it"], ["3 min", "4 min", "2 min"]):
        g += rect(x, y, 136, 116, "#ffffff", GRND, 5, 10) + T(x + 68, y + 48, a, 24, "middle", GRND) + T(x + 68, y + 88, t, 24, "middle")
    for x, t in ((166, "1 day"), (388, "2 days")):
        g += arrow(x + 4, y + 58, x + 82, y + 58, INK2, 5, 17) + f'<path d="M{x + 43} {y + 84}l34 58h-68z" fill="{RED}"/>' + T(x + 43, y + 134, "!", 28, "middle", "#ffffff") + T(x + 43, y + 174, t, 25, "middle", RED)
    y += 200
    g += T(30, y + 16, "Working on it: 9 minutes", 23, fill=GRND) + rect(30, y + 28, 5, 36, GRND, GRND, 0, 0)
    g += T(30, y + 100, "Waiting: 3 days", 23, fill=RED) + rect(30, y + 112, 580, 36, RED, RED, 0, 4)
    s, y = note(y + 166, "Packing faster won't help. It's asleep for three days.", 23, fill="#f8dcd5")
    s2, y = full(y + 14, "Value stream map", "The steps in order, with the time written on, so you can see where the work sits.", TEAL, 22)
    s3, y = note(y + 14, "Change one thing. Then look at whether it worked.", 23)
    return done(g + s + s2 + s3, y)


@dia("c10-register", 10, 6, 3, "Diagram: Who answers for each rule?",
     "A compliance register for a swimming pool, with one card for each of the four categories. Health and safety: one teacher for so many children, owned by the pool manager. Regulatory: a chlorine test every day, owned by the head lifeguard. Security: who's got a key, owned by the caretaker. Sustainability: how much power it uses, owned by the site engineer. Each needs an owner, proof, what happens if we don't, and the date it was last looked at. "
     "Below: a gap is a rule that isn't met, or you can't prove it is. A weakness is a safeguard you couldn't rely on, like Peg always remembers, because Peg has days off. Both go on the risk register.",
     "Compliance register, categories, gap against control weakness.", "ch10 S6[1], S6[3], S6[5] and terms; pool lines ours")
def c10_register():
    g, y = title("Who answers for each rule?")
    g += T(30, y + 14, "A swimming pool's compliance register", 22, fill=INK2)
    y += 26
    for a, b, o, c in [("Health and safety", "So many children to a teacher", "Pool manager", RED), ("Regulatory", "A chlorine test, every day", "Head lifeguard", NAVY), ("Security", "Who's got a key?", "Caretaker", TEAL), ("Sustainability", "How much power it uses", "Site engineer", GRND)]:
        g += rect(30, y, 580, 84) + f'<rect x="30" y="{y}" width="11" height="84" rx="5" fill="{c}"/>' + T(56, y + 35, a, 23, fill=c) + small(56, y + 65, b, fill=INK) + small(596, y + 28, "Owner", "end") + T(596, y + 60, o, 21, "end")
        y += 92
    s, y = full(y + 2, "Each line needs", ["Somebody's name", "What'd prove we've met it", "What happens if we don't", "When it was last looked at"], INK2, 22)
    s2, y = grid(y + 14, [("A gap", "It isn't met, or it's met and you can't find the bit of paper.", RED), ("A weakness", "All that's stopping it is that Peg always remembers. Peg has days off.", GOLD)], 2)
    s3, y = note(y + 14, "Both go on the risk register, with an owner.", 23)
    return done(g + s + s2 + s3, y)


@dia("c10-degree", 10, 7, 2, "Diagram: Mostly fine isn't an answer",
     "Forty small squares, one for each requirement. 34 are green: met, and here's what shows it. Four are gold: open, with a name and a date by each. Two are gray: nobody's checked. So the answer's 34 of 40 met, 4 open, 2 not checked. That's the degree of compliance. Below, what to do after a bad sample. They looked at ten and three were wrong. Don't fix only those three. One, find out how many there are. Two, fix them, and fix the cause. Three, tell whoever owns the rule.",
     "Degree of compliance as a count; extent first after a bad audit sample.", "ch10 S7[1], S7[2] and exam note")
def c10_degree():
    assert 34 + 4 + 2 == 40
    g, y = title("Mostly fine isn't an answer")
    for k in range(40):
        c = GRND if k < 34 else (GOLD if k < 38 else "#b9b4a6")
        x, yy = 30 + (k % 10) * 58.5, y + (k // 10) * 50
        g += rect(x, yy, 52, 44, c, c, 0, 5) + (tick(x + 24, yy + 24, "#ffffff", 5) if k < 34 else (T(x + 26, yy + 31, "?", 24, "middle", "#ffffff") if k > 37 else ""))
    s, y = grid(y + 212, [("34 met", "And here's what shows it", GRND), ("4 open", "A name and a date by each", GOLD), ("2 not checked", "Say so", INK2)], 3, size=21, stripe=False)
    g += s + T(30, y + 42, "They looked at ten and three were wrong", 23, fill=RED)
    s, y = flow(y + 56, [("1. How many are there?", "Don't fix only the ones they happened to pick.", RED), ("2. Fix them, and fix the cause", "Each one gets an action and an owner.", TEAL), ("3. Tell whoever owns the rule", "With the count, not with mostly.", GRND)], gap=26, size=22)
    return done(g + s, y)


@dia("c10-fixes", 10, 7, 3, "Diagram: The milk's gone off",
     "Three fixes for one carton of milk. Defect repair: pour it away and get more. It mends or replaces the thing that came out wrong. Corrective action: the night staff had stopped checking the fridge, so get them checking again. It gets the work back to how it's meant to be going. Preventive action: fit an alarm for when the door's left open. It stops something going wrong later on. You mostly need more than one. "
     "If a fix changes something that's been agreed, it goes in as a change request.",
     "Defect repair, corrective action, preventive action; change request when an agreed baseline or document changes.", "ch10 S7[3] and terms")
def c10_fixes():
    g, y = title("The milk's gone off")
    def milk(x, yy):
        return f'<path d="M{x} {yy}v-62l14 -22h28l14 22v62z" fill="#ffffff" stroke="{RED}" stroke-width="5"/>' + line(x, yy - 60, x + 56, yy - 60, RED, 4) + cross(x + 28, yy - 28, RED, 6)
    def fridge(x, yy):
        return rect(x, yy - 92, 60, 92, "#ffffff", TEAL, 5, 5) + line(x, yy - 58, x + 60, yy - 58, TEAL, 4) + tick(x + 28, yy - 28, TEAL, 6)
    def bell(x, yy):
        return f'<path d="M{x} {yy - 14}q12 -8 12 -40a18 18 0 0 1 36 0q0 32 12 40z" fill="{GRND}"/>' + dot(x + 30, yy - 4, 8, GRND) + f'<path d="M{x - 10} {yy - 62}q-10 18 0 36M{x + 70} {yy - 62}q10 18 0 36" fill="none" stroke="{GRND}" stroke-width="4"/>'
    for ic, a, w, b, c in [(milk, "Defect repair", "Mends or replaces what came out wrong", "Pour it away and get more.", RED), (fridge, "Corrective action", "Gets the work back to how it should be going", "The night staff had stopped checking the fridge. Get them checking again.", TEAL), (bell, "Preventive action", "Stops it going wrong later on", "Fit an alarm for when the door's left open.", GRND)]:
        wl, bl = wrapw(w, 440, 21, True), wrapw(b, 440, 22)
        H_ = 62 + 27 * len(wl) + 29 * len(bl)
        g += rect(30, y, 580, H_, "#ffffff", c, 4, 12) + ic(60, y + H_ / 2 + 44) + T(154, y + 38, a, 25, fill=c) + T(154, y + 70, wl, 21, fill=INK2, lh=27) + small(154, y + 72 + 27 * len(wl), bl, fill=INK, size=22, lh=29)
        y += H_ + 12
    s, y = note(y + 2, "You mostly need more than one.", 24)
    s2, y = full(y + 14, "Does it change something that's been agreed?", "Then it goes in as a change request first.", NAVY, 22)
    return done(g + s + s2, y)


@dia("c10-life", 10, 8, 1, "Diagram: A cheap pump that drinks",
     "Two pumps kept for ten years. The cheap one costs $2,000 to buy, $9,000 in fuel at $900 a year, and $500 to get rid of, which is $11,500. The dear one costs $5,000 to buy, $4,000 in fuel at $400 a year, and $500 to get rid of, which is $9,500. So the dear one's $2,000 less over its life. That's life cycle cost. Below are three more things to ask: where does it come from, who's living next door to it, and where does it end up?",
     "Life cycle cost: 2000+9000+500=11500; 5000+4000+500=9500.", "ch10 S8[1] to S8[3] and terms; numbers ours, computed")
def c10_life():
    P = [("The cheap one", 2000, 900, 500, RUST), ("The dear one", 5000, 400, 500, GRND)]
    tot = [b + f * 10 + d for _, b, f, d, _ in P]
    assert tot == [11500, 9500]
    g, y = title("A cheap pump that drinks")
    for (a, b, f, d, c), t in zip(P, tot):
        k = 540 / 11500
        g += rect(30, y, 580, 158, "#ffffff", c, 4, 12) + T(50, y + 38, a, 25, fill=c) + T(590, y + 38, f"${t:,}", 28, "end", c)
        x = 50
        for v, cc, n in ((b, NAVY, "Buy"), (f * 10, GOLD, "Fuel"), (d, INK2, "")):
            g += rect(x, y + 56, v * k - 2, 50, cc, cc, 0, 3) + (T(x + v * k / 2, y + 88, n, 22, "middle", "#ffffff") if n else "")
            x += v * k
        g += small(50, y + 138, f"${b:,} to buy, ${f} a year for ten years, ${d} to scrap", fill=INK)
        y += 170
    s, y = note(y, "The dear one's $2,000 cheaper. That's life cycle cost.", 23, fill=NAVY, color="#ffffff")
    s2, y = grid(y + 14, [("Where from?", "What's it made of, and were they paid properly?", TEAL), ("Next door?", "Who lives beside it while it's going?", TEAL), ("Where to?", "Where does it end up when nobody wants it?", TEAL)], 3, size=21, stripe=False)
    s3, y = note(y + 14, "Does the cleaner way cost more? Say so, with a figure, and let whoever's deciding decide.", 22)
    return done(g + s + s2 + s3, y)


# ================================================================ Chapter 11
@dia("c11-oneway", 11, 0, 2, "Diagram: One way in",
     "Five people, one of them the sponsor, all go through one door, called integrated change control. Behind the door are four steps. One, it's written down as a change request. Two, impact analysis: if I move this, what else moves? The dates, money, scope, quality, risk and people. Three, whoever can decide says yes, no or not yet. For small ones that might be you, if your plan says so. For big ones it's often a change control board. Four, everybody hears. "
     "A new idea for an agile backlog goes to the product owner. But a fixed date, a budget or a safety rule still goes to the person who fixed it.",
     "Integrated change control: request, impact analysis, decision by authority, communicate; backlog changes via product owner within fixed limits.", "ch11 S0[2], S0[4] and exam note")
def c11_oneway():
    g, y = title("One way in")
    for x, c in ((70, TEAL), (195, TEAL), (320, RUST), (445, TEAL), (570, TEAL)):
        g += person(x, y + 74, c, 1.1) + (arrow(x, y + 82, 320 + (x - 320) * .45, y + 122, c, 5, 16) if x != 320 else arrow(x, y + 82, x, y + 122, c, 5, 16))
    g += T(320, y + 10, "The sponsor too", 21, "middle", RUST)
    y += 128
    g += rect(170, y, 300, 66, NAVY, NAVY, 0, 8) + T(320, y + 42, "Integrated change control", 22, "middle", "#ffffff") + arrow(320, y + 68, 320, y + 96)
    s, y = flow(y + 100, [("1. Write it down", "It's a change request, whoever's asking.", TEAL), ("2. If I move this, what else moves?", "Impact analysis: dates, money, scope, quality, risk, people.", TEAL), ("3. Yes, no, or not yet", "You, for small ones if your plan says so. A change control board for big ones.", RUST), ("4. Everybody hears", "The ones who asked, and the ones who'll have to do it.", GRND)], gap=26, size=22)
    g += s
    s, y = grid(y + 16, [("On a backlog", "The product owner decides where the new idea goes.", GOLD), ("But if it's fixed", "A date, a budget, a safety rule? Ask the one who fixed it.", RED)], 2)
    s2, y = note(y + 14, "Doing it straight away's wrong. So is a flat no.", 23)
    return done(g + s + s2, y)


@dia("c11-status", 11, 1, 2, "Diagram: The Friday thing, which nobody's agreed",
     "A change log for a school with four lines. Finish at two on Fridays: being looked at. A new gate: approved. Move the bike shed: turned down, with the reason. Longer lunch: asked for. Each has who asked and where it's got to. Below: what people need to hear. What's its status, who's deciding, when they'll know, and what to do until then, which is nearly always carry on as you were. "
     "If somebody's already started on one that isn't approved, stop that work, put it back, and say the status plainly.",
     "Change log with status; communicate status of proposed changes; stop unapproved work.", "ch11 S1[1] to S1[4] and exam note; examples partly ours")
def c11_status():
    g, y = title("The Friday thing, which nobody's agreed")
    g += T(30, y + 14, "What's been asked, and who asked", 21, fill=INK2) + T(610, y + 14, "Where it's got to", 21, "end", INK2)
    y += 26
    for a, b, d, c in [("Finish at 2 on Fridays", "Head teacher", "Being looked at", GOLD), ("A new gate", "Caretaker", "Approved", GRND), ("Move the bike shed", "A parent", "Turned down", RED), ("A longer lunch", "The cook", "Asked for", INK2)]:
        g += rect(30, y, 580, 78) + T(48, y + 34, a, 22) + small(48, y + 62, b) + rect(404, y + 18, 192, 42, c, c, 0, 21) + T(500, y + 46, d, 21, "middle", "#ffffff")
        y += 86
    s, y = full(y + 4, "What people need to hear", ["What's its status?", "Who's deciding?", "When will we know?", "Until then? Nearly always, carry on as you were"], TEAL, 22)
    s2, y = grid(y + 14, [("Somebody's already started?", "Stop that work. Put it back to what was agreed.", RED), ("It's a no?", "Say why. And keep it, because the same idea'll be back in a year.", NAVY)], 2)
    return done(g + s + s2, y)


@dia("c11-done", 11, 2, 2, "Diagram: Agreed isn't done",
     "Five steps for an approved change, to take some salt out of the bread. One, update the plans. Two, tell the people who've got to do it: what exactly, and from when. Three, do it. Four, check it. Buy a loaf and test it. Don't tick it off because it was announced. Five, put the paper right, so the recipe card says what the bread does. Below, a row of shops after the letter went out: three have the new loaf and three still have the old one, and all six say they're doing it.",
     "Implement and verify approved changes; update documents.", "ch11 S2[0] to S2[4] and exam note")
def c11_done():
    g, y = title("Agreed isn't done")
    s, y = flow(y, [("1. Update the plans", None, TEAL), ("2. Tell the ones who'll do it", "What exactly, and from when.", TEAL), ("3. Do it", "It's a job, like any other on the board.", TEAL), ("4. Check it's been done", "Buy a loaf and test it. Don't tick it off because it was announced.", RED), ("5. Put the paper right", "The recipe card says what the bread does.", GRND)], gap=26, size=22)
    g += s + T(30, y + 42, "Six shops, after the letter went out", 23)
    y += 60
    for i, ok in enumerate((1, 0, 1, 0, 0, 1)):
        x = 30 + i * 98
        c = GRND if ok else RED
        g += rect(x, y + 30, 90, 84, "#ffffff", c, 4, 5) + f'<path d="M{x - 2} {y + 34}l10 -26h74l10 26z" fill="{c}"/>' + (tick(x + 43, y + 72, c, 7) if ok else cross(x + 45, y + 72, c, 7)) + small(x + 45, y + 142, "New" if ok else "Old", "middle", INK)
    s, y = note(y + 160, "All six'll tell you they're doing it.", 24)
    return done(g + s, y)


@dia("c11-version", 11, 2, 4, "Diagram: Which drawing's the real one?",
     "Three copies of one drawing. Version 1, March, and version 2, April, are gray and crossed through, out of the way. Version 3, June, is on top, with a number and a date on it, and it's the one everybody's working from. Underneath are the four questions configuration management answers: which one's current, who can change it, what was it before, and does the thing match the paper? When it's only documents you'll hear it called version control.",
     "Configuration management and version control.", "ch11 S2[4] and terms")
def c11_version():
    g, y = title("Which drawing's the real one?")
    for x, a, d, on in [(40, "Version 1", "March", 0), (180, "Version 2", "April", 0), (356, "Version 3", "June", 1)]:
        w, h = (244, 260) if on else (170, 210)
        yy = y if on else y + 40
        c = GRND if on else "#a59f8f"
        g += rect(x, yy, w, h, "#ffffff" if on else "#ebe7db", c, 5, 5)
        g += f'<path d="M{x + 24} {yy + h - 90}h{w - 48}l-22 34h{-(w - 92)}zM{x + w / 2} {yy + h - 92}v-48h34v48" fill="none" stroke="{c}" stroke-width="5"/>'
        g += T(x + 16, yy + 34, a, 26 if on else 22, fill=c) + T(x + 16, yy + 62, d, 21, fill=INK if on else "#7c776a", weight=400)
        if not on:
            g += line(x + 10, yy + h - 14, x + w - 10, yy + 76, RED, 5)
        else:
            g += tag(x + w / 2, yy + h - 44, "Work from this", c, 21)
    s, y = grid(y + 280, [("Which one's current?", "Every copy's got a number and a date.", GRND), ("Who can change it?", "Not just anybody with a pencil.", TEAL), ("What was it before?", "Keep the old ones, out of the way.", INK2), ("Does the thing match?", "The next person'll build it off the drawing.", RUST)], 2, size=22)
    s2, y = grid(y + 14, [("Configuration management", "The thing, and the papers about it", NAVY), ("Version control", "What you'll hear it called for documents", NAVY)], 2, size=22)
    return done(g + s + s2, y)


@dia("c11-gap", 11, 3, 4, "Diagram: Nobody's bringing the key",
     "A gap analysis for a village fair, in two columns: what's needed, and what's in place. A marquee, yes. A band, yes. A beer tent, yes. The key to the field: nothing there. Below are the three things a plan review looks for. Dependencies: what can't start till something else is done, and the ones that hurt are between two teams who don't talk. What's missing. And whether it's still worth doing. "
     "Every part can fit and the business value's gone out of it since the spring, so tell the sponsor.",
     "Gap analysis; integrated plan review for dependencies, gaps and continued business value.", "ch11 S3[4] and terms")
def c11_gap():
    g, y = title("Nobody's bringing the key")
    g += chip(30, y, 284, 48, NAVY, "What's needed") + chip(326, y, 284, 48, NAVY, "What's in place")
    y += 58
    for a, k in [("A marquee", 1), ("A band", 1), ("A beer tent", 1), ("The key to the field", 0)]:
        c = GRND if k else RED
        g += rect(30, y, 284, 62) + T(50, y + 40, a, 23)
        g += rect(326, y, 284, 62, "#ffffff" if k else "none", c, 3, 10, None if k else "9 7") + (tick(362, y + 32, c, 6) + small(388, y + 40, "Booked", fill=INK, size=22) if k else T(468, y + 40, "Nobody's down for it", 22, "middle", RED))
        y += 70
    s, y = note(y + 6, "Lay what you've got next to what you need. That's a gap analysis.", 23)
    g += s + T(30, y + 42, "What a plan review looks for", 24)
    s, y = grid(y + 56, [("Dependencies", "Between two teams who don't talk? Those hurt.", TEAL), ("What's missing", "And who'll bring it", RED), ("Still worth it?", "If it isn't, tell the sponsor.", GOLD)], 3, size=21, stripe=False)
    s2, y = note(y + 14, "Do it before you say yes to the plan, and again every time it changes.", 23)
    return done(g + s + s2, y)


@dia("c11-rebase", 11, 3, 5, "Diagram: Don't move the goalposts",
     "One question: is there an approved change behind it? Two answers. Yes: new scope, new money or a new date's been agreed by somebody who can. Set a new baseline and update the plan. No, we only want the numbers to look better: leave it where it is. Two small charts show it. In the first, the plan line and the real line are 5 days apart and you can see it. In the second, the plan line's been moved on top of the real one, so there's no gap and it doesn't mean anything.",
     "Rebaseline only for approved changes; the variance must stay visible.", "ch11 S3[2], S3[5] and exam note")
def c11_rebase():
    g, y = title("Don't move the goalposts")
    for x, a, c, mv, t in [(30, "Left where it is", GRND, 0, "5 days late, and you can see it"), (326, "Moved to look better", RED, 1, "On time! It means nothing")]:
        g += rect(x, y, 284, 280, "#ffffff", c, 4, 12) + T(x + 142, y + 36, a, 23, "middle", c)
        g += line(x + 28, y + 196, x + 262, y + 196, INK, 4) + line(x + 28, y + 196, x + 28, y + 56, INK, 4)
        g += line(x + 28, y + 192, x + 246, y + 116, RUST, 7)
        if mv:
            g += f'<path d="M{x + 28} {y + 184}L{x + 246} {y + 108}" stroke="{NAVY}" stroke-width="5" stroke-dasharray="10 7"/><path d="M{x + 28} {y + 192}L{x + 246} {y + 62}" stroke="#cfc9b8" stroke-width="4" stroke-dasharray="4 8"/>'
        else:
            g += f'<path d="M{x + 28} {y + 192}L{x + 246} {y + 62}" stroke="{NAVY}" stroke-width="5" stroke-dasharray="10 7"/>' + line(x + 246, y + 70, x + 246, y + 110, RED, 4)
        g += small(x + 142, y + 232, wrapw(t, 250, 21), "middle", INK, lh=27)
    y += 292
    g += f'<path d="M40 {y + 10}h40" stroke="{NAVY}" stroke-width="5" stroke-dasharray="10 7"/>' + small(92, y + 18, "The baseline", fill=INK) + line(330, y + 10, 370, y + 10, RUST, 7) + small(382, y + 18, "What really happened", fill=INK)
    s, y = note(y + 40, "Is there an approved change behind it?", 25, fill=NAVY, color="#ffffff")
    g += s
    s, y = grid(y + 14, [("Yes", ["New scope, money or dates, agreed by somebody who can", "Set a new baseline", "Update the plan"], GRND), ("No", ["You'd just like better numbers", "Leave it alone", "Say how far off you are, and why"], RED)], 2, size=21)
    return done(g + s, y)


@dia("c11-horizon", 11, 4, 4, "Diagram: Near, and a long way off",
     "A ship's lookout seen from the side, with a near stretch of sea and a far one. Near: an ongoing review, every week or every sprint, with one question. Does this move the scope, or the backlog? Far: horizon scanning. What might turn up in six months? Keep a short list, with a day by each one to look again. Below, three things that came in. Price goes up on Friday: act now. Law in two years with a grace period: put it in the diary. "
     "A story in the paper that changes nothing: make a note and have your tea. It needs somebody's name on it, and it isn't always bad news.",
     "Ongoing external review against horizon scanning; urgency triage; owner and cadence.", "ch11 S4[4] to S4[7] and exam note")
def c11_horizon():
    g, y = title("Near, and a long way off")
    g += rect(30, y, 580, 220, "#dcecf2", "#dcecf2", 0, 14) + f'<path d="M30 {y + 104}H610V{y + 206}a14 14 0 0 1 -14 14H44a14 14 0 0 1 -14 -14z" fill="{SEA}"/><path d="M30 {y + 104}H610V{y + 134}H30z" fill="#b9d4d6"/>'
    g += f'<path d="M40 {y + 168}h170l-26 40h-118z" fill="{NAVY}"/>' + rect(84, y + 128, 52, 42, "#efe6d2", NAVY, 3, 4) + person(110, y + 128, RUST, .8)
    g += line(134, y + 92, 590, y + 60, GOLD, 4) + line(134, y + 92, 590, y + 104, GOLD, 4) + f'<path d="M520 {y + 104}l22 -30l20 30z" fill="{INK2}"/>'
    g += T(330, y + 190, "Near: every week", 24, "middle", "#ffffff") + T(420, y + 40, "Far: six months off", 23, "middle", NAVY)
    s, y = grid(y + 234, [("Ongoing review", "Does this move the scope, or the backlog? One question, every week or every sprint.", TEAL), ("Horizon scanning", "What might turn up that isn't here yet? A short list, with a day to look again.", NAVY)], 2)
    g += s + T(30, y + 42, "How soon does it bite?", 24)
    s, y = grid(y + 56, [("Friday", "The price is going up. Work out what it hits, now.", RED), ("Two years", "A law with a grace period. Put it in the diary.", GOLD), ("Never", "It changes nothing. Make a note and have your tea.", INK2)], 3, size=21, stripe=False)
    s2, y = note(y + 14, "Put somebody's name on the looking. It might be good news, too.", 23)
    return done(g + s + s2, y)


@dia("c11-adkar", 11, 5, 1, "Diagram: Find the first one missing",
     "Five links of a chain, spelling ADKAR. Awareness: do they know it's changing, and why? Desire: do they want it to? Knowledge: do they know how? Ability: can they really do it? Reinforcement: will it stick? The first two are ticked and the third link's broken, so that's where you work. Two examples. They don't see why? Training won't help. They're all for it and can't find the button? Another talk about why won't help.",
     "ADKAR sequence; work on the first missing element.", "ch11 S5[1] and exam note")
def c11_adkar():
    g, y = title("Find the first one missing")
    for i, (a, b, st) in enumerate([("Awareness", "Do they know it's changing, and why?", 1), ("Desire", "Do they want it to?", 1), ("Knowledge", "Do they know how?", 0), ("Ability", "Can they really do it?", 2), ("Reinforcement", "Will it stick?", 2)]):
        c = [RED, GRND, INK2][st]
        g += rect(100, y, 510, 84, TINT[RED] if st == 0 else "#ffffff", c, 5 if st == 0 else 3) + T(122, y + 36, a, 25, fill=c) + small(122, y + 67, b, fill=INK, size=22)
        g += rect(34, y + 6, 46, 72, c, c, 0, 10) + T(57, y + 53, a[0], 32, "middle", "#ffffff")
        g += tick(576, y + 42, c, 7) if st == 1 else (T(594, y + 38, "Work here", 22, "end", RED) if st == 0 else "")
        if i < 4:
            g += line(57, y + 78, 57, y + 100, INK2 if i != 1 else RED, 6)
        y += 94
    s, y = grid(y + 6, [("They don't see why?", "Don't send them on a course. Start with awareness.", TEAL), ("All for it, can't find the button?", "Don't give the talk again. Show them how.", TEAL)], 2, size=22)
    s2, y = full(y + 14, "Somebody's dug their heels in?", "Ask what's behind it. A lot of the time they've seen something.", GOLD, 22)
    return done(g + s + s2, y)


@dia("c11-kotter", 11, 5, 2, "Diagram: Eight steps for a big change",
     "A path of eight steps for changing a whole organization, in Kotter's order. One, make people feel it's urgent. Two, get a group together who'll lead it. Three, say where you're going. Four, tell everybody, over and over. Five, get things out of their way. Six, make sure there's an early win everybody can see. Seven, keep going, and build on the win. Eight, make it how we do things here. At step six a note says party? No, because a lot of places stop there.",
     "Kotter's eight steps in our own words and in order.", "ch11 S5[2] and terms; steps 4 and 7 added from the standard model")
def c11_kotter():
    g, y = title("Eight steps for a big change")
    st = ["Make people feel it's urgent", "Get a group who'll lead it", "Say where you're going", "Tell everybody, over and over", "Get things out of their way", "An early win they can all see", "Keep going, and build on the win", "Make it how we do things here"]
    for i, a in enumerate(st):
        c = [TEAL, TEAL, TEAL, NAVY, NAVY, GOLD, RUST, GRND][i]
        x = 30 + i * 14
        g += rect(x + 54, y, 376, 56, "#ffffff", c, 3) + rect(x, y, 48, 56, c, c, 0, 9) + T(x + 24, y + 38, str(i + 1), 27, "middle", "#ffffff") + T(x + 70, y + 36, a, 22, fill=INK)
        if i == 5:
            g += T(x + 444, y + 24, "Party?", 21, fill=RED) + T(x + 444, y + 50, "No", 21, fill=RED)
        y += 64
    s, y = note(y + 8, "A lot of places get to six, have a party, and stop.", 23)
    s2, y = grid(y + 14, [("Kotter", "For a whole organization", NAVY), ("ADKAR", "For each person", TEAL)], 2, size=22)
    s3, y = note(y + 14, "Try it with a small group first, and let them swear at it for a fortnight.", 23)
    return done(g + s + s2 + s3, y)


@dia("c11-early", 11, 6, 5, "Diagram: Same library, two ways to find out",
     "A new library's meant to open on the first of May, all three floors. In March the lift's delayed, so it'll be one floor in May and the others in July. Two lines run from March to May. On the top one, they're told in March, and there and then they say all right, is the children's bit downstairs? In May one floor opens, and they knew. On the bottom one nobody says anything, they turn up in May with four hundred children, and it's a scandal. Then what to say: what you can still promise, what you can't yet, and what does that do to you?",
     "Communicate changed outcomes early; assess effect on customer; expectation management.", "ch11 S6[5], S6[6] and exam note")
def c11_early():
    g, y = title("Same library, two ways to find out")
    X = [110, 420]
    for a, c, p1, p2 in [("Tell them in March", GRND, [("You", ["The lift's late.", "One floor in May."]), ("Them", ["All right. Is the children's", "bit downstairs?"])], ["One floor opens,", "and they knew."]), ("Say nothing", RED, [("You", ["The lift's late.", "Shh."])], ["400 children on", "the doorstep.", "It's a scandal."])]:
        f = c == GRND
        H_ = 292 if f else 222
        g += rect(30, y, 580, H_, "#ffffff", c, 4, 14) + T(50, y + 38, a, 25, fill=c)
        g += line(X[0] - 40, y + 72, X[1] + 90, y + 72, INK2, 5) + dot(X[0] - 40, y + 72, 13, c if f else INK2) + dot(X[1], y + 72, 13, INK2 if f else c)
        g += T(X[0] - 16, y + 62, "March", 21, fill=INK2) + T(X[1] + 24, y + 62, "1 May", 21, fill=INK2)
        yy = y + 118
        for w, ls in p1:
            g += T(50, yy, w, 21, fill=c) + small(50, yy + 29, ls, fill=INK, size=22, lh=29)
            yy += 92
        g += small(396, y + 118, p2, fill=INK, size=22, lh=29)
        y += H_ + 14
    s, y = full(y, "When it moves, go to them", ["What I can still promise", "What I can't, yet", "What does that do to you?"], TEAL, 23)
    s2, y = note(y + 14, "The answer might surprise you. Somebody might only have wanted the photocopier.", 22)
    return done(g + s + s2, y)


@dia("c11-nps", 11, 7, 1, "Diagram: Would you tell a friend?",
     "A row of numbers from 0 to 10. 0 to 6 are red: detractors. 7 and 8 are gray: passives, who don't count for you or against you. 9 and 10 are green: promoters. Below, a hundred people split into a bar: 60 promoters, 15 passives and 25 detractors. Sixty less 25 is 35, so the net promoter score's 35. A note says it's only a number and it won't tell you what to do. For that, get them in the room, and let what they say change what's next.",
     "Net promoter score 60-25=35; bands 0-6, 7-8, 9-10; pair with direct feedback.", "ch11 S7[1], S7[2] and terms; recomputed")
def c11_nps():
    assert 60 - 25 == 35 and 60 + 15 + 25 == 100
    g, y = title("Would you tell a friend?")
    for k in range(11):
        c = RED if k < 7 else ("#8d8878" if k < 9 else GRND)
        g += rect(30 + k * 53, y, 48, 58, c, c, 0, 6) + T(54 + k * 53, y + 39, str(k), 25, "middle", "#ffffff")
    g += T(213, y + 90, "Detractors", 23, "middle", RED) + T(452, y + 90, "Passives", 22, "middle", INK2) + T(560, y + 90, "Promoters", 21, "middle", GRND)
    y += 128
    g += T(30, y + 10, "A hundred people", 23)
    x = 30
    for v, c in ((60, GRND), (15, "#8d8878"), (25, RED)):
        g += rect(x, y + 24, v * 5.8 - 3, 64, c, c, 0, 4) + T(x + v * 2.9, y + 65, str(v), 27, "middle", "#ffffff")
        x += v * 5.8
    s, y = note(y + 106, ["60 - 25 = 35", "Net promoter score: 35"], 27, fill=NAVY, color="#ffffff")
    g += s
    s, y = full(y + 14, "It won't tell you what to do", ["Get them in the room. That's what sprint reviews are for", "Read the complaints. They're free", "Let what they say change what's next"], TEAL, 22)
    s2, y = note(y + 14, "Somebody's unhappy? Find out why before you offer them towels.", 23)
    return done(g + s + s2, y)


@dia("c11-reports", 11, 8, 4, "Diagram: Who needs to know, and how?",
     "At the top is the governance framework: who can decide what, up to how much, who they answer to, and how a problem gets from you to them. Under it hang four ways of showing how things are. A board on the wall, or information radiator: anybody, any time, without asking. A dashboard: a glance, a few figures and some red, amber and green. A status report: for reading. Where we are, what's changed, what we need from you. A status meeting: for deciding and clearing things out of the way. "
     "A note says to check the board against the real thing, and never sign something softer than the facts.",
     "Governance framework, information radiators, dashboards, status reports, status meetings; accuracy.", "ch11 S8[1], S8[3] to S8[5] and exam note")
def c11_reports():
    g, y = title("Who needs to know, and how?")
    g += rect(30, y, 580, 146, NAVY, NAVY, 0, 12) + T(320, y + 38, "Governance framework", 26, "middle", "#ffffff") + T(320, y + 72, ["Who decides what, and up to how much", "Who they answer to", "How a problem gets from you to them"], 22, "middle", "#ffffff", 400, 29)
    y += 146
    g += line(176, y, 176, y + 22, INK2, 4) + line(464, y, 464, y + 22, INK2, 4)
    s, y = grid(y + 22, [("On the wall", "An information radiator. Anybody can see it, without asking you.", TEAL), ("A dashboard", "For a glance. A few figures, some red, amber and green.", GOLD), ("A status report", "For reading. Where we are, what's changed, what we need from you.", GRND), ("A status meeting", "For deciding, and clearing things out of the way. Not for reading aloud.", RUST)], 2, size=22)
    g += s
    s, y = full(y + 14, "Ask at the start", ["What do you need, and how often?", "What'd make you want it sooner?", "What does green mean?"], INK2, 22)
    s2, y = full(y + 12, "The board and the real thing don't match?", "Go by the real thing. Put the board right, and tell the people who relied on it.", RED, 22)
    s3, y = note(y + 14, "Asked to make it softer than the facts? No, politely, in writing. Then send the true one.", 22)
    return done(g + s + s2 + s3, y)


@dia("c11-direction", 11, 9, 2, "Diagram: You're told to stop",
     "Somebody with the legal power tells you to stop. One, stop, even if you think they've got it wrong. Two, say so, there and then: you don't agree, and here's why. Write it down with the time on it. Three, go up the ladder as fast as you like: their boss, the appeals office, somebody who can say yes. Four, ask what they'd need to see to let you open again. "
     "Two things never to do: nod and then carry on, or keep going while you argue about it.",
     "Follow a regulator's direction, object at once, escalate through the proper route, keep a record.", "ch11 S9[1] to S9[3] and exam note")
def c11_direction():
    g, y = title("You're told to stop")
    s, y = note(y, "By somebody with the legal power to say it", 23, fill=NAVY, color="#ffffff")
    g += s + arrow(320, y + 4, 320, y + 32)
    s, y = flow(y + 36, [("1. Stop", "Even if you think they've got it wrong.", RED), ("2. Say so, there and then", "I don't agree, and here's why. Write it down, with the time on it.", GOLD), ("3. Go up the ladder, as fast as you like", "Their boss, then the appeals office. Somewhere there's a person who can say yes.", TEAL), ("4. Ask what it'd take", "What would you need to see, to let us open again?", GRND)], gap=26, size=22)
    g += s
    y += 16
    g += rect(30, y, 580, 126, TINT[RED], RED, 3) + T(50, y + 36, "Never", 24, fill=RED)
    for i, a in enumerate(["Nod, and then carry on", "Keep going while you argue about it"]):
        g += cross(66, y + 62 + i * 34, RED, 5) + small(90, y + 70 + i * 34, a, fill=INK, size=22)
    s, y = note(y + 140, "Most of them would sooner help you open than keep you shut.", 23)
    return done(g + s, y)


# ================================================================ Chapter 12
@dia("c12-closed", 12, 0, 3, "Diagram: How do you know it's finished?",
     "A school concert's list, written at the start. The last song's sung: ticked. Two hundred chairs stacked: not yet. The piano back at the church: not yet. Every child collected: not yet. That's the end of the concert and it isn't the end of the job. Below is a phase gate, where somebody looks at the list and there are three ways out: go on, go back and finish, or stop here. A project that's stopped halfway still gets closed: what got finished, what didn't, why it stopped, and who's still owed.",
     "Closure criteria agreed early; phase gate outcomes; closing cancelled projects.", "ch12 S0[2] to S0[5] and exam note")
def c12_closed():
    g, y = title("How do you know it's finished?")
    g += T(30, y + 14, "A school concert, and a list from the start", 22, fill=INK2)
    y += 26
    for a, k in [("The last song's sung", 1), ("Two hundred chairs stacked", 0), ("The piano's back at the church", 0), ("Every child's been collected", 0)]:
        g += rect(30, y, 580, 54) + rect(48, y + 13, 28, 28, "#ffffff", GRND if k else INK2, 4, 4) + (tick(60, y + 27, GRND, 6) if k else "") + T(96, y + 35, a, 22, fill=GRND if k else INK) + ("" if k else small(594, y + 35, "Not yet", "end", RED, 22))
        y += 60
    s, y = note(y + 4, "The end of the concert. Not the end of the job.", 23, fill="#f8dcd5")
    s2, y = full(y + 14, "Closure criteria", "What's got to be true, and who says it is? Write it early, while nobody's got a train to catch.", TEAL, 22)
    g += s + s2 + poly_arrow([(320, y + 2), (320, y + 26)], INK2, 5, 17)
    g += rect(30, y + 30, 580, 50, NAVY, NAVY, 0, 8) + T(320, y + 63, "Phase gate: somebody looks at the list", 23, "middle", "#ffffff")
    y += 80
    for x, a, c in ((117, "Go on", GRND), (320, "Go back, finish", GOLD), (523, "Stop here", RED)):
        g += arrow(x, y + 2, x, y + 32, c, 5, 16) + rect(x - 87, y + 36, 174, 50, c, c, 0, 8) + T(x, y + 69, a, 21, "middle", "#ffffff")
    s, y = full(y + 100, "Stopped halfway? Close it anyway", ["What got finished, and what didn't", "Why it stopped", "Who's still owed"], RED, 22)
    return done(g + s, y)


@dia("c12-accept", 12, 1, 2, "Diagram: You check it, then they take it",
     "Three steps down the page. First, quality control: you look at whether the thing's right, and you find the broken window. Second, validate scope: the customer or sponsor looks at something you've already checked, next to what was agreed. Third, formal acceptance: they sign, with a date, and it says exactly what it covers. Two things come out of validating: work that's been accepted, and a list of what hasn't and why. If something's got to change, that's a change request. "
     "Not good enough: a handshake, that looks great, or a signature from somebody who isn't allowed to give it.",
     "Quality control precedes Validate Scope; outputs accepted deliverables, unaccepted work with reasons, change requests; written sign-off by authorized person.", "ch12 S1[1] to S1[4] and exam note")
def c12_accept():
    g, y = title("You check it, then they take it")
    for i, (a, b, d, c) in enumerate([("You", "Quality control", "Is it right? Find the broken window before they do.", TEAL), ("They", "Validate scope", "Is it what we agreed? They look at what you've already checked.", GOLD), ("They", "Formal acceptance", "They sign, with a date, and it says what it covers.", GRND)]):
        dl = wrapw(d, 420, 22)
        H_ = 60 + 29 * len(dl)
        g += rect(30, y, 580, H_, "#ffffff", c, 4, 12) + person(82, y + H_ / 2 + 16, c, 1) + T(82, y + H_ / 2 + 44, a, 21, "middle", c) + T(150, y + 38, b, 25, fill=c) + small(150, y + 70, dl, fill=INK, size=22, lh=29)
        y += H_
        if i < 2:
            g += arrow(320, y + 3, 320, y + 28)
            y += 32
    g += T(30, y + 42, "What they give you back", 23)
    s, y = grid(y + 56, [("Accepted", "They'll take it.", GRND), ("Not yet", "A list, with the reasons.", GOLD), ("To change", "Then it's a change request.", RUST)], 3, size=21, stripe=False)
    s2, y = full(y + 14, "None of these is a sign-off", ["A handshake", "That looks great!", "A signature from somebody who isn't allowed to give it"], RED, 22)
    s3, y = note(y + 14, "Don't let your people go till it's signed.", 23)
    return done(g + s + s2 + s3, y)


@dia("c12-wontsign", 12, 1, 6, "Diagram: They won't sign",
     "Don't argue about whether it's good. Ask one question: which line on the list doesn't it meet? Get the answer in writing. Three answers. It's on the list and they're right: fix it, and they look again. It was never on the list: that's a change request. Most of it's right: see if they'll take that part and sign for it, with the rest written down and a date by it. If you still can't agree, the contract says what happens next.",
     "Handling refused acceptance against criteria; partial acceptance; change request; contract dispute route.", "ch12 S1[6]")
def c12_wontsign():
    g, y = title("They won't sign")
    s, y = note(y, "Which line on the list doesn't it meet?", 26, fill=NAVY, color="#ffffff")
    g += s + T(320, y + 32, "Ask it like that, and get it in writing", 22, "middle", INK2)
    y += 50
    for q, a, c in [("It's on the list, and they're right", "Fix it. Then they look again.", TEAL), ("It was never on the list", "That's a change request.", RUST), ("Most of it's right", "Will they take that part, and sign for it? Write down the rest, with a date by it.", GOLD)]:
        ql, al = wrapw(q, 200, 22, True), wrapw(a, 240, 22)
        H_ = max(len(ql), len(al)) * 29 + 32
        g += rect(30, y, 240, H_, c, c, 0, 10) + T(150, y + H_ / 2 - 14.5 * (len(ql) - 1) + 8, ql, 22, "middle", "#ffffff", lh=29)
        g += arrow(274, y + H_ / 2, 312, y + H_ / 2, INK2, 5, 17) + rect(318, y, 292, H_, "#ffffff", c, 4) + small(338, y + H_ / 2 - 14.5 * (len(al) - 1) + 8, al, fill=INK, size=22, lh=29)
        y += H_ + 14
    s, y = full(y + 4, "Still can't agree?", "The contract says what happens next.", INK2, 22)
    s2, y = note(y + 14, "Don't argue about whether it's good.", 24)
    return done(g + s + s2, y)


@dia("c12-ready", 12, 2, 2, "Diagram: Could they run it without you?",
     "Start with one test. They start it up, stop it, and stop it in a hurry, on their own, twice, while you stand behind them with your mouth shut. If they can, they're ready. If they look round at you, they aren't. Then a list to go with it: training, manuals, keys and passwords, spares and licenses, who to ring at two in the morning, and the risks that are theirs now. Not ready? It waits, or some of it goes across, and somebody they trust stays on for a bit.",
     "Operational readiness demonstrated, not asserted; transition checklist; phased or delayed transfer.", "ch12 S2[1] to S2[4] and exam note")
def c12_ready():
    g, y = title("Could they run it without you?")
    g += rect(30, y, 580, 172, "#dcecf2", "#dcecf2", 0, 14) + rect(66, y + 48, 132, 96, "#ffffff", NAVY, 5, 6)
    for k, c in enumerate((GRND, GOLD, RED)):
        g += dot(94 + k * 38, y + 80, 13, c)
    g += line(84, y + 118, 180, y + 118, NAVY, 5) + person(246, y + 146, TEAL, 1.35) + person(524, y + 146, INK2, 1.35) + small(246, y + 34, "Them", "middle", TEAL, 22) + small(524, y + 34, "You", "middle", INK2, 22)
    g += T(386, y + 84, ["Start it. Stop it.", "Stop it in a hurry."], 21, "middle", NAVY, lh=28)
    s, y = grid(y + 186, [("Twice, on their own?", "They're ready.", GRND), ("They look round at you?", "They aren't.", RED)], 2, size=23)
    g += s + T(30, y + 42, "And have they got", 23)
    y += 56
    for i, a in enumerate(["The training", "The manuals", "Keys and passwords", "Spares and licenses", "Who to ring at 2 a.m.", "The risks still open"]):
        x, yy = 30 + (i % 2) * 296, y + (i // 2) * 60
        g += rect(x, yy, 284, 52) + tick(x + 28, yy + 27, TEAL, 5) + T(x + 52, yy + 34, a, 21, fill=INK)
    s, y = full(y + 190, "Not ready?", "It waits. Or some of it goes across, and somebody they trust stays on for a bit.", GOLD, 22)
    s2, y = note(y + 14, "Don't ask if they've been trained. Ask them to do it.", 23)
    return done(g + s + s2, y)


@dia("c12-tacit", 12, 3, 1, "Diagram: Can you write it down?",
     "An iceberg. The small part above the water's explicit knowledge, the sort you can write down: the oven's at 230, the delivery's at six. The big part under the water's tacit knowledge, the sort that's in their hands: how the dough feels, a noise they'd notice, which customer you don't ring before ten. If you only ask for a manual you'll get the top part. Explicit goes in a knowledge base or a page anybody can search. Tacit needs two people side by side.",
     "Explicit against tacit knowledge, with a matching transfer method.", "ch12 S3[1], S3[3] and exam note")
def c12_tacit():
    g, y = title("Can you write it down?")
    g += rect(30, y, 580, 416, SEA, SEA, 0, 14) + f'<path d="M30 {y + 132}V{y + 14}a14 14 0 0 1 14 -14H596a14 14 0 0 1 14 14V{y + 132}z" fill="#dcecf2"/>'
    g += f'<path d="M196 {y + 132}L250 {y + 40}L318 {y + 14}L392 {y + 46}L444 {y + 132}z" fill="#ffffff" stroke="{TEAL}" stroke-width="4"/>'
    g += f'<path d="M196 {y + 132}H444L560 {y + 214}L520 {y + 330}L360 {y + 402}L190 {y + 372}L84 {y + 250}z" fill="#e6f1f2" stroke="{TEAL}" stroke-width="4"/>'
    g += T(320, y + 66, "Explicit", 25, "middle", TEAL) + small(320, y + 94, "The oven's at 230", "middle", INK, 21) + small(320, y + 120, "The delivery's at 6", "middle", INK, 21)
    g += T(320, y + 194, "Tacit", 32, "middle", NAVY) + small(320, y + 236, ["How the dough feels", "A noise they'd notice", "Which customer you", "don't ring before ten"], "middle", INK, 22, lh=33)
    s, y = grid(y + 430, [("Explicit", "Write it down. A page anybody can search.", TEAL), ("Tacit", "Put two people in the same place.", NAVY)], 2, size=22)
    s2, y = note(y + 14, "Only ask for a manual, and you'll get the top bit and think you've got the lot.", 22)
    return done(g + s + s2, y)


@dia("c12-single", 12, 3, 2, "Diagram: Who else knows?",
     "A table for a bakery, with four jobs down the side and three people across the top: Peg, Sam and Jo. The oven: Peg and Sam. The orders: Sam and Jo. The van: all three. The dough: only Peg. That row's red, because it's a single point of failure, one person with nobody to take their place. It goes on the risk register. Then start early, put somebody beside Peg, and check by giving Peg a day off. Everything you had to ring up about is what's still only in Peg's head.",
     "Critical knowledge map; single point of failure; register as risk, transfer early, test by absence.", "ch12 S3[2], S3[4] and terms; names and jobs ours")
def c12_single():
    M = [("The oven", (1, 1, 0)), ("The orders", (0, 1, 1)), ("The van", (1, 1, 1)), ("The dough", (1, 0, 0))]
    assert [sum(m) for _, m in M] == [2, 2, 3, 1]
    g, y = title("Who else knows?")
    for k, n in enumerate(("Peg", "Sam", "Jo")):
        g += T(310 + k * 122, y + 18, n, 24, "middle", NAVY)
    y += 32
    for a, m in M:
        one = sum(m) == 1
        g += rect(30, y, 580, 66, TINT[RED] if one else "#ffffff", RED if one else EDGE, 4 if one else 2) + T(52, y + 42, a, 23, fill=RED if one else INK)
        for k, v in enumerate(m):
            g += tick(308 + k * 122, y + 34, RED if one else GRND, 7) if v else T(310 + k * 122, y + 42, "?", 24, "middle", "#a59f8f")
        y += 74
    s, y = note(y + 4, "Only Peg. That's a single point of failure.", 24, fill=RED, color="#ffffff")
    s2, y = flow(y + 14, [("1. Put it on the risk register", "With an owner, like any other risk.", RED), ("2. Put somebody beside Peg", "Start now, and not in the last week.", TEAL), ("3. Give Peg a day off", "Whatever you had to ring up about is still only in Peg's head.", GRND)], gap=26, size=22)
    return done(g + s + s2, y)


@dia("c12-shadow", 12, 3, 3, "Diagram: Watch, then swap",
     "Three steps from one person's hands to another's. Job shadowing: you follow somebody about and watch. Pairing: you do it together, one doing and one watching, and then you swap. On your own: you do it, and they've stopped looking over. An arrow from the last step goes back to pairing if it isn't right yet. All the way through, ask why'd you wait then? Below, the overlap: one bar for the one who's leaving and one for the one who's coming, with two days when they're both in the building. That's worth more than a folder.",
     "Shadowing, pairing, independent practice as verification; overlap planned at staff joins.", "ch12 S3[3], S3[4], S4[3], S4[5]")
def c12_shadow():
    g, y = title("Watch, then swap")
    for i, (a, b, c) in enumerate([("Shadowing", ["You follow", "and watch"], TEAL), ("Pairing", ["Do it together,", "then swap"], GOLD), ("On your own", ["They've stopped", "looking over"], GRND)]):
        x = 30 + i * 202
        g += rect(x, y, 176, 206, "#ffffff", c, 4, 12)
        if i == 2:
            g += person(x + 88, y + 74, RUST, 1) + small(x + 88, y + 98, "Learner", "middle", RUST, 21)
        else:
            g += person(x + 46, y + 74, NAVY, 1) + small(x + 46, y + 98, "Knows", "middle", NAVY, 21) + person(x + 126, y + 74, RUST, 1) + small(x + 126, y + 98, "Learner", "middle", RUST, 21)
        g += T(x + 88, y + 126, a, 23, "middle", c) + small(x + 88, y + 158, b, "middle", INK, 21, lh=27)
        if i < 2:
            g += arrow(x + 178, y + 62, x + 200, y + 62, INK2, 5, 15)
    g += poly_arrow([(522, y + 210), (522, y + 240), (320, y + 240), (320, y + 210)], RED, 5, 17) + T(421, y + 268, "Not right yet?", 22, "middle", RED)
    s, y = note(y + 288, "Keep asking. Why'd you wait then?", 24)
    g += s + T(30, y + 42, "Plan some overlap", 24)
    y += 58
    g += rect(30, y, 350, 46, NAVY, NAVY, 0, 5) + T(46, y + 31, "Leaving", 23, fill="#ffffff") + rect(270, y + 54, 340, 46, RUST, RUST, 0, 5) + T(594, y + 85, "Coming", 23, "end", "#ffffff")
    g += rect(270, y - 8, 110, 116, "none", GRND, 5, 6, "10 7") + T(325, y + 136, "Two days, both of them here", 22, "middle", GRND)
    s, y = note(y + 154, "It costs two days' pay, and it's worth more than a folder.", 23)
    return done(g + s, y)


@dia("c12-papers", 12, 5, 2, "Diagram: Do we need this piece of paper?",
     "Three questions for each artifact, in order. Does a law or a contract say you've got to have it? Yes: keep it, and you can still keep it short. No: go on. Does anybody read it and do something with it? No: stop writing it. Yes: go on. Does another one say the same thing? Yes: keep one of them. No: keep it, and make it the right size. Six people in one room might need a task board and a one page plan. A hospital wing needs a cupboard full. Look again every so often.",
     "Tailoring artifacts: mandatory first, then use, then duplication, then size.", "ch12 S5[1], S5[2], S5[4] and exam note")
def c12_papers():
    g, y = title("Do we need this piece of paper?")
    Q = [("Does a law or a contract say so?", "Yes", "Keep it. It can still be short.", GRND, "No"), ("Does anybody read it, and do something with it?", "No", "Stop writing it.", RED, "Yes"), ("Does another one say the same thing?", "Yes", "Keep one.", GOLD, "No")]
    for q, l, a, c, d in Q:
        ql, al = wrapw(q, 260, 22, True), wrapw(a, 180, 22)
        H_ = 104
        g += rect(30, y, 306, H_, NAVY, NAVY, 0, 10) + T(183, y + H_ / 2 - 14 * (len(ql) - 1) + 8, ql, 22, "middle", "#ffffff", lh=28)
        g += arrow(340, y + 58, 394, y + 58, c, 5, 17) + T(364, y + 42, l, 21, "middle", c) + rect(400, y, 210, H_, "#ffffff", c, 4) + T(505, y + H_ / 2 - 14 * (len(al) - 1) + 8, al, 22, "middle", c, lh=28)
        y += H_
        g += arrow(183, y + 3, 183, y + 42, INK2, 5, 17) + T(204, y + 30, d, 21, fill=INK2)
        y += 46
    g += rect(30, y, 580, 58, GRND, GRND, 0, 10) + T(320, y + 38, "Keep it, and make it the right size", 24, "middle", "#ffffff")
    s, y = grid(y + 74, [("Six people, one room", "A task board and a one page plan, maybe.", TEAL), ("A hospital wing", "A cupboard full, and the law wants about half.", TEAL)], 2, size=22)
    s2, y = note(y + 14, "Don't copy the last project's set. And ask again in the fourth month.", 23)
    return done(g + s + s2, y)


@dia("c12-real", 12, 6, 1, "Diagram: One real copy",
     "In the middle's one cupboard, the shared repository, with the seating plan in it: version 4, an owner, who looked it over, and a date. Three people read from it. Outside, crossed out, are two copies called FINAL and FINAL 2 on people's own machines. They're rumors. Then four jobs: let the right people in and take them off when they leave, move the old version where nobody'll trip over it but don't bin it, and write down every hand it goes through if it's evidence, a sample or money. "
     "If there's a hole in the record, leave it as a hole, with a note and today's date. Don't fill it in with what must have happened.",
     "Shared repository as single source of truth; ownership, review, version; access; chain of custody; honest correction.", "ch12 S6[1] to S6[5] and exam note")
def c12_real():
    g, y = title("One real copy")
    g += rect(168, y, 304, 206, "#ffffff", GRND, 6, 10) + T(320, y + 36, "Shared repository", 23, "middle", GRND) + rect(192, y + 52, 256, 136, "#fffdf6", GRND, 3, 4) + T(208, y + 82, "Seating plan, v4", 22) + small(208, y + 112, ["Owner: Jo", "Looked over by: Sam", "Date: 3 June"], fill=INK, size=21, lh=29)
    for x, a in ((86, "FINAL"), (554, "FINAL 2")):
        g += rect(x - 52, y + 30, 104, 124, "#ebe7db", "#a59f8f", 4, 4) + T(x, y + 62, a, 21, "middle", "#7c776a") + cross(x, y + 106, RED, 9) + T(x, y + 184, "A rumor", 21, "middle", RED)
    for x in (200, 320, 440):
        g += arrow(x, y + 210, x, y + 246, GRND, 5, 16) + person(x, y + 306, TEAL, 1)
    s, y = note(y + 318, "The single source of truth: the one everybody goes by.", 23)
    g += s
    s, y = grid(y + 14, [("Who can get in?", "Easy for the right people. Take them off when they leave.", TEAL), ("The old version?", "Move it where nobody'll trip over it. Don't bin it.", INK2)], 2)
    s2, y = full(y + 14, "Evidence, a sample, or money?", "Write it down each time it changes hands, with both names and the time.", GOLD, 22)
    s3, y = full(y + 12, "A hole in the record?", "Leave it as a hole. Add a note, what you know, and today's date. Never fill it with what must have happened.", RED, 22)
    return done(g + s + s2 + s3, y)


@dia("c12-lesson", 12, 8, 4, "Diagram: One good line in the register",
     "A lessons learned register with one line filled in, for a school fair. What happened: the gate was locked till ten. Why: nobody was down to bring the key. Next time: put a name by the key on the plan. Who needs it: whoever runs next year's fair. Next to it is a line that's no use: communication could be better. Then where a lesson goes. About your crew, it stays with your crew. About the standard form, it goes to the person who looks after the standard form, and into the organization's process assets.",
     "A usable lesson: event, cause, action, recipient; blameless; route wider lessons to OPAs.", "ch12 S8[1] to S8[4], exam note; the fair is from ch11 S3[4], details ours")
def c12_lesson():
    g, y = title("One good line in the register")
    g += rect(30, y, 580, 270, "#ffffff", GRND, 4, 12)
    for i, (a, b) in enumerate([("What happened", "The gate was locked till ten."), ("Why", "Nobody was down to bring the key."), ("Next time", "Put a name by the key on the plan."), ("Who needs it", "Whoever runs next year's fair.")]):
        yy = y + 14 + i * 62
        g += T(50, yy + 34, a, 22, fill=GRND) + small(224, yy + 34, b, fill=INK, size=22) + (line(50, yy + 56, 590, yy + 56, EDGE, 2) if i < 3 else "")
    y += 284
    g += rect(30, y, 580, 66, TINT[RED], RED, 3) + cross(62, y + 33, RED, 7) + T(90, y + 41, "Communication could be better.", 23, fill=RED)
    g += T(30, y + 108, "Three questions", 23)
    s, y = grid(y + 122, [("What worked?", "Keep it.", GRND), ("What didn't?", "The work. Not who.", GOLD), ("And next time?", "One thing you'd change.", TEAL)], 3, size=21, stripe=False)
    g += s + T(30, y + 42, "Then who's it for?", 23)
    s, y = grid(y + 56, [("It's about your crew", "It stays with your crew.", TEAL), ("It's about the standard form", "It goes to whoever looks after the form. It's a process asset now.", NAVY)], 2, size=22)
    s2, y = note(y + 14, "Write them as you go, and do a last session before everybody leaves.", 23)
    return done(g + s + s2, y)


@dia("c12-order", 12, 9, 2, "Diagram: The last of it, in order",
     "Six steps down the page, the usual order for closing. One, acceptance: signed, with a date. Two, handover: they can run it. Three, bills and contracts: every bill's settled, the final cost's next to what you said, the account's shut and money left over goes back. Four, lessons and the final report. Five, archive the records where they can be found, for as long as the law says. Six, release the team, and say thank you in a way they'd like. After that, one thing carries on: somebody by name still counts the benefits.",
     "Usual closing order from the lesson's exam note, with financial closure content.", "ch12 S9[1] to S9[4] and exam note")
def c12_order():
    g, y = title("The last of it, in order")
    s, y = flow(y, [("1. Acceptance", "Signed, with a date on it.", GRND), ("2. Handover", "They can run it without you.", TEAL), ("3. Bills and contracts", "Every bill settled. The final cost next to what you said. The account shut, and what's left given back.", GOLD), ("4. Lessons and the final report", "While it's still in people's bones.", TEAL), ("5. Archive the records", "Where somebody could find them, for as long as the law says.", INK2), ("6. Release the team", "Talk to them before the last day. Say thank you in a way they'd like.", RUST)], gap=26, size=22)
    s2, y = note(y + 16, "It's the usual order. The contract might want something different.", 22)
    s3, y = full(y + 14, "And one thing carries on", "Somebody, by name, still counts what it was all for.", NAVY, 22)
    return done(g + s + s2 + s3, y)


@dia("c12-benefit", 12, 9, 4, "Diagram: The road's open. Is it safer yet?",
     "A graph of accidents in each half year on one road: 12, 12 and 12 before, then the road opens and the project closes, then 11, 8 and 5. The target's 6 or fewer. On the day the project closed, nothing had changed yet. It took three half years to get there. So a name stays on it after the team's gone: who's counting, what they count, how often, and who they tell.",
     "Benefits realized after closure; benefit owner continues measurement.", "ch12 S9[4] and exam note; numbers ours")
def c12_benefit():
    v = [12, 12, 12, 11, 8, 5]
    assert v[-1] <= 6 < v[-2]
    g, y = title("The road's open. Is it safer yet?")
    b = y + 300
    g += T(30, y + 10, "Accidents, each half year", 22, fill=INK2)
    for i, k in enumerate(v):
        x = 44 + i * 94 + (16 if i > 2 else 0)
        c = "#a59f8f" if i < 3 else (GRND if k <= 6 else GOLD)
        g += rect(x, b - k * 18, 76, k * 18, c, c, 0, 4) + T(x + 38, b - k * 18 + 32, str(k), 25, "middle", "#ffffff")
    g += f'<path d="M36 {b - 108}H606" stroke="{RED}" stroke-width="4" stroke-dasharray="11 8"/>' + line(30, b, 610, b, INK, 4)
    g += line(325, y + 26, 325, b + 10, NAVY, 5) + T(338, y + 40, ["The road opens,", "the project closes"], 21, fill=NAVY, lh=26)
    g += small(178, b + 30, "Before", "middle", INK, 22) + small(470, b + 30, "After", "middle", INK, 22)
    y = b + 46
    g += f'<path d="M30 {y + 10}h44" stroke="{RED}" stroke-width="4" stroke-dasharray="11 8"/>' + small(86, y + 18, "What it was for: 6 or fewer", fill=INK, size=22)
    s, y = note(y + 40, "It got there a year and a half after everybody went home.", 23)
    s2, y = full(y + 14, "So a name stays on it", ["Who's counting?", "What do they count, and how often?", "Who do they tell if it isn't working?"], TEAL, 22)
    return done(g + s + s2, y)


def main():
    os.makedirs(OUT, exist_ok=True)
    meta = []
    for d in DIAGRAMS:
        inner, h = d["fn"]()
        text = card(h, inner, d["title"].replace("Diagram: ", ""))
        assert "\u2013" not in text + d["alt"] and "\u2014" not in text + d["alt"], d["name"]
        assert '"' not in d["alt"] + d["title"], d["name"]
        with open(os.path.join(OUT, f'dia-{d["name"]}.svg'), "w") as f:
            f.write(text)
        meta.append({k: v for k, v in d.items() if k != "fn"} | {"w": 640, "h": h, "file": f'courses/salvage/figs/dia-{d["name"]}.svg'})
        print(f'dia-{d["name"]}.svg 640x{h}')
    if "--meta" in sys.argv:
        with open(sys.argv[sys.argv.index("--meta") + 1], "w") as f:
            json.dump(meta, f, indent=1)


if __name__ == "__main__":
    main()
