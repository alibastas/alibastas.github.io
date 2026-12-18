// Both languages ship in the page; this only picks which one is shown.
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  var browser = (navigator.language || 'tr').toLowerCase();
  var lang = stored === 'tr' || stored === 'en' ? stored : (browser.indexOf('tr') === 0 ? 'tr' : 'en');

  function apply(next) {
    lang = next;
    root.setAttribute('data-lang', next);
    root.setAttribute('lang', next);
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === next));
    }
    var title = root.getAttribute('data-title-' + next);
    if (title) { document.title = title; }
  }

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.addEventListener('click', function (event) {
      var target = event.target.closest('[data-set-lang]');
      if (!target) { return; }
      var next = target.getAttribute('data-set-lang');
      try { localStorage.setItem('lang', next); } catch (e) {}
      apply(next);
    });
  });
})();
