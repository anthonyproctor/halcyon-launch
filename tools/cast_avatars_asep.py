"""Draw illustrated SVG avatars for the ASEP cast ("Hearth") -> courses/asep/cast/<id>.svg.
Same style as tools/cast_avatars_pilot.py: reuses the drawing helpers from tools/cast_avatars.py (loaded without
running its PMP writer), adds the hair styles, clothes and props the ASEP `look` lines call for, a child build for
Rosie, and a portrait of HEARTH itself (berthed to the old station in orbit). Cast as of the "Commissioning" frame
(2026-12-13): the crew aboard wear station clothes with mission patches; the ground loop wears headsets. Run from the repo root."""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_src = open(os.path.join(ROOT, "tools", "cast_avatars.py")).read()
ns = {"os": os}
exec(_src.split("os.makedirs(")[0], ns)  # SK, HC, hair, extras, svg; the PMP file-writing loop is not run
SK, HC = ns["SK"], ns["HC"]
HC.update({"brown": "#5e4030", "lightbrown": "#a87b4f", "chestnut": "#6b4630", "iron": "#6e7176"})
_base_hair, _base_extras = ns["hair"], ns["extras"]

# hair drawn BEHIND the head (the rest is drawn over it)
BACK = {"bob", "shoulder", "braids", "chinbob", "ponytail"}

def hair(style, col):
    h = HC[col]
    extra = {
        # sleek, pulled back; the low knot is drawn behind the head (Nadia)
        "pulledback": f'<path d="M65 92c-3-32 14-52 35-52s38 20 35 52c-3-14-11-24-22-28-8 4-20 4-28 0-10 4-17 14-20 28z" fill="{h}"/><path d="M84 46q16-4 30 4" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/>',
        # short swept gray, a woman's cut (Colleen)
        "sweptshort": f'<path d="M64 92c-4-34 14-52 37-52 22 0 38 16 35 50-3-10-7-18-12-22-14 4-30 2-40-8-8 8-14 18-20 32z" fill="{h}"/>',
        # thinning on top: fringe at the sides and a few strands (Wes)
        "thinning": f'<g fill="{h}"><path d="M65 98c-3-18 0-30 8-38l7 4c-6 8-8 20-8 34z"/><path d="M135 98c3-18 0-30-8-38l-7 4c6 8 8 20 8 34z"/></g><path d="M86 56q14-6 28 0M90 62q10-4 20 0" stroke="{h}" stroke-width="2" fill="none" opacity=".7"/>',
        # close cropped (Amara) and gray buzz (Gus): a thin cap
        "buzz": f'<path d="M67 82c2-26 16-38 33-38s31 12 33 38c-8-10-20-16-33-16s-25 6-33 16z" fill="{h}" opacity=".85"/>',
        # short natural with a little volume (Tess)
        "shortnatural": f'<g fill="{h}"><path d="M66 84c-2-28 14-44 34-44s36 16 34 44c-8-12-20-18-34-18s-26 6-34 18z"/><circle cx="76" cy="54" r="9"/><circle cx="90" cy="45" r="10"/><circle cx="106" cy="44" r="10"/><circle cx="121" cy="51" r="9"/><circle cx="130" cy="64" r="7"/><circle cx="70" cy="66" r="7"/></g>',
        # dark curls on top (Beto)
        "curlytop": f'<g fill="{h}"><path d="M67 84c0-24 14-38 33-38s33 14 33 38c-8-10-20-16-33-16s-25 6-33 16z"/><circle cx="74" cy="62" r="9"/><circle cx="86" cy="50" r="10"/><circle cx="100" cy="46" r="10"/><circle cx="114" cy="50" r="10"/><circle cx="126" cy="61" r="9"/><circle cx="80" cy="56" r="7"/><circle cx="120" cy="56" r="7"/></g>',
        # overdue for a cut: shaggy fringe over the brow and over the ears (Jun)
        "shag": f'<path d="M62 100c-6-40 12-62 38-62s44 22 38 62l-6-12-2 8c-2-10-4-18-8-22l-4 10-6-12-6 10-6-12-6 10-6-12-5 12-5-10c-6 6-10 14-12 24l-2-8z" fill="{h}"/>',
        # short feminine crop with side fringe (Irena)
        "cropf": f'<path d="M64 90c-3-32 14-50 36-50s38 18 36 50c-3-12-7-20-12-24-12 2-26-2-36-10-10 6-18 18-24 34z" fill="{h}"/>',
        # neatly combed with a side part (Pavel)
        "combed": f'<path d="M66 82c0-28 16-42 36-42 18 0 34 12 32 40-6-12-18-18-30-18l-4-4c-10 2-22 8-34 24z" fill="{h}"/><path d="M84 46q-6 8-8 20" stroke="#000" stroke-opacity=".22" stroke-width="2" fill="none"/>',
        # short squared cut with a blunt side fringe, iron gray (Pruitt)
        "squared": f'<path d="M64 98c-5-38 12-58 36-58s41 20 36 58l-4-2c0-14-3-24-7-28H92c-8 0-16 4-20 12-4 6-5 12-5 18z" fill="{h}"/><path d="M92 68h33" stroke="#000" stroke-opacity=".18" stroke-width="2"/>',
        # sleek with a center part and a short braid pinned flat across the crown (Lucia, aboard)
        "braidpinned": f'<path d="M66 90c-3-30 13-48 34-48s37 18 34 48c-3-14-10-22-18-26-6 2-10 0-16-4-6 4-10 6-16 4-8 4-15 12-18 26z" fill="{h}"/><path d="M100 44q-2 8 0 16" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none"/>'
                       f'<path d="M108 46q26 4 30 34l-2 14q-6 2-10-2l2-12q-2-20-22-26z" fill="{h}" stroke="#000" stroke-opacity=".3" stroke-width="1"/>'
                       '<path d="M112 50l4 5 5-4M120 54l3 6 6-3M126 61l2 7 6-2M130 70l1 7 6-1M131 80v7l6 0" stroke="#fff" stroke-opacity=".32" stroke-width="1.6" fill="none" stroke-linejoin="round"/>'
                       '<path d="M116 46l8 6M134 86l-6 4" stroke="#c9ccd1" stroke-width="2" stroke-linecap="round"/>',
        # sleek, pinned back, no knot showing, a small clip above one ear (Flight)
        "pinnedback": f'<path d="M65 92c-3-32 14-52 35-52s38 20 35 52c-3-14-10-24-20-28-10 4-20 4-30 0-10 4-17 14-20 28z" fill="{h}"/><path d="M80 50q20-8 40 0" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/><rect x="122" y="66" width="10" height="4" rx="2" fill="#c9ccd1" transform="rotate(50 127 68)"/>',
        # shaved head: no hair at all; a shine on the scalp comes from extras (Abe)
        "none": "",
        # ponytail out the back of a ball cap (Callie): hair sides here, cap and tail come from extras
        "capsides": f'<g fill="{h}"><path d="M66 92c-2-10 0-18 4-24h8c-4 6-6 14-6 24z"/><path d="M134 92c2-10 0-18-4-24h-8c4 6 6 14 6 24z"/></g>',
    }
    return extra[style] if style in extra else _base_hair(style, col, None)

