/* Guide merge (segments E7 and C1-C9 of tools/guide-plan.js).
   Turns the chapter data files (GUIDE_ENDOCRINE, GUIDE_LFT, GUIDE_RFT, GUIDE_URINALYSIS and the two question files)
   into ordinary guide sections (Lab.tests entries) so the guide reader, pager, progress tracking and quizzes work on them.
   Endocrine -> gendo; LFT -> gpart2; RFT -> gpart3; Urinalysis -> gpart4. Chapter sections go after the existing text of each part.
   Load order: after data/guide-lab.js and data/guide-endo-companion.js, before data/guidemap.js. */
(function () {
  var L = window.Lab;
  var MOVED = {"endo-6-1":[{"level":"tricky","q":"Why measure TSH instead of T4?","a":"Because TSH is the most sensitive signal: a small fall in T4 causes a big rise in TSH, so TSH catches disease early.","id":"e1-q1"}],"endo-5-2":[{"level":"tricky","q":"Why free T4 and not total T4?","a":"Pregnancy and estrogen raise TBG, so total T4 rises while free T4 stays normal. Nephrotic syndrome, androgens and severe liver disease lower TBG. Free T4 avoids the trap (link: liver-made proteins, Part 2).","id":"e2-q1"}],"endo-5-4":[{"level":"tricky","q":"Why dexamethasone?","a":"It is a strong synthetic steroid that switches off ACTH in a healthy person through feedback and barely shows up in the cortisol assay. A tumor ignores feedback, so cortisol stays high.","id":"e4-q1"},{"level":"tricky","q":"Why metanephrines and not adrenaline?","a":"Catecholamines are released in short bursts with a half-life of minutes, so they are easily missed. Metanephrines are made continuously inside the tumor cells.","id":"e4-q2"}],"endo-5-6":[{"level":"tricky","q":"Why the beta subunit?","a":"The alpha subunit is shared with LH, FSH and TSH. Only beta is unique to hCG.","id":"e7-q1"}]};   /* old companion questions, ids kept so saved progress still matches */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function plain(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); }
  function summ(h) { var t = plain(h); return t.length > 170 ? t.slice(0, 170).replace(/\s+\S*$/, '') + '...' : t; }
  function fig(f) { return '<figure class="guide-fig"><img src="' + esc(f.file) + '" alt="' + esc(f.caption) + '" loading="lazy"><figcaption>' + esc(f.caption) + '</figcaption></figure>'; }
  function convQ(q) {
    var t = q.type || 'short', stem = q.stem || '', a = '';
    if (t === 'mcq' && q.options) {
      stem += '<ol type="A" class="gopts">' + q.options.map(function (o) { return '<li>' + esc(o.text) + '</li>'; }).join('') + '</ol>';
      var hit = q.options.filter(function (o) { return o.key === q.answer; })[0];
      a = '<p><strong>Answer: ' + esc(q.answer) + (hit ? '. ' + esc(hit.text) : '') + '</strong></p>';
    }
    a += q.explain || '';
    return { id: q.id, level: t === 'case' ? 'scenario' : 'recall', q: stem, a: a };
  }
  function build(g, o) {
    var figs = {}; (g.figures || []).forEach(function (f) { (figs[f.section] = figs[f.section] || []).push(f); });
    return g.sections.map(function (s) {
      var html = s.html + (figs[s.id] || []).map(fig).join('') + (s.figures || []).map(function (f) { return f && f.file ? fig(f) : ''; }).join('');
      return { id: s.id, section: o.section, title: o.prefix + s.num + (o.dot ? '. ' : ' \u00b7 ') + s.title, summary: summ(s.html),
        theory: [{ h: 'Guide text', html: html }], collection: [], questions: [], resources: [], same: true };
    });
  }
  var added = [];
  function put(list) { L.addTests(list); list.forEach(function (t) { added.push(t.id); }); }
  if (window.GUIDE_ENDOCRINE) put(build(window.GUIDE_ENDOCRINE, { section: 'gendo', prefix: '', dot: true }));
  if (window.GUIDE_LFT) put(build(window.GUIDE_LFT, { section: 'gpart2', prefix: 'LFT ch. ' }));
  if (window.GUIDE_RFT) put(build(window.GUIDE_RFT, { section: 'gpart3', prefix: 'RFT ch. ' }));
  if (window.GUIDE_URINALYSIS) put(build(window.GUIDE_URINALYSIS, { section: 'gpart4', prefix: 'UA ch. ' }));
  /* extra chapter packages (segments X1 to X6): sections that share an id with an existing guide section replace its text;
     new sections go straight after the section named in placeAfter (or the previous section of the package) */
  var movedAfter = [];
  ['GUIDE_X1', 'GUIDE_X2', 'GUIDE_X3', 'GUIDE_X4', 'GUIDE_X5', 'GUIDE_X6'].forEach(function (nm) {
    var g = window[nm]; if (!g) return;
    var part = 'gpart' + g.part, prev = null;
    g.sections.forEach(function (s) {
      var title = s.num + ' ' + s.title, ex = L.tests[s.id];
      if (ex) { ex.title = title; ex.summary = summ(s.html); ex.theory = [{ h: 'Guide text', html: s.html }]; ex.same = true; }
      else { L.addTests([{ id: s.id, section: part, title: title, summary: summ(s.html), theory: [{ h: 'Guide text', html: s.html }], collection: [], questions: [], resources: [], same: true }]); movedAfter.push([s.id, s.placeAfter || prev]); }
      prev = s.id;
    });
    (g.questions || []).forEach(function (q) { var t = L.tests[q.section]; if (!t) { (L.guideMergeMissing = L.guideMergeMissing || []).push(q.id + ' -> ' + q.section); return; } t.questions.push({ id: q.id, level: q.level || 'recall', q: q.q, a: q.a }); });
  });
  function attach(qs) {
    (qs || []).forEach(function (q) {
      var t = L.tests[q.section];
      if (!t) { (L.guideMergeMissing = L.guideMergeMissing || []).push(q.id + ' -> ' + q.section); return; }
      t.questions.push(convQ(q));
    });
  }
  attach(window.GUIDE_ENDOCRINE_QUESTIONS);
  attach(window.GUIDE_CHAPTER_QUESTIONS);
  Object.keys(MOVED).forEach(function (sec) { if (L.tests[sec]) MOVED[sec].forEach(function (q) { L.tests[sec].questions.push(q); }); });
  /* reading order: parts 1-7 (old text, then chapter text), then the endocrine part (chapter, then companion) */
  var order = ['gpart1', 'gpart2', 'gpart3', 'gpart4', 'gpart5', 'gpart6', 'gpart7', 'gendo'];
  var keys = Object.keys(L.tests).filter(function (k) { return /^(gpart|gendo)/.test(L.tests[k].section); });
  var rank = function (k) { var t = L.tests[k], r = order.indexOf(t.section) * 10; if (added.indexOf(k) >= 0) r += 1; if (t.section === 'gendo' && !(added.indexOf(k) >= 0)) r += 2; return r; };
  var sorted = keys.map(function (k, i) { return [k, i]; }).sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
  movedAfter.forEach(function (m) { var i = sorted.indexOf(m[0]); if (i >= 0) sorted.splice(i, 1); var j = sorted.indexOf(m[1]); if (j >= 0) sorted.splice(j + 1, 0, m[0]); else sorted.push(m[0]); });
  var held = {}; sorted.forEach(function (k) { held[k] = L.tests[k]; delete L.tests[k]; });
  sorted.forEach(function (k) { L.tests[k] = held[k]; });
})();
