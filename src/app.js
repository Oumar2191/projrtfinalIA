// ===================================
// Application Principale - Page d'Accueil
// ===================================

let currentPage = 0;
let currentQuery = '';
let currentResults = [];
let totalResults = 0;

// Éléments DOM
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');
const noResults = document.getElementById('noResults');
const paginationContainer = document.getElementById('paginationContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');
const audioModal = document.getElementById('audioModal');
const closeBtn = document.querySelector('.close-btn');
const audioPlayer = document.getElementById('audioPlayer');
const playerImage = document.getElementById('playerImage');
const playerTitle = document.getElementById('playerTitle');
const playerArtist = document.getElementById('playerArtist');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    loadPopularTracks();
});

/**
 * Initialise les event listeners
 */
function initializeEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    prevBtn.addEventListener('click', handlePreviousPage);
    nextBtn.addEventListener('click', handleNextPage);
    
    closeBtn.addEventListener('click', closeAudioModal);
    audioModal.addEventListener('click', (e) => {
        if (e.target === audioModal) {
            closeAudioModal();
        }
    });

    // Écoute les changements de favoris depuis d'autres onglets
    window.addEventListener('favoritesChanged', updateFavoriteButtons);
}

/**
 * Traite la recherche
 */
async function handleSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showToast('Veuillez entrer un terme de recherche', 'error');
        return;
    }

    currentQuery = query;
    currentPage = 0;
    
    await performSearch(query, 0);
}

/**
 * Effectue la recherche
 */
async function performSearch(query, pageIndex) {
    showLoadingSpinner();
    
    try {
        const results = await deezerAPI.search(query, pageIndex);
        
        if (!results.data || results.data.length === 0) {
            displayNoResults();
        } else {
            currentResults = results.data.map(normalizeTrackData);
            totalResults = results.total || 0;
            displayResults(currentResults);
            updatePagination();
        }
    } catch (error) {
        console.error('Erreur de recherche:', error);
        showToast('Erreur lors de la recherche. Veuillez réessayer.', 'error');
        displayNoResults();
    } finally {
        hideLoadingSpinner();
    }
}

/**
 * Affiche les résultats
 */
function displayResults(tracks) {
    resultsContainer.innerHTML = '';
    toggleElement(noResults, false);
    
    tracks.forEach((track) => {
        const card = createTrackCard(track);
        resultsContainer.appendChild(card);
        fadeInElement(card);
    });
}

/**
 * Crée une carte de chanson
 */
function createTrackCard(track) {
    const isFav = FavoritesManager.isFavorite(track.id);
    
    const card = createElement('div', { class: 'track-card' }, `
        <div class="track-image-container">
            <img src="${track.cover}" alt="${track.title}" class="track-image" />
            <div class="track-overlay">
                <button class="play-btn" data-track-id="${track.id}" title="Écouter">
                    ▶ Aperçu
                </button>
            </div>
        </div>
        <div class="track-info">
            <h3 class="track-title">${truncateText(track.title, 40)}</h3>
            <p class="track-artist">${truncateText(track.artist, 35)}</p>
            <p class="track-album">${truncateText(track.album, 35)}</p>
            <div class="track-footer">
                <span class="track-duration">⏱ ${formatDuration(track.duration)}</span>
                <button class="favorite-btn ${isFav ? 'active' : ''}" 
                        data-track-id="${track.id}" 
                        data-track="${JSON.stringify(track)}">
                    ${isFav ? '❤️' : '🤍'}
                </button>
            </div>
        </div>
    `);

    // Event listeners
    const playBtn = card.querySelector('.play-btn');
    const favoriteBtn = card.querySelector('.favorite-btn');

    playBtn.addEventListener('click', () => openAudioModal(track));
    favoriteBtn.addEventListener('click', (e) => handleFavoriteClick(e, track));

    return card;
}

/**
 * Ouvre le modal du lecteur audio
 */
function openAudioModal(track) {
    if (!track.preview) {
        showToast('Aucun aperçu audio disponible pour cette chanson', 'info');
        return;
    }

    playerImage.src = track.cover;
    playerTitle.textContent = track.title;
    playerArtist.textContent = `${track.artist} - ${track.album}`;
    audioPlayer.src = track.preview;
    
    toggleElement(audioModal, true);
    audioPlayer.play();
}

/**
 * Ferme le modal du lecteur audio
 */
function closeAudioModal() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    toggleElement(audioModal, false);
}

/**
 * Gère le clic sur le bouton favori
 */
function handleFavoriteClick(e, track) {
    e.stopPropagation();
    
    const btn = e.currentTarget;
    const isFav = FavoritesManager.toggle(track);
    
    btn.classList.toggle('active', isFav);
    btn.textContent = isFav ? '❤️' : '🤍';
    
    const message = isFav 
        ? `"${track.title}" ajouté aux favoris` 
        : `"${track.title}" supprimé des favoris`;
    showToast(message, 'success');
}

/**
 * Met à jour les boutons favoris
 */
function updateFavoriteButtons() {
    const buttons = document.querySelectorAll('.favorite-btn');
    buttons.forEach(btn => {
        const trackId = parseInt(btn.dataset.trackId);
        const isFav = FavoritesManager.isFavorite(trackId);
        
        btn.classList.toggle('active', isFav);
        btn.textContent = isFav ? '❤️' : '🤍';
    });
}

/**
 * Affiche le message "Aucun résultat"
 */
function displayNoResults() {
    resultsContainer.innerHTML = '';
    toggleElement(noResults, true);
    toggleElement(paginationContainer, false);
}

/**
 * Met à jour les contrôles de pagination
 */
function updatePagination() {
    const totalPages = Math.ceil(totalResults / deezerAPI.resultsPerPage);
    
    if (totalPages <= 1) {
        toggleElement(paginationContainer, false);
        return;
    }

    toggleElement(paginationContainer, true);
    pageInfo.textContent = `Page ${currentPage + 1} sur ${totalPages}`;
    
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage >= totalPages - 1;
}

/**
 * Traite la page précédente
 */
async function handlePreviousPage() {
    if (currentPage > 0) {
        currentPage--;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        await performSearch(currentQuery, currentPage);
    }
}

/**
 * Traite la page suivante
 */
async function handleNextPage() {
    const totalPages = Math.ceil(totalResults / deezerAPI.resultsPerPage);
    if (currentPage < totalPages - 1) {
        currentPage++;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        await performSearch(currentQuery, currentPage);
    }
}

/**
 * Charge et affiche les chansons populaires
 */
async function loadPopularTracks() {
    showLoadingSpinner();
    
    try {
        const results = await deezerAPI.search('music', 0);
        
        if (results.data && results.data.length > 0) {
            currentResults = results.data.map(normalizeTrackData);
            displayResults(currentResults);
        }
    } catch (error) {
        console.error('Erreur lors du chargement des chansons populaires:', error);
    } finally {
        hideLoadingSpinner();
    }
}

console.log('✓ App chargée');
