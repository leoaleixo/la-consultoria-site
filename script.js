const toggle = document.querySelector('.menu-toggle');
const mobile = document.getElementById('menu-mobile');
function setMenu(open) {
  mobile.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobile.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobile.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(min-width: 961px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});
document.getElementById('year').textContent = new Date().getFullYear();
