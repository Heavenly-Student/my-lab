/* tools/check-ranges.js: range-consistency check (segment V1 of tools/guide-plan.js).
   Looks in guide text for "<test name> ... low-high unit" and compares it with data/ranges.js.
   A mismatch is reported as a WARNING (guide text may legitimately quote another lab, a child range or a pathological band);
   it is skipped when the sentence says other labs / some labs / older / child / pregnan / critical / diagnostic, or when the pair is the
   `other` note of that range. Use: node tools/check-ranges.js   or   require('./check-ranges.js')(Lab) from validate.js. */
var R = require('../data/ranges.js');
var ALIASES = { alt: ['ALT'], ast: ['AST'], alp: ['ALP', 'alkaline phosphatase'], ggt: ['GGT'], bili: ['total bilirubin', 'bilirubin, total'], alb: ['albumin'], tp: ['total protein'],
  bun: ['BUN'], creat: ['creatinine'], urate: ['uric acid', 'urate'], na: ['sodium'], k: ['potassium'], cl: ['chloride'], hco3: ['bicarbonate'], ca: ['total calcium', 'calcium'],
  phos: ['phosphate'], mg: ['magnesium'], tsh: ['TSH'], ft4: ['free T4'], plt: ['platelet count', 'platelets'], pt: ['prothrombin time'], inr: ['INR'], ldh: ['LDH'], lip: ['lipase'], amy: ['amylase'],
  a1c: ['HbA1c', 'A1c'], pth: ['PTH'], cort: ['cortisol'], usg: ['specific gravity'], uph: ['urine pH'] };
var SKIP = /other labs|some labs|many labs|older|child|infant|pregnan|critical|panic|diagnos|stage|grade|severe|mild|moderate|toxic|treat|target|goal|cut-?off|threshold|rises? to|falls? to|raised|elevated|above|below|ULN|example|e\.g\.|for instance|patient|result of|reagent|hemoly|arterial|blood gas|\bABG\b|per 1\b|each /i;
/* reviewed false positives: [section id, text start]; each one is not a reference range */
var ALLOW = [['g2-16', 'albumin around 6'], ['g3-8-2', 'potassium reads about 0.3'], ['g3-16', 'bicarbonate 23']];  /* calibrator concentration; serum-plasma difference; arterial bicarbonate (ranges.js abgh 23-26) */
function num(x) { return parseFloat(x); }
module.exports = function check(L) {
  var warns = [], seen = {};
  var ids = Object.keys(ALIASES).filter(function (id) { return R.items[id] && !R.items[id].sex && typeof R.items[id].low === 'number' && typeof R.items[id].high === 'number'; });
  Object.keys(L.tests).forEach(function (k) {
    var t = L.tests[k]; if (!/^(gpart|gendo)/.test(t.section)) return;
    var text = (t.theory || []).map(function (b) { return b.html; }).join(' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
    var sentences = text.split(/(?<=[.;:!?])\s+(?=[A-Z(])/);
    sentences.forEach(function (s) {
      if (SKIP.test(s)) return;
      ids.forEach(function (id) {
        var r = R.items[id], u = r.unit.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
        ALIASES[id].forEach(function (al) {
          var re = new RegExp('\\b' + al.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b[^.\\d]{0,30}?(\\d+(?:\\.\\d+)?)\\s*(?:-|–|to)\\s*(\\d+(?:\\.\\d+)?)\\s*' + u, 'i');
          var m = re.exec(s); if (!m) return;
          var lo = num(m[1]), hi = num(m[2]);
          if (Math.abs(lo - r.low) < 1e-9 && Math.abs(hi - r.high) < 1e-9) return;
          if (r.other && r.other.indexOf(m[1]) >= 0 && r.other.indexOf(m[2]) >= 0) return;
          if (ALLOW.some(function (a) { return a[0] === k && m[0].toLowerCase().indexOf(a[1].toLowerCase()) === 0; })) return;
          var key = k + id + m[0]; if (seen[key]) return; seen[key] = 1;
          warns.push(k + ': "' + m[0].trim() + '" but ranges.js ' + id + ' = ' + r.low + '-' + r.high + ' ' + r.unit);
        });
      });
    });
  });
  return { warnings: warns, errors: [] };
};
if (require.main === module) {
  var path = require('path'), fs = require('fs'), vm = require('vm');
  console.log('Run through validate.js (it loads the app data). Standalone: node tools/validate.js');
}
