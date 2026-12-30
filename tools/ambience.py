"""Synthesize seamless ambient loops (original sounds, no licensing). FFT-shaped noise is circular, so loops are seamless.
usage: python3 tools/ambience.py            writes every loop
       python3 tools/ambience.py mission    writes only the named loops (the rest are computed but not rewritten)"""
import numpy as np, subprocess, sys
ONLY=set(sys.argv[1:])
SR=22050; L=40; N=SR*L; rng=np.random.default_rng(7)
f=np.fft.rfftfreq(N,1/SR)
def shaped(curve,seed=0):
    r=np.random.default_rng(seed); spec=(r.normal(size=f.size)+1j*r.normal(size=f.size))*curve; x=np.fft.irfft(spec,n=N); return x/np.max(np.abs(x))
def band(lo,hi,tilt=0.0): c=((f>lo)&(f<hi)).astype(float); c[1:]*=f[1:]**(-tilt); return c
t=np.arange(N)/SR
def env_events(times,length,shape="exp"):
    e=np.zeros(N); n=int(length*SR); k=np.arange(n)/SR
    w=np.exp(-k/ (length/4)) if shape=="exp" else np.sin(np.pi*k/length)**2
    for s in times:
        i=int(s*SR)%N; idx=(i+np.arange(n))%N; e[idx]+=w
    return e
def chirp(start,dur,f0,f1,amp):
    out=np.zeros(N); n=int(dur*SR); k=np.arange(n)/SR; fr=np.linspace(f0,f1,n)+400*np.sin(2*np.pi*30*k)
    ph=2*np.pi*np.cumsum(fr)/SR; w=np.sin(np.pi*k/dur)**2; idx=(int(start*SR)+np.arange(n))%N; out[idx]+=amp*w*np.sin(ph); return out
def write(name,x,gain=0.5):
    if ONLY and name not in ONLY: return
    x=x/np.max(np.abs(x))*gain; pcm=(x*32767).astype("<i2").tobytes()
    # lame itself, not ffmpeg (2026-12-25): ffmpeg 9.1 writes the wrong start delay into a 22 kHz mp3, so 24 ms of the encoder's lead-in played every time a loop came round
    subprocess.run(["lame","--quiet","-r","-s",str(SR/1000),"--bitwidth","16","--signed","--little-endian","-m","m","--cbr","-b","64","-","audio/amb/"+name+".mp3"],input=pcm,check=True); print(name)
# murmur: band-limited noise modulated at syllable rate
def murmur(seed): m=shaped(band(250,2500,0.6),seed); mod=0.5+0.5*shaped(band(2,6),seed+1); return m*mod
roomtone=shaped(band(20,600,1.0),1)
# servers
write("servers", 0.7*shaped(band(20,300,1.2),2)+0.25*shaped(band(800,6000,0.3),3)+0.15*np.sin(2*np.pi*120*t)+0.07*np.sin(2*np.pi*240*t))
# office: room tone, murmur, keyboard clicks
clicks=shaped(band(2000,8000),4)*np.clip(env_events(rng.uniform(0,L,160),0.03),0,1)
write("office", 0.5*roomtone+0.35*murmur(5)+0.4*clicks,0.4)
# boardroom: quiet HVAC
write("boardroom", 0.8*roomtone+0.2*shaped(band(100,900,0.8),6),0.3)
# morning kitchen: room tone + birds
birds=sum(chirp(s,rng.uniform(.08,.2),rng.uniform(2800,4200),rng.uniform(3500,6000),rng.uniform(.3,1)) for s in rng.uniform(0,L,70))
write("morning", 0.35*roomtone+0.6*birds/np.max(np.abs(birds)),0.35)
# rain
drops=shaped(band(1500,9000),8)*np.clip(env_events(rng.uniform(0,L,900),0.015),0,1)
write("rain", 0.8*shaped(band(300,8000,0.4),7)+0.4*drops,0.45)
# night: wind + crickets
cr=np.zeros(N)
for s in rng.uniform(0,L,60):
    for k in range(3): cr+=chirp(s+k*0.06,0.04,4600,4700,0.6)
