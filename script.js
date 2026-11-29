/* Pink Rodeo Tattoo Club: consent choice and click tracking. */

/* ==========================================================================
   REPLACE THE ID BELOW with your GA4 measurement ID (it starts with G-).
   Find it in GA4: Admin > Data streams > your web stream > Measurement ID.
   Leave it as G-XXXXXXXXXX and Google Analytics will simply not load.
   This is the only place the ID appears in the code.
   ========================================================================== */
var GA_MEASUREMENT_ID = 'G-WEJ9S352CD';
/* ========================================================================== */

(function () {
  'use strict';

  // Stores "granted" or "denied". The key changed on the day the banner started
  // to mention Google ads, so everyone who chose before is asked again.
  var STORAGE_KEY = 'prtc-analytics-consent-v2';
  try { window.localStorage.removeItem('prtc-analytics-consent'); } catch (e) { /* nothing to remove */ }

  var banner = document.getElementById('consent');
  var acceptButton = document.getElementById('consent-accept');
  var declineButton = document.getElementById('consent-decline');
  var reopenButton = document.getElementById('consent-reopen');

  var analyticsOn = false;
  var scriptRequested = false;

  // gtag() and the denied-by-default consent state are set up in index.html.
  function gtag() { window.dataLayer.push(arguments); }

  function idIsReal() {
    return /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID) && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX';
  }

  function readChoice() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveChoice(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* choice just won't be remembered */ }
  }

  function clearAnalyticsCookies() {
    var names = document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); });
    var hostParts = window.location.hostname.split('.');
    var domains = [window.location.hostname];
    for (var i = 1; i < hostParts.length - 1; i++) {
      domains.push('.' + hostParts.slice(i).join('.'));
    }
    names.forEach(function (name) {
      // _ga cookies belong to Google Analytics, _gcl cookies to Google ads measurement.
      if (name.indexOf('_ga') !== 0 && name.indexOf('_gcl') !== 0) { return; }
      domains.forEach(function (domain) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + domain;
      });
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    });
  }

  function enableAnalytics() {
    analyticsOn = true;
    if (!idIsReal()) { return; }
    window['ga-disable-' + GA_MEASUREMENT_ID] = false;
    // ad_storage and ad_user_data let Google Ads count a message that follows an ad click.
    // ad_personalization stays denied: no personalised ads or remarketing.
    gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted'
    });
    if (scriptRequested) { return; }
    scriptRequested = true;
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(tag);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  }

  function disableAnalytics() {
    analyticsOn = false;
    if (!idIsReal()) { return; }
    window['ga-disable-' + GA_MEASUREMENT_ID] = true;
    gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied'
    });
    clearAnalyticsCookies();
    try { window.localStorage.removeItem('_gcl_ls'); } catch (e) { /* nothing to remove */ }
  }

  function showBanner(moveFocus) {
    banner.hidden = false;
    if (moveFocus) { acceptButton.focus(); }
  }

  function hideBanner(returnFocus) {
    banner.hidden = true;
    if (returnFocus) { reopenButton.focus(); }
  }

  var reopened = false;

  acceptButton.addEventListener('click', function () {
    saveChoice('granted');
    enableAnalytics();
    hideBanner(reopened);
    reopened = false;
  });

  declineButton.addEventListener('click', function () {
    saveChoice('denied');
    disableAnalytics();
    hideBanner(reopened);
    reopened = false;
  });

  reopenButton.addEventListener('click', function () {
    reopened = true;
    showBanner(true);
  });

  // Click tracking. Buttons and links carry data-event and data-location
  // attributes in index.html; nothing is sent unless the visitor has accepted.
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('[data-event]') : null;
    if (!link || !analyticsOn || !idIsReal()) { return; }
    gtag('event', link.getAttribute('data-event'), {
      link_location: link.getAttribute('data-location') || 'page'
    });
  });

  // On load: apply a saved choice, or ask.
  var saved = readChoice();
  if (saved === 'granted') {
    enableAnalytics();
  } else if (saved === 'denied') {
    analyticsOn = false;
  } else {
    showBanner(false);
  }
})();

/* Photo viewer: clicking a photo in "My recent work" opens a larger copy.
   Arrow buttons or the left and right arrow keys move between photos, Escape closes it.
   Without JavaScript the photo link simply opens the large photo. */
