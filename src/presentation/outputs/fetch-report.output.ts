// Couche : PRÉSENTATION. La réponse de POST /fetch.

import { Expose, Type } from "class-transformer";
import { FetchReport, SourceReport } from "../../application/fetch-articles.use-case";
import { FeedStatus } from "../../domain/types";

/** Le résultat pour une source. */
export class SourceReportOutput implements SourceReport {
  @Expose()
  source!: string;

  @Expose()
  status!: FeedStatus;

  @Expose()
  added!: number;

  @Expose()
  message!: string;
}

/** Le nombre de flux lus correctement et en erreur. */
// [COURS] Record : la classe doit avoir une propriété par valeur de FeedStatus.
export class FeedCountOutput implements Record<FeedStatus, number> {
  @Expose()
  ok!: number;

  @Expose()
  error!: number;
}

/** Le bilan complet de la lecture des flux. */
export class FetchReportOutput implements FetchReport {
  // @Type indique quelle classe utiliser pour les objets placés à l'intérieur.
  @Expose()
  @Type(() => SourceReportOutput)
  sources!: SourceReportOutput[];

  @Expose()
  @Type(() => FeedCountOutput)
  feeds!: FeedCountOutput;
}
