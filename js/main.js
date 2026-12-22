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
      var started = video.play();
      if (started) started.catch(function () {}); /* interrupted by another video */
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
document.addEventListener('DOMContentLoaded', function () {
  if (!window.GLightbox) return;

  var options = { selector: '.glightbox', loop: true };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    options.openEffect = options.closeEffect = options.slideEffect = 'none';
  }
  window.GLightbox(options);
});

/* Inspection form: check the fields, then open WhatsApp with the request filled in. */
(function () {
  var form = document.getElementById('inspection-form');
  if (!form) return;
  var success = document.getElementById('form-success');
  form.noValidate = true;

  /* Nigerian mobile: 070, 080, 081, 090, 091, or the same after +234. */
  function validPhone(value) {
    return /^(?:\+?234|0)(?:70|80|81|90|91)\d{8}$/.test(value.replace(/[\s().-]/g, ''));
  }

  function check(field) {
    var value = field.value.trim();
    var ok = field.name === 'phone' ? validPhone(value) : value !== '';
    field.setAttribute('aria-invalid', String(!ok));
    document.getElementById(field.getAttribute('aria-describedby')).hidden = ok;
    return ok;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var bad = Array.prototype.filter.call(form.querySelectorAll('[required]'), function (field) {
      return !check(field);
    });
    if (bad.length) {
      bad[0].focus();
      return;
    }

    var data = new FormData(form);
    var lines = ['Hello Larry Chain Global Properties, I would like to book an inspection.'];
    [['name', 'Name'], ['phone', 'Phone'], ['date', 'Preferred date'], ['unit', 'Unit type'], ['budget', 'Budget']]
      .forEach(function (pair) {
        var value = String(data.get(pair[0]) || '').trim();
        if (value) lines.push(pair[1] + ': ' + value);
      });
    var url = 'https://wa.me/2348136603589?text=' + encodeURIComponent(lines.join('\n'));

    var lead = { event: 'lead' };
    new URLSearchParams(window.location.search).forEach(function (value, key) {
      if (key.indexOf('utm_') === 0) lead[key] = value;
    });
    window.dataLayer.push(lead);

    window.open(url, '_blank', 'noopener');
    success.querySelector('[data-name]').textContent = String(data.get('name')).trim();
    success.querySelector('[data-continue]').href = url;
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  form.addEventListener('input', function (event) {
    if (event.target.getAttribute('aria-invalid') === 'true') check(event.target);
  });
})();

/* Floating buttons stay out of the way while the top section is on screen. */
(function () {
  var bar = document.querySelector('.float');
  var hero = document.getElementById('home');
  if (!bar || !hero || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    bar.classList.toggle('is-hidden', entries[0].isIntersecting);
  }).observe(hero);
})();

/* Load each video's poster picture only when it is close to the screen. */
(function () {
  var videos = document.querySelectorAll('video[data-poster]');
  function load(video) { video.poster = video.getAttribute('data-poster'); }
  if (!('IntersectionObserver' in window)) return videos.forEach(load);
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      load(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '300px 300px' });
  videos.forEach(function (video) { observer.observe(video); });
})();

/* Underline the menu link for the section on screen. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var links = document.querySelectorAll('.site-nav li a');
  function mark(id) {
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) mark(entry.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section').forEach(function (section) { observer.observe(section); });
})();
