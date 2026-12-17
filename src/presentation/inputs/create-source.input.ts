// Couche : PRÉSENTATION. Les données attendues par POST /sources.

import { Transform } from "class-transformer";
import { IsBoolean, IsString, IsUrl, MinLength } from "class-validator";
import { CreateSource } from "../../domain/source";
import { SOURCE_MESSAGES, trim, URL_OPTIONS } from "./source-rules";

/**
 * Corps de `POST /sources`, avec ses règles.
 * @remarks Une classe et pas une interface : une interface n'existe plus à l'exécution.
 */
// [COURS] "implements CreateSource" : TypeScript vérifie que la classe suit bien le domaine.
export class CreateSourceInput implements CreateSource {
  // Un décorateur (@...) attache une règle à la propriété écrite juste en dessous.
  // "!" : la valeur n'est pas donnée ici, c'est plainToInstance qui la remplit.
  @Transform(trim)
  @IsString({ message: SOURCE_MESSAGES.nameType })
  @MinLength(2, { message: SOURCE_MESSAGES.nameLength })
  name!: string;

  @IsUrl(URL_OPTIONS, { message: SOURCE_MESSAGES.feedUrl })
  feedUrl!: string;

  @IsBoolean({ message: SOURCE_MESSAGES.active })
  active!: boolean;
}
