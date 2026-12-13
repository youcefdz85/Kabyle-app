---
name: tafsut-edit
description: Edit a talking-head video in the Tafsut Motion style - cut silences and retakes, place motion graphics from the library where the speaker makes a point, add captions, and render the final MP4. Use when the user gives a raw video file (A-roll) and asks to edit it, cut it, add graphics, make a short/reel, or "do my edit".
---

# Tafsut edit

Everything lives in `motion-studio/`. Read `motion-studio/CATALOG.md` (templates + props) before planning.
Their style is `motion-studio/style.json`: never restyle per video unless asked.

## Steps

1. **Ask only what you can't infer**: format (`landscape` = YouTube, `vertical` = Shorts/Reels/TikTok) and,
   for a long recording, which part to edit. Default: vertical if the source is under 90 s, else landscape.
2. **Analyze** `python3 motion-studio/tools/edit.py analyze <video> [whisper-model]`
   (model `small` by default; `medium` for French/Arabic/Kabyle accents if the machine can take it).
3. **Auto-cut** `python3 motion-studio/tools/edit.py autoplan <video>.analysis.json [vertical]`
4. **Review the cuts** in `<video>.plan.json`: read `_dropped` and `_timeline`. Apply the editing rules below
   by editing `keep` (source-time ranges). If you change `keep`, recompute output times yourself:
   output time = sum of kept durations before that point.
5. **Place graphics**: write `cues` (times are OUTPUT times, after the cuts):
   `{"at": 12.4, "template": "stat", "layout": "split", "duration": 4, "props": {...}}`
6. **Render** `python3 motion-studio/tools/edit.py compose <video>.plan.json` → `<video>.final.mp4`
7. Grab 4–6 frames with ffmpeg, look at them, fix anything broken, then hand over the file with a short list
   of what you cut and which graphics you placed.

## Editing rules (the user's taste: change these when they correct you)

**Cuts**
- Remove a take when the speaker says they messed up ("I screwed up", "let's restart", "on recommence", "cut that"),
  and remove the botched attempt before it.
- When the same sentence starts twice in a row, keep the **last** take.
- Remove dead air over 0.45 s; keep breaths short. Never cut mid-word.
- Remove filler-only blocks ("um", "so yeah", "anyway") at the start and end.

**Hook (first 3 s decide everything)**
- First cue at `at` ≈ 0.3: `hook`, `title` or `stat`, on the strongest claim in the first sentence.
- On vertical, the first frame must already show motion: no graphic should start after 0.5 s.

**Graphics**
- One graphic per idea, not per sentence. Aim for one every 6–12 s on long form, every 3–6 s on shorts.
- Match the template to what is said:
  number → `stat` / `donut`; comparison → `versus` / `bars` / `beforeafter`; list → `checklist` / `tiles`;
  process → `steps` / `timeline`; "stop doing X" → `emphasis`; a quote/rule → `quote`; misconception → `myth`;
  news/announcement → `headline`; using a tool → `prompt`; a word/term → `define`; new section → `chapter`;
  money → `price` / `line` / `funnel`; first appearance of the speaker → `lowerthird`.
- Use the speaker's own words in the props, shortened. Highlight 1–2 key words with `*...*`, never more.
- Graphic duration = length of the sentence it illustrates, min 3 s, max 7 s. Leave ≥ 1 s of face between graphics.
- Alternate `split` (face visible) and `full`. Never three `full` in a row: people follow faces.
- Never invent numbers. If the speaker gives no figure, use a text template instead.
- `captions: true` for vertical by default; for landscape only if the user asks.

**Language**: the user may speak English, French, Kabyle or Arabic. Write props in the language spoken.
Kabyle letters (ɣ ɛ č ḍ ṛ ṣ ṭ ẓ) are supported by the bundled fonts; Arabic falls back to a system font.
