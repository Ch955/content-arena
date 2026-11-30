---
post_slug: 2026-11-30-comedy-quick-call
pillar: office-comedy
format: reel
platforms: instagram,youtube
language: te+en
style: flat
slot: "2026-11-30 07:30 IST"
series: "Office Politics"
episode: 6
topic: "Office comedy (our own script, 'జస్ట్ ఫైవ్ మినిట్స్ కాల్!', the 6:59 PM quick call): at 6:59 PM Ramesh tiptoes out with his bag; the manager pops in: 'just five minutes, quick call', and promises 'strictly five'. Time-lapse to 8:15 ('one more small point'), Amma's 10th missed call on Suresh's phone, 'two hours!', 'not time, commitment!'. At 9 PM the manager is surprised Ramesh is still in office and preaches work-life balance (FAAAH). Suresh: 'we don't even have bank balance'. Punch: Ramesh, 'a manager's five minutes need a calendar, not a watch'."
text_hook: "6:59 PM… \"QUICK CALL?\" 😱"
thumbnail_text: "JUST 5 MIN CALL ⏰😱"
ending_text: "6:59 PM 'క్విక్ కాల్'... ఎప్పుడూ క్విక్ కాదు! 😂"
answer: "No riddle. The punch is Ramesh's 'మేనేజర్ ఫైవ్ మినిట్స్‌కి… వాచ్ కాదు, క్యాలెండర్ కావాలి!', then the freeze, the manager's watch-check + flipping calendar + drooping moustache, and the ending card."
status: idea
---

# Brief: Office Politics Ep 6, "జస్ట్ ఫైవ్ మినిట్స్ కాల్!"

