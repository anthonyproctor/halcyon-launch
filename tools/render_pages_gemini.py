"""Render per-page narration clips + word timings + the whole-chapter episode with Google Gemini TTS.
Drop-in replacement for render_pages.py (Kokoro): same CLI, same outputs, same "done" line.
usage: render_pages_gemini.py pages.json [episode.mp3]      (pages.json from tools/pages.mjs)
  writes <spec.audio or audio>/pages/<key>/<pid>.mp3 and timings.json {pid: {d, w: [[word, start, end], ...]}}
  MERGE=1 keeps the other pages' timings. Casting: tools/gemini_voices.json, course from GEMINI_COURSE or the cwd (courses/<id>, else pmp).
Word timings: Gemini returns none. Default (ALIGN=ctc): each segment's known text is force-aligned onto its own audio with a wav2vec2
CTC model (tools/align_ctc.py), so every source word gets a time within about 0.1 s and nothing drifts. ALIGN=whisper is the older
path: whisper.cpp word times aligned onto the source words (drifted up to ~1.5 s around cards and short lines). Either way the
timings keep the SOURCE words (the engine aligns them to the page's words). whisper.cpp still checks every segment (below).
RETIME=1: rebuild timings.json for pages already rendered, with no Gemini calls and no audio written: the segment layout comes
from the cache (it must reproduce the page mp3's length exactly) and the words are aligned on the page mp3 itself.
Every segment is checked against the transcript: a segment whose words don't come back (a skip, a garble, or spoken stage direction)
is re-rolled once (GEMINI_REROLL=0 to turn off; GEMINI_REROLL_SKIP=narrator,... spares some speakers).
Same-speaker runs: a character cast with "run": true has all of their lines on a page synthesized as ONE request and cut apart
by forced alignment, so a prebuilt voice cannot drift from line to line (details at RUN_OF below).
Gates (details at "checks, up to ROUNDS rounds"): a coverage gate fails a page that is missing more than 3% of its words or any
sentence, and a voice gate (tools/voice_gate.py) flags a line far from its character's book voice or pitched as the other gender;
both re-roll, up to two times, keep the best take, and list what is left in the report under "gate" and per page. Report per run: ~/.cache/halcyon-gemini-tts/reports/<course>-<key>.json
Incremental (default since 2026-11-12): only pages whose requests, takes or spec changed since their last render are rendered and
gated; the rest keep their mp3, timings and gate result, and only new requests are re-rolled (details at "incremental render" below,
docs/NARRATION_GATES.md). FULL=1 renders every page the old way. The last stderr line has phase_s, seconds per phase."""
import base64, difflib, hashlib, json, os, re, subprocess, sys, tempfile, time, wave
import numpy as np
_T0 = time.time(); PHASE = {}  # wall clock seconds per phase, printed as phase_s on the last stderr line (the usage line)
class ph:
    def __init__(self, k): self.k = k
    def __enter__(self): self.t = time.time()
    def __exit__(self, *a): PHASE[self.k] = PHASE.get(self.k, 0.0) + time.time() - self.t
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gemini_tts as G
import pace_gate as PG
import audio_v3 as A3
# AUDIO_V3=1 (2026-11-29, tools/audio_v3.py, docs/NARRATION_GATES.md "AUDIO_V3"): longer turn, paragraph, title and scene silences, no
# per clip leveling (one gain per speaker per chapter plus a small offset from the line's cue), the narrator 9% quicker, and a lossless
# episode beside the mp3 for tools/master_v3.py. Unset (or 0), every line below behaves exactly as it did before.
V3 = A3.on()
def clean(a): return G.clean(a, level=False) if V3 else G.clean(a)
TEMPO = {}  # AUDIO_V3: {who: stretch} for this book (A3.tempo_for), set once the course is known below

HERE = os.path.dirname(os.path.abspath(__file__))
SR = G.SR
WHISPER_MODEL = os.path.expanduser(os.environ.get("WHISPER_MODEL", "~/.cache/whisper/ggml-small.en.bin"))
# Respellings sent to Gemini in place of the Kokoro IPA (render_pages.py PRON); timings keep the original words.
# Checked with whisper 2026-10-11: plain "Okafor" came back "Okaphor", plain "Ares Station" came back "Air Station", "En-KAY-chee" came
# back "and Keiichi" / "Nketchy" while "In-KAY-chee" came back "Nkechi", "Tomasz" came back "Tomas". "Sol 3518" came back "Seoul 3518"
# twice in the v2 pilot; "Soll" came back "Sol". "AIR-eez" comes back "Aries" (right) and now and then "Airy" (caught by HEARD_WRONG).
SAY = {"Lupe": "LOO-peh", "Lupe's": "LOO-peh's", "LUPE": "LOO-peh", "Esquibel": "ess-kee-BELL", "Esquibel's": "ess-kee-BELL's", "Baca": "BAH-kah", "Baca's": "BAH-kah's", "BACA": "BAH-kah", "GALVAN": "gahl-VAHN", "TEO": "TAY-oh", "Iker": "EE-ker", "Pruneda": "proo-NEH-dah", "Carvalho": "kar-VAHL-yoh", "Southwark": "SUTH-erk", "Le Verrier": "luh vair-YAY", "Szabo": "SAH-boh", "Tove": "TOO-veh", "Oduya": "oh-DOO-yah", # The Appeal only (2026-10-22)
       "Teo": "TAY-oh", "Teo's": "TAY-oh's", "Vigil": "vee-HEEL", "Vigil's": "vee-HEEL's", "Galvan": "gahl-VAHN", "Galvan's": "gahl-VAHN's", "Abeyta": "ah-BAY-tah", "Abeyta's": "ah-BAY-tah's", "Okafor": "Oh-kuh-for", "Okafors": "Oh-kuh-fors", "Okafor's": "Oh-kuh-for's", "Halcyon": "HAL-see-un", "Halcyon's": "HAL-see-un's",
       "Nkechi": "In-KAY-chee", "Nkechi's": "In-KAY-chee's", "Lutine": "LOO-teen", "Ares": "AIR-eez", "Sol": "Soll",
       "LoDo": "LOH-doh", "Lindqvist": "LIND-kvist", "Ochoa": "oh-CHO-uh", "Ochoa's": "oh-CHO-uh's", "Tomasz": "TOH-mahsh",
       "Kraków": "KRAH-koof", "Krakow": "KRAH-koof", "Nowak": "NOH-vahk", "Adeyemi": "ah-day-YEH-mee", "ADKAR": "ADD-kar",
       "PESTLE": "PESS-ul", "Kessler": "KESS-ler", "Kessler's": "KESS-ler's",
       "OKAFOR": "Oh-kuh-for", "ARES": "AIR-eez",
       "Bea": "Bee", "Bea's": "Bee's", "BEA": "Bee",  # 2026-10-11: plain "Bea" (Bea Kowal) was heard as "Bia"
       "Hana": "Hannah", "Hana's": "Hannah's", "HANA": "Hannah"}  # 2026-10-11: plain "Hana" came out "Hahna"; Anthony wants "Hannah"  # all caps forms in PMP v2 rosters and signs ("OKAFOR, ADA N." came back "Okaphor")
# GH-300 identifiers kept on screen, spoken plainly (2026-10-23 listener lint: underscores and file names read aloud)
SAY.update({"prevent_destroy": "prevent destroy", "pre_admissions.csv": "pre admissions dot C S V", "pre_admissions": "pre admissions",
            "copilot.content_exclusion_changed": "copilot dot content exclusion changed", "run_forecasts.pl": "run forecasts dot P L",
            "scheduler.ts": "scheduler dot T S", "86400000": "eighty six million, four hundred thousand",
            "CO2": "C O two", "BKN012": "broken zero one two", "FM141600": "from the fourteenth at sixteen hundred Zulu", "760241": "seven six zero two four one", "2614+05": "two six one four, plus zero five", "91.155(d)": "ninety one point one fifty five D", "91.137(a)(2)": "ninety one point one thirty seven, A two", "AO2": "A O two", "AO1": "A O one", "KAPA": "K A P A", "pell_dba": "pell D B A", "ISO 42010": "I S O forty two oh ten", "ISO/IEC/IEEE 42010": "I S O, I E C, I triple E, forty two oh ten"})  # Hearth (2026-10-23)
SAY.update({"starts with &": "starts with an ampersand"})  # GH-300 f6s7 (2026-10-25 listener pass 2)
SAY.update({"bnyland": "B Nyland", "pnop2": "P N O P two"})  # CISA ch8, ch9 (2026-10-25 listener pass 2)
SAY.update({"SoS": "system of systems"})  # Hearth ch4 (2026-10-25 listener pass 2)
SAY.update({"EXT0412": "E X T zero four one two", "WPA2": "W P A two", "WPA3": "W P A three"})  # CISA ch10, ch12 (2026-10-25 listener lint)
SAY_RE = re.compile(r"(?<![\w-])(" + "|".join(map(re.escape, sorted(SAY, key=len, reverse=True))) + r")(?![\w-])")
def say(t): return SAY_RE.sub(lambda m: SAY[m.group(1)], t)
# a source word heard as one of these in its segment means a mispronunciation: the segment is re-rolled
HEARD_WRONG = {"lupe": {"loop", "loupe"}, "teo": {"theo"}, "bea": {"bia"}, "sol": {"seoul", "soul"}, "ares": {"airy", "air", "area", "areas"}, "okafor": {"okaphor", "okafo", "okufo"}, "halcyon": {"halcion"},
    "dov": {"dad", "dub", "dubs", "doug", "duff", "doof", "dav", "dave", "doe", "darwin", "though", "theyll"}, "dovs": {"dads", "dubs", "dub", "daves", "darwin"}}

spec = json.load(open(sys.argv[1]))
RAW = {pid: json.dumps(segs, sort_keys=True, ensure_ascii=False) for pid, segs in spec["pages"].items()}  # each page as given, for its fingerprint
course = os.environ.get("GEMINI_COURSE")
if not course:
    cwd = os.getcwd().split(os.sep)
    course = cwd[-1] if len(cwd) > 1 and cwd[-2] == "courses" else "pmp"
