"""Ep 14: single-line Gemini retakes (listen.py / blind_check.py found them wrong in the batch takes):
  L5 (0-based 4): the batch take said 'వెయ్యి' / 'one thousand' points instead of వంద (a hundred). Take a (used first) was heard 'వన్ ద' / 'won the' in some runs
  cut from the mp4 -> takes c, d with a beat around వంద ("4c" direction); take c (chosen, vo/L4_raw.wav) heard వంద in 4 of 4 blind runs.
  L10 (0-based 9, Gopi): the batch take's 'Colleague' was heard 'ఒలిగ్ / అలీ' (no K) when cut from the mp4 -> takes a, b with a crisp K.
  Take a (chosen, vo/L9_raw.wav) heard 'కొలీగ్ ని ట్యాగ్ చేయండి' in 4/4 blind runs from the mix and the mp4.
Usage: python retake.py 4 [--tag a]  -> vo_retake/L<i><tag>_raw.wav (checked by listen.py with SRC=vo_retake and blind_check.py; the
chosen take is copied over vo/L<i>_raw.wav, the batch take kept in vo_orig/)."""
import os, sys
want = [a for a in sys.argv[1:] if a[:1].isdigit()]; tag = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else ""
sys.argv = [sys.argv[0], "--nobuild"]
exec(open("voices.py").read().split('if __name__ == "__main__":')[0])
FIX = {
 4: ("[desperately] అయితే… [grandly] లాస్ట్ క్వశ్చన్‌కి… వంద పాయింట్స్!",
     "desperate, then suddenly grand and pleased with his own idea; the number is వంద (VAN-da, ONE HUNDRED, 100) -- NOT వెయ్యి, NOT thousand; say వంద slowly and clearly; stress on వంద"),
 "4c": ("[desperately] అయితే… [grandly, slowly] లాస్ట్ క్వశ్చన్‌కి… వంద… పాయింట్స్!",
     "desperate, then grand and slow, savouring his idea; the number is వంద (VAN-da = 100, a full, open V and a clear N-D), with a small beat before and after it; NOT వెయ్యి, NOT 'one'; stress on వంద"),
 9: ("[playfully] మీ బాస్ కూడా ఇలాగే గెలుస్తారా? [mischievously] Colleague ని… tag చేయండి!",
     "a warm friend talking to the viewer, a small smile, no laugh before the words; బాస్ is BOSS (a clear S); Colleague is the English word KOL-eeg with a crisp K at the start, said clearly; a tiny beat, then tag చేయండి"),
}
os.makedirs("vo_retake", exist_ok=True)
for i in want:
    key = int(i) if i.isdigit() else i; i = int("".join(ch for ch in i if ch.isdigit()))
    it = item(i); it["say"], it["act"] = FIX[key]
    got = scenevoice.voice_batch([it], f"vo_retake_batch_{i}{tag}", {scenevoice.NAMES[LINES[i][0]]: GEMINI[LINES[i][0]]})
    for k, p in got.items(): os.replace(p, f"vo_retake/L{i}{tag}_raw.wav"); print("ok", i, tag, flush=True)
