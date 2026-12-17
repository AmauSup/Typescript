// Front (dossier web) : les icônes des boutons, dessinées en SVG.
// Rôle : éviter d'ajouter une librairie d'icônes.
// Notions du cours : interface, boolean.

/** Les données reçues par `HeartIcon`. */
interface HeartIconProps {
  /** Vrai : cœur plein. Faux : cœur vide. */
  filled: boolean;
}

/**
 * Le cœur du bouton « J'aime ».
 *
 * @param props - Indique si le cœur est plein ou vide.
 * @returns L'icône en SVG.
 * @remarks Cachée aux lecteurs d'écran (`aria-hidden`) : le texte du bouton suffit.
 */
export function HeartIcon({ filled }: HeartIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"}>
      <path d="M12 20.5C5 15.5 2.5 12 2.5 8.5a5 5 0 0 1 9.5-2.2 5 5 0 0 1 9.5 2.2c0 3.5-2.5 7-9.5 12z" />
    </svg>
  );
}

/** Le maillon de chaîne du bouton « Copier le lien ». */
export function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M10 14a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3.9l-1.2 1.2M14 10a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.2-1.2" />
    </svg>
  );
}

/** La coche affichée quand le lien est copié. */
export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M4 12.5l5.5 5.5L20 7" />
    </svg>
  );
}
