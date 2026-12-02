import type { Episode } from "./types.ts";

// Episode 1: Mokrane comes from Paris to visit his grandparents in Kabylie,
// and learns that nobody says no to Setti's couscous.
export const couscousDeSetti: Episode = {
  id: "couscous-de-setti",
  title: "Le couscous de Setti",
  kabTitle: "Seksu n Setti",
  characters: {
    mokrane: {
      name: "Mokrane",
      look: "mokrane",
      spot: [1.6, 0.4],
      voice: { espeak: "mb-fr1", speed: 165, pitch: 55, elevenlabs: "", openai: "ash", style: "a young Parisian, relaxed and a bit dramatic" },
    },
    setti: {
      name: "Setti",
      look: "setti",
      spot: [-1.5, 0.2],
      voice: { espeak: "mb-fr4", speed: 150, pitch: 45, elevenlabs: "", openai: "coral", style: "a warm, bossy Kabyle grandmother" },
    },
    jeddi: {
      name: "Jeddi",
      look: "jeddi",
      spot: [-0.1, -0.9],
      voice: { espeak: "mb-fr1", speed: 135, pitch: 25, elevenlabs: "", openai: "sage", style: "a slow, wise and teasing Kabyle grandfather" },
    },
  },
  scenes: [
    {
      setting: "village",
      cast: ["mokrane", "jeddi"],
      lines: [
        { who: "mokrane", action: "wave", fr: "Salut tout le monde ! Moi, c'est Mokrane, de Paris. Cet été, je rends visite à mes grands-parents, en Kabylie." },
        { who: "jeddi", kab: "Azul", clip: "greetings-azul", kabMeaning: "Bonjour", action: "laugh", fr: "Mokrane, mon petit-fils ! Tu as bien grandi... surtout en largeur." },
        { who: "mokrane", action: "shrug", fr: "Euh... Jeddi, c'est un compliment, ça ?" },
        { who: "jeddi", action: "point", fr: "Ici, c'est le plus beau des compliments. Viens, ta grand-mère t'attend. Avec le couscous." },
      ],
    },
    {
      setting: "house",
      lines: [
        { who: "setti", kab: "Ansuf yis-k", clip: "greetings-ansuf", kabMeaning: "Bienvenue", action: "wave", fr: "Mon fils ! Assieds-toi. Tu as faim ?" },
        { who: "mokrane", fr: "Non merci, Setti. J'ai mangé un sandwich dans l'avion." },
        { who: "setti", kab: "Seksu", clip: "table-seksu", kabMeaning: "Couscous", action: "point", fr: "Un sandwich ? Ce n'est pas de la nourriture, ça. Tiens, mange." },
        { who: "mokrane", kab: "Yelha nezzeh !", clip: "table-yelha-nezzeh", kabMeaning: "C'est très bon !", action: "eat", fr: "Mmh ! Mais là, Setti, je n'ai vraiment plus faim." },
        { who: "setti", action: "shrug", fr: "Plus faim ? Tu es malade, mon fils. Encore une assiette." },
        { who: "mokrane", kab: "Ala !", clip: "getting-by-ala", kabMeaning: "Non !", action: "jump", fr: "Setti, je te jure, je vais exploser !" },
        { who: "jeddi", action: "laugh", fr: "Laisse tomber. Personne ne dit non à Setti. Moi, j'ai essayé une fois. En mille neuf cent soixante-quatorze." },
        { who: "setti", kab: "Ṣaḥḥa", clip: "table-sahha", kabMeaning: "Bon appétit", action: "nod", fr: "Voilà ! Et après, il y a le dessert." },
        { who: "mokrane", action: "shrug", pause: 0.8, fr: "Le dessert ? Quelqu'un peut appeler l'ambassade ?" },
      ],
    },
  ],
};
