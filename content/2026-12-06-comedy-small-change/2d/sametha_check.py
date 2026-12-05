"""Ep 12: ask the Gemini listener directly whether each take says the sametha 'అడుసు తొక్కనేల కాలు కడగనేల' clearly and correctly.
Usage: python sametha_check.py file.wav ...  -> sametha_check.json"""
import json, sys
src = open("listen.py").read(); exec(src[:src.index("res = json.load")])
paths = sys.argv[1:]
m, ans = ask(paths, f"There are {len(paths)} clips of Telugu speech. Each clip should contain the well-known Telugu proverb (సామెత) "
             "'అడుసు తొక్కనేల కాలు కడగనేల' (adusu tokkanela, kaalu kadaganela: 'why step in the mud, and why then wash the foot?'). For EACH clip: "
             "transcribe it exactly in Telugu script, then judge strictly whether a Telugu listener would clearly hear the proverb's four words "
             "అడుసు / తొక్కనేల / కాలు / కడగనేల correctly pronounced (అడుసు not 'అడుగు', not merged into another word). "
             'Reply as JSON: {"1": {"text": "...", "proverb_clear": true/false, "note": "short"}, ...}')
out = {p: ans.get(str(k)) for k, p in enumerate(paths, 1)}
for p, v in out.items(): print(p, v)
json.dump({"by": m, "res": out}, open("sametha_check.json", "w"), ensure_ascii=False, indent=1)