def extras(ex, sk):
    """Head and face extras, drawn over the hair."""
    out = [_base_extras(ex, sk)]; add = out.append
    if "pencil" in ex: add('<rect x="130" y="72" width="4" height="24" rx="1.5" fill="#e0b25c" stroke="#5a3a1a" stroke-width="1" transform="rotate(24 132 84)"/>')
    if "safetyhead" in ex: add('<path d="M74 54h52v4q-2 9-12 9h-8l-6-5-6 5h-8q-10 0-12-9z" fill="#d8f0f7" fill-opacity=".55" stroke="#e8b13a" stroke-width="2.5"/>')
    if "weathered" in ex: add('<path d="M74 92l-6-2M74 96l-6 1M126 92l6-2M126 96l6 1M88 70q12-3 24 0M90 75q10-2 20 0M92 112q-4 4-8 2M108 112q4 4 8 2" stroke="#000" stroke-opacity=".22" stroke-width="1.5" fill="none"/>')
    if "ballcap" in ex: add(CAP)
    if "shine" in ex: add('<ellipse cx="86" cy="64" rx="12" ry="5" fill="#fff" opacity=".2" transform="rotate(-24 86 64)"/><path d="M68 84q4-30 32-34" stroke="#000" stroke-opacity=".06" stroke-width="6" fill="none"/>')
    if "beard" in ex:  # short beard and mustache, the mouth redrawn on top so it still reads
        b = ex["beard"]; add(f'<path d="M72 102q2 34 28 36t28-36q-4 12-10 14-10-3-18-3t-18 3q-6-2-10-14z" fill="{b}"/><path d="M86 114q14-7 28 0q-2 5-14 4q-12 1-14-4z" fill="{b}"/><path d="M92 121q8 3 16 0" stroke="#5a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/>')
    if "strands" in ex:  # a few loose strands floating up in zero g (Nadia)
        add(f'<path d="M74 64q-8-4-6-12M128 60q8-2 8-10M118 50q8-2 10-8" stroke="{ex["strands"]}" stroke-width="2" fill="none" stroke-linecap="round"/>')
    if "headseton" in ex:  # headset on the head, boom mic down at the mouth
        add('<path d="M62 96C58 30 142 30 138 96" fill="none" stroke="#2b2b2b" stroke-width="5"/><rect x="56" y="86" width="14" height="24" rx="6" fill="#2b2b2b"/><rect x="130" y="86" width="14" height="24" rx="6" fill="#2b2b2b"/><rect x="58" y="92" width="4" height="12" rx="2" fill="#4a5058"/><path d="M64 108q2 16 20 16" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="82" y="120" width="9" height="6" rx="3" fill="#2b2b2b"/>')
    if "rimless" in ex: add('<g fill="#d8e6ee" fill-opacity=".18" stroke="#8a9098" stroke-width="1.6"><rect x="75" y="87" width="21" height="14" rx="4"/><rect x="104" y="87" width="21" height="14" rx="4"/></g><path d="M96 93h8" stroke="#8a9098" stroke-width="1.6"/>')
    return "".join(out)

# clothes, clipped to the body shape
def cloth(ex):
    out = []; add = out.append
    if "plaid" in ex: add('<rect width="200" height="200" fill="url(#plaid)"/>')
    if "quilted" in ex: add('<path d="M0 162h200M0 174h200M0 186h200M0 198h200" stroke="#000" stroke-opacity=".22" stroke-width="2"/>')
    if "blazernavy" in ex: add('<path d="M20 200V140h60l20 30 20-30h60v60z" fill="#1f2f55"/><path d="M80 148l20 26 20-26" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>')
    if "suit" in ex: add('<path d="M20 200V140h62l18 36 18-36h62v60z" fill="#3a3d44"/><path d="M82 150l18 26 18-26" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2.5"/>')
    if "cardigan" in ex: add(f'<path d="M20 200V140h66l6 60zM180 200V140h-66l-6 60z" fill="{ex["cardigan"]}"/><g fill="#f3f1ec" opacity=".8"><circle cx="90" cy="176" r="2"/><circle cx="90" cy="190" r="2"/></g>')
    if "hoodie" in ex: add('<path d="M20 200V140h70l10 30 10-30h70v60z" fill="#7a2e3a"/><path d="M93 160v22M107 160v22" stroke="#f3f1ec" stroke-width="2"/><rect x="84" y="186" width="32" height="14" rx="3" fill="#000" opacity=".15"/>')
    if "workjacket" in ex: add(f'<path d="M20 200V140h70l10 22 10-22h70v60z" fill="{ex["workjacket"]}"/><rect x="118" y="172" width="20" height="14" rx="2" fill="#000" opacity=".15"/>')
    if "coveralls" in ex: add('<path d="M100 150v50" stroke="#c9ccd1" stroke-width="2.5"/><rect x="62" y="166" width="24" height="20" rx="2" fill="#000" opacity=".18"/><rect x="66" y="158" width="12" height="18" rx="2" fill="#111"/><rect x="68" y="160" width="8" height="12" rx="1" fill="#8dbcd4"/><rect x="62" y="166" width="24" height="20" rx="2" fill="#2c5d93"/>')
    if "polo" in ex: add('<path d="M100 152v18" stroke="#000" stroke-opacity=".3" stroke-width="2"/><circle cx="100" cy="160" r="1.6" fill="#f3f1ec"/><circle cx="100" cy="167" r="1.6" fill="#f3f1ec"/>')
    if "logo" in ex: add(ex["logo"])
    if "patch" in ex: add(PATCH[ex["patch"]])
    return "".join(out)

