/* Relationships, batch 12c: expands existing relations with one more test each (a new column, one new pattern, trap or question) and links the batch 12 relations back to the older ones.
   Appended question ids continue the existing numbering (rel-<id>-qN), so saved progress is unaffected.
   Compare cells are HTML: write "below"/"above", not raw angle brackets. */
(function () {
  function ext(id, s) {
    var r = Lab.relations[id];
    if (!r) { console.error('extend: unknown relation ' + id); return; }
    if (s.cells.length !== r.compare.length) { console.error('extend ' + id + ': ' + s.cells.length + ' cells for ' + r.compare.length + ' rows'); return; }
    if (r.tests.some(function (x) { return x.id === s.test.id; })) return;
    r.tests.push(s.test);
    r.compare.forEach(function (row, i) { row.push(s.cells[i]); });
    (s.patterns || []).forEach(function (p) { r.patterns.push(p); });
    (s.traps || []).forEach(function (t) { r.traps.push(t); });
    (s.questions || []).forEach(function (q) { q.id = 'rel-' + id + '-q' + (r.questions.length + 1); r.questions.push(q); });
  }

  ext('b12-folate-macrocytosis', {
    test: { id: 'h-pylori', focus: 'Atrophic H. pylori gastritis can cause B12 deficiency' },
    cells: [
      'Atrophic gastritis destroys parietal cells and intrinsic factor, so B12 is not absorbed; test for H. pylori and intrinsic-factor antibodies',
      'No direct link (gastritis may reduce intake)',
      'No link',
      'No link; alcohol itself irritates the stomach lining',
      'A bleeding ulcer can raise reticulocytes after an acute bleed; chronic loss gives iron deficiency',
      'No link; long-term proton-pump inhibitors for ulcers can lower B12 absorption over years'
    ],
    patterns: [['Low B12 with chronic gastritis and a positive H. pylori test', 'Eradicate H. pylori, replace B12 and check intrinsic-factor antibodies for autoimmune gastritis']],
    questions: [{ level: 'tricky', q: 'How can H. pylori infection lead to a macrocytic anemia?', a: 'Long-standing infection can cause atrophic gastritis of the stomach body, which destroys the parietal cells that make acid and intrinsic factor. Without intrinsic factor, vitamin B12 is not absorbed in the ileum and a megaloblastic anemia develops over years.' }]
  });

  ext('fever-tropical-timing', {
    test: { id: 'dengue', focus: 'NS1 and PCR early, IgM later, IgG high in a second infection' },
    cells: [
      'Dengue tests negative; blood culture in week 1 is the useful test',
      'NS1 and PCR positive days 1 to 5; IgM from about day 5; IgG rises fast in a second infection',
      'Dengue tests negative (co-infection possible); thick and thin films decide'
    ],
    patterns: [['Fever day 2, NS1 positive, IgM negative', 'Early dengue: IgM is not yet present; the antigen markers are the right tests']]
  });

  ext('autoimmune-panel', {
    test: { id: 'procalcitonin', focus: 'Low in a lupus flare; high PCT suggests bacterial infection' },
    cells: [
      'Usually normal in a flare; a high value suggests added bacterial infection',
      'Normal in a flare; raised PCT points to septic arthritis or another infection',
      'Normal',
      'Normal unless infection',
      'Normal'
    ],
    patterns: [['Lupus patient with fever, CRP 120 and a markedly raised procalcitonin', 'Bacterial infection is more likely than a flare: culture and treat']],
    traps: ['CRP is often low in a lupus flare, so a high CRP with fever should prompt a search for infection; procalcitonin helps separate the two.']
  });

  ext('water-balance', {
    test: { id: 'temp-fluid-regulation', focus: 'Hypothalamus, sweating and ADH control of water' },
    cells: [
      'Heat, sweat and vomiting lose water; ADH rises and the urine is concentrated',
      'Hypothalamus cannot make ADH: large volumes of dilute urine; thirst keeps sodium near normal if water is available',
      'ADH is present but the kidney does not respond (lithium, high calcium)',
      'ADH released inappropriately (lung disease, brain disease, drugs): water retained, sodium low',
      'Excess drinking suppresses ADH: dilute urine and low-normal sodium'
    ],
    patterns: [['Heat illness with confusion, hot dry skin and rising sodium', 'Heat stroke is an emergency: cool, replace fluid and check sodium, creatinine and CK']]
  });

  ext('amenorrhea-infertility-workup', {
    test: { id: 'semen-analysis', focus: 'The partner\u2019s semen analysis is part of every infertility work-up' },
    cells: [
      'Not needed',
      'Test the partner as well: semen analysis is part of every infertility work-up',
      'The partner is tested in parallel',
      'In men, prolactinoma lowers LH, testosterone and the sperm count',
      'The partner is tested; PCOS does not explain a low sperm count',
      'Both partners may be affected; correct thyroid disease'
    ],
    patterns: [['Couple trying for a year and the woman\u2019s hormone tests are normal', 'Send a semen analysis: male factor accounts for a large share of infertility']],
    questions: [{ level: 'recall', q: 'Why is a semen analysis sent early in an infertility work-up?', a: 'It is a simple, non-invasive test, and male factors contribute to a large share of couples\u2019 infertility. It also needs to be repeated if abnormal, so starting early saves time.' }]
  });

  ext('bleeding-workup', {
    test: { id: 'bleeding-time', focus: 'Rarely used now; PFA-100 and platelet function tests replace it' },
    cells: [
      'Prolonged when the count is very low; the platelet count is enough',
      'May be prolonged; normal in mild disease',
      'Normal',
      'Normal',
      'May be prolonged (low platelets, platelet dysfunction)',
      'Prolonged but not used to diagnose it',
      'Prolonged',
      'Normal'
    ],
    patterns: [['Easy bruising on aspirin with normal PT, aPTT and count', 'Platelet function defect from the drug: PFA-100 closure time is prolonged']],
    traps: ['The bleeding time is rarely used now; PFA-100 and platelet function testing are preferred.']
  });

  ext('organism-to-susceptibility', {
    test: { id: 'blood-culture', focus: 'Positive bottles: Gram stain, identification and susceptibility of the blood isolate' },
    cells: [
      'Rarely in blood (invasive disease is uncommon); a positive bottle is reported at once',
      'In blood always treated as significant (never a contaminant); MRSA testing guides therapy',
      'Pneumococcal bacteremia complicates pneumonia and meningitis; a positive bottle is a critical result',
      'More common in children and in the unvaccinated; bacteremia with meningitis or epiglottitis',
      'Bloodstream infection in neutropenia or burns; susceptibility is essential because resistance is common',
      'Rare; bacteremia is unusual and the toxin test is the key investigation'
    ],
    patterns: [['One of four blood-culture bottles grows Staphylococcus aureus', 'Treat as real infection: report at once and send susceptibility testing']],
    questions: [{ level: 'tricky', q: 'Why is Staphylococcus aureus in a single blood-culture bottle never dismissed as a contaminant?', a: 'Unlike coagulase-negative staphylococci, S. aureus is a true pathogen that causes serious bloodstream infection and endocarditis. Even one positive bottle is reported as a critical result and needs identification, susceptibility (including methicillin resistance) and clinical review.' }]
  });

  /* links from older relations to the batch 12 relations (and back) */
  var links = {
    'iron-deficiency-vs-chronic-vs-thalassemia': ['gi-blood-loss-iron-pylori'],
    'anemia-by-mcv': ['gi-blood-loss-iron-pylori'],
    'uti-workup': ['sepsis-cultures-and-markers', 'urine-sediment-ph-freshness'],
    'organism-to-susceptibility': ['sepsis-cultures-and-markers', 'sore-throat-test-choice'],
    'consumption-thrombocytopenia': ['sepsis-cultures-and-markers', 'fever-low-platelets-dengue-typhoid'],
    'post-strep-sequelae': ['sore-throat-test-choice', 'joint-pain-workup'],
    'bleeding-workup': ['primary-haemostasis-screen'],
    'prolonged-aptt-mixing': ['primary-haemostasis-screen'],
    'water-balance': ['fever-fluids-and-concentration'],
    'prerenal-renal-postrenal': ['fever-fluids-and-concentration', 'kidney-function-choice', 'anion-gap-acidosis'],
    'r-factor-lft-patterns': ['ggt-alp-ast-alt-alcohol-bone', 'liver-injury-timeline', 'acute-abdominal-pain-pancreas-biliary'],
    'liver-synthetic-function': ['liver-injury-timeline', 'fat-malabsorption-vitamins-inr', 'low-albumin-and-protein-loss'],
    'nephrotic-syndrome': ['low-albumin-and-protein-loss'],
    'protein-electrophoresis-patterns': ['low-albumin-and-protein-loss'],
    'urea-liver-ammonia': ['inborn-errors-ammonia-amino-acids', 'fever-fluids-and-concentration'],
    'kidney-stones': ['inborn-errors-ammonia-amino-acids', 'urine-sediment-ph-freshness', 'joint-pain-workup'],
    'bile-obstruction-and-fat-malabsorption': ['fat-malabsorption-vitamins-inr', 'gi-blood-loss-iron-pylori'],
    'vitamin-k-warfarin': ['fat-malabsorption-vitamins-inr'],
    'calcium-axis': ['ggt-alp-ast-alt-alcohol-bone', 'fat-malabsorption-vitamins-inr', 'acute-abdominal-pain-pancreas-biliary', 'additive-carryover-order-of-draw'],
    'potassium-acid-base': ['anion-gap-acidosis', 'additive-carryover-order-of-draw', 'inborn-errors-ammonia-amino-acids'],
    'glucose-ketones': ['anion-gap-acidosis', 'inborn-errors-ammonia-amino-acids'],
    'lipemia-pancreatitis': ['acute-abdominal-pain-pancreas-biliary'],
    'autoimmune-panel': ['joint-pain-workup'],
    'glomerular-disease': ['kidney-function-choice'],
    'drug-interference': ['kidney-function-choice'],
    'amenorrhea-infertility-workup': ['male-fertility-semen-hormones'],
    'pregnancy-hcg-and-screening': ['male-fertility-semen-hormones'],
    'fever-tropical-timing': ['fever-low-platelets-dengue-typhoid'],
    'igm-igg-timing': ['fever-low-platelets-dengue-typhoid', 'high-lymphocytes-reactive-or-clonal'],
    'screen-then-confirm': ['needle-stick-source-testing', 'high-lymphocytes-reactive-or-clonal'],
    'hepatitis-markers-together': ['needle-stick-source-testing'],
    'lymphocyte-subsets-and-immunity': ['high-lymphocytes-reactive-or-clonal'],
    'preanalytical-error-chain': ['additive-carryover-order-of-draw', 'sore-throat-test-choice'],
    'reject-recollect-or-comment': ['additive-carryover-order-of-draw', 'workload-fatigue-error'],
    'qc-error-detection': ['qc-failure-response'],
    'safety-and-incidents': ['qc-failure-response', 'needle-stick-source-testing', 'workload-fatigue-error'],
    'professional-answer-framework': ['qc-failure-response', 'needle-stick-source-testing', 'workload-fatigue-error'],
    'chest-pain-markers': ['sepsis-cultures-and-markers', 'acute-abdominal-pain-pancreas-biliary']
  };
  Object.keys(links).forEach(function (id) {
    var r = Lab.relations[id]; if (!r) { console.error('links: unknown relation ' + id); return; }
    r.related = r.related || [];
    links[id].forEach(function (x) { if (Lab.relations[x] && x !== id && r.related.indexOf(x) < 0) r.related.push(x); });
  });
})();
