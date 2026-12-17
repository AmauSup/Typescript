// Couche : PRÉSENTATION. Le format unique de toutes les réponses de l'API.

import { Response } from "express";

/** Les seuls codes HTTP utilisés par l'API. */
// [COURS] Types littéraux : écrire 999 serait refusé par TypeScript.
// Ce type est ici et pas dans le domaine, car HTTP ne concerne que la présentation.
export type HttpStatus = 200 | 201 | 400 | 404 | 500;

/**
 * Format de toutes les réponses.
 * @typeParam T - Le type des données renvoyées en cas de succès.
 */
// [COURS] Union discriminée générique : "success" indique si on a "data" ou "errors".
export type ApiResponse<T> = { success: true; data: T } | { success: false; errors: string[] };

/**
 * Envoie une réponse de succès, au format `ApiResponse`.
 *
 * @typeParam T - Le type des données envoyées.
 * @param res - La réponse Express.
 * @param status - Le code HTTP.
 * @param data - Les données à envoyer, déjà transformées par `toOutput`.
 * @remarks Effet de bord : termine la réponse. Il ne faut plus rien envoyer ensuite.
 */
export function sendSuccess<T>(res: Response, status: HttpStatus, data: T): void {
  const body: ApiResponse<T> = { success: true, data };
  res.status(status).json(body);
}

/**
 * Envoie une réponse d'erreur, au format `ApiResponse`.
 *
 * @param res - La réponse Express.
 * @param status - Le code HTTP.
 * @param errors - Les messages à afficher. Ils sont visibles par l'utilisateur de l'API.
 * @remarks Effet de bord : termine la réponse. La route doit faire `return` juste après.
 */
export function sendErrors(res: Response, status: HttpStatus, errors: string[]): void {
  const body: ApiResponse<never> = { success: false, errors };
  res.status(status).json(body);
}
