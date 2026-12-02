import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, type CalculateMetadataFunction } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { episodes } from "./episodes";
import type { Episode as EpisodeT, VoiceManifest } from "./episodes/types";
import { Border, Captions, KabBadge, Outro, TitleCard } from "./overlays/Overlays";
import { loadFonts } from "./overlays/fonts";
import { Character } from "./three/Character";
import { CameraRig, World } from "./three/World";
import { INTRO, OUTRO, beatAt, buildTimeline, type Beat } from "./timeline";

export type EpisodeProps = {
  episodeId: string;
  vertical: boolean;
  manifest: VoiceManifest | null;
};

export const getEpisode = (id: string): EpisodeT => {
  const ep = episodes.find((e) => e.id === id);
  if (!ep) throw new Error(`No episode "${id}"`);
  return ep;
};

/** Reads the voice manifest (if `npm run voice` was run) to get the length. */
export const calculateEpisodeMetadata: CalculateMetadataFunction<EpisodeProps> = async ({ props }) => {
  let manifest: VoiceManifest | null = null;
  try {
    const res = await fetch(staticFile(`voices/${props.episodeId}/manifest.json`));
    if (res.ok) manifest = await res.json();
  } catch {
    // No voices yet: the video plays silently with estimated timings.
  }
  const tl = buildTimeline(getEpisode(props.episodeId), manifest);
  return { durationInFrames: tl.total, props: { ...props, manifest } };
};

type V3 = THREE.Vector3Tuple;

/** Picks the camera for the current moment: wide shots and close-ups on the speaker. */
type Shot = { position: V3; target: V3; fov: number };

function shot(ep: EpisodeT, beat: Beat | null, frame: number, vertical: boolean): Shot {
  const sceneIdx = beat?.scene ?? 0;
  const cast = ep.scenes[sceneIdx].cast ?? Object.keys(ep.characters);
  const center = cast.reduce((acc, id) => [acc[0] + ep.characters[id].spot[0] / cast.length, acc[1] + ep.characters[id].spot[1] / cast.length], [0, 0]);
  const fov = vertical ? 52 : 38;
  const sinceStart = beat ? frame - beat.start : frame;

  const wide = (push: number): Shot => {
    const dist = (vertical ? 9.5 : 7.2) - push;
    return { position: [center[0], 2.3, center[1] + dist], target: [center[0], 1.0, center[1]], fov };
  };

  // Intro: slow push in on the village.
  if (!beat || frame < INTRO) return wide(-3 + (frame / INTRO) * 2.5);
  const i = beat.index;
  if (i === 0 || i % 4 === 3 || beat.line.action === "jump") return wide(Math.min(1.2, sinceStart / 120));

  const who = ep.characters[beat.line.who];
  const [x, z] = who.spot;
  const side = x > center[0] ? 1 : -1;
  const dist = (vertical ? 3.1 : 2.6) - Math.min(0.35, sinceStart / 200);
  // Alternate a 3/4 view from the speaker's side and a frontal view.
  const angle = i % 2 ? side * 0.45 : side * 0.15;
  return {
    position: [x + Math.sin(angle) * dist, 1.55, z + Math.cos(angle) * dist],
    target: [x - side * 0.15, 1.15, z],
    fov,
  };
}

export const Episode: React.FC<EpisodeProps> = ({ episodeId, vertical, manifest }) => {
  loadFonts();
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const ep = getEpisode(episodeId);
  const tl = useMemo(() => buildTimeline(ep, manifest), [ep, manifest]);
  const beat = beatAt(tl, frame);
  const sceneIdx = beat?.scene ?? 0;
  const scene = ep.scenes[sceneIdx];
  const cast = scene.cast ?? Object.keys(ep.characters);
  const cam = shot(ep, beat, frame, vertical);
  const outroStart = durationInFrames - OUTRO;

  // Fade through black when the scene changes.
  const nextScene = tl.sceneStarts.find((s) => s > frame);
  const fadeOut = nextScene ? interpolate(frame, [nextScene - 14, nextScene - 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const fadeIn = interpolate(frame, [tl.sceneStarts[sceneIdx] - 6, tl.sceneStarts[sceneIdx] + 6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const black = sceneIdx > 0 ? Math.max(fadeOut, fadeIn) : fadeOut;

  const speaking = beat && frame - beat.start < beat.talk ? beat : null;
  const speaker = speaking ? ep.characters[speaking.line.who] : null;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: cam.fov, near: 0.1, far: 300, position: cam.position }} gl={{ antialias: true }}>
        <CameraRig {...cam} />
        <World setting={scene.setting}>
          {cast.map((id, n) => {
            const c = ep.characters[id];
            const isSpeaker = speaking?.line.who === id;
            const local = beat ? frame - beat.start : 0;
            // Look at the speaker; the speaker looks between the camera and the others.
            let facing = 0;
            if (speaker && !isSpeaker) facing = Math.atan2(speaker.spot[0] - c.spot[0], speaker.spot[1] - c.spot[1] + 3) * 0.8;
            if (isSpeaker) facing = -Math.sign(c.spot[0]) * 0.25;
            const mouth = isSpeaker && speaking.voice ? (speaking.voice.mouth[local] ?? 0) : isSpeaker ? Math.abs(Math.sin(local / 2.5)) * 0.8 : 0;
            const acting = beat && beat.line.who === id ? beat : null;
            return (
              <Character
                key={id}
                look={c.look}
                position={[c.spot[0], 0, c.spot[1]]}
                facing={facing}
                frame={frame}
                mouth={mouth}
                action={acting?.line.action}
                actionFrame={acting ? local : 0}
                actionLeft={acting ? acting.frames - local : 0}
                seed={n}
              />
            );
          })}
        </World>
      </ThreeCanvas>

      {tl.beats.map((b, k) =>
        b.voice ? (
          <Sequence key={k} from={b.start} durationInFrames={b.talk + 2} layout="none">
            <Audio src={staticFile(b.voice.file)} />
          </Sequence>
        ) : null,
      )}
      {ep.music && (
        <Audio
          src={staticFile(`music/${ep.music}`)}
          loop
          volume={(f) => (beatAt(tl, f) && f - (beatAt(tl, f)?.start ?? 0) < (beatAt(tl, f)?.talk ?? 0) ? 0.06 : 0.16) * (ep.musicVolume ?? 1)}
        />
      )}

      <Border vertical={vertical} />
      {beat && frame < outroStart && (
        <>
          <KabBadge beat={beat} frame={frame} vertical={vertical} />
          <Captions beat={beat} frame={frame} name={ep.characters[beat.line.who].name} vertical={vertical} />
        </>
      )}
      {frame < INTRO + 4 && <TitleCard frame={frame} title={ep.title} kabTitle={ep.kabTitle} vertical={vertical} out={INTRO + 4} />}
      {frame >= outroStart && <Outro frame={frame - outroStart} vertical={vertical} />}
      <AbsoluteFill style={{ background: "#000", opacity: black, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
