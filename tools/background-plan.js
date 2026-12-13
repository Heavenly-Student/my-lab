/* BACKGROUND ("FULL STORY") PLAN: tracked in code so progress can be counted.
   Run:  node tools/plan-status.js        (progress by group, next group)
   Status values:  todo | basic (old one-block story) | full (5-block story done) | checked (rendered and range-checked)
   When a test is finished, change its status here; plan-status.js also cross-checks data/story-*.js and data/background.js. */

/* ---------- 1. THE FIVE TEMPLATES (every point someone might ask) ---------- */
var templates = {
  A: { name: 'Substance lifecycle (hormone, enzyme, ion, metabolite, vitamin)',
    points: [
      ['A1', 'What it is: class, aliases, one line of chemistry, where the normal range lives'],
      ['A2', 'Where it begins: organ, cell, trigger; the FIRST signal upstream (start of the cascade)'],
      ['A3', 'How it is made or activated: precursor, enzymes, cofactors (vitamin, mineral, iodine), steps in order'],
      ['A4', 'What switches it on and off: feedback loops, inhibitors, drugs, diet, time of day'],
      ['A5', 'Life in blood: carrier proteins, free versus bound, half-life, pulses or rhythm'],
      ['A6', 'Targets: receptors or transporters, which organs and cells, mechanism in one line'],
      ['A7', 'Action in each target organ (one line per organ)'],
      ['A8', 'Knock-on chain: organ A → organ B → organ C; which other hormones or analytes it moves'],
      ['A9', 'Breakdown and exit: where destroyed, metabolites, route out; effect of liver or kidney failure'],
      ['A10', 'When HIGH: causes (primary, secondary, artifact), organ-by-organ effects, symptoms, lab pattern'],
      ['A11', 'When LOW: same layout'],
      ['A12', 'When BLOCKED or RESISTANT (receptor, enzyme, transport, drug): what piles up, what falls'],
      ['A13', 'What the test tells you and cannot tell you; specimen; interferences'],
      ['A14', 'Neighbours: tests that move with it and why (link relations)'],
      ['A15', 'Recap: one-line chain, three if-then rules, one trap'],
      ['A16', 'Check yourself: 3 appended questions (ids <test>-sN): where, which organ, what next']
    ],
    blocks: [['Story 1 of 5: Origin and cascade', ['A1', 'A2', 'A3', 'A4', 'A5']],
             ['Story 2 of 5: Targets and knock-on effects', ['A6', 'A7', 'A8', 'A9']],
             ['Story 3 of 5: When it is high', ['A10']],
             ['Story 4 of 5: When it is low, blocked or resisted', ['A11', 'A12']],
             ['Story 5 of 5: Using the test', ['A13', 'A14', 'A15', 'A16']]] },

  B: { name: 'Cell, protein or system (red cells, platelets, lymphocytes, clotting, immunoglobulins)',
    points: [
      ['B1', 'What it is and what it is made of'],
      ['B2', 'Where it begins: marrow, thymus, liver; the stem line and the growth signal (EPO, TPO, cytokine)'],
      ['B3', 'Raw materials needed (iron, B12, folate, vitamin K, amino acids) and where they come from'],
      ['B4', 'Maturation steps in order and what a block at each step looks like'],
      ['B5', 'Lifespan, where it works, where it dies or is cleared (spleen, liver, kidney)'],
      ['B6', 'Job in each organ or tissue'],
      ['B7', 'Knock-on chain: what its loss or excess does to the next organ and the next test'],
      ['B8', 'Recycling and breakdown products (iron, bilirubin, fibrin split products)'],
      ['B9', 'When HIGH: causes, organs affected, lab pattern'],
      ['B10', 'When LOW: causes, organs affected, lab pattern'],
      ['B11', 'When abnormal in shape or function (variants, inhibitors, autoantibodies)'],
      ['B12', 'What the test tells you; specimen; interferences'],
      ['B13', 'Neighbours: linked tests and relations'],
      ['B14', 'Recap: chain, three if-then rules, one trap'],
      ['B15', 'Check yourself: 3 appended questions (ids <test>-sN)']
    ],
    blocks: [['Story 1 of 5: Origin and building blocks', ['B1', 'B2', 'B3', 'B4']],
             ['Story 2 of 5: Life, job and knock-on effects', ['B5', 'B6', 'B7', 'B8']],
             ['Story 3 of 5: When it is high', ['B9']],
             ['Story 4 of 5: When it is low or abnormal', ['B10', 'B11']],
             ['Story 5 of 5: Using the test', ['B12', 'B13', 'B14', 'B15']]] },

  C: { name: 'Infection or immune response (organism, antigen, antibody, timeline)',
    points: [
      ['C1', 'The agent: type, structure, what each marker is (antigen, antibody, nucleic acid)'],
      ['C2', 'Entry and spread: route, target organ, what it does there'],
      ['C3', 'Course in time: incubation, acute, recovery, chronic, carrier, relapse'],
      ['C4', 'Immune response in order: antigen, IgM, IgG, window period, memory'],
      ['C5', 'Organ damage chain: first organ → next organ → late complication'],
      ['C6', 'Marker table by stage (what is positive when)'],
      ['C7', 'Outcomes: recovered, immune, vaccinated, chronic, reactivated; how each looks'],
      ['C8', 'False positives and negatives; special groups (pregnancy, newborn, donors, immunosuppressed)'],
      ['C9', 'What to do next: confirm, repeat, refer, report'],
      ['C10', 'Neighbours and relations'],
      ['C11', 'Recap: timeline, three if-then rules, one trap'],
      ['C12', 'Check yourself: 3 appended questions (ids <test>-sN)']
    ],
    blocks: [['Story 1 of 5: The agent and how it spreads', ['C1', 'C2']],
             ['Story 2 of 5: The course in time', ['C3', 'C4']],
             ['Story 3 of 5: What it does to the body', ['C5']],
             ['Story 4 of 5: Reading the markers', ['C6', 'C7', 'C8']],
             ['Story 5 of 5: Next steps', ['C9', 'C10', 'C11', 'C12']]] },

  D: { name: 'Urine and body-fluid findings (where in the body it came from)',
    points: [
      ['D1', 'What the specimen represents: kidney, ureter, bladder, urethra, or contamination'],
      ['D2', 'How urine is formed: filtration, reabsorption, secretion, concentration, segment by segment'],
      ['D3', 'What normal looks like and why'],
      ['D4', 'What changes it: physiology, diet, drugs, disease'],
      ['D5', 'Each abnormal finding: source organ, mechanism, meaning'],
      ['D6', 'Knock-on: what the finding predicts in the next organ or blood test'],
      ['D7', 'Artifacts and collection errors'],
      ['D8', 'Correlation with blood tests and other findings'],
      ['D9', 'Recap: three if-then rules, one trap'],
      ['D10', 'Check yourself: 3 appended questions (ids <test>-sN)']
    ],
    blocks: [['Story 1 of 5: What the specimen represents', ['D1', 'D2', 'D3']],
             ['Story 2 of 5: What changes it', ['D4']],
             ['Story 3 of 5: Abnormal findings and their source', ['D5', 'D6']],
             ['Story 4 of 5: Artifacts and errors', ['D7']],
             ['Story 5 of 5: Putting it together', ['D8', 'D9', 'D10']]] },

  E: { name: 'Process, quality and professional topics (a lifecycle of handoffs)',
    points: [
      ['E1', 'Purpose: what this process protects (patient, result, staff)'],
      ['E2', 'Where it begins and who triggers it'],
      ['E3', 'Every handoff in order, who owns each'],
      ['E4', 'Where an error can enter at each step'],
      ['E5', 'Effect chain: error → wrong result → wrong decision → patient harm'],
      ['E6', 'How it is detected: QC, delta check, rules, audit'],
      ['E7', 'What to do now (Stop, Secure, Tell, Document, Prevent)'],
      ['E8', 'What to say and to whom (communication, ethics, escalation)'],
      ['E9', 'Standards and rules behind it'],
      ['E10', 'Recap: three if-then rules, one trap'],
      ['E11', 'Check yourself: 3 appended questions (ids <test>-sN)']
    ],
    blocks: [['Story 1 of 5: Purpose and start', ['E1', 'E2']],
             ['Story 2 of 5: The handoffs in order', ['E3']],
             ['Story 3 of 5: Where it goes wrong', ['E4', 'E5']],
             ['Story 4 of 5: Detecting it and acting', ['E6', 'E7']],
             ['Story 5 of 5: Saying it and the rules', ['E8', 'E9', 'E10', 'E11']]] }
};


