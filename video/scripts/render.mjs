// Renders an episode to MP4 in out/.
//
//   npm run render -- couscous-de-setti            (vertical + horizontal)
//   npm run render -- couscous-de-setti vertical   (only 9:16)
//   npm run render -- couscous-de-setti horizontal (only 16:9)
//
// Builds the voices first if they are missing.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [id, format] = process.argv.slice(2);
if (!id) {
  console.error("Usage: npm run render -- <episode-id> [vertical|horizontal]");
  process.exit(1);
}

if (!existsSync(join(root, "public", "voices", id, "manifest.json"))) {
  execFileSync("node", [join(root, "scripts", "voice.mjs"), id], { stdio: "inherit" });
}

// Use a Chrome that is already installed if Remotion cannot download its own
// (for example on a server with restricted network access).
const env = { ...process.env };
if (!env.REMOTION_BROWSER && existsSync("/opt/pw-browsers")) {
  const dir = readdirSync("/opt/pw-browsers").find((d) => d.startsWith("chromium_headless_shell-"));
  const bin = dir && join("/opt/pw-browsers", dir, "chrome-headless-shell-linux64", "chrome-headless-shell");
  if (bin && existsSync(bin)) env.REMOTION_BROWSER = bin;
}

for (const f of format ? [format] : ["vertical", "horizontal"]) {
  const out = join("out", `${id}-${f}.mp4`);
  console.log(`Rendering ${out}…`);
  execFileSync("npx", ["remotion", "render", `${id}-${f}`, out, "--codec=h264", "--crf=20"], { stdio: "inherit", cwd: root, env });
}
