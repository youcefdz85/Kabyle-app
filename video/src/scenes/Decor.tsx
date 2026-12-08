import React from "react";
import type { Decor as DecorName } from "../episodes/types";
import { Sandwich } from "../characters/props";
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

/** Une frise kabyle (triangles, zigzag, losanges). */
function Frieze({ y }: { y: number }) {
  return (
    <g transform={`translate(0,${y})`}>
      <rect y={0} width={W} height={14} fill={k.red} />
      {Array.from({ length: 28 }, (_, i) => (
        <path key={i} d={`M${i * 40},14 l20,34 l20,-34 Z`} fill={INK} />
      ))}
      {Array.from({ length: 28 }, (_, i) => (
        <path key={`d${i}`} d={`M${i * 40 + 20},62 l12,12 l-12,12 l-12,-12 Z`} fill={k.yellow} stroke={INK} strokeWidth={2} />
      ))}
      <rect y={94} width={W} height={10} fill={k.red} />
    </g>
  );
}

/** Coussin avec motif kabyle. */
function Cushion({ x, y, w, h, base, motif }: { x: number; y: number; w: number; h: number; base: string; motif: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height={h} rx={30} fill={base} {...o(5)} />
      {[0.3, 0.7].map((f) => (
        <g key={f}>
          {Array.from({ length: Math.floor(w / 46) }, (_, i) => (
            <path key={i} d={`M${18 + i * 46},${h * f} l20,-18 l20,18 l-20,18 Z`} fill={i % 2 ? motif : INK} />
          ))}
        </g>
      ))}
    </g>
  );
}

