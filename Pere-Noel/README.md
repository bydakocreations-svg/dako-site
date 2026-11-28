# Père Noël

Tirage au sort de Noël pour la famille ou les amis. Application web installable (PWA) : elle s'ajoute à l'écran d'accueil du téléphone et fonctionne même sans connexion. Tout se passe dans le navigateur : aucun compte, aucun serveur, aucune donnée envoyée.

## Deux façons de tirer au sort

- **Tirage secret** : on fait circuler le téléphone. Chacun appuie sur son prénom, confirme que c'est bien lui, et découvre à qui il offre un cadeau. L'écran se masque tout seul au bout de 30 secondes.
- **Tirage au sort** : une seule image avec tous les résultats (« qui offre à qui »), à enregistrer ou à partager dans un groupe WhatsApp.

## Règles du tirage

- Personne ne se tire soi-même, et chacun est tiré exactement une fois.
- On peut indiquer les parents et leurs enfants : un parent ne tire jamais son enfant, et inversement.
- On peut ajouter d'autres interdits (couples, par exemple).
- Option pour éviter les échanges croisés (A offre à B et B offre à A).
- Budget et date facultatifs, affichés sur l'image.

## Installer l'appli

- **Android (Chrome)** : bouton « Installer l'appli sur ce téléphone » en bas de la première page, ou menu du navigateur, « Installer l'application ».
- **iPhone (Safari)** : bouton Partager, puis « Sur l'écran d'accueil ».

Une fenêtre propose l'installation à la première ouverture (« Plus tard » la masque pendant 14 jours). Une fois installée, l'appli s'ouvre en plein écran et marche sans réseau.

## Partager l'appli

Après un tirage, une fenêtre propose de partager l'appli avec les copains : envoi sur WhatsApp, copie du lien ou code à scanner. Le bouton « Partager l'appli avec les copains » reste disponible sur la première page et en bas de l'écran de résultat.

## Mettre le site en ligne (GitHub Pages)

Les 7 fichiers vont **ensemble, dans le même dossier** du dépôt (par exemple `Pere-Noel`), sans sous-dossier :

| Fichier | Rôle |
| --- | --- |
| `index.html` | L'appli complète (images et polices intégrées) |
| `manifest.webmanifest` | Nom, couleurs et icônes de l'appli installée |
| `sw.js` | Service worker : fonctionnement hors ligne |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Icônes de l'appli |
| `apple-touch-icon.png` | Icône pour l'écran d'accueil de l'iPhone |

1. Dans le dépôt, créer le dossier et y téléverser les 7 fichiers.
2. Si GitHub Pages est déjà activé sur le dépôt, la page est en ligne à l'adresse du site suivie de `/Pere-Noel/`.
3. Sinon : Settings, Pages, choisir la branche `main` et le dossier racine.

L'installation et le mode hors ligne ne fonctionnent qu'en `https://`, ce que GitHub Pages fournit.

## Mises à jour

La page se met à jour toute seule quand l'appareil a du réseau. Si besoin de vider l'ancien cache, changer le numéro `VERSION` au début de `sw.js`.

## Changer l'adresse du site

Le code à scanner est calculé pour `https://bydakocreations-svg.github.io/dako-site/Pere-Noel/`. Si l'adresse change (nom de domaine, autre dossier), le code n'est plus affiché ; le lien WhatsApp et la copie du lien, eux, suivent automatiquement la nouvelle adresse.

## Confidentialité

Les prénoms et le tirage sont enregistrés uniquement dans le navigateur de la personne qui utilise la page (stockage local). Rien n'est envoyé nulle part, et la page ne charge aucune ressource extérieure (pas de police ni de script hébergés ailleurs).

Chaque personne qui ouvre le lien fait donc son propre tirage, sur son appareil. Sur iPhone, l'appli installée et Safari ont chacun leur propre stockage : un tirage commencé dans Safari n'apparaît pas dans l'appli installée.
