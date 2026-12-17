// Couche : INFRASTRUCTURE. Devine le thème d'un article à partir de son flux RSS.

import { Theme, THEMES } from "../domain/types";
import { RawRssItem } from "./raw-rss-item";

// Les mots utilisés par les médias pour chaque thème, en minuscules et sans accents.
// Les podcasts de RFI ont le nom de l'émission comme catégorie, par exemple "priorite sante".
// [COURS] Record : TypeScript oblige à donner une liste pour CHAQUE thème, sans en oublier.
const THEME_KEYWORDS: Record<Theme, string[]> = {
  france: [
    "france",
    "societe",
    "politique",
    "justice",
    "faits divers",
    "faits_divers",
    "campus",
    "outre-mer",
    "reportage france",
    "invite politique",
    "mardi politique",
    "le journal d'outre-mer la 1ere",
  ],
  monde: [
    "monde",
    "international",
    "europe",
    "afrique",
    "ameriques",
    "asie-pacifique",
    "moyen-orient",
    "reportage international",
    "invite international",
    "le grand invite international",
    "le grand invite afrique",
    "revue de presse internationale",
    "la fabrique du monde",
    "accents d'europe",
    "geopolitique",
    "l'asie en mouvement",
    "journal d'haiti et des ameriques",
  ],
  economie: [
    "economie",
    "argent",
    "entreprises",
    "aujourd'hui l'economie",
    "afrique economie",
    "chronique des matieres premieres",
  ],
  sport: ["sport", "sports", "football", "rugby", "afrique foot", "radio foot internationale"],
  culture: [
    "culture",
    "cinema",
    "musiques",
    "livres",
    "arts-stars",
    "invite culture",
    "sur le pont des arts",
  ],
  sciences: [
    "science",
    "sciences",
    "sante",
    "priorite sante",
    "le conseil sante",
    "autour de la question, le magazine de toutes les sciences",
    "planete",
    "environnement",
    "questions d'environnement",
    "pixels",
  ],
  autre: [],
};

// "Économie" devient "economie" : on enlève les majuscules et les accents pour comparer.
function simplify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

/**
 * Devine le thème d'un article.
 *
 * @param item - L'article tel qu'il est dans le flux.
 * @returns Le premier thème reconnu, ou `"autre"`.
 * @remarks
 * Règle : on regarde d'abord les catégories du flux, puis les rubriques présentes dans l'adresse.
 * Cas limite : certains médias ne donnent aucune catégorie, l'adresse est alors le seul indice.
 *
 * @example
 * ```ts
 * detectTheme({ title: "...", pubDate: "...", link: "https://media.fr/sport/match" }); // "sport"
 * ```
 */
export function detectTheme(item: RawRssItem): Theme {
  // [COURS] Narrowing : "category" est unknown, c'est un texte, un tableau, ou rien du tout.
  const categories: unknown[] = Array.isArray(item.category) ? item.category : [item.category];
  const clues = [...categories, ...item.link.split("/")];

  for (const clue of clues) {
    if (typeof clue === "string") {
      const word = simplify(clue);
      const theme = THEMES.find((name) => THEME_KEYWORDS[name].includes(word));
      if (theme !== undefined) {
        return theme;
      }
    }
  }
  return "autre";
}
