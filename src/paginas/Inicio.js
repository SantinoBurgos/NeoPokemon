import { fetchPokemons } from '../utilidades/api.js';
import { createPokemonCard } from '../componentes/PokemonCard.js';

let allPokemons = []; 

export async function renderHome(container) {

  container.innerHTML = `
    <header class="hero">
      
      <h1>Neo <em>Pokémon</em></h1>
      <p class="hero-sub">Busca tus Pokémon favoritos</p>
      

      <div class="search-wrapper">
        <div class="search-bar">
          <input type="text" id="search-input" placeholder="Buscar por nombre o numero...">
          <button id="search-btn">Buscar</button>
        </div>
      </div>
    </header>


    <div class="controls-bar">
      <select id="filter-type">
        <option value="">Todos los tipos</option>
        <option value="grass">Planta</option>
        <option value="fire">Fuego</option>
        <option value="water">Agua</option>
        <option value="bug">Bicho</option>
        <option value="normal">Normal</option>
        <option value="poison">Veneno</option>
        <option value="electric">Eléctrico</option>
        <option value="ground">Tierra</option>
        <option value="fairy">Hada</option>
        <option value="fighting">Lucha</option>
        <option value="psychic">Psíquico</option>
        <option value="rock">Roca</option>
        <option value="ghost">Fantasma</option>
        <option value="ice">Hielo</option>
        <option value="dragon">Dragón</option>
      </select>


      <select id="sort-order">
        <option value="id-asc">Número (Menor a Mayor)</option>
        <option value="id-desc">Número (Mayor a Menor)</option>
        <option value="name-asc">Nombre (A - Z)</option>
        <option value="name-desc">Nombre (Z - A)</option>
      </select>


      <div class="results-count" id="results-count">Cargando Pokédex...</div>
    </div>

    <div class="loader-wrap" id="loader">
      <div class="spinner"></div>
      <p>Consultando base de datos...</p>
    </div>

    <div class="pokemon-grid" id="pokemon-grid"></div>
    <div id="error-container"></div>
  `;


  const grid = document.getElementById('pokemon-grid');
  const loader = document.getElementById('loader');
  const errorContainer = document.getElementById('error-container');
  const countBadge = document.getElementById('results-count');

  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const filterType = document.getElementById('filter-type');
  const sortOrder = document.getElementById('sort-order');

  
  if (allPokemons.length === 0) { 
    
    try {
      allPokemons = await fetchPokemons(151); 
    } catch (err) {
      loader.style.display = 'none';
      errorContainer.innerHTML = `
        <div class="error-msg">
          <h3>Error al conectar con la API!</h3>
          <p>No pudimos sincronizar con la PokéAPI. Comproba tu conexión a internet.</p>
        </div>`;
      return;
    }
  }

  loader.style.display = 'none';
  grid.style.display = 'grid';

  // buscador, filtro
  function updateGrid() {
    let query = searchInput.value.toLowerCase().trim();
    let typeSelected = filterType.value;
    let order = sortOrder.value;

    let filtered = allPokemons.filter(poke => {
      const matchesSearch = poke.name.includes(query) || String(poke.id) === query;
      const matchesType = typeSelected === "" || poke.types.some(t => t.type.name === typeSelected);
      return matchesSearch && matchesType;
    });

    // reglas de ordenamiento
    if (order === 'id-asc') filtered.sort((a, b) => a.id - b.id);
    if (order === 'id-desc') filtered.sort((a, b) => b.id - a.id);
    if (order === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (order === 'name-desc') filtered.sort((a, b) => b.name.localeCompare(a.name));

    grid.innerHTML = '';
    countBadge.textContent = `${filtered.length} Pokémon encontrados`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1;" class="empty-state">
          <span class="empty-icon">🔍</span>
          <h3>Ningun resultado para tu busqueda</h3>
        </div>`;
      return;
    }

    filtered.forEach(poke => {
      grid.appendChild(createPokemonCard(poke));
    });
  }

  // actualizar lista
  searchBtn.addEventListener('click', updateGrid);
  searchInput.addEventListener('input', updateGrid);
  filterType.addEventListener('change', updateGrid);
  sortOrder.addEventListener('change', updateGrid);

  updateGrid();
}