# collars and things at the neck, drawn over the neck
def collar(ex):
    out = []; add = out.append
    if "quarterzip" in ex: add(f'<path d="M84 146q16 10 32 0v10q-16 8-32 0z" fill="{ex["quarterzip"]}"/><path d="M100 154v22" stroke="#c9ccd1" stroke-width="2.5"/><rect x="98" y="172" width="4" height="7" rx="1" fill="#c9ccd1"/>')
    if "zipped" in ex: add(f'<path d="M84 138q16 10 32 0v18q-16 8-32 0z" fill="{ex["zipped"]}"/><path d="M84 138q16 10 32 0" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/><path d="M100 146v54" stroke="#6b5a3a" stroke-width="2.5"/>')
    if "collarpts" in ex: add(f'<path d="M86 148l14 12 14-12-4 12-10 4-10-4z" fill="{ex["collarpts"]}"/>')
    if "whiteshirt" in ex: add('<path d="M86 148l14 22 14-22z" fill="#f3f1ec"/><path d="M86 148l6 10 8-2M114 148l-6 10-8-2" fill="#fff"/>')
    if "hood" in ex: add('<path d="M70 156q30-18 60 0q-4-10-30-12t-30 12z" fill="#6a2530"/>')
    if "polocollar" in ex: add(f'<path d="M84 148l16 6 16-6-2 10-14-2-14 2z" fill="{ex["polocollar"]}"/>')
    if "beadchain" in ex: add('<path d="M78 98q-10 34 8 52M122 98q10 34-8 52" fill="none" stroke="#c96b4a" stroke-width="2.5" stroke-dasharray=".1 4.5" stroke-linecap="round"/>')
    if "glassescollar" in ex: add('<g fill="#d8e6ee" fill-opacity=".4" stroke="#2b2b2b" stroke-width="2"><circle cx="93" cy="160" r="5"/><circle cx="107" cy="160" r="5"/></g><path d="M98 160h4" stroke="#2b2b2b" stroke-width="2"/>')
    if "safetycollar" in ex: add('<path d="M88 158h24v3q-2 6-8 6h-2l-2-3-2 3h-2q-6 0-8-6z" fill="#d8f0f7" fill-opacity=".6" stroke="#e8b13a" stroke-width="2"/>')
    if "badge" in ex: add(f'<path d="M86 148l14 26 14-26" fill="none" stroke="{ex["badge"]}" stroke-width="3"/><rect x="92" y="172" width="16" height="12" rx="2" fill="#f3f1ec"/><rect x="94" y="174" width="12" height="3" fill="{ex["badge"]}"/>')
    if "brooch" in ex: add('<circle cx="122" cy="164" r="3.5" fill="#d9b24c" stroke="#8a6a2a" stroke-width="1"/>')
    if "headsetneck" in ex: add('<path d="M74 150q26 14 52 0" fill="none" stroke="#2b2b2b" stroke-width="5"/><rect x="66" y="142" width="12" height="16" rx="4" fill="#2b2b2b"/><rect x="122" y="142" width="12" height="16" rx="4" fill="#2b2b2b"/><path d="M72 156q6 10 16 10" stroke="#2b2b2b" stroke-width="2.5" fill="none"/>')
    if "tee" in ex: add(f'<path d="M86 146q14 14 28 0" fill="none" stroke="{ex["tee"]}" stroke-width="4"/>')
    if "earbuds" in ex:  # wired earbuds draped unevenly, orange cord (not a stethoscope)
        add('<path d="M84 146q-4 10 4 18M116 146q8 18 2 32" stroke="#e8893a" stroke-width="1.8" fill="none"/><path d="M88 164l-2 7" stroke="#f3f1ec" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="85" cy="173" rx="3.6" ry="3" fill="#f3f1ec"/><path d="M118 178l3 6" stroke="#f3f1ec" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="122" cy="186" rx="3.6" ry="3" fill="#f3f1ec"/>')
    if "glassestucked" in ex: add('<path d="M100 150v18" stroke="#2b2b2b" stroke-width="1.5"/><g fill="#d8e6ee" fill-opacity=".45" stroke="#2b2b2b" stroke-width="2"><circle cx="93" cy="172" r="5"/><circle cx="107" cy="172" r="5"/></g><path d="M98 172h4" stroke="#2b2b2b" stroke-width="2"/>')
    if "cordglasses" in ex: add('<path d="M88 160q-8-8-4-22M112 160q8-8 4-22" stroke="#2b2b2b" stroke-width="1.4" fill="none"/><g fill="#d8e6ee" fill-opacity=".4" stroke="#2b2b2b" stroke-width="2"><rect x="84" y="156" width="14" height="9" rx="3"/><rect x="102" y="156" width="14" height="9" rx="3"/></g><path d="M98 160h4" stroke="#2b2b2b" stroke-width="2"/>')
    if "strap" in ex: add(f'<path d="M58 160L136 200" stroke="{ex["strap"]}" stroke-width="9"/>')
    return "".join(out)

HAND = lambda sk, x, y, r=8: f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*0.85:.1f}" fill="{sk}"/>'

