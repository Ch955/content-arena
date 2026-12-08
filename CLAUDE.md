# Content Arena — Reel Rasam

An AI-assisted content system for **Reel Rasam**, a faceless Telugu + English
riddles, stories & life-lessons channel (cinema/OTT until 8 Nov 2026) on Instagram, Facebook and (later) YouTube.
Handles: Instagram `@_reelrasam`, YouTube `@reel_rasam` (see `brand/brand.json`).
Slides and captions use the Instagram handle; the brand hashtag stays `#reelrasam`.

## Roles

- **Owner (human)** — approves every post. Nothing is published without the
  owner setting a row to `approved`.
- **Manager** — the `/content-manager` skill (`.claude/skills/content-manager/`).
  Finds trending topics, picks one, writes a master brief.
- **Workers** — subagents in `.claude/agents/`. Each adapts one brief to one
  platform format. Phase 1 has `instagram-worker` only. Facebook is **paused**
  (no Page yet): rows are Instagram-only (`PLATFORMS=instagram`) and publishing
  uses Instagram Login (`META_AUTH=instagram_login`, no Page needed).
  Reels (format `reel`: `caption.md` + `youtube.md` + `rendered/video.mp4`) go to
  Instagram Reels and YouTube Shorts (`PLATFORMS=instagram,youtube`). `facebook-worker`
  and a dedicated `youtube-worker` come later; reel rendering is a prototype in `tools/reel/`.
- **Python scripts** (`src/content_arena/`) — rendering, storage, the content
  table and publishing. **The AI never calls publishing APIs directly**;
  only `python -m content_arena publish` does, and only for approved rows.

## Content pillars

**Owner's plan from 13 Nov 2026: adult entertainment storylines, ONE reel a day** (owner: "not small-children
storylines… very good stories"; 12 Nov: "one video per day is more than enough… only entertainment videos, no fact
videos"). Audience: Telugu adults, mainly 25–34. One animated, interactive reel a day at **~7:30 AM IST** (owner, 13 Nov 2026: "post in the morning"); a festival or
special-day reel is added only when the owner asks. The four types repeat in order (`ROTATION` in
`src/content_arena/schedule.py`; `python -m content_arena plan` prints what to make):

| # | Pillar | Format |
|---|---|---|
| 1 | `what-if` — a surreal or philosophical thought experiment grounded in Telugu life ("మీ 20s లో ఒక్క రోజు redo చేయగలిగితే?", "What if salary రోజూ వస్తే?") | 35–45 s: hook in the action → the premise plays out with a twist → "మీరైతే ఏం చేస్తారు?" + countdown → the twist/ending → loop line |
| 2 | `moral-dilemma` — a sharp choice with no easy answer (found wallet with ₹50,000 and a sick child's photo; friend's resume lie) | 35–45 s: situation in 3 lines → A or B → comment + countdown → how our story ends / a thoughtful take |
| 3 | `modern-dilemma` — relatable 25–34 life: work-life balance, office politics, EMIs, in-laws, career switch, weddings, WFH | 45–60 s: a funny-real situation → the dilemma → A/B + countdown → a smart resolution |
| 4 | `twist-story` — Katha Twist-style emotional or mystery story with Nikhil & Ananya (hook 3 s → relatable problem → clues → emotional/unexpected twist → a question) | 45–60 s: the twist is explained in the same reel; a theory/feeling question for the comments |

**From Mon 30 Nov 2026 (owner, 25 Nov): Office Politics every day** — the comedy series with Ramesh (hero), the
same manager (villain) and Suresh (support), one episode a day at 7:30 AM (`OFFICE_START` in `schedule.py`; pillar
`office-comedy`). The four-type rotation above is paused until the owner says otherwise.
**On break from 10 Dec 2026 (owner, 8 Dec: "from tomorrow let's stop the reels… let's take a break"):** no new reels
are made (the evening/morning office runs are paused) until the owner comes back with a new plan; approved rows still
post through `publish.yml`.
**Samethalu (owner, 4 Dec 2026, from the 5 Dec reel):** every reel says its point through a Telugu సామెత that
matches the story instead of stating it directly — e.g. a character answers the manager with the proverb, or the
ending card is the proverb ("ఆడలేక మద్దెల ఓడు అన్నట్టు…"). Use real, well-known traditional samethalu only (never invent
one and call it a sametha), quote the exact wording, and skip any that mock caste, religion, region, gender or a
body; the owner reviews the Telugu, so flag the sametha and its meaning in the evening note.

No fact videos (micro-docs retired 12 Nov 2026). Stories are fiction — say "a fictional situation/story" in the caption.

