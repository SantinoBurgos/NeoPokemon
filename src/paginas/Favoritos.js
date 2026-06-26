import { getFavorites } from '../utilidades/favoritos.js';
import { createPokemonCard } from '../componentes/PokemonCard.js';

// pagina de los pokemon guardados
export function renderFavorites(container) {
  container.innerHTML = `
    <div class="page-header">
      <h2>Mis Favoritos</h2>
      <p>Tu listado personalizado</p>
    </div>
    
    <div class="pokemon-grid" id="favorites-grid"></div>
  `;


  const grid = document.getElementById('favorites-grid');
  const listaFavs = getFavorites();

  // si no hay ninguno guardado, saldra el aviso
  if (listaFavs.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1;" class="empty-state">
        <span class="empty-icon">❤️</span>
        <h3>Tu Pokédex de favoritos está vacía</h3>
        <p>Volvé al inicio y marcá el corazón en tus Pokemon preferidos!</p>
        <button class="btn-primary" id="go-home-btn">Explorar Pokémon</button>
      </div>`;
      
    document.getElementById('go-home-btn').addEventListener('click', () => {
      document.getElementById('btn-home').click(); 
    });
    return;
  }

  // metemos los pokemon guardados
  listaFavs.forEach(poke => {
    //estructura por si falta algun dato al entrar al detalle
    const datosPokemon = {
      ...poke,
      height: poke.height || 10,
      stats: poke.stats || [{ stat: { name: 'hp' }, base_stat: 50 }],
      abilities: poke.abilities || [{ ability: { name: 'unknown' } }]
    };
    grid.appendChild(createPokemonCard(datosPokemon));
  });
}