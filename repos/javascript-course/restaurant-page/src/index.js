// ==============================
// IMPORTAMOS ESTILOS
// ==============================
import './style.css';

// ==============================
// IMPORTAMOS LOS MÓDULOS
// ==============================
import loadHome from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact.js';

// ==============================
// FUNCIÓN PARA LIMPIAR CONTENIDO
// ==============================
function clearContent() {
  const content = document.getElementById('content');
  content.innerHTML = '';
}

// ==============================
// EVENT LISTENERS DE LOS BOTONES
// ==============================
function setupTabs() {
  const homeBtn = document.getElementById('home-btn');
  const menuBtn = document.getElementById('menu-btn');
  const contactBtn = document.getElementById('contact-btn');

  homeBtn.addEventListener('click', () => {
    clearContent();
    loadHome();
  });

  menuBtn.addEventListener('click', () => {
    clearContent();
    loadMenu();
  });

  contactBtn.addEventListener('click', () => {
    clearContent();
    loadContact();
  });
}

// ==============================
// CARGA INICIAL
// ==============================
setupTabs();
loadHome();