"""Office Politics Ep 9 'టీమ్ లంచ్ బిల్!' (our own script; 2D animated, FLAT; built on Ep 8's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits).

Lean: the 11 lines go in THREE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request):
  A  manager + Ramesh : L1 L2 L3 L5 L6 L7 L8   (0-based 0 1 2 4 5 6 7)
  B  Suresh + Ramesh  : L4 L9 L10 (the punch)  (0-based 3 8 9)
  C  Gopi             : L11                     (0-based 10)
Every take is checked with listen.py (the Gemini listener); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.40       # silent: the delivery parcels land on the meeting table, the manager's pile grows, text hook
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L10 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (Ramesh pulls the
# family pack over and chops it into three, keeps one, slides one to Suresh; the 'FAMILY PACK / 3' card pops, the moustache droops;
# chops, sad trombone, tuba sting, laugh) -> the ending card ~3.0 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 2.70
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.40        # end card 'Series: Office Politics · Ep 9'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {9: 0.40}
HEAD_CUT = {10: 0.44}   # Ep 9: Gopi's leading laugh is dropped (length)
SILENT = set()
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "టీమ్! ఈ రోజు టీమ్ లంచ్... బిల్ గురించి టెన్షన్ వద్దు!", INTRO,
     "grand and generous, arms wide like a big-hearted host; stress on టెన్షన్ వద్దు",
     "[grandly] టీమ్! ఈ రోజు టీమ్ లంచ్… [generously] బిల్ గురించి టెన్షన్ వద్దు!"),                              # 0 L1 (ta-daa, TEAM LUNCH chip, cheers)
    ("manager", "నాకు స్పెషల్ బిర్యానీ... చికెన్ సిక్స్టీ ఫైవ్... డబుల్ కా మీఠా!", 0.45,
     "happy and greedy, counting the dishes on his fingers, savouring each name; stress on స్పెషల్ and డబుల్",
     "[happily] నాకు స్పెషల్ బిర్యానీ… చికెన్ సిక్స్టీ ఫైవ్… [greedily] డబుల్ కా మీఠా!"),                    # 1 L2 (ka-ching x3, the pile grows)
    ("ramesh", "సార్... నెలాఖరు! నాకు ఒక్క కర్డ్ రైస్ చాలు!", 0.40,
     "sheepish and humble, a small smile, holding up one finger; stress on నెలాఖరు and ఒక్క",
     "[sheepishly] సార్… నెలాఖరు! [humbly] నాకు ఒక్క కర్డ్ రైస్ చాలు!"),                                      # 2 L3 (CURD RICE ₹80 chip)
    ("suresh", "సార్... బిల్ వచ్చింది! రెండు వేల నాలుగు వందలు!", 0.45,
     "nervous, reading a very long bill as it unrolls; stress on రెండు వేల",
     "[nervously] సార్… బిల్ వచ్చింది! [surprised] రెండు వేల నాలుగు వందలు!"),                                 # 3 L4 (the receipt unrolls, BILL ₹2,400)
    ("manager", "సింపుల్! టీమ్ లంచ్ కదా... ఈక్వల్ స్ప్లిట్!", 0.40,
     "cheerful and proud, as if announcing a generous rule; stress on ఈక్వల్",
     "[cheerfully] సింపుల్! టీమ్ లంచ్ కదా… [proudly] ఈక్వల్ స్ప్లిట్!"),                                      # 4 L5 hook (STAMP, needle-stop, eye twitch)
    ("ramesh", "ఈక్వల్ ఆ?! సార్, నేను తిన్నది ఎనభై రూపాయల కర్డ్ రైస్!", 1.30,
     "explodes in disbelief, then a desperate complaint; stress on ఈక్వల్ and ఎనభై",
     "[shocked] ఈక్వల్ ఆ?! [desperately] సార్, నేను తిన్నది ఎనభై రూపాయల కర్డ్ రైస్!"),                       # 5 L6 (DHOOM, ₹80 -> ₹800 chip)
    ("manager", "రమేష్... టీమ్‌లో 'I' ఉండదు... బిల్‌లో కూడా ఉండదు!", 0.40,
     "calm and wise like a guru, then smug; say the English letter I clearly and separately, like the word 'eye'; stress on I and బిల్‌లో",
     "[wisely] రమేష్… టీమ్‌లో… 'I'… ఉండదు… [smugly] బిల్‌లో కూడా ఉండదు!"),     # (retake.py: a single-line take; the batch take blurred 'ఐ ఉండదు')                                       # 6 L7 (crickets, blank stare, follow tap)
    ("manager", "అండ్... ఇంటికి ఫ్యామిలీ ప్యాక్ పార్సెల్ ఆర్డర్ చేశా... అది కూడా స్ప్లిట్!", 1.90,
     "casual, as if it were nothing, then cheerful; stress on ఫ్యామిలీ ప్యాక్ and స్ప్లిట్",
     "[casually] అండ్… ఇంటికి ఫ్యామిలీ ప్యాక్ పార్సెల్ ఆర్డర్ చేశా… [cheerfully] అది కూడా స్ప్లిట్!"),        # 7 L8 (FAAAH)
    ("suresh", "సార్, నేను యూపీఐ చేసేశా! రమేష్... నువ్వు నాకు వెయ్యి!", 1.60,
     "eager and over-helpful, proudly showing his phone, then cheerfully collecting; stress on వెయ్యి",
     "[eagerly] సార్, నేను యూపీఐ చేసేశా! [cheerfully] రమేష్… నువ్వు నాకు వెయ్యి!"),                           # 8 L9 (rimshot, ₹1,000 chip)
    ("ramesh", "సరే సార్... అయితే మీ ఫ్యామిలీ ప్యాక్ కూడా... ఈక్వల్ స్ప్లిట్!", 1.20,
     "to the camera, calm and sweet, a slow knife; stress on మీ ఫ్యామిలీ ప్యాక్ and ఈక్వల్",
     "[deadpan] సరే సార్… అయితే మీ ఫ్యామిలీ ప్యాక్ కూడా… [dramatic pause] [sweetly] ఈక్వల్ స్ప్లిట్!"),     # 9 L10 PUNCH + FREEZE
    ("gopi", "మీ ఆఫీస్‌లో బిల్ ఎవరు కడతారు? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[laughs] మీ ఆఫీస్‌లో బిల్ ఎవరు కడతారు? [mischievously] Colleague ని tag చేయండి!"),                     # 10 L11 tag CTA
]
GROUPS = {"A": [0, 1, 2, 4, 5, 6, 7], "B": [3, 8, 9], "C": [10]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who orders a feast on a team lunch and then splits the bill equally, with a smooth, mature male voice",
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
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    i = int(os.path.basename(dst)[1:].split(".")[0]); pm = PMAX_LINE.get(i, PMAX); h = 441
    fr = len(a) // h; r = np.sqrt(np.mean(a[:fr * h].reshape(fr, h) ** 2, axis=1)); q = r < 0.03 * r.max()
    keep = np.ones(len(a), bool); k = 0
    while k < fr:
        if q[k]:
            j = k
            while j < fr and q[j]: j += 1
            if 0 < k and j < fr and (j - k) / 100 > pm:   # inner pause only
                drop = int(((j - k) / 100 - pm) * 44100); mid = (k + j) * h // 2; keep[mid - drop // 2: mid - drop // 2 + drop] = False
            k = j
        else: k += 1
    a = a[keep][int(HEAD_CUT.get(i, 0) * 44100):]
    pcm = (np.clip(a, -1, 1) * 32767).astype(np.int16)
    with wave.open(dst, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(pcm.tobytes())
    return a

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
