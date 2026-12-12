// Link hover/focus colours: a run of bright reds from dark pink through the
// brand red to red-orange, all at the same brightness (the brightest that keeps
// white text readable). Successive links step to the neighbouring colour,
// walking back and forth along the run, so changes are always gentle.
// The site title is left out.
(function () {
  'use strict';

  var palette = [
    '#e21963'  // dark pink,
    '#e41956'  // raspberry,
    '#e51949'  // pink-red,
    '#e32041'  // crimson,
    '#e42235'  // scarlet,
    '#e42329'  // brand red,
    '#e3251f'  // red,
    '#df2f1c'  // vermilion,
    '#d93a1b'  // blood orange,
    '#d1451a'  // red-orange
  ];
  var last = palette.length - 1;
  var index = Math.floor(Math.random() * palette.length);
  var dir = Math.random() < 0.5 ? 1 : -1;

  function next() {
    var colour = palette[index];
    if (index + dir > last || index + dir < 0) dir = -dir;
    index += dir;
    return colour;
  }

  function highlight(e) {
    var link = e.currentTarget;
    link.style.transition = 'none';
    link.style.backgroundColor = next();
    link.style.color = '#fff';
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
