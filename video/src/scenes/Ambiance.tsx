import React from "react";
import type { Ambiance as AmbianceName } from "../episodes/types";
import { H, W } from "./Decor";

const INK = "#1b1b1b";
const rand = (n: number) => {
  const x = Math.sin(n * 91.345) * 47453.5453;
  return x - Math.floor(x);
};

/** Nuage d'orage en volutes. */
function StormCloud({ x, y, s }: { x: number; y: number; s: number }) {
  const blobs = [
    [-150, 20, 80], [-70, -30, 100], [40, -50, 110], [150, -10, 90], [220, 40, 70], [-210, 60, 60], [80, 50, 90], [-40, 60, 90],
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {blobs.map(([bx, by, r], i) => (
        <circle key={i} cx={bx} cy={by} r={r} fill={i % 2 ? "#3a3f4b" : "#474d5a"} stroke={INK} strokeWidth={6} />
      ))}
      {blobs.slice(0, 6).map(([bx, by, r], i) => (
        <path key={`s${i}`} d={`M${bx - r * 0.45},${by} a${r * 0.45},${r * 0.45} 0 1 1 ${r * 0.45},${r * 0.45} a${r * 0.25},${r * 0.25} 0 1 1 -${r * 0.2},-${r * 0.25}`} fill="none" stroke="#2a2e37" strokeWidth={5} strokeLinecap="round" />
      ))}
    </g>
  );
}

function Bolt({ x, y, seed }: { x: number; y: number; seed: number }) {
  let d = `M${x},${y}`;
  let cx = x;
  let cy = y;
  for (let i = 0; i < 6; i++) {
    cx += (rand(seed + i) - 0.5) * 120;
    cy += 70 + rand(seed * 3 + i) * 40;
    d += ` L${cx},${cy}`;
  }
  return (
    <g>
      <path d={d} fill="none" stroke="#9fd8ff" strokeWidth={22} strokeLinejoin="round" opacity={0.5} />
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
}

/** Ambiance par-dessus toute l'image. */
export const Ambiance: React.FC<{ kind: AmbianceName; frame: number }> = ({ kind, frame }) => {
  if (kind === "soleil") {
    return (
      <g style={{ pointerEvents: "none" }}>
        <defs>
          <radialGradient id="sun-glow" cx="0.85" cy="0.12" r="1">
            <stop offset="0" stopColor="#ffd36b" stopOpacity={0.55} />
            <stop offset="0.5" stopColor="#ffb347" stopOpacity={0.18} />
            <stop offset="1" stopColor="#ff9a3c" stopOpacity={0.05} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sun-glow)" />
        <g transform={`translate(${W * 0.88},${H * 0.1}) rotate(${frame * 0.15})`} opacity={0.22}>
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M0,0 L-40,1600 L40,1600 Z" fill="#fff2b0" transform={`rotate(${i * 36})`} />
          ))}
        </g>
      </g>
    );
  }
  // Orage : ciel sombre, nuages, pluie, éclairs.
  const cycle = frame % 75;
  const flash = cycle < 3 ? 0.55 : cycle < 6 ? 0.2 : 0;
  const boltSeed = Math.floor(frame / 75);
  const drift = Math.sin(frame / 60) * 20;
  return (
    <g style={{ pointerEvents: "none" }}>
      <rect width={W} height={H} fill="#0d1424" opacity={0.42} />
      {Array.from({ length: 70 }, (_, i) => {
        const x = (rand(i) * W + frame * 9) % (W + 200) - 100;
        const y = (rand(i + 50) * H + frame * 38) % H;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 50} stroke="#c9d6ea" strokeWidth={3} opacity={0.35} />;
      })}
      {cycle < 8 && <Bolt x={200 + rand(boltSeed) * 680} y={330} seed={boltSeed} />}
      <g transform={`translate(${drift},0)`}>
        <StormCloud x={150} y={190} s={1.1} />
        <StormCloud x={560} y={140} s={1.3} />
        <StormCloud x={950} y={220} s={1.1} />
      </g>
      <rect width={W} height={H} fill="#e6f2ff" opacity={flash} />
    </g>
  );
};

/** Fumée de colère qui sort de la tête. */
export const Steam: React.FC<{ x: number; y: number; frame: number; seed: number }> = ({ x, y, frame, seed }) => (
  <g transform={`translate(${x},${y})`}>
    {[0, 1, 2].map((i) => {
      const t = ((frame + i * 10 + seed * 7) % 30) / 30;
      const dx = (i - 1) * 60;
      return (
        <g key={i} transform={`translate(${dx * (0.6 + t)},${-t * 130}) scale(${0.5 + t * 0.8})`} opacity={1 - t * 0.8}>
          <circle cx={-22} cy={0} r={26} fill="#eef0f2" stroke={INK} strokeWidth={4} />
          <circle cx={18} cy={-8} r={32} fill="#eef0f2" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={14} r={24} fill="#eef0f2" stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

/** Tas de pièces d'or qui apparaît au début de la scène. */
export const Coins: React.FC<{ x: number; y: number; size: number; frame: number }> = ({ x, y, size, frame }) => {
  const stacks = size <= 1 ? [[0, 3]] : size === 2 ? [[-50, 4], [0, 7], [50, 3]] : [[-100, 5], [-50, 9], [0, 13], [50, 8], [100, 4]];
  const grow = Math.min(1, Math.max(0, frame / 18));
  return (
    <g transform={`translate(${x},${y})`}>
      {stacks.map(([sx, n], i) =>
        Array.from({ length: Math.ceil(n * grow) }, (_, j) => (
          <g key={`${i}-${j}`} transform={`translate(${sx},${-j * 16 - 10})`}>
            <ellipse cx={0} cy={0} rx={30} ry={11} fill="#f2c230" stroke={INK} strokeWidth={4} />
            <ellipse cx={0} cy={-2} rx={18} ry={5} fill="#ffe17a" />
          </g>
        )),
      )}
      {size >= 3 && (
        <path d="M0,-260 l8,-22 l8,22 l22,8 l-22,8 l-8,22 l-8,-22 l-22,-8 Z" fill="#fff6c2" stroke={INK} strokeWidth={3} transform={`rotate(${frame * 3} 8 -252) scale(${0.8 + Math.sin(frame / 6) * 0.2})`} />
      )}
    </g>
  );
};
