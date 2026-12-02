import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import type { Beat } from "../timeline";
import { kab, speakerColors } from "../theme";
import { FONT } from "./fonts";
import { MotifStrip, Yaz } from "./Yaz";

const outline = (px: number, color = "#000") =>
  Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return `${(Math.cos(a) * px).toFixed(1)}px ${(Math.sin(a) * px).toFixed(1)}px 0 ${color}`;
  }).join(",");

/* ------------------------------------------------------------- Title card */

export const TitleCard: React.FC<{ frame: number; title: string; kabTitle?: string; vertical: boolean; out: number }> = ({
  frame, title, kabTitle, vertical, out,
}) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const fade = interpolate(frame, [out - 10, out], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = vertical ? 1 : 0.8;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade, fontFamily: FONT }}>
      <div style={{ transform: `scale(${pop * scale}) rotate(${(1 - pop) * -8}deg)`, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <div style={{ background: kab.blue, borderRadius: 999, padding: 18, border: `8px solid ${kab.yellow}` }}>
            <Yaz size={110} color={kab.red} stroke={11} />
          </div>
        </div>
        <div style={{ fontSize: 112, fontWeight: 1000, color: kab.yellow, textShadow: outline(9, kab.black), lineHeight: 1.05, padding: "0 40px" }}>
          {title}
        </div>
        {kabTitle && (
          <div style={{ marginTop: 18, display: "inline-block", fontSize: 58, fontWeight: 900, color: "#fff", background: kab.red, padding: "6px 30px", borderRadius: 20, border: `5px solid ${kab.black}` }}>
            {kabTitle}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* --------------------------------------------------------------- Captions */

/** Split a line into word timings spread over the time it is spoken. */
function wordCaptions(text: string, fromMs: number, toMs: number): Caption[] {
  const words = text.split(/\s+/).filter(Boolean);
  const weight = words.map((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length + 2);
  const total = weight.reduce((a, b) => a + b, 0);
  let t = fromMs;
  return words.map((w, i) => {
    const len = ((toMs - fromMs) * weight[i]) / total;
    const c: Caption = { text: (i ? " " : "") + w, startMs: t, endMs: t + len, timestampMs: t + len / 2, confidence: 1 };
    t += len;
    return c;
  });
}

export const Captions: React.FC<{ beat: Beat; frame: number; name: string; vertical: boolean }> = ({ beat, frame, name, vertical }) => {
  const { fps } = useVideoConfig();
  const local = frame - beat.start;
  const ms = (local / fps) * 1000;
  const frStart = (beat.voice?.frStart ?? (beat.line.clip ? 1.2 : 0)) * 1000;
  const talkMs = (beat.talk / fps) * 1000;

  const pages = useMemo(() => {
    if (!beat.line.fr) return [];
    const caps = wordCaptions(beat.line.fr, frStart, talkMs - 150);
    return createTikTokStyleCaptions({ captions: caps, combineTokensWithinMilliseconds: vertical ? 1100 : 1700 }).pages;
  }, [beat, frStart, talkMs, vertical]);

  const page = [...pages].reverse().find((p) => p.startMs <= ms) ?? null;
  const showPage = page && ms < talkMs + 250;
  const color = speakerColors[beat.line.who] ?? kab.yellow;
  const tagIn = spring({ frame: local, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ fontFamily: FONT, justifyContent: "flex-end", alignItems: "center", paddingBottom: vertical ? 520 : 110 }}>
      <div style={{ transform: `scale(${tagIn})`, marginBottom: 14, background: color, color: kab.black, fontWeight: 900, fontSize: vertical ? 44 : 36, padding: "4px 24px", borderRadius: 999, border: `4px solid ${kab.black}` }}>
        {name}
      </div>
      <div style={{ minHeight: vertical ? 230 : 120, maxWidth: vertical ? 940 : 1500, textAlign: "center", lineHeight: 1.12 }}>
        {showPage &&
          page.tokens.map((tok, i) => {
            const active = tok.fromMs <= ms && ms < tok.toMs;
            const said = tok.fromMs <= ms;
            return (
              <span
                key={i}
                style={{
                  fontSize: vertical ? 84 : 64,
                  fontWeight: 1000,
                  whiteSpace: "pre",
                  color: active ? kab.yellow : said ? "#fff" : "rgba(255,255,255,0.9)",
                  textShadow: outline(vertical ? 6 : 5),
                  display: "inline-block",
                  transform: active ? "scale(1.12) translateY(-4px)" : undefined,
                }}
              >
                {tok.text}
              </span>
            );
          })}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------- Kabyle word badge */

export const KabBadge: React.FC<{ beat: Beat; frame: number; vertical: boolean }> = ({ beat, frame, vertical }) => {
  const { fps } = useVideoConfig();
  if (!beat.line.kab) return null;
  const local = frame - beat.start;
  const pop = spring({ frame: local, fps, config: { damping: 10, mass: 0.6 } });
  const out = interpolate(local, [beat.frames - 6, beat.frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ fontFamily: FONT, alignItems: vertical ? "center" : "flex-start", justifyContent: "flex-start", paddingTop: vertical ? 230 : 80, paddingLeft: vertical ? 0 : 80 }}>
      <div style={{ transform: `scale(${pop * out}) rotate(${(1 - pop) * 10 - 2}deg)`, background: kab.cream, border: `6px solid ${kab.black}`, borderRadius: 28, padding: "14px 30px 16px", boxShadow: `10px 10px 0 ${kab.red}`, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ background: kab.blue, borderRadius: 999, padding: 8 }}>
          <Yaz size={vertical ? 70 : 56} color={kab.yellow} stroke={12} />
        </div>
        <div>
          <div style={{ fontSize: vertical ? 82 : 64, fontWeight: 1000, color: kab.red, lineHeight: 1 }}>{beat.line.kab}</div>
          {beat.line.kabMeaning && <div style={{ fontSize: vertical ? 40 : 32, fontWeight: 800, color: kab.black, marginTop: 4 }}>= {beat.line.kabMeaning}</div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ Frame */

export const Border: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const h = vertical ? 46 : 34;
  return (
    <AbsoluteFill style={{ justifyContent: "space-between", pointerEvents: "none" }}>
      <MotifStrip height={h} />
      <MotifStrip height={h} flip />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ Outro */

export const Outro: React.FC<{ frame: number; vertical: boolean }> = ({ frame, vertical }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11 } });
  const sub = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ background: `rgba(31,95,168,${0.85 * Math.min(1, frame / 8)})`, justifyContent: "center", alignItems: "center", fontFamily: FONT, textAlign: "center" }}>
      <div style={{ transform: `scale(${pop * (vertical ? 1 : 0.85)})` }}>
        <Yaz size={150} color={kab.yellow} stroke={11} />
        <div style={{ fontSize: 140, fontWeight: 1000, color: kab.yellow, textShadow: outline(9, kab.black) }}>Tanemmirt !</div>
        <div style={{ fontSize: 56, fontWeight: 900, color: "#fff", marginTop: -6 }}>Merci d'avoir regardé</div>
      </div>
      <div style={{ opacity: sub, transform: `translateY(${(1 - sub) * 40}px)`, marginTop: 60, fontSize: 46, fontWeight: 800, color: kab.black, background: kab.cream, padding: "14px 34px", borderRadius: 24, border: `5px solid ${kab.black}` }}>
        Apprends le kabyle avec <span style={{ color: kab.red }}>Awal</span>
      </div>
    </AbsoluteFill>
  );
};
