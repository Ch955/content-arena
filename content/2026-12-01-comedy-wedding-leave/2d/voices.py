"""Office Politics Ep 7 'పెళ్ళికి లీవ్!' (our own script; 2D animated, FLAT; built on Ep 6's voices.py): voices for the manager (Algieba),
Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits; built on Ep 4's voices.py).

Lean: the 12 lines go in THREE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request):
  A  manager + Ramesh : L1 L2 L3 L4 L6 L7 L8 L9   (0-based 0 1 2 3 5 6 7 8)   [same grouping as Ep 6]
  B  Suresh + Ramesh  : L5 L10 L11 (the punch)     (0-based 4 9 10)
  C  Gopi             : L12                         (0-based 11)
Every take is checked with listen.py (the Gemini listener); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.40       # silent: Ramesh walks up to the manager with his sister's wedding card, text hook
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L11 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~1.5 s reaction (the
# manager's phone pops the wedding invite "JOIN ONLINE", his moustache droops; sad trombone, tuba sting, laugh) -> the ending card ~3.0 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 1.70, 3.00
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.50        # end card 'Series: Office Politics · Ep 7'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
SILENT = set()
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("ramesh", "సార్… మా చెల్లి పెళ్ళి! త్రీ డేస్ లీవ్ కావాలి…", INTRO,
     "shy and hopeful, holding out his sister's wedding card with both hands; stress on చెల్లి",
     "[hopefully] సార్… మా చెల్లి పెళ్ళి! [sweetly] త్రీ డేస్ లీవ్ కావాలి…"),                                    # 0 L1 the ask
    ("manager", "త్రీ డేస్?! అది రిలీజ్ వీక్ రమేష్!", 0.35,
     "explodes in shock as if asked for a kidney, then grave and dramatic; stress on త్రీ and రిలీజ్",
     "[shocked] త్రీ డేస్?! [dramatically] అది రిలీజ్ వీక్ రమేష్!"),                                            # 1 L2 hook (+ DHOOM)
    ("ramesh", "సార్, ఈ లీవ్ త్రీ మంత్స్ ముందే అప్లై చేశాను!", 0.60,
     "polite but firm, holding up his phone with the leave request; stress on త్రీ మంత్స్",
     "[pleading] సార్, ఈ లీవ్… [firmly] త్రీ మంత్స్ ముందే అప్లై చేశాను!"),                                    # 2 L3 (90 DAYS AGO chip)
    ("manager", "పెళ్ళే కదా… నెక్స్ట్ మంత్‌కి పోస్ట్‌పోన్ చేయొచ్చుగా?", 0.35,
     "totally casual, as if a wedding were a team meeting, sipping his tea; stress on పోస్ట్‌పోన్",
     "[casually] పెళ్ళే కదా… [helpfully] నెక్స్ట్ మంత్‌కి పోస్ట్‌పోన్ చేయొచ్చుగా?"),                            # 3 L4 (needle-stop, eye twitch)
    ("suresh", "సార్… పెళ్ళి డేట్ కూడా మీ స్ప్రింట్ ప్లాన్‌లో పెట్టాలా?", 1.50,
     "a nervous, innocent whisper from behind his notepad, genuinely asking; stress on స్ప్రింట్",
     "[whispers] సార్… [innocently] పెళ్ళి డేట్ కూడా మీ స్ప్రింట్ ప్లాన్‌లో పెట్టాలా?"),                        # 4 L5 (boing, the glare, gulp)
    ("manager", "సరే సరే! లీవ్ అప్రూవ్డ్!", 1.30,
     "a big generous sigh, then grand, like a king granting a favour; stress on అప్రూవ్డ్",
     "[sighs] సరే సరే! [grandly] లీవ్ అప్రూవ్డ్!"),                                                              # 5 L6 (ta-daa, APPROVED stamp, follow tap)
    ("manager", "కానీ… లాప్‌టాప్ తీసుకెళ్ళు. రోజూ టెన్‌కి స్టాండప్!", 1.90,
     "the sweet 'small condition', handing over the laptop; stress on లాప్‌టాప్ and రోజూ",
     "[sweetly] కానీ… లాప్‌టాప్ తీసుకెళ్ళు. [matter-of-factly] రోజూ టెన్‌కి స్టాండప్!"),                       # 6 L7 (laptop thud, buzzer)
    ("ramesh", "సార్! టెన్ థర్టీకే ముహూర్తం!", 1.20,
     "panicking, clutching the laptop to his chest; stress on ముహూర్తం",
     "[panicking] సార్! టెన్ థర్టీకే ముహూర్తం!"),                                                                # 7 L8
    ("manager", "అయితే ముహూర్తం ఎలెవెన్‌కి మార్చమను!", 0.35,
     "calm and practical, solving it like a calendar clash; stress on ఎలెవెన్",
     "[calmly] అయితే… [helpfully] ముహూర్తం ఎలెవెన్‌కి మార్చమను!"),                                            # 8 L9 (FAAAH)
    ("suresh", "సార్… పెళ్ళికొడుకుని కూడా స్టాండప్‌కి యాడ్ చేయనా?", 1.75,
     "eager and over-helpful, already typing on his notepad; stress on పెళ్ళికొడుకుని",
     "[eagerly] సార్… పెళ్ళికొడుకుని కూడా [helpfully] స్టాండప్‌కి యాడ్ చేయనా?"),                              # 9 L10 (rimshot)
    ("ramesh", "సార్… మీకూ ఇన్విటేషన్ పంపుతా… మీటింగ్ లింక్‌తో!", 1.20,
     "to the camera, calm and knowing, a slow sweet knife; stress on మీటింగ్ లింక్",
     "[deadpan] సార్… మీకూ ఇన్విటేషన్ పంపుతా… [dramatic pause] [sarcastically] మీటింగ్ లింక్‌తో!"),           # 10 L11 PUNCH + FREEZE
    ("gopi", "మీ మేనేజర్ కూడా ఇంతేనా? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[laughs] మీ మేనేజర్ కూడా ఇంతేనా? [mischievously] Colleague ని tag చేయండి!"),                             # 11 L12 tag CTA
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
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who thinks deadlines matter more than weddings, with a smooth, mature male voice",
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
