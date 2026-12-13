/* Lab Interview Prep engine. Content lives in data/*.js and is added with Lab.addTests / Lab.addResources. */
(function () {
  var Lab = window.Lab = { registry: [], tests: {}, resources: {}, relations: {} };
  Lab.addTests = function (a) { a.forEach(function (t) { (t.questions || []).forEach(function (q, i) { if (!q.id) q.id = t.id + '-q' + (i + 1); }); Lab.tests[t.id] = t; }); };
  Lab.addResources = function (a) { a.forEach(function (r) { Lab.resources[r.id] = r; }); };
  Lab.addRelations = function (a) { a.forEach(function (r) { (r.questions || []).forEach(function (q, i) { if (!q.id) q.id = 'rel-' + r.id + '-q' + (i + 1); }); Lab.relations[r.id] = r; }); };

  /* ---------- storage (localStorage with in-memory fallback) ---------- */
  var mem = {};
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return mem[k] || d; } }
  function save(k, v) { if (k === 'labprep.progress' && typeof srsSync === 'function') srsSync(v); try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  var progress = load('labprep.progress', {});
  var mode = load('labprep.mode', 'questions-first');

  var app = document.getElementById('app');
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function testsIn(sectionId) { return Object.keys(Lab.tests).map(function (k) { return Lab.tests[k]; }).filter(function (t) { return t.section === sectionId; }); }
  function stats(tests) {
    var tot = 0, got = 0, miss = 0;
    tests.forEach(function (t) { (t.questions || []).forEach(function (q, i) { tot++; var s = progress[(t.questions[i] || {}).id]; if (s === 'got') got++; else if (s === 'missed') miss++; }); });
    return { tot: tot, got: got, miss: miss };
  }
  function bar(s) { return '<div class="bar"><i style="width:' + (s.tot ? Math.round(100 * s.got / s.tot) : 0) + '%"></i></div>'; }
  function findSection(id) { var f = null; Lab.registry.forEach(function (c) { c.sections.forEach(function (s) { if (s.id === id) f = { cat: c, sec: s }; }); }); return f; }


  /* ---------- content helpers ---------- */
  // Lab.mk('section')(id,title,summary,[[heading,html],...],[collection...],[[level,q,a],...],[resourceIds])  level: r=recall s=scenario
  Lab.mk = function (section) {
    return function (id, title, summary, theory, collection, qs, res) {
      Lab.addTests([{ id: id, section: section, title: title, summary: summary,
        theory: theory.map(function (x) { return { h: x[0], html: x[1] }; }), collection: collection,
        questions: qs.map(function (x) { return { level: ({ s: 'scenario', t: 'tricky', c: 'calculation' })[x[0]] || 'recall', q: x[1], a: x[2] }; }), resources: res || [] }]);
    };
  };
  // Lab.ask(q, a): click-to-reveal pause-and-answer prompt inside theory text
  Lab.ask = function (q, a) { return '<details class="ask"><summary>' + q + '</summary><div>' + a + '</div></details>'; };
  // Lab.flow(steps, cols): serpentine flow diagram. steps = [{t,s,c}] c: b|h|w
  Lab.flow = function (steps, cols) {
    cols = cols || 3; var W = 210, H = 56, GX = 44, GY = 40, rows = Math.ceil(steps.length / cols), pos = [];
    steps.forEach(function (_, i) { var r = Math.floor(i / cols), k = i % cols, c = r % 2 ? cols - 1 - k : k; pos.push({ x: 10 + c * (W + GX), y: 10 + r * (H + GY) }); });
    var w = 20 + cols * W + (cols - 1) * GX, h = 20 + rows * H + (rows - 1) * GY, o = '';
    o += '<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" style="color:var(--mut)"/></marker></defs>';
    steps.forEach(function (s, i) {
      var p = pos[i]; o += '<rect class="' + (s.c || 'b') + '" x="' + p.x + '" y="' + p.y + '" width="' + W + '" height="' + H + '" rx="8"/><text x="' + (p.x + W / 2) + '" y="' + (p.y + (s.s ? 23 : 33)) + '" text-anchor="middle" style="font-weight:600">' + s.t + '</text>' + (s.s ? '<text x="' + (p.x + W / 2) + '" y="' + (p.y + 41) + '" text-anchor="middle">' + s.s + '</text>' : '');
      if (i) { var a = pos[i - 1], b = p, x1, y1, x2, y2;
        if (a.y === b.y) { var right = b.x > a.x; x1 = right ? a.x + W : a.x; x2 = right ? b.x : b.x + W; y1 = y2 = a.y + H / 2; } else { x1 = x2 = a.x + W / 2; y1 = a.y + H; y2 = b.y; }
        o += '<path class="l" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" marker-end="url(#fa)"/>'; }
    });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img">' + o + '</svg>';
  };
  // Lab.table(headers, rows) -> responsive table html
  Lab.table = function (hd, rows) { return '<div class="tablewrap"><table><tr>' + hd.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; };

  /* ---------- theme toggle ---------- */
  var theme = load('labprep.theme', document.documentElement.getAttribute('data-theme') || 'light');
  var tb = document.getElementById('btn-theme');
  function applyTheme() { document.documentElement.setAttribute('data-theme', theme); tb.textContent = theme === 'dark' ? '☀️' : '🌙'; }
  tb.onclick = function () { theme = theme === 'dark' ? 'light' : 'dark'; save('labprep.theme', theme); applyTheme(); };
  applyTheme();

  /* ---------- views ---------- */
  function home() {
    var h = '<h1>Lab interview prep</h1><p>Pick a section. Each test has interview questions, theory, and collection and handling notes. Answer out loud first, then reveal.</p><div class="modes"><a class="btn" href="#/relations">Relationships</a> <a class="btn" href="#/review">Review missed (' + Object.keys(progress).filter(function (k) { return progress[k] === 'missed'; }).length + ')</a> <a class="btn" href="#/quiz/10">Quiz 10</a> <a class="btn" href="#/quiz/20">Quiz 20</a> <a class="btn" href="#/quiz/50">Quiz 50</a> <a class="btn" href="#/quiz/20/60">Timed 20</a> <a class="btn" href="#/due">Due today (' + due().length + ')</a> <a class="btn" href="#/aloud/0">Say it aloud</a> <a class="btn" href="#/calc">Calculations</a> <a class="btn" href="#/charts">Charts</a> <a class="btn" href="#/search/">Search</a></div>';
    Lab.registry.forEach(function (c) {
      h += '<div class="cat"><h2>' + esc(c.title) + '</h2><div class="grid">';
      c.sections.forEach(function (s) {
        var ts = testsIn(s.id), st = stats(ts);
        if (!ts.length) { h += '<div class="card planned"><h3>' + esc(s.title) + '</h3><p>Coming in a later build</p></div>'; return; }
        h += '<a class="card" href="#/section/' + s.id + '"><h3>' + esc(s.title) + '</h3><p>' + esc(s.blurb || '') + '</p><p style="margin-top:6px">' + ts.length + ' tests · ' + st.got + '/' + st.tot + ' questions known' + (st.miss ? ' · ' + st.miss + ' missed' : '') + '</p>' + bar(st) + '</a>';
      });
      h += '</div></div>';
    });
    app.innerHTML = h;
  }

  function section(id) {
    var f = findSection(id); if (!f) return notFound();
    var ts = testsIn(id), st = stats(ts);
    var h = '<div class="crumbs"><a href="#/tests">Tests</a> / ' + esc(f.cat.title) + '</div><h1>' + esc(f.sec.title) + '</h1><p>' + esc(f.sec.blurb || '') + '</p>' + bar(st) + '<div class="grid" style="margin-top:14px">';
    ts.forEach(function (t) {
      var s = stats([t]);
      h += '<a class="card" href="#/test/' + t.id + '"><h3>' + esc(t.title) + '</h3><p>' + esc(t.summary || '') + '</p><p style="margin-top:6px">' + s.got + '/' + s.tot + ' known' + (s.miss ? ' · ' + s.miss + ' missed' : '') + '</p>' + bar(s) + '</a>';
    });
    app.innerHTML = h + '</div>';
  }

  function test(id) {
    var t = Lab.tests[id]; if (!t) return notFound();
    var f = findSection(t.section);
    var theory = '<div class="theory">' + (t.theory || []).map(function (b) { return '<div class="block"><h3>' + esc(b.h) + '</h3>' + b.html + '</div>'; }).join('') + '</div>';
    var coll = (t.collection && t.collection.length) ? '<div class="theory"><div class="block"><h3>Collection, handling and rejection</h3><ul>' + t.collection.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>' : '';
    var img = '<div class="imgslot" style="display:none"></div>';
    var nq = (t.questions || []).length; var qs = !nq ? '<div id="qfilter" style="display:none"></div><div id="qlist"></div>' : '<h2>Interview questions</h2><div class="modes" id="qfilter"><button data-f="all" class="on">All</button><button data-f="missed">Only missed</button><button data-f="new">Not answered</button></div><div id="qlist">' +
      (t.questions || []).map(function (q, i) {
        var s = progress[q.id] || '';
        return '<div class="q ' + s + '" data-i="' + i + '"><div class="lvl">' + esc(q.level || 'recall') + '</div><div class="qt">' + (i + 1) + '. ' + q.q + '</div><div class="ans">' + q.a + '</div><div class="row"><button class="rev" aria-expanded="false">Reveal answer</button><button class="g' + (s === 'got' ? ' on' : '') + '">Got it \u2713</button><button class="m' + (s === 'missed' ? ' on' : '') + '">Missed \u2717</button></div></div>';
      }).join('') + '</div>';
    var res = (t.resources || []).length ? '<h2>Deep-dive resources</h2><p class="reslinks">' + t.resources.map(function (r) { var x = Lab.resources[r]; return '<a href="#/resource/' + r + '">' + esc(x ? x.title : r) + '</a>'; }).join('') + '</p>' : '';
    if (t.guide && t.guide.length) res += '<h2>Full guide sections</h2><p class="reslinks">' + t.guide.map(function (g) { var x = Lab.tests[g]; return x ? '<a href="#/test/' + g + '">' + esc(x.title) + '</a>' : ''; }).join('') + '</p>';
    res = relationsBox(id) + res;
    var modes = [['questions-first', 'Questions first'], ['theory-first', 'Theory first'], ['questions-only', 'Questions only']];
    var h = '<div class="crumbs"><a href="#/tests">Tests</a> / <a href="#/section/' + t.section + '">' + esc(f ? f.sec.title : '') + '</a></div><h1>' + esc(t.title) + '</h1><p>' + esc(t.summary || '') + '</p>' +
      '<div class="modes" id="modes">' + modes.map(function (m) { return '<button data-m="' + m[0] + '"' + (mode === m[0] ? ' class="on"' : '') + '>' + m[1] + '</button>'; }).join('') + '</div>';
    h += (mode === 'theory-first') ? theory + coll + img + res + qs : qs + theory + coll + img + res;
    app.innerHTML = h;
    if (mode === 'questions-only') app.classList.add('hide-theory'); else app.classList.remove('hide-theory');
    var im = app.querySelector('.imgslot'); var probe = new Image();
    probe.onload = function () { im.style.display = ''; im.innerHTML = ''; im.appendChild(probe); }; probe.src = 'images/' + t.id + '.png';
    app.querySelector('#modes').onclick = function (e) { var m = e.target.getAttribute('data-m'); if (m) { mode = m; save('labprep.mode', m); test(id); if (Lab.shell) Lab.shell.after((location.hash || '#/').slice(2).split('/')); } };
    var list = app.querySelector('#qlist');
    list.onclick = function (e) {
      var card = e.target.closest('.q'); if (!card) return; var key = t.questions[+card.getAttribute('data-i')].id;
      if (e.target.classList.contains('rev')) { card.classList.toggle('open'); e.target.textContent = card.classList.contains('open') ? 'Hide answer' : 'Reveal answer'; e.target.setAttribute('aria-expanded', card.classList.contains('open')); }
      else if (e.target.classList.contains('g') || e.target.classList.contains('m')) {
        var v = e.target.classList.contains('g') ? 'got' : 'missed'; if (progress[key] === v) delete progress[key]; else progress[key] = v; save('labprep.progress', progress);
        var s = progress[key] || ''; card.className = 'q' + (s ? ' ' + s : '') + (card.classList.contains('open') ? ' open' : '');
        card.querySelector('.g').classList.toggle('on', s === 'got'); card.querySelector('.m').classList.toggle('on', s === 'missed');
      }
    };
    app.querySelector('#qfilter').onclick = function (e) {
      var f2 = e.target.getAttribute('data-f'); if (!f2) return;
      Array.prototype.forEach.call(e.currentTarget.children, function (b) { b.classList.toggle('on', b === e.target); });
      Array.prototype.forEach.call(list.children, function (c) { var s = progress[t.questions[+c.getAttribute('data-i')].id]; c.style.display = (f2 === 'all' || (f2 === 'missed' && s === 'missed') || (f2 === 'new' && !s)) ? '' : 'none'; });
    };
  }

  function resource(id) {
    var r = Lab.resources[id]; if (!r) return notFound();
    app.classList.remove('hide-theory');
    app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Resource</div><h1>' + esc(r.title) + '</h1><p>' + esc(r.summary || '') + '</p>' + r.html + '<p><button onclick="history.length>1?history.back():location.hash=\'#/\'">← Back</button></p>';
  }

  /* ---------- relationships: pages that explain how two or more tests connect ---------- */
  var KINDS = { pattern: 'Pattern', 'cause-effect': 'Cause and effect', differentiator: 'Differentiator', interference: 'Interference', ratio: 'Ratio' };
  function relsFor(testId) { return Object.keys(Lab.relations).map(function (k) { return Lab.relations[k]; }).filter(function (r) { return (r.tests || []).some(function (x) { return x.id === testId; }); }); }
  function relCard(r, fromId) { return '<a class="card relcard" href="#/relation/' + r.id + (fromId ? '/' + fromId : '') + '"><span class="pill">' + esc(KINDS[r.kind] || r.kind || '') + '</span><h3>' + esc(r.title) + '</h3><p>' + esc(r.summary || '') + '</p><p class="relwith">' + (r.tests || []).filter(function (x) { return x.id !== fromId; }).map(function (x) { var t = Lab.tests[x.id]; return esc(t ? t.title : x.id); }).join(' · ') + '</p></a>'; }
  function relationsBox(testId) { var rs = relsFor(testId); if (!rs.length) return ''; return '<h2 id="rels">Relationships (' + rs.length + ')</h2><p class="relnote">Other tests this one is connected to. Open one to see how they fit together.</p><div class="grid">' + rs.map(function (r) { return relCard(r, testId); }).join('') + '</div>'; }
  function chip(x, cur) { var t = Lab.tests[x.id]; return '<a class="chip' + (x.id === cur ? ' cur' : '') + '" href="#/test/' + x.id + '"' + (x.focus ? ' title="' + esc(x.focus) + '"' : '') + '>' + esc(t ? t.title : x.id) + '</a>'; }
  function relation(id, from) {
    var r = Lab.relations[id]; if (!r) return notFound(); app.classList.remove('hide-theory');
    var ft = from && Lab.tests[from], tests = r.tests || [];
    var back = ft ? '<a class="btn" href="#/test/' + from + '">← Back to ' + esc(ft.title) + '</a> ' : '<a class="btn" href="#/relations">← All relationships</a> ';
    var h = '<div class="crumbs"><a href="#/">Home</a> / <a href="#/relations">Relationships</a></div><h1>' + esc(r.title) + '</h1><p>' + esc(r.summary || '') + '</p><p><span class="pill">' + esc(KINDS[r.kind] || r.kind || '') + '</span> ' + back + '</p>';
    h += '<h2>Tests involved</h2><div class="chips">' + tests.map(function (x) { return chip(x, from); }).join('') + '</div><ul class="focus">' + tests.map(function (x) { var t = Lab.tests[x.id]; return '<li><a href="#/test/' + x.id + '">' + esc(t ? t.title : x.id) + '</a>: ' + esc(x.focus || '') + '</li>'; }).join('') + '</ul>';
    if (r.why && r.why.length) h += '<h2>Why they are connected</h2>' + Lab.flow(r.why, r.cols || 3) + (r.whyText ? '<div class="block">' + r.whyText + '</div>' : '');
    if (r.compare && r.compare.length) h += '<h2>What you see in each test</h2>' + Lab.table(['&nbsp;'].concat(tests.map(function (x) { var t = Lab.tests[x.id]; return '<a href="#/test/' + x.id + '">' + esc(t ? t.title : x.id) + '</a>'; })), r.compare.map(function (row) { return ['<b>' + row[0] + '</b>'].concat(row.slice(1)); }));
    if (r.patterns && r.patterns.length) h += '<h2>Patterns: what to think of</h2>' + Lab.table(['Findings', 'Think of'], r.patterns);
    if (r.traps && r.traps.length) h += '<h2>Look-alikes and traps</h2>' + r.traps.map(function (x) { return '<div class="note">' + x + '</div>'; }).join('');
    if (r.questions && r.questions.length) h += '<h2>Practice questions</h2><div id="qlist">' + r.questions.map(function (q, i) { var s = progress[q.id] || ''; return '<div class="q ' + s + '" data-k="' + q.id + '"><div class="lvl">' + esc(q.level || 'scenario') + '</div><div class="qt">' + (i + 1) + '. ' + q.q + '</div><div class="ans">' + q.a + '</div><div class="row"><button class="rev" aria-expanded="false">Reveal answer</button><button class="g' + (s === 'got' ? ' on' : '') + '">Got it \u2713</button><button class="m' + (s === 'missed' ? ' on' : '') + '">Missed \u2717</button></div></div>'; }).join('') + '</div>';
    var more = (r.related || []).filter(function (x) { return Lab.relations[x]; }); if (more.length) h += '<h2>Related relationships</h2><div class="grid">' + more.map(function (x) { return relCard(Lab.relations[x], from); }).join('') + '</div>';
    if (r.source) h += '<p class="relnote">Source notes: ' + esc(r.source) + '</p>';
    app.innerHTML = h + '<p>' + back + '</p>'; var ql = app.querySelector('#qlist'); if (ql) wire(ql);
  }
  function relationsHub() {
    app.classList.remove('hide-theory'); var all = Object.keys(Lab.relations).map(function (k) { return Lab.relations[k]; });
    var h = '<div class="crumbs"><a href="#/">Home</a> / Relationships</div><h1>Relationships (' + all.length + ')</h1><p>How tests connect: patterns, cause and effect, differentiators and interferences. Every test page also lists its own relationships.</p>';
    var ks = Object.keys(KINDS).filter(function (k) { return all.some(function (r) { return r.kind === k; }); });
    ks.forEach(function (k) { h += '<h2>' + KINDS[k] + '</h2><div class="grid">' + all.filter(function (r) { return r.kind === k; }).map(function (r) { return relCard(r, ''); }).join('') + '</div>'; });
    app.innerHTML = h;
  }
  function notFound() { app.innerHTML = '<h1>Not found</h1><p><a href="#/">Back to home</a></p>'; }

  function route() { migrate(); clearInterval(tmr);
    var p = (location.hash || '#/').slice(2).split('/'); window.scrollTo(0, 0);
    if (Lab.shell && Lab.shell.route(p, app)) { Lab.shell.after(p); return; }
    if (p[0] === 'section') section(p[1]); else if (p[0] === 'test') test(p[1]); else if (p[0] === 'resource') resource(p[1]); else if (p[0] === 'relation') relation(p[1], p[2]); else if (p[0] === 'relations') relationsHub(); else if (p[0] === 'review') review(); else if (p[0] === 'quiz') quiz(p[1], p[2]); else if (p[0] === 'due') dueView(); else if (p[0] === 'search') search(p[1]); else if (p[0] === 'aloud') aloud(p[1]); else if (p[0] === 'calc') calc(p[1]); else if (p[0] === 'charts') charts(); else if (Lab.ext && Lab.ext.routes[p[0]]) { app.classList.remove('hide-theory'); Lab.ext.routes[p[0]](p, app); } else { app.classList.remove('hide-theory'); home(); }
    if (Lab.shell) Lab.shell.after(p);
  }
  Lab.api = { stats: stats, testsIn: testsIn, findSection: findSection, bar: bar, esc: esc, cards: cards, wire: wire, allQs: allQs, due: due, prog: function () { return progress; } };
  window.addEventListener('hashchange', route);
  window.addEventListener('load', route);


  /* ---------- progress migration, review and mixed quiz ---------- */
  function migrate() { var ch = false; Object.keys(progress).forEach(function (k) { var m = k.indexOf('#'); if (m < 0) return; var t = Lab.tests[k.slice(0, m)], q = t && t.questions[+k.slice(m + 1)]; if (q) progress[q.id] = progress[k]; delete progress[k]; ch = true; }); if (ch) save('labprep.progress', progress); }
  function allQs() { var o = []; Object.keys(Lab.tests).forEach(function (k) { var t = Lab.tests[k]; (t.questions || []).forEach(function (q) { o.push({ t: t, q: q }); }); }); Object.keys(Lab.relations).forEach(function (k) { var r = Lab.relations[k]; (r.questions || []).forEach(function (q) { o.push({ t: { id: r.id, title: r.title, rel: 1 }, q: q }); }); }); return o; }
  function cards(items) { return items.map(function (x) { var s = progress[x.q.id] || ''; return '<div class="q ' + s + '" data-k="' + x.q.id + '"><div class="lvl">' + esc(x.q.level || 'recall') + ' · <a href="#/' + (x.t.rel ? 'relation/' : 'test/') + x.t.id + '">' + esc(x.t.title) + '</a></div><div class="qt">' + x.q.q + '</div><div class="ans">' + x.q.a + '</div><div class="row"><button class="rev" aria-expanded="false">Reveal answer</button><button class="g' + (s === 'got' ? ' on' : '') + '">Got it \u2713</button><button class="m' + (s === 'missed' ? ' on' : '') + '">Missed \u2717</button></div></div>'; }).join(''); }
  function wire(box) { box.onclick = function (e) { var c = e.target.closest('.q'); if (!c) return; var key = c.getAttribute('data-k'); if (e.target.classList.contains('rev')) { c.classList.toggle('open'); e.target.textContent = c.classList.contains('open') ? 'Hide answer' : 'Reveal answer'; e.target.setAttribute('aria-expanded', c.classList.contains('open')); } else if (e.target.classList.contains('g') || e.target.classList.contains('m')) { var v = e.target.classList.contains('g') ? 'got' : 'missed'; if (progress[key] === v) delete progress[key]; else progress[key] = v; save('labprep.progress', progress); var s = progress[key] || ''; c.className = 'q' + (s ? ' ' + s : '') + (c.classList.contains('open') ? ' open' : ''); c.querySelector('.g').classList.toggle('on', s === 'got'); c.querySelector('.m').classList.toggle('on', s === 'missed'); } }; }
  function review() { var m = allQs().filter(function (x) { return progress[x.q.id] === 'missed'; }); app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Review</div><h1>Missed questions (' + m.length + ')</h1>' + (m.length ? '' : '<p>Nothing marked missed yet.</p>') + '<div id="qlist">' + cards(m) + '</div>'; wire(app.querySelector('#qlist')); }
  function quiz(n, secs) { n = +n || 20; secs = +secs || 0; clearInterval(tmr); var a = allQs().filter(function (x) { return progress[x.q.id] !== 'got'; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } a.sort(function (x, y) { return (progress[y.q.id] === 'missed') - (progress[x.q.id] === 'missed'); }); a = a.slice(0, n);
    app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Quiz</div><h1>Random quiz (' + a.length + ')</h1><p>Missed questions first, then unanswered. Answer aloud, reveal, grade yourself.</p><div class="modes"><button id="qn">New set</button> <a class="btn" href="#/quiz/10">10</a> <a class="btn" href="#/quiz/20">20</a> <a class="btn" href="#/quiz/50">50</a> <a class="btn" href="#/quiz/20/60">20 timed (60 s each)</a></div><div id="qlist">' + cards(a) + '</div>'; wire(app.querySelector('#qlist')); app.querySelector('#qn').onclick = function () { quiz(n, secs); }; if (secs) { var end = Date.now() + a.length * secs * 1000, h1 = app.querySelector('h1'); tmr = setInterval(function () { var l = Math.round((end - Date.now()) / 1000); h1.textContent = 'Random quiz (' + a.length + ') · ' + (l > 0 ? Math.floor(l / 60) + ':' + ('0' + l % 60).slice(-2) + ' left' : 'time is up'); if (l <= 0) clearInterval(tmr); }, 500); } }


  /* ---------- spaced repetition, search, say-aloud, calculations, charts ---------- */
  var srs = load('labprep.srs', {}), tmr = null, alq = null;
  function srsSync(p) { var now = Date.now(), D = [1, 2, 4, 8, 16], ch = false, nm = []; Object.keys(p).forEach(function (id) { var e = srs[id] || { b: 0, s: '' }; if (e.s === p[id]) return; if (p[id] === 'missed') nm.push(id); e.s = p[id]; e.b = p[id] === 'got' ? Math.min(e.b + 1, 5) : 1; e.d = now + D[e.b - 1] * 864e5; srs[id] = e; ch = true; }); Object.keys(srs).forEach(function (id) { if (!p[id] && srs[id].s) { delete srs[id]; ch = true; } }); nm.forEach(function (id) { relFollow(id, now); }); if (ch) try { localStorage.setItem('labprep.srs', JSON.stringify(srs)); } catch (e) { } }
  /* a missed question pulls its relations' questions (and the linked tests' answered questions) forward to today */
  function relFollow(id, now) { var tids = [], rels = [];
    Object.keys(Lab.relations).forEach(function (k) { var r = Lab.relations[k]; if ((r.questions || []).some(function (q) { return q.id === id; })) { rels.push(r); (r.tests || []).forEach(function (x) { tids.push(x.id); }); } });
    Object.keys(Lab.tests).forEach(function (k) { if ((Lab.tests[k].questions || []).some(function (q) { return q.id === id; })) { tids.push(k); rels = rels.concat(relsFor(k)); } });
    rels.forEach(function (r) { (r.questions || []).forEach(function (q) { if (q.id !== id) { var e = srs[q.id] || { b: 1, s: '' }; e.d = now; srs[q.id] = e; } }); });
    tids.forEach(function (k) { ((Lab.tests[k] || {}).questions || []).forEach(function (q) { if (q.id !== id && srs[q.id]) srs[q.id].d = now; }); }); }
  function due() { var n = Date.now(); return allQs().filter(function (x) { var e = srs[x.q.id]; return e && e.d <= n; }); }
  function dueView() { var d = due(); app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Due</div><h1>Due today (' + d.length + ')</h1><p>Spaced repetition: got it moves a question up a box (1, 2, 4, 8, 16 days); missed returns it to 1 day.</p><div id="qlist">' + cards(d) + '</div>'; wire(app.querySelector('#qlist')); }
  function strip(h) { return String(h).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').toLowerCase(); }
  function search(q) { q = decodeURIComponent(q || '').toLowerCase().trim(); var out = '', n = 0; if (q.length > 1) { Object.keys(Lab.tests).forEach(function (k) { var t = Lab.tests[k], a = strip(t.title + ' ' + (t.summary || '')).indexOf(q) >= 0, b = (t.theory || []).some(function (x) { return strip(x.h + ' ' + x.html).indexOf(q) >= 0; }), c = (t.questions || []).filter(function (x) { return strip(x.q + ' ' + x.a).indexOf(q) >= 0; }).length; if (a || b || c) { n++; if (n <= 60) out += '<a class="card" href="#/test/' + t.id + '"><h3>' + esc(t.title) + '</h3><p>' + [a ? 'title' : '', b ? 'theory' : '', c ? c + ' question(s)' : ''].filter(Boolean).join(' · ') + '</p></a>'; } }); Object.keys(Lab.relations).forEach(function (k) { var r = Lab.relations[k]; if (strip(r.title + ' ' + (r.summary || '') + ' ' + JSON.stringify(r.patterns || []) + JSON.stringify(r.compare || [])).indexOf(q) >= 0) { n++; out += relCard(r, ''); } }); out = '<p>' + n + ' match(es).</p><div class="grid">' + out + '</div>'; }
    app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Search</div><h1>Search</h1><input id="sq" value="' + esc(q) + '" placeholder="Search titles, theory, questions" style="width:70%"> <button id="sg">Search</button>' + out; var go = function () { location.hash = '#/search/' + encodeURIComponent(app.querySelector('#sq').value); }; app.querySelector('#sg').onclick = go; app.querySelector('#sq').onkeydown = function (e) { if (e.key === 'Enter') go(); }; }
  function aloud(i) { clearInterval(tmr); i = +i || 0; if (!alq || !i) { alq = allQs().filter(function (x) { return progress[x.q.id] !== 'got'; }); for (var k = alq.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = alq[k]; alq[k] = alq[j]; alq[j] = t; } alq.sort(function (x, y) { return (progress[y.q.id] === 'missed') - (progress[x.q.id] === 'missed'); }); alq = alq.slice(0, 30); }
    var x = alq[i]; if (!x) { app.innerHTML = '<h1>Session finished</h1><p><a href="#/aloud/0">Another round</a> · <a href="#/">Home</a></p>'; return; }
    app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Say it aloud</div><h1>Say it aloud (' + (i + 1) + '/' + alq.length + ')</h1><p class="qt">' + x.q.q + '</p><p id="clk" style="font-size:2rem">45</p><div class="modes"><button id="st">Start 45 s</button> <button id="rv">Reveal</button></div><div id="an" style="display:none"><p>' + x.q.a + '</p><div class="modes"><button id="gg">Got it \u2713</button> <button id="mm">Missed \u2717</button></div></div>'; var left = 45;
    app.querySelector('#st').onclick = function () { clearInterval(tmr); left = 45; tmr = setInterval(function () { left--; app.querySelector('#clk').textContent = left > 0 ? left : 'stop'; if (left <= 0) clearInterval(tmr); }, 1000); };
    app.querySelector('#rv').onclick = function () { clearInterval(tmr); app.querySelector('#an').style.display = ''; };
    var g = function (v) { progress[x.q.id] = v; save('labprep.progress', progress); location.hash = '#/aloud/' + (i + 1); }; app.querySelector('#gg').onclick = function () { g('got'); }; app.querySelector('#mm').onclick = function () { g('missed'); }; }
  function R(a, b, d) { return +(a + Math.random() * (b - a)).toFixed(d || 0); }
  function F(x, d) { return (+x).toFixed(d === undefined ? 1 : d); }
  var CALC = [
    ['Anion gap', function () { var na = R(132, 146), cl = R(92, 110), h = R(8, 30); return ['Na ' + na + ', Cl ' + cl + ', HCO3 ' + h + ' mmol/L. Anion gap?', 'AG = Na − (Cl + HCO3) = ' + na + ' − (' + cl + ' + ' + h + ')', (na - cl - h) + ' mmol/L (typical normal about 8 to 12; use your method\'s range)']; }],
    ['Corrected calcium', function () { var c = R(6, 9.5, 1), a = R(1.8, 3.5, 1); return ['Total calcium ' + c + ' mg/dL, albumin ' + a + ' g/dL. Corrected calcium?', 'Corrected = Ca + 0.8 × (4.0 − albumin) = ' + c + ' + 0.8 × (4.0 − ' + a + ')', F(c + 0.8 * (4 - a)) + ' mg/dL']; }],
    ['MCV', function () { var h = R(25, 48), r = R(2.5, 5.5, 2); return ['Hct ' + h + '%, RBC ' + r + ' ×10¹²/L. MCV?', 'MCV = Hct × 10 ÷ RBC = ' + h + ' × 10 ÷ ' + r, F(h * 10 / r) + ' fL (80 to 100 normal)']; }],
    ['MCHC', function () { var b = R(7, 15, 1), h = R(24, 46); return ['Hb ' + b + ' g/dL, Hct ' + h + '%. MCHC?', 'MCHC = Hb ÷ Hct × 100 = ' + b + ' ÷ ' + h + ' × 100', F(b / h * 100) + ' g/dL (about 32 to 36 normal)']; }],
    ['Mentzer index', function () { var m = R(60, 85), r = R(4, 6.5, 1); return ['MCV ' + m + ' fL, RBC ' + r + ' ×10¹²/L. Mentzer index and meaning?', 'Mentzer = MCV ÷ RBC = ' + m + ' ÷ ' + r, F(m / r) + (m / r < 13 ? ': below 13 favors thalassemia trait' : ': above 13 favors iron deficiency')]; }],
    ['Corrected reticulocytes', function () { var t = R(1, 9, 1), h = R(18, 40); return ['Retic ' + t + '%, Hct ' + h + '%. Corrected retic % (normal Hct 45)?', 'Corrected = retic % × Hct ÷ 45 = ' + t + ' × ' + h + ' ÷ 45', F(t * h / 45) + '%']; }],
    ['Absolute neutrophils', function () { var w = R(2, 15, 1), n = R(20, 80); return ['WBC ' + w + ' ×10⁹/L, neutrophils ' + n + '%. Absolute neutrophil count?', 'ANC = WBC × % ÷ 100 = ' + w + ' × ' + n + ' ÷ 100', F(w * n / 100, 2) + ' ×10⁹/L (below 1.5 is neutropenia)']; }],
    ['QC coefficient of variation', function () { var m = R(80, 200), d = R(1, 8, 1); return ['Control mean ' + m + ', SD ' + d + '. CV%?', 'CV% = SD ÷ mean × 100 = ' + d + ' ÷ ' + m + ' × 100', F(d / m * 100, 2) + '%']; }],
    ['Westgard z-score', function () { var v = R(86, 114), z = (v - 100) / 4; var r = Math.abs(z) > 3 ? 'exceeds 3SD: 1-3s reject' : Math.abs(z) > 2 ? 'exceeds 2SD: 1-2s warning, check other rules' : 'within 2SD'; return ['Control mean 100, SD 4, result ' + v + '. Where does it fall?', 'z = (value − mean) ÷ SD = (' + v + ' − 100) ÷ 4', F(z, 2) + ' SD: ' + r]; }],
    ['Globulin and A/G ratio', function () { var t = R(5, 9, 1), a = R(2, 4.5, 1); return ['Total protein ' + t + ', albumin ' + a + ' g/dL. Globulin and A/G?', 'Globulin = TP − albumin; A/G = albumin ÷ globulin', F(t - a) + ' g/dL; A/G ' + F(a / (t - a), 2) + ' (typical 1.1 to 2.2)']; }],
    ['Biuret total protein', function () { var t = R(0.15, 0.45, 2), s2 = R(0.25, 0.35, 2), c = 8; return ['A test ' + t + ', A standard ' + s2 + ', standard ' + c + ' g/dL. Total protein?', 'TP = (A test ÷ A standard) × standard = (' + t + ' ÷ ' + s2 + ') × ' + c, F(t / s2 * c) + ' g/dL']; }],
    ['Dilution (C1V1 = C2V2)', function () { var c1 = R(2, 10) * 10, c2 = R(1, 5) * 10, v = R(2, 10) * 10; return ['How much ' + c1 + ' mg/dL stock is needed to make ' + v + ' mL of ' + c2 + ' mg/dL?', 'V1 = C2 × V2 ÷ C1 = ' + c2 + ' × ' + v + ' ÷ ' + c1, F(c2 * v / c1) + ' mL stock, then diluent to ' + v + ' mL']; }],
    ['Glucose to mmol/L', function () { var g = R(60, 400); return [g + ' mg/dL glucose in mmol/L?', 'mmol/L = mg/dL ÷ 18', F(g / 18) + ' mmol/L']; }],
    ['Creatinine to µmol/L', function () { var c = R(0.6, 6, 1); return [c + ' mg/dL creatinine in µmol/L?', 'µmol/L = mg/dL × 88.4', F(c * 88.4, 0) + ' µmol/L']; }],
    ['Transferrin saturation', function () { var i = R(30, 150), t = R(250, 450); return ['Iron ' + i + ' µg/dL, TIBC ' + t + ' µg/dL. Saturation?', 'TSAT = iron ÷ TIBC × 100', F(i / t * 100) + '% (typical 20 to 45)']; }],
    ['Friedewald LDL', function () { var c = R(150, 300), h = R(30, 70), g = R(60, 350); return ['TC ' + c + ', HDL ' + h + ', TG ' + g + ' mg/dL. LDL?', 'LDL = TC − HDL − TG ÷ 5 = ' + c + ' − ' + h + ' − ' + g + ' ÷ 5', F(c - h - g / 5, 0) + ' mg/dL (valid only if TG is below about 400)']; }],
    ['Calculated osmolality', function () { var n = R(125, 150), g = R(70, 500), b = R(8, 80); return ['Na ' + n + ' mmol/L, glucose ' + g + ' mg/dL, BUN ' + b + ' mg/dL. Osmolality?', 'Osm = 2 × Na + glucose ÷ 18 + BUN ÷ 2.8', F(2 * n + g / 18 + b / 2.8, 0) + ' mOsm/kg']; }],
    ['Estimated average glucose', function () { var a = R(5, 12, 1); return ['HbA1c ' + a + '%. Estimated average glucose?', 'eAG (mg/dL) = 28.7 × A1c − 46.7', F(28.7 * a - 46.7, 0) + ' mg/dL']; }],
    ['BUN to creatinine ratio', function () { var b = R(8, 60), c = R(0.6, 3, 1); return ['BUN ' + b + ' mg/dL, creatinine ' + c + ' mg/dL. Ratio and meaning?', 'Ratio = BUN ÷ creatinine', F(b / c, 0) + (b / c > 20 ? ': above 20 favors a pre-renal cause or GI bleed' : ': not above 20')]; }],
    ['MCH', function () { var b = R(7, 15, 1), r = R(2.5, 5.5, 2); return ['Hb ' + b + ' g/dL, RBC ' + r + ' ×10¹²/L. MCH?', 'MCH = Hb × 10 ÷ RBC = ' + b + ' × 10 ÷ ' + r, F(b * 10 / r) + ' pg (about 27 to 33 normal)']; }],
    ['INR', function () { var p = R(14, 40, 1), m = R(11, 13, 1), i = R(0.9, 1.3, 2); return ['Patient PT ' + p + ' s, mean normal PT ' + m + ' s, ISI ' + i + '. INR?', 'INR = (PT ÷ mean normal PT)^ISI = (' + p + ' ÷ ' + m + ')^' + i, F(Math.pow(p / m, i), 2) + ' (typical therapeutic target for warfarin about 2 to 3)']; }],
    ['Serial dilution titer', function () { var k = R(3, 9); return ['Two-fold serial dilution starting at 1:2. The last tube with a positive reaction is tube ' + k + '. What is the titer?', 'Titer = 1 over 2^tube = 2^' + k, '1:' + Math.pow(2, k)]; }],
    ['ESR upper limit by age', function () { var a = R(45, 90); return ['Age ' + a + '. Estimated upper ESR limit (Miller) for a man and for a woman?', 'Men = age ÷ 2; women = (age + 10) ÷ 2', F(a / 2) + ' mm/h (man) and ' + F((a + 10) / 2) + ' mm/h (woman)']; }],
    ['Glucose to mg/dL', function () { var g = R(3, 25, 1); return [g + ' mmol/L glucose in mg/dL?', 'mg/dL = mmol/L × 18', F(g * 18, 0) + ' mg/dL']; }],
    ['Cholesterol to mmol/L', function () { var c = R(120, 320); return ['Total cholesterol ' + c + ' mg/dL in mmol/L?', 'mmol/L = mg/dL ÷ 38.67', F(c / 38.67, 2) + ' mmol/L']; }],
    ['Triglyceride to mmol/L', function () { var t = R(80, 500); return ['Triglycerides ' + t + ' mg/dL in mmol/L?', 'mmol/L = mg/dL ÷ 88.57', F(t / 88.57, 2) + ' mmol/L']; }],
    ['Calcium to mmol/L', function () { var c = R(7, 12, 1); return ['Calcium ' + c + ' mg/dL in mmol/L?', 'mmol/L = mg/dL × 0.2495 (about ÷ 4)', F(c * 0.2495, 2) + ' mmol/L']; }],
    ['BUN to urea', function () { var b = R(8, 60); return ['BUN ' + b + ' mg/dL in urea mmol/L?', 'Urea mmol/L = BUN mg/dL × 0.357', F(b * 0.357) + ' mmol/L']; }],
    ['Hemoglobin to g/L', function () { var b = R(7, 17, 1); return ['Hb ' + b + ' g/dL in g/L?', 'g/L = g/dL × 10', F(b * 10, 0) + ' g/L']; }],
    ['Bilirubin to µmol/L', function () { var b = R(0.3, 12, 1); return ['Bilirubin ' + b + ' mg/dL in µmol/L?', 'µmol/L = mg/dL × 17.1', F(b * 17.1, 0) + ' µmol/L']; }],
    ['Creatinine to mg/dL', function () { var c = R(60, 600); return ['Creatinine ' + c + ' µmol/L in mg/dL?', 'mg/dL = µmol/L ÷ 88.4', F(c / 88.4, 2) + ' mg/dL']; }],
    ['Non-HDL cholesterol', function () { var c = R(150, 300), h = R(30, 80); return ['Total cholesterol ' + c + ', HDL ' + h + ' mg/dL. Non-HDL?', 'Non-HDL = total cholesterol − HDL', (c - h) + ' mg/dL (all atherogenic particles)']; }],
    ['Percent solution (w/v)', function () { var p = R(1, 10), v = R(100, 500, 0); return ['How many grams of solute make ' + v + ' mL of a ' + p + '% (w/v) solution?', 'Grams = % × volume ÷ 100 = ' + p + ' × ' + v + ' ÷ 100', F(p * v / 100) + ' g in ' + v + ' mL']; }],
    ['Osmolar gap', function () { var n = R(125, 148), g = R(80, 200), b = R(10, 40), m = R(285, 345), c = 2 * n + g / 18 + b / 2.8; return ['Na ' + n + ', glucose ' + g + ' mg/dL, BUN ' + b + ' mg/dL, measured osmolality ' + m + ' mOsm/kg. Osmolar gap?', 'Gap = measured − (2 × Na + glucose ÷ 18 + BUN ÷ 2.8) = ' + m + ' − ' + F(c, 0), F(m - c, 0) + ' mOsm/kg' + (m - c > 10 ? ': above about 10 suggests unmeasured osmoles such as toxic alcohols' : ': within about 10, so not clearly raised')]; }],
    ['Absolute lymphocytes', function () { var w = R(2, 20, 1), l = R(10, 80); return ['WBC ' + w + ' ×10⁹/L, lymphocytes ' + l + '%. Absolute lymphocyte count?', 'ALC = WBC × % ÷ 100 = ' + w + ' × ' + l + ' ÷ 100', F(w * l / 100, 2) + ' ×10⁹/L (typical about 1.0 to 4.8)']; }],
    ['Reticulocyte production index', function () { var t = R(1, 9, 1), h = R(15, 40), cr = t * h / 45, mf = h >= 36 ? 1 : h >= 26 ? 1.5 : h >= 16 ? 2 : 2.5; return ['Retic ' + t + '%, Hct ' + h + '%. Reticulocyte production index (normal Hct 45)?', 'Corrected retic = ' + t + ' × ' + h + ' ÷ 45 = ' + F(cr, 2) + '; maturation factor for Hct ' + h + '% is ' + mf + '; RPI = corrected ÷ factor', F(cr / mf, 2) + (cr / mf >= 3 ? ': marrow responding well (hemolysis or blood loss likely)' : cr / mf < 2 ? ': inadequate response (marrow failure or deficiency likely)' : ': borderline')]; }],
    ['Sodium corrected for glucose', function () { var n = R(120, 140), g = R(250, 900); return ['Na ' + n + ' mmol/L, glucose ' + g + ' mg/dL. Sodium corrected for glucose?', 'Corrected Na = Na + 1.6 × (glucose − 100) ÷ 100 = ' + n + ' + 1.6 × (' + g + ' − 100) ÷ 100', F(n + 1.6 * (g - 100) / 100, 0) + ' mmol/L (some use 2.4 as the factor)']; }],
    ['Albumin-corrected anion gap', function () { var na = R(132, 146), cl = R(92, 108), h = R(10, 26), a = R(1.5, 3.5, 1), ag = na - cl - h; return ['Na ' + na + ', Cl ' + cl + ', HCO3 ' + h + ' mmol/L, albumin ' + a + ' g/dL. Albumin-corrected anion gap?', 'AG = ' + na + ' − (' + cl + ' + ' + h + ') = ' + ag + '; corrected AG = AG + 2.5 × (4.0 − albumin) = ' + ag + ' + 2.5 × (4.0 − ' + a + ')', F(ag + 2.5 * (4 - a), 0) + ' mmol/L (low albumin hides a raised gap)']; }],
    ['HbA1c in mmol/mol (IFCC)', function () { var a = R(5, 11, 1); return ['HbA1c ' + a + '% (NGSP). In IFCC units (mmol/mol)?', 'IFCC = (NGSP % − 2.15) × 10.929 = (' + a + ' − 2.15) × 10.929', F((a - 2.15) * 10.929, 0) + ' mmol/mol']; }],
    ['Fractional excretion of sodium', function () { var un = R(10, 80), pn = R(130, 145), uc = R(40, 150), pc = R(1, 4, 1); return ['Urine Na ' + un + ', plasma Na ' + pn + ' mmol/L, urine creatinine ' + uc + ', plasma creatinine ' + pc + ' mg/dL. FENa?', 'FENa = (urine Na × plasma creatinine) ÷ (plasma Na × urine creatinine) × 100', F(un * pc / (pn * uc) * 100, 2) + '%' + (un * pc / (pn * uc) * 100 < 1 ? ' (below 1% suggests pre-renal)' : un * pc / (pn * uc) * 100 > 2 ? ' (above 2% suggests tubular injury such as ATN)' : ' (1 to 2%: indeterminate, interpret with the clinical picture)')]; }],
    ['Result × dilution factor', function () { var r = R(20, 200), d = R(2, 20); return ['A sample diluted 1:' + d + ' reads ' + r + ' (units). What is the original result?', 'Result = reading × dilution factor = ' + r + ' × ' + d, (r * d) + ' (same units)']; }],
    ['Westgard 2-2s', function () { var a = R(1.5, 3.5, 1), b = R(1.5, 3.5, 1); var rej = a > 2 && b > 2; return ['Two consecutive control results are +' + a + ' SD and +' + b + ' SD. Which Westgard rule applies?', 'Check each value against 2 SD, and whether both exceed 2 SD on the same side', rej ? 'Both exceed +2 SD: 2-2s violation, reject the run (systematic error)' : 'At least one is within 2 SD: no 2-2s violation; check 1-3s and other rules']; }],
    ['Percent bias', function () { var t = R(80, 200), m = R(78, 205); return ['Target value ' + t + ', measured control ' + m + '. Percent bias?', 'Bias % = (measured − target) ÷ target × 100', F((m - t) / t * 100, 1) + '%']; }],
    ['Hb from RBC and MCH', function () { var r = R(3, 7, 1), c = R(18, 32); return ['RBC ' + r + ' ×10¹²/L, MCH ' + c + ' pg. Estimated Hb?', 'Hb = RBC × MCH ÷ 10 = ' + r + ' × ' + c + ' ÷ 10', F(r * c / 10) + ' g/dL (normal about 12 to 17; many small cells can keep Hb near normal, as in thalassemia trait)']; }]
  ];
  function calc(i) { i = (i === undefined || i === '' || isNaN(+i) || +i < 0 || +i >= CALC.length) ? Math.floor(Math.random() * CALC.length) : +i; var p = CALC[i][1]();
    app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Calculations</div><h1>Calculation drills (' + CALC.length + ' types, new numbers each time)</h1><div class="q"><div class="lvl">' + CALC[i][0] + '</div><div class="qt">' + p[0] + '</div><div class="ans"><p>' + p[1] + '</p><p><b>' + p[2] + '</b></p></div><div class="row"><button id="cs">Show steps</button><button id="cn">Another one</button></div></div><p>' + CALC.map(function (c, k) { return '<a class="btn" href="#/calc/' + k + '">' + c[0] + '</a>'; }).join(' ') + '</p><p>Formulas and units are typical; use your lab\'s method and range.</p>';
    app.querySelector('#cs').onclick = function () { app.querySelector('.q').classList.toggle('open'); }; app.querySelector('#cn').onclick = function () { calc(i); }; }
  function plot(ser, o) { var W = 440, H = 240, L = 46, B = 196, T = 12, E = 428, sx = function (x) { return (L + (x - o.x0) / (o.x1 - o.x0) * (E - L)).toFixed(1); }, sy = function (y) { return (B - (y - o.y0) / (o.y1 - o.y0) * (B - T)).toFixed(1); }, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" style="max-width:660px;width:100%"><path d="M' + L + ' ' + T + 'V' + B + 'H' + E + '" fill="none" stroke="currentColor" opacity=".5"/>';
    (o.h || []).forEach(function (h) { s += '<path d="M' + L + ' ' + sy(h[0]) + 'H' + E + '" stroke="' + (h[2] || '#888') + '" stroke-dasharray="4 3" fill="none"/><text x="' + (E - 2) + '" y="' + (sy(h[0]) - 3) + '" font-size="9" text-anchor="end" fill="currentColor">' + h[1] + '</text>'; });
    ser.forEach(function (e, k) { s += '<polyline fill="none" stroke="' + e.c + '" stroke-width="2" points="' + e.p.map(function (q) { return sx(q[0]) + ',' + sy(q[1]); }).join(' ') + '"/>' + (e.m ? e.p.map(function (q) { return '<circle cx="' + sx(q[0]) + '" cy="' + sy(q[1]) + '" r="3" fill="' + e.c + '"/>'; }).join('') : '') + '<text x="' + (L + 8) + '" y="' + (T + 12 + k * 12) + '" font-size="10" fill="' + e.c + '">' + e.n + '</text>'; });
    return s + '<g font-size="9" fill="currentColor"><text x="' + L + '" y="' + (B + 12) + '">' + o.x0 + '</text><text x="' + E + '" y="' + (B + 12) + '" text-anchor="end">' + o.x1 + '</text><text x="' + (L - 4) + '" y="' + (T + 6) + '" text-anchor="end">' + o.y1 + '</text><text x="' + (L - 4) + '" y="' + B + '" text-anchor="end">' + o.y0 + '</text><text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10">' + o.xl + '</text></g></svg>'; }
  function rng(a, b, n, f) { var o = []; for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; o.push([x, f(x)]); } return o; }
  function charts() { var gs = function (x, c, w, a) { return a * Math.exp(-Math.pow((x - c) / w, 2)); }, hill = function (p50) { return function (p) { return 100 * Math.pow(p, 2.7) / (Math.pow(p, 2.7) + Math.pow(p50, 2.7)); }; }, tp = function (t, k, m) { return Math.pow(t / m, k) * Math.exp(k * (1 - t / m)); };
    var lj = [100, 102, 98, 101, 99, 103, 100, 97, 104, 106, 105, 107, 106, 108, 107, 109, 105, 103, 111, 100].map(function (v, i) { return [i + 1, v]; });
    var C = [
      ['Levey-Jennings chart (mean 100, SD 4)', plot([{ n: 'control results', c: '#2b7fff', p: lj, m: 1 }], { x0: 1, x1: 20, y0: 84, y1: 116, xl: 'run number', h: [[100, 'mean', '#30a46c'], [108, '+2SD', '#e5a000'], [92, '-2SD', '#e5a000'], [112, '+3SD', '#e5484d'], [88, '-3SD', '#e5484d']] }), 'Points 9 to 18 all sit above the mean: the 10x rule (systematic shift). Point 19 is beyond +2SD: a 1-2s warning. Check calibration or reagent before reporting patient results.'],
      ['Oxygen dissociation curve', plot([{ n: 'normal (P50 27)', c: '#2b7fff', p: rng(1, 100, 60, hill(26.8)) }, { n: 'right shift (P50 33)', c: '#e5484d', p: rng(1, 100, 60, hill(33)) }, { n: 'left shift (P50 20)', c: '#30a46c', p: rng(1, 100, 60, hill(20)) }], { x0: 0, x1: 100, y0: 0, y1: 100, xl: 'PO2 (mmHg); y = % saturation' }), 'Right shift (acidosis, fever, high CO2, high 2,3-DPG) releases O2 more easily. Left shift (alkalosis, HbF, carbon monoxide) holds O2 tighter. Illustrative Hill curve.'],
      ['Cardiac marker timelines (illustrative)', plot([{ n: 'myoglobin', c: '#e5a000', p: rng(0, 120, 120, function (t) { return tp(t, 2, 4); }) }, { n: 'CK-MB', c: '#e5484d', p: rng(0, 120, 120, function (t) { return tp(t, 2, 18); }) }, { n: 'troponin', c: '#2b7fff', p: rng(0, 120, 120, function (t) { return tp(t, 1.2, 30); }) }], { x0: 0, x1: 120, y0: 0, y1: 1, xl: 'hours after onset; y = relative level' }), 'Myoglobin rises first and falls fast. CK-MB is back to normal in 2 to 3 days, so a new rise suggests re-infarction. Troponin stays up for 7 to 14 days.'],
      ['hCG in early pregnancy', plot([{ n: 'normal (doubles about every 2 days)', c: '#2b7fff', p: rng(0, 14, 28, function (d) { return 50 * Math.pow(2, d / 2); }) }, { n: 'slow rise (suspect ectopic or miscarriage)', c: '#e5484d', p: rng(0, 14, 28, function (d) { return 50 * Math.pow(1.3, d / 2); }) }], { x0: 0, x1: 14, y0: 0, y1: 6400, xl: 'days; y = mIU/mL (illustrative)' }), 'Serial serum hCG: normal early pregnancy roughly doubles in 48 to 72 hours. A slow rise needs ultrasound and clinical review.'],
      ['OGTT curves (illustrative)', plot([{ n: 'normal', c: '#30a46c', m: 1, p: [[0, 90], [30, 140], [60, 150], [90, 130], [120, 110]] }, { n: 'diabetes', c: '#e5484d', m: 1, p: [[0, 140], [30, 220], [60, 270], [90, 270], [120, 240]] }], { x0: 0, x1: 120, y0: 60, y1: 300, xl: 'minutes after 75 g glucose; y = mg/dL', h: [[200, '2 h diabetes cut-off 200', '#e5484d'], [140, '2 h normal below 140', '#e5a000']] }), 'Diabetes: 2 hour value 200 or more. Prediabetes (impaired glucose tolerance) is 140 to 199.'],
      ['Serum protein electrophoresis (illustrative)', plot([{ n: 'normal', c: '#2b7fff', p: rng(0, 100, 150, function (x) { return gs(x, 15, 4.5, 9) + gs(x, 28, 2.5, 0.8) + gs(x, 38, 4, 1.8) + gs(x, 55, 5, 2.4) + gs(x, 78, 8, 2.2); }) }, { n: 'myeloma (monoclonal spike)', c: '#e5484d', p: rng(0, 100, 150, function (x) { return gs(x, 15, 4.5, 7) + gs(x, 28, 2.5, 0.6) + gs(x, 38, 4, 1.2) + gs(x, 55, 5, 1.8) + gs(x, 80, 2, 8); }) }], { x0: 0, x1: 100, y0: 0, y1: 10, xl: 'migration (anode to cathode): albumin, alpha-1, alpha-2, beta, gamma' }), 'A narrow tall gamma spike with low background gamma suggests a monoclonal protein (confirm with immunofixation). A broad gamma rise is polyclonal.']
    ];
    app.innerHTML = '<div class="crumbs"><a href="#/">Home</a> / Charts</div><h1>Charts</h1>' + C.map(function (c) { return '<div class="block"><h3>' + c[0] + '</h3>' + c[1] + '<p>' + c[2] + '</p></div>'; }).join(''); }

  /* ---------- export / import / reset ---------- */
  document.getElementById('btn-export').onclick = function () {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ version: 2, progress: progress, mode: mode, theme: theme, srs: srs, pat: (function () { try { return JSON.parse(localStorage.getItem('labprep.pat') || '{}'); } catch (e) { return {}; } })(), read: (function () { try { return JSON.parse(localStorage.getItem('labprep.read') || '{}'); } catch (e) { return {}; } })() })], { type: 'application/json' })); a.download = 'labprep-progress.json'; a.click();
  };
  document.getElementById('file-import').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () { try {
      var raw = JSON.parse(r.result); if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw 0;
      var p = (raw.version === 2 && raw.progress && typeof raw.progress === 'object' && !Array.isArray(raw.progress)) ? raw.progress : raw, clean = {}, n = 0;
      Object.keys(p).forEach(function (k) { if (p[k] === 'got' || p[k] === 'missed') { clean[k] = p[k]; n++; } });
      if (!n) { alert('That file has no valid progress entries. Nothing was changed.'); return; }
      var have = Object.keys(progress).length, merge = have && confirm('Import ' + n + ' marks. You already have ' + have + '.\nOK = merge (imported marks win)\nCancel = replace your progress with the file');
      if (have && !merge && !confirm('Replace all ' + have + ' existing marks with the ' + n + ' in the file?')) return;
      progress = merge ? Object.assign({}, progress, clean) : clean; migrate();
      if (raw.version === 2) { if (raw.read && typeof raw.read === 'object') try { localStorage.setItem('labprep.read', JSON.stringify(raw.read)); } catch (e) { } if (raw.pat && typeof raw.pat === 'object') try { localStorage.setItem('labprep.pat', JSON.stringify(raw.pat)); } catch (e) { } if (['questions-first', 'theory-first', 'questions-only'].indexOf(raw.mode) >= 0) { mode = raw.mode; save('labprep.mode', mode); } if (raw.theme === 'dark' || raw.theme === 'light') { theme = raw.theme; save('labprep.theme', theme); applyTheme(); } }
      save('labprep.progress', progress); route();
    } catch (x) { alert('That file is not a valid progress file. Nothing was changed.'); } }; r.readAsText(f);
  };
  document.getElementById('btn-reset').onclick = function () { if (confirm('Clear all progress on this device?')) { progress = {}; save('labprep.progress', progress); route(); } };
})();
