---
post_slug: 2026-12-02-comedy-appraisal-rating
pillar: office-comedy
format: reel
platforms: instagram,youtube
language: te+en
style: flat
slot: "2026-12-02 07:30 IST"
series: "Office Politics"
episode: 8
topic: "Office comedy (our own script, 'అప్రైజల్ రేటింగ్!', the appraisal rating + the hike letter): the manager calls Ramesh the team's super star... so his rating is 'meets expectations'. Ramesh did five projects alone; the manager: 'that's exactly our expectation!'. Suresh reads the form: area to improve, 'too much work'. The hike: two percent. Ramesh: 'my rent went up ten!' The manager: 'then shift next to the office: rent less, work more!' (FAAAH). Suresh offers an office bed, rent zero. Punch: Ramesh, 'next year my work too... just meets expectations!' Reaction: he slides four of his five files over to the manager (NEXT YEAR PLAN: 1 project, logout at 6 PM), the moustache droops."
text_hook: "5 PROJECTS… \"RATING?!\" 😱"
thumbnail_text: "MEETS EXPECTATIONS? 😱"
ending_text: "రేటింగ్ ఎంతో... పని కూడా అంతే! 😎📉"
answer: "No riddle. The punch is Ramesh's 'సార్… నెక్స్ట్ ఇయర్ నా పని కూడా… మీట్స్ ఎక్స్‌పెక్టేషన్సే!', then the freeze, Ramesh sliding four of his five files over to the manager ('NEXT YEAR PLAN: రమేష్ 1 ప్రాజెక్ట్ · 4 PROJECTS → MANAGER · 6 PM కి లాగౌట్!'), the drooping moustache and the ending card."
status: idea
---

# Brief: Office Politics Ep 8, "అప్రైజల్ రేటింగ్!"

Wed 2 Dec 2026, 07:30 IST. **Our own script.** Same office (Ep 4/6/7's meeting room + the manager's glass cabin), cast, looks, voices,
FAAAH and tuba sting as Ep 1–7 (`2d/office_cast.js` = Ep 5's, unchanged). Fresh situation, not used in Ep 1–7 (late by 10 min,
operation red flower, mind game, favourite employee, credit stealing, Sunday-night task, 6:59 PM quick call, wedding leave):
**the appraisal rating "meets expectations" after doing everyone's work, and the 2% hike letter.**

## Flags for the owner
- **Telugu to check** (all ours): every line below, especially L4 "అవును… అదే కదా మా ఎక్స్‌పెక్టేషన్!", Suresh's L5 "ఇంప్రూవ్‌మెంట్‌లో 'టూ మచ్
  వర్క్' అని రాశారు!", L7 "మా రెంటే టెన్ పర్సెంట్ పెరిగింది!", L8 "ఆఫీస్ పక్కకే షిఫ్ట్ అయిపో… రెంట్ తక్కువ, పని ఎక్కువ!", the punch L10
  "నా పని కూడా… మీట్స్ ఎక్స్‌పెక్టేషన్సే!" (the ‑ే ending on an English word), the reaction card "రమేష్: 1 ప్రాజెక్ట్ 😎" / "🕕 6 PM కి
  లాగౌట్!" and the ending card "రేటింగ్ ఎంతో... పని కూడా అంతే! 😎📉".
- Numbers are fiction, not statistics: "2% hike" and "rent +10%" are Ramesh's own story (no claim about real hikes, rents or inflation).
- English words are written in Telugu script in the subtitles (రేటింగ్, ఎక్స్‌పెక్టేషన్స్, హైక్, షిఫ్ట్…) as in Ep 4–7; Gopi's CTA keeps Latin
  "Colleague", "tag" (as Ep 5–7). On-screen chips are English (MEETS EXPECTATIONS, HIKE: 2%, RENT: +10%).