# props in hand, drawn last
def props(ex, sk):
    out = []; add = out.append
    if "laptoparm" in ex: add(f'<g transform="rotate(-12 58 176)"><rect x="22" y="166" width="70" height="16" rx="3" fill="#4a5058"/><rect x="22" y="173" width="70" height="2" fill="#9aa1a8"/><circle cx="86" cy="170" r="1.6" fill="#8dbcd4"/></g>{HAND(sk, 72, 184, 8)}')
    if "redpen" in ex: add(f'<rect x="146" y="166" width="4.5" height="24" rx="2" fill="#c0392b" transform="rotate(28 148 178)"/>{HAND(sk, 148, 184)}')
    if "mug" in ex: add(f'<rect x="132" y="170" width="20" height="24" rx="3" fill="#e9e4d8"/><path d="M152 176q8 0 8 7t-8 7" fill="none" stroke="#e9e4d8" stroke-width="3.5"/><rect x="132" y="174" width="20" height="4" fill="#2f5d8a"/>{HAND(sk, 136, 190, 9)}')
    if "papercup" in ex: add(f'<path d="M134 168h20l-3 28h-14z" fill="#f3f1ec"/><path d="M135 178h18l-1 10h-16z" fill="#8a6f47"/><rect x="132" y="165" width="24" height="5" rx="2" fill="#e0ddd5"/>{HAND(sk, 136, 192, 8)}')
    if "travelmug" in ex: add(f'<rect x="136" y="162" width="18" height="34" rx="4" fill="#5f6b78"/><rect x="134" y="158" width="22" height="7" rx="3" fill="#1e1a18"/>{HAND(sk, 140, 186, 9)}')
    if "wristcup" in ex: add(f'<path d="M134 168h20l-3 28h-14z" fill="#f3f1ec"/><rect x="132" y="165" width="24" height="5" rx="2" fill="#e0ddd5"/><path d="M140 176h8" stroke="#c0392b" stroke-width="2"/>{HAND(sk, 137, 190, 9)}<rect x="122" y="188" width="10" height="10" rx="2" fill="#1e2a44"/><circle cx="127" cy="193" r="2" fill="#c9ccd1"/><path d="M127 198q-12 2-20 0" stroke="#2a6ac0" stroke-width="1.5" fill="none"/>')
    if "contract" in ex: add('<path d="M50 200l6-34h52l-2 34z" fill="#2b2f36"/><rect x="60" y="170" width="44" height="30" rx="1" fill="#f3f1ec"/><path d="M64 176h34M64 181h30M64 186h34" stroke="#9aa4ad" stroke-width="1.5"/><path d="M66 194q4-6 7 0t7-2 6 1" stroke="#1f2f55" stroke-width="1.6" fill="none"/>')
    if "stickerlaptop" in ex: add('<path d="M48 200l4-36h72l4 36z" fill="#3a3d44"/><circle cx="66" cy="176" r="6" fill="#e0b25c"/><rect x="80" y="172" width="16" height="10" rx="2" fill="#3f9a5a" transform="rotate(-8 88 177)"/><path d="M106 176l6-6 6 6-6 6z" fill="#e04a3b"/><circle cx="96" cy="190" r="5" fill="#7fa6c9"/><rect x="108" y="186" width="12" height="8" rx="4" fill="#c9a0d6"/>')
    if "carryon" in ex: add('<path d="M150 200v-38h14v38" fill="none" stroke="#2b2b2b" stroke-width="3.5"/><rect x="146" y="156" width="22" height="7" rx="3" fill="#1e1a18"/>')
    if "clipboardchest" in ex: add(f'<rect x="72" y="160" width="56" height="40" rx="3" fill="#8a6f47"/><rect x="77" y="168" width="46" height="32" fill="#f3f1ec"/><rect x="90" y="156" width="20" height="8" rx="2" fill="#9aa4ad"/><path d="M82 176h34M82 182h28M82 188h34" stroke="#c0392b" stroke-opacity=".55" stroke-width="1.5"/>{HAND(sk, 72, 184, 8)}{HAND(sk, 128, 184, 8)}')
    if "phonepen" in ex: add(f'<rect x="140" y="166" width="14" height="24" rx="3" fill="#111" transform="rotate(-10 147 178)"/><rect x="142" y="169" width="10" height="17" rx="1" fill="#f3f1ec" transform="rotate(-10 147 178)"/><path d="M143 173h8M143 177h8M143 181h5" stroke="#2f6fd0" stroke-width="1.5" transform="rotate(-10 147 178)"/>{HAND(sk, 146, 192, 8)}<rect x="54" y="170" width="4" height="22" rx="1.5" fill="#1f2f55" transform="rotate(-20 56 181)"/>{HAND(sk, 58, 190, 8)}')
    if "torque" in ex: add(f'<path d="M128 200L170 150" stroke="#9aa1a8" stroke-width="6" stroke-linecap="round"/><circle cx="170" cy="150" r="7" fill="#6b6f75"/><rect x="140" y="178" width="14" height="10" rx="2" fill="#c0392b" transform="rotate(-50 147 183)"/>{HAND(sk, 138, 190, 10)}')
    if "table" in ex: add('<rect x="0" y="184" width="200" height="16" fill="#5a3d2a"/><rect x="0" y="184" width="200" height="3" fill="#7a5638"/><rect x="58" y="188" width="44" height="4" rx="2" fill="#1e1a18"/><rect x="58" y="188" width="8" height="4" rx="1" fill="#d9b24c"/>')
    if "notebook" in ex: add(f'<rect x="120" y="164" width="34" height="36" rx="2" fill="#2f5d8a"/><rect x="124" y="164" width="30" height="36" rx="1" fill="#f3f1ec"/><path d="M128 172h20M128 178h20M128 184h14" stroke="#9aa4ad" stroke-width="1.5"/><path d="M128 170h4" stroke="#c0392b" stroke-width="2"/>{HAND(sk, 122, 190, 8)}')
    if "medkit" in ex: add('<path d="M58 182q2-6 6-6" stroke="#2b2b2b" stroke-width="2.5" fill="none"/><rect x="48" y="180" width="26" height="20" rx="4" fill="#c0392b"/><path d="M61 184v12M55 190h12" stroke="#f3f1ec" stroke-width="3"/>')
    if "reqset" in ex:  # a fat printed requirement set, colored tabs sticking out the top and side
        add('<g transform="rotate(-6 100 182)"><g fill="#e0b25c"><rect x="78" y="156" width="7" height="10" rx="1"/></g><rect x="92" y="154" width="7" height="12" rx="1" fill="#2f6fd0"/><rect x="106" y="156" width="7" height="10" rx="1" fill="#c0392b"/><rect x="120" y="155" width="7" height="11" rx="1" fill="#3f9a5a"/>'
            '<rect x="134" y="168" width="10" height="6" rx="1" fill="#e0b25c"/><rect x="134" y="178" width="10" height="6" rx="1" fill="#c96b4a"/><rect x="134" y="188" width="10" height="6" rx="1" fill="#2f6fd0"/>'
            '<rect x="68" y="166" width="70" height="40" rx="2" fill="#d9d5cc"/><rect x="66" y="162" width="70" height="40" rx="2" fill="#f3f1ec"/><path d="M68 205h70M68 201h70" stroke="#b8b3a8" stroke-width="1"/><path d="M74 170h40M74 176h52M74 182h46M74 188h52M74 194h30" stroke="#9aa4ad" stroke-width="1.5"/><path d="M74 170h14" stroke="#1f2f55" stroke-width="2.5"/></g>'
            f'{HAND(sk, 66, 190, 8)}{HAND(sk, 136, 192, 8)}')
    if "consolenote" in ex:  # spiral notebook open on the console in front of her (Colleen)
        add(CONSOLE + '<rect x="50" y="178" width="34" height="22" fill="#f3f1ec"/><rect x="86" y="178" width="34" height="22" fill="#f3f1ec"/><path d="M85 180v20" stroke="#9aa4ad" stroke-width="2" stroke-dasharray="2 2"/><path d="M54 184h24M54 189h20M54 194h24M90 184h20M90 189h24" stroke="#2f5d8a" stroke-width="1.4" opacity=".7"/>')
    if "sticky" in ex:  # a sticky note held flat on the console under one finger (Helen)
        add(CONSOLE + f'<rect x="112" y="178" width="24" height="20" fill="#f3d36a" transform="rotate(-4 124 188)"/><path d="M116 186h14M116 191h10" stroke="#8a6a2a" stroke-width="1.3" transform="rotate(-4 124 188)"/><ellipse cx="126" cy="184" rx="5" ry="7" fill="{sk}"/><ellipse cx="134" cy="194" rx="11" ry="8" fill="{sk}"/>')
    if "tablelaptop" in ex:  # open laptop on the table, a headset lying beside it (Amara)
        add('<rect x="0" y="184" width="200" height="16" fill="#5a3d2a"/><rect x="0" y="184" width="200" height="3" fill="#7a5638"/>'
            '<path d="M24 184l6-30h50l-6 30z" fill="#4a5058"/><path d="M29 180l5-22h41l-5 22z" fill="#8dbcd4" opacity=".55"/><rect x="18" y="183" width="64" height="4" rx="2" fill="#9aa1a8"/>'
            '<path d="M128 184q12-18 32-6" stroke="#2b2b2b" stroke-width="4" fill="none"/><rect x="122" y="178" width="12" height="9" rx="3" fill="#2b2b2b"/><rect x="156" y="176" width="12" height="9" rx="3" fill="#2b2b2b"/><path d="M128 186q-10 4-18 0" stroke="#2b2b2b" stroke-width="2" fill="none"/>')
    if "benchlaptop" in ex:  # laptop open on the workbench (Pavel)
        add('<rect x="0" y="186" width="200" height="14" fill="#6b6f75"/><rect x="0" y="186" width="200" height="3" fill="#9aa1a8"/>'
            '<path d="M22 186l6-28h50l-6 28z" fill="#3a3d44"/><path d="M27 182l5-20h41l-5 20z" fill="#7fc0a0" opacity=".5"/><rect x="16" y="185" width="64" height="4" rx="2" fill="#9aa1a8"/>')
    return "".join(out)

