---
post_slug: 2026-12-01-comedy-wedding-leave
pillar: office-comedy
format: reel
platforms: instagram,youtube
language: te+en
style: flat
slot: "2026-12-01 07:30 IST"
series: "Office Politics"
episode: 7
topic: "Office comedy (our own script, 'పెళ్ళికి లీవ్!', leave for a sister's wedding): Ramesh asks for three days' leave for his sister's wedding; the manager explodes 'three days?! it's release week!' Ramesh applied three months ago; the manager: 'it's only a wedding, postpone it to next month?' Suresh whispers 'shall we put the wedding date in your sprint plan too?'. 'OK, leave approved!'... but take the laptop, 10 AM standup every day. 'The muhurtham is at 10:30!' 'Then tell them to move it to eleven!' (FAAAH). Suresh offers to add the groom to the standup. Punch: Ramesh, 'I'll send you the invitation too... with a meeting link!' Reaction: the invite pings on the manager's phone, JOIN ONLINE, lunch = screenshot only."
text_hook: "SISTER'S WEDDING… \"LEAVE?!\" 😱"
thumbnail_text: "WEDDING LEAVE? 💍😱"
ending_text: "లీవ్ అప్రూవ్డ్... లాప్‌టాప్‌తో సహా! 💻😂"
answer: "No riddle. The punch is Ramesh's 'సార్… మీకూ ఇన్విటేషన్ పంపుతా… మీటింగ్ లింక్‌తో!', then the freeze, the manager's phone pinging the wedding invite (JOIN ONLINE, 🍛 lunch: screenshot only), his drooping moustache and the ending card."
status: idea
---

# Brief: Office Politics Ep 7, "పెళ్ళికి లీవ్!"

Tue 1 Dec 2026, 07:30 IST. **Our own script.** Same office (Ep 4/6's meeting room + the manager's glass cabin), cast, looks, voices,
FAAAH and tuba sting as Ep 1–6 (`2d/office_cast.js` = Ep 5's, unchanged). Fresh situation, not used in Ep 1–6 (late by 10 min,
operation red flower, mind game, favourite employee, credit stealing, Sunday-night task, 6:59 PM quick call): **leave for a sister's
wedding**, approved "with conditions" (the laptop + the daily 10 AM standup).

## Flags for the owner
- **Telugu to check** (all ours): every line below, especially L4 "పెళ్ళే కదా… నెక్స్ట్ మంత్‌కి పోస్ట్‌పోన్ చేయొచ్చుగా?", Suresh's L5
  "పెళ్ళి డేట్ కూడా మీ స్ప్రింట్ ప్లాన్‌లో పెట్టాలా?", L9 "అయితే ముహూర్తం ఎలెవెన్‌కి మార్చమను!", the punch L11 "మీకూ ఇన్విటేషన్ పంపుతా…
  మీటింగ్ లింక్‌తో!", the reaction card "🍛 భోజనం: స్క్రీన్‌షాట్ మాత్రమే!" and the ending card "లీవ్ అప్రూవ్డ్... లాప్‌టాప్‌తో సహా! 💻😂".
- **Muhurtham joke:** the laugh is on the manager who thinks a wedding muhurtham can be moved like a meeting; the wedding itself and the
  muhurtham are treated with respect (no ritual details, no priest, no community shown). Please confirm you're happy with it.
- English words are written in Telugu script in the subtitles (లీవ్, రిలీజ్ వీక్, స్టాండప్, ఇన్విటేషన్…) as in Ep 4–6; Gopi's CTA keeps Latin
  "Colleague", "tag" (as Ep 5–6).
- Voices: Gemini only (ElevenLabs out of credits), plain ×1.15. All 12 takes passed the Gemini listener (`2d/listen.json`: no second
  speaker, no bleed, no direction read aloud; low similarity scores on L7/L12 are only numerals/Latin spellings: "10:30", "కొలీగ్"), so
  no recut was needed this time.
- Added (ours): the wedding card prop (a ring + "WEDDING", no names), the "✅ LEAVE APPROVED*" stamp + "* CONDITIONS APPLY 💻" chip,
  and the reaction gag (meeting invite "JOIN ONLINE", "lunch: screenshot only").

## Cast (all Gemini)
| who | gender | age | temperament | dialect of lines | look | Gemini voice |
|---|---|---|---|---|---|---|
| `manager` | male | middle (~45) | smooth: the villain | standard spoken Telugu + office English | `makeManager` (MANAGER_OPT), tea mug | **Algieba** |
| `ramesh` | male | young (late 20s) | cool: the innocent-looking hero, the sarcastic punch | standard Telugu | `makeRamesh` (RAMESH_OPT) + the wedding card | **Sadachbia** |
| `suresh` | male | young (~30) | support comedy, nervous / over-helpful | standard Telugu | `makeSuresh` (SURESH_OFFICE_OPT) + notepad | **Achird** |
| `gopi` | male | young host | — | Tenglish | corner badge, last line only | **Puck** |

## Angle, hooks, CTA
- Belief before: "leave applied three months ahead is safe." After: "approved leave just means working from the wedding hall."
  Universal for 25–34 office workers (every family has a wedding in the season); the manager is the joke, never the family.
- Hooks: text hook ✔ **SISTER'S WEDDING… "LEAVE?!" 😱** (alternatives: "3 DAYS LEAVE? 😱", shorter but flatter; "Leave approved*… 💻",
  gives the twist away). Verbal hook ✔ Ramesh's ask → DHOOM on the manager's "త్రీ డేస్?!" at 4.4 s (alternative: open straight on the
  DHOOM, loses the shy setup).
