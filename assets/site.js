const menu = document.querySelector('.menu');
const links = document.getElementById('nav-links');
const desktop = window.matchMedia('(min-width: 680px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.hidden = !desktop.matches && !open;
}

function syncMenu() {
  menu.hidden = desktop.matches;
  setMenu(false);
}

document.documentElement.classList.add('js');
syncMenu();
desktop.addEventListener('change', syncMenu);
menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') === 'false');
});
document.querySelector('.masthead').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, {rootMargin: '0px 0px -24px'});

  document.querySelectorAll('.panel').forEach((panel) => observer.observe(panel));
}