CONSOLE = '<rect x="0" y="176" width="200" height="24" fill="#2b3038"/><rect x="0" y="176" width="200" height="3" fill="#4a5058"/>'
# mission patches, worn on the chest: HEARTH (FRO), Halo's crew, the station's
PATCH = {
    "hearth": '<circle cx="126" cy="174" r="8" fill="#1a2b45" stroke="#e8893a" stroke-width="2.2"/><rect x="120" y="171" width="12" height="6" rx="3" fill="#f3f1ec"/><circle cx="126" cy="167.5" r="1.2" fill="#e8893a"/>',
    "halo":   '<circle cx="126" cy="174" r="8" fill="#14223a" stroke="#e0b25c" stroke-width="2.2"/><ellipse cx="126" cy="174" rx="5.5" ry="2.4" fill="none" stroke="#f3f1ec" stroke-width="1.6"/><circle cx="126" cy="174" r="1.6" fill="#e0b25c"/>',
    "station": '<path d="M118 166h16v10q0 7-8 10-8-3-8-10z" fill="#1d4f8a" stroke="#f3f1ec" stroke-width="1.8"/><path d="M121 174h10M126 169v12" stroke="#f3f1ec" stroke-width="1.4"/><circle cx="126" cy="174" r="2" fill="#e0b25c"/>',
    "agency": '<circle cx="126" cy="174" r="7" fill="#1d4f8a" stroke="#c9ccd1" stroke-width="1.6"/><path d="M120 176q6-8 12-4" stroke="#f3f1ec" stroke-width="1.5" fill="none"/>',
}

BODY = {
    "avg": "M40 200c4-34 28-52 60-52s56 18 60 52z",
    "heavy": "M24 200c4-36 36-54 76-54s72 18 76 54z",
    "slim": "M48 200c4-32 24-50 52-50s48 18 52 50z",
}

def svg(cid, skin, style, col, outfit, ex, build="avg", bg="", behind=""):
    """One adult portrait, same layout and motion as the pilot set. ex is a dict: key -> value (or True)."""
    s = SK[skin]
    mouth = ('<path d="M90 118q10 8 20 0" stroke="#5a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/>' if "smile" in ex else
             '<path d="M90 120q10 3 20-2" stroke="#5a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/>' if "smirk" in ex else
             '<path d="M92 120h16" stroke="#5a2e2e" stroke-width="3" stroke-linecap="round"/>')
    back = hair(style, col) if style in BACK else ""
    front = "" if back else hair(style, col)
    seed = sum(map(ord, cid)); d1 = round(2 + seed % 40 / 10, 1); d2 = round(seed % 17 / 10, 1)
    body = BODY[build]
    defs = ('<defs><clipPath id="bd"><path d="' + body + '"/></clipPath>'
            '<pattern id="plaid" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#9b3b32"/>'
            '<path d="M0 8h16M8 0v16" stroke="#2a1d1a" stroke-width="4" opacity=".45"/><path d="M0 2h16M2 0v16" stroke="#e8d7b0" stroke-width="1" opacity=".5"/></pattern></defs>')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{defs}<style>@media (prefers-reduced-motion:no-preference){{.eyes{{animation:bl {d1+3}s infinite;animation-delay:{d2}s;transform-box:fill-box;transform-origin:center}}@keyframes bl{{0%,94%,100%{{transform:scaleY(1)}}97%{{transform:scaleY(.1)}}}}.body{{animation:br 4.5s ease-in-out infinite;animation-delay:{d2}s;transform-origin:100px 200px}}@keyframes br{{50%{{transform:translateY(-2px) scale(1.006)}}}}}}</style><g class="body"><rect width="200" height="200" fill="#16303f"/><circle cx="100" cy="100" r="96" fill="#1d4052"/>{bg}
{behind}{back}<path d="{body}" fill="{outfit}"/><g clip-path="url(#bd)">{cloth(ex)}</g><rect x="88" y="126" width="24" height="26" rx="8" fill="{s}"/>{collar(ex)}
<ellipse cx="66" cy="98" rx="6" ry="9" fill="{s}"/><ellipse cx="134" cy="98" rx="6" ry="9" fill="{s}"/><ellipse cx="100" cy="94" rx="34" ry="42" fill="{s}"/>
<g class="eyes"><circle cx="86" cy="94" r="3.4" fill="#1e1a18"/><circle cx="114" cy="94" r="3.4" fill="#1e1a18"/></g><path d="M79 85q7-4 14 0M107 85q7-4 14 0" stroke="#1e1a18" stroke-opacity=".7" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M100 98v10q-3 2-6 0" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>{mouth}{front}{extras(ex, s)}{props(ex, s)}</g></svg>'''

