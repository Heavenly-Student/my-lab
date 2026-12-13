/* Segment G5: calcium and bone axis (calcium, phosphate-magnesium, pth, vitamin-d) as full five-block stories. Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= Calcium ================= */
  Lab.story('calcium', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'Bone is a living tissue: a protein framework (collagen) hardened with crystals of calcium and phosphate (hydroxyapatite). About 99% of the body’s calcium is locked in bone and teeth, so bone is both the skeleton and the calcium bank. The parathyroid glands are four rice-grain-sized glands behind the thyroid in the neck; their cells sense blood calcium. The small intestine absorbs calcium from food, and the kidneys (bean-shaped organs, each with about a million filter units called nephrons) decide how much is kept or lost in urine.') +
      P('What it is.', 'Calcium is a positively charged mineral (ion, Ca²⁺). In blood about half is bound to albumin (the main blood protein, made by the liver) and a small part to anions such as phosphate; the rest, about half, is free or “ionized”, and only this free part works. Total calcium is 8.6 to 10.2 mg/dL (2.15 to 2.55 mmol/L); ionized calcium is 1.16 to 1.31 mmol/L.') +
      P('Where it begins.', 'Calcium comes from food (dairy, greens, fish bones). The gut takes up only part of it, and the share rises when active vitamin D is present.') +
      P('What switches it on and off.', '<ol><li>Blood calcium falls → parathyroid cells release parathyroid hormone (PTH, a small hormone that raises calcium) within minutes.</li><li>PTH acts on bone (releases calcium), kidney (keeps calcium, dumps phosphate, makes active vitamin D) and, through vitamin D, the gut (absorbs more).</li><li>Blood calcium rises → PTH is switched off (negative feedback: the result of the action shuts down the signal).</li><li>Calcitonin (a hormone from the thyroid’s C cells) lowers calcium a little, but it matters little in adults.</li></ol>') +
      P('Life in blood.', 'Calcium is bound to albumin, so a low albumin lowers total calcium while the free, active calcium can stay normal. Acid in blood frees calcium from albumin (ionized rises); alkali binds it (ionized falls). Corrected calcium (mg/dL) = measured + 0.8 × (4.0 − albumin in g/dL).') +
      F([{ t: 'Food calcium', s: 'gut absorbs part', c: 'b' }, { t: 'Blood calcium falls', s: 'parathyroid cells sense it', c: 'b' }, { t: 'PTH released', s: 'minutes', c: 'h' },
         { t: 'Bone, kidney, gut', s: 'calcium goes up', c: 'h' }, { t: 'Calcium returns', s: 'PTH switches off', c: 'b' }, { t: 'Calcium out of range', s: 'nerve, muscle, heart', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Calcium is a signal inside nerves, muscle and the heart, and a building block in bone. “High” and “low” describe the blood level.') +
      T(['Organ', 'Normal action', 'When calcium is high', 'When calcium is low'], [
        ['Nerve and muscle', 'Calcium steadies the nerve membrane so it fires only when told to', 'Calm membranes: weakness, tiredness, low tone, constipation', 'Over-excitable: tingling around the mouth, cramps, tetany (muscle spasm), Chvostek sign (facial twitch on tapping) and Trousseau sign (hand spasm with a cuff)'],
        ['Heart', 'Calcium drives each beat', 'Short QT interval (the time the heart takes to reset after each beat, read on the electrocardiogram (ECG)), rhythm problems', 'Long QT interval (slow electrical reset), rhythm problems'],
        ['Kidney', 'Filters and reclaims calcium', 'Stones, large urine volume (calcium blocks the water signal), kidney injury', 'Little effect directly; failing kidneys cause low calcium by not making active vitamin D'],
        ['Bone', 'Calcium bank', 'Bone thinning if PTH is the cause (calcium pulled out)', 'Soft bone (osteomalacia: poorly hardened bone) if long-standing'],
        ['Gut and pancreas', 'Gut muscle contraction; digestive enzyme release', 'Constipation, nausea, ulcer, pancreatitis (inflamed pancreas)', 'Cramps; pancreatitis also causes low calcium (fat soaps bind it)']]) +
      P('Knock-on chain.', 'Low calcium → PTH rises → calcium returns, phosphate falls. If vitamin D or magnesium is short, PTH cannot fix it. Kidney failure → less active vitamin D and high phosphate → low calcium → very high PTH (secondary hyperparathyroidism) → bone disease. Blood result changes: phosphate, PTH, 25-hydroxy vitamin D, magnesium, albumin, creatinine and urine calcium decide the cause.') +
      P('Breakdown and exit.', 'Calcium is not destroyed. It leaves in urine (kidney), stool and sweat, and is stored or released by bone. Citrate in transfused blood and heparin-free sample errors can lower the free fraction.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', '<ul><li><b>PTH-driven (too much PTH):</b> primary hyperparathyroidism (a gland adenoma, a benign lump, in about 80 to 85%); calcium high, phosphate low.</li><li><b>Cancer:</b> bone metastases or a tumour making PTH-related protein (PTHrP); PTH is low. Myeloma also.</li><li><b>Vitamin D excess or granulomatous disease (sarcoidosis, where inflamed tissue makes active vitamin D):</b> PTH low.</li><li><b>Drugs:</b> thiazide diuretics (they keep calcium in), lithium, calcium and vitamin A excess.</li><li><b>Other:</b> immobilization, familial hypocalciuric hypercalcemia (FHH: a harmless inherited set-point shift).</li></ul>') +
      P('Effects and next step.', 'Mild: no symptoms. Higher: “stones, bones, groans and moans” (kidney stones, bone pain, abdominal pain, mood change). Above about 14 mg/dL (3.5 mmol/L) is an emergency: fluids and a bisphosphonate (a drug that slows bone breakdown). Confirm with corrected calcium, then PTH: high or inappropriately normal → parathyroid; low → cancer, vitamin D or sarcoid.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Causes.', '<ul><li><b>Low albumin:</b> total calcium low, ionized normal (no symptoms).</li><li><b>Hypoparathyroidism:</b> after neck surgery or autoimmune; PTH low, phosphate high.</li><li><b>Vitamin D deficiency:</b> PTH high, phosphate low, ALP (alkaline phosphatase, a bone and bile enzyme) high.</li><li><b>Chronic kidney disease (CKD):</b> phosphate high, active vitamin D low.</li><li><b>Low magnesium:</b> PTH is released and works poorly.</li><li><b>Acute pancreatitis, transfused citrate, alkalosis (ionized falls).</b></li></ul>') +
      P('Blocked or resisted.', 'Pseudohypoparathyroidism: PTH is high but the tissues ignore it, so calcium is low and phosphate high with normal kidney function. Severe low calcium with tetany, seizures or a long QT needs intravenous calcium.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Total calcium screens; ionized calcium is the true active level. Always read with albumin. Collect ionized calcium anaerobically (no air) in a balanced-heparin syringe or tube, keep it capped and analyze promptly, because loss of carbon dioxide (CO₂) raises pH and lowers ionized calcium. EDTA (ethylenediaminetetraacetic acid, a tube additive that binds calcium) tubes make calcium falsely low.') +
      P('What it cannot tell you.', 'It does not give the cause. A hyperventilating patient can be tetanic with a normal total calcium.') +
      P('Neighbours.', 'PTH, phosphate, magnesium, 25-hydroxy vitamin D, albumin, creatinine, ALP, urine calcium. Relations: ' + R('calcium-axis', 'calcium', 'calcium axis') + ', ' + R('kidney-stones', 'calcium', 'kidney stones') + '.') +
      P('Recap.', 'Gland senses → PTH → bone, kidney, gut (via vitamin D) → calcium up → PTH off.<ol><li>High calcium: PTH high or normal means parathyroid; PTH low means cancer, vitamin D or sarcoid.</li><li>Low calcium: check albumin, then PTH, vitamin D, magnesium and kidney.</li><li>Correct calcium for albumin before calling it abnormal.</li></ol><b>Trap:</b> a low total calcium with low albumin and no symptoms is often normal.')],
  ], [
    ['c', 'Measured calcium is 7.6 mg/dL and albumin is 2.0 g/dL. Calculate the corrected calcium.', 'Corrected = 7.6 + 0.8 × (4.0 − 2.0) = 7.6 + 1.6 = 9.2 mg/dL, which is normal. The low total came from low albumin.'],
    ['s', 'Calcium 11.8 mg/dL, phosphate low, PTH raised, urine calcium raised. Which organ is the source, and what is the likely cause?', 'The parathyroid gland: PTH is high despite high calcium, so the feedback is not working. A single adenoma is the usual cause.'],
    ['t', 'A patient has tingling lips and cramps after panicked fast breathing. Total calcium is normal. Why the symptoms?', 'Over-breathing causes respiratory alkalosis, so more calcium binds albumin and ionized calcium falls. Total calcium hides this; measure ionized calcium.']
  ]);

  /* ================= Phosphate and magnesium ================= */
  Lab.story('phosphate-magnesium', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'About 85% of the body’s phosphate is in bone and teeth (as calcium phosphate crystals) and most of the rest is inside cells. Magnesium is mainly in bone and inside cells; only about 1% is in blood serum (the liquid part of clotted blood). The small intestine absorbs both from food, and the kidneys (two bean-shaped organs filtering blood in nephrons) are the main controllers of how much is lost in urine.') +
      P('What they are.', 'Phosphate is a negatively charged particle (3.0 to 4.5 mg/dL; 0.97 to 1.45 mmol/L; higher in children). It is part of ATP (adenosine triphosphate, the cell’s energy molecule), of DNA and of cell membranes. Magnesium is a positively charged mineral (1.6 to 2.6 mg/dL; 0.66 to 1.07 mmol/L) that helps hundreds of enzymes, including all that use ATP.') +
      P('Where they begin.', 'Food: phosphate from protein foods, dairy and additives; magnesium from greens, nuts and grains. Vitamin D increases phosphate and calcium absorption.') +
      P('What switches them on and off.', '<ol><li>Parathyroid hormone (PTH, which raises blood calcium) makes the kidney dump phosphate in urine, so phosphate falls when PTH is high.</li><li>Fibroblast growth factor 23 (FGF23, a hormone from bone cells) also makes the kidney lose phosphate and lowers active vitamin D.</li><li>Active vitamin D raises gut phosphate absorption.</li><li>Insulin and glucose push phosphate into cells; alkalosis does too.</li><li>Magnesium is needed for the parathyroid to release PTH and for PTH to work.</li></ol>') +
      P('Life in blood.', 'Phosphate is free; a meal or hemolysis changes it. Serum magnesium is mostly free or bound to albumin; a normal serum level does not exclude whole-body depletion.') +
      F([{ t: 'Food', s: 'gut absorbs phosphate, Mg', c: 'b' }, { t: 'Bone and cells', s: 'store most of both', c: 'b' }, { t: 'PTH and FGF23', s: 'kidney dumps phosphate', c: 'h' },
         { t: 'Magnesium', s: 'lets PTH act', c: 'h' }, { t: 'Kidney handling', s: 'sets blood levels', c: 'h' }, { t: 'Out of range', s: 'muscle, heart, bone', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Phosphate is energy and bone mineral; magnesium is the helper for ATP, nerve signal control and potassium handling.') +
      T(['Organ', 'Normal action', 'When phosphate or magnesium is high', 'When phosphate or magnesium is low'], [
        ['Bone', 'Phosphate hardens bone', 'High phosphate (CKD) → calcium is pulled out of blood; bone disease', 'Low phosphate → soft bone (rickets in children, osteomalacia in adults)'],
        ['Muscle', 'ATP for contraction', 'High magnesium: weak reflexes, weakness', 'Very low phosphate (below about 1.0 mg/dL): muscle weakness, breakdown; low magnesium: cramps, tremor'],
        ['Heart', 'Magnesium steadies the rhythm', 'High magnesium: slow heart, low pressure', 'Low magnesium: rhythm problems (also drives low potassium and low calcium)'],
        ['Red cells and lungs', 'ATP keeps red cells and breathing muscles working', 'Not usually affected', 'Very low phosphate: red cells burst (hemolysis), breathing muscles fail'],
        ['Kidney', 'Controls loss in urine', 'High phosphate with calcium causes calcium-phosphate deposits', 'Wasting of phosphate (high PTH, FGF23) or magnesium (diuretics)']]) +
      P('Knock-on chain.', 'Kidney failure (CKD) → less phosphate lost → phosphate high → calcium falls → PTH rises → bone loses calcium. Low magnesium → PTH low or ineffective → calcium falls and potassium falls that do not correct until magnesium is replaced. Feeding after starvation (refeeding) or insulin → phosphate and potassium move into cells → blood phosphate falls fast. Blood result changes: calcium, potassium, PTH, creatinine.') +
      P('Breakdown and exit.', 'Both leave in urine; magnesium also in stool. In kidney failure both accumulate.')],
    ['Story 3 of 5: When it is high',
      P('Phosphate high.', '<ul><li>Chronic kidney disease (CKD), low PTH (hypoparathyroidism), vitamin D excess.</li><li>Cell breakdown: tumour lysis (cancer cells burst after treatment), rhabdomyolysis (muscle breakdown).</li><li>Artifact: hemolysis, serum left on the clot, paraprotein (abnormal antibody protein in myeloma) in the molybdate method (pseudohyperphosphatemia).</li></ul>') +
      P('Magnesium high.', 'Kidney failure, magnesium-containing antacids and laxatives, and magnesium sulfate therapy (for eclampsia: pregnancy seizures). Check hemolysis.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Phosphate low.', 'High PTH (hyperparathyroidism), vitamin D deficiency, refeeding, alcoholism, DKA (diabetic ketoacidosis) treatment with insulin, respiratory alkalosis, and FGF23-driven losses (tumour-induced osteomalacia, X-linked hypophosphatemia). Persistent urine loss with low serum phosphate points to excess PTH or FGF23.') +
      P('Magnesium low.', 'Alcohol, proton-pump inhibitors (PPIs, stomach-acid drugs), diuretics, diarrhea. It makes low potassium and low calcium refractory (they do not correct). In a depleted patient, fractional excretion of magnesium above about 2% suggests kidney wasting; below 2% suggests gut loss or poor intake.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Use serum or heparin plasma. EDTA (a tube additive that binds metals), citrate and oxalate bind magnesium and calcium and give falsely low results. Phosphate rises with delayed separation and hemolysis; red cells are rich in both.') +
      P('What it cannot tell you.', 'Serum magnesium does not show total body stores.') +
      P('Neighbours.', 'Calcium, PTH, vitamin D, potassium, creatinine, glucose. Relations: ' + R('calcium-axis', 'phosphate-magnesium', 'calcium axis') + ', ' + R('potassium-acid-base', 'phosphate-magnesium', 'potassium and acid-base') + '.') +
      P('Recap.', 'PTH and FGF23 make the kidney lose phosphate; magnesium lets PTH work.<ol><li>High phosphate with low calcium: kidney failure or tumour lysis.</li><li>Low phosphate with high calcium: high PTH.</li><li>Low potassium or calcium that will not correct: check magnesium.</li></ol><b>Trap:</b> a hemolyzed or old sample gives falsely high phosphate and magnesium.')],
  ], [
    ['s', 'Calcium 7.0 mg/dL, phosphate 7.5 mg/dL, creatinine 4.5 mg/dL. Explain the chain and the likely PTH.', 'Kidney failure retains phosphate and cannot make active vitamin D, so calcium falls. PTH is high (secondary hyperparathyroidism).'],
    ['t', 'A patient has low potassium and low calcium that do not respond to replacement. Which test is missing?', 'Magnesium. Low magnesium blocks PTH and causes kidney potassium loss; replace magnesium first.'],
    ['s', 'An alcoholic patient is given glucose and insulin after days without food. Phosphate falls from 3.2 to 0.9 mg/dL. Why, and what is the danger?', 'Refeeding: insulin and glucose move phosphate (and potassium) into cells. Severe low phosphate causes muscle weakness, hemolysis and respiratory failure.']
  ]);

  /* ================= PTH ================= */
  Lab.story('pth', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'The parathyroid glands are usually four tiny glands, each about the size of a grain of rice, lying behind the two lobes of the thyroid in the neck. Each gland is made of chief cells (the cells that make the hormone) that have a calcium-sensing receptor (CaSR, a protein on the cell surface that reads the blood calcium level). The kidneys (bean-shaped filters) and bone are its main targets.') +
      P('What it is.', 'Parathyroid hormone (PTH) is a small protein hormone of 84 amino acids. It is made as a larger pro-hormone (a precursor cut to the active form) and stored in granules. The assay measures “intact” PTH (the whole 84 amino acids) by sandwich immunoassay: about 10 to 65 pg/mL.') +
      P('Where it begins.', 'A fall in blood ionized calcium is detected by the CaSR within seconds; PTH release rises within minutes. Magnesium is needed for release.') +
      P('What switches it on and off.', '<ol><li>Low calcium (or low magnesium early) switches it on.</li><li>High calcium switches it off through the CaSR.</li><li>Active vitamin D (1,25-dihydroxy vitamin D) switches PTH production off by slow feedback.</li><li>High phosphate and low active vitamin D push PTH up (as in kidney failure).</li></ol>') +
      P('Life in blood.', 'PTH travels free and is very short-lived: half-life 2 to 5 minutes. It is cleared by the liver and kidney. It is more stable in EDTA (a tube additive) plasma than serum; separate promptly and keep cool.') +
      F([{ t: 'Blood calcium falls', s: 'CaSR on chief cells', c: 'b' }, { t: 'PTH released', s: 'minutes, half-life 2 to 5', c: 'h' }, { t: 'Bone', s: 'releases calcium', c: 'h' },
         { t: 'Kidney', s: 'keeps Ca, dumps phosphate', c: 'h' }, { t: 'Active vitamin D', s: 'gut absorbs calcium', c: 'h' }, { t: 'Calcium up', s: 'PTH turns off', c: 'b' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'PTH binds a receptor (PTH1R, a protein on the surface of target cells) on bone and kidney cells.') +
      T(['Organ', 'Normal action', 'When PTH is high', 'When PTH is low'], [
        ['Bone', 'Osteoblasts (bone-building cells) signal osteoclasts (bone-dissolving cells) to release calcium; short pulses build bone', 'Sustained excess: bone thinning, fractures, bone pain', 'Bone turns over slowly; calcium is not released'],
        ['Kidney', 'Keeps calcium, dumps phosphate, makes active vitamin D (1-alpha-hydroxylase enzyme)', 'High calcium, low phosphate, kidney stones', 'Low calcium, high phosphate'],
        ['Gut (through vitamin D)', 'More calcium absorbed', 'Extra absorption adds to high calcium', 'Less calcium absorbed'],
        ['Nerve and muscle (through calcium)', 'Normal firing', 'Weakness, constipation', 'Tingling, cramps, tetany'],
        ['Stomach and pancreas (through calcium)', 'Normal secretion', 'Ulcer, pancreatitis risk', 'Little effect']]) +
      P('Knock-on chain.', 'PTH up → calcium up, phosphate down. Chronic kidney disease (CKD) → phosphate up, active vitamin D down → calcium down → PTH up (secondary). Long secondary disease can make the glands independent (tertiary: PTH high with high calcium). Blood result changes: calcium, phosphate, ALP (bone enzyme), 25-hydroxy vitamin D, urine calcium.') +
      P('Breakdown and exit.', 'The liver and kidney cut PTH into fragments; the kidney clears the fragments, so in kidney failure the fragments pile up (older assays overestimated PTH).')],
    ['Story 3 of 5: When it is high',
      P('Types.', T(['Type', 'Calcium', 'Phosphate', 'PTH', 'Why'], [
        ['Primary hyperparathyroidism', 'High', 'Low', 'High or inappropriately normal', 'The gland itself is at fault (adenoma, a benign lump, in about 80 to 85%)'],
        ['Secondary (vitamin D deficiency)', 'Low or normal', 'Low', 'High', 'Gland responds to low calcium'],
        ['Secondary (CKD)', 'Low or normal', 'High', 'High', 'Phosphate retention and low active vitamin D'],
        ['Tertiary', 'High', 'High or variable', 'High', 'Gland has become autonomous after long CKD'],
        ['Familial hypocalciuric hypercalcemia', 'High (mild)', 'Normal', 'Normal or high', 'Inherited receptor set-point; low urine calcium']])) +
      P('Effects.', 'Stones, bone loss, mood change and stomach symptoms. Lithium raises the set-point and can mimic primary disease. Always check 25-hydroxy vitamin D when PTH is high.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low PTH.', 'Hypoparathyroidism (after neck surgery, autoimmune, genetic): calcium low, phosphate high. Low PTH with high calcium points away from the parathyroid: cancer (PTHrP, bone metastases, myeloma), vitamin D toxicity or sarcoid. Low magnesium also silences PTH.') +
      P('Blocked or resisted.', 'Pseudohypoparathyroidism: PTH is high but the receptor pathway fails, so calcium is low, phosphate high and kidney function normal. In dialysis patients the aim is PTH about 2 to 9 times the upper limit, not normal (KDIGO, Kidney Disease: Improving Global Outcomes).')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Interpret PTH only beside a calcium drawn at the same time. “Inappropriately normal” means normal PTH with high calcium: still primary disease. Assay brands differ; high-dose biotin can distort sandwich immunoassays. During parathyroid surgery, a fall of more than 50% from the highest baseline within 10 minutes of removal suggests cure (Miami criterion).') +
      P('What it cannot tell you.', 'It does not locate the adenoma; imaging does. It does not diagnose PTHrP cancer: send PTHrP.') +
      P('Neighbours.', 'Calcium, phosphate, magnesium, 25-hydroxy vitamin D, ALP, creatinine, urine calcium. Relations: ' + R('calcium-axis', 'pth', 'calcium axis') + ', ' + R('kidney-stones', 'pth', 'kidney stones') + '.') +
      P('Recap.', 'Low calcium → PTH → bone, kidney, vitamin D → calcium up.<ol><li>High calcium with high or normal PTH: parathyroid (or familial hypocalciuric hypercalcemia, or lithium).</li><li>High calcium with low PTH: cancer, vitamin D, sarcoid.</li><li>High PTH with low calcium: look for vitamin D deficiency or kidney disease.</li></ol><b>Trap:</b> never read PTH without the calcium.')],
  ], [
    ['s', 'Calcium 11.2 mg/dL, phosphate 2.4 mg/dL, intact PTH 95 pg/mL. What is the type and why is “normal-looking” PTH still abnormal?', 'Primary hyperparathyroidism. With high calcium a healthy gland would be suppressed, so a PTH of 95 (above the 10 to 65 range) is inappropriate.'],
    ['t', 'Calcium 12.8 mg/dL and PTH 4 pg/mL in a patient with weight loss. What next?', 'PTH is suppressed, so the source is not the parathyroid. Look for cancer: PTHrP, SPEP (serum protein electrophoresis) for myeloma, imaging; also check vitamin D and sarcoid.'],
    ['s', 'Calcium 8.0 mg/dL, phosphate 2.5 mg/dL, PTH 150 pg/mL, ALP raised. Which test next?', 'The pattern is secondary hyperparathyroidism from vitamin D deficiency. Measure 25-hydroxy vitamin D.']
  ]);

  /* ================= Vitamin D ================= */
  Lab.story('vitamin-d', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'Skin is the body’s outer layer: its deep cells hold a cholesterol-like molecule (7-dehydrocholesterol). The liver (the large organ under the right ribs) and the kidneys (two bean-shaped filters at the back) add the chemical tags that turn vitamin D into its active form. The small intestine absorbs fat-soluble vitamins with bile (the fat-digesting fluid made by the liver).') +
      P('What it is.', 'Vitamin D is a fat-soluble vitamin that acts like a hormone. D₃ (cholecalciferol) comes from skin and animal foods; D₂ (ergocalciferol) from plants and supplements. The test measures 25-hydroxy vitamin D (25-OH D), the storage form, reference 30 to 60 ng/mL (ABIM).') +
      P('Where it begins.', 'Sunlight (ultraviolet B) on skin turns 7-dehydrocholesterol into D₃. Diet adds a smaller part. Dark skin, high latitude, covering and age lower skin production.') +
      P('How it is made.', '<ol><li>Liver: adds a hydroxyl group (an –OH tag) → 25-OH vitamin D (half-life about 2 to 3 weeks).</li><li>Kidney: a second tag by the enzyme 1-alpha-hydroxylase → 1,25-dihydroxy vitamin D (calcitriol, the active form; half-life hours).</li></ol>') +
      P('What switches it on and off.', 'Parathyroid hormone (PTH) and low phosphate switch kidney activation on; fibroblast growth factor 23 (FGF23, a bone hormone) and high calcium switch it off. Some tissues (immune cells in sarcoidosis) make active vitamin D without control.') +
      P('Life in blood.', 'Carried by vitamin D-binding protein. 25-OH D is the test of status; 1,25 is measured only in kidney disease, granulomatous disease and some phosphate disorders.') +
      F([{ t: 'Sunlight on skin', s: 'plus food and pills', c: 'b' }, { t: 'Liver', s: '25-OH D (storage)', c: 'b' }, { t: 'Kidney', s: '1,25-(OH)2 D (active)', c: 'h' },
         { t: 'Gut', s: 'absorbs calcium, phosphate', c: 'h' }, { t: 'Bone', s: 'mineralizes', c: 'h' }, { t: 'Low D', s: 'PTH up, soft bone', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Active vitamin D binds a receptor inside cells (the vitamin D receptor (VDR)) and switches genes on, mainly in gut, bone and parathyroid.') +
      T(['Organ', 'Normal action', 'When vitamin D is high', 'When vitamin D is low'], [
        ['Gut', 'More calcium and phosphate absorbed', 'Too much calcium absorbed: high calcium', 'Poor absorption: low calcium and phosphate'],
        ['Bone', 'Supplies minerals to harden bone', 'Bone loss at extreme doses', 'Soft bone: rickets in children (bowed legs), osteomalacia in adults (bone pain, muscle weakness)'],
        ['Parathyroid', 'Restrains PTH', 'PTH suppressed', 'PTH rises (secondary hyperparathyroidism)'],
        ['Kidney', 'Keeps calcium and phosphate', 'High urine calcium, stones, kidney injury', 'Little direct effect; failing kidneys cannot activate it'],
        ['Muscle and immune cells', 'Muscle strength; immune signalling', 'Weakness from high calcium', 'Weakness, falls; possible infection risk']]) +
      P('Knock-on chain.', 'Low vitamin D → less calcium absorbed → calcium low-normal → PTH rises → calcium restored but phosphate falls and bone loses mineral → ALP (the bone enzyme) rises. Kidney failure → no active vitamin D → low calcium, high phosphate. Blood result changes: calcium, phosphate, PTH, ALP.') +
      P('Breakdown and exit.', 'The liver turns it into inactive forms that leave in bile (by the 24-hydroxylase enzyme). Cholestasis and fat malabsorption cause deficiency because the vitamin needs bile to be absorbed.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', 'Almost always over-supplementation (very large doses). Rarely a granulomatous disease (sarcoidosis, tuberculosis) where inflamed tissue makes active vitamin D, or lymphoma.') +
      P('Effects and next step.', 'Calcium high, PTH suppressed (low), phosphate high-normal; stones, kidney injury, nausea, thirst. 25-OH D above about 100 to 150 ng/mL risks toxicity. If calcium is high with a normal 25-OH D, measure 1,25-dihydroxy vitamin D, PTH and PTHrP. Stop supplements and give fluids.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Causes of low 25-OH D.', '<ul><li>Little sun, dark skin, elderly, covering clothing, breastfed infants without supplements.</li><li>Obesity (the vitamin is trapped in fat).</li><li>Malabsorption: celiac disease, cystic fibrosis, bile duct obstruction, bariatric surgery.</li><li>Liver disease (no 25-hydroxylation); drugs: phenytoin, rifampicin, long-term steroids.</li></ul>') +
      P('Interpretation.', 'Below about 20 ng/mL: deficient; 20 to 30: insufficient; 30 to 100: sufficient (guidelines differ). Typical pattern in deficiency: calcium low or normal, phosphate low, PTH high, ALP high. Kidney disease: 25-OH D can be normal but active 1,25 is low. Vitamin D-dependent or resistant rickets: a defect in the activating enzyme or the receptor; 1,25 high with a receptor defect.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Immunoassay is routine; liquid chromatography with tandem mass spectrometry (LC-MS/MS) is the reference method. Measure 25-OH D, not 1,25, for status. The value does not change within hours, so no fasting is needed.') +
      P('What it cannot tell you.', 'It does not tell bone health by itself; read with calcium, phosphate, PTH and ALP. In chronic kidney disease (CKD) it does not show active hormone.') +
      P('Neighbours.', 'Calcium, phosphate, PTH, ALP, creatinine and eGFR (estimated glomerular filtration rate), bile and fat tests. Relations: ' + R('calcium-axis', 'vitamin-d', 'calcium axis') + '. See also the bile obstruction and fat malabsorption relation, which covers the other fat-soluble vitamin (K).') +
      P('Recap.', 'Skin → liver (25-OH) → kidney (1,25) → gut absorbs calcium.<ol><li>Low 25-OH D with high PTH and ALP: osteomalacia or rickets risk.</li><li>High calcium with low PTH: check vitamin D toxicity, then PTHrP and sarcoid.</li><li>Fat malabsorption or cholestasis: expect low vitamin D (and A, E, K).</li></ol><b>Trap:</b> 25-OH D can look normal in CKD while active vitamin D is low.')],
  ], [
    ['s', '25-OH vitamin D is 12 ng/mL, calcium 8.7 mg/dL, phosphate 2.4 mg/dL, PTH 120 pg/mL, ALP 190 U/L. Interpret.', 'Vitamin D deficiency with secondary hyperparathyroidism and early bone mineral loss (osteomalacia pattern): PTH holds calcium nearly normal while phosphate falls and ALP rises.'],
    ['t', 'A child has bowed legs. Name two causes of vitamin D deficiency to ask about.', 'Poor sun exposure and breast-feeding without supplements; also dark skin, malabsorption or a liver or kidney problem.'],
    ['s', 'Calcium 12.0 mg/dL, PTH 5 pg/mL, 25-OH D 160 ng/mL. What is the cause?', 'Vitamin D toxicity from high-dose supplements: calcium high, PTH suppressed, 25-OH D above the toxic threshold.']
  ]);
})();
