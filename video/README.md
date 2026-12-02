# Kabyle 3D videos

3D animated videos about Kabyle culture and humour, voiced in French, with
real Kabyle words spoken by a native speaker.

- **three.js** (through React Three Fiber) draws the 3D scenes and characters.
- **Remotion** sequences them, adds the audio and the captions, and renders MP4.
- Every episode comes in **9:16** (Shorts, Reels, TikTok) and **16:9** (YouTube).

Nothing here changes the Awal app: this folder isn't published to GitHub Pages.

## Set up (once)

You need [Node.js](https://nodejs.org) 22.18 or newer, `ffmpeg`, and `espeak-ng`
for the free offline French voice.

    cd video
    npm install

Install the other tools:
- macOS: `brew install ffmpeg espeak-ng`
- Ubuntu/Debian: `sudo apt install ffmpeg espeak-ng mbrola mbrola-fr1 mbrola-fr4`
- Windows: `winget install ffmpeg` and the espeak-ng installer from its GitHub releases.

## Make a video

    npm run voice -- couscous-de-setti     # build the voice track
    npm run studio                         # preview and edit in the browser
    npm run render -- couscous-de-setti    # write MP4s to out/

`npm run render -- couscous-de-setti vertical` renders only the 9:16 version.

## Write a new episode

1. Copy `src/episodes/couscous-de-setti.ts` to a new file, for example `src/episodes/le-mariage.ts`.
2. Change `id`, `title`, the characters and the lines.
3. Add it to the list in `src/episodes/index.ts`.
4. Run `npm run voice -- le-mariage`, then preview in the studio.

Each line looks like this:

```ts
{ who: "setti", kab: "Seksu", clip: "table-seksu", kabMeaning: "Couscous", action: "point",
  fr: "Un sandwich ? Ce n'est pas de la nourriture, ça. Tiens, mange." }
```

| Field | What it does |
|---|---|
| `who` | The character speaking. |
| `kab` | Kabyle words, said first and shown in a big badge. |
| `clip` | The native-speaker recording of `kab`: a file name from the app's `audio/` folder, without the extension. |
| `kabMeaning` | French meaning shown under the badge. |
| `fr` | The French line: spoken by the voice and shown as word-by-word captions. |
| `action` | `wave`, `laugh`, `shrug`, `point`, `nod`, `jump` or `eat`. |
| `pause` | Extra silence after the line, in seconds. |

Settings: `village` (houses with tile roofs, olive trees, prickly pears, the
Djurdjura) and `house` (painted walls, clay jars, rug, couscous on the meida).
Characters: `setti`, `jeddi`, `mokrane`, `yemma`. They're built in
`src/three/Character.tsx` and the settings in `src/three/World.tsx`. The Kabyle
motifs (dresses, scarf, fouta, walls, pottery, rug) are in `src/three/patterns.ts`.

## Better voices

The free voice (espeak-ng) sounds robotic. For natural French voices, set an API key
before `npm run voice`:

- **ElevenLabs** (best): `export ELEVENLABS_API_KEY=...` and put a voice id in each
  character's `voice.elevenlabs`.
- **OpenAI**: `export OPENAI_API_KEY=...`. Each character's `voice.openai` and
  `voice.style` choose the voice and the tone.

Lines that haven't changed are not generated again.

## Your own recordings, including whole lines in Kabyle

Put a recording at `public/voices/<episode id>/custom/s<scene>-l<line>.m4a` (or `.wav`/`.mp3`)
and run `npm run voice` again. It replaces that line's voice, so you can dub any line,
or a whole episode, in Kabyle. Numbers start at 0: the first line of the second scene is `s1-l0`.
Lips and timing follow the recording automatically.

To use more native Kabyle words, record them in the app's studio (`#/record`) and put
them in `../audio/`. Every file there can be used as a `clip`.

## Background music

Put a music file you have the rights to in `public/music/` and add
`music: "file.mp3"` to the episode. It gets quieter while someone speaks.
