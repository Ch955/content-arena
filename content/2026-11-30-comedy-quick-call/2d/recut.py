"""Ep 6: fix the one Gemini batch-A split bleed (vo_orig -> vo), found by listen.py and confirmed by transcribing candidate cuts
(cand.py -> cand/check.json). The takes are contiguous slices of the batch answer, so moving a boundary is exact; the cut sits in
a pause (0.25 s of silence, 3% of the peak).
  batch A: L4 'వన్ మోర్ స్మాల్ పాయింట్…' had gone to L6's head.  (0-based: 3 = 3 + 5[:1.92]; 5 = 5[1.92:])"""
import wave, numpy as np
def rd(p):
    with wave.open(f"vo_orig/{p}_raw.wav") as w: return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16), w.getframerate()
def wr(p, parts):
    x = np.concatenate(parts)
    with wave.open(f"vo/{p}_raw.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(x.tobytes())
    print(p, round(len(x) / sr, 2))
A = {k: rd(f"L{k}")[0] for k in (3, 5)}; sr = rd("L3")[1]
c = lambda s: int(s * sr)
wr("L3", [A[3], A[5][:c(1.92)]])
wr("L5", [A[5][c(1.92):]])
