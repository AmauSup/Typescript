// Couche : APPLICATION. L'action "retirer son like d'un article".

import { Article } from "../domain/article";
import { Repository } from "../domain/repository";
import { ID } from "../domain/types";

/** Retire un like à un article. */
export class UnlikeArticleUseCase {
  private articleRepository: Repository<Article>;

  /** @param articleRepository - Le stockage des articles. */
  constructor(articleRepository: Repository<Article>) {
    this.articleRepository = articleRepository;
  }

  /**
   * Diminue de 1 le nombre de likes, sans jamais descendre sous 0.
   *
   * @param id - L'identifiant de l'article.
   * @returns L'article avec son nouveau nombre de likes, ou `null` s'il n'existe pas.
   * @remarks Effet de bord : modifie l'article enregistré.
   */
  async execute(id: ID): Promise<Article | null> {
    const article = await this.articleRepository.findById(id);
    if (article === null) {
      return null;
    }
    return this.articleRepository.update(id, { likes: Math.max(0, article.likes - 1) });
  }
}