# spoken forms for one book only: a key like "DEN" or "6/28" means something else elsewhere, and a global key would change other
# books' recorded requests (2026-10-25, pilot listener pass 2)
SAY_COURSE = {"heist": {"Nevada": "Nevadda"}, "rally": {"Baye": "Bye", "Baye's": "Bye's"},  # Uncle Baye rhymes with "my" (2026-12-25)
              "pilot": {"1600Z": "sixteen hundred Zulu", "M03": "minus three", "DEN": "Denver", "1 SM": "one mile", "3 SM": "three miles", "25 NM": "twenty five miles",
    "61.89(a)(6)": "sixty one point eight nine, A six", "91.211(a)(1)": "ninety one point two one one, A one", "61.56(c)": "sixty one point five six, C",
    "61.43(e)": "sixty one point four three, E", "21.197": "twenty one point one ninety seven", "261.18(c)": "two sixty one point eighteen, C",
    "3.403": "three point four oh three", "43.3(g)": "forty three point three, G", "43.7(f)": "forty three point seven, F", "47.40": "forty seven point forty",
    "61.1": "sixty one point one", "61.103": "sixty one point one oh three", "61.103(d)": "sixty one point one oh three, D", "61.103(f)": "sixty one point one oh three, F",
    "61.107(b)": "sixty one point one oh seven, B", "61.109": "sixty one point one oh nine", "61.109(a)(2)": "sixty one point one oh nine, A two",
    "61.109(a)(4)": "sixty one point one oh nine, A four", "61.113": "sixty one point one thirteen", "61.113(a)": "sixty one point one thirteen, A",
    "61.113(c)": "sixty one point one thirteen, C", "61.113(i)": "sixty one point one thirteen, I", "61.15": "sixty one point fifteen", "61.17": "sixty one point seventeen",
    "61.23(c)(3)": "sixty one point twenty three, C three", "61.3": "sixty one point three", "61.3(l)": "sixty one point three, L", "61.31": "sixty one point thirty one",
    "61.35": "sixty one point thirty five", "61.35(a)(1)": "sixty one point thirty five, A one", "61.39": "sixty one point thirty nine",
    "61.39(a)(1)": "sixty one point thirty nine, A one", "61.43": "sixty one point forty three", "61.43(a)": "sixty one point forty three, A",
    "61.43(e)(2)": "sixty one point forty three, E two", "61.43(f)": "sixty one point forty three, F", "61.45": "sixty one point forty five",
    "61.47(b)": "sixty one point forty seven, B", "61.47(c)": "sixty one point forty seven, C", "61.49": "sixty one point forty nine", "61.51": "sixty one point fifty one",
    "61.51(e)": "sixty one point fifty one, E", "61.53": "sixty one point fifty three", "61.56": "sixty one point fifty six", "61.56(d)": "sixty one point fifty six, D",
    "61.57": "sixty one point fifty seven", "61.57(a)": "sixty one point fifty seven, A", "61.57(b)": "sixty one point fifty seven, B",
    "61.59": "sixty one point fifty nine", "61.60": "sixty one point sixty", "61.87": "sixty one point eighty seven", "61.87(b)": "sixty one point eighty seven, B",
    "61.87(d)": "sixty one point eighty seven, D", "61.87(n)": "sixty one point eighty seven, N", "61.87(o)": "sixty one point eighty seven, O",
    "61.89": "sixty one point eighty nine", "61.89(a)(2)": "sixty one point eighty nine, A two", "61.89(a)(4)": "sixty one point eighty nine, A four",
    "61.89(a)(8)": "sixty one point eighty nine, A eight", "61.93": "sixty one point ninety three", "61.93(b)(1)": "sixty one point ninety three, B one",
    "61.94": "sixty one point ninety four", "61.95": "sixty one point ninety five", "830.10": "eight thirty point ten", "830.15": "eight thirty point fifteen",
    "830.2": "eight thirty point two", "830.5": "eight thirty point five", "830.6": "eight thirty point six", "91.103": "ninety one point one oh three",
    "91.107": "ninety one point one oh seven", "91.113": "ninety one point one thirteen", "91.117(c)": "ninety one point one seventeen, C",
    "91.119": "ninety one point one nineteen", "91.121": "ninety one point one twenty one", "91.123": "ninety one point one twenty three",
    "91.125": "ninety one point one twenty five", "91.126": "ninety one point one twenty six", "91.127": "ninety one point one twenty seven",
    "91.129": "ninety one point one twenty nine", "91.129(d)": "ninety one point one twenty nine, D", "91.129(i)": "ninety one point one twenty nine, I",
    "91.13": "ninety one point thirteen", "91.131": "ninety one point one thirty one", "91.131(a)(1)": "ninety one point one thirty one, A one",
    "91.133": "ninety one point one thirty three", "91.137": "ninety one point one thirty seven", "91.137(c)(1)": "ninety one point one thirty seven, C one",
    "91.137(c)(5)": "ninety one point one thirty seven, C five", "91.141": "ninety one point one forty one", "91.143": "ninety one point one forty three",
    "91.144": "ninety one point one forty four", "91.145": "ninety one point one forty five", "91.146": "ninety one point one forty six",
    "91.151": "ninety one point one fifty one", "91.153": "ninety one point one fifty three", "91.155": "ninety one point one fifty five",
    "91.155(c)": "ninety one point one fifty five, C", "91.157": "ninety one point one fifty seven", "91.159": "ninety one point one fifty nine",
    "91.161": "ninety one point one sixty one", "91.17": "ninety one point seventeen", "91.171": "ninety one point one seventy one",
    "91.203": "ninety one point two oh three", "91.205": "ninety one point two oh five", "91.205(b)": "ninety one point two oh five, B",
    "91.205(b)(12)": "ninety one point two oh five, B twelve", "91.205(c)": "ninety one point two oh five, C", "91.207": "ninety one point two oh seven",
    "91.207(c)": "ninety one point two oh seven, C", "91.207(d)": "ninety one point two oh seven, D", "91.209": "ninety one point two oh nine",
    "91.211": "ninety one point two eleven", "91.213": "ninety one point two thirteen", "91.213(d)": "ninety one point two thirteen, D",
    "91.215": "ninety one point two fifteen", "91.215(b)": "ninety one point two fifteen, B", "91.215(b)(2)": "ninety one point two fifteen, B two",
    "91.215(c)": "ninety one point two fifteen, C", "91.225": "ninety one point two twenty five", "91.225(d)": "ninety one point two twenty five, D",
    "91.225(d)(2)": "ninety one point two twenty five, D two", "91.225(f)": "ninety one point two twenty five, F", "91.225(f)(2)": "ninety one point two twenty five, F two",
    "91.3": "ninety one point three", "91.403": "ninety one point four oh three", "91.407": "ninety one point four oh seven",
    "91.409(a)": "ninety one point four oh nine, A", "91.409(b)": "ninety one point four oh nine, B", "91.411": "ninety one point four eleven",
    "91.413": "ninety one point four thirteen", "91.417": "ninety one point four seventeen", "91.7": "ninety one point seven", "91.7(b)": "ninety one point seven, B",
    "91.9": "ninety one point nine",
    "FT 3000 6000 9000 12000 18000DEN 2614+05 2725-01 2741-14": "Feet. Three thousand, six thousand, nine thousand, twelve thousand, eighteen thousand. Denver. Two six one four, plus zero five. Two seven two five, minus zero one. Two seven four one, minus one four",
    "METAR": "MEE-tar", "METARs": "MEE-tars", "TAF": "taff", "TAFs": "taffs", "ASOS": "AY-soss", "AWOS": "AY-woss", "ATIS": "AY-tiss", "PIREP": "PIE-rep",
    "PIREPs": "PIE-reps", "AIRMET": "AIR-met", "AIRMETs": "AIR-mets", "G-AIRMETs": "G AIR-mets", "SIGMET": "SIG-met", "SIGMETs": "SIG-mets", "NOTAM": "NOH-tam",
    "NOTAMs": "NOH-tams", "PAPI": "PAP-ee", "VASI": "VAZ-ee", "IACRA": "eye-ACK-ruh", "TRACON": "TRAY-con", "CTAF": "SEE-taff", "UNICOM": "YOU-nih-com",
    "MULTICOM": "MULL-tee-com", "ADIZ": "AY-diz", "LAHSO": "LAH-so", "REILs": "reels", "RAIM": "rame", "IMSAFE": "I'm safe", "AROW": "arrow", "ARROW": "arrow, with two R's",
    "MVFR": "marginal V F R", "LIFR": "low I F R", "STBY": "standby", "KEGE": "K E G E", "KLXV": "K L X V", "KAEJ": "K A E J", "PUC": "P U C", "EGE": "E G E",
    "GJT": "G J T", "DBL": "D B L", "ZDV": "Z D V", "KIAS": "K I A S", "KCAS": "K C A S", "PC-12": "P C twelve", "M30": "M thirty", "E6B": "E six B", "E6Bs": "E six Bs",
    "N4791E": "November four seven niner one echo", "C172": "C one seventy two", "172N": "one seventy two N", "AStar": "A star", "100LL": "one hundred low lead",
    "1090ES": "ten ninety E S", "V8": "victor eight", "VR1257": "V R one two five seven", "3P": "three P", "1G": "one G", "4-APCH": "four, approach",
    "FL240": "flight level two four zero", "FL600": "flight level six hundred", "1-800-WX-BRIEF": "one, eight hundred, W X brief", "121.5": "one two one point five",
    "122.9": "one two two point niner", "+52": "plus five two", "1/15": "January fifteenth", "0718Z": "oh seven eighteen Zulu", "1900Z": "nineteen hundred Zulu",
    "/OV": "slash O V", "/TM": "slash T M", "/FL": "slash F L", "/TP": "slash T P", "/SK": "slash S K", "/TB": "slash T B", "/IC": "slash I C", "UUA": "U U A",
    "FM191900": "from the nineteenth at nineteen hundred Zulu", "FM150200": "from the fifteenth at oh two hundred Zulu", "141153Z": "fourteen, eleven fifty three Zulu",
    "141120Z": "fourteen, eleven twenty Zulu", "1412/1512": "fourteen twelve to fifteen twelve", "31016G27KT": "three one zero at one six, gusts two seven",
    "32020G32KT": "three two zero at two zero, gusts three two", "33010KT": "three three zero at one zero", "00000KT": "calm wind", "10SM": "ten miles",
    "P6SM": "more than six miles", "FEW080": "few zero eight zero", "FEW100": "few one zero zero", "SCT120": "scattered one two zero", "SCT100": "scattered one zero zero",
    "BKN120": "broken one two zero", "VV002": "V V zero zero two", "SKC": "sky clear", "12/M03": "twelve over minus three", "04/M06": "four over minus six",
    "M06": "minus six", "A3002": "A three zero zero two", "RMK": "remarks", "PK WND": "peak wind", "31031/1128": "three one zero at three one, at eleven twenty eight",
    "32027/1922": "three two zero at two seven, at nineteen twenty two", "SLP148": "S L P one four eight", "T01171028": "T zero one one seven, one zero two eight",
    "PROB30": "prob thirty", "PROB40": "prob forty", "VCSH": "showers in the vicinity", "3,518.4": "three thousand five hundred eighteen point four",
    "100 HR DUE TACH 3,518.4": "hundred hour, due at tach three thousand five hundred eighteen point four", "ADS-B FIXED 12/22": "A D S B, fixed December twenty second",
    "ELEV 8,800": "elevation eight thousand eight hundred", "LEADVILLE 3/23": "Leadville, March twenty third", "PA.I.C.K2": "P A, one, C, K two",
    "PA.I.B.K4": "P A, one, B, K four", "PA.I.E.K3": "P A, one, E, K three", "PA.I.H.K1g": "P A, one, H, K one G", "FAA-S-ACS-6C": "F A A, S, A C S, six C",
    "ACS 6C": "A C S six C", "FAA-CT-8080-2H": "F A A, C T, eighty eighty, two H", "8083-1B": "eighty eighty three, one B", "AC 61-65K": "A C sixty one, sixty five K",
    "AC 91-36D": "A C ninety one, thirty six D", "AC 00-46F": "A C zero zero, forty six F", "91-78A": "ninety one, seventy eight A", "BRODY LINES": "Brody Lines",
    "CAL": "Cal", "KYLE": "Kyle", "CALLUM, SOLO": "Callum, solo", "IT COULD HAPPEN TO ME": "It could happen to me", "WIND 10": "Wind ten", "GUSTS 5 OVER": "Gusts five over",
    "CROSSWIND 6": "Crosswind six", "UNDER 6 HOURS SLEEP IS A FACTOR": "Under six hours sleep is a factor", "TWO FACTORS, GO HOME": "Two factors, go home",
    "LEFT TANK LEAKING 10:06": "Left tank leaking, ten oh six", "LEFT TANK LEAKING": "Left tank leaking", "ANY AIRPORT WITHIN 25 NM": "Any airport within twenty five miles",
    "LAST ONE SAT 6 AM": "Last one, Saturday, six A M", "TOP OFF PUC": "Top off, P U C", "EAST IS LEAST": "East is least", "GO AWAY": "Go away",
    "LESSON TERMINATED BY STUDENT": "Lesson terminated by student", "LESSON TERMINATED BY INSTRUCTOR": "Lesson terminated by instructor", "GOOD CALL": "Good call",
    "PATIENT BELONGINGS": "Patient belongings", "LEFT MAIN, CORD SHOWING, FLAT SPOT FROM REJECTED TAKEOFF": "Left main, cord showing, flat spot from rejected takeoff",
    "JUNE 2": "June second", "Dotsero": "dot-SAIR-oh", "Fruita": "FROO-tuh", "Ptarmigan": "TAR-mih-gun", "Sawatch": "suh-WATCH", "Cirque": "Sirk",
    "Buena Vista": "BYOO-nuh Vista", "Cañon City": "Canyon City", "Kinnear": "kin-EER", "Vela": "VAY-lah", "Luz": "Looce", "Mague": "MAH-geh"},
    # Commission (afoqt), voice director 2026-11-07. TBAS as units say it is provisional: Anthony's call, fallback "T B A S"
    "afoqt": {"Pruett": "Pruitt",
    "KC-135": "K C one thirty five", "KC-135s": "K C one thirty fives", "KC-46": "K C forty six",
    "228": "two two eight",
    "AFOQT": "A F O Q T", "PCSM": "P C S M", "TBAS": "TEE-bass",
    "CSO": "C S O", "ABM": "A B M", "AFPC": "A F P C",
    "mg/L": "milligrams per liter", "MGD": "million gallons a day",
    "0100": "oh one hundred", "0130": "oh one thirty", "0200": "oh two hundred",
    "FRI 1500": "Friday, fifteen hundred", "5 HRS": "five hours",
    "SSGT": "staff sergeant", "MSGT": "master sergeant", "LT MERRITT": "Lieutenant Merritt",
    "I WANT TO FLY": "I want to fly"},
    # No Cure, No Pay (salvage), voice director 2026-12-21
    "salvage": {"Una": "OO-nah",
    "Dov said": "Dohv said",  # heard as "Dad said" in ch1 (2026-12-21)
    "Skarra": "SKAH-rah",
    "MacAulay": "muh-KAW-lee",
    "Uist": "YOO-ist",
    "Inês": "ee-NESH",
    "OPA": "O P A",
    "OPAs": "O P A's",
    "EEF": "E E F",
    "EEFs": "E E F's",
    "AFLOAT AND CLEAR OF THE RANGE IN 28 DAYS. THEN STORNOWAY": "Afloat and clear of the range in twenty eight days. Then Stornoway",
    "SOMEBODY IN THERE": "Somebody in there",
    "DON'T MOVE HER": "Don't move her",
    "GET TO THE GLASS": "Get to the glass",
    # chapters 2 to 12 (2026-12-22)
    "INES": "ee-NESH",
    "I DIDNT DO IT": "I didn't do it",
    "RALE": "Rail",
    "BRYONY": "Bryony",
    "MURDO GETS IT UP": "Murdo gets it up",
    "PASCOE, TAMSIN": "Pascoe, Tamsin",
    "JORY PASCOE. OUT": "Jory Pascoe. Out",
    "INES WANTS A SANDWICH": "ee-NESH wants a sandwich",
    "TEN O'CLOCK OR ONE DEGREE, THEN THE PIPE": "Ten o'clock or one degree, then the pipe",
    "DON'T KNOW. DOV'S IN": "Don't know. Dohv's in",
    "LORNE TOWS. LORNE SAYS WHEN HE STANDS CLEAR, AND NOBODY ARGUES": "Lorne tows. Lorne says when he stands clear, and nobody argues",
    "8:00, they wrote": "Eight o'clock, they wrote",
    "8:10": "Ten past eight",
    "9:41": "Nine forty one",
    "0/100": "nought, a hundred",
    "50/50": "fifty fifty",
    "BAC / CPI": "B A C, divided by C P I",
    "Gdynia": "guh-DIN-yah",
    "Mallaig": "MAL-ayg",
    "Duarte": "doo-AR-teh",
    "Aken": "AH-ken",
    "Bow's early": "Bough's early",
    "Hold the bow": "Hold the bough",
    "Her bow's down": "Her bough's down",
    "on the bow chain": "on the bough chain",
    "into the bow": "into the bough",
    "ARE YOU HURT": "Are you hurt",
    "ONE FLASH YES. TWO NO": "One flash yes. Two no",
    "COLD": "Cold",
    "HUNGRY": "Hungry",
    "AIR GOOD": "Air good",
    "HEADACHE": "Headache",
    "BACK?": "Back?",
    "NO WATER IN WHEN SHE OPENS": "No water in when she opens",
    "PLEASE COUNT THEM BACK IN": "Please count them back in",
    "MOVE BACK": "Move back",
    "CHEESE SANDWICH. NO ONION": "Cheese sandwich. No onion",
    "I KNOCK ALL DAY": "I knock all day",
    "I HEARD YOU": "I heard you",
    "I THOUGHT YOU WERE THE SHIP": "I thought you were the ship",
    "ARMS DOWN": "Arms down",
    "LATER": "Later",
    "PAINT": "Paint",
    "ROPE": "Rope",
    "NO ONION": "No onion",
    "DOOR": "Door",
    "VENT PIPE": "Vent pipe",
    "ONE SIDE DONE": "One side done",
    "MEND THE PUMPS": "Mend the pumps",
    "TUGS": "Tugs",
    "FORWARD PIPE": "Forward pipe",
    "DONE IS": "Done is",
    "EVERYBODY OFF. SHE'S STEADY. NO OIL IN THE SEA": "Everybody off. She's steady. No oil in the sea",
    "TANKS": "Tanks",
    "LADDER": "Ladder",
    "GRAY BOAT'S CHAIN": "Gray boat's chain",
    "REEL": "Reel",
    "ONE VOICE. SAY IT BACK. THEN MOVE": "One voice. Say it back. Then move",
    "ONE VOICE": "One voice",
    "SHUT": "Shut",
    "READY": "Ready",
    "DONE": "Done",
    "CABLE": "Cable",
    "JOB LOG": "Job log",
    "THE TIDE BOOK": "The tide book",
    "BOILER": "Boiler",
    "FOUR PUMPS RUNNING": "Four pumps running",
    "STAND HER UP": "Stand her up",
    "SWELL": "Swell",
    "PUMP QUITS": "Pump quits",
    "ME SINGING": "Me singing",
    "SOMETHING I SIGNED": "Something I signed",
    "THE WIRE": "The wire",
    "PUFFIN": "Puffin",
    "PUMP GETS LOOSE": "Pump gets loose",
    "ASK ME TWICE": "Ask me twice",
    "I'LL READ ALL OF IT": "I'll read all of it",
    "IF I SAY STOP DON'T SIGH": "If I say stop don't sigh",
    "IF IT NEEDS SOMEBODY TO HOLD IT, IT ISN'T READY": "If it needs somebody to hold it, it isn't ready",
    "OPEN": "Open",
    "NARROW SOUND. ASKED FOR, NOT AGREED": "Narrow sound. Asked for, not agreed",
    "SQUALLS WITH HAIL": "Squalls with hail",
    "ABOUT MIDNIGHT": "About midnight",
    "LOWER THE MAST LIGHTS": "Lower the mast lights",
    "FINAL": "Final",
    "STILL DON'T KNOW. SHE'S MOVED SIX INCHES. KEEP OFF THE FRONT": "Still don't know. She's moved six inches. Keep off the front",
    "WE FOUND ONE THING WRONG": "We found one thing wrong",
    "I'D LOOK FOR TWO": "I'd look for two",
    "THE WIRE. I SAID IT ONCE. I'D SHOUT": "The wire. I said it once. I'd shout",
    "IT WAS MY BOOT IN THE LADDER": "It was my boot in the ladder",
    "I WAS UNDER HIM": "I was under him",
    "I PUSHED. I'D PUSH AGAIN": "I pushed. I'd push again",
    "THAT WAS MY PLACE": "That was my place",
    "I HADN'T SLEPT. I'D TELL SOMEBODY": "I hadn't slept. I'd tell somebody",
    "I'VE GOT HIS JACKET": "I've got his jacket",
    "THERE WAS A BISCUIT IN IT": "There was a biscuit in it",
    "I KNEW THERE WERE SIX. I SAID HOLD IT. I'D SAY IT AGAIN, WITH THE WALL": "I knew there were six. I said hold it. I'd say it again, with the wall",
    "I KNEW HE'D NO JACKET ON": "I knew he'd no jacket on",
    "IT WAS ON MY CHAIR. I'D GO DOWN SOONER": "It was on my chair. I'd go down sooner",
    "Basia": "BAH-shah", "BASIA": "BAH-shah",
    "Penryn": "pen-RIN",
    "WREN": "Wren"}}
