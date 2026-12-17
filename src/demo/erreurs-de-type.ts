// Hors couches. DÉMONSTRATION : 4 erreurs volontaires, jamais exécutées par l'application.
// Décommenter une ligne "ERREUR", puis lancer : npm run typecheck
// [COURS] Détecter avant d'exécuter : l'erreur est trouvée sans lancer le programme.

import { CreateSource } from "../domain/source";
import { FeedStatus } from "../domain/types";

// 1. Type primitif : un texte n'est pas un nombre.
export const added: number = 3;
// export const badAdded: number = "trois"; // ERREUR

// 2. Type littéral : "loading" ne fait pas partie de "ok" | "error".
export const status: FeedStatus = "ok";
// export const badStatus: FeedStatus = "loading"; // ERREUR

// 3. Omit : CreateSource n'a pas d'id, mais les autres champs sont obligatoires.
export const source: CreateSource = { name: "RFI", feedUrl: "https://rfi.fr", active: true };
// export const badSource: CreateSource = { name: "RFI" }; // ERREUR

// 4. unknown : il faut vérifier la valeur avant de l'utiliser.
const received: unknown = "bonjour";
export const upper: string = typeof received === "string" ? received.toUpperCase() : "";
// export const badUpper: string = received.toUpperCase(); // ERREUR
