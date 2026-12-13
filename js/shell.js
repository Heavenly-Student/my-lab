/* Shell: landing, Tests hub, Guide hub, guide reader, cross-links between tests and guide. */
(function () {
  var L = window.Lab, A = L.api, E = A.esc;
  var IC = {
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M6.5 17v4H20"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>',
    net: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="10" cy="18" r="2"/><path d="M8 7l8 1M7 8l2 8M17 10l-6 7"/>',
    case: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    tree: '<circle cx="12" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 7v4M12 11l-6 6M12 11l6 6"/>',
    cards: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
    warn: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-7"/>', repeat: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',
    left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
  function isG(t) { return !!t && /^(gpart|gendo)/.test(t.section); }
  function gids() { return Object.keys(L.tests).filter(function (k) { return isG(L.tests[k]); }); }
  function tlist() { return Object.keys(L.tests).filter(function (k) { return !isG(L.tests[k]); }).map(function (k) { return L.tests[k]; }); }
  function rev(g) { return Object.keys(L.tests).filter(function (k) { var t = L.tests[k]; return !isG(t) && (t.guide || []).indexOf(g) >= 0; }); }
  function parts() { var o = []; L.registry.forEach(function (c) { if (c.id === 'guide' || c.id === 'guideendo') c.sections.forEach(function (s) { o.push(s); }); }); return o; }
  function missed() { var p = A.prog(); return Object.keys(p).filter(function (k) { return p[k] === 'missed'; }).length; }
  function known(st) { return st.got + '/' + st.tot + ' known' + (st.miss ? ' · ' + st.miss + ' missed' : ''); }
  function crumb(x) { return '<div class="crumbs"><a href="#/">Home</a> / ' + x + '</div>'; }

  function landing(app) {
    var T = tlist(), G = gids().map(function (k) { return L.tests[k]; }), st = A.stats(T), sg = A.stats(G), d = A.due().length, m = missed();
    var tiles = [['#/relations', 'net', 'Relationships', 'How tests connect'], ['#/cases', 'case', 'Cases', 'Step-by-step scenarios'], ['#/algos', 'tree', 'Algorithms', 'Decision trees'], ['#/flash', 'cards', 'Pattern cards', 'Flashcards'], ['#/interf', 'warn', 'Interferences', 'Lookup table'], ['#/relsrs', 'repeat', 'Related review', 'Linked weak spots'], ['#/aloud/0', 'mic', 'Say it aloud', '45-second drill'], ['#/calc', 'calc', 'Calculations', 'Random drills'], ['#/charts', 'chart', 'Charts', 'Curves and QC'], ['#/diagrams', 'tree', 'Diagrams', 'Drawings, trees, zones']];
    app.innerHTML = '<div class="hero"><h1>Lab interview prep</h1><p>Study the guide, then test yourself. Answer out loud first, then reveal.</p><div class="sbox">' + ic('x').replace(/<circle[^>]*\/><path[^>]*\/>/, '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>') + '<input id="hs" placeholder="Search tests, theory, questions" aria-label="Search"></div></div>' +
      '<div class="bigs"><a class="big tests" href="#/tests">' + ic('flask') + '<h2>Tests</h2><p>' + T.length + ' tests · interview questions, theory, cases</p>' + A.bar(st) + '<small>' + known(st) + '</small></a>' +
      '<a class="big guide" href="#/guide">' + ic('book') + '<h2>Guide</h2><p>' + G.length + ' sections · the full study guide, in order</p>' + A.bar(sg) + '<small>' + known(sg) + '</small></a>' +
      '<a class="big book" href="#/book">' + ic('book') + '<h2>Book</h2><p>' + (L.bookInfo ? L.bookInfo() : 'The full textbook') + '</p></a></div>' +
      '<h2 class="sh">Today</h2><div class="acts"><a class="act" href="#/due"><b>' + d + '</b><span>Due today</span></a><a class="act bad" href="#/review"><b>' + m + '</b><span>Missed to review</span></a><a class="act pri" href="#/quiz/20"><b>' + ic('bolt') + '</b><span>Quick quiz · 20</span></a></div>' +
      '<div class="pills"><span class="meta">Quiz length</span><a href="#/quiz/10">10</a><a href="#/quiz/20">20</a><a href="#/quiz/50">50</a><a href="#/quiz/20/60">20 timed</a></div>' +
      '<h2 class="sh">Study modes</h2><div class="tiles">' + tiles.map(function (x) { return '<a class="tile" href="' + x[0] + '">' + ic(x[1]) + '<b>' + x[2] + '</b><small>' + x[3] + '</small></a>'; }).join('') + '</div>';
    app.querySelector('#hs').onkeydown = function (e) { if (e.key === 'Enter') location.hash = '#/search/' + encodeURIComponent(e.target.value); };
  }
  function testsHub(app) {
    var h = crumb('Tests') + '<h1>Tests</h1><p class="lead">Pick a topic. Each test has questions, theory and handling notes, with a link to its guide section.</p>';
    L.registry.forEach(function (c) {
      if (c.id === 'guide' || c.id === 'guideendo') return;
      h += '<h2 class="cath c-' + c.id + '"><i class="dot"></i>' + E(c.title) + '</h2><div class="grid">';
      c.sections.forEach(function (s) {
        var ts = A.testsIn(s.id), st = A.stats(ts);
        if (!ts.length) { h += '<div class="card planned"><h3>' + E(s.title) + '</h3><p>Coming in a later build</p></div>'; return; }
        h += '<a class="card sec c-' + c.id + '" href="#/section/' + s.id + '"><h3>' + E(s.title) + '</h3><p>' + E(s.blurb || '') + '</p><p class="meta">' + ts.length + ' tests · ' + known(st) + '</p>' + A.bar(st) + '</a>';
      });
      h += '</div>';
    });
    app.innerHTML = h;
  }
  /* Z3: read tracking (labprep.read, travels with Export/Import) and guide search */
  var READ = (function () { try { return JSON.parse(localStorage.getItem('labprep.read') || '{}') || {}; } catch (e) { return {}; } })();
  function saveRead() { try { localStorage.setItem('labprep.read', JSON.stringify(READ)); } catch (e) { } }
  function plainText(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }
  var IDX = null;
  function gindex() {
    if (IDX && IDX.n === gids().length) return IDX.list;
    var list = gids().map(function (k) { var t = L.tests[k]; return { id: k, title: t.title, tl: t.title.toLowerCase(), text: plainText((t.theory || []).map(function (b) { return b.html; }).join(' ')) }; });
    list.forEach(function (x) { x.low = x.text.toLowerCase(); });
    IDX = { n: list.length, list: list }; return list;
  }
  function gsearch(app, q) {
    var words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean), res = [];
    if (words.length) gindex().forEach(function (x) {
      var sc = 0, ok = words.every(function (w) { var inT = x.tl.indexOf(w) >= 0, c = x.low.split(w).length - 1; sc += (inT ? 10 : 0) + Math.min(c, 5); return inT || c > 0; });
      if (ok) res.push({ x: x, sc: sc });
    });
    res.sort(function (a, b) { return b.sc - a.sc; });
    var h = crumb('<a href="#/guide">Guide</a> / Search') + '<h1>Search the guide</h1>' + searchBox(q) + '<p class="meta">' + (words.length ? res.length + ' section' + (res.length === 1 ? '' : 's') + ' for \u201c' + E(q) + '\u201d' : 'Type a word or two, for example: nitrite, anion gap, Gilbert.') + '</p><div class="lst">';
    res.slice(0, 40).forEach(function (r) {
      var x = r.x, i = x.low.indexOf(words[0]), sn = '';
      if (i >= 0) { var a = Math.max(0, i - 60); sn = (a ? '\u2026' : '') + x.text.slice(a, i + 110) + '\u2026'; sn = E(sn).replace(new RegExp('(' + words[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }
      h += '<a class="item" href="#/guide/' + x.id + '"><span class="grow"><b>' + (READ[x.id] ? '\u2713 ' : '') + E(x.title) + '</b>' + (sn ? '<small>' + sn + '</small>' : '') + '</span>' + ic('right') + '</a>';
    });
    app.innerHTML = h + '</div>';
    wireSearch(app);
  }
  function searchBox(q) { return '<form class="gsearch" role="search"><input id="gq" type="search" placeholder="Search the guide" aria-label="Search the guide" value="' + E(q || '') + '"><button class="btn ind" type="submit">Search</button></form>'; }
  function wireSearch(app) { var f = app.querySelector('.gsearch'); if (f) f.onsubmit = function (e) { e.preventDefault(); location.hash = '#/gsearch/' + encodeURIComponent(f.querySelector('#gq').value.trim()); }; }

  /* Z1: the guide hub groups the parts by body system. A part that is not listed here still shows, under "Other". */
  var SYSTEMS = [
    { t: 'Blood and clotting', d: 'Red cells, white cells, platelets, hemostasis and the blood bank.', p: ['gpart1', 'gpart10'] },
    { t: 'Immune system and infection', d: 'Inflammation, autoimmunity, serology and the culture work-up.', p: ['gpart9', 'gpart8', 'gpart6'] },
    { t: 'Liver and digestion', d: 'Liver enzymes, bilirubin, bile and synthetic function.', p: ['gpart2'] },
    { t: 'Kidney, fluids and urine', d: 'Creatinine, electrolytes, acid-base and the urine tests.', p: ['gpart3', 'gpart4'] },
    { t: 'Hormones, metabolism and lipids', d: 'The endocrine glands and their tests, and the lipid profile.', p: ['gendo', 'gpart5'] },
    { t: 'Lab practice and revision', d: 'Collection, quality, safety, professional scenarios and revision.', p: ['gpart11', 'gpart7'] }
  ];
  function partStats(id) { var ids = gids().filter(function (k) { return L.tests[k].section === id; }); return { ids: ids, st: A.stats(ids.map(function (k) { return L.tests[k]; })) }; }
  function partItem(s, label) {
    var x = partStats(s.id);
    return '<a class="item" href="#/guide/' + s.id + '"><span class="num">' + label + '</span><span class="grow"><b>' + E(s.title.replace(/^Part \d+: /, '')) + '</b><small>' + x.ids.length + ' sections \u00b7 ' + x.ids.filter(function (k) { return READ[k]; }).length + ' read' + (x.st.tot ? ' \u00b7 ' + known(x.st) : '') + '</small></span>' + ic('right') + '</a>';
  }
  function partLabel(s, i) { var m = /^Part (\d+):/.exec(s.title); return m ? m[1] : (s.id === 'gendo' ? 'E' : String(i + 1)); }
  function guideHub(app, byPart) {
    var P = parts(), h = crumb('Guide') + '<h1>Guide</h1>' + (L.quick ? L.quick.switcher('full') : '') + '<p class="lead">' + (byPart ? 'The full study guide in the order of the source documents.' : 'The full study guide, grouped by body system. Every section links to the test that practises it.') + '</p>';
    h += searchBox('') + '<div class="pills"><span class="meta">View</span><a href="#/guide/full"' + (byPart ? '' : ' aria-current="true" class="on"') + '>By body system</a><a href="#/guide/parts"' + (byPart ? ' aria-current="true" class="on"' : '') + '>By part</a></div>';
    if (byPart) {
      h += '<div class="lst">' + P.map(function (s, i) { return partItem(s, partLabel(s, i)); }).join('') + '</div>';
    } else {
      var used = {};
      SYSTEMS.forEach(function (g) {
        var list = g.p.map(function (id) { return P.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
        if (!list.length) return;
        var all = []; list.forEach(function (s) { used[s.id] = 1; all = all.concat(partStats(s.id).ids.map(function (k) { return L.tests[k]; })); });
        h += '<h2 class="sh">' + E(g.t) + '</h2><p class="meta">' + E(g.d) + '</p>' + A.bar(A.stats(all)) + '<div class="lst">' + list.map(function (s) { return partItem(s, partLabel(s, P.indexOf(s))); }).join('') + '</div>';
      });
      var rest = P.filter(function (s) { return !used[s.id]; });
      if (rest.length) h += '<h2 class="sh">Other</h2><div class="lst">' + rest.map(function (s) { return partItem(s, partLabel(s, P.indexOf(s))); }).join('') + '</div>';
    }
    app.innerHTML = h; wireSearch(app);
  }
  function partView(app, id) {
    var s = parts().filter(function (x) { return x.id === id; })[0], ids = gids().filter(function (k) { return L.tests[k].section === id; });
    var h = crumb('<a href="#/guide">Guide</a> / ' + E(s.title)) + '<h1>' + E(s.title) + '</h1><div class="lst">';
    ids.forEach(function (k) {
      var t = L.tests[k], n = rev(k).length;
      h += '<a class="item" href="#/guide/' + k + '"><span class="grow"><b>' + (READ[k] ? '\u2713 ' : '') + E(t.title) + '</b></span>' + (n ? '<span class="tag">' + n + ' test' + (n > 1 ? 's' : '') + '</span>' : '') + ic('right') + '</a>';
    });
    app.innerHTML = h + '</div>';
  }
  function reader(app, id, from) {
    var t = L.tests[id], ids = gids(), i = ids.indexOf(id), ps = A.findSection(t.section), P = ps ? ps.sec : { id: t.section, title: '' };
    var ft = from && L.tests[from] && !isG(L.tests[from]) ? L.tests[from] : null, tail = ft ? '/' + from : '';
    var h = crumb('<a href="#/guide">Guide</a> / <a href="#/guide/' + P.id + '">' + E(P.title) + '</a>') + '<h1>' + E(t.title) + '</h1><div class="actbar">';
    if (ft) h += '<a class="btn" href="#/test/' + from + '/' + id + '">' + ic('left') + 'Back to test: ' + E(ft.title) + '</a>';
    rev(id).filter(function (k) { return k !== from; }).forEach(function (k) { h += '<a class="btn tealbtn" href="#/test/' + k + '/' + id + '">' + ic('flask') + 'Practice test: ' + E(L.tests[k].title) + '</a>'; });
    h += '</div>' + (rev(id).length && !t.same ? '<p class="note">Numbers in the guide text are the guide\u2019s own. The linked test uses ABIM 2026 ranges, so small differences are expected; always use your lab\u2019s printed range.</p>' : '') + (window.GUIDE_KEYNUMS ? window.GUIDE_KEYNUMS.box(t.title) : '') + (t.theory || []).map(function (b) { return '<div class="block"><h3>' + E(b.h) + '</h3>' + b.html + '</div>'; }).join('');
    var prog = A.prog();
    if ((t.questions || []).length) h += '<h2>Practice questions</h2><div id="qlist">' + t.questions.map(function (q, n) { var s = prog[q.id] || ''; return '<div class="q ' + s + '" data-k="' + q.id + '"><div class="lvl">' + E(q.level || 'recall') + '</div><div class="qt">' + (n + 1) + '. ' + q.q + '</div><div class="ans">' + q.a + '</div><div class="row"><button class="rev" aria-expanded="false">Reveal answer</button><button class="g' + (s === 'got' ? ' on' : '') + '">Got it \u2713</button><button class="m' + (s === 'missed' ? ' on' : '') + '">Missed \u2717</button></div></div>'; }).join('') + '</div>';
    h += '<div class="actbar"><button class="btn' + (READ[id] ? ' tealbtn' : '') + '" id="rdbtn" aria-pressed="' + !!READ[id] + '">' + (READ[id] ? '\u2713 Read' : 'Mark as read') + '</button></div>';
    var nq = secQs(id).length;
    if (nq >= 2) h += '<div class="actbar"><a class="btn tealbtn" href="#/gquiz/' + id + '">' + ic('bolt') + 'Quiz me on this section (' + nq + ')</a></div>';
    h += '<div class="pager">' + (i > 0 ? '<a class="btn" href="#/guide/' + ids[i - 1] + tail + '">' + ic('left') + 'Previous</a>' : '<span></span>') + (i < ids.length - 1 ? '<a class="btn ind" href="#/guide/' + ids[i + 1] + tail + '">Next' + ic('right') + '</a>' : '<span></span>') + '</div>';
    app.innerHTML = h; if (app.querySelector('#qlist')) A.wire(app.querySelector('#qlist'));
    var rb = app.querySelector('#rdbtn'); if (rb) rb.onclick = function () { if (READ[id]) delete READ[id]; else READ[id] = 1; saveRead(); var on = !!READ[id]; rb.textContent = on ? '\u2713 Read' : 'Mark as read'; rb.classList.toggle('tealbtn', on); rb.setAttribute('aria-pressed', on); };
  }
  /* Z4: end-of-section quiz. Uses the section's own questions; sections that carry a promoted test page (Parts 8 to 11)
     have none of their own, so the questions of the tests linked to them are used. Missed first, then unanswered, then known; at most 8. */
  var QMAX = 8;
  function secQs(id) {
    var own = (L.tests[id].questions || []).map(function (q) { return { t: L.tests[id], q: q }; }), o = own;
    if (!o.length) { o = []; rev(id).forEach(function (k) { (L.tests[k].questions || []).forEach(function (q) { o.push({ t: L.tests[k], q: q }); }); }); }
    var prog = A.prog(), rank = function (x) { var v = prog[x.q.id]; return v === 'missed' ? 0 : v === 'got' ? 2 : 1; };
    return o.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; }).slice(0, QMAX);
  }
  function secQuiz(app, id) {
    var t = L.tests[id], ids = gids(), i = ids.indexOf(id), items = secQs(id), n = 0, ps = A.findSection(t.section), P = ps ? ps.sec : { id: t.section, title: '' };
    var head = crumb('<a href="#/guide">Guide</a> / <a href="#/guide/' + P.id + '">' + E(P.title) + '</a> / <a href="#/guide/' + id + '">' + E(t.title) + '</a>') + '<h1>Quiz: ' + E(t.title) + '</h1>';
    function show() {
      if (n >= items.length) return done();
      var x = items[n];
      app.innerHTML = head + '<p class="meta">Question ' + (n + 1) + ' of ' + items.length + '. Answer aloud, reveal, grade yourself.</p><div class="bar"><i style="width:' + Math.round(n / items.length * 100) + '%"></i></div><div id="qlist">' + A.cards([x]) + '</div>' +
        '<div class="pager"><a class="btn" href="#/guide/' + id + '">' + ic('left') + 'Back to section</a><button class="btn ind" id="qnext">' + (n < items.length - 1 ? 'Next' : 'Finish') + ic('right') + '</button></div>';
      A.wire(app.querySelector('#qlist'));
      app.querySelector('#qnext').onclick = function () { n++; show(); window.scrollTo(0, 0); };
    }
    function done() {
      var prog = A.prog(), g = 0, m = 0, u = 0;
      items.forEach(function (x) { var v = prog[x.q.id]; if (v === 'got') g++; else if (v === 'missed') m++; else u++; });
      app.innerHTML = head + '<div class="block"><h3>Result</h3><p><b>' + g + ' of ' + items.length + '</b> known' + (m ? ', ' + m + ' missed' : '') + (u ? ', ' + u + ' not graded' : '') + '.</p>' +
        (m ? '<p>The missed questions come back first the next time you take this quiz, and in Review missed.</p>' : '<p>Nothing missed. Move on to the next section.</p>') + '</div>' +
        '<div class="actbar"><button class="btn" id="qagain">' + ic('repeat') + (m ? 'Retake (missed first)' : 'Retake') + '</button><a class="btn" href="#/guide/' + id + '">' + ic('left') + 'Back to section</a>' + (i < ids.length - 1 ? '<a class="btn ind" href="#/guide/' + ids[i + 1] + '">Next section' + ic('right') + '</a>' : '') + '</div>';
      app.querySelector('#qagain').onclick = function () { items = secQs(id); n = 0; show(); window.scrollTo(0, 0); };
    }
    show();
  }
  function route(p, app) {
    var a = p[0], b = p[1];
    if (!a) { app.classList.remove('hide-theory'); landing(app); return true; }
    if (a === 'tests') { app.classList.remove('hide-theory'); testsHub(app); return true; }
    if (a === 'test' && isG(L.tests[b])) { location.replace('#/guide/' + b + (p[2] ? '/' + p[2] : '')); return true; }
    if (a === 'section' && /^(gpart|gendo)/.test(b || '')) { location.replace('#/guide/' + b); return true; }
    if (a === 'gsearch') { app.classList.remove('hide-theory'); gsearch(app, decodeURIComponent(b || '')); return true; }
    if (a === 'gquiz' && isG(L.tests[b])) { app.classList.remove('hide-theory'); secQuiz(app, b); return true; }
    if (a === 'quick' && L.quick) { L.quick.route(p, app); return true; }
    if (a === 'guide') {
      app.classList.remove('hide-theory');
      if (b === 'full') L.quick && L.quick.setMode('full');
      else if (!b && L.quick && L.quick.mode() === 'quick') { location.replace('#/quick'); return true; }
      if (!b || b === 'full') guideHub(app); else if (b === 'parts') guideHub(app, true); else if (isG(L.tests[b])) reader(app, b, p[2]); else if (parts().some(function (x) { return x.id === b; })) partView(app, b); else guideHub(app);
      return true;
    }
    return false;
  }
  function after(p) {
    var g = p[0] === 'guide' || p[0] === 'quick' || p[0] === 'gquiz' || p[0] === 'gsearch', app = document.getElementById('app');
    document.getElementById('sw-tests').classList.toggle('on', !g && !!p[0]); document.getElementById('sw-guide').classList.toggle('on', g);
    app.classList.toggle('ing', g);
    var m = document.querySelector('.menu'); if (m) m.removeAttribute('open');
    var t = p[0] === 'test' && L.tests[p[1]];
    if (t && !isG(t)) {
      var h1 = app.querySelector('h1'); if (!h1 || app.querySelector('.actbar')) return;
      var gs = (t.guide || []).filter(function (k) { return L.tests[k]; }), o = '<div class="actbar">';
      if (p[2] && isG(L.tests[p[2]])) o += '<a class="btn" href="#/guide/' + p[2] + '/' + t.id + '">' + ic('left') + 'Back to guide: ' + E(L.tests[p[2]].title) + '</a>';
      if (L.quick && L.quick.has(t.id)) o += '<a class="btn tealbtn" href="#/quick/' + t.id + '">' + ic('bolt') + 'Quick card</a>';
      if (gs.length) o += '<a class="btn ind" href="#/guide/' + gs[0] + '/' + t.id + '">' + ic('book') + 'Read in the guide</a>';
      o += '</div>';
      if (gs.length > 1) o += '<div class="chips"><span class="meta">Guide sections</span>' + gs.map(function (k) { return '<a class="chip ind" href="#/guide/' + k + '/' + t.id + '">' + E(L.tests[k].title) + '</a>'; }).join('') + '</div>';
      (h1.nextElementSibling || h1).insertAdjacentHTML('afterend', o);
    }
  }
  L.shell = { route: route, after: after };
})();
