// Couche : PRÉSENTATION. Les routes des sources.

import { Router } from "express";
import { AddSourceUseCase } from "../../application/add-source.use-case";
import { ListSourcesUseCase } from "../../application/list-sources.use-case";
import { UpdateSourceUseCase } from "../../application/update-source.use-case";
import { sendErrors, sendSuccess } from "../api-response";
import { CreateSourceInput } from "../inputs/create-source.input";
import { UpdateSourceInput } from "../inputs/update-source.input";
import { SourceOutput } from "../outputs/source.output";
import { toOutput } from "../to-output";
import { validateInput } from "../validate-input";

/** Les use cases utilisés par les routes des sources. */
export interface SourceUseCases {
  listSources: ListSourcesUseCase;
  addSource: AddSourceUseCase;
  updateSource: UpdateSourceUseCase;
}

/**
 * Crée les routes `GET /sources`, `POST /sources` et `PATCH /sources/:id`.
 *
 * @param useCases - Les use cases déjà construits.
 * @returns Le routeur Express, à brancher avec `app.use`.
 * @remarks Répond 400 si le corps est incorrect, et 404 si la source à modifier n'existe pas.
 */
export function createSourceRoutes(useCases: SourceUseCases): Router {
  const router = Router();

  // Liste de toutes les sources.
  router.get("/sources", async (_req, res) => {
    const sources = await useCases.listSources.execute();
    const outputs = sources.map((source) => toOutput(SourceOutput, source));
    sendSuccess(res, 200, outputs);
  });

  // Ajoute une source.
  router.post("/sources", async (req, res) => {
    // [COURS] unknown : on ne fait pas confiance au corps reçu tant qu'il n'est pas validé.
    const body: unknown = req.body;
    const input = await validateInput(CreateSourceInput, body);
    if (!input.valid) {
      sendErrors(res, 400, input.errors);
      return;
    }
    const source = await useCases.addSource.execute(input.data);
    sendSuccess(res, 201, toOutput(SourceOutput, source));
  });

  // Modifie une source.
  router.patch("/sources/:id", async (req, res) => {
    const body: unknown = req.body;
    const input = await validateInput(UpdateSourceInput, body);
    if (!input.valid) {
      sendErrors(res, 400, input.errors);
      return;
    }
    const source = await useCases.updateSource.execute(req.params.id, input.data);
    if (source === null) {
      sendErrors(res, 404, ["Source introuvable"]);
      return;
    }
    sendSuccess(res, 200, toOutput(SourceOutput, source));
  });

  return router;
}
