// Couche : INFRASTRUCTURE. Lit un fichier XML du projet, pour une démo sans réseau.

import { readFile } from "node:fs/promises";
import { FeedReader, FeedResult } from "../domain/feed-reader";
import { Source } from "../domain/source";
import { loadFeed } from "./rss-parser";

/**
 * Lit toujours le même fichier, quelle que soit la source.
 * @remarks Les sources suivantes n'ajoutent donc rien : ce sont les mêmes url.
 */
// [COURS] Architecture : deuxième implémentation du même contrat, les use cases ne changent pas.
export class LocalFeedReader implements FeedReader {
  private filePath: string;

  /** @param filePath - Le chemin du fichier XML. */
  constructor(filePath: string) {
    this.filePath = filePath;
  }

  /**
   * Lit le fichier local à la place du flux de la source.
   *
   * @param source - La source. Son adresse n'est pas utilisée, seulement son id et son nom.
   * @returns Les articles du fichier, ou un résultat `"error"` si le fichier est introuvable.
   * @remarks
   * Ne lance pas d'erreur.
   * Les dates sont décalées pour que l'article le plus récent date de maintenant : la démo
   * fonctionne ainsi toujours avec le filtre « articles de la semaine ».
   */
  async read(source: Source): Promise<FeedResult> {
    const result = await loadFeed(source, () => readFile(this.filePath, "utf-8"));
    if (result.status === "error") {
      return result;
    }
    const newestTime = Math.max(...result.articles.map((item) => item.publishedAt.getTime()));
    const shift = Date.now() - newestTime;
    const articles = result.articles.map((item) => ({
      ...item,
      publishedAt: new Date(item.publishedAt.getTime() + shift),
    }));
    return { status: "ok", articles };
  }
}
