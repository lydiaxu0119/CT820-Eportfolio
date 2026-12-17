const toggle = document.querySelector('header button');
const menu = document.getElementById('menu');
const header = menu.closest('header');
toggle.hidden = false;
function closeMenus() {
  menu.querySelectorAll('details[open]').forEach(section => section.open = false);
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.onclick = () => {
  if (toggle.getAttribute('aria-expanded') === 'true') closeMenus();
  else toggle.setAttribute('aria-expanded', 'true');
};
menu.addEventListener('click', event => {
  const section = event.target.closest('summary')?.parentElement;
  if (!section) return;
  menu.querySelectorAll('details[open]').forEach(other => {
    if (!other.contains(section)) other.open = false;
  });
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const section = document.activeElement.closest('#menu details[open]') || menu.querySelector('details[open]');
  if (section) {
    section.open = false;
    section.querySelector('summary').focus();
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    closeMenus();
    toggle.focus();
  }
});
for (const type of ['click','focusin']) {
  document.addEventListener(type, event => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenus();
  });
}
