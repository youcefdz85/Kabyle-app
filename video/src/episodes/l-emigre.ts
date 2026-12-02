import type { Histoire } from "./types.ts";

export const lEmigre: Histoire = {
  id: "l-emigre",
  titre: "L'émigré",
  resume: "Mokrane rentre au village pour l'été. Tout le monde attend ses cadeaux. La valise a un autre plan.",
  accroche: "Quand l'émigré rentre au village pour l'été…",
  personnages: {
    mokrane: { nom: "Mokrane", look: "mokrane" },
    rabah: { nom: "Dda Rabah", look: "rabah" },
    tinhinan: { nom: "Tinhinan", look: "tinhinan" },
  },
  scenes: [
    {
      decor: "village",
      places: { rabah: 0.17, tinhinan: 0.45, mokrane: 0.8 },
      debut: { mokrane: { pose: "tient", tient: "valise" } },
      repliques: [
        { qui: "mokrane", visage: "content", saut: true, fr: "Bonjour le village ! L'émigré est de retour !" },
        { qui: "rabah", visage: "content", pose: "montre", fr: "Mokrane ! Tu m'as ramené le parfum que je t'ai demandé ?" },
        { qui: "tinhinan", visage: "content", pose: "mains-hanches", fr: "Et mes baskets ? Pointure trente-huit !" },
        { qui: "mokrane", visage: "gene", pose: "tient", fr: "Euh… oui, oui. Tout est dans la valise." },
        { qui: "rabah", visage: "malin", fr: "Et le chargeur pour ta tante ? Et le fromage pour ton oncle ?" },
        { qui: "tinhinan", visage: "surpris", pose: "montre", fr: "Attends… elle est toute légère, ta valise. Elle est vide !", reactions: { rabah: { visage: "surpris" } } },
        { qui: "mokrane", visage: "malin", pose: "tient", fr: "Évidemment ! Elle est là pour ramener l'huile d'olive, les figues sèches et le couscous de ma mère !", zoom: true },
        { qui: "rabah", visage: "colere", pose: "bras-croises", fr: "…Et le parfum ?", reactions: { tinhinan: { visage: "colere", pose: "bras-croises" } }, pause: 0.8 },
      ],
    },
  ],
};
