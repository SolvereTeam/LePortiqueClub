const menu = document.querySelector('#mobile-menu');
const button = document.querySelector('button[aria-controls="mobile-menu"]');
function toggle(open) {
  menu.toggleAttribute('data-open', open);
  button.setAttribute('aria-expanded', String(open));
}
button.addEventListener('click', () => toggle(!menu.hasAttribute('data-open')));
menu.addEventListener('click', () => toggle(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.hasAttribute('data-open')) {
    toggle(false);
    button.focus();
  }
});
window.addEventListener('resize', () => toggle(false));
