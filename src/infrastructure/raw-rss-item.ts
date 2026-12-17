// Couche : INFRASTRUCTURE. La forme d'un article dans un flux RSS, et sa vérification.

import { isRecord } from "../domain/type-guards";

/** Un élément `<item>` d'un flux RSS, avec les champs dont on a besoin. */
export interface RawRssItem {
  title: string;
  link: string;
  pubDate: string;
  /** Facultatif dans un flux RSS : à vérifier avant de l'utiliser. */
  description?: unknown;
  /** Facultatif : un texte, ou un tableau de textes s'il y a plusieurs catégories. */
  category?: unknown;
}

/**
 * Vérifie qu'une valeur inconnue est un `<item>` utilisable.
 *
 * @param value - La valeur lue dans le flux.
 * @returns `true` si le titre, le lien et une date lisible sont présents.
 * @remarks La description et la catégorie ne sont pas vérifiées, car elles sont facultatives.
 *
 * @example
 * ```ts
 * const items: unknown[] = [{ title: "Titre", link: "https://...", pubDate: "..." }, 42];
 * const valid = items.filter(isRawRssItem); // valid est de type RawRssItem[]
 * ```
 */
// [COURS] Type guard : après cette vérification, TypeScript connaît title, link et pubDate.
export function isRawRssItem(value: unknown): value is RawRssItem {
  return (
    isRecord(value) &&
    // [COURS] Narrowing : typeof vérifie chaque propriété, car elles sont encore unknown.
    typeof value.title === "string" &&
    typeof value.link === "string" &&
    typeof value.pubDate === "string" &&
    !Number.isNaN(Date.parse(value.pubDate))
  );
}
