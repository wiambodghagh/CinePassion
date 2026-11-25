
const favoritesContainer = document.getElementById("favorites-container");

// Récupérer les favoris depuis LocalStorage
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Afficher les films favoris
function displayFavorites() {
    favoritesContainer.innerHTML = "";

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = "<p>Aucun film dans vos favoris ❤️</p>";
        return;
    }

    favorites.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
            <a href="movie.html?id=${movie.imdbID}">Voir détails</a>
            <button class="remove-favorite">Supprimer ❤️</button>
        `;

        card.querySelector(".remove-favorite").addEventListener("click", () => {
            removeFavorite(movie.imdbID);
        });

        favoritesContainer.appendChild(card);
    });
}

// Supprimer un film des favoris
function removeFavorite(id) {
    favorites = favorites.filter(movie => movie.imdbID !== id);

    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayFavorites();
}

displayFavorites();
