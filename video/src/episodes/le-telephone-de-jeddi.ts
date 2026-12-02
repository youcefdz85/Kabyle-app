import type { Histoire } from "./types.ts";

export const leTelephoneDeJeddi: Histoire = {
  id: "le-telephone-de-jeddi",
  titre: "Le téléphone de Jeddi",
  resume: "Jeddi appelle son petit-fils en France. Il crie. Dda Rabah veut l'aider… et crie encore plus fort.",
  personnages: {
    jeddi: { nom: "Jeddi", look: "jeddi" },
    rabah: { nom: "Dda Rabah", look: "rabah" },
  },
  scenes: [
    {
      decor: "tajmat",
      places: { jeddi: 0.3, rabah: 0.73 },
      debut: { jeddi: { pose: "telephone", tient: "telephone" } },
      repliques: [
        { qui: "jeddi", visage: "colere", fr: "Allô ! Mokrane ! Tu m'entends ?!", tremble: true, reactions: { rabah: { visage: "surpris" } } },
        { qui: "rabah", visage: "gene", pose: "haussement", fr: "Jeddi, pourquoi tu cries comme ça ?" },
        { qui: "jeddi", visage: "neutre", pose: "montre", fr: "Il est en France ! C'est loin, la France !" },
        { qui: "rabah", visage: "malin", pose: "tient", tient: "telephone", fr: "Donne. Moi, je sais faire. Il faut mettre le haut-parleur.", reactions: { jeddi: { pose: "repos", tient: "rien" } } },
        { qui: "rabah", visage: "colere", pose: "tient", fr: "ALLÔ MOKRANE ! C'EST DDA RABAH !", tremble: true, saut: true, reactions: { jeddi: { visage: "choque", pose: "bras-leves" } } },
        { qui: "jeddi", visage: "fatigue", pose: "bras-croises", fr: "Et toi, pourquoi tu cries ?" },
        { qui: "rabah", visage: "content", pose: "montre", fr: "Ben… le haut-parleur, c'est pour parler plus haut !", zoom: true, pause: 0.8, reactions: { jeddi: { pose: "facepalm" } } },
      ],
    },
  ],
};
