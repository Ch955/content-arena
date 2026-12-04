"""Office Politics Ep 11 'క్లయింట్ డెమో!' (our own script; 2D animated, FLAT; Ep 10's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits).

Lean: the 10 lines go in FOUR Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request; smaller
batches bleed less):
  A  manager + Ramesh : L1 L2 L3 L4 L5         (0-based 0 1 2 3 4)
  B  Suresh + Ramesh  : L6 L9 (the sametha)    (0-based 5 8)
  C  Gopi             : L10                     (0-based 9)
  D  manager          : L7 L8                   (0-based 6 7)
Every take is checked with listen.py (the Gemini listener); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.00       # in the action: 9:00 PM, the US client's call on the wall screen; the manager pulls Ramesh's laptop over to himself
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L9 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (a cracked
# drum 'dhum-dhum-THWACK' = the sametha's maddela; the DEMO REPORT card; the manager sheepishly presses CAPS LOCK; Suresh laughs,
# high five; sad trombone, tuba sting, laugh) -> the ending card (the sametha) ~2.7 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 2.70
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.40        # end card 'Series: Office Politics · Ep 11'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {8: 0.40}
HEAD_CUT = {}
SILENT = set()
SHARE, LOGIN, CRK, TAKE = 1.50, 1.60, 1.90, 2.70   # silent beats: the wrong screen share; the login fails; crickets + follow tap; FAAAH -> the client asks for Ramesh -> demo live
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "రమేష్, పక్కకి జరుగు! క్లయింట్ డెమో... నేనే ఇస్తా!", INTRO,
     "bossy and grand, pulling the laptop away from a junior; stress on నేనే",
     "[bossily] రమేష్, పక్కకి జరుగు! [grandly] క్లయింట్ డెమో… నేనే ఇస్తా!"),                                  # 0 L1 (stamp 'DEMO BY: MANAGER')
    ("ramesh", "సార్, ఒక్కసారి... ప్రాక్టీస్ చేద్దామా?", 0.35,
     "polite but worried, a careful suggestion; stress on ప్రాక్టీస్",
     "[worried] సార్, ఒక్కసారి… [carefully] ప్రాక్టీస్ చేద్దామా?"),                                              # 1 L2
    ("manager", "ప్రాక్టీస్ ఆ? నాకు ఇరవై ఏళ్ళ ఎక్స్‌పీరియన్స్!", 0.35,
     "offended and proud, dismissive laugh in the voice; stress on ఇరవై ఏళ్ళ",
     "[scoffing] ప్రాక్టీస్ ఆ? [proudly] నాకు ఇరవై ఏళ్ళ ఎక్స్‌పీరియన్స్!"),                                       # 2 L3 (20 YRS EXP chip) -> SHARE SCREEN: the cricket score
    ("manager", "అది... అది కొత్త ఫీచర్!", SHARE,
     "caught, flustered, inventing an excuse on the spot; stress on కొత్త ఫీచర్",
     "[flustered] అది… అది కొత్త ఫీచర్!"),                                                                      # 3 L4 -> the login fails, LOCKED
    ("manager", "ఈ ల్యాప్‌టాప్ స్లో! Wi-Fi వీక్! మౌస్ కూడా పని చేయట్లేదు!", LOGIN,
     "irritated, blaming everything fast, slapping the table; stress on స్లో, వీక్ and మౌస్",
     "[irritated] ఈ ల్యాప్‌టాప్ స్లో! Wi-Fi వీక్! [annoyed] మౌస్ కూడా పని చేయట్లేదు!"),                         # 4 L5 (three chips: SLOW / WEAK / DEAD)
    ("suresh", "సార్... Wi-Fi ఫుల్ ఉంది... మీ Caps Lock ఆన్‌లో ఉంది!", 0.40,
     "innocent and helpful, genuinely trying to help, no sarcasm; say Wi-Fi and Caps Lock clearly in English",
     "[innocently] సార్… Wi-Fi ఫుల్ ఉంది… [helpfully] మీ Caps Lock ఆన్‌లో ఉంది!"),                                # 5 L6 -> crickets, follow tap
    ("manager", "అయితే... ఇది రమేష్ కోడ్‌లో బగ్!", CRK,
     "pointing a finger, shamelessly shifting the blame, loud and certain; stress on రమేష్ and బగ్",
     "[defensively] అయితే… [accusingly] ఇది రమేష్ కోడ్‌లో బగ్!"),                                                # 6 L7 -> FAAAH; the client: 'Can Ramesh do the demo?'; Ramesh: demo live
    ("manager", "చూశారా? నా టీమ్... నా ట్రైనింగ్!", TAKE,
     "instantly smug again, taking credit with a proud chest; stress on నా ట్రైనింగ్",
     "[smugly] చూశారా? [proudly] నా టీమ్… నా ట్రైనింగ్!"),                                                      # 7 L8 (rimshot)
    ("ramesh", "సార్... ఆడలేక... మద్దెల ఓడు అన్నట్టుంది!", 1.10,
     "to the camera, calm, dry and slow like a knife, every word of the old proverb clear; stress on ఆడలేక and మద్దెల ఓడు",
     "[deadpan] సార్… [slowly] ఆడలేక… మద్దెల ఓడు అన్నట్టుంది!"),                                                 # 8 L9 PUNCH (the sametha) + FREEZE
    ("gopi", "మీ ఆఫీస్‌లో కూడా 'Wi-Fi వీక్' బాస్ ఉన్నారా? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[playfully] మీ ఆఫీస్‌లో కూడా Wi-Fi వీక్ బాస్ ఉన్నారా? [mischievously] Colleague ని tag చేయండి!"),          # 9 L10 tag CTA
]
GROUPS = {"A": [0, 1, 2, 3, 4], "B": [5, 8], "C": [9], "D": [6, 7]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who grabs the client demo to show off, fails at it and blames everything but himself, with a smooth, mature male voice",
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
