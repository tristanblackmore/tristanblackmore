// Link hover/focus colours: each highlighted link takes the next colour in a
// family of reds (brand red, blood orange, vermilion, crimson, oxblood, dark
// pinks), always with white text. The site title is left out.
(function () {
  'use strict';

  var palette = [
    '#e2282c', // brand red (TB monogram)
    '#c8401f', // blood orange
    '#b0222e', // crimson
    '#7a1f24', // oxblood
    '#c2185b', // dark pink
    '#d23a1f', // vermilion
    '#962033', // garnet
    '#a8174f', // raspberry
    '#8c1c13'  // rust red
  ];
  var index = Math.floor(Math.random() * palette.length);

  function highlight(e) {
    var link = e.currentTarget;
    link.style.transition = 'none';
    link.style.backgroundColor = palette[index];
    link.style.color = '#fff';
    index = (index + 1) % palette.length;
  }

  function clear(e) {
    var link = e.currentTarget;
    if (link === document.activeElement && link.matches(':focus-visible')) return;
    link.style.transition = '';
    link.style.backgroundColor = '';
    link.style.color = '';
  }

  document.querySelectorAll('a:not(.site-title)').forEach(function (link) {
    link.addEventListener('mouseenter', highlight);
    link.addEventListener('mouseleave', clear);
    link.addEventListener('focus', function (e) {
      if (link.matches(':focus-visible')) highlight(e);
    });
    link.addEventListener('blur', clear);
  });
})();
