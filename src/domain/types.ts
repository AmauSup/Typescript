// Couche : DOMAINE. Les petits types partagés par toute l'application.

/**
 * Identifiant d'un article ou d'une source.
 *
 * @remarks
 * Les sources de départ ont un nombre (1, 2, 3). Les éléments créés ensuite ont un texte (UUID).
 */
// [COURS] Type alias + union : ID est un autre nom pour "un nombre OU un texte".
export type ID = number | string;

/** Résultat possible de la lecture d'un flux. */
// [COURS] Types littéraux : seules ces deux valeurs exactes sont autorisées.
export type FeedStatus = "ok" | "error";

/** La liste des thèmes possibles. */
// "as const" : TypeScript retient les valeurs exactes ("sport"...) et pas seulement "des textes".
export const THEMES = [
  "france",
  "monde",
  "economie",
  "sport",
  "culture",
  "sciences",
  "autre",
] as const;

/** Le thème d'un article. */
// [COURS] Types littéraux : égal à "france" | "monde" | ... Le type est déduit de la liste
// ci-dessus, pour n'écrire les thèmes qu'une seule fois.
export type Theme = (typeof THEMES)[number];

/**
 * Compare deux identifiants.
 *
 * @param a - Le premier identifiant.
 * @param b - Le deuxième identifiant.
 * @returns `true` s'ils désignent le même élément.
 * @remarks `1` et `"1"` sont égaux, car un id lu dans une url est toujours un texte.
 */
// [COURS] Union : un ID est un nombre ou un texte, on compare donc les deux en texte.
export function isSameId(a: ID, b: ID): boolean {
  return String(a) === String(b);
}
