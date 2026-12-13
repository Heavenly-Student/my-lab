/* Quick Guide cards: Serology and Urinalysis. Same format as data/quick-chemistry.js.
   Cut-offs are teaching values; the kit insert and the lab's own range always win. */
(function () {
  var Q = window.QUICK = window.QUICK || {};
  function add(id, o) { Q[id] = o; }

  /* ---------- Serology: infectious disease ---------- */
  add('immunoassay-principles', {
    what: 'Serology principles: how ELISA and rapid tests work, what IgM and IgG mean, and why every test has a window period.',
    where: 'Used on serum or plasma (rapid tests also on finger-prick blood, saliva or urine) for antibodies or antigens.',
    made: 'A fixed partner on a plate or strip catches the analyte, a wash removes the rest, a label gives a signal that is compared with a cut-off.',
    wT: 'Where it is used', mT: 'How the test works',
    rT: 'Test types and timing',
    rt: [['Sandwich ELISA', 'antigens (HBsAg, HIV p24); signal rises with analyte'], ['Indirect ELISA', 'antibodies (HIV, HCV); labelled anti-human antibody'], ['Competitive ELISA', 'small molecules; signal falls as analyte rises'], ['IgM / IgG', 'IgM = recent; IgG = past infection or immunity']],
    rN: 'Always follow the kit insert for sample, timing and cut-off.',
    hi: ['False positive: cross-reaction, rheumatoid factor, low-prevalence population (most reactive screens are false)', 'Strong reactive screen: needs confirmation by a different method, it is not a diagnosis', 'Very high analyte can give a false negative (hook or prozone effect): dilute and repeat'],
    lo: ['False negative: window period (antibodies not yet made), immunosuppression, newborn on maternal IgG, poor sample or storage', 'Negative in the window period does not rule out infection: repeat'],
    cf: [['Different-method confirmatory test', 'Confirms a reactive screen (immunoassay, Western blot, NAT)'], ['NAT / PCR', 'Direct detection of the agent; shortens the window'], ['Paired samples 2 weeks apart', 'A fourfold rise in IgG shows recent infection'], ['Run controls with every batch', 'Shows the kit and the run are working']],
    tip: 'Sensitive test to screen, specific test to confirm. Low prevalence means most reactive screens are false.'
  });

  add('hepatitis-b', {
    what: 'Hepatitis B markers: HBsAg, anti-HBs, anti-HBc (IgM and total), HBeAg and HBV DNA. The pattern tells acute, chronic, past or vaccinated.',
    where: 'Serum. HBsAg is the surface protein of the virus; anti-HBc is made only after natural infection.',
    made: 'Virus infects liver cells, HBsAg appears at about 4 weeks, and the immune response either clears it (anti-HBs) or fails to (chronic over 6 months).',
    wT: 'Where it is found', mT: 'How it appears',
    rT: 'Marker patterns',
    rt: [['HBsAg +, anti-HBc IgM +', 'acute infection'], ['HBsAg + over 6 months', 'chronic infection'], ['Anti-HBs + only', 'vaccinated'], ['Anti-HBs + and anti-HBc +', 'recovered, immune'], ['Anti-HBc only', 'window, old or occult infection']],
    rN: 'A reactive result is read as a pattern, never one marker alone.',
    hi: ['HBsAg high or persistent: infectious; check HBeAg and HBV DNA', 'ALT high with HBV DNA high: active hepatitis', 'Anti-HBs above 10 mIU/mL: protected'],
    lo: ['All markers negative: susceptible, vaccinate', 'Anti-HBs below 10 after vaccine: non-responder, revaccinate', 'Isolated anti-HBc is not immunity'],
    cf: [['HBV DNA (viral load)', 'Confirms active replication and monitors treatment'], ['HBeAg / anti-HBe', 'Infectivity and phase of chronic infection'], ['ALT, AST, bilirubin, INR', 'Liver injury and function'], ['Ultrasound every 6 months', 'Liver-cancer surveillance in chronic carriers']],
    tip: 'Newborn of an HBsAg-positive mother: vaccine plus HBIG within 12 hours of birth.'
  });

  add('hepatitis-a-c', {
    what: 'Hepatitis A, C and E serology. Anti-HAV IgM for acute A; anti-HCV then HCV RNA for C; HEV IgM or RNA for E.',
    where: 'Serum. A and E spread by the fecal-oral route; C spreads by blood.',
    made: 'The virus infects liver cells. Antibodies appear after the window; RNA (NAT) is positive sooner.',
    wT: 'Where it is found', mT: 'How it spreads',
    rT: 'What each result means',
    rt: [['Anti-HAV IgM', 'acute hepatitis A'], ['Anti-HAV IgG', 'past infection or vaccine; no chronic state'], ['Anti-HCV +, RNA +', 'active hepatitis C'], ['Anti-HCV +, RNA −', 'past or cleared infection'], ['Anti-HEV IgM / HEV RNA', 'hepatitis E (dangerous in pregnancy)']],
    rN: 'HCV antibody can stay positive after cure.',
    hi: ['Anti-HAV IgM positive: acute hepatitis A (jaundice, ALT in the thousands)', 'HCV RNA positive: active infection; genotype guides treatment', 'ALT and AST high in all acute viral hepatitis'],
    lo: ['Anti-HCV negative with high suspicion: window period (8 to 12 weeks) or acute infection: send RNA', 'HCV RNA negative with anti-HCV positive: past infection or cured', 'Immunosuppressed patients can be antibody-negative: send RNA'],
    cf: [['HCV RNA (PCR)', 'Proves active hepatitis C'], ['HCV genotype', 'Chooses treatment'], ['Anti-HAV IgM', 'Separates acute A from past A'], ['HEV RNA', 'Hepatitis E in transplant patients and pregnancy']],
    tip: 'Never call HCV active on antibody alone: antibody stays after cure, RNA proves infection.'
  });

  add('hiv', {
    what: 'HIV testing: a fourth-generation antigen and antibody screen, then a differentiation assay and NAT to confirm.',
    where: 'Serum or plasma. The fourth-generation test detects HIV antibody and p24 antigen together.',
    made: 'HIV infects CD4 T cells. RNA appears first, then p24 antigen, then antibody. CD4 then falls.',
    wT: 'Where it is found', mT: 'How it appears',
    rT: 'Windows and cut-offs',
    rt: [['4th-generation window', 'about 18 to 45 days after exposure (CDC)'], ['CD4 count', 'below 200/µL: opportunistic infection risk'], ['Post-exposure prophylaxis', 'as soon as possible, no later than 72 hours']],
    hi: ['Reactive screen: not a diagnosis; run the differentiation assay and NAT', 'High viral load: untreated, or treatment failure', 'Biological false positive: pregnancy, autoimmune disease, recent vaccine'],
    lo: ['Negative in the window period: repeat in 2 to 4 weeks', 'CD4 below 200: AIDS-range immune damage', 'Infant of an HIV-positive mother: antibody is maternal; use NAT'],
    cf: [['HIV-1/2 differentiation immunoassay', 'Confirms a reactive screen'], ['HIV RNA (NAT)', 'Resolves discordant results and early infection'], ['CD4 count and viral load', 'Immune status and treatment response'], ['Hepatitis B, C and syphilis', 'Shared routes: screen together']],
    tip: 'A single reactive screen is never a diagnosis. Infants: NAT, not antibody.'
  });

  add('syphilis', {
    what: 'Syphilis serology: non-treponemal tests (RPR, VDRL) and treponemal tests (TPHA, FTA-ABS, EIA).',
    where: 'Serum (and CSF in suspected neurosyphilis). The agent is the spiral bacterium Treponema pallidum.',
    made: 'Infection causes a chancre, then a rash, then a latent stage, then late disease. The body makes reagin (to cardiolipin) and specific antibodies.',
    wT: 'Where it is found', mT: 'How it appears',
    rT: 'Two test types',
    rt: [['RPR / VDRL', 'non-treponemal: screen and titer to follow treatment'], ['TPHA / FTA-ABS / EIA', 'treponemal: confirm; usually stay positive for life'], ['Treatment response', 'titer should fall at least fourfold by about 12 months']],
    hi: ['Treponemal positive, RPR positive: syphilis, titer shows activity', 'RPR false positive: pregnancy, lupus, TB, viral infection, injection drug use', 'Prozone effect: a very high titer can read negative until diluted'],
    lo: ['RPR negative in primary syphilis: use a treponemal test', 'Treponemal positive and RPR negative: do a second treponemal test (past or treated, or false positive)', 'Falling titer after treatment: response'],
    cf: [['Second treponemal test (TPPA)', 'Settles treponemal positive and RPR negative'], ['RPR titer (fourfold change)', 'Treatment failure or reinfection'], ['CSF VDRL', 'Neurosyphilis'], ['HIV test', 'Co-infection is common']],
    tip: 'Newborn: compare the infant’s titer with the mother’s, because maternal IgG crosses the placenta.'
  });

  add('typhoid-widal', {
    what: 'Widal test and typhoid diagnosis. Widal measures antibodies to Salmonella Typhi O and H antigens; blood culture is the gold standard.',
    where: 'Serum for Widal; blood, bone marrow, stool or urine for culture.',
    made: 'Contaminated water → gut wall → blood → liver, spleen and marrow → gallbladder. Antibodies appear only after the first week.',
    wT: 'Where it is found', mT: 'How it appears',
    rT: 'Timing',
    rt: [['Week 1', 'blood culture; Widal is too early'], ['Weeks 2 to 3', 'Widal, stool and urine culture'], ['Widal rule', 'fourfold rise between paired samples 7 to 10 days apart']],
    hi: ['Rising O or H titer: supports typhoid', 'High single titer in an endemic area: past infection or vaccine; not proof', 'Cross-reactions: other Salmonella, malaria, dengue, immune diseases'],
    lo: ['Low or negative Widal early in illness or after antibiotics: does not rule out typhoid', 'Culture negative after antibiotics: yield falls; consider bone marrow culture'],
    cf: [['Blood culture (two sets, before antibiotics)', 'Gold standard'], ['Bone marrow culture', 'Best yield after antibiotics'], ['Stool and urine culture', 'Later weeks and carriers'], ['Repeat Widal after 7 to 10 days', 'Fourfold rise supports typhoid']],
    tip: 'Treating a single Widal titer in an endemic area is a classic trap. Draw cultures before the first antibiotic dose.'
  });

  add('torch-rapid', {
    what: 'TORCH, dengue and malaria rapid tests. TORCH covers Toxoplasma, Rubella, CMV and Herpes (and others) that harm the fetus.',
    where: 'Serum (IgM and IgG; urine or saliva PCR for newborn CMV); malaria on thick and thin blood films or a rapid antigen strip.',
    made: 'Mother → placenta → fetal organs. IgM appears first, IgG later, and avidity (binding strength) matures over months.',
    wT: 'Where it is done', mT: 'How it works',
    rT: 'Reading the result',
    rt: [['IgM alone', 'not proof of recent infection; repeat and check avidity'], ['Low IgG avidity', 'infection within about 3 to 4 months'], ['High IgG avidity', 'excludes recent infection'], ['Rubella IgG', 'below 10 IU/mL = not immune']],
    hi: ['IgM positive: recent infection or a false positive (cross-reaction, persistent IgM)', 'Low avidity: recent infection', 'Fourfold IgG rise between paired samples: recent infection'],
    lo: ['IgM negative, IgG positive: past infection or immunity', 'Rubella IgG negative: not immune; vaccinate after delivery', 'Malaria film negative: repeat thick and thin films'],
    cf: [['IgG avidity', 'Dates a positive IgM'], ['Reference laboratory repeat', 'Confirms a positive IgM in pregnancy'], ['Urine or saliva PCR in first 3 weeks', 'Congenital CMV'], ['Repeated thick and thin films', 'Malaria after travel']],
    tip: 'Never act on a single positive IgM: repeat and check avidity.'
  });

  add('dengue', {
    what: 'Dengue tests: NS1 antigen, RT-PCR, IgM and IgG, chosen by day of illness.',
    where: 'Serum or plasma, with the blood count (hematocrit and platelets) followed through the illness.',
    made: 'Aedes mosquito bite → fever of 2 to 7 days → defervescence → possible plasma leak → recovery.',
    wT: 'Where it is done', mT: 'How it spreads',
    rT: 'Test by day of fever',
    rt: [['Days 1 to 5', 'NS1 antigen or RT-PCR'], ['From day 5', 'IgM antibody'], ['High, fast IgG', 'second infection'], ['Warning signs', 'rising hematocrit with falling platelets']],
    hi: ['NS1 or RT-PCR positive: acute dengue', 'IgM positive: recent infection', 'Hematocrit rising: plasma leakage, critical phase'],
    lo: ['Platelets falling (often below 100): expected in dengue; watch hematocrit', 'IgM negative before day 5: too early, use NS1 or PCR', 'Fever gone but patient worse: critical phase, not recovery'],
    cf: [['NS1 or RT-PCR', 'Early confirmation'], ['IgM', 'Later confirmation'], ['Repeat blood count (hematocrit, platelets)', 'Detects the critical phase'], ['Typhoid and malaria tests', 'Other causes of fever in the traveller']],
    tip: 'Write the day of fever on the request, because the right test depends on it.'
  });

  /* ---------- Serology: inflammatory and autoimmune ---------- */
  add('crp', {
    what: 'C-reactive protein: an acute-phase protein that rises fast in inflammation and infection. Better than ESR for following illness.',
    where: 'Made by the liver in response to IL-6; measured in serum or plasma.',
    made: 'Infection or injury → macrophages release IL-6 → liver makes CRP within hours. CRP half-life is about 19 hours, so it falls fast once the cause is controlled.',
    rt: [['CRP', 'about 8 mg/L (0.8 mg/dL) or below; labs print 5 to 10'], ['hs-CRP (well patient)', 'below 1 low risk, 1 to 3 average, above 3 high cardiovascular risk'], ['Timing', 'rises in 6 to 8 h, peaks at 36 to 50 h']],
    hi: ['Above 100 mg/L: bacterial infection or major inflammation or tissue injury', 'Moderate rise: viral infection, inflammatory disease, surgery, obesity', 'Persistent low-grade rise (hs-CRP): cardiovascular risk'],
    lo: ['Normal CRP in a sick patient: very early (first hours), or viral, or liver failure (low production)', 'Falling CRP: infection is responding to treatment'],
    cf: [['Repeat CRP in 24 hours', 'A single value early on can mislead'], ['Procalcitonin', 'Bacterial infection and sepsis'], ['ESR', 'Slower, chronic inflammation'], ['Cultures, white count, imaging', 'Find the source']],
    tip: 'CRP follows the illness day by day; ESR lags by days.'
  });

  add('rf-ccp', {
    what: 'Rheumatoid factor and anti-CCP: antibodies used to diagnose rheumatoid arthritis and judge its outlook.',
    where: 'Serum. RF is usually an IgM against the Fc part of IgG; anti-CCP is against citrullinated peptides.',
    made: 'Genes and smoking → autoantibody → joint lining inflammation (synovitis) → bone erosion. Anti-CCP can appear years before the arthritis.',
    wT: 'Where it is found', mT: 'How it arises',
    rT: 'Interpretation',
    rt: [['RF', 'positive in about 70 to 80% of rheumatoid arthritis'], ['Anti-CCP', 'more specific than RF'], ['Use', 'diagnosis and prognosis, not monitoring']],
    rN: 'Reference ranges vary by method and lab.',
    hi: ['Anti-CCP positive with arthritis: RA is likely, treat early', 'RF positive: RA, Sjögren, hepatitis C, chronic infection, elderly healthy people', 'High titers: worse outlook (erosive disease)'],
    lo: ['Both negative do not exclude RA (seronegative RA)', 'RF positive alone in an older healthy person: probably a false positive'],
    cf: [['Anti-CCP', 'Raises specificity; order both together'], ['CRP / ESR and a clinical score', 'Disease activity (do not repeat RF to monitor)'], ['Joint X-ray or ultrasound', 'Erosions and synovitis'], ['ANA', 'Other connective tissue diseases']],
    tip: 'Do not repeat RF to follow the disease. Use CRP, ESR and a clinical score.'
  });

  add('aso', {
    what: 'ASO (antistreptolysin O): antibody to a group A streptococcus toxin. Shows a recent strep infection behind rheumatic fever or post-strep kidney disease.',
    where: 'Serum, ideally paired samples 2 to 4 weeks apart.',
    made: 'After a strep infection ASO rises at about 1 week, peaks at 3 to 5 weeks and then falls slowly.',
    wT: 'Where it is found', mT: 'How it rises',
    rT: 'Cut-off',
    rt: [['ASO', 'above about 200 IU/mL (age-dependent) supports recent infection'], ['Timing', 'rises at 1 week, peaks at 3 to 5 weeks']],
    hi: ['Rheumatic fever (migrating joint pain, heart murmur, chorea)', 'Post-streptococcal glomerulonephritis (cola-colored urine, low C3)', 'Rising titer in paired sera: recent infection'],
    lo: ['Normal ASO does not exclude post-strep disease, especially after skin infection', 'Chorea can appear months later with ASO already normal'],
    cf: [['Anti-DNase B', 'Better after skin infection (impetigo)'], ['Throat culture or rapid antigen', 'Current strep pharyngitis (ASO cannot show this)'], ['C3, urinalysis', 'Post-strep glomerulonephritis'], ['ECG, echocardiogram, CRP / ESR', 'Rheumatic carditis and inflammation']],
    tip: 'A raised ASO means a past strep infection, not a current strep throat.'
  });

  add('ana', {
    what: 'ANA and autoantibodies: antibodies against the cell nucleus, used to screen for lupus and other connective tissue diseases.',
    where: 'Serum, by indirect immunofluorescence on HEp-2 cells (titer and pattern) or by EIA.',
    made: 'Loss of self-tolerance → antibodies against nuclear material → immune complexes → skin, joint and kidney damage.',
    wT: 'Where it is found', mT: 'How it arises',
    rT: 'Patterns and meaning',
    rt: [['Homogeneous', 'dsDNA, histones (lupus)'], ['Speckled', 'Sm, RNP, SSA, SSB'], ['Nucleolar', 'scleroderma'], ['Centromere', 'limited scleroderma (CREST)']],
    rN: 'Titer 1:160 or more is more significant; 1:40 to 1:80 is common in healthy people.',
    hi: ['High titer with a typical picture (rash, arthritis, serositis, low cells, kidney disease): lupus or related disease', 'Low titer: healthy people, older adults, infection, some drugs'],
    lo: ['Negative ANA makes lupus very unlikely', 'Do not repeat ANA for monitoring'],
    cf: [['Anti-dsDNA, anti-Sm', 'Lupus-specific'], ['ENA panel (SSA, SSB, RNP, Scl-70)', 'Sjögren, mixed connective tissue disease, scleroderma'], ['C3, C4, urinalysis, creatinine', 'Disease activity and kidney involvement'], ['Anti-SSA in pregnancy', 'Risk of neonatal lupus and fetal heart block']],
    tip: 'A positive ANA alone is not a diagnosis. Order it only when connective tissue disease is suspected.'
  });

  add('procalcitonin', {
    what: 'Procalcitonin (PCT): a blood marker that rises in bacterial infection and sepsis. It helps decide when to start and stop antibiotics.',
    where: 'Serum or plasma. Made by many tissues in response to bacterial toxins and cytokines.',
    made: 'In health almost all PCT is cut to calcitonin in thyroid C cells. In bacterial infection many tissues release it, rising in 3 to 6 hours and peaking at 12 to 24 hours.',
    rt: [['Healthy', 'below 0.1 ng/mL'], ['Above 2 ng/mL', 'high sepsis risk, treat at once'], ['Stop antibiotics', 'fall by 80% or to below 0.5 ng/mL']],
    hi: ['Bacterial infection, sepsis, bacteremia', 'False raises: major surgery, trauma, burns, cardiogenic shock, kidney failure, newborns in the first 2 days', 'Medullary thyroid or small-cell lung cancer'],
    lo: ['Viral infection and local, mild infection: usually low', 'Very early (first 3 hours) or contained infection can be low: repeat'],
    cf: [['Blood cultures', 'Find the organism'], ['CRP', 'Faster to start but less specific'], ['Repeat PCT every 1 to 2 days', 'Guides stopping antibiotics'], ['Lactate, creatinine, bilirubin, platelets', 'Organ dysfunction in sepsis']],
    tip: 'Kidney failure raises PCT and slows its fall: interpret trends, not a single number.'
  });

  /* ---------- Urinalysis: collection, physical, dipstick ---------- */
  add('urine-collection', {
    what: 'Urine collection and rejection: the specimen types and the faults that make a sample unusable.',
    where: 'Random, first morning, midstream clean-catch, catheter, 24-hour and timed collections.',
    made: 'Urine is made by the kidney and stored in the bladder; what is in it at collection depends on time, hydration and contamination.',
    wT: 'Specimen types', mT: 'Why it matters',
    rT: 'Handling rules',
    rt: [['First morning', 'most concentrated; best for protein, nitrite, pregnancy'], ['Midstream clean-catch', 'routine and culture'], ['Test within', 'about 2 hours at room temperature, or refrigerate'], ['24-hour', 'discard the first void, keep every later one, include the final void']],
    hi: ['Contamination (skin, vaginal cells, bacteria): reject or recollect', 'Old sample: bacteria grow, glucose falls, pH rises, casts and cells break down', 'Unlabeled or wrongly labeled: reject'],
    lo: ['Too little volume or incomplete 24-hour collection: results unreliable', 'Wrong container or preservative: reject'],
    cf: [['Recollect a midstream sample', 'Replaces a contaminated sample'], ['Urine culture', 'True infection versus contamination'], ['Creatinine on a 24-hour sample', 'Checks the collection is complete'], ['Fresh sample within 2 hours', 'Gives valid cells, casts and chemistry']],
    tip: 'Label, time, volume and freshness: a fault in any one can invalidate the result.'
  });

  add('urine-physical', {
    what: 'Physical exam of urine: color, clarity, odor and specific gravity. The appearance points to the source of a problem.',
    where: 'A fresh, well-mixed sample looked at in good light; specific gravity by refractometer or strip.',
    made: 'The nephron filters blood, reabsorbs most water and salts, and the loop of Henle builds the concentrating gradient controlled by ADH.',
    wT: 'How it is checked', mT: 'What decides the result',
    rT: 'Normal values',
    rt: [['Specific gravity', '1.002 to 1.030'], ['Color', 'pale yellow to amber (urochrome)'], ['Clarity', 'clear when fresh']],
    hi: ['High SG: dehydration, glucose, protein, contrast media', 'Dark yellow: concentration; brown or tea: bilirubin, myoglobin, hemoglobin', 'Red: red cells (hematuria), hemoglobin, myoglobin, beets, drugs', 'Cloudy: white cells, red cells, bacteria, crystals, amorphous phosphate or urate'],
    lo: ['Low SG: large water intake, diabetes insipidus, tubular damage', 'Fixed SG near 1.010 (isosthenuria): the kidney cannot concentrate or dilute'],
    cf: [['Microscopy', 'Red cells versus pigment: cells present means bleeding'], ['Dipstick', 'Blood, bilirubin, protein, glucose'], ['Osmolality', 'More exact than SG'], ['Repeat on a fresh sample', 'Cloudiness can appear on cooling']],
    tip: 'Ask first whether a color comes from cells, free pigment, or a drug or food.'
  });

  add('urine-dipstick-chem', {
    what: 'Dipstick chemistry: a strip that screens urine for pH, protein, glucose, ketones, blood, bilirubin, urobilinogen, nitrite and leukocyte esterase.',
    where: 'Fresh urine read at the exact time stated on the strip; automated readers reduce error.',
    made: 'Each pad holds a reagent that changes color when the analyte reacts; the color is compared with a chart or reader.',
    wT: 'Where it is done', mT: 'How it works',
    rT: 'Normal strip',
    rt: [['pH', '4.5 to 8.0'], ['Protein, glucose, ketones, blood, bilirubin, nitrite, leukocyte esterase', 'negative'], ['Urobilinogen', 'normal (0.2 to 1.0 mg/dL)']],
    hi: ['Protein: kidney damage (albumin mainly); also fever, exercise', 'Glucose: diabetes or low renal threshold', 'Ketones: DKA, starvation, vomiting', 'Blood: hematuria, hemoglobinuria, myoglobinuria', 'Nitrite and leukocyte esterase: urinary tract infection', 'Bilirubin: conjugated rise (liver or bile duct)'],
    lo: ['Low pH: acids (diabetic ketoacidosis, high meat diet); high pH: old sample, vegetarian diet, infection', 'False negatives: vitamin C (blood, glucose, nitrite), old sample, wrong timing'],
    cf: [['Microscopy', 'Confirms blood (red cells), infection (white cells, bacteria), casts'], ['Urine culture', 'Proves infection'], ['Albumin-to-creatinine ratio', 'More sensitive than the strip protein pad'], ['Serum glucose and ketones, bicarbonate', 'Diabetes and ketoacidosis']],
    tip: 'Strip protein reads mainly albumin: use the albumin-to-creatinine ratio for small leaks.'
  });

  /* ---------- Urinalysis: microscopy ---------- */
  add('urine-cells', {
    what: 'Urine microscopy: cells. Red cells, white cells and epithelial cells show where in the urinary tract a problem lies.',
    where: 'A spun urine sediment looked at under the microscope; counts per high-power field.',
    made: 'Cells enter urine from blood (glomerulus), tubule, bladder and urethra, or from contamination.',
    wT: 'Where it is done', mT: 'How it is made',
    rT: 'Typical counts',
    rt: [['Red cells', '0 to 3 per high-power field'], ['White cells', '0 to 5 per high-power field'], ['Squamous cells', 'few; many means contamination']],
    hi: ['Many red cells: bleeding (stone, infection, tumour, glomerular disease); dysmorphic cells and red-cell casts mean glomerular source', 'Many white cells: urinary tract infection, kidney inflammation, stones', 'Many squamous cells: contaminated sample', 'Renal tubular cells: tubule injury (acute tubular necrosis)'],
    lo: ['Normal: nothing to find; dilute urine can lyse cells so sediment is empty', 'Old sample: cells dissolve and cast counts fall'],
    cf: [['Phase-contrast microscopy', 'Dysmorphic red cells, glomerular bleeding'], ['Urine culture', 'Infection behind white cells'], ['Imaging, cystoscopy', 'Stone or tumour behind hematuria'], ['Protein and creatinine', 'Glomerular disease']],
    tip: 'Many squamous cells means the sample is contaminated: recollect.'
  });

  add('urine-casts', {
    what: 'Urinary casts: tube-shaped molds of the kidney tubules. Their content shows where in the kidney the problem is.',
    where: 'Found in the sediment; formed only in the tubules from Tamm-Horsfall protein.',
    made: 'Protein gel forms in the tubule and traps whatever is there (cells, fat, pigment). It is washed out as a cylinder.',
    wT: 'Where they form', mT: 'How they form',
    rT: 'What each cast means',
    rt: [['Hyaline', 'normal, dehydration, exercise'], ['Red cell', 'glomerular bleeding (glomerulonephritis)'], ['White cell', 'pyelonephritis or interstitial nephritis'], ['Granular', 'tubule disease, many causes'], ['Waxy', 'severe chronic kidney disease'], ['Fatty', 'nephrotic syndrome (oval fat bodies)']],
    rN: 'Report as casts per low-power field; read at low power with reduced light.',
    hi: ['Hyaline casts alone: harmless', 'Red-cell casts: glomerulonephritis', 'White-cell casts: kidney infection or inflammation', 'Muddy brown granular casts: acute tubular necrosis'],
    lo: ['No casts: normal', 'Old or alkaline urine dissolves casts'],
    cf: [['Protein and albumin-to-creatinine', 'Glomerular leak'], ['Creatinine, urea, eGFR', 'Kidney function'], ['Complement (C3, C4), ANA, ANCA', 'Cause of glomerulonephritis'], ['Kidney biopsy', 'Final diagnosis when needed']],
    tip: 'Casts come from the kidney tubule. Red-cell casts point to the glomerulus.'
  });

  add('urine-crystals', {
    what: 'Urine crystals: solid particles that precipitate in urine. Most are harmless and depend on pH; a few signal disease.',
    where: 'Found in the sediment of fresh, warm urine; they form and dissolve with pH and temperature.',
    made: 'Urine is saturated with salts. Change in pH, concentration or cooling makes them crystallize.',
    wT: 'Where they are found', mT: 'How they form',
    rT: 'Crystals by urine pH',
    rt: [['Acid urine', 'uric acid, calcium oxalate, amorphous urates'], ['Alkaline urine', 'triple phosphate, amorphous phosphates, calcium carbonate'], ['Abnormal', 'cystine (hexagonal), tyrosine, leucine, cholesterol, drugs']],
    rN: 'Report only abnormal crystals as significant; always note the urine pH.',
    hi: ['Cystine: cystinuria (hexagonal plates, stones)', 'Calcium oxalate (envelope or dumbbell): stones, ethylene glycol poisoning', 'Triple phosphate: urinary infection with urea-splitting bacteria', 'Drug crystals: sulfa, acyclovir, indinavir'],
    lo: ['Dissolve on warming or pH change: usually harmless amorphous salts', 'No crystals: normal'],
    cf: [['Urine pH and chemical tests (nitroprusside for cystine)', 'Identify the crystal'], ['24-hour urine stone panel', 'Stone-forming risk'], ['Imaging', 'Confirms stones'], ['Serum calcium, uric acid, creatinine', 'Metabolic cause']],
    tip: 'Many crystals are artifacts of cooling. Abnormal crystals (cystine, tyrosine, leucine, cholesterol) matter most.'
  });

  add('urine-organisms', {
    what: 'Bacteria, yeast, parasites and other findings in urine sediment: signs of infection or contamination.',
    where: 'Fresh sediment under high power; stained smears when needed.',
    made: 'Bacteria and yeast multiply in the bladder or kidney; parasites and sperm enter from outside; mucus is made by the urinary tract.',
    wT: 'Where they come from', mT: 'How they appear',
    rT: 'What each finding means',
    rt: [['Bacteria + white cells', 'urinary tract infection'], ['Yeast', 'Candida; diabetes, catheter, or vaginal contamination'], ['Trichomonas', 'motile pear-shaped parasite; sexually transmitted'], ['Schistosoma ova', 'terminal-spine eggs; endemic areas'], ['Mucus, sperm', 'usually harmless']],
    rN: 'Bacteria without white cells usually means contamination or bacteriuria without infection.',
    hi: ['Bacteria with white cells and nitrite: urinary tract infection', 'Yeast with white cells: candiduria; check diabetes or catheter', 'Parasites: trichomonas, schistosomiasis (hematuria)'],
    lo: ['No organisms: normal', 'Bacteria in a contaminated sample with squamous cells: recollect'],
    cf: [['Urine culture and sensitivity', 'Identifies the organism and antibiotics'], ['Gram stain', 'Quick look at the organisms'], ['Recollect midstream', 'Settles contamination'], ['Stool or urine parasite exam', 'Parasites']],
    tip: 'Bacteria alone with many squamous cells usually means contamination.'
  });
})();
