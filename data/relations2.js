/* More relationships (see relations.js for the format). */
Lab.addRelations([
{
 id: 'prerenal-renal-postrenal', kind: 'differentiator', title: 'Pre-renal, intrinsic renal or post-renal kidney injury',
 summary: 'A raised creatinine tells you filtration fell, not why. BUN, creatinine, urine concentration and sediment separate the three causes.',
 tests: [
  { id: 'urea', focus: 'BUN (urea): rises faster than creatinine when the kidney is underperfused' },
  { id: 'creatinine', focus: 'Filtration marker; use the BUN:creatinine ratio' },
  { id: 'urine-physical', focus: 'Concentration (specific gravity)' },
  { id: 'urine-casts', focus: 'Hyaline versus granular casts' }
 ],
 why: [
  { t: 'Low blood flow to kidney', s: 'dehydration, heart failure', c: 'w' },
  { t: 'Kidney holds on to water and urea', s: 'concentrated urine', c: 'b' },
  { t: 'Prolonged: tubular injury', s: 'acute tubular necrosis', c: 'h' },
  { t: 'Blocked outflow', s: 'stone, prostate, tumor', c: 'w' }
 ],
 compare: [
  ['Pre-renal', 'High; BUN:creatinine above about 20:1', 'Raised', 'High (concentrated)', 'Bland sediment or hyaline casts (hyaline casts alone do not prove a pre-renal cause)'],
  ['Acute tubular necrosis', 'Raised; ratio about 10 to 15:1', 'Raised', 'Low or fixed near 1.010', 'Muddy-brown granular casts, tubular cells'],
  ['Post-renal (obstruction)', 'Raised; ratio variable', 'Raised', 'Variable', 'Red cells or crystals possible; confirm with imaging']
 ],
 patterns: [
  ['High SG, bland sediment, improves with fluids', 'Pre-renal state'],
  ['Muddy-brown granular casts, low SG', 'Acute tubular necrosis (ischemic or toxic)'],
  ['Creatinine rising, little urine, red cells or crystals', 'Obstruction or stones: ultrasound'],
  ['Muddy-brown casts with tubular cells', 'Acute tubular necrosis, not a simple pre-renal state']
 ],
 traps: [
  'A BUN:creatinine ratio above 20:1 also occurs with GI bleeding, high protein intake and corticosteroids. Low BUN from liver disease or low protein can hide a pre-renal rise.',
  'Dipstick specific gravity responds to ions only, so glucose or contrast does not raise it the way it does on a refractometer. Both methods are valid; know which one you used.'
 ],
 questions: [
  { level: 'scenario', q: 'Creatinine 2.4 mg/dL (212 µmol/L), BUN 60 mg/dL, urine SG 1.030, hyaline casts only. What is the likely cause and what confirms it?', a: 'Pre-renal injury (volume depletion). BUN:creatinine is about 25:1, urine is concentrated and the sediment is bland. Creatinine falls after fluids and the cause of volume loss is corrected.' },
  { level: 'recall', q: 'Which sediment finding points to acute tubular necrosis?', a: 'Muddy-brown granular casts and tubular epithelial cells, with a low or fixed specific gravity.' }
 ],
 related: ['glomerular-disease'],
 source: 'RFT chapter (urea, creatinine); Urinalysis chapter section 6.'
},
{
 id: 'water-balance', kind: 'differentiator', title: 'Water balance: urine concentration, sodium and ADH',
 summary: 'Urine specific gravity and serum sodium together show whether the body is gaining or losing water, and ADH shows why.',
 tests: [
  { id: 'urine-physical', focus: 'Specific gravity and osmolality' },
  { id: 'sodium', focus: 'Serum sodium reflects water relative to sodium' },
  { id: 'prolactin-gh-adh', focus: 'ADH (antidiuretic hormone)' }
 ],
 why: [
  { t: 'Blood gets concentrated', s: 'osmolality rises', c: 'b' },
  { t: 'ADH released', s: 'posterior pituitary', c: 'h' },
  { t: 'Kidney retains water', s: 'urine concentrated', c: 'w' }
 ],
 compare: [
  ['Dehydration', 'Concentrated (high SG)', 'High-normal or high', 'Appropriately high'],
  ['Central diabetes insipidus', 'Persistently dilute, large volume', 'High-normal or high if thirst is impaired', 'Low'],
  ['Nephrogenic diabetes insipidus', 'Persistently dilute, large volume', 'High-normal or high', 'Normal or high (kidney does not respond)'],
  ['SIADH', 'Concentrated relative to a low serum osmolality', 'Low', 'Inappropriately high'],
  ['Primary polydipsia', 'Dilute', 'Low-normal or low', 'Suppressed']
 ],
 patterns: [
  ['Dilute urine and high sodium', 'Diabetes insipidus; confirm with water deprivation then desmopressin (normal urine osmolality after deprivation is above about 600 mOsm/kg)'],
  ['Concentrated urine and low sodium', 'SIADH: low serum osmolality with urine osmolality above about 100 mOsm/kg and urine sodium above about 30 mmol/L, once volume depletion, drugs and thyroid, adrenal and kidney disease are excluded'],
  ['Persistently low SG', 'Diabetes insipidus or tubular damage']
 ],
 traps: [
  'High glucose or contrast raises refractometer SG but not dipstick SG, so a high refractometer reading in diabetes does not always mean a truly concentrated urine. Osmolality is the better test.'
 ],
 questions: [
  { level: 'scenario', q: 'Urine output 6 L/day, SG 1.003, serum sodium 148 mmol/L. What test confirms the cause?', a: 'A water deprivation test followed by desmopressin. If urine concentrates after desmopressin it is central DI; if it does not, nephrogenic DI. ADH level supports the result.' },
  { level: 'tricky', q: 'Why can a patient with SIADH have concentrated urine and low sodium at the same time?', a: 'ADH is inappropriately high, so the kidney keeps water that the body does not need. Water dilutes the serum sodium while the urine remains concentrated.' }
 ],
 related: ['prerenal-renal-postrenal', 'adrenal-axis-electrolytes', 'amenorrhea-infertility-workup'],
 source: 'Endocrine chapter section 5.1; Urinalysis chapter 4.1.'
},
{
 id: 'glucose-ketones', kind: 'pattern', title: 'Glucose and ketones: urine strip, blood gas and potassium',
 summary: 'Glucose and ketones on the strip are the first clue to diabetic ketoacidosis. The gas and potassium decide how sick the patient is.',
 tests: [
  { id: 'urine-dipstick-chem', focus: 'Glucose and ketone pads' },
  { id: 'blood-gas', focus: 'pH, bicarbonate and anion gap' },
  { id: 'potassium', focus: 'Potassium shifts with acidosis and insulin lack' }
 ],
 why: [
  { t: 'No insulin', s: 'glucose rises', c: 'w' },
  { t: 'Fat is broken down', s: 'ketoacids formed', c: 'h' },
  { t: 'Metabolic acidosis', s: 'pH and bicarbonate fall', c: 'w' },
  { t: 'K+ moves out of cells', s: 'serum K normal or high', c: 'b' }
 ],
 compare: [
  ['Diabetic ketoacidosis', 'Glucose and ketones positive', 'Low pH and bicarbonate, high anion gap', 'Normal or high despite total-body depletion'],
  ['Starvation or fasting ketosis', 'Ketones positive, glucose negative', 'Mild or normal', 'Normal'],
  ['Renal glycosuria or SGLT2 inhibitor', 'Glucose positive with normal blood glucose', 'Normal (watch for euglycemic ketoacidosis on SGLT2 inhibitors)', 'Normal']
 ],
 patterns: [
  ['Glucose and ketones positive', 'Diabetic ketoacidosis: check blood ketones and a gas'],
  ['Glucose positive, normal blood glucose', 'Renal glycosuria, SGLT2 inhibitor, Fanconi syndrome']
 ],
 traps: [
  'The nitroprusside pad detects acetoacetate and acetone but not beta-hydroxybutyrate, so it can underestimate ketosis. Blood beta-hydroxybutyrate is more reliable.',
  'Serum potassium may look normal in DKA while total body potassium is low, and it falls quickly once insulin is given.',
  'The acidosis cutoff differs by guideline: ADA 2024 uses pH below 7.3 and/or bicarbonate below 18 mmol/L; UK JBDS uses bicarbonate below 15 mmol/L. Glucose can be near normal in euglycemic DKA (SGLT2 inhibitors).'
 ],
 questions: [
  { level: 'scenario', q: 'Strip: glucose 4+, ketones 3+. What other tests do you want and why?', a: 'Blood glucose, blood beta-hydroxybutyrate, a blood gas (pH, bicarbonate, anion gap) and potassium. The strip suggests DKA but the gas shows acidosis and potassium guides safe insulin treatment.' }
 ],
 related: ['water-balance'],
 source: 'Urinalysis chapter 4.7 and 4.8; Endocrine chapter section 5.5.'
},
{
 id: 'kidney-stones', kind: 'cause-effect', title: 'Kidney stones: crystals, uric acid, calcium and PTH',
 summary: 'Urine pH and crystal type point to the stone, and serum tests find the metabolic cause.',
 tests: [
  { id: 'urine-crystals', focus: 'Crystal shape and the urine pH it appears in' },
  { id: 'uric-acid', focus: 'Raised in uric acid stones and tumor lysis' },
  { id: 'calcium', focus: 'High calcium with calcium stones' },
  { id: 'pth', focus: 'Primary hyperparathyroidism' }
 ],
 why: [
  { t: 'Urine becomes supersaturated', s: 'solute up or volume down', c: 'w' },
  { t: 'pH decides which crystal', s: 'acid or alkaline', c: 'b' },
  { t: 'Crystals aggregate', s: 'stone forms', c: 'h' },
  { t: 'Serum tests find the cause', s: 'calcium, urate, PTH', c: 'b' }
 ],
 compare: [
  ['Calcium oxalate', 'Envelope or dumbbell crystals, any pH', 'Normal', 'May be high', 'High in primary hyperparathyroidism'],
  ['Uric acid', 'Pleomorphic yellow-brown crystals in acidic urine', 'Often high', 'Normal', 'Normal'],
  ['Struvite (infection)', 'Coffin-lid crystals in alkaline urine', 'Normal', 'Normal', 'Normal'],
  ['Cystine', 'Hexagonal crystals in acidic urine', 'Normal', 'Normal', 'Normal']
 ],
 patterns: [
  ['Alkaline urine, coffin-lid crystals, infection', 'Struvite stones from urease-producing bacteria'],
  ['Acidic urine, uric acid crystals, high urate', 'Uric acid stones'],
  ['Calcium stones with high calcium and high PTH', 'Primary hyperparathyroidism']
 ],
 traps: ['Calcium oxalate stones are largely independent of urine pH. Large numbers of oxalate crystals can also signal hyperoxaluria or ethylene glycol poisoning.', 'Crystals in urine do not equal stone type. Stone composition comes from stone analysis, and crystals also appear in healthy people (cystine is always abnormal).'],
 questions: [
  { level: 'scenario', q: 'Urine pH 8, coffin-lid crystals and many white cells. What is the stone and what is the cause?', a: 'Struvite (triple phosphate). Urease-producing bacteria split urea to ammonia, raising the pH. Treat the infection and remove the stone.' }
 ],
 related: [],
 source: 'Urinalysis chapter 4.2 and 5.3; Endocrine chapter 5.3.'
},
{
 id: 'blood-without-rbc', kind: 'differentiator', title: 'Blood on the strip but no red cells: hemoglobin or myoglobin',
 summary: 'The blood pad also reacts with free heme. Plasma color, haptoglobin, LDH, creatinine and potassium tell hemolysis from muscle injury.',
 tests: [
  { id: 'urine-dipstick-chem', focus: 'Blood pad reacts with heme' },
  { id: 'urine-cells', focus: 'No red cells on microscopy' },
  { id: 'haptoglobin-ldh', focus: 'Hemolysis markers' },
  { id: 'creatinine', focus: 'Rises with pigment-induced kidney injury' },
  { id: 'potassium', focus: 'Rises with muscle or red cell breakdown' }
 ],
 why: [
  { t: 'Heme pigment in urine', s: 'strip blood positive', c: 'w' },
  { t: 'No red cells on slide', s: 'pigment, not cells', c: 'b' },
  { t: 'Which pigment?', s: 'hemoglobin or myoglobin', c: 'h' }
 ],
 compare: [
  ['Hemoglobinuria (hemolysis)', 'Positive', 'No red cells', 'Haptoglobin low, LDH high; plasma pink', 'May rise', 'Rises with hemolysis'],
  ['Myoglobinuria (rhabdomyolysis)', 'Positive', 'No red cells', 'Haptoglobin normal; plasma clear; CK very high', 'Rises (AKI)', 'High'],
  ['True hematuria', 'Positive', 'Red cells seen', 'Normal', 'Depends on cause', 'Normal']
 ],
 patterns: [['Blood positive, no red cells on microscopy', 'Hemoglobinuria or myoglobinuria: check haptoglobin, LDH, CK']],
 traps: ['Lysed red cells in dilute or alkaline urine can look like pigment. Compare with a fresh sample, and remember that high vitamin C can cause a false-negative blood pad.'],
 questions: [
  { level: 'scenario', q: 'Cola-colored urine after a marathon, strip blood positive, no red cells. Plasma is clear. What is the pigment and what do you monitor?', a: 'Myoglobin from rhabdomyolysis. Check CK, creatinine and potassium, because myoglobin can cause AKI and hyperkalemia.' }
 ],
 related: ['glomerular-disease', 'consumption-thrombocytopenia', 'hemolysis-or-blood-loss-retic'],
 source: 'Urinalysis chapter 4.4 and 4.11.'
},
{
 id: 'urea-liver-ammonia', kind: 'cause-effect', title: 'Urea is made by the liver: urea, ammonia and INR',
 summary: 'Low urea with high ammonia means the liver cannot detoxify ammonia, a clue that kidney tests alone can miss.',
 tests: [
  { id: 'urea', focus: 'Made in the liver from ammonia' },
  { id: 'amino-ammonia', focus: 'Ammonia accumulates when the urea cycle fails' },
  { id: 'pt-inr', focus: 'Synthetic function' }
 ],
 why: [
  { t: 'Protein breakdown', s: 'ammonia produced', c: 'b' },
  { t: 'Liver urea cycle', s: 'ammonia to urea', c: 'h' },
  { t: 'Kidney excretes urea', s: 'BUN reflects both', c: 'w' }
 ],
 compare: [
  ['Severe liver failure', 'Low', 'High', 'Prolonged'],
  ['Urea cycle disorder', 'Low', 'Very high', 'Normal'],
  ['Kidney failure', 'High', 'Normal', 'Normal']
 ],
 patterns: [['Low urea, high ammonia, prolonged INR', 'Severe liver failure; expect encephalopathy']],
 traps: ['Ammonia correlates poorly with severity of liver failure and is not needed for the diagnosis; use it as supporting evidence. BUN is not just a kidney test. Low urea can reflect liver disease or low protein intake, and a normal BUN does not exclude a pre-renal state in those patients.'],
 questions: [{ level: 'tricky', q: 'Why can severe liver disease make BUN look falsely reassuring?', a: 'The liver makes urea. When urea synthesis falls, BUN is low even if kidney function is poor, so use creatinine or cystatin C to judge filtration.' }],
 related: ['prerenal-renal-postrenal', 'vitamin-k-warfarin', 'liver-synthetic-function', 'b12-folate-macrocytosis'],
 source: 'RFT chapter (urea); LFT chapter section 7.4.'
},
{
 id: 'drug-interference', kind: 'interference', title: 'Drug and sample effects that mislead results',
 summary: 'Vitamin C, rifampin, trimethoprim and light each distort a result without any real disease.',
 tests: [
  { id: 'urine-dipstick-chem', focus: 'Strip pads are chemistry, so they are prone to interference' },
  { id: 'bilirubin', focus: 'Light and drugs change bilirubin' },
  { id: 'creatinine', focus: 'Some drugs raise creatinine without harming the kidney' },
  { id: 'interferences-delta', focus: 'How to catch interference in the lab' }
 ],
 why: [
  { t: 'Unexpected result', s: 'does not fit the patient', c: 'w' },
  { t: 'Check drug and sample history', s: 'light, delay, vitamin C', c: 'h' },
  { t: 'Repeat or use another method', s: 'confirm before reporting', c: 'b' }
 ],
 compare: [
  ['Vitamin C (ascorbic acid)', 'False negatives on the blood, glucose, nitrite and bilirubin pads (not a consistent problem for leukocyte esterase)', 'Can lower bilirubin pad result', '—', 'Check a vitamin C pad or repeat later'],
  ['Rifampin', 'Orange urine (not bilirubin)', 'Raises unconjugated bilirubin; usually settles within about 48 hours; monitor ALT', '—', 'Review drug list'],
  ['Trimethoprim', '—', '—', 'Raises serum creatinine by blocking tubular secretion, without changing true GFR', 'Compare with cystatin C or eGFR trend'],
  ['Light or a delay', 'Bilirubin and urobilinogen break down', 'Falsely low bilirubin', '—', 'Protect from light and test promptly']
 ],
 patterns: [['Unexplained negative pads in a patient taking vitamin C', 'Repeat after stopping vitamin C or use a confirmatory method']],
 traps: ['Rifampin can also cause true hepatotoxicity. Do not dismiss a raised ALT as "just the drug".'],
 questions: [{ level: 'tricky', q: 'Patient on trimethoprim has creatinine 1.4 mg/dL (124 µmol/L), previously 1.0 mg/dL (88 µmol/L). Is the kidney failing?', a: 'Not necessarily. Trimethoprim blocks tubular creatinine secretion, raising serum creatinine without a true GFR fall. Check cystatin C or the trend off the drug.' }],
 related: ['jaundice-triad', 'lipemia-pancreatitis', 'preanalytical-error-chain'],
 source: 'Urinalysis chapter section 4; LFT chapter 6.3; RFT chapter section 9.'
}
]);
