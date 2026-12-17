// Couche : PRÉSENTATION. Assemble l'API Express.

import express, { Express } from "express";
import { handleError, handleNotFound } from "./error-handlers";
import { ArticleUseCases, createArticleRoutes } from "./routes/article.routes";
import { createSourceRoutes, SourceUseCases } from "./routes/source.routes";

/**
 * Crée l'API, sans la démarrer.
 *
 * @param useCases - Tous les use cases, déjà construits.
 * @returns L'application Express. C'est `main.ts` qui la démarre avec `listen`.
 * @remarks L'ordre compte : les gestionnaires d'erreurs doivent venir après les routes.
 */
// [COURS] Intersection : il faut les use cases des articles ET ceux des sources.
// [COURS] Architecture : l'API ne connaît pas l'infrastructure.
export function createApp(useCases: ArticleUseCases & SourceUseCases): Express {
  const app = express();

  app.use(express.json()); // transforme le texte JSON reçu en objet
  app.use(createArticleRoutes(useCases));
  app.use(createSourceRoutes(useCases));
  app.use(handleNotFound); // après les routes : aucune n'a répondu
  app.use(handleError);

  return app;
}
