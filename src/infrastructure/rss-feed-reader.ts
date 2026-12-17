// Couche : INFRASTRUCTURE. Lit un vrai flux RSS sur Internet.

import { CreateArticle } from "../domain/article";
import { FeedReader, FeedResult } from "../domain/feed-reader";
import { Source } from "../domain/source";
import { loadFeed } from "./rss-parser";

const TIMEOUT_MS = 10_000;

/**
 * Télécharge le texte d'une page.
 *
 * @param url - L'adresse à lire.
 * @returns Le contenu de la page.
 * @throws Une erreur si le site est injoignable, dépasse 10 secondes ou répond avec un code d'échec.
 */
async function download(url: string): Promise<string> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) {
    throw new Error(`Le site a répondu avec le code ${response.status}`);
  }
  return response.text();
}

/**
 * Lit les flux RSS sur Internet.
 * @remarks Abandonne si le site ne répond pas en 10 secondes.
 */
// [COURS] Architecture : l'infrastructure implémente le contrat défini par le domaine.
export class RssFeedReader implements FeedReader {
  /**
   * Télécharge et lit le flux principal d'une source, puis ses rubriques.
   *
   * @param source - La source à lire.
   * @returns Les articles lus, ou un résultat `"error"` avec le message.
   * @remarks
   * Ne lance pas d'erreur : celles de `download` sont transformées en résultat `"error"`.
   * Un même article peut apparaître dans plusieurs rubriques : le use case retire les doublons.
   */
  async read(source: Source): Promise<FeedResult> {
    const result = await loadFeed(source, () => download(source.feedUrl));
    if (result.status === "error") {
      return result;
    }
    const sectionArticles = await this.readSections(source);
    return { status: "ok", articles: [...result.articles, ...sectionArticles] };
  }

  /**
   * Lit toutes les rubriques d'une source en même temps.
   *
   * @param source - La source à lire.
   * @returns Les articles de toutes les rubriques, ou un tableau vide s'il n'y a pas de rubrique.
   * @remarks Une rubrique en erreur est ignorée, avec un avertissement dans le terminal.
   */
  private async readSections(source: Source): Promise<CreateArticle[]> {
    const urls = source.sectionUrls ?? [];
    // Promise.all lance tous les téléchargements ensemble : c'est plus rapide qu'un par un.
    const results = await Promise.all(urls.map((url) => loadFeed(source, () => download(url))));

    const articles: CreateArticle[] = [];
    results.forEach((result, index) => {
      if (result.status === "ok") {
        articles.push(...result.articles);
      } else {
        console.warn(`Rubrique ignorée : ${urls[index]} (${result.message})`);
      }
    });
    return articles;
  }
}
