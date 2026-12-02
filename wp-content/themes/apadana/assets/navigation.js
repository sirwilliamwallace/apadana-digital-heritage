(() => {
  'use strict';
  const button = document.querySelector('.nav-toggle');
  const menu = document.getElementById('primary-navigation');
  if (!button || !menu) return;
  const mobile = window.matchMedia('(max-width: 660px)');
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  };
  const sync = () => {
    button.hidden = !mobile.matches;
    setOpen(!mobile.matches);
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', event => {
    if (mobile.matches && event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  mobile.addEventListener('change', sync);
  sync();
  menu.dataset.ready = 'true';
})();
