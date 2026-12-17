// Front (dossier web) : le composant principal de la page.
// Rôle : afficher la liste des articles, les filtres et le bouton qui lit les flux RSS.
// Notions du cours : tableaux, boolean, union avec null.

import { useEffect, useState } from "react";
import type { ArticleFilters } from "../src/domain/article";
import type { ArticlePreviewOutput } from "../src/presentation/outputs/article-preview.output";
import type { SourceOutput } from "../src/presentation/outputs/source.output";
import { FetchResult, fetchFeeds, getArticles, getErrorMessage, getSources } from "./api";
import { ArticleItem } from "./ArticleItem";
import { FilterBar } from "./FilterBar";

/**
 * Le composant principal : filtres, liste des articles et bouton de mise à jour.
 *
 * @returns La page complète.
 * @remarks Relit les flux RSS à l'ouverture et à chaque changement de filtre.
 */
export function App() {
  // useState garde une valeur en mémoire. Quand elle change, React redessine la page.
  // [COURS] Générique : useState<ArticlePreviewOutput[]> précise le type de la valeur gardée.
  const [articles, setArticles] = useState<ArticlePreviewOutput[]>([]);
  const [sources, setSources] = useState<SourceOutput[]>([]);
  const [filters, setFilters] = useState<ArticleFilters>({});
  const [results, setResults] = useState<FetchResult[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  /**
   * Relit les flux RSS, puis affiche les articles qui correspondent aux filtres.
   *
   * @remarks
   * Effet de bord : change l'état du composant, donc React redessine la page.
   * Ne lance pas d'erreur : le message est affiché dans la page.
   */
  async function load(): Promise<void> {
    setLoading(true);
    setErrorMessage(null);
    try {
      setResults(await fetchFeeds());
      setSources(await getSources());
      setArticles(await getArticles(filters));
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
    }
    setLoading(false);
  }

  // useEffect avec [filters] : ce code s'exécute à l'ouverture de la page,
  // puis à chaque changement de filtre.
  useEffect(() => {
    load();
  }, [filters]);

  /**
   * Remplace un article de la liste, par exemple après un like.
   *
   * @param updated - La nouvelle version de l'article. Son `id` sert à trouver l'ancienne.
   * @remarks Évite de recharger toute la liste.
   */
  function replaceArticle(updated: ArticlePreviewOutput): void {
    setArticles((current) =>
      current.map((article) => (article.id === updated.id ? updated : article)),
    );
  }

  const hasFilter: boolean = filters.theme !== undefined || filters.sourceId !== undefined;

  return (
    <main>
      <header>
        <h1>LazyNews</h1>
        <button className="refresh" onClick={() => load()} disabled={loading}>
          {loading ? "Chargement…" : "Récupérer les articles"}
        </button>
      </header>

      <FilterBar filters={filters} sources={sources} disabled={loading} onChange={setFilters} />

      {errorMessage !== null && (
        <p className="error" role="alert">
          {errorMessage}
        </p>
      )}

      {results.length > 0 && (
        <ul className="results">
          {results.map((result) => (
            <li key={result.source} className={result.status}>
              <strong>{result.source}</strong> {result.message}
            </li>
          ))}
        </ul>
      )}

      {!loading && errorMessage === null && articles.length === 0 && (
        <p className="empty">
          {hasFilter
            ? "Aucun article ne correspond à ces filtres."
            : "Aucun article pour l'instant. Clique sur « Récupérer les articles »."}
        </p>
      )}

      {articles.length > 0 && (
        <p className="total">
          {articles.length} article{articles.length > 1 && "s"} sur les 7 derniers jours
        </p>
      )}

      {/* Pendant le chargement, l'ancienne liste est grisée (voir aria-busy dans style.css). */}
      <ul className="articles" aria-busy={loading}>
        {articles.map((article) => (
          <ArticleItem key={article.id} preview={article} onLikeChanged={replaceArticle} />
        ))}
      </ul>
    </main>
  );
}
