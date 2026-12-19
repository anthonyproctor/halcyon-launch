"""Draw illustrated SVG avatars for the CPHIMS cast ("The Cascade Chair", Islands frame, bible approved 2026-12-18)
-> courses/cphims/cast/<id>.svg. Builds on tools/cast_avatars_cisa.py (which builds on tools/cast_avatars_pilot.py and
tools/cast_avatars.py), so every book's portraits share one style, and adds what this cast needs: scrubs, fleeces, a
white coat, a legal pad, a hard case, a cervical collar, and a few hair styles. Every id in courses/cphims/cast.js gets a
portrait. The Broker is chat only, so his portrait is a chat window, not a face.
Skin tones: where cast.js `look` names one it is followed; where canon is silent the tone is a free visual choice made
for variety only (Renee and her mother Dee share one), and it isn't a claim about anyone's background. Run from the repo root."""
import importlib.util, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_spec = importlib.util.spec_from_file_location("cast_avatars_cisa", os.path.join(ROOT, "tools", "cast_avatars_cisa.py"))
CI = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(CI)  # its writer only runs under __main__
ns = CI.ns
HC = CI.HC
HC.update({"sandy": "#b8935a", "lightbrown": "#8a6040"})
_cisa_hair, _cisa_extras = CI.hair, CI.extras

HAND = lambda sk, x, y, r=8: f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.85:.1f}" fill="{sk}"/>'
SLICK = 'M65 92c-3-32 14-52 35-52s38 20 35 52c-3-14-11-24-22-28-8 4-20 4-28 0-10 4-17 14-20 28z'  # hair pulled back flat
CAPF = 'M64 86c-2-30 14-46 36-46s38 16 36 46c-8-14-20-22-36-22s-30 8-36 22z'  # hair cap with a soft fringe line


def hair(style, col, sk):
    h = HC[col]
    extra = {
        # pulled back flat; the low knot is drawn behind the head (Maria)
        "lowknot": f'<path d="{SLICK}" fill="{h}"/><path d="M84 46q16-4 30 4" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/>',
        # pulled back tight with a small hard bun on top (Renee)
        "tightbun": f'<g fill="{h}"><circle cx="100" cy="38" r="10"/><path d="{SLICK}"/></g><path d="M92 36q8-6 16 0" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>',
        # high ponytail tied at the crown, tail swinging off to the right (Yesenia)
        "highpony": f'<g fill="{h}"><path d="{CAPF}"/><circle cx="112" cy="38" r="7"/><path d="M114 34c22-8 36 10 32 46-4-18-12-30-26-36z"/></g>',
        # loose bun with strands falling out (Brooke)
        "messybun": f'<g fill="{h}"><ellipse cx="104" cy="36" rx="15" ry="11"/><path d="{CAPF}"/></g><path d="M68 80q-6 14-2 30M132 80q6 14 2 30M96 28q-6-6-12-2M112 28q6-8 12-4" stroke="{h}" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
        # short tight curls all over (Dee)
        "curls": f'<g fill="{h}"><path d="M67 84c0-24 14-38 33-38s33 14 33 38c-8-10-20-16-33-16s-25 6-33 16z"/><circle cx="72" cy="70" r="8"/><circle cx="76" cy="58" r="9"/><circle cx="87" cy="49" r="9"/><circle cx="100" cy="46" r="9"/><circle cx="113" cy="49" r="9"/><circle cx="124" cy="58" r="9"/><circle cx="128" cy="70" r="8"/><circle cx="68" cy="82" r="6"/><circle cx="132" cy="82" r="6"/></g><g fill="#000" opacity=".12"><circle cx="82" cy="54" r="3"/><circle cx="100" cy="50" r="3"/><circle cx="118" cy="54" r="3"/></g>',
        # parted down the middle and pulled back into a braid (Connie, Winona); the braid itself is an extra
        "braidcap": f'<path d="M64 94c-4-34 14-54 36-54s40 20 36 54c-4-14-10-24-18-28-8 2-14 0-18-6-4 6-10 8-18 6-8 4-14 14-18 28z" fill="{h}"/><path d="M100 42v18" stroke="#000" stroke-opacity=".2" stroke-width="2"/>',
        # high and tight: clipped sides, a little more on top (Nate)
        "hightight": f'<path d="M70 72c4-20 16-30 30-30s26 10 30 30c-8-6-18-9-30-9s-22 3-30 9z" fill="{h}"/><path d="M68 84q0-8 4-12M132 84q0-8-4-12" stroke="{h}" stroke-opacity=".45" stroke-width="5" fill="none"/>',
    }
    return extra.get(style) or _cisa_hair(style, col, sk)


