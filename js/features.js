/* Extra study modes: cases, pattern flashcards, clickable algorithms, interference lookup, related review. */
(function () {
  var L = window.Lab, R = {}, E = function (s) { return L.api.esc(s); };
  L.ext = { routes: R }; L.cases = []; L.algos = []; L.interf = [];
  L.addCases = function (a) { L.cases = L.cases.concat(a); }; L.addAlgos = function (a) { L.algos = L.algos.concat(a); }; L.addInterf = function (a) { L.interf = L.interf.concat(a); };
  function crumb(t) { return '<div class="crumbs"><a href="#/">Home</a> / ' + t + '</div>'; }
  function tlink(id) { var t = L.tests[id]; return t ? '<a href="#/test/' + id + '">' + E(t.title) + '</a>' : ''; }
  // Case mode: reveal one step at a time
  R.cases = function (p, app) {
    var c = L.cases.filter(function (x) { return x.id === p[1]; })[0];
    if (!c) { app.innerHTML = crumb('Cases') + '<h1>Case mode (' + L.cases.length + ')</h1><div class="grid">' + L.cases.map(function (x) { return '<a class="card" href="#/cases/' + x.id + '"><h3>' + E(x.title) + '</h3><p>' + E(x.stem) + '</p></a>'; }).join('') + '</div>'; return; }
    app.innerHTML = crumb('<a href="#/cases">Cases</a>') + '<h1>' + E(c.title) + '</h1><p>' + E(c.stem) + '</p>' + c.labs + '<div id="st"></div><p>Linked tests: ' + c.tests.map(tlink).join(' · ') + '</p>';
    var i = 0, box = app.querySelector('#st');
    function show() { var s = c.steps[i]; box.innerHTML = '<h2>Step ' + (i + 1) + ' of ' + c.steps.length + '</h2><p class="qt">' + E(s.q) + '</p><button id="rv">Reveal</button><div id="an" style="display:none"><p>' + s.a + '</p>' + (i < c.steps.length - 1 ? '<button id="nx">Next step</button>' : '<p><b>Case complete.</b></p>') + '</div>'; box.querySelector('#rv').onclick = function () { box.querySelector('#an').style.display = 'block'; }; var n = box.querySelector('#nx'); if (n) n.onclick = function () { i++; show(); }; }
    show();
  };
  // Pattern flashcards: got/missed saved in labprep.pat; missed cards come first, then unseen
  function pget() { try { return JSON.parse(localStorage.getItem('labprep.pat') || '{}'); } catch (e) { return {}; } }
  function pset(o) { try { localStorage.setItem('labprep.pat', JSON.stringify(o)); } catch (e) { } }
  R.flash = function (p, app) {
    var st = pget(), d = []; Object.keys(L.relations).forEach(function (k) { var r = L.relations[k]; (r.patterns || []).forEach(function (x, j) { d.push({ k: r.id + '#' + j, r: r, f: x[0], a: x[1] }); }); });
    var rank = function (x) { return st[x.k] === 'missed' ? 0 : st[x.k] ? 2 : 1; };
    d.sort(function (a, b) { return rank(a) - rank(b) || Math.random() - .5; }); var i = 0, miss = d.filter(function (x) { return st[x.k] === 'missed'; }).length;
    function show() { if (i >= d.length) { app.innerHTML = crumb('Pattern cards') + '<h1>Done (' + d.length + ' cards)</h1><a class="btn" href="#/flash">Start again</a>'; return; } var x = d[i]; app.innerHTML = crumb('Pattern cards') + '<h1>Pattern cards (' + (i + 1) + '/' + d.length + ')</h1><p>' + miss + ' missed so far. What does this pattern suggest?</p><p class="qt">' + x.f + '</p><button id="rv">Reveal</button><div id="an" style="display:none"><p>' + x.a + '</p><p><a href="#/relation/' + x.r.id + '">' + E(x.r.title) + '</a></p><div class="modes"><button id="gg">Got it \u2713</button> <button id="mm">Missed \u2717</button></div></div>'; app.querySelector('#rv').onclick = function () { app.querySelector('#an').style.display = 'block'; };
      function mark(v) { if (st[x.k] === 'missed' && v === 'got') miss--; if (st[x.k] !== 'missed' && v === 'missed') miss++; st[x.k] = v; pset(st); i++; show(); } app.querySelector('#gg').onclick = function () { mark('got'); }; app.querySelector('#mm').onclick = function () { mark('missed'); }; }
    show();
  };
  // Clickable algorithms: nodes {q, o:[[label, nodeId]]} or {end}
  R.algos = function (p, app) {
    var g = L.algos.filter(function (x) { return x.id === p[1]; })[0];
    if (!g) { app.innerHTML = crumb('Algorithms') + '<h1>Algorithms</h1><div class="grid">' + L.algos.map(function (x) { return '<a class="card" href="#/algos/' + x.id + '"><h3>' + E(x.title) + '</h3><p>' + E(x.summary) + '</p></a>'; }).join('') + '</div>'; return; }
    var path = [g.start];
    function show() { var n = g.nodes[path[path.length - 1]]; app.innerHTML = crumb('<a href="#/algos">Algorithms</a>') + '<h1>' + E(g.title) + '</h1><ol>' + path.slice(0, -1).map(function (k) { return '<li>' + E(g.nodes[k].q) + '</li>'; }).join('') + '</ol><div class="card"><p class="qt">' + (n.end ? '' : E(n.q)) + '</p>' + (n.end ? '<p><b>Conclusion:</b> ' + n.end + '</p>' : '<div class="modes">' + n.o.map(function (o, j) { return '<button data-j="' + j + '">' + E(o[0]) + '</button>'; }).join('') + '</div>') + '</div><p><button id="bk">Back a step</button> <button id="rs">Restart</button></p>'; app.querySelectorAll('[data-j]').forEach(function (b) { b.onclick = function () { path.push(n.o[+b.getAttribute('data-j')][1]); show(); }; }); app.querySelector('#bk').onclick = function () { if (path.length > 1) path.pop(); show(); }; app.querySelector('#rs').onclick = function () { path = [g.start]; show(); }; }
    show();
  };
  // Interference lookup: filter by text
  R.interf = function (p, app) {
    app.innerHTML = crumb('Interference lookup') + '<h1>Interference lookup</h1><p>Type a substance, test or effect (e.g. vitamin C, creatinine, hemolysis).</p><input id="iq" placeholder="Search..." style="width:100%;padding:.6rem"><div id="ir"></div>';
    function draw(q) { q = q.toLowerCase(); var m = L.interf.filter(function (x) { return !q || (x.s + ' ' + x.test + ' ' + x.effect + ' ' + x.why).toLowerCase().indexOf(q) >= 0; }); app.querySelector('#ir').innerHTML = '<p>' + m.length + ' match(es).</p>' + m.map(function (x) { return '<div class="card"><h3>' + E(x.s) + ' → ' + E(x.test) + ' (' + E(x.effect) + ')</h3><p>' + E(x.why) + '</p><p><b>Action:</b> ' + E(x.act) + (x.link && L.tests[x.link] ? ' · ' + tlink(x.link) : '') + '</p></div>'; }).join(''); }
    var inp = app.querySelector('#iq'); inp.oninput = function () { draw(inp.value); }; draw('');
  };
  // Related review: relation questions and patterns for tests where you missed or are due
  R.relsrs = function (p, app) {
    var pr = L.api.prog(), ids = {}; L.api.allQs().forEach(function (x) { if (pr[x.q.id] === 'missed') ids[x.t.id] = 1; }); L.api.due().forEach(function (x) { ids[x.t.id] = 1; });
    var rels = Object.keys(L.relations).map(function (k) { return L.relations[k]; }).filter(function (r) { return (r.tests || []).some(function (t) { return ids[t.id]; }); });
    var items = []; rels.forEach(function (r) { (r.questions || []).forEach(function (q) { items.push({ t: { id: 'x', title: r.title }, q: q }); }); });
    app.innerHTML = crumb('Related review') + '<h1>Related review (' + rels.length + ' relationships)</h1><p>Because you missed or are due on tests linked to these, review how they connect.</p>' + (rels.length ? '<div class="grid">' + rels.map(function (r) { return '<a class="card" href="#/relation/' + r.id + '"><h3>' + E(r.title) + '</h3><p>' + E(r.summary || '') + '</p></a>'; }).join('') + '</div><h2>Relation questions</h2><div id="qlist">' + L.api.cards(items) + '</div>' : '<p>Nothing due or missed yet.</p>');
    var ql = app.querySelector('#qlist'); if (ql) L.api.wire(ql);
  };
})();
