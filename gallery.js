// Image Resource Index.
// Click, tap, swipe left or press → for another image; swipe right or press ← to go back.
// Each image has its own address (e.g. /imageresourceindex.html#412) so it can be shared.
(function () {
  'use strict';

  var COUNT = 719;
  var BASE = 'https://res.cloudinary.com/dec78b2ft/image/upload/';
  // Resized and compressed by Cloudinary; served as WebP/AVIF where supported
  var TRANSFORM = 'f_auto,q_auto,c_limit,w_1800/';

  var button = document.getElementById('gallery-button');
  var img = document.getElementById('gallery-image');
  var status = document.getElementById('gallery-status');
  if (!button || !img) return;

  var history = [];   // images seen this visit, for going back
  var pos = -1;
  var upcoming = 0;

  function random(exclude) {
    var n;
    do { n = Math.floor(Math.random() * COUNT) + 1; } while (n === exclude);
    return n;
  }

  function url(n) {
    return BASE + TRANSFORM + 'image-' + n + '.jpg';
  }

  function prefetch(n) {
    var pre = new Image();
    pre.src = url(n);
  }

  function render(n) {
    img.src = url(n);
    img.alt = 'Image ' + n + ' of ' + COUNT + ' from the Image Resource Index';
    if (status) status.textContent = 'Showing image ' + n;
    try {
      window.history.replaceState(null, '', '#' + n);
    } catch (e) { /* ignore */ }
  }

  function forward() {
    if (pos < history.length - 1) {
      pos++;
    } else {
      history.push(upcoming || random(history[pos]));
      pos = history.length - 1;
    }
    render(history[pos]);
    upcoming = random(history[pos]);
    prefetch(upcoming); // so the next image is instant
  }

  function back() {
    if (pos > 0) {
      pos--;
      render(history[pos]);
    }
  }

  function fromHash() {
    var n = parseInt(window.location.hash.slice(1), 10);
    return n >= 1 && n <= COUNT ? n : 0;
  }

  // Click / tap
  button.addEventListener('click', forward);

  // Arrow keys (ignored while typing in a field)
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); forward(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); back(); }
  });

  // Swipe on touch screens
  var startX = null, startY = null;
  button.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  button.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    startX = startY = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      e.preventDefault(); // don't also count it as a tap
      if (dx < 0) forward(); else back();
    }
  });

  // A shared link opens on that image
  upcoming = fromHash();
  forward();
})();
