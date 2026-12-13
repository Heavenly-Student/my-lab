/* Relationships: pages that explain how two or more tests connect. Added with Lab.addRelations.
   tests: [{id, focus}] (every id must be a real test); compare: rows of [label, one cell per test, in order];
   why: Lab.flow steps; patterns: [findings, think of]; traps: html notes; questions get ids rel-<id>-qN. */
Lab.addRelations([
{
 id: 'jaundice-triad', kind: 'pattern', title: 'Jaundice: urine strip, liver panel and hemolysis screen',
 summary: 'Three test groups, one question: is the bilirubin problem before, inside or after the liver?',
 tests: [
  { id: 'urine-dipstick-chem', focus: 'Bilirubin and urobilinogen pads' },
  { id: 'bilirubin', focus: 'Direct (conjugated) versus indirect (unconjugated)' },
  { id: 'alp', focus: 'Rises when bile flow is blocked (read with GGT)' },
  { id: 'haptoglobin-ldh', focus: 'Hemolysis screen' }
 ],
 why: [
  { t: 'Old red cells', s: 'heme becomes bilirubin', c: 'b' },
  { t: 'Unconjugated (indirect)', s: 'albumin-bound, not in urine', c: 'w' },
  { t: 'Liver: UGT1A1', s: 'conjugation', c: 'h' },
  { t: 'Conjugated (direct)', s: 'water-soluble, enters bile', c: 'h' },
  { t: 'Gut bacteria', s: 'make urobilinogen', c: 'b' },
  { t: 'Some reabsorbed', s: 'a little reaches urine', c: 'b' }
 ],
 whyText: '<p>Only <b>conjugated</b> bilirubin can pass the kidney, so a positive bilirubin pad means the direct fraction is raised. Urobilinogen exists only if bilirubin reaches the gut, so it vanishes in complete obstruction and rises when the liver cannot re-clear it or when more bilirubin is made (hemolysis).</p>',
 compare: [
  ['Hemolysis (before the liver)', 'Bilirubin negative; urobilinogen raised', 'Indirect high, direct normal', 'Normal', 'Haptoglobin low, LDH high, reticulocytes high'],
  ['Hepatocellular (inside the liver)', 'Bilirubin positive; urobilinogen normal or raised', 'Both fractions raised', 'Normal or mildly raised (ALT and AST are the main markers)', 'Normal'],
  ['Obstruction or cholestasis (after the liver)', 'Bilirubin positive; urobilinogen absent', 'Direct high', 'High, with GGT', 'Normal'],
  ['Gilbert syndrome', 'Negative', 'Indirect mildly high, rises with fasting or illness', 'Normal', 'Screen negative'],
  ['Dubin-Johnson or Rotor (benign)', 'Bilirubin positive', 'Direct high with normal ALT, AST', 'Normal (with normal GGT)', 'Screen negative']
 ],
 patterns: [
  ['Urine bilirubin positive, urobilinogen absent', 'Obstructive jaundice: confirm with ALP, GGT and ultrasound'],
  ['Urobilinogen raised, urine bilirubin negative', 'Hemolysis: check hemoglobin, reticulocytes, LDH, haptoglobin'],
  ['Both urine pads positive, ALT and AST very high', 'Hepatocellular injury: work up the cause of hepatitis'],
  ['Direct bilirubin high with normal ALP and GGT', 'Dubin-Johnson or Rotor syndrome (Rotor is a reuptake defect, Dubin-Johnson an excretion defect)'],
  ['Jaundice but urine is not dark', 'Unconjugated hyperbilirubinemia (acholuric jaundice): hemolysis, Gilbert, rifampin, newborn']
 ],
 traps: [
  'The urobilinogen pad has the lowest specificity of the strip, and it cannot show a true zero. Treat it as supporting evidence, never as the diagnosis.',
  'Light and a stale sample break down bilirubin, and high vitamin C can also give false negatives, so a negative pad does not exclude conjugated hyperbilirubinemia.',
  'Rifampin raises unconjugated bilirubin by blocking hepatic uptake and also turns urine orange, which can be mistaken for bilirubinuria. It can also cause true hepatotoxicity, so monitor ALT.',
  'A direct bilirubin higher than total bilirubin is an analytical error. Do not release it.'
 ],
 questions: [
  { level: 'scenario', q: 'Yellow eyes, urine is normal in color, pale stools are absent. Urine strip: bilirubin negative, urobilinogen raised. What do you suspect and what do you order?', a: 'Hemolysis. Unconjugated bilirubin is albumin-bound and cannot be filtered, so urine bilirubin stays negative while urobilinogen rises. Order a CBC, reticulocytes, LDH, haptoglobin and a smear for schistocytes or spherocytes.' },
  { level: 'scenario', q: 'Dark urine, pale stools, itching. Urine bilirubin is positive and urobilinogen is absent. Which serum tests support your suspicion?', a: 'Complete biliary obstruction: no bilirubin reaches the gut, so no urobilinogen forms. Expect raised direct bilirubin with high ALP and GGT. Ultrasound is the next step to look for a stone or mass.' },
  { level: 'tricky', q: 'Why can a patient be jaundiced with a negative urine bilirubin pad?', a: 'The raised fraction is unconjugated (hemolysis, Gilbert, Crigler-Najjar, rifampin, newborn). It is bound to albumin and water-insoluble, so the kidney does not filter it. The pad can also be falsely negative from light exposure, a stale sample or high vitamin C.' }
 ],
 related: ['nephrotic-syndrome', 'r-factor-lft-patterns', 'bile-obstruction-and-fat-malabsorption', 'hemolysis-or-blood-loss-retic'],
 source: 'Urinalysis chapter 4.9 and 4.10; LFT chapter sections 6.2 to 6.5.'
},
{
 id: 'glomerular-disease', kind: 'differentiator', title: 'Glomerular disease: blood, protein, casts and kidney function',
 summary: 'Blood and protein on the strip are only a clue. The sediment and the creatinine decide whether the glomerulus is involved.',
 tests: [
  { id: 'urine-dipstick-chem', focus: 'Blood and protein pads' },
  { id: 'urine-cells', focus: 'Shape of the red cells' },
  { id: 'urine-casts', focus: 'Red cell and fatty casts' },
  { id: 'creatinine', focus: 'How much filtration has been lost' },
  { id: 'cystatin-egfr', focus: 'eGFR staging' }
 ],
 why: [
  { t: 'Glomerular filter damaged', s: 'immune or metabolic injury', c: 'h' },
  { t: 'Red cells squeezed through', s: 'dysmorphic, acanthocytes', c: 'w' },
  { t: 'Cells molded in tubules', s: 'red cell casts', c: 'b' },
  { t: 'Albumin leaks', s: 'protein pad positive', c: 'b' },
  { t: 'Filtration falls', s: 'creatinine up, eGFR down', c: 'w' }
 ],
 compare: [
  ['Nephritic picture', 'Blood positive, moderate protein', 'Dysmorphic red cells, acanthocytes', 'Red cell casts', 'Often raised', 'Reduced; stage by eGFR'],
  ['Nephrotic picture', 'Protein 3+ or more, little blood', 'Oval fat bodies (lipid-laden tubular cells)', 'Fatty casts', 'Often normal early', 'May be normal early, falls with progression'],
  ['Non-glomerular bleeding (stones, infection, tumor, trauma)', 'Blood positive, little protein', 'Uniform, normal-shaped red cells', 'None', 'Normal unless obstructed', 'Normal unless obstructed']
 ],
 patterns: [
  ['Blood and protein with an abnormal sediment', 'Glomerular disease'],
  ['Dysmorphic red cells plus red cell casts', 'Glomerulonephritis: post-infectious, IgA, lupus, ANCA vasculitis, anti-GBM'],
  ['Protein 3+ with little blood, oval fat bodies, fatty casts', 'Nephrotic syndrome: quantify with ACR or protein:creatinine ratio'],
  ['Blood on the strip, no red cells on the slide', 'Hemoglobinuria or myoglobinuria: check haptoglobin, LDH, CK']
 ],
 traps: [
  'A normal creatinine does not exclude significant glomerular disease, because creatinine rises late. Use eGFR and a urine albumin:creatinine ratio (ACR) to stage and follow it.',
  'The strip protein pad mainly detects albumin. Light chains in myeloma can give a weak or negative strip with a strongly positive sulfosalicylic acid test.',
  'Red cell casts are fragile and dissolve in dilute, alkaline or old urine, so examine a fresh sample.'
 ],
 questions: [
  { level: 'scenario', q: 'A strip shows blood 2+ and protein 2+. What do you look for next, and why?', a: 'The sediment. Dysmorphic red cells, acanthocytes and red cell casts point to the glomerulus. Uniform red cells with no casts and little protein point to the lower tract (stone, infection, tumor, trauma). Add creatinine and eGFR for function and ACR to quantify the protein.' },
  { level: 'recall', q: 'Which sediment findings separate nephritic from nephrotic urine?', a: 'Nephritic: dysmorphic red cells and red cell casts with moderate protein. Nephrotic: heavy protein, oval fat bodies and fatty casts with little blood.' },
  { level: 'tricky', q: 'Creatinine is normal but the urine shows red cell casts. Is the kidney fine?', a: 'No. Red cell casts mean active glomerular inflammation. Creatinine is an insensitive, late marker, so function can be reduced before it rises. Check eGFR and ACR, and repeat over time.' }
 ],
 related: ['nephrotic-syndrome', 'jaundice-triad', 'post-strep-sequelae'],
 source: 'Urinalysis chapter 4.3, 4.11 and 6; RFT chapter on creatinine, eGFR and ACR.'
},
{
 id: 'nephrotic-syndrome', kind: 'cause-effect', title: 'Nephrotic syndrome: urine protein, serum albumin and lipids',
 summary: 'One leaking filter explains four abnormal results across three test groups.',
 tests: [
  { id: 'urine-dipstick-chem', focus: 'Heavy protein pad (3+ or more)' },
  { id: 'urine-casts', focus: 'Fatty casts and oval fat bodies' },
  { id: 'albumin', focus: 'Falls because it is lost in urine' },
  { id: 'cholesterol-ldl-hdl', focus: 'Rises as the liver makes more lipoproteins' }
 ],
 why: [
  { t: 'Glomerular filter damaged', s: 'minimal change, FSGS, membranous, diabetes', c: 'h' },
  { t: 'Heavy proteinuria', s: 'about 3 to 3.5 g/day or more', c: 'w' },
  { t: 'Serum albumin falls', s: 'urinary loss', c: 'w' },
  { t: 'Low oncotic pressure', s: 'edema', c: 'b' },
  { t: 'Liver makes more lipoproteins', s: 'cholesterol and LDL rise', c: 'b' },
  { t: 'Lipid in urine', s: 'oval fat bodies, fatty casts', c: 'b' }
 ],
 compare: [
  ['Nephrotic syndrome', 'Protein 3+ or more, little blood', 'Fatty casts; oval fat bodies in sediment', 'Low', 'High'],
  ['Cirrhosis with low albumin', 'Protein normal', 'Not expected', 'Low (liver makes less)', 'Often low or normal'],
  ['Protein-losing enteropathy or malnutrition', 'Protein normal', 'Not expected', 'Low', 'Variable']
 ],
 patterns: [
  ['Heavy proteinuria, low albumin, edema, high cholesterol', 'Nephrotic syndrome'],
  ['Low albumin with a normal urine protein', 'Look away from the kidney: liver disease, gut loss, malnutrition, inflammation'],
  ['Low albumin with ascites', 'Check the serum-ascites albumin gradient (SAAG): 1.1 g/dL or more means portal hypertension, below 1.1 means nephrotic or peritoneal causes']
 ],
 traps: [
  'Low albumin does not by itself explain ascites in cirrhosis. The main cause is portal hypertension (SAAG 1.1 g/dL or more); low albumin contributes but is not the main mechanism.',
  'Albumin is a negative acute-phase protein, so inflammation can lower it without any kidney or liver disease.'
 ],
 questions: [
  { level: 'scenario', q: 'Puffy eyes, urine protein 3+, serum albumin low, cholesterol high. Explain how one problem causes all four.', a: 'A damaged glomerular filter leaks albumin into the urine. Serum albumin falls, oncotic pressure drops and fluid leaves the vessels (edema). The liver responds by making more lipoproteins, so cholesterol rises, and lipid-laden cells and fatty casts appear in the urine.' },
  { level: 'tricky', q: 'A patient with ascites has a low albumin. Is the cause the albumin?', a: 'Not usually. In cirrhosis the main cause is portal hypertension (high SAAG, 1.1 g/dL or more). Low albumin contributes. Ascites from nephrotic syndrome or peritoneal disease gives a low SAAG.' },
  { level: 'recall', q: 'Which urine sediment findings support nephrotic syndrome?', a: 'Oval fat bodies (lipid-laden tubular cells, Maltese cross under polarized light) and fatty casts, with heavy proteinuria and little blood.' }
 ],
 related: ['glomerular-disease', 'secondary-dyslipidemia', 'protein-electrophoresis-patterns', 'liver-synthetic-function'],
 source: 'Urinalysis chapter 4.3 and 5; LFT chapter on albumin (source reconciliation note).'
}
]);
