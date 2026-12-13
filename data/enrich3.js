/* Third enrichment pass (loads after enrich2.js): theory blocks and appended questions (ids <test>-gN) for the
   remaining thin tests: complement, workflow-sample and guide-linked tests. Do not reorder.
   Content is standard teaching (Endocrine Society, KDIGO, ACC/AHA, AABB/CLSI conventions); ranges follow RANGES.md. */
(function () {
  var T = Lab.table;
  var LV = { s: 'scenario', t: 'tricky', c: 'calculation', r: 'recall' };
  var E = {

    'complement': {
      th: [
        ['Measuring complement', '<p>C3 and C4 are measured by nephelometry or turbidimetry. <b>CH50</b> tests the whole classical pathway by hemolysis of antibody-coated sheep red cells and <b>AH50</b> tests the alternative pathway. Both need intact function, so the serum must be separated quickly and kept cold or frozen; EDTA plasma cannot be used because the cascade needs calcium and magnesium. In hereditary angioedema measure C4 first, then C1 inhibitor level and function. C3 nephritic factor is an autoantibody that stabilizes C3 convertase in MPGN and C3 glomerulopathy.</p>'],
        ['Deficiencies and consumption', T(['Finding', 'Think of'], [['C1q, C2 or C4 deficiency', 'Lupus-like disease and infections; low CH50'], ['C3 deficiency', 'Severe recurrent bacterial infections'], ['C5 to C9, properdin or factor D deficiency', 'Recurrent <i>Neisseria</i> infections; CH50 near zero with normal C3 and C4 in the terminal defect'], ['Low C3 and C4 with hepatitis C, purpura and RF', 'Cryoglobulinemia (keep the sample at 37 °C until separated)'], ['Low C3 and C4, fever, new murmur', 'Subacute bacterial endocarditis (immune complexes)'], ['Complement-mediated hemolysis, negative DAT, hemoglobinuria, thrombosis', 'Paroxysmal nocturnal hemoglobinuria: flow cytometry for CD55 and CD59']]) +
          '<p>Patients treated with complement inhibitors (eculizumab) need meningococcal vaccination because the terminal pathway is blocked.</p>']
      ],
      q: [['t', 'CH50 is close to zero but C3 and C4 are normal. What are the two explanations?', 'A terminal component deficiency (C5 to C9), which classically causes recurrent <i>Neisseria</i> infections, or a handling error: the sample was delayed, left warm, or taken into EDTA. Repeat on a fresh, correctly separated serum before diagnosing a deficiency.'],
        ['s', 'A patient with hepatitis C has purpura, a positive RF and low C4 with a lower C3. What is the likely diagnosis and what is the sample precaution?', 'Cryoglobulinemic vasculitis. Collect and transport the blood at 37 °C, allow it to clot warm and separate warm; chilling precipitates the cryoglobulin and gives a false negative and spuriously low complement.'],
        ['s', 'A young man has dark urine in the morning, a negative DAT, a high LDH and a past blood clot in an unusual site. Which test confirms the diagnosis?', 'Flow cytometry for CD55 and CD59 (or FLAER) on red cells and white cells for paroxysmal nocturnal hemoglobinuria, in which complement destroys cells lacking its regulators.']]
    },

    'workflow-sample': {
      th: [
        ['The total testing process', '<p>Every result passes through three phases: <b>pre-analytical</b> (order, patient preparation, collection, transport, receipt), <b>analytical</b> (calibration, QC, measurement) and <b>post-analytical</b> (verification, reporting, interpretation, communication). Most laboratory errors arise before the sample reaches the analyzer, which is why identification and sample checks at receipt matter. Turnaround time is tracked from collection to report, and STAT samples run ahead of routine ones without skipping any check.</p>'],
        ['Autoverification, corrections and critical results', '<p>Autoverification releases a result without manual review only when rules pass: QC acceptable, results within analytical and plausibility ranges, no instrument flag, a delta check within limits and acceptable hemolysis, icterus and lipemia indices. Anything outside the rules is held for a person. A <b>critical result</b> is phoned to a responsible clinician with read-back; document the name, the time and the result. If an error is found after release, notify the clinician, issue a <b>corrected report</b> that shows the change and the reason, check other patients in the same run, and record an incident for review. If a sample mix-up is suspected, stop reporting, quarantine the samples, and ask for fresh specimens.</p>']
      ],
      q: [['s', 'You find that QC for a run had failed, but results from that run were already released. What do you do?', 'Tell the supervisor, stop testing on that analyzer, find the last acceptable QC, and rerun the affected patients. Notify the clinicians of any result that changes, issue corrected reports, and complete an incident report with the cause and preventive action.'],
        ['r', 'What is autoverification?', 'Automatic release of results that pass preset rules (QC accepted, within range, no flags, delta check and sample indices acceptable). Results that fail a rule are held for manual review.'],
        ['s', 'You phone a critical potassium to a ward. What must you document?', 'The patient and test, the result, the time, the name and role of the person who received it, and that the result was read back. Follow the escalation policy if nobody can be reached.']]
    },

    'aldosterone-pheo': {
      th: [
        ['Getting a valid aldosterone-renin ratio', '<p>Screen with the aldosterone:renin ratio (ARR) in hypertension with low potassium, resistant hypertension or an adrenal incidentaloma. Correct hypokalemia first, as low potassium suppresses aldosterone, and do not restrict dietary sodium. Take the sample mid-morning after the patient has been up for at least 2 hours and then seated for 5 to 15 minutes. Mineralocorticoid antagonists (spironolactone, eplerenone) raise renin and should be stopped about 4 weeks beforehand if possible; beta blockers and central agents lower renin (false positives), and ACE inhibitors, ARBs and diuretics raise renin (false negatives). A positive screen is confirmed by suppression testing (saline infusion or captopril), then CT and <b>adrenal vein sampling</b> separate an adenoma from bilateral hyperplasia.</p>'],
        ['Pheochromocytoma pitfalls', '<p>Plasma free metanephrines are best drawn after the patient has rested supine for 20 to 30 minutes, because standing and stress raise them. Tricyclic antidepressants, SNRIs (venlafaxine), phenoxybenzamine and some other drugs cause false positives, and acetaminophen interferes with some chromatographic assays. Results more than about 3 to 4 times the upper limit are very likely true; mildly raised values need repeat testing off interfering drugs. Genetic syndromes (MEN2, von Hippel-Lindau, SDHx, NF1) account for a substantial fraction, so test relatives and consider genetic counselling.</p>']
      ],
      q: [['s', 'The ARR is high but potassium is 3.0 mmol/L and the patient eats little salt. What do you do before accepting it?', 'Correct the potassium and liberalize sodium intake, then repeat the ARR under standard conditions. Low potassium suppresses aldosterone and can make a true aldosteronism look negative, while sodium restriction raises renin and aldosterone.'],
        ['t', 'Plasma metanephrines are 1.5 times the upper limit in a patient on venlafaxine who stood in the waiting room. How do you proceed?', 'Treat it as probably a false positive. Repeat after supine rest and, with the prescriber, off the interfering drug if possible. A result several times the upper limit would be far more convincing.'],
        ['r', 'Which test separates an aldosterone-producing adenoma from bilateral hyperplasia?', 'Adrenal vein sampling (CT alone can mislead because incidental adrenal nodules are common).']]
    },

    'cortisol-cushing-addison': {
      th: [
        ['Cushing work-up in sequence', '<p>Confirm with at least two abnormal screening tests: a 1 mg overnight dexamethasone test (8 am cortisol should fall below about 1.8 µg/dL, 50 nmol/L), late-night salivary cortisol (twice) or a 24-hour urinary free cortisol (twice, above 3 to 4 times the upper limit). Exclude exogenous steroids and states that mimic Cushing (pseudo-Cushing: depression, alcoholism, obesity, poorly controlled diabetes). Then measure ACTH: <b>low</b> (below about 5 pg/mL) means an adrenal source (adrenal CT), <b>normal or high</b> means pituitary or ectopic ACTH (pituitary MRI, high-dose dexamethasone or CRH tests, inferior petrosal sinus sampling).</p>'],
        ['Adrenal insufficiency in sequence', '<p>An 8 am cortisol below about 3 µg/dL strongly suggests adrenal insufficiency and above about 15 makes it unlikely; values in between need a 250 µg cosyntropin test (peak of about 18 µg/dL or more is normal). A high ACTH means primary failure (Addison disease: look for 21-hydroxylase antibodies; hyperkalemia and low aldosterone). A low or normal ACTH means secondary failure (pituitary disease or after glucocorticoid use), where potassium is normal because the renin-aldosterone axis is intact. Prednisolone cross-reacts in many cortisol immunoassays, while dexamethasone does not, so interpret cortisol in a patient on these drugs with care.</p>']
      ],
      q: [['s', 'A patient with striae and a round face has a cortisol of 5.2 µg/dL after 1 mg dexamethasone and an ACTH below 5 pg/mL. Interpretation and next step?', 'Failure to suppress confirms Cushing syndrome; the low ACTH means it does not depend on ACTH, so the source is adrenal. Order adrenal imaging (CT) and consider repeating a second screening test to confirm.'],
        ['s', 'Morning cortisol is 2.5 µg/dL with an ACTH of 250 pg/mL (high) and potassium 5.8. What is the diagnosis and what do you send?', 'Primary adrenal insufficiency (Addison disease). Send 21-hydroxylase antibodies, renin and aldosterone, and start glucocorticoid and mineralocorticoid replacement; stress-dose steroids during illness.'],
        ['t', 'A patient on oral prednisolone has a "normal" cortisol. Does that show the adrenal axis is working?', 'No. Some immunoassays cross-react with prednisolone, so the value can be falsely raised, and exogenous steroid suppresses the axis. Assess the axis after the drug is withdrawn or with a specific method.']]
    },

    'prolactin-gh-adh': {
      th: [
        ['Causes of raised prolactin and the water deprivation test', '<p>Prolactin rises with pregnancy, breastfeeding, sleep, stress and exercise, drugs that block dopamine (antipsychotics, metoclopramide, domperidone), some antidepressants and verapamil, primary hypothyroidism (TRH), kidney failure and anything that damages the pituitary stalk. Prolactin above about 200 ng/mL suggests a prolactinoma, while values below about 100 ng/mL with a large tumor point to stalk compression. Macroprolactin (a large complex, biologically inactive) is detected by polyethylene glycol precipitation. For polyuria with high plasma osmolality and dilute urine, a water deprivation test followed by desmopressin separates central DI (urine concentrates after desmopressin) from nephrogenic DI (no response). For acromegaly, measure age-matched IGF-1; a GH nadir that fails to fall below about 1 ng/mL during an oral glucose tolerance test confirms it.</p>']
      ],
      q: [['t', 'A patient on risperidone has prolactin 90 ng/mL and a normal pituitary MRI. How do you interpret it?', 'Probably drug-induced hyperprolactinemia. Exclude pregnancy, hypothyroidism and kidney failure, check for macroprolactin and discuss changing the drug with the prescriber; repeat prolactin after the change.'],
        ['s', 'A patient with polyuria has urine osmolality of 150 mOsm/kg after water deprivation and 600 after desmopressin. What is the diagnosis?', 'Central diabetes insipidus: the kidney can concentrate urine once ADH is replaced, so the problem is lack of ADH. No rise after desmopressin would point to nephrogenic DI.'],
        ['r', 'Which first-line test screens for acromegaly and why not a random GH?', 'Age-matched IGF-1, because GH is pulsatile and a random level is unreliable; confirm with a GH nadir above about 1 ng/mL during an oral glucose tolerance test.']]
    },

    'wbc-differential': {
      th: [
        ['Absolute counts and cut-offs', T(['Finding', 'Cut-off or clue', 'Think of'], [['Neutropenia', 'ANC below 1.5 ×10⁹/L; below 0.5 is severe', 'Drugs, viral infection, marrow failure; febrile neutropenia is an emergency'], ['Lymphocytosis with large atypical cells', 'Atypical lymphocytes', 'EBV mononucleosis (heterophile test, EBV VCA IgM)'], ['Smudge cells, older adult', 'Persistent lymphocytosis', 'Chronic lymphocytic leukemia: flow cytometry'], ['Eosinophilia', 'Above 0.5 ×10⁹/L; above 1.5 is severe', 'Allergy, parasites, drugs, Hodgkin lymphoma'], ['Basophilia', 'Above 0.1 ×10⁹/L', 'Myeloproliferative disease, especially CML'], ['Monocytosis', 'Above 1.0 ×10⁹/L', 'TB, endocarditis, recovery, CMML'], ['Auer rods, blasts', 'Immature cells in blood', 'Acute leukemia: urgent call']]) +
          '<p>Absolute neutrophil count = WBC × (neutrophil % + band %). Toxic granulation, Döhle bodies and vacuolation point to bacterial infection or sepsis.</p>']
      ],
      q: [['c', 'WBC is 8.0 ×10⁹/L with 60% segmented neutrophils and 5% bands. What is the ANC?', '8.0 × 0.65 = 5.2 ×10⁹/L, which is normal.'],
        ['s', 'A teenager with sore throat, fatigue and lymph node enlargement has many large atypical lymphocytes on the film. What do you suggest?', 'Infectious mononucleosis: heterophile antibody (monospot) or EBV VCA IgM, and watch the platelet count and liver tests. A negative monospot early in illness does not exclude it.'],
        ['t', 'An elderly patient has a lymphocyte count of 40 ×10⁹/L with many smudge cells and no symptoms. What next?', 'Suspect chronic lymphocytic leukemia and confirm by flow cytometry of peripheral blood. Smudge cells are fragile cells broken in making the film.']]
    },

    'order-of-draw': {
      th: [
        ['Mixing, filling and special draws', '<p>Invert tubes gently right after filling: about 3 to 4 times for citrate, 5 for a serum separator tube, and 8 to 10 for EDTA, heparin and fluoride tubes (follow the manufacturer’s instructions). Do not shake, because that causes hemolysis. Citrate tubes must be filled to the line, as underfilling gives excess citrate and falsely prolongs PT and aPTT; when the hematocrit is above about 55% the citrate volume must be adjusted. If blood is taken from a syringe, fill the tubes in the same order of draw. When drawing from an IV line, stop the infusion for at least 2 minutes and discard about 5 mL first. Capillary samples: EDTA first, because platelets clump early.</p>']
      ],
      q: [['s', 'A well patient has PT and aPTT both prolonged, no bleeding, and the citrate tube was filled only halfway. What is the explanation?', 'Underfilling leaves too much citrate for the plasma volume, which binds calcium in the test and falsely prolongs clotting times. Recollect a full citrate tube.'],
        ['r', 'How many inversions are typical for citrate and for a serum separator tube?', 'About 3 to 4 for citrate and 5 for a serum separator tube; 8 to 10 for EDTA and heparin (check the maker’s instructions).'],
        ['t', 'Why is EDTA collected first in a capillary draw?', 'Platelets begin to clump in capillary blood within seconds, so collecting EDTA first protects the platelet count; the other tubes follow.']]
    },

    'rejection-criteria': {
      th: [
        ['Criteria that depend on the test, and irreplaceable samples', T(['Situation', 'Why it matters'], [['Clotted EDTA tube for CBC', 'Cells trapped in clot; counts falsely low, platelet count unreliable'], ['Underfilled citrate tube', 'Excess citrate; false prolongation of PT and aPTT'], ['Glucose in a plain tube delayed', 'Glycolysis lowers glucose about 5 to 7% per hour without fluoride'], ['Sample drawn above a running drip', 'Dilution and drip contamination (for example very high glucose with low everything else)'], ['Ammonia, lactate, blood gas, ACTH not on ice', 'Results change quickly, so they are rejected or flagged'], ['Bilirubin exposed to light', 'Bilirubin degrades; falsely low'], ['Cold agglutinin sample kept cold', 'Cells agglutinate in the tube; keep warm at 37 °C']]) +
          '<p>Irreplaceable samples (CSF, tissue, a pre-treatment blood) are not discarded: the sender identifies and signs, a supervisor authorizes, and the report carries a comment about the problem.</p>']
      ],
      q: [['s', 'A sample has glucose 650 mg/dL, sodium 120 and potassium 1.5 mmol/L in a patient who does not have diabetes. The nurse drew above a dextrose drip. What do you do?', 'Do not release the results. The pattern is typical for dilution with dextrose-containing fluid. Report the contamination, ask for a recollection from the opposite arm, and document the call.'],
        ['t', 'What happens to PT when a citrate tube is only half full?', 'It is falsely prolonged because the citrate-to-plasma ratio is too high. Citrate tubes should be filled to the line (a 9:1 blood to citrate ratio).']]
    },

    'venipuncture': {
      th: [
        ['Special situations', '<p><b>Heel stick (infants):</b> warm the heel, puncture the medial or lateral plantar surface (not the central or back of the heel) with a depth of no more than about 2 mm, wipe the first drop and avoid squeezing. <b>Fainting:</b> remove the tourniquet and needle, lower the head or lay the patient flat and keep them under observation. <b>Nerve injury:</b> sudden shooting pain or tingling means stop, withdraw and report. <b>Anticoagulated patients:</b> hold pressure for 5 to 10 minutes. <b>Skin cleaning:</b> let the alcohol dry (about 30 seconds) to avoid hemolysis and stinging; use a longer chlorhexidine scrub for blood cultures. Repeated large draws in children and anemic patients can cause iatrogenic anemia, so ask whether tests are necessary and use small tubes.</p>']
      ],
      q: [['s', 'During a draw the patient reports sharp, shooting pain down the forearm and tingling in the fingers. What do you do?', 'Stop, release the tourniquet and withdraw the needle. Apply pressure, reassure the patient, tell the supervisor and document the event; do not reinsert in the same area. Symptoms that persist need medical review.'],
        ['r', 'Where is a neonatal heel stick performed?', 'On the medial or lateral plantar surface of the heel, no deeper than about 2 mm; avoid the central area and the posterior curve of the heel.'],
        ['t', 'Why must alcohol dry before the needle is inserted?', 'Wet alcohol stings, can cause hemolysis, and does not reach full disinfecting action until it dries.']]
    },

    'calcium': {
      th: [
        ['Ionized calcium and acid-base effects', '<p>Ionized calcium is the active fraction. Collect anaerobically in a heparinized syringe or tube (balanced heparin), keep it capped and measure promptly, because loss of CO₂ raises pH and lowers ionized calcium. Alkalosis lowers ionized calcium (more binding to albumin) while acidosis raises it, so a hyperventilating patient can be tetanic with a normal total calcium. Citrate in transfused blood binds calcium. Corrected calcium (mg/dL) = measured + 0.8 × (4.0 − albumin g/dL). Hypocalcemia gives tingling, tetany, Chvostek and Trousseau signs and a long QT; severe hypercalcemia (above about 14 mg/dL, 3.5 mmol/L) is an emergency treated with fluids and bisphosphonate. Magnesium and vitamin D status must be checked in any unexplained abnormality.</p>']
      ],
      q: [['c', 'Total calcium is 8.0 mg/dL and albumin 2.5 g/dL. What is the corrected calcium and what does it mean?', '8.0 + 0.8 × (4.0 − 2.5) = 9.2 mg/dL, which is normal. The low total calcium is the effect of low albumin, not true hypocalcemia.'],
        ['t', 'An anxious, hyperventilating patient has perioral tingling and carpopedal spasm but a normal total calcium. Why?', 'Respiratory alkalosis increases calcium binding to albumin and lowers the ionized calcium, so symptoms occur. Measure ionized calcium and treat the hyperventilation.'],
        ['s', 'Calcium is 14.6 mg/dL in a confused patient. What is the immediate response?', 'Treat it as a critical value: phone the clinician at once. Check PTH, creatinine, albumin and ionized calcium; hydration and a bisphosphonate are the usual treatment, and PTH decides between hyperparathyroidism and other causes.']]
    },

    'potassium': {
      th: [
        ['Managing and classifying abnormal potassium', '<p><b>Hyperkalemia:</b> confirm with a non-hemolyzed sample unless the ECG is abnormal (peaked T waves, wide QRS). Treatment order: IV calcium to stabilize the heart, insulin with glucose and salbutamol to shift potassium into cells, then removal (loop diuretics, binders, dialysis). <b>Pseudohyperkalemia</b> comes from hemolysis, fist clenching, delay or cold storage, and extreme thrombocytosis or leukocytosis. <b>Hypokalemia:</b> a spot urine potassium above about 20 mmol/L suggests renal loss (diuretics, hyperaldosteronism, magnesium depletion), and below that gastrointestinal loss or poor intake; transcellular shifts come from insulin, beta agonists and alkalosis. Very high white cell counts can cause <i>pseudohypokalemia</i> when cells take up potassium in a sample left at room temperature.</p>']
      ],
      q: [['s', 'A potassium of 6.9 mmol/L comes with peaked T waves on the ECG. What is the first treatment?', 'IV calcium gluconate to protect the heart membrane (it does not lower potassium), then insulin with glucose, salbutamol and bicarbonate if acidotic, followed by removal with diuretics, binders or dialysis. Do not wait for a repeat.'],
        ['t', 'Potassium is 2.8 mmol/L with hypertension, metabolic alkalosis and urine potassium 45 mmol/L. What do you check?', 'Renal potassium loss with hypertension suggests mineralocorticoid excess: aldosterone and renin (primary aldosteronism), and consider Cushing syndrome or licorice use.'],
        ['t', 'A leukemic patient with WBC 300 ×10⁹/L has a potassium of 2.5 mmol/L but no symptoms. Why?', 'Pseudohypokalemia: cells in the sample take up potassium after collection. Check on a whole-blood gas analyzer or process the sample immediately to confirm.']]
    },

    'gram-stain': {
      th: [
        ['Morphology clues and specimen quality', T(['Smear finding', 'Think of'], [['Gram-positive diplococci, lancet-shaped', '<i>Streptococcus pneumoniae</i>'], ['Gram-negative diplococci inside neutrophils (urethral or cervical smear)', '<i>Neisseria gonorrhoeae</i>'], ['Small pleomorphic gram-negative coccobacilli', '<i>Haemophilus influenzae</i>'], ['Large gram-positive rods, boxcar shape', '<i>Clostridium</i>'], ['Budding yeast, gram-positive', '<i>Candida</i>'], ['Thin branching filaments', '<i>Actinomyces</i> or <i>Nocardia</i> (partly acid-fast)']]) +
          '<p>Sputum is acceptable when there are more than 25 neutrophils and fewer than 10 squamous cells per low-power field (Murray and Washington); otherwise it is saliva. Over-decolorizing makes gram-positive cells look gram-negative; under-decolorizing does the opposite. Old cultures of <i>Bacillus</i> and <i>Clostridium</i> may stain gram-negative. Acid-fast bacilli need a Ziehl-Neelsen or auramine stain. A positive Gram stain from blood culture or CSF is a critical result to be phoned.</p>']
      ],
      q: [['s', 'A urethral smear from a man with discharge shows gram-negative diplococci inside neutrophils. What do you report?', 'A presumptive <i>Neisseria gonorrhoeae</i> infection; confirm with culture or NAAT and tell the clinician. A positive smear in a symptomatic man is a reliable finding, but it is less sensitive in women.'],
        ['t', 'A sputum smear shows 30 squamous cells and 5 neutrophils per low-power field. What do you do?', 'Report it as an unacceptable, salivary specimen and ask for a new deep-cough sample; the culture would only grow oral flora.'],
        ['r', 'Which stain detects mycobacteria?', 'Ziehl-Neelsen (or auramine fluorescent stain), since the waxy cell wall resists Gram stain.']]
    },

    'd-dimer-platelets': {
      th: [
        ['Thrombocytopenia work-up', '<p>First exclude <b>pseudothrombocytopenia</b>: check the film for clumps and repeat in a citrate or heparin tube. True causes: reduced production (aplasia, B12 or folate deficiency, drugs, leukemia), increased destruction (ITP, TTP, HIT, DIC), sequestration (hypersplenism) and dilution. <b>HIT:</b> platelets fall by more than half 5 to 10 days after starting heparin, with a new thrombosis; use the 4Ts score, a PF4 antibody test, stop heparin and start a non-heparin anticoagulant. <b>TTP:</b> microangiopathic hemolysis with schistocytes, severe thrombocytopenia, normal PT and aPTT and ADAMTS13 activity below 10%; plasma exchange is urgent. <b>ITP:</b> a diagnosis of exclusion. Rough bleeding thresholds: below 50 ×10⁹/L for major procedures, below 20 for risk of spontaneous bleeding, below 10 for prophylactic platelets.</p>']
      ],
      q: [['s', 'A patient on heparin for 7 days has platelets falling from 250 to 90 ×10⁹/L and a new leg thrombosis. What do you do?', 'Suspect HIT: calculate the 4Ts score, send a PF4/heparin antibody test, stop all heparin (including flushes) and start a non-heparin anticoagulant such as argatroban. Do not wait for the result if the probability is high.'],
        ['t', 'Which ADAMTS13 result supports TTP and why is it urgent?', 'Activity below about 10% supports TTP. It is urgent because untreated TTP is fatal and needs plasma exchange within hours; send the ADAMTS13 sample before treatment.']]
    },

    'iron-studies': {
      th: [
        ['Separating iron deficiency, chronic disease and thalassemia trait', T(['', 'Iron deficiency', 'Anemia of chronic disease', 'Thalassemia trait'], [['Ferritin', 'Low (below about 30 ng/mL)', 'Normal or high', 'Normal'], ['TIBC', 'High', 'Low or normal', 'Normal'], ['Transferrin saturation', 'Low', 'Low', 'Normal or high'], ['Soluble transferrin receptor', 'High', 'Normal', 'Normal or mildly high'], ['MCV and RBC count', 'Low MCV, low RBC', 'Normal or low MCV', 'Low MCV with a high RBC (Mentzer index below 13)']]) +
          '<p>In inflammation, kidney disease and heart failure the ferritin threshold for iron deficiency is higher (about 100 ng/mL, or 100 to 299 with saturation below 20%). Ferritin above about 1,000 ng/mL with saturation above 45% suggests iron overload. Serum iron varies through the day (highest in the morning), so sample fasting in the morning.</p>']
      ],
      q: [['s', 'A patient with rheumatoid arthritis has microcytic anemia, ferritin 150 ng/mL, low saturation and a low TIBC. What is the interpretation?', 'Anemia of chronic disease, possibly with coexisting iron deficiency because ferritin is an acute-phase protein. A soluble transferrin receptor (high with iron deficiency) or the response to a trial of iron can help.'],
        ['t', 'A patient has MCV 66, RBC 6.0 ×10¹²/L, ferritin normal and a Mentzer index of 11. What do you consider?', 'Thalassemia trait. Confirm with hemoglobin electrophoresis or HPLC (raised HbA2 in beta thalassemia); do not start iron without proof of deficiency.']]
    },

    'ggt': {
      th: [
        ['Alcohol, drugs and follow-up', '<p>GGT is induced by alcohol, phenytoin, carbamazepine, barbiturates and other drugs, and is raised in fatty liver, obesity and diabetes. The half-life is about 26 days, so after abstinence it falls over about 4 to 6 weeks, which makes a repeat after a trial of abstinence useful. A pattern of high GGT, AST above ALT (about 2:1) and a high MCV points to alcohol, and carbohydrate-deficient transferrin (CDT) is a more specific marker of heavy drinking. GGT is not raised in bone disease or normal pregnancy, which is why it separates a bone ALP from a liver ALP.</p>']
      ],
      q: [['s', 'A patient has GGT 180 U/L, AST:ALT of 2:1 and MCV 104 fL. What do you suspect and what can you add?', 'Heavy alcohol use. Take a non-judgmental history, add CDT, and repeat GGT after 4 to 6 weeks of abstinence; a fall supports the diagnosis. Also check for fatty liver and drug induction.'],
        ['r', 'Why does GGT stay raised for weeks after stopping alcohol?', 'Its half-life is about 26 days, and enzyme induction subsides slowly.']]
    },

    'liver-overview': {
      th: [
        ['The R factor and severity scores', '<p>R = (ALT ÷ its upper limit) ÷ (ALP ÷ its upper limit). R above 5 means a hepatocellular pattern, below 2 cholestatic, and 2 to 5 mixed; it is used for drug-induced liver injury and for first-line interpretation. Severity scores use the synthetic and excretory tests: <b>MELD</b> uses bilirubin, INR and creatinine (MELD-Na adds sodium) for transplant priority, and <b>Child-Pugh</b> uses bilirubin, albumin, INR, ascites and encephalopathy. Acute liver failure is defined as INR of 1.5 or more with encephalopathy in a patient without known cirrhosis, and is an emergency.</p>']
      ],
      q: [['c', 'ALT is 600 U/L (upper limit 40) and ALP is 120 U/L (upper limit 120). Calculate R and name the pattern.', 'R = (600 ÷ 40) ÷ (120 ÷ 120) = 15 ÷ 1 = 15, which is above 5: hepatocellular injury.'],
        ['r', 'Which laboratory tests make up the MELD score?', 'Bilirubin, INR and creatinine (MELD-Na also includes sodium).']]
    },

    'cholesterol-ldl-hdl': {
      th: [
        ['Calculated LDL, non-HDL cholesterol and Lp(a)', '<p>Friedewald: LDL = total − HDL − TG ÷ 5 (mg/dL), valid when TG is below 400 mg/dL; the Martin-Hopkins and Sampson equations perform better at low LDL or higher TG, and direct LDL assays help when TG is very high. <b>Non-HDL cholesterol</b> = total − HDL needs no fasting and counts all atherogenic particles; ApoB counts the particles themselves. Lipoprotein(a) is genetically determined and need be measured only once; a level of about 50 mg/dL (125 nmol/L) or more is a risk enhancer. LDL of 190 mg/dL or more, tendon xanthomas and early heart disease in the family suggest familial hypercholesterolemia, which calls for cascade testing of relatives. Non-fasting samples are acceptable for routine lipid screening.</p>']
      ],
      q: [['c', 'Total cholesterol is 240 mg/dL, HDL 40 and TG 150. Calculate LDL (Friedewald) and non-HDL cholesterol.', 'LDL = 240 − 40 − 150/5 = 170 mg/dL. Non-HDL = 240 − 40 = 200 mg/dL.'],
        ['s', 'A 35-year-old has LDL 210 mg/dL, Achilles tendon xanthomas and a father who had a heart attack at 45. What do you suspect and what follows?', 'Familial hypercholesterolemia. Start treatment early, exclude secondary causes (TSH, nephrotic syndrome, cholestasis) and test first-degree relatives (cascade screening).']]
    },

    'triglycerides': {
      th: [
        ['Classification and patterns', '<p>Categories (mg/dL): normal below 150, borderline 150 to 199, high 200 to 499, very high 500 or more. With levels above about 1,000 mg/dL (11.3 mmol/L) the risk of pancreatitis is high. In an overnight-refrigerated sample a cream layer over a clear serum shows chylomicrons (type I or V, lipoprotein lipase deficiency or poorly controlled diabetes); uniform turbidity shows VLDL (type IV or IIb). Type III (dysbetalipoproteinemia, apoE2/E2) gives raised cholesterol and TG together with palmar xanthomas. Secondary causes: diabetes, alcohol, hypothyroidism, kidney disease, estrogens, corticosteroids, isotretinoin, protease inhibitors and propofol. Lipemic samples can be cleared by high-speed centrifugation or ultracentrifugation before the interference-sensitive tests are run.</p>']
      ],
      q: [['s', 'Overnight serum has a cream layer on top and a clear infranatant. Which particle is raised and what is the risk?', 'Chylomicrons (type I or V pattern). The risk is acute pancreatitis, especially when triglycerides exceed about 1,000 mg/dL; look for diabetes, alcohol and drugs, and review the diet.'],
        ['t', 'A patient with palmar xanthomas has cholesterol 400 and TG 450 mg/dL. What is the likely condition?', 'Familial dysbetalipoproteinemia (type III, apoE2/E2) with remnant particles; confirm with apoE genotyping or ultracentrifugation.']]
    },

    'hcg': {
      th: [
        ['Interpreting hCG in practice', '<p>Above a serum hCG of about 1,500 to 3,500 mIU/mL (the discriminatory zone) an intrauterine gestational sac should be seen on transvaginal ultrasound; an empty uterus above that level is suspicious for ectopic or failed pregnancy but needs clinical correlation, not a single number. Serum hCG that disagrees with urine hCG suggests <b>phantom hCG</b> (heterophile antibodies): the result does not dilute linearly, and it is checked with a different assay or a blocking reagent. Pituitary hCG in peri- and postmenopausal women gives low-level positive results. The <b>hook effect</b> at extremely high concentrations gives falsely low results, so dilute the sample (1:10 or 1:100). After a molar pregnancy, hCG is followed weekly until normal, then monthly for several months. Injected hCG for fertility treatment can give positive tests for 10 to 14 days.</p>']
      ],
      q: [['s', 'A non-pregnant woman has serum hCG 25 mIU/mL, urine hCG negative, and the level stays flat for weeks. What is the likely explanation?', 'Phantom hCG from heterophile antibodies in the immunoassay (or pituitary hCG if she is perimenopausal). Dilute the serum (non-linearity), use a heterophile blocker or another assay, and check urine hCG before any treatment.'],
        ['t', 'Serum hCG is 4,000 mIU/mL and the transvaginal ultrasound shows an empty uterus. Does this prove an ectopic pregnancy?', 'No, but it is suspicious. It can also be a very early pregnancy of wrong dates or a failed pregnancy. Repeat hCG in 48 hours, repeat the scan and assess clinically for pain and bleeding.']]
    },

    'urea': {
      th: [
        ['Conversions and uses', '<p>BUN (mg/dL) = urea (mmol/L) × 2.8; urea (mg/dL) = BUN × 2.14. The usual BUN:creatinine ratio is 10 to 20. A ratio above about 20 with a very high BUN suggests an upper gastrointestinal bleed (blood protein is digested), dehydration or steroid use. Urea is measured with urease and glutamate dehydrogenase (decrease of NADH at 340 nm). Urease is inhibited by fluoride, so sodium fluoride tubes are unsuitable, and ammonium heparin adds ammonia. Pre- and post-dialysis urea gives the urea reduction ratio and Kt/V, the measures of dialysis adequacy.</p>']
      ],
      q: [['c', 'Urea is 15 mmol/L. What is the BUN in mg/dL?', '15 × 2.8 = 42 mg/dL.'],
        ['t', 'Why is a sodium fluoride tube unsuitable for urea measured by the urease method?', 'Fluoride inhibits the urease enzyme, so urea is under-read. Use serum or heparin plasma that is not ammonium heparin.']]
    },

    'uric-acid': {
      th: [
        ['Gout work-up and drugs', '<p>Gout is diagnosed by synovial fluid showing needle-shaped, negatively birefringent monosodium urate crystals; pseudogout (CPPD) shows rhomboid, weakly positively birefringent crystals. Serum urate can be normal during a flare. On treatment, the target is below 6 mg/dL (360 µmol/L). Allopurinol should be started after a flare settles with prophylaxis against flares (colchicine), and <b>HLA-B*58:01</b> testing is advised in high-risk groups (Han Chinese, Thai, Korean ancestry) because of severe skin reactions. Low urate occurs with allopurinol, SIADH, Fanconi syndrome and high-dose vitamin C. Uricosurics such as probenecid are alternatives when kidney function allows.</p>']
      ],
      q: [['s', 'Joint fluid shows needle-shaped crystals that are negatively birefringent. What is the diagnosis and what would pseudogout show?', 'Gout (monosodium urate). Pseudogout (calcium pyrophosphate) shows rhomboid crystals with weak positive birefringence.'],
        ['r', 'Which test is advised before allopurinol in patients of Han Chinese, Thai or Korean ancestry?', 'HLA-B*58:01, because it predicts severe cutaneous reactions.']]
    },

    'b12': {
      th: [
        ['Testing pitfalls and treatment response', '<p>For a B12 between about 200 and 300 pg/mL, confirm with methylmalonic acid (raised only in B12 deficiency, but also in kidney failure) and homocysteine (raised in B12 and folate deficiency, kidney disease and hypothyroidism). A normal B12 can be falsely reassuring in liver disease, myeloproliferative disorders and with intrinsic factor antibodies or biotin interference on some immunoassays. Low B12 can be seen in folate deficiency, pregnancy and myeloma without true deficiency. After treatment, reticulocytes rise in 3 to 5 days (peak at about a week), hemoglobin improves over 1 to 2 weeks and MCV normalizes in about 2 months; potassium can fall during the recovery. Folic acid alone can correct the anemia while the neurological damage of B12 deficiency progresses, so B12 must be replaced first or together.</p>']
      ],
      q: [['s', 'A patient has macrocytic anemia, B12 of 250 pg/mL and a raised methylmalonic acid. What do you conclude and what is treated first?', 'True B12 deficiency despite a borderline level. Test intrinsic factor antibody for pernicious anemia and give B12; do not give folic acid alone, because it can mask the anemia while neuropathy progresses.'],
        ['t', 'Five days after a first B12 injection in a deficient patient, what change do you expect on the blood count and chemistry?', 'A reticulocyte surge, with hemoglobin rising over the next weeks, and a possible fall in potassium as new cells form. The MCV falls more slowly, over about 2 months.']]
    }
  };

  Object.keys(E).forEach(function (id) {
    var t = Lab.tests[id]; if (!t) { console.log('enrich3: missing test ' + id); return; }
    var e = E[id];
    (e.th || []).forEach(function (b) { t.theory.push({ h: b[0], html: b[1] }); });
    (e.q || []).forEach(function (x, i) { t.questions.push({ id: id + '-g' + (i + 1), level: LV[x[0]] || 'recall', q: x[1], a: x[2] }); });
  });
})();
