/* Relationships for post-streptococcal disease, lymphocytes and immunity, pre-analytics, quality, safety and the professional topics (format: see relations.js).
   Facts are standard teaching consistent with the linked tests (CLSI, CDC, WHO). Compare cells are HTML: write "below"/"above", not raw angle brackets.
   Column order of every compare row follows the order of the tests list. */
Lab.addRelations([
/* ---------- Inflammatory and immune ---------- */
{
 id: 'post-strep-sequelae', kind: 'differentiator', title: 'After a streptococcal infection: rheumatic fever, post-streptococcal nephritis and look-alikes',
 summary: 'ASO shows a recent group A streptococcus; complement, CRP and the urine then separate the heart and joint disease (rheumatic fever) from the kidney disease (glomerulonephritis).',
 tests: [
  { id: 'aso', focus: 'ASO and anti-DNase B: evidence of a preceding infection' },
  { id: 'complement', focus: 'Low C3 in post-streptococcal nephritis; C3 and C4 low in lupus' },
  { id: 'crp', focus: 'Acute-phase response in rheumatic fever' },
  { id: 'urine-dipstick-chem', focus: 'Blood and protein in nephritis' }
 ],
 why: [
  { t: 'Sore throat or skin infection', s: '1 to 6 weeks earlier', c: 'w' },
  { t: 'ASO and anti-DNase B', s: 'paired sera, rising titer', c: 'b' },
  { t: 'Heart, joints, chorea?', s: 'CRP, ESR, Jones criteria', c: 'h' },
  { t: 'Dark urine, edema?', s: 'urine, C3, creatinine', c: 'h' },
  { t: 'C3 and C4, ANA', s: 'exclude lupus nephritis', c: 'b' }
 ],
 whyText: '<p>Group A streptococcus can leave two different immune sequelae. Acute rheumatic fever follows pharyngitis by 2 to 4 weeks through molecular mimicry (heart, joints, skin, brain) and complement is normal. Post-streptococcal glomerulonephritis follows a throat infection by 1 to 3 weeks, or a skin infection by 3 to 6 weeks, through immune-complex deposition in the glomerulus: C3 is low and returns to normal within about 8 weeks. ASO rises about 1 week after throat infection and peaks at 3 to 5 weeks, but after skin infection it is often normal, so anti-DNase B is added.</p>',
 compare: [
  ['Acute rheumatic fever', 'Raised or rising ASO (or anti-DNase B) shows the preceding infection (part of the Jones criteria)', 'Normal', 'CRP and ESR markedly raised (a Jones minor criterion)', 'Normal'],
  ['Post-streptococcal glomerulonephritis after pharyngitis', 'ASO raised', 'C3 low, C4 usually normal; recovers within about 8 weeks', 'Mildly raised', 'Blood, protein, red cell casts; dark or smoky urine'],
  ['Post-streptococcal glomerulonephritis after skin infection', 'ASO often normal; anti-DNase B raised', 'C3 low', 'Mildly raised', 'Blood, protein, red cell casts'],
  ['Lupus nephritis (look-alike)', 'ASO normal', 'C3 and C4 both low; anti-dsDNA and ANA positive', 'CRP often normal despite active lupus', 'Blood and protein; low C3 that stays low'],
  ['Uncomplicated streptococcal pharyngitis', 'ASO not needed (a late marker); diagnose by throat antigen or culture', 'Normal', 'Mildly raised', 'Normal'],
  ['Past exposure without disease', 'Raised single value, may stay high for months', 'Normal', 'Normal', 'Normal']
 ],
 patterns: [
  ['Joint pain and carditis 3 weeks after sore throat, high CRP', 'Acute rheumatic fever: ASO and anti-DNase B, echocardiogram'],
  ['Dark urine, edema and hypertension 2 weeks after sore throat, low C3', 'Post-streptococcal glomerulonephritis'],
  ['Nephritis after impetigo, normal ASO', 'Add anti-DNase B (more reliable after skin infection)'],
  ['Low C3 that does not recover after 8 to 12 weeks', 'Think of C3 glomerulopathy or lupus nephritis, not simple post-streptococcal disease'],
  ['Single raised ASO with no symptoms', 'Past exposure: do not treat']
 ],
 traps: [
  'ASO does not diagnose acute pharyngitis; that is a throat swab (rapid antigen or culture).',
  'A single raised ASO shows past exposure only; a fourfold rise between acute and convalescent samples shows recent infection.',
  'ASO can be normal in rheumatic chorea (which appears weeks to months later) and after skin infection.',
  'A normal CRP does not exclude active lupus: CRP often stays low in lupus unless there is infection or serositis.'
 ],
 questions: [
  { level: 'scenario', q: 'A 9-year-old has dark urine, puffy eyelids and blood pressure 140/90 mmHg two weeks after a sore throat. C3 is low and C4 normal. Which test supports a post-streptococcal cause, and what happens to C3?', a: 'ASO (and anti-DNase B) to show a recent group A streptococcal infection, ideally with a rising titer in paired samples. C3 is low in the acute phase and normally returns to normal within about 8 weeks; a persistently low C3 suggests another diagnosis such as C3 glomerulopathy.' },
  { level: 'tricky', q: 'A child has nephritis three weeks after a skin infection and the ASO is normal. Does this exclude a post-streptococcal cause?', a: 'No. ASO is often normal after skin infection because skin lipids can neutralize streptolysin O. Anti-DNase B is more reliable after skin infection, and testing both detects most post-streptococcal cases.' },
  { level: 'recall', q: 'Which complement result separates post-streptococcal nephritis from rheumatic fever?', a: 'C3 is low in post-streptococcal glomerulonephritis (immune-complex disease) but normal in acute rheumatic fever, where the problem is molecular mimicry. CRP and ESR are raised in rheumatic fever.' }
 ],
 related: ['glomerular-disease', 'autoimmune-panel', 'igm-igg-timing', 'nephrotic-syndrome']
},
{
 id: 'lymphocyte-subsets-and-immunity', kind: 'pattern', title: 'Lymphocyte counts, subsets, immunoglobulins and complement: which arm of immunity is missing',
 summary: 'A count and a few markers show whether the T cells, B cells, antibody or complement is the problem: HIV, agammaglobulinemia, SCID, CLL, reactive lymphocytosis and complement deficiency each have a fingerprint.',
 tests: [
  { id: 'lymphocytes', focus: 'Absolute count, CD4, CD19 and smudge cells' },
  { id: 'immunoglobulins', focus: 'IgG, IgA and IgM with age-specific ranges' },
  { id: 'complement', focus: 'C3, C4 and CH50 (total hemolytic complement)' },
  { id: 'wbc-differential', focus: 'Absolute lymphocytes and the film' },
  { id: 'hiv', focus: 'Fourth-generation screen, differentiation assay and RNA' }
 ],
 why: [
  { t: 'Recurrent infections', s: 'which kind?', c: 'w' },
  { t: 'Count and film', s: 'lymphopenia or lymphocytosis', c: 'b' },
  { t: 'Subsets and HIV', s: 'CD4, CD19, CD8', c: 'h' },
  { t: 'Immunoglobulins', s: 'age-specific ranges', c: 'b' },
  { t: 'C3, C4, CH50', s: 'Neisseria, immune complexes', c: 'h' }
 ],
 whyText: '<p>Viruses, fungi and opportunistic infections point to T-cell failure (HIV, SCID, steroids); recurrent bacterial sinus and chest infections with no pus point to antibody failure (agammaglobulinemia, CVID, IgA deficiency); recurrent Neisseria infections point to terminal complement deficiency. The lymphocyte count is higher in infants, so interpretation uses age-specific ranges. The absolute CD4 count is the white count × the lymphocyte percentage × the CD4 percentage.</p>',
 compare: [
  ['HIV infection', 'CD4 count low (below 200 cells/µL is advanced), CD4:CD8 inverted', 'IgG polyclonally raised', 'Normal', 'Lymphopenia; later pancytopenia', 'Screen (antigen/antibody), then differentiation assay and RNA'],
  ['X-linked agammaglobulinemia', 'B cells (CD19) absent; T cells normal', 'All classes very low', 'Normal', 'Normal or low-normal lymphocytes', 'Negative'],
  ['Severe combined immunodeficiency (infants)', 'T cells very low; lymphocytes below about 2.5 ×10⁹/L in an infant', 'Low IgG after maternal IgG fades', 'Normal', 'Lymphopenia', 'Negative'],
  ['Chronic lymphocytic leukemia', 'Monoclonal B lymphocytosis above 5 ×10⁹/L; smudge cells', 'Hypogammaglobulinemia common', 'Normal', 'High lymphocytes, mature small cells', 'Negative'],
  ['Reactive lymphocytosis (EBV, CMV, pertussis)', 'Polyclonal; atypical lymphocytes in mononucleosis', 'Normal or raised', 'Normal', 'High lymphocytes, mature (pertussis) or atypical (EBV)', 'Negative; test acute HIV if the illness is mononucleosis-like'],
  ['Terminal complement deficiency (C5 to C9)', 'Normal', 'Normal', 'CH50 absent or very low; C3 normal', 'Normal', 'Negative']
 ],
 patterns: [
  ['Infant with persistent thrush, severe diarrhea and absent T cells', 'SCID: urgent immunology referral'],
  ['Boy with recurrent bacterial chest infections and no CD19 B cells', 'X-linked agammaglobulinemia'],
  ['Adult with recurrent Neisseria meningitis, low CH50', 'Terminal complement deficiency'],
  ['Lymphocytes 45 ×10⁹/L in an older adult, smudge cells', 'CLL'],
  ['Child with prolonged cough and 80% small mature lymphocytes', 'Pertussis (reactive lymphocytosis), not leukemia']
 ],
 traps: [
  'Infant lymphocyte counts and immunoglobulin levels are higher or lower than adult ranges: use age-specific ranges. IgG falls to a physiological nadir at about 3 to 6 months.',
  'After intravenous immunoglobulin the IgG reflects the product, while IgA and IgM show the patient\'s own defect.',
  'A fourth-generation HIV screen needs a confirmatory differentiation assay and RNA in a window period (see the HIV algorithm).',
  'Steroids and chemotherapy cause lymphopenia that is not a primary immunodeficiency.'
 ],
 questions: [
  { level: 'calculation', q: 'WBC 6.0 ×10⁹/L, lymphocytes 20%, CD4 is 15% of lymphocytes. Calculate the CD4 count and say what it means.', a: 'Lymphocytes = 6.0 × 0.20 = 1.2 ×10⁹/L. CD4 = 1.2 × 0.15 = 0.18 ×10⁹/L = 180 cells/µL, below 200: advanced immunosuppression in HIV, with risk of opportunistic infections such as Pneumocystis pneumonia.' },
  { level: 'scenario', q: 'A 5-month-old has recurrent colds and IgG 250 mg/dL. CD19 B cells are present. What is the likely explanation?', a: 'Transient hypogammaglobulinemia of infancy or the physiological nadir of IgG at 3 to 6 months. Present B cells argue against X-linked agammaglobulinemia. Follow with age-specific ranges and vaccine responses.' },
  { level: 'tricky', q: 'Why can a patient on regular IVIG show a normal IgG but still have an immunodeficiency?', a: 'The measured IgG largely reflects the donor product; the patient\'s own IgA and IgM stay low. Measure trough IgG before the next infusion and look at IgA and IgM for the underlying defect.' }
 ],
 related: ['igm-igg-timing', 'screen-then-confirm', 'autoimmune-panel', 'protein-electrophoresis-patterns', 'post-strep-sequelae']
},
/* ---------- Pre-analytics ---------- */
{
 id: 'preanalytical-error-chain', kind: 'cause-effect', title: 'Pre-analytical errors: from the needle to the result',
 summary: 'Most laboratory errors happen before the sample reaches the analyzer. Each draw or handling mistake leaves a recognizable result pattern.',
 tests: [
  { id: 'order-of-draw', focus: 'Additive carry-over between tubes' },
  { id: 'venipuncture', focus: 'Site, technique, tourniquet and identification' },
  { id: 'rejection-criteria', focus: 'What to reject, comment on or run' },
  { id: 'interferences-delta', focus: 'The result pattern and the delta check' },
  { id: 'workflow-sample', focus: 'Receive, inspect, QC, analyze, review, report' }
 ],
 why: [
  { t: 'Patient and request', s: 'two identifiers', c: 'w' },
  { t: 'Draw and order of draw', s: 'tourniquet, tubes, mixing', c: 'b' },
  { t: 'Transport and receipt', s: 'time, temperature, light', c: 'h' },
  { t: 'Inspect and reject', s: 'H, I, L indices', c: 'b' },
  { t: 'Delta check and review', s: 'plausibility', c: 'h' }
 ],
 whyText: '<p>Additives carry over on the needle, cells keep metabolizing after the draw, fluids dilute the sample, and tourniquets shift water. Each mistake has a fingerprint: EDTA carry-over (high potassium with low calcium, magnesium and ALP), in-tube hemolysis (high potassium, LDH, AST with a normal hemoglobin), an underfilled citrate tube (long PT and aPTT), a sample from above a drip (very high glucose with everything else low), delay without fluoride (low glucose, high potassium). The delta check compares with the previous result and flags implausible changes.</p>',
 compare: [
  ['EDTA carry-over (lavender before serum or heparin tubes)', 'Order: culture, citrate, serum, heparin, EDTA, fluoride', 'Use correct order also with a syringe or butterfly', 'Reject or recollect', 'High K with low Ca, Mg and ALP; large delta change', 'Autoverification holds the result; check Ca with K'],
  ['Hemolysis during collection', 'Not an order error', 'Small needle, forcing a syringe, shaking, long tourniquet, wet alcohol', 'Hemolysis index; reject or comment', 'K, LDH, AST, phosphate and Mg falsely raised; haptoglobin and Hb normal', 'Recollect; in-vivo hemolysis shows retics, low haptoglobin'],
  ['Underfilled citrate tube', 'Fill to the line (9 to 1 ratio)', 'Difficult draw gives short fill', 'Reject if underfilled', 'PT and aPTT falsely long (excess citrate)', 'Check fill before running; repeat'],
  ['Drawn above an IV infusion', 'Not an order error', 'Draw from the other arm or below the drip; stop infusion 2 minutes and discard about 5 mL if a line must be used', 'Reject contaminated sample', 'Glucose very high with low Hb, K, Ca, protein; sodium cannot exceed the fluid', 'Delta check and plausibility flag it'],
  ['Glucose delayed in a plain tube', 'Gray top (fluoride) for glucose', 'Label with time of collection', 'Reject or comment on delayed sample', 'Glucose falls about 5 to 7% per hour; K rises', 'Check collection time at receipt'],
  ['Mislabeled sample (wrong blood in tube)', 'Label at the bedside', 'Two identifiers; label immediately after collection', 'Blood bank: always recollect', 'Delta check shows an implausible change from the previous result', 'Stop and recollect; suspect a mix-up']
 ],
 patterns: [
  ['K 7.5 with Ca 5.1 mg/dL and low ALP, no clinical cause', 'EDTA contamination: recollect'],
  ['K 6.8, LDH very high, normal Hb, pink serum', 'In-tube hemolysis'],
  ['PT 38 s and aPTT 95 s in a patient not on anticoagulants, tube half full', 'Underfilled citrate tube'],
  ['Glucose 1,500 mg/dL with low K, Ca and protein', 'Contamination with IV dextrose'],
  ['Large unexplained difference from yesterday in a stable patient', 'Delta check: suspect a mislabel or a mix-up']
 ],
 traps: [
  'A discard tube is needed with a butterfly set only before a citrate tube, not for every draw.',
  'A tourniquet longer than 1 minute and fist pumping raise potassium and hemoconcentrate the sample.',
  'Most laboratory errors arise before the sample reaches the analyzer: identification and inspection at receipt are the main defense.',
  'A normal-looking result can still be wrong when a mislabel swaps two similar patients: only the delta check or history catches it.'
 ],
 questions: [
  { level: 'scenario', q: 'A ward sends a serum sample with potassium 7.8 mmol/L, calcium 4.9 mg/dL and ALP very low in a patient who is clinically well. What is the likely cause, and what do you do?', a: 'EDTA carry-over from a lavender tube drawn before the serum tube (EDTA adds potassium and chelates calcium, magnesium and zinc, so ALP, which needs zinc and magnesium, reads low). Do not release; tell the ward, request a recollection in the correct order of draw, and document. Confirm the pattern is not a real emergency by checking the clinical picture and an ECG if in doubt.' },
  { level: 'calculation', q: 'A plain-tube sample with an initial glucose of 100 mg/dL sits for 4 hours without fluoride. What glucose do you expect, and what result might be falsely reassuring?', a: 'Glycolysis lowers glucose about 5 to 7% per hour, so after 4 hours about 20 to 28% lower: roughly 72 to 80 mg/dL. A diabetic patient could be missed as normal, or a true low value be exaggerated. Use a gray (fluoride) tube or separate the plasma promptly.' },
  { level: 'tricky', q: 'Why can a delta check catch a mislabeled sample that looks completely normal?', a: 'It compares the result with the patient\'s previous values. A normal-looking result from a different patient differs sharply from the person\'s own history (for example Hb, MCV or creatinine that do not fit), so the system flags it for review and recollection.' }
 ],
 related: ['drug-interference', 'reject-recollect-or-comment', 'potassium-acid-base', 'lipemia-pancreatitis']
},
{
 id: 'reject-recollect-or-comment', kind: 'pattern', title: 'A problem sample: reject, recollect, run with a comment or escalate',
 summary: 'The same flaw leads to different decisions depending on whether the sample can be recollected, what it is for and who needs to know.',
 tests: [
  { id: 'rejection-criteria', focus: 'The rule: what to reject or run with a comment' },
  { id: 'workflow-sample', focus: 'What to do at receipt: inspect, register, hold' },
  { id: 'pro-samples', focus: 'What to say when asked in an interview' },
  { id: 'pro-communication', focus: 'Who to tell and how' }
 ],
 why: [
  { t: 'Check the sample', s: 'ID, tube, volume, time', c: 'w' },
  { t: 'Recollectable?', s: 'urine, blood: yes', c: 'b' },
  { t: 'Irreplaceable?', s: 'CSF, tissue: run with comment', c: 'h' },
  { t: 'Blood bank?', s: 'always recollect', c: 'w' },
  { t: 'Tell and document', s: 'requester, supervisor', c: 'b' }
 ],
 whyText: '<p>A wrong sample is worse than no sample: never guess an identity, never fix a label for someone else and never run a sample you are not sure belongs to the patient. The decision rests on three questions: can a better sample be obtained, what harm can a wrong result cause, and is the flaw one that affects the requested test. A clotted EDTA tube ruins a CBC, but a hemolyzed sample can still support a TSH. An irreplaceable sample (CSF, tissue, pre-treatment specimen) is not discarded: it is run or stored with a clear comment after the collector confirms identity. Blood bank has zero tolerance for identification errors.</p>',
 compare: [
  ['Unlabeled or lid-only labeled urine for culture', 'Reject: the label must be on the container, not the lid', 'Hold, do not register; keep the sample per policy', 'No: ask for a recollection and mention transport within about 2 hours', 'Call the ward, document the reason'],
  ['Blood bank sample with a hand-corrected name', 'Reject always; wrong-blood-in-tube can kill', 'Do not process; keep for the record', 'Never accept: recollect and label at the bedside', 'Call the ward, ask for a new sample, document, report if repeated'],
  ['Unlabeled CSF (irreplaceable)', 'Do not discard; run only after identity is confirmed by the collector in person', 'Hold and store appropriately', 'Do not guess; escalate to the supervisor', 'Tell the clinician, document who confirmed and the comment on the report'],
  ['Hemolyzed sample for potassium', 'Reject for potassium (or report with comment if policy allows)', 'Check the H index; hold potassium', 'Explain that K is falsely high', 'Ask for a recollection; give a comment on other tests'],
  ['Clotted EDTA tube for CBC', 'Reject: counts falsely low, platelets unreliable', 'Check for clots before running', 'Reject and recollect', 'Tell the requester'],
  ['Lipemic or icteric sample', 'Comment, dilute or ultracentrifuge if the test is affected', 'Check L and I indices', 'Report with a comment on the limitation', 'Tell the requester if the result is unreliable']
 ],
 patterns: [
  ['Unlabeled routine blood sample, patient can be recollected', 'Reject and recollect; document'],
  ['Mislabeled blood bank sample', 'Always reject; new sample labeled at the bedside'],
  ['Irreplaceable sample with a labeling gap', 'Do not discard: confirm identity with the collector and run with a comment'],
  ['Hemolyzed sample on a ward that cannot recollect quickly', 'Report non-affected tests with a comment, recollect the affected ones'],
  ['Clinician demands the result of a rejected sample', 'Stay calm, explain the risk, offer fast recollection, escalate if insisted']
 ],
 traps: [
  'Never correct, add or complete a label yourself: that makes you responsible for the identity.',
  'Blood bank has a zero-tolerance policy; other sections can sometimes run with a comment, but only with a documented decision.',
  'Rejecting a sample without informing the requester delays care: the call and the documentation are part of the decision.',
  'An irreplaceable sample is not a license to run anything: the collector must confirm identity first.'
 ],
 questions: [
  { level: 'scenario', q: 'A urine culture arrives with the name only on the lid. What do you do?', a: 'Do not accept it. A lid can be swapped between containers. Inform the ward, request a new sample labeled on the container, and document. Urine can be recollected, so there is no reason to take the risk; remind the ward that urine should reach the lab within about 2 hours or be refrigerated.' },
  { level: 'scenario', q: 'An unlabeled CSF tube comes from the operating theatre and cannot be recollected. What do you do?', a: 'Do not discard it and do not guess. Keep it in appropriate conditions, ask the collector to confirm identity in person and sign, run it with a clear comment about the identification, tell the supervisor and the clinician, and document. Then review why the label was missing.' },
  { level: 'tricky', q: 'An intensive care doctor is angry that a sample was rejected and demands the result immediately. How do you reply?', a: 'Stay calm, acknowledge the urgency and explain briefly why the result would be unreliable (for example a clotted tube). Offer the fastest route: a priority recollection or a validated point-of-care test. If the doctor still insists, or the sample cannot be redrawn, involve the supervisor or pathologist, who may authorize a result with a clear comment. Document the call.' }
 ],
 related: ['preanalytical-error-chain', 'professional-answer-framework', 'blood-bank-chain', 'transfusion-reaction-workup']
},
/* ---------- Quality, safety and professional ---------- */
{
 id: 'qc-error-detection', kind: 'cause-effect', title: 'When the control fails: random error, systematic error and what to do with the patients',
 summary: 'A violated Westgard rule says what kind of error exists; the laboratory then holds results, finds the cause, looks back at patients and documents.',
 tests: [
  { id: 'qc-westgard', focus: 'z-score, 1-3s, 2-2s, R-4s, 4-1s and 10x rules; two control levels' },
  { id: 'workflow-sample', focus: 'QC must pass before patient results are accepted' },
  { id: 'pro-quality-safety', focus: 'Equipment, reagent and temperature failures' },
  { id: 'pro-errors', focus: 'Look back, corrected report, near-miss record' }
 ],
 why: [
  { t: 'Control out of range', s: 'which rule is broken?', c: 'w' },
  { t: 'Hold patient results', s: 'do not release', c: 'h' },
  { t: 'Find the cause', s: 'reagent, calibrator, instrument', c: 'b' },
  { t: 'Repeat controls', s: 'then patients since the last good QC', c: 'b' },
  { t: 'Document', s: 'corrective action, notify', c: 'h' }
 ],
 whyText: '<p>z = (control − mean) ÷ SD and CV = SD ÷ mean × 100. A single control beyond ±3 SD (1-3s) or a range of 4 SD between two controls (R-4s) suggests random error. Two consecutive controls beyond the same 2 SD limit (2-2s), four in a row beyond 1 SD on the same side (4-1s) and ten on the same side of the mean (10x) suggest systematic error such as calibration drift, a deteriorating reagent or a new lot. Two control levels distinguish constant error (both shift equally) from proportional error (the high control shifts more). Internal QC proves stability around the lab\'s own mean; external quality assessment shows bias against peers.</p>',
 compare: [
  ['One control beyond 3 SD (1-3s), z 3.3', 'Random error: reject the run, investigate', 'Hold patient results from this run', 'Check bubbles, reagent, pipette, then repeat controls', 'Look back to the last accepted QC and repeat affected patients if needed'],
  ['Two consecutive controls beyond 2 SD on the same side (2-2s)', 'Systematic error: reject the run', 'Hold results', 'Recalibrate, check reagent and lot', 'Repeat patient samples since the last good QC; corrected reports if released'],
  ['Ten controls on the same side of the mean (10x)', 'Systematic shift: a trend that began some time ago', 'Hold or review results per SOP', 'Check new reagent lot, calibrator or temperature', 'Review patients since the shift began'],
  ['Reagent refrigerator at 12 °C (limit 2 to 8 °C)', 'Controls may still pass while reagent degrades', 'Stop using reagents from that refrigerator', 'Quarantine, check the log, rerun QC with fresh reagent', 'Assess results since the failure; document and report the fault'],
  ['Internal QC in range but external quality assessment fails', 'Method stable around its own mean but biased or matrix problem', 'Continue with caution and investigate', 'Review target value, calibration, handling of the sample', 'Document and inform the quality manager'],
  ['Maintenance alarm with QC in range', 'QC passing does not mean no problem', 'Follow the manufacturer maintenance SOP', 'Run extra checks as instructed', 'Document the alarm and what was done']
 ],
 patterns: [
  ['Control mean 5.00, SD 0.15, reads 5.50', 'z = 3.33: 1-3s violated, random error, reject the run'],
  ['Mean 200 mg/dL, SD 5 mg/dL', 'CV 2.5%'],
  ['Both control levels shifted by the same amount', 'Constant (offset) error'],
  ['High control shifted more than the low control', 'Proportional error (slope or calibration)'],
  ['Passing internal QC, failing proficiency sample', 'Bias or matrix error detected only by external assessment']
 ],
 traps: [
  'Never run patients on a failed QC and "see if the next one passes": hold results until the cause is found and QC is acceptable.',
  'A new control lot needs its own mean and SD, established by running it in parallel with the current lot.',
  'The sigma metric = (allowable total error − bias) ÷ CV: a high sigma means fewer rules are needed.',
  'An alarm is not optional: follow the SOP and document it, even when controls pass.'
 ],
 questions: [
  { level: 'calculation', q: 'A control has mean 5.00 mmol/L and SD 0.15. Today it reads 5.50. Calculate the z-score and say which rule is broken.', a: 'z = (5.50 − 5.00) ÷ 0.15 = 3.33. The value is beyond 3 SD: the 1-3s rule is broken, which suggests random error. Reject the run, hold patient results, investigate and repeat the controls.' },
  { level: 'scenario', q: 'The reagent refrigerator reads 12 °C. What do you do?', a: 'Stop using reagents from that refrigerator, tell the supervisor, check the temperature log, quarantine or move the reagents, run QC with fresh or verified reagents, assess results produced since the failure, rerun affected patients if needed, and report the fault for repair and document it.' },
  { level: 'tricky', q: 'Internal QC has been in range for weeks, yet the laboratory fails an external proficiency sample. How is that possible?', a: 'Internal QC shows only that the method is stable around its own mean, not that the mean is correct. A bias, a wrong target, a matrix difference or a sample-handling error is detected by external quality assessment, which compares with peers or a reference value.' }
 ],
 related: ['preanalytical-error-chain', 'safety-and-incidents', 'professional-answer-framework']
},
{
 id: 'safety-and-incidents', kind: 'pattern', title: 'Safety incidents: needle-stick, splash, spill, aerosol and hand hygiene',
 summary: 'Each hazard has a first action (stop, protect, wash or flush), a report and a follow-up. The correct first minute matters more than the paperwork.',
 tests: [
  { id: 'lab-safety', focus: 'Biosafety levels, SDS, spills, hand hygiene, eye wash' },
  { id: 'venipuncture', focus: 'Needle handling, sharps, needle-stick exposure' },
  { id: 'pro-quality-safety', focus: 'Incident response and equipment failure' },
  { id: 'pro-errors', focus: 'Reporting honestly; near misses' }
 ],
 why: [
  { t: 'Stop and protect', s: 'move away, remove PPE', c: 'w' },
  { t: 'First aid', s: 'wash, flush, cover', c: 'h' },
  { t: 'Report at once', s: 'supervisor, occupational health', c: 'b' },
  { t: 'Risk assessment', s: 'source, immunity, PEP', c: 'b' },
  { t: 'Document and prevent', s: 'incident form', c: 'h' }
 ],
 whyText: '<p>Routine clinical laboratories work at biosafety level 2; TB culture and other airborne agents need BSL-3, and aerosol-generating work is done in a class II biological safety cabinet. After a needle-stick, wash with soap and water, let it bleed, do not scrub or squeeze hard, report immediately and assess the source and your own hepatitis B immunity; post-exposure prophylaxis for HIV works best when started within hours. After a chemical splash, remove contaminated clothing and flush with running water for at least 15 minutes. Alcohol hand rub does not kill spores (<i>Clostridioides difficile</i>), so wash with soap and water.</p>',
 compare: [
  ['Needle-stick injury', 'Wash with soap and water, encourage bleeding, report at once; assess source and vaccination status', 'Never recap; use the sharps container; dispose at the point of use', 'Occupational health: baseline tests, post-exposure prophylaxis, hepatitis B immunoglobulin if needed', 'Record the incident; look for the cause and a safer device'],
  ['Chemical splash to skin or eye', 'Remove clothing, flush with running water for at least 15 minutes; use shower or eyewash; read the SDS', 'Not applicable', 'Medical review; report to the supervisor', 'Record; check storage and PPE'],
  ['Blood or culture spill', 'PPE, cover with absorbent, apply a suitable disinfectant (for example 1:10 bleach) with contact time, then clean up as biohazard', 'Not applicable', 'Tell the supervisor; restrict the area', 'Document; review the cause'],
  ['Centrifuge breakage or aerosol', 'Keep the lid closed for about 30 minutes to let aerosols settle; open in a safety cabinet if possible', 'Not applicable', 'Evacuate the area if needed; tell the supervisor', 'Record; check balancing and tube quality'],
  ['Hand hygiene after caring for a patient with C. difficile', 'Wash with soap and water; alcohol does not kill spores', 'Wash before and after patient contact; gloves do not replace it', 'Infection control if cluster', 'Audit compliance'],
  ['Wrong result already released', 'Not a physical hazard but a safety event', 'Not applicable', 'Notify the clinician, issue a corrected report, assess other patients in the run', 'Near-miss or incident record and root-cause review']
 ],
 patterns: [
  ['Needle-stick from a patient of unknown status', 'Wash, report, occupational health: risk assessment and, if indicated, post-exposure prophylaxis as soon as possible'],
  ['Acid on the forearm and lab coat', 'Remove clothing and flush for at least 15 minutes, then report'],
  ['Spill of culture medium in the hood', 'Disinfect with contact time, treat the cloth as infectious waste, tell the supervisor'],
  ['Diarrhea patient with C. difficile', 'Soap and water for hand hygiene, contact precautions'],
  ['Analyzer alarm with QC in range', 'Do not ignore: follow the SOP and document']
 ],
 traps: [
  'Never recap a needle, and never carry used sharps to the container: dispose at the point of use.',
  'Do not squeeze or scrub a needle-stick wound; wash gently with soap and water and report at once.',
  'Alcohol hand rub is not enough for spores or when hands are visibly soiled.',
  'Reading the safety data sheet comes before using a new reagent, not after an accident.'
 ],
 questions: [
  { level: 'scenario', q: 'A bottle of concentrated acid breaks and splashes your forearm and lab coat. What do you do?', a: 'Move away from the spill, remove the contaminated coat and clothing, and flush the skin with running water for at least 15 minutes (the safety shower for a large area). Call for help, read the SDS, report to the supervisor and occupational health, and clean the spill with the correct neutralizer after the area is safe.' },
  { level: 'scenario', q: 'You prick your finger with a needle used on a patient. What are the first steps?', a: 'Wash with soap and running water, let the wound bleed gently (do not scrub or squeeze), cover it, report immediately to the supervisor and occupational health. The source patient and your hepatitis B immunity are assessed; HIV post-exposure prophylaxis, if indicated, should start as soon as possible. Document the incident.' },
  { level: 'tricky', q: 'Why is alcohol hand rub not enough after caring for a patient with C. difficile diarrhea?', a: 'Alcohol does not kill bacterial spores, so the hands must be washed with soap and water, which removes spores mechanically. Alcohol also fails when the hands are visibly soiled.' }
 ],
 related: ['qc-error-detection', 'professional-answer-framework', 'preanalytical-error-chain']
},
{
 id: 'professional-answer-framework', kind: 'pattern', title: 'Interview scenarios: Stop, Secure, Tell, Document, Prevent across the five professional topics',
 summary: 'One five-step structure answers sample problems, errors, equipment failures, difficult callers and workload questions. What changes is the content of each step.',
 tests: [
  { id: 'pro-samples', focus: 'Mislabeled, unlabeled and wrong samples' },
  { id: 'pro-errors', focus: 'Errors, incidents and near misses' },
  { id: 'pro-quality-safety', focus: 'Equipment, temperature, reagent and safety incidents' },
  { id: 'pro-communication', focus: 'Confidentiality, angry callers and difficult conversations' },
  { id: 'pro-workload-motivation', focus: 'Why the laboratory, your first week and workload' }
 ],
 why: [
  { t: 'Stop', s: 'halt the process', c: 'w' },
  { t: 'Secure', s: 'protect patient and sample', c: 'h' },
  { t: 'Tell', s: 'right person, right time', c: 'b' },
  { t: 'Document', s: 'honest and complete', c: 'b' },
  { t: 'Prevent', s: 'learn, fix the cause', c: 'h' }
 ],
 whyText: '<p>Interviewers listen for patient safety, honesty, calm and judgment. Use Stop, Secure, Tell, Document, Prevent for any "what would you do" question: never guess an identity, never hide an error, never run an instrument or release results without sign-off, and always say who you would tell and what you would write down. Close each answer by saying how you would prevent a repeat.</p>',
 compare: [
  ['Stop', 'Do not run or release the questionable sample', 'Stop and cancel the wrong result before it is released', 'Stop using the affected reagent or equipment', 'Stay calm and listen; do not promise a result you cannot give', 'Stop and prioritize; do not skip identification or QC when busy'],
  ['Secure', 'Keep the sample; quarantine the tube', 'Protect the patient; run the correct test or ask for a new sample', 'Quarantine reagents; move to a working unit', 'Protect confidentiality; do not give sensitive results by phone', 'Protect patient safety first; ask for help'],
  ['Tell', 'Ward and supervisor', 'Supervisor, and the clinician if a result was released', 'Supervisor and engineering', 'Supervisor or pathologist if a demand cannot be met; refer the patient to the clinician', 'Supervisor about workload or training needs'],
  ['Document', 'Reason for rejection, time, who was told', 'Near miss or incident record with facts, no blame', 'Temperature log, QC, repairs', 'Call note if the policy requires it', 'Training and competency records'],
  ['Prevent', 'Better labeling at the bedside; feedback to the ward', 'Look for the cause (similar forms, misread order)', 'Maintenance schedule and alarms', 'Clear policy on release of results', 'Competency sign-off before unsupervised work; feedback after the first week']
 ],
 patterns: [
  ['Unlabeled sample on the bench', 'Stop, secure, tell the ward, recollect, document'],
  ['Wrong test run, not yet released', 'Cancel, run the correct test, record a near miss, find the cause'],
  ['Refrigerator out of range', 'Stop using, quarantine, assess affected results, report'],
  ['Patient asks for an HIV result by phone', 'Do not give it; refer to the clinician'],
  ['"Why the laboratory?"', 'Patient care through accuracy, curiosity, teamwork, and one real example']
 ],
 traps: [
  'Do not say that you prefer the laboratory because you cannot deal with people: communication is part of the job.',
  'Never offer to "fix" or "fill in" a label, a result or a record to save time.',
  'Do not blame: describe the event factually and what was done.',
  'Do not promise to run an instrument or release results alone before the training and competency sign-off.'
 ],
 questions: [
  { level: 'scenario', q: 'You notice that you ran the wrong test on a sample, and the result has not been released. What do you do?', a: 'Stop, cancel the wrong result, and run the correct test if there is enough sample, or request a new one. Tell the supervisor as the policy says, record a near miss, and think about the cause (for example similar-looking request forms or a misread order) so it can be prevented.' },
  { level: 'scenario', q: 'A patient phones the lab and asks for their HIV result. What do you say?', a: 'I do not give it. Results go to the requesting clinician, or to the patient only through a process the lab allows with identity checks, and sensitive results are best given face to face with counselling. I explain politely, direct the patient to their doctor or clinic, and note the call if the policy requires it.' },
  { level: 'scenario', q: 'How will you handle your first week in the lab?', a: 'Learn the safety rules, the sample workflow and the SOPs first, shadow experienced colleagues and ask questions early. I will not run an instrument or release results alone before the training and competency sign-off, I will follow identification and QC rules strictly, and I will ask for feedback at the end of the week.' }
 ],
 related: ['reject-recollect-or-comment', 'qc-error-detection', 'safety-and-incidents']
}
]);
