"""Office Politics Ep 13 'డోర్ ఎప్పుడూ ఓపెన్!' (our own script; 2D animated, FLAT; Ep 12's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini.

Lean: the 11 lines go in FOUR Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request; smaller
batches bleed less):
  A  manager + Ramesh : L1 L2 L3 L4            (0-based 0 1 2 3)
  B  Suresh + Ramesh  : L5 L10 (the sametha)   (0-based 4 9)
  C  Gopi             : L11                     (0-based 10)
  D  manager + Ramesh : L6 L7 L8 L9            (0-based 5 6 7 8)
Every take is checked with listen.py (the Gemini listener) and the sametha with blind_check.py (no expected text); bad takes are
retaken one line at a time (retake.py); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.00       # in the action: Monday 9:30 AM, the MONDAY MOTIVATION board; the manager is already mid-speech
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L10 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (the speech
# bubble 'MY DOOR IS ALWAYS OPEN' flies over a fort = మాటలు కోటలు దాటుతాయ్; a shoe THUDs to a stop at a doorstep = కాళ్ళు గడప దాటవు;
# the OPEN DOOR REPORT card; the manager, unfazed: 'NEXT MONDAY: MY PHONE IS ALWAYS ON!' = the loop; laugh, tuba sting)
# -> the ending card (the sametha) ~2.7 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 2.70
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.40        # end card 'Series: Office Politics · Ep 13'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {9: 0.40}
HEAD_CUT = {}
SILENT = set()
DOWN, TLAPSE, CRKRING, BANG, LOCK = 3.00, 3.40, 2.80, 0.90, 2.80   # silent beats: the manager walks into his cabin, the door CLICKs shut
#   (IN A MEETING), 10:05 AM the SERVER DOWN alarm, Ramesh to the door + knock-knock; the time-lapse 10 AM -> 4:30 PM (the sign flips:
#   ON A CALL, LUNCH, DO NOT DISTURB; knock, knock, knock; Ramesh + Suresh fix it: SERVER UP); crickets + follow tap, then 6 PM: the
#   phone rings in the cabin (the director); the door BANGs open; the manager pushes his own door: BONK, LOCKED, his ID card is inside -> FAAAH
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "టీమ్! ఈ సోమవారం నుంచి... నా డోర్ ఎప్పుడూ ఓపెన్!", INTRO,
     "a big motivational Monday-morning speech, grand and generous like a politician; stress on ఎప్పుడూ ఓపెన్",
     "[grandly] టీమ్! ఈ సోమవారం నుంచి… [proudly] నా డోర్ ఎప్పుడూ ఓపెన్!"),                                   # 0 L1 (STAMP 'MY DOOR IS ALWAYS OPEN')
    ("manager", "ఏ ప్రాబ్లమ్ వచ్చినా... డైరెక్ట్‌గా నా దగ్గరికి రండి!", 0.35,
     "warm and generous, arms wide, the caring leader; stress on డైరెక్ట్‌గా",
     "[warmly] ఏ ప్రాబ్లమ్ వచ్చినా… [generously] డైరెక్ట్‌గా నా దగ్గరికి రండి!"),                                 # 1 L2 -> he walks into his cabin, CLICK, IN A MEETING
    ("ramesh", "సార్! సర్వర్ డౌన్ అయింది!", DOWN,
     "urgent and worried, knocking at the closed door; stress on సర్వర్ డౌన్",
     "[urgently] సార్! [worried] సర్వర్ డౌన్ అయింది!"),                                                            # 2 L3 (knock-knock)
    ("manager", "మీటింగ్‌లో ఉన్నా! తర్వాత రా!", 0.35,
     "from inside the cabin, irritated, not even looking up from his phone game, brushing him off; stress on తర్వాత",
     "[irritated] మీటింగ్‌లో ఉన్నా! [dismissively] తర్వాత రా!"),                                                 # 3 L4 (MEETING? 🎮) -> the time-lapse
    ("suresh", "సార్ డోర్ ఎప్పుడూ ఓపెనే... మనకు తప్ప!", TLAPSE,
     "innocent and helpful, genuinely admiring, as if stating a simple fact, no sarcasm; stress on మనకు తప్ప",
     "[innocently] సార్ డోర్ ఎప్పుడూ ఓపెనే… [helpfully] మనకు తప్ప!"),                                              # 4 L5 -> crickets, follow tap, 6 PM: the phone rings
    ("manager", "యస్ సార్... సారీ సార్... యస్ సార్!", CRKRING,
     "on the phone with his own big boss who is shouting at him: suddenly tiny, meek and scared, nodding fast; stress on సారీ సార్",
     "[meekly] యస్ సార్… [nervously] సారీ సార్… [quickly] యస్ సార్!"),                                             # 5 L6 (the director on the phone)
    ("manager", "రమేష్! సర్వర్ డౌన్ అయితే నాకెందుకు చెప్పలేదు?!", BANG,
     "bursting out of the cabin, angry, blaming Ramesh; stress on నాకెందుకు",
     "[angrily] రమేష్! [loudly] సర్వర్ డౌన్ అయితే నాకెందుకు చెప్పలేదు?!"),                                         # 6 L7 (needle-stop)
    ("ramesh", "సార్... ఆరుసార్లు మీ డోర్ కొట్టాను!", 0.35,
     "calm, tired, matter-of-fact; stress on ఆరుసార్లు",
     "[calmly] సార్… [flatly] ఆరుసార్లు మీ డోర్ కొట్టాను!"),                                                      # 7 L8 (KNOCKS x6 chip)
    ("manager", "కొట్టడం ఎందుకయ్యా? నా డోర్ ఎప్పుడూ ఓపెన్!", 0.35,
     "smug and preachy again, turning to push his own door to show how open it is; stress on ఎప్పుడూ ఓపెన్",
     "[smugly] కొట్టడం ఎందుకయ్యా? [proudly] నా డోర్ ఎప్పుడూ ఓపెన్!"),                                            # 8 L9 -> BONK: LOCKED, the card is inside -> FAAAH
    ("ramesh", "సార్... మాటలు కోటలు దాటుతాయి... కాళ్ళు గడప దాటవు!", LOCK,
     "to the camera, calm, dry and slow like a knife, quoting an old Telugu proverb; every word clear; stress on కోటలు and గడప",
     "[deadpan] సార్… [slowly] మాటలు కోటలు దాటుతాయ్… కాళ్ళు గడప దాటవు!"),                                        # 9 L10 PUNCH (the sametha) + FREEZE
    ("gopi", "మీ బాస్ డోర్ కూడా ఇలాగే ఓపెనా? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[playfully] మీ బాస్ డోర్ కూడా ఇలాగే ఓపెనా? [mischievously] Colleague ని tag చేయండి!"),                      # 10 L11 tag CTA
]
GROUPS = {"A": [0, 1, 2, 3], "B": [4, 9], "C": [10], "D": [5, 6, 7, 8]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who gives a big \"my door is always open\" Monday speech and then hides in his cabin all day, with a smooth, mature male voice",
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
