// Couche : DOMAINE. Une vérification de type en pur TypeScript, utile à plusieurs couches.

/**
 * Vérifie qu'une valeur inconnue est un objet dont on peut lire les propriétés.
 *
 * @param value - La valeur à vérifier.
 * @returns `true` si c'est un objet, `false` pour `null`, un tableau, un texte, un nombre...
 * @remarks Les propriétés restent de type `unknown` : il faut encore les vérifier une par une.
 *
 * @example
 * ```ts
 * const body: unknown = { name: "RFI" };
 * if (isRecord(body)) {
 *   console.log(body.name); // autorisé, et body.name est de type unknown
 * }
 * ```
 */
// [COURS] Type guard : "value is ..." dit à TypeScript ce qu'est la valeur quand on renvoie true.
export function isRecord(value: unknown): value is Record<string, unknown> {
  // [COURS] Narrowing : typeof et Array.isArray. Attention, typeof null vaut aussi "object".
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
