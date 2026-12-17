// Hors couches. DÉMONSTRATION : pourquoi any est dangereux et pourquoi on préfère unknown.
// À lancer avec : npm run demo:any

// [COURS] any : désactive la vérification des types. C'est le SEUL fichier du projet qui l'utilise.
function shoutWithAny(value: any): string {
  // Aucune erreur signalée ici, alors que value n'est peut-être pas un texte.
  return value.toUpperCase();
}

// [COURS] unknown : accepte tout aussi, mais interdit d'utiliser la valeur sans la vérifier.
function shoutWithUnknown(value: unknown): string {
  // return value.toUpperCase(); // <- à décommenter : npm run typecheck refuse cette ligne

  // [COURS] typeof : après cette vérification, TypeScript sait que value est un string.
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  return "(ce n'est pas un texte)";
}

console.log("any avec un texte      :", shoutWithAny("bonjour"));
console.log("unknown avec un texte  :", shoutWithUnknown("bonjour"));
console.log("unknown avec un nombre :", shoutWithUnknown(42));

// Avec any, l'erreur n'arrive qu'à l'exécution : TypeScript n'a rien vu venir.
try {
  console.log("any avec un nombre     :", shoutWithAny(42));
} catch (error: unknown) {
  console.log(
    "any avec un nombre     : PLANTAGE ->",
    error instanceof Error ? error.message : error,
  );
}
