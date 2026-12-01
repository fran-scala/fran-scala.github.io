const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.getElementById('main-navigation');

if (menuToggle && mainNavigation) {
  const header = menuToggle.closest('.top');
  const mobileMenu = window.matchMedia('(max-width: 1100px)');
  const setMenuOpen = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  };

  header.classList.add('nav-ready');
  menuToggle.hidden = false;
  menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  mainNavigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
  mobileMenu.addEventListener('change', () => setMenuOpen(false));
}
