"""Ep 12: single-line Gemini retakes (listen.py / sametha_check.py found them unclear in the batch takes):
  L11 (0-based 10) the SAMETHA: the batch take said 'అడుగు సయి తొక్కనేల' / 'హాడ్స్ తొక్కనేల' -> అడుసు as its own clear word.
  L9 (0-based 8, added later): the batch take was heard as 'మార్చేశారా?' (a question) -> a flat statement ending on మార్చేశా.
  (Takes b, c were made when the sametha was still 0-based 8, before two lines were added: vo_retake/L8b, L8c = the sametha.
  Take c is the chosen one, copied to vo/L10_raw.wav; the batch take is vo_orig/L8_raw.wav.)
Usage: python retake.py 10 [--tag a]  -> vo_retake/L<i><tag>_raw.wav (checked by listen.py with SRC=vo_retake and sametha_check.py; the
chosen take is copied over vo/L<i>_raw.wav, the batch take kept in vo_orig/)."""
import os, sys
want = [int(a) for a in sys.argv[1:] if a.isdigit()]; tag = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else ""
sys.argv = [sys.argv[0], "--nobuild"]
exec(open("voices.py").read().split('if __name__ == "__main__":')[0])
FIX = {
 8: ("[tiredly] సార్… [flatly] అంతా… పాత బ్లూకే మార్చేశా.",
     "5 AM, exhausted, a flat tired statement (NOT a question, the voice goes down at the end); the last word is మార్చేశా (maar-che-shaa, 'I changed it'), ending on శా with nothing after it; stress on పాత బ్లూకే"),
 10: ("[deadpan] సార్… [slowly] అడుసు… తొక్కనేల… కాలు కడగనేల!",
     "to the camera, tired after an all-nighter, calm, dry and slow, quoting an old Telugu proverb; the first word is అడుసు (a-ḍu-SU, 'mud') -- hiss the S of the last syllable SU clearly, it is NOT అడుగు (step); a small beat after అడుసు; then తొక్కనేల, కాలు కడగనేల; stress on అడుసు and కడగనేల"),
 11: ("[playfully] మీ బాస్ కూడా చిన్న మార్పు… అంటారా? [mischievously] Colleague ని tag చేయండి!",
     "laughing with the viewer, then a cheeky nudge; say చిన్న మార్పు clearly; say Colleague and tag clearly, not rushed"),
}
os.makedirs("vo_retake", exist_ok=True)
for i in want:
    it = item(i); it["say"], it["act"] = FIX[i]
    got = scenevoice.voice_batch([it], f"vo_retake_batch_{i}{tag}", {scenevoice.NAMES[LINES[i][0]]: GEMINI[LINES[i][0]]})
    for k, p in got.items(): os.replace(p, f"vo_retake/L{i}{tag}_raw.wav"); print("ok", i, tag, flush=True)
