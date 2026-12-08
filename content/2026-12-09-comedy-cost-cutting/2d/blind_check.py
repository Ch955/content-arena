"""Ep 15: one clip per call, run several times (sleeps between calls in listen.ask pace the free tier).
Ep 12: BLIND listener check (no expected text given, so the model cannot "correct" to the proverb): transcribe each clip syllable by
syllable. The primed sametha_check.py said proverb_clear=true even for the bad batch take, so the sametha take was chosen with this:
the batch take was heard "హాడ్స్ / అడుగు సయి తొక్కనేల"; take c (vo_orig/L10_raw_retake_c.wav) 1 of 2 and 2 of 5 runs "అడుసు"; take d (chosen,
vo/L10_raw.wav) "అడుసు" in 5 of 5 runs alone and 3 of 4 runs cut from the final mp4 (one run heard "అడుగు").
Usage: python blind_check.py file.wav ...  (one clip per call is the fair test)"""
import sys, json
src = open("listen.py").read(); exec(src[:src.index("res = json.load")])
paths = sys.argv[1:]
m, ans = ask(paths, f"There are {len(paths)} short clips of Telugu speech. Transcribe EACH clip exactly as pronounced, syllable by syllable, in Telugu script "
             "(do not correct it to any known phrase), and also give a romanized syllable-by-syllable transcription. "
             'Reply as JSON: {"1": {"te": "...", "roman": "..."}, ...}')
for k, p in enumerate(paths, 1): print(p, ans.get(str(k)))
