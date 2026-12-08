import React from "react";
import type { Look, Objet, Pose, Visage } from "../episodes/types";
import { k } from "../kabyle";
import { Prop } from "./props";

// Personnages « stickman » : grosse tête ronde blanche, bras et jambes en
// traits noirs, et des vêtements kabyles. Dessinés face à droite, l'origine
// est entre les pieds ; `dir = -1` les retourne vers la gauche.

const HEAD = { x: 0, y: -690, r: 118 };
const SHOULDER = { x: 58, y: -535 };
const HIP = { x: 26, y: -300 };
const UPPER = 140;
const FORE = 130;
const INK = "#141414";
const LINE = 7;

type Pt = [number, number];
type Bend = "out" | "down";
type ArmTarget = [number, number, Bend];

/** Où vont les mains pour chaque pose (bras avant, bras arrière ; x positif = vers l'extérieur). */
const POSES: Record<Pose, { front: ArmTarget; back: ArmTarget }> = {
  repos: { front: [92, -292, "out"], back: [92, -292, "out"] },
  salut: { front: [190, -830, "out"], back: [92, -292, "out"] },
  montre: { front: [300, -575, "down"], back: [92, -292, "out"] },
  "mains-hanches": { front: [72, -318, "out"], back: [72, -318, "out"] },
  "bras-leves": { front: [175, -840, "out"], back: [175, -840, "out"] },
  haussement: { front: [205, -470, "down"], back: [205, -470, "down"] },
  telephone: { front: [112, -690, "out"], back: [92, -292, "out"] },
  tient: { front: [180, -425, "down"], back: [92, -292, "out"] },
  "bras-croises": { front: [-50, -445, "out"], back: [-50, -425, "out"] },
  facepalm: { front: [38, -706, "out"], back: [92, -292, "out"] },
  mange: { front: [58, -612, "out"], back: [165, -430, "down"] },
};

