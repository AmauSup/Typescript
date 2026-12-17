// Front (dossier web) : le seul fichier qui parle à l'API.
// Rôle : envoyer les requêtes et vérifier les réponses avant de les donner à React.
// Notions du cours : unknown, typeof, interface, réutilisation des types du back.

// Du back, on prend des types ("import type") et la liste des thèmes, qui vient du domaine.
import type { ArticleFilters } from "../src/domain/article";
import { THEMES } from "../src/domain/types";
import type { ID } from "../src/domain/types";
import type { ArticlePreviewOutput } from "../src/presentation/outputs/article-preview.output";
import type { ArticleOutput } from "../src/presentation/outputs/article.output";
import type { SourceReportOutput } from "../src/presentation/outputs/fetch-report.output";
import type { SourceOutput } from "../src/presentation/outputs/source.output";

/** Le résultat de `POST /fetch` pour une source, sans le nombre d'articles ajoutés. */
// [COURS] Omit : on part du type du back, sans recopier ses propriétés.
export type FetchResult = Omit<SourceReportOutput, "added">;

/**
 * Envoie une requête à l'API.
 *
 * @param method - La méthode HTTP.
 * @param path - Le chemin de la route, par exemple `/sources`.
 * @returns Le champ `data` de la réponse, pas encore vérifié.
 * @remarks L'API répond toujours `{ success: true, data }` ou `{ success: false, errors }`.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 */
// [COURS] unknown : la réponse vient de l'extérieur, il faudra la vérifier.
async function request(method: "GET" | "POST" | "DELETE", path: string): Promise<unknown> {
  const response = await fetch(path, { method });
  if (response.status === 404) {
    throw new Error("Article introuvable. Recharge la page.");
  }
  if (!response.ok) {
    throw new Error(
      "L'API ne répond pas. Vérifie que « npm run dev » tourne dans un autre terminal.",
    );
  }
  const body: unknown = await response.json();
  if (typeof body !== "object" || body === null || !("data" in body)) {
    throw new Error("Réponse inattendue de l'API");
  }
  return body.data;
}

/**
 * Vérifie qu'une valeur est un tableau.
 *
 * @param data - La valeur reçue de l'API.
 * @returns Le même tableau. Ses éléments restent à vérifier un par un.
 * @throws Une erreur si ce n'est pas un tableau.
 */
function checkArray(data: unknown): unknown[] {
  if (!Array.isArray(data)) {
    throw new Error("Réponse inattendue de l'API");
  }
  return data;
}

/**
 * Vérifie qu'une valeur peut être un identifiant.
 *
 * @param value - La valeur à vérifier.
 * @returns `true` si c'est un nombre ou un texte.
 */
// [COURS] Type guard : un id peut être un nombre ou un texte (type ID), on accepte les deux.
function isId(value: unknown): value is ID {
  return typeof value === "string" || typeof value === "number";
}

/**
 * Vérifie qu'une valeur est un article de la liste.
 *
 * @param data - La valeur reçue de l'API.
 * @returns L'article, avec seulement les champs connus.
 * @remarks Le thème doit aussi faire partie de `THEMES`.
 * @throws Une erreur si la réponse n'a pas la forme attendue.
 */
function checkPreview(data: unknown): ArticlePreviewOutput {
  if (
    typeof data !== "object" ||
    data === null ||
    !("id" in data) ||
    !isId(data.id) ||
    !("title" in data) ||
    typeof data.title !== "string" ||
    !("url" in data) ||
    typeof data.url !== "string" ||
    !("publishedAt" in data) ||
    typeof data.publishedAt !== "string" ||
    !("sourceId" in data) ||
    !isId(data.sourceId) ||
    !("likes" in data) ||
    typeof data.likes !== "number" ||
    !("theme" in data)
  ) {
    throw new Error("Réponse inattendue de l'API");
  }
  const theme = THEMES.find((name) => name === data.theme);
  if (theme === undefined) {
    throw new Error("Réponse inattendue de l'API");
  }
  return {
    id: data.id,
    title: data.title,
    url: data.url,
    publishedAt: data.publishedAt,
    sourceId: data.sourceId,
    likes: data.likes,
    theme,
  };
}

/**
 * Vérifie qu'une valeur est un article complet.
 *
 * @param data - La valeur reçue de l'API.
 * @returns L'article, avec sa description et le nom de son média.
 * @remarks Réutilise `checkPreview` pour les champs communs avec la liste.
 * @throws Une erreur si la réponse n'a pas la forme attendue.
 */
function checkArticle(data: unknown): ArticleOutput {
  const preview = checkPreview(data);
  if (
    typeof data !== "object" ||
    data === null ||
    !("sourceName" in data) ||
    typeof data.sourceName !== "string" ||
    !("description" in data) ||
    typeof data.description !== "string" ||
    !("fetchedAt" in data) ||
    typeof data.fetchedAt !== "string"
  ) {
    throw new Error("Réponse inattendue de l'API");
  }
  return {
    ...preview,
    sourceName: data.sourceName,
    description: data.description,
    fetchedAt: data.fetchedAt,
  };
}