write("night", 0.6*shaped(band(30,400,1.2),9)+0.5*cr/np.max(np.abs(cr)),0.3)
# hospital: HVAC + monitor beep + murmur
beep=np.zeros(N); 
for s in np.arange(0,L,1.25): n=int(.09*SR); i=int(s*SR); beep[(i+np.arange(n))%N]+=np.sin(2*np.pi*988*np.arange(n)/SR)*np.hanning(n)
write("hospital", 0.6*roomtone+0.25*murmur(10)+0.18*beep,0.35)
# jet: wind + periodic flyover roar
fly=shaped(band(60,3000,0.7),11)*env_events([8,28],9,"sin")
write("jet", 0.3*shaped(band(30,500,1),12)+0.9*fly,0.5)
# coffee shop: murmur + cups
cups=np.zeros(N)
for s in rng.uniform(0,L,25): n=int(.25*SR); i=int(s*SR); k=np.arange(n)/SR; cups[(i+np.arange(n))%N]+=np.sin(2*np.pi*rng.uniform(2500,3500)*k)*np.exp(-k*25)
write("coffee", 0.4*roomtone+0.5*murmur(13)+0.25*cups,0.4)
# car: road rumble
write("car", 0.8*shaped(band(25,400,1.4),14)+0.25*shaped(band(500,3000,0.6),15),0.4)

# ===== The Halcyon Launch v2 (PMP, 2061) settings =====
# mission: control room HVAC, quiet loop chatter, sparse console tones
tones=np.zeros(N)
for s0 in rng.uniform(0,L,18):
    n=int(.12*SR); i=int(s0*SR); k=np.arange(n)/SR; tones[(i+np.arange(n))%N]+=np.sin(2*np.pi*rng.choice([660,880,1320])*k)*np.hanning(n)
write("mission", 0.7*roomtone+0.22*murmur(16)+0.12*tones,0.32)
# wind: plains wind, slow gusts, with a slow modulation that loops (whole cycles over L)
gust=0.55+0.45*np.sin(2*np.pi*t*3/L)*np.sin(2*np.pi*t*5/L)
write("wind", (0.8*shaped(band(40,900,1.1),17)+0.25*shaped(band(900,4000,0.5),18))*gust,0.42)
# launch: distant engine rumble and crackle, rising and falling twice a loop
roar=0.35+0.65*np.sin(np.pi*t*2/L)**2
crack=shaped(band(800,6000,0.4),20)*np.clip(env_events(rng.uniform(0,L,500),0.02),0,1)
write("launch", (0.9*shaped(band(15,250,1.3),19)+0.25*crack)*roar,0.5)
# surf: the Cape, rain on the water and waves breaking every few seconds
waves=shaped(band(80,3000,0.8),21)*(0.25+env_events(np.arange(0,L,8)+rng.uniform(0,1.5,5),6,"sin"))
drops2=shaped(band(1500,9000),23)*np.clip(env_events(rng.uniform(0,L,600),0.015),0,1)
write("surf", 0.8*waves+0.35*shaped(band(300,8000,0.4),22)+0.25*drops2,0.45)

# ===== Danny's Logbook (pilot) settings, 2026-12-08: a small airport on the Colorado Front Range in daylight =====
def engine(rpm,seed,cyl=4,rough=0.04):
    """a piston engine heard from outside: firing harmonics (4 cylinder: two fires per turn) with a little cycle to cycle wobble; the
    firing frequency is rounded so whole cycles fit the loop and it stays seamless"""
    ff=round(rpm/60*cyl/2*L)/L; wob=1+rough*shaped(band(0.5,6),seed)
    return sum((0.9**h)*np.sin(2*np.pi*ff*h*t*wob) for h in range(1,14))
