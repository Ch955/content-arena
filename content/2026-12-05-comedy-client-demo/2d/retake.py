"""Ep 11: single-line Gemini retakes (listen.py found them unclear in the batch takes):
  L5 (0-based 4): 'ల్యాప్‌టాప్ స్లో' was heard as 'ల్యాప్‌టాప్‌లో'  -> a beat between ల్యాప్‌టాప్ and స్లో
  L9 (0-based 8) the SAMETHA: 'మద్దెల ఓడు అన్నట్టుంది' was heard as 'మధ్యలోడు ఉన్నట్టుంది' -> two clear words, a hair of a pause
  L10 (0-based 9) Gopi: same words + 'బాస్' was swallowed (3 takes) -> his line now says 'Wi-Fi వీక్ బాస్' instead (the sametha stays in
     the punch + the ending card)
Usage: python retake.py 4 8 9 [--tag a]  -> vo_retake/L<i><tag>_raw.wav (checked by listen.py with SRC=vo_retake; the chosen take is
copied over vo/L<i>_raw.wav, the batch take kept in vo_orig/)."""
import os, sys
want = [int(a) for a in sys.argv[1:] if a.isdigit()]; tag = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else ""
sys.argv = [sys.argv[0], "--nobuild"]
exec(open("voices.py").read().split('if __name__ == "__main__":')[0])
FIX = {
 4: ("[irritated] ఈ ల్యాప్‌టాప్… స్లో! [irritated] Wi-Fi… వీక్! [annoyed] మౌస్ కూడా పని చేయట్లేదు!",
     "irritated, blaming everything, a tiny beat before each complaint; say స్లో (the English word slow) clearly as its own word; stress on స్లో, వీక్ and మౌస్"),
 8: ("[deadpan] సార్… [slowly] ఆడలేక… మద్దెల… ఓడు అన్నట్టుంది!",
     "to the camera, calm, dry and slow like a knife, quoting an old Telugu proverb; pronounce మద్దెల (mad-de-la, a drum) and ఓడు (oo-du) as two separate clear words, and అన్నట్టుంది starting with అ; stress on ఆడలేక and మద్దెల ఓడు"),
 9: ("[playfully] మీ ఆఫీస్‌లో కూడా… Wi-Fi వీక్ బాస్ ఉన్నారా? [mischievously] Colleague ని tag చేయండి!",
     "laughing with the viewer, then a cheeky nudge; say Wi-Fi వీక్ and బాస్ (boss) clearly; say Colleague and tag clearly"),
}
os.makedirs("vo_retake", exist_ok=True)
for i in want:
    it = item(i); it["say"], it["act"] = FIX[i]
    got = scenevoice.voice_batch([it], f"vo_retake_batch_{i}{tag}", {scenevoice.NAMES[LINES[i][0]]: GEMINI[LINES[i][0]]})
    for k, p in got.items(): os.replace(p, f"vo_retake/L{i}{tag}_raw.wav"); print("ok", i, tag, flush=True)
