"""Ep 15: on a 429 (free-tier rate limit) the listener now WAITS and retries the same strong model (no fall-back to the
flash-lite models, which write romanized Telugu and made Ep 14's last check weaker); a small sleep follows every request.
Ep 4 (credit stealing): lines + the non-verbal laugh-cry take. Ep 2 notes: Check takes with the Gemini listener, SEVERAL CLIPS PER REQUEST (credits are low): every clip goes in as its own
audio part, labelled 'Clip N', and the listener returns one transcript per clip as JSON. Lines are compared with their
text (Telugu letters + Latin words, like stt_check.py); FAAAH/chorus takes are described.
Usage: python listen.py lines [i ...] | python listen.py takes  -> listen.json"""
import base64, difflib, json, os, re, subprocess, sys, time, glob
import requests
src = open("voices.py").read(); a = src.index("FPS = 30"); ns = {}
exec(src[a:src.index("\n]\n", a) + 3], ns); LINES = ns["LINES"]
TAGS = re.compile(r"\[[^\]]{1,40}\]\s*"); norm = lambda s: re.sub(r"[^ఀ-౿a-z]", "", s.lower())
API = "https://generativelanguage.googleapis.com/v1beta/models"
MODELS = ("gemini-3-flash-preview", "gemini-3.5-flash", "gemini-flash-latest")   # strong listeners only (Ep 15)

def b64(path):
    small = "/tmp/_l16k.wav"; subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-ac", "1", "-ar", "16000", small], check=True)
    return base64.b64encode(open(small, "rb").read()).decode()

def ask(paths, q):
    parts = []
    for n, p in enumerate(paths, 1): parts += [{"text": f"Clip {n}:"}, {"inlineData": {"mimeType": "audio/wav", "data": b64(p)}}]
    parts.append({"text": q})
    body = {"contents": [{"role": "user", "parts": parts}], "generationConfig": {"responseMimeType": "application/json"}}
    for rnd in range(6):
        for m in MODELS:
            for tries in range(4):
                try: r = requests.post(f"{API}/{m}:generateContent", json=body, timeout=180)
                except requests.RequestException as e: print("  ", m, e.__class__.__name__, flush=True); time.sleep(10); continue
                if r.status_code == 200:
                    try:
                        t = " ".join(x.get("text", "") for x in r.json()["candidates"][0]["content"]["parts"] if not x.get("thought")).strip()
                        time.sleep(6)   # pace the free tier
                        return m, json.loads(t)
                    except (KeyError, IndexError, ValueError) as e: print("  ", m, "bad answer", e, flush=True); break
                print("  ", m, r.status_code, flush=True)
                if r.status_code == 429 and "PerDay" not in r.text: time.sleep(35); continue   # per-minute limit: wait, same model
                break
        time.sleep(30)
    raise RuntimeError("no listener")

res = json.load(open("listen.json")) if os.path.exists("listen.json") else {}
mode = sys.argv[1] if len(sys.argv) > 1 else "lines"
if mode == "lines":
    idx = [int(x) for x in sys.argv[2:]] or list(range(len(LINES)))
    for k in range(0, len(idx), 15):
        grp = idx[k:k + 15]
        m, ans = ask([f"{os.environ.get('SRC', 'vo')}/L{i}_raw.wav" for i in grp],
                     f"There are {len(grp)} clips. Transcribe exactly what is spoken in EACH clip (Telugu in Telugu script, English words in Latin letters). "
                     "Also note if a clip contains a second speaker, words from another line, or someone reading out instructions. "
                     'Reply as JSON: {"1": {"text": "...", "issue": "none or a short note"}, "2": ...}')
        if isinstance(ans, list):
            print("  (list answer)", json.dumps(ans, ensure_ascii=False)[:300])
            ans = {str(k): (list(v.values())[0] if isinstance(v, dict) and len(v) == 1 and isinstance(list(v.values())[0], dict) else v) for k, v in enumerate(ans, 1)}
        for n, i in enumerate(grp, 1):
            a_ = ans.get(str(n), {}); heard = a_.get("text", "") if isinstance(a_, dict) else str(a_)
            exp = TAGS.sub("", LINES[i][4]).strip(); sim = difflib.SequenceMatcher(None, norm(heard), norm(exp)).ratio()
            res[f"L{i}"] = {"expected": exp, "heard": heard, "issue": a_.get("issue") if isinstance(a_, dict) else None, "sim": round(sim, 2), "by": m}
            print(f"L{i} [{m}] sim={sim:.2f} issue={res[f'L{i}']['issue']}\n  exp: {exp}\n  got: {heard}", flush=True)
        json.dump(res, open("listen.json", "w"), ensure_ascii=False, indent=1)
else:
    paths = [os.environ.get("SRC", "vo") + "/ramesh_react_raw.wav"]
    m, ans = ask(paths, f"There is {len(paths)} short vocal clip. Say what is heard: any real words (Telugu or English), how many voices, "
                 "whether it is a NON-VERBAL comic sob/cry that turns into laughter (no words), or something else (speech, instructions read aloud, noise). "
                 'Reply as JSON: {"1": {"heard": "...", "kind": "LAUGH-CRY|SPEECH|OTHER", "words": "any words heard or none", "clean": true/false, "note": "..."}}')
    for n, p in enumerate(paths, 1):
        res[p] = ans.get(str(n)); print(p, "->", res[p], flush=True)
    json.dump(res, open("listen.json", "w"), ensure_ascii=False, indent=1)
