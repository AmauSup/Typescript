# LazyNews (mini)

API REST qui récupère des articles depuis des flux RSS, les garde en mémoire et les expose en JSON.
Le projet illustre les notions du cours de TypeScript et l'architecture N-tier.

## Installation et lancement

Prérequis : Node 20.19 ou plus récent (ou 22.13 et plus), et npm.

```bash
npm install          # installe les dépendances
npm run typecheck    # vérifie les types sans lancer le programme
npm run dev          # lance l'API sur http://localhost:3000
```

La mémoire est vide à chaque démarrage : appeler d'abord `POST /fetch` pour récupérer des articles (la
page React le fait toute seule).

## Afficher la page React

L'API doit tourner (`npm run dev`). Dans un deuxième terminal :

```bash
npm run web
```

Puis ouvrir http://localhost:5173. La page montre les articles des 7 derniers jours. Elle relit les flux à
l'ouverture et à chaque changement de filtre, ce qui prend quelques secondes.

## Scripts npm

| Script              | Utilité                                                         |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Lance l'API                                                     |
| `npm run web`       | Lance la page React (l'API doit tourner à côté)                 |
| `npm run typecheck` | Vérifie les types de l'API et de la page (`tsc --noEmit`)       |
| `npm run lint`      | Vérifie la qualité du code avec ESLint                          |
| `npm run format`    | Met le code en forme avec Prettier                              |
| `npm run docs`      | Génère la documentation HTML : ouvrir ensuite `docs/index.html` |
| `npm run demo:any`  | Montre pourquoi `any` est dangereux                             |

## Variables d'environnement

| Variable              | Effet                                            |
| --------------------- | ------------------------------------------------ |
| `USE_LOCAL_FEED=true` | Lit `samples/sample-feed.xml` au lieu d'Internet |
| `PORT`                | Change le port (3000 par défaut)                 |

```bash
# Git Bash, macOS, Linux
USE_LOCAL_FEED=true npm run dev
```

```powershell
# PowerShell
$env:USE_LOCAL_FEED="true"; npm run dev
# Pour revenir aux vrais flux dans le même terminal
Remove-Item Env:USE_LOCAL_FEED
```

Dans ce mode, les 3 sources lisent le même fichier. Seule la première ajoute donc des articles : les
autres sont des doublons (même url). Les dates du fichier sont décalées pour rester récentes.

## Architecture

Une flèche signifie « dépend de » (importe). Toutes vont vers le domaine.

```text
          +-------------------------------------------+
          |                  main.ts                  |
          |    assemble tout, connaît les 4 couches   |
          +-------------------------------------------+

  +--------------------+
  |    PRÉSENTATION    |  routes Express, classes Input et Output
  +--------------------+
            |
            v
  +--------------------+
  |    APPLICATION     |  use cases, un fichier par action
  +--------------------+
            |
            v
  +--------------------+               +--------------------+
  |      DOMAINE       | <------------ |   INFRASTRUCTURE   |
  | entités, contrats  |  implémente   | mémoire, flux RSS  |
  +--------------------+               +--------------------+
```

La présentation utilise aussi directement des types du domaine (`Source`, `CreateSource`...). La
flèche va toujours vers l'intérieur, la règle est donc respectée.

## Routes

Toutes les réponses ont le même format :

```json
{ "success": true, "data": {} }
```

```json
{ "success": false, "errors": ["message"] }
```

| Route                                                  | Rôle                                                                                                                                                                      | Codes         |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `POST /fetch`                                          | Lit les flux actifs, renvoie le bilan par source                                                                                                                          | 200           |
| `GET /articles?theme=sport&sourceId=2&days=7&limit=10` | Liste courte, du plus récent au plus ancien (20 par défaut, 1000 au maximum). `days` garde les articles des derniers jours (1 à 30). Tous les paramètres sont facultatifs | 200, 400      |
| `GET /articles/:id`                                    | Un article complet                                                                                                                                                        | 200, 404      |
| `POST /articles/:id/like`                              | Ajoute un like à un article                                                                                                                                               | 200, 404      |
| `DELETE /articles/:id/like`                            | Retire un like à un article (jamais sous 0)                                                                                                                               | 200, 404      |
| `GET /sources`                                         | Liste des sources                                                                                                                                                         | 200           |
| `POST /sources`                                        | Ajoute une source                                                                                                                                                         | 201, 400      |
| `PATCH /sources/:id`                                   | Modifie une source (ids de départ : 1, 2, 3)                                                                                                                              | 200, 400, 404 |

Thèmes possibles : `france`, `monde`, `economie`, `sport`, `culture`, `sciences`, `autre`. Le thème est
deviné à partir des catégories du flux, ou de la rubrique dans l'adresse de l'article.

Un flux RSS ne contient que les derniers articles choisis par le média. LazyNews lit donc aussi les flux par
rubrique (`src/infrastructure/initial-sources.ts`), mais ne peut pas retrouver les articles déjà sortis de
tous les flux.

### Exemples curl

```bash
curl -X POST http://localhost:3000/fetch

curl "http://localhost:3000/articles?limit=10"

# Remplacer ID_ARTICLE par un id vu dans la liste
curl http://localhost:3000/articles/ID_ARTICLE

curl -X POST http://localhost:3000/articles/ID_ARTICLE/like

curl -X DELETE http://localhost:3000/articles/ID_ARTICLE/like

# Filtrer par thème et par source
curl "http://localhost:3000/articles?theme=monde&sourceId=3"

curl http://localhost:3000/sources

curl -X POST http://localhost:3000/sources -H "Content-Type: application/json" -d '{"name":"Le Monde International","feedUrl":"https://www.lemonde.fr/international/rss_full.xml","active":true}'

curl -X PATCH http://localhost:3000/sources/1 -H "Content-Type: application/json" -d '{"active":false}'
```

Requête invalide, qui renvoie 400 avec la liste des erreurs :

```bash
curl -X POST http://localhost:3000/sources -H "Content-Type: application/json" -d '{"name":"a","feedUrl":"oops"}'
```

Ces commandes sont écrites pour Git Bash, macOS ou Linux. Dans PowerShell, pour envoyer du JSON :

```powershell
Invoke-RestMethod -Method Patch http://localhost:3000/sources/1 -ContentType "application/json" -Body '{"active":false}'
```
