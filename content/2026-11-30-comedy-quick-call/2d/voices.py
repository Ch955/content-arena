"""Office Politics Ep 6 '6:59 PM క్విక్ కాల్!' (our own script; 2D animated, FLAT): voices for the manager (Algieba),
Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits; built on Ep 4's voices.py).

Lean: the 12 lines go in THREE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request):
  A  manager + Ramesh : L1 L2 L3 L4 L6 L7 L8 L9   (0-based 0 1 2 3 5 6 7 8)
  B  Suresh + Ramesh  : L5 L10 L11 (the punch)     (0-based 4 9 10)
  C  Gopi             : L12                         (0-based 11)
Every take is checked with listen.py (the Gemini listener); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.40       # silent: 6:59 PM on the wall clock, Ramesh tiptoes to the door with his bag + helmet, text hook
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L11 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~1.5 s reaction (the
# manager checks his watch, a calendar flips, his moustache droops; slide whistle, tuba sting, laugh) -> the ending card ~3.0 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 1.50, 3.00
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.30        # end card 'Series: Office Politics · Ep 6'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
SILENT = set()
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "రమేష్! ఎక్కడికి? జస్ట్ ఫైవ్ మినిట్స్… క్విక్ కాల్!", INTRO,
     "popping up in the doorway just as Ramesh tiptoes out at 6:59 PM: a loud call, then honey-sweet; stress on ఫైవ్",
     "[loudly] రమేష్! [suspiciously] ఎక్కడికి? [sweetly] జస్ట్ ఫైవ్ మినిట్స్… క్విక్ కాల్!"),                    # 0 L1 hook (+ DHOOM)
    ("ramesh", "సార్… ఫైవ్ మినిట్స్ అంటే… నిజంగా ఫైవే కదా?", 0.45,
     "frozen mid-tiptoe, nervous, then a suspicious squint; stress on నిజంగా",
     "[nervously] సార్… ఫైవ్ మినిట్స్ అంటే… [suspiciously] నిజంగా ఫైవే కదా?"),                                   # 1 L2
    ("manager", "ప్రామిస్ రమేష్! స్ట్రిక్ట్‌గా ఫైవ్!", 0.30,
     "hand on heart, a confident salesman's promise, brisk; stress on ప్రామిస్",
     "[confidently] ప్రామిస్ రమేష్! స్ట్రిక్ట్‌గా ఫైవ్!"),                                                       # 2 L3 (promise ding, follow tap, time-lapse)
    ("manager", "అండ్… వన్ మోర్ స్మాల్ పాయింట్…", 2.30,
     "droning, slow and endless, totally unaware of the time; stress on స్మాల్",
     "[slowly] అండ్… వన్ మోర్ [casually] స్మాల్ పాయింట్…"),                                                   # 3 L4 (8:15 PM)
    ("suresh", "రమేష్… మీ అమ్మ కాల్! ఇది పదో మిస్డ్ కాల్!", 0.55,
     "a loud whisper from the next chair, holding up Ramesh's buzzing phone, worried; stress on పదో",
     "[whispers] రమేష్… మీ అమ్మ కాల్! [worried] ఇది పదో మిస్డ్ కాల్!"),                                         # 4 L5 (phone buzz)
    ("ramesh", "సార్, ఫైవ్ మినిట్స్ అన్నారు… ఇప్పుడు టూ అవర్స్ అయింది!", 0.55,
     "polite but cracking, frustrated; stress on టూ అవర్స్",
     "[frustrated] సార్, ఫైవ్ మినిట్స్ అన్నారు… [exasperated] ఇప్పుడు టూ అవర్స్ అయింది!"),                       # 5 L6
    ("manager", "రమేష్, టైమ్ కాదు… కమిట్‌మెంట్ ముఖ్యం!", 0.35,
     "a wise guru, calm and preachy, one finger up; stress on కమిట్‌మెంట్",
     "[calmly] రమేష్, టైమ్ కాదు… [proudly] కమిట్‌మెంట్ ముఖ్యం!"),                                               # 6 L7 (needle-stop, eye twitch, 9 PM DONG)
    ("manager", "అరే! తొమ్మిది అయిందా? ఇంకా ఆఫీస్‌లోనే ఉన్నావా రమేష్?", 1.70,
     "glancing at his watch, genuinely surprised, as if Ramesh chose to stay; stress on ఇంకా",
     "[surprised] అరే! తొమ్మిది అయిందా? [shocked] ఇంకా ఆఫీస్‌లోనే ఉన్నావా రమేష్?"),                               # 7 L8
    ("manager", "గో హోమ్! వర్క్-లైఫ్ బ్యాలెన్స్ చాలా ముఖ్యం!", 0.30,
     "a caring life coach, preachy and sincere, picking up his own bag; stress on బ్యాలెన్స్",
     "[warmly] గో హోమ్! [wisely] వర్క్ లైఫ్ బ్యాలెన్స్… చాలా ముఖ్యం!"),                                         # 8 L9 (DHAN-DHAN + FAAAH)
    ("suresh", "బ్యాలెన్సా సార్? మాకు బ్యాంక్ బ్యాలెన్సే లేదు!", 1.75,
     "a nervous laugh, then a sad, honest confession; stress on బ్యాంక్",
     "[nervous laugh] బ్యాలెన్సా సార్? [sadly] మాకు బ్యాంక్ బ్యాలెన్సే లేదు!"),                                  # 9 L10 (rimshot)
    ("ramesh", "మేనేజర్ ఫైవ్ మినిట్స్‌కి… వాచ్ కాదు, క్యాలెండర్ కావాలి!", 1.05,
     "to the camera, calm and knowing, a slow sweet knife; stress on క్యాలెండర్",
     "[deadpan] మేనేజర్ ఫైవ్ మినిట్స్‌కి… [dramatic pause] వాచ్ కాదు… [sarcastically] క్యాలెండర్ కావాలి!"),     # 10 L11 PUNCH + FREEZE
    ("gopi", "Quick call అంటే భయపడే colleague ని… tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Quick call, colleague and tag clearly",
     "[laughs] Quick call అంటే భయపడే colleague ని… [mischievously] tag చేయండి!"),                               # 11 L12 tag CTA
]
GROUPS = {"A": [0, 1, 2, 3, 5, 6, 7, 8], "B": [4, 9, 10], "C": [11]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who never notices the time, with a smooth, mature male voice",
    "suresh": "Suresh, an eager, over-polite Telugu office colleague of about 30, a little nervous, with a light, friendly male voice"})

def item(x):
    who, text, gap, act, say = LINES[x]; return {"who": who, "text": text, "act": act, "say": say}

def voice_all(only):
    os.makedirs("vo", exist_ok=True)
    for g, idx in GROUPS.items():
        if not any(x in only or not os.path.exists(f"vo/L{x}_raw.wav") for x in idx): continue
        print("request", g, idx, flush=True)
        got = scenevoice.voice_batch([item(x) for x in idx], f"vo_batch_{g}", {scenevoice.NAMES[w]: GEMINI[w] for w in set(LINES[x][0] for x in idx)})
        for k, path in got.items():
            os.replace(path, f"vo/L{idx[k]}_raw.wav")
            open(f"vo/L{idx[k]}_model.txt", "w").write(f"gemini-batch-{g}:" + ",".join(scenevoice.MODELS))
        miss = [idx[k] for k in range(len(idx)) if k not in got]
        if miss: print("  NOT SPLIT:", miss, "(raw batch audio kept in", f"vo_batch_{g})", flush=True)

def prep(raw, dst, tempo):
    af = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
    af += f",atempo={tempo:.4f}"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", af, "-ac", "1", "-ar", "44100", dst], check=True)
    with wave.open(dst) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768

def build():
    t, out = 0.0, []
    for i, (who, text, gap, act, say) in enumerate(LINES):
        if i in SILENT: continue
        a = prep(f"vo/L{i}_raw.wav", f"vo/L{i}.wav", SPEED * FIT.get(i, 1.0))
        dur = len(a) / 44100; hop = 44100 // FPS
        env = [float(np.sqrt(np.mean(a[k:k + hop] ** 2))) for k in range(0, len(a), hop)]
        mx = max(env) or 1; env = [round(min(1, x / mx * 1.4), 3) for x in env]
        t += gap
        h = 441; fr = len(a) // h; r = np.sqrt(np.mean(a[:fr * h].reshape(fr, h) ** 2, axis=1)); loud = r > 0.04 * r.max(); fs, on, low = [], None, 0
        for f in range(fr):
            if loud[f]:
                if on is None: on = f
                low = 0
            elif on is not None:
                low += 1
                if low >= 5: fs.append([round(on / 100, 2), round((f - low + 1) / 100, 2)]); on = None
        if on is not None: fs.append([round(on / 100, 2), round(fr / 100, 2)])
        out.append({"i": i, "who": who, "engine": "gemini", "text": text, "spoken": TAGS.sub("", say).strip(), "start": round(t, 3), "dur": round(dur, 3), "env": env, "fseg": fs})
        t += dur
    json.dump({"fps": FPS, "silence": SILENCE, "punch": {"frz_off": FRZ_OFF, "frz_d": FRZ_D, "react": REACT, "card": CARD},
               "lines": out, "dur": round(t + TAIL, 2)}, open("timeline.json", "w"), ensure_ascii=False)
    for l in out: print(l["i"], l["who"], l["start"], l["dur"], l["fseg"])
    print("total", round(t + TAIL, 2))

if __name__ == "__main__":
    args = sys.argv[1:]
    if "--build" not in args: voice_all([int(a) for a in args if a.isdigit()])
    if "--nobuild" not in args: build()
