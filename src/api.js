// ===================================
// Intégration API Deezer
// ===================================

const API_BASE_URL = 'https://api.deezer.com';
const CORS_PROXY = 'https://cors-anywhere.herokuapp.com'; // Pour éviter les problèmes CORS
const RESULTS_PER_PAGE = 12;

/**
 * Classe pour gérer les appels API Deezer
 */
class DeezerAPI {
    constructor() {
        this.baseUrl = API_BASE_URL;
        this.resultsPerPage = RESULTS_PER_PAGE;
    }

    /**
     * Effectue un appel API
     * @param {string} endpoint Point de terminaison API
     * @param {Object} params Paramètres de requête
     * @returns {Promise<Object>} Réponse JSON de l'API
     */
    async fetchAPI(endpoint, params = {}) {
        try {
            let url = `${this.baseUrl}${endpoint}`;
            
            // Ajoute les paramètres à l'URL
            const queryParams = new URLSearchParams(params);
            if (queryParams.toString()) {
                url += `?${queryParams.toString()}`;
            }

            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Erreur API: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erreur lors de l\'appel API:', error);
            throw error;
        }
    }

    /**
     * Recherche des chansons
     * @param {string} query Terme de recherche
     * @param {number} index Index de pagination
     * @returns {Promise<Object>} Résultats de recherche
     */
    async searchTracks(query, index = 0) {
        const limit = this.resultsPerPage;
        const offset = index * limit;
        
        return this.fetchAPI('/search/track', {
            q: query,
            limit: limit,
            index: offset
        });
    }

    /**
     * Recherche des artistes
     * @param {string} query Terme de recherche
     * @param {number} index Index de pagination
     * @returns {Promise<Object>} Résultats de recherche
     */
    async searchArtists(query, index = 0) {
        const limit = this.resultsPerPage;
        const offset = index * limit;
        
        return this.fetchAPI('/search/artist', {
            q: query,
            limit: limit,
            index: offset
        });
    }

    /**
     * Recherche des albums
     * @param {string} query Terme de recherche
     * @param {number} index Index de pagination
     * @returns {Promise<Object>} Résultats de recherche
     */
    async searchAlbums(query, index = 0) {
        const limit = this.resultsPerPage;
        const offset = index * limit;
        
        return this.fetchAPI('/search/album', {
            q: query,
            limit: limit,
            index: offset
        });
    }

    /**
     * Recherche générale
     * @param {string} query Terme de recherche
     * @param {number} index Index de pagination
     * @returns {Promise<Object>} Résultats de recherche
     */
    async search(query, index = 0) {
        const limit = this.resultsPerPage;
        const offset = index * limit;
        
        return this.fetchAPI('/search', {
            q: query,
            limit: limit,
            index: offset
        });
    }

    /**
     * Récupère les détails d'une chanson
     * @param {number} trackId ID de la chanson
     * @returns {Promise<Object>} Détails de la chanson
     */
    async getTrack(trackId) {
        return this.fetchAPI(`/track/${trackId}`);
    }

    /**
     * Récupère les détails d'un artiste
     * @param {number} artistId ID de l'artiste
     * @returns {Promise<Object>} Détails de l'artiste
     */
    async getArtist(artistId) {
        return this.fetchAPI(`/artist/${artistId}`);
    }

    /**
     * Récupère les détails d'un album
     * @param {number} albumId ID de l'album
     * @returns {Promise<Object>} Détails de l'album
     */
    async getAlbum(albumId) {
        return this.fetchAPI(`/album/${albumId}`);
    }

    /**
     * Récupère les chansons populaires
     * @returns {Promise<Object>} Chansons populaires
     */
    async getPopularTracks() {
        return this.fetchAPI('/playlist/1313', {
            limit: this.resultsPerPage
        });
    }

    /**
     * Récupère les artistes populaires
     * @returns {Promise<Object>} Artistes populaires
     */
    async getPopularArtists() {
        return this.fetchAPI('/chart/0/artists', {
            limit: this.resultsPerPage
        });
    }

    /**
     * Récupère les albums populaires
     * @returns {Promise<Object>} Albums populaires
     */
    async getPopularAlbums() {
        return this.fetchAPI('/chart/0/albums', {
            limit: this.resultsPerPage
        });
    }
}

/**
 * Instance globale de l'API
 */
const deezerAPI = new DeezerAPI();

// Normalise les données de réponse
function normalizeTrackData(track) {
    return {
        id: track.id,
        title: track.title,
        artist: track.artist?.name || 'Artiste inconnu',
        album: track.album?.title || 'Album inconnu',
        duration: track.duration,
        cover: track.album?.cover_medium || track.album?.cover || '',
        preview: track.preview || '',
        explicit: track.explicit_lyrics || false,
        releaseDate: track.release_date || '',
        artistId: track.artist?.id || null,
        albumId: track.album?.id || null
    };
}

function normalizeArtistData(artist) {
    return {
        id: artist.id,
        name: artist.name,
        picture: artist.picture_medium || artist.picture || '',
        nbAlbum: artist.nb_album || 0,
        nbFan: artist.nb_fan || 0
    };
}

function normalizeAlbumData(album) {
    return {
        id: album.id,
        title: album.title,
        artist: album.artist?.name || 'Artiste inconnu',
        cover: album.cover_medium || album.cover || '',
        releaseDate: album.release_date || '',
        nbTracks: album.nb_tracks || 0,
        artistId: album.artist?.id || null
    };
}

console.log('✓ API Deezer chargée');
