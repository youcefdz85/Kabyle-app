import type { Histoire } from "./types.ts";

export const lesInvites: Histoire = {
  id: "les-invites",
  titre: "Les invités",
  resume: "Les cousins « passent juste dire bonjour ». Yemma prépare un festin. Ils restent cinq minutes.",
  accroche: "Quand des invités « passent juste dire bonjour »…",
  personnages: {
    yemma: { nom: "Yemma", look: "yemma" },
    vava: { nom: "Vava", look: "vava" },
  },
  scenes: [
    {
      decor: "maison",
      places: { yemma: 0.3, vava: 0.72 },
      debut: { vava: { pose: "telephone", tient: "telephone" } },
      repliques: [
        { qui: "vava", visage: "content", fr: "Les cousins de Tizi arrivent. Ils passent juste dire bonjour." },
        { qui: "yemma", visage: "choque", pose: "bras-leves", saut: true, fr: "Quoi ?! Maintenant ?!" },
        { qui: "vava", visage: "neutre", pose: "haussement", tient: "rien", fr: "Ne t'inquiète pas. Cinq minutes, ils ont dit." },
        { qui: "yemma", visage: "colere", pose: "montre", tremble: true, fr: "Personne ne passe « juste dire bonjour » ! Sors le couscous, les gâteaux, le café… et cache tes chaussettes !", reactions: { vava: { visage: "gene" } } },
      ],
    },
    {
      decor: "nuit",
      places: { yemma: 0.3, vava: 0.72 },
      debut: { yemma: { visage: "fatigue", pose: "repos" }, vava: { visage: "gene" } },
      repliques: [
        { qui: "vava", visage: "gene", pose: "haussement", fr: "Ils sont restés cinq minutes." },
        { qui: "yemma", visage: "colere", pose: "mains-hanches", fr: "Cinq minutes ?! J'ai fait trois plats et deux sortes de gâteaux !" },
        { qui: "vava", visage: "gene", pose: "repos", fr: "Mais ils ont dit qu'ils revenaient demain. Avec toute la famille." },
        { qui: "yemma", visage: "choque", pose: "facepalm", fr: "…Toute la famille ?", zoom: true, pause: 0.9 },
      ],
    },
  ],
};
