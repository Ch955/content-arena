---
post_slug: 2026-12-03-comedy-team-lunch-bill
pillar: office-comedy
format: reel
platforms: instagram,youtube
language: te+en
style: flat
slot: "2026-12-03 07:30 IST"
series: "Office Politics"
episode: 9
topic: "Office comedy (our own script, 'టీమ్ లంచ్ బిల్!', the team-lunch bill split): the manager announces a team lunch, 'no tension about the bill!', and orders special biryani, chicken 65 and double ka meetha. Ramesh (month-end) takes one ₹80 curd rice. The bill: ₹2,400. The manager: 'team lunch... EQUAL SPLIT!' Ramesh: 'I ate an ₹80 curd rice!' The manager: 'there's no I in team... nor in the bill!' Then: 'and I ordered a family-pack parcel for home... that's split too!' (FAAAH). Suresh has already paid by UPI: 'Ramesh, you owe me a thousand!' Punch: Ramesh, 'OK sir... then your family pack is also... equal split!' Reaction: three portions jump out of the family pack (Ramesh, Suresh, the manager), FAMILY PACK ÷ 3 card, the moustache droops."
text_hook: "₹80 CURD RICE… \"SHARE ₹1,000?!\" 😱"
thumbnail_text: "CURD RICE = ₹1,000? 😱"
ending_text: "బిల్ ఈక్వల్ అయితే... పార్సెల్ కూడా ఈక్వలే! 😎🍗"
answer: "No riddle. The punch is Ramesh's 'సరే సార్… అయితే మీ ఫ్యామిలీ ప్యాక్ కూడా… ఈక్వల్ స్ప్లిట్!', then the freeze, three portions jumping out of the family pack to Ramesh, Suresh and the manager ('🍗 FAMILY PACK ➗ 3 · రమేష్ షేర్: 1/3 😎 · MANAGER 1/3 😭 · 🏠 ఇంటికి 1/3 మాత్రమే!'), the drooping moustache and the ending card."
status: idea
---

# Brief: Office Politics Ep 9, "టీమ్ లంచ్ బిల్!"

Thu 3 Dec 2026, 07:30 IST. **Our own script.** Same office (Ep 4/6/7/8's meeting room + the manager's glass cabin), cast, looks,
voices, FAAAH and tuba sting as Ep 1–8 (`2d/office_cast.js` = Ep 5's, unchanged). Fresh situation, not used in Ep 1–8 (late by 10
min, operation red flower, mind game, favourite employee, credit stealing, Sunday-night task, 6:59 PM quick call, wedding leave,
appraisal rating): **the team lunch where the manager orders the most and then splits the bill equally.**

