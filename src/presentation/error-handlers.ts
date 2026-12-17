// Couche : PRÉSENTATION. Les réponses quand la route n'existe pas ou qu'une erreur arrive.

import { NextFunction, Request, Response } from "express";
import { isRecord } from "../domain/type-guards";
import { sendErrors } from "./api-response";

/**
 * Répond 404 quand aucune route ne correspond.
 *
 * @param _req - La requête, non utilisée.
 * @param res - La réponse Express.
 */
export function handleNotFound(_req: Request, res: Response): void {
  sendErrors(res, 404, ["Cette route n'existe pas"]);
}

/**
 * Répond 400 si la requête est illisible, sinon 500.
 *
 * @param error - L'erreur reçue.
 * @param _req - La requête, non utilisée.
 * @param res - La réponse Express.
 * @param _next - Non utilisé, mais Express reconnaît cette fonction à ses 4 paramètres.
 * @remarks Les erreurs 500 sont affichées dans le terminal, jamais envoyées à l'utilisateur.
 */
export function handleError(
  error: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  // Express met un code 4xx dans "status" quand il n'arrive pas à lire la requête.
  // [COURS] Type guard et typeof : on vérifie tout avant de comparer.
  if (isRecord(error) && typeof error.status === "number" && error.status < 500) {
    sendErrors(res, 400, ["Requête illisible : le JSON ou l'adresse est mal écrit"]);
    return;
  }
  console.error(error);
  sendErrors(res, 500, ["Erreur interne du serveur"]);
}
