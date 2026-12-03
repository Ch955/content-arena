"""Office Politics Ep 10 'వర్క్ ఫ్రమ్ ఆఫీస్!' (our own script; 2D animated, FLAT; built on Ep 9's voices.py): voices for the manager
(Algieba), Ramesh (Sadachbia), Suresh (Achird) and Gopi (Puck), all Gemini (ElevenLabs is out of credits).

Lean: the 10 lines go in THREE Gemini batch requests (scenevoice allows <= 2 voices and <= 8 lines per request):
  A  manager + Ramesh : L1 L2 L3 L5 L6 L8      (0-based 0 1 2 4 5 7)
  B  Suresh + Ramesh  : L4 L7 L9 (the punch)   (0-based 3 6 8)
  C  Gopi             : L10                     (0-based 9)
Every take is checked with listen.py (the Gemini listener); batch bleeds are re-cut with recut.py.
Speed: plain Gemini x1.15 for every line (owner, 12 Nov 2026), no extra per-line speed-up.
`python voices.py` voices what's missing and builds; `python voices.py --build` only rebuilds vo/L*.wav + timeline.json."""
import json, os, re, subprocess, sys, wave
import numpy as np

FPS = 30
INTRO = 1.40       # silent: Ramesh + Suresh hurry into the meeting room for the 9:00 AM call; the wall screen: the manager's tile, camera OFF
SILENCE = 0.30     # all sound out after the freeze (never cut)
# the punch block after L9 (series rule): record scratch + FREEZE at +0.1 (0.4 s) -> 0.3 s silence -> ~2.0 s reaction (the cooker on the
# screen whistles back, 'the client answers'; the manager fakes a frozen screen, 'connection unstable', then LEFT THE MEETING; the
# moustache droops; whistle, glitch, sad trombone, tuba sting, laugh) -> the ending card ~2.7 s -> Gopi
FRZ_OFF, FRZ_D, REACT, CARD = 0.10, 0.40, 2.00, 2.70
PUNCH_BLOCK = FRZ_OFF + FRZ_D + SILENCE + REACT + CARD
TAIL = 1.40        # end card 'Series: Office Politics · Ep 10'
SPEED = 1.15
FIT = {}           # never above the plain x1.15
PMAX, PMAX_LINE = 0.20, {8: 0.40}
HEAD_CUT = {}
SILENT = set()
LINES = [  # (who, subtitle text, gap before, acting direction, spoken text with [tags])  -- from script.json
    ("manager", "గుడ్ మార్నింగ్ టీమ్! ఈ రోజు నుండి... ఫైవ్ డేస్ వర్క్ ఫ్రమ్ ఆఫీస్!", INTRO,
     "on a video call, firm and grand like announcing a big new rule; stress on ఫైవ్ డేస్",
     "[firmly] గుడ్ మార్నింగ్ టీమ్! [grandly] ఈ రోజు నుండి… ఫైవ్ డేస్ వర్క్ ఫ్రమ్ ఆఫీస్!"),                   # 0 L1 (5 DAYS WFO stamp, needle-stop, eye twitch)
    ("ramesh", "ఫైవ్ డేస్ ఆ?! సార్, మియాపూర్ నుండి రోజూ... రెండు గంటల ట్రాఫిక్!", 1.30,
     "explodes in disbelief, then a tired, desperate complaint; stress on ఫైవ్ డేస్ and రెండు గంటల",
     "[shocked] ఫైవ్ డేస్ ఆ?! [desperately] సార్, మియాపూర్ నుండి రోజూ… రెండు గంటల ట్రాఫిక్!"),                 # 1 L2 (DHOOM, horns, 2 HRS chip)
    ("manager", "నో ఎక్స్‌క్యూసెస్! ఆఫీస్‌లో ఉంటేనే... కల్చర్! ప్రొడక్టివిటీ!", 0.40,
     "strict and preachy, like a motivational speaker; stress on కల్చర్ and ప్రొడక్టివిటీ",
     "[strictly] నో ఎక్స్‌క్యూసెస్! [preachy] ఆఫీస్‌లో ఉంటేనే… కల్చర్! ప్రొడక్టివిటీ!"),                       # 2 L3 (OFFICE = CULTURE chip)
    ("suresh", "సార్... మరి మీ కెమెరా ఆఫ్‌లో ఉంది... మీరు ఎక్కడున్నారు?", 0.45,
     "innocent and polite, genuinely curious, no sarcasm; stress on కెమెరా ఆఫ్ and ఎక్కడ",
     "[innocently] సార్… మరి మీ కెమెరా ఆఫ్‌లో ఉంది… [curiously] మీరు ఎక్కడున్నారు?"),                          # 3 L4 (CAMERA OFF chip)
    ("manager", "నేనా? క్లయింట్ మీటింగ్‌లో ఉన్నా... చాలా బిజీ!", 0.40,
     "a little caught off guard, then smooth and self-important; stress on క్లయింట్ and బిజీ",
     "[caught off guard] నేనా? [importantly] క్లయింట్ మీటింగ్‌లో ఉన్నా… చాలా బిజీ!"),                          # 4 L5 (-> the COOKER WHISTLE through his mic)
    ("manager", "అది... అది క్లయింట్ ఆఫీస్‌లో... కాఫీ మెషిన్ సౌండ్!", 1.50,
     "flustered and fast, inventing an excuse on the spot, then over-confident; stress on కాఫీ మెషిన్",
     "[flustered] అది… అది క్లయింట్ ఆఫీస్‌లో… [overconfidently] కాఫీ మెషిన్ సౌండ్!"),                            # 5 L6 (crickets, follow tap)
    ("suresh", "సార్, ఒక్కసారి కెమెరా ఆన్ చేయండి... క్లయింట్ ఆఫీస్ చూస్తాం!", 1.90,
     "eager and excited, over-helpful, like a kid who wants to see; stress on కెమెరా ఆన్ and చూస్తాం",
     "[eagerly] సార్, ఒక్కసారి కెమెరా ఆన్ చేయండి… [excitedly] క్లయింట్ ఆఫీస్ చూస్తాం!"),                        # 6 L7 (-> the manager clicks CAMERA ON by mistake -> FAAAH)
    ("manager", "ఇ... ఇది నా హోమ్ ఆఫీస్! మేనేజర్లకి... హైబ్రిడ్ పాలసీ!", 2.10,
     "caught, stammering at first, then recovering smugly as if it were an official rule; stress on హోమ్ ఆఫీస్ and హైబ్రిడ్",
     "[stammering] ఇ… ఇది నా హోమ్ ఆఫీస్! [smugly] మేనేజర్లకి… హైబ్రిడ్ పాలసీ!"),                                # 7 L8 (rimshot)
    ("ramesh", "సరే సార్... ఒక్క డౌట్... మీ క్లయింట్... కుక్కర్ ఆ?", 1.20,
     "to the camera, calm and innocent-sounding, a slow knife; stress on క్లయింట్ and కుక్కర్",
     "[deadpan] సరే సార్… ఒక్క డౌట్… [dramatic pause] మీ క్లయింట్… [innocently] కుక్కర్ ఆ?"),                    # 8 L9 PUNCH + FREEZE
    ("gopi", "మీ మేనేజర్ కూడా 'క్లయింట్ మీటింగ్'లో ఉంటారా? Colleague ని tag చేయండి!", PUNCH_BLOCK,
     "laughing with the viewer, then a cheeky nudge (clear, not a whisper); say Colleague and tag clearly",
     "[playfully] మీ మేనేజర్ కూడా క్లయింట్ మీటింగ్‌లో ఉంటారా? [mischievously] Colleague ని tag చేయండి!"),       # 9 L10 tag CTA
]
GROUPS = {"A": [0, 1, 2, 4, 5, 7], "B": [3, 6, 8], "C": [9]}

sys.path.insert(0, os.path.join(os.environ.get("CONTENT_ARENA", "/home/user/content-arena"), "src"))
from content_arena import scenevoice
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*")
GEMINI = {"gopi": "Puck", "ramesh": "Sadachbia", "manager": "Algieba", "suresh": "Achird"}
scenevoice.NAMES.update({"ramesh": "Ramesh", "manager": "Manager", "suresh": "Suresh"})
scenevoice.PERSONA.update({
    "gopi": "Gopi, a warm young Telugu narrator talking straight to the viewer like a close friend",
    "ramesh": "Ramesh, a cool, innocent-looking Telugu office employee in his late 20s, the sarcastic hero, with a lively, youthful male voice",
    "manager": "the Manager, a smug, smooth Telugu office manager of about 45 on a video call, who orders the team back to the office five days a week while he himself secretly works from home, with a smooth, mature male voice",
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
