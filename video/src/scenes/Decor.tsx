import React from "react";
import type { Decor as DecorName } from "../episodes/types";
import { k } from "../kabyle";

// Décors dessinés en SVG, 1080×1920, style dessin animé avec contours noirs.
export const W = 1080;
export const H = 1920;
/** Hauteur du sol, là où les personnages ont les pieds. */
export const GROUND = 1600;

const INK = "#1b1b1b";
const o = (w = 5) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const });

type Pal = { night: boolean };

/* --------------------------------------------------------------- Pièces */

function Sky({ night }: Pal) {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#0e1734" : "#6cc3f5"} />
          <stop offset="1" stopColor={night ? "#2c3b6b" : "#d9f1ff"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {night ? (
        <>
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={(i * 263) % W} cy={60 + ((i * 137) % 700)} r={i % 5 ? 2.5 : 4} fill="#fff" opacity={0.85} />
          ))}
          <path d="M880,470 a80,80 0 1 0 60,130 a64,64 0 1 1 -60,-130 Z" fill="#fff6cf" {...o(4)} />
        </>
      ) : (
        <>
          <circle cx={880} cy={260} r={70} fill="#ffe27a" />
          {[[180, 300, 1], [720, 470, 0.8], [420, 180, 0.7]].map(([x, y, s], i) => (
            <path key={i} transform={`translate(${x},${y}) scale(${s})`} d="M-110,30 Q-120,-10 -80,-12 Q-70,-56 -20,-48 Q10,-80 50,-50 Q100,-60 104,-14 Q140,-6 120,30 Z" fill="#fff" {...o(4)} />
          ))}
        </>
      )}
    </>
  );
}

function Mountains({ night, y = 760 }: Pal & { y?: number }) {
  const rock = night ? "#3f4a6e" : "#8d9bb5";
  const snow = night ? "#c9d2e8" : "#ffffff";
  return (
    <g transform={`translate(0,${y})`}>
      <path d="M-40,260 L120,40 L220,140 L360,-60 L470,90 L560,10 L700,170 L820,-20 L960,120 L1120,30 L1120,300 L-40,300 Z" fill={rock} {...o(5)} />
      <path d="M318,0 L360,-60 L404,2 L382,-12 L362,10 L340,-8 Z M780,30 L820,-20 L862,36 L840,22 L822,40 L800,22 Z M90,80 L120,40 L150,82 L132,70 L118,86 L104,72 Z M1080,60 L1120,30 L1120,80 L1100,66 Z" fill={snow} {...o(4)} />
    </g>
  );
}

function House({ x, y, s = 1, night }: Pal & { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-70} y={-60} width={140} height={90} fill={night ? "#8b8170" : "#efe3c8"} {...o(5)} />
      <path d="M-86,-58 L-50,-104 L50,-104 L86,-58 Z" fill={night ? "#6e2c1c" : "#c4532f"} {...o(5)} />
      <path d="M-70,-72 L70,-72 M-60,-86 L60,-86" stroke={night ? "#4a1d12" : "#9e3c1f"} strokeWidth={4} />
      <rect x={-46} y={-36} width={26} height={26} fill={night ? "#ffd25e" : "#3a2b20"} {...o(4)} />
      <rect x={14} y={-30} width={28} height={60} fill={night ? "#3a2b20" : "#5c86a8"} {...o(4)} />
    </g>
  );
}

function OliveTree({ x, y, s = 1, night }: Pal & { x: number; y: number; s?: number }) {
  const leaf = night ? "#2e3f2a" : "#6e8a3e";
  const leaf2 = night ? "#26351f" : "#5a7533";
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-26,0 Q-10,-80 -40,-150 Q-10,-160 0,-120 Q14,-170 44,-170 Q14,-90 26,0 Z" fill={night ? "#3b2c22" : "#7a5a3e"} {...o(5)} />
      {[[-90, -200, 70], [-20, -250, 80], [70, -210, 72], [10, -170, 66], [-60, -150, 56], [100, -150, 50]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? leaf2 : leaf} {...o(5)} />
      ))}
      {[[-60, -210], [30, -240], [80, -180], [-10, -160]].map(([cx, cy], i) => (
        <circle key={`o${i}`} cx={cx} cy={cy} r={7} fill="#2b2b3a" />
      ))}
    </g>
  );
}

