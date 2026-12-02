// Builds the voice track of an episode: one WAV file per line, plus a manifest
// with each line's length and mouth movement.
//
//   npm run voice -- couscous-de-setti     (one episode)
//   npm run voice                          (every episode)
//
// Each line is: [native Kabyle recording from ../audio] + [French speech].
// French speech comes from, in order of preference:
//   1. your own recording in public/voices/<episode>/custom/s<scene>-l<line>.(wav|mp3|m4a)
//      (this replaces the whole line, so you can dub a line fully in Kabyle);
//   2. ElevenLabs, if ELEVENLABS_API_KEY is set and the character has a voice id;
//   3. OpenAI, if OPENAI_API_KEY is set;
//   4. espeak-ng (offline, robotic, always available).
// Force one with VOICE_ENGINE=espeak|elevenlabs|openai.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { episodes } from "../src/episodes/index.ts";

const FPS = 30;
const RATE = 44100;
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appAudio = join(root, "..", "audio");

const ff = (args) => execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", ...args]);
const toWav = (input, output, filters = "") =>
  ff(["-i", input, ...(filters ? ["-af", filters] : []), "-ac", "1", "-ar", String(RATE), "-c:a", "pcm_s16le", output]);

function pickEngine(voice) {
  const forced = process.env.VOICE_ENGINE;
  if (forced) return forced;
  if (process.env.ELEVENLABS_API_KEY && voice.elevenlabs) return "elevenlabs";
  if (process.env.OPENAI_API_KEY) return "openai";
  return "espeak";
}

async function speak(text, voice, engine, outWav, tmp) {
  if (engine === "espeak") {
    const raw = join(tmp, "espeak.wav");
    execFileSync("espeak-ng", ["-a", "70", "-v", voice.espeak || "fr", "-s", String(voice.speed ?? 150), "-p", String(voice.pitch ?? 50), "-w", raw, text]);
    toWav(raw, outWav);
    return;
  }
  let res;
  if (engine === "elevenlabs") {
    if (!voice.elevenlabs) throw new Error("This character has no `voice.elevenlabs` id.");
    res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice.elevenlabs}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_multilingual_v2", language_code: "fr" }),
    });
  } else if (engine === "openai") {
    res = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice: voice.openai || "alloy",
        input: text,
        instructions: `Speak in French. ${voice.style ?? ""}`,
        response_format: "mp3",
      }),
    });
  } else {
    throw new Error(`Unknown VOICE_ENGINE "${engine}"`);
  }
  if (!res.ok) throw new Error(`${engine} failed (${res.status}): ${await res.text()}`);
  const mp3 = join(tmp, "tts.mp3");
  writeFileSync(mp3, Buffer.from(await res.arrayBuffer()));
  toWav(mp3, outWav);
}

const duration = (file) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());

/** Loudness per video frame, scaled to 0-1, for lip movement. */
function mouthCurve(file) {
  const pcm = execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-i", file, "-f", "s16le", "-ac", "1", "-ar", "12000", "-"], {
    maxBuffer: 1 << 28,
  });
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
  const per = 12000 / FPS;
  const out = [];
  for (let i = 0; i < samples.length; i += per) {
    let sum = 0;
    const end = Math.min(samples.length, i + per);
    for (let j = i; j < end; j++) sum += samples[j] * samples[j];
    out.push(Math.sqrt(sum / Math.max(1, end - i)) / 32768);
  }
  const peak = Math.max(0.0001, ...out);
  return out.map((v) => Math.round(Math.min(1, (v / peak) * 1.3) * 100) / 100);
}

function findCustom(dir, name) {
  if (!existsSync(dir)) return null;
  const hit = readdirSync(dir).find((f) => f.replace(/\.[^.]+$/, "") === name);
  return hit ? join(dir, hit) : null;
}

