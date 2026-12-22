/* Tracking hook: any element with data-track pushes a GA4-ready event.
   No analytics ID yet; events wait in window.dataLayer until one is added at launch. */
window.dataLayer = window.dataLayer || [];

document.addEventListener('click', function (event) {
  var target = event.target.closest('[data-track]');
  if (!target) return;
  window.dataLayer.push({ event: target.getAttribute('data-track') });
});

/* Mobile menu */
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }

  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();
