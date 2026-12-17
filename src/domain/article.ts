// Couche : DOMAINE. Ce qu'est un article dans LazyNews.

import { ID, Theme } from "./types";

/** Un article enregistré dans l'application. */
// [COURS] Interface : le contrat métier, un objet avec des propriétés nommées.
export interface Article {
  /** Identifiant généré par le back. */
  id: ID;
  /** Identifiant de la source (le média) d'où vient l'article. */
  sourceId: ID;
  title: string;
  /** Adresse de l'article. Deux articles ne peuvent pas avoir la même. */
  url: string;
  /** Résumé fourni par le média, vide s'il n'y en a pas. */
  description: string;
  /** Thème deviné à partir du flux RSS. */
  theme: Theme;
  /** Nombre de likes, 0 au départ. */
  likes: number;
  /** Date de publication par le média. */
  publishedAt: Date;
  /** Date à laquelle LazyNews a récupéré l'article. */
  fetchedAt: Date;
}

/** Un article accompagné du nom de son média. */
// [COURS] Intersection : il faut toutes les propriétés d'Article ET sourceName.
export type ArticleWithSource = Article & { sourceName: string };

/** Un article lu dans un flux, pas encore enregistré. */
// [COURS] Omit : Article sans les champs que le back remplit lui-même.
export type CreateArticle = Omit<Article, "id" | "fetchedAt" | "likes">;

/** La version courte d'un article, pour les listes. */
// [COURS] Pick : on garde seulement quelques propriétés d'Article.
export type ArticlePreview = Pick<
  Article,
  "id" | "title" | "url" | "publishedAt" | "sourceId" | "theme" | "likes"
>;

/** Les critères pour choisir des articles. Un critère absent n'est pas appliqué. */
// [COURS] Partial + Pick : on prend deux champs d'Article et on les rend facultatifs.
export type ArticleFilters = Partial<Pick<Article, "theme" | "sourceId">>;

/** Tout ce qu'on peut demander pour la liste des articles. */
// [COURS] Interface avec extends : les critères d'ArticleFilters, plus deux propriétés.
export interface ListArticlesOptions extends ArticleFilters {
  /** Nombre maximum d'articles. */
  limit?: number;
  /** Garde les articles publiés depuis ce nombre de jours. Sans valeur : toutes les dates. */
  days?: number;
}
