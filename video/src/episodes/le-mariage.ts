import type { Histoire } from "./types.ts";

export const leMariage: Histoire = {
  id: "le-mariage",
  titre: "Le mariage",
  resume: "Yemma trouve que Mokrane est en retard pour se marier. Elle a déjà un plan. Et des invitées.",
  accroche: "Quand tu as 30 ans et que tu n'es toujours pas marié…",
  personnages: {
    yemma: { nom: "Yemma", look: "yemma" },
    mokrane: { nom: "Mokrane", look: "mokrane" },
  },
  scenes: [
    {
      decor: "maison",
      places: { yemma: 0.3, mokrane: 0.72 },
      debut: { mokrane: { pose: "tient", tient: "telephone" } },
      repliques: [
        { qui: "yemma", visage: "malin", pose: "mains-hanches", fr: "Mon fils, tu as trente ans. Quand est-ce que tu te maries ?" },
        { qui: "mokrane", visage: "gene", pose: "repos", tient: "rien", fr: "Yemma, je suis encore jeune !" },
        { qui: "yemma", visage: "colere", pose: "montre", fr: "À ton âge, ton père avait déjà cinq enfants, une maison et deux oliviers !" },
        { qui: "mokrane", visage: "content", pose: "haussement", fr: "Et moi, j'ai une console et une trottinette électrique." },
        { qui: "yemma", visage: "malin", pose: "repos", fr: "Ne t'inquiète pas. J'ai trouvé quelqu'un : la fille des voisins." },
        { qui: "mokrane", visage: "surpris", pose: "haussement", fr: "Laquelle ? Ils ont sept filles !" },
        { qui: "yemma", visage: "content", pose: "salut", fr: "Tu choisiras. Je les ai toutes invitées pour le café. Demain." },
        { qui: "mokrane", visage: "choque", pose: "bras-leves", saut: true, fr: "Toutes les sept ?!" },
        { qui: "yemma", visage: "malin", pose: "bras-croises", fr: "Et leurs mères.", zoom: true, pause: 0.9, reactions: { mokrane: { pose: "facepalm" } } },
      ],
    },
  ],
};
