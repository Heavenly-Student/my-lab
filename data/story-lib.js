/* Helper for the full five-block stories (see tools/background-plan.js). Lab.story(id, [[heading, html], x5], [[level, q, a, optional explicit id], x3]) */
(function () {
  var BASIC = 'The story first: where it starts and what it does';
  Lab.story = function (id, blocks, qs) {
    var t = Lab.tests[id]; if (!t || !t.theory) return;
    t.theory = t.theory.filter(function (b) { return b.h !== BASIC; });
    if (t.theory.length && /^Story 1 of 5/.test(t.theory[0].h)) return;
    t.theory.unshift.apply(t.theory, blocks.map(function (b) { return { h: b[0], html: b[1] }; }));
    (qs || []).forEach(function (x, i) {
      var qid = x[3] || (id + '-s' + (i + 1)); if ((t.questions || []).some(function (q) { return q.id === qid; })) return;
      t.questions.push({ id: qid, level: ({ s: 'scenario', t: 'tricky', c: 'calculation' })[x[0]] || 'recall', q: x[1], a: x[2] });
    });
  };
  Lab.sp = function (l, t) { return '<p><b>' + l + '</b> ' + t + '</p>'; };
  Lab.rel = function (id, from, label) { return '<a href="#/relation/' + id + '/' + from + '">' + label + '</a>'; };
})();
