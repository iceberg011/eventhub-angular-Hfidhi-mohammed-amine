# EventHub

Mini-projet Angular de Mohamed Amine Hfidhi, ESPRIT, année universitaire 2026-2027.

EventHub présente les activités d'une association étudiante : ateliers, conférences, rencontres et compétitions. Les visiteurs consultent les événements, les filtrent par catégorie, affichent leurs détails et gèrent leurs favoris.

L'application fonctionne entièrement côté client : les données sont écrites en TypeScript, sans API ni base de données.

## Versions utilisées

| Outil       | Version |
| ----------- | ------- |
| Angular     | 21.2.28 |
| Angular CLI | 21.2.34 |
| TypeScript  | 5.9.3   |
| Node.js     | 22.18.0 |
| npm         | 11.21.3 |

## Installation et lancement

```bash
git clone https://github.com/iceberg011/eventhub-angular-Hfidhi-mohammed-amine.git
cd eventhub-angular-Hfidhi-mohammed-amine
npm install
npm start
```

L'application est ensuite disponible sur `http://localhost:4200`.

Autres commandes : `npm test` lance les tests unitaires et `npm run build` compile l'application dans `dist/`.

## Structure des composants

```
App
├── Header
└── router-outlet
    ├── EventList      /events
    │   └── EventCard
    ├── EventDetails   /events/:id
    ├── About          /about
    └── NotFound       **
```

- **App** : composant racine. Il affiche le menu et la page correspondant à l'URL.
- **Header** : affiche le titre et le menu de navigation. Le lien de la page active est mis en évidence.
- **EventList** : affiche la liste des événements, le filtre par catégorie et le nombre de favoris. Il transmet chaque événement à une carte et met à jour les favoris.
- **EventCard** : affiche le résumé d'un événement reçu de `EventList`. Il prévient son parent quand on clique sur le bouton des favoris.
- **EventDetails** : lit l'identifiant dans l'URL et affiche l'événement correspondant, ou un message s'il n'existe pas.
- **About** : présente l'application. Cette page est chargée à la demande.
- **NotFound** : s'affiche lorsque l'URL ne correspond à aucune page.

Deux autres fichiers complètent ces composants :

- `events.data.ts` contient le type `EventItem` et les six événements, utilisés par la liste et la page de détail.
- `favorites.ts` est un service qui conserve les favoris lorsqu'on change de page. Ils sont remis à zéro si la page est rechargée.

## Fonctionnalités réalisées

- Liste de six événements répartis en trois catégories, dont deux gratuits
- Filtre par catégorie, avec un message lorsque la liste est vide
- Ajout et retrait de favoris, avec un compteur
- Page de détail pour chaque événement
- Redirection de l'URL vide vers `/events` et page pour les URL inconnues
- Chargement différé de la page « À propos » avec `loadComponent()`
- Affichage adapté à l'ordinateur et au téléphone

## Cas de test

| Cas                         | Action                               | Résultat attendu                                 |
| --------------------------- | ------------------------------------ | ------------------------------------------------ |
| Affichage initial           | Ouvrir `/`                           | Redirection vers `/events`, six cartes affichées |
| Filtre                      | Choisir « Atelier »                  | Deux cartes affichées                            |
| Liste vide                  | Choisir « Rencontre »                | « Aucun événement disponible »                   |
| Ajout et retrait de favoris | Cliquer deux fois sur le bouton      | Le compteur passe à 1, puis revient à 0          |
| Détail                      | Cliquer sur « Voir les détails »     | La fiche de l'événement s'affiche                |
| Identifiant inexistant      | Ouvrir `/events/999`                 | « Événement introuvable »                        |
| Lien actif                  | Passer d'une page à l'autre          | Le lien de la page active est en bleu            |
| URL inconnue                | Ouvrir `/xyz`                        | « Page introuvable »                             |
| Chargement de `/about`      | Cliquer sur « À propos » (Réseau, JS) | Un fichier `chunk` est chargé au premier clic   |

## Captures d'écran

### Liste des événements

![Liste des événements avec deux favoris](docs/liste.png)

### Détail d'un événement

![Page de détail d'une conférence](docs/detail.png)

### Affichage sur téléphone

<img src="docs/telephone.png" alt="Liste des événements sur téléphone" width="300">

### Chargement différé de la page « À propos »

![Fichier chunk chargé à l'ouverture de la page À propos](docs/lazy-loading.png)

## Crédits photos

| Événement                | Photographe     | Source |
| ------------------------ | --------------- | ------ |
| Atelier TypeScript       | luis gomes      | [Pexels](https://www.pexels.com/photo/close-up-photo-of-programming-of-codes-546819/) |
| Atelier Git et GitHub    | olia danilevich | [Pexels](https://www.pexels.com/photo/two-men-looking-at-a-laptop-4974920/) |
| Conférence sur l'IA      | ICSA            | [Pexels](https://www.pexels.com/photo/man-standing-in-front-of-people-1709003/) |
| Conférence cybersécurité | FlyD            | [Unsplash](https://unsplash.com/photos/pink-and-silver-padlock-on-black-computer-keyboard-F7aZ8G7gGBQ) |
| Tournoi de football      | Omar Tube       | [Pexels](https://www.pexels.com/photo/men-playing-football-on-a-field-18799030/) |
| Course solidaire         | ClickerHappy    | [Pexels](https://www.pexels.com/photo/jogger-jogging-sport-marathon-3629/) |
