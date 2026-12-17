// Couche : PRÉSENTATION. La transformation des données en sortie, commune à toutes les routes.

import { plainToInstance } from "class-transformer";

/**
 * Transforme des données internes en objet de sortie.
 *
 * @typeParam T - Le type de la classe Output, deviné automatiquement.
 * @param OutputClass - La classe qui décrit ce que l'API a le droit de montrer.
 * @param data - Un seul objet. Pour un tableau, appeler la fonction avec `map`.
 * @returns Un nouvel objet, avec seulement les champs marqués `@Expose()`.
 * @remarks
 * Ne modifie pas `data`.
 * Cas limite : un champ `@Expose()` absent de `data` vaut `undefined`, sans erreur.
 *
 * @example
 * ```ts
 * const outputs = sources.map((source) => toOutput(SourceOutput, source));
 * ```
 */
// [COURS] Générique : on donne une classe, on reçoit un objet de cette classe.
export function toOutput<T>(OutputClass: new () => T, data: unknown): T {
  // excludeExtraneousValues : tout champ sans @Expose() est retiré.
  return plainToInstance(OutputClass, data, { excludeExtraneousValues: true });
}
