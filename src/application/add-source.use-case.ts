// Couche : APPLICATION. L'action "ajouter une source".

import { Repository } from "../domain/repository";
import { CreateSource, Source } from "../domain/source";

/** Ajoute une source. */
export class AddSourceUseCase {
  private sourceRepository: Repository<Source>;

  /** @param sourceRepository - Le stockage des sources. */
  constructor(sourceRepository: Repository<Source>) {
    this.sourceRepository = sourceRepository;
  }

  /**
   * Enregistre une nouvelle source.
   *
   * @param newSource - Les données de la source, déjà vérifiées par la présentation.
   * @returns La source enregistrée, avec l'id généré.
   * @remarks
   * Le flux n'est pas lu tout de suite : il le sera au prochain `FetchArticlesUseCase`.
   * Cas limite : deux sources peuvent avoir la même adresse, ce n'est pas vérifié.
   *
   * @example
   * ```ts
   * const source = await addSource.execute({ name: "RFI", feedUrl: "https://www.rfi.fr/fr/rss", active: true });
   * console.log(source.id); // un identifiant généré
   * ```
   */
  // [COURS] Omit : on reçoit une source SANS id, on renvoie une source AVEC id.
  async execute(newSource: CreateSource): Promise<Source> {
    return this.sourceRepository.save({ ...newSource, id: crypto.randomUUID() });
  }
}
