import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Easing, Sequence, getRemotionEnvironment, interpolate, staticFile, useCurrentFrame, type CalculateMetadataFunction } from "remotion";
import { Stickman, lookScale } from "./characters/Stickman";
import { histoires } from "./episodes";
import type { Histoire, Voix } from "./episodes/types";
import { FONT, loadFonts } from "./fonts";
import { Ambiance, Coins, Steam } from "./scenes/Ambiance";
import { Decor, Foreground, GROUND, H, W } from "./scenes/Decor";
import { beatAt, buildTimeline } from "./timing";

export type ShortProps = {
  id: string;
  voix: Voix | null;
};

export const getHistoire = (id: string): Histoire => {
  const h = histoires.find((e) => e.id === id);
  if (!h) throw new Error(`Pas d'histoire « ${id} »`);
  return h;
};

/** Lit tes enregistrements (npm run voix) pour connaître la durée du short. */
export const calculateShortMetadata: CalculateMetadataFunction<ShortProps> = async ({ props }) => {
  let voix: Voix | null = null;
  try {
    const res = await fetch(staticFile(`voix/${props.id}/_rendu/voix.json`));
    if (res.ok) voix = await res.json();
  } catch {
    // Pas encore de voix : durées estimées, sans son.
  }
  return { durationInFrames: buildTimeline(getHistoire(props.id), voix).total, props: { ...props, voix } };
};

export const Short: React.FC<ShortProps> = ({ id, voix }) => {
  loadFonts();
  const frame = useCurrentFrame();
  const h = getHistoire(id);
  const tl = useMemo(() => buildTimeline(h, voix), [h, voix]);
  const beat = beatAt(tl, frame);
  const scene = h.scenes[beat.scene];
  const local = frame - beat.start;
  const talking = local >= 0 && local < beat.talk;
  const ids = Object.keys(scene.places);
  const px = (id: string) => scene.places[id] * W;
  // Celui qui « joue » la réplique : le personnage qui parle, ou celui que le narrateur fait parler.
  const actor = beat.line.parle ?? beat.line.qui;
  const actorOnStage = actor in scene.places;

  // Caméra : léger zoom continu, et gros plan sur celui qui parle quand `zoom` est demandé.
  const sceneStart = tl.beats.find((b) => b.scene === beat.scene)!.start;
  const drift = 1 + Math.min(0.04, (frame - sceneStart) / 6000);
  const zoomIn = beat.line.zoom ? interpolate(local, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) : 0;
  const speakerScale = actorOnStage ? lookScale(h.personnages[actor].look) : 1;
  // Plan serré : on cadre le haut du corps du personnage de la scène.
  const tight = scene.cadre === "serre";
  const base = tight ? 1.42 : 1;
  const tx = tight ? px(ids[0]) : W / 2;
  const ty = tight ? GROUND - 430 : H / 2;
  const s = drift * base * (1 + zoomIn * (tight ? 0.18 : 0.45));
  const fx = interpolate(zoomIn, [0, 1], [tx, actorOnStage ? px(actor) : tx]);
  const fy = interpolate(zoomIn, [0, 1], [ty, actorOnStage ? GROUND - 560 * speakerScale : ty]);
  // Ne jamais montrer le bord du décor.
  const clamp = (v: number, half: number, size: number) => Math.min(size - half, Math.max(half, v));
  const cx = clamp(fx, W / (2 * s), W);
  const cy = clamp(fy, H / (2 * s), H);
  const cam = `translate(${W / 2},${H / 2}) scale(${s}) translate(${-cx},${-cy})`;

  // Le personnage le plus proche de chacun, pour savoir où il regarde.
  const faceTo = (id: string): 1 | -1 => {
    if (scene.regard?.[id]) return scene.regard[id];
    const others = ids.filter((o) => o !== id);
    if (!others.length) return 1;
    const nearest = others.reduce((a, b) => (Math.abs(px(b) - px(id)) < Math.abs(px(a) - px(id)) ? b : a));
    const target = id === actor || !actorOnStage ? nearest : actor;
    return px(target) >= px(id) ? 1 : -1;
  };

  const showHelper = getRemotionEnvironment().isStudio && !beat.voice;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={cam}>
          <Decor name={scene.decor} />
          {[...ids]
            .sort((a, b) => (a === actor ? 1 : b === actor ? -1 : 0))
            .map((cid, i) => {
              const c = h.personnages[cid];
              const before = beat.before[cid];
              const after = beat.after[cid];
              const isSpeaker = cid === actor;
              const mouth = isSpeaker && talking ? (beat.voice ? (beat.voice.bouche[local] ?? 0) : Math.abs(Math.sin(local / 2.6)) * 0.85) : null;
              const jump = isSpeaker && beat.line.saut ? Math.max(0, Math.sin((local / 14) * Math.PI)) * 120 * (local < 28 ? 1 : 0) : 0;
              const shake = isSpeaker && beat.line.tremble && talking ? Math.sin(local * 2.3) * 7 : 0;
              return (
                <Stickman
                  key={cid}
                  uid={`${cid}-${beat.scene}`}
                  look={c.look}
                  x={px(cid)}
                  y={GROUND}
                  dir={faceTo(cid)}
                  frame={frame}
                  visage={local < 2 ? before.visage : after.visage}
                  from={before.pose}
                  pose={after.pose}
                  blend={local / 7}
                  objet={local < 4 ? before.objet : after.objet}
                  talk={mouth}
                  jump={jump}
                  shake={shake}
                  seed={i + cid.length}
                  sit={scene.assis?.includes(cid)}
                  worn={scene.uses?.includes(cid)}
                />
              );
            })}
          {Object.entries(scene.pieces ?? {}).map(([cid, size]) => (
            <Coins key={cid} x={px(cid) + 210} y={GROUND} size={size} frame={frame - sceneStart} />
          ))}
          {(scene.fumee ?? []).map((cid) => (
            <Steam key={cid} x={px(cid)} y={GROUND - (scene.assis?.includes(cid) ? 790 : 860) * lookScale(h.personnages[cid].look)} frame={frame} seed={cid.length} />
          ))}
          <Foreground name={scene.decor} />
        </g>
        {scene.ambiance && <Ambiance kind={scene.ambiance} frame={frame} />}
      </svg>

      {tl.beats.map((b) =>
        b.voice ? (
          <Sequence key={b.n} from={b.start} durationInFrames={b.talk + 2} layout="none">
            <Audio src={staticFile(b.voice.fichier)} />
          </Sequence>
        ) : null,
      )}

      {showHelper && (
        <div style={{ position: "absolute", left: 30, top: 60, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#fff", background: "rgba(200,16,46,0.9)", padding: "8px 18px", borderRadius: 12 }}>
          🎙 Réplique {String(beat.n).padStart(2, "0")} · {h.personnages[beat.line.qui]?.nom ?? "Narrateur"} — pas encore enregistrée
        </div>
      )}
    </AbsoluteFill>
  );
};
