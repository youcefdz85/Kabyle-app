import type { Histoire } from "./types.ts";

// Récit (voix off) : celui qui se plaint sous l'orage, et celui qui sème.
export const sousLOrage: Histoire = {
  id: "sous-l-orage",
  titre: "Sous l'orage",
  resume: "Deux frères, le même orage. L'un se plaint, l'autre sème. Dix ans plus tard…",
  accroche: "Pourquoi certains restent pauvres toute leur vie ?",
  personnages: {
    yuba: { nom: "Yuba", look: "yuba" },
    idir: { nom: "Idir", look: "idir" },
  },
  proverbe: {
    kab: "Win yebɣan ad yečč tament, ad yeṣber i tuqqsa n tzizwa.",
    fr: "Celui qui veut manger du miel doit supporter les piqûres des abeilles.",
  },
  publication:
    "Le même orage tombe sur tout le monde. La différence, c'est ce qu'on fait pendant qu'il tombe. 🌧️➡️☀️\n" +
    "Et toi, tu es Yuba ou Idir ? Dis-le en commentaire 👇\n" +
    "#kabyle #taqbaylit #thamurth #proverbekabyle #motivation #reussir #shorts #reels",
  scenes: [
    {
      decor: "route",
      ambiance: "orage",
      places: { yuba: 0.32, idir: 0.72 },
      assis: ["yuba"],
      uses: ["yuba", "idir"],
      fumee: ["yuba"],
      debut: { yuba: { visage: "colere", pose: "bras-croises" }, idir: { visage: "neutre", pose: "tient", tient: "sac" } },
      repliques: [
        { qui: "narrateur", kab: "Yella yiwen n tikkelt, sin n watmaten, Yuba d Idir. Yiwen useggas, ageffur ur d-yeɣli ara. Syin, yusa-d waḍu d lḥemla, ddmen kullec.", fr: "Il était une fois deux frères, Yuba et Idir. Une année, la pluie n'est pas venue, puis l'orage a tout emporté." },
        { qui: "narrateur", kab: "Yuba yeqqim ɣer yiri n webrid, yenna : « D ttexṭiya n igenni, n ddula, n zzher. Imeṛkantiyen sɛan kullec, nekni ulac. »", parle: "yuba", visage: "colere", tremble: true, fr: "Yuba s'est assis au bord de la route : « C'est la faute du ciel, de l'État, de la chance. Les riches ont tout, nous rien. »" },
        { qui: "narrateur", kab: "Idir yenna-yas : « Igenni ur iyi-isell ara. Maca tamurt, nettat, ad iyi-d-terr awal. » Syin, iṛuḥ s tcekkart-is n zzerriɛa.", parle: "idir", visage: "neutre", pose: "tient", fr: "Idir a dit : « Le ciel ne m'écoute pas. Mais la terre, elle, me répond. » Et il est parti avec son sac de graines." },
        { qui: "narrateur", kab: "Yuba yeḍsa fell-as, yenna-yas : « Ad tezzuḍ tura, deg ugeffur-agi ? Tehbeleḍ, a gma ! »", parle: "yuba", visage: "rire", pose: "montre", fr: "Planter sous l'orage ? Tu es fou, mon frère !", reactions: { idir: { visage: "content" } } },
      ],
    },
    {
      decor: "champ",
      places: { idir: 0.42 },
      uses: ["idir"],
      debut: { idir: { visage: "fatigue", pose: "tient", tient: "sac" } },
      repliques: [
        { qui: "narrateur", kab: "Yal taṣebḥit, Idir yettazu yiwet n tzemmurt. Yiwet kan. Imdanen ttaḍsan fell-as : « Tazemmurt tebɣa ɛecrin n yiseggasen akken ad d-tefk ! »", fr: "Chaque matin, Idir plantait un olivier. Un seul. Les gens riaient : « Il faut vingt ans pour qu'un olivier donne ! »" },
        { qui: "narrateur", kab: "Idir yettarra-yasen : « Ihi, ilaq ad nebdu ɛecrin n yiseggasen aya. Ma ur nebdi ara, akud yelhan d ass-a. »", parle: "idir", visage: "content", pose: "mains-hanches", fr: "Idir répondait : « Alors il fallait commencer il y a vingt ans. Le deuxième meilleur moment, c'est aujourd'hui. »" },
      ],
    },
    {
      decor: "terrasse",
      ambiance: "soleil",
      places: { idir: 0.42, yuba: 0.82 },
      uses: ["yuba"],
      pieces: { idir: 3 },
      debut: { idir: { visage: "content", pose: "tient", tient: "the" }, yuba: { visage: "triste", pose: "repos", tient: "rien" } },
      repliques: [
        { qui: "narrateur", kab: "Ɛeddan ɛecra n yiseggasen. Aḍu d ugeffur uɣalen-d aṭas n tikkal. Maca tizemrin n Idir fkant-d zzit, zzit tefka-d idrimen.", fr: "Dix ans ont passé. L'orage est revenu plusieurs fois. Mais les oliviers d'Idir, eux, ont donné de l'huile, et l'huile a donné de l'argent." },
        { qui: "narrateur", kab: "Yuba, s leḥzen, yenna-yas : « Kečč, tesɛiḍ zzher… »", parle: "yuba", visage: "triste", pose: "haussement", fr: "Tu as eu de la chance, toi…" },
        { qui: "narrateur", kab: "Idir yerra-yas : « Zzher, d nekk i yezzan mi tellid teqqimeḍ. Ddu-d, mazal amkan deg tferka. »", parle: "idir", visage: "content", pose: "montre", tient: "rien", fr: "La chance, c'est d'avoir planté quand tu t'asseyais. Viens, il y a encore de la place dans le champ.", zoom: true },
        { qui: "narrateur", kab: "Ameɣbun yettraju ad iḥbes waḍu. Win yessawḍen, yettazu deg waḍu.", pause: 1, fr: "Le pauvre attend que l'orage s'arrête. Celui qui réussit plante pendant l'orage." },
      ],
    },
  ],
};
