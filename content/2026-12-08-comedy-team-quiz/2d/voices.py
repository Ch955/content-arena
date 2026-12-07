"""Office Politics Ep 14 'బాస్ గెలవాల్సిందే!' (our own script; 2D animated, FLAT; Ep 13's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini.

Lean: the 10 lines go in FOUR Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request; smaller
batches bleed less; the sametha gets a request of its own so it is said slowly and cleanly):
  A  manager + Suresh : L1 L2 L3 L4            (0-based 0 1 2 3)
  B  manager + Ramesh : L5 L6 L7 L8            (0-based 4 5 6 7)
  C  Ramesh           : L9 (the sametha)       (0-based 8)
  D  Gopi             : L10                     (0-based 9)
Every take is checked with listen.py (the Gemini listener) and the sametha with blind_check.py (no expected text); bad takes are
retaken one line at a time (retake.py); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.00       # in the action: Friday 4 PM, the FUN FRIDAY easel; the manager is already mid-speech
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L9 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (the manager
# holds up a cartoon rabbit with FOUR legs and counts '1... 2... 3!' = తాను పట్టిన కుందేటికి మూడే కాళ్లు; the 4th leg wiggles (boing);
# the FUN FRIDAY REPORT card; the manager, unfazed: 'NEXT FRIDAY: BOSS VS TEAM CRICKET (BOSS = UMPIRE)' = the loop; laugh, tuba sting)
# -> the ending card (the sametha) ~2.7 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 2.70
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.40        # end card 'Series: Office Politics · Ep 14'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {5: 0.55, 8: 0.40}   # L6: a beat between the question and his own BZZT ('...నేనే!'); L9 the punch keeps 0.40 s
HEAD_CUT = {}
SILENT = set()
QUIZ, CRK, ROLL, FAH = 3.40, 2.60, 2.00, 2.30   # silent beats: the quiz montage (Q1 Ramesh BUZZ ✅, Q2 Suresh ✅, Q3 the boss ❌ (buzzer),
#   the scoreboard RAMESH 5 · SURESH 3 · BOSS 0); crickets + the follow tap; the scoreboard rolls BOSS 0 -> 100 (ding), he grabs the
#   trophy; he pops his own party popper + crowns himself 'BEST TEAM PLAYER' -> FAAAH (Ramesh + Suresh)
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "టీమ్! ఈ రోజు నేను బాస్ కాదు... మీ ఫ్రెండ్‌ని!", INTRO,
     "a big friendly Friday-fun speech, grand and generous like a politician; stress on బాస్ కాదు",
     "[grandly] టీమ్! ఈ రోజు నేను బాస్ కాదు… [warmly] మీ ఫ్రెండ్‌ని!"),                                   # 0 L1 (STAMP 'NO BOSS TODAY')
    ("manager", "క్విజ్‌లో ఎవరు గెలిచినా... ట్రోఫీ వాళ్ళదే!", 0.35,
     "generous and excited, lifting the trophy high like a game-show host; stress on ట్రోఫీ",
     "[excitedly] క్విజ్‌లో ఎవరు గెలిచినా… [generously] ట్రోఫీ వాళ్ళదే!"),                                    # 1 L2 -> the quiz montage
    ("manager", "ఆగండి! కొత్త రూల్... బాస్ పాయింట్స్ డబుల్!", QUIZ,
     "losing badly, irritated, then sly as he invents a rule on the spot; stress on డబుల్",
     "[irritated] ఆగండి! [slyly] కొత్త రూల్… బాస్ పాయింట్స్ డబుల్!"),                                         # 2 L3 (RULE #2 chip)
    ("suresh", "సార్... సున్నాకి డబుల్ కూడా సున్నానే కదా!", 0.35,
     "innocent and helpful, genuinely trying to help with the maths, no sarcasm at all; stress on సున్నానే",
     "[innocently] సార్… [helpfully] సున్నాకి డబుల్ కూడా సున్నానే కదా!"),                                        # 3 L4 -> crickets, follow tap
    ("manager", "అయితే... లాస్ట్ క్వశ్చన్‌కి వంద పాయింట్స్!", CRK,
     "desperate, then suddenly grand and pleased with his own idea; stress on వంద",
     "[desperately] అయితే… [grandly] లాస్ట్ క్వశ్చన్‌కి వంద పాయింట్స్!"),                                     # 4 L5 (LAST Q = 💯 chip)
    ("manager", "బెస్ట్ మేనేజర్ ఎవరు?... నేనే!", 0.45,
     "reading the question card like a quiz host, a short pause, then answering it himself instantly and proudly; stress on నేనే",
     "[like a quiz host] బెస్ట్ మేనేజర్ ఎవరు?… [proudly] నేనే!"),                                              # 5 L6 -> his own BZZT, the scoreboard rolls to 100
    ("ramesh", "సార్... ఆ క్వశ్చన్ మీరే రాశారు!", ROLL,
     "calm, tired, matter-of-fact; stress on మీరే",
     "[calmly] సార్… [flatly] ఆ క్వశ్చన్ మీరే రాశారు!"),                                                      # 6 L7
    ("manager", "రూల్స్ కూడా నేనే రాశా! ఫెయిర్ గేమ్!", 0.35,
     "smug and shameless, hugging the trophy; stress on రూల్స్ and ఫెయిర్",
     "[smugly] రూల్స్ కూడా నేనే రాశా! [proudly] ఫెయిర్ గేమ్!"),                                                 # 7 L8 -> the popper, the sash -> FAAAH
    ("ramesh", "సార్... తాను పట్టిన కుందేటికి... మూడే కాళ్లు!", FAH,
     "to the camera, calm, dry and slow like a knife, quoting an old Telugu proverb; every word clear; stress on కుందేటికి and మూడే",
     "[deadpan] సార్… [slowly] తాను పట్టిన కుందేటికి… మూడే కాళ్లు!"),                                          # 8 L9 PUNCH (the sametha) + FREEZE
    ("gopi", "మీ బాస్ కూడా ఇలాగే గెలుస్తారా? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[playfully] మీ బాస్ కూడా ఇలాగే గెలుస్తారా? [mischievously] Colleague ని tag చేయండి!"),                   # 9 L10 tag CTA
]
GROUPS = {"A": [0, 1, 2, 3], "B": [4, 5, 6, 7], "C": [8], "D": [9]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who runs the Friday team-building quiz and must win it at any cost, with a smooth, mature male voice",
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