def rosie():
    """Rosie, 4: rounder face set lower, smaller shoulders, lopsided pigtails, purple T shirt, crayon rocket held up."""
    s = SK["olive"]; h = HC["lightbrown"]
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><style>@media (prefers-reduced-motion:no-preference){{.eyes{{animation:bl 4.6s infinite;animation-delay:.4s;transform-box:fill-box;transform-origin:center}}@keyframes bl{{0%,94%,100%{{transform:scaleY(1)}}97%{{transform:scaleY(.1)}}}}.body{{animation:br 3.6s ease-in-out infinite;animation-delay:.4s;transform-origin:100px 200px}}@keyframes br{{50%{{transform:translateY(-2px) scale(1.008)}}}}}}</style><g class="body"><rect width="200" height="200" fill="#16303f"/><circle cx="100" cy="100" r="96" fill="#1d4052"/>
<g fill="{h}"><ellipse cx="54" cy="84" rx="11" ry="15" transform="rotate(-35 54 84)"/><ellipse cx="148" cy="110" rx="10" ry="16" transform="rotate(25 148 110)"/></g><circle cx="62" cy="92" r="4" fill="#e0b25c"/><circle cx="141" cy="100" r="4" fill="#e0b25c"/>
<path d="M54 200c4-26 22-40 46-40s42 14 46 40z" fill="#7b4fb0"/><path d="M62 172q6-4 10 2q4 4 8-2" stroke="#2f9a6a" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="92" y="130" width="16" height="34" rx="7" fill="{s}"/><path d="M88 160q12 8 24 0" fill="none" stroke="#5e3a8a" stroke-width="3"/>
<ellipse cx="62" cy="104" rx="6" ry="8" fill="{s}"/><ellipse cx="138" cy="104" rx="6" ry="8" fill="{s}"/><ellipse cx="100" cy="102" rx="38" ry="38" fill="{s}"/>
<path d="M62 100c-4-34 14-54 38-54s42 20 38 54c-6-14-14-22-24-26-8 6-20 8-30 4-10 4-18 10-22 22z" fill="{h}"/>
<circle cx="80" cy="116" r="7" fill="#e06a6a" opacity=".25"/><circle cx="120" cy="116" r="7" fill="#e06a6a" opacity=".25"/>
<g class="eyes"><circle cx="87" cy="104" r="4.2" fill="#1e1a18"/><circle cx="113" cy="104" r="4.2" fill="#1e1a18"/><circle cx="88.4" cy="102.6" r="1.3" fill="#fff"/><circle cx="114.4" cy="102.6" r="1.3" fill="#fff"/></g><path d="M81 95q6-3 12 0M107 95q6-3 12 0" stroke="{h}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M98 110q2 3 4 0" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M90 121q10 9 20 0z" fill="#fff" stroke="#5a2e2e" stroke-width="2.5" stroke-linejoin="round"/>
<g transform="rotate(-4 100 180)"><rect x="64" y="154" width="72" height="50" rx="2" fill="#f8f5ee"/><path d="M100 160q10 10 8 28h-16q-2-18 8-28z" fill="#8e5cc7" stroke="#5e3a8a" stroke-width="1.5"/><path d="M92 188l-7 8 7-2zM108 188l7 8-7-2z" fill="#8e5cc7"/><path d="M96 196l4 6 4-6" fill="#f0a030"/>
<g fill="#ffe082" stroke="#5e3a8a" stroke-width=".8"><circle cx="96" cy="172" r="2.6"/><circle cx="104" cy="172" r="2.6"/><circle cx="96" cy="180" r="2.6"/><circle cx="104" cy="180" r="2.6"/></g>
<path d="M70 162l3 3M74 160l1 4M128 166l3-2" stroke="#e0b25c" stroke-width="1.6"/></g>
<ellipse cx="66" cy="180" rx="8" ry="7" fill="{s}"/><ellipse cx="134" cy="178" rx="8" ry="7" fill="{s}"/>
</g></svg>'''

def hearth():
    """HEARTH in orbit: the white blanketed cylinder berthed to the front of the larger, older station, a squat power
    node with solar wings on the far end and a small capsule beyond, dark space behind and a sliver of Earth below.
    Stars and a nav light twinkle and the stack drifts like the people breathe; all of it stops for reduced motion."""
    stars = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" opacity="{o}"/>' for x, y, r, o in (
        (24, 52, .9, .7), (40, 26, .7, .5), (66, 40, 1.1, .8), (92, 18, .7, .6), (120, 34, .9, .7), (150, 22, .7, .5),
        (176, 48, 1, .8), (30, 92, .7, .5), (186, 84, .8, .6), (58, 70, .6, .4), (138, 58, .6, .5), (108, 62, .5, .4)))
    blanket = "".join(f'<path d="M{x} 78v52" stroke="#000" stroke-opacity=".07" stroke-width="1.2"/>' for x in range(34, 92, 9))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="mli" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbf8"/><stop offset=".45" stop-color="#e6e4dc"/><stop offset="1" stop-color="#a9aba6"/></linearGradient><linearGradient id="old" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d4c6"/><stop offset=".5" stop-color="#b9b4a4"/><stop offset="1" stop-color="#7d7a70"/></linearGradient><radialGradient id="earth" cx=".5" cy=".5" r=".5"><stop offset=".9" stop-color="#2f6fb0"/><stop offset=".975" stop-color="#7fc4ec"/><stop offset="1" stop-color="#bfe6ff" stop-opacity="0"/></radialGradient><clipPath id="disc"><circle cx="100" cy="100" r="96"/></clipPath></defs><style>@media (prefers-reduced-motion:no-preference){{.tw{{animation:tw 3.2s ease-in-out infinite}}.tw2{{animation-delay:1.4s}}@keyframes tw{{50%{{opacity:.25}}}}.nav{{animation:nv 2.4s steps(1) infinite}}@keyframes nv{{50%{{opacity:.15}}}}.body{{animation:br 6s ease-in-out infinite;transform-origin:100px 110px}}@keyframes br{{50%{{transform:translateY(-1.5px) rotate(-.6deg)}}}}}}</style>
<rect width="200" height="200" fill="#070d16"/><circle cx="100" cy="100" r="96" fill="#0b1522"/>
<g clip-path="url(#disc)"><g class="tw">{stars}</g><g class="tw tw2"><circle cx="160" cy="70" r=".9" fill="#fff"/><circle cx="16" cy="120" r=".8" fill="#fff"/><circle cx="84" cy="30" r=".8" fill="#fff"/></g>
<circle cx="70" cy="430" r="270" fill="url(#earth)"/><path d="M-40 200q60-46 200-36" stroke="#f3f1ec" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/><path d="M10 196q40-18 90-20" stroke="#f3f1ec" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/></g>
<g class="body">
<path d="M161 32h14v44h-14zM161 140h14v44h-14z" fill="#1f3a64" stroke="#7d8a9a" stroke-width="1"/><path d="M161 43h14M161 54h14M161 65h14M161 151h14M161 162h14M161 173h14M168 32v44M168 140v44" stroke="#7d8a9a" stroke-width=".8"/><path d="M168 76v64" stroke="#9aa1a8" stroke-width="2.5"/>
<rect x="156" y="88" width="24" height="40" rx="4" fill="url(#old)"/><path d="M180 100h6l8 4v8l-8 4h-6z" fill="#c9ccd1"/><path d="M186 100v16" stroke="#7d7a70" stroke-width="1.5"/>
<rect x="104" y="70" width="54" height="76" rx="6" fill="url(#old)"/><path d="M118 70v76M132 70v76M146 70v76" stroke="#000" stroke-opacity=".12" stroke-width="1.5"/><rect x="112" y="80" width="10" height="7" rx="1" fill="#3a3d44"/><path d="M104 132h54" stroke="#000" stroke-opacity=".15" stroke-width="2"/><rect x="124" y="58" width="16" height="12" fill="#9aa1a8"/><path d="M120 58h24" stroke="#7d7a70" stroke-width="2"/>
<rect x="94" y="90" width="12" height="36" rx="2" fill="#8e959c"/><path d="M96 90v36M104 90v36" stroke="#5a6168" stroke-width="1.5"/>
<path d="M30 80h60a6 6 0 0 1 6 6v44a6 6 0 0 1-6 6H30z" fill="url(#mli)"/>{blanket}<path d="M30 92h66M30 124h66" stroke="#000" stroke-opacity=".1" stroke-width="1.2"/>
<ellipse cx="30" cy="108" rx="10" ry="28" fill="#eeede7"/><ellipse cx="30" cy="108" rx="10" ry="28" fill="none" stroke="#b9b8b0" stroke-width="1.5"/><ellipse cx="29" cy="108" rx="4.5" ry="10" fill="#5a6168"/>
<path d="M48 80v-6h6v6M74 136v6h6v-6" fill="#c9ccd1"/>
<text x="63" y="112" text-anchor="middle" font-family="Arial" font-weight="700" font-size="8" fill="#6f767d" letter-spacing="1.5">HEARTH</text>
<circle class="nav" cx="34" cy="80" r="1.8" fill="#ff5a4a"/><circle class="nav" cx="158" cy="146" r="1.6" fill="#7fe08a"/>
</g></svg>'''

