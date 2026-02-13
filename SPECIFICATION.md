# 🎵 Spécification Musicale Deezer

## Vue d'ensemble
Application web interactive permettant de découvrir, rechercher et explorer la musique via l'API Deezer.

## Objectifs
- Fournir une interface conviviale pour rechercher des artistes, albums et chansons
- Afficher les résultats avec couvertures d'album attrayantes
- Lire des aperçus audio de 30 secondes
- Afficher les informations détaillées de chaque piste (artiste, album, durée)
- Gérer une liste de favoris (localStorage)

## Fonctionnalités principales

### 1. Recherche
- Barre de recherche pour artistes, albums, chansons
- Résultats en temps réel via l'API Deezer
- Affichage dynamique des résultats

### 2. Affichage des résultats
- Grille de cartes pour chaque chanson/artiste
- Image de couverture, titre, artiste
- Informations détaillées (durée, album, date de sortie)

### 3. Lecteur audio
- Prévisualisations de 30 secondes
- Boutons play/pause
- Affichage de la progression

### 4. Gestion des favoris
- Bouton pour ajouter/retirer des favoris
- Stockage localStorage
- Page dédiée aux favoris

### 5. Design responsive
- Adaptation mobile, tablette, desktop
- Interface propre et moderne
- Navigation intuitive

## Structure technique

### Frontend
- HTML5 sémantique
- CSS3 avec Flexbox/Grid
- JavaScript ES6+ (async/await)

### API
- Deezer API (gratuite, sans authentification requise)
- Endpoints utilisés : /search, /track, /artist, /album

### Stockage
- localStorage pour les favoris
- Cache des résultats

## Points d'entrée
- `index.html` : Page d'accueil et recherche
- `assets/` : Styles CSS et images
- `src/` : Logique JavaScript

## Calendrier estimé
- Phase 1 : Mise en place structure HTML (30 min)
- Phase 2 : Styling CSS responsive (45 min)
- Phase 3 : Intégration API Deezer (1h)
- Phase 4 : Système de favoris et polish (30 min)