function PricklyPear({ x, y, night }: Pal & { x: number; y: number }) {
  const c = night ? "#2f5534" : "#4f9a4a";
  return (
    <g transform={`translate(${x},${y})`}>
      {[[0, -60, 0], [-46, -140, -25], [44, -146, 22], [-10, -220, 6], [80, -230, 40]].map(([px, py, r], i) => (
        <ellipse key={i} cx={px} cy={py} rx={42} ry={58} transform={`rotate(${r} ${px} ${py})`} fill={c} {...o(5)} />
      ))}
      {[[-10, -280], [86, -290], [-60, -196]].map(([px, py], i) => (
        <circle key={`f${i}`} cx={px} cy={py} r={13} fill="#e0533a" {...o(4)} />
      ))}
    </g>
  );
}

function Grass({ x, y, night }: Pal & { x: number; y: number }) {
  return <path transform={`translate(${x},${y})`} d="M-20,0 L-14,-30 L-6,0 L2,-40 L8,0 L16,-26 L22,0" fill="none" stroke={night ? "#2c4a2a" : "#4b8a3a"} strokeWidth={5} strokeLinejoin="round" />;
}

/* --------------------------------------------------------------- Décors */

function Village({ night }: Pal) {
  return (
    <g>
      <Sky night={night} />
      <Mountains night={night} />
      <path d="M-20,1020 Q200,900 420,960 Q640,880 860,950 Q1000,900 1100,940 L1100,1200 L-20,1200 Z" fill={night ? "#2f4a33" : "#8fb55a"} {...o(5)} />
      <House night={night} x={210} y={985} s={0.8} />
      <House night={night} x={330} y={960} s={0.7} />
      <House night={night} x={560} y={940} s={0.85} />
      <House night={night} x={700} y={975} s={0.75} />
      <House night={night} x={860} y={960} s={0.8} />
      <House night={night} x={440} y={1010} s={0.9} />
      <rect x={-10} y={1130} width={1100} height={800} fill={night ? "#4b4232" : "#d8b47a"} {...o(5)} />
      <path d="M430,1130 Q520,1300 380,1920 L760,1920 Q620,1320 610,1130 Z" fill={night ? "#5c513d" : "#e8c98f"} />
      {/* Muret de pierres */}
      <g>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={-20 + i * 95} y={1120 + (i % 2) * 6} width={92} height={46} rx={14} fill={night ? "#6b6658" : "#b9ad98"} {...o(4)} />
        ))}
      </g>
      <OliveTree night={night} x={120} y={1150} s={1.3} />
      <OliveTree night={night} x={960} y={1160} s={1.1} />
      <PricklyPear night={night} x={980} y={1420} />
      {[[80, 1350], [300, 1500], [860, 1300], [700, 1760], [150, 1800], [960, 1700]].map(([x, y], i) => (
        <Grass key={i} night={night} x={x} y={y} />
      ))}
    </g>
  );
}