**Quality bar (owner, 13 Nov 2026): premium, adult, clever — never childish or low-level.** Each script needs a
real hook (conflict, stakes or a surprising fact in line 1), a turn/twist, a payoff that makes people comment or
rewatch, and specific details (places, money, situations Telugu viewers live). No preaching; let the viewer decide.
Length caps: 35–45 s (what-if, moral-dilemma), 45–60 s (modern-dilemma, twist-story), ~12–14 lines; write short so
the voice never needs rushing. Open on the action (title appears a beat later);
end with a **loop** line that sends people back to the start when it fits.
**Recurring leads (owner, 12 Nov 2026): Nikhil (28, Hyderabad software engineer, thoughtful, a little introverted)
and Ananya (27, his close friend, confident, curious, empathetic)** star in the what-if, moral-dilemma, modern-dilemma
and series reels — same look in every reel (Nikhil: charcoal shirt, short hair, light stubble; Ananya: teal kurta,
shoulder-length hair), our own drawings. **Voices by temperament (owner, 12 Nov 2026):** aggressive and fearful characters get **Telangana Telugu** voices;
smooth, emotional and cool characters get **Andhra (standard coastal) Telugu** voices — ElevenLabs library voices
(`VOICE_BANK`/`profile_for` in `elevenvoice.py`; Nikhil = cool → Andhra, Ananya = emotional → Andhra by default). One
voice per character per reel; the dialect of the *lines* follows the voice (owner reviews it).
Gopi stays the narrator/host (micro-docs, festivals); Pinky only as a cameo; parents/colleagues made per story.
**Series (owner, 12 Nov 2026):** a longer story can run as a 6-reel series (Mon–Sat, 18:30; `SERIES_WEEKS` in
`schedule.py`; first one 16–21 Nov), under a series name inside Reel Rasam (the channel name stays). Every episode
answers its own question in the same reel (our rule) and ends on a hook into tomorrow's episode; episode 6 resolves
the big mystery. Inspiration: the owner's "KATHA TWIST" packs (hook 3 s → relatable problem → clues → emotional or
unexpected twist → a question) — written fresh by us, every twist must survive a rewatch (no plot holes). Retired pillars
(podupu, book-story, life-lesson, 9–12 Nov) keep their rules for festival or special reels.

**Freshness rule (owner, 12 Nov 2026):** pick stories and facts that at least ~70% of the audience does *not* already
know — no "everyone knows this" topics (Koh-i-Noor, Taj Mahal, Tenali Rama's famous tales, viral WhatsApp facts).
Prefer surprising local angles ("this happened in Secunderabad"). If the premise wouldn't surprise you, pick another.

**Micro-doc and dilemma facts:** every fact, number, date and name in a micro-doc needs a source in `Facts to verify`
(rule 2); no true crime or gore (family-friendly); real people only with sourced facts, never invented quotes.
Dilemmas are fiction — say so in the caption when a story could look real ("a fictional situation").

**Owner's rule (9 Nov 2026): every answer is revealed in the same reel — never held for a later reel.** (Dilemmas: the
reveal is how the story ends / the smart take — never an invented "most people chose…" number.)

**Format (owner-approved 9 Nov 2026): 2D animated reels** made with `tools/anim2d/`; **from 12 Nov each reel gets its own art
style** (neon / clay / paper / pixel / flat via `tools/anim2d/skins.js`; `plan` gives a default, but the Editor picks the style
that suits the story and may switch per scene with `setSkin()` — e.g. neon for a 2 AM thriller, paper for a flashback) (our drawn cast — Gopi hosts,
Pinky guesses — lip-synced Gemini voices, synthesized music/SFX, Telugu subtitles). Card reels (`shots.json` with
`card`s → `python -m content_arena assemble`) are the quick fallback. No owner uploads are needed.

**Interaction beats in every reel** (wording adapted to the reel; Tenglish, talk to the viewer):
1. 0–3 s hook ("Hey! ఆగండి… 90% మంది దీన్ని solve చేయలేరు!").
2. ~5 s: "Answer చివర్లో ఉంది… చివరి వరకు చూడండి!" (on screen: ANSWER AT THE END 👀).
3. After the clues: "ఇలాంటివి రోజూ కావాలంటే… follow చేయండి, YouTube లో subscribe!" (animated follow tap).
4. Right before the reveal: "Answer reveal అయ్యే ముందే… మీ answer comment లో పెట్టండి!" + 5 s countdown.
5. After the reveal: "మీ answer correct ఆ? Comment లో ✅ పెట్టండి!".
6. Share: "ఈ riddle మీ friend కి share చేసి… వాళ్ళ knowledge check చేయండి!" (stories: "మీ పిల్లలకి share చేయండి").
7. Close: "Follow చేయండి… subscribe చేయండి… రేపు ఇంకో twist!" + end card.