/**
 * Vérifie qu'une valeur est le résultat de lecture d'une source.
 *
 * @param data - La valeur reçue de l'API.
 * @returns Le résultat, sans le nombre d'articles ajoutés (la page ne l'affiche pas).
 * @throws Une erreur si la réponse n'a pas la forme attendue.
 */
function checkFetchResult(data: unknown): FetchResult {
  if (
    typeof data !== "object" ||
    data === null ||
    !("source" in data) ||
    typeof data.source !== "string" ||
    !("status" in data) ||
    (data.status !== "ok" && data.status !== "error") ||
    !("message" in data) ||
    typeof data.message !== "string"
  ) {
    throw new Error("Réponse inattendue de l'API");
  }
  return { source: data.source, status: data.status, message: data.message };
}

/**
 * Vérifie qu'une valeur est une source.
 *
 * @param data - La valeur reçue de l'API.
 * @returns La source, avec seulement les champs connus.
 * @throws Une erreur si la réponse n'a pas la forme attendue.
 */
function checkSource(data: unknown): SourceOutput {
  if (
    typeof data !== "object" ||
    data === null ||
    !("id" in data) ||
    !isId(data.id) ||
    !("name" in data) ||
    typeof data.name !== "string" ||
    !("feedUrl" in data) ||
    typeof data.feedUrl !== "string" ||
    !("active" in data) ||
    typeof data.active !== "boolean"
  ) {
    throw new Error("Réponse inattendue de l'API");
  }
  return { id: data.id, name: data.name, feedUrl: data.feedUrl, active: data.active };
}

// La page montre les articles de la semaine, jusqu'au maximum accepté par l'API.
const DAYS = "7";
const LIMIT = "1000";

/**
 * Demande les articles des 7 derniers jours.
 *
 * @param filters - Le thème et/ou la source à garder.
 * @returns Les articles, du plus récent au plus ancien, 1000 au maximum.
 * @remarks
 * Un filtre absent n'est pas ajouté à l'adresse.
 * Ne relit pas les flux RSS : il faut appeler `fetchFeeds` avant.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 *
 * @example
 * ```ts
 * await getArticles({ theme: "sport" }); // GET /articles?days=7&limit=1000&theme=sport
 * ```
 */
export async function getArticles(filters: ArticleFilters): Promise<ArticlePreviewOutput[]> {
  const params = new URLSearchParams({ days: DAYS, limit: LIMIT });
  if (filters.theme !== undefined) {
    params.set("theme", filters.theme);
  }
  if (filters.sourceId !== undefined) {
    params.set("sourceId", String(filters.sourceId));
  }
  return checkArray(await request("GET", `/articles?${params}`)).map(checkPreview);
}

/**
 * Demande la liste des sources.
 *
 * @returns Toutes les sources, même celles qui sont inactives.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 */
export async function getSources(): Promise<SourceOutput[]> {
  return checkArray(await request("GET", "/sources")).map(checkSource);
}

/**
 * Ajoute un like à un article.
 *
 * @param id - L'identifiant de l'article.
 * @returns L'article avec son nouveau nombre de likes.
 * @remarks
 * Effet de bord : modifie le compteur dans l'API.
 * Chaque appel ajoute un like : c'est `ArticleItem` qui limite à un like par navigateur.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 */
export async function likeArticle(id: ID): Promise<ArticlePreviewOutput> {
  return checkPreview(await request("POST", `/articles/${id}/like`));
}

/**
 * Retire un like à un article.
 *
 * @param id - L'identifiant de l'article.
 * @returns L'article avec son nouveau nombre de likes, jamais sous 0.
 * @remarks Effet de bord : modifie le compteur dans l'API.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 */
export async function unlikeArticle(id: ID): Promise<ArticlePreviewOutput> {
  return checkPreview(await request("DELETE", `/articles/${id}/like`));
}

/**
 * Demande un article complet, avec sa description.
 *
 * @param id - L'identifiant de l'article.
 * @returns L'article.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 */
export async function getArticle(id: ID): Promise<ArticleOutput> {
  return checkArticle(await request("GET", `/articles/${id}`));
}

/**
 * Demande à l'API de relire tous les flux RSS.
 *
 * @returns Le résultat de chaque source.
 * @remarks
 * Effet de bord : l'API enregistre les nouveaux articles. Cela prend quelques secondes.
 * Cas limite : un flux en panne ne lance pas d'erreur, son `status` vaut `"error"`.
 * @throws Une erreur si l'API est injoignable ou si sa réponse est incorrecte.
 */
export async function fetchFeeds(): Promise<FetchResult[]> {
  const report = await request("POST", "/fetch");
  if (typeof report !== "object" || report === null || !("sources" in report)) {
    throw new Error("Réponse inattendue de l'API");
  }
  return checkArray(report.sources).map(checkFetchResult);
}

/**
 * Transforme une erreur inconnue en phrase à afficher.
 *
 * @param error - La valeur reçue dans un `catch`.
 * @returns Le message de l'erreur, ou `"Erreur inconnue"` si ce n'est pas une `Error`.
 */
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Erreur inconnue";
}
