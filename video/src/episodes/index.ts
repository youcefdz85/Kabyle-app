import type { Histoire } from "./types.ts";
import { leTelephoneDeJeddi } from "./le-telephone-de-jeddi.ts";
import { leCouscousDeSetti } from "./le-couscous-de-setti.ts";
import { lHuileDOlive } from "./l-huile-d-olive.ts";
import { lesInvites } from "./les-invites.ts";
import { lEmigre } from "./l-emigre.ts";
import { lesOlives } from "./les-olives.ts";
import { leMariage } from "./le-mariage.ts";
import { leBancDeTajmat } from "./le-banc-de-tajmat.ts";
import { lAppelDeYemma } from "./l-appel-de-yemma.ts";
import { sousLOrage } from "./sous-l-orage.ts";
import { lesDeuxFreres } from "./les-deux-freres.ts";
import { goutteAGoutte } from "./goutte-a-goutte.ts";

// Chaque histoire de cette liste devient un short (1080×1920) dans Remotion Studio.
export const histoires: Histoire[] = [
  leTelephoneDeJeddi,
  leCouscousDeSetti,
  lHuileDOlive,
  lesInvites,
  lEmigre,
  lesOlives,
  leMariage,
  leBancDeTajmat,
  lAppelDeYemma,
  sousLOrage,
  lesDeuxFreres,
  goutteAGoutte,
];
