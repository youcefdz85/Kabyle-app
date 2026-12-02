import type { Histoire } from "./types.ts";

// Un appel en champ-contrechamp : Yemma sur la banquette du salon, Mokrane à son bureau à Paris.
export const lAppelDeYemma: Histoire = {
  id: "l-appel-de-yemma",
  titre: "L'appel de Yemma",
  resume: "Yemma appelle Mokrane en pleurant. Il panique. Ce n'est pas du tout ce qu'il croit… jusqu'au sandwich.",
  accroche: "Quand ta mère kabyle t'appelle en pleurant…",
  personnages: {
    yemma: { nom: "Yemma", look: "yemma" },
    mokrane: { nom: "Mokrane", look: "mokrane" },
  },
  scenes: [
    {
      decor: "salon", places: { yemma: 0.42 }, assis: ["yemma"], cadre: "serre", regard: { yemma: 1 },
      debut: { yemma: { visage: "pleure", pose: "telephone", tient: "telephone" } },
      repliques: [{ qui: "yemma", visage: "pleure", fr: "Allô… Mokrane… mon fils…" }],
    },
    {
      decor: "bureau", places: { mokrane: 0.5 }, assis: ["mokrane"], cadre: "serre", regard: { mokrane: -1 },
      debut: { mokrane: { visage: "neutre", pose: "telephone", tient: "telephone" } },
      repliques: [{ qui: "mokrane", visage: "choque", tremble: true, fr: "Yemma ?! Qu'est-ce qui se passe ? Pourquoi tu pleures ?" }],
    },
    {
      decor: "salon", places: { yemma: 0.42 }, assis: ["yemma"], cadre: "serre", regard: { yemma: 1 },
      repliques: [{ qui: "yemma", visage: "pleure", fr: "C'est grave, mon fils… très grave…" }],
    },
    {
      decor: "bureau", places: { mokrane: 0.5 }, assis: ["mokrane"], cadre: "serre", regard: { mokrane: -1 },
      repliques: [{ qui: "mokrane", visage: "choque", fr: "Quelqu'un est malade ? Vava ? Jeddi ? Setti ?" }],
    },
    {
      decor: "salon", places: { yemma: 0.42 }, assis: ["yemma"], cadre: "serre", regard: { yemma: 1 },
      repliques: [{ qui: "yemma", visage: "pleure", fr: "Non… tout le monde va bien…" }],
    },
    {
      decor: "bureau", places: { mokrane: 0.5 }, assis: ["mokrane"], cadre: "serre", regard: { mokrane: -1 },
      repliques: [{ qui: "mokrane", visage: "colere", tremble: true, fr: "Alors quoi ?! Parle, Yemma !" }],
    },
    {
      decor: "salon", places: { yemma: 0.42 }, assis: ["yemma"], cadre: "serre", regard: { yemma: 1 },
      repliques: [{ qui: "yemma", visage: "pleure", zoom: true, fr: "Ça fait trois jours que tu ne m'as pas appelée." }],
    },
    {
      decor: "bureau", places: { mokrane: 0.5 }, assis: ["mokrane"], cadre: "serre", regard: { mokrane: -1 },
      repliques: [{ qui: "mokrane", visage: "fatigue", fr: "Yemma… on s'est parlé hier. En vidéo." }],
    },
    {
      decor: "salon", places: { yemma: 0.42 }, assis: ["yemma"], cadre: "serre", regard: { yemma: 1 },
      repliques: [{ qui: "yemma", visage: "content", fr: "Ah oui. Bon… Et tu as mangé quoi, à midi ?" }],
    },
    {
      decor: "bureau", places: { mokrane: 0.5 }, assis: ["mokrane"], cadre: "serre", regard: { mokrane: -1 },
      repliques: [{ qui: "mokrane", visage: "gene", zoom: true, pause: 0.5, fr: "…Un sandwich." }],
    },
    {
      decor: "salon", places: { yemma: 0.42 }, assis: ["yemma"], cadre: "serre", regard: { yemma: 1 },
      repliques: [{ qui: "yemma", visage: "pleure", tremble: true, zoom: true, pause: 1, fr: "UN SANDWICH ?!" }],
    },
  ],
};
