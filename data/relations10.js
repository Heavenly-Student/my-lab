/* Relationships, batch 12b: joints, kidney function, acid-base, pancreas, throat and urine microbiology, additive carry-over, QC failure, needle-stick, workload and lymphocytosis (format: see relations.js).
   Facts are standard teaching consistent with the linked tests. Compare cells are HTML: write "below"/"above", not raw angle brackets.
   Column order of every compare row follows the order of the tests list. */
Lab.addRelations([
{
 id: 'joint-pain-workup', kind: 'differentiator', title: 'Painful joints: RF, anti-CCP, uric acid, ANA and ESR',
 summary: 'Rheumatoid arthritis, gout, lupus and infection can all cause a hot joint. Anti-CCP is more specific than RF, uric acid can be normal during a gout flare, and crystals or culture of the joint fluid settle it.',
 tests: [
  { id: 'rf-ccp', focus: 'RF is sensitive but not specific; anti-CCP is more specific and appears early' },
  { id: 'ana', focus: 'ANA positive in lupus and other connective tissue disease' },
  { id: 'uric-acid', focus: 'Raised in gout but may be normal during a flare' },
  { id: 'esr-retic', focus: 'ESR as a non-specific marker of inflammation' }
 ],
 why: [
  { t: 'Hot, swollen joint', s: 'inflammatory or septic?', c: 'w' },
  { t: 'Joint fluid first', s: 'crystals, Gram stain, culture', c: 'b' },
  { t: 'Blood tests', s: 'RF, anti-CCP, ANA, urate, ESR', c: 'h' },
  { t: 'Pattern and time', s: 'symmetric small joints, great toe', c: 'b' }
 ],
 whyText: '<p>If one joint is hot and swollen, <b>infection must be excluded first</b> by aspirating the fluid for Gram stain, culture and crystals. For a long-standing, symmetric, small-joint arthritis, RF and anti-CCP are sent: RF is raised in many conditions (hepatitis C, infections, older age), while anti-CCP is more specific for rheumatoid arthritis and may appear years before the symptoms. Gout is diagnosed by needle-shaped crystals with negative birefringence in the joint fluid; the serum urate may be normal during a flare, because urate is deposited in tissue. ANA is the screening test for lupus and related diseases.</p>',
 compare: [
  ['Rheumatoid arthritis', 'RF positive in most; anti-CCP positive and more specific; anti-CCP may precede disease', 'ANA may be weakly positive', 'Not diagnostic', 'ESR and CRP raised'],
  ['Gout', 'RF and anti-CCP negative', 'Negative', 'Raised in most, but often normal during an acute flare', 'Raised during a flare'],
  ['Lupus', 'RF may be weakly positive; anti-CCP usually negative', 'ANA positive in nearly all (a negative ANA makes lupus unlikely)', 'Normal', 'ESR raised; CRP often normal unless infection'],
  ['Septic arthritis', 'Negative', 'Negative', 'Normal', 'Raised; confirm by joint fluid culture'],
  ['Osteoarthritis', 'Negative', 'Negative', 'Normal', 'Normal or mildly raised']
 ],
 patterns: [
  ['Symmetric swelling of hands in a woman, anti-CCP strongly positive', 'Rheumatoid arthritis: start disease-modifying therapy early'],
  ['Red, painful great toe, normal serum urate', 'Do not exclude gout: examine the joint fluid for crystals'],
  ['Joint pain, rash, positive ANA', 'Test for anti-dsDNA and extractable antigens; check complement and urine'],
  ['Single hot joint with fever', 'Aspirate before antibiotics: Gram stain and culture']
 ],
 traps: [
  'RF is positive in many healthy older people and in chronic infection: a positive RF alone does not mean rheumatoid arthritis.',
  'A normal serum urate during a flare does not exclude gout.',
  'ANA is a screening test: a positive result needs the clinical picture and specific antibody tests.'
 ],
 questions: [
  { level: 'tricky', q: 'A patient with an acute red great toe has a serum urate of 0.28 mmol/L. Does this exclude gout?', a: 'No. Serum urate often falls during an acute attack, so a normal value is common. The definitive test is crystals in the joint fluid (needle-shaped, strongly negatively birefringent under polarized light); repeat the urate when the flare has settled.' },
  { level: 'recall', q: 'Which is more specific for rheumatoid arthritis, RF or anti-CCP?', a: 'Anti-CCP (about 95% specific). RF is also raised in hepatitis C, chronic infections, other autoimmune diseases and in some healthy older people.' }
 ],
 related: ['autoimmune-panel', 'kidney-stones', 'post-strep-sequelae', 'lymphocyte-subsets-and-immunity']
},
{
 id: 'kidney-function-choice', kind: 'differentiator', title: 'Estimating kidney function: creatinine, cystatin C, urea and timed urine',
 summary: 'Each marker is affected by different non-kidney factors. Creatinine depends on muscle mass, cystatin C on inflammation and thyroid, and urea on diet and gut bleeding. Choosing the right one, or combining two, gives a better eGFR.',
 tests: [
  { id: 'cystatin-egfr', focus: 'CKD-EPI 2021; combined creatinine and cystatin C is more accurate' },
  { id: 'creatinine', focus: 'Muscle mass, cooked meat and tubular-secretion drugs affect it' },
  { id: 'urea', focus: 'Raised by dehydration, high protein and gut bleeding' },
  { id: 'urine-collection', focus: 'Timed collections: complete and correctly stored' }
 ],
 why: [
  { t: 'Need GFR', s: 'creatinine eGFR first', c: 'w' },
  { t: 'Creatinine unreliable?', s: 'low or high muscle mass', c: 'b' },
  { t: 'Add cystatin C', s: 'combined equation', c: 'h' },
  { t: 'Rarely measure', s: 'timed urine clearance', c: 'b' }
 ],
 whyText: '<p>Creatinine comes from muscle, so a frail, wasted patient has a low creatinine even with poor kidneys, and a bodybuilder has a high one with healthy kidneys. Trimethoprim and cimetidine block tubular secretion and raise creatinine without lowering the true GFR. <b>Cystatin C</b> is made by all nucleated cells and is less affected by muscle mass, but thyroid disease, steroids, inflammation, obesity and smoking shift it. The CKD-EPI 2021 equations contain no race term, and the combined creatinine and cystatin C equation is more accurate than either alone. A 24-hour urine creatinine clearance is rarely needed and depends on a complete collection.</p>',
 compare: [
  ['Frail, low muscle mass', 'Cystatin C eGFR is more reliable', 'Falsely low creatinine, overestimates GFR', 'Often low (poor diet)', 'Not needed'],
  ['Very muscular patient or creatine supplements', 'Cystatin C or combined equation preferred', 'Raised without reduced GFR', 'Normal', 'Not needed'],
  ['Trimethoprim or cimetidine treatment', 'Unchanged; creatinine rise is artifactual', 'Raised by blocked secretion', 'Normal', 'Not needed'],
  ['Inflammation, steroids or thyroid disease', 'Cystatin C may be falsely raised', 'Creatinine more reliable', 'May be raised with steroids', 'Not needed'],
  ['Dehydration or gut bleeding', 'Little effect', 'Slightly raised', 'Raised more than creatinine', 'Not needed']
 ],
 patterns: [
  ['Elderly woman, creatinine normal, eGFR from cystatin C 38', 'Hidden kidney disease: creatinine overestimates GFR in low muscle mass'],
  ['Creatinine up 20% on trimethoprim, cystatin C unchanged', 'Secretion block, not true loss of function'],
  ['Urea high, creatinine normal, black stool', 'Upper gut bleed: urea rises from digested blood protein'],
  ['24-hour urine volume 600 mL in a patient who says they missed a void', 'Incomplete collection: results are unreliable']
 ],
 traps: [
  'A "normal" creatinine does not mean normal kidneys in a patient with little muscle.',
  'A timed urine collection is only as good as the patient\'s compliance; compare the creatinine excretion per kilogram with the expected value to check completeness.',
  'Do not interpret an eGFR in acute kidney injury: creatinine lags behind the GFR and the equations assume a steady state.'
 ],
 questions: [
  { level: 'scenario', q: 'A frail 82-year-old has creatinine 70 µmol/L but is being considered for a renally cleared drug. Which test improves the estimate?', a: 'Cystatin C (or the combined creatinine and cystatin C eGFR). Her low muscle mass makes creatinine falsely reassuring and the creatinine-based eGFR overestimates her true filtration.' },
  { level: 'recall', q: 'Name two factors that raise cystatin C independent of GFR.', a: 'Hyperthyroidism, corticosteroid treatment, inflammation, obesity and smoking all raise it; hypothyroidism lowers it.' }
 ],
 related: ['glomerular-disease', 'prerenal-renal-postrenal', 'drug-interference', 'kidney-stones']
},
{
 id: 'anion-gap-acidosis', kind: 'differentiator', title: 'Metabolic acidosis: chloride, bicarbonate, sodium and the anion gap',
 summary: 'Calculating the anion gap sorts acidosis into two families: high-gap (acid added) and normal-gap with high chloride (bicarbonate lost). The blood gas confirms the pH and compensation.',
 tests: [
  { id: 'chloride-bicarb', focus: 'Low bicarbonate; chloride rises when bicarbonate is lost' },
  { id: 'sodium', focus: 'Sodium minus chloride and bicarbonate gives the gap' },
  { id: 'blood-gas', focus: 'pH, pCO2 and bicarbonate; expected respiratory compensation' },
  { id: 'creatinine', focus: 'Kidney failure as a cause of high-gap acidosis' }
 ],
 why: [
  { t: 'Low bicarbonate', s: 'metabolic acidosis', c: 'w' },
  { t: 'Calculate the gap', s: 'Na minus (Cl + HCO3)', c: 'b' },
  { t: 'High gap', s: 'ketones, lactate, toxins, uremia', c: 'h' },
  { t: 'Normal gap', s: 'diarrhea, tubular acidosis', c: 'b' }
 ],
 whyText: '<p>The anion gap is <b>sodium − (chloride + bicarbonate)</b>, with a typical range of about 7 to 13 mmol/L in this app. When an acid such as ketoacid or lactic acid is added, bicarbonate is used up and replaced by an unmeasured anion, so the gap rises. When bicarbonate is lost directly (diarrhea, renal tubular acidosis) chloride rises to keep the charge balanced, and the gap stays normal (hyperchloremic acidosis). The blood gas shows the pH and whether the lungs are compensating (low pCO2).</p>',
 compare: [
  ['Diabetic ketoacidosis', 'Bicarbonate low; chloride normal', 'Often low (dilution by the high glucose)', 'pH low, pCO2 low (compensation)', 'Creatinine may be raised from dehydration'],
  ['Lactic acidosis (shock, sepsis)', 'Bicarbonate low; chloride normal', 'Normal', 'pH low; lactate high', 'May be raised'],
  ['Kidney failure', 'Bicarbonate low', 'Normal', 'Mild acidosis', 'Creatinine high'],
  ['Diarrhea or renal tubular acidosis', 'Bicarbonate low; chloride high (hyperchloremic)', 'Normal or low', 'pH low; gap normal', 'Normal or raised'],
  ['Saline infusion', 'Bicarbonate low; chloride high', 'Normal', 'Mild acidosis; gap normal', 'Normal']
 ],
 patterns: [
  ['Na 138, Cl 98, HCO3 8 (gap 32)', 'High-gap acidosis: ketones, lactate, toxins, uremia'],
  ['Na 138, Cl 114, HCO3 14 (gap 10)', 'Normal-gap (hyperchloremic): diarrhea, RTA, saline'],
  ['pH 7.2, pCO2 low, bicarbonate low', 'Metabolic acidosis with respiratory compensation'],
  ['High gap, ketones negative in a patient who drank antifreeze', 'Consider toxic alcohols: osmolar gap and urgent poison advice']
 ],
 traps: [
  'The anion gap depends on albumin: a low albumin lowers the normal gap, so correct it before calling the gap normal.',
  'Hemolyzed or delayed samples change potassium and bicarbonate; the gap must be calculated from a good sample.',
  'A normal gap does not exclude a toxic alcohol early on, before the acid has accumulated.'
 ],
 questions: [
  { level: 'scenario', q: 'Na 140, Cl 100, HCO3 10 mmol/L. Calculate the gap and say which family of causes applies.', a: 'The gap is 140 − (100 + 10) = 30 mmol/L, well above the typical 7 to 13. This is a high-gap acidosis: ketoacidosis, lactic acidosis, uremia or toxins. Check ketones, lactate, creatinine and consider toxic alcohols.' },
  { level: 'tricky', q: 'Why is chloride high in diarrhea-related acidosis but normal in ketoacidosis?', a: 'In diarrhea bicarbonate is lost and chloride is retained to keep the charge balanced (hyperchloremic, normal gap). In ketoacidosis the lost bicarbonate is replaced by the unmeasured ketoacid anions, so chloride stays normal and the gap widens.' }
 ],
 related: ['potassium-acid-base', 'glucose-ketones', 'adrenal-axis-electrolytes', 'prerenal-renal-postrenal']
},
{
 id: 'acute-abdominal-pain-pancreas-biliary', kind: 'differentiator', title: 'Acute upper abdominal pain: lipase, ALT, ALP, bilirubin and calcium',
 summary: 'Lipase confirms pancreatitis; an ALT above 3 times normal suggests a gallstone cause; a raised bilirubin and ALP suggest a stone in the bile duct; low calcium marks severity.',
 tests: [
  { id: 'amylase-lipase', focus: 'Lipase more specific; above 3 times the upper limit supports pancreatitis' },
  { id: 'ast-alt', focus: 'ALT above 150 U/L (about 3 times normal) suggests a gallstone cause' },
  { id: 'alp', focus: 'Raised with obstruction of the bile duct' },
  { id: 'bilirubin', focus: 'Conjugated bilirubin rises with a stone in the duct' },
  { id: 'calcium', focus: 'Low calcium in severe pancreatitis' }
 ],
 why: [
  { t: 'Severe epigastric pain', s: 'pancreas or bile duct?', c: 'w' },
  { t: 'Lipase', s: 'above 3 times normal', c: 'b' },
  { t: 'ALT, ALP, bilirubin', s: 'stone in the duct?', c: 'h' },
  { t: 'Calcium, triglycerides', s: 'severity and cause', c: 'b' }
 ],
 whyText: '<p>Lipase is the preferred test for acute pancreatitis: it stays raised for longer than amylase and is more specific. The diagnosis needs two of three features: typical pain, lipase or amylase above 3 times normal, and typical imaging. The <b>cause</b> matters. A stone in the common bile duct raises ALT (above about 150 U/L), ALP and bilirubin; alcohol raises GGT and AST:ALT; triglycerides above about 1,000 mg/dL (about 11 mmol/L) cause pancreatitis; high calcium can be a cause and low calcium marks severity. Both enzymes are also raised in kidney failure and in a few non-pancreatic abdominal conditions.</p>',
 compare: [
  ['Gallstone pancreatitis', 'Lipase above 3 times normal', 'ALT raised (above about 150 U/L)', 'ALP raised', 'Raised', 'May be low in severe disease'],
  ['Alcoholic pancreatitis', 'Lipase raised', 'AST above ALT; GGT raised', 'Normal or mildly raised', 'Normal', 'May be low'],
  ['Hypertriglyceridemia pancreatitis', 'Lipase raised (the sample may be lipemic)', 'Normal', 'Normal', 'Normal', 'May be low'],
  ['Stone in the bile duct without pancreatitis', 'Lipase normal or mildly raised', 'Raised', 'Markedly raised', 'Raised', 'Normal'],
  ['Kidney failure (look-alike)', 'Both enzymes mildly raised from reduced clearance', 'Normal', 'Normal', 'Normal', 'Often low']
 ],
 patterns: [
  ['Lipase 1,200 U/L (above 3 times normal), ALT 240 U/L', 'Gallstone pancreatitis: imaging of the bile duct'],
  ['Pain, lipase raised, triglycerides 15 mmol/L', 'Hypertriglyceridemic cause: treat the lipids'],
  ['Pain, normal lipase, ALP and bilirubin raised', 'Biliary obstruction without pancreatitis'],
  ['Low calcium on day 2 of pancreatitis', 'A marker of severity: monitor closely']
 ],
 traps: [
  'A normal amylase does not exclude pancreatitis in hypertriglyceridemia (it can be falsely low) or late in the illness; lipase is more reliable.',
  'The size of the enzyme rise does not predict severity.',
  'A mildly raised lipase in a patient with kidney failure is not necessarily pancreatitis.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with severe epigastric pain has lipase 900 U/L (normal below 60) and ALT 310 U/L. What is the likely cause and the next step?', a: 'Gallstone pancreatitis: lipase more than 3 times normal confirms the pancreatitis and an ALT above about 150 U/L points to a stone. The next steps are ultrasound of the gallbladder and bile duct and, if the duct is blocked, urgent relief of the obstruction.' },
  { level: 'recall', q: 'Why is lipase preferred to amylase?', a: 'It is more specific for the pancreas and stays raised longer (amylase falls back within a few days), and it is less affected by salivary and other sources.' }
 ],
 related: ['lipemia-pancreatitis', 'chest-pain-markers', 'r-factor-lft-patterns', 'calcium-axis']
},
{
 id: 'sore-throat-test-choice', kind: 'differentiator', title: 'Sore throat: swab, antigen test, culture and ASO',
 summary: 'A throat swab (rapid antigen or culture) diagnoses group A streptococcal pharyngitis. ASO is a late marker for complications, not for the acute infection, and susceptibility is rarely needed.',
 tests: [
  { id: 'aso', focus: 'Shows past infection; not for acute pharyngitis' },
  { id: 'ent-specimens', focus: 'Swab both tonsils and the posterior pharynx; avoid the tongue' },
  { id: 'gram-stain', focus: 'Little value for ordinary pharyngitis' },
  { id: 'susceptibility', focus: 'Group A streptococcus remains penicillin-susceptible; test only for allergy alternatives' }
 ],
 why: [
  { t: 'Sore throat, fever, no cough', s: 'streptococcus?', c: 'w' },
  { t: 'Throat swab', s: 'rapid antigen then culture', c: 'b' },
  { t: 'Positive', s: 'penicillin', c: 'h' },
  { t: 'Weeks later', s: 'ASO if complication', c: 'b' }
 ],
 whyText: '<p>Most sore throats are viral. The specimen for group A streptococcus is a <b>throat swab from both tonsils and the posterior pharynx</b>, avoiding the tongue and cheeks. A rapid antigen test gives a result in minutes; a negative result in a child is usually confirmed by culture. Group A streptococcus has stayed susceptible to penicillin, so routine susceptibility testing is not needed; macrolide or clindamycin testing is done for patients allergic to penicillin. <b>ASO</b> and anti-DNase B show a past infection and are used when rheumatic fever or post-streptococcal nephritis is suspected, not for the acute illness.</p>',
 compare: [
  ['Acute streptococcal pharyngitis', 'Not useful (rises after a week)', 'Rapid antigen or culture positive', 'Gram stain not recommended', 'Penicillin susceptible; test only for allergy alternatives'],
  ['Viral pharyngitis', 'Not useful', 'Negative', 'Not useful', 'Not needed'],
  ['Suspected rheumatic fever (weeks later)', 'Raised or rising; anti-DNase B as well', 'Swab is often negative by then', 'Not useful', 'Not needed'],
  ['Diphtheria (rare)', 'Not useful', 'Needs special medium and early notification to the lab', 'Gram stain is not diagnostic', 'Toxin test; specialist'],
  ['Peritonsillar abscess', 'Not useful', 'Pus culture helps (several organisms)', 'Mixed flora', 'Guided by the culture']
 ],
 patterns: [
  ['Child with fever, tonsillar exudate and no cough, rapid test positive', 'Group A streptococcus: treat with penicillin'],
  ['Adult with viral symptoms, rapid test negative', 'Usually no culture is needed in adults'],
  ['Joint pain and carditis 3 weeks after sore throat', 'Check ASO and anti-DNase B; swab may be negative'],
  ['Penicillin-allergic patient with positive culture', 'Test macrolide and clindamycin susceptibility']
 ],
 traps: [
  'ASO does not diagnose acute pharyngitis: it rises one to three weeks after the infection.',
  'A swab that touches the tongue or cheek gives a false-negative result; collect from both tonsils and the posterior pharynx.',
  'Do not request a Gram stain for routine pharyngitis: the mouth has mixed normal flora.'
 ],
 questions: [
  { level: 'recall', q: 'Where is a throat swab taken for suspected streptococcal pharyngitis?', a: 'From both tonsils (or tonsillar fossae) and the posterior pharynx, avoiding the tongue, cheeks and teeth; if possible with a tongue depressor and good lighting.' },
  { level: 'tricky', q: 'Why is routine susceptibility testing not needed for group A streptococcus?', a: 'It has remained uniformly susceptible to penicillin, so penicillin or amoxicillin is the drug of choice; susceptibility to macrolides and clindamycin is tested only when the patient cannot take a penicillin.' }
 ],
 related: ['post-strep-sequelae', 'organism-to-susceptibility', 'sepsis-cultures-and-markers', 'preanalytical-error-chain']
},
{
 id: 'urine-sediment-ph-freshness', kind: 'cause-effect', title: 'The urine sediment depends on pH and freshness: crystals, yeast and contamination',
 summary: 'Crystals form according to the urine pH and the temperature of the sample; yeast, bacteria and squamous cells may be organisms or contamination. A fresh, correctly collected specimen decides which is real.',
 tests: [
  { id: 'urine-crystals', focus: 'Acid versus alkaline crystals; cold storage makes artifacts' },
  { id: 'urine-organisms', focus: 'Bacteria, yeast and Trichomonas; contamination' },
  { id: 'urine-physical', focus: 'pH and appearance: turbid white urine from phosphates or pus' },
  { id: 'urine-collection', focus: 'Midstream clean catch; examine within 2 hours' },
  { id: 'urine-cells', focus: 'White cells with bacteria means infection; squamous cells mean contamination' }
 ],
 why: [
  { t: 'Fresh midstream sample', s: 'tested within 2 hours', c: 'w' },
  { t: 'pH and dipstick', s: 'acid or alkaline', c: 'b' },
  { t: 'Sediment', s: 'crystals, cells, organisms', c: 'h' },
  { t: 'Interpret together', s: 'real or artifact?', c: 'b' }
 ],
 whyText: '<p>Crystals are chemicals that come out of solution depending on pH, concentration and temperature. In <b>acid urine</b>: uric acid, calcium oxalate and cystine. In <b>alkaline urine</b>: triple phosphate (struvite, linked to urea-splitting bacteria such as Proteus), amorphous phosphate and calcium carbonate. A sample left standing or refrigerated forms crystals and the bacteria multiply, so a delayed sample gives false results. Many squamous cells and mixed bacteria with few white cells indicate contamination; white cells with bacteria support a true infection; yeast and Trichomonas are identified by shape and motion on a fresh sample.</p>',
 compare: [
  ['Uric acid stones (acid urine)', 'Pleomorphic or rhomboid uric acid crystals', 'Not infection', 'pH below 5.5, concentrated', 'Clean catch is not essential', 'Normal'],
  ['Struvite stone with Proteus infection', 'Coffin-lid triple phosphate', 'Bacteria on Gram stain, nitrite positive', 'pH above 7.5', 'Clean catch', 'White cells raised'],
  ['Contaminated sample', 'Phosphates from standing', 'Mixed bacteria and many squamous cells', 'pH rises with time', 'Recollect midstream', 'Few white cells; many squamous cells'],
  ['Vaginal yeast contaminating a sample', 'Normal', 'Budding yeast; does not lyse with acetic acid', 'Normal', 'Recollect with perineal cleaning', 'Squamous cells'],
  ['Refrigerated sample', 'Amorphous urates and phosphates form in the cold', 'Bacteria multiply', 'pH rises', 'Examine fresh or use a preservative', 'Cells deteriorate']
 ],
 patterns: [
  ['Coffin-lid crystals, urine pH 8, nitrite positive', 'Struvite with urease-producing infection (Proteus)'],
  ['Many squamous cells, mixed bacteria, few white cells', 'Contamination: recollect midstream'],
  ['Budding forms that do not dissolve in acetic acid', 'Yeast (red cells lyse in acetic acid)'],
  ['Pink sediment on a refrigerated sample that clears when warmed', 'Amorphous urates: an artifact of cold storage']
 ],
 traps: [
  'Do not report crystals from a refrigerated or delayed sample as clinically significant.',
  'Bacteria without white cells are usually contamination or colonization; treating asymptomatic bacteriuria is only recommended in pregnancy and before certain urological procedures.',
  'Yeast and red cells can look alike; acetic acid dissolves red cells but not yeast.'
 ],
 questions: [
  { level: 'scenario', q: 'A sample shows many squamous cells, mixed bacteria and a few white cells. How is it reported, and what is done?', a: 'As a probable contaminated specimen. Recommend recollection with a proper midstream clean catch (or a catheter specimen) before interpreting the culture or treating.' },
  { level: 'recall', q: 'Which crystals form in alkaline urine, and which infection is linked to them?', a: 'Triple phosphate (struvite), amorphous phosphates and calcium carbonate; struvite stones are associated with urea-splitting bacteria such as Proteus, which raise the urine pH.' }
 ],
 related: ['uti-workup', 'kidney-stones', 'organism-to-susceptibility', 'inborn-errors-ammonia-amino-acids']
},
{
 id: 'additive-carryover-order-of-draw', kind: 'interference', title: 'Wrong order of draw: EDTA, citrate and heparin carry-over',
 summary: 'A few drops of EDTA carried into a serum tube raise potassium and lower calcium, magnesium and ALP. Heparin or underfilled citrate tubes distort clotting tests.',
 tests: [
  { id: 'order-of-draw', focus: 'Cultures, citrate, serum, heparin, EDTA, fluoride in a set order' },
  { id: 'potassium', focus: 'Falsely high with K2EDTA carry-over' },
  { id: 'calcium', focus: 'Falsely low with EDTA (chelation)' },
  { id: 'aptt-pt', focus: 'Citrate underfill or heparin contamination prolongs the times' },
  { id: 'alp', focus: 'Low with EDTA (zinc and magnesium chelated)' }
 ],
 why: [
  { t: 'Tube order wrong', s: 'EDTA before serum or heparin', c: 'w' },
  { t: 'Additive carries over', s: 'needle or transfer', c: 'b' },
  { t: 'Pattern in the results', s: 'K high, Ca and ALP low', c: 'h' },
  { t: 'Recollect', s: 'do not report', c: 'b' }
 ],
 whyText: '<p>The order of draw is designed so that an additive from one tube cannot spoil the next: <b>blood cultures, light blue (citrate), serum or gel, green (heparin), lavender (EDTA), gray (fluoride)</b>. EDTA (potassium salt) adds potassium and chelates calcium, magnesium and the metal cofactors of ALP, so potassium is high and calcium, magnesium and ALP are low. Citrate tubes must be filled to the line, because under-filling changes the blood-to-citrate ratio and prolongs PT and aPTT. Heparin contamination prolongs aPTT and thrombin time.</p>',
 compare: [
  ['EDTA carry-over into a serum or heparin tube', 'EDTA after the serum tube is a wrong-order error', 'Potassium markedly raised (often above 7 mmol/L) without ECG changes', 'Low (can be near zero)', 'Not affected', 'Low'],
  ['Citrate tube underfilled', 'Draw to the line', 'Not affected', 'Not affected', 'Prolonged (excess citrate)', 'Not affected'],
  ['Heparin carry-over into a citrate tube', 'Citrate must be drawn before heparin', 'Not affected', 'Not affected', 'aPTT prolonged; PT less affected', 'Not affected'],
  ['Correct order and fill', 'Order followed', 'Reliable', 'Reliable', 'Reliable', 'Reliable'],
  ['Delayed centrifugation of a gel tube', 'Not an order error', 'High (leak from cells)', 'May be low (glycolysis effects on ionized form)', 'Not applicable', 'Normal']
 ],
 patterns: [
  ['Potassium 9.0, calcium 0.9 mmol/L, ALP very low, patient well', 'EDTA contamination: recollect, do not treat'],
  ['aPTT very prolonged, patient not on heparin, tube drawn from a line', 'Heparin contamination: repeat from a clean venipuncture'],
  ['PT and aPTT mildly prolonged in an underfilled blue tube', 'Citrate excess: recollect a full tube'],
  ['Hemolyzed sample with high potassium and normal calcium', 'Hemolysis, not EDTA: both can raise potassium']
 ],
 traps: [
  'Hyperkalemia with low calcium and low ALP in a well patient is EDTA until proven otherwise; call the clinician before the result causes treatment.',
  'Transferring blood between tubes with a syringe can reverse the order of draw: fill in the right order or use a transfer device.',
  'A heparin lock flush in the line contaminates the sample unless it is cleared with a discard volume.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with no symptoms has potassium 8.4 mmol/L, calcium 0.8 mmol/L and ALP 5 U/L. What is the explanation and what do you do?', a: 'EDTA contamination: K2EDTA adds potassium and chelates calcium, magnesium and the ALP cofactors. Do not report the values; inform the clinician and recollect with the correct order of draw (and measure serum EDTA or zinc if requested).' },
  { level: 'recall', q: 'Give the order of draw in the app.', a: 'Blood culture, light blue (citrate), serum or gel, green (heparin), lavender (EDTA), gray (fluoride and oxalate).' }
 ],
 related: ['preanalytical-error-chain', 'reject-recollect-or-comment', 'calcium-axis', 'potassium-acid-base']
},
{
 id: 'qc-failure-response', kind: 'pattern', title: 'A QC failure at the bench: stop, find the cause and re-check patients',
 summary: 'When a control falls outside its limits, patient results since the last good control may be wrong. The right response is to stop reporting, correct the cause, rerun controls and then review the affected patients.',
 tests: [
  { id: 'qc-westgard', focus: '1-3s and 2-2s rules; shift and trend' },
  { id: 'pro-errors', focus: 'Report, hold results, correct and document' },
  { id: 'pro-quality-safety', focus: 'Reagents, calibration, controls and records' },
  { id: 'workflow-sample', focus: 'Where the sample sits in the run when QC fails' }
 ],
 why: [
  { t: 'Control out of limits', s: 'rule violated', c: 'w' },
  { t: 'Stop reporting', s: 'hold patient results', c: 'b' },
  { t: 'Find the cause', s: 'reagent, calibration, probe', c: 'h' },
  { t: 'Rerun and review', s: 'patients since last good QC', c: 'b' }
 ],
 whyText: '<p>QC results tell you whether the method is working at that moment. A <b>1-3s</b> or <b>2-2s</b> violation suggests a method fault (random or systematic error), and a shift or trend suggests drift in calibration, reagent or temperature. The response is never to repeat the control until it passes. Instead: stop patient reporting, check reagent, calibration and maintenance, correct the fault, rerun the controls, and then rerun the patient samples analyzed since the last acceptable control. Document the corrective action and inform the supervisor. If an incorrect result has already been released, the clinician is told and a corrected report is issued.</p>',
 compare: [
  ['One control beyond 3 SD (1-3s)', 'Reject the run; random or systematic error', 'Report nothing until resolved', 'Check reagent, probe, calibration', 'Results are held while the fault is traced'],
  ['Two consecutive controls beyond 2 SD, same side (2-2s)', 'Systematic error: calibration or reagent', 'Hold results', 'Recalibrate or change reagent, rerun controls', 'Patients since the last good control are reviewed'],
  ['Trend of six or more points rising', 'Gradual drift: reagent deterioration, light source', 'May still be acceptable but needs action', 'Plan maintenance, rerun controls', 'Review recent patients for bias'],
  ['New reagent lot', 'Validate with controls and patients before release', 'Do not release until passed', 'Document lot change', 'Compare with the old lot'],
  ['Results already released from a failed run', 'Retrospective review', 'Notify clinician if results changed', 'Issue corrected report', 'Record incident']
 ],
 patterns: [
  ['Level 1 control at +3.4 SD', 'Stop; investigate; do not just rerun until it passes'],
  ['Two controls at +2.2 and +2.4 SD', 'Systematic shift: check calibration and reagent lot'],
  ['QC passes after recalibration', 'Rerun patient samples since the last acceptable QC'],
  ['A released result later found to come from a failed run', 'Call the clinician and issue a corrected report']
 ],
 traps: [
  'Repeating a failed control until it passes is not corrective action; it hides a real problem.',
  'Releasing patient results while the QC is still out is the commonest cause of bench errors.',
  'Passing QC after a fix does not prove earlier patient results were correct: review them.'
 ],
 questions: [
  { level: 'scenario', q: 'The glucose control reads 3.5 SD above the mean mid-morning, and 30 patient results have been reported since the morning controls passed. What do you do?', a: 'Stop reporting, notify the supervisor, find and correct the cause (reagent, calibration, probe), rerun the controls and when they pass, rerun the affected patient samples. If released results were wrong, inform the clinicians, issue corrected reports and record the incident.' },
  { level: 'recall', q: 'What does a 2-2s violation indicate?', a: 'Two consecutive control values beyond 2 SD on the same side of the mean: a systematic error (shift) from calibration, reagent or instrument.' }
 ],
 related: ['qc-error-detection', 'safety-and-incidents', 'professional-answer-framework', 'preanalytical-error-chain']
},
{
 id: 'needle-stick-source-testing', kind: 'pattern', title: 'After a needle-stick: source and exposed-person testing for HIV, HBV and HCV',
 summary: 'The first priority is first aid and prompt reporting; then both the exposed person and, with consent, the source are tested, and prophylaxis is started according to HIV and hepatitis B immune status.',
 tests: [
  { id: 'lab-safety', focus: 'First aid, reporting and the incident record' },
  { id: 'hiv', focus: 'Source fourth-generation test; PEP as soon as possible, no later than 72 hours' },
  { id: 'hepatitis-b', focus: 'Vaccination and anti-HBs of the exposed; HBIG preferably within 24 hours' },
  { id: 'hepatitis-a-c', focus: 'Anti-HCV baseline and follow-up; no vaccine or prophylaxis for HCV' }
 ],
 why: [
  { t: 'Wash, do not squeeze', s: 'first aid, report', c: 'w' },
  { t: 'Source and exposed tested', s: 'with consent', c: 'b' },
  { t: 'Start prophylaxis', s: 'HIV PEP, HBV vaccine or HBIG', c: 'h' },
  { t: 'Follow up', s: 'repeat tests over months', c: 'b' }
 ],
 whyText: '<p>After a sharps injury the wound is washed with soap and water (do not squeeze or scrub), the exposure is reported at once and the source patient is asked for consent to testing. <b>HIV</b> post-exposure prophylaxis works best when started as soon as possible and no later than 72 hours. For <b>hepatitis B</b>, the response depends on the exposed person\'s vaccination and anti-HBs; unvaccinated or non-immune people receive the vaccine and, if the source is HBsAg positive, hepatitis B immune globulin (HBIG), preferably within 24 hours. There is no prophylaxis for <b>hepatitis C</b>: the exposed person is tested and followed, and treated if infection occurs. The follow-up schedule follows the local protocol.</p>',
 compare: [
  ['Source HIV positive or unknown, high-risk', 'Report; first aid', 'Start PEP as soon as possible (within 72 hours); baseline and follow-up tests', 'Check hepatitis B immunity', 'Baseline anti-HCV'],
  ['Source HBsAg positive, exposed not immune', 'Report; first aid', 'Baseline HIV test', 'Vaccine and HBIG (preferably within 24 hours)', 'Baseline anti-HCV'],
  ['Source anti-HCV positive', 'Report; first aid', 'Baseline HIV test', 'Check hepatitis B immunity', 'Follow-up testing for HCV RNA and antibody; early treatment if infected'],
  ['Exposed person already immune to hepatitis B', 'Report; first aid', 'Baseline HIV test', 'No further action needed', 'Baseline anti-HCV'],
  ['Source cannot be tested', 'Report; risk assessment by the lead clinician', 'Decide PEP on the risk', 'Vaccinate if not immune', 'Baseline and follow-up testing']
 ],
 patterns: [
  ['Sharps injury from an HIV-positive patient with detectable viral load', 'Start PEP at once and arrange follow-up testing'],
  ['Unvaccinated worker, source HBsAg positive', 'Hepatitis B vaccine and HBIG, preferably within 24 hours'],
  ['Source anti-HCV positive', 'No PEP exists: baseline and scheduled testing; treat if infection develops'],
  ['Healthcare worker fully vaccinated with anti-HBs above 10 mIU/mL', 'Protected against hepatitis B; no HBIG needed']
 ],
 traps: [
  'Do not wait for the source test result to start HIV PEP if the risk is high; time is critical.',
  'Do not squeeze or scrub the wound and do not use bleach.',
  'The exposed person\'s result is confidential; testing needs consent and counseling.'
 ],
 questions: [
  { level: 'scenario', q: 'A technologist receives a needle-stick from a patient of unknown status. What are the first steps in order?', a: 'Wash the wound with soap and water and let it bleed freely; report at once to the supervisor and occupational health; the source is asked for consent to testing; the technologist has baseline tests, HIV PEP is considered urgently (as soon as possible, within 72 hours) and hepatitis B vaccine or HBIG is given according to immunity; the incident is recorded.' },
  { level: 'recall', q: 'Is there post-exposure prophylaxis for hepatitis C?', a: 'No. There is neither a vaccine nor effective prophylaxis; the exposed person is tested at baseline and followed, and treated early if infection occurs.' }
 ],
 related: ['safety-and-incidents', 'screen-then-confirm', 'hepatitis-markers-together', 'professional-answer-framework']
},
{
 id: 'workload-fatigue-error', kind: 'cause-effect', title: 'Workload, fatigue and errors: why a busy bench makes mistakes',
 summary: 'Long queues, interruptions and night shifts push people to skip checks. Triage, early escalation, read-back and a reporting culture are the professional answers.',
 tests: [
  { id: 'pro-workload-motivation', focus: 'Prioritizing, asking for help early, handing over' },
  { id: 'pro-errors', focus: 'Notice, stop, tell, correct and document' },
  { id: 'pro-quality-safety', focus: 'QC and safety steps that must never be skipped' },
  { id: 'pro-communication', focus: 'Critical value calls with read-back' }
 ],
 why: [
  { t: 'Queue grows, staff short', s: 'pressure to hurry', c: 'w' },
  { t: 'Triage', s: 'urgent first', c: 'b' },
  { t: 'Never skip', s: 'ID, QC, read-back', c: 'h' },
  { t: 'Escalate and record', s: 'supervisor', c: 'b' }
 ],
 whyText: '<p>Under pressure the first things dropped are the checks that seem slow: the receipt check, the control run, the read-back of a critical value. Errors then follow predictably. The professional answer has four parts: <b>triage by urgency</b> (STAT, timed, routine), <b>never skip identification and quality checks</b>, <b>tell the supervisor early</b> when the queue cannot be managed, and <b>report mistakes and near misses</b> so the system can be fixed rather than blaming the person.</p>',
 compare: [
  ['Long queue at night with one technologist', 'Triage; ask the supervisor for help early', 'Mislabelled or wrong tube if the check is skipped', 'Run controls before patients; do not skip', 'Read back every critical value'],
  ['Colleague skipped a control to save time', 'Raise it with the colleague and supervisor', 'Results may be wrong: review since the last good control', 'QC is not optional', 'Inform clinicians if results change'],
  ['Critical potassium while the phone rings', 'Verify, then call the responsible clinician', 'Do not leave the result unreported', 'Check QC passed', 'Two identifiers and read-back; record who and when'],
  ['A mistake discovered after reporting', 'Report at once; do not hide it', 'Correct the result; mark the report', 'Review the same run', 'Call the clinician; file an incident report'],
  ['First week on the bench', 'Ask before you act; follow the SOP', 'Know where the limits of your role are', 'Learn the QC routine', 'Introduce yourself and know whom to call']
 ],
 patterns: [
  ['Backlog of 200 samples and two urgent ones', 'Run the urgent samples first, then in order; tell the supervisor'],
  ['Tired at 4 a.m. and a value looks odd', 'Recheck the identification and the sample; do not release it on a hunch'],
  ['Asked to release results while QC is out', 'Refuse politely and escalate; explain the risk to patients'],
  ['You made an error a colleague did not notice', 'Admit it, correct it, report it']
 ],
 traps: [
  'Hurrying never justifies skipping patient identification or QC.',
  'Hiding a mistake is a worse failure than the mistake itself: it prevents correction of the system.',
  'Blaming individuals stops people from reporting near misses.'
 ],
 questions: [
  { level: 'scenario', q: 'It is the end of a night shift, the queue is long and your supervisor is not on site. A sample has no second identifier. What do you do?', a: 'Do not run it as labelled. Follow the rejection criteria: hold it, contact the ward for a correctly labelled recollection (or follow the irreplaceable-specimen procedure if it cannot be repeated), document the call and tell the on-call supervisor if the queue cannot be handled.' },
  { level: 'recall', q: 'What is a near miss, and why report it?', a: 'An error caught before it reaches the patient. Reporting shows where the system is weak so it can be fixed before harm occurs.' }
 ],
 related: ['professional-answer-framework', 'safety-and-incidents', 'reject-recollect-or-comment', 'qc-failure-response']
},
{
 id: 'high-lymphocytes-reactive-or-clonal', kind: 'differentiator', title: 'A high lymphocyte count: reactive, viral, acute HIV or clonal',
 summary: 'The film decides: reactive (atypical) lymphocytes point to a viral illness, smudge cells and a mature clonal population to CLL, and a normal count with low immunoglobulins to an antibody defect.',
 tests: [
  { id: 'lymphocytes', focus: 'Absolute count, CD markers, flow cytometry' },
  { id: 'wbc-differential', focus: 'Film: atypical lymphocytes, smudge cells' },
  { id: 'immunoglobulins', focus: 'Polyclonal rise in infection; low in CLL and CVID' },
  { id: 'hiv', focus: 'Acute HIV can cause a mononucleosis-like illness' }
 ],
 why: [
  { t: 'Lymphocytosis', s: 'absolute count above range', c: 'w' },
  { t: 'Film', s: 'atypical or small mature cells?', c: 'b' },
  { t: 'Flow cytometry', s: 'clonal?', c: 'h' },
  { t: 'Immunoglobulins, HIV', s: 'cause and consequence', c: 'b' }
 ],
 whyText: '<p>A raised lymphocyte count in a young patient with fever and sore throat is usually <b>reactive</b>: large, atypical T lymphocytes responding to a virus such as EBV or CMV. In an older adult with a persistent count of small mature lymphocytes and smudge cells the concern is <b>chronic lymphocytic leukemia</b> (a clonal B-cell population confirmed by flow cytometry). Pertussis causes lymphocytosis in infants. Acute HIV infection may mimic infectious mononucleosis, so a fourth-generation HIV test is added when the picture fits. Immunoglobulins rise broadly (polyclonal) in infection but are low in CLL and common variable immunodeficiency.</p>',
 compare: [
  ['Infectious mononucleosis (EBV)', 'Raised; many large atypical lymphocytes', 'Atypical lymphocytes on the film', 'Polyclonal rise', 'Negative, unless acute HIV is suspected'],
  ['Chronic lymphocytic leukemia', 'Persistent count above 5 ×10⁹/L, clonal B cells (CD5+, CD19+, CD23+)', 'Small mature cells and smudge cells', 'Often low (hypogammaglobulinemia)', 'Negative'],
  ['Pertussis in an infant', 'Marked lymphocytosis (normal cells)', 'Small mature lymphocytes', 'Normal', 'Not related'],
  ['Acute HIV infection', 'Initially raised or normal; later CD4 falls', 'Atypical lymphocytes', 'Polyclonal rise', 'Antigen/antibody screen positive; RNA positive earlier'],
  ['Stress or smoking (physiological)', 'Mild, transient', 'Normal film', 'Normal', 'Negative']
 ],
 patterns: [
  ['Teenager with sore throat, nodes and atypical lymphocytes', 'Infectious mononucleosis: EBV serology'],
  ['70-year-old with lymphocytes 40 ×10⁹/L and smudge cells', 'CLL: flow cytometry'],
  ['Mono-like illness with negative EBV tests', 'Think of CMV or acute HIV; send HIV antigen/antibody and RNA'],
  ['Infant with severe cough and lymphocyte count 40', 'Pertussis: PCR or culture']
 ],
 traps: [
  'Lymphocytes in children are higher than in adults; use age-specific ranges.',
  'Smudge cells can be an artifact of film making; the diagnosis of CLL needs flow cytometry.',
  'An HIV test in the window period may be negative: repeat or send RNA when acute infection is suspected.'
 ],
 questions: [
  { level: 'scenario', q: 'A 72-year-old has a lymphocyte count of 35 ×10⁹/L, smudge cells on the film and low IgG. What is the likely diagnosis and test?', a: 'Chronic lymphocytic leukemia. Confirm with flow cytometry showing a clonal B-cell population (CD5, CD19, CD23 positive); low immunoglobulins explain the recurrent infections.' },
  { level: 'tricky', q: 'Why are atypical lymphocytes seen in mononucleosis?', a: 'They are activated cytotoxic T cells responding to infected B cells, with large size and abundant, indented cytoplasm. They are reactive, not clonal.' }
 ],
 related: ['lymphocyte-subsets-and-immunity', 'screen-then-confirm', 'igm-igg-timing', 'post-strep-sequelae']
}
]);
