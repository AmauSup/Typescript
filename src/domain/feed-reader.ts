// Couche : DOMAINE. Le contrat de lecture d'un flux, et la forme de son résultat.

import { CreateArticle } from "./article";
import { Source } from "./source";

/**
 * Résultat de la lecture d'un flux : réussite avec des articles, ou échec avec un message.
 *
 * @example
 * ```ts
 * if (result.status === "ok") {
 *   console.log(result.articles.length); // "articles" existe seulement dans ce cas
 * } else {
 *   console.log(result.message);
 * }
 * ```
 */
// [COURS] Union discriminée : "status" permet de savoir dans lequel des deux cas on est.
export type FeedResult =
  | { status: "ok"; articles: CreateArticle[] }
  | { status: "error"; source: string; message: string };

/** Contrat pour lire le flux d'une source. */
export interface FeedReader {
  /**
   * Lit le flux d'une source.
   *
   * @param source - La source à lire.
   * @returns Les articles lus, ou une description de l'erreur.
   * @remarks
   * Ne lance pas d'erreur : un flux en panne donne un résultat `"error"`.
   * N'enregistre rien : c'est le rôle de `FetchArticlesUseCase`.
   */
  read(source: Source): Promise<FeedResult>;
}
