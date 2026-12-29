
/* =========================================
   PIXEL & BREW
   DYNAMIC GAME LIBRARY API
   ========================================= */

// Official university-provided API
const API_URL =
    "https://ulaw-computing.github.io/home/module_resources/web-technologies/pixelbrew/api.json";

// HTML elements
const gameGrid = document.getElementById("game-grid");
const gameCount = document.getElementById("game-count");

const searchInput = document.getElementById("game-search");
const categoryFilter = document.getElementById("category-filter");
const vibeFilter = document.getElementById("vibe-filter");
const availabilityFilter = document.getElementById("availability-filter");

const resetButton = document.getElementById("reset-filters");
const retryButton = document.getElementById("retry-button");

const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const emptyMessage = document.getElementById("empty-message");

let allGames = [];


// Safely escape API text before inserting it into HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


// Convert API availability into a consistent boolean
function isGameAvailable(value) {
    return value === true ||
        String(value).toLowerCase() === "true" ||
        String(value).toLowerCase() === "yes";
}


// LOAD DATA FROM API
async function loadGames() {

    loadingMessage.hidden = false;
    errorMessage.hidden = true;
    emptyMessage.hidden = true;

    gameGrid.innerHTML = "";
    gameGrid.setAttribute("aria-busy", "true");

    gameCount.textContent = "Loading games...";

    try {

        const response = await fetch(API_URL, {
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Unable to retrieve game data.");
        }

        const data = await response.json();

        // Support either a direct array or an object containing games
        const games = Array.isArray(data)
            ? data
            : data.games;

        if (!Array.isArray(games)) {
            throw new Error("The API returned an unexpected data format.");
        }

        // Validate the records before displaying them
        allGames = games.filter(game =>
            game &&
            game.id !== undefined &&
            typeof game.title === "string" &&
            typeof game.category === "string"
        );

        if (allGames.length === 0) {
            throw new Error("No valid game records were returned.");
        }

        loadingMessage.hidden = true;

        gameGrid.setAttribute("aria-busy", "false");

        displayGames(allGames);

    } catch (error) {

        console.error("Game library error:", error);

        loadingMessage.hidden = true;

        errorMessage.hidden = false;

        gameCount.textContent = "Games unavailable";

        gameGrid.setAttribute("aria-busy", "false");

    }

}


// DISPLAY GAME CARDS
function displayGames(games) {

    gameGrid.innerHTML = "";

    emptyMessage.hidden = games.length !== 0;

    gameCount.textContent =
        `${games.length} ${games.length === 1 ? "game" : "games"} found`;

    games.forEach(game => {

        const available = isGameAvailable(game.available);

        const card = document.createElement("article");

        card.className = "game-card";

        card.innerHTML = `

            <div class="game-card-top">

                <span class="game-category">
                    ${escapeHTML(game.category)}
                </span>

                <span class="availability ${available ? "available" : "unavailable"}">
                    ${available ? "● Available" : "● Unavailable"}
                </span>

            </div>

            <div class="game-card-icon" aria-hidden="true">
                ${getGameIcon(game.category)}
            </div>

            <div class="game-card-content">

                <p class="game-vibe">
                    ${escapeHTML(game.vibe || "Game")}
                </p>

                <h3>${escapeHTML(game.title)}</h3>

                <p class="game-description">
                    ${escapeHTML(game.description || "Discover this game at Pixel & Brew.")}
                </p>

                <div class="game-details">

                    <span>
                        <strong>◷</strong>
                        ${escapeHTML(game.duration_mins ?? "N/A")} mins
                    </span>

                    <span>
                        <strong>♟</strong>
                        Up to ${escapeHTML(game.max_players ?? "N/A")} players
                    </span>

                </div>

            </div>

            <div class="game-card-footer">

                <span class="${available ? "status-text" : "status-text muted"}">
                    ${available ? "Ready to play" : "Temporarily unavailable"}
                </span>

            </div>

        `;

        gameGrid.appendChild(card);

    });

}


// CATEGORY ICONS
function getGameIcon(category) {

    const icons = {
        "Party": "🎉",
        "Strategy": "🧠",
        "Cooperative": "🤝",
        "Card Game": "🃏",
        "Retro Video Game": "🕹️"
    };

    return icons[category] || "🎲";

}


// SEARCH AND FILTER FUNCTIONALITY
function filterGames() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;
    const selectedVibe = vibeFilter.value;
    const selectedAvailability = availabilityFilter.value;

    const filteredGames = allGames.filter(game => {

        const title = String(game.title || "").toLowerCase();
        const description = String(game.description || "").toLowerCase();

        const matchesSearch =
            title.includes(searchTerm) ||
            description.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            game.category === selectedCategory;

        const matchesVibe =
            selectedVibe === "all" ||
            game.vibe === selectedVibe;

        const available = isGameAvailable(game.available);

        const matchesAvailability =
            selectedAvailability === "all" ||
            (selectedAvailability === "available" && available) ||
            (selectedAvailability === "unavailable" && !available);

        return matchesSearch &&
            matchesCategory &&
            matchesVibe &&
            matchesAvailability;

    });

    displayGames(filteredGames);

}


// RESET FILTERS
function resetFilters() {

    searchInput.value = "";

    categoryFilter.value = "all";

    vibeFilter.value = "all";

    availabilityFilter.value = "all";

    displayGames(allGames);

}


// EVENT LISTENERS
searchInput.addEventListener("input", filterGames);

categoryFilter.addEventListener("change", filterGames);

vibeFilter.addEventListener("change", filterGames);

availabilityFilter.addEventListener("change", filterGames);

resetButton.addEventListener("click", resetFilters);

retryButton.addEventListener("click", loadGames);


// INITIALISE THE GAME LIBRARY
loadGames();
