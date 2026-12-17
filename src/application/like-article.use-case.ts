// Couche : APPLICATION. L'action "aimer un article".

import { Article } from "../domain/article";
import { Repository } from "../domain/repository";
import { ID } from "../domain/types";

/** Ajoute un like à un article. */
export class LikeArticleUseCase {
  private articleRepository: Repository<Article>;

  /** @param articleRepository - Le stockage des articles. */
  constructor(articleRepository: Repository<Article>) {
    this.articleRepository = articleRepository;
  }

  /**
   * Augmente de 1 le nombre de likes.
   *
   * @param id - L'identifiant de l'article.
   * @returns L'article avec son nouveau nombre de likes, ou `null` s'il n'existe pas.
   * @remarks
   * Effet de bord : modifie l'article enregistré.
   * Cas limite : sans comptes utilisateurs, l'API ne sait pas qui aime. C'est la page web qui
   * limite à un like par article et par navigateur.
   */
  async execute(id: ID): Promise<Article | null> {
    const article = await this.articleRepository.findById(id);
    if (article === null) {
      return null;
    }
    // [COURS] Partial : on modifie un seul champ, les autres gardent leur valeur.
    return this.articleRepository.update(id, { likes: article.likes + 1 });
  }
}
