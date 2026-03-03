// Abrir e fechar campo de pesquisa
const searchBtn = document.getElementById('searchBtn');
const searchContainer = document.querySelector('.search-container');
const searchInput = document.getElementById('searchInput');
const menuHamburger = document.getElementById('menuHamburger');
const headerNav = document.getElementById('headerNav');

// Abrir campo de pesquisa ao clicar no botão
searchBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    searchContainer.classList.toggle('active');
    if (searchContainer.classList.contains('active')) {
        searchInput.focus();
    }
});

// Fechar campo ao clicar fora
document.addEventListener('click', function(e) {
    if (!searchContainer.contains(e.target)) {
        searchContainer.classList.remove('active');
    }
});

// Fechar ao pressionar ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        searchContainer.classList.remove('active');
    }
});

// Menu Hamburger
menuHamburger.addEventListener('click', function() {
    menuHamburger.classList.toggle('active');
    headerNav.classList.toggle('active');
});
