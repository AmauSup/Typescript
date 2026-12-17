// Couche : INFRASTRUCTURE. Les médias présents au démarrage de l'application.

import { Source } from "../domain/source";

/**
 * Les trois médias de départ, avec leurs flux par rubrique.
 * @remarks Un flux contient peu d'articles (15 à 60) : les rubriques permettent d'en avoir plus.
 */
// [COURS] Types structurés : un tableau d'objets Source.
export const INITIAL_SOURCES: Source[] = [
  {
    id: 1,
    name: "Le Monde",
    feedUrl: "https://www.lemonde.fr/rss/une.xml",
    sectionUrls: [
      "https://www.lemonde.fr/rss/en_continu.xml",
      "https://www.lemonde.fr/international/rss_full.xml",
      "https://www.lemonde.fr/politique/rss_full.xml",
      "https://www.lemonde.fr/societe/rss_full.xml",
      "https://www.lemonde.fr/economie/rss_full.xml",
      "https://www.lemonde.fr/sport/rss_full.xml",
      "https://www.lemonde.fr/culture/rss_full.xml",
      "https://www.lemonde.fr/sciences/rss_full.xml",
      "https://www.lemonde.fr/planete/rss_full.xml",
    ],
    active: true,
  },
  {
    id: 2,
    name: "20 Minutes",
    feedUrl: "https://www.20minutes.fr/feeds/rss-une.xml",
    sectionUrls: [
      "https://www.20minutes.fr/feeds/rss-monde.xml",
      "https://www.20minutes.fr/feeds/rss-politique.xml",
      "https://www.20minutes.fr/feeds/rss-societe.xml",
      "https://www.20minutes.fr/feeds/rss-economie.xml",
      "https://www.20minutes.fr/feeds/rss-sport.xml",
      "https://www.20minutes.fr/feeds/rss-culture.xml",
      "https://www.20minutes.fr/feeds/rss-sciences.xml",
    ],
    active: true,
  },
  {
    id: 3,
    name: "RFI",
    feedUrl: "https://www.rfi.fr/fr/rss",
    sectionUrls: [
      "https://www.rfi.fr/fr/france/rss",
      "https://www.rfi.fr/fr/monde/rss",
      "https://www.rfi.fr/fr/europe/rss",
      "https://www.rfi.fr/fr/afrique/rss",
      "https://www.rfi.fr/fr/amériques/rss",
      "https://www.rfi.fr/fr/asie-pacifique/rss",
      "https://www.rfi.fr/fr/moyen-orient/rss",
      "https://www.rfi.fr/fr/économie/rss",
      "https://www.rfi.fr/fr/sports/rss",
      "https://www.rfi.fr/fr/culture/rss",
      "https://www.rfi.fr/fr/science/rss",
    ],
    active: true,
  },
];
