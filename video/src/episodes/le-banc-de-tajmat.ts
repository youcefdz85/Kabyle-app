import type { Histoire } from "./types.ts";

export const leBancDeTajmat: Histoire = {
  id: "le-banc-de-tajmat",
  titre: "Le banc de tajmaɛt",
  resume: "Réunion à tajmaɛt pour décider où mettre le nouveau banc. Trois heures plus tard…",
  accroche: "Une réunion de village en Kabylie…",
  personnages: {
    rabah: { nom: "Dda Rabah", look: "rabah" },
    jeddi: { nom: "Jeddi", look: "jeddi" },
    amayas: { nom: "Amayas", look: "amayas" },
  },
  scenes: [
    {
      decor: "tajmat",
      places: { jeddi: 0.25, rabah: 0.72 },
      repliques: [
        { qui: "rabah", visage: "content", pose: "bras-leves", fr: "Réunion de tajmaɛt ! Un seul sujet aujourd'hui : où mettre le nouveau banc ?" },
        { qui: "jeddi", visage: "neutre", pose: "montre", fr: "Sous l'olivier. Il y a de l'ombre." },
        { qui: "rabah", visage: "malin", pose: "montre", fr: "Non. Devant la fontaine. Comme ça, on voit qui passe." },
        { qui: "jeddi", visage: "colere", pose: "montre", tremble: true, fr: "Sous l'olivier ! Mon père s'asseyait sous l'olivier !" },
        { qui: "rabah", visage: "colere", pose: "mains-hanches", fr: "Ton père s'asseyait partout ! Il était toujours fatigué !" },
      ],
    },
    {
      decor: "nuit",
      places: { jeddi: 0.2, amayas: 0.5, rabah: 0.8 },
      debut: { jeddi: { visage: "fatigue" }, rabah: { visage: "fatigue" } },
      repliques: [
        { qui: "amayas", visage: "neutre", pose: "haussement", fr: "Jeddi, ça fait trois heures. Alors, vous avez décidé ?" },
        { qui: "jeddi", visage: "content", pose: "montre", fr: "Oui. On se réunit encore la semaine prochaine." },
        { qui: "amayas", visage: "surpris", pose: "haussement", fr: "Et le banc ?" },
        { qui: "rabah", visage: "content", pose: "haussement", fr: "Le banc ? On l'a vendu. Pour acheter des chaises pour la réunion.", zoom: true, pause: 0.9, reactions: { amayas: { pose: "facepalm" } } },
      ],
    },
  ],
};
