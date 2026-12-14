"""Synthesize the story sound effects (original sounds, no licensing): audio/sfx/<name>.mp3, shared by every book.
usage: python3 tools/sfx.py              writes every effect
       python3 tools/sfx.py phone-chime  writes only the named effects

A chapter places one with a paragraph that is exactly <!--sfx:NAME--> (tools/pages.mjs). It is never spoken or shown: the pause at
that point is lengthened to fit the effect plus a breath (tools/audio_v3.py sfx_gap), the Audiobook editions get the effect mixed
into that pause (tools/render_pages_gemini.py, the episode join), and the reading page plays it when the page narration reaches it
(engine.js narFx, from the "fx" list in the page's timings.json entry).

Every effect: 44.1 kHz mono, faded in and out with 20 ms of silence at each end (no clicks), leveled to SFX_LUFS of K-weighted loudness over its sounding frames
(audio_v3.speech_lufs, the same measure the speech is leveled with at -20), then held under SFX_PEAK_DBFS. So an effect sits a few
dB under the voice in both the page narration and the mastered Audiobook. Deterministic (fixed seeds): re-running writes the same
sound, and the same length, so a page's laid pause doesn't move.

The phone sounds are our own: Apple's tri-tone and ringtones are Apple's. phone-chime is a bright two note rising chime that reads
as a new text message; phone-buzz is a vibration motor on a table; phone-ring is a two ring pattern of an ordinary cell phone."""
import os, subprocess, sys
import numpy as np

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio_v3 as A3

ONLY = set(sys.argv[1:])
SR = 44100
SFX_LUFS = -25.0      # 5 dB under the speech level (audio_v3.TARGET_LUFS -20)
SFX_PEAK_DBFS = -4.0
KBPS = 128
EDGE_S = 0.02        # silence before the fade in and after the fade out
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "audio", "sfx")

def T(s): return np.arange(int(round(s * SR))) / SR
def noise(n, seed): return np.random.default_rng(seed).standard_normal(n)
def bandpass(x, lo, hi, tilt=0.0):
    f = np.fft.rfftfreq(len(x), 1 / SR); X = np.fft.rfft(x); m = ((f > lo) & (f < hi)).astype(float)
    if tilt: m[1:] *= (f[1:] / max(lo, 1)) ** (-tilt)
    return np.fft.irfft(X * m, len(x))
def lowpass(x, hi): return bandpass(x, 0, hi)
def place(out, x, at):
    i = int(round(at * SR)); j = min(len(out), i + len(x)); out[i:j] += x[:j - i]; return out
def fades(x, fin, fout):
    x = np.array(x, float); a, b = int(fin * SR), int(fout * SR)
    if a: x[:a] *= np.sin(np.linspace(0, np.pi / 2, a)) ** 2
    if b: x[-b:] *= np.cos(np.linspace(0, np.pi / 2, b)) ** 2
    return x

def write(name, x, fin=0.01, fout=0.08):
    if ONLY and name not in ONLY: return
    x = fades(x / (np.max(np.abs(x)) + 1e-12) * 0.5, fin, fout)
    L = A3.speech_lufs(x, SR); x = x * 10 ** ((SFX_LUFS - L) / 20) if L is not None else x
    pk = np.max(np.abs(x)); cap = 10 ** (SFX_PEAK_DBFS / 20)
    if pk > cap: x = x * cap / pk
    pad = np.zeros(int(EDGE_S * SR)); x = np.concatenate([pad, x, pad])  # true silence at both ends: the mp3 codec's own ramp can't click
    os.makedirs(OUT, exist_ok=True)
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", f"{KBPS}k",
                    "-map_metadata", "-1", "-id3v2_version", "0", os.path.join(OUT, f"{name}.mp3")], input=pcm, check=True)
    L2 = A3.speech_lufs(x, SR)
    print(f"{name}: {len(x) / SR:.2f} s, {L2:.1f} LUFS (sounding frames), peak {20 * np.log10(np.max(np.abs(x)) + 1e-12):.1f} dBFS")