/* ---------- 1b. WRITING RULES (added after review: nothing may be taken for granted) ---------- */
var rules = [
  'R1. Start every story with the ORGAN or STRUCTURE: where it is, its shape and size, what it is made of, in plain words, before saying what it does',
  'R2. First use of every abbreviation: full name, then the short form in brackets, e.g. thyroxine-binding globulin (TBG). Each test page stands alone, so repeat the definition in every story',
  'R3. First use of every technical word gets a plain-words gloss (follicle, colloid, deiodinase, glycation, portal blood, pro-hormone, subclinical)',
  'R4. Name the cell or tissue before the molecule it makes, and the molecule before its effect; never jump a step',
  'R5. Say what a word means before using it in a list or table; table cells carry their own short gloss',
  'R6. Check: node tools/check-terms.js must report 0 undefined abbreviations for the story before it is marked full'
];

/* ---------- 2. DEFINITION OF DONE (per test) ---------- */
var done = [
  '1. Every point of the template answered, or marked N/A with a one-line reason',
  '2. Five theory blocks prepended, headings exactly as in the template (replace the old "The story first" block)',
  '3. Diagram 1: cascade from creation to action (Lab.flow, 2 or 3 columns, labels 30 characters or fewer)',
  '4. Diagram 2 (templates A and B): impact table organ | normal action | when high | when low (Lab.table)',
  '5. The "knock-on" step names at least 3 downstream organs or tests, and says which blood or urine result changes',
  '6. 3 appended questions (ids <test>-s1..s3); no existing question moved',
  '7. Numbers match RANGES.md and the existing test text; anything not checked online is marked "standard teaching"',
  '8. relations and algorithm ids linked where they exist (node tools/gaps.js ids)',
  '9. node tools/validate.js: 0 errors; node tools/build-sw.js run',
  '10. Rendered in Chromium at 390 px, light and dark, no script errors',
  '11. Writing rules R1 to R6 followed; node tools/check-terms.js reports 0 undefined abbreviations',
  '12. node tools/plan-status.js --write updates the progress block at the bottom of this file'
];


