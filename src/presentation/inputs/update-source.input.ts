// Couche : PRÉSENTATION. Les données attendues par PATCH /sources/:id.

import { Transform } from "class-transformer";
import { IsBoolean, IsOptional, IsString, IsUrl, MinLength } from "class-validator";
import { UpdateSource } from "../../domain/source";
import { SOURCE_MESSAGES, trim, URL_OPTIONS } from "./source-rules";

/**
 * Corps de `PATCH /sources/:id`, avec ses règles.
 * @remarks Mêmes règles que pour la création, mais chaque champ est facultatif.
 */
// [COURS] "implements UpdateSource" : le Partial du domaine donne les "?" ci-dessous.
export class UpdateSourceInput implements UpdateSource {
  @IsOptional() // pas de vérification si le champ n'a pas été envoyé
  @Transform(trim)
  @IsString({ message: SOURCE_MESSAGES.nameType })
  @MinLength(2, { message: SOURCE_MESSAGES.nameLength })
  name?: string;

  @IsOptional()
  @IsUrl(URL_OPTIONS, { message: SOURCE_MESSAGES.feedUrl })
  feedUrl?: string;

  @IsOptional()
  @IsBoolean({ message: SOURCE_MESSAGES.active })
  active?: boolean;
}
