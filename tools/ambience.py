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
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","s16le","-ar",str(SR),"-ac","1","-i","-","-c:a","libmp3lame","-b:a","64k",f"audio/amb/{name}.mp3"],input=pcm,check=True); print(name)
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
