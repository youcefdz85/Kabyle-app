import type { Etat, Histoire, Objet, Pose, Replique, Visage, Voix, VoixLigne } from "./episodes/types";

export const FPS = 30;
/** Petit temps avant la première réplique. */
export const LEAD = 8;

export type CharState = { visage: Visage; pose: Pose; objet?: Objet };

export type Beat = {
  /** Numéro de la réplique dans l'histoire (1, 2, 3…), comme les fichiers de voix. */
  n: number;
  scene: number;
  line: Replique;
  start: number;
  /** Images pendant lesquelles il parle. */
  talk: number;
  /** Images jusqu'à la réplique suivante. */
  frames: number;
  voice: VoixLigne;
  before: Record<string, CharState>;
  after: Record<string, CharState>;
};

export type Timeline = { beats: Beat[]; total: number };

/** Sans enregistrement, on devine la durée à partir du texte. */
export const guess = (line: Replique) => line.fr.split(/\s+/).length * 0.34 + 0.6;

const apply = (s: CharState, e?: Etat): CharState =>
  e
    ? {
        visage: e.visage ?? s.visage,
        pose: e.pose ?? s.pose,
        objet: e.tient === "rien" ? undefined : (e.tient ?? s.objet),
      }
    : s;

export function buildTimeline(h: Histoire, voix: Voix | null): Timeline {
  const beats: Beat[] = [];
  let t = LEAD;
  let n = 0;
  // Chaque personnage garde son état d'une scène à l'autre (utile pour les appels en champ-contrechamp).
  const last: Record<string, CharState> = {};
  h.scenes.forEach((scene, s) => {
    let state: Record<string, CharState> = {};
    for (const id of Object.keys(scene.places)) state[id] = apply(last[id] ?? { visage: "neutre", pose: "repos" }, scene.debut?.[id]);
    scene.repliques.forEach((line) => {
      n += 1;
      const voice = voix?.lignes?.[n - 1] ?? null;
      const talk = Math.ceil((voice ? voice.duree : guess(line)) * FPS);
      const frames = talk + Math.round((line.pause ?? 0.3) * FPS);
      const after = { ...state };
      const actor = line.parle ?? line.qui;
      if (after[actor]) after[actor] = apply(state[actor], line);
      for (const [id, e] of Object.entries(line.reactions ?? {})) if (after[id]) after[id] = apply(after[id], e);
      beats.push({ n, scene: s, line, start: t, talk, frames, voice, before: state, after });
      state = after;
      Object.assign(last, after);
      t += frames;
    });
  });
  return { beats, total: t + 6 };
}

export const beatAt = (tl: Timeline, frame: number) => {
  let hit = tl.beats[0];
  for (const b of tl.beats) if (b.start <= frame) hit = b;
  return hit;
};
