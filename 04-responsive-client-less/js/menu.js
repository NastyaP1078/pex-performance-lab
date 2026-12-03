(function () {
  'use strict';
  var toggle = document.querySelector('.navigation__toggle');
  var links = document.querySelector('.navigation__links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', function () {
    var isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  links.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}());