- CTA ✔ Gopi: "మీ మేనేజర్ కూడా ఇంతేనా? Colleague ని tag చేయండి!" (alternatives: "మీ leave కథ comment చేయండి", fewer tags).
- Thumbnail (cover): "WEDDING LEAVE? 💍😱" over the DHOOM frame (the manager's arms up, Ramesh holding the card).

## Script shape and interaction beats
walk-in with the card + text hook → L1 the ask (harp) → **L2 DHOOM** + 🚀 RELEASE WEEK → L3 📅 APPLIED 90 DAYS AGO (ding) → L4 "postpone
it?" (needle-stop + eye twitch, 1.5 s) → L5 Suresh's sprint plan (BOING + glare + gulp, 1.3 s) → L6 ✅ LEAVE APPROVED (stamp + ta-daa,
Ramesh hops) + silent follow tap → L7 the laptop toss (THUD, *CONDITIONS APPLY) + 10 AM STANDUP (buzzer, 1.2 s) → L8 "muhurtham at
10:30!" (ticking) → L9 "move it to eleven!" (chip flips) → **FAAAH** (1.75 s) → L10 add the groom (rimshot, 1.2 s) → **L11 punch →
freeze → 0.3 s silence → reaction (invite ping, JOIN ONLINE, lunch = screenshot, moustache droops; sad trombone + tuba sting + laugh)
→ ending card (2 stamps, 3 s)** → L12 Gopi tag → end card "Series: Office Politics · Ep 7".

## Lines (start s from the final timeline; ✍ = ours)
| L | who | text | start | dur s |
|---|---|---|---|---|
| — | (silent) | intro: Ramesh walks up with the wedding card, text hook | 0.0 | 1.4 |
| 1 | ramesh | ✍ సార్… మా చెల్లి పెళ్ళి! త్రీ డేస్ లీవ్ కావాలి… | 1.4 | 2.7 |
| 2 | manager | ✍ త్రీ డేస్?! అది రిలీజ్ వీక్ రమేష్! (DHOOM) | 4.4 | 2.2 |
| 3 | ramesh | ✍ సార్, ఈ లీవ్ త్రీ మంత్స్ ముందే అప్లై చేశాను! | 7.3 | 2.5 |
| 4 | manager | ✍ పెళ్ళే కదా… నెక్స్ట్ మంత్‌కి పోస్ట్‌పోన్ చేయొచ్చుగా? | 10.2 | 2.3 |
| 5 | suresh | ✍ సార్… పెళ్ళి డేట్ కూడా మీ స్ప్రింట్ ప్లాన్‌లో పెట్టాలా? | 14.0 | 2.2 |
| 6 | manager | ✍ సరే సరే! లీవ్ అప్రూవ్డ్! | 17.5 | 1.3 |
| — | (on screen) | Ramesh hops + silent follow tap | 18.8 | 1.9 |
| 7 | manager | ✍ కానీ… లాప్‌టాప్ తీసుకెళ్ళు. రోజూ టెన్‌కి స్టాండప్! | 20.7 | 2.8 |
| 8 | ramesh | ✍ సార్! టెన్ థర్టీకే ముహూర్తం! | 24.7 | 1.6 |
| 9 | manager | ✍ అయితే ముహూర్తం ఎలెవెన్‌కి మార్చమను! (→ FAAAH) | 26.7 | 1.5 |
| 10 | suresh | ✍ సార్… పెళ్ళికొడుకుని కూడా స్టాండప్‌కి యాడ్ చేయనా? | 29.9 | 2.2 |
| 11 | ramesh | ✍ సార్… మీకూ ఇన్విటేషన్ పంపుతా… మీటింగ్ లింక్‌తో! (PUNCH) | 33.3 | 2.4 |
| — | (reaction) | the invite pings: 💍 చెల్లి పెళ్ళి · 10:30 AM · 🔗 JOIN ONLINE · 🍛 భోజనం: స్క్రీన్‌షాట్ మాత్రమే! | 36.5 | 1.7 |
| — | (card) | ENDING CARD: లీవ్ అప్రూవ్డ్... లాప్‌టాప్‌తో సహా! 💻😂 | 38.2 | 3.0 |
| 12 | gopi | ✍ మీ మేనేజర్ కూడా ఇంతేనా? Colleague ని tag చేయండి! | 41.2 | 2.8 |
| — | (card) | end card 'Series: Office Politics · Ep 7' + handles | 44.0 | 1.5 |

**45.5 s** (target 45–50 s).

## SFX (full per-line cues in `script.json` → `sfx`; levels set on the phone band, `2d/phone_check.py`)
`low` under the voice; `mid` ≈ −5 dB vs the voice's loud moments; `high` ≈ +1.5; `max` ≈ +7 (music cut/ducked). All synthesized in
`2d/mix.py` (Ep 1–6 builds + new: the APPROVED stamp, the notification ping); the laugh is our in-house Gemini crowd (Ep 0 takes);
FAAAH = `tools/anim2d/sfx/faaah.wav`. Final mp4: I −17.0 LUFS, true peak −1.9 dBTP (ffmpeg ebur128=peak=true).

## Hashtags
- Instagram (fixed, owner 23 Nov): `#fyp #explorepage #reels #insta #telugu`.
- YouTube (15): `#shorts #officecomedy #telugucomedy #corporatelife #officepolitics #managervsemployee #telugu #telugushorts #comedy #funny #officelife #leaveapproval #weddingleave #corporatecomedy #reelrasam`.

## Facts to verify
- None. **A fictional comedy**: our own characters; no company, brand, real person or statistic. No film footage, music or famous
  dialogue. Animation, voices and sound effects are AI-generated (labelled).
