# 🎵 Deezer Music Explorer

Une application web moderne et interactive pour découvrir, rechercher et explorer la musique en utilisant l'API Deezer.

## ✨ Caractéristiques

- 🔍 **Recherche avancée** : Trouvez des artistes, albums et chansons en temps réel
- 🎵 **Prévisualisations audio** : Écoutez des extraits de 30 secondes des chansons
- ❤️ **Système de favoris** : Sauvegardez vos chansons préférées (localStorage)
- 📱 **Design responsive** : Fonctionne parfaitement sur mobile, tablette et desktop
- 🎨 **Interface moderne** : Cartes attrayantes avec couvertures d'album highResolution
- ⚡ **Chargement rapide** : Optimisé pour les performances

## 🚀 Démarrage rapide

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Connexion Internet pour accéder à l'API Deezer

### Installation

1. Clonez ou téléchargez ce repository
```bash
git clone <votre-repo-url>
```

2. Ouvrez `index.html` dans votre navigateur
```bash
cd projetfinalIA
open index.html  # macOS
# ou
start index.html # Windows
```

Aucune installation supplémentaire requise ! L'application fonctionne entièrement côté client.

## 📖 Utilisation

### Rechercher de la musique

1. Entrez votre requête dans la barre de recherche
2. Cliquez sur "Rechercher" ou appuyez sur Entrée
3. Les résultats s'affichent sous forme de cartes

### Écouter un aperçu

- Cliquez sur le bouton **▶ Play** sur une chanson
- Écoutez jusqu'à 30 secondes d'aperçu
- Gérez la progression avec les barres de contrôle

### Gérer les favoris

- Cliquez sur l'icône **❤️** pour ajouter aux favoris
- L'icône devient rouge quand la chanson est en favoris
- Consultez la page "Mes favoris" pour voir toutes vos sélections

## 🛠️ Structure du projet

```
projetfinalIA/
├── index.html                 # Page principale
├── favorites.html             # Page des favoris
├── src/
│   ├── app.js                # Logique principale
│   ├── api.js                # Intégration API Deezer
│   └── utils.js              # Fonctions utilitaires
├── assets/
│   └── style.css             # Styles CSS
└── SPECIFICATION.md          # Spécification détaillée
```

## 🔌 API Deezer

Cette application utilise l'API Deezer (gratuite) accessible via :
```
https://api.deezer.com/
```

### Endpoints utilisés

- `/search?q={query}` - Rechercher des chansons
- `/artist/{id}` - Récupérer infos artiste
- `/album/{id}` - Récupérer infos album
- `/track/{id}` - Récupérer infos chanson

**Note** : Aucune clé API requise pour les endpoints publics

## 💾 Stockage local

Les favoris sont stockés dans le `localStorage` du navigateur :
```json
{
  "favoris": [
    {
      "id": 123456,
      "title": "Chanson",
      "artist": "Artiste",
      "cover": "url-couverture",
      "preview": "url-aperçu"
    }
  ]
}
```

## 📱 Responsive Design

- **Mobile** : < 768px - Layout vertical optimisé
- **Tablet** : 768px - 1024px - Grille 2 colonnes
- **Desktop** : > 1024px - Grille 3-4 colonnes

## 🎨 Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Flexbox, Grid, Animations
- **JavaScript ES6+** : Async/await, Fetch API
- **API REST** : Deezer Public API

## 🐛 Dépannage

### L'API Deezer ne répond pas
- Vérifiez votre connexion Internet
- Essayez de rafraîchir la page avec Ctrl+F5

### Les aperçus audio ne jouent pas
- Vérifiez les paramètres de son de votre navigateur
- Certaines chansons peuvent ne pas avoir d'aperçu disponible

### Les favoris ne se sauvegardent pas
- Vérifiez que le localStorage n'est pas désactivé
- Vérifiez la limite de stockage du navigateur

## 📚 Ressources

- [Documentation API Deezer](https://developers.deezer.com/api)
- [MDN - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN - localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## 📄 Licence

Ce projet est à titre éducatif. Voir [LICENSE](LICENSE) pour plus de détails.

## 👨‍💻 Auteur

Créé comme projet final pour GoMyCode

## 🤝 Contribution

Les contributions sont bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Soumettre des pull requests

---

**Bon à savoir** : Cette application est entièrement exécutée côté client, aucun serveur backend n'est requis.

Amusez-vous bien en explorant la musique ! 🎶
