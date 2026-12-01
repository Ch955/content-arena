"""Ep 8: fix the Gemini batch-A split bleeds (vo_orig -> vo), found by listen.py and confirmed by transcribing candidate cuts
(cand.py -> cand/check.json). The takes are contiguous slices of the batch answer, so moving a boundary is exact; every cut
sits in the middle of a pause (>= 0.24 s of silence, 3% of the peak).
  batch A (a chain shift): L2's 'మీట్స్ ఎక్స్‌పెక్టేషన్స్' had gone to L3's head; L3's 'ఒక్కడినే చేశాను' to L4's head; L4's 'అదే కదా మా
  ఎక్స్‌పెక్టేషన్' to L6's head; L6's 'ట్వో పర్సెంట్' to L7's head.
  (0-based: 1 = 1 + 2[:2.03]; 2 = 2[2.03:] + 3[:1.19]; 3 = 3[1.19:] + 5[:1.67]; 5 = 5[1.67:] + 6[:1.15]; 6 = 6[1.15:])"""
import wave, numpy as np
def rd(p):
    with wave.open(f"vo_orig/{p}_raw.wav") as w: return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16), w.getframerate()
def wr(p, parts):
    x = np.concatenate(parts)
    with wave.open(f"vo/{p}_raw.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(x.tobytes())
    print(p, round(len(x) / sr, 2))
A = {k: rd(f"L{k}")[0] for k in (1, 2, 3, 5, 6)}; sr = rd("L1")[1]
c = lambda s: int(s * sr)
wr("L1", [A[1], A[2][:c(2.03)]])
wr("L2", [A[2][c(2.03):], A[3][:c(1.19)]])
wr("L3", [A[3][c(1.19):], A[5][:c(1.67)]])
wr("L5", [A[5][c(1.67):], A[6][:c(1.15)]])
wr("L6", [A[6][c(1.15):]])
