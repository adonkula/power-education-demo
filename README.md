# Power Education Demo

Prototype interactif de gestion scolaire multi-organisations. Les données et les actions sont fictives.

[Ouvrir la démonstration](https://adonkula.github.io/power-education-demo/)

## Organisation du monorepo

| Chemin | Responsabilité |
| --- | --- |
| `index.html` | Point d’entrée de GitHub Pages et structure de la page |
| `apps/frontend/main.js` | Initialisation et gestion des événements |
| `apps/frontend/views/` | Navigation, tableau de bord et pages de détails |
| `apps/frontend/ui/` | Fenêtres de dialogue, notifications, icônes et formatage |
| `apps/frontend/styles/` | Styles de base, mise en page, tableaux, retours et adaptations mobiles |
| `apps/backend-simulator/session.js` | Règles métier et état de la simulation, en mémoire dans le navigateur |
| `packages/demo-data/` | Organisations, profils et données fictives |

Le simulateur fonctionne dans la session du navigateur. Les modifications disparaissent au rechargement.

## Lancer en local

Ouvrir le dossier dans VS Code et lancer `index.html` avec Live Server. Les modules JavaScript se chargent par HTTP. Sur Windows, on peut aussi démarrer un serveur depuis la racine du dépôt avec `py -m http.server 8000`, puis ouvrir [localhost:8000](http://localhost:8000/).

## Publication

GitHub Pages publie la racine de la branche `main`. Les modules JavaScript et les feuilles de style sont servis directement, sans installation ni compilation.
