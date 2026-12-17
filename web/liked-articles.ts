// Front (dossier web) : les articles déjà aimés depuis ce navigateur.
// Rôle : permettre un seul like par article, même après un rechargement de la page.
// Notions du cours : string, boolean.

// localStorage est une petite mémoire du navigateur : elle garde des textes associés à une clé.

/**
 * Donne la clé utilisée pour un article dans `localStorage`.
 *
 * @param url - L'adresse de l'article.
 * @returns La clé.
 * @remarks On utilise l'adresse et pas l'id, car l'id change quand l'API redémarre.
 */
function getKey(url: string): string {
  return `lazynews-like:${url}`;
}

/**
 * Indique si l'article a déjà été aimé depuis ce navigateur.
 *
 * @param url - L'adresse de l'article.
 * @returns `true` si un like est enregistré.
 * @remarks Ne modifie rien et n'appelle pas l'API.
 */
export function isLiked(url: string): boolean {
  return localStorage.getItem(getKey(url)) !== null;
}

/**
 * Retient que l'article a été aimé.
 *
 * @param url - L'adresse de l'article.
 * @remarks Effet de bord : écrit dans `localStorage`. Le compteur de l'API n'est pas modifié.
 */
export function saveLike(url: string): void {
  localStorage.setItem(getKey(url), "oui");
}

/**
 * Oublie le like de l'article.
 *
 * @param url - L'adresse de l'article.
 * @remarks
 * Effet de bord : efface dans `localStorage`. Le compteur de l'API n'est pas modifié.
 * Cas limite : ne fait rien si l'article n'était pas aimé.
 */
export function removeLike(url: string): void {
  localStorage.removeItem(getKey(url));
}
