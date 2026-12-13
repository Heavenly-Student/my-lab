/* Cross-references: turns "section 3.7", "(3.2, 3.7)", "LFT chapter section 7.4", "Part 2" into links,
   and offers a "Back to ..." button on the page you land on. */
(function () {
  'use strict';
  var L = window.Lab, app = document.getElementById('app');
  if (!app || !window.MutationObserver) return;   /* tools/validate.js loads this without a browser */
  var N = '\\d{1,2}(?:\\.\\d{1,2}){1,2}';
  var SEP = '(?:\\s*(?:,|and|to|or|&|–|-)\\s*(?:sections?\\s+)?)';
  /* 1: chapter name, 2: numbers after "chapter/section", 3: numbers alone in brackets, 4: part number */
  var RE = new RegExp(
    '(?:\\b(LFT|RFT|UA|Urinalysis|Endocrine)\\s+(?:chapter|ch\\.)\\s*(?:\\([^)]*\\)\\s*)?(?:sections?\\s+)?|(?:\\b[Ss]ections?|§)\\s*)(' + N + '(?:' + SEP + N + ')*)' +
    '|\\((?:see\\s+)?(' + N + '(?:\\s*,\\s*' + N + ')*)\\)' +
    '|\\bPart\\s+(\\d{1,2})\\b', 'g');
  var CH = { LFT: 'g2-lft-', RFT: 'g3-rft-', UA: 'g4-ua-', Urinalysis: 'g4-ua-', Endocrine: 'endo-' };

  /* numbering restarts inside each chapter, so the page you are on decides what a bare number means */
  function prefix(ctx) { var m = /^(g2-lft-|g3-rft-|g4-ua-|endo-)/.exec(ctx || ''); return m ? m[1] : ''; }
  function target(num, pre) {
    var d = num.replace(/\./g, '-');
    if (pre && L.tests[pre + d]) return pre + d;
    return L.tests['g' + d] ? 'g' + d : null;
  }
  function link(text, id, label) {
    var a = document.createElement('a');
    a.className = 'xref'; a.href = '#/guide/' + id; a.textContent = text;
    a.title = label || (L.tests[id] && L.tests[id].title) || '';
    return a;
  }
  function context() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    return p[0] === 'guide' || p[0] === 'gquiz' ? p[1] || '' : '';
  }
  function process(node, ctx) {
    var s = node.nodeValue, m, last = 0, frag = null;
    function put(upto, el, end) { frag = frag || document.createDocumentFragment(); frag.appendChild(document.createTextNode(s.slice(last, upto))); frag.appendChild(el); last = end; }
    RE.lastIndex = 0;
    while ((m = RE.exec(s))) {
      if (m[4]) {
        var part = 'gpart' + m[4];
        if (L.findPart(part) && part !== ctx) put(m.index, link(m[0], part, L.findPart(part).title), m.index + m[0].length);
        continue;
      }
      var list = m[2] || m[3], start = m.index + m[0].indexOf(list, m[1] ? m[1].length : 0), num = new RegExp(N, 'g'), x;
      var pre = m[1] ? CH[m[1]] : prefix(ctx);
      while ((x = num.exec(list))) {
        var id = target(x[0], pre);
        if (id && id !== ctx) put(start + x.index, link(x[0], id), start + x.index + x[0].length);
      }
    }
    if (frag) { frag.appendChild(document.createTextNode(s.slice(last))); node.parentNode.replaceChild(frag, node); }
  }
  L.findPart = function (id) { var r = L.api.findSection(id); return r && r.sec; };

  var mo = new MutationObserver(run);
  function run() {
    mo.disconnect();
    var w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT), nodes = [], n, ctx = context();
    while ((n = w.nextNode())) if (!n.parentNode.closest('a,button,h1,svg,textarea,select,script,style')) nodes.push(n);
    nodes.forEach(function (t) { process(t, ctx); });
    back();
    mo.observe(app, { childList: true, subtree: true });
  }

  /* where the last link was tapped, so the reader can return to the same spot */
  var from = null, restore = null;
  function back() {
    var old = document.getElementById('xback');
    if (!from || location.hash !== from.to) { if (old) old.remove(); return; }
    if (old) return;
    var b = document.createElement('button');
    b.id = 'xback'; b.type = 'button'; b.className = 'btn xback'; b.textContent = '← Back to ' + from.title;
    b.onclick = function () { restore = from; from = null; location.hash = restore.hash; };
    app.insertBefore(b, app.firstChild);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.xref, a.qk-ref');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = app.querySelector('h1');
    from = { hash: location.hash, y: window.scrollY, to: a.getAttribute('href'), title: h ? h.textContent : 'previous page' };
  }, true);
  window.addEventListener('hashchange', function () {
    if (from && location.hash !== from.to) from = null;
    setTimeout(function () {
      run();
      if (restore && location.hash === restore.hash) { window.scrollTo(0, restore.y); restore = null; }
      else if (from) window.scrollTo(0, 0);
    }, 0);
  });
  run();
  window.addEventListener('load', run);
})();
