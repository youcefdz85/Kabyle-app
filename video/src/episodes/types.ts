// Le format d'une histoire. Une histoire = un fichier dans ce dossier,
// ajouté à la liste dans `index.ts`.

/** Les personnages dessinés (voir src/characters/Stickman.tsx). */
export type Look =
  | "setti"     // grand-mère : robe kabyle jaune, fouta, foulard
  | "jeddi"     // grand-père : burnous, chéchia et turban, moustache blanche, canne
  | "yemma"     // la mère : robe kabyle verte, fouta, foulard rouge
  | "vava"      // le père : chemise, moustache
  | "mokrane"   // le cousin de Paris : sweat à capuche, casquette à l'envers
  | "tinhinan"  // la cousine : robe kabyle, cheveux longs
  | "amayas"    // le petit : t-shirt vert, short
  | "rabah"     // Dda Rabah, le voisin : casquette plate, gilet, grosse moustache
  | "idir"      // Idir, le frère travailleur : chemise beige, gilet vert
  | "yuba";     // Yuba, l'autre frère : t-shirt rouge, bonnet

/** Les décors (voir src/scenes/Decor.tsx). */
export type Decor = "village" | "nuit" | "tajmat" | "maison" | "salon" | "bureau" | "route" | "champ" | "terrasse";

/** Ambiance par-dessus le décor : orage (nuages, éclairs, pluie) ou soleil doré. */
export type Ambiance = "orage" | "soleil";

export type Visage =
  | "neutre" | "pleure" | "content" | "rire" | "colere" | "triste" | "surpris" | "choque" | "malin" | "gene" | "fatigue";

export type Pose =
  | "repos" | "salut" | "montre" | "mains-hanches" | "bras-leves" | "haussement"
  | "telephone" | "tient" | "bras-croises" | "facepalm" | "mange";

/** Objets tenus dans la main. */
export type Objet = "telephone" | "valise" | "huile" | "assiette" | "louche" | "sandwich" | "sac" | "the";

export type Etat = {
  visage?: Visage;
  pose?: Pose;
  /** Objet dans la main ("rien" pour le lâcher). */
  tient?: Objet | "rien";
};

export type Personnage = {
  /** Nom affiché dans les sous-titres. */
  nom: string;
  look: Look;
};

export type Replique = Etat & {
  /** Qui parle. "narrateur" = ta voix off, aucun personnage ne parle. */
  qui: string;
  /** Avec le narrateur : ce personnage bouge les lèvres (quand le narrateur le cite). */
  parle?: string;
  /** Le texte en kabyle, à lire pour la voix off (proposition, à corriger). */
  kab?: string;
  /** Ce que le personnage dit, en français : le sens de la réplique, pour ta voix en kabyle. */
  fr: string;
  /** Réactions des autres pendant la réplique, ex. { setti: { visage: "colere" } }. */
  reactions?: Record<string, Etat>;
  /** Gros plan sur celui qui parle (bon pour la chute). */
  zoom?: boolean;
  /** Saute de joie ou de surprise. */
  saut?: boolean;
  /** Tremble de colère ou de peur. */
  tremble?: boolean;
  /** Silence après la réplique, en secondes (0.3 par défaut). */
  pause?: number;
};

export type Scene = {
  decor: Decor;
  /** Qui est là, et où : 0 = bord gauche, 1 = bord droit. */
  places: Record<string, number>;
  /** État des personnages au début de la scène (sinon ils gardent celui de la scène d'avant). */
  debut?: Record<string, Etat>;
  /** Qui est assis. */
  assis?: string[];
  /** "serre" : plan rapproché, comme pour un appel filmé de près. */
  cadre?: "large" | "serre";
  /** Forcer le sens du regard : 1 = vers la droite, -1 = vers la gauche. */
  regard?: Record<string, 1 | -1>;
  ambiance?: Ambiance;
  /** Vêtements usés et rapiécés. */
  uses?: string[];
  /** Fumée de colère au-dessus de la tête. */
  fumee?: string[];
  /** Un tas de pièces d'or à côté du personnage (1 = petit, 3 = gros). */
  pieces?: Record<string, number>;
  repliques: Replique[];
};

export type Histoire = {
  /** Nom de fichier : minuscules, chiffres et tirets. */
  id: string;
  titre: string;
  /** Petite phrase qui résume l'histoire (pour la description du short). */
  resume: string;
  /** Idée de titre ou de description pour la publication (n'apparaît pas dans la vidéo). */
  accroche?: string;
  personnages: Record<string, Personnage>;
  scenes: Scene[];
  /** Le proverbe kabyle de l'histoire (pour les récits). */
  proverbe?: { kab: string; fr: string };
  /** Texte à copier sous la publication (Instagram, YouTube, Facebook). */
  publication?: string;
};

/** Écrit par `npm run voix` dans public/voix/<id>/_rendu/voix.json. */
export type VoixLigne = { fichier: string; duree: number; bouche: number[] } | null;
export type Voix = { fps: number; lignes: VoixLigne[] };
