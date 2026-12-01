"""Office Politics Ep 8 'అప్రైజల్ రేటింగ్!' (our own script; 2D animated, FLAT; built on Ep 7's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits).

Lean: the 11 lines go in THREE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request):
  A  manager + Ramesh : L1 L2 L3 L4 L6 L7 L8   (0-based 0 1 2 3 5 6 7)
  B  Suresh + Ramesh  : L5 L9 L10 (the punch)  (0-based 4 8 9)
  C  Gopi             : L11                     (0-based 10)
Every take is checked with listen.py (the Gemini listener); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.40       # silent: Ramesh walks in with his tall stack of project files and THUDs it on the table, text hook
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L10 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (Ramesh slides
# the files across to the manager, the 'NEXT YEAR PLAN' card pops, the moustache droops; whoosh + thud, sad trombone, tuba sting,
# laugh) -> the ending card ~3.0 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 3.00
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.50        # end card 'Series: Office Politics · Ep 8'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
SILENT = set()
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "రమేష్! నువ్వే మన టీమ్ సూపర్ స్టార్!", INTRO,
     "grand and warm, arms wide, like announcing an award; stress on సూపర్ స్టార్",
     "[grandly] రమేష్! [warmly] నువ్వే మన టీమ్ సూపర్ స్టార్!"),                                                  # 0 L1 (sparkle, Ramesh beams)
    ("manager", "అందుకే... నీ రేటింగ్... మీట్స్ ఎక్స్‌పెక్టేషన్స్!", 0.45,
     "sweet and proud, opening the appraisal envelope slowly, as if it were great news; stress on మీట్స్",
     "[sweetly] అందుకే… నీ రేటింగ్… [proudly] మీట్స్ ఎక్స్‌పెక్టేషన్స్!"),                                     # 1 L2 hook (STAMP, needle-stop, eye twitch)
    ("ramesh", "సార్! ఫైవ్ ప్రాజెక్ట్స్ ఒక్కడినే చేశాను!", 1.45,
     "shocked and pleading, pointing at his tall stack of files; stress on ఫైవ్ and ఒక్కడినే",
     "[shocked] సార్! [pleading] ఫైవ్ ప్రాజెక్ట్స్… ఒక్కడినే చేశాను!"),                                        # 2 L3 (5 PROJECTS chip)
    ("manager", "అవును... అదే కదా మా ఎక్స్‌పెక్టేషన్!", 0.40,
     "calm and smug, sipping his tea, as if it were obvious; stress on అదే",
     "[calmly] అవును… [smugly] అదే కదా మా ఎక్స్‌పెక్టేషన్!"),                                                   # 3 L4 (crickets, blank stare)
    ("suresh", "సార్... ఇంప్రూవ్‌మెంట్‌లో 'టూ మచ్ వర్క్' అని రాశారు!", 1.30,
     "an innocent, nervous whisper, reading from the appraisal form over Ramesh's shoulder; stress on టూ మచ్ వర్క్",
     "[whispers] సార్… [innocently] ఇంప్రూవ్‌మెంట్‌లో టూ మచ్ వర్క్ అని రాశారు!"),                             # 4 L5 (BOING, the glare, gulp, follow tap)
    ("manager", "డోంట్ వర్రీ! హైక్ కూడా ఇచ్చా... ట్వో పర్సెంట్!", 2.00,
     "generous and grand, like a king giving a gift, then proudly naming a tiny number; stress on ట్వో",
     "[generously] డోంట్ వర్రీ! హైక్ కూడా ఇచ్చా… [proudly] ట్వో పర్సెంట్!"),                                    # 5 L6 (HIKE 2% chip)
    ("ramesh", "ట్వో పర్సెంట్?! సార్, మా రెంటే టెన్ పర్సెంట్ పెరిగింది!", 0.35,
     "explodes in disbelief, then a desperate complaint; stress on ట్వో and రెంటే",
     "[shocked] ట్వో పర్సెంట్?! [desperately] సార్, మా రెంటే టెన్ పర్సెంట్ పెరిగింది!"),                       # 6 L7 (DHOOM, RENT +10% chip)
    ("manager", "అయితే ఆఫీస్ పక్కకే షిఫ్ట్ అయిపో... రెంట్ తక్కువ, పని ఎక్కువ!", 0.40,
     "calm and practical, solving it like a simple problem, then cheerful; stress on పని ఎక్కువ",
     "[helpfully] అయితే ఆఫీస్ పక్కకే షిఫ్ట్ అయిపో… [cheerfully] రెంట్ తక్కువ, పని ఎక్కువ!"),                  # 7 L8 (FAAAH)
    ("suresh", "సార్... ఆఫీస్‌లోనే బెడ్ వేయించనా? రెంట్ జీరో!", 1.75,
     "eager and over-helpful, already writing it on his notepad; stress on బెడ్ and జీరో",
     "[eagerly] సార్… ఆఫీస్‌లోనే బెడ్ వేయించనా? [helpfully] రెంట్ జీరో!"),                                      # 8 L9 (rimshot)
    ("ramesh", "సార్... నెక్స్ట్ ఇయర్ నా పని కూడా... మీట్స్ ఎక్స్‌పెక్టేషన్సే!", 1.20,
     "to the camera, calm and knowing, a slow sweet knife; stress on నా పని and మీట్స్",
     "[deadpan] సార్… నెక్స్ట్ ఇయర్ నా పని కూడా… [dramatic pause] [sarcastically] మీట్స్ ఎక్స్‌పెక్టేషన్సే!"),   # 9 L10 PUNCH + FREEZE
    ("gopi", "మీ రేటింగ్ ఏంటి? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[laughs] మీ రేటింగ్ ఏంటి? [mischievously] Colleague ని tag చేయండి!"),                                    # 10 L11 tag CTA
]
GROUPS = {"A": [0, 1, 2, 3, 5, 6, 7], "B": [4, 8, 9], "C": [10]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who thinks a 2% hike is a big gift, with a smooth, mature male voice",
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
