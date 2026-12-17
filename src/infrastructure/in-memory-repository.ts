// Couche : INFRASTRUCTURE. Le stockage en mémoire, dans un simple tableau.

import { Repository } from "../domain/repository";
import { ID, isSameId } from "../domain/types";

/**
 * Stocke des éléments en mémoire.
 *
 * @typeParam T - Le type des éléments. Il doit avoir une propriété `id`.
 * @remarks Tout est perdu quand le programme s'arrête.
 *
 * @example
 * ```ts
 * const articles = new InMemoryRepository<Article>();
 * const sources = new InMemoryRepository<Source>([firstSource]);
 * ```
 */
// [COURS] Générique avec contrainte : T est libre, À CONDITION d'avoir un id.
// Sans "extends { id: ID }", TypeScript refuserait d'écrire "item.id".
export class InMemoryRepository<T extends { id: ID }> implements Repository<T> {
  private items: T[];

  /** @param initialItems - Les éléments présents au départ. */
  constructor(initialItems: T[] = []) {
    this.items = [...initialItems];
  }

  /**
   * Donne tous les éléments, dans l'ordre d'ajout.
   *
   * @returns Une copie du tableau, vide s'il n'y a rien.
   * @remarks Trier ou vider le tableau reçu ne change pas le stockage.
   */
  async findAll(): Promise<T[]> {
    // On renvoie une copie : trier le résultat ne change pas notre tableau.
    return [...this.items];
  }

  /**
   * Cherche un élément par son identifiant.
   *
   * @param id - L'identifiant cherché. `1` et `"1"` désignent le même élément.
   * @returns L'élément, ou `null` s'il n'existe pas.
   * @remarks Ne modifie aucune donnée.
   */
  async findById(id: ID): Promise<T | null> {
    return this.items[this.findIndex(id)] ?? null;
  }

  /**
   * Ajoute un élément à la fin du tableau.
   *
   * @param item - L'élément complet, avec un id unique.
   * @returns Le même élément.
   * @remarks Cas limite : si l'id existe déjà, l'élément est quand même ajouté en double.
   */
  async save(item: T): Promise<T> {
    this.items.push(item);
    return item;
  }

  /**
   * Modifie certains champs d'un élément.
   *
   * @param id - L'identifiant de l'élément à modifier.
   * @param changes - Les champs à changer. Les autres gardent leur valeur.
   * @returns L'élément modifié, ou `null` s'il n'existe pas.
   * @remarks
   * L'id d'origine est toujours conservé, même si `changes` en contient un.
   * Cas limite : un champ qui vaut `undefined` dans `changes` efface l'ancienne valeur.
   */
  // [COURS] Partial<T> : seulement certains champs de T.
  async update(id: ID, changes: Partial<T>): Promise<T | null> {
    const index = this.findIndex(id);
    const item = this.items[index];
    if (item === undefined) {
      return null;
    }
    // Les changements écrasent les anciens champs, puis on remet l'id d'origine.
    const updated: T = { ...item, ...changes, id: item.id };
    this.items[index] = updated;
    return updated;
  }

  /**
   * Cherche la position d'un élément dans le tableau.
   *
   * @param id - L'identifiant cherché.
   * @returns La position, ou `-1` si l'élément n'existe pas.
   */
  private findIndex(id: ID): number {
    return this.items.findIndex((item) => isSameId(item.id, id));
  }
}
