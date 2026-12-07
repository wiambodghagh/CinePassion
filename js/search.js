const searchInput = document.getElementById("search-input");
const resultsContainer = document.getElementById("search-results");
const loadMoreButton = document.getElementById("load-more-search");

let currentPage = 1;
let currentSearch = "";
let requestId = 0;

async function searchMovies(query, page = 1, id) {
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`
        );

        const data = await response.json();

        // Ignore old requests
        if (id !== requestId) return;

        if (data.Response === "True") {
            const filteredMovies = data.Search.filter(movie =>
                movie.Title.toLowerCase().includes(query.toLowerCase())
            );

            filteredMovies.forEach(movie => {
                const card = document.createElement("div");
                card.classList.add("movie-card");

                card.innerHTML = `
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" alt="${movie.Title}">
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>
                    <a href="movie.html?id=${movie.imdbID}">Voir détails</a>
                `;

                resultsContainer.appendChild(card);
            });

            if (page === 1 && filteredMovies.length === 0) {
                resultsContainer.textContent = "Aucun film trouvé.";
            }

            loadMoreButton.style.display =
                Number(data.totalResults) > page * 10 ? "block" : "none";

        } else {
            resultsContainer.textContent = "Aucun film trouvé.";
            loadMoreButton.style.display = "none";
        }

    } catch (error) {
        if (id === requestId) {
            resultsContainer.textContent = "Erreur de connexion à l'API.";
        }
        console.error(error);
    }
}

searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value.trim();
    currentPage = 1;
    requestId++;

    resultsContainer.innerHTML = "";

    if (currentSearch.length >= 1) {
        searchMovies(currentSearch, 1, requestId);
    } else {
        loadMoreButton.style.display = "none";
    }
});

loadMoreButton.addEventListener("click", () => {
    currentPage++;
    searchMovies(currentSearch, currentPage, requestId);
});