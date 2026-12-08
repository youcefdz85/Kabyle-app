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
        { qui: "narrateur", fr: "Avant de partir, Jeddi a appelé ses deux petits-fils devant son oliveraie." },
        { qui: "jeddi", pose: "montre", fr: "Ces arbres ont nourri ton père et ton grand-père. La moitié est à toi, Yuba. La moitié est à toi, Idir. Prenez-en soin." },
      ],
    },
    {
      decor: "village",
      places: { yuba: 0.4, idir: 0.78 },
      debut: { yuba: { visage: "content", pose: "tient", tient: "telephone" }, idir: { visage: "choque", pose: "repos" } },
      repliques: [
        { qui: "narrateur", parle: "yuba", visage: "rire", pose: "bras-leves", tient: "rien", saut: true, fr: "Yuba a vendu ses arbres tout de suite. Une belle voiture, un nouveau téléphone, des fêtes : tout le village le regardait." },
        { qui: "idir", visage: "surpris", pose: "haussement", fr: "Mon frère, la voiture ne te donnera pas d'olives." },
        { qui: "yuba", visage: "malin", pose: "mains-hanches", fr: "Et tes arbres, ils roulent à 200 à l'heure ?", reactions: { idir: { visage: "gene" } } },
      ],
    },
    {
      decor: "champ",
      places: { idir: 0.36, rabah: 0.7 },
      debut: { idir: { visage: "content", pose: "tient", tient: "sac" }, rabah: { visage: "content", pose: "tient", tient: "sac" } },
      repliques: [
        { qui: "narrateur", fr: "Idir, lui, a gardé ses arbres. Il a taillé, arrosé, et à la cueillette il a appelé à la tiwizi : les voisins sont venus l'aider, comme il les aidait." },
        { qui: "rabah", visage: "rire", pose: "montre", fr: "Aujourd'hui chez toi, demain chez moi ! C'est comme ça que nos anciens ont tenu." },
      ],
    },
    {
      decor: "route",
      places: { yuba: 0.36, idir: 0.72 },
      uses: ["yuba"],
      pieces: { idir: 2 },
      debut: { yuba: { visage: "triste", pose: "repos", tient: "rien" }, idir: { visage: "neutre", pose: "repos", tient: "rien" } },
      repliques: [
        { qui: "narrateur", parle: "yuba", visage: "pleure", fr: "Cinq ans plus tard, la voiture de Yuba était en panne et vendue pour presque rien. Le téléphone, cassé. Et les amis des fêtes, partis." },
        { qui: "narrateur", parle: "idir", visage: "content", fr: "Les arbres d'Idir, eux, donnaient de l'huile chaque hiver. Ils ne coûtaient rien : ils rapportaient." },
        { qui: "idir", visage: "content", pose: "salut", fr: "Viens, frère. On va replanter ta moitié, ensemble.", zoom: true, reactions: { yuba: { visage: "surpris" } } },
        { qui: "narrateur", pause: 1, fr: "Ce qui brille te coûte de l'argent. Ce qui pousse t'en rapporte. Achète d'abord ce qui pousse." },
      ],
    },
  ],
};
