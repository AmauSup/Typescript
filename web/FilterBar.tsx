// Front (dossier web) : les deux listes pour filtrer les articles.
// Rôle : choisir un thème et/ou une source, et prévenir App du choix.
// Notions du cours : interface, types littéraux, Partial (ArticleFilters).

import type { ArticleFilters } from "../src/domain/article";
import { THEMES } from "../src/domain/types";
import type { SourceOutput } from "../src/presentation/outputs/source.output";
import { THEME_LABELS } from "./theme-labels";

/** Les données reçues par `FilterBar`. */
interface FilterBarProps {
  /** Les filtres choisis en ce moment. */
  filters: ArticleFilters;
  /** Les sources à proposer dans la liste. */
  sources: SourceOutput[];
  /** Vrai pendant un chargement : les listes sont bloquées. */
  disabled: boolean;
  /** Appelée à chaque choix, avec les nouveaux filtres. */
  onChange: (filters: ArticleFilters) => void;
}

/**
 * Affiche les deux listes pour filtrer par thème et par source.
 *
 * @param props - Les filtres actuels, les sources et la fonction à appeler à chaque choix.
 * @returns La barre de filtres.
 * @remarks Ne garde rien en mémoire : c'est `App` qui connaît les filtres.
 */
export function FilterBar({ filters, sources, disabled, onChange }: FilterBarProps) {
  /**
   * Change le thème et garde la source choisie.
   *
   * @param value - Le texte donné par la liste déroulante.
   * @remarks `""` (« Tous les thèmes ») ne correspond à aucun thème : le filtre est retiré.
   */
  function changeTheme(value: string): void {
    onChange({ ...filters, theme: THEMES.find((theme) => theme === value) });
  }

  /**
   * Change la source et garde le thème choisi.
   *
   * @param value - L'identifiant de la source, en texte.
   * @remarks `""` (« Toutes les sources ») retire le filtre.
   */
  function changeSource(value: string): void {
    onChange({ ...filters, sourceId: value === "" ? undefined : value });
  }

  return (
    <div className="filters">
      <label>
        Thème
        <select
          value={filters.theme ?? ""}
          onChange={(event) => changeTheme(event.target.value)}
          disabled={disabled}
        >
          <option value="">Tous les thèmes</option>
          {THEMES.map((theme) => (
            <option key={theme} value={theme}>
              {THEME_LABELS[theme]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Source
        <select
          value={filters.sourceId ?? ""}
          onChange={(event) => changeSource(event.target.value)}
          disabled={disabled}
        >
          <option value="">Toutes les sources</option>
          {sources.map((source) => (
            <option key={source.id} value={source.id}>
              {source.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
