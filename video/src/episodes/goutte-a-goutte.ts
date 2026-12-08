import type { Histoire } from "./types.ts";

// Récit : épargner un peu chaque jour. Setti et le petit Amayas.
export const goutteAGoutte: Histoire = {
  id: "goutte-a-goutte",
  titre: "Goutte à goutte",
  resume: "Chaque jour, Amayas mange un sandwich. Chaque jour, Setti met une pièce de côté. Un an plus tard…",
  accroche: "Tu n'as pas besoin d'être riche pour économiser.",
  personnages: {
    setti: { nom: "Setti", look: "setti" },
    amayas: { nom: "Amayas", look: "amayas" },
  },
  proverbe: {
    kab: "Tiqit tiqit, ad teččar tbuqalt.",
    fr: "Goutte après goutte, la cruche se remplit.",
  },
  publication:
    "Une pièce par jour, ça ne change rien… jusqu'au jour où ça change tout. 🪙\n" +
    "Montre ça à quelqu'un qui dit « je n'ai pas assez pour économiser ».\n" +
    "#kabyle #taqbaylit #setti #epargne #argent #conseil #shorts #reels",
  scenes: [
    {
      decor: "maison",
      places: { setti: 0.3, amayas: 0.72 },
      pieces: { setti: 1 },
      debut: { setti: { visage: "content", pose: "repos" }, amayas: { visage: "content", pose: "mange", tient: "sandwich" } },
      repliques: [
        { qui: "narrateur", kab: "Yal ass, Setti tettak sin n yisurdiyen i Amayas amecṭuḥ.", fr: "Chaque jour, Setti donnait deux pièces au petit Amayas." },
        { qui: "narrateur", kab: "Amayas yettazzal ad d-yaɣ asandwic s yisurdiyen-nni s sin. Kullec, din din.", parle: "amayas", visage: "rire", fr: "Amayas courait acheter un sandwich avec les deux. Tout, tout de suite." },
        { qui: "narrateur", kab: "Ma d Setti, nettat daɣen tesɛa sin n yisurdiyen yal ass. Tṣerref yiwen… tettffer wayeḍ deg tbuqalt-is.", parle: "setti", visage: "malin", pose: "montre", fr: "Setti, elle, avait aussi deux pièces par jour. Elle en dépensait une… et elle cachait l'autre dans sa cruche." },
        { qui: "narrateur", kab: "Amayas yesteqsa-tt : « A Setti, acu i d-yettak yiwen usurdi ? Ur d-tettaɣeḍ acemma s yiwen usurdi ! »", parle: "amayas", visage: "surpris", pose: "haussement", tient: "rien", fr: "Setti, à quoi ça sert, une pièce ? On ne peut rien acheter avec une pièce !" },
        { qui: "narrateur", kab: "Setti terra-yas : « Ass-a, ulac. Ṣber cwiṭ, a mmi. »", parle: "setti", visage: "content", pose: "mains-hanches", fr: "Aujourd'hui, rien. Attends un peu, mon fils." },
      ],
    },
    {
      decor: "maison",
      places: { setti: 0.3, amayas: 0.72 },
      pieces: { setti: 2 },
      debut: { amayas: { visage: "triste", pose: "repos", tient: "rien" } },
      repliques: [
        { qui: "narrateur", kab: "Ɛeddan wagguren. Isandwicen n Amayas ruḥen deg uɛebbuḍ-is. Isurdiyen n Setti, nutni, qqimen.", fr: "Les mois ont passé. Les sandwichs d'Amayas ont disparu dans son ventre. Les pièces de Setti, elles, sont restées." },
      ],
    },
    {
      decor: "maison",
      places: { setti: 0.3, amayas: 0.72 },
      pieces: { setti: 3 },
      debut: { setti: { visage: "content", pose: "repos" }, amayas: { visage: "triste", pose: "repos" } },
      repliques: [
        { qui: "narrateur", kab: "Yiwen wass, tacekkart n Amayas tettucerreg. Ilaq ad d-yaɣ tajdidt. Ur yesɛi acemma.", parle: "amayas", visage: "pleure", fr: "Un jour, le cartable d'Amayas s'est déchiré. Il fallait en acheter un nouveau. Il n'avait rien." },
        { qui: "narrateur", kab: "Setti tenna-yas s tḥila : « Tecfiḍ ɣef yisurdiyen-iw « ur d-nettak acemma » ? »", parle: "setti", visage: "malin", pose: "montre", fr: "Tu te souviens de mes pièces « qui ne servent à rien » ?", reactions: { amayas: { visage: "choque" } } },
        { qui: "narrateur", kab: "Amayas yeɛǧeb, yessuɣ : « A Setti ! Kem d tameṛkantit ! »", parle: "amayas", visage: "choque", pose: "bras-leves", saut: true, fr: "Setti ! Tu es riche !", zoom: true },
        { qui: "narrateur", kab: "Ur tettuɣaleḍ ara d ameṛkanti s wayen i trebḥeḍ. Tettuɣaleḍ d ameṛkanti s wayen i teḥrezeḍ. Ḥrez yiwen usurdi yal ass, qbel ad tṣerfeḍ wiyaḍ.", pause: 1, fr: "On ne devient pas riche avec ce qu'on gagne. On devient riche avec ce qu'on garde. Garde une pièce chaque jour, avant de dépenser les autres." },
      ],
    },
  ],
};
