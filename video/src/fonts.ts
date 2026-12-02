import { continueRender, delayRender, staticFile } from "remotion";

// Nunito for everything, plus a tiny piece of Noto Sans for the Kabyle
// letters Nunito doesn't have (ɛ Ɛ ɣ Ɣ).
export const FONT = "Nunito, KabyleExtra, sans-serif";

let loaded = false;
export function loadFonts() {
  if (loaded || typeof document === "undefined") return;
  loaded = true;
  const handle = delayRender("Chargement des polices");
  const faces = [
    new FontFace("Nunito", `url(${staticFile("fonts/nunito-latin.woff2")}) format("woff2")`, { weight: "200 1000" }),
    new FontFace("Nunito", `url(${staticFile("fonts/nunito-latin-ext.woff2")}) format("woff2")`, {
      weight: "200 1000",
      unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
    }),
    new FontFace("KabyleExtra", `url(${staticFile("fonts/kabyle-extra.woff2")}) format("woff2")`, { weight: "100 1000" }),
  ];
  Promise.all(faces.map((f) => f.load()))
    .then((list) => list.forEach((f) => document.fonts.add(f)))
    .catch((e) => console.warn("Police non chargée", e))
    .finally(() => continueRender(handle));
}