if course == "salvage": SAY_COURSE["salvage"].update({"Dov": "Doughv", "Dov said": "Doughv said", "DON'T KNOW. DOV'S IN": "Don't know. Doughv's in"})  # rhymes with stove: best of six spellings (2026-12-22); chapter 1 too since its 2026-12-24 retakes
if SAY_COURSE.get(course):
    SAY.update(SAY_COURSE[course])
    SAY_RE = re.compile(r"(?<![\w-])(" + "|".join(map(re.escape, sorted(SAY, key=len, reverse=True))) + r")(?![\w-])")
if V3: TEMPO = A3.tempo_for(course, spec.get("num"))  # a first-person chapter: one tempo for narrator and hero
PG.TEMPO = dict(TEMPO)  # the pace gate judges a stretched speaker on the take Gemini read, not on the planned stretch
VOICES = json.load(open(os.path.join(HERE, "gemini_voices.json")))
CMAP, DMAP = VOICES["courses"].get(course, {}), VOICES["default"]
import casting as CAST  # a first-person book's narrator in its hero's voice (tools/casting.py, "as" on the narrator entry, 2026-12-03)
if CAST.narrator_as(VOICES, course, spec.get("num")):
    CMAP = dict(CMAP); CMAP["narrator"] = CAST.resolve(VOICES, course, "narrator", spec.get("num"))  # cast, cast_seg, runs_on, gender_of all read it
def cast(who):
    c = CMAP.get(who) or DMAP.get(who) or DMAP["woman"]
    return c["voice"], c.get("style", "")
# ---- per-line delivery cues. A said span can carry data-tone="Angry, clipped, controlled." (tools/voices.mjs puts it on the
# segment as "tone"). A toned line keeps its character's voice and identity and swaps the delivery: tone_style() below. Toned lines
# are their own run (grouped by character AND tone), so one angry line doesn't drag the character's other lines on the page with
# it. A line with no tone is sent, cached and gated exactly as before.
TONE_MODE = os.environ.get("GEMINI_TONE_MODE", "replace")
_IDENT = re.compile(r"accent|voice\b|\bwoman\b|\bman\b|\bgirl\b|\bboy\b|\bage\b|\d|year-old|in (?:her|his) (?:\w+ies)|^A |^An ", re.I)
_GSENT = {"f": "A woman's voice.", "m": "A man's voice."}  # the same wording the casting file uses as a gender pin
def tone_style(st, tone, gender=None):
    """base style + tone -> the style sent for a toned line. replace (default): keep the base style's identity sentences (accent,
    "A woman's voice.", who the character is) and replace the delivery adjectives with the tone. append: base style, then the tone.
    A tone must never drop the gender pin: when the character has a cast "gender" and the kept identity says nothing about it,
    "A woman's voice." / "A man's voice." goes first (2026-10-12: Yusra, "Bright and precise.", toned "Even, cold, hurt." read at
    158 Hz and failed the chapter gender check)."""
    if not tone: return st
    if TONE_MODE == "append": return (st + " " + tone).strip()
    keep = [x for x in re.split(r"(?<=\.)\s+", st.strip()) if x and _IDENT.search(x)]
    if gender in _GSENT and not re.search(r"\b(?:woman|man|girl|boy)\b", " ".join(keep), re.I): keep = [_GSENT[gender]] + keep
    return " ".join(keep + [tone]).strip()
# ---- narrator moods (2026-12-30, docs/NARRATION_GATES.md "Narrator moods"). A <!--m:hurt--> mark puts "mood" on the narration segments after it (tools/voices.mjs). A mood's
# whole style (who he is, then how he sounds) is the book's own, in tools/narrator_moods.json, and takes the place of the narrator's usual one. The voice stays the
# narrator's. A segment with no mood is sent, cached and gated exactly as before; easy is no mood at all.
import narrator_moods as NM
MOODS = NM.styles(course)
PG.MOODS = MOODS  # the pace gate reads a mood's style the way it reads a cue: "Unhurried" explains a slow line
# ---- passages (2026-12-30, tools/passages.mjs): a hero who narrates their own story is recorded a passage at a time. The script says which: a segment's psg is [passage id, first piece,
# last piece], and spec["passages"][id] has the direction and the pieces, paragraph by paragraph. One request, one performance, cut back into its pieces like a character's run.
# A passage is never bought again by a page's checks, and never gets a pace hint: one weak paragraph would cost the whole performance, and the best take was already chosen
# with all of it in view (the order step's picks). Its flags are reported.
PSG = spec.get("passages") or {}
def psg_texts(p): return [say(gem_text({"v": "narrator", "t": t})) for b in p["blocks"] for t in b]
def psg_request(p): it = iter(psg_texts(p)); return "\n\n".join(" ".join(next(it) for _ in b) for b in p["blocks"])
# ---- talk (2026-12-30, tools/talks.mjs): the speeches of two people in a scene go out as one conversation, two voices in one request, and are cut back by their words with the gaps they
# were performed with. A speech with nobody answering is one request of its own, whatever its cues. A page's checks never buy a talk again, for the same reason as a passage.
TALKS = spec.get("talks") or {}
HURTS = re.compile(r"\b(hurt\w*|sad\w*|grie\w+|broken|breaking|shaken|ashamed|sorry|tears|crying|heavy|heartbroken|after a beat|lost)\b", re.I)
def _cue(lines):
    c = [x["tone"].strip().rstrip(".") for x in lines if x.get("tone")]; c = [x for i, x in enumerate(c) if not i or x != c[i - 1]]; low = lambda x: x[0].lower() + x[1:]
    return "" if not c else c[0] + "." if len(c) == 1 else f"One speech that turns a little as it goes, no jump, no rush: it starts {low(c[0])}, " + ", ".join(f"then {low(x)}" for x in c[1:]) + "."
def talk_requests():
    """{(talk id, line): (voice, style, request text, index of the line, every line as it's sent)}"""
    import unicodedata
    out = {}
    for tid, T in TALKS.items():
        U = T["turns"]; who = list(dict.fromkeys(t["who"] for t in U)); vo = {w: cast(w)[0] for w in who}; say_ = lambda t, w: say(gem_text({"v": w, "t": t})); duo = len(set(vo.values())) == 2 and len(U) > 1
        label = {w: re.sub(r"[^A-Za-z0-9]", "", unicodedata.normalize("NFKD", w)) for w in who}; parts, lines, k = [], [], 0
        for t in U:
            c = CMAP.get(t["who"]) or DMAP.get(t["who"]) or DMAP["woman"]; other = next((w for w in who if w != t["who"]), None); L = [say_(x["t"], t["who"]) for x in t["lines"]]
            d = " ".join(x for x in ((f"Talking to {other}." if other else ""), _cue(t["lines"]), (f'Just before this: "{t["before"].replace(chr(34), chr(39))}"' + ("" if t["before"][-1:] in ".!?" else ".") if t.get("before") else ""), "Real talk between people, never rushed, never theatrical. Say only the line.") if x)
            st = tone_style(cast(t["who"])[1], d, c.get("gender")); words = " ".join(L)
            if duo: parts.append([label[t["who"]], words, st]); lines += L
            else:
                for n in range(len(L)): out[(tid, k + n)] = (vo[t["who"]], st, words, n, L)
            k += len(L)
        if duo:
            v = "duo:" + "|".join(f"{label[w]}={vo[w]}" for w in who); st = json.dumps(parts, ensure_ascii=False); text = "\n".join(p[1] for p in parts)
            for n in range(k): out[(tid, n)] = (v, st, text, n, lines)
    return out
def cue_of(seg): return seg.get("tone") or seg.get("mood")  # a line that's meant to sound different from the speaker's usual
def _ctx(seg, st):  # short replies: the line they answer, as delivery metadata (see SHORT_MAX below); never spoken
    return (st + ' Replying to: "' + seg["ctx"].replace('"', "'") + '". Say only the line.').strip() if seg.get("ctx") else st
def cast_seg(seg):
    v, st = cast(seg["v"])
    if seg.get("psg"): return v, PSG[seg["psg"][0]]["style"]
    if seg.get("talk"): return TALK_REQ[tuple(seg["talk"])][:2]
    if seg.get("mood") and not seg.get("tone"): st = MOODS[seg["mood"]]  # checked for every segment right below
    hint = seg.get("pace_hint")  # set only by the pace pass on a re-roll (see "pace" below); a line without one is sent as always
    if not seg.get("tone"): return (v, _ctx(seg, PG.with_hint(st, hint))) if hint else (v, _ctx(seg, st))
    c = CMAP.get(seg["v"]) or DMAP.get(seg["v"]) or DMAP["woman"]
    return v, _ctx(seg, tone_style(st, PG.with_hint(seg["tone"], hint) if hint else seg["tone"], c.get("gender")))
TALK_REQ = {}  # talk_requests(), filled in once gem_text is there
_nomood = sorted({s["mood"] for segs in spec["pages"].values() for s in segs if s.get("mood") and not s.get("psg")} - set(MOODS))
if _nomood: sys.exit(f"{course}: no style for {', '.join(_nomood)} in tools/narrator_moods.json. Write one there before recording: nothing was sent.")
def runs_on(who):  # casting "run": true -> this character's lines on a page go to Gemini as one request (see RUNS below)
    c = CMAP.get(who) or DMAP.get(who) or DMAP["woman"]
    return bool(c.get("run")) and os.environ.get("GEMINI_RUNS") != "0"

key = spec.get("outkey") or (("r" if spec["track"] == "ref" else "f") + str(spec["num"]))
outdir = f"{spec.get('audio', 'audio')}/pages/{key}"; os.makedirs(outdir, exist_ok=True)
MENTORS = ("narrator", "ruth")  # same exemptions as render_pages.py: these read long prose, no sentence-ending fixups

def gem_text(seg):
    text = seg["t"].strip()
    if seg["v"] not in MENTORS:
        text = re.sub(r"[,;:]+$", ".", text)
        if not re.search(r"[.!?]$", text): text += "."
    return text

