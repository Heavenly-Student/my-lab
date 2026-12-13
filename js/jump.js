/* Floating "top" and "bottom" buttons for long pages (Tests, Guide and the rest). */
(function () {
  'use strict';
  var up, dn, raf = 0;
  function mk(cls, label, d) {
    var b = document.createElement('button');
    b.className = 'jmp ' + cls; b.type = 'button'; b.setAttribute('aria-label', label); b.title = label;
    b.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
    document.body.appendChild(b); return b;
  }
  function root() { return document.scrollingElement || document.documentElement; }
  function update() {
    raf = 0;
    var r = root(), vh = window.innerHeight, h = r.scrollHeight, y = r.scrollTop;
    var long = h > vh * 1.6 && !document.body.classList.contains('bk-open');
    up.classList.toggle('on', long && y > 240);
    dn.classList.toggle('on', long && h - (y + vh) > 240);
    up.classList.toggle('solo', !dn.classList.contains('on'));
  }
  function sched() { if (!raf) raf = requestAnimationFrame(update); }
  function go(top) {
    var r = root(), y = top ? 0 : r.scrollHeight;
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
  }
  function init() {
    if (!document.body || !document.createElement) return;
    up = mk('up', 'Back to the top of the page', 'M12 19V5M5 12l7-7 7 7');
    dn = mk('dn', 'Down to the bottom of the page', 'M12 5v14M5 12l7 7 7-7');
    up.onclick = function () { go(true); }; dn.onclick = function () { go(false); };
    window.addEventListener('scroll', sched, { passive: true });
    window.addEventListener('resize', sched);
    window.addEventListener('hashchange', function () { setTimeout(sched, 60); setTimeout(sched, 400); });
    document.addEventListener('click', function () { setTimeout(sched, 80); }, true);
    var app = document.getElementById('app');
    if (app && window.ResizeObserver) new ResizeObserver(sched).observe(app);
    sched(); setTimeout(sched, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
