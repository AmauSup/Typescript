// Couche : PRÉSENTATION. Les routes des articles.

import { Router } from "express";
import { FetchArticlesUseCase } from "../../application/fetch-articles.use-case";
import { GetArticleUseCase } from "../../application/get-article.use-case";
import { LikeArticleUseCase } from "../../application/like-article.use-case";
import { ListArticlesUseCase } from "../../application/list-articles.use-case";
import { UnlikeArticleUseCase } from "../../application/unlike-article.use-case";
import { sendErrors, sendSuccess } from "../api-response";
import { ListArticlesQuery } from "../inputs/list-articles.query";
import { ArticlePreviewOutput } from "../outputs/article-preview.output";
import { ArticleOutput } from "../outputs/article.output";
import { FetchReportOutput } from "../outputs/fetch-report.output";
import { toOutput } from "../to-output";
import { validateInput } from "../validate-input";

/** Les use cases utilisés par les routes des articles. */
export interface ArticleUseCases {
  fetchArticles: FetchArticlesUseCase;
  listArticles: ListArticlesUseCase;
  getArticle: GetArticleUseCase;
  likeArticle: LikeArticleUseCase;
  unlikeArticle: UnlikeArticleUseCase;
}

/**
 * Crée les routes `POST /fetch`, `GET /articles`, `GET /articles/:id`,
 * `POST /articles/:id/like` et `DELETE /articles/:id/like`.
 *
 * @param useCases - Les use cases déjà construits.
 * @returns Le routeur Express, à brancher avec `app.use`.
 * @remarks Répond 400 si un paramètre de la liste est incorrect, et 404 si l'article n'existe pas.
 */
export function createArticleRoutes(useCases: ArticleUseCases): Router {
  const router = Router();

  // Lit les flux et renvoie le bilan.
  router.post("/fetch", async (_req, res) => {
    const report = await useCases.fetchArticles.execute();
    sendSuccess(res, 200, toOutput(FetchReportOutput, report));
  });

  // Liste courte, du plus récent au plus ancien, filtrée par thème, source et/ou date.
  router.get("/articles", async (req, res) => {
    const query = await validateInput(ListArticlesQuery, req.query);
    // [COURS] Narrowing : après ce "if", TypeScript sait que query.data existe.
    if (!query.valid) {
      sendErrors(res, 400, query.errors);
      return;
    }
    const articles = await useCases.listArticles.execute(query.data);
    const outputs = articles.map((article) => toOutput(ArticlePreviewOutput, article));
    sendSuccess(res, 200, outputs);
  });

  // Un article complet, ou 404.
  router.get("/articles/:id", async (req, res) => {
    const article = await useCases.getArticle.execute(req.params.id);
    if (article === null) {
      sendErrors(res, 404, ["Article introuvable"]);
      return;
    }
    sendSuccess(res, 200, toOutput(ArticleOutput, article));
  });

  // Ajoute un like, ou 404.
  router.post("/articles/:id/like", async (req, res) => {
    const article = await useCases.likeArticle.execute(req.params.id);
    if (article === null) {
      sendErrors(res, 404, ["Article introuvable"]);
      return;
    }
    sendSuccess(res, 200, toOutput(ArticlePreviewOutput, article));
  });

  // Retire un like, ou 404.
  router.delete("/articles/:id/like", async (req, res) => {
    const article = await useCases.unlikeArticle.execute(req.params.id);
    if (article === null) {
      sendErrors(res, 404, ["Article introuvable"]);
      return;
    }
    sendSuccess(res, 200, toOutput(ArticlePreviewOutput, article));
  });

  return router;
}
