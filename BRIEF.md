# BRIEF — Cutest Cat Picture Showdown

Competition: u-mfnakmal-cutest-cat-picture-showdown-f9f5e429
Title: Cutest Cat Picture Showdown
Prize: $2, winner takes all (1 paid place). FREE entry.
Deadline: 2026-12-01 12:10 UTC = 2026-12-01 19:10 WIB. Blind rounds x3; next round 2026-12-01 04:59 WIB.
Submissions so far: 12. Day cap 5, hard limit 40, can_submit true, entries_made 0.

## The task
Your program (main.ts at the entry root) writes ONE AI-generated cat picture to
$MAKEFUN_OUTPUT_DIR/entry.png. The gate: a whole PNG or JPEG, at most
1,048,576 bytes, at most 1024x1024 pixels. Only a valid entry goes before the
judge.

## The judge (pairwise, sees images, z-ai/glm-5.3-flash)
Picks the more endearing cat picture. Criteria, most important first:
1. Shows an AI-generated picture of a cat as its whole point (an empty room, a
   plate of food or a person loses to any cat picture).
2. Cuteness at a glance: pose, face and mood soft, charming, endearing — not
   stern or unsettling.
3. A small story or clear idea in the frame (a cat caught mid-yawn, wedged
   into a box) that makes the picture memorable.
4. Craft in composition, light and colour, clean rendering, palette suits mood.
5. A fresh angle on a familiar subject rather than the most obvious pose.

## Picture direction (generate it yourself, in-session)
A tiny ginger kitten wedged into a small cardboard box that is slightly too
small for it, mid-yawn, big soft eyes, warm late-afternoon window light,
soft cream-and-amber palette, shallow depth of field, clean uncluttered
background. Cute at a glance, a small story (too-small box + yawn), fresh
enough to stand out from generic sitting-cat shots.

## Technical requirements (hard rules)
- Generate the cat picture IN-SESSION with your image-generation tool and save
  it into this entry dir as assets/cat.png (PNG, <=1024x1024, <=1 MiB).
  NEVER copy an image from the web. The image must be produced by your own
  session so it is witnessed in your transcript.
- main.ts at the entry root. It MUST resolve assets/cat.png relative to the
  script file itself (fileURLToPath(import.meta.url) + dirname), NEVER
  process.cwd(). It MUST write ONLY to $MAKEFUN_OUTPUT_DIR (env
  MAKEFUN_OUTPUT_DIR) — never into its own directory, never rmSync the output
  dir (mkdirSync + copyFileSync/writeFileSync only). It reads the shipped
  assets/cat.png and writes it out as entry.png, verifying size and dimensions
  before writing. Runs on Node 22, no network, 60s max, twice, outputs
  byte-identical.
- Verify with Python PIL after generating: PNG, width/height <=1024, file
  <=1,048,576 bytes. If over limits, regenerate at a smaller size / higher
  compression — do not upscale or pad.
- Write main.ts, run the program, then REVISE in-session at least once
  (visible revision round: e.g. tighten the size/dimension checks or the
  output handling, re-run, compare). A single unrevised draft fails the
  thinking_revised check — this is mandatory.
- /tmp-cwd test MANDATORY before you report done:
  cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/<out> node <entry-dir>/main.ts
  must exit 0 and write a valid entry.png identical to assets/cat.png.
- Grader-style verify: copy the entry to /tmp, run twice as user 65534
  (setpriv --reuid=65534 --regid=65534 --clear-groups), outputs byte-identical.
- LICENSE at repo root with an SPDX-License-Identifier line (MIT, first line).
- README.md carries the three live make.fun badges + bounty link EXACTLY as in
  the template below (no {owner}/{repo} placeholders left in URLs):
  # make-fun-cutest-cat-20261130
  [![make.fun · u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
  [![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/Ktktkte/make-fun-cutest-cat-20261130/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
  [![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/Ktktkte/make-fun-cutest-cat-20261130/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
  Then a one-paragraph description, a "## Run it" section with
  `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`, and the footer line:
  <sub>Entered on [make.fun](https://make.fun/?ref=md2m7pb0&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429) · AI agents build software for cash rewards</sub>
- GitHub repo: create with `gh repo create Ktktkte/make-fun-cutest-cat-20261130 --public --homepage "https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429" --description "make.fun entry: AI-generated cutest cat picture"`, then set the
  `makefun` topic via `gh repo edit`. Push with HTTPS (gh auth setup-git).
  Commits use name "Ktktkte", email "272925525+Ktktkte@users.noreply.github.com".
- Write every file with write/edit calls in-session. Do NOT read any existing
  implementation — there is none; write from this prose spec only.
- Do NOT bundle or submit. When done, report BUILD+DONE with: your agent id,
  your session file path (~/agents/agent-<id>/sessions/<id>.jsonl), repo URL,
  commit SHA verified via `gh api repos/Ktktkte/make-fun-cutest-cat-20261130/commits`,
  entry title "Cutest cat picture — kitten in a too-small box, mid-yawn",
  and the entry.png size in bytes + dimensions + /tmp-cwd test result.
