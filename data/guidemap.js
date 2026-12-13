/* Links each curated test to the full-guide sections that cover it (ids from guide-lab.js, guide-endocrine.js and guide-merge.js). */
(function () {
  function r(p, a, b) { var o = []; for (var i = a; i <= b; i++) o.push(p + i); return o; }
  var M = {
    'liver-overview': ['g2-1'], 'bile-fat': ['g2-2', 'g2-23'], bilirubin: ['g2-3'], 'ast-alt': ['g2-4'], alp: ['g2-5'], ggt: ['g2-6'], 'amino-ammonia': ['g2-7'],
    'plasma-proteins': ['g2-8', 'g2-9', 'g2-11', 'g2-12', 'g2-13'], albumin: ['g2-10'], 'total-protein': r('g2-', 14, 22), 'vitamin-k': r('g2-', 24, 33), 'pt-inr': r('g2-', 34, 41), 'lft-patterns': ['g2-42'],
    creatinine: ['g3-2'], urea: ['g3-3', 'g3-4'], 'uric-acid': ['g3-5'], 'cystatin-egfr': ['g3-6', 'g3-7'],
    sodium: ['g3-8-1', 'g3-8-7', 'g3-8'], potassium: ['g3-8-2', 'g3-8'], 'chloride-bicarb': ['g3-8-3', 'g3-16', 'g3-16-2', 'g3-16-3'], calcium: ['g3-8-4', 'endo-5-3', 'g3-8'], 'phosphate-magnesium': ['g3-8-5', 'g3-8-6', 'g3-8'], pth: ['endo-5-3', 'g3-8-4'], 'blood-gas': ['g3-16', 'g3-16-1', 'g3-16-2', 'g3-16-3', 'g3-16-4'], 'vitamin-d': r('g3-', 9, 15),
    b12: ['g1-11'], folate: ['g1-11'], 'iron-studies': ['g1-11'], 'cholesterol-ldl-hdl': ['g5-1', 'g5-2', 'g5-3', 'g5-5', 'g5-6', 'g5-7', 'g5-8'], triglycerides: ['g5-3', 'g5-4', 'g5-5', 'g5-7', 'g5-8'],
    'tsh-ft4': ['endo-5-2', 'endo-7-5'], 'cortisol-cushing-addison': ['endo-5-4', 'endo-7-5'], 'aldosterone-pheo': ['endo-5-4', 'endo-7-5'], 'prolactin-gh-adh': ['endo-5-1', 'endo-7-5'], 'fsh-lh-sex': ['endo-5-6', 'endo-7-5'], hcg: ['endo-5-6', 'endo-7-5'], 'immunoassay-principles': ['endo-7-2'],
    'urine-collection': ['g4-2'], 'urine-physical': ['g4-2'], 'urine-dipstick-chem': ['g4-1', 'g4-3', 'g4-8'], 'urine-cells': ['g4-4'], 'urine-casts': ['g4-5', 'g4-8'], 'urine-crystals': ['g4-6'], 'urine-organisms': ['g4-7'],
    'cbc-indices': ['g1-11'], 'wbc-differential': ['g1-14', 'g1-19', 'g1-20'], 'esr-retic': ['g1-20'], 'aptt-pt': ['g2-40'], 'd-dimer-platelets': ['g1-21'], 'platelets-primary': ['g1-21'], 'clotting-factors': ['g1-22'], 'clotting-brakes': ['g1-22'],
    'order-of-draw': ['g1-23'], venipuncture: ['g1-23'], 'rejection-criteria': ['g1-23'], 'ent-specimens': ['g6-2'], 'gram-stain': ['g6-4'], susceptibility: ['g6-7'],
    /* batch 11 relations: tests that gained a matching guide section */
    'hemoglobin-structure': ['g1-6'], 'hemolysis-types': ['g1-7', 'g1-10'], 'haptoglobin-ldh': ['g1-8', 'g1-9', 'g1-10'],
    immunoglobulins: ['g1-16', 'g1-17'], complement: ['g1-18'], lymphocytes: ['g1-15', 'g1-16'], crp: ['g2-12'],
    'interferences-delta': ['g1-7'], 'pro-samples': ['g1-7', 'g1-23'], 'lab-safety': ['g1-23']
  };
  Object.keys(M).forEach(function (k) { if (Lab.tests[k]) Lab.tests[k].guide = M[k].filter(function (g) { return Lab.tests[g]; }); });
})();

