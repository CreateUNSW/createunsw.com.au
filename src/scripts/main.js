// Site-wide behaviour, loaded on every page by BaseLayout.astro.
// Replaces the old js/main.js, which needed jQuery and Bootstrap's JavaScript.

// Mobile navigation: the hamburger button opens and closes the menu,
// and clicking anywhere else closes it.
const toggler = document.querySelector('[data-nav-toggle]');
const menu = document.getElementById('main-nav');

function setMenuOpen(open) {
  if (!toggler || !menu) return;
  menu.classList.toggle('show', open);
  toggler.setAttribute('aria-expanded', String(open));
}

toggler?.addEventListener('click', (event) => {
  event.stopPropagation();
  setMenuOpen(!menu?.classList.contains('show'));
});

document.addEventListener('click', (event) => {
  if (menu?.classList.contains('show') && !menu.contains(event.target)) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

// External links open in a new tab.
for (const link of document.querySelectorAll('a[href^="http://"], a[href^="https://"]')) {
  if (link.host === window.location.host) continue;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

// Accordions: a `.accordion` button expands the element right after it.
for (const button of document.querySelectorAll('.accordion')) {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
    const panel = button.nextElementSibling;
    if (!panel) return;
    panel.style.maxHeight = panel.style.maxHeight ? '' : `${panel.scrollHeight}px`;
  });
}

// Back-to-top button: appears after scrolling down 200px.
const topBtn = document.getElementById('topBtn');

function updateTopBtn() {
  topBtn?.classList.toggle('show', window.scrollY > 200);
}

window.addEventListener('scroll', updateTopBtn, { passive: true });
updateTopBtn();
topBtn?.addEventListener('click', () => window.scrollTo({ top: 0 }));
