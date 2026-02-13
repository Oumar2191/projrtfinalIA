// ===================================
// Page des Favoris
// ===================================

const favoritesContainer = document.getElementById('favoritesContainer');
const noFavoritesMessage = document.getElementById('noFavorites');
const audioModal = document.getElementById('audioModal');
const closeBtn = document.querySelector('.close-btn');
const audioPlayer = document.getElementById('audioPlayer');
const playerImage = document.getElementById('playerImage');
const playerTitle = document.getElementById('playerTitle');
const playerArtist = document.getElementById('playerArtist');

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    loadFavorites();
});

/**
 * Initialise les event listeners
 */
function initializeEventListeners() {
    closeBtn.addEventListener('click', closeAudioModal);
    audioModal.addEventListener('click', (e) => {
        if (e.target === audioModal) {
            closeAudioModal();
        }
    });

    // Écoute les changements de favoris
    window.addEventListener('favoritesChanged', loadFavorites);
}

/**
 * Charge et affiche les favoris
 */
function loadFavorites() {
    const favorites = FavoritesManager.getAll();
    favoritesContainer.innerHTML = '';

    if (favorites.length === 0) {
        toggleElement(favoritesContainer, false);
        toggleElement(noFavoritesMessage, true);
        return;
    }

    toggleElement(noFavoritesMessage, false);
    toggleElement(favoritesContainer, true);

    favorites.forEach((track) => {
        const card = createFavoriteCard(track);
        favoritesContainer.appendChild(card);
        fadeInElement(card);
    });
}

/**
 * Crée une carte de favori
 */
function createFavoriteCard(track) {
    const card = createElement('div', { class: 'track-card' }, `
        <div class="track-image-container">
            <img src="${track.cover}" alt="${track.title}" class="track-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23ddd%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22Arial%22 font-size=%2224%22 fill=%22%23999%22%3ENo Image%3C/text%3E%3C/svg%3E'" />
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
                <button class="favorite-btn active" 
                        data-track-id="${track.id}" 
                        data-track="${JSON.stringify(track)}"
                        title="Retirer des favoris">
                    ❤️
                </button>
            </div>
        </div>
    `);

    const playBtn = card.querySelector('.play-btn');
    const favoriteBtn = card.querySelector('.favorite-btn');

    playBtn.addEventListener('click', () => openAudioModal(track));
    favoriteBtn.addEventListener('click', (e) => handleRemoveFavorite(e, track));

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
 * Gère la suppression d'un favori
 */
function handleRemoveFavorite(e, track) {
    e.stopPropagation();
    
    if (confirm(`Êtes-vous sûr de vouloir retirer "${track.title}" des favoris ?`)) {
        FavoritesManager.remove(track.id);
        showToast(`"${track.title}" retiré des favoris`, 'success');
        loadFavorites();
    }
}

console.log('✓ Favorites chargé');
