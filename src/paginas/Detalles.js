import { renderHome } from './Inicio.js';
import { isFavorite, toggleFavorite } from '../utilidades/favoritos.js';

// muestra la info completa del pokemon seleccionado
export function renderDetail(container, pokemon) {
  const imagen = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
  const favorited = isFavorite(pokemon.id);

  
  container.innerHTML = `
    <div class="detail-page">
      <button class="detail-back" id="btn-back">⬅️ Volver a la Lista</button>
      
      <div class="detail-hero">
        <img src="${imagen}" alt="${pokemon.name}" class="detail-img">
        
        <div>
          <h2 class="detail-title">${pokemon.name.toUpperCase()}</h2>
          <div class="detail-native">Numero oficial: #${pokemon.id}</div>
          
          <div class="detail-tags">
            ${pokemon.types.map(t => `<span class="tag tag-type">${t.type.name}</span>`).join('')}
          </div>

          <button class="btn-fav-detail ${favorited ? 'saved' : ''}" id="btn-fav-detail">
            ${favorited ? '❤️ Sacar de favoritos' : '🤍 Guardar en favoritos'}
          </button>
        </div>
      </div>

      <h3>Estadisticas Base</h3><br>
      <div class="detail-stats">
        ${pokemon.stats.map(s => `
          <div class="stat-card">
            <div class="stat-label">${s.stat.name.replace('-', ' ')}</div>
            <div class="stat-value">${s.base_stat}</div>
          </div>
        `).join('')}
      </div>

      
      <div class="detail-section">
        <h3>Habilidades Especiales</h3>
        <div class="pill-list">
          ${pokemon.abilities.map(a => `<span class="pill">${a.ability.name}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  // volver al inicio
  document.getElementById('btn-back').addEventListener('click', () => renderHome(container));

  
  // guardar o sacar de favoritos 
  const btnFav = document.getElementById('btn-fav-detail');
  btnFav.addEventListener('click', () => {
    const saved = toggleFavorite(pokemon);
    btnFav.classList.toggle('saved', saved);
    btnFav.innerHTML = saved ? '❤️ Quitar de favoritos' : '🤍 Guardar en favoritos';
  });
}