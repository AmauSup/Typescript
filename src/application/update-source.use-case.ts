// Couche : APPLICATION. L'action "modifier une source".

import { Repository } from "../domain/repository";
import { Source, UpdateSource } from "../domain/source";
import { ID } from "../domain/types";

/** Modifie une source. */
export class UpdateSourceUseCase {
  private sourceRepository: Repository<Source>;

  /** @param sourceRepository - Le stockage des sources. */
  constructor(sourceRepository: Repository<Source>) {
    this.sourceRepository = sourceRepository;
  }

  /**
   * Modifie seulement les champs donnés.
   *
   * @param id - L'identifiant de la source.
   * @param changes - Les champs à changer. Les autres gardent leur valeur.
   * @returns La source modifiée, ou `null` si elle n'existe pas.
   * @remarks
   * Cas limite : si `changes` est vide, la source est renvoyée sans changement.
   * Désactiver une source ne supprime pas ses articles déjà enregistrés.
   *
   * @example
   * ```ts
   * await updateSource.execute(1, { active: false }); // le nom et l'adresse ne changent pas
   * ```
   */
  // [COURS] Partial : "changes" peut contenir un seul champ.
  async execute(id: ID, changes: UpdateSource): Promise<Source | null> {
    return this.sourceRepository.update(id, changes);
  }
}
