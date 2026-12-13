/* Relationships for electrolytes and microbiology (format: see relations.js).
   Facts are standard teaching consistent with the linked tests. Compare cells are HTML: write "below"/"above", not raw angle brackets. */
Lab.addRelations([
{
 id: 'calcium-axis', kind: 'differentiator', title: 'Calcium, PTH, phosphate, magnesium and vitamin D together',
 summary: 'Calcium is controlled by PTH and vitamin D, with phosphate and magnesium moving alongside. The pattern across the five tells you the cause.',
 tests: [
  { id: 'calcium', focus: 'Corrected or ionized calcium' },
  { id: 'pth', focus: 'Is the parathyroid responding appropriately?' },
  { id: 'phosphate-magnesium', focus: 'Phosphate moves opposite to calcium; low magnesium blocks PTH' },
  { id: 'vitamin-d', focus: '25-OH vitamin D status (1,25 form when needed)' }
 ],
 why: [
  { t: 'Calcium falls', s: 'parathyroid senses it', c: 'w' },
  { t: 'PTH rises', s: 'bone, kidney and gut act', c: 'h' },
  { t: 'Kidney: calcium kept, phosphate lost', s: 'and 1,25 vitamin D made', c: 'b' },
  { t: 'Calcium rises', s: 'PTH falls back', c: 'b' }
 ],
 whyText: '<p>PTH raises calcium and lowers phosphate. Vitamin D raises both. Low magnesium stops PTH release and action. So ask three questions in order: is the calcium truly abnormal (correct for albumin or measure ionized), is the PTH appropriate for that calcium, and then what do phosphate, magnesium and vitamin D say about the cause.</p>',
 compare: [
  ['Primary hyperparathyroidism', 'High', 'High or inappropriately normal', 'Phosphate low', '25-OH D often low-normal'],
  ['Secondary: vitamin D deficiency', 'Low or low-normal', 'High', 'Phosphate low or normal', '25-OH D low'],
  ['Secondary: chronic kidney disease', 'Low or low-normal', 'High', 'Phosphate high', '25-OH D low; 1,25 form low'],
  ['Hypoparathyroidism (for example after neck surgery)', 'Low', 'Low', 'Phosphate high', 'Normal'],
  ['Hypomagnesemia', 'Low', 'Low or inappropriately normal', 'Magnesium low', 'Normal'],
  ['Malignancy (PTHrP, bone metastases)', 'High', 'Low', 'Phosphate low or normal', 'Normal or low 25-OH D'],
  ['Vitamin D toxicity or sarcoidosis', 'High', 'Low', 'Phosphate normal or high', '25-OH D high (toxicity) or 1,25 form high (sarcoid)'],
  ['Familial hypocalciuric hypercalcemia', 'Mildly high', 'Normal or mildly high', 'Normal', 'Normal; urine calcium very low'],
  ['Pseudohypoparathyroidism (PTH resistance)', 'Low', 'High', 'Phosphate high', 'Normal']
 ],
 patterns: [
  ['High calcium, high PTH, low phosphate', 'Primary hyperparathyroidism'],
  ['High calcium, low PTH', 'PTH-independent: malignancy (PTHrP), vitamin D excess, sarcoidosis'],
  ['Low calcium, high PTH, low 25-OH D', 'Vitamin D deficiency with secondary hyperparathyroidism'],
  ['Low calcium, high phosphate, high PTH, high creatinine', 'Chronic kidney disease'],
  ['Low calcium and low potassium that do not correct', 'Check magnesium'],
  ['Low calcium, low PTH, high phosphate after thyroid or neck surgery', 'Hypoparathyroidism']
 ],
 traps: [
  'Always correct calcium for albumin (measured + 0.8 × (4.0 − albumin in g/dL)) or measure ionized calcium before interpreting.',
  'EDTA contamination gives high potassium, low calcium, low magnesium and low ALP together: a sample error, not a patient problem.',
  'A high-normal PTH with a high calcium is still inappropriate; do not call it normal.',
  'Ionized calcium falls with alkalosis, so a hyperventilating patient can have symptoms with a normal total calcium.'
 ],
 questions: [
  { level: 'scenario', q: 'Calcium is 11.4 mg/dL, phosphate 2.1 mg/dL, PTH 78 pg/mL (upper limit 65) and urine calcium is high. What is the diagnosis?', a: 'Primary hyperparathyroidism: high calcium with a raised, inappropriately high PTH, low phosphate and hypercalciuria. A very low urine calcium instead would point to familial hypocalciuric hypercalcemia.' },
  { level: 'tricky', q: 'Calcium is low, PTH is low and magnesium is 0.9 mg/dL in a patient taking a proton pump inhibitor. What do you do?', a: 'Treat the magnesium deficiency. Low magnesium blocks PTH release and action, so the calcium will not correct until magnesium is replaced; potassium is often low as well.' },
  { level: 'recall', q: 'Which pattern separates chronic kidney disease from vitamin D deficiency as a cause of secondary hyperparathyroidism?', a: 'Phosphate: high in chronic kidney disease, low or normal in vitamin D deficiency. Both have a high PTH and a low or low-normal calcium.' }
 ],
 related: ['potassium-acid-base', 'water-balance']
},
{
 id: 'potassium-acid-base', kind: 'cause-effect', title: 'Potassium, acid-base, magnesium and phosphate: how they move together',
 summary: 'Potassium, phosphate and magnesium shift with acid, insulin and kidney handling. One disorder often changes several values at once.',
 tests: [
  { id: 'potassium', focus: 'High or low, and whether total body potassium matches' },
  { id: 'blood-gas', focus: 'pH, pCO₂ and compensation' },
  { id: 'chloride-bicarb', focus: 'Bicarbonate, chloride and the anion gap' },
  { id: 'phosphate-magnesium', focus: 'Shift into cells with insulin; magnesium wasting' }
 ],
 why: [
  { t: 'Acid load or loss of acid', s: 'pH changes', c: 'w' },
  { t: 'Potassium shifts across cells', s: 'with H⁺ and insulin', c: 'b' },
  { t: 'Kidney adjusts', s: 'aldosterone, bicarbonate, magnesium', c: 'h' },
  { t: 'Serum value may mislead', s: 'total body stores differ', c: 'w' }
 ],
 whyText: '<p>In acidosis from mineral acids, potassium leaves cells, so serum potassium rises by roughly 0.3 to 0.6 mmol/L for each 0.1 fall in pH. In alkalosis it goes into cells. Insulin also drives potassium and phosphate into cells. So the serum value can be normal or high while the body is depleted, as in diabetic ketoacidosis, and it falls fast once insulin starts.</p>',
 compare: [
  ['DKA at presentation', 'Normal or high, with a total-body deficit', 'Low pH, low pCO₂ (compensation)', 'Low bicarbonate, high anion gap', 'Phosphate and magnesium normal or high, but total stores low'],
  ['Insulin treatment of DKA, or refeeding', 'Falls sharply', 'pH improves', 'Bicarbonate recovers', 'Phosphate and magnesium fall'],
  ['Severe diarrhea', 'Low', 'Low pH (metabolic acidosis)', 'Low bicarbonate, high chloride, normal gap', 'Magnesium often low'],
  ['Vomiting or nasogastric suction', 'Low', 'High pH, mildly raised pCO₂', 'High bicarbonate, low chloride', 'Normal'],
  ['Loop or thiazide diuretics', 'Low', 'High pH (contraction alkalosis)', 'High bicarbonate, low chloride', 'Magnesium low'],
  ['Primary aldosteronism', 'Low', 'Mild alkalosis', 'High bicarbonate', 'Magnesium low to normal'],
  ['Distal renal tubular acidosis (type 1)', 'Low', 'Low pH', 'Low bicarbonate, normal gap, positive urine anion gap', 'Normal; stones and low urine citrate possible'],
  ['Hypoaldosteronism or type 4 renal tubular acidosis', 'High', 'Low pH', 'Low bicarbonate, normal gap', 'Normal']
 ],
 patterns: [
  ['Potassium 5.4 in DKA on arrival', 'Total body potassium is low; check before insulin and replace'],
  ['Low potassium with high bicarbonate and low chloride', 'Vomiting, diuretics or mineralocorticoid excess'],
  ['Low potassium with low bicarbonate and normal gap', 'Diarrhea or distal renal tubular acidosis (the urine anion gap separates them)'],
  ['High potassium with low bicarbonate and normal gap', 'Hypoaldosteronism or type 4 renal tubular acidosis'],
  ['Low potassium that does not respond to replacement', 'Low magnesium (renal potassium wasting)']
 ],
 traps: [
  'Withhold insulin in DKA if potassium is below about 3.3 mmol/L until it is replaced, because insulin will drop it further and risk arrhythmia.',
  'Pseudohyperkalemia (hemolysis, delay, fist clenching) can look like true hyperkalemia; confirm before treating unless the ECG is abnormal.',
  'A normal anion gap does not exclude a high-gap acidosis if albumin is low; correct the gap for albumin.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with DKA has potassium 5.2 mmol/L, pH 7.05 and bicarbonate 6 mmol/L. Why is this potassium misleading, and what do you do before insulin?', a: 'Acidosis and insulin lack shift potassium out of cells, so the total body stores are low even though the serum value is high. Check the potassium again: if it is above 3.3 and below about 5.3 start insulin with potassium replacement; below 3.3 replace first; monitor hourly because it falls fast.' },
  { level: 'tricky', q: 'A patient has refractory hypokalemia despite large potassium doses, with normal bicarbonate. What other test is key?', a: 'Magnesium. Magnesium deficiency causes renal potassium wasting and blocks correction. Replace magnesium and the potassium then responds.' },
  { level: 'recall', q: 'Which acid-base pattern accompanies low potassium after vomiting?', a: 'Metabolic alkalosis with high bicarbonate and low chloride (loss of gastric acid and volume, with renal potassium loss).' }
 ],
 related: ['calcium-axis', 'glucose-ketones', 'adrenal-axis-electrolytes', 'preanalytical-error-chain', 'hemoglobin-variants-and-cooximetry']
},
{
 id: 'uti-workup', kind: 'pattern', title: 'Urinary tract infection: collection, strip, microscopy, culture and susceptibility',
 summary: 'A UTI is a combination of the specimen, the strip, the sediment and the culture. No single finding is enough, and a poor specimen invalidates all the rest.',
 tests: [
  { id: 'urine-collection', focus: 'Specimen type decides the validity' },
  { id: 'urine-dipstick-chem', focus: 'Leukocyte esterase and nitrite' },
  { id: 'urine-cells', focus: 'WBCs, squamous cells, casts' },
  { id: 'urine-organisms', focus: 'Bacteria, yeast and look-alikes' },
  { id: 'susceptibility', focus: 'Choosing antibiotics' }
 ],
 why: [
  { t: 'Good specimen', s: 'midstream or catheter, processed fast', c: 'w' },
  { t: 'Strip and sediment', s: 'pyuria, bacteria, nitrite', c: 'b' },
  { t: 'Culture', s: 'organism and count', c: 'h' },
  { t: 'Susceptibility', s: 'drug choice', c: 'b' }
 ],
 whyText: '<p>Squamous cells and mixed bacteria mean contamination: recollect rather than treat. Leukocyte esterase finds white cells (even lysed ones), and nitrite finds nitrate-reducing bacteria that have had time in the bladder (about 4 hours), so both can be negative in a real UTI.</p>',
 compare: [
  ['Uncomplicated cystitis', 'Midstream clean catch', 'Leukocyte esterase positive, nitrite often positive', 'Raised WBCs, few squamous cells', 'Bacteria (rods); typically <i>E. coli</i>', 'First-line agents per local guidance; culture if recurrent or failed'],
  ['Pyelonephritis', 'Midstream; add blood cultures', 'Leukocyte esterase and nitrite positive, protein possible', 'WBCs and WBC casts', 'Bacteria', 'Always culture and test; often IV treatment first'],
  ['Contaminated sample', 'Poor technique or bag specimen', 'Variable', 'Many squamous cells', 'Mixed flora', 'Do not test mixed growth; recollect'],
  ['Asymptomatic bacteriuria', 'Clean specimen', 'May be positive', 'WBCs may be present', 'Bacteria present', 'Treat only in pregnancy or before urologic procedures'],
  ['Catheter-associated', 'Take from a freshly placed catheter or the sampling port, never from the bag', 'Often positive', 'WBCs', 'Bacteria or yeast', 'ESBL and other resistant organisms are common; test fully'],
  ['Sterile pyuria', 'Early morning urine (three samples for AFB)', 'Leukocyte esterase positive, nitrite negative', 'WBCs', 'No bacteria seen; routine culture negative', 'Look for TB, chlamydia, stones, interstitial nephritis, recent antibiotics'],
  ['Candiduria', 'Catheter specimens common', 'Glucose pad may be positive', 'WBCs', 'Budding yeast and pseudohyphae', 'Antifungal testing only if treatment is needed']
 ],
 patterns: [
  ['Leukocyte esterase positive and nitrite positive with symptoms', 'Bacterial UTI: culture'],
  ['Leukocyte esterase positive, nitrite negative, sterile culture', 'Sterile pyuria: TB, chlamydia, stones, interstitial nephritis'],
  ['Many squamous cells and mixed bacteria', 'Contamination: recollect'],
  ['WBC casts with fever and flank pain', 'Pyelonephritis'],
  ['Positive culture without symptoms in a pregnant woman', 'Treat (screening and treatment in pregnancy prevents pyelonephritis)']
 ],
 traps: [
  'A urine that sat at room temperature for hours grows bacteria in the container, so results mean nothing. Refrigerate, use boric acid, or recollect.',
  'A negative nitrite does not exclude UTI: <i>Enterococcus</i> and <i>S. saprophyticus</i> do not reduce nitrate, and short bladder time or vitamin C give false negatives.',
  'Culturing a urine from a catheter bag gives colonizing organisms, not the infection.'
 ],
 questions: [
  { level: 'scenario', q: 'A urine from a young woman has 40 squamous cells per field, 20 WBC, mixed bacteria and a negative nitrite. What do you report?', a: 'A contaminated specimen. Report the contamination and ask for a clean midstream (or catheter) sample before interpreting the WBCs or culture.' },
  { level: 'tricky', q: 'Leukocyte esterase is positive, nitrite negative, microscopy shows WBCs but no bacteria, and the routine culture is sterile. What are the next steps?', a: 'This is sterile pyuria. Consider TB (early-morning urine for AFB, three samples), chlamydia and gonorrhea NAAT, stones, interstitial nephritis and recent antibiotic use.' },
  { level: 'recall', q: 'In which patients is asymptomatic bacteriuria treated?', a: 'Pregnant women and patients about to have a urologic procedure that breaches the mucosa; otherwise it is not treated.' }
 ],
 related: ['blood-without-rbc']
},
{
 id: 'organism-to-susceptibility', kind: 'pattern', title: 'ENT infections: from Gram stain to culture to susceptibility',
 summary: 'The smear suggests the organism, the culture proves it, and each organism has its own susceptibility checks.',
 tests: [
  { id: 'gram-stain', focus: 'What the smear shows' },
  { id: 'ent-specimens', focus: 'Specimen and culture clues' },
  { id: 'susceptibility', focus: 'What to test and report' }
 ],
 why: [
  { t: 'Good specimen', s: 'site-appropriate and transported', c: 'w' },
  { t: 'Gram stain', s: 'shape, arrangement, color', c: 'b' },
  { t: 'Culture', s: 'media, hemolysis, quick tests', c: 'h' },
  { t: 'Susceptibility', s: 'with organism-specific checks', c: 'b' }
 ],
 whyText: '<p>Identification decides what susceptibility testing means. Some organisms stay predictably sensitive (group A streptococcus to penicillin), some need a special check (cefoxitin for MRSA, D-test for clindamycin, beta-lactamase for <i>Haemophilus</i>), and some are intrinsically resistant to many drugs (<i>Pseudomonas</i>).</p>',
 compare: [
  ['Group A streptococcus (throat)', 'Gram-positive cocci in chains', 'Throat swab; beta-hemolysis on blood agar, catalase-negative, PYR positive, bacitracin susceptible', 'Penicillin remains susceptible, so routine testing is not needed; test macrolide or clindamycin only if penicillin allergic'],
  ['<i>Staphylococcus aureus</i> (nose, ear, skin)', 'Gram-positive cocci in clusters', 'Both nares for screening; golden colonies, catalase-positive, coagulase-positive', 'Cefoxitin disk for MRSA; D-test when erythromycin-resistant and clindamycin-susceptible'],
  ['<i>Streptococcus pneumoniae</i> (sinus, ear, sputum)', 'Gram-positive lancet-shaped diplococci', 'Alpha-hemolytic, optochin-susceptible, bile-soluble', 'Oxacillin disk screen for penicillin; MIC for meningitis isolates'],
  ['<i>Haemophilus influenzae</i> (sinus, ear)', 'Small pleomorphic gram-negative coccobacilli', 'Chocolate agar (X and V factors)', 'Beta-lactamase test; use HTM for disk diffusion'],
  ['<i>Pseudomonas aeruginosa</i> (ear)', 'Gram-negative rods', 'Ear swab; MacConkey non-lactose fermenter, oxidase positive, blue-green pigment', 'Intrinsic resistance to many drugs; test antipseudomonal agents'],
  ['<i>Corynebacterium diphtheriae</i> (throat membrane)', 'Gram-positive club-shaped rods in "Chinese letters"', 'Tell the laboratory; tellurite or Loeffler medium; notify public health', 'Toxin status decides management; antibiotics are adjunctive']
 ],
 patterns: [
  ['Gram-positive cocci in clusters, coagulase positive', '<i>S. aureus</i>: test cefoxitin for MRSA'],
  ['Gram-positive lancet diplococci from a sinus aspirate', '<i>S. pneumoniae</i>: oxacillin screen, MIC if invasive'],
  ['Gram-negative coccobacilli that grow only on chocolate agar', '<i>Haemophilus</i>: beta-lactamase test'],
  ['Oxidase-positive gram-negative rods with blue-green colonies from an ear swab', '<i>Pseudomonas</i> in otitis externa'],
  ['Grey membrane and club-shaped rods', 'Suspect diphtheria and notify the laboratory']
 ],
 traps: [
  'A dry or old throat swab can fail to grow group A streptococcus; check the transport and age before reading a negative as true.',
  'Do not swab the throat when epiglottitis is suspected; secure the airway first.',
  'Reporting clindamycin without a D-test can send an inducibly resistant <i>Staphylococcus</i> to treatment failure.'
 ],
 questions: [
  { level: 'scenario', q: 'An ear swab grows oxidase-positive gram-negative rods that are non-lactose fermenters with a blue-green pigment. What is the organism and what is the susceptibility issue?', a: '<i>Pseudomonas aeruginosa</i>. It is intrinsically resistant to many antibiotics, so only antipseudomonal agents are tested and reported.' },
  { level: 'tricky', q: 'Why is penicillin susceptibility not routinely tested for group A streptococcus?', a: 'Penicillin resistance has never been confirmed in group A streptococcus, so the result is predictable. Test macrolides or clindamycin only for penicillin-allergic patients.' },
  { level: 'recall', q: 'Which agar grows <i>Haemophilus</i> and which factors does it provide?', a: 'Chocolate agar, which supplies X factor (hemin) and V factor (NAD).' }
 ],
 related: ['uti-workup']
}
]);
