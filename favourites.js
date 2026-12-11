// favourites.js — избранные рецепты в localStorage

let favourites = [];

try {
    const saved = JSON.parse(readPreference("favourites"));
    if (Array.isArray(saved)) {
        favourites = [...new Set(saved.filter(id => recipes.some(recipe => recipe.id === id)))];
    }
} catch {
    // Discard malformed saved favourites.
}

// Check whether a recipe is saved.
function isFavourite(id) {
    return favourites.includes(id);
}

// Toggle a recipe and persist the updated list.
function toggleFavourite(id) {
    if (isFavourite(id)) {
        favourites = favourites.filter(function (f) { return f !== id; });
    } else {
        favourites.push(id);
    }
    writePreference("favourites", JSON.stringify(favourites));
}
