// Fait le MP4 d'une histoire dans out/.
//
//   npm run rendu -- le-telephone-de-jeddi
//   npm run rendu -- le-telephone-de-jeddi --sans-traduction
//
// Prépare d'abord les voix (npm run voix) pour prendre en compte tes derniers enregistrements.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith("--"));
if (!id) {
  console.error("Utilisation : npm run rendu -- <histoire> [--sans-traduction]");
  process.exit(1);
}
execFileSync("node", [join(root, "scripts", "voix.mjs"), id], { stdio: "inherit" });

// Sur un serveur où Remotion ne peut pas télécharger son navigateur, on prend celui qui est installé.
const env = { ...process.env };
if (!env.REMOTION_BROWSER && existsSync("/opt/pw-browsers")) {
  const d = readdirSync("/opt/pw-browsers").find((x) => x.startsWith("chromium_headless_shell-"));
  const bin = d && join("/opt/pw-browsers", d, "chrome-headless-shell-linux64", "chrome-headless-shell");
  if (bin && existsSync(bin)) env.REMOTION_BROWSER = bin;
}

const props = JSON.stringify({ id, traduction: !args.includes("--sans-traduction"), voix: null });
execFileSync("npx", ["remotion", "render", id, join("out", `${id}.mp4`), "--codec=h264", "--crf=20", `--props=${props}`], { stdio: "inherit", cwd: root, env });
