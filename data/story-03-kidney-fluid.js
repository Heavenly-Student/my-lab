/* Segment G3: kidney and fluid balance (creatinine, urea, uric-acid, cystatin-egfr, temp-fluid-regulation) as full five-block stories. Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= Creatinine ================= */
  Lab.story('creatinine', [
    ['Story 1 of 5: Origin and cascade',
      P('The organs.', 'Skeletal muscle (the muscle you move, about 40% of body weight, built of long fibres) stores energy as phosphocreatine. The kidneys are two bean-shaped organs, each about 11 cm long, under the back ribs. Each holds about a million nephrons (the working units); a nephron is a glomerulus (a tuft of tiny blood capillaries that acts as a filter) joined to a tubule (a long tube that reclaims what the body needs and passes the rest to urine).') +
      P('What it is.', 'Creatinine is a small waste molecule made from creatine (a store of quick energy in muscle). Creatine itself is made by the kidney, liver and pancreas from amino acids and taken up by muscle. A steady small share of muscle creatine and phosphocreatine (about 1 to 2% a day) turns spontaneously into creatinine and leaks into blood. Reference range (ABIM): men 0.7 to 1.3 mg/dL (62 to 115 µmol/L), women 0.5 to 1.1 mg/dL (44 to 97 µmol/L).') +
      P('What sets the level.', 'Production depends on muscle mass, so it is lower in older people, women and wasting, and higher in muscular people. A big cooked-meat meal or a creatine supplement raises it a little. The level is steady from day to day, so a change means a change in kidney clearance.') +
      P('Life in blood and exit.', 'Creatinine is freely filtered by the glomerulus, is not reclaimed by the tubule, and a small share (about 10 to 20%) is added to urine by tubular secretion (active pumping from blood into the tubule). Trimethoprim and cimetidine (drugs) block that pumping and raise creatinine without a true fall in filtration. Creatinine rises clearly only after about half the nephrons are lost.') +
      P('How it is measured.', 'Jaffe method: creatinine with alkaline picrate gives an orange-red colour, read as a rate. It also reacts with glucose, ketones, bilirubin and cefoxitin (an antibiotic). Enzymatic (creatininase) methods are more specific. Both are standardized to isotope dilution mass spectrometry (IDMS), the reference method.') +
      F([{ t: 'Muscle creatine', s: 'steady small leak', c: 'b' }, { t: 'Creatinine in blood', s: 'level set by muscle mass', c: 'b' }, { t: 'Glomerulus filters it', s: 'not reclaimed by tubule', c: 'h' },
         { t: 'Tubule secretes a little', s: 'trimethoprim blocks this', c: 'h' }, { t: 'Urine', s: 'exit; used for clearance', c: 'b' }, { t: 'Fewer nephrons', s: 'creatinine rises (late)', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Creatinine itself does little; it is a marker of the kidney’s filtering. “High” and “low” describe the blood result.') +
      T(['Organ or factor', 'Normal action', 'When creatinine is high', 'When creatinine is low'], [
        ['Muscle (the source)', 'Releases creatinine at a steady rate', 'Heavy muscle, muscle injury, creatine supplement, big meat meal', 'Low muscle mass: elderly, women, wasting, amputation'],
        ['Glomerulus (filter)', 'Filters it freely', 'Filtration falls: acute kidney injury (AKI), chronic kidney disease (CKD), glomerulonephritis (inflamed filters)', 'Not applicable'],
        ['Tubule', 'Secretes a little', 'Trimethoprim or cimetidine block secretion', 'Not applicable'],
        ['Blood volume and flow', 'Keeps kidney perfused', 'Pre-renal: dehydration, bleeding, heart failure; creatinine up with urea up more', 'Pregnancy and overhydration lower it'],
        ['Urinary tract (the drain)', 'Carries urine out', 'Post-renal: stones or an enlarged prostate block flow and back-pressure cuts filtration', 'Not applicable']]) +
      P('Knock-on chain.', 'Filtration falls → creatinine and urea rise → potassium, phosphate and acid are kept → potassium up, bicarbonate down → kidney makes less erythropoietin (EPO, the hormone that tells marrow to make red cells) and less active vitamin D → hemoglobin falls, calcium falls, parathyroid hormone (PTH) rises. Pre-renal low flow → urea rises faster than creatinine → the ratio of blood urea nitrogen (BUN) to creatinine goes above 20.') +
      P('Staging acute injury.', 'KDIGO (Kidney Disease: Improving Global Outcomes) defines AKI by any one of: a rise of 0.3 mg/dL (26.5 µmol/L) or more within 48 hours; 1.5 times baseline or more within 7 days; urine below 0.5 mL/kg/h for 6 hours. Stage 1 is 1.5 to 1.9 times baseline; stage 2 is 2.0 to 2.9 times; stage 3 is 3.0 times, 4.0 mg/dL or more, or dialysis. The baseline matters: a modest value may be AKI if it started low.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', '<ul><li><b>Pre-renal (before the kidney):</b> dehydration, bleeding, heart failure. Urea also high; BUN:creatinine above 20; recovers with fluids.</li><li><b>Intrinsic (in the kidney):</b> AKI (for example acute tubular necrosis, death of tubule cells), glomerulonephritis, CKD, toxic drugs, diabetes, high blood pressure. Protein, blood or casts in urine.</li><li><b>Post-renal (after the kidney):</b> blocked flow; low urine output; ultrasound shows swollen kidneys.</li><li><b>Not the kidney:</b> muscle injury, big meat meal, creatine supplement, trimethoprim or cimetidine, and Jaffe interference.</li></ul>') +
      P('Effect.', 'A true rise means fewer working nephrons; the downstream chain in Story 2 follows. A rise of only 0.3 mg/dL can already be AKI.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low.', 'Low muscle mass (elderly, wasting, amputation), pregnancy (filtration rises) and overhydration. A low value can hide kidney disease, which is why creatinine can look normal in a frail older person who has lost half their kidney function.') +
      P('Blind spots.', 'Creatinine is slow: it needs about half the nephrons gone before it rises clearly, and the relation is a curve, so a small rise at the start means a big fall in filtration. It also assumes steady state; in AKI the true filtration is lower than the number suggests. When muscle mass is unusual, cystatin C is a better partner.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Creatinine, with age and sex, gives the estimated glomerular filtration rate (eGFR). It is the everyday kidney test, followed with urea, electrolytes, urinalysis and urine albumin-to-creatinine ratio (ACR).') +
      P('What it cannot tell you.', 'It does not give the cause (pre-renal, intrinsic or post-renal), and a normal value does not exclude early disease. Always compare with the patient’s own baseline.') +
      P('Neighbours.', 'Urea, cystatin C, potassium, bicarbonate, urinalysis, ultrasound. Relations: ' + R('prerenal-renal-postrenal', 'creatinine', 'pre-renal, renal or post-renal') + ', ' + R('glomerular-disease', 'creatinine', 'glomerular disease') + ', ' + R('blood-without-rbc', 'creatinine', 'blood without red cells') + ', ' + R('drug-interference', 'creatinine', 'drug interference') + ', ' + R('secondary-hypertension-workup', 'creatinine', 'secondary hypertension work-up') + '. See also the decision tree on raised creatinine.') +
      P('Recap.', 'Muscle → blood → glomerulus → urine; the level reflects clearance when muscle mass is steady.<ol><li>Creatinine and urea both up with ratio above 20: pre-renal; give fluids and recheck.</li><li>Both up with protein, blood or casts in urine: the kidney itself.</li><li>Low urine output, swollen kidneys on ultrasound: relieve the blockage.</li></ol><b>Trap:</b> a normal creatinine in a person with little muscle can hide a large fall in filtration; trimethoprim can raise it without harm.')],
  ], [
    ['r', 'Why does creatinine rise late in kidney disease?', 'The kidney has a large reserve and the relation is a curve: about half the nephrons must be lost before the blood level rises clearly. Early disease can have a normal creatinine.'],
    ['s', 'A man starts trimethoprim; creatinine goes from 1.0 to 1.3 mg/dL, urea and urine are normal, and he feels well. What happened?', 'Trimethoprim blocks tubular secretion of creatinine, so blood creatinine rises without a true fall in filtration. Cystatin C would stay normal. Recheck after the drug course.'],
    ['c', 'Baseline creatinine is 0.8 mg/dL and today it is 1.7 mg/dL. What KDIGO stage is this?', '1.7 ÷ 0.8 = 2.1 times baseline, which is 2.0 to 2.9 times, so stage 2.']
  ]);

  /* ================= Urea (BUN) ================= */
  Lab.story('urea', [
    ['Story 1 of 5: Origin and cascade',
      P('The organs.', 'The liver (upper right abdomen, built of hepatocytes, its working cells) makes urea; the kidneys (two bean-shaped organs under the back ribs, each with about a million nephrons, filter units) remove it. Urea is a small, neutral, water-soluble molecule that carries two nitrogen atoms.') +
      P('What it is.', 'Urea is the safe end product of protein breakdown. Blood urea nitrogen (BUN) reports only the nitrogen part: urea (mg/dL) = BUN × 2.14, and BUN (mg/dL) = urea (mmol/L) × 2.8. The range is BUN 8 to 20 mg/dL (urea 2.9 to 7.1 mmol/L).') +
      P('Where it begins.', 'Amino acids from food or from body protein lose their amino group, which releases ammonia (NH₃, a toxic nitrogen waste). Hepatocytes convert ammonia to urea in the urea cycle (a loop of five liver enzymes). Blood carries urea to the kidney.') +
      P('What turns it up or down.', 'A high-protein diet, bleeding into the gut, steroids, fever, burns and sepsis (body protein is broken down) raise it. Low protein intake, severe liver failure, overhydration and pregnancy lower it.') +
      P('Life in blood and exit.', 'Urea spreads through all body water. The glomerulus (filter) passes it freely; the tubule then reclaims about 40 to 50%, more when the person is dehydrated because slow tubule flow and the hormone ADH (antidiuretic hormone, which saves water) let more go back. So urea rises with both kidney failure and dehydration and is less specific than creatinine.') +
      P('How it is measured.', 'Urease splits urea into ammonia, which glutamate dehydrogenase uses with NADH (a coenzyme that absorbs light at 340 nm); the fall in absorbance is proportional to urea. Fluoride inhibits urease, so sodium fluoride (gray) tubes are unsuitable, and ammonium heparin adds ammonia.') +
      F([{ t: 'Protein breakdown', s: 'amino acids lose NH₃', c: 'b' }, { t: 'Liver urea cycle', s: 'NH₃ becomes urea', c: 'h' }, { t: 'Urea in blood', s: 'spreads through body water', c: 'b' },
         { t: 'Glomerulus filters', s: 'freely', c: 'h' }, { t: 'Tubule reclaims 40 to 50%', s: 'more if dehydrated', c: 'h' }, { t: 'Urine', s: 'exit', c: 'b' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Urea is mostly a waste product, but it shows the state of the liver, the kidney and the volume of blood. “High” and “low” describe the blood result.') +
      T(['Organ or process', 'Normal action', 'When urea is high', 'When urea is low'], [
        ['Liver', 'Makes urea from ammonia', 'Not applicable', 'Severe liver failure: urea falls, ammonia rises'],
        ['Kidney filter', 'Filters urea freely', 'Failing filtration: urea builds up (uremia)', 'Not applicable'],
        ['Kidney tubule', 'Reclaims 40 to 50%', 'Dehydration or low flow: more reclaimed, urea up more than creatinine', 'Overhydration: more lost'],
        ['Gut', 'Digests protein; bacteria split some urea', 'Bleeding into the gut is a protein load: urea up', 'Not applicable'],
        ['Brain, heart and platelets', 'Spared', 'Uremia: confusion, pericarditis (inflamed heart lining), poor platelet function', 'Not applicable']]) +
      P('Knock-on chain.', 'Low kidney blood flow → slow tubule flow → more urea reclaimed → BUN up more than creatinine → BUN:creatinine above 20 (pre-renal). Bleeding in the stomach → blood protein digested → BUN rises, with creatinine normal. Liver failure → ammonia not turned into urea → ammonia up (brain), BUN low.') +
      P('Breakdown and exit.', 'Urea is not broken down by the body; the kidney removes it. Dialysis adequacy uses the urea reduction ratio and Kt/V, both from pre- and post-dialysis urea.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', '<ul><li>Kidney disease or low kidney blood flow (dehydration, shock, heart failure): creatinine also high.</li><li>Urea high with normal creatinine: high-protein diet, gut bleeding, early dehydration, steroids, tissue breakdown.</li><li>Obstruction of urine flow.</li></ul>') +
      P('The BUN:creatinine ratio.', '<ul><li>Above 20: pre-renal cause, gut bleed or steroids; urine concentrated; repeat after fluids.</li><li>About 10 to 20 with both high: the kidney itself (urinalysis shows protein, blood or casts).</li><li>Below 10: liver disease or low protein intake.</li></ul>')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low.', 'Severe liver failure (the cycle fails), low protein intake, malnutrition, overhydration and pregnancy. In liver failure, urea low with ammonia high tells you the organ.') +
      P('Blocked.', 'An inherited urea-cycle enzyme defect lowers urea and raises ammonia from birth. A blocked urinary tract raises urea because it cannot leave. In both cases read urea with creatinine and ammonia, not alone.') +
      P('Sample errors.', 'Fluoride tubes inhibit urease and give falsely low values; ammonium heparin adds ammonia and gives falsely high values.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Urea with creatinine gives the BUN:creatinine ratio, a clue to pre-renal causes, gut bleeding, steroids or liver disease. It supports eGFR and dialysis monitoring.') +
      P('What it cannot tell you.', 'It is less specific for kidney filtration than creatinine because diet, bleeding, steroids and hydration move it.') +
      P('Neighbours.', 'Creatinine, ammonia, albumin, prothrombin time (PT) and the international normalized ratio (INR, a standardized clotting time), bilirubin, urinalysis, hemoglobin. Relations: ' + R('prerenal-renal-postrenal', 'urea', 'pre-renal, renal or post-renal') + ', ' + R('urea-liver-ammonia', 'urea', 'urea, liver and ammonia') + '.') +
      P('Recap.', 'Protein → ammonia → liver → urea → kidney (filtered, partly reclaimed).<ol><li>Ratio above 20: dehydration, gut bleed or steroids.</li><li>Both high with protein or casts in urine: kidney disease.</li><li>Low urea with high ammonia: liver failure.</li></ol><b>Trap:</b> a high urea alone is not proof of kidney disease.')],
  ], [
    ['r', 'Why can urea rise in dehydration while creatinine barely changes?', 'Slow tubule flow lets more urea be reclaimed (40 to 50% normally, more when dry), but creatinine is not reclaimed. So BUN rises out of proportion and the ratio goes above 20.'],
    ['c', 'BUN is 60 mg/dL and creatinine 1.5 mg/dL. Calculate the ratio and urea in mg/dL. What does it suggest?', 'Ratio = 60 ÷ 1.5 = 40. Urea = 60 × 2.14 = 128 mg/dL. A ratio above 20 suggests pre-renal causes or a gut bleed; check hydration and hemoglobin.'],
    ['t', 'A BUN result is unexpectedly low on a sodium fluoride tube. What went wrong?', 'Fluoride inhibits urease, the enzyme the method uses, so urea is under-measured. Use a serum or heparin (not ammonium heparin) sample.']
  ]);

  /* ================= Uric acid ================= */
  Lab.story('uric-acid', [
    ['Story 1 of 5: Origin and cascade',
      P('The organs.', 'The liver and the gut lining make most uric acid; the kidneys (two bean-shaped organs under the back ribs, filtering blood through glomeruli, tufts of tiny capillaries) remove two thirds of it, and the gut removes the rest. Joints (where two bones meet, cushioned by cartilage and bathed in synovial fluid) are where excess uric acid does its damage.') +
      P('What it is.', 'Uric acid is the end product of purine breakdown. Purines (adenine and guanine) are bases in DNA, RNA and ATP (the cell’s energy molecule), so they come from cell turnover and from food (meat, organ meats, seafood, beer, fructose). In blood it is present as urate. Range: 3.0 to 7.0 mg/dL (178 to 416 µmol/L) overall; many labs print men 3.5 to 7.2 and women 2.6 to 6.0 mg/dL (some use 2.4).') +
      P('How it is made.', 'Adenine and guanine are converted to hypoxanthine, then xanthine, then uric acid by the enzyme xanthine oxidase. Humans lack uricase (the enzyme that turns urate into the more soluble allantoin), so urate stays the end product and sits close to its solubility limit, about 6.8 mg/dL at body temperature.') +
      P('What turns it up or down.', 'Diet, alcohol (more production and less excretion), fructose and cell breakdown raise it; thiazide diuretics and low kidney function reduce excretion. Allopurinol blocks xanthine oxidase; probenecid (a uricosuric, a drug that makes the kidney excrete more) blocks reclaiming in the tubule; rasburicase is an infused uricase.') +
      P('Life in blood and exit.', 'Urate is largely free in plasma, is filtered, mostly reclaimed in the proximal tubule (the first part of the tubule), then partly secreted, so only a modest share of the filtered amount leaves. Acid urine (pH 5.5 or less) favours uric acid crystals.') +
      F([{ t: 'Cell turnover and diet', s: 'purines: adenine, guanine', c: 'b' }, { t: 'Xanthine oxidase', s: 'steps end in urate', c: 'h' }, { t: 'Urate in blood', s: 'near its solubility limit', c: 'b' },
         { t: 'Kidney excretes about 2/3', s: 'gut about 1/3', c: 'h' }, { t: 'Excess urate', s: 'crystals in joint or urine', c: 'w' }, { t: 'Gout or stones', s: 'pain, swelling, colic', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Urate crystallizes where it is concentrated or cold. “High” and “low” describe the blood result.') +
      T(['Organ or tissue', 'Normal action', 'When urate is high', 'When urate is low'], [
        ['Joints', 'No role; free urate stays dissolved', 'Needle-shaped monosodium urate crystals: gout (sudden, painful, red, hot joint, often the big toe)', 'Not applicable'],
        ['Kidney and urine', 'Excretes urate', 'Uric acid stones (especially in acid urine); urate crystals blocking tubules in tumour lysis', 'Low in Fanconi syndrome (tubule fails to reclaim urate)'],
        ['Soft tissue', 'No role', 'Tophi (chalky urate lumps under the skin)', 'Not applicable'],
        ['Blood chemistry', 'Antioxidant role (minor)', 'Linked with kidney disease and high blood pressure', 'Low with allopurinol, SIADH (syndrome of inappropriate antidiuretic hormone secretion), severe liver disease, Wilson disease, high-dose vitamin C (falsely low)']]) +
      P('Knock-on chain.', 'Chemotherapy or a fast-growing cancer → cells die in bulk (tumour lysis) → purines → huge urate, plus potassium and phosphate released and calcium lowered → urate crystals block tubules → acute kidney injury → potassium rises further. chronic kidney disease (CKD) → less excretion → urate up → gout. Acid urine → uric acid stone, which is radiolucent (not seen on plain X-ray) but visible on ultrasound and computed tomography (CT); raising urine pH to about 6.0 to 6.5 prevents and 6.5 to 7 dissolves them.') +
      P('Breakdown and exit.', 'Urate is excreted by kidney (about two thirds) and gut. Uricase (rasburicase as a drug) breaks it to allantoin.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', '<ul><li><b>Less excretion:</b> CKD, thiazide diuretics, low-dose aspirin, dehydration, preeclampsia.</li><li><b>More production:</b> high-purine diet, alcohol, fructose, leukemia or lymphoma, chemotherapy, psoriasis, tumour lysis, inherited enzyme defects.</li><li><b>Other:</b> lead poisoning.</li></ul>') +
      P('Effects.', 'Gout, uric acid stones, tophi and kidney damage. A normal serum urate during an acute flare does not exclude gout.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low.', 'Allopurinol (blocked xanthine oxidase), SIADH, Fanconi syndrome, Wilson disease, severe liver disease and recent high-dose vitamin C (it competes in the colour reaction and gives a falsely low result).') +
      P('Treatment target.', 'On treatment the goal is a urate below 6 mg/dL (360 µmol/L). Start allopurinol after a flare has settled, with colchicine to prevent flares. testing for the human leukocyte antigen (HLA) type HLA-B*58:01 is advised before allopurinol in high-risk groups (Han Chinese, Thai and Korean ancestry) because of severe skin reactions. Probenecid is an alternative when kidney function allows.') +
      P('Rasburicase sample.', 'Urate keeps falling in the tube after rasburicase; follow the lab procedure (pre-chilled tube, ice, fast spin) when measuring it.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Serum urate shows how much urate the body holds and helps monitor gout treatment and tumour lysis. Gout is diagnosed by crystals in joint fluid: needle-shaped, negatively birefringent monosodium urate; pseudogout (calcium pyrophosphate) shows rhomboid, weakly positively birefringent crystals.') +
      P('What it cannot tell you.', 'A normal value does not exclude gout during a flare; a high value without symptoms is not gout.') +
      P('Neighbours.', 'Creatinine and eGFR, urine pH and crystals, calcium, potassium, phosphate, joint fluid microscopy. Relation: ' + R('kidney-stones', 'uric-acid', 'kidney stones') + '. See also the cases on gout with normal urate, tumour lysis and uric acid stone.') +
      P('Recap.', 'Purines → xanthine oxidase → urate → kidney and gut → crystals when too much or too acid.<ol><li>Hot painful joint with normal urate: look for crystals in joint fluid.</li><li>Chemotherapy, high urate, potassium and phosphate, low calcium, rising creatinine: tumour lysis; treat at once.</li><li>Stone in acidic urine, radiolucent: uric acid; alkalinize urine.</li></ol><b>Trap:</b> vitamin C falsely lowers urate.')],
  ], [
    ['r', 'Why can serum urate be normal during an acute gout flare?', 'Crystals have already left the blood and settled in the joint, and a flare can lower the level. Diagnosis rests on needle-shaped, negatively birefringent crystals in joint fluid.'],
    ['s', 'Two days after chemotherapy for lymphoma, a patient has high urate, potassium and phosphate, low calcium and rising creatinine. Name the syndrome and the chain.', 'Tumour lysis syndrome: dying cells release purines (urate), potassium and phosphate; phosphate binds calcium; urate crystals block tubules and cause acute kidney injury. Treat with fluids and allopurinol or rasburicase and watch potassium.'],
    ['t', 'A stone is not seen on plain X-ray but is seen on ultrasound, and urine pH is 5.3. What is it and how is it prevented?', 'Probably a uric acid stone (radiolucent). Raise urine pH to about 6.0 to 6.5 and drink more fluid; allopurinol is second line.']
  ]);

  /* ================= Cystatin C, eGFR and CKD staging ================= */
  Lab.story('cystatin-egfr', [
    ['Story 1 of 5: Origin and cascade',
      P('The organ.', 'The kidneys are two bean-shaped organs about 11 cm long, behind the abdomen under the back ribs. Each holds about a million nephrons (working units). A nephron starts with the glomerulus, a tuft of tiny capillaries that filters blood, followed by a tubule that reclaims what the body needs. The glomerular filtration rate (GFR) is the volume of plasma the glomeruli filter each minute, usually given per 1.73 m² of body surface; healthy young adults filter about 100 to 125 mL/min and the rate slowly falls with age.') +
      P('What cystatin C is.', 'Cystatin C is a small protein made at a steady rate by every nucleated cell (a cell with a nucleus). It is freely filtered, then taken up and broken down in the tubule, and it is not secreted, so its level in blood follows GFR and hardly depends on muscle mass. Healthy adults under 60 have about 0.6 to 1.0 mg/L (some labs print up to about 1.15; it rises with age and varies by assay). It is raised a little by thyroid disease, steroids, inflammation, obesity and smoking. It is measured by immunoassay (a test that uses antibodies).') +
      P('What eGFR is.', 'The estimated GFR (eGFR) is a calculation from serum creatinine (or cystatin C), age and sex. The current equation is the Chronic Kidney Disease Epidemiology Collaboration (CKD-EPI) 2021 equation, which has no race term; a combined creatinine and cystatin C equation is more accurate when muscle mass is unusual.') +
      P('Staging.', 'Chronic kidney disease means eGFR below 60 or kidney damage (such as albuminuria, albumin in urine) for at least 3 months. Stage (G1): 90 or more; (G2): 60 to 89; (G3a): 45 to 59; (G3b): 30 to 44; (G4): 15 to 29; (G5): below 15 (kidney failure). The urine albumin-to-creatinine ratio (ACR) adds three categories: (A1) below 30, (A2) 30 to 300 and (A3) above 300 mg/g.') +
      F([{ t: 'All nucleated cells', s: 'make cystatin C steadily', c: 'b' }, { t: 'Cystatin C in blood', s: 'level reflects filtration', c: 'b' }, { t: 'Glomerulus filters it', s: 'tubule destroys it', c: 'h' },
         { t: 'Creatinine, age, sex', s: 'plus or minus cystatin C', c: 'b' }, { t: 'eGFR calculated', s: 'CKD-EPI 2021', c: 'b' }, { t: 'Stage G1 to G5, A1 to A3', s: 'sets risk and plan', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'GFR is a measure of the kidney itself; its fall has effects on every organ. “High” means high filtration; “low” means low filtration (CKD).') +
      T(['Organ or system', 'Normal action', 'When filtration is high', 'When filtration is low (CKD)'], [
        ['Nephrons', 'Filter about 100 to 125 mL/min', 'Early diabetes, pregnancy: hyperfiltration (filters overwork)', 'Fewer nephrons, scarring; protein in urine'],
        ['Potassium and acid', 'Kidney removes potassium and acid', 'Not applicable', 'Potassium up, bicarbonate down (metabolic acidosis)'],
        ['Bone and minerals', 'Activates vitamin D, removes phosphate', 'Not applicable', 'Phosphate up, calcium down, PTH (parathyroid hormone) up'],
        ['Red cells', 'Makes erythropoietin (EPO), the hormone that tells marrow to make red cells', 'Not applicable', 'Anemia (low hemoglobin)'],
        ['Blood pressure and fluid', 'Balances salt and water', 'Not applicable', 'Salt and water kept: swelling, high blood pressure; heart strain']]) +
      P('Knock-on chain.', 'Less filtration → creatinine, urea and cystatin C rise → potassium and phosphate rise → bicarbonate and calcium fall, PTH rises, hemoglobin falls → bone disease, heart disease, anemia. Albuminuria (a leaky filter) marks damage even when eGFR is still normal.') +
      P('Breakdown and exit.', 'The kidney clears creatinine and urea in urine; cystatin C is broken down in the tubule. Drugs cleared by the kidney need dose adjustments.')],
    ['Story 3 of 5: When it is high',
      P('High cystatin C.', 'Reduced filtration, often earlier than creatinine; useful when muscle mass is unusual or in cirrhosis. Inflammation, thyroid disease, steroids and obesity can raise it slightly.') +
      P('High eGFR.', 'A high eGFR is usually normal for a young adult. Hyperfiltration in early diabetes is real; in a person with muscle wasting, a “high” eGFR from creatinine may only reflect low production.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low eGFR.', '<ul><li>Below 60 for more than 3 months: CKD. Repeat over 3 months, check urine ACR and urinalysis, add cystatin C and ultrasound.</li><li>A sudden fall (creatinine up 0.3 mg/dL or more in 48 hours or 1.5 times baseline in 7 days): acute kidney injury; check urine output, casts, potassium, bicarbonate and look for obstruction.</li></ul>') +
      P('Where eGFR is unreliable.', 'AKI (not steady state), pregnancy, extremes of muscle mass or body size, amputation, a high-meat meal or creatine supplement. Some drug labels (several direct oral anticoagulants) use the Cockcroft-Gault creatinine clearance, which is not the same as eGFR; check which one the source asks for.') +
      P('Clearance and risk.', 'Creatinine clearance = (urine creatinine × urine volume per minute) ÷ plasma creatinine; it needs a complete 24-hour urine. The kidney failure risk equation (KFRE) uses age, sex, eGFR and ACR for 2- and 5-year risk; NICE (2021) suggests referral above 5% five-year risk.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'eGFR and stage guide diagnosis, dosing and referral. Cystatin C adds a second look when creatinine is misleading. The ACR adds the damage axis.') +
      P('What it cannot tell you.', 'One eGFR does not make CKD; chronicity is shown by 3 months. It does not say why the kidney is sick.') +
      P('Neighbours.', 'Creatinine, urea, potassium, bicarbonate, calcium, phosphate, PTH, hemoglobin, urinalysis, ACR. Relation: ' + R('glomerular-disease', 'cystatin-egfr', 'glomerular disease') + '. See also the decision tree on raised creatinine.') +
      P('Recap.', 'All cells make cystatin C → filtered and destroyed → level follows GFR; creatinine plus age and sex gives eGFR.<ol><li>eGFR below 60 for 3 months or albuminuria: CKD; stage G and A.</li><li>Sudden creatinine rise: AKI; find pre-renal, renal or post-renal cause.</li><li>Unusual muscle mass: use cystatin C or the combined equation.</li></ol><b>Trap:</b> a single low eGFR after a meat meal or in AKI is not CKD.')],
  ], [
    ['c', 'Urine creatinine is 90 mg/dL, a 24-hour urine volume is 1,440 mL (1 mL/min) and plasma creatinine is 1.0 mg/dL. Calculate the creatinine clearance.', '(90 mg/dL × 1 mL/min) ÷ 1.0 mg/dL = 90 mL/min. An incomplete collection would underestimate it.'],
    ['s', 'A patient with eGFR 38 mL/min/1.73 m² and ACR 450 mg/g for 6 months: what is the stage and what else is expected?', 'G3b A3 (eGFR 30 to 44, ACR above 300). Expect high potassium and phosphate, low bicarbonate, calcium and hemoglobin, and raised PTH; high risk of progression.'],
    ['t', 'Why is cystatin C preferred in a very muscular bodybuilder or a patient with muscle wasting?', 'Creatinine depends on muscle mass, so it over- or under-estimates filtration there. Cystatin C is made by all nucleated cells at a steady rate and hardly depends on muscle.']
  ]);

  /* ================= Blood, temperature and fluid regulation ================= */
  Lab.story('temp-fluid-regulation', [
    ['Story 1 of 5: Origin and cascade',
      P('The organs.', 'The hypothalamus is a region about the size of an almond at the base of the brain; it acts as the body’s thermostat and water sensor and makes antidiuretic hormone (ADH, also called vasopressin, which tells the kidney to save water). The skin holds blood vessels and sweat glands. The kidneys (two bean-shaped organs under the back ribs, each with about a million filter units called nephrons) set how much water and salt are kept. Blood itself is the passive carrier: plasma, its liquid part, is about 90% water.') +
      P('What is regulated.', '<ul><li><b>Temperature:</b> about 37 °C in the core.</li><li><b>Osmolality</b> (concentration of dissolved particles in plasma): about 275 to 295 mOsm/kg, mostly set by sodium (136 to 145 mmol/L).</li><li><b>Volume:</b> the amount of blood in the vessels.</li></ul>') +
      P('The sensors and the first signal.', 'Thermostat neurons in the hypothalamus sense blood temperature. Osmoreceptors (cells that sense plasma concentration) in the hypothalamus detect a rise of only 1 to 2% in osmolality. Baroreceptors (pressure sensors in the neck arteries, aorta and heart) detect low volume.') +
      P('How the response is made.', 'Too hot: skin vessels widen (vasodilation) and sweat glands pour out water, so heat leaves. Too cold: skin vessels narrow (vasoconstriction) and muscles shiver. Concentrated plasma: osmoreceptors trigger thirst and ADH release; ADH makes the kidney keep water and produce small amounts of concentrated urine. Low volume: the kidney releases renin (an enzyme), which leads to angiotensin II and aldosterone (a hormone that makes the kidney keep sodium and water) and to vessel narrowing.') +
      P('Life in blood.', 'Albumin holds water in vessels by oncotic pressure (the pull of proteins on water). Sodium holds water in plasma. ADH acts within minutes and is cleared quickly; aldosterone works over hours.') +
      F([{ t: 'Heat or water loss', s: 'sweat, fever, vomiting', c: 'w' }, { t: 'Hypothalamus senses', s: 'temperature and osmolality', c: 'h' }, { t: 'Skin vessels and sweat', s: 'heat out, water out', c: 'h' },
         { t: 'ADH, thirst, renin', s: 'save and replace water', c: 'h' }, { t: 'Kidney', s: 'concentrated, small urine', c: 'h' }, { t: 'Blood tests change', s: 'sodium, urea, hematocrit up', c: 'b' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', '“High” means too hot or too concentrated; “low” means too cold or too diluted.') +
      T(['Organ', 'Normal action', 'When high (hot or concentrated)', 'When low (cold or diluted)'], [
        ['Skin vessels and sweat glands', 'Heat out by widening and sweating; heat in by narrowing', 'Vessels widen, heavy sweating, water lost', 'Vessels narrow, shivering, heat kept'],
        ['Hypothalamus', 'Compares temperature and osmolality with the set point', 'ADH up, thirst up', 'ADH down, thirst off'],
        ['Kidney', 'Adjusts urine volume and concentration', 'Small, concentrated urine (high specific gravity)', 'Large, dilute urine'],
        ['Blood vessels and heart', 'Keep pressure and flow', 'Low volume: fast pulse, low blood pressure', 'Overload: swelling, high pressure'],
        ['Brain', 'Needs stable sodium and temperature', 'Confusion, seizures, heat stroke', 'Sleepiness, hypothermia; low sodium swells the brain']]) +
      P('Knock-on chain.', 'Heat and sweating → water lost → plasma concentrated and volume down → ADH, thirst and renin-aldosterone rise → small concentrated urine. Blood changes: sodium, urea, creatinine, hematocrit, albumin and total protein rise together; urine specific gravity and osmolality are high. If the heat is extreme (heat stroke, core above about 40 °C with brain dysfunction), muscle breaks down (rhabdomyolysis): creatine kinase, potassium and creatinine rise. Fever is different: pyrogens (fever-causing signals such as interleukin-1 and interleukin-6) raise the set point itself.') +
      P('Breakdown and exit.', 'Water leaves as urine, sweat, breath and stool. ADH and aldosterone are inactivated by liver and kidney; failure of either alters fluid control.')],
    ['Story 3 of 5: When it is high',
      P('Too hot or too dry.', 'Dehydration (water lost from sweat, vomiting, diarrhea, burns, diabetes insipidus, poor intake) gives high sodium, urea, creatinine, hematocrit and albumin with concentrated urine. Heat illness and heat stroke follow failure of sweating and cooling.') +
      P('Fluid overload.', 'Too much water or salt, heart failure, cirrhosis, nephrotic syndrome and low albumin cause oedema (swelling from fluid leaking into tissues) and sometimes low sodium. In cirrhosis the main cause of ascites is portal hypertension.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Cold and dilution.', 'Hypothermia (core temperature too low) slows enzymes and the heart. Overdrinking or the syndrome of inappropriate ADH secretion (SIADH, too much ADH) dilutes sodium and swells brain cells.') +
      P('Blocked or resistant.', 'Diabetes insipidus: central (no ADH made) or nephrogenic (the kidney ignores ADH); the urine is large and dilute and the sodium rises. Desmopressin (an ADH drug) corrects the central type but not the nephrogenic type. Hypoalbuminemia leaks water into tissues even when the total body water is normal.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Read plasma sodium and osmolality, urea and creatinine, hematocrit, urine specific gravity or osmolality and albumin together. Calculated osmolality ≈ 2 × sodium + glucose ÷ 18 + blood urea nitrogen (BUN) ÷ 2.8.') +
      P('What it cannot tell you.', 'Blood tests do not separate heat illness from fever; the history and temperature curve do. A single value cannot tell water loss from water gain without volume status.') +
      P('Neighbours.', 'Sodium, potassium, urea, creatinine, albumin, glucose, urine osmolality, ADH-related tests (see the sodium story and the water-balance relation).') +
      P('Recap.', 'Hypothalamus senses → skin, ADH and kidney act → blood stays steady.<ol><li>Concentrated blood and urine, high sodium and urea: water loss.</li><li>Dilute plasma and low sodium with concentrated urine: too much ADH.</li><li>Large dilute urine with high sodium: diabetes insipidus.</li></ol><b>Trap:</b> swelling does not always mean low albumin; heart failure, cirrhosis and the kidney also hold fluid.')],
  ], [
    ['r', 'Which structure acts as the body’s thermostat, and does blood regulate temperature?', 'The hypothalamus. Blood only carries heat like water in a heating pipe; the hypothalamus commands skin vessels, sweating and shivering.'],
    ['c', 'Sodium is 150 mmol/L, glucose 90 mg/dL and BUN 28 mg/dL. Estimate the osmolality.', '2 × 150 + 90 ÷ 18 + 28 ÷ 2.8 = 300 + 5 + 10 = 315 mOsm/kg, which is high (normal about 275 to 295).'],
    ['s', 'A marathon runner is confused, with hot dry skin, sodium 150, urea high, small dark urine. Describe the chain and what to expect in blood.', 'Sweat loss concentrates plasma and lowers volume, so ADH, thirst and renin rise. Expect high sodium, urea, creatinine and hematocrit, concentrated urine. If core temperature is above about 40 °C, add creatine kinase and potassium for muscle breakdown.']
  ]);
})();
