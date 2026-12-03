---
post_slug: 2026-12-04-comedy-work-from-office
pillar: office-comedy
format: reel
platforms: instagram,youtube
language: te+en
style: flat
slot: "2026-12-04 07:30 IST"
series: "Office Politics"
episode: 10
topic: "Office comedy (our own script, 'వర్క్ ఫ్రమ్ ఆఫీస్!', the boss who orders 5 days in office while secretly working from home): on a Monday video call, the manager (camera off) announces 'from today... five days work from office!' Ramesh: 'five days?! Miyapur to office, two hours of traffic every day!' The manager: 'no excuses! culture! productivity!' Suresh, innocently: 'sir, your camera is off... where are you?' 'In a client meeting... very busy!' A pressure-cooker WHISTLE comes through his mic. 'That's... the client office's coffee machine sound!' Suresh: 'switch the camera on once, we'll see the client office!' The cursor slips and turns the camera ON: the manager at home in checked shorts beside a whistling cooker (FAAAH). 'This is my home office! For managers... hybrid policy!' Punch: Ramesh, 'one doubt, sir... your client... is the cooker?' Reaction: the cooker whistles back, MINUTES OF MEETING card, the manager fakes a frozen screen and leaves the meeting, Ramesh and Suresh high-five."
text_hook: "\"5 DAYS OFFICE!\"… BOSS: CAMERA OFF 🙈"
thumbnail_text: "BOSS: WFH 🏠 TEAM: 5 DAYS OFFICE 😭"
ending_text: "కల్చర్ ఆఫీస్‌లో... క్లయింట్ కిచెన్‌లో! 😎🍲"
answer: "No riddle. The punch is Ramesh's 'సరే సార్… ఒక్క డౌట్… మీ క్లయింట్… కుక్కర్ ఆ?', then the freeze, the cooker whistling back, the card '📝 MINUTES OF MEETING · క్లయింట్ = కుక్కర్ 🍲 · MANAGER WFH 🏠 · టీమ్‌కి మాత్రం 5 డేస్ ఆఫీస్! 😭', the fake frozen screen, 'left the meeting', the high-five and the ending card."
status: idea
---

# Brief: Office Politics Ep 10, "వర్క్ ఫ్రమ్ ఆఫీస్!"

Fri 4 Dec 2026, 07:30 IST. **Our own script.** Same cast, looks, voices, FAAAH and tuba sting as Ep 1–9 (`2d/office_cast.js` = Ep 8/9's,
unchanged); the meeting room again, this time with the manager **on the wall screen of a video call**. Fresh situation, not used in
Ep 1–9 (late by 10 min, operation red flower, mind game, favourite employee, credit stealing, Sunday-night task, 6:59 PM quick call,
wedding leave, appraisal rating, team-lunch bill): **the manager orders 5 days in office while he himself secretly works from home.**

## Flags for the owner
- **Telugu to check** (all ours): every line below, especially L4 "మరి మీ కెమెరా ఆఫ్‌లో ఉంది… మీరు ఎక్కడున్నారు?", L6 "అది క్లయింట్
  ఆఫీస్‌లో… కాఫీ మెషిన్ సౌండ్!", L8 "మేనేజర్లకి… హైబ్రిడ్ పాలసీ!", the punch L9 "మీ క్లయింట్… కుక్కర్ ఆ?" (the voice says it as one
  word, "కుక్కరా?", which is natural speech), the reaction card "టీమ్‌కి మాత్రం 5 డేస్ ఆఫీస్! 😭", the ending card "కల్చర్ ఆఫీస్‌లో...
  క్లయింట్ కిచెన్‌లో! 😎🍲" and Gopi's CTA.
- "Miyapur → office, two hours of traffic" is a character's complaint (fiction, a place name only, no claim about real traffic).
  No company, app, brand or meeting software is named (the call UI is our own generic drawing). The pressure cooker is a generic
  kitchen object; no product shown.