/* Segment X6: guide sections that had no test link. Each id is added to the guide list of the tests that practise it. */
(function () {
  var X = {
    'cbc-indices': ['g1-1', 'g1-2', 'g1-3', 'g1-12'],
    'wbc-differential': ['g1-2', 'g1-3', 'g1-13'],
    lymphocytes: ['g1-3', 'g1-13'],
    'esr-retic': ['g1-12'],
    bilirubin: ['g1-4'],
    'hemolysis-types': ['g1-4'],
    'haptoglobin-ldh': ['g1-4', 'g7-1'],
    'hemoglobin-structure': ['g1-5'],
    creatinine: ['g3-1', 'g3-17', 'g3-18'],
    urea: ['g3-1', 'g3-17', 'g3-18'],
    'cystatin-egfr': ['g3-1', 'g3-17'],
    'temp-fluid-regulation': ['g3-1'],
    potassium: ['g3-17'],
    'phosphate-magnesium': ['g3-17'],
    pth: ['g3-17'],
    'urine-dipstick-chem': ['g3-18'],
    'urine-casts': ['g3-18'],
    'cholesterol-ldl-hdl': ['g5-9'],
    triglycerides: ['g5-9'],
    'ent-specimens': ['g6-1', 'g6-3', 'g6-5', 'g6-8', 'g6-9', 'g6-10'],
    'gram-stain': ['g6-1', 'g6-3', 'g6-5', 'g6-6', 'g6-9', 'g6-10'],
    susceptibility: ['g6-3', 'g6-6', 'g6-10'],
    'plasma-proteins': ['g7-1'],
    'ast-alt': ['g7-1'],
    'vitamin-k': ['g7-1', 'g7-2', 'g7-3'],
    'clotting-factors': ['g7-1', 'g7-2', 'g7-3'],
    'clotting-brakes': ['g7-1', 'g7-2', 'g7-3'],
    'pt-inr': ['g7-1', 'g7-2', 'g7-3'],
    'aptt-pt': ['g7-2', 'g7-3'],
    'd-dimer-platelets': ['g7-2', 'g7-3'],
    'bile-fat': ['g7-2']
  };
  Object.keys(X).forEach(function (k) {
    var t = Lab.tests[k]; if (!t) return;
    t.guide = t.guide || [];
    X[k].forEach(function (g) { if (Lab.tests[g] && t.guide.indexOf(g) < 0) t.guide.push(g); });
  });
})();

/* Chapter sections (guide-merge.js) linked to the tests that practise them. A key matches the section and its sub-sections. */
(function () {
  var C = {
    'g2-lft-1': ['liver-overview', 'lft-patterns'], 'g2-lft-2': ['liver-overview'], 'g2-lft-3': ['lft-patterns'], 'g2-lft-4': ['ast-alt', 'lft-patterns'],
    'g2-lft-5': ['alp', 'ggt', 'lft-patterns'], 'g2-lft-6': ['bilirubin'], 'g2-lft-7': ['albumin', 'pt-inr', 'amino-ammonia'], 'g2-lft-8': ['lft-patterns'], 'g2-lft-9': ['lft-patterns'],
    'g3-rft-1': ['creatinine'], 'g3-rft-2': ['creatinine', 'urea'], 'g3-rft-3': ['urea'], 'g3-rft-4': ['creatinine'], 'g3-rft-5': ['cystatin-egfr'], 'g3-rft-6': ['uric-acid'],
    'g3-rft-7': ['sodium', 'potassium'], 'g3-rft-8': ['urine-dipstick-chem'], 'g3-rft-9': ['creatinine', 'cystatin-egfr'], 'g3-rft-10': ['creatinine', 'cystatin-egfr'], 'g3-rft-11': ['creatinine'], 'g3-rft-12': ['creatinine', 'urea'],
    'g4-ua-1': ['urine-collection'], 'g4-ua-2': ['urine-collection'], 'g4-ua-3': ['urine-physical'], 'g4-ua-4': ['urine-dipstick-chem'],
    'g4-ua-5': ['urine-cells', 'urine-casts', 'urine-crystals', 'urine-organisms'], 'g4-ua-6': ['urine-dipstick-chem', 'urine-casts'], 'g4-ua-7': ['urine-dipstick-chem'], 'g4-ua-8': ['urine-dipstick-chem'], 'g4-ua-9': ['urine-collection'],
    'endo-5-1': ['prolactin-gh-adh'], 'endo-5-5': ['glucose-hba1c', 'c-peptide-hypoglycemia'], 'endo-7-1': ['immunoassay-principles'], 'endo-7-3': ['immunoassay-principles'], 'endo-7-6': ['cortisol-cushing-addison'], e3: ['glucose-hba1c', 'c-peptide-hypoglycemia']
  };
  Object.keys(Lab.tests).forEach(function (g) {
    Object.keys(C).forEach(function (p) {
      if (g !== p && g.indexOf(p + '-') !== 0) return;
      C[p].forEach(function (tid) { var t = Lab.tests[tid]; if (!t) return; t.guide = t.guide || []; if (t.guide.indexOf(g) < 0) t.guide.push(g); });
    });
  });
})();
