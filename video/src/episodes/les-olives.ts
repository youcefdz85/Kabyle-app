import type { Histoire } from "./types.ts";

export const lesOlives: Histoire = {
  id: "les-olives",
  titre: "La cueillette des olives",
  resume: "Mokrane vient « aider » pour les olives. Jeddi a 85 ans et trois sacs pleins.",
  accroche: "Le cousin de Paris à la cueillette des olives…",
  personnages: {
    jeddi: { nom: "Jeddi", look: "jeddi" },
    mokrane: { nom: "Mokrane", look: "mokrane" },
  },
  scenes: [
    {
      decor: "nuit",
      places: { jeddi: 0.3, mokrane: 0.72 },
      repliques: [
        { qui: "jeddi", visage: "content", pose: "montre", fr: "Demain, on ramasse les olives. Réveil à cinq heures." },
        { qui: "mokrane", visage: "choque", pose: "bras-leves", fr: "Cinq heures ?! Du matin ? Ça existe, ça ?", saut: true },
      ],
    },
    {
      decor: "village",
      places: { jeddi: 0.3, mokrane: 0.72 },
      debut: { mokrane: { visage: "fatigue", pose: "tient", tient: "telephone" }, jeddi: { visage: "neutre" } },
      repliques: [
        { qui: "mokrane", visage: "fatigue", fr: "Je suis épuisé… Attends, je poste une photo : « Retour aux racines »." },
        { qui: "jeddi", visage: "malin", pose: "bras-croises", fr: "Ça fait dix minutes que tu as commencé." },
        { qui: "mokrane", visage: "gene", pose: "repos", tient: "rien", fr: "Jeddi… tu as quel âge, déjà ?" },
        { qui: "jeddi", visage: "content", pose: "mains-hanches", fr: "Quatre-vingt-cinq ans. Et j'ai déjà rempli trois sacs." },
        { qui: "mokrane", visage: "content", pose: "tient", tient: "telephone", fr: "…Tu peux me prendre en photo avec un de tes sacs ?", zoom: true, pause: 0.8, reactions: { jeddi: { pose: "facepalm" } } },
      ],
    },
  ],
};
