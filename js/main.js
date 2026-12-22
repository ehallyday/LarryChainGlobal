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

/* Gallery videos: tap to play, one at a time. Without JavaScript the normal controls stay. */
(function () {
  var boxes = document.querySelectorAll('.video-box');

  boxes.forEach(function (box) {
    var video = box.querySelector('video');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'play';
    button.setAttribute('aria-label', 'Play video: ' + video.getAttribute('aria-label'));
    video.controls = false;
    box.appendChild(button);

    button.addEventListener('click', function () {
      video.play();
      video.focus();
    });

    video.addEventListener('play', function () {
      video.controls = true;
      button.hidden = true;
      button.style.display = 'none';
      box.classList.add('is-playing');
      boxes.forEach(function (other) {
        if (other !== box) other.querySelector('video').pause();
      });
    });
  });
})();

/* Photo lightbox. If the library does not load, each photo still opens as a normal link. */
if (window.GLightbox) {
  window.GLightbox({ selector: '.glightbox', loop: true });
}
