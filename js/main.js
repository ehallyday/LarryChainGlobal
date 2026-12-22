/* Tracking hook: any element with data-track pushes a GA4-ready event.
   No analytics ID yet; events wait in window.dataLayer until one is added at launch. */
window.dataLayer = window.dataLayer || [];

document.addEventListener('click', function (event) {
  var target = event.target.closest('[data-track]');
  if (!target) return;
  window.dataLayer.push({ event: target.getAttribute('data-track') });
});
