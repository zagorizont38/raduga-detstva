const header = document.querySelector('.header');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = header.classList.toggle('header--open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    header.classList.remove('header--open');
    burger.setAttribute('aria-expanded', 'false');
  }
});
