/* Quick Guide: condensed test cards. Content lives in data/quick-*.js (window.QUICK, keyed by test id).
   Routes: #/quick (list), #/quick/<test id> (card). The Guide's Full | Quick switch remembers the choice. */
(function () {
  var L = window.Lab, A = L.api, E = A.esc, Q = window.QUICK || {};
  var KEY = 'labprep.guidemode';
  function mode() { try { return localStorage.getItem(KEY) || 'full'; } catch (e) { return 'full'; } }
  function setMode(m) { try { localStorage.setItem(KEY, m); } catch (e) { } }
  function has(id) { return !!Q[id]; }
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ({ left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M6.5 17v4H20"/>' })[n] + '</svg>'; }
  function switcher(cur) { return '<div class="pills"><span class="meta">Guide</span><a href="#/guide/full"' + (cur === 'full' ? ' class="on" aria-current="true"' : '') + '>Full</a><a href="#/quick"' + (cur === 'quick' ? ' class="on" aria-current="true"' : '') + '>Quick</a></div>'; }
  /* every quick card in the order of the app's chapters, sections and tests */
  function order() {
    var out = [];
    L.registry.forEach(function (c) { if (c.id === 'guide' || c.id === 'guideendo') return; c.sections.forEach(function (s) { A.testsIn(s.id).forEach(function (t) { if (has(t.id)) out.push({ cat: c, sec: s, t: t }); }); }); });
    return out;
  }
  function range(q) {
    var o = [];
    (q.r || []).forEach(function (id) { var r = RANGES.items[id]; if (r) o.push('<div class="qk-rg"><b>' + E(r.name) + '</b><span>' + RANGES.text(id) + '</span></div>'); });
    (Array.isArray(q.rt) ? q.rt : (q.rt ? [q.rt] : [])).forEach(function (x) {
      if (Array.isArray(x)) o.push('<div class="qk-rg"><b>' + E(x[0]) + '</b><span>' + E(x[1]) + '</span></div>');
      else o.push('<div class="qk-rg"><span>' + E(x) + '</span></div>');
    });
    return o.join('');
  }
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>'; }
  function hub(app) {
    var all = order(), h = '<div class="crumbs"><a href="#/">Home</a> / <a href="#/guide/full">Guide</a> / Quick</div><h1>Quick Guide</h1><p class="lead">One short card per test: what it is, the range, what high and low mean, and what to do next.</p>' + switcher('quick');
    h += '<form class="gsearch" role="search" id="qks"><input id="qkq" type="search" placeholder="Find a test" aria-label="Find a test"></form><div id="qkl">';
    var lastCat = '', lastSec = '';
    all.forEach(function (x) {
      if (x.cat.id !== lastCat) { h += (lastCat ? '</div>' : '') + '<h2 class="cath c-' + x.cat.id + '"><i class="dot"></i>' + E(x.cat.title) + '</h2><div class="lst">'; lastCat = x.cat.id; lastSec = ''; }
      if (x.sec.id !== lastSec) { h += '<p class="meta qk-sec">' + E(x.sec.title) + '</p>'; lastSec = x.sec.id; }
      h += '<a class="item" data-q="' + E((x.t.title + ' ' + (x.t.summary || '')).toLowerCase()) + '" href="#/quick/' + x.t.id + '"><span class="grow"><b>' + E(x.t.title) + '</b><small>' + E(x.t.summary || '') + '</small></span>' + ic('right') + '</a>';
    });
    h += (lastCat ? '</div>' : '') + '</div><p class="meta">Every test has a card. Use the Full guide for the detail behind each one.</p>';
    app.innerHTML = h;
    var inp = app.querySelector('#qkq');
    inp.oninput = function () { var w = inp.value.toLowerCase().trim(); app.querySelectorAll('#qkl .item').forEach(function (a) { a.style.display = !w || a.getAttribute('data-q').indexOf(w) >= 0 ? '' : 'none'; }); };
    app.querySelector('#qks').onsubmit = function (e) { e.preventDefault(); };
  }
  function card(app, id) {
    var q = Q[id], t = L.tests[id], all = order(), i = all.map(function (x) { return x.t.id; }).indexOf(id), x = all[i];
    var h = '<div class="crumbs"><a href="#/">Home</a> / <a href="#/guide/full">Guide</a> / <a href="#/quick">Quick</a> / ' + E(x.cat.title) + '</div><h1>' + E(t.title) + '</h1>' + switcher('quick');
    h += '<div class="qk">' +
      '<section class="qk-b"><h2>What it is</h2><p>' + E(q.what) + '</p><dl><dt>' + E(q.wT || 'Where it is found') + '</dt><dd>' + E(q.where) + '</dd><dt>' + E(q.mT || 'How it is made') + '</dt><dd>' + E(q.made) + '</dd></dl></section>' +
      '<section class="qk-b"><h2>' + E(q.rT || 'Reference range') + '</h2>' + range(q) + '<p class="qk-n">' + E(q.rN || 'Your lab’s printed range always wins.') + '</p></section>' +
      '<section class="qk-b qk-hi"><h2><span class="arr">↑</span> ' + E(q.hiT || 'If it is high') + '</h2>' + ul(q.hi) + '</section>' +
      '<section class="qk-b qk-lo"><h2><span class="arr">↓</span> ' + E(q.loT || 'If it is low') + '</h2>' + ul(q.lo) + '</section>' +
      '<section class="qk-b"><h2>' + E(q.cT || 'Confirmatory tests') + '</h2><div class="qk-tw"><table><thead><tr><th>' + E((q.cH || ['Test', 'Confirms or rules out'])[0]) + '</th><th>' + E((q.cH || ['Test', 'Confirms or rules out'])[1]) + '</th></tr></thead><tbody>' + q.cf.map(function (c) { return '<tr><td>' + E(c[0]) + '</td><td>' + E(c[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      (q.tip ? '<p class="note qk-tip"><b>Remember:</b> ' + E(q.tip) + '</p>' : '') + '</div>';
    var gs = (t.guide || []).filter(function (k) { return L.tests[k]; });
    if (gs.length) h += '<div class="chips"><span class="meta">In the full guide</span>' + gs.map(function (k) { return '<a class="chip ind qk-ref" href="#/guide/' + k + '">' + E(L.tests[k].title) + '</a>'; }).join('') + '</div>';
    h += '<div class="actbar"><a class="btn tealbtn" href="#/test/' + id + '">' + ic('flask') + 'Practice this test</a>' + '</div>';
    h += '<div class="pager">' + (i > 0 ? '<a class="btn" href="#/quick/' + all[i - 1].t.id + '">' + ic('left') + 'Previous</a>' : '<span></span>') + (i < all.length - 1 ? '<a class="btn ind" href="#/quick/' + all[i + 1].t.id + '">Next' + ic('right') + '</a>' : '<span></span>') + '</div>';
    app.innerHTML = h; window.scrollTo(0, 0);
  }
  L.quick = {
    has: has, mode: mode, setMode: setMode, switcher: switcher,
    route: function (p, app) {
      app.classList.remove('hide-theory'); setMode('quick');
      if (p[1] && has(p[1]) && L.tests[p[1]]) card(app, p[1]); else hub(app);
    }
  };
})();
