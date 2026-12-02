import React, { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { FONT } from "./fonts";
import type { Beat } from "./timing";

/** Répartit les mots sur la durée de la réplique (plus le mot est long, plus il dure). */
function words(text: string, toMs: number): Caption[] {
  // En français, « ! ? : ; » et « sont séparés par une espace : on les colle au mot voisin.
  const list: string[] = [];
  let carry = "";
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (/^[«“]$/.test(w)) carry = w + "\u00a0";
    else if (/^[!?:;»”…]+$/.test(w) && list.length) list[list.length - 1] += "\u00a0" + w;
    else {
      list.push(carry + w);
      carry = "";
    }
  }
  const weight = list.map((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length + 2);
  const total = weight.reduce((a, b) => a + b, 0);
  let t = 80;
  return list.map((w, i) => {
    const len = ((toMs - 80) * weight[i]) / total;
    const c: Caption = { text: (i ? " " : "") + w, startMs: t, endMs: t + len, timestampMs: t + len / 2, confidence: 1 };
    t += len;
    return c;
  });
}

const big: React.CSSProperties = {
  fontFamily: FONT,
  fontWeight: 1000,
  fontSize: 96,
  textTransform: "uppercase",
  WebkitTextStroke: "18px #111",
  paintOrder: "stroke fill",
  letterSpacing: 1,
  lineHeight: 1.08,
  whiteSpace: "pre",
};

/** Sous-titres façon shorts : 2-3 mots à la fois, le mot dit en jaune. */
export const Captions: React.FC<{ beat: Beat; frame: number; translate: boolean }> = ({ beat, frame, translate }) => {
  const { fps } = useVideoConfig();
  const ms = ((frame - beat.start) / fps) * 1000;
  const talkMs = (beat.talk / fps) * 1000;
  const text = beat.line.kab?.trim() || beat.line.fr;
  const pages = useMemo(
    () => createTikTokStyleCaptions({ captions: words(text, talkMs - 120), combineTokensWithinMilliseconds: 650 }).pages,
    [text, talkMs],
  );
  if (ms > talkMs + 200) return null;
  const page = [...pages].reverse().find((p) => p.startMs <= ms) ?? pages[0];
  const showFr = translate && beat.line.kab?.trim();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 1170 }}>
      <div style={{ maxWidth: 940, textAlign: "center" }}>
        {page?.tokens.map((tok, i) => {
          const on = tok.fromMs <= ms && ms < tok.toMs;
          return (
            <span key={i} style={{ ...big, color: on ? "#ffe81a" : "#fff", display: "inline-block", transform: on ? "scale(1.06)" : undefined }}>
              {tok.text}
            </span>
          );
        })}
      </div>
      {showFr && (
        <div style={{ marginTop: 18, maxWidth: 900, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#111", background: "rgba(255,255,255,0.92)", padding: "8px 22px", borderRadius: 18 }}>
          {beat.line.fr}
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Phrase en haut de l'écran, comme les shorts « POV : … ». */
export const Hook: React.FC<{ text: string }> = ({ text }) => (
  <AbsoluteFill style={{ alignItems: "center", paddingTop: 250 }}>
    <div style={{ maxWidth: 940, background: "#fff", borderRadius: 14, padding: "14px 26px", fontFamily: FONT, fontWeight: 900, fontSize: 50, lineHeight: 1.15, color: "#111", textAlign: "center", boxShadow: "0 6px 0 rgba(0,0,0,0.25)" }}>
      {text}
    </div>
  </AbsoluteFill>
);
