# Shorts kabyles

Des petites histoires drôles de la vie kabyle, en dessin animé « stickman »,
au format vertical (YouTube Shorts, Reels, TikTok). **Les voix, c'est toi, en kabyle** :
tu enregistres chaque réplique, et la vidéo s'adapte à tes enregistrements.
La bouche des personnages bouge avec ta voix.

Ce dossier ne touche pas à l'appli Awal et n'utilise pas ses enregistrements.

## Les histoires

Toutes les histoires, avec les répliques numérotées à enregistrer, sont dans
**[SCENARIOS.md](SCENARIOS.md)** :

1. Le téléphone de Jeddi
2. Le couscous de Setti
3. L'huile d'olive
4. Les invités
5. L'émigré
6. La cueillette des olives
7. Le mariage
8. Le banc de tajmaɛt
9. L'appel de Yemma (un appel téléphonique, en champ-contrechamp)

Et des **récits** racontés en voix off, comme des fables, avec une leçon à la fin
(richesse, pauvreté, réussir dans la vie) :

10. Sous l'orage : l'un se plaint, l'autre sème
11. Les deux frères et l'oliveraie : ce qui brille et ce qui rapporte
12. Goutte à goutte : garder une pièce chaque jour

Pour chaque récit, SCENARIOS.md donne aussi un proverbe (à vérifier) et un texte
prêt à copier sous la publication. D'autres sujets sont dans **[IDEES.md](IDEES.md)**.

## Installer (une fois)

Il faut [Node.js](https://nodejs.org) 22.18 ou plus récent et `ffmpeg`
(Mac : `brew install ffmpeg`, Windows : `winget install ffmpeg`).

    cd video
    npm install

## Faire un short

1. **Enregistre tes voix.** Une réplique = un fichier, nommé avec son numéro dans
   SCENARIOS.md : `01.m4a`, `02.m4a`… Un mémo vocal du téléphone suffit.
   Mets-les dans `public/voix/<histoire>/`, par exemple
   `public/voix/le-telephone-de-jeddi/01.m4a`.
   Pas besoin de couper les silences au début et à la fin : c'est fait automatiquement.
2. **Prépare les voix :** `npm run voix -- le-telephone-de-jeddi`.
   La liste montre ce qui est enregistré et ce qui manque.
3. **Regarde le résultat :** `npm run studio`. Les répliques pas encore enregistrées
   ont un bandeau rouge et des durées estimées.
4. **Fais le MP4 :** `npm run rendu -- le-telephone-de-jeddi`. La vidéo est dans `out/`.

## Pas de texte à l'écran

Les vidéos n'ont ni sous-titres ni texte : tout passe par ta voix en kabyle.
Dans chaque histoire, `accroche` est juste une idée de titre pour la publication.

## Écrire une nouvelle histoire

Copie un fichier de `src/episodes/`, change l'`id`, le titre et les répliques,
ajoute-le à la liste dans `src/episodes/index.ts`, puis lance `npm run scenarios`
pour mettre SCENARIOS.md à jour.

Ce que tu peux régler pour chaque réplique :

| Champ | Choix |
|---|---|
| `qui` | Le personnage qui parle, ou `narrateur` pour ta voix off. |
| `parle` | Avec le narrateur : le personnage qui bouge les lèvres pendant que tu racontes ce qu'il dit. |
| `visage` | `neutre`, `pleure`, `content`, `rire`, `colere`, `triste`, `surpris`, `choque`, `malin`, `gene`, `fatigue` |
| `pose` | `repos`, `salut`, `montre`, `mains-hanches`, `bras-leves`, `haussement`, `telephone`, `tient`, `bras-croises`, `facepalm`, `mange` |
| `tient` | `telephone`, `valise`, `huile`, `assiette`, `louche`, `sandwich`, ou `rien` pour lâcher l'objet |
| `reactions` | Ce que font les autres pendant la réplique, ex. `{ setti: { visage: "colere" } }` |
| `saut`, `tremble`, `zoom` | `true` pour sauter, trembler, ou faire un gros plan (bien pour la chute) |
| `pause` | Silence après la réplique, en secondes |

**Personnages :** `setti` (grand-mère), `jeddi` (grand-père), `yemma` (la mère),
`vava` (le père), `mokrane` (le cousin de Paris), `tinhinan` (la cousine),
`amayas` (le petit), `rabah` (Dda Rabah, le voisin), `idir` et `yuba` (les deux frères des récits). Ils sont dessinés dans
`src/characters/Stickman.tsx`.

**Décors :** `village`, `nuit` (le village le soir), `tajmat` (la place avec la
fontaine et le banc), `maison` (murs peints, tapis, poteries), `salon` (la
banquette avec ses coussins kabyles), `bureau` (un bureau à Paris), `route` (la
route sèche et craquelée), `champ` (l'oliveraie en terrasses) et `terrasse` (la
terrasse en pierre, avec la treille et le thé). Ils sont
dessinés dans `src/scenes/Decor.tsx`.

Pour chaque scène, tu peux aussi choisir qui est assis (`assis: ["yemma"]`), un
plan rapproché (`cadre: "serre"`) et le sens du regard (`regard: { yemma: 1 }`).
Pour les récits, une scène peut aussi avoir une `ambiance` (`orage` ou `soleil`),
des vêtements rapiécés (`uses: ["yuba"]`), de la fumée de colère (`fumee: ["yuba"]`)
et un tas de pièces d'or (`pieces: { idir: 3 }`, de 1 à 3). Voir `src/episodes/sous-l-orage.ts`.

Pour un appel téléphonique, alterne des scènes d'une seule réplique entre les deux
décors : voir `src/episodes/l-appel-de-yemma.ts`.

Remotion est gratuit pour un particulier ou une petite équipe ; une entreprise plus grande a besoin d'une licence (voir remotion.dev/license).
