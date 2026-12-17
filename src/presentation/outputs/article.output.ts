// Couche : PRÉSENTATION. La réponse de GET /articles/:id.

import { Expose, Transform } from "class-transformer";
import { ArticlePreviewOutput } from "./article-preview.output";
import { toIsoDate } from "./to-iso-date";

/** Version complète d'un article, avec sa description et le nom de son média. */
// "extends" : on reprend les champs de la version courte, sans les réécrire.
export class ArticleOutput extends ArticlePreviewOutput {
  @Expose()
  description!: string;

  @Expose()
  sourceName!: string;

  /** Date au format ISO. */
  @Expose()
  @Transform(toIsoDate)
  fetchedAt!: string;
}