- Voices: Gemini only (ElevenLabs out of credits), plain ×1.15. Batch A came back with a chain bleed (L2's "మీట్స్ ఎక్స్‌పెక్టేషన్స్",
  L3's "ఒక్కడినే చేశాను", L4's "అదే కదా మా ఎక్స్‌పెక్టేషన్", L6's "ట్వో పర్సెంట్" each at the head of the next take); found by the
  Gemini listener, cut points confirmed with `2d/cand.py`, fixed with `2d/recut.py` (every cut in a pause). Re-listen: all 11 takes
  clean (`2d/listen.json`; low similarity scores are only Latin/numeral spellings, e.g. "Meets Expectations", "2%").
- Added (ours): the five coloured project files (no labels), the appraisal letter (three stars, no names), the cricket, the
  "NEXT YEAR PLAN" reaction card.

## Cast (all Gemini)
| who | gender | age | temperament | dialect of lines | look | Gemini voice |
|---|---|---|---|---|---|---|
| `manager` | male | middle (~45) | smooth: the villain | standard spoken Telugu + office English | `makeManager` (MANAGER_OPT), tea mug, the letter | **Algieba** |
| `ramesh` | male | young (late 20s) | cool: the innocent-looking hero, the sarcastic punch | standard Telugu | `makeRamesh` (RAMESH_OPT) + his file stack | **Sadachbia** |
| `suresh` | male | young (~30) | support comedy, nervous / over-helpful | standard Telugu | `makeSuresh` (SURESH_OFFICE_OPT) + notepad | **Achird** |
| `gopi` | male | young host | — | Tenglish | corner badge, last line only | **Puck** |

## Angle, hooks, CTA
- Belief before: "do more work, get a better rating." After: "the reward for extra work is more work." Universal for 25–34
  office workers in appraisal season; the manager is the joke, never the company or any group.
- Hooks: text hook ✔ **5 PROJECTS… "RATING?!" 😱** (alternatives: "APPRAISAL DAY 😱", flatter; "MEETS EXPECTATIONS?", gives the twist
  away). Verbal hook ✔ the manager's "super star!" → the MEETS EXPECTATIONS stamp at 6.3 s (alternative: open on the stamp, loses the
  set-up).
- CTA ✔ Gopi: "మీ రేటింగ్ ఏంటి? Colleague ని tag చేయండి!" (comment + tag; alternatives: "మీ hike ఎంత? comment చేయండి").
- Thumbnail (cover): "MEETS EXPECTATIONS? 😱" over the stamp frame.

## Script shape and interaction beats
walk-in with the file stack (THWUMP) + text hook → L1 SUPER STAR (ta-daa + sparkle, Ramesh hops) → **L2 the MEETS EXPECTATIONS stamp**
→ needle-stop + eye twitch (1.45 s) → L3 📁 5 PROJECTS · SOLO (ding) → L4 "that's our expectation" (crickets + blank stare, 1.3 s) → L5
Suresh reads "too much work" (BOING + glare + gulp) + silent follow tap (2.0 s) → L6 📈 HIKE: 2% (party poppers) → **L7 DHOOM "two
percent?!"** + 🏠 RENT +10% (buzzer) → L8 "shift next to the office… rent less, work more!" (chip flips) → **FAAAH** (1.75 s) → L9 office
bed, rent zero (rimshot, 1.2 s) → **L10 punch → freeze → 0.3 s silence → reaction (the files slide over, NEXT YEAR PLAN card, moustache
droops; whoosh + thump, ping, sad trombone, tuba sting, laugh) → ending card (2 stamps, 3 s)** → L11 Gopi tag → end card
"Series: Office Politics · Ep 8".

