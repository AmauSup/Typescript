// Couche : PRÉSENTATION. Un article dans la réponse de GET /articles.

import { Expose, Transform } from "class-transformer";
import { ArticlePreview } from "../../domain/article";
import { ID, Theme } from "../../domain/types";
import { toIsoDate } from "./to-iso-date";

/** Version courte d'un article. Seuls les champs `@Expose()` sont envoyés. */
// [COURS] Omit : mêmes champs que ArticlePreview, sauf la date, qui devient un texte ici.
export class ArticlePreviewOutput implements Omit<ArticlePreview, "publishedAt"> {
  @Expose()
  id!: ID;

  @Expose()
  title!: string;

  @Expose()
  url!: string;

  @Expose()
  sourceId!: ID;

  @Expose()
  theme!: Theme;

  @Expose()
  likes!: number;

  /** Date au format ISO. */
  @Expose()
  @Transform(toIsoDate)
  publishedAt!: string;
}
