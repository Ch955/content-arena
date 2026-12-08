"""Office Politics Ep 15 'కాస్ట్ కటింగ్!' (our own script; 2D animated, FLAT; Ep 14's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini.

Lean: the 10 lines go in FIVE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request; smaller
batches bleed less; the sametha gets a request of its own so it is said slowly and cleanly):
  A  manager + Suresh : L1 L2 L3 L4            (0-based 0 1 2 3)
  B  manager + Suresh : L6 L7 L8               (0-based 5 6 7)
  C  Ramesh           : L5                     (0-based 4)
  D  Ramesh           : L9 (the sametha)       (0-based 8)
  E  Gopi             : L10                    (0-based 9)
Every take is checked with listen.py (the Gemini listener) and the sametha with blind_check.py (no expected text); bad takes are
retaken one line at a time (retake.py).
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.00       # in the action: Monday 10 AM, the manager pins the COST CUTTING notice; he is already mid-speech
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L9 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (zoom on the boss's
# moustache: a gold bottle 'సంపెంగ నూనె' drips on it, it gleams (ting); a plate with ONE rice grain 'టీమ్ 🍚' = మింగ మెతుకు లేదు... మీసాలకి
# సంపెంగ నూనె; the COST CUTTING REPORT card; 'NEXT WEEK: TEAM CHAIRS -> STOOLS' = the loop; laugh, tuba sting)
# -> the ending card (the sametha) ~2.7 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.40, 2.80
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.60        # end card 'Series: Office Politics · Ep 15'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {8: 0.40}   # L9 the punch keeps 0.40 s
HEAD_CUT = {}
SILENT = set()
HEAT, DLV, MASS, FAH = 2.80, 4.20, 2.00, 2.60   # silent beats: the heat montage (the office thermometer climbs, the team sweats);
#   crickets + the follow tap, then DING-DONG: a giant box on a trolley rolls to the cabin, pops open: the gold MASSAGE CHAIR (ta-daa);
#   he presses a button: the chair massages (brrr), its own AC vent blows on him (❄️); the chair reclines, a crown pops up, disco
#   lights -> FAAAH (Ramesh + Suresh)
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "టీమ్! కంపెనీ నష్టాల్లో ఉంది... ఈ రోజు నుంచి కాస్ట్ కటింగ్!", INTRO,
     "grave and dramatic like a leader announcing a crisis, hand on heart; then firm; stress on నష్టాల్లో and కాస్ట్ కటింగ్",
     "[gravely] టీమ్! కంపెనీ నష్టాల్లో ఉంది… [firmly] ఈ రోజు నుంచి కాస్ట్ కటింగ్!"),                     # 0 L1 (STAMP 'COST CUTTING')
    ("manager", "ఫ్రీ టీ బంద్! ప్రింటర్ బంద్! AC కూడా బంద్!", 0.35,
     "strict and quick, like ticking items off a list, a tiny beat after each బంద్; stress on each బంద్",
     "[strictly] ఫ్రీ టీ బంద్! ప్రింటర్ బంద్! [firmly] AC కూడా బంద్!"),                                     # 1 L2 -> the heat montage
    ("suresh", "సార్... కనీసం ఫ్యాన్ అయినా వేయండి సార్!", HEAT,
     "sweating, meek and pleading, almost whining, very polite; stress on ఫ్యాన్",
     "[meekly] సార్… [pleading] కనీసం ఫ్యాన్ అయినా వేయండి సార్!"),                                          # 2 L3
    ("manager", "ఫ్యాన్ ఎందుకు? చేతిలో ఫైల్ ఉందిగా!", 0.35,
     "brisk and dismissive, as if it is obvious; stress on ఫైల్",
     "[dismissively] ఫ్యాన్ ఎందుకు? [briskly] చేతిలో ఫైల్ ఉందిగా!"),                                          # 3 L4 -> crickets, follow tap, the box
    ("ramesh", "సార్... ఇది ఏంటి సార్?", DLV,
     "calm, flat, suspicious, staring at the giant gold chair; stress on ఇది",
     "[flatly] సార్… [suspiciously] ఇది ఏంటి సార్?"),                                                         # 4 L5
    ("manager", "ఇది ఖర్చు కాదు... ఇన్వెస్ట్‌మెంట్!", 0.50,
     "sinking into a soft chair, smug and blissful, like a CEO giving a wise lesson; stress on ఖర్చు కాదు and ఇన్వెస్ట్‌మెంట్",
     "[smugly] ఇది ఖర్చు కాదు… [blissfully] ఇన్వెస్ట్‌మెంట్!"),                                               # 5 L6 -> the massage + the chair's own AC
    ("suresh", "సార్... AC బంద్ అన్నారు కదా?", MASS,
     "innocent and confused, sweating, genuinely asking; stress on బంద్",
     "[innocently] సార్… [confused] AC బంద్ అన్నారు కదా?"),                                                   # 6 L7
    ("manager", "ఆఫీస్‌కి బంద్... నా కుర్చీకి కాదు!", 0.45,
     "eyes closed, relaxed and shameless, enjoying the cool air; stress on ఆఫీస్‌కి and కుర్చీకి",
     "[relaxed] ఆఫీస్‌కి బంద్… [shamelessly] నా కుర్చీకి కాదు!"),                                              # 7 L8 -> recline, crown -> FAAAH
    ("ramesh", "సార్... మింగ మెతుకు లేదు... మీసాలకి సంపెంగ నూనె!", FAH,
     "to the camera, calm, dry and slow like a knife, quoting an old Telugu proverb; every word clear; stress on మెతుకు and సంపెంగ నూనె",
     "[deadpan] సార్… [slowly] మింగ మెతుకు లేదు… మీసాలకి సంపెంగ నూనె!"),                                     # 8 L9 PUNCH (the sametha) + FREEZE
    ("gopi", "మీ ఆఫీస్‌లో కూడా ఇంతేనా? Comment చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a friendly nudge (clear, not a whisper); say Comment clearly",
     "[playfully] మీ ఆఫీస్‌లో కూడా ఇంతేనా? [warmly] Comment చేయండి!"),                                        # 9 L10 comment CTA
]
GROUPS = {"A": [0, 1, 2, 3], "B": [5, 6, 7], "C": [4], "D": [8], "E": [9]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who announces cost cutting for the team while buying himself a luxury massage chair, with a smooth, mature male voice",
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