# id: skin, hair style, hair color, outfit, extras, build, bg  (see `look` in courses/asep/cast.js)
# Brooks family (Frank, Nadia, Callie, Rosie) share warm tan/olive skin; the rest are a varied Colorado mix.
SCREENS = '<g opacity=".7"><rect x="14" y="40" width="40" height="30" rx="2" fill="#0f2230"/><rect x="18" y="44" width="32" height="22" fill="#2a6a7a" opacity=".6"/><rect x="146" y="40" width="40" height="30" rx="2" fill="#0f2230"/><rect x="150" y="44" width="32" height="22" fill="#3a5a8a" opacity=".6"/><rect x="72" y="16" width="56" height="22" rx="2" fill="#0f2230"/><rect x="76" y="19" width="48" height="16" fill="#2a6a7a" opacity=".5"/></g>'
VALVES = '<g opacity=".75"><path d="M10 60h46M10 60v80M156 70h40M176 70v70" stroke="#5f7d8a" stroke-width="5"/><circle cx="30" cy="60" r="9" fill="none" stroke="#c0392b" stroke-width="3"/><path d="M30 51v18M21 60h18" stroke="#c0392b" stroke-width="2"/><circle cx="176" cy="96" r="8" fill="none" stroke="#e0b25c" stroke-width="3"/><path d="M176 88v16M168 96h16" stroke="#e0b25c" stroke-width="2"/></g>'
KNOT = lambda c: f'<circle cx="132" cy="122" r="11" fill="{HC[c]}"/>'
TAIL = lambda c: f'<path d="M126 72c20 6 24 34 14 58-4-16-8-28-18-36z" fill="{HC[c]}"/>'
# soft ball cap (Callie): low crown with panel seams and a button, a short curved bill over the brow
CAP = ('<path d="M66 76c0-24 14-36 34-36s34 12 34 36q-34-8-68 0z" fill="#23395b"/>'
       '<path d="M100 41v30M84 46q-6 12-6 28M116 46q6 12 6 28" stroke="#000" stroke-opacity=".22" stroke-width="1.5" fill="none"/>'
       '<circle cx="100" cy="41" r="2.6" fill="#1a2b45"/>'
       '<path d="M72 74q28-8 56 0q6 2 4 6q-32-6-64 0q-2-4 4-6z" fill="#1a2b45"/>'
       '<path d="M100 52l-4 8h5l-3 8 8-11h-5l3-5z" fill="#f3d36a"/>')
TESS_DUFFEL = '<path d="M134 152L70 200" stroke="#2b2b2b" stroke-width="8"/>'

# a wall of screens in Mission Control (Flight); a gray rack behind the workbench (Pavel)
WALL = '<g opacity=".75">' + "".join(f'<rect x="{x}" y="{y}" width="34" height="22" rx="2" fill="#0f2230"/><rect x="{x+3}" y="{y+3}" width="28" height="16" fill="{c}" opacity=".55"/>' for x, y, c in (
    (8, 22, "#2a6a7a"), (46, 12, "#3a5a8a"), (120, 12, "#2a6a7a"), (158, 22, "#3a7a5a"), (8, 50, "#3a5a8a"), (158, 50, "#2a6a7a"), (8, 78, "#2a6a7a"), (158, 78, "#3a5a8a"))) + '<path d="M84 18h32" stroke="#e0b25c" stroke-width="3" opacity=".6"/></g>'
