// Front (dossier web) : le point de départ de la page.
// Rôle : afficher le composant App dans la div "root" de index.html.
// Notion du cours : union avec null (la div pourrait ne pas exister).

import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./style.css";

const root = document.getElementById("root");
if (root === null) {
  throw new Error("La div root est introuvable dans index.html");
}
createRoot(root).render(<App />);
