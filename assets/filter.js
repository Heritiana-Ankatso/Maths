/* Lesson filter: hides list items that do not contain the typed text. No dependencies. */
(function () {
  'use strict';
  var input = document.getElementById('lesson-filter');
  if (!input) return;
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lesson]'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.lgroup'));
  var none = document.getElementById('no-match');
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  items.forEach(function (li) { li._t = norm(li.textContent); });
  function run() {
    var terms = norm(input.value).split(/\s+/).filter(Boolean), shown = 0;
    items.forEach(function (li) {
      var ok = terms.every(function (t) { return li._t.indexOf(t) !== -1; });
      li.hidden = !ok; if (ok) shown++;
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector('[data-lesson]:not([hidden])');
    });
    if (none) none.hidden = shown !== 0;
  }
  input.addEventListener('input', run);
})();