RACK = '<g opacity=".85"><rect x="140" y="40" width="48" height="140" rx="3" fill="#8e959c"/><rect x="146" y="48" width="36" height="22" rx="2" fill="#6f767d"/><path d="M150 54h28M150 59h28M150 64h28" stroke="#4a5058" stroke-width="2"/><rect x="146" y="78" width="36" height="22" rx="2" fill="#6f767d"/><circle cx="154" cy="89" r="2.5" fill="#7fe08a"/><circle cx="162" cy="89" r="2.5" fill="#e0b25c"/><rect x="146" y="108" width="36" height="30" rx="2" fill="#6f767d"/><path d="M150 114h28M150 120h28M150 126h28M150 132h28" stroke="#4a5058" stroke-width="2"/></g>'

C = {
 # aboard (station clothes, mission patches)
 "nadia":   ("tan",   "pulledback", "dark",     "#23395b", {"polo": 1, "polocollar": "#1a2b45", "patch": "hearth", "strands": HC["dark"]}, "avg", "", KNOT("dark")),
 "tess":    ("deep",  "shortnatural", "black",  "#2f6fa8", {"polo": 1, "polocollar": "#245a8c", "patch": "halo", "smile": 1}, "avg", "", ""),
 "eli":     ("brown", "crop",       "black",    "#1f2226", {"tee": "#2e3238", "patch": "halo", "beard": HC["black"], "earbuds": 1, "smile": 1}, "heavy", "", ""),
 "abe":     ("olive", "none",       "gray",     "#6a7a86", {"polo": 1, "polocollar": "#5a6873", "patch": "station", "shine": 1, "beard": HC["gray"], "cordglasses": 1, "lines": 1}, "heavy", "", ""),
 "lucia":   ("light", "braidpinned", "black",   "#8a8f96", {"tee": "#757a80", "patch": "station", "medkit": 1}, "slim", "", ""),
 # the FRO ground loop
 "colleen": ("fair",  "sweptshort", "gray",     "#1f2f55", {"zipped": "#1f2f55", "glassestucked": 1, "headsetneck": 1, "lines": 1, "consolenote": 1}, "slim", "", ""),
 "tiago":   ("olive", "fade",       "black",    "#e9e4d8", {"workjacket": "#23395b", "stubble": 1, "graytemple": 1, "headsetneck": 1, "papercup": 1, "smile": 1,
             "logo": '<text x="128" y="182" font-family="Arial" font-weight="700" font-size="7" fill="#e0b25c">FRO</text>'}, "avg", "", ""),
 "wes":     ("light", "thinning",   "gray",     "#9b3b32", {"plaid": 1, "glasseshead": 1, "pencil": 1, "ruddy": 1, "lines": 1, "mug": 1, "collarpts": "#7a2e28"}, "heavy", "", ""),
 "amara":   ("deep",  "buzz",       "black",    "#f3f1ec", {"blazernavy": 1, "whiteshirt": 1, "beadchain": 1, "glasses_round": 1, "tablelaptop": 1}, "avg", "", ""),
 "jun":     ("light", "shag",       "black",    "#7a2e3a", {"hoodie": 1, "hood": 1, "collarpts": "#dfe6ee", "headseton": 1, "stickerlaptop": 1}, "slim", "", ""),
 "odette":  ("brown", "shoulder",   "brown",    "#e9e4d8", {"cardigan": "#5b7c99", "headseton": 1, "clipboardchest": 1}, "slim", "", ""),
 "gus":     ("light", "buzz",       "silver",   "#2c5d93", {"coveralls": 1, "collarpts": "#244f7f", "lines": 1}, "slim", VALVES, ""),
 "pavel":   ("light", "combed",     "saltpep",  "#4f7a5a", {"workjacket": "#5f8a6a", "collarpts": "#f3f1ec", "benchlaptop": 1,
             "logo": '<path d="M124 172l6-10 6 10z" fill="#e9e4d8" opacity=".8"/>'}, "avg", RACK, ""),
 "ines":    ("olive", "bun",        "black",    "#efe9df", {"cardigan": "#7a2e3a", "collarpts": "#ffffff", "glasses_rect": 1, "headseton": 1, "notebook": 1}, "slim", "", ""),
 # Halo's control room, the certifier, the agency
 "helen":   ("light", "shortpractical", "silver", "#33465e", {"quarterzip": "#2a3a4f", "glasseshead": 1, "headseton": 1, "earrings": 1, "sticky": 1,
             "logo": '<ellipse cx="76" cy="168" rx="6" ry="2.6" fill="none" stroke="#e0b25c" stroke-width="1.8"/>'}, "slim", "", ""),
 "pruitt":  ("fair",  "squared",    "iron",     "#dfe6ee", {"cardigan": "#34363c", "collarpts": "#f3f1ec", "rimless": 1, "headseton": 1, "lines": 1, "reqset": 1}, "avg", "", ""),
 "flight":  ("brown", "pinnedback", "black",    "#3b4a5c", {"polo": 1, "polocollar": "#2f3c4b", "patch": "station", "headseton": 1}, "avg", WALL, ""),
 "ansel":   ("fair",  "crew",       "saltpep",  "#3b4a5c", {"polo": 1, "polocollar": "#2f3c4b", "patch": "agency", "headsetneck": 1, "lines": 1}, "slim", SCREENS, ""),
 # Pueblo
 "frank":   ("tan",   "short",      "gray",     "#a8834f", {"zipped": "#93703f", "weathered": 1, "workjacket": "#a8834f"}, "heavy", "", ""),
 "callie":  ("olive", "capsides",   "chestnut", "#2f8f8a", {"headsetneck": 1, "travelmug": 1, "smirk": 1, "ballcap": 1,
             "logo": '<path d="M124 164l-4 9h5l-3 9 8-12h-5l3-6z" fill="#f3d36a"/>'}, "avg", "", TAIL("chestnut")),
}

out = os.path.join(ROOT, "courses", "asep", "cast")
os.makedirs(out, exist_ok=True)
for cid, (skin, style, col, outfit, ex, build, bg, behind) in C.items():
    open(os.path.join(out, f"{cid}.svg"), "w").write(svg(cid, skin, style, col, outfit, ex, build, bg, behind))
open(os.path.join(out, "rosie.svg"), "w").write(rosie())
open(os.path.join(out, "hearth.svg"), "w").write(hearth())
print(len(C) + 2, "asep avatars ->", out)
