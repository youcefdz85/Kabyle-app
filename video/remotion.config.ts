import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// "angle" uses the GPU when there is one and falls back to software rendering,
// so three.js scenes render both on a laptop and on a server.
Config.setChromiumOpenGlRenderer("angle");

// Optional: point Remotion at a Chrome you already have (set REMOTION_BROWSER).
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
