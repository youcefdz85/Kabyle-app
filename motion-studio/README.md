# Tafsut Motion: your AI video-editing system

**Tafsut** (ⵜⴰⴼⵙⵓⵜ, "spring" in Kabyle) is your own motion-graphics style: warm dark cards, coral / saffron /
enamel-green accents taken from Kabyle pottery and jewellery, an Amazigh geometric band, the ⵣ as your
signature, and Bricolage Grotesque + DM Sans + JetBrains Mono type. It is dark-first, because most people
watch at night.

It follows the method in the video: build a graphics library, find your style by *choosing* from many
options instead of inventing one, then automate the edit and turn it into a skill.

![All 28 templates in the Tafsut style](docs/library.png)

Watch them move: [docs/tafsut-showreel.mp4](docs/tafsut-showreel.mp4)

| File | What it is |
|---|---|
| `studio.html` | **Style lab + library.** Pick colours, fonts, card, background; "Explore styles" shows 12 random ideas to choose from. Click any graphic to edit its text and copy it as a cue. |
| `engine/` | The graphics engine (`mg.js`), styles (`style.js`, `mg.css`) and 28 templates (`templates.js`). |
| `style.json` | Your chosen style. Every render uses it. Download a new one from Studio. |
| `CATALOG.md` | Every template and its props (regenerate: `node tools/catalog.mjs`). |
| `tools/render.mjs` | Renders graphics to transparent video, frame-exact. |
| `tools/edit.py` | The edit pipeline: analyze → autoplan → compose. |
| `../.claude/skills/tafsut-edit` | The Claude Code skill: "edit `raw.mp4` as a short" runs the whole thing. |
| `MONEY.md` | How to turn this into income. |

## Set up (once, on your computer)

You need **Node 18+**, **Python 3.9+**, **ffmpeg**, and Claude Code.

```bash
cd motion-studio
npm install                      # playwright
npx playwright install chromium  # the headless browser that renders the graphics
pip install faster-whisper       # transcription: word timings, retake detection, captions
```

Open `studio.html` through a local server (fonts don't load from `file://`):

```bash
npx serve .        # or: python3 -m http.server 8000   then open http://localhost:8000/studio.html
```

## Edit a video

Easiest: in Claude Code, from the repo folder, say:

> Edit ~/Videos/raw.mp4 as a vertical short using the tafsut-edit skill.

By hand:

```bash
python3 tools/edit.py analyze  raw.mp4                       # speech blocks + transcript
python3 tools/edit.py autoplan raw.analysis.json vertical    # cuts silences and retakes
# add graphics to raw.plan.json → "cues" (see CATALOG.md), then:
python3 tools/edit.py compose  raw.plan.json                 # → raw.final.mp4
```

A cue looks like this (`at` is in seconds of the *finished* video):

```json
{ "at": 4.5, "template": "stat", "layout": "split", "duration": 4,
  "props": { "kicker": "Views in 30 days", "value": 30000000, "suffix": "+", "label": "using AI edits only" } }
```

Layouts: `full` (graphic covers the frame), `split` (your face sits in the slot next to it, with a
crossfade in and out), `overlay` (lower third and captions on top of your face).

Quick checks: `node tools/render.mjs stills` renders one still per template into `build/stills/`
(`--format vertical`, `--layout split`, `--only stat,bars`).

## Speed

On a 4-core cloud box a 15 s test edit with 4 graphics took about 40 s, most of it rendering graphics.
To go faster: `--jobs 4` or more for parallel rendering (set `"jobs"` in the plan), a stronger machine,
or a cloud box with a free tier (as the video suggests: start local, move to a cloud/VPS when you have clients).

## Make it more *yours*

The fastest way to improve the style is to ask Claude for variants and pick:

> In motion-studio, give me 6 new palettes inspired by Kabyle pottery and add them to style.js.

> Create 10 new templates in templates.js for teaching Kabyle vocabulary, in the same style. Run the stills and show me.

> The headlines are too big in split layout. Make them 10% smaller.
