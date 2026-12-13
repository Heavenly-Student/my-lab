/* Second enrichment pass (loads after enrich.js): extra theory blocks and appended questions for thin tests.
   Appended question ids are <test>-fN so they never clash with enrich.js (-eN). Do not reorder.
   Content is standard teaching (KDIGO, ESHRE, AUA, CLSI/EUCAST, ISBT conventions); ranges follow RANGES.md. */
(function () {
  var T = Lab.table;
  var LV = { s: 'scenario', t: 'tricky', c: 'calculation', r: 'recall' };
  var E = {

    'urine-organisms': {
      th: [
        ['Bacteria, white cells and the culture', '<p>Bacteria in the sediment count only with context. <b>Many bacteria with WBCs, a positive nitrite or leukocyte esterase, and symptoms</b> point to a urinary tract infection: send a culture. Bacteria alone, with many squamous cells and mixed morphology, usually mean a contaminated sample. The classic culture cut-off is 10⁵ CFU/mL of one organism in a midstream sample, but lower counts count in symptomatic women, in catheter specimens and in suprapubic aspirates (any growth). Sterile pyuria (WBCs with a negative culture) suggests tuberculosis, stones, interstitial nephritis, chlamydia or recent antibiotics.</p>'],
        ['Telling look-alikes apart', T(['Finding', 'How to tell'], [['Yeast versus RBCs', 'Yeast bud, vary in size and do not lyse in dilute acetic acid; RBCs are uniform and do lyse'], ['Trichomonas', 'Pear-shaped, jerky motility with flagella; only identifiable in fresh, warm urine'], ['Schistosoma haematobium', 'Large egg with a terminal spine; collect terminal urine around midday, ideally after exercise, when egg output peaks'], ['Mucus threads', 'Thin, ribbon-like, tapered; casts have parallel sides and blunt ends'], ['Fibers, starch, oil', 'Fibers are flat and sharply refractile; starch grains show a central dimple; oil droplets are round and highly refractile']]) +
          '<p>Dipstick leukocyte esterase detects WBCs even when they have lysed, and the nitrite pad needs nitrate-reducing organisms (<i>E. coli</i> and most Enterobacterales); it can be negative with <i>Enterococcus</i> or <i>Staphylococcus saprophyticus</i>.</p>']
      ],
      q: [['s', 'Microscopy shows many WBCs and bacteria, nitrite is positive and the patient has dysuria. What do you do?', 'Report the findings and send a urine culture (midstream or catheter specimen). The pattern supports a UTI; the culture gives the organism and the susceptibility. A count of about 10⁵ CFU/mL of one organism is the classic threshold, lower in symptomatic women and catheter samples.'],
        ['t', 'How do you separate budding yeast from red cells in a sediment?', 'Add dilute acetic acid: red cells lyse and yeast do not. Look for budding and pseudohyphae and for variable size. A positive glucose pad and a catheter or diabetes history support yeast.'],
        ['s', 'A young man from an endemic area has terminal hematuria. How should urine be collected for Schistosoma haematobium?', 'Collect the terminal part of a urine passed around midday, ideally after exercise, and examine the sediment for eggs with a terminal spine. Egg excretion peaks at that time; a 24-hour collection or repeated samples raise the yield.']]
    },

    'susceptibility': {
      th: [
        ['Reading the plate and reporting', T(['Item', 'What to know'], [['Zone diameter', 'Read to the nearest millimetre at the edge of complete inhibition; compare with the current CLSI or EUCAST breakpoint for that organism and drug'], ['S, I, R', 'S: standard dose works. I: susceptible at higher exposure or where the drug concentrates (EUCAST: “susceptible, increased exposure”). R: likely to fail'], ['MIC', 'Lowest concentration that stops visible growth, in mg/L; it needs a breakpoint to become S, I or R. Gradient strips and broth microdilution give it'], ['Intrinsic resistance', 'Expected, so not tested or reported as R (for example <i>Klebsiella</i> to ampicillin, enterococci to cephalosporins)'], ['Selective reporting', 'The report shows first-line drugs; broader agents are released only when the organism is resistant to them']]) +
          '<p>Disk diffusion is for rapidly growing aerobes on Mueller-Hinton agar. <i>Haemophilus</i> needs HTM agar, and streptococci need blood-supplemented Mueller-Hinton.</p>'],
        ['Special resistance checks and plate faults', '<p><b>MRSA:</b> a small cefoxitin 30 µg zone means mecA-mediated resistance, so all beta-lactams are reported resistant. <b>ESBL:</b> resistance to third-generation cephalosporins that is overcome by clavulanate (zone enlarges next to the clavulanate disk). <b>Carbapenemase:</b> a reduced meropenem or ertapenem zone is confirmed with a carbapenemase test (inhibition test or PCR) and reported at once. <b>D-test:</b> in <i>Staphylococcus</i> that is erythromycin-resistant and clindamycin-susceptible, flattening of the clindamycin zone next to the erythromycin disk shows inducible resistance, so clindamycin is reported resistant.</p>' +
          T(['Fault', 'Zones become'], [['Inoculum too heavy', 'Smaller'], ['Inoculum too light', 'Larger'], ['Agar too deep', 'Smaller'], ['Agar too thin', 'Larger'], ['Disks left at room temperature before use, or deteriorated', 'Smaller'], ['Disks applied late (delayed after inoculation)', 'Larger']])]
      ],
      q: [['s', '<i>Staphylococcus aureus</i> is erythromycin-resistant and clindamycin-susceptible. What do you do before reporting clindamycin?', 'Do a D-test: place the clindamycin and erythromycin disks 15 to 26 mm apart. A flattened clindamycin zone (D shape) means inducible resistance, so report clindamycin as resistant.'],
        ['t', 'The agar plates were poured only 2 mm deep. What happens to the zones?', 'They become larger than they should, which can make resistant organisms look susceptible. Mueller-Hinton agar should be 4 mm deep.'],
        ['s', 'A <i>Staphylococcus aureus</i> isolate has a small cefoxitin zone. What does it mean and how do you report?', 'It carries mecA (MRSA). Report it resistant to all beta-lactams (except the anti-MRSA cephalosporins where relevant) and alert infection control.']]
    },

    'ent-specimens': {
      th: [
        ['Collection and transport', '<p><b>Throat:</b> press the tongue down, swab both tonsils and the posterior pharynx and avoid the tongue, cheeks and uvula; use two swabs if both a rapid test and culture are requested. Send in transport medium (such as Amies) and refrigerate if the delay is long. <b>Nose:</b> the same swab goes in both anterior nares for <i>S. aureus</i>/MRSA screening (culture or PCR). <b>Ear:</b> a swab of canal discharge fits otitis externa; middle-ear infection with an intact drum needs tympanocentesis fluid, and a swab through a perforated drum picks up canal flora. <b>Sinus:</b> an aspirate or endoscopic meatal sample, never a nasal swab.</p>'],
        ['Special organisms and warnings', T(['Situation', 'What to do'], [['Group A strep identification', 'Gram-positive cocci in chains, beta-hemolytic, catalase-negative, PYR positive and bacitracin susceptible; groups C and G can also cause pharyngitis'], ['Suspected diphtheria (grey membrane)', 'Tell the laboratory before sending; tellurite or Loeffler medium; toxin testing; notify public health'], ['Suspected epiglottitis (drooling, stridor)', 'Do not swab or depress the tongue: it can close the airway. Secure the airway first and take blood cultures'], ['Sore throat, culture negative for group A strep', 'Viral causes are most common; <i>Fusobacterium</i> and <i>Arcanobacterium</i> need specific requests'], ['Candida', 'Thrush on Sabouraud or blood agar; common after steroid inhalers or antibiotics']]) +
          '<p>Rapid antigen tests are specific but less sensitive than culture, so in children a negative result is confirmed by culture; in adults the risk of rheumatic fever is low and a negative test is often accepted.</p>']
      ],
      q: [['s', 'A child with drooling, a muffled voice and stridor has a throat swab requested. What do you do?', 'Do not swab the throat: this may precipitate airway obstruction in epiglottitis. Tell the clinician, make sure the airway is secured and take blood cultures. <i>Haemophilus influenzae</i> type b is the classic cause.'],
        ['t', 'A throat swab is requested for a patient with a grey adherent membrane. What do you tell the laboratory?', 'That diphtheria is suspected, so the laboratory uses selective medium (tellurite or Loeffler), takes safety precautions, tests for toxin and notifies public health. Do not treat it as a routine strep screen.'],
        ['r', 'Which sites are swabbed for MRSA screening?', 'Both anterior nares with the same swab (sometimes also throat, axilla or groin according to local policy).']]
    },

    'sodium': {
      th: [
        ['Working up low sodium step by step', T(['Step', 'Question', 'What it tells you'], [['1', 'Serum osmolality', 'High: hyperglycemia or mannitol. Normal: pseudohyponatremia (lipids, protein). Low: true hypotonic hyponatremia'], ['2', 'Volume status', 'Hypovolemic, euvolemic or hypervolemic'], ['3', 'Urine osmolality', 'Below 100 mOsm/kg: primary polydipsia or low solute intake. Above 100: ADH is acting'], ['4', 'Urine sodium', 'Below 30 mmol/L: extra-renal loss, heart failure, cirrhosis. Above 30: diuretics, renal loss, adrenal insufficiency, SIADH']]) +
          '<p>SIADH needs low serum osmolality, urine osmolality above 100, urine sodium above 30 in a euvolemic patient with normal thyroid, adrenal and renal function and no diuretics. Common causes: lung cancer, CNS disease, drugs (SSRIs, carbamazepine) and pain.</p>'],
        ['Correcting sodium safely', '<p>Chronic hyponatremia: raise sodium by no more than about 8 to 10 mmol/L in 24 hours, because rapid correction risks osmotic demyelination (dysarthria, quadriparesis, confusion days later). Severe symptoms (seizure, coma) need a small bolus of hypertonic saline, then slow correction. Hypernatremia: dilute urine with high volume suggests diabetes insipidus (central versus nephrogenic by desmopressin response); concentrated urine suggests water loss. Replace water slowly, again about 10 mmol/L per day at most in chronic cases. Hyperglycemia: add about 1.6 mmol/L of sodium for every 100 mg/dL of glucose above 100 (some use 2.4 above 400 mg/dL).</p>']
      ],
      q: [['c', 'Sodium is 128 mmol/L and glucose is 600 mg/dL. What is the corrected sodium?', 'About 136 mmol/L: (600 − 100) ÷ 100 × 1.6 = 8, then 128 + 8 = 136. With the 2.4 factor it is about 140. The low sodium is largely a glucose effect, not true hyponatremia.'],
        ['s', 'Sodium is 125, serum osmolality 255, urine osmolality 40 mOsm/kg and the patient drinks about 8 L of water a day. What is the cause?', 'Primary polydipsia. ADH is suppressed (urine very dilute), so the problem is excess water intake. Treat with fluid restriction; urine osmolality above 100 would point to ADH-driven causes such as SIADH.'],
        ['t', 'Why is rapid correction of chronic hyponatremia dangerous?', 'Brain cells have adapted to the low sodium by losing solutes. A fast rise draws water out of the cells and causes osmotic demyelination syndrome. Limit the rise to about 8 to 10 mmol/L in 24 hours.']]
    },

    'chloride-bicarb': {
      th: [
        ['Beyond the anion gap', T(['Tool', 'Formula or rule', 'Use'], [['Albumin-corrected gap', 'AG + 2.5 × (4.0 − albumin in g/dL)', 'Low albumin hides a high gap'], ['Delta ratio', '(AG − normal AG) ÷ (24 − HCO₃)', 'About 1 to 2: pure high-gap acidosis. Below 1: a second normal-gap acidosis as well. Above 2: coexisting metabolic alkalosis'], ['Urine anion gap', '(Na + K) − Cl in urine', 'Negative: gut bicarbonate loss (diarrhea). Positive: renal tubular acidosis'], ['Osmolar gap', 'Measured osmolality − calculated osmolality', 'Above about 10 suggests toxic alcohols (methanol, ethylene glycol)']]) +
          '<p>The delta ratio is a rough guide; use it with the clinical picture. Lactate samples need a free-flowing draw without a long tourniquet and quick transport. Standard lactate assays miss D-lactate (short bowel).</p>'],
        ['Sample problems', '<p>Bicarbonate falls when a tube is left uncapped or is under-filled (CO₂ escapes), or when separation is delayed. Chloride can be falsely raised by bromide on some ISE methods, which also lowers the calculated gap. Always run the gap on a single sample, not on results from different times.</p>']
      ],
      q: [['c', 'Na 138, Cl 102, HCO₃ 14 and albumin 2.0 g/dL. What are the anion gap and the albumin-corrected gap?', 'Gap = 138 − (102 + 14) = 22. Corrected gap = 22 + 2.5 × (4.0 − 2.0) = 27. The low albumin hid part of the rise.'],
        ['t', 'AG is 28 and HCO₃ is 20. Calculate the delta ratio and interpret it (normal AG 12, normal HCO₃ 24).', '(28 − 12) ÷ (24 − 20) = 16 ÷ 4 = 4. A ratio above 2 means a coexisting metabolic alkalosis (for example vomiting or diuretics), or a high baseline bicarbonate.'],
        ['s', 'A child has watery diarrhea, bicarbonate 12, normal anion gap and a negative urine anion gap. What is the acidosis?', 'Normal-gap (hyperchloremic) acidosis from gastrointestinal bicarbonate loss. A negative urine anion gap shows the kidney is excreting ammonium appropriately, which points away from renal tubular acidosis.']]
    },

    'phosphate-magnesium': {
      th: [
        ['Why phosphate and magnesium move', '<p><b>Phosphate</b> moves into cells with insulin and glucose (refeeding, DKA treatment) and with respiratory alkalosis, so serum phosphate can fall quickly while body stores are normal. Severe hypophosphatemia (below about 1.0 mg/dL, 0.32 mmol/L) causes muscle weakness, hemolysis and respiratory failure. Persistent renal phosphate loss with low serum phosphate points to excess PTH or FGF23 (tumor-induced osteomalacia, X-linked hypophosphatemia). High phosphate with a falling calcium is classic for tumor lysis and for CKD. <b>Magnesium</b> is mainly in bone and cells (only about 1% in serum), so a normal serum value does not exclude depletion. In a depleted patient a fractional excretion of magnesium above about 2% suggests renal wasting and below 2% gastrointestinal loss or poor intake. Low magnesium prolongs QT (torsades), causes refractory low potassium and low calcium (PTH release and action fail).</p>'],
        ['Sample traps', '<p>Use serum or heparin plasma. EDTA, citrate and oxalate bind magnesium and calcium and give falsely low results. Phosphate rises when serum stays on the clot, because red cells release organic phosphate, and with hemolysis. Paraproteins (some IgG myeloma) can give falsely high phosphate by precipitating in the molybdate method (pseudohyperphosphatemia), so a high value with a normal creatinine and calcium needs a check on another method.</p>']
      ],
      q: [['t', 'A myeloma patient has phosphate 9 mg/dL but normal calcium and creatinine and no symptoms. What do you suspect?', 'Pseudohyperphosphatemia from the paraprotein interfering with the molybdate method. Repeat on another method or after removing protein (deproteinization) before treating.'],
        ['s', 'A patient on a PPI has low potassium and calcium that do not correct with replacement. What do you measure?', 'Magnesium. PPIs cause magnesium wasting; low magnesium blocks PTH release and action and causes renal potassium loss. Replace magnesium first.'],
        ['r', 'Why is serum magnesium a poor guide to total body magnesium?', 'Only about 1% of the body’s magnesium is in serum; most is in bone and cells, so the serum level can be normal while stores are low.']]
    },

    'pth': {
      th: [
        ['Using PTH to work up high calcium', T(['PTH', 'Cause', 'Clues'], [['High or inappropriately normal', 'Primary hyperparathyroidism (adenoma in about 80 to 85%)', 'High calcium, low phosphate, raised urine calcium'], ['High or normal', 'Familial hypocalciuric hypercalcemia (FHH)', 'Low urine calcium excretion (calcium to creatinine clearance ratio below about 0.01), family history, usually mild'], ['High or normal', 'Lithium therapy', 'History'], ['Low', 'Malignancy (PTHrP, bone metastases, myeloma)', 'Very high calcium; send PTHrP, SPEP'], ['Low', 'Vitamin D toxicity or granulomatous disease (sarcoid)', 'High 25-OH vitamin D or high 1,25-OH vitamin D']]) +
          '<p>Hypocalcemia with a high PTH and a high phosphate and normal kidney function suggests PTH resistance (pseudohypoparathyroidism). Always check 25-OH vitamin D when PTH is high: deficiency causes secondary hyperparathyroidism.</p>'],
        ['Handling, CKD targets and surgery', '<p>PTH is more stable in EDTA plasma than in serum; separate promptly and keep cool. In dialysis patients KDIGO suggests keeping PTH at about 2 to 9 times the upper limit of normal instead of normalizing it. Tertiary hyperparathyroidism is autonomous PTH after long-standing secondary disease, with high calcium. During parathyroid surgery, a fall of more than 50% from the highest baseline within 10 minutes of removing the adenoma suggests cure (Miami criterion). Assays differ between manufacturers, and high-dose biotin can distort sandwich assays.</p>']
      ],
      q: [['s', 'Calcium 11.1 mg/dL with PTH in the high-normal range, urine calcium excretion very low and a mother with the same results. What is the diagnosis?', 'Familial hypocalciuric hypercalcemia (FHH). The inappropriately normal PTH with low urinary calcium excretion and a family history is typical; parathyroidectomy does not help, so confirm to avoid unnecessary surgery.'],
        ['t', 'Calcium is 13.5 mg/dL and PTH is below 5 pg/mL. What do you send next?', 'PTH-independent hypercalcemia: PTHrP, SPEP and free light chains, 25-OH and 1,25-OH vitamin D, and a chest image, to look for malignancy, vitamin D toxicity or sarcoidosis.'],
        ['s', 'During parathyroid surgery the PTH falls from 180 to 70 pg/mL ten minutes after the adenoma is removed. What does that mean?', 'A fall of more than 50% (here about 61%) from baseline within 10 minutes suggests the adenoma was the only source, so the operation can end. A smaller fall suggests residual hyperfunctioning tissue.']]
    },

    'urine-collection': {
      th: [
        ['Preservatives, timed collections and children', '<p>Boric acid preserves culture urine for about 24 to 48 hours at room temperature (the tube must be filled to the line). Catecholamines and metanephrines need acid (HCl) in the 24-hour container; other analytes need none and the container is kept cool. A timed collection is only valid if complete, so check the urinary creatinine: roughly 20 to 25 mg/kg/day in men and 15 to 20 mg/kg/day in women. A bag specimen from a child is acceptable for chemistry but unreliable for culture (skin flora); use a catheter or suprapubic specimen for culture in infants.</p>']
      ],
      q: [['s', 'A 24-hour urine creatinine is only 40% of the expected value for the patient’s weight. What does it mean?', 'The collection was probably incomplete (a missed void or lost urine). Do not rely on the protein or metanephrine result; explain the instructions and recollect.'],
        ['r', 'Which additive keeps a culture urine usable when it cannot be processed within 2 hours?', 'Boric acid (or refrigeration for up to 24 hours).']]
    },

    'urine-physical': {
      th: [
        ['Odor, foam and the specific gravity correction', '<p>Odor: fruity or sweet (ketones, acetone), ammoniacal (old sample or urea-splitting infection), maple syrup (maple syrup urine disease), mousy (phenylketonuria), foul (infection). Foam: persistent white foam suggests proteinuria; yellow foam suggests bilirubin. A refractometer SG is raised by glucose and protein: subtract 0.003 for each g/dL of protein and 0.004 for each g/dL of glucose to estimate the SG from salts alone. Osmolality is the more exact measure of concentrating power (SG 1.010 corresponds to about 290 mOsm/kg, similar to plasma).</p>']
      ],
      q: [['c', 'Refractometer SG is 1.030 and the sample has protein 2 g/dL and glucose 1 g/dL. What is the corrected SG?', '1.030 − (2 × 0.003) − (1 × 0.004) = 1.020. Much of the apparent concentration comes from protein and glucose rather than salts.'],
        ['t', 'Why is osmolality a better test of concentrating ability than specific gravity?', 'SG depends on particle size and mass, so glucose, protein and contrast raise it disproportionately. Osmolality counts particles, whatever their size.']]
    },

    'urine-dipstick-chem': {
      th: [
        ['Reading the pads together', T(['Combination', 'Think of'], [['Leukocyte esterase positive, nitrite positive', 'Bacterial UTI (culture to confirm)'], ['Leukocyte esterase positive, nitrite negative, symptoms', 'UTI by non-nitrate-reducers (Enterococcus, S. saprophyticus), short bladder time, vitamin C; culture anyway'], ['Leukocyte esterase positive, culture negative', 'Sterile pyuria: TB, stones, interstitial nephritis, chlamydia, recent antibiotics'], ['Blood positive, no RBCs on microscopy', 'Hemoglobin or myoglobin: pink plasma suggests hemoglobin, clear plasma with high CK suggests myoglobin'], ['Protein 2+ at pH 9, normal ACR', 'Alkaline pH false positive (also quaternary ammonium disinfectants)']]) +
          '<p>The ketone pad can be falsely positive with levodopa metabolites and sulfhydryl drugs (captopril, mesna). The protein pad detects albumin at roughly 15 to 30 mg/dL, so it misses low-level albuminuria.</p>']
      ],
      q: [['s', 'Urine blood pad is 3+, no RBCs on microscopy, and the centrifuged plasma is pink. What is the cause?', 'Hemoglobinuria from intravascular hemolysis (haptoglobin is used up and free hemoglobin passes the kidney). If the plasma were clear with a high CK, myoglobin from muscle injury would be more likely.'],
        ['t', 'A strongly alkaline urine (pH 9) gives protein 2+ but the albumin to creatinine ratio is normal. Why?', 'The protein pad gives false positives in alkaline urine, so the reading overstates protein. The ACR is an immunological or direct measurement and is more reliable.']]
    },

    'urine-casts': {
      th: [
        ['Casts versus look-alikes, and rarer casts', '<p>A cast has parallel sides and rounded ends and a fixed width. Mucus threads are thin and ribbon-like, cylindroids taper at one end, and fibers are flat and sharply refractile. Casts are counted per low-power field; up to about 2 hyaline casts per field can be normal. Pigment casts (hemoglobin, myoglobin or bilirubin) follow the pigment and give a brown to red colour; crystal casts (urate in tumor lysis) point to obstruction in the tubules. Red cell casts together with dysmorphic RBCs and proteinuria mean glomerulonephritis and need urgent attention (complement, ANCA, anti-GBM, creatinine trend).</p>']
      ],
      q: [['s', 'A patient with hypertension and a rising creatinine has RBC casts and dysmorphic RBCs. What is the likely site and what next?', 'Glomerular disease (nephritic syndrome, possibly rapidly progressive). Send creatinine and urine protein, complement, ANCA, anti-GBM, ANA, hepatitis and HIV serology, and tell the clinician; it can need biopsy and rapid treatment.'],
        ['t', 'How do you tell a cast from a mucus thread?', 'A cast has parallel sides, rounded or blunt ends and is of uniform width. Mucus threads are thin, ribbon-like, often tapered or irregular with a very low refractive index.']]
    },

    'urine-cells': {
      th: [
        ['Interpreting counts and special cells', '<p>Acanthocytes (ring-shaped RBCs with blebs) in 5% or more of RBCs suggest glomerular bleeding. Pyuria is usually defined as more than about 5 WBC per high-power field in a centrifuged sample (or 10 WBC/µL uncentrifuged). Eosinophils on a Hansel stain are neither sensitive nor specific for acute interstitial nephritis, so they do not exclude or prove it. Menstrual blood or heavy vaginal contamination (many squamous cells) makes red and white counts unreliable: recollect a clean midstream or catheter sample. Atypical transitional cells need cytology, and persistent hematuria in adults needs urological evaluation.</p>']
      ],
      q: [['t', 'Does a negative Hansel stain for urine eosinophils exclude drug-induced interstitial nephritis?', 'No. Urine eosinophils have poor sensitivity and specificity. The diagnosis rests on the clinical picture, exposure to the drug, sterile pyuria, WBC casts and sometimes biopsy.'],
        ['s', 'A woman’s urine shows 30 WBC and 15 RBC per high-power field with many squamous cells and mixed bacteria. What do you do?', 'Report it as a probably contaminated sample and ask for a clean midstream or catheter specimen (and avoid collection during menstruation) before interpreting the counts.']]
    },

    'urine-crystals': {
      th: [
        ['Drug crystals, artifacts and chemical checks', '<p>Drug crystals with kidney injury: indinavir (needles and fans), sulfadiazine (sheaves with shock-like bursts), acyclovir (needles, especially with fast IV dosing and dehydration), ampicillin and amoxicillin (needles) and methotrexate. Management is hydration and review of the dose. Refrigerated urine produces urate and phosphate crystals as an artifact, so examine fresh samples at room temperature. Quick chemical checks: amorphous urates dissolve on warming to about 60 °C and pink powder is typical, amorphous phosphates dissolve with acetic acid, uric acid dissolves in alkali, and calcium oxalate dissolves in strong acid but not in acetic acid. Cholesterol plates appear with heavy proteinuria (nephrotic syndrome).</p>']
      ],
      q: [['s', 'A patient on high-dose IV acyclovir has a rising creatinine and needle-shaped crystals in the sediment. What is happening?', 'Crystal nephropathy (acyclovir precipitating in the tubules). Hydrate, reduce or adjust the dose and recheck creatinine; tell the clinician.'],
        ['t', 'A refrigerated urine shows many amorphous crystals that were absent in the fresh sample. How do you report?', 'As a cold-storage artifact: urates (pink) or phosphates (white) precipitate on cooling. Warm a portion to see whether they dissolve and report based on a fresh specimen.']]
    },

    'esr-retic': {
      th: [
        ['Reticulocyte production index and ESR technique', '<p>A raised reticulocyte percentage can still be an inadequate response if the anemia is severe. <b>Reticulocyte production index (RPI)</b> = corrected retic % ÷ maturation factor (Hct 36 to 45 = 1.0, 26 to 35 = 1.5, 16 to 25 = 2.0, 15 or less = 2.5). RPI above 2 to 3 means a good marrow response (blood loss, hemolysis); below 2 means underproduction. Reticulocyte hemoglobin content falls early in iron deficiency. Westergren ESR uses a 200 mm vertical tube read at 1 hour; a tilted tube, bubbles and warm samples raise the ESR, and the sample must be tested within about 4 hours at room temperature (24 hours at 4 °C). Sickle cells and microcytes sediment poorly because they do not form rouleaux.</p>']
      ],
      q: [['c', 'Reticulocytes are 6% and Hct is 18% (normal Hct 45%). Calculate the corrected count and the RPI, and interpret.', 'Corrected = 6 × 18 ÷ 45 = 2.4%. Maturation factor for Hct 16 to 25 is 2.0, so RPI = 2.4 ÷ 2.0 = 1.2. This is below 2, so the marrow response is inadequate despite the high raw percentage.'],
        ['t', 'A patient with sickle cell disease has a very high CRP but an ESR of 4. Why?', 'Sickled cells cannot form rouleaux, so they sediment very slowly and give a falsely low ESR. Use CRP to follow inflammation.']]
    },

    'fsh-lh-sex': {
      th: [
        ['Work-up patterns in men and in young women', '<p><b>Male hypogonadism:</b> confirm a low total testosterone on two fasting early-morning samples. High LH and FSH mean primary (testicular) failure, for example Klinefelter syndrome (47,XXY). Low or normal LH and FSH mean secondary failure: check prolactin, iron studies for hemochromatosis, pituitary imaging, and causes such as opioids, obesity and severe illness. SHBG is low in obesity and diabetes and high in liver disease and hyperthyroidism, so free testosterone may be needed. <b>Premature ovarian insufficiency:</b> amenorrhea before age 40 with FSH above about 25 IU/L on two occasions at least 4 weeks apart; look for Turner syndrome, FMR1 premutation and autoimmune disease. <b>High prolactin</b> suppresses GnRH and gives low LH and FSH.</p>']
      ],
      q: [['s', 'A man has low libido, total testosterone 180 ng/dL (twice, fasting, morning) and low LH. What do you check next?', 'Prolactin, iron studies (ferritin, transferrin saturation for hemochromatosis), TSH and a drug history (opioids, glucocorticoids). Pituitary MRI if prolactin is high or other pituitary hormones are low.'],
        ['s', 'A 26-year-old has 8 months of amenorrhea, estradiol low and FSH 60 IU/L on two samples 6 weeks apart. What is the diagnosis and what else do you test?', 'Premature ovarian insufficiency (primary ovarian failure). Order karyotype, FMR1 premutation testing, TPO and adrenal antibodies and consider bone density; counsel about fertility and hormone therapy.']]
    },

    'amino-ammonia': {
      th: [
        ['Causes of high ammonia and sampling rules', '<p>High ammonia: cirrhosis or portosystemic shunt, acute liver failure, urea cycle defects (such as OTC deficiency, especially in neonates), valproate, Reye syndrome, gastrointestinal bleeding, urea-splitting urinary infection with obstruction (<i>Proteus</i>), total parenteral nutrition and some chemotherapy (5-fluorouracil, asparaginase). Draw from a free-flowing vein without a long tourniquet or fist clenching, fill a heparin or EDTA tube, put it on ice and spin within 15 to 30 minutes. Hemolysis, delay and smoking give falsely high results. The ammonia level does not correlate well with the grade of encephalopathy, which is diagnosed clinically. In a lethargic infant with normal LFTs and a very high ammonia, send plasma amino acids and urine orotic acid, stop protein feeding and treat as an emergency.</p>']
      ],
      q: [['s', 'A 3-day-old infant is poorly feeding and lethargic. Ammonia is very high and the LFTs are normal. What do you suspect and do?', 'A urea cycle disorder (for example OTC deficiency). This is an emergency: stop protein intake, send plasma amino acids and urine organic acids and orotic acid, and transfer to a metabolic centre.'],
        ['t', 'An ammonia sample was drawn after a long tourniquet and fist clenching and was sent at room temperature. What is the effect on the result?', 'It is falsely raised (muscle ammonia release, red cell and plasma ammonia production in the tube). Redraw correctly on ice and process within 15 to 30 minutes.']]
    }
  };

  Object.keys(E).forEach(function (id) {
    var t = Lab.tests[id]; if (!t) { console.log('enrich2: missing test ' + id); return; }
    var e = E[id];
    (e.th || []).forEach(function (b) { t.theory.push({ h: b[0], html: b[1] }); });
    (e.q || []).forEach(function (x, i) { t.questions.push({ id: id + '-f' + (i + 1), level: LV[x[0]] || 'recall', q: x[1], a: x[2] }); });
  });
})();