# ---- phone-chime: a new text message. Two bright bell notes, a fifth apart rising (B5 then F#6), marimba-like partials, short ring
def bell(f0, dur, decay, seed=0):
    t = T(dur); x = np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.01 * t) * np.exp(-t * 18) + 0.2 * np.sin(2 * np.pi * f0 * 3.98 * t) * np.exp(-t * 30)
    att = np.minimum(1, t / 0.003)
    return x * att * np.exp(-t * decay)
x = np.zeros(int(0.9 * SR)); place(x, bell(987.8, 0.5, 9), 0.0); place(x, bell(1480.0, 0.75, 6.5), 0.13)
write("phone-chime", x, 0.002, 0.15)

# ---- phone-buzz: a phone's vibration motor on a hard surface: two pulses, a rough 160 Hz buzz with table rattle
def buzz(dur, seed):
    t = T(dur); f = 160 * (1 + 0.02 * np.sin(2 * np.pi * 7 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sign(np.sin(ph)) * 0.6 + 0.4 * np.sin(ph)                      # a square-ish motor wobble
    rattle = bandpass(noise(len(t), seed), 900, 4000) * (0.5 + 0.5 * np.sign(np.sin(ph)))  # the phone chattering on the table
    env = np.minimum(1, t / 0.02) * np.minimum(1, (dur - t) / 0.03)
    return lowpass(tone, 2500) * env + 0.25 * rattle / (np.max(np.abs(rattle)) + 1e-12) * env
x = np.zeros(int(1.05 * SR)); place(x, buzz(0.42, 1), 0.02); place(x, buzz(0.42, 2), 0.6)
write("phone-buzz", x, 0.005, 0.02)

# ---- phone-ring: an ordinary cell phone ringing twice: a quick four note pattern (two notes alternating) per ring
def ring_burst(seed):
    out = np.zeros(int(1.25 * SR))
    for k, f0 in enumerate([1318.5, 1046.5, 1318.5, 1046.5, 1318.5, 1046.5, 1318.5, 1567.98]):
        t = T(0.15); n = np.sin(2 * np.pi * f0 * t) + 0.3 * np.sin(2 * np.pi * 2 * f0 * t) + 0.12 * np.sin(2 * np.pi * 3 * f0 * t)
        place(out, n * np.minimum(1, t / 0.004) * np.exp(-t * 9), k * 0.14)
    return out
x = np.zeros(int(3.4 * SR)); place(x, ring_burst(1), 0.0); place(x, ring_burst(2), 1.85)
write("phone-ring", lowpass(x, 6000), 0.003, 0.2)

# ---- engine-start: a small four cylinder piston engine (a 172) heard from the cabin: starter whine and slow cranking with a
# compression pulse per cylinder, two coughs, it catches, runs up and settles to idle. 3.6 s
def engine_start():
    dur = 3.6; t = T(dur); n = len(t); rng = np.random.default_rng(11)
    # crank rpm and run rpm over time
    crank = np.where(t < 1.15, 160 + 40 * np.minimum(1, t / 0.25), 0.0)
    run = np.interp(t, [0, 1.15, 1.3, 1.75, 2.2, 2.8, dur], [0, 0, 700, 1550, 1250, 1000, 980])
    rpm = np.maximum(crank, run)
    fire = rpm / 60 * 2                                       # four cylinders, four stroke: two firings a turn
    ph = 2 * np.pi * np.cumsum(fire) / SR
    pulses = np.maximum(0, np.sin(ph)) ** 6                  # one pulse a firing (or a compression stroke while cranking)
    # coughs: a few firings that light while cranking
    lit = np.zeros(n)
    for c in (0.62, 0.95):
        i = int(c * SR); m = int(0.09 * SR); k = np.arange(m) / SR; lit[i:i + m] += np.exp(-k * 30)
    running = np.clip((t - 1.15) / 0.12, 0, 1)
    body = bandpass(noise(n, 12), 40, 1800, 0.6)
    body /= np.max(np.abs(body))
    # exhaust: firing harmonics with cycle to cycle roughness, louder once running
    wob = 1 + 0.05 * lowpass(noise(n, 13), 8) / 0.05
    harm = sum((0.85 ** h) * np.sin(h * ph * wob) for h in range(1, 10))
    harm /= np.max(np.abs(harm))
    exhaust = (0.55 * harm + 0.45 * body * (0.4 + pulses)) * (running * 0.9 + 0.12) + lit * body * 1.4
    # starter: a gear whine around 900 Hz while cranking, with chug per compression
    sw = np.sin(2 * np.pi * np.cumsum(820 + 120 * np.minimum(1, t / 0.3)) / SR) + 0.4 * bandpass(noise(n, 14), 1500, 4000)
    chug = (0.5 + 0.5 * np.cos(ph)) ** 2                    # the starter labors on each compression stroke: a deep rrr-rrr-rrr
    win = np.minimum(1, t / 0.05) * np.clip((1.25 - t) / 0.1, 0, 1)
    starter = sw * win * (0.25 + 0.75 * chug)
    crankthud = bandpass(noise(n, 15), 50, 600) * chug * win
    # prop: a soft buzz at blade pass (two blades) once running
    prop = np.sin(2 * np.pi * np.cumsum(rpm / 60 * 2) / SR) * running * 0.25
    x = 0.9 * exhaust + 0.2 * starter / (np.max(np.abs(starter)) + 1e-12) + 0.8 * crankthud / (np.max(np.abs(crankthud)) + 1e-12) + prop
    return lowpass(x, 5000)
write("engine-start", engine_start(), 0.03, 0.45)

# ---- radio-squelch: a push to talk: key click, a short burst of band limited static, unkey click with a squelch tail
def squelch():
    x = np.zeros(int(0.42 * SR))
    click = lambda seed: bandpass(noise(int(0.006 * SR), seed), 1500, 7000) * np.hanning(int(0.006 * SR))
    place(x, click(21) * 1.4, 0.0)
    hiss = bandpass(noise(int(0.3 * SR), 22), 400, 3400) * np.hanning(int(0.3 * SR)) ** 0.3
    place(x, 0.35 * hiss, 0.03)
    tail = bandpass(noise(int(0.09 * SR), 23), 600, 5000) * np.exp(-np.arange(int(0.09 * SR)) / SR * 35)
    place(x, click(24) * 1.2 + 0, 0.33); place(x, 0.9 * tail, 0.335)
    return x
write("radio-squelch", squelch(), 0.002, 0.02)

# ---- car-door: a light door (a car, or a small airplane's) pulled shut: a low thump, the latch snapping, a short rattle
def door():
    x = np.zeros(int(0.75 * SR)); t = T(0.5)
    thump = np.sin(2 * np.pi * 85 * t) * np.exp(-t * 16) + 0.6 * bandpass(noise(len(t), 31), 60, 400) * np.exp(-t * 22)
    latch = bandpass(noise(int(0.04 * SR), 32), 1800, 7000) * np.exp(-np.arange(int(0.04 * SR)) / SR * 120)
    panel = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((310, 30), (720, 45), (1430, 60)))
    place(x, thump, 0.01); place(x, 0.6 * latch, 0.012); place(x, 0.15 * panel, 0.012); place(x, 0.3 * latch, 0.05)
    return x
write("car-door", door(), 0.002, 0.15)

# ---- hangar-door: a big steel hangar door rolled open on its track: a low rumble, roller bumps, a squeal, it stops with a clank. 3.5 s
def hangar():
    dur = 3.5; t = T(dur); n = len(t)
    move = np.clip(t / 0.4, 0, 1) * np.clip((3.0 - t) / 0.25, 0, 1)
    rumble = bandpass(noise(n, 41), 30, 400, 0.8); rumble /= np.max(np.abs(rumble))
    bumps = np.zeros(n); rng = np.random.default_rng(42)
    for s in np.arange(0.2, 2.9, 0.23) + rng.uniform(-0.03, 0.03, 12):
        m = int(0.08 * SR); k = np.arange(m) / SR; place(bumps, np.sin(2 * np.pi * rng.uniform(70, 110) * k) * np.exp(-k * 40), s)
    squeal = np.sin(2 * np.pi * np.cumsum(1900 + 80 * np.sin(2 * np.pi * 0.7 * t)) / SR) * np.clip(np.sin(np.pi * (t - 0.9) / 1.2), 0, 1) * (t > 0.9) * (t < 2.1)
    clank = np.zeros(n); m = int(0.5 * SR); k = np.arange(m) / SR
    place(clank, (np.sin(2 * np.pi * 180 * k) + 0.6 * np.sin(2 * np.pi * 455 * k) + 0.4 * np.sin(2 * np.pi * 1210 * k)) * np.exp(-k * 9)
          + 0.5 * bandpass(noise(m, 43), 80, 2000) * np.exp(-k * 25), 3.0)
    return 0.8 * rumble * move + 0.5 * bumps * move + 0.06 * squeal + 0.55 * clank
write("hangar-door", hangar(), 0.05, 0.3)

# ---- fuel-drain: a fuel tester pushed up into a sump drain: the valve's click, fuel running into the cup, the valve snapping shut
def drain():
    x = np.zeros(int(1.2 * SR))
    click = lambda seed, d: bandpass(noise(int(d * SR), seed), 2000, 9000) * np.exp(-np.arange(int(d * SR)) / SR * 160)
    place(x, 1.0 * click(51, 0.03), 0.0)
    m = int(0.8 * SR); k = np.arange(m) / SR
    flow = bandpass(noise(m, 52), 700, 5000, 0.4)
    gl = np.zeros(m); rng = np.random.default_rng(53)  # bubbles: short rising blips into the cup
    for s in rng.uniform(0, 0.75, 26):
        b = int(0.025 * SR); kk = np.arange(b) / SR; f0 = rng.uniform(900, 1700)
        place(gl, np.sin(2 * np.pi * np.cumsum(f0 + 6000 * kk) / SR) * np.exp(-kk * 120), s)
    env = np.minimum(1, k / 0.04) * np.clip((0.8 - k) / 0.08, 0, 1)
    place(x, (0.18 * flow / np.max(np.abs(flow)) + 0.22 * gl / np.max(np.abs(gl))) * env, 0.02)
    place(x, 0.8 * click(54, 0.025), 0.84)
    return x
write("fuel-drain", drain(), 0.002, 0.12)

# ---- stall-horn: a light airplane's stall warning, the reed in the wing root that air sucks through near the stall: one short,
# sour, reedy chirp (a kazoo, more or less). A buzzy pulse wave around 600 Hz that slides up a little as it speaks, through two
# nasal formants, with a ragged edge. 0.5 s
def stall_horn():
    dur = 0.42; t = T(dur); n = len(t)
    f = 560 + 90 * np.minimum(1, t / 0.08) + 6 * lowpass(noise(n, 61), 30) / 0.05 * 0.05
    ph = 2 * np.pi * np.cumsum(f) / SR
    reed = np.sign(np.sin(ph)) * (0.5 + 0.5 * np.abs(np.sin(ph))) ** 3          # a narrow buzzy pulse, like a reed slapping shut
    voice = bandpass(reed, 900, 1500) + 0.7 * bandpass(reed, 2200, 3200) + 0.25 * lowpass(reed, 800)
    air = bandpass(noise(n, 62), 1200, 6000) * 0.08                              # the air rushing through the reed
    env = np.minimum(1, t / 0.03) * np.clip((dur - t) / 0.08, 0, 1) * (1 + 0.15 * np.sin(2 * np.pi * 23 * t))
    x = np.zeros(int(0.5 * SR)); place(x, (voice / (np.max(np.abs(voice)) + 1e-12) + air) * env, 0.0)
    return x
write("stall-horn", stall_horn(), 0.01, 0.06)

# ---- engine-idle: the throttle pulled to idle in flight, heard from the cabin: the engine at cruise, then the rpm and the noise
# falling away in about a second to a loose, lumpy idle, the prop windmilling. 2.4 s
def engine_idle():
    dur = 2.4; t = T(dur); n = len(t)
    rpm = np.interp(t, [0, 0.35, 0.65, 1.3, dur], [2350, 2350, 1500, 1000, 950])
    load = np.interp(t, [0, 0.35, 0.6, 1.2, dur], [1.0, 1.0, 0.55, 0.38, 0.35])   # how loud the exhaust is: falls with the power
    fire = rpm / 60 * 2
    ph = 2 * np.pi * np.cumsum(fire) / SR
    wob = 1 + 0.04 * lowpass(noise(n, 71), 6) / 0.05
    harm = sum((0.82 ** h) * np.sin(h * ph * wob) for h in range(1, 10)); harm /= np.max(np.abs(harm))
    pulses = np.maximum(0, np.sin(ph)) ** 6
    body = bandpass(noise(n, 72), 40, 1800, 0.6); body /= np.max(np.abs(body))
    rough = 1 + 0.25 * np.clip((1.0 - load) / 0.6, 0, 1) * lowpass(noise(n, 73), 4) / 0.05   # idle runs a little lumpy
    exhaust = (0.55 * harm + 0.45 * body * (0.4 + pulses)) * load * rough
    prop = np.sin(2 * np.pi * np.cumsum(rpm / 60 * 2) / SR) * 0.2 * load
    wind = bandpass(noise(n, 74), 300, 2500) * 0.12                              # slipstream, steady under it all
    return lowpass(0.9 * exhaust + prop + wind, 5000)
write("engine-idle", engine_idle(), 0.2, 0.5)

# ---- Hearth (ASEP, 12/13) ----
# caution-tone: a spacecraft caution and warning alarm: a clean two tone (high, low, high, low), a little cabin reverb, a clean stop
def caution_tone():
    dur = 2.5; t = T(dur); out = np.zeros(len(t))
    for j, f0 in enumerate((1250, 940, 1250, 940)):
        seg = T(0.5); env = np.clip(seg / 0.01, 0, 1) * np.clip((0.5 - seg) / 0.02, 0, 1)
        tone = np.sign(np.sin(2 * np.pi * f0 * seg)) * 0.35 + np.sin(2 * np.pi * f0 * seg)   # a little square edge, like a panel speaker
        place(out, lowpass(tone, 5000) * env, 0.05 + j * 0.55)
    tail = np.zeros(len(t)); m = int(0.25 * SR); k = np.arange(m) / SR; ir = noise(m, 81) * np.exp(-k * 22)   # small room
    rev = np.convolve(out, ir)[:len(t)] * 0.015
    return out + rev
write("caution-tone", caution_tone(), 0.005, 0.15)

# crane-hoist: an overhead bridge crane hoist: the motor whine rises, a gearbox clunk and a short chain rattle, the motor winds down
def crane_hoist():
    dur = 2.2; t = T(dur); n = len(t)
    spd = np.interp(t, [0, 0.9, 1.5, dur], [0.0, 1.0, 1.0, 0.0])
    f = 60 + 240 * spd
    whine = sum((0.7 ** h) * np.sin(2 * np.pi * np.cumsum(f * h) / SR) for h in range(1, 7)) * (0.25 + 0.75 * spd)
    hum = bandpass(noise(n, 82), 60, 900, 0.8); hum /= np.max(np.abs(hum))
    clunk = np.zeros(n); m = int(0.35 * SR); k = np.arange(m) / SR
    place(clunk, (np.sin(2 * np.pi * 95 * k) + 0.5 * np.sin(2 * np.pi * 310 * k)) * np.exp(-k * 18) + 0.4 * bandpass(noise(m, 83), 100, 2500) * np.exp(-k * 30), 0.95)
    chain = np.zeros(n); rng = np.random.default_rng(84)
    for s in np.arange(1.0, 1.6, 0.045) + rng.uniform(-0.01, 0.01, 14):
        q = int(0.03 * SR); kk = np.arange(q) / SR
        place(chain, np.sin(2 * np.pi * rng.uniform(2500, 4200) * kk) * np.exp(-kk * 120), s)
    return 0.5 * whine / np.max(np.abs(whine)) + 0.25 * hum * (0.3 + spd) + 0.6 * clunk + 0.12 * chain
write("crane-hoist", crane_hoist(), 0.08, 0.35)

# rocket-launch: liftoff heard through a living room TV: a low crackling roar that builds, thin and boxed in, fading as it climbs
def rocket_launch():
    dur = 3.0; t = T(dur); n = len(t)
    env = np.interp(t, [0, 0.8, 1.8, dur], [0.0, 1.0, 0.85, 0.0]) ** 1.2
    roar = bandpass(noise(n, 85), 120, 3500, 0.5); roar /= np.max(np.abs(roar))
    crackle = noise(n, 86) * (np.random.default_rng(87).random(n) < 0.004) * 6
    tv = bandpass(roar * (1 + 0.3 * lowpass(noise(n, 88), 12) / 0.05) + 0.3 * crackle, 180, 4500)   # a TV speaker: no deep bass
    return tv * env
write("rocket-launch", rocket_launch(), 0.3, 0.6)

# docking-capture: two spacecraft meeting: a soft hull bump, then a run of heavy latch clunks felt through the structure
def docking_capture():
    dur = 4.0; t = T(dur); n = len(t); out = np.zeros(n)
    m = int(0.6 * SR); k = np.arange(m) / SR
    place(out, (np.sin(2 * np.pi * 48 * k) + 0.6 * np.sin(2 * np.pi * 96 * k)) * np.exp(-k * 7) + 0.3 * bandpass(noise(m, 91), 40, 600) * np.exp(-k * 12), 0.05)
    rng = np.random.default_rng(92)
    for j, s in enumerate(np.linspace(0.9, 3.4, 11) + rng.uniform(-0.04, 0.04, 11)):
        q = int(0.22 * SR); kk = np.arange(q) / SR; f0 = rng.uniform(120, 170)
        clunk = (np.sin(2 * np.pi * f0 * kk) + 0.5 * np.sin(2 * np.pi * f0 * 2.7 * kk) + 0.25 * np.sin(2 * np.pi * rng.uniform(900, 1400) * kk)) * np.exp(-kk * 22)
        clunk += 0.35 * bandpass(noise(q, 93 + j), 200, 3000) * np.exp(-kk * 60)
        place(out, clunk * rng.uniform(0.6, 1.0), s)
    return lowpass(out, 4000)   # heard through the hull: no bright air sound
write("docking-capture", docking_capture(), 0.005, 0.3)

# depress-tone: the station's depressurization alarm: lower and slower than caution-tone, a two note low warble that repeats
def depress_tone():
    dur = 3.4; t = T(dur); out = np.zeros(len(t))
    for j in range(4):
        seg = T(0.8); f = np.where(seg < 0.4, 620, 470); env = np.clip(seg / 0.02, 0, 1) * np.clip((0.8 - seg) / 0.03, 0, 1)
        ph = 2 * np.pi * np.cumsum(f * (1 + 0.01 * np.sin(2 * np.pi * 7 * seg))) / SR
        place(out, lowpass(np.sin(ph) + 0.25 * np.sign(np.sin(ph)), 4500) * env, 0.04 + j * 0.84)
    m = int(0.3 * SR); k = np.arange(m) / SR; ir = noise(m, 94) * np.exp(-k * 18)
    return out + np.convolve(out, ir)[:len(t)] * 0.012
write("depress-tone", depress_tone(), 0.005, 0.2)

# hatch-close: a heavy station hatch closing: the door swings to with a soft thud, half a turn of the handle (a geared ratchet),
# then three latches clunking home through the metal
def hatch_close():
    dur = 3.0; t = T(dur); n = len(t); out = np.zeros(n)
    m = int(0.4 * SR); k = np.arange(m) / SR
    place(out, (np.sin(2 * np.pi * 70 * k) + 0.4 * np.sin(2 * np.pi * 190 * k)) * np.exp(-k * 14) + 0.25 * bandpass(noise(m, 101), 60, 900) * np.exp(-k * 20), 0.05)
    rng = np.random.default_rng(102)
    for s in np.arange(0.6, 1.5, 0.07):   # the handle's gear teeth
        q = int(0.02 * SR); kk = np.arange(q) / SR
        place(out, 0.35 * np.sin(2 * np.pi * rng.uniform(1800, 2600) * kk) * np.exp(-kk * 160), s)
    for j, s in enumerate((1.75, 2.1, 2.42)):
        q = int(0.3 * SR); kk = np.arange(q) / SR; f0 = rng.uniform(130, 175)
        place(out, (np.sin(2 * np.pi * f0 * kk) + 0.5 * np.sin(2 * np.pi * f0 * 2.6 * kk) + 0.2 * np.sin(2 * np.pi * rng.uniform(1000, 1500) * kk)) * np.exp(-kk * 18)
              + 0.3 * bandpass(noise(q, 103 + j), 200, 3000) * np.exp(-kk * 50), s)
    return lowpass(out, 4500)
write("hatch-close", hatch_close(), 0.005, 0.25)

# lid-slam: a small pressurized test lid released behind a shield: a sharp pneumatic crack, the steel lid slamming onto its stop,
# and the stand ringing for a moment (heard in the test cell, a hard concrete room)
def lid_slam():
    dur = 1.8; t = T(dur); n = len(t); out = np.zeros(n)
    m = int(0.12 * SR); k = np.arange(m) / SR
    place(out, bandpass(noise(m, 111), 300, 8000) * np.exp(-k * 45), 0.03)
    m = int(1.2 * SR); k = np.arange(m) / SR
    ring = (np.sin(2 * np.pi * 410 * k) + 0.6 * np.sin(2 * np.pi * 1130 * k) + 0.35 * np.sin(2 * np.pi * 2240 * k)) * np.exp(-k * 5)
    thump = (np.sin(2 * np.pi * 85 * k) + 0.5 * bandpass(noise(m, 112), 60, 1500)) * np.exp(-k * 18)
    place(out, 0.9 * thump + 0.35 * ring, 0.06)
    ir = noise(int(0.4 * SR), 113) * np.exp(-np.arange(int(0.4 * SR)) / SR * 9)
    return out + np.convolve(out, ir)[:n] * 0.02
write("lid-slam", lid_slam(), 0.002, 0.3)

# fan-spindown: the air rack's fans losing power: a steady fan whine and airflow that winds down over about three seconds to silence,
# a relay click at the start
def fan_spindown():
    dur = 3.4; t = T(dur); n = len(t)
    spd = np.clip(1 - t / 3.0, 0, 1) ** 1.6
    f = 40 + 260 * spd
    blade = sum((0.6 ** h) * np.sin(2 * np.pi * np.cumsum(f * h) / SR) for h in range(1, 6)) * spd
    air = bandpass(noise(n, 121), 200, 5000, 0.4); air = air / np.max(np.abs(air)) * spd ** 1.3
    click = np.zeros(n); q = int(0.015 * SR); place(click, bandpass(noise(q, 122), 1500, 6000) * np.hanning(q), 0.02)
    return 0.45 * blade / (np.max(np.abs(blade)) + 1e-9) + 0.6 * air + 0.5 * click
write("fan-spindown", fan_spindown(), 0.002, 0.4)

# fan-spinup: the air rack's fans coming back: a relay click, then the fan whine and airflow winding up over about three seconds
# to a steady run (the mirror of fan-spindown)
def fan_spinup():
    dur = 3.6; t = T(dur); n = len(t)
    spd = np.clip((t - 0.15) / 2.8, 0, 1) ** 0.7
    f = 40 + 260 * spd
    blade = sum((0.6 ** h) * np.sin(2 * np.pi * np.cumsum(f * h) / SR) for h in range(1, 6)) * spd
    air = bandpass(noise(n, 131), 200, 5000, 0.4); air = air / np.max(np.abs(air)) * spd ** 1.3
    click = np.zeros(n); q = int(0.015 * SR); place(click, bandpass(noise(q, 132), 1500, 6000) * np.hanning(q), 0.05)
    return 0.45 * blade / (np.max(np.abs(blade)) + 1e-9) + 0.6 * air + 0.5 * click
write("fan-spinup", fan_spinup(), 0.002, 0.5)

# oxygen-hiss: a medical oxygen bag and mask opened up: the valve's soft pop, then a steady breathy hiss that eases off
def oxygen_hiss():
    dur = 2.6; t = T(dur); n = len(t)
    env = np.clip(t / 0.12, 0, 1) * np.interp(t, [0, 0.4, 2.0, dur], [1.0, 1.0, 0.7, 0.0])
    hiss = bandpass(noise(n, 141), 1500, 10000, 0.3); hiss /= np.max(np.abs(hiss))
    pop = np.zeros(n); q = int(0.03 * SR); kk = np.arange(q) / SR; place(pop, np.sin(2 * np.pi * 220 * kk) * np.exp(-kk * 80), 0.0)
    return 0.55 * hiss * env + 0.4 * pop
write("oxygen-hiss", oxygen_hiss(), 0.005, 0.4)

# defib-prompt: an automated defibrillator analyzing: a rising charge whine that stops, then two short neutral prompt tones
# (no words: the chapter's text carries "No shock advised")
def defib_prompt():
    dur = 2.8; t = T(dur); n = len(t); out = np.zeros(n)
    m = int(1.2 * SR); k = np.arange(m) / SR
    place(out, 0.35 * np.sin(2 * np.pi * np.cumsum(900 + 1800 * k / 1.2) / SR) * np.clip(k / 0.05, 0, 1) * np.clip((1.2 - k) / 0.03, 0, 1), 0.05)
    for s in (1.75, 2.2):
        q = int(0.18 * SR); kk = np.arange(q) / SR
        place(out, 0.5 * np.sin(2 * np.pi * 880 * kk) * np.clip(kk / 0.01, 0, 1) * np.clip((0.18 - kk) / 0.02, 0, 1), s)
    return out
write("defib-prompt", defib_prompt(), 0.005, 0.2)

# ammonia-alarm: the house's toxic atmosphere alarm: two high notes alternating fast, harsher than caution-tone (square edged), repeating
def ammonia_alarm():
    dur = 3.0; t = T(dur); out = np.zeros(len(t))
    for j in range(12):
        seg = T(0.24); f0 = 1480 if j % 2 == 0 else 1180
        env = np.clip(seg / 0.005, 0, 1) * np.clip((0.24 - seg) / 0.01, 0, 1)
        tone = 0.6 * np.sign(np.sin(2 * np.pi * f0 * seg)) + 0.6 * np.sin(2 * np.pi * f0 * seg)
        place(out, lowpass(tone, 6000) * env, 0.02 + j * 0.245)
    m = int(0.3 * SR); k = np.arange(m) / SR; ir = noise(m, 151) * np.exp(-k * 18)
    return out + np.convolve(out, ir)[:len(t)] * 0.012
write("ammonia-alarm", ammonia_alarm(), 0.003, 0.1)

# separation: HEARTH let go: a soft mechanical release (latches drawing back, a hiss of the seal), then four dull thruster thumps through the hull
def separation():
    dur = 4.0; t = T(dur); n = len(t); out = np.zeros(n)
    rng = np.random.default_rng(161)
    for s in np.linspace(0.05, 0.6, 5):
        q = int(0.12 * SR); kk = np.arange(q) / SR
        place(out, (np.sin(2 * np.pi * rng.uniform(140, 190) * kk) + 0.4 * bandpass(noise(q, 162), 200, 2500)) * np.exp(-kk * 30) * 0.6, s)
    m = int(0.6 * SR); k = np.arange(m) / SR
    place(out, 0.25 * bandpass(noise(m, 163), 1500, 8000) * np.sin(np.pi * k / 0.6), 0.75)
    for j, s in enumerate((1.7, 2.25, 2.8, 3.35)):
        q = int(0.45 * SR); kk = np.arange(q) / SR
        place(out, (np.sin(2 * np.pi * 55 * kk) + 0.5 * bandpass(noise(q, 164 + j), 40, 400)) * np.exp(-kk * 9), s)
    return lowpass(out, 5000)
write("separation", separation(), 0.005, 0.4)
