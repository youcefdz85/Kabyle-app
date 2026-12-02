// The format of an episode script. Write one file per episode in this folder
// and add it to `index.ts`.

/** The 3D characters that exist. Add new looks in `src/three/Character.tsx`. */
export type Look = "setti" | "jeddi" | "mokrane" | "yemma";

/** Settings that exist. Add new ones in `src/three/World.tsx`. */
export type Setting = "village" | "house";

export type Action = "wave" | "laugh" | "shrug" | "point" | "nod" | "jump" | "eat";

export type Character = {
  /** Name shown on screen. */
  name: string;
  look: Look;
  /** Where the character stands: [x, z] on the floor (x: left/right, z: front/back). */
  spot: [number, number];
  voice: {
    /** espeak-ng voice, used when no API key is set: mb-fr1 (man), mb-fr4 (woman), fr. */
    espeak: string;
    /** espeak-ng speed in words per minute and pitch (0-99). */
    speed?: number;
    pitch?: number;
    /** ElevenLabs voice id, used when ELEVENLABS_API_KEY is set. */
    elevenlabs?: string;
    /** OpenAI voice name (e.g. "ash", "coral", "sage"), used when OPENAI_API_KEY is set. */
    openai?: string;
    /** OpenAI only: how to speak, e.g. "a warm Kabyle grandmother, amused". */
    style?: string;
  };
};

export type Line = {
  /** Key of the character in `characters`. */
  who: string;
  /** Kabyle words said first. Shown in a badge on screen. */
  kab?: string;
  /**
   * A native-speaker recording for `kab`: the name of a file in the app's
   * `audio/` folder without the extension (e.g. "greetings-azul").
   */
  clip?: string;
  /** The French line, spoken by text-to-speech and shown as captions. */
  fr?: string;
  /** French meaning of `kab`, shown under the badge. */
  kabMeaning?: string;
  action?: Action;
  /** Extra silence after the line, in seconds (default 0.35). */
  pause?: number;
};

export type Scene = {
  setting: Setting;
  /** Who is in the scene (keys of `characters`). Default: everyone. */
  cast?: string[];
  lines: Line[];
};

export type Episode = {
  /** Used for file names and composition ids: lowercase letters, digits and "-". */
  id: string;
  title: string;
  /** Kabyle title shown under the French one. */
  kabTitle?: string;
  characters: Record<string, Character>;
  scenes: Scene[];
  /** Optional background music: a file in `public/music/`. */
  music?: string;
  musicVolume?: number;
};

/** Written by `npm run voice` to public/voices/<episode id>/manifest.json. */
export type VoiceLine = {
  file: string;
  /** Seconds. */
  duration: number;
  /** When the Kabyle clip ends and the French starts, in seconds (0 if no clip). */
  frStart: number;
  /** Loudness per video frame (0-1), used to move the mouth. */
  mouth: number[];
};

export type VoiceManifest = {
  fps: number;
  engine: string;
  /** [scene][line] */
  lines: VoiceLine[][];
};
