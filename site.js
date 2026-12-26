'use strict';

const menuButton = document.querySelector('.toggle');
const nav = document.querySelector('#navigatie');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}
menuButton.addEventListener('click', () => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !event.target.closest('.top')) setMenu(false);
});
matchMedia('(min-width: 960px)').addEventListener('change', () => setMenu(false));

document.querySelectorAll('[data-open]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const panel = document.getElementById(trigger.dataset.open);
    panel.showModal();
    panel.scrollTop = 0;
  });
});
document.querySelectorAll('dialog').forEach(panel => {
  panel.addEventListener('click', event => {
    if (event.target.closest('[data-dismiss],a[href^="#"]')) panel.close();
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
});
