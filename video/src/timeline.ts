import type { Episode, Line, VoiceLine, VoiceManifest } from "./episodes/types";

export const FPS = 30;
export const INTRO = Math.round(2.8 * FPS);
export const OUTRO = Math.round(3.5 * FPS);
/** Fade to black between scenes. */
export const SCENE_GAP = Math.round(0.6 * FPS);

export type Beat = {
  scene: number;
  index: number;
  line: Line;
  start: number;
  /** Frames the voice lasts. */
  talk: number;
  /** Frames until the next beat (talk + pause). */
  frames: number;
  voice: VoiceLine | null;
};

export type Timeline = { beats: Beat[]; sceneStarts: number[]; total: number };

/** When there is no voice yet, guess how long a line takes to say. */
const guess = (line: Line) => (line.fr ? line.fr.split(/\s+/).length * 0.36 + 0.4 : 0) + (line.clip ? 1.2 : 0);

export function buildTimeline(ep: Episode, manifest: VoiceManifest | null): Timeline {
  const beats: Beat[] = [];
  const sceneStarts: number[] = [];
  let t = INTRO;
  ep.scenes.forEach((scene, s) => {
    if (s > 0) t += SCENE_GAP;
    sceneStarts.push(t);
    scene.lines.forEach((line, i) => {
      const voice = manifest?.lines?.[s]?.[i] ?? null;
      const talk = Math.ceil((voice ? voice.duration : guess(line)) * FPS);
      const frames = talk + Math.round((line.pause ?? 0.35) * FPS);
      beats.push({ scene: s, index: i, line, start: t, talk, frames, voice });
      t += frames;
    });
  });
  return { beats, sceneStarts, total: t + OUTRO };
}

export function beatAt(tl: Timeline, frame: number): Beat | null {
  let hit: Beat | null = null;
  for (const b of tl.beats) if (b.start <= frame) hit = b;
  return hit;
}