/** Bras à deux segments : place le coude pour que la main atteigne la cible. */
function ik(s: Pt, t: Pt, bend: Bend, side: 1 | -1): { e: Pt; h: Pt } {
  const dx = t[0] - s[0];
  const dy = t[1] - s[1];
  const d = Math.min(UPPER + FORE - 0.5, Math.max(Math.abs(UPPER - FORE) + 1, Math.hypot(dx, dy)));
  const base = Math.atan2(dy, dx);
  const a = Math.acos(Math.min(1, Math.max(-1, (UPPER * UPPER + d * d - FORE * FORE) / (2 * UPPER * d))));
  const cands = [base + a, base - a].map((ang): Pt => [s[0] + Math.cos(ang) * UPPER, s[1] + Math.sin(ang) * UPPER]);
  const score = (p: Pt) => (bend === "out" ? p[0] * side : p[1]);
  const e = score(cands[0]) >= score(cands[1]) ? cands[0] : cands[1];
  return { e, h: [s[0] + Math.cos(base) * d, s[1] + Math.sin(base) * d] };
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* ------------------------------------------------------------- Tenues */

type Outfit = {
  kind: "shirt" | "dress" | "burnous";
  top: string;
  sleeve: string;
  pants?: string;
  shorts?: boolean;
  shoes: string;
  bands?: [string, string, string];
  fouta?: boolean;
  vest?: string;
  hoodie?: boolean;
  scale?: number;
};

const OUTFITS: Record<Look, Outfit> = {
  setti: { kind: "dress", top: k.yellow, sleeve: k.yellow, shoes: "#7a4a2a", bands: [k.red, k.green, k.black], fouta: true },
  yemma: { kind: "dress", top: k.green, sleeve: k.green, shoes: "#7a4a2a", bands: [k.yellow, k.red, k.black], fouta: true },
  tinhinan: { kind: "dress", top: k.orange, sleeve: k.orange, shoes: "#b8322a", bands: [k.yellow, k.green, k.black] },
  jeddi: { kind: "burnous", top: "#efe4cc", sleeve: "#efe4cc", shoes: "#6b4423" },
  vava: { kind: "shirt", top: "#8fc1e8", sleeve: "#8fc1e8", pants: "#5d6470", shoes: INK },
  rabah: { kind: "shirt", top: "#f2f0ea", sleeve: "#f2f0ea", pants: "#3e4350", shoes: INK, vest: "#7a5536" },
  mokrane: { kind: "shirt", top: "#2f6db5", sleeve: "#2f6db5", pants: "#34507a", shoes: "#f5f5f5", hoodie: true },
  amayas: { kind: "shirt", top: "#3faa52", sleeve: "#3faa52", pants: "#8a8f99", shorts: true, shoes: "#e04a3a", scale: 0.78 },
  idir: { kind: "shirt", top: "#e8dcc0", sleeve: "#e8dcc0", pants: "#5b4a3a", shoes: "#6b4423", vest: "#2f7a45" },
  yuba: { kind: "shirt", top: "#b5452f", sleeve: "#b5452f", pants: "#3e4350", shoes: INK },
};

export const lookScale = (look: Look) => OUTFITS[look].scale ?? 1;

function Bands({ id, colors, ys }: { id: string; colors: [string, string, string]; ys: number[] }) {
  const [a, b, c] = colors;
  return (
    <g clipPath={`url(#${id})`}>
      {ys.map((y) => (
        <g key={y}>
          <rect x={-200} y={y} width={400} height={11} fill={a} />
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M${-200 + i * 28},${y + 11} l14,22 l14,-22 Z`} fill={b} />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <path key={`d${i}`} d={`M${-186 + i * 28},${y + 38} l7,-7 l7,7 l-7,7 Z`} fill={c} />
          ))}
          <rect x={-200} y={y + 50} width={400} height={7} fill={a} />
        </g>
      ))}
    </g>
  );
}

function Fouta({ id }: { id: string }) {
  const d = "M-86,-335 L86,-335 L108,-200 Q0,-184 -108,-200 Z";
  const stripes = [k.red, k.black, k.yellow, k.red, k.red, k.green, k.black, k.red];
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {stripes.map((c, i) => (
          <rect key={i} x={-120} y={-335 + i * 19} width={240} height={19} fill={c} />
        ))}
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    </g>
  );
}

function Body({ look, uid, sit }: { look: Look; uid: string; sit: boolean }) {
  const o = OUTFITS[look];
  const stroke = { stroke: INK, strokeWidth: LINE, strokeLinejoin: "round" as const };
  if (o.kind === "dress") {
    const d = sit
      ? "M-60,-548 Q0,-562 60,-548 L82,-332 L232,-334 Q250,-300 238,-250 L-96,-250 Q-108,-300 -80,-332 Z"
      : "M-60,-548 Q0,-562 60,-548 L130,-52 Q0,-28 -130,-52 Z";
    return (
      <g>
        <clipPath id={`${uid}-dress`}>
          <path d={d} />
        </clipPath>
        <path d={d} fill={o.top} />
        <Bands id={`${uid}-dress`} colors={o.bands!} ys={sit ? [-480, -318] : [-480, -170, -110]} />
        <path d={d} fill="none" {...stroke} />
        {o.fouta && !sit ? <Fouta id={`${uid}-fouta`} /> : <rect x={-80} y={-342} width={160} height={16} rx={6} fill={k.yellow} {...stroke} strokeWidth={5} />}
        {/* Broche en argent (tabzimt) */}
        <circle cx={0} cy={-505} r={15} fill={k.silver} {...stroke} strokeWidth={4} />
        <circle cx={0} cy={-505} r={5} fill={k.red} />
      </g>
    );
  }
  if (o.kind === "burnous") {
    return (
      <g>
        {sit ? (
          <path d="M-66,-552 Q0,-566 66,-552 Q100,-400 96,-336 L240,-336 Q258,-300 246,-246 L-110,-246 Q-120,-400 -66,-552 Z" fill={o.top} {...stroke} />
        ) : (
          <>
            <path d="M-66,-552 Q0,-566 66,-552 Q128,-300 160,-42 Q0,-22 -160,-42 Q-128,-300 -66,-552 Z" fill={o.top} {...stroke} />
            <path d="M-20,-545 L20,-545 L34,-36 L-34,-36 Z" fill="#fbfaf6" {...stroke} strokeWidth={5} />
            <path d="M-60,-420 Q-90,-250 -112,-60 M60,-420 Q90,-250 112,-60" fill="none" stroke="#d6c8a8" strokeWidth={5} />
          </>
        )}
      </g>
    );
  }
  return (
    <g>
      <path d="M-64,-548 Q0,-562 64,-548 L72,-298 Q0,-286 -72,-298 Z" fill={o.top} {...stroke} />
      {o.vest && (
        <>
          <path d="M-64,-548 L-22,-552 L-28,-296 L-72,-298 Z" fill={o.vest} {...stroke} strokeWidth={5} />
          <path d="M64,-548 L22,-552 L28,-296 L72,-298 Z" fill={o.vest} {...stroke} strokeWidth={5} />
        </>
      )}
      {o.hoodie && (
        <>
          <rect x={-40} y={-410} width={80} height={52} rx={10} fill="#285f9e" {...stroke} strokeWidth={4} />
          <path d="M-14,-545 L-18,-470 M14,-545 L18,-470" stroke="#f2f2f2" strokeWidth={5} strokeLinecap="round" />
        </>
      )}
      {look === "vava" && <path d="M0,-548 L0,-300" stroke="#6a9fc9" strokeWidth={4} />}
      {look === "amayas" && (
        // Le Yaz (ⵣ) sur le t-shirt
        <g transform="translate(0,-440) scale(0.5)" stroke={k.yellow} strokeWidth={11} fill="none" strokeLinecap="round">
          <path d="M0,-42 V42 M-28,-36 C-28,-6 28,-6 28,-36 M-28,36 C-28,6 28,6 28,36" />
        </g>
      )}
    </g>
  );
}

/** Assis : cuisses vers l'avant, tibias vers le sol (les pieds sont à y = -SIT_DROP). */
const SIT_DROP = 70;
function SitLegs({ look }: { look: Look }) {
  const o = OUTFITS[look];
  const legs = [-14, 0].map((off) => {
    const hip: Pt = [HIP.x + off, HIP.y];
    const knee: Pt = [200 + off, HIP.y - 6];
    const foot: Pt = [212 + off, -SIT_DROP - 6];
    return { hip, knee, foot };
  });
  return (
    <g>
      {legs.map(({ hip, knee, foot }, i) => (
        <g key={i}>
          <polyline points={`${hip.join(",")} ${knee.join(",")} ${foot.join(",")}`} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          {o.pants && (
            <>
              <polyline points={`${hip.join(",")} ${knee.join(",")}${o.shorts ? "" : ` ${foot[0]},${foot[1] - 34}`}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={`${hip.join(",")} ${knee.join(",")}${o.shorts ? "" : ` ${foot[0]},${foot[1] - 34}`}`} fill="none" stroke={o.pants} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          <ellipse cx={foot[0] + 16} cy={foot[1] - 4} rx={34} ry={16} fill={o.shoes} stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
}

function Legs({ look, dy }: { look: Look; dy: number }) {
  const o = OUTFITS[look];
  const feet: Pt[] = [
    [48, 0],
    [-48, 0],
  ];
  const legEnd = (side: number) => [side * 48, -6 + dy * 0.4];
  return (
    <g>
      {[1, -1].map((s) => (
        <line key={s} x1={s * HIP.x} y1={HIP.y} x2={legEnd(s)[0]} y2={legEnd(s)[1]} stroke={INK} strokeWidth={15} strokeLinecap="round" />
      ))}
      {o.pants &&
        [1, -1].map((s) => {
          const end = o.shorts ? [s * 37, -195] : [s * 46, -34];
          return (
            <g key={`p${s}`}>
              <line x1={s * HIP.x} y1={HIP.y - 4} x2={end[0]} y2={end[1]} stroke={INK} strokeWidth={50} strokeLinecap="round" />
              <line x1={s * HIP.x} y1={HIP.y - 4} x2={end[0]} y2={end[1]} stroke={o.pants} strokeWidth={38} strokeLinecap="round" />
            </g>
          );
        })}
      {feet.map(([x], i) => (
        <ellipse key={i} cx={x + 16} cy={-10} rx={34} ry={16} fill={o.shoes} stroke={INK} strokeWidth={5} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------- Visages */

const brow = (cx: number, cy: number, angle: number, color: string, width = 9) => (
  <path d={`M${cx - 24},${cy} Q${cx},${cy - 9} ${cx + 24},${cy}`} transform={`rotate(${angle} ${cx} ${cy})`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
);

/** Larmes qui coulent des deux yeux. */
function Tears({ eyes, frame }: { eyes: Pt[]; frame: number }) {
  return (
    <g>
      {eyes.map(([x, y], i) => {
        const tx = x + (i ? 14 : -14);
        return (
          <g key={i}>
            <path d={`M${tx - 9},${y + 28} Q${tx - 13},${y + 70} ${tx - 6},${y + 104} L${tx + 8},${y + 104} Q${tx + 13},${y + 70} ${tx + 9},${y + 28} Z`} fill="#6fb8ff" stroke={INK} strokeWidth={3} />
            {[0, 1].map((d) => {
              const t = ((frame + d * 9 + i * 5) % 18) / 18;
              return <ellipse key={d} cx={tx + (i ? 10 : -10) * t} cy={y + 110 + t * 60} rx={7} ry={10} fill="#6fb8ff" stroke={INK} strokeWidth={2.5} opacity={1 - t} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

function Face({ visage, talk, blink, look, frame }: { visage: Visage; talk: number | null; blink: boolean; look: Look; frame: number }) {
  const fx = 18;
  const eyes: Pt[] = [
    [-30 + fx, -705],
    [36 + fx, -705],
  ];
  const big = visage === "choque";
  const er = big ? 39 : 33;
  const pr = big ? 7 : visage === "surpris" ? 9 : 12;
  const lid = visage === "malin" || visage === "fatigue";
  const browColor = look === "jeddi" || look === "rabah" ? "#e9e6df" : INK;
  const browStroke = look === "jeddi" || look === "rabah" ? 12 : 9;
  const stroke = { stroke: INK, strokeWidth: 6 };

  // Sourcils : [hauteur, angle gauche, angle droit]
  const brows: Record<Visage, [number, number, number]> = {
    neutre: [-48, -4, 4], pleure: [-50, -22, 22], content: [-54, -10, 10], rire: [-54, -10, 10], colere: [-42, 22, -22], triste: [-50, -20, 20],
    surpris: [-62, -6, 6], choque: [-70, -8, 8], malin: [-44, 4, -14], gene: [-52, -16, 16], fatigue: [-44, 0, 0],
  };
  const [by, bl, br] = brows[visage];
  const mouthY = -628;
  const mx = fx + 4;

  let mouth: React.ReactNode;
  if (talk !== null) {
    const h = 6 + talk * 40;
    const w = visage === "rire" || visage === "choque" ? 58 : 46;
    mouth = (
      <g>
        <ellipse cx={mx} cy={mouthY + h / 2 - 4} rx={w / 2} ry={h / 2 + 3} fill="#5a1414" stroke={INK} strokeWidth={5} />
        {h > 18 && <ellipse cx={mx} cy={mouthY + h - 6} rx={w / 3.4} ry={h / 6} fill="#e0707a" />}
      </g>
    );
  } else {
    const m: Record<Visage, React.ReactNode> = {
      neutre: <path d={`M${mx - 18},${mouthY} L${mx + 18},${mouthY}`} />,
      pleure: <path d={`M${mx - 26},${mouthY + 12} q9,-14 17,-4 t17,-4 t17,8`} />,
      content: <path d={`M${mx - 30},${mouthY - 6} Q${mx},${mouthY + 22} ${mx + 30},${mouthY - 6}`} />,
      rire: <path d={`M${mx - 36},${mouthY - 8} Q${mx},${mouthY + 52} ${mx + 36},${mouthY - 8} Z`} fill="#5a1414" />,
      colere: <path d={`M${mx - 24},${mouthY + 8} Q${mx},${mouthY - 10} ${mx + 24},${mouthY + 8}`} />,
      triste: <path d={`M${mx - 24},${mouthY + 10} Q${mx},${mouthY - 12} ${mx + 24},${mouthY + 10}`} />,
      surpris: <ellipse cx={mx} cy={mouthY + 4} rx={12} ry={15} fill="#5a1414" />,
      choque: <ellipse cx={mx} cy={mouthY + 10} rx={22} ry={28} fill="#5a1414" />,
      malin: <path d={`M${mx - 22},${mouthY + 2} Q${mx + 8},${mouthY + 10} ${mx + 28},${mouthY - 12}`} />,
      gene: <path d={`M${mx - 26},${mouthY + 2} q8,-9 13,0 t13,0 t13,0 t13,0`} />,
      fatigue: <path d={`M${mx - 18},${mouthY + 4} L${mx + 18},${mouthY + 2}`} />,
    };
    mouth = <g fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">{m[visage]}</g>;
  }

  return (
    <g>
      {eyes.map(([x, y], i) =>
        blink || visage === "rire" ? (
          <path key={i} d={visage === "rire" ? `M${x - 22},${y + 6} Q${x},${y - 20} ${x + 22},${y + 6}` : `M${x - 24},${y + 4} Q${x},${y + 14} ${x + 24},${y + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ) : (
          <g key={i}>
            <circle cx={x} cy={y} r={er} fill="#fff" {...stroke} />
            <circle cx={x + (big ? 0 : 9)} cy={y + 3} r={pr} fill={INK} />
            {lid && <path d={`M${x - er},${y - 2} A${er},${er} 0 0 1 ${x + er},${y - 2} Z`} fill="#f4f1ea" {...stroke} strokeWidth={5} />}
          </g>
        ),
      )}
      {brow(eyes[0][0], eyes[0][1] + by, bl, browColor, browStroke)}
      {brow(eyes[1][0], eyes[1][1] + by, br, browColor, browStroke)}
      {visage === "fatigue" && eyes.map(([x, y], i) => <path key={`b${i}`} d={`M${x - 18},${y + 44} Q${x},${y + 52} ${x + 18},${y + 44}`} fill="none" stroke="#8a7f9a" strokeWidth={4} />)}
      {visage === "colere" && <path d="M-70,-760 l14,10 l-14,10 M-56,-772 l10,14" stroke={k.red} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {visage === "gene" && <path d="M-78,-740 q-14,22 0,30 q14,-8 0,-30 Z" fill="#7cc4ff" stroke={INK} strokeWidth={3} />}
      {visage === "pleure" && <Tears eyes={eyes} frame={frame} />}
      {visage === "triste" && <path d={`M${eyes[0][0] - 6},${eyes[0][1] + 38} q-10,20 0,26 q10,-6 0,-26 Z`} fill="#7cc4ff" stroke={INK} strokeWidth={3} />}
      {(look === "setti" || look === "jeddi" || look === "rabah") && (
        <path d={`M${eyes[1][0] + 40},${eyes[1][1] + 4} q8,6 6,16 M${eyes[0][0] - 40},${eyes[0][1] + 4} q-8,6 -6,16`} fill="none" stroke="#9a9a9a" strokeWidth={4} strokeLinecap="round" />
      )}
      {mouth}
    </g>
  );
}

/* ---------------------------------------------- Cheveux et coiffes */

function Scarf({ base, dot, edge }: { base: string; dot: string; edge: string }) {
  const d = "M-130,-676 Q-138,-842 0,-846 Q138,-842 130,-676 Q104,-772 0,-776 Q-104,-772 -130,-676 Z";
  return (
    <g>
      <path d={d} fill={base} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {[[-70, -800], [-20, -818], [34, -816], [84, -796], [-104, -748], [112, -744]].map(([x, y], i) => (
        <path key={i} d={`M${x},${y - 10} l10,10 l-10,10 l-10,-10 Z`} fill={i % 2 ? dot : k.green} />
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.5) / 9;
        const x = -112 + t * 224;
        const y = -770 + Math.pow((t - 0.5) * 2, 2) * 70;
        return <circle key={`f${i}`} cx={x} cy={y + 8} r={6} fill={edge} stroke={INK} strokeWidth={2.5} />;
      })}
      {/* Nœud derrière la tête */}
      <ellipse cx={-136} cy={-720} rx={24} ry={18} fill={base} stroke={INK} strokeWidth={5} />
      <path d="M-148,-708 L-176,-650 L-150,-660 L-140,-640 Z" fill={base} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
}

function BehindHead({ look }: { look: Look }) {
  if (look === "tinhinan")
    return <path d="M-126,-700 Q-150,-520 -104,-420 L104,-420 Q150,-520 126,-700 Q0,-880 -126,-700 Z" fill="#1c1410" stroke={INK} strokeWidth={LINE} />;
  if (look === "jeddi") return <path d="M-104,-556 Q-150,-660 -70,-712 L70,-712 Q150,-660 104,-556 Z" fill="#e6dabf" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />;
  if (look === "mokrane") return <path d="M-96,-560 Q-120,-610 -80,-640 L80,-640 Q120,-610 96,-560 Z" fill="#285f9e" stroke={INK} strokeWidth={LINE} />;
  return null;
}

function Headwear({ look }: { look: Look }) {
  const s = { stroke: INK, strokeWidth: LINE, strokeLinejoin: "round" as const };
  switch (look) {
    case "setti":
      return <Scarf base={k.red} dot={k.yellow} edge={k.yellow} />;
    case "yemma":
      return <Scarf base="#7b2a8c" dot={k.yellow} edge={k.red} />;
    case "tinhinan":
      return (
        <g>
          <path d="M-120,-716 Q-70,-842 40,-818 Q112,-800 122,-706 Q70,-776 -6,-768 Q-70,-768 -120,-716 Z" fill="#1c1410" {...s} />
          {/* Bandeau en argent avec corail (tasfift) */}
          <path d="M-118,-742 Q0,-812 118,-742" fill="none" stroke={k.silver} strokeWidth={13} />
          {[-80, -40, 0, 40, 80].map((x) => (
            <circle key={x} cx={x} cy={-765 - (x === 0 ? 10 : Math.abs(x) < 50 ? 6 : 0)} r={7} fill={k.red} stroke={INK} strokeWidth={2.5} />
          ))}
          <circle cx={-122} cy={-640} r={10} fill={k.silver} stroke={INK} strokeWidth={3} />
        </g>
      );
    case "jeddi":
      return (
        <g>
          <path d="M-88,-790 L-80,-850 Q0,-868 80,-850 L88,-790 Z" fill="#c1272d" {...s} />
          <rect x={-124} y={-812} width={248} height={52} rx={26} fill="#f8f5ec" {...s} />
          <path d="M-90,-806 Q-40,-770 10,-806 M20,-806 Q70,-770 110,-800" fill="none" stroke="#d9d2c0" strokeWidth={5} />
          <path d="M-12,-652 Q-40,-668 -66,-640 Q-50,-628 -26,-636 Q-6,-640 18,-640 Q42,-640 62,-636 Q86,-628 102,-640 Q76,-668 48,-652 Q18,-662 -12,-652 Z" fill="#f4f2ee" stroke={INK} strokeWidth={4} transform="translate(22,0)" />
        </g>
      );
    case "vava":
      return (
        <g>
          <path d="M-118,-702 Q-122,-824 0,-822 Q114,-820 120,-704 Q92,-776 0,-778 Q-84,-776 -118,-702 Z" fill="#1d1d1d" {...s} />
          <path d="M-118,-702 Q-120,-730 -112,-748" stroke="#9b9b9b" strokeWidth={8} fill="none" />
          <path d="M-8,-650 Q22,-668 52,-650 Q66,-642 70,-630 Q46,-640 22,-638 Q-2,-640 -26,-630 Q-22,-642 -8,-650 Z" fill="#1d1d1d" stroke={INK} strokeWidth={3} transform="translate(-4,2)" />
        </g>
      );
    case "rabah":
      return (
        <g>
          <path d="M-116,-748 Q-104,-842 18,-838 Q122,-830 126,-768 L178,-752 Q164,-732 112,-742 Q0,-758 -116,-748 Z" fill="#7d7f86" {...s} />
          <path d="M-60,-800 Q20,-830 100,-790" fill="none" stroke="#666870" strokeWidth={5} />
          <path d="M-30,-652 Q22,-680 74,-652 Q100,-640 108,-612 Q86,-632 62,-634 Q22,-640 -18,-634 Q-42,-630 -62,-612 Q-56,-640 -30,-652 Z" fill="#d9d6d0" stroke={INK} strokeWidth={4} transform="translate(0,2)" />
        </g>
      );
    case "mokrane":
      return (
        <g>
          <path d="M50,-760 l18,-28 l4,30 l22,-24 l-2,28" fill="#1d1d1d" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-112,-752 Q-102,-842 0,-844 Q102,-842 112,-752 Q0,-768 -112,-752 Z" fill={k.red} {...s} />
          <path d="M-104,-762 L-178,-748 Q-170,-730 -104,-742 Z" fill={k.red} {...s} />
          <circle cx={0} cy={-842} r={8} fill={k.red} stroke={INK} strokeWidth={4} />
        </g>
      );
    case "amayas":
      return (
        <path d="M-30,-804 L-22,-846 M-4,-806 L8,-852 M20,-806 L38,-846 M44,-800 L66,-834" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      );
    case "idir":
      return (
        <g>
          <path d="M-118,-708 Q-124,-830 0,-828 Q118,-826 120,-710 Q96,-780 40,-786 Q-20,-800 -60,-772 Q-100,-760 -118,-708 Z" fill="#2a1d14" {...s} />
          <path d="M-6,-652 Q24,-664 54,-652 Q62,-644 64,-636 Q40,-644 22,-642 Q2,-644 -14,-636 Q-12,-646 -6,-652 Z" fill="#2a1d14" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "yuba":
      return (
        <g>
          {/* Bonnet */}
          <path d="M-122,-718 Q-126,-858 0,-860 Q126,-858 122,-718 Z" fill="#6d7480" {...s} />
          <rect x={-128} y={-742} width={256} height={40} rx={16} fill="#5b616c" {...s} />
          <path d="M-80,-760 L-80,-830 M-40,-760 L-40,-852 M0,-760 L0,-858 M40,-760 L40,-852 M80,-760 L80,-830" stroke="#5b616c" strokeWidth={5} />
        </g>
      );
  }
}

/** Habits usés : pièces cousues et bords déchirés. */
function Worn({ look, sit }: { look: Look; sit: boolean }) {
  const o = OUTFITS[look];
  const patch = (x: number, y: number, w: number, h: number, c: string, r = 0) => (
    <g transform={`rotate(${r} ${x} ${y})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} />
      <path d={`M${x - w / 2 + 5},${y - h / 2 + 5} h${w - 10} v${h - 10} h${-(w - 10)} Z`} fill="none" stroke="#f5f0e0" strokeWidth={2.5} strokeDasharray="6 5" />
    </g>
  );
  return (
    <g>
      {patch(-30, -470, 40, 34, "#8c7a5b", -8)}
      {patch(34, -370, 34, 30, "#6e6a5e", 10)}
      {o.kind === "shirt" && !sit && <path d="M-72,-298 l12,16 l10,-14 l12,18 l10,-16 l14,14 l12,-18 l14,16 l12,-14 l14,18 l14,-20" fill="none" stroke={INK} strokeWidth={4} />}
      {o.pants && !o.shorts && !sit && patch(46, -150, 30, 36, "#7d6a4c", 6)}
      {o.kind !== "shirt" && !sit && patch(-60, -200, 44, 40, "#8c7a5b", 12)}
      <path d="M40,-660 q10,6 22,0 M-50,-640 q8,4 16,0" stroke="#8a8a8a" strokeWidth={4} fill="none" />
    </g>
  );
}

/* ---------------------------------------------------------- Personnage */

export type StickmanProps = {
  look: Look;
  uid: string;
  x: number;
  y: number;
  /** 1 = regarde à droite, -1 = à gauche. */
  dir: 1 | -1;
  frame: number;
  visage: Visage;
  /** Pose d'avant et pose actuelle, mélangées par `blend` (0 → 1). */
  from: Pose;
  pose: Pose;
  blend: number;
  objet?: Objet;
  /** Ouverture de la bouche (0-1) quand il parle, sinon null. */
  talk: number | null;
  /** Saut (px) et tremblement (px). */
  jump?: number;
  shake?: number;
  seed?: number;
  /** Assis (sur un canapé, une chaise). */
  sit?: boolean;
  /** Habits usés et rapiécés. */
  worn?: boolean;
};

export const Stickman: React.FC<StickmanProps> = ({
  look, uid, x, y, dir, frame, visage, from, pose, blend, objet, talk, jump = 0, shake = 0, seed = 0, sit = false, worn = false,
}) => {
  const scale = lookScale(look);
  const blink = (frame + seed * 41) % 110 < 4;
  const breathe = Math.sin((frame + seed * 17) / 18) * 0.008;
  const t = Math.max(0, Math.min(1, blend));

  const arm = (key: "front" | "back") => {
    const a = POSES[from][key];
    const b = POSES[pose][key];
    let tx = mix(a[0], b[0], t);
    let ty = mix(a[1], b[1], t);
    if (pose === "salut" && key === "front") tx += Math.sin(frame / 3) * 34 * t;
    if (pose === "mange" && key === "front") ty += Math.abs(Math.sin(frame / 5)) * 26 * t;
    const side = key === "front" ? 1 : -1;
    const bend = t > 0.5 ? b[2] : a[2];
    const s: Pt = [SHOULDER.x * side, SHOULDER.y];
    return { s, ...ik(s, [tx * side, ty], bend, side as 1 | -1) };
  };
  const front = arm("front");
  const back = arm("back");
  const o = OUTFITS[look];
  const sleeveLen = o.kind === "shirt" ? 0.45 : 0.9;
  const sleeveW = o.kind === "burnous" ? 54 : 42;
  const headTilt = talk !== null ? Math.sin(frame / 4) * 2.5 * (0.4 + talk) : Math.sin((frame + seed * 30) / 40) * 1.2;
  const objHand = pose === "mange" && objet === "assiette" ? back.h : front.h;

  const drawArm = (a: { s: Pt; e: Pt; h: Pt }, i: number) => {
    const sl: Pt = [a.s[0] + (a.e[0] - a.s[0]) * sleeveLen, a.s[1] + (a.e[1] - a.s[1]) * sleeveLen];
    const fullSleeve = o.kind !== "shirt";
    return (
      <g key={i}>
        <polyline points={`${a.s.join(",")} ${a.e.join(",")} ${a.h.join(",")}`} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
        {fullSleeve ? (
          <>
            <polyline points={`${a.s.join(",")} ${a.e.join(",")} ${sleevePt(a.e, a.h, o.kind === "burnous" ? 0.55 : 0.65).join(",")}`} fill="none" stroke={INK} strokeWidth={sleeveW + 10} strokeLinecap="round" strokeLinejoin="round" />
            <polyline points={`${a.s.join(",")} ${a.e.join(",")} ${sleevePt(a.e, a.h, o.kind === "burnous" ? 0.55 : 0.65).join(",")}`} fill="none" stroke={o.sleeve} strokeWidth={sleeveW} strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <line x1={a.s[0]} y1={a.s[1]} x2={sl[0]} y2={sl[1]} stroke={INK} strokeWidth={sleeveW + 10} strokeLinecap="round" />
            <line x1={a.s[0]} y1={a.s[1]} x2={sl[0]} y2={sl[1]} stroke={o.sleeve} strokeWidth={sleeveW} strokeLinecap="round" />
          </>
        )}
        <circle cx={a.h[0]} cy={a.h[1]} r={20} fill={INK} />
      </g>
    );
  };

  return (
    <g transform={`translate(${x + shake},${y - jump}) scale(${dir * scale},${scale * (1 + breathe)})`}>
      {!sit && <ellipse cx={0} cy={0} rx={130} ry={20} fill="rgba(0,0,0,0.18)" transform={`scale(${1 - jump / 600},1)`} />}
      <g transform={sit ? `translate(0,${SIT_DROP})` : undefined}>
      {sit ? <SitLegs look={look} /> : <Legs look={look} dy={jump} />}
      {look === "jeddi" && !sit && <line x1={-150} y1={-430} x2={-160} y2={-4} stroke="#6b4423" strokeWidth={14} strokeLinecap="round" />}
      <g transform={`rotate(${headTilt} 0 -560)`}>
        <BehindHead look={look} />
      </g>
      <Body look={look} uid={uid} sit={sit} />
      {worn && <Worn look={look} sit={sit} />}
      <line x1={0} y1={-575} x2={0} y2={-540} stroke={INK} strokeWidth={15} />
      <g transform={`rotate(${headTilt} 0 -560)`}>
        <circle cx={HEAD.x} cy={HEAD.y} r={HEAD.r} fill="#fff" stroke={INK} strokeWidth={LINE} />
        <Face visage={visage} talk={talk} blink={blink} look={look} frame={frame} />
        <Headwear look={look} />
      </g>
      {drawArm(back, 0)}
      {drawArm(front, 1)}
      {objet && <Prop objet={objet} at={objHand} flip={dir} />}
      </g>
    </g>
  );
};

function sleevePt(e: Pt, h: Pt, f: number): Pt {
  return [e[0] + (h[0] - e[0]) * f, e[1] + (h[1] - e[1]) * f];
}