BRAID = lambda c, pts: f'<g fill="{c}" stroke="#000" stroke-opacity=".22" stroke-width="1.2">' + "".join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="8.5"/>' for x, y in pts) + "</g>"


def extras(ex, sk):
    out = [_cisa_extras(ex, sk)]; add = out.append
    if "whitecoat" in ex:  # long white coat open over the outfit
        add('<path d="M40 200c4-34 28-52 60-52s56 18 60 52h-36l-24-46-24 46z" fill="#f3f1ec"/><path d="M76 154l24 46 24-46" fill="none" stroke="#d6d3cc" stroke-width="2"/><rect x="122" y="172" width="14" height="10" rx="1" fill="none" stroke="#c9c5bc" stroke-width="1.5"/>')
    if "legalpad" in ex:  # yellow legal pad held at the chest
        add('<rect x="54" y="162" width="30" height="38" rx="2" fill="#f2df6b"/><rect x="54" y="162" width="30" height="5" fill="#a33b2f"/><path d="M58 174h22M58 180h22M58 186h18M58 192h20" stroke="#9fb4c9" stroke-width="1"/>')
    if "hardcase" in ex:  # small hard case for a write blocker and drives
        add('<rect x="122" y="168" width="34" height="26" rx="3" fill="#2b2f36"/><rect x="134" y="164" width="10" height="5" rx="2" fill="none" stroke="#2b2f36" stroke-width="2.5"/><path d="M126 180h26" stroke="#4a4f57" stroke-width="1.5"/>')
    if "keys" in ex:  # a ring of keys on a lanyard
        add('<path d="M90 150l10 26 10-26" fill="none" stroke="#3f6f5a" stroke-width="3"/><circle cx="100" cy="180" r="5" fill="none" stroke="#9aa4ad" stroke-width="2"/><rect x="98" y="184" width="3" height="10" fill="#c9a35a"/>')
    if "scrubs" in ex:  # scrub top: plain v neck, chest pocket
        add('<path d="M86 148l14 18 14-18" fill="#000" opacity=".2"/><rect x="116" y="170" width="16" height="12" rx="1" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1.5"/>')
    if "fleece" in ex:  # zip fleece with a stand collar
        add('<path d="M80 146q20 12 40 0l2 12q-22 12-44 0z" fill="#000" opacity=".16"/><path d="M100 156v44" stroke="#d8dce0" stroke-opacity=".7" stroke-width="2.2"/><rect x="98" y="158" width="4" height="7" rx="1" fill="#d8dce0"/>')
    if "fleecevest" in ex:  # vest over a flannel: the shirt shows at the arms
        add('<path d="M40 200c2-20 10-34 22-42l8 42zM160 200c-2-20-10-34-22-42l-8 42z" fill="#8a3b34"/><path d="M48 186l18-6M152 186l-18-6" stroke="#2b2b2b" stroke-opacity=".35" stroke-width="2"/><path d="M100 160v40" stroke="#c9ccd1" stroke-width="2"/>')
    if "fdhoodie" in ex:  # faded fire department hoodie, navy scrubs collar at the neck
        add('<path d="M88 148l12 12 12-12" fill="#23395b"/><circle cx="122" cy="178" r="8" fill="none" stroke="#e8e2d0" stroke-opacity=".6" stroke-width="2"/><path d="M122 172v12M116 178h12" stroke="#e8e2d0" stroke-opacity=".6" stroke-width="2.4"/>')
    if "carabiner" in ex:  # keys on a carabiner at the hip
        add('<path d="M54 184q-4-10 4-12q6 0 6 8v10q0 6-5 6t-5-6z" fill="none" stroke="#c9ccd1" stroke-width="2.5"/><path d="M58 194l-6 6M60 196l2 4M62 194l6 4" stroke="#b8a070" stroke-width="3" stroke-linecap="round"/>')
    if "bigglasses" in ex:  # oversized round frames
        add('<g fill="#d8e6ee" fill-opacity=".16" stroke="#2b2b2b" stroke-width="2.6"><circle cx="85" cy="94" r="11"/><circle cx="115" cy="94" r="11"/></g><path d="M96 93h8M74 92l-8-2M126 92l8-2" stroke="#2b2b2b" stroke-width="2.6"/>')
    if "notebook" in ex:
        add(f'<rect x="120" y="164" width="34" height="36" rx="2" fill="#2f5d8a"/><rect x="124" y="164" width="30" height="36" rx="1" fill="#f3f1ec"/><path d="M128 172h20M128 178h20M128 184h14M128 190h18" stroke="#9aa4ad" stroke-width="1.5"/>{HAND(sk, 122, 190, 8)}')
    if "pensears" in ex:  # a pen behind each ear
        add('<rect x="58" y="76" width="4" height="22" rx="2" fill="#2f6fb0" transform="rotate(-22 60 87)"/><rect x="138" y="76" width="4" height="22" rx="2" fill="#2b2b2b" transform="rotate(22 140 87)"/>')
    if "armscrossed" in ex:  # forearms folded across the chest
        add('<path d="M52 184q48-18 96 0v12q-48-16-96 0z" fill="#000" opacity=".3"/><path d="M58 176q42-14 84 0v12q-42-14-84 0z" fill="#fff" opacity=".12"/><path d="M58 176q42-14 84 0M52 184q48-18 96 0" stroke="#000" stroke-opacity=".35" stroke-width="1.5" fill="none"/>' + HAND(sk, 144, 182, 7) + HAND(sk, 56, 190, 7))
    if "readersbeads" in ex:  # reading glasses hanging on a beaded chain
        add('<path d="M78 98q-10 34 10 58M122 98q10 34-10 58" fill="none" stroke="#b07ac0" stroke-width="2.6" stroke-dasharray=".1 4.5" stroke-linecap="round"/><g fill="#d8e6ee" fill-opacity=".4" stroke="#2b2b2b" stroke-width="2"><circle cx="92" cy="160" r="6"/><circle cx="108" cy="160" r="6"/></g><path d="M98 160h4" stroke="#2b2b2b" stroke-width="2"/>')
    if "foildish" in ex:  # a foil covered dish held in both hands
        add('<path d="M62 176h76l-6 20H68z" fill="#5a3e2c"/><path d="M60 170q40-10 80 0l-2 8H62z" fill="#c9ccd1"/><path d="M70 172q14-4 26 0M104 171q14-3 26 1" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none"/>' + HAND(sk, 60, 186, 8) + HAND(sk, 140, 186, 8))
    if "clipboardhip" in ex:  # clipboard held low at the hip
        add('<rect x="46" y="170" width="28" height="30" rx="3" fill="#8a6f47"/><rect x="50" y="175" width="20" height="25" fill="#f3f1ec"/><rect x="55" y="167" width="10" height="6" rx="2" fill="#9aa4ad"/><path d="M53 182h14M53 187h12M53 192h14" stroke="#9aa4ad" stroke-width="1.3"/>')
    if "headsetear" in ex:  # headset band over the head, one cup on the left ear, mic at the cheek
        add('<path d="M64 98C58 36 142 36 136 90" fill="none" stroke="#2b2b2b" stroke-width="4"/><rect x="56" y="88" width="13" height="22" rx="6" fill="#2b2b2b"/><path d="M64 108q4 14 18 14" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="80" y="118" width="8" height="6" rx="3" fill="#2b2b2b"/>')
    if "travelmug" in ex:
        add(f'<rect x="136" y="162" width="18" height="34" rx="4" fill="#5f6b78"/><rect x="134" y="158" width="22" height="7" rx="3" fill="#1e1a18"/><path d="M138 178h14" stroke="#c9ccd1" stroke-opacity=".5" stroke-width="2"/>{HAND(sk, 140, 186, 9)}')
    if "onecoffee" in ex:  # one paper cup in the right hand
        add(f'<path d="M128 168h20l-3 30h-14z" fill="#e8e2d0"/><rect x="127" y="164" width="22" height="5" rx="2" fill="#3a3d44"/><rect x="129" y="178" width="18" height="8" fill="#8a6f47"/>{HAND(sk, 132, 192, 8)}')
    if "medalink" in ex:  # vendor logo on the fleece
        add('<rect x="112" y="168" width="22" height="7" rx="2" fill="#e8b13a" opacity=".85"/><path d="M114 171.5h18" stroke="#1e2a44" stroke-width="1.4" stroke-dasharray="3 1.5"/>')
    if "ccollar" in ex:  # foam cervical collar, chin rest at the front
        add('<path d="M82 124q18 10 36 0l4 26q-22 10-44 0z" fill="#e6e0d2"/><path d="M86 130q14 6 28 0M84 140q16 7 32 0" stroke="#000" stroke-opacity=".14" stroke-width="2" fill="none"/><rect x="95" y="132" width="10" height="14" rx="3" fill="#cfc8b8"/>')
    if "scrape" in ex:  # road rash across one cheek
        add('<ellipse cx="120" cy="106" rx="9" ry="6" fill="#d9534f" opacity=".18"/><path d="M112 104l14-6M114 109l12-5M116 113l9-4" stroke="#b5463a" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>')
    if "rodeotee" in ex:  # tee with a bronc rider print
        add('<path d="M86 148q14 12 28 0" fill="none" stroke="#e8e2d0" stroke-opacity=".5" stroke-width="3"/><path d="M84 186q8-14 18-10l8-6 4 4-6 4q6 4 4 12l-4-2q-2-6-8-6l-6 8z" fill="#e8e2d0" opacity=".8"/><path d="M104 168q4-6 8-2" stroke="#e8e2d0" stroke-opacity=".8" stroke-width="2" fill="none"/>')
    if "penlight" in ex:  # penlight and three pens in the scrub pocket
        add('<rect x="118" y="160" width="3.5" height="16" rx="1.5" fill="#c9ccd1"/><rect x="123" y="162" width="3" height="14" rx="1.2" fill="#2f6fb0"/><rect x="127" y="161" width="3" height="15" rx="1.2" fill="#c0392b"/><rect x="131" y="162" width="3" height="14" rx="1.2" fill="#2b2b2b"/>')
    if "badgeflip" in ex:  # badge on a clip, turned around to the blank back
        add('<path d="M112 150v14" stroke="#c9ccd1" stroke-width="2"/><rect x="106" y="164" width="14" height="18" rx="2" fill="#e8e6e0" stroke="#9aa4ad" stroke-width="1"/>')
    if "collarbadge" in ex:  # hospital badge clipped at the collar
        add('<rect x="110" y="152" width="13" height="17" rx="2" fill="#f3f1ec" transform="rotate(-6 116 160)"/><rect x="112" y="155" width="9" height="5" rx="1" fill="#2f6fb0" transform="rotate(-6 116 160)"/><rect x="113" y="149" width="6" height="4" rx="1" fill="#9aa4ad"/>')
    if "hoops" in ex:  # small silver hoops
        add('<g fill="none" stroke="#d9dde3" stroke-width="2"><circle cx="66" cy="110" r="4"/><circle cx="134" cy="110" r="4"/></g>')
    if "paperstack" in ex:  # a thick stack of paper, read and tabbed
        add('<g><rect x="50" y="168" width="40" height="32" rx="1" fill="#e8e6e0"/><rect x="52" y="164" width="40" height="32" rx="1" fill="#f3f1ec" stroke="#cfcac0" stroke-width="1"/><path d="M57 172h28M57 177h28M57 182h22" stroke="#9aa4ad" stroke-width="1.3"/><rect x="88" y="168" width="6" height="4" fill="#e8b13a"/><rect x="88" y="176" width="6" height="4" fill="#2f6fb0"/></g>' + HAND(sk, 54, 190, 8))
    if "grayhair" in ex:  # gray streaks through dark hair
        add('<path d="M78 56q8-6 14-8M110 48q10 2 16 10M72 72q2-6 6-10" stroke="#c9ccd1" stroke-opacity=".7" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
    if "binder" in ex:  # thin binder held flat against the chest
        add(f'<rect x="54" y="160" width="36" height="40" rx="2" fill="#1f2f55"/><rect x="56" y="162" width="4" height="38" fill="#162345"/><rect x="66" y="172" width="18" height="8" rx="1" fill="#f3f1ec"/>{HAND(sk, 88, 186, 7)}')
    if "laptops" in ex:  # two laptops under one arm
        add('<rect x="40" y="168" width="40" height="7" rx="2" fill="#3a3d44"/><rect x="40" y="176" width="40" height="7" rx="2" fill="#c9ccd1"/>' + HAND(sk, 76, 190, 7))
    if "antacids" in ex:  # roll of antacids in the shirt pocket
        add('<rect x="120" y="160" width="7" height="16" rx="3" fill="#e8e2d0"/><rect x="120" y="160" width="7" height="4" rx="2" fill="#2f8a5a"/>')
    if "turtleneck" in ex:
        add('<path d="M84 140q16 8 32 0v14q-16 8-32 0z" fill="#c9b8a6"/><path d="M84 146q16 8 32 0" stroke="#000" stroke-opacity=".15" stroke-width="2" fill="none"/>')
    if "foldednote" in ex:  # a printed note folded in one hand
        add(f'<path d="M128 170l20-4 4 18-20 4z" fill="#f3f1ec"/><path d="M132 175l14-3M133 180l12-2" stroke="#9aa4ad" stroke-width="1.2"/>{HAND(sk, 134, 190, 8)}')
    return "".join(out)


ns["ns"]["hair"], ns["ns"]["extras"] = hair, extras  # the base svg() looks these up in its own namespace
_svg = CI.svg
BG = '<circle cx="100" cy="100" r="96" fill="#1d4052"/>'

# drawn behind the head, just after the backdrop circle
BEHIND = {
    "lowknot": lambda c: f'<ellipse cx="128" cy="126" rx="11" ry="10" fill="{HC[c]}"/>',
    "braidback": lambda c: f'<path d="M120 118q18 6 20 34" stroke="{HC[c]}" stroke-width="14" fill="none" stroke-linecap="round"/>',
}
# drawn in front, last: a braid brought forward over the left shoulder
FRONT = {
    "braidfront": lambda c: BRAID(HC[c], ((70, 118), (68, 132), (68, 146), (69, 160), (71, 173))) + f'<path d="M66 182l5 10 5-10" fill="{HC[c]}"/>',
}


def svg(cid, skin, style, col, outfit, ex):
    s = _svg(cid, skin, style, col, outfit, ex)
    behind = "".join(f(col) for k, f in BEHIND.items() if k in ex or k == style)
    if behind:
        s = s.replace(BG, BG + behind, 1)
    front = "".join(f(col) for k, f in FRONT.items() if k in ex)
    if front:
        s = s.replace("</g></svg>", front + "</g></svg>", 1)
    return s


def broker():
    """Voice only: a gray chat window with a blinking cursor, and nothing else."""
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><style>@media (prefers-reduced-motion:no-preference)'
            '{.cur{animation:bk 1.1s steps(1) infinite}@keyframes bk{50%{opacity:0}}}</style>'
            '<rect width="200" height="200" fill="#16303f"/>' + BG +
            '<rect x="34" y="54" width="132" height="94" rx="6" fill="#3a3f46"/><rect x="34" y="54" width="132" height="16" rx="6" fill="#2b2f35"/>'
            '<rect x="34" y="64" width="132" height="6" fill="#2b2f35"/>'
            '<g fill="#5a6068"><circle cx="44" cy="62" r="2.6"/><circle cx="52" cy="62" r="2.6"/><circle cx="60" cy="62" r="2.6"/></g>'
            '<rect x="42" y="80" width="56" height="9" rx="4" fill="#4c525a"/><rect x="42" y="94" width="38" height="9" rx="4" fill="#4c525a"/>'
            '<rect x="42" y="126" width="116" height="14" rx="3" fill="#2b2f35"/>'
            '<rect class="cur" x="48" y="129" width="2.5" height="8" fill="#c9ccd1"/></svg>')


