// Couche : APPLICATION. L'action "lire les flux et enregistrer les nouveaux articles".

import { Article, CreateArticle } from "../domain/article";
import { FeedReader, FeedResult } from "../domain/feed-reader";
import { Repository } from "../domain/repository";
import { Source } from "../domain/source";
import { FeedStatus } from "../domain/types";

/** Ce qui s'est passé pour une source. */
export interface SourceReport {
  /** Nom du média. */
  source: string;
  status: FeedStatus;
  /** Nombre d'articles ajoutés. */
  // [COURS] Type primitif : number
  added: number;
  message: string;
}

/** Bilan complet de la lecture des flux. */
export interface FetchReport {
  sources: SourceReport[];
  /** Nombre de flux lus correctement et nombre de flux en erreur. */
  // [COURS] Record : un objet avec une clé par valeur de FeedStatus, ici { ok: ..., error: ... }.
  feeds: Record<FeedStatus, number>;
}

/** Lit tous les flux actifs et enregistre les nouveaux articles. */
export class FetchArticlesUseCase {
  // [COURS] Architecture : on dépend des interfaces du domaine, jamais des classes de l'infra.
  private articleRepository: Repository<Article>;
  private sourceRepository: Repository<Source>;
  private feedReader: FeedReader;

  /**
   * @param articleRepository - Le stockage des articles.
   * @param sourceRepository - Le stockage des sources.
   * @param feedReader - L'outil qui lit un flux.
   */
  // [COURS] Injection par le constructeur : on reçoit les outils, on ne les crée pas ici.
  constructor(
    articleRepository: Repository<Article>,
    sourceRepository: Repository<Source>,
    feedReader: FeedReader,
  ) {
    this.articleRepository = articleRepository;
    this.sourceRepository = sourceRepository;
    this.feedReader = feedReader;
  }

  /**
   * Lit les flux actifs un par un et enregistre les nouveaux articles.
   *
   * @returns Le bilan par source, et le nombre de flux réussis ou en erreur.
   * @remarks
   * Effet de bord : ajoute des articles dans le stockage.
   * Règle : un article dont l'url est déjà connue n'est pas enregistré une deuxième fois.
   * Cas limites : les sources inactives sont ignorées, et un flux en erreur n'empêche pas de lire
   * les suivants.
   *
   * @example
   * ```ts
   * const report = await fetchArticles.execute();
   * console.log(report.feeds.error); // nombre de flux en panne
   * ```
   */
  async execute(): Promise<FetchReport> {
    const sources = await this.sourceRepository.findAll();
    const activeSources = sources.filter((source) => source.active);
    const report: FetchReport = { sources: [], feeds: { ok: 0, error: 0 } };

    for (const source of activeSources) {
      const result = await this.feedReader.read(source);
      report.sources.push(await this.handleResult(source, result));
      report.feeds[result.status] += 1;
    }

    return report;
  }

  /**
   * Transforme le résultat d'une lecture en ligne de bilan.
   *
   * @param source - La source qui a été lue.
   * @param result - Le résultat de la lecture.
   * @returns La ligne de bilan de cette source.
   * @remarks Effet de bord : enregistre les nouveaux articles si la lecture a réussi.
   */
  private async handleResult(source: Source, result: FeedResult): Promise<SourceReport> {
    // [COURS] Narrowing sur une union discriminée : dans chaque "case", TypeScript sait
    // quelles propriétés existent ("articles" ou "message").
    switch (result.status) {
      case "ok": {
        const added = await this.saveNewArticles(result.articles);
        return { source: source.name, status: "ok", added, message: "Flux lu correctement" };
      }
      case "error":
        return { source: result.source, status: "error", added: 0, message: result.message };
      default: {
        // [COURS] never : tous les cas sont traités, il ne reste aucune valeur possible.
        // Si on ajoute un cas à FeedResult sans le traiter ici, cette ligne devient une erreur.
        const impossible: never = result;
        return impossible;
      }
    }
  }

  /**
   * Applique la règle métier : ne pas enregistrer deux fois le même article (même url).
   *
   * @param articles - Les articles lus dans un flux.
   * @returns Le nombre d'articles ajoutés, 0 s'ils étaient tous connus.
   * @remarks Repère aussi les doublons à l'intérieur d'un même flux.
   */
  private async saveNewArticles(articles: CreateArticle[]): Promise<number> {
    const savedArticles = await this.articleRepository.findAll();
    const knownUrls: string[] = savedArticles.map((article) => article.url);
    let added = 0;

    for (const article of articles) {
      if (!knownUrls.includes(article.url)) {
        // Ces trois champs sont remplis ici, par le back.
        const generated = { id: crypto.randomUUID(), fetchedAt: new Date(), likes: 0 };
        await this.articleRepository.save({ ...article, ...generated });
        knownUrls.push(article.url);
        added += 1;
      }
    }

    return added;
  }
}
