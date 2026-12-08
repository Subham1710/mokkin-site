// mokkin.in behaviour. Kept external so the CSP can forbid inline scripts.
// Progressive: without JS (or with reduced motion) the page shows its finished state.
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  // Copy email
  var btn = document.getElementById('copy-email');
  if (btn) {
    var selectText = function () {
      var r = document.createRange(); r.selectNodeContents(document.getElementById('email'));
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    };
    btn.addEventListener('click', function () {
      var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1800); };
      try { navigator.clipboard.writeText('hello@mokkin.in').then(done, function () { selectText(); btn.textContent = 'Selected'; }); }
      catch (e) { selectText(); btn.textContent = 'Selected'; }
    });
  }

  // Gentle one-shot reveals
  var els = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  if (!('IntersectionObserver' in window) || reduce) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  // Header hairline once the page scrolls
  var top = document.getElementById('top');
  var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  var mb = document.getElementById('menu-btn'), menu = document.getElementById('menu');
  if (mb && menu) {
    var set = function (open) { mb.setAttribute('aria-expanded', open ? 'true' : 'false'); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); menu.hidden = !open; };
    mb.addEventListener('click', function () { set(menu.hidden); });
    Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
})();
