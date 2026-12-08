import type { Histoire } from "./types.ts";

// Récit : ce qui rapporte (l'oliveraie) et ce qui coûte (la belle voiture). Et la tiwizi.
export const lesDeuxFreres: Histoire = {
  id: "les-deux-freres",
  titre: "Les deux frères et l'oliveraie",
  resume: "Jeddi laisse une oliveraie à ses deux petits-fils. L'un la vend pour briller, l'autre la fait grandir.",
  accroche: "Ce que les riches savent et que les pauvres ignorent…",
  personnages: {
    jeddi: { nom: "Jeddi", look: "jeddi" },
    yuba: { nom: "Yuba", look: "yuba" },
    idir: { nom: "Idir", look: "idir" },
    rabah: { nom: "Dda Rabah", look: "rabah" },
  },
  proverbe: {
    kab: "Afus yiwen ur yezmir ad yeṣfeq.",
    fr: "Une seule main ne peut pas applaudir.",
  },
  publication:
    "Le pauvre achète ce qui brille. Le riche achète ce qui rapporte. 🫒\n" +
    "Et la tiwizi, l'entraide de nos villages, reste la plus grande richesse.\n" +
    "Partage à quelqu'un qui doit voir ça 👇\n" +
    "#kabyle #taqbaylit #tiwizi #olivier #argent #richesse #shorts #reels",
  scenes: [
    {
      decor: "champ",
      places: { yuba: 0.24, jeddi: 0.5, idir: 0.78 },
      debut: { jeddi: { visage: "neutre", pose: "repos" }, yuba: { visage: "content" }, idir: { visage: "neutre" } },
      repliques: [
        { qui: "narrateur", kab: "Send ad yemmet, Jeddi yessawel-d i sin n warraw n mmi-s, ɣer tferka-s n tzemrin.", fr: "Avant de partir, Jeddi a appelé ses deux petits-fils devant son oliveraie." },
        { qui: "narrateur", kab: "Yenna-yasen : « Tizemrin-agi ssečent baba-twen d jeddi-twen. Azgen inek a Yuba, azgen inek a Idir. Ḥadret-tent. »", parle: "jeddi", pose: "montre", fr: "Ces arbres ont nourri ton père et ton grand-père. La moitié est à toi, Yuba. La moitié est à toi, Idir. Prenez-en soin." },
      ],
    },
    {
      decor: "village",
      places: { yuba: 0.4, idir: 0.78 },
      debut: { yuba: { visage: "content", pose: "tient", tient: "telephone" }, idir: { visage: "choque", pose: "repos" } },
      repliques: [
        { qui: "narrateur", kab: "Yuba yenza tizemrin-is din din. Yuɣ takeṛṛust tacbeḥant, tilifun ajdid, yal ass d tameɣra. Taddart meṛṛa tettwali-t.", parle: "yuba", visage: "rire", pose: "bras-leves", tient: "rien", saut: true, fr: "Yuba a vendu ses arbres tout de suite. Une belle voiture, un nouveau téléphone, des fêtes : tout le village le regardait." },
        { qui: "narrateur", kab: "Idir yenna-yas : « A gma, takeṛṛust ur ak-d-tettak ara azemmur. »", parle: "idir", visage: "surpris", pose: "haussement", fr: "Mon frère, la voiture ne te donnera pas d'olives." },
        { qui: "narrateur", kab: "Yuba yeḍsa, yerra-yas : « Ma d tizemrin-ik, ttazzalent s miyatayen ? »", parle: "yuba", visage: "malin", pose: "mains-hanches", fr: "Et tes arbres, ils roulent à 200 à l'heure ?", reactions: { idir: { visage: "gene" } } },
      ],
    },
    {
      decor: "champ",
      places: { idir: 0.36, rabah: 0.7 },
      debut: { idir: { visage: "content", pose: "tient", tient: "sac" }, rabah: { visage: "content", pose: "tient", tient: "sac" } },
      repliques: [
        { qui: "narrateur", kab: "Ma d Idir, yeǧǧa tizemrin-is. Yekkes-asent, yessew-itent. Mi d-yewweḍ lawan n tmegra, yessawel i twizi : iǧiran usan-d ɛawnen-t, akken i ten-iɛawen netta.", fr: "Idir, lui, a gardé ses arbres. Il a taillé, arrosé, et à la cueillette il a appelé à la tiwizi : les voisins sont venus l'aider, comme il les aidait." },
        { qui: "narrateur", kab: "Dda Rabah yenna s lferḥ : « Ass-a ɣur-k, azekka ɣur-i ! Akka i ttidiren imezwura-nneɣ. »", parle: "rabah", visage: "rire", pose: "montre", fr: "Aujourd'hui chez toi, demain chez moi ! C'est comme ça que nos anciens ont tenu." },
      ],
    },
    {
      decor: "route",
      places: { yuba: 0.36, idir: 0.72 },
      uses: ["yuba"],
      pieces: { idir: 2 },
      debut: { yuba: { visage: "triste", pose: "repos", tient: "rien" }, idir: { visage: "neutre", pose: "repos", tient: "rien" } },
      repliques: [
        { qui: "narrateur", kab: "Xemsa n yiseggasen umbeɛd, takeṛṛust n Yuba teḥbes, yenza-tt s wacemma. Tilifun yerreẓ. Imdukal n tmeɣriwin, ruḥen.", parle: "yuba", visage: "pleure", fr: "Cinq ans plus tard, la voiture de Yuba était en panne et vendue pour presque rien. Le téléphone, cassé. Et les amis des fêtes, partis." },
        { qui: "narrateur", kab: "Ma d tizemrin n Idir, ttakent-d zzit yal tagrest. Ur ttaɣent acemma : ttawint-d.", parle: "idir", visage: "content", fr: "Les arbres d'Idir, eux, donnaient de l'huile chaque hiver. Ils ne coûtaient rien : ils rapportaient." },
        { qui: "narrateur", kab: "Idir yenna-yas : « Ddu-d a gma. Ad nɛawed ad nezzu azgen-ik, nekk yid-k. »", parle: "idir", visage: "content", pose: "salut", fr: "Viens, frère. On va replanter ta moitié, ensemble.", zoom: true, reactions: { yuba: { visage: "surpris" } } },
        { qui: "narrateur", kab: "Ayen icecɛen yettawi-yak idrimen. Ayen yettimɣuren yettak-ak-d idrimen. Aɣ qbel ayen yettimɣuren.", pause: 1, fr: "Ce qui brille te coûte de l'argent. Ce qui pousse t'en rapporte. Achète d'abord ce qui pousse." },
      ],
    },
  ],
};