Mon 30 Nov 2026, 07:30 IST, the first day of "Office Politics every day" (owner, 25 Nov). **Our own script** (Ep 3–5 were the
owner's). Made in the morning run (the evening run was missed). Same office (Ep 4's meeting room + the manager's glass cabin),
cast, looks, voices, FAAAH and tuba sting as Ep 1–5 (`2d/office_cast.js` = Ep 5's, unchanged; Ramesh wears his backpack).
Fresh situation, not used in Ep 1–5 (late by 10 min, operation red flower, mind game, favourite employee, credit stealing,
Sunday-night task): the 6:59 PM "just five minutes" call that eats the evening.

## Flags for the owner
- **Telugu to check** (all ours): every line below, especially L8 "ఇంకా ఆఫీస్‌లోనే ఉన్నావా రమేష్?", Suresh's pun L10
  "బ్యాలెన్సా సార్? మాకు బ్యాంక్ బ్యాలెన్సే లేదు!", the punch L11 "మేనేజర్ ఫైవ్ మినిట్స్‌కి… వాచ్ కాదు, క్యాలెండర్ కావాలి!"
  and the ending card "6:59 PM 'క్విక్ కాల్'... ఎప్పుడూ క్విక్ కాదు! 😂".
- English words are written in Telugu script in the subtitles (ఫైవ్ మినిట్స్, క్విక్ కాల్, కమిట్‌మెంట్…) as in Ep 4–5; Gopi's CTA keeps
  Latin "Quick call", "colleague", "tag" (as Ep 5's Gopi line).
- "Amma's 10 missed calls" is a mother calling her son home late: warm, not mocking anyone.
- Voices: Gemini (ElevenLabs out of credits), plain ×1.15. One batch bleed fixed with `2d/recut.py` (L4's "one more small point"
  had gone to L6's head). The listener (`2d/listen.py`) transcribed the English words in Latin script, so its similarity scores
  are low; every take was confirmed by transcribing the cut clips (`2d/cand.py`).
- No DHAN-DHAN this time: the FAAAH comes 0.12 s after L9 with a crash zoom (the gap before Suresh is 1.75 s).

## Cast (all Gemini)
| who | gender | age | temperament | dialect of lines | look | Gemini voice |
|---|---|---|---|---|---|---|
| `manager` | male | middle (~45) | smooth: the villain | standard spoken Telugu + office English | `makeManager` (MANAGER_OPT) | **Algieba** |
| `ramesh` | male | young (late 20s) | cool: the innocent-looking hero, the sarcastic punch | standard Telugu | `makeRamesh` (RAMESH_OPT) + backpack, helmet | **Sadachbia** |
| `suresh` | male | young (~30) | support comedy, nervous | standard Telugu | `makeSuresh` (SURESH_OFFICE_OPT) | **Achird** |
| `gopi` | male | young host | — | Tenglish | corner cut-out, last line only | **Puck** |

## Angle, hooks, CTA
- Belief before: "a quick call is quick." After: "a manager's five minutes is two hours, and then he lectures you on work-life
  balance." Universal for 25–34 office workers; posts on a Monday morning.
- Hooks: text hook ✔ **6:59 PM… "QUICK CALL?" 😱** (alternatives: "జస్ట్ 5 మినిట్స్ అంట 🙃", subtler; "Logout ఎప్పుడు? 😩",
  generic). Verbal hook ✔ the manager's "రమేష్! ఎక్కడికి?" on a DHOOM as Ramesh tiptoes out (alternative: open on 9 PM, loses the build).
- CTA ✔ Gopi: "Quick call అంటే భయపడే colleague ని… tag చేయండి!" (alternatives: "మీ longest 'quick call' ఎంత? comment", fewer tags).
- Thumbnail (cover): "JUST 5 MIN CALL ⏰😱" over the wall clock at 9:00 and Ramesh's panda eyes.

## Script shape and interaction beats
6:59 tiptoe + text hook → **L1 DHOOM** → L2 suspicion → L3 promise (ding, ⏱ 5 MIN chip) → silent follow tap + **time-lapse
7:00→8:15** → L4 drone (crickets) → L5 Amma's 10th missed call (buzz) → L6 "two hours!" (chip flips, buzzer) → L7 "commitment"
(needle-stop, eye twitch) → **9:00 DONG** → L8 "still in office?" → L9 "work-life balance!" → **FAAAH** → L10 Suresh's bank
balance (rimshot) → **L11 punch → freeze → 0.3 s silence → reaction (watch, calendar flips DAY 1→30, moustache droops; sad
trombone + tuba sting + laugh) → ending card (2 stamps, 3 s)** → L12 Gopi tag → end card "Series: Office Politics · Ep 6".
Every punchline gets its pause + reaction + sound: L3 (sparkles), L5 (buzz), L6 (buzzer), L7 (needle-stop + twitch, 1.7 s),
L9 (FAAAH, 1.75 s), L10 (rimshot, 1.05 s), L11 (the punch block, 5.3 s).

## Lines (start s from the final timeline; ✍ = ours)
| L | who | text | start | dur s |
|---|---|---|---|---|
| — | (silent) | intro: 6:59 PM, Ramesh tiptoes out, text hook | 0.0 | 1.4 |
| 1 | manager | ✍ రమేష్! ఎక్కడికి? జస్ట్ ఫైవ్ మినిట్స్… క్విక్ కాల్! | 1.4 | 2.9 |
| 2 | ramesh | ✍ సార్… ఫైవ్ మినిట్స్ అంటే… నిజంగా ఫైవే కదా? | 4.7 | 2.7 |
| 3 | manager | ✍ ప్రామిస్ రమేష్! స్ట్రిక్ట్‌గా ఫైవ్! | 7.8 | 1.6 |
| — | (on screen) | follow tap + time-lapse 7:00 → 8:15 PM | 9.4 | 2.3 |
| 4 | manager | ✍ అండ్… వన్ మోర్ స్మాల్ పాయింట్… | 11.6 | 2.6 |
| 5 | suresh | ✍ రమేష్… మీ అమ్మ కాల్! ఇది పదో మిస్డ్ కాల్! | 14.8 | 2.3 |
| 6 | ramesh | ✍ సార్, ఫైవ్ మినిట్స్ అన్నారు… ఇప్పుడు టూ అవర్స్ అయింది! | 17.6 | 2.8 |
| 7 | manager | ✍ రమేష్, టైమ్ కాదు… కమిట్‌మెంట్ ముఖ్యం! | 20.8 | 2.1 |
| 8 | manager | ✍ అరే! తొమ్మిది అయిందా? ఇంకా ఆఫీస్‌లోనే ఉన్నావా రమేష్? | 24.7 | 2.7 |
| 9 | manager | ✍ గో హోమ్! వర్క్-లైఫ్ బ్యాలెన్స్ చాలా ముఖ్యం! | 27.7 | 2.1 |
| 10 | suresh | ✍ బ్యాలెన్సా సార్? మాకు బ్యాంక్ బ్యాలెన్సే లేదు! | 31.5 | 3.1 |
| 11 | ramesh | ✍ మేనేజర్ ఫైవ్ మినిట్స్‌కి… వాచ్ కాదు, క్యాలెండర్ కావాలి! (PUNCH) | 35.7 | 3.3 |
| — | (card) | ENDING CARD: 6:59 PM 'క్విక్ కాల్'... ఎప్పుడూ క్విక్ కాదు! 😂 | 41.3 | 3.0 |
| 12 | gopi | ✍ Quick call అంటే భయపడే colleague ని… tag చేయండి! | 44.3 | 3.9 |
| — | (card) | end card 'Series: Office Politics · Ep 6' + handles | 48.2 | 1.3 |

**49.5 s** (target 45–50 s).

## SFX (full per-line cues in `script.json` → `sfx`; levels set on the phone band, `2d/phone_check.py`)
`low` under the voice; `mid` ≈ −5 dB vs the voice's loud moments; `high` ≈ +1.5; `max` ≈ +7 (music cut/ducked). All synthesized in
`2d/mix.py` (Ep 1–4 builds + new: time-lapse ticks/whirr, phone vibrate, eye-twitch tinks, the 9 PM clock DONG); the laugh is our
in-house Gemini crowd (Ep 0 takes); FAAAH = `tools/anim2d/sfx/faaah.wav`. Final mp4: I −16.6 LUFS, true peak −1.7 dBTP.

## Hashtags
- Instagram (fixed, owner 23 Nov): `#fyp #explorepage #reels #insta #telugu`.
- YouTube (15): `#shorts #officecomedy #telugucomedy #corporatelife #officepolitics #managervsemployee #telugu #telugushorts #comedy #funny #officelife #worklifebalance #quickcall #corporatecomedy #reelrasam`.

## Facts to verify
- None. **A fictional comedy**: our own characters; no company, brand, real person or statistic. No film footage, music or famous
  dialogue. Animation, voices and sound effects are AI-generated (labelled).