- Voices: Gemini only (ElevenLabs out of credits), plain ×1.15, pauses >0.20 s trimmed to 0.20 s (the punch keeps 0.40 s), as Ep 9.
  **Batch bleed fixed:** the first take of L2 ended with L3's "నో ఎక్స్‌క్యూసెస్!" (the model ran into the next line), so
  `2d/recut.py` cut L2 at 5.03 s (inside its 0.26 s pause) and moved that piece to the front of L3; both re-checked by the Gemini
  listener (`2d/listen.json`): complete. The listener also "heard" a whistle/dog in some takes; that is its usual hallucination (a
  spectral check found nothing, and it says the same about Ep 9's clean control take), so no retake.
- The manager's lines get a mild call EQ (180 Hz–7.5 kHz) because he is on a video call.
- Added (ours): the wall screen with the video-call UI (header "TEAM SYNC · MON 9:00 AM", timer, camera-off "M" tile with a speaking
  ring, Room 3 self view, toolbar, toasts, the cursor), the manager's living room (sofa, kitchen counter, the cooker), his checked
  shorts (camera on), the glitch and "left the meeting" screens, the conference speaker, the clock at 9:00.

## Cast (all Gemini)
| who | gender | age | temperament | dialect of lines | look | Gemini voice |
|---|---|---|---|---|---|---|
| `manager` | male | middle (~45) | smooth: the villain | standard spoken Telugu + office English | `makeManager` (MANAGER_OPT) on the wall screen; camera on: same shirt and tie + checked shorts | **Algieba** |
| `ramesh` | male | young (late 20s) | cool: the innocent-looking hero, the sarcastic punch | standard Telugu | `makeRamesh` (RAMESH_OPT) | **Sadachbia** |
| `suresh` | male | young (~30) | support comedy, eager / over-helpful | standard Telugu | `makeSuresh` (SURESH_OFFICE_OPT) | **Achird** |
| `gopi` | male | young host | — | Tenglish | corner badge, last line only | **Puck** |

## Angle, hooks, CTA
- Belief before: "the boss who calls everyone back to office must be in office." After: "his 'client meeting' is his kitchen."
  Universal for 25–34 office workers (return-to-office mandates, long commutes); the manager is the joke, never the company or any group.
- Hooks: text hook ✔ **"5 DAYS OFFICE!"… BOSS: CAMERA OFF 🙈** (alternatives: "BOSS WFH 🏠, TEAM WFO 🏢", gives the turn away; "5 DAYS
  OFFICE?! 😱", flatter). Verbal hook ✔ the manager's "ఈ రోజు నుండి… ఫైవ్ డేస్ వర్క్ ఫ్రమ్ ఆఫీస్!" → the stamp at 3.4 s → DHOOM at 6.1 s.
- CTA ✔ Gopi: "మీ మేనేజర్ కూడా 'క్లయింట్ మీటింగ్'లో ఉంటారా? Colleague ని tag చేయండి!" (comment + tag).
- Thumbnail (cover): "BOSS: WFH 🏠 TEAM: 5 DAYS OFFICE 😭" over the FAAAH frame (camera on).

## Script shape and interaction beats
Join chime, Ramesh + Suresh walk in, the camera-off M tile + text hook → **L1 the 5 DAYS OFFICE stamp** → needle-stop + eye twitch →
**L2 DHOOM "five days?!"** + MIYAPUR → OFFICE chip + car horns → L3 CULTURE! (sparkle) PRODUCTIVITY! (ding) → L4 CAMERA OFF (ding) → L5
CLIENT MEETING · BUSY → the cooker **WHISTLE** through his mic (1.5 s, side-eye) → L6 COFFEE MACHINE?! → crickets + silent follow tap (1.9 s)
→ L7 Suresh "camera on…" → the cursor slips, click, camera-on blip → **FAAAH** (the manager at home in shorts, the cooker steaming) → L8
"home office… hybrid policy!" (rimshot, 1.2 s) → **L9 punch → freeze → 0.3 s silence → reaction (the cooker whistles back, MINUTES OF
MEETING card, fake freeze glitch, "left the meeting" bloop, high-five, sad trombone, tuba sting, laugh) → ending card (2 stamps, 2.7 s)**
→ L10 Gopi tag → end card "Series: Office Politics · Ep 10".

## Lines (start s from the final timeline; ✍ = ours)
| L | who | text | start | dur s |
|---|---|---|---|---|
| — | (silent) | intro: join chime, the camera-off tile, Ramesh + Suresh walk in, text hook | 0.0 | 1.4 |
| 1 | manager | ✍ గుడ్ మార్నింగ్ టీమ్! ఈ రోజు నుండి... ఫైవ్ డేస్ వర్క్ ఫ్రమ్ ఆఫీస్! (STAMP) | 1.4 | 3.4 |
| 2 | ramesh | ✍ ఫైవ్ డేస్ ఆ?! సార్, మియాపూర్ నుండి రోజూ... రెండు గంటల ట్రాఫిక్! (DHOOM) | 6.1 | 3.9 |
| 3 | manager | ✍ నో ఎక్స్‌క్యూసెస్! ఆఫీస్‌లో ఉంటేనే... కల్చర్! ప్రొడక్టివిటీ! | 10.5 | 3.6 |
| 4 | suresh | ✍ సార్... మరి మీ కెమెరా ఆఫ్‌లో ఉంది... మీరు ఎక్కడున్నారు? | 14.5 | 2.8 |
| 5 | manager | ✍ నేనా? క్లయింట్ మీటింగ్‌లో ఉన్నా... చాలా బిజీ! (→ cooker WHISTLE) | 17.6 | 2.4 |
| 6 | manager | ✍ అది... అది క్లయింట్ ఆఫీస్‌లో... కాఫీ మెషిన్ సౌండ్! | 21.6 | 2.8 |
| — | (on screen) | crickets, blank stares + silent follow tap | 24.4 | 1.8 |
| 7 | suresh | ✍ సార్, ఒక్కసారి కెమెరా ఆన్ చేయండి... క్లయింట్ ఆఫీస్ చూస్తాం! (→ click → FAAAH) | 26.2 | 3.0 |
| 8 | manager | ✍ ఇ... ఇది నా హోమ్ ఆఫీస్! మేనేజర్లకి... హైబ్రిడ్ పాలసీ! (rimshot) | 31.3 | 3.5 |
| 9 | ramesh | ✍ సరే సార్... ఒక్క డౌట్... మీ క్లయింట్... కుక్కర్ ఆ? (PUNCH) | 36.0 | 2.6 |
| — | (reaction) | the cooker whistles back; 📝 MINUTES OF MEETING · క్లయింట్ = కుక్కర్ 🍲 · MANAGER WFH 🏠 · టీమ్‌కి మాత్రం 5 డేస్ ఆఫీస్! 😭; fake freeze, "left the meeting", high-five | 39.4 | 2.0 |
| — | (card) | ENDING CARD: కల్చర్ ఆఫీస్‌లో... క్లయింట్ కిచెన్‌లో! 😎🍲 | 41.4 | 2.7 |
| 10 | gopi | ✍ మీ మేనేజర్ కూడా 'క్లయింట్ మీటింగ్'లో ఉంటారా? Colleague ని tag చేయండి! | 44.1 | 3.3 |
| — | (card) | end card 'Series: Office Politics · Ep 10' + handles | 47.4 | 1.4 |

**48.8 s** (target 45–50 s).

## SFX (full per-line cues in `script.json` → `sfx`; levels set on the phone band, `2d/phone_check.py`)
`low` under the voice; `mid` ≈ −5 dB vs the voice's loud moments; `high` ≈ +1.5; `max` ≈ +7 (music cut/ducked). All synthesized in
`2d/mix.py` (Ep 1–9 builds + new: the call-join chime, two car horns, the pressure-cooker whistle, the mouse click, the camera-on blip, the
glitch stutter, the leave-meeting bloop, the high-five slap); the laugh is our in-house Gemini crowd (Ep 0 takes); FAAAH =
`tools/anim2d/sfx/faaah.wav`. Phone band (FX stem): DHOOM +6.1, FAAAH +6.7, FREEZE +6.8 dB vs voice p90 (Ep 9: 6.4/6.6/6.2).
Final mp4: I −17.1 LUFS, true peak −3.2 dBTP (ffmpeg ebur128=peak=true); 1080×1920, 30 fps, 48.8 s.

## Hashtags
- Instagram (fixed, owner 23 Nov): `#fyp #explorepage #reels #insta #telugu`.
- YouTube (15): `#shorts #officecomedy #telugucomedy #corporatelife #officepolitics #managervsemployee #telugu #telugushorts #comedy #funny #officelife #workfromhome #wfh #corporatecomedy #reelrasam`.

## Facts to verify
- None. **A fictional comedy**: our own characters; no company, brand, app, real person or statistic (Miyapur is only a place name in a
  character's complaint). No film footage, music or famous dialogue. Animation, voices and sound effects are AI-generated (labelled).
