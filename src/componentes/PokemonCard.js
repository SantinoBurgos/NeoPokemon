import { isFavorite, toggleFavorite } from '../utilidades/favoritos.js';
import { renderDetail } from '../paginas/Detalles.js';

// genera la tarjeta de cada pokemon
export function createPokemonCard(pokemon) {
  const card = document.createElement('div');
  card.className = 'pokemon-card';
  
  const idFormateado = `#${String(pokemon.id).padStart(3, '0')}`;
  const tipoPrincipal = pokemon.types[0].type.name;
  const imagen = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
  const favorited = isFavorite(pokemon.id);


  card.innerHTML = `
    <img src="${imagen}" alt="${pokemon.name}" class="pokemon-img" loading="lazy">
    <div class="card-body">
      <h3 class="card-name">${pokemon.name.toUpperCase()}</h3>
      <div class="card-meta">
        <span><strong>ID:</strong> ${idFormateado}</span>
        <span><strong>Altura:</strong> ${pokemon.height / 10} m</span>
      </div>
    </div>
    <div class="card-footer">
      <span class="card-type">${tipoPrincipal}</span>
      <button class="btn-fav ${favorited ? 'saved' : ''}" title="Favorito">
        ${favorited ? '❤️' : '🤍'}
      </button>
    </div>
  `;


  // detalle al clickear
  card.addEventListener('click', (e) => {
    if (e.target.closest('.btn-fav')) return;
    const container = document.getElementById('app-container');
    renderDetail(container, pokemon);
  });

  // logica del boton de favoritos
  const btnFav = card.querySelector('.btn-fav');
  btnFav.addEventListener('click', () => {
    const saved = toggleFavorite(pokemon);
    btnFav.classList.toggle('saved', saved);
    btnFav.innerHTML = saved ? '❤️' : '🤍';
  });

  return card;
}