# ramp: a 172 idling on the ramp at about 1,000 RPM, prop buzz, light wind
write("ramp", 0.55*engine(1000,30)+0.25*shaped(band(150,2500,0.6),31)+0.3*shaped(band(30,500,1.1),32),0.4)
# cockpit: cruise at 2,400 RPM through a headset: a low, steady drone and airflow, the highs rolled off
drone=engine(2400,33,rough=0.015); lo=np.fft.irfft(np.fft.rfft(drone)*(f<700),n=N)
write("cockpit", 0.7*lo/np.max(np.abs(lo))+0.35*shaped(band(60,1200,1.0),34),0.48)
# airfield: wind across the field, spring birds, a small plane passing in the pattern twice a loop
pass_=shaped(band(60,1800,0.8),35)*env_events([6,26],10,"sin")
birds2=sum(chirp(s,rng.uniform(.08,.18),rng.uniform(2600,3800),rng.uniform(3200,5200),rng.uniform(.2,.6)) for s in rng.uniform(0,L,25))
write("airfield", 0.55*shaped(band(40,900,1.1),36)*(0.7+0.3*np.sin(2*np.pi*t*2/L))+0.45*pass_+0.3*birds2/np.max(np.abs(birds2)),0.48)
# hangar: a big quiet metal room, a far door's wind, now and then a tool set down
clink=np.zeros(N)
for s in rng.uniform(0,L,7): n=int(.6*SR); i=int(s*SR); k=np.arange(n)/SR; clink[(i+np.arange(n))%N]+=(np.sin(2*np.pi*rng.uniform(1800,2600)*k)+0.5*np.sin(2*np.pi*rng.uniform(3800,4600)*k))*np.exp(-k*9)
write("hangar", 0.7*shaped(band(25,350,1.2),37)+0.2*shaped(band(300,2000,0.7),38)+0.18*clink,0.58)
# briefing: the club's briefing room for lessons: room tone and a wall clock
tick=np.zeros(N)
for s in np.arange(0,L,1.0): n=int(.012*SR); i=int(s*SR); tick[(i+np.arange(n))%N]+=shaped(band(2000,6000),39)[:n]*np.hanning(n)
write("briefing", 0.85*roomtone+0.12*tick,0.5)
# --- Hearth (ASEP, 12/13): the Centennial plant where the module is built ---
# highbay: a tall old factory hall: deep HVAC rumble, air handler hiss, far voices, now and then an overhead crane's warning beeps and a tool clink
crane=np.zeros(N)
for s in (9.0,29.0):
    for j in range(4):
        n=int(.22*SR); i=int((s+j*.5)*SR); k=np.arange(n)/SR; crane[(i+np.arange(n))%N]+=np.sin(2*np.pi*1450*k)*np.sin(np.pi*k/.22)**2
clink2=np.zeros(N)
for s in rng.uniform(0,L,6): n=int(.7*SR); i=int(s*SR); k=np.arange(n)/SR; clink2[(i+np.arange(n))%N]+=(np.sin(2*np.pi*rng.uniform(1500,2300)*k)+0.4*np.sin(2*np.pi*rng.uniform(3300,4200)*k))*np.exp(-k*6)
write("highbay", 0.75*shaped(band(20,300,1.3),40)+0.22*shaped(band(400,5000,0.5),41)+0.12*murmur(42)+0.05*crane+0.12*clink2,0.55)
# testcell: the pressure test cell: pump motor hum (60 Hz and harmonics), a chiller's steady fan, a faint gas hiss
hum=sum((0.6**h)*np.sin(2*np.pi*60*h*t) for h in range(1,7))
write("testcell", 0.35*hum+0.6*shaped(band(40,700,1.0),43)+0.18*shaped(band(3000,9000,0.2),44),0.42)
# cleanroom: laminar flow ceiling fans: a smooth, even airy hiss with little low end
write("cleanroom", 0.85*shaped(band(250,7000,0.35),45)+0.25*shaped(band(60,250,0.8),46),0.32)
# cabin: aboard the station (Hearth, Commissioning frame 12/13): steady ventilation fan roar, the air system's pump hum, a faint
# high whine of electronics, now and then a relay click; no voices. Kept low and even: the crew lives in this sound
clicks2=np.zeros(N)
for s in rng.uniform(0,L,5): n=int(.02*SR); i=int(s*SR); clicks2[(i+np.arange(n))%N]+=shaped(band(1500,5000),47)[:n]*np.hanning(n)
hum2=sum((0.55**h)*np.sin(2*np.pi*120*h*t) for h in range(1,5))
write("cabin", 0.8*shaped(band(80,2500,0.7),48)+0.15*hum2+0.05*np.sin(2*np.pi*7400*t)+0.25*clicks2,0.36)

