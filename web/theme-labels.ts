// Front (dossier web) : les noms des thèmes à afficher.
// Rôle : montrer "Économie" à l'écran, alors que l'API utilise "economie".
// Notion du cours : Record.

import type { Theme } from "../src/domain/types";

/** Le nom à afficher pour chaque thème. */
// [COURS] Record : TypeScript oblige à donner un nom pour chaque thème.
export const THEME_LABELS: Record<Theme, string> = {
  france: "France",
  monde: "Monde",
  economie: "Économie",
  sport: "Sport",
  culture: "Culture",
  sciences: "Sciences",
  autre: "Autre",
};
