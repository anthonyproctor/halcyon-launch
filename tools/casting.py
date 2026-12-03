"""The narrator as the hero (2026-12-03), for the first-person books: one casting rule the narration tools share.

In tools/gemini_voices.json a course's "narrator" entry may carry
    "as": "Jordan"            the narrator speaks in that character's voice entry: voice, style, gender and the pitch floors
                              (f0_low, f0_char_low) come from the character, so narration and the hero's own lines are one voice
    "as_chapters": [1, 2]     optional: only these chapters (a book converted to first person chapter by chapter). No field = every chapter
    "as_style": "..."         optional: the style the hero narrates in, in place of the hero's dialogue style (12/03: Jordan's "practical,
                              steady" read narration at 182 wpm; a storyteller style slows the take itself instead of a time stretch)
Everything else on the narrator entry stays the narrator's own: its run setting (narration is never sent as one run), its voice-gate
bars (sim_min, tone_sim_min, pitch_max_st) and the narrator pace stretch (audio_v3.TEMPO_BY_COURSE), all of which still apply to
segments with v "narrator". The page spec never changes: the narrator's segments stay "narrator", so every narrator rule in the
pipeline (mentor prose, split tags, cue_check, tone_gate) still holds.

The voice gate keeps the aliased narrator's book centroid apart from the old one: it judges those lines as "narrator>Jordan"
(gate_who), so a chapter in the hero's voice is never measured against the chapters an earlier narrator voice recorded.
A narrator entry without "as" reads exactly as before, and the helpers below return what the old lookups returned."""
IDENTITY = ("voice", "style", "gender", "f0_low", "f0_char_low")


def narrator_as(V, course, ch=None):
    """the character the course's narrator speaks as in chapter ch, or None. ch None (no chapter in hand, a cast sample) = the alias
    whatever its chapters"""
    e = (V.get("courses", {}).get(course) or {}).get("narrator") or {}
    who = e.get("as")
    if not who: return None
    chs = e.get("as_chapters")
    if chs is not None and ch is not None and int(ch) not in [int(x) for x in chs]: return None
    return who


def resolve(V, course, who, ch=None):
    """the casting entry for `who` (courses[course][who], then default[who]; None when neither has one). For the narrator with an
    active "as", its own entry with the hero's identity fields. A gate name "narrator>Jordan" resolves the same way."""
    C, D = V.get("courses", {}).get(course) or {}, V.get("default") or {}
    if who and who.startswith("narrator>"):
        who, forced = "narrator", who.split(">", 1)[1]
    else:
        forced = None
    e = C.get(who) or D.get(who)
    if who != "narrator" or not e: return e
    target = forced or narrator_as(V, course, ch)
    if not target: return e
    t = C.get(target)
    if not t: raise SystemExit(f"casting: courses.{course}.narrator has \"as\": \"{target}\", and {target} has no entry in courses.{course}")
    out = {k: v for k, v in e.items() if k not in IDENTITY and k not in ("as", "as_chapters", "as_style")}
    for k in IDENTITY:
        if k in t: out[k] = t[k]
    if e.get("as_style"): out["style"] = e["as_style"]
    return out


def gate_who(V, course, who, ch=None):
    """the name the voice gate and voice_id file a line under: "narrator>Jordan" for an aliased narrator, else who"""
    if who != "narrator": return who
    t = narrator_as(V, course, ch)
    return f"narrator>{t}" if t else who