(function () {
  'use strict';

  var links = document.querySelectorAll('.photo-link');
  var dialog = document.getElementById('lightbox');
  if (!links.length || !dialog || typeof dialog.showModal !== 'function') { return; }

  var bigImage = document.getElementById('lightbox-img');
  var count = document.getElementById('lightbox-count');
  var current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    bigImage.src = link.getAttribute('href');
    bigImage.alt = link.querySelector('img').alt;
    count.textContent = (current + 1) + ' of ' + links.length;
  }

  function preloadNeighbours() {
    [current - 1, current + 1].forEach(function (i) {
      var near = links[(i + links.length) % links.length];
      new Image().src = near.getAttribute('href');
    });
  }

  Array.prototype.forEach.call(links, function (link, index) {
    link.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) { return; }
      event.preventDefault();
      show(index);
      dialog.showModal();
      preloadNeighbours();
    });
  });

  document.getElementById('lightbox-prev').addEventListener('click', function () { show(current - 1); preloadNeighbours(); });
  document.getElementById('lightbox-next').addEventListener('click', function () { show(current + 1); preloadNeighbours(); });
  document.getElementById('lightbox-close').addEventListener('click', function () { dialog.close(); });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) { dialog.close(); }   // a click on the dark area
  });

  dialog.addEventListener('close', function () {
    links[current].focus();   // put keyboard focus back on the photo that was last viewed
  });

  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') { show(current - 1); preloadNeighbours(); }
    if (event.key === 'ArrowRight') { show(current + 1); preloadNeighbours(); }
  });
})();

/* Menu: on phones the bar shows a button with three lines; pressing it opens the page links.
   Escape, a click elsewhere or choosing a link closes it. Without JavaScript the links stay visible in the bar. */
(function () {
  'use strict';

  var nav = document.querySelector('.topbar');
  var button = document.getElementById('menu-toggle');
  if (!nav || !button) { return; }

  nav.classList.add('is-enhanced');

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  button.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });

  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) { setOpen(false); }
  });

  // Choosing a link (for example Book, which jumps down the same page) closes the panel
  nav.querySelectorAll('ul a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });

  nav.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });
})();

/* Gallery row on the home page: the arrow buttons scroll it by one photo.
   Swiping or scrolling sideways works on its own; the buttons fade out at each end.
   Without JavaScript the buttons stay hidden and the row can still be swiped. */
(function () {
  'use strict';

  var track = document.getElementById('carousel');
  var prev = document.querySelector('[data-carousel-prev]');
  var next = document.querySelector('[data-carousel-next]');
  if (!track || !prev || !next) { return; }

  prev.hidden = false;
  next.hidden = false;

  function step() {
    var item = track.querySelector('li');
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return item ? item.getBoundingClientRect().width + gap : track.clientWidth;
  }

  function update() {
    var max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }

  prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
  next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);

  // Arrow keys move the row when a photo in it has keyboard focus
  track.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') { event.preventDefault(); prev.click(); }
    if (event.key === 'ArrowRight') { event.preventDefault(); next.click(); }
  });

  update();
})();

/* Gentle fade-in: sections marked data-reveal slide up softly the first time they come into view.
   Skipped when the visitor's device asks for reduced motion, or when the browser is too old. */
(function () {
  'use strict';

  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length || !('IntersectionObserver' in window)) { return; }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

  document.documentElement.classList.add('reveal-ready');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  Array.prototype.forEach.call(items, function (item) { observer.observe(item); });
})();

/* Phones: the "Message me on Instagram" bar at the bottom of the screen.
   It appears once the top section has scrolled away, and steps aside while another
   DM button, the footer or the cookie banner is visible, so there is never a double. */
(function () {
  'use strict';

  var bar = document.getElementById('sticky-dm');
  var hero = document.querySelector('.hero');
  var banner = document.getElementById('consent');
  if (!bar || !hero || !('IntersectionObserver' in window)) { return; }

  var others = Array.prototype.filter.call(
    document.querySelectorAll('[data-event="click_dm"], .footer'),
    function (el) { return !bar.contains(el); }
  );
  var heroVisible = true;
  var visibleOthers = 0;

  function update() {
    var show = !heroVisible && visibleOthers === 0 && (!banner || banner.hidden);
    bar.classList.toggle('is-shown', show);
  }

  new IntersectionObserver(function (entries) {
    heroVisible = entries[0].isIntersecting;
    update();
  }).observe(hero);

  var seen = new Set();
  var othersObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { seen.add(entry.target); } else { seen.delete(entry.target); }
    });
    visibleOthers = seen.size;
    update();
  });
  others.forEach(function (el) { othersObserver.observe(el); });

  // Re-check when the cookie banner opens or closes
  if (banner && 'MutationObserver' in window) {
    new MutationObserver(update).observe(banner, { attributes: true, attributeFilter: ['hidden'] });
  }
})();
