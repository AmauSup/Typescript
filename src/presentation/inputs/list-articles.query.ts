// Couche : PRÉSENTATION. Les paramètres d'url acceptés par GET /articles.

import { Type } from "class-transformer";
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from "class-validator";
import { ListArticlesOptions } from "../../domain/article";
import { Theme, THEMES } from "../../domain/types";

/** Paramètres de `GET /articles`, par exemple `?theme=sport&sourceId=2&days=7&limit=10`. */
export class ListArticlesQuery implements ListArticlesOptions {
  /** Garde seulement les articles de ce thème. Facultatif. */
  @IsOptional()
  @IsIn(THEMES, { message: `theme doit être une de ces valeurs : ${THEMES.join(", ")}` })
  theme?: Theme;

  /** Garde seulement les articles de cette source. Facultatif. */
  @IsOptional()
  @IsString({ message: "sourceId doit être donné une seule fois" })
  @IsNotEmpty({ message: "sourceId ne peut pas être vide" })
  sourceId?: string;

  /** Nombre maximum d'articles, entre 1 et 1000. Facultatif. */
  // Dans une url, tout est du texte : @Type transforme "10" en 10 avant la vérification.
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: "limit doit être un nombre entier" })
  @Min(1, { message: "limit doit être au moins 1" })
  @Max(1000, { message: "limit doit être au plus 1000" })
  limit?: number;

  /** Garde les articles publiés depuis ce nombre de jours, entre 1 et 30. Facultatif. */
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: "days doit être un nombre entier" })
  @Min(1, { message: "days doit être au moins 1" })
  @Max(30, { message: "days doit être au plus 30" })
  days?: number;
}