function Tajmat({ night }: Pal) {
  const stone = night ? "#5d5a52" : "#b6ab95";
  return (
    <g>
      <Sky night={night} />
      <Mountains night={night} y={720} />
      <House night={night} x={760} y={900} s={0.9} />
      <House night={night} x={320} y={905} s={0.8} />
      {/* Mur en pierre avec une arche */}
      <path d="M-10,900 L1090,900 L1090,1300 L-10,1300 Z" fill={night ? "#6e6a5e" : "#cbbfa6"} {...o(5)} />
      {Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => (
          <rect key={`${r}-${c}`} x={-40 + c * 130 + (r % 2) * 65} y={905 + r * 50} width={120} height={44} rx={10} fill="none" stroke={night ? "#57534a" : "#a89a80"} strokeWidth={4} />
        )),
      )}
      <path d="M380,1300 L380,1080 Q470,980 560,1080 L560,1300 Z" fill={night ? "#23202a" : "#5b4a3a"} {...o(5)} />
      {/* Fontaine du village (tala) */}
      <g transform="translate(840,1300)">
        <rect x={-120} y={-260} width={240} height={260} fill={stone} {...o(5)} />
        <path d="M-120,-260 Q0,-330 120,-260 Z" fill={stone} {...o(5)} />
        <rect x={-90} y={-60} width={180} height={60} fill="#7fc4e8" {...o(5)} />
        <rect x={-8} y={-170} width={60} height={14} fill="#8a8a8a" {...o(4)} />
        <path d="M44,-156 Q48,-110 46,-62" stroke="#7fc4e8" strokeWidth={10} fill="none" />
        <path d="M-80,-220 l14,-20 l14,20 Z M-40,-220 l14,-20 l14,20 Z M0,-220 l14,-20 l14,20 Z" fill={k.red} />
      </g>
      {/* Sol pavé */}
      <rect x={-10} y={1300} width={1100} height={640} fill={night ? "#575246" : "#d2c4a3"} {...o(5)} />
      {Array.from({ length: 7 }, (_, r) =>
        Array.from({ length: 8 }, (_, c) => (
          <ellipse key={`p${r}-${c}`} cx={40 + c * 150 + (r % 2) * 75} cy={1340 + r * 90} rx={62} ry={30} fill="none" stroke={night ? "#4a463c" : "#b8a986"} strokeWidth={4} />
        )),
      )}
      {/* Long banc de pierre */}
      <rect x={20} y={1240} width={340} height={64} rx={10} fill={stone} {...o(5)} />
      <rect x={20} y={1224} width={340} height={28} rx={10} fill={night ? "#6b675e" : "#c9bea8"} {...o(5)} />
      {/* Grand frêne */}
      <path d="M90,1300 Q120,1100 70,900 Q110,880 140,960 Q170,860 220,860 Q170,1000 190,1300 Z" fill={night ? "#3b2c22" : "#7a5a3e"} {...o(5)} />
      {[[-20, 700, 160], [140, 620, 170], [300, 690, 140], [60, 860, 120], [250, 820, 110]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={night ? (i % 2 ? "#24331f" : "#2b3d25") : i % 2 ? "#5a7d34" : "#6c9440"} {...o(5)} />
      ))}
    </g>
  );
}

