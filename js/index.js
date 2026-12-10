const searches = [
    "action",
    "comedy",
    "romance",
    "horror",
    "adventure",
    "drama",
    "fantasy",
    "thriller",
    "animation",
    "science",
    "space",
    "magic",
    "king",
    "love",
    "war",
    "family"
];

const container = document.getElementById("movies-container");
const loadMoreButton = document.getElementById("load-more");

let currentSearchIndex = 0;
let currentPage = 1;
let displayedMovies = new Set();

async function displayMovies() {
    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Chargement...";

    let added = 0;

    while (added < 14 && currentSearchIndex < searches.length) {
        const search = searches[currentSearchIndex];

     const response = await fetch(
     `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}&page=${currentPage}`
        );

        const data = await response.json();

        if (data.Response === "True") {
            for (const movie of data.Search) {
                if (added >= 14) break;

                if (!displayedMovies.has(movie.imdbID)) {
                    displayedMovies.add(movie.imdbID);

                    const card = document.createElement("div");
                    card.classList.add("movie-card");

                    card.innerHTML = `
                       <img src="${movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/300x450/351D27/F3E6D8?text=No+Poster"}" alt="${movie.Title}" onerror="this.onerror=null;this.src='https://placehold.co/300x450/351D27/F3E6D8?text=No+Poster'">
                        <h3>${movie.Title}</h3>
                        <p>${movie.Year}</p>
                        <a href="movie.html?id=${movie.imdbID}">Voir détails</a>
                    `;

                    container.appendChild(card);
                    added++;
                }
            }

            if (currentPage < Math.ceil(Number(data.totalResults) / 10)) {
                currentPage++;
            } else {
                currentSearchIndex++;
                currentPage = 1;
            }
        } else {
            currentSearchIndex++;
            currentPage = 1;
        }
    }

    loadMoreButton.disabled = false;
    loadMoreButton.textContent = "Voir plus";

    if (currentSearchIndex >= searches.length) {
        loadMoreButton.style.display = "none";
    }
}

displayMovies();

loadMoreButton.addEventListener("click", displayMovies);
const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});