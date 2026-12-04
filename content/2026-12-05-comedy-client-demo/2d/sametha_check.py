"""Ep 11: ask the Gemini listener directly whether each take says the sametha 'ఆడలేక మద్దెల ఓడు' clearly and correctly.
Usage: python sametha_check.py file.wav ...  -> sametha_check.json"""
import json, sys
src = open("listen.py").read(); exec(src[:src.index("res = json.load")])
paths = sys.argv[1:]
m, ans = ask(paths, f"There are {len(paths)} clips of Telugu speech. Each clip should contain the well-known Telugu proverb (సామెత) "
             "'ఆడలేక మద్దెల ఓడు' (aadaleka maddela oodu: 'unable to dance, he says the drum is cracked'). For EACH clip: transcribe it exactly in Telugu script, "
             "then judge strictly whether a Telugu listener would clearly hear the proverb's three words ఆడలేక / మద్దెల / ఓడు correctly pronounced "
             "(not 'మధ్యలో', not merged into another word). "
             'Reply as JSON: {"1": {"text": "...", "proverb_clear": true/false, "note": "short"}, ...}')
out = {p: ans.get(str(k)) for k, p in enumerate(paths, 1)}
for p, v in out.items(): print(p, v)
json.dump({"by": m, "res": out}, open("sametha_check.json", "w"), ensure_ascii=False, indent=1)
