import type { Histoire } from "./types.ts";

export const lHuileDOlive: Histoire = {
  id: "l-huile-d-olive",
  titre: "L'huile d'olive",
  resume: "Chez les Kabyles, l'huile d'olive soigne tout. Vraiment tout.",
  accroche: "Les mamans kabyles et l'huile d'olive…",
  personnages: {
    amayas: { nom: "Amayas", look: "amayas" },
    yemma: { nom: "Yemma", look: "yemma" },
  },
  scenes: [
    {
      decor: "maison",
      places: { amayas: 0.3, yemma: 0.72 },
      debut: { yemma: { pose: "tient", tient: "huile" } },
      repliques: [
        { qui: "amayas", visage: "triste", pose: "facepalm", fr: "Yemma, j'ai mal à la tête." },
        { qui: "yemma", visage: "content", fr: "Mets un peu d'huile d'olive." },
        { qui: "amayas", visage: "triste", pose: "repos", fr: "Yemma, j'ai mal au ventre." },
        { qui: "yemma", visage: "content", fr: "Une cuillère d'huile d'olive." },
        { qui: "amayas", visage: "choque", pose: "tient", tient: "telephone", saut: true, fr: "Yemma ! Mon téléphone est tombé, l'écran est cassé !" },
        { qui: "yemma", visage: "malin", pose: "tient", fr: "…Huile d'olive.", pause: 0.6 },
        { qui: "amayas", visage: "colere", pose: "haussement", tient: "rien", fr: "Yemma ! C'est un téléphone !" },
        { qui: "yemma", visage: "colere", pose: "montre", fr: "Et alors ? Ton grand-père a vécu jusqu'à 98 ans avec l'huile d'olive. Et sans téléphone !", zoom: true, pause: 0.8 },
      ],
    },
  ],
};
