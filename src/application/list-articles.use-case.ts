// Couche : APPLICATION. L'action "voir la liste des articles".

import { Article, ArticleFilters, ArticlePreview, ListArticlesOptions } from "../domain/article";
import { Repository } from "../domain/repository";
import { isSameId } from "../domain/types";

const DEFAULT_LIMIT = 20;
const DAY_MS = 24 * 60 * 60 * 1000; // un jour en millisecondes

/** Donne les articles les plus récents. */
export class ListArticlesUseCase {
  private articleRepository: Repository<Article>;

  /** @param articleRepository - Le stockage des articles. */
  constructor(articleRepository: Repository<Article>) {
    this.articleRepository = articleRepository;
  }

  /**
   * Donne les derniers articles publiés, filtrés par thème et/ou par source.
   *
   * @param options - Les critères, qui doivent tous être respectés, et le nombre maximum
   * d'articles (20 si rien n'est précisé).
   * @returns Les articles, du plus récent au plus ancien. Le tableau est vide s'il n'y en a aucun.
   * @remarks
   * Ne modifie aucune donnée et ne lit pas les flux : il faut d'abord appeler
   * `FetchArticlesUseCase`.
   * Le tri se fait sur la date de publication, pas sur la date de récupération.
   * Cas limite : une source inconnue donne un tableau vide, pas une erreur.
   *
   * @example
   * ```ts
   * await listArticles.execute({ theme: "sport", sourceId: 2, limit: 10, days: 7 });
   * ```
   */
  // [COURS] Types structurés : ArticlePreview[] est un tableau d'objets.
  async execute(options: ListArticlesOptions = {}): Promise<ArticlePreview[]> {
    const { limit = DEFAULT_LIMIT, days } = options;
    const allArticles = await this.articleRepository.findAll();
    const oldestTime = days === undefined ? 0 : Date.now() - days * DAY_MS;
    const articles = allArticles.filter(
      (article) => this.matches(article, options) && article.publishedAt.getTime() >= oldestTime,
    );
    // Résultat positif : b est plus récent que a, donc b passe devant.
    articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    return articles.slice(0, limit);
  }

  /**
   * Vérifie qu'un article respecte les critères.
   *
   * @param article - L'article à vérifier.
   * @param filters - Les critères.
   * @returns `true` si tous les critères donnés sont respectés.
   * @remarks Un critère absent (`undefined`) est ignoré.
   */
  private matches(article: Article, filters: ArticleFilters): boolean {
    const themeMatches = filters.theme === undefined || article.theme === filters.theme;
    const sourceMatches =
      filters.sourceId === undefined || isSameId(article.sourceId, filters.sourceId);
    return themeMatches && sourceMatches;
  }
}
