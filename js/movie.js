const detailsContainer = document.getElementById("movie-details");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

async function getMovieDetails() {
    if (!movieId) {
        detailsContainer.textContent = "Aucun film sélectionné.";
        return;
    }

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}&plot=full`
    );

    const movie = await response.json();

    if (movie.Response === "True") {
        const dvdDate = movie.DVD && movie.DVD !== "N/A"
            ? new Date(movie.DVD).toLocaleDateString("fr-FR")
            : "Non disponible";
        const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        const isFavorite = favorites.some(item => item.imdbID === movie.imdbID);

        const favoriteButtonText = isFavorite
            ? "Retirer des favoris ❤️"
            : "Ajouter aux favoris ❤️";
            const rating = Number(movie.imdbRating);
const stars = movie.imdbRating !== "N/A"
    ? Math.round(rating / 2)
    : 0;

const starsHTML = "★".repeat(stars) + "☆".repeat(5 - stars);
        detailsContainer.innerHTML = `
        <button id="favorite-button">${favoriteButtonText}</button>
            <h2>${movie.Title}</h2>
            <img src="${movie.Poster}" alt="${movie.Title}">
            <p><strong>Année :</strong> ${movie.Year}</p>
            <p><strong>Genre :</strong> ${movie.Genre}</p>
            <p><strong>Acteurs :</strong> ${movie.Actors}</p>
            <p><strong>Résumé :</strong> ${movie.Plot}</p>
           <p class="movie-rating">
    <strong>Note :</strong>
    <span class="stars">${starsHTML}</span>
    ${movie.imdbRating !== "N/A" ? `${stars}/5` : "Non disponible"}
</p>
            <p><strong>Sortie DVD :</strong> ${dvdDate}</p>
        `;
    } else {
        detailsContainer.textContent = "Film introuvable.";
    }
}

getMovieDetails();

detailsContainer.addEventListener("click", (event) => {
    if (event.target.id === "favorite-button") {
        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        const existingIndex = favorites.findIndex(
            item => item.imdbID === movieId
        );

        if (existingIndex !== -1) {
            favorites.splice(existingIndex, 1);
            event.target.textContent = "Ajouter aux favoris ❤️";
        } else {
            favorites.push({
                imdbID: movieId,
                Title: document.querySelector("#movie-details h2").textContent,
                Poster: document.querySelector("#movie-details img").src,
                Year: document.querySelector("#movie-details p").textContent
            });

            event.target.textContent = "Retirer des favoris ❤️";
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
    }
});