## Flags for the owner
- **Telugu to check** (all ours): every line below, especially L3 "సార్… నెలాఖరు! నాకు ఒక్క కర్డ్ రైస్ చాలు!", L7 "టీమ్‌లో 'I'
  ఉండదు… బిల్‌లో కూడా ఉండదు!" (the corporate "no I in team" line; the subtitle keeps a Latin 'I' so the joke reads), L8 "ఇంటికి
  ఫ్యామిలీ ప్యాక్ పార్సెల్ ఆర్డర్ చేశా…", L9 "నువ్వు నాకు వెయ్యి!" (= "you owe me a thousand"), the punch L10, the reaction card
  "రమేష్ షేర్: 1/3 😎" / "🏠 ఇంటికి 1/3 మాత్రమే!" and the ending card "బిల్ ఈక్వల్ అయితే... పార్సెల్ కూడా ఈక్వలే! 😎🍗"
  (the ‑ే ending on an English word, as Ep 8's "ఎక్స్‌పెక్టేషన్సే").
- Numbers are fiction and add up: bill ₹2,400 ÷ 3 = ₹800 each; + the ₹600 family pack = ₹3,000 ÷ 3 = ₹1,000 (Suresh's "వెయ్యి").
  Ramesh's curd rice ₹80. No claim about real prices.
- "UPI" is the generic payment system (no app or bank named); Chicken 65 and double ka meetha are generic Hyderabadi dishes (no
  restaurant). English words are in Telugu script in the subtitles (యూపీఐ, ఈక్వల్ స్ప్లిట్…) as in Ep 4–8; the 'I' joke and Gopi's
  "Colleague", "tag" stay Latin. On-screen chips are English (TEAM LUNCH, BILL: ₹2,400, EQUAL SPLIT!, NO "I" IN TEAM…).
- Voices: Gemini only (ElevenLabs out of credits), plain ×1.15. All 11 batch takes came back clean (Gemini listener, `2d/listen.json`;
  low similarity scores are only Latin spellings). But L7's "టీమ్‌లో ఐ ఉండదు" was heard as "అయ్యుండదు", which blurs the joke, so L7 was
  re-voiced alone (`2d/retake.py`, one extra request); the listener hears "team లో 'I' ఉండదు". No batch bleed this time, so
  `recut.py` was not needed.
- **Added this episode (length):** pauses inside a take longer than 0.20 s are shortened to 0.20 s (the punch keeps 0.40 s), and
  Gopi's leading "[laughs]" was cut (`voices.py` PMAX / HEAD_CUT; tempo untouched at ×1.15) to bring the reel from 52.2 s to 49.6 s.
  The trimmed takes were re-checked by the listener: complete.
- Added (ours): the delivery bag, the feast (biryani pot, chicken 65 box, double ka meetha cup), the curd-rice cup, the long bill,
  Suresh's phone, the FAMILY PACK bag and its three portions, the clock at 1:15 PM; Ramesh's laptop is off the table (lunch).

## Cast (all Gemini)
| who | gender | age | temperament | dialect of lines | look | Gemini voice |
|---|---|---|---|---|---|---|
| `manager` | male | middle (~45) | smooth: the villain | standard spoken Telugu + office English | `makeManager` (MANAGER_OPT) behind his feast | **Algieba** |
| `ramesh` | male | young (late 20s) | cool: the innocent-looking hero, the sarcastic punch | standard Telugu | `makeRamesh` (RAMESH_OPT) + one curd rice | **Sadachbia** |
| `suresh` | male | young (~30) | support comedy, nervous / over-helpful | standard Telugu | `makeSuresh` (SURESH_OFFICE_OPT) + the bag, the bill, his phone | **Achird** |
| `gopi` | male | young host | — | Tenglish | corner badge, last line only | **Puck** |

## Angle, hooks, CTA
- Belief before: "team lunch = the manager's treat." After: "team lunch = his feast, your bill." Universal for 25–34 office
  workers (and month-end); the manager is the joke, never the company or any group.
- Hooks: text hook ✔ **₹80 CURD RICE… "SHARE ₹1,000?!" 😱** (alternatives: "TEAM LUNCH 😋… BILL? 😱", flatter; "EQUAL SPLIT?!", gives
  the turn away). Verbal hook ✔ the manager's "బిల్ గురించి టెన్షన్ వద్దు!" (a promise the reel breaks) → the EQUAL SPLIT stamp at 17.2 s.
- CTA ✔ Gopi: "మీ ఆఫీస్‌లో బిల్ ఎవరు కడతారు? Colleague ని tag చేయండి!" (comment + tag; alternative: "మీ team lunch లో ఎవరు ఎక్కువ తింటారు?").
- Thumbnail (cover): "CURD RICE = ₹1,000? 😱" over the DHOOM frame.

## Script shape and interaction beats
Suresh hurries in with the delivery bag (THWUMP) + text hook → L1 TEAM LUNCH (ta-daa + sparkle, Ramesh + Suresh cheer) → L2 the feast
(three KA-CHINGs, the dishes jump onto the table) → L3 🍚 CURD RICE · ₹80 (ding) → L4 the bill unrolls (receipt printer) → 🧾 BILL: ₹2,400
(buzzer) → **L5 the EQUAL SPLIT stamp** → needle-stop + eye twitch (1.3 s) → **L6 DHOOM "equal?!"** + 🍚 ₹80 → 💸 ₹800 (buzzer) → L7 "no I in
team" (crickets + blank stare) + silent follow tap (1.9 s) → L8 the FAMILY PACK falls in (whoosh + THWUMP), "that too: split!" (chip flips)
→ **FAAAH** (1.6 s) → L9 Suresh's UPI (ping, ka-ching, 📲 RAMESH → SURESH: ₹1,000) → rimshot (1.2 s) → **L10 punch → freeze → 0.3 s silence →
reaction (three chops, the portions fly to Ramesh, Suresh and the manager; FAMILY PACK ➗ 3 card; sad trombone, tuba sting, laugh) →
ending card (2 stamps, 2.6 s)** → L11 Gopi tag → end card "Series: Office Politics · Ep 9".

## Lines (start s from the final timeline; ✍ = ours)
| L | who | text | start | dur s |
|---|---|---|---|---|
| — | (silent) | intro: Suresh walks in with the delivery bag, THWUMP, text hook | 0.0 | 1.4 |
| 1 | manager | ✍ టీమ్! ఈ రోజు టీమ్ లంచ్... బిల్ గురించి టెన్షన్ వద్దు! | 1.4 | 3.2 |
| 2 | manager | ✍ నాకు స్పెషల్ బిర్యానీ... చికెన్ సిక్స్టీ ఫైవ్... డబుల్ కా మీఠా! (3 × KA-CHING) | 5.1 | 3.4 |
| 3 | ramesh | ✍ సార్... నెలాఖరు! నాకు ఒక్క కర్డ్ రైస్ చాలు! | 8.9 | 2.9 |
| 4 | suresh | ✍ సార్... బిల్ వచ్చింది! రెండు వేల నాలుగు వందలు! | 12.2 | 2.9 |
| 5 | manager | ✍ సింపుల్! టీమ్ లంచ్ కదా... ఈక్వల్ స్ప్లిట్! (STAMP) | 15.5 | 2.5 |
| 6 | ramesh | ✍ ఈక్వల్ ఆ?! సార్, నేను తిన్నది ఎనభై రూపాయల కర్డ్ రైస్! (DHOOM) | 19.4 | 3.0 |
| 7 | manager | ✍ రమేష్... టీమ్‌లో 'I' ఉండదు... బిల్‌లో కూడా ఉండదు! | 22.7 | 3.4 |
| — | (on screen) | crickets, blank stare + silent follow tap | 26.2 | 1.8 |
| 8 | manager | ✍ అండ్... ఇంటికి ఫ్యామిలీ ప్యాక్ పార్సెల్ ఆర్డర్ చేశా... అది కూడా స్ప్లిట్! (→ FAAAH) | 28.0 | 3.3 |
| 9 | suresh | ✍ సార్, నేను యూపీఐ చేసేశా! రమేష్... నువ్వు నాకు వెయ్యి! | 32.9 | 2.6 |
| 10 | ramesh | ✍ సరే సార్... అయితే మీ ఫ్యామిలీ ప్యాక్ కూడా... ఈక్వల్ స్ప్లిట్! (PUNCH) | 36.7 | 2.7 |
| — | (reaction) | three portions jump out of the family pack; 🍗 FAMILY PACK ➗ 3 · రమేష్ షేర్: 1/3 😎 · MANAGER 1/3 😭 · 🏠 ఇంటికి 1/3 మాత్రమే! | 40.2 | 2.0 |
| — | (card) | ENDING CARD: బిల్ ఈక్వల్ అయితే... పార్సెల్ కూడా ఈక్వలే! 😎🍗 | 42.2 | 2.6 |
| 11 | gopi | ✍ మీ ఆఫీస్‌లో బిల్ ఎవరు కడతారు? Colleague ని tag చేయండి! | 44.9 | 3.2 |
| — | (card) | end card 'Series: Office Politics · Ep 9' + handles | 48.2 | 1.4 |

**49.6 s** (target 45–50 s).

## SFX (full per-line cues in `script.json` → `sfx`; levels set on the phone band, `2d/phone_check.py`)
`low` under the voice; `mid` ≈ −5 dB vs the voice's loud moments; `high` ≈ +1.5; `max` ≈ +7 (music cut/ducked). All synthesized in
`2d/mix.py` (Ep 1–8 builds + new: three cash-register KA-CHINGs, the receipt-printer zip, three chops, the falling whoosh); the laugh is our
in-house Gemini crowd (Ep 0 takes); FAAAH = `tools/anim2d/sfx/faaah.wav`. Phone band: DHOOM +6.4, FAAAH +6.6, FREEZE +6.2 dB vs voice p90
(Ep 8: 6.0/6.3/6.7). Final mp4: I −16.9 LUFS, true peak −3.0 dBTP (ffmpeg ebur128=peak=true).

## Hashtags
- Instagram (fixed, owner 23 Nov): `#fyp #explorepage #reels #insta #telugu`.
- YouTube (15): `#shorts #officecomedy #telugucomedy #corporatelife #officepolitics #managervsemployee #telugu #telugushorts #comedy #funny #officelife #teamlunch #billsplit #corporatecomedy #reelrasam`.

## Facts to verify
- None. **A fictional comedy**: our own characters; no company, brand, restaurant, real person or statistic (the ₹ amounts are the
  story's own). No film footage, music or famous dialogue. Animation, voices and sound effects are AI-generated (labelled).
