// Couche : PRÉSENTATION. Une source dans les réponses de l'API.

import { Expose } from "class-transformer";
import { Source } from "../../domain/source";
import { ID } from "../../domain/types";

/** Une source, telle que l'API la montre. */
export class SourceOutput implements Source {
  @Expose()
  id!: ID;

  @Expose()
  name!: string;

  @Expose()
  feedUrl!: string;

  @Expose()
  active!: boolean;
}