function findClip(clip) {
  const hit = existsSync(appAudio) && readdirSync(appAudio).find((f) => f.replace(/\.[^.]+$/, "") === clip && !f.endsWith(".md"));
  if (!hit) throw new Error(`No recording "${clip}" in ${appAudio}`);
  return join(appAudio, hit);
}

async function build(ep) {
  const outDir = join(root, "public", "voices", ep.id);
  const customDir = join(outDir, "custom");
  const tmp = join(outDir, ".tmp");
  mkdirSync(tmp, { recursive: true });
  const manifestPath = join(outDir, "manifest.json");
  const old = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : null;
  const engines = new Set();
  const lines = [];

  for (const [s, scene] of ep.scenes.entries()) {
    lines.push([]);
    for (const [l, line] of scene.lines.entries()) {
      const name = `s${s}-l${l}`;
      const file = `voices/${ep.id}/${name}.wav`;
      const wav = join(root, "public", file);
      const voice = ep.characters[line.who]?.voice;
      if (!voice) throw new Error(`Scene ${s + 1}, line ${l + 1}: unknown character "${line.who}"`);
      const custom = findCustom(customDir, name);
      const engine = custom ? "custom" : line.fr ? pickEngine(voice) : "none";
      engines.add(engine);

      const key = createHash("sha1")
        .update(JSON.stringify([engine, voice, line.fr, line.clip, custom && readFileSync(custom).length]))
        .digest("hex");
      const cached = old?.lines?.[s]?.[l];
      if (cached?.key === key && existsSync(wav)) {
        lines[s].push(cached);
        continue;
      }

      let frStart = 0;
      if (custom) {
        toWav(custom, wav, "loudnorm=I=-16:TP=-1.5");
      } else {
        const parts = [];
        if (line.clip) {
          const kab = join(tmp, "kab.wav");
          // Trim the silence phone recordings have at both ends.
          toWav(findClip(line.clip), kab,
            "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5");
          parts.push(kab);
          if (line.fr) {
            const gap = join(tmp, "gap.wav");
            ff(["-f", "lavfi", "-i", `anullsrc=r=${RATE}:cl=mono`, "-t", "0.25", "-c:a", "pcm_s16le", gap]);
            parts.push(gap);
            frStart = duration(kab) + 0.25;
          }
        }
        if (line.fr) {
          const fr = join(tmp, "fr.wav");
          await speak(line.fr, voice, engine, join(tmp, "fr-raw.wav"), tmp);
          toWav(join(tmp, "fr-raw.wav"), fr, "loudnorm=I=-16:TP=-1.5");
          parts.push(fr);
        }
        if (!parts.length) throw new Error(`Scene ${s + 1}, line ${l + 1} has no "fr" and no "clip".`);
        ff([...parts.flatMap((p) => ["-i", p]), "-filter_complex", `concat=n=${parts.length}:v=0:a=1`, "-ac", "1", "-ar", String(RATE), "-c:a", "pcm_s16le", wav]);
      }
      const entry = { file, duration: Math.round(duration(wav) * 1000) / 1000, frStart: Math.round(frStart * 1000) / 1000, mouth: mouthCurve(wav), key };
      lines[s].push(entry);
      console.log(`  ${name}  ${engine.padEnd(10)} ${entry.duration.toFixed(2)}s  ${line.kab ?? ""} ${line.fr ?? ""}`.slice(0, 110));
    }
  }
  rmSync(tmp, { recursive: true, force: true });
  writeFileSync(manifestPath, JSON.stringify({ fps: FPS, engine: [...engines].join("+"), lines }));
  console.log(`✔ ${ep.id}: ${manifestPath}`);
}

const wanted = process.argv[2];
const list = wanted ? episodes.filter((e) => e.id === wanted) : episodes;
if (!list.length) {
  console.error(`No episode "${wanted}". Episodes: ${episodes.map((e) => e.id).join(", ")}`);
  process.exit(1);
}
for (const ep of list) {
  console.log(`Voicing ${ep.id}…`);
  await build(ep);
}
