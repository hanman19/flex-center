// Public-site navigation. The walkthrough's Previous control stays independent.
(() => {
  'use strict';
  const header = document.querySelector('.fc-site-header');
  if (!header) return;
  const menu = header.querySelector('.fc-header-menu');
  const triggers = Array.from(menu.querySelectorAll('[data-menu-toggle]'));
  const back = header.querySelector('.fc-page-back');
  const homePages = new Set(['/', '/business', '/personal', '/flex-platform-home.html']);
  const isHome = homePages.has(location.pathname);

  function showMenu(active) {
    for (const trigger of triggers) {
      const panel = document.getElementById(trigger.dataset.menuToggle);
      if (!panel) continue;
      const open = trigger === active;
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    }
  }
  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      showMenu(trigger.getAttribute('aria-expanded') === 'true' ? null : trigger);
    });
  }
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('a')) showMenu(null);
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target)) showMenu(null);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = triggers.find(button => button.getAttribute('aria-expanded') === 'true');
    if (!open) return;
    showMenu(null);
    open.focus();
  });

  // Re-selecting the guide takes readers to the top without adding a history entry.
  menu.querySelector('.fc-guide-link[aria-current="page"]')?.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.scrollTo(0, 0);
  });

  function sizeHeader() {
    const height = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--fc-top-height', height + 'px');
  }
  function updateBack() {
    back.disabled = isHome && history.length < 2;
  }
  back.addEventListener('click', () => {
    if (history.length > 1) {
      history.back();
    } else if (!isHome) {
      location.assign(header.querySelector('.brand').href);
    }
  });
  window.addEventListener('pageshow', () => { showMenu(null); updateBack(); sizeHeader(); });
  window.addEventListener('hashchange', updateBack);
  if ('ResizeObserver' in window) new ResizeObserver(sizeHeader).observe(header);
  else window.addEventListener('resize', sizeHeader);
  updateBack();
  sizeHeader();
})();