def q16(audio): return (np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes()  # the 16 bit samples every mp3 is encoded from
def enc(audio, path, title=None): enc_pcm(q16(audio), path, title)
def enc_pcm(pcm, path, title=None):
    cmd = ["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "80k"]
    if title: cmd += ["-metadata", "title=" + title]
    subprocess.run(cmd + [path], input=pcm, check=True)

TALK_REQ.update(talk_requests())
# ---- same-speaker runs. One request per line lets a prebuilt voice drift between lines: on 2026-10-11 Imogen Hale's
# lines in PMP ch1 scored a mean pairwise speaker-embedding similarity (WavLM-SV) of 0.76 to 0.85 synthesized one line per
# call, against 0.94 (three takes, every take 0.94) with all of her lines on the page sent as ONE request and cut apart
# again by forced alignment. A character cast with "run": true gets that: every line of theirs on a page, in page order,
# joined with spaces into one request of at most GEMINI_RUN_MAX_CHARS (a longer page starts a new run). A character with
# one line on the page sends exactly the request it always did, so its cache entry is unchanged. GEMINI_RUNS=0 turns runs off.
# A flagged line re-rolls its whole run. Cuts: midway between the last word of a line and the first word of the next.
RUN_MAX = int(os.environ.get("GEMINI_RUN_MAX_CHARS", "1500"))
# ---- short replies (2026-10-23, Anthony: "No, ma'am." after "You've never run a project." had odd cadence and inflection).
# A run joins a character's lines into one request, so a two word reply was read as the start of a monologue, with no idea what it
# answers. A line of SHORT_MAX words or fewer (not narrator or mentor prose) now leaves its run and goes alone, with the line just
# before it named in the style ("Replying to: ..."). The style is delivery metadata, never spoken. GEMINI_SHORT_CTX=0 turns it off.
SHORT_MAX = int(os.environ.get("GEMINI_SHORT_MAX", "3"))
def _last_sentence(t, n=24):
    t = re.sub(r"\s+", " ", t).strip(); parts = re.split(r"(?<=[.!?])\s+", t); w = parts[-1].split()
    return " ".join(w[-n:])
# ---- a lesson in two halves (lesson.split, tools/pages.mjs, 2026-12-24): two pages, lesson and lesson2, dealt from one lesson. spec["lesson_order"] is that
# lesson's segments in the order they had on the one page, [page, index] each. The mentor's lines are joined into requests in THAT order, so a chapter
# whose lesson is split sends exactly the requests it sent before (all cached, nothing new to pay for) and each page takes its own lines out of them.
# joined() walks the pages as one list of (page, index) per run of text; without lesson_order it is every page by itself, as always.
LORDER = [tuple(x) for x in spec.get("lesson_order") or []]
def joined():
    done = False
    for pid, segs in spec["pages"].items():
        if LORDER and pid in ("lesson", "lesson2"):
            if not done: done = True; yield LORDER, [spec["pages"][p][i] for p, i in LORDER]
        else: yield [(pid, i) for i in range(len(segs))], segs
if os.environ.get("GEMINI_SHORT_CTX") != "0":
    for _, segs in joined():
        prev = None
        for i, seg in enumerate(segs):
            if "pause" in seg: continue
            if "t" not in seg: continue
            if seg["v"] not in MENTORS and len(gem_text(seg).split()) <= SHORT_MAX and prev and prev["v"] != seg["v"]:
                seg["ctx"] = _last_sentence(prev["t"])
            prev = seg
RUN_OF = {}  # (pid, seg index) -> (run request text, piece index, [piece texts])
# ---- split said lines (on by default since 11/11; GEMINI_RUN_KEEP_SPLIT=0 turns it off). A said line broken by a tag ("Ten minutes each in the morning,"
# / "Ana said." / "Where's the fight?") is two segments of the same character. When a run hits RUN_MAX between them, the halves
# land in two requests and sound like two readings (The Appeal Story ch11, 2026-11-11). With the option on, a chunk never ends
# between the halves: the first half moves to the next chunk with the second. It changes the request text of every run it moves
# a line out of or into, so those runs record again on their next render. Off, the runs are cut exactly as before.
KEEP_SPLIT = os.environ.get("GEMINI_RUN_KEEP_SPLIT", "1") != "0"  # on since 11/11; set 0 to turn off
SPLIT_TAG_MAX = 12  # words in the narrator tag between the halves ("Ana said.", "she said, not looking up.")
def split_pairs(segs):
    """(first half index, second half index) of each said line split by a short narrator tag: the same character and cue on both
    sides, the first half not ending a sentence (halves with different cues are two requests either way)"""
    out, said = [], [i for i, s in enumerate(segs) if "t" in s]
    for a, b, c in zip(said, said[1:], said[2:]):
        A, T, C = segs[a], segs[b], segs[c]
        if A["v"] == C["v"] and A["v"] != "narrator" and A.get("tone") == C.get("tone") and T["v"] == "narrator" and len(T["t"].split()) <= SPLIT_TAG_MAX \
           and not re.search(r"[.!?][\"'”’)]*$", A["t"].strip()) and all("pause" not in segs[k] for k in range(a + 1, c)):
            out.append((a, c))
    return out
# Toned lines (data-tone) never change the runs of the untoned lines around them: runs are cut exactly as if no line had a tone,
# so an untoned line keeps the request text, cache entry and pinned take it always had (2026-10-12: grouping by tone instead
# dropped the toned lines out of Garrett's and Quinn's ch2 story runs, which re-synthesized those runs and lost takes Anthony had
# approved). The toned lines of a run are then sent as their own run, one per tone, in page order.
for at, segs in joined():
    by_who = {}
    for i, seg in enumerate(segs):
        if "t" in seg and runs_on(seg["v"]) and not seg.get("ctx"): by_who.setdefault(seg["v"], []).append(i)
    first_of = {c: a for a, c in split_pairs(segs)} if KEEP_SPLIT else {}
    for idx in by_who.values():
        chunks = [[]]
        for i in idx:
            if chunks[-1] and any(s.get("hold") for s in segs[chunks[-1][-1] + 1:i]): chunks.append([])  # <!--hold:N-->: never one request read across it, so no word or breath is cut into the silence
            if chunks[-1] and len(" ".join(say(gem_text(segs[j])) for j in chunks[-1] + [i])) > RUN_MAX:
                if first_of.get(i) is not None and len(chunks[-1]) > 1 and chunks[-1][-1] == first_of[i]: chunks.append([chunks[-1].pop()])
                else: chunks.append([])
            chunks[-1].append(i)
        for chunk in chunks:
            texts = [say(gem_text(segs[j])) for j in chunk]
            by_tone = {}
            for n, j in enumerate(chunk):
                if segs[j].get("tone") or segs[j].get("mood"): by_tone.setdefault((segs[j].get("tone"), segs[j].get("mood")), []).append(j)  # a lesson the hero teaches can carry a mood
                else: RUN_OF[at[j]] = (" ".join(texts), n, texts)
            for tj in by_tone.values():
                tt = [say(gem_text(segs[j])) for j in tj]
                for n, j in enumerate(tj): RUN_OF[at[j]] = (" ".join(tt), n, tt)
# A mood never goes out on a word or two alone (a style on a fragment is a coin toss, and it's a request each). Narration of FRAG_MAX words or fewer between two said lines joins
# the nearest longer piece of the same paragraph, one request cut apart again like any run. The paragraph is the unit because it's the same in both editions, so they share the take.
# A paragraph that is only a word or two ("Nothing.") is its own line, as always. Narration with no mood isn't touched.
FRAG_MAX = 3
def mood_frags(segs):
    """groups of segment indexes that go out as one request: [[i, j, ...], ...]"""
    out, para = [], []
    def close():
        idx = [i for i in para if segs[i]["v"] == "narrator" and segs[i].get("mood") and not segs[i].get("psg")]
        small = [i for i in idx if len(gem_text(segs[i]).split()) <= FRAG_MAX]; big = [i for i in idx if i not in small]
        if small and big:
            g = {b: [b] for b in big}
            for i in small: g[min(big, key=lambda b: (abs(b - i), b))].append(i)
            out.extend(sorted(x) for x in g.values() if len(x) > 1)
        elif len(small) > 1: out.append(small)
        para.clear()
    for i, x in enumerate(segs):
        if "t" in x: para.append(i)
        else: close()
    close(); return out
for pid, segs in spec["pages"].items():
    for g in mood_frags(segs):
        tt = [say(gem_text(segs[j])) for j in g]
        for n, j in enumerate(g): RUN_OF[(pid, j)] = (" ".join(tt), n, tt)
for pid, segs in spec["pages"].items():
    for i, seg in enumerate(segs):
        if seg.get("talk"): RUN_OF[(pid, i)] = TALK_REQ[tuple(seg["talk"])][2:]
        if seg.get("psg"): p = PSG[seg["psg"][0]]; RUN_OF[(pid, i)] = (psg_request(p), seg["psg"][1], psg_texts(p))
def request_text(pid, i, seg):
    """what is sent to Gemini for this segment: its own text, or its whole run"""
    r = RUN_OF.get((pid, i)); return r[0] if r else say(gem_text(seg))

# ---- incremental render (default since 2026-11-12; FULL=1 renders every page the old way). A one line fix used to cost 30 to 45
# minutes a chapter with 0 to 2 Gemini calls: every page was assembled, whispered, aligned and gated again, and the re-roll rounds
# churned lines nobody touched. Now each page leaves a record in <cache>/pages/<course>-<audio>-<key>/<pid>.json (+ <pid>.flac,
# the exact 16 bit samples, for pages in the episode plan). A page is REUSED when its fingerprint (RENDER_VERSION, model, gate and
# alignment settings, the page spec as given, every request it sends with its current take, and its speakers' casting entries)
# matches the record, every take it ended with (pace hinted and pinned ones too) is still current, and its mp3 and timings entry on
# disk are byte for byte the ones the record wrote. A reused page keeps its mp3 (not rewritten), timings entry, gate result and
# voice embeddings; it is not assembled, whispered, aligned or re-rolled. Its lines still count in the chapter's voice and pace
# baselines, and its flags are judged again in the report, but only reported ("reused": true on the page).
# Changed pages render as before, with two limits so a fix doesn't churn its neighbours: the pace hints a page ended with last
# time go back on the lines that still send the same request and take, and only requests that are NEW (not sent with that take
# by this edition's last render) are re-rolled; a flag on an unchanged request is reported only. REROLL_HELD=1 re-rolls those
# too (the old behaviour inside a changed page). A page pulled in by a re-roll of a request it shares is rendered in full.
# Bump RENDER_VERSION when a change here, or in what it calls (gemini_tts clean, align_ctc, voice_gate, the clip gaps), alters a page's audio, timings or gate result for the same requests and takes.
FULL = os.environ.get("FULL", "0") not in ("", "0")
RENDER_VERSION = 1
STATE_DIR = os.path.join(G.CACHE, "pages", f"{course}-{spec.get('audio', 'audio').replace('/', '_')}-{key}")
_FP_ENV = ("ALIGN", "ALIGN_MODEL", "WHISPER_MODEL", "WHISPER_TS", "GEMINI_REROLL", "GEMINI_ROUNDS", "GEMINI_REROLL_SKIP", "GEMINI_PACE", "COVERAGE_MAX_MISS", "AUDIO_V3")
FP_ENV = {k: v for k, v in sorted(os.environ.items()) if (k in _FP_ENV or k.startswith("VOICE_GATE")) and not (k == "AUDIO_V3" and not V3)}  # AUDIO_V3=0 or "" is off: same fingerprint as unset
BASE_KEYS = {pid: [(i, cast_seg(seg) + (request_text(pid, i, seg),)) for i, seg in enumerate(segs) if "t" in seg] for pid, segs in spec["pages"].items()}
def _take(k): return G.current_take(k[2], k[0], k[1])
def _cfg(who): return CMAP.get(who) or DMAP.get(who) or DMAP["woman"]
# AUDIO_V3: one gain per speaker for the chapter, from the voiced level of their untoned takes (all their takes when every line is
# cued). Read from the cache before anything renders, rounded (A3.GAIN_STEP_DB) and frozen for the render, so it can go in the page
# fingerprint: a page is reused only while its speakers' gains are the ones it was rendered with. A speaker with no cached take yet
# is measured after synthesis (that page renders again once on the next run, when its takes are in the cache).
VOICE_DB = {}
def v3_levels(get):
    lv, toned = {}, {}
    for pid, segs in spec["pages"].items():
        for i, k in BASE_KEYS[pid]:
            if segs[i].get("talk"): continue  # measured on their own lines, talk_levels()
            a = get(k)
            if a is None: continue
            (toned if cue_of(segs[i]) and not segs[i].get("psg") else lv).setdefault(segs[i]["v"], {})[k] = A3.speech_lufs(a, SR)
    for who, d in toned.items(): lv.setdefault(who, d)  # every line cued: their cued takes stand in
    return {who: list(d.values()) for who, d in lv.items()}
_CC = {}
def _cached_clean(k):
    if k not in _CC:
        p = G._cache_path(k[2], k[0], k[1], _take(k))
        _CC[k] = clean(G.read_clip(p)) if G.has_clip(p) else None  # .wav or .flac (2026-12-05)
    return _CC[k]
def _last_gains():  # the speaker gains this chapter edition's last v3 render used, when it leveled the same way (A3.hold_gains)
    r = A3.report_v3(course, key, G.CACHE) or {}
    return r.get("voice_db") if r.get("level") == A3.LEVEL else None
def _last_talk(): return bool((A3.report_v3(course, key, G.CACHE) or {}).get("talk"))  # the last render measured its speakers in talks too, so its gains still hold
DRY = bool(os.environ.get("GEMINI_DRY"))  # say what this render would send and what it would cost, then stop: nothing is sent or written
if V3 and not DRY and not os.environ.get("GEMINI_PREFETCH") and not os.environ.get("RETIME"): VOICE_DB.update(A3.hold_gains(A3.voice_gains(v3_levels(_cached_clean)), _last_gains())); VOICE_DB.update({w: g for w, g in (_last_gains() or {}).items() if TALKS and _last_talk() and w not in VOICE_DB})
def page_fp(pid):
    """the page's fingerprint: everything that decides its audio, timings and gate result before the gates run"""
    who = sorted({s["v"] for s in spec["pages"][pid] if "t" in s})
    v3 = [[A3.params(course, spec.get("num")), {w: VOICE_DB.get(w) for w in who}]] if V3 else []  # nothing is added with AUDIO_V3 off: fingerprints as before
    fx = A3.sfx_params(spec["pages"][pid], SR); v3 += [["sfx", fx]] if fx else []  # a page with no effect: fingerprint as before
    return hashlib.sha256(json.dumps([RENDER_VERSION, G.MODEL, course, key, FP_ENV, pid, RAW[pid], [[list(k), _take(k)] for _, k in BASE_KEYS[pid]],
                                      {w: _cfg(w) for w in who}] + v3, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
def _sha(b): return hashlib.sha256(b).hexdigest()
def emb_key(sp): return (sp["voice"], sp["style"], sp["req"], G.current_take(sp["req"], sp["voice"], sp["style"]), sp["src"], round(sp["e"] - sp["s"], 2))
def tim_sha(entry): return _sha(json.dumps(json.loads(json.dumps(entry)), separators=(",", ":")).encode())
def flac_write(pcm, path, tags=()):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", *(x for t in tags for x in ("-metadata", t)), "-c:a", "flac", path + ".tmp.flac"], input=pcm, check=True)
    os.replace(path + ".tmp.flac", path)
def flac_read(path):
    return subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
def state_load(pid):
    try: return json.load(open(os.path.join(STATE_DIR, pid + ".json")))
    except Exception: return None
try: OLD_T = json.load(open(f"{outdir}/timings.json"))
except Exception: OLD_T = {}
STATE = {} if FULL or os.environ.get("RETIME") else {pid: st for pid in spec["pages"] if (st := state_load(pid)) and st.get("v") == RENDER_VERSION}
PCM = {}  # pid -> the page's 16 bit samples (bytes) for the episode: read from the record for a reused page, made for a rendered one
def reuse_why_not(pid, st):
    """None when page pid can be reused as its record says, else why not"""
    if st.get("fp") != page_fp(pid): return "spec, casting, settings or a take changed"
    if any(G.current_take(t, v, s) != tk for v, s, t, tk in st["deps"]): return "a take it used changed"
    mp3 = f"{outdir}/{pid}.mp3"
    if not os.path.exists(mp3) or _sha(open(mp3, "rb").read()) != st["mp3"]: return "mp3 on disk is not the one recorded"
    if pid not in OLD_T or tim_sha(OLD_T[pid]) != st["tim"]: return "timings entry is not the one recorded"
    if os.environ.get("VOICE_GATE", "1") != "0":
        import voice_gate
        have = {tuple(k) for k, _, _, _ in st.get("emb", [])}
        if any(sp["e"] - sp["s"] >= voice_gate.MIN_S and emb_key(sp) not in have for sp in st["spans"]): return "voice embeddings not recorded"
    if pid in spec["plan"]:
        f = os.path.join(STATE_DIR, pid + ".flac")
        if not os.path.exists(f): return "no samples recorded"
        b = flac_read(f)
        if _sha(b) != st.get("pcm"): return "recorded samples don't match"
        PCM[pid] = b
    return None
REUSED, WHY_NOT = {}, {}
for pid, st in STATE.items():
    w = reuse_why_not(pid, st)
    if w is None: REUSED[pid] = st
    else: WHY_NOT[pid] = w
if LORDER and "lesson2" in spec["pages"] and "lesson" in STATE and "lesson2" not in STATE:
    # first render after a split: the whole lesson's record is the only one there is. Its pace hints are numbered on the one page, so they move with their lines to
    # the two pages (a hint still only goes back on a line whose request and take are the ones it was made for); both pages render, from cached takes
    old = STATE["lesson"]
    for p in ("lesson", "lesson2"): STATE[p] = dict(old, fp="", hints=[[LORDER[h[0]][1]] + h[1:] for h in old.get("hints", []) if h[0] < len(LORDER) and LORDER[h[0]][0] == p])
PACE_ORIG = {}   # (pid, seg index) -> (request key before the hint, its RUN_OF entry), for hinted lines
for pid, st in STATE.items():  # a changed page gets back the pace hints it ended with, on lines whose request and take are unchanged
    if pid in REUSED: continue
    bk = dict(BASE_KEYS[pid])
    for i, hint, k0, tk0 in st.get("hints", []):
        k = bk.get(i)
        if k is not None and list(k) == k0 and _take(k) == tk0 and not spec["pages"][pid][i].get("pace_hint"):
            PACE_ORIG[(pid, i)] = (k, RUN_OF.pop((pid, i), None)); spec["pages"][pid][i]["pace_hint"] = hint
KNOWN = {tuple(d) for st in STATE.values() for d in st.get("deps", []) + st.get("keys", [])}  # (voice, style, request, take) the last render sent

# ---- synthesis: every distinct (voice, style, request text) once, in parallel; cached on disk
jobs = {}
for pid, segs in spec["pages"].items():
    if pid in REUSED: continue
    for i, seg in enumerate(segs):
        if "t" in seg:
            v, st = cast_seg(seg); jobs[(v, st, request_text(pid, i, seg))] = None
CACHE_ONLY = os.environ.get("GEMINI_CACHE_ONLY", "")  # 1: a rebuild that must not cost anything (a lesson split): it stops before the first call if one line isn't cached, and nothing is re-rolled. check: say how many lines are cached, and stop there: nothing is sent or written
PID_OF_KEY = {k: segs[i]["psg"][0] for pid, segs in spec["pages"].items() for i, k in BASE_KEYS[pid] if segs[i].get("psg")}
def dry_report():
    """every request the render would send that isn't cached, by who reads it, with the money (batch price, at today's or next year's rate)"""
    who = {}
    for pid, segs in spec["pages"].items():
        if pid in REUSED: continue
        for i, seg in enumerate(segs):
            if "t" in seg: who.setdefault(seg_key(pid, i, seg), (seg["v"] if not G.is_duo(cast_seg(seg)[0]) else cast_seg(seg)[0][4:], "passage" if seg.get("psg") else "talk" if seg.get("talk") else seg.get("mood") or ("easy" if seg["v"] == "narrator" else "said"), seg.get("tone") or ""))
    out = {"course": course, "key": key, "requests": len(who), "cached": 0, "new": [], "all": [[G.base_hash(t, v, st)] for v, st, t in who]}
    for (v, st, t), (w, m, tone) in who.items():
        if G.has_clip(_take_path((v, st, t))): out["cached"] += 1
        else: out["new"].append({"who": w, "voice": v, "style": st, "mood": m, "tone": tone, "words": len(t.split()), "text": t, "hash": G.base_hash(t, v, st), "usd": round(G.guess_usd(t, st), 6), **({"psg": PID_OF_KEY[(v, st, t)]} if (v, st, t) in PID_OF_KEY else {})})
    out["passages"] = [{"id": i, "text": t, "voice": v, "style": st, "said": psg_request(PSG[i]).split("\n\n")} for (v, st, t), i in PID_OF_KEY.items()]
    out["talks"] = sorted({(t, *TALK_REQ[(t, 0)][:3]) for t in TALKS} | {(t, *r[:3]) for (t, k), r in TALK_REQ.items()}); out["talk_lines"] = {f"{t}:{k}": [r[0], r[1], r[2], r[3], r[4]] for (t, k), r in TALK_REQ.items()}
    return out
def not_cached(keys): return [k for k in keys if not G.has_clip(G._cache_path(k[2], k[0], k[1], _take(k)))]
if CACHE_ONLY == "check":
    need = not_cached(jobs); print(f"{course} {key}: {len(jobs)} requests on {len(spec['pages']) - len(REUSED)} pages, {len(jobs) - len(need)} cached, {len(need)} not" + "".join(f"\n  {k[0]}: {k[2][:110]}" for k in need[:20])); sys.exit(3 if need else 0)
def seg_key(pid, i, seg): return cast_seg(seg) + (request_text(pid, i, seg),)
def _take_path(k, take=None):  # no extension: the take may be cached as .wav or .flac (2026-12-05), check with G.has_clip
    v, st, t = k; return G._cache_path(t, v, st, G.current_take(t, v, st) if take is None else take)
if DRY: print(json.dumps(dry_report(), ensure_ascii=False)); sys.exit(0)
HELD = set(jobs) if CACHE_ONLY else set() if os.environ.get("REROLL_HELD") == "1" else {k for k in jobs if k + (_take(k),) in KNOWN}  # requests that are not new: reported, never re-rolled
PSG_KEYS = {k for pid, segs in spec["pages"].items() for i, k in BASE_KEYS[pid] if segs[i].get("psg") or segs[i].get("talk")}
def may_reroll(pid, rk): return pid not in REUSED and rk not in HELD and rk not in PSG_KEYS
if not os.environ.get("RETIME"):
    print(f"incremental {key}: " + ("FULL=1, every page renders" if FULL else f"{len(REUSED)} of {len(spec['pages'])} pages reused, {len(spec['pages']) - len(REUSED)} to render"
          + (f" ({', '.join(f'{p}: {w}' for p, w in list(WHY_NOT.items())[:6])}{' ...' if len(WHY_NOT) > 6 else ''})" if WHY_NOT else "")
          + (f", {len(HELD)} unchanged requests held" if HELD else "")), file=sys.stderr, flush=True)
def run_jobs(keys):
    if CACHE_ONLY:
        need = not_cached(keys)
        if need: sys.exit(f"GEMINI_CACHE_ONLY=1: {len(need)} requests aren't in the cache, nothing was sent and nothing was written:\n" + "\n".join(f"  {k[0]}: {k[2][:110]}" for k in need[:20]))
    for k in keys:  # takes this render makes new (a re-roll asked for before the render, or one made in the rounds below)
        if not G.has_clip(G._cache_path(k[2], k[0], k[1], G.current_take(k[2], k[0], k[1]))): NEW_HERE.add(k)
    got = G.synth_many([(t, v, st) for (v, st, t) in keys], workers=int(os.environ.get("GEMINI_WORKERS", "4")), log=lambda m: print(m, file=sys.stderr, flush=True))
    for (t, v, st), a in got.items(): jobs[(v, st, t)] = clean(a)
NEW_HERE = set()  # request keys whose current take was synthesized by this render
# takes a GEMINI_PREFETCH run made are new to the render that follows it: kept in new_takes.json (base_hash -> take) until a render
# of the same request has run its pace round
NT_P = os.path.join(G.CACHE, "new_takes.json")
def _nt_update(add=(), drop=()):
    with G._lock, G.file_lock(NT_P):
        try: d = json.load(open(NT_P))
        except Exception: d = {}
        for (v, st, t) in add: d[G.base_hash(t, v, st)] = G.current_take(t, v, st)
        for (v, st, t) in drop: d.pop(G.base_hash(t, v, st), None)
        tmpf = f"{NT_P}.{os.getpid()}.tmp"; json.dump(d, open(tmpf, "w")); os.replace(tmpf, NT_P)
RETIME = bool(os.environ.get("RETIME"))
if V3 and RETIME: sys.exit("RETIME=1 doesn't support AUDIO_V3=1 (clips are stretched and re-leveled, so cached takes can't be matched to the page mp3)")
ALIGN = os.environ.get("ALIGN", "ctc")
if RETIME:  # cache only, never a Gemini call
    for (v, st, t) in list(jobs):
        p = G._cache_path(t, v, st, G.current_take(t, v, st))
        jobs[(v, st, t)] = clean(G.read_clip(p)) if G.has_clip(p) else None
else:
    try: _nt = json.load(open(NT_P))
    except Exception: _nt = {}
    NEW_HERE.update(k for k in jobs if _nt.get(G.base_hash(k[2], k[0], k[1])) == G.current_take(k[2], k[0], k[1]))
    PHASE["startup"] = time.time() - _T0
    with ph("synth"): run_jobs(list(jobs))
if V3 and not RETIME and not os.environ.get("GEMINI_PREFETCH"):  # speakers whose takes weren't cached when the render started
    _CC.clear(); VOICE_DB.update({w: g for w, g in A3.hold_gains(A3.voice_gains(v3_levels(lambda k: jobs.get(k))), _last_gains()).items() if w not in VOICE_DB})
if os.environ.get("GEMINI_PREFETCH"):  # only fill the cache (e.g. submit several chapters' batches at once), no audio or timings written
    if NEW_HERE: _nt_update(add=NEW_HERE)
    print(G.log_usage(f"{course} {key} prefetch"), file=sys.stderr); print("prefetched", key, len(jobs), "segments"); sys.exit(0)

# ---- assembly: same silence structure as render_pages.py
def take_like(text, v, st, page, at):
    """RETIME: the cached take of this segment that is what the page mp3 has at `at` seconds (a segment re-rolled after
    this page was rendered has a newer take than the one in the mp3)"""
    best, bc = None, 0.6
    for k in range(G.current_take(text, v, st) + 1):
        p = G._cache_path(text, v, st, k)
        if not G.has_clip(p): continue
        a = clean(G.read_clip(p)); i0 = int(at * SR); seg = page[i0:i0 + len(a)]
        if len(seg) < len(a) * 0.9: continue
        c = float(np.dot(seg, a[:len(seg)]) / (np.linalg.norm(seg) * np.linalg.norm(a[:len(seg)]) + 1e-9))
        if c > bc: best, bc = a, c
    return best

_SPLITS = {}
def split_run(a, texts):
    """one run's audio (cleaned) -> one clip per line: the run's words are forced-aligned (align_ctc.py) and each cut falls
    midway between a line's last word and the next line's first; each clip is then trimmed and leveled like any segment"""
    words, owner = [], []
    for n, t in enumerate(texts):
        ws = [w for w in t.split() if re.search(r"\w", w)]; words += ws; owner += [n] * len(ws)
    r = None
    if len(set(owner)) == len(texts):
        import align_ctc
        r = align_ctc.align_words(a, SR, words, words)
    if r is None:  # a line with no words, or more letters than audio frames: cut by character share
        L = np.cumsum([0] + [len(t) + 1 for t in texts]); cuts = [int(len(a) * x / L[-1]) for x in L]
    else:
        if V3:  # AUDIO_V3: at the quietest point near the midpoint, not on it (A3.snap_cut; the midpoint cut Hearth ch1's Wes mid-word)
            cuts = [0] + [A3.snap_cut(a, SR, *r[owner.index(n) - 1], *r[owner.index(n)]) for n in range(1, len(texts))] + [len(a)]
        else:
            cuts = [0] + [int((r[owner.index(n) - 1][1] + r[owner.index(n)][0]) / 2 * SR) for n in range(1, len(texts))] + [len(a)]
    return [clean(a[cuts[n]:cuts[n + 1]]) for n in range(len(texts))]
_TALK = {}
def talk_pieces(run, v, st):
    """a talk's audio -> [(clip, seconds performed between it and the next line)]. Each clip is trimmed like any other; clip, gap, clip gives back the performance's own timing"""
    text, n, texts = run; a = jobs.get((v, st, text)); ent = _TALK.get((v, st, text))
    if a is None: return None
    if ent is None or ent[0] is not a:
        import talk_take
        ent = _TALK[(v, st, text)] = (a, talk_take.pieces(a, SR, texts))
    return ent[1]
def talk_levels(have):
    """{who: gain} from each speaker's own lines, for the ones have doesn't cover"""
    lv = {}
    for pid, segs in spec["pages"].items():
        for i, seg in enumerate(segs):
            if not seg.get("talk") or seg["v"] in have: continue
            v, st = cast_seg(seg); P = talk_pieces(RUN_OF[(pid, i)], v, st)
            if P: lv.setdefault(seg["v"], {})[tuple(seg["talk"])] = A3.speech_lufs(P[RUN_OF[(pid, i)][1]][0], SR)
    return A3.voice_gains({w: list(d.values()) for w, d in lv.items()})
REPLY_S, BESIDE_S, HURT_S, GAP_MIN_S, GAP_MAX_S = 0.30, 0.50, 0.90, 0.20, 1.60  # (GAP_MIN_S: 12/30, chapter 1 had four answers at 0.0 s) an answer from a third person; a line beside the narration; a beat before what hurts; the longest performed gap kept
def seg_gap(p, n):
    """the silence between two neighbors where one is talk: the performed one inside a talk, else ours. None: not ours to say (the page's own pause)"""
    if not (p.get("talk") or n.get("talk")) or not all(x.get("talk") or x.get("psg") for x in (p, n)): return None
    tp, tn = p.get("talk"), n.get("talk"); key = lambda x: (x.get("talk") or x["psg"])[0].split(".")[0]
    if key(p) != key(n): return None
    if tp and tn and tp[0] == tn[0] and tn[1] == tp[1] + 1 and TALK_REQ[tuple(tp)][:3] == TALK_REQ[tuple(tn)][:3]:
        r = TALK_REQ[tuple(tp)]; return max(GAP_MIN_S, min(GAP_MAX_S, talk_pieces(r[2:], r[0], r[1])[tp[1] if G.is_duo(r[0]) else r[3]][1]))
    if n.get("mood") in ("hurt", "grave") and p.get("mood") != n.get("mood") and n.get("psg") or HURTS.search(n.get("tone") or ""): return HURT_S
    return REPLY_S if tp and tn else BESIDE_S
def run_piece(run, v, st, page=None, at=0.0):
    """this line's clip out of its run; RETIME with a page: out of whichever cached take of the run the page mp3 has at `at`"""
    text, n, texts = run
    if page is None:
        a = jobs.get((v, st, text))
        if a is None: return None
        k = (text, v, st, tuple(texts))  # keyed by the run's lines, and the array kept with it: id(a) alone was reused after GC
        ent = _SPLITS.get(k)             # and handed a different run's split (Hearth ch10 IndexError, 2026-12-18)
        if ent is None or ent[0] is not a: ent = _SPLITS[k] = (a, split_run(a, texts))
        return ent[1][n]
    best, bc = None, 0.6
    for tk in range(G.current_take(text, v, st) + 1):
        p = G._cache_path(text, v, st, tk)
        if not G.has_clip(p): continue
        a = split_run(clean(G.read_clip(p)), texts)[n]; i0 = int(at * SR); seg = page[i0:i0 + len(a)]
        if len(seg) < len(a) * 0.9: continue
        c = float(np.dot(seg, a[:len(seg)]) / (np.linalg.norm(seg) * np.linalg.norm(a[:len(seg)]) + 1e-9))
        if c > bc: best, bc = a, c
    return best

PID_OF = {id(segs): pid for pid, segs in spec["pages"].items()}  # assemble() is handed a page's segment list; runs are keyed by page id
_STRETCH = {}
def v3_shape(a, seg):
    """AUDIO_V3: one clip as it goes on the page: the speaker's planned stretch (TEMPO, per book), then the speaker's
    chapter gain plus its cue's offset (A3.clip_gain_db). A speaker with no measured gain is leveled like clean() always did."""
    who = seg["v"]; tempo = TEMPO.get(who, 1)
    if tempo != 1:
        k = (hashlib.sha1(np.ascontiguousarray(a, np.float32).tobytes()).hexdigest(), tempo)
        if k not in _STRETCH: _STRETCH[k] = A3.stretch(a, SR, tempo)
        a = _STRETCH[k]
    db = VOICE_DB.get(who)
    if db is None: L = A3.speech_lufs(a, SR); db = A3.TARGET_LUFS - L if L is not None else 0.0
    return A3.edge_fade(A3.apply_gain(a, A3.clip_gain_db(a, db, None if seg.get("talk") else seg.get("tone"), SR)), SR)  # a talk was performed at the level it wants
FX = {}  # pid -> [[effect name, seconds into the page]] (tools/sfx.py): the effects assemble() laid a pause for, in page order
HOLDS = {}  # pid -> [[seconds into the page, seconds long]]: the <!--hold:N--> silences (tools/pages.mjs), in page order
def assemble(segs, page=None):
    parts, spans, t0, prev = [], [], 0.0, None
    pid = PID_OF.get(id(segs)); fx = []; holds = []
    def sil(s):
        nonlocal t0; a = np.zeros(int(SR * s), np.float32); parts.append(a); t0 += len(a) / SR
    for i, seg in enumerate(segs):
        if "pause" in seg:
            if TALKS and V3 and not (seg.get("sfx") or seg.get("hold") or seg.get("scene")):
                p = next((x for x in reversed(segs[:i]) if "t" in x), None); n = next((x for x in segs[i + 1:] if "t" in x), None); between = segs[segs.index(p) + 1:i] if p else []
                g = seg_gap(p, n) if p and n and not any(x.get("sfx") or x.get("hold") or x.get("scene") for x in segs[i + 1:] [:next((k for k, x in enumerate(segs[i + 1:]) if "t" in x), 0)]) else None
                if g is not None:
                    if i and "pause" not in segs[i - 1]: sil(max(0.0, g))
                    prev = None; continue
            g = A3.pause_s(segs, i, V3)  # A3.laid_pause under AUDIO_V3, the page pause without; a pause with an effect fits it
            if seg.get("sfx"): fx.append([seg["sfx"], round(t0 + A3.sfx_at(int(SR * g) / SR, seg["sfx"], SR), 3)])
            if seg.get("hold"): holds.append([round(t0, 3), round(g, 3)])
            sil(g); prev = None; continue
        v, st = cast_seg(seg)
        if TALKS and V3 and i and "t" in segs[i - 1] and (g := seg_gap(segs[i - 1], seg)) is not None: sil(max(0.0, g))
        elif prev is not None and prev != v: sil(A3.turn_s(segs, i) if V3 else 0.18)  # turn_s is TURN_S unless AUDIO_V3_TURNS=context
        text = gem_text(seg); short = seg["v"] not in MENTORS and len(text.split()) <= 2 and not seg.get("talk")
        if short: sil(0.04)
        run = RUN_OF.get((pid, i))
        if seg.get("talk"): P = talk_pieces(run, v, st); a = P[run[1]][0] if P else None
        elif run: a = run_piece(run, v, st, page, t0)
        else: a = jobs[(v, st, say(text))] if page is None else take_like(say(text), v, st, page, t0)
        if a is None: return None, None  # RETIME: this segment isn't in the cache (text changed since the render)
        if V3: a = v3_shape(a, seg)
        spans.append({"i": i, "v": seg["v"], "voice": v, "style": st, "src": text, "sent": say(text), "req": run[0] if run else say(text), "tone": seg.get("tone"), "s": t0, "e": t0 + len(a) / SR, **({"mood": seg["mood"]} if seg.get("mood") else {})})
        parts.append(a); t0 += len(a) / SR
        if short: sil(0.08)
        prev = v
    audio = np.concatenate(parts) if parts else np.zeros(SR // 10, np.float32)
    if pid is not None: FX[pid] = fx; HOLDS[pid] = holds
    return audio, spans
def with_fx(pid, entry):
    """a page's timings entry with its effects ("fx": [[name, start s], ...], read by engine.js and the episode join); a page with
    none gets no key, so its entry is byte for byte what it was. The same for its held silences ("hold": [[start s, seconds], ...])"""
    if FX.get(pid): entry["fx"] = FX[pid]
    if HOLDS.get(pid): entry["hold"] = HOLDS[pid]
    return entry

if TALKS and V3 and not RETIME: VOICE_DB.update(talk_levels(VOICE_DB))
# ---- whisper + alignment
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def n2w(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], "hundred"] + (n2w(n % 100) if n % 100 else [])
    if 1100 <= n < 2100 and n % 100 and n // 100 != 20: return n2w(n // 100) + (n2w(n % 100) if n % 100 >= 10 else ["oh"] + n2w(n % 100))
    if n < 1000000: return n2w(n // 1000) + ["thousand"] + (n2w(n % 1000) if n % 1000 else [])
    return [str(n)]
def ntoks(w):
    """normalized tokens for matching: lowercase letters/digits, digits spelled out, hyphens split"""
    out = []
    m = re.fullmatch(r"\W*\$?(\d{1,3}(?:,\d{3})+|\d+)\W*", w)
    if m:  # 182,000,000 -> one hundred eighty two million (how it's read, and how whisper writes it: "$182 million")
        n = int(m.group(1).replace(",", ""))
        for unit, name in ((10**9, "billion"), (10**6, "million")):
            if n >= unit and n % unit == 0: return n2w(n // unit) + [name]
        if "," in m.group(1) and n < 10**6: return n2w(n)
    for p in re.split(r"[-‐-―/]+", w.lower()):
        p = re.sub(r"[^\w']", "", p).strip("'").replace("'s", "s").replace("'", "")
        if not p: continue
        if p.isdigit() and len(p) < 7: out += n2w(int(p))
        elif re.fullmatch(r"\d+(st|nd|rd|th)", p): out += n2w(int(re.match(r"\d+", p).group()))
        else: out.append(p)
    return out
SAYN = {}
for k, v in SAY.items(): SAYN[tuple(ntoks(v))] = ntoks(k)

def whisper(paths):
    """word-level transcripts: path -> [(word, start, end)]. Default uses whisper.cpp DTW token times (-dtw), where a token's t_dtw
    marks about where it ends: a word starts where the previous token ended, and align() then snaps the start forward to the voice onset.
    WHISPER_TS=offsets uses the plain segment offsets instead (looser)."""
    out = {}; dtw = os.environ.get("WHISPER_TS", "dtw") == "dtw"
    for i in range(0, len(paths), 24):
        chunk = paths[i:i + 24]; args = ["whisper-cli", "-m", WHISPER_MODEL, "-ml", "1", "-sow", "-np", "-t", "8"]
        args += ["-ojf", "-dtw", os.path.basename(WHISPER_MODEL)[5:-4], "-nfa"] if dtw else ["-oj"]
        try:
            subprocess.run(args + [x for p in chunk for x in ("-f", p)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        except subprocess.CalledProcessError:
            # 2026-10-16: whisper.cpp aborted (SIGABRT) on a batch in PMP ch8 while every file in it transcribed fine alone.
            # Retry one file at a time; a file that still crashes gets an empty transcript, which fails coverage and is re-rolled.
            for p in chunk:
                try: subprocess.run(args + ["-f", p], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
                except subprocess.CalledProcessError:
                    json.dump({"transcription": []}, open(p + ".json", "w")); print(f"whisper crashed on {os.path.basename(p)}; treated as unheard", file=sys.stderr)
        for p in chunk:
            d = json.load(open(p + ".json")); ws = []
            if dtw:
                prev_end = 0.0
                for s in d["transcription"]:
                    toks = [t for t in s.get("tokens", []) if not t["text"].startswith("[")]
                    t = "".join(x["text"] for x in toks).strip()
                    ends = [x["t_dtw"] / 100 for x in toks if x.get("t_dtw", -1) >= 0]
                    if not toks or not ends: continue
                    if t and not re.fullmatch(r"[\W_]+", t): ws.append((t, prev_end, max(ends)))
                    prev_end = max(prev_end, max(ends))
            else:
                for s in d["transcription"]:
                    t = s["text"].strip()
                    if t and not re.fullmatch(r"[\W_]+", t) and not t.startswith("["): ws.append((t, s["offsets"]["from"] / 1000, s["offsets"]["to"] / 1000))
            out[p] = ws
    return out

def envelope(audio):
    fr = 240; n = len(audio) // fr
    return np.sqrt((audio[:n * fr].reshape(n, fr) ** 2).mean(1) + 1e-12) if n else np.zeros(1), fr / SR

def align(audio, spans, heard):
    """-> (words [[word, start, end]], per-span check results)"""
    env, hop = envelope(audio); thr = max(0.006, float(np.percentile(env, 90)) * 0.06)
    voiced = lambda t: env[min(len(env) - 1, max(0, int(t / hop)))] > thr
    def onset(t, limit):  # first voiced frame at or after t (before limit)
        k = int(t / hop)
        while k < len(env) and k * hop < limit and env[k] <= thr: k += 1
        return k * hop if k * hop < limit else t
    groups, checks = [], []
    for sp in spans:
        words = []
        src = [w for w in sp["src"].split() if re.search(r"\w", w)]
        hw = [h for h in heard if sp["s"] - 0.25 <= (h[1] + h[2]) / 2 < sp["e"] + 0.25]
        S, sidx = [], []  # flattened normalized source tokens, with source word index
        for j, w in enumerate(src):
            for t in ntoks(w): S.append(t); sidx.append(j)
        H, hidx = [], []
        for j, (w, a, b) in enumerate(hw):
            ts = ntoks(w)
            for k, t in enumerate(ts): H.append(t); hidx.append((j, k, len(ts)))
        sm = difflib.SequenceMatcher(None, S, H, autojunk=False)
        start = [None] * len(src); matched_tok = 0
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                si, hi = blk.a + k, blk.b + k; matched_tok += 1
                j = sidx[si]
                if start[j] is None and (si == 0 or sidx[si - 1] != j):
                    hj, kk, nk = hidx[hi]; w, a, b = hw[hj]; start[j] = a + (b - a) * kk / nk
        # fuzzy pass for unmatched names / respellings: same-length gap with similar spelling
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag == "replace":
                for si, hi in zip(range(i1, i2), range(j1, j2)):
                    j = sidx[si]
                    if start[j] is None and difflib.SequenceMatcher(None, S[si], H[hi]).ratio() >= 0.5:
                        hj, kk, nk = hidx[hi]; w, a, b = hw[hj]; start[j] = a + (b - a) * kk / nk
        # interpolate the rest by character length between anchors; the span's own start/end are hard anchors
        first_voiced = onset(sp["s"], sp["e"])
        if start and (start[0] is None or abs(start[0] - first_voiced) > 0.6): start[0] = first_voiced
        known = [j for j, t in enumerate(start) if t is not None]
        for j in range(len(src)):
            if start[j] is not None: continue
            a = max([k for k in known if k < j], default=None); b = min([k for k in known if k > j], default=None)
            ta = start[a] if a is not None else first_voiced; tb = start[b] if b is not None else sp["e"]
            ia = a if a is not None else 0; ib = b if b is not None else len(src)
            L = [len(src[k]) + 1 for k in range(ia, ib)]; tot = sum(L) or 1
            start[j] = ta + (tb - ta) * sum(L[:j - ia]) / tot
        # clamp into the span, monotonic, then snap each start to the voice onset
        out = []
        for j, w in enumerate(src):
            t = min(max(start[j], sp["s"]), sp["e"] - 0.05)
            if out and t < out[-1][1] + 0.04: t = out[-1][1] + 0.04
            out.append([w, t])
        for j in range(len(out)):
            nxt = out[j + 1][1] if j + 1 < len(out) else sp["e"]
            if not voiced(out[j][1]): out[j][1] = onset(out[j][1], nxt - 0.03)
        for j, (w, t) in enumerate(out):
            end = out[j + 1][1] if j + 1 < len(out) else sp["e"]
            word = re.sub(r"^[^\w$]+|[^\w%]+$", "", w) or w
            words.append([word, round(t, 2), round(max(t, end - 0.02), 2)])
        groups.append(words)
        # check: share of source tokens heard, and heard tokens that match nothing (spoken direction, ad-lib)
        ins = len(H) - matched_tok; cov = matched_tok / max(1, len(S))
        wrong = sorted({h for w in src for t in ntoks(w) for h in HEARD_WRONG.get(t, ()) if h in H and h not in S})
        checks.append({"i": sp["i"], "v": sp["v"], "voice": sp["voice"], "cov": round(cov, 2), "extra": ins, "src": sp["src"],
                       "heard": " ".join(h[0] for h in hw), "wrong": wrong, "bad": bool(wrong) or (len(S) >= 3 and cov < 0.6) or (len(S) >= 2 and ins >= max(4, 0.35 * len(S))) or (len(S) <= 2 and len(S) > 0 and cov == 0 and len(H) > 3)})
    return groups, checks

def to16(audio, path):
    a16 = np.interp(np.arange(0, len(audio), SR / 16000), np.arange(len(audio)), audio)
    w = wave.open(path, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000)
    w.writeframes((np.clip(a16, -1, 1) * 32767).astype("<i2").tobytes()); w.close()

CTC_MEMO = {}  # ctc_key -> align_words result. The same samples and words always align the same; kept in the page records
def ctc_slice(audio, sp):
    src = [w for w in sp["src"].split() if re.search(r"\w", w)]
    said = [w for w in sp["sent"].split() if re.search(r"\w", w)]
    if len(said) != len(src): said = src
    a0 = max(0, int((sp["s"] - 0.05) * SR)); a1 = min(len(audio), int((sp["e"] + 0.05) * SR))
    return src, said, a0, audio[a0:a1], hashlib.sha256(np.ascontiguousarray(audio[a0:a1], np.float32).tobytes() + json.dumps([src, said, os.environ.get("ALIGN_MODEL", "facebook/wav2vec2-base-960h")]).encode()).hexdigest()
def ctc_words(audio, spans):
    """forced-align each segment's source words on its own audio (align_ctc.py) -> [[word, start, end]] for the page"""
    import align_ctc
    words = []
    for sp in spans:
        src, said, a0, clip, mk = ctc_slice(audio, sp); off = a0 / SR
        if mk in CTC_MEMO: r = CTC_MEMO[mk]
        else: r = CTC_MEMO[mk] = align_ctc.align_words(clip, SR, src, said) if src else []
        if r is None:  # more letters than audio frames: spread the words over the segment
            L = [len(w) + 1 for w in src]; tot = sum(L); acc = 0; r = []
            for x in L: r.append(((sp["s"] - off) + (sp["e"] - sp["s"]) * acc / tot, 0)); acc += x
            r = [(a, (r[k + 1][0] if k + 1 < len(r) else sp["e"] - off)) for k, (a, _) in enumerate(r)]
        for w, (a, b) in zip(src, r):
            word = re.sub(r"^[^\w$]+|[^\w%]+$", "", w) or w
            words.append([word, round(off + a, 2), round(off + max(b, a + 0.02), 2)])
    return words

def decode(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<i2").astype(np.float32) / 32768

if RETIME:  # timings only, from the rendered page mp3s; nothing else is written
    timings, miss = {}, []
    for pid in spec["pages"]:
        mp3 = f"{outdir}/{pid}.mp3"
        if not os.path.exists(mp3): miss.append(pid + " (no mp3)"); continue
        page = decode(mp3)
        audio, spans = assemble(spec["pages"][pid])
        if spans is None or abs(len(page) - len(audio)) > SR * 0.05: audio, spans = assemble(spec["pages"][pid], page)  # match takes to the mp3
        if spans is None: miss.append(pid + " (segment not in cache: text changed since the render?)"); continue
        if abs(len(page) - len(audio)) > SR * 0.05: miss.append(f"{pid} (cache {len(audio) / SR:.2f}s vs mp3 {len(page) / SR:.2f}s)"); continue
        timings[pid] = with_fx(pid, {"d": round(len(audio) / SR, 2), "w": ctc_words(page, spans)})
        print("retimed", pid, len(timings[pid]["w"]), "words", file=sys.stderr, flush=True)
    if os.path.exists(f"{outdir}/timings.json"):
        old = json.load(open(f"{outdir}/timings.json")); old.update(timings); timings = old
    json.dump(timings, open(f"{outdir}/timings.json", "w"), separators=(",", ":"))
    if miss: print("skipped (kept old timings):", "; ".join(miss), file=sys.stderr)
    print("done", key, "retimed", len(spec["pages"]) - len(miss), "of", len(spec["pages"]), "pages")
    sys.exit(0)

# GEMINI_REROLL_SKIP=narrator,ruth: never re-roll these speakers (a targeted re-voice leaves their audio exactly as it was)
REROLL_SKIP = {x for x in os.environ.get("GEMINI_REROLL_SKIP", "").split(",") if x}
tmp = tempfile.mkdtemp(prefix="gemtts-")
pids = list(spec["pages"])
clips, timings, report = {}, {}, {}
todo = pids
# ---- checks, up to ROUNDS rounds (the first take plus two re-rolls). Each round, every page still in play is checked three ways:
# 1. whisper: a segment whose words don't come back is re-heard alone, then re-rolled if it still fails (as before)
# 2. coverage gate: the page fails when more than COV_MAX_MISS of its text, or any sentence, is missing from what
#    whisper hears (suspect segments are always re-heard alone first: whisper on a long page skips stretches that are there).
#    Missing text is re-rolled for every speaker, the narrator included; GEMINI_REROLL_SKIP does not spare it.
# 3. voice gate (tools/voice_gate.py, VOICE_GATE=0 to turn off): a line whose voice is far from its character's book centroid, or
#    whose pitch reads opposite to the cast "gender", has its run re-rolled (not for GEMINI_REROLL_SKIP speakers: those are
#    reported only).
# 4. pace gate (tools/pace_gate.py, GEMINI_PACE=0 to turn off): a line read much quicker or slower than its scene and its
#    character (Sam's rushed "All day." after Wendell's slow lines, PMP v2 ch3) is re-rolled with a pace hint added to its style
#    ("Unhurried, matching the room." / "Keep it moving, at the pace of the room."), appended to its own tone if it has one. The
#    hinted line becomes its own request (out of its run, like a toned line), so the take it had stays in the cache and lines
#    that pass keep exactly the request they always had. A tone cue that asks for the pace (quick, slow) suppresses that flag.
#    GEMINI_REROLL_SKIP speakers are reported only. Flags land in pages[pid]["pace_flags"] and gate["pace_flags_*"]. A hinted
#    take cached before the line's current base take is never reused (fresh_hint above); those land in gate["pace_old_hint"].
# Every request that was re-rolled keeps its best take (passes whisper, then coverage, then pace, then voice similarity:
# pace_gate.take_rank), not just its last; a hinted line goes back to its unhinted request when that take ranks higher.
# Whatever still fails after the last round is listed in the report: pages[pid]["coverage_fail"], ["voice_flags"], and "gate".
import voice_gate as VG
ROUNDS = 1 if os.environ.get("GEMINI_REROLL") == "0" else int(os.environ.get("GEMINI_ROUNDS", "3"))
GATE = os.environ.get("VOICE_GATE", "1") != "0"
PACE = os.environ.get("GEMINI_PACE", "1") != "0"
PACE_LINES = {}  # pid -> (the built audio array, lines), so a page that wasn't rebuilt isn't re-measured (held, not id(): ids get reused)
def pace_lines(built_pages):
    out = {}
    for pid, (audio, spans) in built_pages.items():
        c = PACE_LINES.get(pid)
        if c is None or c[0] is not audio:
            lines, _ = PG.lines_from_words(spec["pages"][pid], timings[pid]["w"], pid)
            if lines: PG.refine_with_array(lines, audio, SR)
            PACE_LINES[pid] = c = (audio, lines or [])
        out[pid] = c[1]
    return out
def pace_hint(rk, src, hint):
    """put the hint on every segment that sends request rk with text src (the same line on variant pages) -> its new request key"""
    hit = [(pid, i) for pid, segs in spec["pages"].items() for i, seg in enumerate(segs)
           if "t" in seg and not seg.get("pace_hint") and gem_text(seg) == src and seg_key(pid, i, seg) == rk]
    new = None
    for pid, i in hit:
        PACE_ORIG[(pid, i)] = (rk, RUN_OF.pop((pid, i), None)); spec["pages"][pid][i]["pace_hint"] = hint
        new = seg_key(pid, i, spec["pages"][pid][i])
    return new
def pace_report(flags):
    for pid in report: report[pid]["pace_flags"] = []
    for f in flags:
        if f["pid"] in report:
            report[f["pid"]]["pace_flags"].append({"i": f["i"], "v": f["v"], "flag": f["flag"], "why": f["why"], "src": f["src"][:80],
                                                   "hinted": bool(spec["pages"][f["pid"]][f["i"]].get("pace_hint"))})
# ---- a re-roll must stick (2026-11-11, The Appeal Study ch6 s9_v1). The line's take was bumped for a fresh read, the pace round
# then hinted it and found a hinted take already cached from 11/10, ranked it higher and kept it, so the old take came back. Now a
# cached hinted take is only reused when it was made for the base take the line has now. pace_base.json records, per hinted
# request (by base_hash), the base take it goes with and its own take; the record is written for every hint still in use at the
# end of a render. A hinted take with no record (made before 2026-11-11) is old only when its base take is new to this render:
# no cached audio when the render started (a bump asked for before it, also through a GEMINI_PREFETCH run, see new_takes.json),
# or re-rolled in its rounds. Judging those by file time instead would have re-made 254 hinted takes across the books on their
# next pace flag, approved ones among them (pilot Story ch8 "And if you are?"). An old hinted take is not used: the hinted
# request is bumped past every cached take, so the pace round makes a fresh one, and the best take of the two fresh ones is kept
# as before. No base request changes.
PB_P = os.path.join(G.CACHE, "pace_base.json")
def _pb_load():
    try: return json.load(open(PB_P))
    except Exception: return {}
def _pb_save(upd):
    with G._lock, G.file_lock(PB_P):
        d = _pb_load(); d.update(upd); tmpf = f"{PB_P}.{os.getpid()}.tmp"; json.dump(d, open(tmpf, "w")); os.replace(tmpf, PB_P)
def hint_is_old(rk, hk, rec=None):
    """True when the cached take of hinted request hk was made before the current take of its base request rk"""
    if not G.has_clip(_take_path(hk)): return False
    r = (rec if rec is not None else _pb_load()).get(G.base_hash(hk[2], hk[0], hk[1]))
    if r and r.get("hinted") == G.current_take(hk[2], hk[0], hk[1]): return r.get("base") != G.current_take(rk[2], rk[0], rk[1])
    return rk in NEW_HERE
OLD_HINTS = []  # hinted requests whose cached take was passed over for a fresh one (in the report, gate["pace_old_hint"])
def fresh_hint(rk, hk):
    if not hint_is_old(rk, hk): return
    v, st, t = hk; was = G.current_take(t, v, st)
    while G.has_clip(_take_path(hk)): G.bump_take(t, v, st)
    OLD_HINTS.append({"style": st, "text": t[:80], "take_was": was, "take_now": G.current_take(t, v, st), "base_take": G.current_take(rk[2], rk[0], rk[1])})
    print(f"pace: hinted take {was} of \"{t[:60]}\" predates its base take, making a fresh one", file=sys.stderr, flush=True)
def record_hints():
    rec = {}
    for (pid, i), (rk0, _) in PACE_ORIG.items():
        seg = spec["pages"][pid][i]
        if not seg.get("pace_hint"): continue
        v, st, t = seg_key(pid, i, seg)
        rec[G.base_hash(t, v, st)] = {"base": G.current_take(rk0[2], rk0[0], rk0[1]), "hinted": G.current_take(t, v, st)}
    if rec: _pb_save(rec)
COV_MAX_MISS = float(os.environ.get("COVERAGE_MAX_MISS", "0.03"))
BOOK = VG.Book(G.CACHE, course, spec.get("audio", "audio")) if GATE else None
def gender_of(who): return (CMAP.get(who) or DMAP.get(who) or DMAP["woman"]).get("gender")
def cnorm(t):
    """text as a string of letters and spelled-out numbers, no spaces: coverage is compared on characters, so whisper's spelling
    ("AR2207" for "AR 2207", "hook for" for "Oh-kuh-for", "B's" for "Bee's") does not count as a missing word"""
    out = []
    for w in t.split():
        for x in ntoks(w):
            for run in re.findall(r"[a-z']+|\d+", x): out += n2w(int(run)) if run.isdigit() and len(run) < 7 else [run]
    return "".join(out).replace("'", "")
def char_cov(src, heard):
    # codes in the source that mix letters and digits (METAR/TAF groups, part numbers) are not required: whisper writes them back
    # another way ("33008KT" as "330 at 08") even when they were read right
    S = cnorm(" ".join(w for w in src.split() if not (re.search(r"\d", w) and re.search(r"[A-Za-z]", re.sub(r"'s$", "", w))))); H = cnorm(heard)
    if not S: return 1.0
    return sum(m.size for m in difflib.SequenceMatcher(None, S, H, autojunk=False).get_matching_blocks()) / len(S)
def sentences(t): return [x for x in re.split(r"(?<=[.!?])\s+", t) if len(cnorm(x)) >= 12]
def sentence_missing(src, heard):
    """sentences of src of which fewer than half the characters were heard"""
    return [x for x in sentences(src) if char_cov(x, heard) < 0.5]
EMB, HIST = {}, {}  # line key -> (embedding, f0); request key -> {take: score tuple}
def take_of(sp): return G.current_take(sp["req"], sp["voice"], sp["style"])
pace_first = None
def check_page(pid, rnd, audio, spans, heard):
    groups, checks = align(audio, spans, heard)
    for k, c in enumerate(checks): c["miss"] = sentence_missing(c["src"], c["heard"])
    sus = [k for k, c in enumerate(checks) if c["bad"] or c["miss"] or (c["cov"] < 0.97 and len(c["src"].split()) >= 4)]
    if sus:
        iso = {}
        for k in sus:
            sp = spans[k]; f = f"{tmp}/{pid}.r{rnd}.seg{k}.wav"; to16(audio[int(sp["s"] * SR):int(sp["e"] * SR)], f); iso[k] = f
        hi = whisper(list(iso.values()))
        for k, f in iso.items():
            sp = spans[k]; sh = [(w, a + sp["s"], b + sp["s"]) for (w, a, b) in hi[f]]
            g2, c2 = align(audio, [sp], sh); c2[0]["alone"] = True; c2[0]["miss"] = sentence_missing(c2[0]["src"], c2[0]["heard"])
            if not c2[0]["bad"] or c2[0]["cov"] > checks[k]["cov"]: groups[k], checks[k] = g2[0], c2[0]
    L = [len(cnorm(c["src"])) for c in checks]; tot = sum(L) or 1
    heard_tok = sum(char_cov(c["src"], c["heard"]) * n for c, n in zip(checks, L))
    for c in checks: c["ccov"] = round(char_cov(c["src"], c["heard"]), 2)
    miss = round(1 - heard_tok / tot, 3)
    cov_fail = [c for c in checks if c["miss"] or (c["ccov"] < 0.85 and len(c["src"].split()) >= 4)] if (miss > COV_MAX_MISS or any(c["miss"] for c in checks)) else []
    return groups, checks, miss, cov_fail
def voice_lines(built_pages):
    """every judged line of the chapter (>= VG.MIN_S long), embedded once per take"""
    lines = []
    for pid, (audio, spans) in built_pages.items():
        for sp in spans:
            if sp["e"] - sp["s"] < VG.MIN_S: continue
            k = emb_key(sp)
            if k not in EMB:
                a = audio[int(sp["s"] * SR):int(sp["e"] * SR)]; EMB[k] = (VG.embed(a, SR), VG.f0(a, SR))
            lines.append({"who": CAST.gate_who(VOICES, course, sp["v"], spec.get("num")), "gender": gender_of(sp["v"]), "emb": EMB[k][0], "f0": EMB[k][1], "pid": pid, "i": sp["i"], "src": sp["src"],
                          "req": (sp["voice"], sp["style"], sp["req"]), "take": take_of(sp), "tone": cue_of(sp), **({"room": NM.ROOM, "mood": sp["mood"]} if sp.get("mood") else {})})
    return lines
built_all = {}; gate_first = None; gate_summary = {}
for pid, st in REUSED.items():  # a reused page: its record stands in for the render
    built_all[pid] = (None, st["spans"]); report[pid] = dict(st["report"], reused=True); timings[pid] = OLD_T[pid]
    PACE_LINES[pid] = (None, st.get("pace") or [])
for st in STATE.values():  # voice embeddings by take (the key voice_lines() already caches them under), from every page's record
    for k, e, dt, f in st.get("emb", []): EMB.setdefault(tuple(k), (np.frombuffer(base64.b64decode(e), np.dtype(dt)).copy(), f))
    CTC_MEMO.update(st.get("ctc", {}))
def load_jobs(pages):
    """a reused page pulled into the render (a request it shares was re-rolled): load the requests it hasn't loaded"""
    for pid in pages: REUSED.pop(pid, None)
    need = list(dict.fromkeys(seg_key(pid, i, seg) for pid in pages for i, seg in enumerate(spec["pages"][pid]) if "t" in seg))
    need = [k for k in need if jobs.get(k) is None]
    if need:
        with ph("synth"): run_jobs(need)
todo = [pid for pid in pids if pid not in REUSED]
for rnd in range(ROUNDS):
    load_jobs(todo)
    with ph("assemble"): built = {pid: assemble(spec["pages"][pid]) for pid in todo}; built_all.update(built)
    paths = {}
    with ph("whisper"):
        for pid in todo: paths[pid] = f"{tmp}/{pid}.r{rnd}.wav"; to16(built[pid][0], paths[pid])
        heard = whisper(list(paths.values()))
    bump, why = set(), {}
    for pid in todo:
        audio, spans = built[pid]
        with ph("check"): groups, checks, miss, cov_fail = check_page(pid, rnd, audio, spans, heard[paths[pid]])
        with ph("ctc"): words = ctc_words(audio, spans) if ALIGN == "ctc" else sorted((w for g in groups for w in g), key=lambda x: x[1])
        clips[pid] = audio; timings[pid] = {"d": round(len(audio) / SR, 2), "w": words}
        report[pid] = {"round": rnd, "bad": [c for c in checks if c["bad"]], "low": [c for c in checks if not c["bad"] and c["cov"] < 0.85 and len(c["src"].split()) >= 4],
                       "missing_words": miss, "coverage_fail": [{"i": c["i"], "v": c["v"], "cov": c["ccov"], "missing": c["miss"], "src": c["src"], "heard": c["heard"]} for c in cov_fail]}
        for c in checks:
            sp = next(s for s in spans if s["i"] == c["i"]); rk = (sp["voice"], sp["style"], sp["req"])
            h = HIST.setdefault(rk, {}).setdefault(take_of(sp), PG.new_hist())
            h[0] &= not c["bad"]; h[1] &= c not in cov_fail; h[3] = min(h[3], c["cov"])
            if not may_reroll(pid, rk): continue  # an unchanged request (incremental): reported only
            if c in cov_fail or (c["bad"] and c["v"] not in REROLL_SKIP): bump.add(rk); why.setdefault(rk, set()).add("coverage" if c in cov_fail else "whisper")
    if GATE:
        with ph("voice_gate"): VL = voice_lines(built_all); flagged, gate_summary = VG.judge(VL, BOOK, key)
        for pid in report: report[pid]["voice_flags"] = []
        for L in flagged:
            report[L["pid"]]["voice_flags"].append({"i": L["i"], "v": L["who"], "why": L["why"], "sim": round(L["sim"], 3) if L["sim"] is not None else None,
                                                    "f0": round(L["f0"]) if L["f0"] else None, "src": L["src"][:80]})
            if L["who"] not in REROLL_SKIP and may_reroll(L["pid"], L["req"]) and not (L.get("mood") and rnd >= NM.VOICE_RETAKES): bump.add(L["req"]); why.setdefault(L["req"], set()).add("voice")
        for L in VL:
            h = HIST.setdefault(L["req"], {}).setdefault(L["take"], PG.new_hist())
            if L.get("sim") is not None: h[2] = min(h[2], L["sim"])
        if gate_first is None: gate_first = sum(len(r.get("voice_flags", [])) for r in report.values())
    fresh = set()  # new requests: a line's first take with a pace hint
    if PACE:
        with ph("pace_gate"): flags, scores = PG.check_pages(pace_lines(built_all), {pid: sp for pid, (_, sp) in built_all.items()}, REROLL_SKIP)
        pace_report(flags)
        if pace_first is None: pace_first = len(flags)
        for pid, i, ok, d in scores:
            sp = next(s for s in built_all[pid][1] if s["i"] == i)
            h = HIST.setdefault((sp["voice"], sp["style"], sp["req"]), {}).setdefault(take_of(sp), PG.new_hist())
            h[4] &= ok; h[5] = max(h[5], d)
        if rnd < ROUNDS - 1:
            for f in flags:
                if f["report_only"] or not may_reroll(f["pid"], f["req"]): continue
                seg = spec["pages"][f["pid"]][f["i"]]
                if seg.get("pace_hint"): bump.add(f["req"]); why.setdefault(f["req"], set()).add("pace"); continue  # hinted already: re-roll it
                new = pace_hint(f["req"], f["src"], f["hint"])
                if new: fresh_hint(f["req"], new); fresh.add(new); jobs[new] = None; why.setdefault(new, set()).add("pace")
    if not (bump or fresh) or rnd == ROUNDS - 1: break
    print(f"round {rnd}: re-rolling {len(bump)} requests, {len(fresh)} with a pace hint ({', '.join(sorted({w for x in why.values() for w in x}))})", file=sys.stderr, flush=True)
    for (v, st, t) in bump: G.bump_take(t, v, st); jobs[(v, st, t)] = None
    with ph("synth"): run_jobs(list(bump | fresh))
    todo = sorted({pid for pid in pids for i, seg in enumerate(spec["pages"][pid]) if "t" in seg
                   and seg_key(pid, i, seg) in (bump | fresh)})
# keep each re-rolled request's best take: passes whisper, then coverage, then pace, then pace distance, then the best voice
# similarity, then coverage share (pace_gate.take_rank)
pin = {}
for rk, takes in HIST.items():
    if len(takes) < 2: continue
    best = max(takes, key=lambda t: PG.take_rank(takes[t]))
    if best != G.current_take(rk[2], rk[0], rk[1]): pin[rk] = best
# a pace hinted line goes back to its unhinted request when that request's best take ranks higher than the hinted one's
reverted = set()
for (pid, i), (rk0, run0) in list(PACE_ORIG.items()):
    seg = spec["pages"][pid][i]
    if not seg.get("pace_hint"): continue
    rk1 = seg_key(pid, i, seg); h0, h1 = HIST.get(rk0, {}), HIST.get(rk1, {})
    if h0 and h1 and max(map(PG.take_rank, h0.values())) > max(map(PG.take_rank, h1.values())):
        del seg["pace_hint"]
        if run0: RUN_OF[(pid, i)] = run0
        reverted.add(pid)
if reverted: print(f"pace: kept the unhinted take on {len(reverted)} pages", file=sys.stderr, flush=True)
if pin or reverted:
    if pin:
        with G._lock, G.file_lock(G._TAKES_P):
            tk = G._load_takes()
            for (v, st, t), k in pin.items(): tk[G.base_hash(t, v, st)] = k
            tmpf = f"{G._TAKES_P}.{os.getpid()}.tmp"; json.dump(tk, open(tmpf, "w")); os.replace(tmpf, G._TAKES_P)
    for (v, st, t), k in pin.items():
        p = G._cache_path(t, v, st, k); jobs[(v, st, t)] = clean(G.read_clip(p))
    redo = sorted({pid for pid in pids for i, seg in enumerate(spec["pages"][pid]) if "t" in seg and seg_key(pid, i, seg) in pin} | reverted)
    print(f"kept an earlier, better take for {len(pin)} requests on {len(redo)} pages", file=sys.stderr, flush=True)
    load_jobs(redo)
    with ph("pin"):
        for pid in redo:
            audio, spans = assemble(spec["pages"][pid]); built_all[pid] = (audio, spans)
            clips[pid] = audio; timings[pid] = {"d": round(len(audio) / SR, 2), "w": ctc_words(audio, spans)}
    if GATE:
        with ph("voice_gate"): VL = voice_lines(built_all); flagged, gate_summary = VG.judge(VL, BOOK, key)
        for pid in report: report[pid]["voice_flags"] = []
        for L in flagged:
            report[L["pid"]]["voice_flags"].append({"i": L["i"], "v": L["who"], "why": L["why"], "sim": round(L["sim"], 3) if L["sim"] is not None else None,
                                                    "f0": round(L["f0"]) if L["f0"] else None, "src": L["src"][:80]})
if PACE:
    with ph("pace_gate"): flags, _ = PG.check_pages(pace_lines(built_all), {pid: sp for pid, (_, sp) in built_all.items()}, REROLL_SKIP); pace_report(flags)
    record_hints()
    if os.path.exists(NT_P): _nt_update(drop=[k for k in jobs if k in NEW_HERE])
if GATE:
    with ph("voice_gate"): BOOK.save(key, VG.book_voice(voice_lines(built_all)))  # untoned takes, each once; an all-toned character's go under "<who>#toned"
gate = {"voice_flags_first": gate_first, "voice_flags_final": sum(len(r.get("voice_flags", [])) for r in report.values()),
        "pace_flags_first": pace_first, "pace_flags_final": sum(len(r.get("pace_flags", [])) for r in report.values()), "pace_old_hint": OLD_HINTS,
        "coverage_fail_pages": sorted(pid for pid, r in report.items() if r.get("coverage_fail")), "characters": gate_summary,
        "gender_fail": sorted(w for w, x in gate_summary.items() if x.get("gender_fail"))}
for pid in gate["coverage_fail_pages"]: print(f"COVERAGE FAIL {key} {pid}: " + "; ".join(f"{c['v']} missing {c['missing'] or c['cov']}" for c in report[pid]["coverage_fail"])[:400], file=sys.stderr, flush=True)
if gate["gender_fail"]: print(f"GENDER FAIL {key}: {gate['gender_fail']} (add \"A woman's voice.\" / \"A man's voice.\" to their style)", file=sys.stderr, flush=True)

with ph("encode"):
    for pid in pids:
        if pid in REUSED: continue  # a reused page keeps its mp3 as it is
        if pid in spec["plan"]: PCM[pid] = q16(clips[pid])
        enc(clips[pid], f"{outdir}/{pid}.mp3")
timings = {pid: (timings[pid] if pid in REUSED else with_fx(pid, timings[pid])) for pid in pids if pid in timings}  # page order, the order a full render writes
def state_save(pid):
    """the record that lets the next render reuse this page (see "incremental render" above)"""
    audio, spans = built_all[pid]; emb = []
    for sp in spans:
        k = emb_key(sp)
        if k in EMB: e = np.asarray(EMB[k][0]); emb.append([list(k), base64.b64encode(e.tobytes()).decode(), e.dtype.str, EMB[k][1]])
    pl = PACE_LINES.get(pid)
    st = {"v": RENDER_VERSION, "fp": page_fp(pid), "deps": sorted({(sp["voice"], sp["style"], sp["req"], take_of(sp)) for sp in spans}),
          "keys": [list(k) + [_take(k)] for _, k in BASE_KEYS[pid]], "mp3": _sha(open(f"{outdir}/{pid}.mp3", "rb").read()), "tim": tim_sha(timings[pid]),
          "report": report.get(pid, {}), "spans": spans, "emb": emb, "pace": pl[1] if pl and pl[0] is audio else [],
          "ctc": {mk: CTC_MEMO[mk] for mk in (ctc_slice(audio, sp)[4] for sp in spans) if mk in CTC_MEMO},
          "hints": [[i, spec["pages"][p][i]["pace_hint"], list(k0), _take(k0)] for (p, i), (k0, _) in PACE_ORIG.items() if p == pid and spec["pages"][p][i].get("pace_hint")]}
    if pid in spec["plan"]: flac_write(PCM[pid], os.path.join(STATE_DIR, pid + ".flac")); st["pcm"] = _sha(PCM[pid])
    f = os.path.join(STATE_DIR, pid + ".json"); json.dump(st, open(f + ".tmp", "w"), ensure_ascii=False); os.replace(f + ".tmp", f)
with ph("record"):
    os.makedirs(STATE_DIR, exist_ok=True)
    for pid in pids:
        if pid not in REUSED: state_save(pid)
if os.environ.get("MERGE") and os.path.exists(f"{outdir}/timings.json"):  # MERGE=1: re-render some pages, keep the rest
    old = json.load(open(f"{outdir}/timings.json")); old.update(timings); timings = old
json.dump(timings, open(f"{outdir}/timings.json", "w"), separators=(",", ":"))
os.makedirs(os.path.join(G.CACHE, "reports"), exist_ok=True)
rp = os.path.join(G.CACHE, "reports", f"{course}-{spec.get('audio', 'audio').replace('/', '_')}-{key}.json")
json.dump({"course": course, "key": key, "model": G.MODEL, "gate": gate, "pages": report, **({"audio_v3": dict(A3.params(course, spec.get("num")), voice_db=VOICE_DB, **({"talk": 1} if TALKS else {}))} if V3 else {})},
          open(rp, "w"), indent=1, ensure_ascii=False)
nbad = sum(len(r["bad"]) for r in report.values())
# whole-chapter episode: page clips in plan order; after each decision, a pause to pick. Joined as 16 bit samples (the same bytes
# the float join gave: the conversion is per sample), so a reused page goes in exactly as it was rendered
ep = []; fx_at = []; hold_at = []
for pid in spec["plan"]:
    at = sum(len(b) for b in ep) // 2
    fx_at += [(n, at + int(round(s * SR))) for n, s in timings.get(pid, {}).get("fx", [])]
    hold_at += [[round(at / SR + s, 3), d] for s, d in timings.get(pid, {}).get("hold", [])]
    ep.append(PCM[pid]); ep.append(b"\0\0" * int(SR * (4 if (pid.startswith("s") and pid != "story") else 1.2)))
whole = b"".join(ep)
if fx_at:  # story sound effects (tools/sfx.py) go into the Audiobook editions here, inside the pauses laid for them; the page mp3s stay
    # speech only (the reading page plays the effect itself, engine.js narFx), so the gates, which read the page mp3s, never hear one
    w = np.frombuffer(whole, "<i2").astype(np.int32)
    for n, i in fx_at:
        a = (A3.sfx_audio(n, SR) * 32767).astype(np.int32); j = min(len(w), i + len(a)); w[i:j] += a[:j - i]
    whole = np.clip(w, -32768, 32767).astype("<i2").tobytes()
    print("sound effects:", ", ".join(f"{n} at {i / SR:.2f} s" for n, i in fx_at), file=sys.stderr, flush=True)
dest = sys.argv[2] if len(sys.argv) > 2 else None
with ph("encode"):
    if dest: enc_pcm(whole, dest, title=f"The Halcyon Launch: {spec['title']}")
    if dest and V3: flac_write(whole, re.sub(r"\.mp3$", "", dest) + ".v3src.flac", [f"{A3.HOLDS_TAG}={json.dumps(hold_at)}"] if hold_at else ())  # lossless source for tools/master_v3.py (add_stings.sh); a chapter with a hold carries where it is
PHASE["total"] = time.time() - _T0
print(G.log_usage(f"{course} {key}") + f" phase_s={json.dumps({k: round(v, 1) for k, v in PHASE.items()}, separators=(',', ':'))} flagged_segments={nbad} voice_flags={gate['voice_flags_first']}->{gate['voice_flags_final']} coverage_fail_pages={len(gate['coverage_fail_pages'])} report={rp}", file=sys.stderr)
print("done", key, len(pids), "clips", f"({len(REUSED)} reused)" if REUSED else "", round(len(whole) / 2 / SR / 60, 1), "min")