function Maison() {
  return (
    <g>
      {/* Murs blanchis à la chaux, bas ocre */}
      <rect width={W} height={H} fill="#f2e7cf" />
      <rect y={1180} width={W} height={300} fill="#c9864a" {...o(5)} />
      {/* Poutres */}
      <rect y={0} width={W} height={140} fill="#6b4626" {...o(5)} />
      {[90, 330, 570, 810, 1050].map((x) => (
        <rect key={x} x={x - 30} y={100} width={60} height={70} rx={8} fill="#5a3a1f" {...o(5)} />
      ))}
      {/* Frise kabyle peinte */}
      <g transform="translate(0,520)">
        <rect y={0} width={W} height={14} fill={k.red} />
        {Array.from({ length: 28 }, (_, i) => (
          <path key={i} d={`M${i * 40},14 l20,34 l20,-34 Z`} fill={INK} />
        ))}
        {Array.from({ length: 28 }, (_, i) => (
          <path key={`z${i}`} d={`M${i * 40},70 l20,-18 l20,18`} fill="none" stroke={k.green} strokeWidth={6} />
        ))}
        {Array.from({ length: 28 }, (_, i) => (
          <path key={`d${i}`} d={`M${i * 40 + 20},84 l12,12 l-12,12 l-12,-12 Z`} fill={k.yellow} stroke={INK} strokeWidth={2} />
        ))}
        <rect y={116} width={W} height={10} fill={k.red} />
      </g>
      <g transform="translate(0,1150)">
        {Array.from({ length: 28 }, (_, i) => (
          <path key={i} d={`M${i * 40},30 l20,-30 l20,30 Z`} fill={k.red} stroke={INK} strokeWidth={3} />
        ))}
      </g>
      {/* Fenêtre avec vue sur le Djurdjura */}
      <g transform="translate(700,700)">
        <rect x={0} y={0} width={290} height={330} fill="#bfe6ff" {...o(6)} />
        <path d="M0,240 L70,140 L120,190 L190,90 L290,210 L290,330 L0,330 Z" fill="#8d9bb5" />
        <path d="M168,122 L190,90 L212,124 Z" fill="#fff" />
        <path d="M0,290 Q140,250 290,280 L290,330 L0,330 Z" fill="#8fb55a" />
        <line x1={145} y1={0} x2={145} y2={330} stroke="#6b4626" strokeWidth={14} />
        <line x1={0} y1={165} x2={290} y2={165} stroke="#6b4626" strokeWidth={14} />
        <rect x={-70} y={-10} width={70} height={350} fill="#2f6db5" {...o(5)} />
        <rect x={290} y={-10} width={70} height={350} fill="#2f6db5" {...o(5)} />
        <rect x={-20} y={330} width={330} height={26} fill="#8a5a33" {...o(5)} />
      </g>
      {/* Étagère avec poteries */}
      <g transform="translate(60,980)">
        <rect x={0} y={0} width={420} height={24} fill="#8a5a33" {...o(5)} />
        {[[60, 1], [180, 1.3], [320, 0.9]].map(([x, s], i) => (
          <g key={i} transform={`translate(${x},0) scale(${s})`}>
            <path d="M-26,0 Q-60,-50 -40,-100 Q-20,-130 -14,-150 L14,-150 Q20,-130 40,-100 Q60,-50 26,0 Z" fill="#e3c49a" {...o(5)} />
            <path d="M-46,-90 L46,-90" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 5 }, (_, j) => (
              <path key={j} d={`M${-44 + j * 18},-86 l9,16 l9,-16 Z`} fill={INK} />
            ))}
            <path d="M-50,-50 L50,-50" stroke="#a2391e" strokeWidth={6} />
          </g>
        ))}
      </g>
      {/* Tapis kabyle accroché au mur */}
      <g transform="translate(120,640)">
        <rect x={0} y={0} width={300} height={290} fill={k.red} {...o(5)} />
        {[30, 110, 190].map((y) => (
          <g key={y}>
            {Array.from({ length: 6 }, (_, i) => (
              <path key={i} d={`M${12 + i * 46},${y + 40} l23,-36 l23,36 l-23,36 Z`} fill={i % 2 ? k.yellow : INK} />
            ))}
          </g>
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={i} x1={14 + i * 30} y1={290} x2={14 + i * 30} y2={318} stroke={k.red} strokeWidth={6} />
        ))}
      </g>
      {/* Sol en tomettes */}
      <rect y={1480} width={W} height={440} fill="#b4643a" {...o(5)} />
      {Array.from({ length: 6 }, (_, r) => (
        <line key={r} x1={0} y1={1480 + r * 80} x2={W} y2={1480 + r * 80} stroke="#94502c" strokeWidth={4} />
      ))}
      {Array.from({ length: 14 }, (_, c) => (
        <line key={`c${c}`} x1={c * 90} y1={1480} x2={c * 90 + (c - 6) * 40} y2={1920} stroke="#94502c" strokeWidth={4} />
      ))}
    </g>
  );
}

export const Decor: React.FC<{ name: DecorName }> = ({ name }) => {
  if (name === "maison") return <Maison />;
  if (name === "tajmat") return <Tajmat night={false} />;
  return <Village night={name === "nuit"} />;
};
