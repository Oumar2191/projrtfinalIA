// ===================================
// Utilitaires et Fonctions Globales
// ===================================

/**
 * Format la durée en secondes au format MM:SS
 * @param {number} seconds Durée en secondes
 * @returns {string} Durée formatée MM:SS
 */
function formatDuration(seconds) {
    if (!seconds) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Formate un nombre de vues/écoutes
 * @param {number} count Nombre à formater
 * @returns {string} Nombre formaté
 */
function formatCount(count) {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + 'M';
    } else if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
}

/**
 * Crée un élément DOM avec les attributs spécifiés
 * @param {string} tag Type d'élément HTML
 * @param {Object} attributes Attributs de l'élément
 * @param {string} content Contenu textuel ou HTML
 * @returns {HTMLElement} Élément créé
 */
function createElement(tag, attributes = {}, content = '') {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
        if (key === 'class') {
            element.classList.add(...value.split(' '));
        } else if (key === 'data') {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                element.dataset[dataKey] = dataValue;
            });
        } else {
            element.setAttribute(key, value);
        }
    });
    if (content) {
        element.innerHTML = content;
    }
    return element;
}

/**
 * Affiche ou masque un élément
 * @param {HTMLElement} element Élément à modifier
 * @param {boolean} show Afficher (true) ou masquer (false)
 */
function toggleElement(element, show) {
    if (show) {
        element.classList.remove('hidden');
    } else {
        element.classList.add('hidden');
    }
}

/**
 * Affiche le spinner de chargement
 */
function showLoadingSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        toggleElement(spinner, true);
    }
}

/**
 * Masque le spinner de chargement
 */
function hideLoadingSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        toggleElement(spinner, false);
    }
}

/**
 * Gère les favoris dans le localStorage
 */
const FavoritesManager = {
    storageKey: 'deezer_favourites',

    /**
     * Récupère tous les favoris
     * @returns {Array} Liste des favoris
     */
    getAll() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    },

    /**
     * Ajoute un favori
     * @param {Object} track Objet chanson
     */
    add(track) {
        const favorites = this.getAll();
        if (!favorites.find(t => t.id === track.id)) {
            favorites.push(track);
            localStorage.setItem(this.storageKey, JSON.stringify(favorites));
            this.notifyChange();
        }
    },

    /**
     * Supprime un favori
     * @param {number} trackId ID de la chanson
     */
    remove(trackId) {
        let favorites = this.getAll();
        favorites = favorites.filter(t => t.id !== trackId);
        localStorage.setItem(this.storageKey, JSON.stringify(favorites));
        this.notifyChange();
    },

    /**
     * Vérifie si une chanson est en favori
     * @param {number} trackId ID de la chanson
     * @returns {boolean} Vrai si en favori
     */
    isFavorite(trackId) {
        return this.getAll().some(t => t.id === trackId);
    },

    /**
     * Bascule le statut de favori
     * @param {Object} track Objet chanson
     * @returns {boolean} Nouveau statut (true = favori, false = non-favori)
     */
    toggle(track) {
        if (this.isFavorite(track.id)) {
            this.remove(track.id);
            return false;
        } else {
            this.add(track);
            return true;
        }
    },

    /**
     * Notifie les changements aux autres onglets
     */
    notifyChange() {
        window.dispatchEvent(new CustomEvent('favoritesChanged'));
    }
};

/**
 * Affiche une notification toast
 * @param {string} message Message à afficher
 * @param {string} type Type de notification (success, error, info)
 */
function showToast(message, type = 'info') {
    const toast = createElement('div', 
        { 
            class: `toast toast-${type}`,
            style: 'display: block;'
        }, 
        message
    );

    document.body.appendChild(toast);

    // Retire la notification après 3 secondes
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/**
 * Anime l'apparition d'un élément
 * @param {HTMLElement} element Élément à animer
 */
function fadeInElement(element) {
    element.style.opacity = '0';
    element.offsetHeight; // Déclenche un reflow
    element.style.transition = 'opacity 0.3s ease-in';
    element.style.opacity = '1';
}

/**
 * Valide un URL
 * @param {string} url URL à valider
 * @returns {boolean} Vrai si l'URL est valide
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Tronque un texte avec des points de suspension
 * @param {string} text Texte à tronquer
 * @param {number} maxLength Longueur maximale
 * @returns {string} Texte tronqué
 */
function truncateText(text, maxLength = 50) {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + '...';
    }
    return text;
}

/**
 * Récupère les paramètres URL
 * @returns {Object} Objet avec les paramètres URL
 */
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const obj = {};
    params.forEach((value, key) => {
        obj[key] = value;
    });
    return obj;
}

/**
 * Attend un délai
 * @param {number} ms Millisecondes à attendre
 * @returns {Promise} Promesse qui se résout après le délai
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Export pour utilisation externeasync function
console.log('✓ Utils chargé');
