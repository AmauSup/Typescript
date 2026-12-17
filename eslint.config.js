// Configuration d'ESLint : il signale les mauvaises pratiques dans le code.
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules", "docs"] },
  ...tseslint.configs.recommended,
  {
    // [COURS] any : interdit partout (règle "no-explicit-any" incluse dans "recommended")...
    // ... sauf dans ce fichier de démonstration.
    files: ["src/demo/any-vs-unknown.ts"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
);
