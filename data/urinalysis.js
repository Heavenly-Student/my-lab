/* Urinalysis: collection, physical and chemical exam, and microscopy. */
(function () {
var D = Lab.mk('urine-dipstick'), M = Lab.mk('urine-microscopy');

D('urine-collection', 'Urine collection and rejection', 'Specimen types and when to reject.',
 [['Types', Lab.table(['Type', 'Use'], [['Random', 'Routine screening'], ['First morning', 'Most concentrated; best for pregnancy tests, protein, nitrite, microscopy'], ['Midstream clean catch', 'Culture and routine: clean the area first, discard the first part, catch the middle'], ['24 hour', 'Quantitative tests (creatinine, protein, metanephrines); discard the first void and collect all after, including the last void at 24 h'], ['Catheter / suprapubic', 'Sterile specimens for culture']])],
  ['Why timing matters', '<p>Urine left at room temperature: bacteria multiply (nitrite up, pH up, glucose down), cells and casts disintegrate, urea breaks down to ammonia, bilirubin and urobilinogen oxidize in light. Analyze within <b>2 hours</b> or refrigerate (up to 24 hours); warm to room temperature before the dipstick.</p>']],
 ['<b>Reject:</b> unlabeled or mislabeled containers, unrefrigerated specimens over 2 hours, contaminated (feces, menstrual blood, creams), insufficient volume, wrong container (non-sterile for culture).', 'Preservatives: boric acid for culture (up to 48 h), acid (HCl) for catecholamines and some 24 h tests; follow the test list.', 'Patient instructions: wash hands, clean the genital area, midstream; avoid collecting during menses.', 'Protect from light (bilirubin and urobilinogen).'],
 [['r', 'What is the time limit for unpreserved urine?', 'Two hours at room temperature, or refrigerate for up to 24 hours.'],
  ['r', 'Why is first morning urine preferred?', 'It is the most concentrated, increasing detection of protein, nitrite, casts and hCG.'],
  ['s', 'A urine for routine analysis arrives 5 hours after collection at room temperature. What do you do?', 'Reject and request a new sample; bacteria growth, cell lysis and pH change make results invalid.'],
  ['s', 'How do you instruct a patient for a 24 hour collection?', 'Discard the first morning void, collect every void for 24 hours including the first morning void the next day, keep cool and bring it all.']],
 ['urine-formation']);

D('urine-physical', 'Physical exam: color, clarity, odor, specific gravity', 'What the appearance tells you.',
 [['Color and clarity', Lab.table(['Appearance', 'Think of'], [['Pale yellow', 'Normal (urochrome)'], ['Dark yellow/amber, foamy yellow', 'Concentrated, bilirubin'], ['Red/pink', 'Blood (RBCs), hemoglobin, myoglobin, beets, menses'], ['Brown/black', 'Old blood, bilirubin, melanin, myoglobin, metronidazole'], ['Blue-green', 'Pseudomonas infection, dyes, propofol'], ['Cloudy', 'Phosphates (alkaline), urates (acid), WBCs, bacteria, mucus, lipids']]) + '<p>Add acid to clear phosphates; warming dissolves urates.</p>'],
  ['Specific gravity (SG)', '<p>Normal 1.002 to 1.030. Measured by refractometer (reference) or the dipstick (pKa change of a polyelectrolyte with ionic strength). <b>Isosthenuria</b> (about 1.010) means the kidney cannot concentrate or dilute, as in tubular damage. High SG: dehydration, glucose, protein, contrast media. Low SG: diabetes insipidus, overhydration.</p>']],
 ['Observe color and clarity in good light on a well-mixed sample; note odor only if unusual (fruity: ketones; ammonia: old sample; maple syrup: MSUD).', 'Refractometer: calibrate with distilled water (SG 1.000).'],
 [['r', 'What does fixed specific gravity of 1.010 suggest?', 'Isosthenuria: loss of concentrating ability, as in chronic kidney disease or tubular damage.'],
  ['s', 'Red urine with no RBCs under the microscope and a positive blood dipstick. Meaning?', 'Hemoglobinuria or myoglobinuria. Check plasma color (pink = hemolysis), CK for rhabdomyolysis.'],
  ['s', 'Cloudy white urine that clears when you add acid. Likely?', 'Amorphous phosphates (alkaline urine).']],
 ['urine-formation']);

D('urine-dipstick-chem', 'Dipstick chemistry and interferences', 'Each pad: principle, meaning and traps.',
 [['The pads', Lab.table(['Pad', 'Principle', 'Notes'], [['pH', 'Double indicator', 'Normal 4.5 to 8; alkaline in old samples, UTI (urease), vegetarians'], ['Protein', 'Protein error of indicators (mostly albumin)', 'Misses Bence Jones and low albumin; use ACR for microalbumin'], ['Glucose', 'Glucose oxidase-peroxidase', 'Positive above the renal threshold (about 180 mg/dL); vitamin C gives false negatives'], ['Ketones', 'Nitroprusside', 'Detects acetoacetate (and acetone), not beta-hydroxybutyrate'], ['Blood', 'Pseudoperoxidase of heme', 'Positive for RBCs, hemoglobin and myoglobin; vitamin C false negative'], ['Bilirubin', 'Diazo reaction', 'Conjugated only; light degrades it; vitamin C false negative'], ['Urobilinogen', 'Ehrlich (or diazo)', 'Raised in hemolysis, absent in obstruction'], ['Nitrite', 'Griess reaction', 'Needs bacteria that reduce nitrate and about 4 h in bladder; not all organisms; high vitamin C can cause false negatives'], ['Leukocyte esterase', 'Esterase from granulocytes', 'Pyuria even if cells have lysed; false negatives with high glucose, protein or specific gravity, alkaline urine and some antibiotics (strip dependent)'], ['SG', 'Polyelectrolyte pKa shift', 'Alkaline urine can read low']])],
  ['Common interferences', '<ul><li>Vitamin C: false negatives for glucose, blood, nitrite, bilirubin.</li><li>Dipping too long or pads touching: reagent washout; reading too early or late: wrong colors.</li><li>Expired strips or an open container left uncapped.</li><li>Bleach or detergent contamination; highly colored urine (phenazopyridine) obscures pads.</li></ul>']],
 ['Dip the strip fully and remove at once; blot the edge; read each pad at the exact time on the vial.', 'Check strip expiry, keep the vial closed with the desiccant, store at room temperature.', 'Run positive and negative urine controls each day.', 'Confirm a positive protein with sulfosalicylic acid if indicated; confirm bilirubin with the Ictotest.'],
 [['r', 'What does the ketone pad detect?', 'Acetoacetate (and acetone), not beta-hydroxybutyrate.'],
  ['r', 'Which dipstick results can vitamin C make falsely negative?', 'Glucose, blood, nitrite, bilirubin.'],
  ['r', 'What is the principle of the nitrite pad?', 'Griess reaction: bacteria convert nitrate to nitrite, which forms a pink azo dye.'],
  ['s', 'Leukocyte esterase positive, nitrite negative, symptoms of UTI. What do you do?', 'Do microscopy and culture. Not all uropathogens reduce nitrate (Enterococcus, Pseudomonas), and nitrite needs time in bladder.'],
  ['s', 'Dipstick protein negative but the patient has myeloma. Why?', 'The strip detects albumin; Bence Jones proteins are missed. Use sulfosalicylic acid or electrophoresis.']],
 ['urine-formation']);

M('urine-cells', 'Urine microscopy: cells', 'RBCs, WBCs and epithelial cells, and what each means.',
 [['Cells', Lab.table(['Cell', 'Appearance', 'Meaning'], [['RBC', 'Small biconcave discs; dysmorphic with acanthocytes in glomerular disease', 'Bleeding; dysmorphic RBCs and RBC casts point to glomerular origin'], ['WBC (neutrophils)', 'Granular, 10 to 14 µm; glitter cells in dilute urine', 'Infection or inflammation (UTI, pyelonephritis, interstitial nephritis with eosinophils)'], ['Squamous epithelial', 'Large flat with small nucleus', 'Contamination from the urethra/vagina; many means poor collection'], ['Transitional', 'Round or caudate, from bladder', 'Normal in small numbers; atypical forms need cytology'], ['Renal tubular epithelial', 'Round, eccentric nucleus, slightly larger than WBC', 'Tubular injury (ATN, rejection)'], ['Oval fat bodies', 'Fat-laden cells with Maltese crosses under polarized light', 'Nephrotic syndrome']])],
  ['Technique', '<p>Centrifuge 10 to 12 mL at about 400 g for 5 minutes, discard supernatant, resuspend sediment in about 0.5 mL, examine under low power (casts) and high power (cells). Report per low-power field (casts) and per high-power field (cells).</p>']],
 ['Use fresh, well-mixed urine; standardize volume and speed. Stain (Sternheimer-Malbin) helps identify cells.', 'Do not refrigerate without warming before microscopy (crystals can form).'],
 [['r', 'What does a large number of squamous epithelial cells indicate?', 'Contamination, so the sample is not a good midstream specimen.'],
  ['r', 'What are oval fat bodies and when do they appear?', 'Tubular cells filled with fat; seen in nephrotic syndrome with Maltese crosses under polarized light.'],
  ['s', 'Dysmorphic RBCs and RBC casts in the sediment. Source of bleeding?', 'Glomerular (glomerulonephritis).'],
  ['s', 'Urine with WBCs, WBC casts and no bacteria on Gram stain. Think?', 'Pyelonephritis or interstitial nephritis; culture and clinical correlation.']],
 ['cast-formation']);

M('urine-casts', 'Casts', 'Formed in the distal tubule and collecting duct; each type has a meaning.',
 [['How casts form', '<p>Tamm-Horsfall protein gels in the tubule when urine is concentrated, acidic and slow-flowing, and traps whatever is in the lumen. The cast keeps the shape of the tubule, so casts always come from the kidney.</p>'],
  ['Types', Lab.table(['Cast', 'Appearance', 'Meaning'], [['Hyaline', 'Colorless, low refractive index', 'Normal in small numbers; exercise, dehydration, diuretics'], ['RBC', 'Red/orange with intact cells', 'Glomerulonephritis, vasculitis'], ['WBC', 'Cells with nuclei', 'Pyelonephritis, interstitial nephritis'], ['Epithelial', 'Tubular cells embedded', 'Tubular injury (ATN)'], ['Granular', 'Coarse or fine granules', 'Nonspecific, tubular damage or stasis'], ['Waxy', 'Dense, yellow, sharp edges, cracks', 'Advanced chronic kidney disease'], ['Fatty', 'Lipid droplets, Maltese crosses', 'Nephrotic syndrome'], ['Broad', 'Very wide', 'Severe stasis, advanced CKD']])]],
 ['Scan the whole coverslip under low power (10x) because casts collect at the edges; confirm under high power (40x).', 'Reduce the condenser light to see hyaline casts; use phase contrast if available.'],
 [['r', 'Which protein forms the matrix of casts?', 'Tamm-Horsfall (uromodulin).'],
  ['r', 'Which cast indicates glomerulonephritis?', 'RBC casts.'],
  ['r', 'Which cast shows advanced chronic kidney disease?', 'Waxy (and broad) casts.'],
  ['s', 'Many hyaline casts in a runner after a race with normal creatinine. Concern?', 'No. Hyaline casts are normal after exercise and with dehydration.'],
  ['s', 'Muddy-brown granular casts with tubular epithelial cells in an ICU patient. Think?', 'Acute tubular necrosis (AKI).']],
 ['cast-formation']);

M('urine-crystals', 'Crystals', 'pH decides which crystals appear; a few are always abnormal.',
 [['By urine pH', Lab.table(['', 'Crystals'], [['Acid urine', 'Uric acid (rhombic, yellow-brown), amorphous urates (pink powder)'], ['Any pH (most often acid to neutral)', 'Calcium oxalate: dihydrate (envelope), monohydrate (dumbbell). Large numbers: hyperoxaluria, ethylene glycol poisoning or stone disease'], ['Alkaline urine', 'Triple phosphate (“coffin lid”), amorphous phosphates, ammonium biurate (thorny apple), calcium carbonate'], ['Always abnormal', 'Cystine (hexagonal plates, cystinuria), tyrosine (fine needles), leucine (spheres), cholesterol (notched plates), bilirubin (needles), drugs: sulfonamide, ampicillin, indinavir, acyclovir']])],
  ['Why they matter', '<p>Calcium oxalate with ethylene glycol poisoning (monohydrate crystals and acidosis); cystine in cystinuria stones; triple phosphate with urease-positive infection (<i>Proteus</i>). Report abnormal crystals; confirm cystine with the cyanide-nitroprusside test.</p>']],
 ['Crystals can form after refrigeration; warm a sample to dissolve normal urates and phosphates before reporting.', 'Use fresh sample for identifying crystals; polarized light helps (oxalates and cholesterol are birefringent).'],
 [['r', 'Which crystals appear in alkaline urine?', 'Triple phosphate, amorphous phosphates, ammonium biurate, calcium carbonate.'],
  ['r', 'Name three always-abnormal crystals.', 'Cystine, tyrosine, leucine, cholesterol, bilirubin, drug crystals.'],
  ['s', 'Hexagonal plates in an acid urine sediment. Identify and confirm.', 'Cystine crystals (cystinuria); confirm with the cyanide-nitroprusside test.'],
  ['s', 'Envelope-shaped and dumbbell crystals in a patient with acidosis and altered consciousness. Think?', 'Ethylene glycol poisoning (calcium oxalate). Urgent clinical communication.']],
 ['cast-formation']);

M('urine-organisms', 'Bacteria, yeast, parasites and other findings', 'What else you can find in the sediment.',
 [['Findings', Lab.table(['Finding', 'Notes'], [['Bacteria', 'Significant with WBCs; many bacteria in an old sample may be growth in the container'], ['Yeast (<i>Candida</i>)', 'Budding forms, can mimic RBCs; diabetes, catheter, contamination'], ['<i>Trichomonas vaginalis</i>', 'Motile flagellate; examine fresh'], ['<i>Schistosoma haematobium</i> ova', 'Terminal spine; hematuria in endemic areas'], ['Sperm, mucus threads, fibers, starch, oil', 'Contaminants or incidental']])]],
 ['Examine fresh warm urine for motile organisms; do not use preservatives that kill them.', 'Culture is needed to identify bacteria and sensitivities; use a sterile midstream sample.'],
 [['r', 'How can yeast be confused with RBCs?', 'Both are small and round; yeast buds and does not lyse with acetic acid.'],
  ['s', 'A urine with many bacteria but no WBCs from an old sample. Interpretation?', 'Likely overgrowth in the container or contamination; request a fresh midstream sample.']],
 []);
})();
