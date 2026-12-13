/* Chemistry > RFT, electrolytes and acid-base, vitamins. Ranges are typical adult values: use your lab’s own. */
(function () {
var R = Lab.mk('rft'), E = Lab.mk('electrolytes'), V = Lab.mk('vitamins');

R('creatinine', 'Creatinine', 'Muscle waste product; the everyday kidney marker. Rises late.',
 [['What it is', '<p>Creatinine comes from creatine and phosphocreatine in muscle at a steady rate. It is filtered by the glomerulus and a little is secreted by the tubule. Production depends on <b>muscle mass</b>, so it is lower in the elderly, women and wasting, higher in muscular people. It only rises clearly after about <b>50% of nephrons are lost</b>.</p>'],
  ['Method and range', '<p><b>Jaffe:</b> creatinine + alkaline picrate gives an orange-red complex (kinetic reading). It also reacts with glucose, ketones, bilirubin and cefoxitin. <b>Enzymatic</b> (creatininase) methods are more specific and preferred. Both are standardized to IDMS.</p>' + Lab.table(['Group', 'mg/dL', 'µmol/L'], [['Men', '0.7 to 1.3', '62 to 115'], ['Women', '0.5 to 1.1', '44 to 97']])],
  ['High, low and next', '<ul><li><b>High:</b> pre-renal (dehydration, heart failure), intrinsic (AKI, glomerulonephritis, CKD), post-renal (obstruction). Also muscle injury, high meat meal, creatine supplements. Trimethoprim and cimetidine block secretion and raise creatinine without lowering true GFR.</li><li><b>Low:</b> low muscle mass, pregnancy, overhydration.</li><li>Next: eGFR, urea, electrolytes, urinalysis, urine albumin/creatinine, ultrasound.</li></ul>']],
 ['Serum or heparin plasma; fasting not essential, but a cooked meat meal raises it a little.', 'Jaffe overestimates in ketoacidosis and with some cephalosporins. Check method before judging a mismatch.', 'Do not draw from an arm with an IV infusion.'],
 [['r', 'Why is creatinine a late marker of kidney disease?', 'About half the nephrons must be lost before it rises beyond the range, because the remaining nephrons compensate.'],
  ['r', 'Name two substances that interfere with the Jaffe method.', 'Glucose, ketones (acetoacetate), bilirubin, cefoxitin.'],
  ['r', 'Why can a body-builder have a high creatinine with normal kidneys?', 'High muscle mass (and creatine supplements) raise production. Use cystatin C or eGFR with care.'],
  ['s', 'Creatinine is normal in a frail 85-year-old woman who looks dehydrated. Why might that mislead you?', 'Low muscle mass means low creatinine production, so real GFR may be much lower than creatinine suggests. Use eGFR or cystatin C.'],
  ['s', 'A patient started trimethoprim and creatinine rose 0.3 mg/dL with normal urea. Explanation?', 'Trimethoprim blocks tubular creatinine secretion, so serum level rises without true GFR loss.']],
 ['gfr-kidney']);

R('urea', 'Urea (BUN)', 'Liver end-product of protein metabolism, handled by the kidney.',
 [['What it is', '<p>The liver turns ammonia from amino-acid breakdown into urea. The kidney filters it and about 40 to 50% is reabsorbed, more when the patient is dehydrated. So urea rises with <b>both</b> kidney problems and dehydration, and is less specific than creatinine. “BUN” reports the nitrogen part only: urea (mg/dL) = BUN × 2.14.</p>'],
  ['Method and range', '<p><b>Urease</b> splits urea into ammonia, which glutamate dehydrogenase uses with <b>NADH</b>; absorbance at <b>340 nm falls</b>. Range: BUN 8 to 20 mg/dL (urea 2.9 to 7.1 mmol/L).</p>'],
  ['High, low and BUN:creatinine', '<ul><li><b>High:</b> pre-renal (dehydration, shock), kidney disease, obstruction, high-protein diet, GI bleeding, steroids, catabolic states.</li><li><b>Low:</b> severe liver failure, malnutrition, overhydration, pregnancy.</li><li><b>BUN:creatinine ratio above 20</b> favors a pre-renal cause or GI bleed; normal (10 to 15) in intrinsic renal disease.</li></ul>']],
 ['Serum or heparin plasma. <b>Avoid sodium fluoride tubes and ammonium heparin</b>: fluoride inhibits urease and ammonium adds ammonia.', 'Avoid delays; bacteria in urine specimens break urea down.'],
 [['r', 'Why is urea less specific than creatinine for kidney function?', 'It is affected by hydration, protein intake, liver function and bleeding, and is partly reabsorbed.'],
  ['r', 'Which anticoagulant tube must not be used for urea?', 'Sodium fluoride (inhibits urease) and ammonium heparin.'],
  ['s', 'Urea very high, creatinine mildly raised, patient on a steroid with black stool. What do you suspect?', 'Upper GI bleed: blood protein is digested to urea, so BUN rises more than creatinine.'],
  ['s', 'Urea is low, ALT high, patient jaundiced. Interpretation?', 'Severe liver failure: the liver cannot make urea. Check ammonia and PT/INR.']],
 ['gfr-kidney']);

R('uric-acid', 'Uric acid', 'Purine end-product; gout and kidney stones.',
 [['What it is', '<p>Uric acid is the final product of purine breakdown (xanthine oxidase). The kidney excretes it. Excess crystallizes as monosodium urate in joints (gout) or as stones.</p>'],
  ['Method and range', '<p><b>Uricase</b> converts uric acid to allantoin and hydrogen peroxide, which reacts in the Trinder chemistry to give a colored product. Overall 3.0 to 7.0 mg/dL (178 to 416 µmol/L). Many labs report by sex: men about 3.5 to 7.2 mg/dL (210 to 430 µmol/L), women about 2.6 to 6.0 mg/dL (155 to 357 µmol/L; some use 2.4 to 6.0), so use your lab range.</p>'],
  ['High and low', '<ul><li><b>High:</b> gout, CKD, high-purine diet, alcohol, diuretics (thiazides), tumor lysis, psoriasis, leukemia, preeclampsia, lead.</li><li><b>Low:</b> allopurinol, SIADH, Fanconi syndrome, Wilson disease, severe liver disease.</li><li>A normal level during an acute gout attack does not exclude gout; diagnosis is by crystals in joint fluid.</li></ul>']],
 ['Serum or heparin plasma; separate promptly.', '<b>Ascorbic acid (vitamin C)</b> interferes with peroxidase-coupled methods and gives falsely low results.', 'Keep refrigerated if delayed; cold urine can precipitate urate (warm to dissolve).'],
 [['r', 'What is the end product of purine metabolism in humans?', 'Uric acid.'],
  ['r', 'Name two drugs or conditions that cause high uric acid.', 'Thiazide diuretics, CKD, tumor lysis, alcohol, leukemia.'],
  ['s', 'A patient has a swollen big toe and normal serum uric acid. Does this rule out gout?', 'No. Levels can be normal in an attack. Confirm with needle-shaped negatively birefringent urate crystals in synovial fluid.'],
  ['s', 'Uric acid is unexpectedly low in a patient taking high-dose vitamin C. Cause?', 'Ascorbic acid interference with the peroxidase step, not true deficiency.']],
 []);

R('cystatin-egfr', 'Cystatin C, eGFR and CKD staging', 'Better estimates of filtration, and how kidney disease is staged.',
 [['What they are', '<p><b>eGFR</b> is a calculation from serum creatinine (or cystatin C), age and sex (CKD-EPI 2021, no race term). <b>Cystatin C</b> is a small protein made by all nucleated cells at a constant rate, freely filtered and not secreted, so muscle mass hardly matters. Range about 0.6 to 1.0 mg/L in healthy adults under 60 (some labs print up to about 1.15; it rises with age and varies by assay). Measured by immunoassay (nephelometry/turbidimetry). Thyroid disease, steroids, inflammation, obesity and smoking affect it.</p>'],
  ['Staging', Lab.table(['Stage', 'eGFR mL/min/1.73 m²'], [['G1', '90 or more (with damage markers)'], ['G2', '60 to 89'], ['G3a / G3b', '45 to 59 / 30 to 44'], ['G4', '15 to 29'], ['G5', 'Below 15 (kidney failure)']]) + '<p>CKD means eGFR below 60 or kidney damage (e.g. albuminuria) for <b>at least 3 months</b>. Albuminuria: A1 below 30 mg/g, A2 30 to 300, A3 above 300 (urine albumin/creatinine ratio).</p>'],
  ['Clearance', '<p>Creatinine clearance = (urine creatinine × urine volume per minute) ÷ plasma creatinine. Needs a complete 24 h urine; incomplete collections underestimate it.</p>']],
 ['For 24 h urine: discard the first morning void, collect all urine for 24 h including the next morning’s first void, keep cool, mix and measure total volume.', 'Draw the blood sample during the collection day for matching creatinine.', 'Reject incomplete or unlabeled 24 h collections.'],
 [['r', 'Why is cystatin C useful when creatinine misleads?', 'It is independent of muscle mass, diet and sex, so it helps in the elderly, amputees and muscle disease.'],
  ['r', 'What eGFR defines stage G3a?', '45 to 59 mL/min/1.73 m².'],
  ['r', 'How long must abnormalities last to call it chronic kidney disease?', 'At least 3 months.'],
  ['s', 'A patient delivers a 24 h urine of 900 mL with a note that two voids were missed. What do you do?', 'Reject or flag it. Incomplete collections give falsely low clearance. Ask for a repeat collection, or use eGFR.'],
  ['s', 'Which test combination is used to stage and risk-rate CKD?', 'eGFR (G stage) plus urine albumin/creatinine ratio (A stage).']],
 ['gfr-kidney']);

E('sodium', 'Sodium', 'Main extracellular cation; reflects water balance more than salt.',
 [['What it is', '<p>Sodium (136 to 145 mmol/L) mostly tells you about <b>water</b> balance. ADH, thirst, aldosterone and the kidney keep it tight.</p>'],
  ['Method', '<p>Ion-selective electrodes (ISE). <b>Indirect ISE</b> dilutes the sample, so very high lipids or protein displace plasma water and cause <b>pseudohyponatremia</b>; direct ISE (blood gas analyzers) does not.</p>'],
  ['Low and high', '<ul><li><b>Hyponatremia</b>: classify by volume and osmolality. SIADH, diuretics, heart failure, cirrhosis, hypothyroidism, adrenal insufficiency, vomiting. Hyperglycemia lowers sodium by about 1.6 mmol/L per 100 mg/dL glucose above normal (water shifts out of cells). Correcting too fast risks osmotic demyelination.</li><li><b>Hypernatremia</b>: water loss or low intake, diabetes insipidus, hypertonic saline.</li></ul>']],
 ['Serum or lithium-heparin plasma. Do not use sodium-heparin tubes (adds sodium).', 'Avoid drawing above an IV line (dilution or contamination).', 'Critical values commonly below 120 or above 160 mmol/L; follow your lab’s list.'],
 [['r', 'What causes pseudohyponatremia?', 'Very high lipid or protein with indirect ISE, because the sample is diluted and solids displace plasma water.'],
  ['r', 'Why is a sodium-heparin tube unsuitable for sodium?', 'It adds sodium to the sample, giving falsely high results.'],
  ['s', 'Sodium 118, urine osmolality high, urine sodium above 30, patient euvolemic and has lung cancer. Think?', 'SIADH. Confirm low serum osmolality, exclude thyroid, adrenal, renal causes.'],
  ['s', 'Sodium 165 with large volumes of dilute urine. Think?', 'Diabetes insipidus. Water deprivation test, then desmopressin to split cranial from nephrogenic.']],
 ['acid-base']);

E('potassium', 'Potassium', 'Main intracellular cation; dangerous at both extremes. Prone to pre-analytical error.',
 [['What it is', '<p>Potassium (3.5 to 5.0 mmol/L) controls heart and muscle excitability. Insulin, adrenaline and alkalosis push it into cells; acidosis pushes it out. Aldosterone makes the kidney excrete it.</p>'],
  ['Method', '<p>ISE (indirect or direct).</p>'],
  ['High and low', '<ul><li><b>High:</b> CKD/AKI, hemolysis (false), acidosis, Addison, ACE inhibitors/ARBs, potassium-sparing diuretics, tissue breakdown, delayed separation. ECG: peaked T waves, wide QRS.</li><li><b>Low:</b> vomiting, diarrhea, diuretics, hyperaldosteronism, insulin, alkalosis, low magnesium. ECG: flat T waves, U waves, arrhythmia.</li></ul><div class="note">If potassium is unexpectedly high in a well patient, check the hemolysis index first.</div>']],
 ['<b>Hemolysis</b> falsely raises K (red cells hold about 20 times more). Reject or comment per policy.', 'Spin and separate within 1 to 2 hours. <b>Do not refrigerate whole blood</b>: cold stops the Na/K pump and K leaks out. Very high WBC or platelets (thrombocytosis) also raise serum K (pseudohyperkalemia); use heparin plasma.', '<b>EDTA contamination</b> (wrong order of draw) gives high K with very low calcium, ALP and magnesium.', 'Fist clenching and a prolonged tourniquet raise K by 1 to 2 mmol/L.', 'Critical values commonly above 6.0 and below 2.5 mmol/L.'],
 [['r', 'Why must whole blood for potassium not be refrigerated?', 'Cold inhibits the Na/K ATPase, so potassium leaks out of the cells and the result rises.'],
  ['r', 'Give three pre-analytical causes of falsely high potassium.', 'Hemolysis, delayed separation or cold storage, fist clenching/prolonged tourniquet, EDTA contamination, marked leukocytosis or thrombocytosis.'],
  ['s', 'K is 7.2, calcium 0.9 mmol/L, ALP very low, patient well. What happened and what do you do?', 'EDTA contamination pattern. Report as invalid and recollect; review the order of draw.'],
  ['s', 'K is 2.4 in a patient with refractory hypokalemia despite replacement. What else do you check?', 'Magnesium (low Mg prevents K correction), plus ECG and cause (diuretics, vomiting).']],
 ['acid-base']);

E('chloride-bicarb', 'Chloride, bicarbonate and anion gap', 'The acid-base clue set from the routine panel.',
 [['What they are', '<p>Chloride (98 to 106 mmol/L) follows sodium and moves opposite to bicarbonate. Bicarbonate (total CO₂, 23 to 28 mmol/L) is the main buffer. <b>Anion gap = Na − (Cl + HCO₃)</b>, normally 7 to 13 mmol/L (without potassium).</p>'],
  ['Method', '<p>Chloride by ISE. Bicarbonate by enzymatic method: PEP carboxylase reaction coupled to NADH (read at 340 nm).</p>'],
  ['Meaning', '<ul><li><b>High anion gap acidosis</b> (MUDPILES): methanol, uremia, DKA, propylene glycol, isoniazid/iron, lactate, ethylene glycol, salicylates.</li><li><b>Normal gap (hyperchloremic):</b> diarrhea, renal tubular acidosis, saline infusion.</li><li>Low gap: low albumin, myeloma, lithium, bromide.</li></ul>']],
 ['<b>Bicarbonate falls if the tube is underfilled or left uncapped</b> (CO₂ escapes) or delayed. Keep tubes capped and full.', 'Bromide and iodide can falsely raise chloride in some methods.', 'Serum or heparin plasma; analyze promptly.'],
 [['r', 'Write the anion gap formula and its normal range.', 'Na − (Cl + HCO₃); about 7 to 13 mmol/L.'],
  ['r', 'Why can bicarbonate read falsely low?', 'CO₂ is lost from underfilled or uncapped tubes and from delays.'],
  ['s', 'Low bicarbonate, high anion gap, glucose 520 and positive ketones. Diagnosis?', 'Diabetic ketoacidosis. Check beta-hydroxybutyrate, potassium, blood gas.'],
  ['s', 'Low bicarbonate with normal gap after severe diarrhea. Type of acidosis?', 'Normal anion gap (hyperchloremic) metabolic acidosis from bicarbonate loss.']],
 ['acid-base']);

E('calcium', 'Calcium', 'Total, ionized and corrected calcium; watch the tube and the albumin.',
 [['What it is', '<p>About half of circulating calcium is bound to albumin and half is free (<b>ionized</b>, the active fraction). PTH, vitamin D and calcitonin control it.</p>'],
  ['Method and range', '<p>Colorimetric: <b>o-cresolphthalein complexone</b> or arsenazo III. Total 8.6 to 10.2 mg/dL (2.15 to 2.55 mmol/L); ionized 1.16 to 1.31 mmol/L by ion-selective electrode. <b>Corrected Ca = measured + 0.8 × (4.0 − albumin g/dL)</b>.</p>'],
  ['High and low', Lab.table(['', 'Causes'], [['High', 'Primary hyperparathyroidism, malignancy (PTHrP, bone mets), vitamin D toxicity, thiazides, granulomatous disease, immobilization'], ['Low', 'Hypoparathyroidism, vitamin D deficiency, CKD, low magnesium, pancreatitis, low albumin (total only)']]) + '<p>Symptoms of high: stones, bones, groans, moans. Low: tetany, perioral tingling, Chvostek and Trousseau signs.</p>']],
 ['Serum or heparin plasma. <b>EDTA contamination</b> falsely lowers calcium (chelation). Avoid prolonged tourniquet use and fist pumping (raises total Ca).', 'Ionized calcium: anaerobic collection (heparinized syringe or gel tube, full, capped); exposure to air lets CO₂ escape, pH rise and ionized Ca fall.', 'Analyze ionized Ca promptly or keep on ice.'],
 [['r', 'Write the albumin correction for calcium.', 'Corrected Ca = measured Ca + 0.8 × (4.0 − albumin in g/dL).'],
  ['r', 'Which calcium fraction is physiologically active?', 'Ionized (free) calcium.'],
  ['r', 'Why does EDTA contamination lower calcium?', 'EDTA chelates calcium.'],
  ['s', 'High calcium, high PTH, low phosphate. Diagnosis?', 'Primary hyperparathyroidism.'],
  ['s', 'High calcium, low PTH, high PTHrP. Diagnosis?', 'Malignancy-related hypercalcemia (humoral).']],
 ['calcium-homeostasis']);

E('phosphate-magnesium', 'Phosphate and magnesium', 'Linked to calcium, kidney and vitamin D. Both rise in hemolysis.',
 [['What they are', '<p><b>Phosphate</b> (3.0 to 4.5 mg/dL; 0.97 to 1.45 mmol/L; higher in children) is kidney-regulated by PTH and vitamin D. <b>Magnesium</b> (1.6 to 2.6 mg/dL; 0.66 to 1.07 mmol/L) is needed for PTH release, potassium handling and ATP-using enzymes.</p>'],
  ['Methods', '<p>Phosphate: <b>ammonium molybdate</b> forms a phosphomolybdate complex (UV read). Magnesium: xylidyl blue or calmagite dye complex.</p>'],
  ['High and low', '<ul><li><b>Phosphate high:</b> CKD, hypoparathyroidism, vitamin D excess, rhabdomyolysis, tumor lysis. <b>Low:</b> hyperparathyroidism, vitamin D deficiency, refeeding, alcoholism, insulin/DKA treatment.</li><li><b>Mg low:</b> alcohol, PPIs, diuretics, diarrhea; causes refractory low K and Ca. <b>Mg high:</b> renal failure, antacids/laxatives, magnesium sulfate therapy.</li></ul>']],
 ['<b>Hemolysis falsely raises</b> phosphate and magnesium (high intracellular levels). Delayed separation raises phosphate.', 'Serum or heparin plasma; EDTA, citrate and oxalate invalid for Mg.', 'Fasting preferred for phosphate (post-meal drop; diurnal variation, lowest late morning).'],
 [['r', 'Why does hemolysis raise phosphate and magnesium?', 'Both are concentrated inside red cells.'],
  ['r', 'Which electrolyte problems are refractory until magnesium is corrected?', 'Hypokalemia and hypocalcemia.'],
  ['s', 'CKD patient with high phosphate, low calcium, high PTH. Which type of hyperparathyroidism?', 'Secondary (renal) hyperparathyroidism.'],
  ['s', 'An alcoholic admitted with persistently low potassium and calcium despite replacement. What do you check?', 'Magnesium (and phosphate); replace magnesium.']],
 ['calcium-homeostasis']);

E('pth', 'PTH (parathyroid hormone)', 'The calcium regulator; fast half-life and strict handling.',
 [['What it is', '<p>PTH is released when calcium falls. It raises calcium (bone, kidney, active vitamin D) and lowers phosphate. Half-life only 2 to 5 minutes.</p>'],
  ['Method and range', '<p>Intact PTH by <b>sandwich immunoassay</b>, about 10 to 65 pg/mL.</p>'],
  ['Pattern table', Lab.table(['Condition', 'Calcium', 'Phosphate', 'PTH'], [['Primary hyperparathyroidism', 'High', 'Low', 'High or inappropriately normal'], ['Secondary (vit D deficiency)', 'Low/normal', 'Low', 'High'], ['Secondary (CKD)', 'Low/normal', 'High', 'High'], ['Hypoparathyroidism', 'Low', 'High', 'Low'], ['PTHrP cancer / vitamin D toxicity', 'High', 'Variable', 'Low']])]],
 ['EDTA plasma is often preferred (more stable); follow the kit. Separate and freeze if not run quickly.', 'Interpret with a simultaneous calcium.', 'Biotin can interfere with sandwich immunoassays.'],
 [['r', 'What is the half-life of PTH and what does it mean for collection?', '2 to 5 minutes; process promptly and stabilize or freeze.'],
  ['s', 'High calcium with a high-normal PTH. Why is that still abnormal?', 'PTH should be suppressed by high calcium, so a normal or high PTH is inappropriate and suggests primary hyperparathyroidism.']],
 ['calcium-homeostasis']);

E('blood-gas', 'Blood gases and acid-base', 'The interview classic: read pH, PaCO₂ and HCO₃ together.',
 [['Normal values', Lab.table(['Test', 'Arterial'], [['pH', '7.38 to 7.44 (7.35 to 7.45 is the usual teaching range)'], ['PaCO₂', '38 to 42 mmHg (35 to 45 is the usual teaching range)'], ['HCO₃⁻', '23 to 26 mmol/L'], ['PaO₂', '75 to 100 mmHg (room air)']])],
  ['Method', '<p>Electrodes: pH (glass), pCO₂ (Severinghaus), pO₂ (Clark). Bicarbonate is calculated by Henderson-Hasselbalch.</p>'],
  ['Reading it', Lab.table(['pH', 'PaCO₂', 'HCO₃', 'Diagnosis'], [['Low', 'High', 'Normal', 'Respiratory acidosis'], ['Low', 'Normal/low', 'Low', 'Metabolic acidosis'], ['High', 'Low', 'Normal', 'Respiratory alkalosis'], ['High', 'Normal/high', 'High', 'Metabolic alkalosis']]) + '<p>Expected compensation in metabolic acidosis (Winter): PaCO₂ = 1.5 × HCO₃ + 8 (± 2). Then calculate the anion gap.</p>']],
 ['<b>Arterial sample in a heparin syringe</b> (balanced or lyophilized heparin; liquid heparin dilutes and lowers pCO₂).', '<b>Expel all air bubbles</b> and cap immediately: air raises pO₂ toward 150 and lowers pCO₂.', 'Mix gently; analyze within 15 minutes at room temperature, or within 30 minutes on ice for glass/plastic as per policy.', 'Record FiO₂, temperature and site; Allen test before radial puncture.', 'Venous gas is acceptable for pH and pCO₂ trends; not for oxygenation.'],
 [['r', 'Why must air bubbles be removed from a blood gas syringe?', 'Air equilibrates with the sample, raising pO₂ and lowering pCO₂.'],
  ['r', 'What is the Winter formula?', 'Expected PaCO₂ = 1.5 × HCO₃ + 8 (± 2) in metabolic acidosis.'],
  ['s', 'pH 7.28, PaCO₂ 28, HCO₃ 13. Interpretation?', 'Metabolic acidosis with respiratory compensation. Expected PaCO₂ = 1.5×13+8 = 27.5, so appropriately compensated.'],
  ['s', 'pH 7.30, PaCO₂ 62, HCO₃ 29 in a COPD patient. Interpretation?', 'Chronic respiratory acidosis with partial metabolic compensation.'],
  ['s', 'The sample sat 90 minutes at room temperature before analysis. Effect?', 'Cells keep consuming oxygen and making CO₂ and lactate: pO₂ and pH fall, pCO₂ rises. Reject or comment.']],
 ['acid-base']);

V('vitamin-d', 'Vitamin D (25-hydroxy)', 'The storage form of vitamin D: link to calcium, PTH and bones.',
 [['What it is', '<p>Skin and diet supply D₃/D₂. The liver makes <b>25-OH vitamin D</b> (storage form, half-life about 2 to 3 weeks); the kidney makes active <b>1,25-(OH)₂ D</b> (half-life hours). 25-OH D is the test of status. 1,25 is only measured in kidney disease, granulomatous disease and some phosphate disorders.</p>'],
  ['Method and ranges', '<p>Immunoassay (routine) or LC-MS/MS (reference). Reference range 30 to 60 ng/mL (ABIM). Common interpretation: below 20 ng/mL deficient, 20 to 30 insufficient, 30 to 100 sufficient, above 100 to 150 risk of toxicity. Guidelines differ.</p>'],
  ['Meaning', '<ul><li><b>Low:</b> little sun, dark skin, malabsorption, liver or kidney disease, obesity, some anticonvulsants. Causes rickets (children), osteomalacia, secondary hyperparathyroidism (PTH high, calcium low-normal, ALP high).</li><li><b>High:</b> over-supplementation, causing hypercalcemia (PTH low).</li></ul>']],
 ['Serum or heparin plasma; fasting not required.', 'Stable for days; protect from prolonged light if reported by kit insert.', 'Assays differ in D₂ versus D₃ recovery; note supplement type.'],
 [['r', 'Which form of vitamin D is measured to assess status and why?', '25-OH vitamin D, because it is the stable storage form (long half-life). 1,25 is short-lived and tightly regulated.'],
  ['s', 'Low 25-OH D, low-normal calcium, high PTH, high ALP. What is the picture?', 'Vitamin D deficiency with secondary hyperparathyroidism and osteomalacia.'],
  ['s', 'High calcium, low PTH, 25-OH D 180 ng/mL. Cause?', 'Vitamin D toxicity.']],
 ['calcium-homeostasis']);

V('b12', 'Vitamin B12 (cobalamin)', 'Macrocytic anemia and neuropathy; confirm with MMA and homocysteine.',
 [['What it is', '<p>B12 is absorbed in the ileum bound to <b>intrinsic factor</b> from stomach parietal cells. It is needed for DNA synthesis and myelin. Stores last years, so deficiency is slow.</p>'],
  ['Method and range', '<p>Competitive immunoassay. About 200 to 800 pg/mL (148 to 590 pmol/L). Borderline (200 to 300): confirm with <b>methylmalonic acid (MMA)</b> and homocysteine.</p>'],
  ['Causes and clues', '<ul><li>Pernicious anemia (anti-intrinsic factor, anti-parietal cell antibodies), gastrectomy, ileal disease/resection, vegan diet, metformin, PPIs, fish tapeworm.</li><li>Macrocytic anemia (MCV high), hypersegmented neutrophils, low retics, neuropathy.</li><li><b>B12 deficiency: MMA and homocysteine high. Folate deficiency: homocysteine high, MMA normal.</b></li></ul>' + Lab.flow([{ t: 'B12 or folate low', s: 'DNA synthesis slow', c: 'w' }, { t: 'Megaloblastic cells', s: 'big, immature', c: 'b' }, { t: 'Macrocytic anemia', s: 'MCV high', c: 'h' }], 3)]],
 ['Serum; fasting sample preferred (recent supplements or meals).', '<b>Protect from light.</b>', 'High-dose <b>biotin</b> can interfere with immunoassays.', 'Do not start B12 before drawing the sample for investigation.'],
 [['r', 'Where is B12 absorbed and what does it need?', 'Terminal ileum, bound to intrinsic factor from the stomach.'],
  ['r', 'How do you tell B12 from folate deficiency biochemically?', 'MMA is raised only in B12 deficiency; homocysteine is high in both.'],
  ['s', 'MCV 112, neuropathy, B12 220 pg/mL. Next steps?', 'MMA and homocysteine, intrinsic factor and parietal-cell antibodies, check folate.'],
  ['s', 'A patient is a long-term vegan on metformin with a normal Hb but low B12. Concern?', 'Early deficiency can cause neuropathy without anemia. Treat and monitor.']],
 ['b12-folate']);

V('folate', 'Folate', 'Serum folate versus red-cell folate; pregnancy and neural tube defects.',
 [['What it is', '<p>Folate is needed for DNA synthesis. Dietary stores last weeks to months. Deficiency gives macrocytic (megaloblastic) anemia; in pregnancy it raises the risk of neural tube defects.</p>'],
  ['Method and range', '<p>Competitive immunoassay. Serum 1.8 to 9.0 ng/mL (4 to 20 nmol/L). <b>Red-cell folate</b> reflects stores over months and is less affected by a recent meal.</p>'],
  ['Causes', '<ul><li>Poor diet, alcohol, malabsorption (celiac disease), pregnancy, hemolysis (increased use), methotrexate, phenytoin, trimethoprim.</li></ul>']],
 ['<b>Hemolysis falsely raises serum folate</b> (red cells hold about 30 times more).', '<b>Protect from light</b>; separate quickly and freeze if delayed. A meal just before sampling raises serum folate.', 'Red-cell folate needs EDTA whole blood (hemolysate with ascorbic acid).'],
 [['r', 'Why can hemolysis falsely raise serum folate?', 'Red cells have far more folate than serum.'],
  ['r', 'Why measure red-cell folate?', 'It reflects long-term status and is not affected by a recent meal.'],
  ['s', 'Macrocytic anemia, normal B12, low folate, patient is a heavy drinker. Explanation?', 'Alcohol-related folate deficiency (poor intake and impaired absorption). Replace folate (after excluding B12 deficiency).']],
 ['b12-folate']);

})();