## Lines (start s from the final timeline; ✍ = ours)
| L | who | text | start | dur s |
|---|---|---|---|---|
| — | (silent) | intro: Ramesh walks in with the file stack, THWUMP, text hook | 0.0 | 1.4 |
| 1 | manager | ✍ రమేష్! నువ్వే మన టీమ్ సూపర్ స్టార్! | 1.4 | 2.7 |
| 2 | manager | ✍ అందుకే... నీ రేటింగ్... మీట్స్ ఎక్స్‌పెక్టేషన్స్! (STAMP) | 4.6 | 3.3 |
| 3 | ramesh | ✍ సార్! ఫైవ్ ప్రాజెక్ట్స్ ఒక్కడినే చేశాను! | 9.3 | 2.3 |
| 4 | manager | ✍ అవును... అదే కదా మా ఎక్స్‌పెక్టేషన్! | 12.0 | 1.9 |
| 5 | suresh | ✍ సార్... ఇంప్రూవ్‌మెంట్‌లో 'టూ మచ్ వర్క్' అని రాశారు! | 15.3 | 2.4 |
| — | (on screen) | the glare, gulp + silent follow tap | 17.7 | 2.0 |
| 6 | manager | ✍ డోంట్ వర్రీ! హైక్ కూడా ఇచ్చా... ట్వో పర్సెంట్! | 19.7 | 2.7 |
| 7 | ramesh | ✍ ట్వో పర్సెంట్?! సార్, మా రెంటే టెన్ పర్సెంట్ పెరిగింది! (DHOOM) | 22.7 | 3.2 |
| 8 | manager | ✍ అయితే ఆఫీస్ పక్కకే షిఫ్ట్ అయిపో... రెంట్ తక్కువ, పని ఎక్కువ! (→ FAAAH) | 26.3 | 3.4 |
| 9 | suresh | ✍ సార్... ఆఫీస్‌లోనే బెడ్ వేయించనా? రెంట్ జీరో! | 31.4 | 2.2 |
| 10 | ramesh | ✍ సార్... నెక్స్ట్ ఇయర్ నా పని కూడా... మీట్స్ ఎక్స్‌పెక్టేషన్సే! (PUNCH) | 34.8 | 3.2 |
| — | (reaction) | 4 files slide to the manager; 📋 NEXT YEAR PLAN · రమేష్: 1 ప్రాజెక్ట్ 😎 · 4 PROJECTS → MANAGER 📁 · 🕕 6 PM కి లాగౌట్! | 38.8 | 2.0 |
| — | (card) | ENDING CARD: రేటింగ్ ఎంతో... పని కూడా అంతే! 😎📉 | 40.8 | 3.0 |
| 11 | gopi | ✍ మీ రేటింగ్ ఏంటి? Colleague ని tag చేయండి! | 43.8 | 2.6 |
| — | (card) | end card 'Series: Office Politics · Ep 8' + handles | 46.5 | 1.5 |

**48.0 s** (target 45–50 s).

## SFX (full per-line cues in `script.json` → `sfx`; levels set on the phone band, `2d/phone_check.py`)
`low` under the voice; `mid` ≈ −5 dB vs the voice's loud moments; `high` ≈ +1.5; `max` ≈ +7 (music cut/ducked). All synthesized in
`2d/mix.py` (Ep 1–7 builds + new: the file-stack THWUMP, the slide-over whoosh); the laugh is our in-house Gemini crowd (Ep 0 takes);
FAAAH = `tools/anim2d/sfx/faaah.wav`. Phone band: DHOOM +6.0, FAAAH +6.3, FREEZE +6.7 dB vs voice p90 (Ep 7: 6.2/6.5/6.5).
Final mp4: I −17.2 LUFS, true peak −2.3 dBTP (ffmpeg ebur128=peak=true).

## Hashtags
- Instagram (fixed, owner 23 Nov): `#fyp #explorepage #reels #insta #telugu`.
- YouTube (15): `#shorts #officecomedy #telugucomedy #corporatelife #officepolitics #managervsemployee #telugu #telugushorts #comedy #funny #officelife #appraisal #salaryhike #corporatecomedy #reelrasam`.

## Facts to verify
- None. **A fictional comedy**: our own characters; no company, brand, real person or statistic (the 2% hike and the +10% rent are
  Ramesh's story, not data). No film footage, music or famous dialogue. Animation, voices and sound effects are AI-generated (labelled).
