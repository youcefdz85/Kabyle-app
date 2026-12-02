import React from "react";
import type { Objet } from "../episodes/types";
import { k } from "../kabyle";

const INK = "#141414";
const s = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };

/** Objets tenus en main. `at` = position de la main ; `flip` remet le texte à l'endroit. */
export const Prop: React.FC<{ objet: Objet; at: [number, number]; flip: 1 | -1 }> = ({ objet, at, flip }) => (
  <g transform={`translate(${at[0]},${at[1]}) scale(${flip},1)`}>
    {objet === "telephone" && (
      <g transform="rotate(-8)">
        <rect x={-20} y={-58} width={40} height={74} rx={8} fill="#222" {...s} />
        <rect x={-14} y={-50} width={28} height={56} rx={4} fill="#6cc4ff" />
        <circle cx={0} cy={-58} r={20} fill={INK} opacity={0} />
      </g>
    )}
    {objet === "valise" && (
      <g>
        <path d="M-22,-4 L-22,-22 Q0,-34 22,-22 L22,-4" fill="none" stroke={INK} strokeWidth={9} />
        <rect x={-92} y={0} width={184} height={140} rx={16} fill="#2f5d8a" {...s} />
        <line x1={-46} y1={0} x2={-46} y2={140} stroke="#244a6e" strokeWidth={8} />
        <line x1={46} y1={0} x2={46} y2={140} stroke="#244a6e" strokeWidth={8} />
        <rect x={-80} y={20} width={56} height={34} rx={4} fill={k.yellow} {...s} strokeWidth={3} />
        <circle cx={58} cy={92} r={22} fill={k.red} {...s} strokeWidth={3} />
        <text x={-52} y={44} fontSize={15} fontWeight={900} textAnchor="middle" fill={INK} fontFamily="Nunito, sans-serif">PARIS</text>
      </g>
    )}
    {objet === "huile" && (
      <g transform="translate(0,-40)">
        <rect x={-12} y={-66} width={24} height={26} fill="#9bb32e" {...s} />
        <rect x={-15} y={-80} width={30} height={16} rx={4} fill={k.red} {...s} />
        <path d="M-12,-42 Q-34,-30 -34,0 L-34,70 Q-34,82 -22,82 L22,82 Q34,82 34,70 L34,0 Q34,-30 12,-42 Z" fill="#b5c83a" {...s} />
        <rect x={-28} y={10} width={56} height={42} rx={4} fill={k.cream} {...s} strokeWidth={3} />
        <text x={0} y={38} fontSize={17} fontWeight={1000} textAnchor="middle" fill={k.green} fontFamily="Nunito, sans-serif">ZZIT</text>
      </g>
    )}
    {objet === "assiette" && (
      <g transform="translate(10,-14)">
        <ellipse cx={0} cy={6} rx={96} ry={26} fill="#e9d3ad" {...s} />
        <path d="M-90,4 Q0,24 90,4" fill="none" stroke={k.red} strokeWidth={6} />
        <path d="M-64,2 Q-50,-62 0,-66 Q50,-62 64,2 Z" fill="#f0c95e" {...s} />
        <path d="M-30,-40 l20,-8 l-2,22 Z" fill={k.orange} stroke={INK} strokeWidth={3} />
        <path d="M16,-50 l26,10 l-20,14 Z" fill="#5f9b3a" stroke={INK} strokeWidth={3} />
        <circle cx={-2} cy={-22} r={8} fill="#e2b46a" stroke={INK} strokeWidth={3} />
        <circle cx={28} cy={-18} r={8} fill="#e2b46a" stroke={INK} strokeWidth={3} />
      </g>
    )}
    {objet === "louche" && (
      <g>
        <line x1={0} y1={0} x2={0} y2={-120} stroke="#8a6a3a" strokeWidth={10} strokeLinecap="round" />
        <path d="M-28,-120 Q0,-80 28,-120 Z" fill="#b9b9b9" {...s} />
      </g>
    )}
  </g>
);
