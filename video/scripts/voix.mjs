// Prépare tes enregistrements pour la vidéo.
//
//   npm run voix -- le-telephone-de-jeddi     (une histoire)
//   npm run voix                              (toutes)
//
// Mets tes enregistrements dans public/voix/<histoire>/, nommés par numéro de
// réplique : 01.m4a, 02.m4a, 03.mp3… (n'importe quel format audio).
// Le script enlève les silences au début et à la fin, égalise le volume,
// mesure la durée et calcule le mouvement de la bouche.
// La vidéo s'adapte ensuite à la durée de chaque enregistrement.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { histoires } from "../src/episodes/index.ts";

const FPS = 30;
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const AUDIO = /\.(m4a|mp3|wav|aac|ogg|oga|opus|webm|mp4|caf|flac|amr|3gp)$/i;

const ff = (args) => execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", ...args]);
const duree = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

function bouche(file) {
  const pcm = execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-i", file, "-f", "s16le", "-ac", "1", "-ar", "12000", "-"], { maxBuffer: 1 << 28 });
  const smp = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
  const per = 12000 / FPS;
  const out = [];
  for (let i = 0; i < smp.length; i += per) {
    let sum = 0;
    const end = Math.min(smp.length, i + per);
    for (let j = i; j < end; j++) sum += smp[j] * smp[j];
    out.push(Math.sqrt(sum / Math.max(1, end - i)) / 32768);
  }
  const peak = Math.max(0.0001, ...out);
  return out.map((v) => Math.round(Math.min(1, (v / peak) * 1.4) * 100) / 100);
}

const wanted = process.argv[2];
const list = wanted ? histoires.filter((h) => h.id === wanted) : histoires;
if (!list.length) {
  console.error(`Pas d'histoire « ${wanted} ». Histoires : ${histoires.map((h) => h.id).join(", ")}`);
  process.exit(1);
}

for (const h of list) {
  const dir = join(root, "public", "voix", h.id);
  const out = join(dir, "_rendu");
  mkdirSync(out, { recursive: true });
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => AUDIO.test(f)) : [];
  const total = h.scenes.reduce((n, s) => n + s.repliques.length, 0);
  const lignes = [];
  let n = 0;
  console.log(`\n${h.titre} (${h.id})`);
  for (const scene of h.scenes) {
    for (const r of scene.repliques) {
      n += 1;
      const num = String(n).padStart(2, "0");
      const src = files.find((f) => f.replace(/\.[^.]+$/, "").replace(/^0+/, "") === String(n));
      if (!src) {
        lignes.push(null);
        console.log(`  ${num}  ✗ manque   ${(h.personnages[r.qui]?.nom ?? "Narrateur")} : ${r.fr}`);
        continue;
      }
      const wav = join(out, `${num}.wav`);
      ff(["-i", join(dir, src), "-af",
        "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse,loudnorm=I=-15:TP=-1.5",
        "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", wav]);
      const d = Math.round(duree(wav) * 1000) / 1000;
      lignes.push({ fichier: `voix/${h.id}/_rendu/${num}.wav`, duree: d, bouche: bouche(wav) });
      console.log(`  ${num}  ✓ ${d.toFixed(1).padStart(4)} s  ${(h.personnages[r.qui]?.nom ?? "Narrateur")}`);
    }
  }
  writeFileSync(join(out, "voix.json"), JSON.stringify({ fps: FPS, lignes }));
  const ok = lignes.filter(Boolean).length;
  console.log(`  → ${ok}/${total} répliques enregistrées.`);
}
