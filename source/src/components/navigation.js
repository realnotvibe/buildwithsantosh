import { createIcons, Menu, X } from 'lucide';

export function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');

  const setHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 18);
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });

  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i><span class="sr-only">${open ? 'Close' : 'Open'} menu</span>`;
    createIcons({ icons: { Menu, X } });
  });

  links?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));
}
