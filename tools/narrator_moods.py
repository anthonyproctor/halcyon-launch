"""Narrator moods (2026-12-30): how a book's narrator sounds in each of the seven moods a chapter can mark (<!--m:hurt-->, tools/voices.mjs).
The styles are data, tools/narrator_moods.json: {course: {"who": the narrator, "styles": {mood: style}}}. easy is never there: it's the narrator's usual reading,
the style in tools/gemini_voices.json, and carries no mood at all. A book that isn't in the file has no moods, and a mark in it stops the render before anything is sent.

What the gates give a marked passage (render_pages_gemini.py, voice_gate.py, pace_gate.py):
  voice   it's judged like a toned line: the lower likeness bar (tone_sim_min, else 0.85), it doesn't move the narrator's book voice, his level or his pitch median
  pitch   the "reads male" floor sits ROOM["f0_low"] lower. A man who reads female, or a voice under the bar, still fails
  pace    a slow line is explained by "Unhurried" in its style, a quick one by "quick", the way a said line's cue explains it
  retakes one, at most, for voice (VOICE_RETAKES). Missing words are retaken as always
Measured on Two Minutes Dead ch6 to ch12, 254 grave takes against 3,641 easy ones: likeness to the narrator 0.89 at the 1st percentile (easy 0.89), pitch 96 Hz against
113, 2.65 words a second against 3.02. Every woman's voice in the book is under 0.82 at the 99th percentile, so 0.85 still catches a wrong voice."""
import json, os
MOODS = ("easy", "plain", "tense", "hurt", "grave", "close", "angry")
ROOM = {"f0_low": 0.85}
VOICE_RETAKES = 1
_P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "narrator_moods.json")
def book(course):
    return json.load(open(_P)).get(course) or {}
def styles(course):
    return dict(book(course).get("styles") or {})
