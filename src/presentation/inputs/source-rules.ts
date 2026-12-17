// Couche : PRÉSENTATION. Ce qui est commun aux deux classes Input des sources.

import { TransformFnParams } from "class-transformer";

/** Options de `@IsUrl` : l'adresse doit commencer par http:// ou https:// */
export const URL_OPTIONS = { protocols: ["http", "https"], require_protocol: true };

/** Messages d'erreur renvoyés par l'API. */
export const SOURCE_MESSAGES = {
  nameType: "name doit être un texte",
  nameLength: "name doit contenir au moins 2 caractères",
  feedUrl: "feedUrl doit être une adresse http ou https valide",
  active: "active doit être true ou false",
};

/**
 * Enlève les espaces au début et à la fin d'un texte.
 *
 * @param params - Les informations données par `@Transform`, dont la valeur reçue.
 * @returns Le texte nettoyé, ou la valeur inchangée si ce n'est pas un texte.
 * @remarks Ne refuse rien : c'est ensuite `@IsString` qui signale une valeur incorrecte.
 */
export function trim(params: TransformFnParams): unknown {
  const value: unknown = params.value;
  // [COURS] Narrowing : trim() n'est autorisé qu'après avoir vérifié que c'est un string.
  return typeof value === "string" ? value.trim() : value;
}
