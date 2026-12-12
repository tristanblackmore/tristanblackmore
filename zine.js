// Humanize Zine, wide screens: the issue titles form a list in column 4.
// Hovering (or keyboard-focusing) a title shows its date and description
// in column 5. On tablets and phones the full list is shown instead.
(function () {
  'use strict';

  var panel = document.querySelector('.issue-panel');
  var items = document.querySelectorAll('ol.issues li');
  if (!panel || !items.length) return;

  var active = null;

  function show(li) {
    if (li === active) return;
    if (active) active.classList.remove('is-active');
    active = li;
    li.classList.add('is-active');
    var meta = li.querySelector('.issue-meta');
    var desc = li.querySelector('.issue-desc');
    panel.innerHTML = '';
    if (meta) panel.appendChild(meta.cloneNode(true));
    if (desc) panel.appendChild(desc.cloneNode(true));
  }

  items.forEach(function (li) {
    var title = li.querySelector('.issue-title');
    if (title) title.setAttribute('tabindex', '0');
    li.addEventListener('mouseenter', function () { show(li); });
    li.addEventListener('focusin', function () { show(li); });
  });

  // Start on the issue in the address (e.g. #hz7), otherwise the latest
  var start = window.location.hash && document.getElementById(window.location.hash.slice(1));
  show(start && start.tagName === 'LI' ? start : items[0]);
})();