# id: skin, hair style, hair color, outfit, extras  (see `look` in courses/cphims/cast.js; 26 cards, same order)
C = {
 # Latina woman, 36: low knot, navy blazer, badge clipped at the collar, night-shift eyes
 "maria": ("tan", "lowknot", "dark", "#23314f", ["blazer", "collarbadge", "tired"]),
 # man, 38: short dark hair, stubble, faded fire department hoodie over navy scrubs, keys on a carabiner
 "sam": ("brown", "short", "dark", "#7a4a46", ["hoodie", "fdhoodie", "stubble", "carabiner", "smirk"]),
 "ochoa": ("olive", "crew", "silver", "#4a4f57", ["blazer", "collar", "lines", "legalpad", "glasseshead"]),
 "marcus": ("deep", "shaved", "black", "#5d4a3a", ["fleecevest", "beard_sp", "glasseschain", "lines", "antacids"]),
 # woman, 28: high ponytail, oversized glasses, cardigan over a Cascade polo, notebook of queue names
 "yesenia": ("tan", "highpony", "black", "#2f6a6a", ["cardigan", "bigglasses", "notebook"]),
 "kiran": ("brown", "neat", "black", "#7fa6d6", ["buttondown", "bluelanyard", "pen", "tired"]),
 "nate": ("light", "hightight", "gray", "#2c5a9a", ["buttondown", "collar", "laptops"]),
 "joan": ("fair", "chinbob", "silver", "#3a3d44", ["cardigan", "collar", "glasses_rimless", "lines", "binder"]),
 "gail": ("fair", "crop", "gray", "#3f5a4a", ["fleece", "keys", "lines", "tired"]),
 # woman, mid forties: tight bun, navy scrubs, a pen behind each ear, arms crossed (Dee's daughter: same tone as Dee)
 "renee": ("olive", "tightbun", "dark", "#22325a", ["scrubs", "pensears", "armscrossed"]),
 # woman, 66: short gray curls, purple fleece, readers on a beaded chain, foil covered dish
 "dee": ("olive", "curls", "gray", "#6a3f8a", ["fleece", "readersbeads", "foildish", "lines", "kindsmile"]),
 # woman, early sixties: short silver hair, readers on her head, navy fleece over scrubs, clipboard on her hip
 "bev": ("light", "pixie", "silver", "#2a3550", ["fleece", "glasseshead", "clipboardhip", "lines"]),
 # man, 54: tired eyes, gray goatee, MedaLink fleece, headset on one ear, travel mug
 "curt": ("fair", "crew", "saltpep", "#3a4a5a", ["fleece", "medalink", "goatee", "headsetear", "travelmug", "tired", "lines"]),
 "broker": None,  # chat only: drawn by broker()
 # teenage boy, 17: sandy hair, rodeo tee, cervical collar, scrape across one cheek
 "wyatt": ("light", "messy", "sandy", "#8a3a2a", ["rodeotee", "ccollar", "scrape"]),
 "irene": ("fair", "shortwhite", "white", "#7a5a6a", ["turtleneck", "cardigan", "glasses_round", "lines", "kindsmile", "coffees"]),
 "glenn": ("light", "neat", "gray", "#2a2f45", ["blazer", "collar", "tie", "glasses_wire", "lines"]),
 "walt": ("fair", "thinwhite", "white", "#5f8f8a", ["whitecoat", "lines", "glasses_half", "foldednote"]),
 "henry": ("light", "parted", "dark", "#23314f", ["graytemple", "blazer", "looseTie", "tired", "hardcase"]),
 "aisha": ("brown", "bun", "black", "#5a5f6a", ["whitecoat", "studs", "phonelow"]),
 # woman, late fifties: gray braid, readers on a cord, navy scrubs, penlight and three pens
 "connie": ("deep", "braidcap", "gray", "#1f2c4a", ["braidfront", "scrubs", "penlight", "glasseschain", "lines"]),
 # woman, 23: messy bun, ceil blue scrubs, stethoscope, badge turned around
 "brooke": ("fair", "messybun", "lightbrown", "#7fa8d0", ["scrubs", "stethoscope", "badgeflip", "freckles"]),
 # woman, fifties: dark hair streaked gray in a low braid, wool blazer, silver earrings, a stack of paper she's read
 "winona": ("tan", "braidcap", "dark", "#5a4636", ["braidback", "grayhair", "blazer", "collar", "hoops", "paperstack"]),
 "brett": ("light", "swept", "dark", "#3f5a7a", ["zip", "collar", "grin", "phonelow"]),
 "theo": ("light", "swept", "saltpep", "#4a6a5a", ["zip", "smile", "stubble", "onecoffee"]),
 "tasha": ("deep", "natural", "black", "#6a4f7a", ["headset", "cardigan", "glasses_rect"]),
}

if __name__ == "__main__":
    out = os.path.join(ROOT, "courses", "cphims", "cast")
    os.makedirs(out, exist_ok=True)
    for cid, spec in C.items():
        open(os.path.join(out, f"{cid}.svg"), "w").write(broker() if spec is None else svg(cid, *spec))
    print(len(C), "cphims avatars ->", out)
