// Couche : INFRASTRUCTURE. Transforme le texte XML d'un flux RSS en articles du domaine.

import { XMLParser } from "fast-xml-parser";
import { CreateArticle } from "../domain/article";
import { FeedResult } from "../domain/feed-reader";
import { Source } from "../domain/source";
import { isRecord } from "../domain/type-guards";
import { detectTheme } from "./detect-theme";
import { isRawRssItem, RawRssItem } from "./raw-rss-item";

// parseTagValue: false = tout reste en texte (un titre "2027" ne devient pas un nombre).
// htmlEntities: true = décode les caractères spéciaux comme &#8217; (apostrophe).
const parser = new XMLParser({ parseTagValue: false, htmlEntities: true });

/**
 * Va chercher les `<item>` dans `<rss><channel><item>...</item></channel></rss>`.
 *
 * @param xml - Le texte du flux.
 * @returns Les éléments trouvés, pas encore vérifiés.
 * @throws Une erreur si le texte n'est pas un flux RSS, ou si le flux est vide.
 */
function extractItems(xml: string): unknown[] {
  // [COURS] unknown : le contenu vient de l'extérieur, on ne lui fait pas confiance.
  const parsed: unknown = parser.parse(xml);

  // [COURS] Narrowing : l'opérateur "in" vérifie que la propriété existe.
  if (!isRecord(parsed) || !("rss" in parsed) || !isRecord(parsed.rss)) {
    throw new Error("Le contenu reçu n'est pas un flux RSS");
  }
  const channel = parsed.rss.channel;
  if (!isRecord(channel)) {
    throw new Error("Le flux RSS est vide");
  }

  // Plusieurs <item> donnent un tableau, un seul donne un objet : on renvoie toujours un tableau.
  // [COURS] Narrowing : Array.isArray
  return Array.isArray(channel.item) ? channel.item : [channel.item];
}

function toCreateArticle(item: RawRssItem, source: Source): CreateArticle {
  return {
    sourceId: source.id,
    title: item.title,
    url: item.link,
    description: typeof item.description === "string" ? item.description : "",
    theme: detectTheme(item),
    publishedAt: new Date(item.pubDate),
  };
}

/**
 * Transforme un flux RSS en articles.
 *
 * @param xml - Le texte du flux.
 * @param source - La source d'où vient le flux.
 * @returns Les articles lisibles.
 * @remarks Un élément sans titre, sans lien ou sans date lisible est ignoré, sans erreur.
 * @throws Une erreur si le texte n'est pas un flux RSS, ou si le flux est vide.
 */
export function parseRss(xml: string, source: Source): CreateArticle[] {
  // [COURS] Type guard utilisé dans filter : on passe de unknown[] à RawRssItem[].
  const items = extractItems(xml).filter(isRawRssItem);
  return items.map((item) => toCreateArticle(item, source));
}

/**
 * Charge un flux et en fait un résultat, réussi ou non.
 *
 * @param source - La source à lire.
 * @param loadXml - La fonction qui va chercher le texte XML (sur Internet, dans un fichier...).
 * @returns Les articles, ou le message d'erreur.
 * @remarks
 * Ne lance pas d'erreur : celles de `loadXml` et de `parseRss` deviennent un résultat `"error"`.
 * Évite de répéter cette gestion d'erreur dans chaque `FeedReader`.
 *
 * @example
 * ```ts
 * const result = await loadFeed(source, () => readFile("samples/sample-feed.xml", "utf-8"));
 * ```
 */
export async function loadFeed(
  source: Source,
  loadXml: () => Promise<string>,
): Promise<FeedResult> {
  try {
    const xml = await loadXml();
    return { status: "ok", articles: parseRss(xml, source) };
  } catch (error: unknown) {
    // [COURS] Narrowing : instanceof vérifie que c'est une Error avant de lire "message".
    const message = error instanceof Error ? error.message : "Erreur inconnue";
    return { status: "error", source: source.name, message };
  }
}
