// Link hover/focus colours: each highlighted link takes the next colour
// along a fixed hue sequence, with black or white text for contrast.
(function () {
  'use strict';

  var bands = [
    { start: 350, end: 360, sat: 50, light: 50 },
    { start: 0, end: 15, sat: 50, light: 50 },
    { start: 15, end: 45, sat: 50, light: 50 },
    { start: 45, end: 65, sat: 50, light: 50 },
    { start: 65, end: 150, sat: 50, light: 50 },
    { start: 150, end: 225, sat: 50, light: 50 },
    { start: 226, end: 235, sat: 25, light: 40 },
    { start: 236, end: 245, sat: 25, light: 40 },
    { start: 246, end: 255, sat: 25, light: 40 }
  ];
  var span = bands.reduce(function (sum, b) { return sum + (b.end - b.start); }, 0);
  var STEPS = 101;
  var STEP = 5;
  var index = Math.floor(Math.random() * STEPS);

  function colourAt(i) {
    var pos = (i / (STEPS - 1)) * span;
    var acc = 0;
    for (var k = 0; k < bands.length; k++) {
      var b = bands[k];
      var range = b.end - b.start;
      if (pos < acc + range || k === bands.length - 1) {
        return { h: b.start + Math.min(pos - acc, range), s: b.sat / 100, l: b.light / 100 };
      }
      acc += range;
    }
  }

  // HSL -> sRGB channels in 0..1
  function toRgb(c) {
    var a = c.s * Math.min(c.l, 1 - c.l);
    function f(n) {
      var k = (n + c.h / 30) % 12;
      return c.l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    }
    return [f(0), f(8), f(4)];
  }

  // WCAG relative luminance; pick whichever text colour has more contrast
  function textFor(rgb) {
    var lin = rgb.map(function (v) {
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    var L = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    return (1.05 / (L + 0.05)) > ((L + 0.05) / 0.05) ? '#fff' : '#000';
  }

  function highlight(e) {
    var link = e.currentTarget;
    var c = colourAt(index);
    index = (index + STEP) % STEPS;
    link.style.transition = 'none';
    link.style.backgroundColor = 'hsl(' + c.h.toFixed(1) + ' ' + c.s * 100 + '% ' + c.l * 100 + '%)';
    link.style.color = textFor(toRgb(c));
  }

  function clear(e) {
    var link = e.currentTarget;
    if (link === document.activeElement && link.matches(':focus-visible')) return;
    link.style.transition = '';
    link.style.backgroundColor = '';
    link.style.color = '';
  }

  document.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('mouseenter', highlight);
    link.addEventListener('mouseleave', clear);
    link.addEventListener('focus', function (e) {
      if (link.matches(':focus-visible')) highlight(e);
    });
    link.addEventListener('blur', clear);
  });
})();
