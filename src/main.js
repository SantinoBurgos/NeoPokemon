import './style.css';
import { renderHome } from './paginas/Inicio.js';
import { renderFavorites } from './paginas/Favoritos.js';
import { getFavorites } from './utilidades/favoritos.js';

// estructura base de la aplicacion 
const app = document.getElementById('app');

app.innerHTML = `<nav class="navbar">
    <a class="navbar-brand" id="logo-nav">Neo<span>Dex</span></a>
    <div class="navbar-nav">
      <button class="nav-link active" id="btn-home">🏠 Inicio</button>
      <button class="nav-link" id="btn-favs">
        ❤️ Favoritos <span class="fav-badge" id="fav-count">0</span>
      </button>
    </div>
  </nav>
  <main id="app-container"></main>
`;

const container = document.getElementById('app-container');
const btnHome = document.getElementById('btn-home');
const btnFavs = document.getElementById('btn-favs');
const logoNav = document.getElementById('logo-nav');
const badge = document.getElementById('fav-count');

// sincroniza el contador de favoritos apenas carga la app
const listaInicial = getFavorites();
badge.textContent = listaInicial.length;

// manejo de navegacion activa
function setPageActive(activeBtn) {
  document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
  if (activeBtn) activeBtn.classList.add('active');
}

//eventos para cambiar de pagina
btnHome.addEventListener('click', () => {
  setPageActive(btnHome);
  renderHome(container);
});

logoNav.addEventListener('click', () => {
  setPageActive(btnHome);
  renderHome(container);
});

btnFavs.addEventListener('click', () => {
  setPageActive(btnFavs);
  renderFavorites(container);
});

// carga la pagina de inicio al arrancar
renderHome(container);