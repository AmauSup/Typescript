// Couche : DOMAINE. Ce qu'est une source : un média et l'adresse de son flux RSS.

import { ID } from "./types";

/** Un média dont on lit le flux RSS. */
// [COURS] Interface : la seule source de vérité. Les deux types plus bas en sont déduits.
export interface Source {
  /** Identifiant généré par le back. */
  id: ID;
  name: string;
  /** Adresse du flux RSS. */
  feedUrl: string;
  /** Adresses des flux par rubrique (sport, culture...), pour avoir plus d'articles. Facultatif. */
  sectionUrls?: string[];
  /** Si la valeur est `false`, le flux n'est pas lu. */
  // [COURS] Type primitif : boolean
  active: boolean;
}

/** Les données nécessaires pour créer une source. */
// [COURS] Omit : pas d'id, car il est généré par le back.
export type CreateSource = Omit<Source, "id">;

/** Les champs modifiables d'une source. */
// [COURS] Partial : tous les champs deviennent facultatifs.
export type UpdateSource = Partial<CreateSource>;
