/* Key-numbers box (segment Z2 of tools/guide-plan.js).
   Guide sections whose title matches a rule get a box of reference ranges read from data/ranges.js (RANGES.text),
   so the numbers can never drift from the canonical file. Rules are tested against the section title; first match only.
   Add a rule here to give another section a box. Load after data/ranges.js and the guide files. */
(function (root) {
  var RULES = [
    [/^UA ch\. (?!4\.[12] )/, []],   /* urine chapter sections other than SG and pH: serum ranges do not apply */
    [/AST:ALT ratio|AST and ALT|AST\/ALT|hepatocellular/i, ['alt', 'ast']],
    [/cholesta|alkaline|\bALP\b|\bGGT\b|5.nucleotidase/i, ['alp', 'ggt', 'nt5']],
    [/bilirubin|jaundice|hyperbilirubin/i, ['bili', 'dbili']],
    [/albumin:creatinine|\bACR\b|albuminuria/i, ['acr']],
    [/ammonia/i, ['nh3']],
    [/Albumin in depth|Total protein.*(reference range|interpreting)|ch\. 7\.1|True synthetic/i, ['alb', 'tp', 'pt', 'inr']],
    [/PT\/INR.*(what the test|abnormal)|reference range and INR|Prothrombin time and INR/i, ['pt', 'inr']],
    [/platelet/i, ['plt']],
    [/\bBUN\b|\burea\b(?! cycle)|\beGFR\b|GFR|Creatinine$|\d Creatinine/i, ['creat', 'bun', 'egfr']],
    [/uric acid|urate/i, ['urate']],
    [/sodium/i, ['na', 'sosm']],
    [/potassium/i, ['k']],
    [/chloride|bicarbonate|anion gap/i, ['cl', 'hco3', 'ag']],
    [/calcium/i, ['ca', 'ica']],
    [/phosphate/i, ['phos']],
    [/magnesium/i, ['mg']],
    [/osmolality/i, ['sosm', 'uosm']],
    [/blood gas|acid.base|metabolic acidosis|respiratory disorders/i, ['ph', 'pco2', 'abgh', 'po2']],
    [/specific gravity|physical exam/i, ['usg', 'uph']],
    [/UA ch\. 4\.2/, ['uph']],
    [/glucose|diabetes|insulin|C-peptide/i, ['glu', 'a1c', 'ins', 'cpep']],
    [/parathyroid|\bPTH\b/i, ['pth', 'ca', 'phos']],
    [/25-hydroxy/i, ['vitd', 'pth', 'ca']],
    [/thyroid|\bTSH\b|\bT[34]\b/i, ['tsh', 'ft4', 'ft3', 'tpo', 'tg']],
    [/cortisol|ACTH|cushing|addison|adrenal/i, ['cort', 'acth', 'aldo', 'pra']],
    [/aldosterone|renin/i, ['aldo', 'pra']],
    [/pheochromocytoma|metanephrine|catecholamine/i, ['pmet', 'pnmet']],
    [/prolactin|growth hormone|\bIGF\b/i, ['prl', 'gh', 'igf1']],
    [/\bFSH\b|\bLH\b|gonad|testosterone|sex hormone/i, ['lh', 'fsh', 'testo']],
    [/amylase|lipase/i, ['amy', 'lip']],
    [/\bLDH\b|lactate dehydrogenase/i, ['ldh']]
  ];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ids(title) { for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(title)) return RULES[i][1]; return []; }
  /* returns the box html for a guide section title, or '' */
  function box(title) {
    var R = root.RANGES; if (!R) return '';
    var rows = ids(title).filter(function (id) { return R.items[id]; }).map(function (id) {
      var r = R.items[id];
      return '<tr><th scope="row">' + esc(r.name) + '</th><td>' + esc(R.text(id)) + '</td></tr>';
    });
    if (!rows.length) return '';
    return '<aside class="keynums"><p class="keynums-t"><strong>Key numbers</strong> <span>adult reference ranges, ABIM 2026; use your own lab’s printed range</span></p><table><tbody>' + rows.join('') + '</tbody></table></aside>';
  }
  var API = { rules: RULES, ids: ids, box: box };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.GUIDE_KEYNUMS = API;
})(typeof self !== 'undefined' ? self : this);