# ===== Caution Three (rally, 2026-12-25): a desert race. The open desert is "wind", above. No loop here has a beep, a click train or a tone that could be taken
# for a warning, and the mined road in chapters 11 and 12 never plays any of them (engine.js AMB_RALLY_MINED): it gets the wind alone. =====
def slow(k, seed, lo=0.0):
    """a slow swell between lo and 1 that loops: a few whole cycles over L"""
    r = np.random.default_rng(seed); x = sum(np.sin(2*np.pi*(t*j/L + r.uniform())) / j for j in range(1, k + 1)); x = (x - x.min()) / (x.max() - x.min()); return lo + (1 - lo) * x
def sway(k, seed): x = slow(k, seed) * 2 - 1; return x - np.mean(x)
def lowpassed(x, hi): X = np.fft.rfft(x); return np.fft.irfft(X / (1 + (f / hi) ** 4), n=N)
def unit(x): return x / np.max(np.abs(x))
# rallycar: inside Barbara: an old four cylinder working through the floor, its note wandering with the ground, gravel under her, air through the hole where the
# windshield was, and a loose panel that rattles over the rough bits
r4 = np.random.default_rng(50); base = round(3300 / 60 * 2 * L) / L; ph = 2*np.pi*(base*t + 0.09*base*np.cumsum(sway(9, 51)) / SR)
motor = lowpassed(sum((0.8**h) * np.sin(h*ph + r4.uniform(0, 6.28)) for h in range(1, 12)) + 0.5*np.sin(0.5*ph), 420) * (0.8 + 0.2*slow(12, 52))
rough = slow(14, 53, 0.35); stones = shaped(band(900, 5200, 0.5), 54) * np.clip(env_events(r4.uniform(0, L, 1500), 0.02), 0, 1.5)
rattle = shaped(band(1100, 2600), 55) * np.clip(env_events(r4.uniform(0, L, 260), 0.05), 0, 1) * np.clip(rough - 0.55, 0, 1)
write("rallycar", 0.5*unit(motor) + 0.55*shaped(band(30, 260, 1.2), 56)*rough + 0.3*unit(stones)*rough + 0.22*unit(rattle) + 0.28*shaped(band(300, 2600, 0.8), 57), 0.36)
# camp: the race camp after dark: low wind, canvas moving, a generator a long way off, people talking two rows over, a small fire
canvas = shaped(band(90, 900, 0.8), 60) * np.clip(env_events(np.random.default_rng(61).uniform(0, L, 16), 1.1, "sin"), 0, 1)
gen = lowpassed(engine(1500, 62, rough=0.01), 190); fire = shaped(band(700, 5000, 0.4), 63) * np.clip(env_events(np.random.default_rng(64).uniform(0, L, 110), 0.03), 0, 1)
write("camp", 0.55*shaped(band(40, 500, 1.1), 65)*slow(5, 66, 0.4) + 0.3*unit(canvas) + 0.10*unit(gen) + 0.16*lowpassed(murmur(67), 900) + 0.10*unit(fire), 0.62)
# village: a street with people in it: talk all around, sparrows, a light breeze, a few goat bells up the hill
bells = np.zeros(N); r7 = np.random.default_rng(70)
for s in r7.uniform(0, L, 11):
    k = np.arange(int(.5*SR))/SR; fr = r7.uniform(820, 1150); idx = (int(s*SR) + np.arange(k.size)) % N; bells[idx] += r7.uniform(.3, 1) * (np.sin(2*np.pi*fr*k) + 0.5*np.sin(2*np.pi*fr*2.71*k)) * np.exp(-k*14) * np.minimum(1, k*400)
sparrows = np.zeros(N)
for s in r7.uniform(0, L, 26):
    for j in range(int(r7.integers(1, 4))): sparrows += chirp(s + j*0.16, 0.07, r7.uniform(3000, 3800), r7.uniform(3400, 4600), r7.uniform(.2, .7))