/** Salon kabyle : la banquette avec ses coussins brodés. Les pieds sont à GROUND. */
function Salon() {
  return (
    <g>
      <rect width={W} height={H} fill="#f0dfc0" />
      <rect y={0} width={W} height={150} fill="#6b4626" {...o(5)} />
      <Frieze y={430} />
      {/* Photo de famille */}
      <g transform="translate(130,640)">
        <rect width={230} height={180} fill="#a0703f" {...o(6)} />
        <rect x={18} y={18} width={194} height={144} fill="#cfe9ff" />
        {[60, 115, 170].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={70} r={22} fill="#fff" stroke={INK} strokeWidth={4} />
            <path d={`M${cx - 20},140 L${cx - 16},96 L${cx + 16},96 L${cx + 20},140 Z`} fill={[k.yellow, k.blue, k.green][i]} stroke={INK} strokeWidth={4} />
          </g>
        ))}
      </g>
      {/* Fenêtre */}
      <g transform="translate(640,600)">
        <rect width={300} height={340} fill="#bfe6ff" {...o(6)} />
        <path d="M0,250 L80,150 L140,200 L210,110 L300,220 L300,340 L0,340 Z" fill="#8d9bb5" />
        <path d="M188,138 L210,110 L232,140 Z" fill="#fff" />
        <line x1={150} y1={0} x2={150} y2={340} stroke="#6b4626" strokeWidth={14} />
        <line x1={0} y1={170} x2={300} y2={170} stroke="#6b4626" strokeWidth={14} />
        <path d="M-30,-20 Q60,120 20,360 L-60,360 L-60,-20 Z M330,-20 Q240,120 280,360 L360,360 L360,-20 Z" fill={k.red} {...o(5)} />
      </g>
      {/* Banquette */}
      <rect x={60} y={1060} width={960} height={330} rx={26} fill="#2f5d8a" {...o(6)} />
      <Cushion x={110} y={1090} w={270} h={250} base={k.yellow} motif={k.red} />
      <Cushion x={405} y={1090} w={270} h={250} base={k.red} motif={k.yellow} />
      <Cushion x={700} y={1090} w={270} h={250} base={k.green} motif={k.yellow} />
      <rect x={40} y={1370} width={1000} height={110} rx={22} fill="#386aa0" {...o(6)} />
      <rect x={20} y={1150} width={90} height={330} rx={30} fill="#2f5d8a" {...o(6)} />
      <rect x={970} y={1150} width={90} height={330} rx={30} fill="#2f5d8a" {...o(6)} />
      <rect x={40} y={1478} width={1000} height={70} fill="#244a6e" {...o(6)} />
      {/* Sol et tapis */}
      <rect y={1548} width={W} height={380} fill="#b4643a" {...o(5)} />
      <path d="M90,1590 L990,1590 L1060,1920 L20,1920 Z" fill={k.red} {...o(5)} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${130 + i * 100},1700 l40,-50 l40,50 l-40,50 Z`} fill={i % 2 ? k.yellow : INK} />
      ))}
    </g>
  );
}

/** Bureau à Paris : grande fenêtre sur les toits, fauteuil noir. */
function Bureau() {
  return (
    <g>
      <rect width={W} height={H} fill="#d9dde3" />
      {/* Fenêtre sur Paris */}
      <g transform="translate(160,380)">
        <rect width={760} height={720} fill="#9fd3f5" {...o(7)} />
        <path d="M0,560 L60,560 L60,520 L130,520 L130,580 L220,580 L220,500 L300,500 L300,560 L420,560 L420,520 L520,520 L520,590 L640,590 L640,530 L760,530 L760,720 L0,720 Z" fill="#9aa3b5" {...o(4)} />
        {/* Tour Eiffel au loin */}
        <path d="M540,520 L570,260 L578,260 L608,520 L592,520 Q574,470 556,520 Z M560,400 L588,400 M552,450 L596,450" fill="#7b8396" stroke="#5d6576" strokeWidth={5} />
        <line x1={380} y1={0} x2={380} y2={720} stroke="#f4f4f4" strokeWidth={22} />
        <line x1={0} y1={360} x2={760} y2={360} stroke="#f4f4f4" strokeWidth={22} />
      </g>
      {/* Bibliothèque */}
      <g transform="translate(0,300)">
        <rect width={130} height={1000} fill="#6b4626" {...o(5)} />
        {[120, 320, 520, 720].map((y, r) => (
          <g key={y}>
            <rect x={0} y={y} width={130} height={16} fill="#4a2f19" />
            {Array.from({ length: 5 }, (_, i) => (
              <rect key={i} x={8 + i * 23} y={y - 110 + (i % 2) * 14} width={20} height={110 - (i % 2) * 14} fill={[k.red, k.blue, k.green, k.yellow, "#8a5a33"][(i + r) % 5]} stroke={INK} strokeWidth={3} />
            ))}
          </g>
        ))}
      </g>
      <rect y={1480} width={W} height={440} fill="#8a8f99" {...o(5)} />
      {/* Fauteuil de bureau */}
      <rect x={330} y={1000} width={420} height={480} rx={60} fill="#232327" {...o(6)} />
      <path d="M380,1060 L700,1060 M380,1160 L700,1160 M380,1260 L700,1260" stroke="#3a3a40" strokeWidth={8} />
    </g>
  );
}

/** Route sèche et craquelée qui part vers l'horizon : le chemin de la misère. */
function Route() {
  return (
    <g>
      <Sky night={false} />
      <path d="M-20,900 L160,760 L300,840 L470,720 L640,830 L820,740 L1100,860 L1100,1000 L-20,1000 Z" fill="#a89a86" {...o(5)} />
      <rect x={-10} y={960} width={1100} height={970} fill="#c9a877" {...o(5)} />
      {/* Route en perspective */}
      <path d="M480,960 L600,960 L1000,1930 L80,1930 Z" fill="#5d5a57" {...o(5)} />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 1000 + i * i * 45 + i * 60;
        const h = 30 + i * 22;
        const w = 8 + i * 6;
        return <rect key={i} x={540 - w / 2} y={y} width={w} height={h} fill="#e7c14a" />;
      })}
      {/* Fissures */}
      {[[200, 1300], [860, 1450], [300, 1750], [760, 1800], [120, 1550], [940, 1200]].map(([x, y], i) => (
        <path key={i} d={`M${x},${y} l30,20 l-10,30 l40,16 M${x + 30},${y + 20} l36,-8`} fill="none" stroke="#7d6243" strokeWidth={4} />
      ))}
      {/* Arbre mort et rochers */}
      <path d="M140,1080 L150,860 L100,780 M150,900 L210,820 L250,800 M150,940 L90,900" fill="none" stroke="#5b4636" strokeWidth={16} strokeLinecap="round" />
      {[[880, 1060, 110], [990, 1100, 80], [60, 1160, 90]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#8d8173" {...o(5)} />
      ))}
      <path d="M700,1700 q20,-12 40,0 q-6,16 -20,14 Z M260,1400 q14,-10 30,0" fill="#e8dfcf" {...o(3)} />
    </g>
  );
}

/** Oliveraie en terrasses, avec la ferme : le chemin de celui qui plante. */
function Champ() {
  return (
    <g>
      <Sky night={false} />
      <Mountains night={false} y={700} />
      <path d="M-20,980 Q300,880 560,940 Q820,880 1100,930 L1100,1940 L-20,1940 Z" fill="#9cc25e" {...o(5)} />
      {/* Ferme */}
      <House night={false} x={840} y={1010} s={1.4} />
      {/* Terrasses */}
      {[1110, 1290].map((y) => (
        <path key={y} d={`M-20,${y} Q540,${y - 40} 1100,${y}`} fill="none" stroke="#7f9e45" strokeWidth={10} />
      ))}
      {[[90, 1080, 0.8], [300, 1060, 0.85], [520, 1070, 0.8], [180, 1260, 1], [430, 1250, 1.05], [980, 1270, 0.95]].map(([x, y, s], i) => (
        <OliveTree key={i} night={false} x={x} y={y} s={s} />
      ))}
      {/* Muret */}
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={-20 + i * 95} y={1440 + (i % 2) * 6} width={92} height={44} rx={14} fill="#b9ad98" {...o(4)} />
      ))}
      <rect x={-10} y={1480} width={1100} height={460} fill="#b08a55" {...o(5)} />
      {[[100, 1600], [400, 1700], [800, 1620], [950, 1800], [250, 1850]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x},${y})`} d="M-20,0 L-14,-30 L-6,0 L2,-40 L8,0 L16,-26 L22,0" fill="none" stroke="#4b8a3a" strokeWidth={5} />
      ))}
    </g>
  );
}

