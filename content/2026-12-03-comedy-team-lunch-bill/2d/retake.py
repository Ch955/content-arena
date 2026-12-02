"""Ep 9: a single-line Gemini retake of L7 (0-based 6) so the English letter 'I' is heard clearly ('టీమ్‌లో I ఉండదు').
-> vo_retake/L6_raw.wav (compared with the batch take by listen.py: SRC=vo_retake)."""
import os, sys
sys.argv = [sys.argv[0], "--nobuild"]
exec(open("voices.py").read().split('if __name__ == "__main__":')[0])
it = item(6); it["say"] = "[wisely] రమేష్… టీమ్‌లో… 'I'… ఉండదు… [smugly] బిల్‌లో కూడా ఉండదు!"
it["act"] = "calm and wise like a guru, then smug; say the English letter I clearly and separately, like the word 'eye'; stress on I and బిల్‌లో"
got = scenevoice.voice_batch([it], "vo_retake_batch", {"Manager": "Algieba"})
os.makedirs("vo_retake", exist_ok=True)
for k, p in got.items(): os.replace(p, "vo_retake/L6_raw.wav"); print("ok", p)
