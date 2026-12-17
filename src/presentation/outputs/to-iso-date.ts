// Couche : PRÉSENTATION. Conversion d'une date pour les classes Output.

import { TransformFnParams } from "class-transformer";

/**
 * Transforme une date en texte ISO, par exemple `"2026-01-31T08:00:00.000Z"`.
 *
 * @param params - Les informations données par `@Transform`, dont la valeur à convertir.
 * @returns Le texte ISO, ou la valeur inchangée si ce n'est pas une date.
 */
export function toIsoDate(params: TransformFnParams): unknown {
  const value: unknown = params.value;
  // [COURS] Narrowing : instanceof
  return value instanceof Date ? value.toISOString() : value;
}
