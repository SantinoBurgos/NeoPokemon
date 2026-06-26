const STORAGE_KEY = 'pokedex_favorites';

export function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function toggleFavorite(pokemon) {
  const favorites = getFavorites();
  const index = favorites.findIndex(fav => fav.id === pokemon.id);
  let isSaved = false;

  if (index >= 0) {
    favorites.splice(index, 1); // lo saca si ya existía
  } else {
    favorites.push({
      id: pokemon.id,
      name: pokemon.name,
      sprites: pokemon.sprites,
      types: pokemon.types
    });
    isSaved = true;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  
  // sincroniza el contador visual de la barra de navegación
  const badge = document.getElementById('fav-count');
  if (badge) badge.textContent = favorites.length;
  
  return isSaved;
}

export function isFavorite(pokemonId) {
  const favorites = getFavorites();
  return favorites.some(fav => fav.id === pokemonId);
}