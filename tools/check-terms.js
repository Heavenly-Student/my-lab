/* node tools/check-terms.js [test-id]  Flags abbreviations used in a full story before they are defined (rule R2).
   A first use counts as defined when it is inside brackets "(TBG)", or followed by " (" or " =". Add harmless ones to ALLOW. */
var fs = require('fs');
var ALLOW = { JAK2: 1, CALR: 1, III: 1, VI: 1, G20210A: 1, DNA: 1, RNA: 1, ATP: 1, IV: 1, OK: 1, ER: 1, ID: 1, ECG: 0, CO2: 1, HCO3: 1, K: 1, NA: 1, B12: 1, IA: 1, GAD65: 1, NOT: 1, HIGH: 1, LOW: 1, BEFORE: 1, SAME: 1, ONLY: 1, ALL: 1, OPPOSITE: 1, NO: 1, II: 1, ON: 1, OFF: 1, VII: 1, VIII: 1, IX: 1, XI: 1, XII: 1, XIII: 1, K1: 1, K2: 1, B6: 1, C3: 1, C4: 1, EPI: 1, QT: 1, OH: 1, MS: 1, B9: 1, DPG: 1, NAD: 1, NADH: 1, C1: 1, C2: 1, C5: 1, C9: 1 };
var stories = {}, Lab = { story: function (id, blocks) { stories[id] = blocks; }, sp: function (l, t) { return l + ' ' + t; }, rel: function (a, b, l) { return l; },
  flow: function (s) { return s.map(function (x) { return x.t + ' ' + (x.s || ''); }).join(' | '); }, table: function (h, r) { return h.join(' ') + ' ' + r.map(function (x) { return x.join(' | '); }).join(' | '); } };
fs.readdirSync('data').filter(function (f) { return /^story-\d.*\.js$/.test(f); }).forEach(function (f) { new Function('Lab', fs.readFileSync('data/' + f, 'utf8'))(Lab); });
var only = process.argv[2], bad = 0;
Object.keys(stories).filter(function (id) { return !only || id === only; }).forEach(function (id) {
  var text = stories[id].map(function (b) { return b[1]; }).join(' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
  var seen = {}, re = /\b[A-Z][A-Z0-9]{1,6}\b|\b[A-Z]\d\b/g, m, out = [];
  while ((m = re.exec(text))) { var w = m[0]; if (seen[w] || ALLOW[w]) continue; seen[w] = 1;
    var before = text.charAt(m.index - 1), after = text.substr(m.index + w.length, 2);
    if (before !== '(' && after !== ' (' && after !== ' =') out.push(w + '  …' + text.slice(Math.max(0, m.index - 30), m.index + 25).replace(/\s+/g, ' ') + '…'); }
  console.log(id + ': ' + (out.length ? out.length + ' undefined' : 'ok')); out.forEach(function (x) { console.log('   ' + x); }); bad += out.length;
});
if (bad) process.exitCode = 1;
