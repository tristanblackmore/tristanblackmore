// Image Resource Index: shows a random image; clicking (or Enter/Space) shows another.
(function () {
  'use strict';

  var COUNT = 719;
  var BASE = 'https://res.cloudinary.com/dec78b2ft/image/upload/';
  // Resized and compressed by Cloudinary; served as WebP/AVIF where supported
  var TRANSFORM = 'f_auto,q_auto,c_limit,w_1200/';

  var button = document.getElementById('gallery-button');
  var img = document.getElementById('gallery-image');
  var status = document.getElementById('gallery-status');
  if (!button || !img) return;

  var current = 0;
  var next = pick();

  function pick() {
    var n;
    do { n = Math.floor(Math.random() * COUNT) + 1; } while (n === current);
    return n;
  }

  function url(n) {
    return BASE + TRANSFORM + 'image-' + n + '.jpg';
  }

  function prefetch(n) {
    var pre = new Image();
    pre.src = url(n);
  }

  function show(n) {
    current = n;
    img.src = url(n);
    img.alt = 'Image ' + n + ' of ' + COUNT + ' from the Image Resource Index';
    if (status) status.textContent = 'Showing image ' + n + ' of ' + COUNT;
    next = pick();
    prefetch(next); // so the next click is instant
  }

  button.addEventListener('click', function () { show(next); });

  show(next);
})();
