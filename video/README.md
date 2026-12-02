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
   Ajoute `--sans-traduction` pour enlever la traduction française.

## Les sous-titres

Par défaut, les sous-titres montrent le texte français. Pour des sous-titres en
kabyle, écris ce que tu as dit dans `kab` (dans le fichier de l'histoire, dans
`src/episodes/`). Le kabyle s'affiche alors en gros, mot par mot, avec la
traduction française en petit dessous. Les lettres ɛ, ɣ, ḍ, č, ṛ, ẓ… sont prises en charge.

```ts
{ qui: "jeddi", visage: "colere", kab: "Allô ! A Mokrane !…", fr: "Allô ! Mokrane ! Tu m'entends ?!" },
```

## Écrire une nouvelle histoire

Copie un fichier de `src/episodes/`, change l'`id`, le titre et les répliques,
ajoute-le à la liste dans `src/episodes/index.ts`, puis lance `npm run scenarios`
pour mettre SCENARIOS.md à jour.

Ce que tu peux régler pour chaque réplique :

| Champ | Choix |
|---|---|
| `qui` | Le personnage qui parle. |
| `visage` | `neutre`, `content`, `rire`, `colere`, `triste`, `surpris`, `choque`, `malin`, `gene`, `fatigue` |
| `pose` | `repos`, `salut`, `montre`, `mains-hanches`, `bras-leves`, `haussement`, `telephone`, `tient`, `bras-croises`, `facepalm`, `mange` |
| `tient` | `telephone`, `valise`, `huile`, `assiette`, `louche`, ou `rien` pour lâcher l'objet |
| `reactions` | Ce que font les autres pendant la réplique, ex. `{ setti: { visage: "colere" } }` |
| `saut`, `tremble`, `zoom` | `true` pour sauter, trembler, ou faire un gros plan (bien pour la chute) |
| `pause` | Silence après la réplique, en secondes |

**Personnages :** `setti` (grand-mère), `jeddi` (grand-père), `yemma` (la mère),
`vava` (le père), `mokrane` (le cousin de Paris), `tinhinan` (la cousine),
`amayas` (le petit), `rabah` (Dda Rabah, le voisin). Ils sont dessinés dans
`src/characters/Stickman.tsx`.

**Décors :** `village`, `nuit` (le village le soir), `tajmat` (la place avec la
fontaine et le banc), `maison` (murs peints, tapis, poteries). Ils sont dessinés
dans `src/scenes/Decor.tsx`.

Remotion est gratuit pour un particulier ou une petite équipe ; une entreprise plus grande a besoin d'une licence (voir remotion.dev/license).
