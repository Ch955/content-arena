"""Ep 15: fix the Gemini batch-A split bleed (vo_orig -> vo), found by listen.py and confirmed by transcribing candidate cuts
(cand.py -> cand/check.json). The takes are contiguous slices of the batch answer, so moving a boundary is exact; the cut
sits in the middle of a pause (1.37-1.73 s of L3's raw take, 3% of the peak).
  batch A: L2's 'AC కూడా బంద్!' had gone to the head of L3 (Suresh).  (0-based: 1 = 1 + 2[:1.55]; 2 = 2[1.55:])"""
import os, shutil, wave, numpy as np
os.makedirs("vo_orig", exist_ok=True)
for k in (1, 2):
    if not os.path.exists(f"vo_orig/L{k}_raw.wav"): shutil.copy(f"vo/L{k}_raw.wav", f"vo_orig/L{k}_raw.wav")
def rd(p):
    with wave.open(f"vo_orig/{p}_raw.wav") as w: return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16), w.getframerate()
def wr(p, parts):
    x = np.concatenate(parts)
    with wave.open(f"vo/{p}_raw.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(x.tobytes())
    print(p, round(len(x) / sr, 2))
A = {k: rd(f"L{k}")[0] for k in (1, 2)}; sr = rd("L1")[1]
c = lambda s: int(s * sr)
gap = np.zeros(c(0.25), np.int16)   # L2's natural beat before 'AC'
wr("L1", [A[1], gap, A[2][:c(1.55)]])
wr("L2", [A[2][c(1.55):]])
