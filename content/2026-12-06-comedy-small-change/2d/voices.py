"""Office Politics Ep 12 'చిన్న మార్పు!' (our own script; 2D animated, FLAT; Ep 11's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits).

Lean: the 12 lines go in FIVE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request; smaller
batches bleed less):
  A  manager + Ramesh : L1 L2 L3 L4 L5         (0-based 0 1 2 3 4)
  B  Suresh + Ramesh  : L6 L11 (the sametha)   (0-based 5 10)
  C  Gopi             : L12                     (0-based 11)
  D  manager          : L7 L10                  (0-based 6 9)
  E  manager + Ramesh : L8 L9 (the time-lapse)  (0-based 7 8)  -- added after the first build ran 41 s (target 45-50)
Every take is checked with listen.py (the Gemini listener) and the sametha with sametha_check.py; bad takes are retaken
one line at a time (retake.py); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.00       # in the action: 10:58 PM, the night before the release; the team is packing up, the manager walks in
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L11 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (a shoe
# SPLOSHes into a mud puddle, a bucket of water SPLASHes it clean = the sametha; the SMALL CHANGE REPORT card; the manager's
# finger goes up again: 'one more small change...?' = the loop; sad trombone, tuba sting, laugh) -> the ending card (the
# sametha) ~2.7 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 2.70
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.40        # end card 'Series: Office Politics · Ep 12'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {10: 0.40}
HEAD_CUT = {}
SILENT = set()
CHG, CRK, TL1, TL2, UNDO = 2.40, 1.90, 2.00, 1.20, 1.30   # silent beats: Ramesh types the change -> the button VANISHES, 37 tests fail; crickets + follow tap;
#   FAAAH -> the time-lapse to 2 AM (colours cycle, tests keep failing); the time-lapse to 5 AM; UNDO -> blue again, ALL TESTS PASS (ta-daa)
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "ఆగండి! రిలీజ్ ముందు... ఒక్క చిన్న మార్పు!", INTRO,
     "bursting in at night, bossy and casual at once, as if it is nothing; stress on ఒక్క చిన్న",
     "[bossily] ఆగండి! [casually] రిలీజ్ ముందు… ఒక్క చిన్న మార్పు!"),                                            # 0 L1 (STAMP 'JUST ONE SMALL CHANGE')
    ("manager", "ఈ బటన్... బ్లూ వద్దు, ఆరెంజ్ చేయండి!", 0.35,
     "pointing at the screen, very sure of his taste; say బ్లూ and ఆరెంజ్ clearly; stress on ఆరెంజ్",
     "[confidently] ఈ బటన్… బ్లూ వద్దు, [proudly] ఆరెంజ్ చేయండి!"),                                               # 1 L2 (chip BLUE -> ORANGE)
    ("ramesh", "సార్, రేపే రిలీజ్... ఇప్పుడు ముట్టుకుంటే రిస్క్!", 0.35,
     "polite but worried, a careful warning; stress on రేపే and రిస్క్",
     "[worried] సార్, రేపే రిలీజ్… [carefully] ఇప్పుడు ముట్టుకుంటే రిస్క్!"),                                    # 2 L3
    ("manager", "రెండు నిమిషాల పని! ఏం కాదు!", 0.35,
     "dismissive, waving it away, overconfident; stress on రెండు నిమిషాల",
     "[dismissively] రెండు నిమిషాల పని! [confidently] ఏం కాదు!"),                                               # 3 L4 (chip 2 MINUTES) -> the change: the button vanishes, TESTS FAIL
    ("manager", "ఏంటి?! బటన్ ఎక్కడికి పోయింది?!", CHG,
     "shocked and confused, staring at the screen; stress on ఎక్కడికి",
     "[shocked] ఏంటి?! [confused] బటన్ ఎక్కడికి పోయింది?!"),                                                     # 4 L5
    ("suresh", "సార్... బటన్ ఉంది... బ్యాక్‌గ్రౌండ్ కూడా ఆరెంజే కదా!", 0.40,
     "innocent and helpful, genuinely explaining, no sarcasm; say బటన్ and బ్యాక్‌గ్రౌండ్ clearly; stress on ఆరెంజే",
     "[innocently] సార్… బటన్ ఉంది… [helpfully] బ్యాక్‌గ్రౌండ్ కూడా ఆరెంజే కదా!"),                              # 5 L6 -> crickets, follow tap
    ("manager", "అయితే బ్యాక్‌గ్రౌండ్ మార్చండి! ఈ రాత్రి ఎవరూ ఇంటికి వెళ్ళొద్దు!", CRK,
     "loud and bossy, digging the hole deeper, giving an order; stress on ఎవరూ ఇంటికి",
     "[bossily] అయితే బ్యాక్‌గ్రౌండ్ మార్చండి! [loudly] ఈ రాత్రి ఎవరూ ఇంటికి వెళ్ళొద్దు!"),                    # 6 L7 -> FAAAH; the all-night time-lapse
    ("manager", "పింక్ ట్రై చేయండి... లేదా పర్పుల్!", TL1,
     "2 AM, sipping coffee, totally relaxed while the team suffers, inventing new colours like a fashion designer; stress on పింక్ and పర్పుల్",
     "[casually] పింక్ ట్రై చేయండి… [excitedly] లేదా పర్పుల్!"),                                                 # 7 L8 (2 AM, in the time-lapse; chip PINK? PURPLE?)
    ("ramesh", "సార్... అంతా పాత బ్లూకే మార్చేశా!", TL2,
     "5 AM, exhausted and sleepy, but relieved, flatly reporting; stress on పాత బ్లూకే",
     "[tiredly] సార్… [flatly] అంతా పాత బ్లూకే మార్చేశా!"),                                                      # 8 L9 (5 AM: UNDO -> blue again, ALL TESTS PASS)
    ("manager", "చూశారా? బ్లూనే బెస్ట్... నా ఐడియా!", UNDO,
     "instantly smug, taking credit for the colour he wanted gone, proud chest; stress on నా ఐడియా",
     "[smugly] చూశారా? బ్లూనే బెస్ట్… [proudly] నా ఐడియా!"),                                                     # 9 L10 (rimshot)
    ("ramesh", "సార్... అడుసు తొక్కనేల... కాలు కడగనేల!", 1.10,
     "to the camera, tired after the all-nighter, calm, dry and slow like a knife, quoting an old Telugu proverb; every word clear; stress on అడుసు and కడగనేల",
     "[deadpan] సార్… [slowly] అడుసు తొక్కనేల… కాలు కడగనేల!"),                                                  # 10 L11 PUNCH (the sametha) + FREEZE
    ("gopi", "మీ బాస్ కూడా 'చిన్న మార్పు' అంటారా? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say చిన్న మార్పు, Colleague and tag clearly",
     "[playfully] మీ బాస్ కూడా చిన్న మార్పు అంటారా? [mischievously] Colleague ని tag చేయండి!"),               # 11 L12 tag CTA
]
GROUPS = {"A": [0, 1, 2, 3, 4], "B": [5, 10], "C": [11], "D": [6, 9], "E": [7, 8]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 who orders a \"small change\" the night before a release, breaks everything and keeps the team all night, with a smooth, mature male voice",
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
