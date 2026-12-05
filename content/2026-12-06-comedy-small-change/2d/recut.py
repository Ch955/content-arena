"""Ep 10: fix the Gemini batch-A split bleed (vo_orig -> vo), found by listen.py and confirmed by transcribing candidate cuts
(cand.py -> cand/check.json). The takes are contiguous slices of the batch answer, so moving a boundary is exact; the cut
sits in the middle of a pause (4.90-5.16 s of L1's raw take, 3% of the peak).
  batch A: L3's 'నో ఎక్స్‌క్యూసెస్!' had gone to the tail of L2.  (0-based: 1 = 1[:5.03]; 2 = 1[5.03:] + 2)"""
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
wr("L1", [A[1][:c(5.03)]])
wr("L2", [A[1][c(5.03):], A[2]])