/* ---------- 3a. SEGMENTS (a segment is one working session; group 0 is split in three) ---------- */
var segments = [
  { id: '0a', name: 'Thyroid and sugar: TSH, glucose, C-peptide', tests: ['tsh-ft4', 'glucose-hba1c', 'c-peptide-hypoglycemia'] },
  { id: '0b', name: 'Adrenal and pituitary: cortisol, aldosterone, prolactin-GH-ADH', tests: ['cortisol-cushing-addison', 'aldosterone-pheo', 'prolactin-gh-adh'] },
  { id: '0c', name: 'Reproductive: FSH-LH, hCG, semen', tests: ['fsh-lh-sex', 'hcg', 'semen-analysis'] }
];

/*PROGRESS-START*/
var progress = {
  updated: '2026-11-30',
  segments: {
    "0a": {
      "status": "done",
      "done": "3/3",
      "date": "2026-11-29"
    },
    "0b": {
      "status": "done",
      "done": "3/3",
      "date": "2026-11-29"
    },
    "0c": {
      "status": "done",
      "done": "3/3",
      "date": "2026-11-29"
    },
    "G1": {
      "status": "done",
      "done": "6/6",
      "date": "2026-11-29"
    },
    "G2": {
      "status": "done",
      "done": "6/6",
      "date": "2026-11-29"
    },
    "G3": {
      "status": "done",
      "done": "5/5",
      "date": "2026-11-29"
    },
    "G4": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-29"
    },
    "G5": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-29"
    },
    "G6": {
      "status": "done",
      "done": "5/5",
      "date": "2026-11-29"
    },
    "G7": {
      "status": "done",
      "done": "5/5",
      "date": "2026-11-29"
    },
    "G8": {
      "status": "done",
      "done": "3/3",
      "date": "2026-11-29"
    },
    "G9": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-29"
    },
    "G10": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-29"
    },
    "G11": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-29"
    },
    "G12": {
      "status": "done",
      "done": "2/2",
      "date": "2026-11-29"
    },
    "G13": {
      "status": "done",
      "done": "5/5",
      "date": "2026-11-29"
    },
    "G14": {
      "status": "done",
      "done": "5/5",
      "date": "2026-11-29"
    },
    "G15": {
      "status": "done",
      "done": "3/3",
      "date": "2026-11-30"
    },
    "G16": {
      "status": "done",
      "done": "3/3",
      "date": "2026-11-30"
    },
    "G17": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-30"
    },
    "G18": {
      "status": "done",
      "done": "6/6",
      "date": "2026-11-30"
    },
    "G19": {
      "status": "done",
      "done": "4/4",
      "date": "2026-11-30"
    },
    "G20": {
      "status": "done",
      "done": "2/2",
      "date": "2026-11-30"
    },
    "G21": {
      "status": "done",
      "done": "6/6",
      "date": "2026-11-30"
    }
  },
  tests: {
    "tsh-ft4":"full",
    "glucose-hba1c":"full",
    "c-peptide-hypoglycemia":"full",
    "cortisol-cushing-addison":"full",
    "aldosterone-pheo":"full",
    "prolactin-gh-adh":"full",
    "fsh-lh-sex":"full",
    "hcg":"full",
    "semen-analysis":"full",
    "liver-overview":"full",
    "bile-fat":"full",
    "bilirubin":"full",
    "ast-alt":"full",
    "alp":"full",
    "ggt":"full",
    "amino-ammonia":"full",
    "plasma-proteins":"full",
    "albumin":"full",
    "total-protein":"full",
    "pt-inr":"full",
    "lft-patterns":"full",
    "creatinine":"full",
    "urea":"full",
    "uric-acid":"full",
    "cystatin-egfr":"full",
    "temp-fluid-regulation":"full",
    "sodium":"full",
    "potassium":"full",
    "chloride-bicarb":"full",
    "blood-gas":"full",
    "calcium":"full",
    "phosphate-magnesium":"full",
    "pth":"full",
    "vitamin-d":"full",
    "cholesterol-ldl-hdl":"full",
    "triglycerides":"full",
    "troponin":"full",
    "bnp":"full",
    "amylase-lipase":"full",
    "iron-studies":"full",
    "b12":"full",
    "folate":"full",
    "cbc-indices":"full",
    "esr-retic":"full",
    "hemoglobin-structure":"full",
    "hemolysis-types":"full",
    "haptoglobin-ldh":"full",
    "wbc-differential":"full",
    "lymphocytes":"full",
    "immunoglobulins":"full",
    "complement":"full",
    "platelets-primary":"full",
    "clotting-factors":"full",
    "clotting-brakes":"full",
    "vitamin-k":"full",
    "aptt-pt":"full",
    "d-dimer-platelets":"full",
    "thrombophilia":"full",
    "bleeding-time":"full",
    "abo-rh":"full",
    "crossmatch":"full",
    "crp":"full",
    "procalcitonin":"full",
    "rf-ccp":"full",
    "aso":"full",
    "ana":"full",
    "immunoassay-principles":"full",
    "hepatitis-b":"full",
    "hepatitis-a-c":"full",
    "hiv":"full",
    "syphilis":"full",
    "typhoid-widal":"full",
    "torch-rapid":"full",
    "dengue":"full",
    "urine-collection":"full",
    "urine-physical":"full",
    "urine-dipstick-chem":"full",
    "urine-cells":"full",
    "urine-casts":"full",
    "urine-crystals":"full",
    "urine-organisms":"full",
    "ent-specimens":"full",
    "gram-stain":"full",
    "susceptibility":"full",
    "blood-culture":"full",
    "stool-analysis":"full",
    "h-pylori":"full",
    "order-of-draw":"full",
    "venipuncture":"full",
    "rejection-criteria":"full",
    "interferences-delta":"full",
    "qc-westgard":"full",
    "lab-safety":"full",
    "pro-samples":"full",
    "pro-errors":"full",
    "pro-quality-safety":"full",
    "pro-communication":"full",
    "pro-workload-motivation":"full",
    "workflow-sample":"full"}
};
/*PROGRESS-END*/

