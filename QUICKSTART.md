# 🚀 Guide de Démarrage Rapide

## Installation (Sans serveur requis!)

1. **Ouvrez le fichier `index.html` directement**
   - Windows : Double-cliquez sur `index.html`
   - ou clic droit → "Ouvrir avec" → Votre navigateur préféré

2. **Commencez à chercher de la musique!**
   - Entrez un nom d'artiste, de chanson ou d'album
   - Cliquez sur "Rechercher"
   - Cliques sur les cartes pour écouter les aperçus

## Fonctionnalités disponibles

✅ **Recherche** - Trouvez des millions de chansons
✅ **Aperçus Audio** - Écoutez 30 secondes de chaque chanson  
✅ **Favoris** - Sauvegardez vos chansons préférées
✅ **Responsive** - Fonctionne sur mobile, tablette, desktop
✅ **Sans dépendances** - Aucune installation requise

## Structure des fichiers

```
projetfinalIA/
├── index.html              # Page de recherche
├── favorites.html          # Page des favoris
├── README.md               # Documentation complète
├── SPECIFICATION.md        # Spécification du projet
├── QUICKSTART.md           # Ce fichier
├── src/
│   ├── app.js              # Logique page accueil
│   ├── favorites.js        # Logique page favoris
│   ├── api.js              # Intégration API Deezer
│   └── utils.js            # Utilitaires et helpers
└── assets/
    └── style.css           # Tous les styles (responsive)
```

## Dépannage rapide

### L'API Deezer ne fonctionne pas?
- Vérifiez votre connexion Internet
- Actualiser la page avec Ctrl+F5
- Essayez une autre recherche

### Les aperçus n'émettent pas de son?
- Vérifiez le volume de votre navigateur
- Certaines chansons peuvent ne pas avoir d'aperçu
- Essayez une autre chanson

### Les favoris ne se sauvegardent pas?
- Vérifiez que les cookies/localStorage sont activés
- Essayez un navigateur différent

## Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Flexbox, Grid, Animations modernes
- **JavaScript ES6+** - Async/await, Fetch API
- **Deezer API** - API musicale gratuite en ligne

## 📊 Fonctionnalités API utilisées

- `GET /search` - Recherche complète
- `GET /track/{id}` - Infos d'une chanson
- `GET /artist/{id}` - Infos d'un artiste
- `GET /album/{id}` - Infos d'un album

## ⚠️ Notes importantes

1. **Pas de clé API requise** - L'API Deezer est publique
2. **Stockage local** - Les favoris sont sauvegardés dans votre navigateur
3. **100% client-side** - Aucun serveur backend
4. **Responsive design** - Testé sur mobile, tablette et desktop

## Prochaines étapes possibles

1. Ajouter un système d'authentification
2. Intégrer avec Spotify ou Apple Music
3. Créer une playlist personnalisée
4. Ajouter des statistiques d'écoute
5. Implémenter un thème sombre

---

**Besoin d'aide?** Consultez le README.md pour la documentation complète.

Bon à savoir : Cette application peut fonctionner entièrement hors ligne une fois les données chargées!