write("village", 0.4*shaped(band(50, 800, 1.0), 71) + 0.55*murmur(72) + 0.35*lowpassed(murmur(74), 700) + 0.10*unit(sparrows) + 0.06*bells, 0.42)
# cargo: in the belly of a big four engine propeller plane at night: the props beating slowly against each other, air over the skin, straps creaking
props = sum(sum((0.62**h) * np.sin(2*np.pi*h*(round(68*L) + d)/L*t + d) for h in range(1, 6)) for d in (-7, 0, 5, 16))
creak = shaped(band(260, 900, 0.4), 80) * np.clip(env_events(np.random.default_rng(81).uniform(0, L, 9), 0.7, "sin"), 0, 1)
write("cargo", 0.42*unit(props) + 0.6*shaped(band(40, 1500, 0.9), 82) + 0.2*shaped(band(20, 90, 0.5), 83) + 0.10*unit(creak), 0.45)
# sandstorm: a wall of wind with sand in it: a deep roar that leans and lets go, a howl round the edges, and grit hissing along the metal in sheets
lean = slow(7, 90, 0.4); howl = shaped(band(330, 520), 91) * slow(9, 92) + 0.7*shaped(band(560, 740), 93) * slow(11, 94)
write("sandstorm", 0.75*shaped(band(35, 700, 0.9), 95)*lean + 0.22*unit(howl) + 0.10*shaped(band(600, 2600, 0.6), 98)*lean + 0.42*shaped(band(1700, 9500, 0.2), 96)*slow(13, 97, 0.15)*lean, 0.48)
# tent: Noa's lessons: a small canvas room at night with the wind outside it. Close, soft and nearly nothing
flap = shaped(band(70, 420, 0.9), 100) * np.clip(env_events(np.random.default_rng(101).uniform(0, L, 7), 1.6, "sin"), 0, 1)
write("tent", 0.7*shaped(band(25, 320, 1.1), 102)*slow(4, 103, 0.6) + 0.16*unit(flap) + 0.07*shaped(band(400, 2500, 0.7), 104), 0.62)

# ===== Two Minutes Dead (heist, 2026-12-29) =====
# party: a big room full of people having a good time, for the old man's house, the roof, the ballroom and the casino floor. The people are real voices: the cast page samples
# of every book, played backward so no word is ever a word, sixty of them talking over each other from all over a hall. No music, no slot machine, no laugh
# you could pick out, and no glasses: thin as they were, they came out as bells. The samples are on R2 (tools/r2_sync.py --pull --match '/cast/|^cast/'), so this loop is only made where they are.
def party():
    import glob
    r = np.random.default_rng(110); files = sorted(glob.glob("courses/*/cast/voice/*.mp3") + glob.glob("cast/v2/voice/*.mp3")); talk = []
    for p in [files[i] for i in r.permutation(len(files))]:
        raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        a = np.frombuffer(raw, "<f4").astype(float)[::-1]; loud = np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2)) if np.any(np.abs(a) > 0.01) else 0
        if loud and len(a) > SR * 1.5: talk.append(a / loud)
    if len(talk) < 40: print("party: skipped, it needs at least 40 cast samples here"); return
    near, far = np.zeros(N), np.zeros(N)
    for v in range(60):  # each talker says one thing after another, with a breath between, all the way round the loop
        out = near if v < 14 else far; gain = r.uniform(0.5, 1.0); at = int(r.uniform(0, N)); end = at + N - SR
        while at < end:
            a = talk[int(r.integers(len(talk)))]; a = a[:max(0, end - at)]; k = min(len(a) // 2, SR // 20)
            if k: a = a.copy(); a[:k] *= np.linspace(0, 1, k); a[-k:] *= np.linspace(1, 0, k); np.add.at(out, (at + np.arange(len(a))) % N, a * gain)
            at += len(a) + int(r.uniform(0.3, 2.5) * SR)
    def hall(x, secs, seed):  # the room's own echo, laid round the loop like everything else
        k = np.arange(N) / SR; h = np.random.default_rng(seed).normal(size=N) * np.exp(-k * 6.9 / secs) * (k < secs * 1.2); h[0] = 0; return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(h / np.sqrt(np.sum(h ** 2))), n=N)
    rms = lambda x: x / np.sqrt(np.mean(x ** 2)); crowd = lowpassed(rms(0.45 * rms(near) + 0.8 * rms(hall(near, 0.9, 111)) + 1.3 * rms(hall(far, 1.5, 112))), 2600)
    X = np.fft.rfft(crowd); X[(f < 110)] = 0; crowd = rms(np.fft.irfft(X, n=N))
    x = crowd + 0.16 * rms(shaped(band(25, 300, 1.0), 113)); lim = 3.4 * np.sqrt(np.mean(x ** 2)); write("party", lim * np.tanh(x / lim), 0.29)
if not ONLY or "party" in ONLY: party()