**Book and lesson content — how to stay safe and true:**
- Public-domain classics retold in our own words, or a modern book's *idea* explained in our own words with the
  book and author named. Never copy text; quote at most one short line, always attributed.
- Every quote, attribution and claim needs a source in `Facts to verify`; mark adaptations ("retold and adapted
  from …") in the caption. Never invent a quote or put words in a real person's mouth.
- Nothing that mocks or argues about religion, caste, region or politics; drop caste labels and ritual details
  from old stories. Keep it family-friendly.
- Riddles: traditional folk riddles or our own originals, with exactly one fair answer.
- Mark AI-generated/altered content where the platform asks (YouTube "altered or synthetic", Meta AI label).

The old cinema pillars (comedy, ott-weekly, tfi-fact, quiz; 28 Oct – 8 Nov 2026) are retired; their safety
rules (no star lookalikes, no film footage/music) still apply to anything cinema-related.

Language: Telugu-first slides and cards (Telugu script, English terms where natural).
**Captions (owner, 23 Nov 2026, from 24 Nov): short — no story text.** Instagram caption and YouTube description are only:
the reel's heading + 1–2 emoji that describe it (e.g. 😂 for comedy), the follow line
`Follow 👉 Instagram @_reelrasam | YouTube @reel_rasam`, then the hashtags (Instagram: the fixed 5 above).
No story summary, no Telugu/English paragraphs, no CTA paragraph (the reel itself carries the CTAs). Spoken scripts are natural Tenglish.

**Spoken style (reels): talk *to* the viewer, never read a paragraph.** Open with a scroll-stopping
hook ("Hey! ఆగండి ఆగండి… scroll చేయకండి!"), use short punchy lines (one idea each, ≤ ~12 words),
questions to the viewer ("Ready ఆ?", "మీరు ఈ కథ విప్పగలరా?"), reactions and countdowns
("Number one —"), and a direct CTA ("follow కొట్టండి, bell నొక్కండి!"). Voices (owner-approved
28 Oct 2026): **Gemini TTS** — since 9 Nov via the **Gemini API / AI Studio key** (network secret for
`generativelanguage.googleapis.com`, free tier; the Cloud project's billing account is inactive), each line acted from a per-line `act` direction, sped up 15% (owner 12 Nov: 10% more than the earlier 5%; `SPEED` in
`assemble.py` and `tools/anim2d/voices.py`; ElevenLabs/Sarvam stay at +5%); host=Puck, cast voices Gopi=Puck, Chinna=Fenrir, Pandu=Algenib, Pinky=Leda, Amma=Kore (~₹2 per reel,
$300 trial credit). **From 11 Nov 2026 ElevenLabs goes first** (`eleven_v3`, Gopi=Liam, Pinky=Jessica pitched up; story characters cast by
temperament from Telugu library voices — see "Voices by temperament" above — paid plan, else built-ins automatically; key = network secret
for `api.elevenlabs.io`, header `xi-api-key`) while the key has credits, then Gemini, then Sarvam — automatic
(`src/content_arena/elevenvoice.py`). Owner's choice; note the ElevenLabs free plan is non-commercial. Every take is auto-checked (length + a Gemini listener) and re-taken if it reads the
direction aloud or drags. Old house voice (fallback only): Sarvam bulbul:v3 `shubh`, pace 1.18, temp 0.9.

## Pipeline and status flow

```
/content-manager  →  content/<YYYY-MM-DD>-<slug>/brief.md            row: idea
instagram-worker  →  slides.json + caption.md                        row: drafted
render + upload   →  rendered/*.png (+ .jpg) → public URLs (R2)      row: rendered
owner (Sheet/CLI) →                                                  row: approved | rejected
publish (Actions) →  Instagram / Facebook                            row: posting → posted | failed
```

- One table row per **platform post** (`<post-slug>-instagram`, `-youtube` for reels; `-facebook` once a Page exists).
- **Instagram hashtags from 23 Nov 2026 (owner):** every reel uses `#fyp #explorepage #reels #insta #telugu` (5 = Instagram's cap; the older per-pillar sets below now apply to YouTube only).
- **Hashtags (owner, 9 Nov 2026: use the high-reach ones):** Instagram allows only **5** (its cap since Dec 2025),
  so pick the biggest *relevant* tags — e.g. riddle reel: `#telugu #telugureels #riddles #podupukathalu #reelrasam`;
  story: `#telugu #telugureels #telugustories #moralstories #reelrasam`. From 13 Nov: what-if `#telugu #telugureels #whatif
  #telugustories #reelrasam`; moral-dilemma `#telugu #telugureels #moraldilemma #whatwouldyoudo #reelrasam`; micro-doc
  `#telugu #telugureels #history #facts #reelrasam`; modern-dilemma `#telugu #telugureels #relatable #lifelessons #reelrasam`. YouTube: up to **15** — `#shorts` + 2 big
  ones first (shown above the title), then e.g. `#telugu #telugushorts #riddles #riddle #brainteaser #puzzle
  #iqtest #teluguriddles #podupukathalu #kathalu #telugustories #reelrasam`. Tags must match the reel (unrelated
  trending tags get a video ignored); YouTube drops all tags if a video has more than 60.
- **Publish time (owner, 13 Nov 2026: one reel a day, in the morning):** ~7:30 AM IST (`.github/workflows/publish.yml`;
  backup check 7:32 AM); the evening run makes it the night before and the owner approves it by 7 AM.
- Allowed transitions are enforced in `src/content_arena/table.py`. Scripts
  never move a row into `approved` except via the owner's explicit
  `approve` command, and never touch `approved`/`posted` rows when syncing.
- **Instagram story (owner, 13 Nov 2026):** the owner wants the shared-reel *card* (with the link to the post) in the
  story, which the Instagram API cannot create — so no automatic story; after each post the 7:32 AM backup run reminds the
  owner to share it (reel → Share → Add to story). `INSTAGRAM_VIDEO_STORY=on` would post the plain video instead.
- `publish` posts **at most one row per platform** per run, oldest `approved` first, and
  defaults to dry run; `--live` is required to actually post.

## Commands

```bash
python -m content_arena trends                    # trending candidates (JSON)
python -m content_arena render content/<post>     # slides.json → rendered/*.png + *.jpg
python -m content_arena sync content/<post>       # upload images + create/update table rows
python -m content_arena list [--status approved]
python -m content_arena approve <row-id>          # owner only — never run this yourself
python -m content_arena publish [--live]
python -m content_arena insights [--days 30]       # read-only Instagram dashboard (runs in the insights workflow)
python -m content_arena refresh-ig-token          # owner: extend the 60-day IG token (touches account)
python -m content_arena youtube-auth              # owner, once: connect @reel_rasam (touches account)
python -m unittest discover -s tests              # tests (no network, no accounts)
```

## Rules (non-negotiable)

1. **Original content only.** Never copy other creators' scripts, clips,
   music, designs, posters or stills. Visuals are our own HTML/CSS; movie
   titles appear as text only.
2. **Never invent statistics or facts.** Every number, date, name or claim
   must come from a source that is linked in the brief's `Facts to verify`
   section. If a fact can't be sourced, drop it or mark it `UNVERIFIED` —
   the owner decides. Box-office figures are always labelled as trade
   estimates with the source named on the slide.
3. **Explain with a real example.** Explainers use a well-known hit (e.g. a
   major Telugu release) with sourced numbers, not abstract or made-up ones.
   Show the arithmetic and check it.
4. **Secrets** (tokens, IDs, keys) live only in `.env` (git-ignored), the
   cloud environment settings, or GitHub Actions secrets. Never hard-code,
   print, log or commit them. `.env.example` lists names only.
5. **Ask the owner before** installing anything, or running any command that
   touches their accounts (`sync` uploads, `publish --live`, token exchange).
6. **Keep it cheap:** free tiers and open-source first. Flag any cost.
7. **Telugu text is reviewed by the owner** — flag anything you're unsure of.

## Layout

```
.claude/skills/content-manager/SKILL.md   manager skill
.claude/agents/instagram-worker.md        carousel worker
brand/brand.json, brand/fonts/            colours, fonts (OFL licences included)
templates/carousel/slide.html.j2          slide template (1080×1350)
content/<date>-<slug>/                    brief.md, slides.json, caption.md, rendered/
src/content_arena/                        Python package
docs/meta-setup-checklist.md              Meta account/app/token setup
docs/youtube-setup.md                     YouTube OAuth + API audit (uploads are private until audited)
tools/anim2d/                             2D animated reel engine (default format; see its README)
tools/reel/                               reel renderer prototype (HTML scenes + Gemini narrator + ffmpeg)
.github/workflows/publish.yml             twice-daily publish (guarded by PUBLISH_ENABLED)
.github/workflows/refresh-ig-token.yml    twice-monthly IG token refresh (guarded by PUBLISH_ENABLED)
```