/* ---------- 3. THE 21 GROUPS (90 tests still to do) + group 0 (upgrade the 9 done) ---------- */
function t(id, focus, status) { return { id: id, focus: focus, status: (progress.tests && progress.tests[id]) || status || 'todo' }; }
var groups = [
  { n: 0, name: 'Upgrade the 9 endocrine tests from one block to the full five', template: 'A', file: 'data/story-00-endocrine.js', tests: [
    t('tsh-ft4', 'TRH-TSH-T4-T3 end to end; T3 effects on heart, gut, brain, bone, liver; hypo and hyper chains; TPO and TRAb', 'full'),
    t('glucose-hba1c', 'Insulin and glucagon across liver, muscle, fat, brain; glycation; diabetes complications by organ', 'basic'),
    t('c-peptide-hypoglycemia', 'Proinsulin split; counter-regulation; DKA and HHS chains; insulinoma versus injected insulin', 'basic'),
    t('cortisol-cushing-addison', 'CRH-ACTH-cortisol; effects on glucose, bone, immunity, BP; Cushing and Addison knock-ons', 'basic'),
    t('aldosterone-pheo', 'Renin-angiotensin-aldosterone to kidney, vessels, heart; catecholamine effects; pheo, Conn, CAH', 'basic'),
    t('prolactin-gh-adh', 'Pituitary halves; prolactin to breast and gonads; GH-IGF-1; ADH to kidney; DI versus SIADH', 'basic'),
    t('fsh-lh-sex', 'GnRH to gonads; cycle in time; steroid effects on bone, endometrium, muscle; failure patterns', 'basic'),
    t('hcg', 'Implantation to corpus luteum rescue; placental handover; thyroid overlap; ectopic, molar, tumour', 'basic'),
    t('semen-analysis', 'Hormones to spermatogenesis to ducts and glands; each parameter mapped to its organ', 'basic')
  ]},
  { n: 1, name: 'Liver and bile', template: 'A', file: 'data/story-01-liver-bile.js', tests: [
    t('liver-overview', 'Liver jobs (make, store, detoxify, excrete); blood supply; which job each LFT reflects'),
    t('bile-fat', 'Cholesterol to bile acids to gallbladder to gut to fat absorption to recycling; cholestasis chain'),
    t('bilirubin', 'Heme to unconjugated to albumin to conjugation to bile to urobilinogen; pre, hepatic, post-hepatic'),
    t('ast-alt', 'Enzymes inside cells leak when cells are hurt; which organs hold AST; ratio logic'),
    t('alp', 'Made in bile ducts, bone, gut, placenta; induced by cholestasis; bone turnover'),
    t('ggt', 'Bile duct and alcohol induction; confirms liver origin of ALP; drugs')
  ]},
  { n: 2, name: 'Liver output, protein and nitrogen', template: 'A', file: 'data/story-02-liver-protein.js', tests: [
    t('amino-ammonia', 'Protein to amino acids to deamination to urea cycle to kidney; ammonia and the brain'),
    t('plasma-proteins', 'Which proteins are made where; electrophoresis bands as an organ readout'),
    t('albumin', 'Liver synthesis, oncotic pressure, carrier role; losses by kidney and gut; oedema chain'),
    t('total-protein', 'Albumin plus globulins; dehydration, myeloma, liver; link to A/G ratio'),
    t('pt-inr', 'Liver-made clotting factors, vitamin K dependence, short half-lives; bleeding chain'),
    t('lft-patterns', 'Hepatocellular versus cholestatic versus mixed; R factor; what each pattern predicts')
  ]},
  { n: 3, name: 'Kidney and fluid balance', template: 'A', file: 'data/story-03-kidney.js', tests: [
    t('creatinine', 'Muscle creatine to creatinine; filtered not reabsorbed; GFR; muscle-mass and drug effects'),
    t('urea', 'Protein to ammonia to urea in liver; filtered and partly reabsorbed; prerenal; urea:creatinine'),
    t('uric-acid', 'Purines to uric acid; kidney excretion; gout, stones, tumour lysis'),
    t('cystatin-egfr', 'Cystatin C from all nucleated cells; eGFR equations; CKD stages and their consequences'),
    t('temp-fluid-regulation', 'Volume, osmolality, hypothalamus, ADH and kidney; heat and dehydration chains')
  ]},
  { n: 4, name: 'Water, salts and acid-base', template: 'A', file: 'data/story-04-electrolytes.js', tests: [
    t('sodium', 'Osmolality, ADH, thirst, aldosterone; hypo and hypernatraemia by volume status; brain effects'),
    t('potassium', 'Mostly inside cells; aldosterone, insulin, pH shifts; heart conduction; kidney loss'),
    t('chloride-bicarb', 'Buffer system; anion gap; kidney and lung roles'),
    t('blood-gas', 'Lungs (CO2), kidneys (HCO3), compensation; the four primary disorders')
  ]},
  { n: 5, name: 'Calcium and bone axis', template: 'A', file: 'data/story-05-calcium.js', tests: [
    t('calcium', 'Gut, bone, kidney; PTH and vitamin D; ionised versus total; nerve and muscle effects'),
    t('phosphate-magnesium', 'Bone and kidney handling; PTH and FGF23; magnesium needed for PTH; ATP'),
    t('pth', 'Parathyroid senses calcium; bone, kidney, gut (via D); primary, secondary, tertiary'),
    t('vitamin-d', 'Skin and diet to liver 25-OH to kidney 1,25; gut calcium; rickets, CKD')
  ]},
  { n: 6, name: 'Lipids, heart and pancreas', template: 'A', file: 'data/story-06-lipids-heart.js', tests: [
    t('cholesterol-ldl-hdl', 'Liver, lipoproteins, LDL receptor, HDL return; plaque; familial and secondary causes'),
    t('triglycerides', 'Chylomicrons, VLDL, lipoprotein lipase; pancreatitis; insulin resistance'),
    t('troponin', 'Heart cell injury to leak; time course; non-MI causes; kidney'),
    t('bnp', 'Heart stretch to BNP to kidney and vessels; heart failure; neprilysin; renal clearance'),
    t('amylase-lipase', 'Pancreas and salivary glands; digestion; pancreatitis chain; macroamylase')
  ]},
  { n: 7, name: 'Red-cell supply: iron, B12, folate, indices', template: 'B', file: 'data/story-07-red-supply.js', tests: [
    t('iron-studies', 'Gut absorption, hepcidin, transferrin, ferritin store, marrow use; deficiency versus inflammation versus overload'),
    t('b12', 'Intrinsic factor, ileum, DNA synthesis, nerve myelin; pernicious anaemia; MMA'),
    t('folate', 'Gut, DNA synthesis, pregnancy neural tube; alcohol and drugs'),
    t('cbc-indices', 'Marrow to RBC to indices; EPO; anaemia classes by MCV'),
    t('esr-retic', 'Reticulocytes as marrow output; ESR as a protein-driven test')
  ]},
  { n: 8, name: 'Hemoglobin and hemolysis', template: 'B', file: 'data/story-08-hemolysis.js', tests: [
    t('hemoglobin-structure', 'Globin chains, heme, oxygen curve; variants, methemoglobin, carbon monoxide'),
    t('hemolysis-types', 'Destruction in the patient versus in the tube; intra versus extravascular'),
    t('haptoglobin-ldh', 'Free hemoglobin to haptoglobin; LDH and bilirubin; kidney effects')
  ]},
  { n: 9, name: 'White cells and immunity', template: 'B', file: 'data/story-09-white-immune.js', tests: [
    t('wbc-differential', 'Marrow, each cell type and its job, causes of every shift'),
    t('lymphocytes', 'B, T and NK development; thymus; CD4; immunodeficiency'),
    t('immunoglobulins', 'Plasma cell to classes; kinetics; myeloma and deficiency'),
    t('complement', 'Pathways, C3 and C4, consumption; angioedema; infection')
  ]},
  { n: 10, name: 'Hemostasis: mechanism', template: 'B', file: 'data/story-10-hemostasis-mech.js', tests: [
    t('platelets-primary', 'Marrow and TPO; adhesion, aggregation, vWF; bleeding patterns'),
    t('clotting-factors', 'Liver-made factors; intrinsic, extrinsic, common; each factor and its disease'),
    t('clotting-brakes', 'Antithrombin, protein C and S, plasmin; thrombosis when lost'),
    t('vitamin-k', 'Diet and gut bacteria, bile for absorption, carboxylation of II VII IX X; warfarin')
  ]},
  { n: 11, name: 'Hemostasis: tests', template: 'B', file: 'data/story-11-hemostasis-tests.js', tests: [
    t('aptt-pt', 'Which factors each test sees; heparin and warfarin; mixing studies'),
    t('d-dimer-platelets', 'Fibrin breakdown product; DIC; platelet count disorders'),
    t('thrombophilia', 'Factor V Leiden, protein C and S, antithrombin, lupus anticoagulant'),
    t('bleeding-time', 'Primary hemostasis screening; why it is obsolete')
  ]},
  { n: 12, name: 'Blood bank', template: 'B', file: 'data/story-12-blood-bank.js', tests: [
    t('abo-rh', 'Antigens on red cells and natural antibodies; transfusion and pregnancy consequences'),
    t('crossmatch', 'Antibody screen, DAT, crossmatch; reaction mechanisms')
  ]},
  { n: 13, name: 'Inflammation and autoimmunity', template: 'C', file: 'data/story-13-inflammation.js', tests: [
    t('crp', 'IL-6 to liver to CRP; rise and fall timing; infection versus inflammation'),
    t('procalcitonin', 'Bacterial infection signal; sepsis; kidney'),
    t('rf-ccp', 'Autoantibodies; joints; other organs'),
    t('aso', 'Strep to antibody to rheumatic fever and PSGN'),
    t('ana', 'Autoimmune; patterns; organs involved')
  ]},
  { n: 14, name: 'Viral serology and syphilis', template: 'C', file: 'data/story-14-viral-serology.js', tests: [
    t('immunoassay-principles', 'ELISA design; window period; sensitivity versus specificity'),
    t('hepatitis-b', 'Virus to liver; markers by stage; carrier, cirrhosis, HCC'),
    t('hepatitis-a-c', 'A fecal-oral and acute; C chronic; E; markers and outcomes'),
    t('hiv', 'CD4 attack; timeline; combination assay; viral load'),
    t('syphilis', 'Stages; treponemal versus non-treponemal; congenital')
  ]},
  { n: 15, name: 'Fever and tropical serology', template: 'C', file: 'data/story-15-fever-serology.js', tests: [
    t('typhoid-widal', 'Salmonella course; antibodies; limitations'),
    t('torch-rapid', 'Pregnancy infections and fetal organ damage; IgM and IgG'),
    t('dengue', 'NS1, IgM, IgG; critical phase; platelets')
  ]},
  { n: 16, name: 'Urine: formation and chemistry', template: 'D', file: 'data/story-16-urine-chem.js', tests: [
    t('urine-collection', 'Specimen types; contamination; what the sample represents'),
    t('urine-physical', 'Colour, clarity, odour, specific gravity as kidney concentration'),
    t('urine-dipstick-chem', 'Each pad: where the substance comes from (glucose, protein, blood)')
  ]},
  { n: 17, name: 'Urine: microscopy', template: 'D', file: 'data/story-17-urine-micro.js', tests: [
    t('urine-cells', 'Which part of the tract each cell comes from'),
    t('urine-casts', 'Formed in the tubule (Tamm-Horsfall); each cast type and its disease'),
    t('urine-crystals', 'Urine pH and supersaturation; stones; drug and metabolic crystals'),
    t('urine-organisms', 'Bacteria, yeast, parasites; contamination versus infection')
  ]},
  { n: 18, name: 'Microbiology', template: 'C', file: 'data/story-18-micro.js', tests: [
    t('ent-specimens', 'Normal flora versus pathogens at each site; spread between sites'),
    t('gram-stain', 'Cell wall structure to stain result; what it predicts'),
    t('susceptibility', 'Drug target to resistance mechanism to result'),
    t('blood-culture', 'Bacteraemia to sepsis; timing, volume, contaminants'),
    t('stool-analysis', 'Gut physiology, diarrhoea types, pathogens, occult blood'),
    t('h-pylori', 'Stomach acid, gastritis, ulcer, cancer chain; test types')
  ]},
  { n: 19, name: 'Pre-analytical phase', template: 'E', file: 'data/story-19-preanalytical.js', tests: [
    t('order-of-draw', 'Additive carry-over: which tube contaminates which test'),
    t('venipuncture', 'Vein, nerve, artery anatomy; complications and prevention'),
    t('rejection-criteria', 'Each rejection reason and the result it would distort'),
    t('interferences-delta', 'Interference mechanisms; delta check logic; critical values')
  ]},
  { n: 20, name: 'Quality control and safety', template: 'E', file: 'data/story-20-qc-safety.js', tests: [
    t('qc-westgard', 'Control material to Levey-Jennings to rules; random versus systematic error'),
    t('lab-safety', 'Hazard to exposure route to PPE to response to reporting')
  ]},
  { n: 21, name: 'Professional topics and workflow', template: 'E', file: 'data/story-21-professional.js', tests: [
    t('pro-samples', 'Sample problem handoffs and who decides'),
    t('pro-errors', 'Error to disclosure to correction to prevention'),
    t('pro-quality-safety', 'Equipment, quality and safety incident route'),
    t('pro-communication', 'Who to tell, what to say, ethics and confidentiality'),
    t('pro-workload-motivation', 'Workload, fatigue, error risk, how to answer'),
    t('workflow-sample', 'Arrival to result: every step and where it can fail')
  ]}
];

/* segments for groups 1 to 21 are one segment each */
var segByGroup = groups.filter(function (g) { return g.n > 0; });
segByGroup.forEach(function (g) { segments.push({ id: 'G' + g.n, name: g.name, tests: g.tests.map(function (x) { return x.id; }) }); });

/* ---------- 4. SUGGESTED ORDER (interview value first; one group at a time, one test at a time inside it) ---------- */
var order = [0, 1, 2, 3, 4, 5, 7, 8, 10, 11, 6, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

if (typeof module !== 'undefined') module.exports = { templates: templates, rules: rules, done: done, groups: groups, segments: segments, progress: progress, order: order };
if (typeof window !== 'undefined') window.LabPlan = { templates: templates, rules: rules, done: done, groups: groups, segments: segments, progress: progress, order: order };
