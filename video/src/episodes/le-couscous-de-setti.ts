import type { Histoire } from "./types.ts";

export const leCouscousDeSetti: Histoire = {
  id: "le-couscous-de-setti",
  titre: "Le couscous de Setti",
  resume: "Mokrane arrive de Paris et dit qu'il n'a pas faim. Personne ne dit non à Setti.",
  accroche: "Quand tu dis à ta grand-mère kabyle que tu n'as pas faim…",
  personnages: {
    setti: { nom: "Setti", look: "setti" },
    mokrane: { nom: "Mokrane", look: "mokrane" },
    jeddi: { nom: "Jeddi", look: "jeddi" },
  },
  scenes: [
    {
      decor: "maison",
      places: { setti: 0.22, mokrane: 0.55, jeddi: 0.84 },
      debut: { setti: { pose: "tient", tient: "assiette" } },
      repliques: [
        { qui: "setti", visage: "content", fr: "Mon fils ! Assieds-toi, tu as faim ?" },
        { qui: "mokrane", visage: "content", pose: "haussement", fr: "Non merci, Setti. J'ai mangé un sandwich dans l'avion." },
        { qui: "setti", visage: "choque", fr: "Un sandwich ?! Ce n'est pas de la nourriture, ça ! Tiens, mange.", tremble: true },
        { qui: "mokrane", visage: "content", pose: "mange", tient: "assiette", fr: "C'est trop bon ! Mais là, je n'ai vraiment plus faim.", reactions: { setti: { pose: "mains-hanches", tient: "rien" } } },
        { qui: "setti", visage: "colere", pose: "montre", fr: "Plus faim ? Tu es malade, mon fils. Encore une assiette." },
        { qui: "mokrane", visage: "choque", pose: "bras-leves", tient: "rien", saut: true, fr: "Setti, je te jure, je vais exploser !" },
        { qui: "jeddi", visage: "rire", pose: "montre", fr: "Laisse tomber. Personne ne dit non à Setti. Moi, j'ai essayé une fois. En 1974." },
        { qui: "setti", visage: "malin", pose: "tient", tient: "assiette", fr: "Voilà. Et après, il y a le dessert.", reactions: { jeddi: { visage: "malin" } } },
        { qui: "mokrane", visage: "triste", pose: "facepalm", fr: "Quelqu'un peut appeler l'ambassade ?", zoom: true, pause: 0.8 },
      ],
    },
  ],
};
