"""Ep 15: single-line Gemini retakes (kept ready; NOT needed this episode: after recut.py fixed batch A's bleed, listen.py heard every
line word for word and blind_check.py heard the sametha right 3/3 alone and 6/6 cut from the final mp4).
Usage: python retake.py 8 [--tag a]  -> vo_retake/L<i><tag>_raw.wav (add the line's new [say, act] to FIX first; check it with listen.py
(SRC=vo_retake) and blind_check.py; copy the chosen take over vo/L<i>_raw.wav and keep the batch take in vo_orig/)."""
import os, sys
want = [a for a in sys.argv[1:] if a[:1].isdigit()]; tag = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else ""
sys.argv = [sys.argv[0], "--nobuild"]
exec(open("voices.py").read().split('if __name__ == "__main__":')[0])
FIX = {}   # i -> (say with [tags], act)
os.makedirs("vo_retake", exist_ok=True)
for i in want:
    key = int(i) if i.isdigit() else i; i = int("".join(ch for ch in i if ch.isdigit()))
    it = item(i); it["say"], it["act"] = FIX[key]
    got = scenevoice.voice_batch([it], f"vo_retake_batch_{i}{tag}", {scenevoice.NAMES[LINES[i][0]]: GEMINI[LINES[i][0]]})
    for k, p in got.items(): os.replace(p, f"vo_retake/L{i}{tag}_raw.wav"); print("ok", i, tag, flush=True)
