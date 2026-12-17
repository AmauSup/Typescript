// Front (dossier web) : configuration de Vite, l'outil qui affiche la page React.
// Rôle : transmettre à l'API (port 3000) les requêtes envoyées par la page (port 5173).

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Même variable PORT que l'API (3000 par défaut).
const api = `http://localhost:${process.env.PORT ?? 3000}`;

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/articles": api,
      "/fetch": api,
      "/sources": api,
    },
  },
});
