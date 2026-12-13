/* Content for case mode, algorithms and the interference lookup. Typical textbook logic; verify against your lab's ranges. */
Lab.addCases([
{ id: 'case-yellow-dark-urine', title: 'Yellow eyes and dark urine', stem: 'A 45-year-old has jaundice, pale stools and itching.', tests: ['bilirubin', 'alp', 'urine-dipstick-chem'],
  labs: '<table><tr><th>Test</th><th>Result</th></tr><tr><td>Total bilirubin</td><td>High, mostly direct</td></tr><tr><td>ALP, GGT</td><td>Markedly high</td></tr><tr><td>ALT, AST</td><td>Mildly high</td></tr><tr><td>Urine bilirubin / urobilinogen</td><td>Positive / absent</td></tr></table>',
  steps: [{ q: 'Which fraction of bilirubin is raised, and what does the urine bilirubin tell you?', a: 'Conjugated (direct). Only conjugated bilirubin is water-soluble and passes the kidney, so a positive pad fits.' },
  { q: 'Pattern of enzymes?', a: 'Cholestatic: ALP and GGT out of proportion to ALT and AST. GGT confirms the ALP is from liver or bile ducts.' },
  { q: 'Why is urobilinogen absent and the stool pale?', a: 'Little or no bilirubin reaches the gut, so bacteria cannot make urobilinogen or stercobilin: suggests obstruction.' },
  { q: 'Next step?', a: 'Imaging (ultrasound) for bile duct dilatation or stones, then clinical correlation.' }] },
{ id: 'case-low-urine-output', title: 'Rising creatinine after surgery', stem: 'A patient has low urine output and creatinine up from baseline within 2 days.', tests: ['creatinine', 'urine-dipstick-chem'],
  labs: '<table><tr><th>Test</th><th>Result</th></tr><tr><td>Creatinine</td><td>Doubled from baseline</td></tr><tr><td>Urea:creatinine</td><td>Raised</td></tr><tr><td>Urine</td><td>Concentrated; few casts</td></tr></table>',
  steps: [{ q: 'What does a doubling of creatinine within days indicate, and how is it staged?', a: 'Acute kidney injury; KDIGO stages by creatinine multiple and urine output. A rise to 2.0 to 2.9 times baseline is stage 2.' },
  { q: 'Prerenal, renal or postrenal?', a: 'A raised urea:creatinine ratio with concentrated urine and a bland sediment points to prerenal (reduced perfusion). Muddy brown casts would suggest tubular injury.' },
  { q: 'What would you want to exclude before reporting?', a: 'Interference and sample issues, and drugs that raise creatinine without real injury (e.g. trimethoprim blocks secretion).' }] },
{ id: 'case-dipstick-blood-no-rbc', title: 'Blood positive, no red cells', stem: 'Strip shows blood 3+, microscopy shows no red cells.', tests: ['urine-dipstick-chem', 'haptoglobin-ldh'],
  labs: '<table><tr><th>Test</th><th>Result</th></tr><tr><td>Strip blood</td><td>3+</td></tr><tr><td>Sediment</td><td>No RBC</td></tr><tr><td>Urine colour</td><td>Red-brown, clear after spinning</td></tr></table>',
  steps: [{ q: 'What does the pad actually detect?', a: 'Heme peroxidase activity, so haemoglobin and myoglobin as well as intact red cells.' },
  { q: 'Differential?', a: 'Haemoglobinuria (intravascular haemolysis) or myoglobinuria (rhabdomyolysis); lysed cells in dilute or alkaline urine also give this.' },
  { q: 'Which tests separate them?', a: 'Haptoglobin low and LDH high with free plasma haemoglobin suggest haemolysis; raised CK suggests myoglobin.' }] }
]);
Lab.addAlgos([
{ id: 'algo-hyperbili', title: 'Hyperbilirubinemia', summary: 'Fractionate, then decide: before, inside or after the liver.', start: 'a',
  nodes: { a: { q: 'Fractionate bilirubin. Which fraction predominates?', o: [['Unconjugated (indirect)', 'b'], ['Conjugated (direct)', 'c']] },
  b: { q: 'Any signs of haemolysis (low haptoglobin, high LDH, reticulocytes)?', o: [['Yes', 'b1'], ['No, rest of liver panel normal', 'b2']] },
  b1: { end: 'Haemolytic (pre-hepatic) cause: investigate the haemolysis.' },
  b2: { end: 'Isolated unconjugated rise: think Gilbert syndrome (UGT1A1 about 10-30% activity) after excluding other causes.' },
  c: { q: 'Are ALP and GGT raised out of proportion to ALT/AST?', o: [['Yes', 'c1'], ['No, enzymes normal', 'c2']] },
  c1: { end: 'Cholestasis: image the bile ducts to separate intrahepatic from extrahepatic obstruction.' },
  c2: { end: 'Think Dubin-Johnson or Rotor (benign conjugated hyperbilirubinemia with normal enzymes).' } } },
{ id: 'algo-aki', title: 'Raised creatinine: pre, intra or post-renal', summary: 'Sorting a rise in creatinine by pattern.', start: 'a',
  nodes: { a: { q: 'Is there a bladder or urinary tract obstruction on imaging?', o: [['Yes', 'p'], ['No', 'b']] },
  p: { end: 'Post-renal cause: relieve the obstruction.' },
  b: { q: 'Urea:creatinine raised with concentrated urine and a bland sediment?', o: [['Yes', 'pre'], ['No: casts or protein present', 'ren']] },
  pre: { end: 'Pre-renal (low perfusion): assess volume status and restore perfusion.' },
  ren: { end: 'Intrinsic renal: examine sediment (muddy brown casts = tubular; RBC casts = glomerular) and consider ACR.' } } }
]);
Lab.addInterf([
{ s: 'Vitamin C (ascorbic acid)', test: 'Urine dipstick: blood, glucose, nitrite, bilirubin', effect: 'false negative', why: 'It is a reducing agent that competes with the pad chemistry.', act: 'Ask about supplements; repeat later or use another method.', link: 'urine-dipstick-chem' },
{ s: 'Light exposure', test: 'Bilirubin', effect: 'falsely low', why: 'Bilirubin breaks down in light.', act: 'Protect samples from light and process promptly.', link: 'bilirubin' },
{ s: 'Trimethoprim', test: 'Creatinine', effect: 'falsely high (no GFR change)', why: 'Blocks tubular secretion of creatinine.', act: 'Review drug history before calling kidney injury.', link: 'creatinine' },
{ s: 'Delayed processing', test: 'Urine sediment and nitrite', effect: 'unreliable', why: 'Cells lyse, bacteria multiply, pH rises.', act: 'Examine fresh or use preservative within the stated time.', link: 'urine-dipstick-chem' },
{ s: 'Haemolysis', test: 'Potassium, AST, LDH', effect: 'falsely high', why: 'Red cells release their contents into serum.', act: 'Check the haemolysis index and request a new sample.', link: 'hemolysis-types' },
{ s: 'Myoglobin or haemoglobin', test: 'Urine dipstick blood', effect: 'positive without RBC', why: 'The pad detects heme peroxidase activity.', act: 'Check microscopy; consider CK and haemolysis markers.', link: 'urine-dipstick-chem' }
]);
