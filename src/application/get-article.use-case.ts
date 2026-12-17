// Couche : APPLICATION. L'action "lire un article".

import { Article, ArticleWithSource } from "../domain/article";
import { Repository } from "../domain/repository";
import { Source } from "../domain/source";
import { ID } from "../domain/types";

/** Donne un article complet, avec le nom de son média. */
export class GetArticleUseCase {
  private articleRepository: Repository<Article>;
  private sourceRepository: Repository<Source>;

  /**
   * @param articleRepository - Le stockage des articles.
   * @param sourceRepository - Le stockage des sources.
   */
  constructor(articleRepository: Repository<Article>, sourceRepository: Repository<Source>) {
    this.articleRepository = articleRepository;
    this.sourceRepository = sourceRepository;
  }

  /**
   * Cherche un article et ajoute le nom de son média.
   *
   * @param id - L'identifiant de l'article.
   * @returns L'article avec le nom de son média, ou `null` s'il n'existe pas.
   * @remarks
   * Ne modifie aucune donnée.
   * Cas limite : si la source n'existe plus, `sourceName` vaut `"Source inconnue"`.
   */
  async execute(id: ID): Promise<ArticleWithSource | null> {
    const article = await this.articleRepository.findById(id);
    if (article === null) {
      return null;
    }

    const source = await this.sourceRepository.findById(article.sourceId);
    const sourceName = source === null ? "Source inconnue" : source.name;

    // [COURS] Intersection : le résultat a tout de Article ET sourceName.
    return { ...article, sourceName };
  }
}
