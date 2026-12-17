// Couche : DOMAINE. Le contrat de stockage : ce qu'on peut faire, pas comment c'est fait.

import { ID } from "./types";

/**
 * Contrat pour stocker et retrouver des éléments.
 *
 * @typeParam T - Le type des éléments stockés, par exemple `Article` ou `Source`.
 *
 * @example
 * ```ts
 * const sources: Repository<Source> = new InMemoryRepository<Source>();
 * const all = await sources.findAll(); // all est de type Source[]
 * ```
 */
// [COURS] Générique : T est remplacé par Article ou Source au moment de l'utilisation.
export interface Repository<T> {
  /**
   * Donne tous les éléments.
   *
   * @returns Un tableau, vide s'il n'y a rien.
   * @remarks Ne modifie aucune donnée. L'ordre n'est pas garanti : c'est au use case de trier.
   */
  findAll(): Promise<T[]>;

  /**
   * Cherche un élément par son identifiant.
   *
   * @param id - L'identifiant de l'élément cherché.
   * @returns L'élément, ou `null` s'il n'existe pas.
   * @remarks Ne modifie aucune donnée. Un id absent n'est pas une erreur : on renvoie `null`.
   */
  findById(id: ID): Promise<T | null>;

  /**
   * Ajoute un nouvel élément.
   *
   * @param item - L'élément complet, avec son id.
   * @returns L'élément enregistré.
   * @remarks
   * Ne vérifie pas si l'id existe déjà : c'est à l'appelant de donner un id unique.
   * Pour modifier un élément existant, utiliser `update`.
   */
  save(item: T): Promise<T>;

  /**
   * Modifie certains champs d'un élément.
   *
   * @param id - L'identifiant de l'élément à modifier.
   * @param changes - Les champs à changer. Les autres gardent leur valeur.
   * @returns L'élément modifié, ou `null` s'il n'existe pas.
   * @remarks L'id d'un élément ne change jamais, même si `changes` en contient un.
   */
  update(id: ID, changes: Partial<T>): Promise<T | null>;
}
