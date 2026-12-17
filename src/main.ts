// Doit rester en première ligne : class-transformer en a besoin pour les décorateurs.
import "reflect-metadata";

// Hors couches. Le point de départ, le SEUL fichier qui connaît toutes les couches.

import { AddSourceUseCase } from "./application/add-source.use-case";
import { FetchArticlesUseCase } from "./application/fetch-articles.use-case";
import { GetArticleUseCase } from "./application/get-article.use-case";
import { LikeArticleUseCase } from "./application/like-article.use-case";
import { ListArticlesUseCase } from "./application/list-articles.use-case";
import { ListSourcesUseCase } from "./application/list-sources.use-case";
import { UnlikeArticleUseCase } from "./application/unlike-article.use-case";
import { UpdateSourceUseCase } from "./application/update-source.use-case";
import { Article } from "./domain/article";
import { FeedReader } from "./domain/feed-reader";
import { Source } from "./domain/source";
import { InMemoryRepository } from "./infrastructure/in-memory-repository";
import { INITIAL_SOURCES } from "./infrastructure/initial-sources";
import { LocalFeedReader } from "./infrastructure/local-feed-reader";
import { RssFeedReader } from "./infrastructure/rss-feed-reader";
import { createApp } from "./presentation/app";

// [COURS] Types primitifs : number et boolean.
const port: number = Number(process.env.PORT ?? 3000);
const useLocalFeed: boolean = process.env.USE_LOCAL_FEED === "true";

// 1. On crée les outils de l'infrastructure.
// [COURS] Générique : la même classe sert pour les articles et pour les sources.
const articleRepository = new InMemoryRepository<Article>();
const sourceRepository = new InMemoryRepository<Source>(INITIAL_SOURCES);
const feedReader: FeedReader = useLocalFeed
  ? new LocalFeedReader("samples/sample-feed.xml")
  : new RssFeedReader();

// 2. [COURS] Injection par le constructeur : on donne les outils aux use cases.
const app = createApp({
  fetchArticles: new FetchArticlesUseCase(articleRepository, sourceRepository, feedReader),
  listArticles: new ListArticlesUseCase(articleRepository),
  getArticle: new GetArticleUseCase(articleRepository, sourceRepository),
  likeArticle: new LikeArticleUseCase(articleRepository),
  unlikeArticle: new UnlikeArticleUseCase(articleRepository),
  listSources: new ListSourcesUseCase(sourceRepository),
  addSource: new AddSourceUseCase(sourceRepository),
  updateSource: new UpdateSourceUseCase(sourceRepository),
});

// 3. On démarre le serveur. Express donne une erreur ici si le port est déjà pris.
app.listen(port, (error) => {
  if (error) {
    console.error(`Impossible de démarrer : ${error.message}`);
    process.exit(1);
  }
  const mode: string = useLocalFeed ? "fichier d'exemple" : "vrais flux RSS";
  console.log(`LazyNews écoute sur http://localhost:${port} (${mode})`);
});
