// Couche : APPLICATION. L'action "voir la liste des sources".

import { Repository } from "../domain/repository";
import { Source } from "../domain/source";

/** Donne toutes les sources, actives ou non. */
export class ListSourcesUseCase {
  private sourceRepository: Repository<Source>;

  /** @param sourceRepository - Le stockage des sources. */
  constructor(sourceRepository: Repository<Source>) {
    this.sourceRepository = sourceRepository;
  }

  /**
   * Donne toutes les sources enregistrées.
   *
   * @returns Les sources, y compris celles qui sont inactives.
   * @remarks Ne modifie aucune donnée.
   */
  async execute(): Promise<Source[]> {
    return this.sourceRepository.findAll();
  }
}