/** Terrasse ensoleillée d'une maison en pierre, fleurs et vue sur la vallée : la récompense. */
function Terrasse() {
  return (
    <g>
      <Sky night={false} />
      <Mountains night={false} y={760} />
      <path d="M-20,1000 Q300,920 600,980 Q860,920 1100,960 L1100,1300 L-20,1300 Z" fill="#8fb55a" {...o(5)} />
      <House night={false} x={760} y={1040} s={0.7} />
      <House night={false} x={900} y={1060} s={0.6} />
      {/* Mur de pierre de la maison */}
      <rect x={-20} y={300} width={360} height={1300} fill="#c9b48e" {...o(6)} />
      {Array.from({ length: 22 }, (_, r) =>
        Array.from({ length: 3 - (r % 2) }, (_, c) => (
          <rect key={`${r}-${c}`} x={-20 + c * 130 + (r % 2) * 60} y={310 + r * 58} width={118} height={50} rx={10} fill="none" stroke="#a8916a" strokeWidth={4} />
        )),
      )}
      <rect x={60} y={720} width={200} height={260} fill="#5c86a8" {...o(6)} />
      <line x1={160} y1={720} x2={160} y2={980} stroke="#6b4626" strokeWidth={12} />
      {/* Treille de vigne */}
      <path d="M330,300 L1100,300" stroke="#6b4626" strokeWidth={18} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={360 + i * 64} cy={310 + (i % 3) * 14} r={44} fill={i % 2 ? "#6c9440" : "#5a7d34"} {...o(4)} />
      ))}
      {/* Balustrade et plancher */}
      <rect x={330} y={1240} width={790} height={20} fill="#8a5a33" {...o(4)} />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={350 + i * 60} y={1260} width={16} height={180} fill="#8a5a33" {...o(3)} />
      ))}
      <rect x={-10} y={1440} width={1100} height={500} fill="#b07a45" {...o(5)} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={0} y1={1480 + i * 80} x2={1080} y2={1480 + i * 80} stroke="#8f5f33" strokeWidth={4} />
      ))}
      {/* Pots de fleurs */}
      {[[400, 1440], [1010, 1440]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <path d="M-46,-90 L46,-90 L34,0 L-34,0 Z" fill="#c9773f" {...o(4)} />
          {[-30, 0, 30].map((fx) => (
            <g key={fx}>
              <line x1={fx} y1={-90} x2={fx * 1.2} y2={-150} stroke="#3f7a32" strokeWidth={6} />
              <circle cx={fx * 1.2} cy={-158} r={16} fill={i ? k.red : k.yellow} {...o(3)} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

/** Ce qui passe devant les personnages (le bureau de Mokrane). */
export const Foreground: React.FC<{ name: DecorName }> = ({ name }) => {
  if (name === "terrasse")
    return (
      <g transform="translate(170,1560)">
        {/* Table basse avec la théière et les verres */}
        <rect x={-150} y={-24} width={300} height={30} rx={8} fill="#8a5a33" {...o(5)} />
        <rect x={-130} y={6} width={20} height={70} fill="#6e4520" {...o(4)} />
        <rect x={110} y={6} width={20} height={70} fill="#6e4520" {...o(4)} />
        <ellipse cx={0} cy={-30} rx={110} ry={14} fill="#d7dde3" {...o(4)} />
        <path d="M-30,-40 Q-40,-100 0,-104 Q40,-100 30,-40 Z" fill="#c0c7cf" {...o(4)} />
        <path d="M30,-80 Q70,-90 74,-60" fill="none" stroke={INK} strokeWidth={8} />
        <circle cx={0} cy={-108} r={8} fill="#c0c7cf" {...o(3)} />
        {[-80, 70].map((x) => (
          <path key={x} d={`M${x - 12},-70 L${x + 12},-70 L${x + 9},-34 L${x - 9},-34 Z`} fill="#b5651d" {...o(3)} />
        ))}
      </g>
    );
  if (name !== "bureau") return null;
  return (
    <g>
      <rect x={-20} y={1380} width={1120} height={60} fill="#8a5a33" {...o(6)} />
      <rect x={-20} y={1440} width={1120} height={500} fill="#6e4422" {...o(6)} />
      <rect x={80} y={1500} width={380} height={330} rx={10} fill="none" stroke="#5a3519" strokeWidth={8} />
      <rect x={620} y={1500} width={380} height={330} rx={10} fill="none" stroke="#5a3519" strokeWidth={8} />
      {/* Papiers, tasse, drapeau amazigh, sandwich */}
      <path d="M90,1386 L300,1372 L310,1394 L100,1404 Z" fill="#fff" {...o(4)} />
      <g transform="translate(980,1300)">
        <rect x={-36} y={0} width={72} height={84} rx={8} fill="#fff" {...o(5)} />
        <path d="M36,20 q34,4 30,30 q-4,20 -30,18" fill="none" stroke={INK} strokeWidth={8} />
      </g>
      <g transform="translate(215,1180)">
        <line x1={0} y1={0} x2={0} y2={210} stroke="#999" strokeWidth={8} />
        <rect x={0} y={0} width={150} height={34} fill={k.blue} stroke={INK} strokeWidth={3} />
        <rect x={0} y={34} width={150} height={34} fill={k.green} stroke={INK} strokeWidth={3} />
        <rect x={0} y={68} width={150} height={34} fill={k.yellow} stroke={INK} strokeWidth={3} />
        <g transform="translate(75,51) scale(0.36)" stroke={k.red} strokeWidth={14} fill="none" strokeLinecap="round">
          <path d="M0,-42 V42 M-28,-36 C-28,-6 28,-6 28,-36 M-28,36 C-28,6 28,6 28,36" />
        </g>
      </g>
      <g transform="translate(770,1390)">
        <Sandwich />
      </g>
    </g>
  );
};

export const Decor: React.FC<{ name: DecorName }> = ({ name }) => {
  if (name === "maison") return <Maison />;
  if (name === "tajmat") return <Tajmat night={false} />;
  if (name === "salon") return <Salon />;
  if (name === "bureau") return <Bureau />;
  if (name === "route") return <Route />;
  if (name === "champ") return <Champ />;
  if (name === "terrasse") return <Terrasse />;
  return <Village night={name === "nuit"} />;
};
