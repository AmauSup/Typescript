// Couche : PRÉSENTATION. La validation des données reçues, commune à toutes les routes.

import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { isRecord } from "../domain/type-guards";

/**
 * Résultat d'une validation : les données vérifiées, ou la liste des erreurs.
 * @typeParam T - Le type des données vérifiées.
 */
// [COURS] Union discriminée générique : "valid" indique si on a "data" ou "errors".
export type ValidationResult<T> = { valid: true; data: T } | { valid: false; errors: string[] };

/**
 * Vérifie des données inconnues avec les règles d'une classe Input.
 *
 * @typeParam T - Le type de la classe Input, deviné automatiquement.
 * @param InputClass - La classe qui porte les règles (décorateurs).
 * @param body - Les données reçues : corps de la requête ou paramètres de l'url.
 * @returns Les données vérifiées, ou les messages d'erreur.
 * @remarks
 * Ne lance pas d'erreur si les données sont mauvaises : il faut tester `valid`.
 * Les champs qui n'existent pas dans la classe sont supprimés.
 * La valeur `null` est refusée, car `@IsOptional` la laisserait passer.
 *
 * @example
 * ```ts
 * const result = await validateInput(CreateSourceInput, req.body);
 * if (result.valid) {
 *   console.log(result.data.name); // data est de type CreateSourceInput
 * }
 * ```
 */
// [COURS] Générique : une seule fonction pour toutes les classes Input.
// "new () => T" veut dire : une classe qu'on peut créer avec new, et qui donne un T.
export async function validateInput<T extends object>(
  InputClass: new () => T,
  body: unknown,
): Promise<ValidationResult<T>> {
  if (!isRecord(body)) {
    return { valid: false, errors: ["Il faut envoyer un objet JSON"] };
  }

  const nullFields = Object.keys(body).filter((key) => body[key] === null);
  if (nullFields.length > 0) {
    return { valid: false, errors: nullFields.map((key) => `${key} ne peut pas être null`) };
  }

  // 1. class-transformer : l'objet reçu devient un objet de la classe Input.
  const input = plainToInstance(InputClass, body);
  // 2. class-validator : on applique les règles écrites dans la classe.
  const problems = await validate(input, { whitelist: true });

  if (problems.length > 0) {
    const errors = problems.flatMap((problem) => Object.values(problem.constraints ?? {}));
    return { valid: false, errors };
  }
  return { valid: true, data: input };
}
