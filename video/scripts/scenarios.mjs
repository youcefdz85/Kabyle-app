// Écrit SCENARIOS.md : toutes les histoires avec leurs répliques numérotées,
// pour enregistrer tes voix. Relance-le après avoir modifié une histoire.
//
//   npm run scenarios

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { histoires } from "../src/episodes/index.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const decors = { village: "le village", nuit: "le village, la nuit", tajmat: "tajmaɛt (la place du village)", maison: "la maison", salon: "le salon de Yemma", bureau: "le bureau de Mokrane, à Paris" };
const jeu = (r) => [r.visage, r.saut && "saute", r.tremble && "tremble", r.zoom && "gros plan"].filter(Boolean).join(", ");

let md = `# Scénarios

Les répliques sont en français : c'est le sens de la scène. Dis-les en kabyle,
à ta façon, avec tes propres expressions. Le numéro de chaque réplique est le
nom de ton fichier : la réplique 03 → \`public/voix/<histoire>/03.m4a\`.

Ce fichier est fabriqué à partir de \`src/episodes/\` par \`npm run scenarios\` :
modifie les histoires là-bas, pas ici.
`;

for (const h of histoires) {
  md += `\n---\n\n## ${h.titre}\n\n*${h.resume}*\n\n`;
  md += `- Dossier des voix : \`public/voix/${h.id}/\`\n`;
  md += `- Personnages : ${Object.values(h.personnages).map((p) => p.nom).join(", ")}\n`;
  if (h.accroche) md += `- Idée de titre pour la publication : « ${h.accroche} »\n`;
  let n = 0;
  h.scenes.forEach((s, i) => {
    md += `\n**${h.scenes.length > 1 ? `Scène ${i + 1} — ` : ""}${decors[s.decor]}**\n\n`;
    md += `| N° | Qui | Réplique (sens) | Jeu |\n|---|---|---|---|\n`;
    for (const r of s.repliques) {
      n += 1;
      md += `| ${String(n).padStart(2, "0")} | ${h.personnages[r.qui].nom} | ${r.fr.replace(/\|/g, "/")} | ${jeu(r)} |\n`;
    }
  });
}
writeFileSync(join(root, "SCENARIOS.md"), md);
console.log(`SCENARIOS.md : ${histoires.length} histoires.`);
