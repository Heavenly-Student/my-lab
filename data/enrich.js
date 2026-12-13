/* Enrichment of thin tests: extra theory blocks and appended questions (ids <test>-e1, -e2 ...).
   Facts checked online: HIV window periods (CDC), ANA prevalence in healthy adults (Tan 1997), order of draw, ABIM ranges.
   Other points are standard teaching. Ranges follow RANGES.md. */
(function () {
  var T = Lab.table, A = Lab.ask;
  var LV = { s: 'scenario', t: 'tricky', c: 'calculation', r: 'recall' };
  var E = {

    'rf-ccp': {
      th: [
        ['How to read them', '<p>RF is found in about 70 to 80% of rheumatoid arthritis but with only moderate specificity; anti-CCP is about 95% specific and can be positive years before joint symptoms. A high-titer result (more than 3 times the upper limit) counts for more than a low one in the ACR/EULAR 2010 classification, and anti-CCP positivity predicts erosive disease.</p>' +
          T(['', 'RF', 'Anti-CCP'], [['Sensitivity in RA', 'About 70 to 80%', 'About 60 to 70%'], ['Specificity', 'Moderate (many false positives)', 'High (about 95%)'], ['Early disease', 'Often absent', 'Can be present before symptoms'], ['Other positives', 'Sjögren, SLE, hepatitis C, endocarditis, TB, cryoglobulinemia, older healthy adults', 'Rare; some TB, hepatitis C']]) +
          '<p>About one in four patients with RA is seronegative, so negative results never exclude it.</p>'],
        ['What not to use them for', '<p>RF and anti-CCP help diagnose and give prognosis; they do not track disease activity. Monitor with CRP or ESR and a clinical score. Do not repeat them for monitoring.</p>']
      ],
      q: [['s', 'A woman has 8 weeks of swollen, stiff small joints. RF is negative. Does that exclude RA, and what do you add?', 'No. Seronegative RA exists in roughly a quarter of patients. Add anti-CCP (more specific), CRP/ESR and imaging, and rely on the clinical picture. Anti-CCP can be positive when RF is negative.'],
        ['t', 'Why should you not repeat RF to see whether treatment works?', 'Titers do not follow disease activity well. Use CRP/ESR and a clinical score; RF and anti-CCP are for diagnosis and prognosis.']]
    },

    'aso': {
      th: [
        ['Timing and pairing', '<p>ASO rises about 1 week after infection, peaks at 3 to 5 weeks and falls over several months. After sore throat it is raised in most patients, but after skin infection (impetigo) it is often normal, so pair it with <b>anti-DNase B</b>; together they catch most post-streptococcal cases. A single value shows past exposure; a rising titer in paired sera shows recent infection.</p>'],
        ['What it is not for', '<p>ASO does not diagnose acute pharyngitis; that is a throat culture or rapid antigen test. Its role is to show a recent strep infection when a late complication is suspected: acute rheumatic fever (evidence of preceding infection is part of the Jones criteria) or post-streptococcal glomerulonephritis (with low C3).</p>']
      ],
      q: [['s', 'A child has chorea and carditis three weeks after a sore throat. The throat swab is now negative. What shows the earlier strep infection?', 'A raised or rising ASO and/or anti-DNase B. Cultures are often negative by the time rheumatic fever appears, so serology provides the evidence of preceding group A strep.'],
        ['r', 'Which test is more useful than ASO after a skin infection?', 'Anti-DNase B, because ASO often stays low after impetigo.']]
    },

    'ana': {
      th: [
        ['Titer, prevalence and when to order', '<p>ANA is positive in many healthy people: in Tan’s multi-laboratory study of healthy adults it was about 32% at 1:40, 13% at 1:80, 5% at 1:160 and 3% at 1:320. A titer of 1:160 is a common clinical cut-off (about 95% of healthy people are below it); 1:80 is the entry level in the 2019 EULAR/ACR SLE classification. Order ANA only when a connective-tissue disease is suspected. A negative ANA makes SLE unlikely (sensitivity above 95%), but some conditions (Sjögren, myositis with anti-Jo-1) can be ANA-negative by IFA.</p>'],
        ['Specific antibodies to follow up', T(['Antibody', 'Disease', 'Note'], [['dsDNA', 'SLE', 'Specific; level tracks activity and nephritis'], ['Sm', 'SLE', 'Very specific; does not track activity'], ['SSA/Ro, SSB/La', 'Sjögren, neonatal lupus, subacute cutaneous lupus', 'Cross the placenta: congenital heart block risk'], ['Centromere', 'Limited scleroderma (CREST)', 'Centromere pattern'], ['Scl-70 (topoisomerase I)', 'Diffuse scleroderma', 'Lung fibrosis risk'], ['RNP (high titer)', 'Mixed connective tissue disease', 'Speckled'], ['Jo-1', 'Antisynthetase syndrome', 'May be ANA-negative'], ['Histone', 'Drug-induced lupus', 'Hydralazine, procainamide, isoniazid'], ['Mitochondrial (AMA)', 'Primary biliary cholangitis', 'Separate from ANA']])]
      ],
      q: [['s', 'A 28-year-old woman has fatigue and an ANA of 1:80 (homogeneous), no rash, joint swelling or abnormal urine. How do you interpret it?', 'Probably not significant: about 1 in 8 healthy people is positive at 1:80. Without clinical features do not send a large panel. Repeat if symptoms develop; add dsDNA, Sm and complement only if the picture suggests SLE.'],
        ['t', 'A patient on hydralazine has a positive ANA. Which antibody supports drug-induced lupus?', 'Antihistone antibodies (dsDNA is usually negative and complement usually normal). Symptoms improve when the drug is stopped.']]
    },

    'crp': {
      th: [
        ['CRP, ESR and procalcitonin', T(['', 'CRP', 'ESR', 'Procalcitonin'], [['Speed', 'Hours (half-life about 19 h)', 'Days; falls slowly', 'Rises in 3 to 6 h'], ['Affected by', 'Liver function, not by anemia', 'Anemia, age, sex, fibrinogen, rouleaux', 'Renal failure, trauma, surgery'], ['Best use', 'Follow inflammation and response to treatment', 'Polymyalgia, giant cell arteritis, slow trends', 'Suggests bacterial infection; guides stopping antibiotics']]) + '<p>Non-infectious causes of a raised CRP: myocardial infarction, surgery, trauma, malignancy, flares of rheumatoid arthritis or inflammatory bowel disease. In SLE it often stays low despite activity (unless there is serositis or infection).</p>']
      ],
      q: [['t', 'A patient with cirrhosis has pneumonia but only a mildly raised CRP. Is the infection mild?', 'Not necessarily. The liver makes CRP, so severe liver failure blunts the response. Judge by the clinical picture.'],
        ['r', 'Why is CRP preferred over ESR for following an infection day by day?', 'It rises and falls within hours, while ESR changes over days and is affected by anemia and age.']]
    },

    'hepatitis-a-c': {
      th: [
        ['Timelines that matter', '<p><b>HAV:</b> anti-HAV IgM appears with symptoms and stays positive for several months; vaccine gives IgG only. <b>HCV:</b> RNA is detectable 1 to 2 weeks after exposure, antibody only after about 8 to 12 weeks, so acute infection can be antibody-negative: send RNA. About 15 to 25% of people clear the virus spontaneously, and then antibody is positive with RNA negative. Cure after treatment is a sustained virologic response (RNA undetectable 12 weeks after finishing). Antibody never protects, so reinfection is possible and is detected by RNA.</p>'],
        ['Special situations', '<ul><li><b>HEV:</b> genotype 1 and 2 are water-borne with severe disease in pregnancy; genotype 3 is zoonotic and can become chronic in transplant recipients (use RNA, since antibody may be absent).</li><li><b>Dialysis and immunosuppressed patients</b> may have false-negative HCV antibody; test RNA.</li><li><b>HCV in the lab:</b> screen reactive, RNA confirms; report both.</li></ul>']
      ],
      q: [['s', 'A patient has jaundice 3 weeks after a needlestick. Anti-HCV is negative. Does that exclude hepatitis C?', 'No. Antibody takes about 8 to 12 weeks to appear. Send HCV RNA, which is positive within 1 to 2 weeks, and repeat the antibody later.'],
        ['t', 'Why can a patient cured of hepatitis C still have a positive antibody?', 'Antibody persists after clearance and does not mean immunity. RNA shows whether the infection is active.'],
        ['s', 'A transplant patient has raised ALT, negative anti-HEV IgM and a negative anti-HCV. What else do you send?', 'HEV RNA (and HCV RNA). Immunosuppressed patients can have chronic HEV genotype 3 infection with weak antibody responses.']]
    },

    'hepatitis-b': {
      th: [
        ['Timeline and the window period', '<p>HBsAg appears about 4 weeks after exposure (range roughly 1 to 9 weeks), before symptoms. Anti-HBc IgM appears with illness. In acute infection that is clearing there is a <b>window period</b>: HBsAg has gone, anti-HBs has not yet appeared, and only <b>anti-HBc IgM</b> is positive. Recovery is HBsAg negative with anti-HBs and anti-HBc total positive. Anti-HBs of 10 mIU/mL or more is generally taken as protective after vaccination.</p>'],
        ['Chronic infection and special cases', '<ul><li><b>Chronic phases</b> (HBsAg over 6 months): immune tolerant (HBeAg positive, very high DNA, normal ALT), immune active (high DNA, raised ALT), inactive carrier (HBeAg negative, anti-HBe positive, low DNA, normal ALT) and HBeAg-negative hepatitis (low HBeAg but DNA and ALT up).</li><li><b>Isolated anti-HBc:</b> window period, old infection with waning anti-HBs, occult infection (HBsAg negative, DNA positive), a false positive, or passive maternal antibody in an infant.</li><li><b>Reactivation:</b> chemotherapy and rituximab can reactivate HBV in HBsAg-positive and in anti-HBc-positive patients, so screen with HBsAg, anti-HBc total and anti-HBs before immunosuppression.</li></ul>']
      ],
      q: [['s', 'A patient has acute hepatitis. HBsAg and anti-HBs are negative, anti-HBc IgM is positive. What is this?', 'The window period of acute hepatitis B: HBsAg has cleared and anti-HBs has not yet appeared. Anti-HBc IgM identifies the acute infection. Repeat HBsAg and anti-HBs later and consider HBV DNA.'],
        ['s', 'A lymphoma patient about to start rituximab is anti-HBc positive and HBsAg negative. Why does it matter?', 'HBV can reactivate under immunosuppression, even without HBsAg. Check HBV DNA and give antiviral prophylaxis or monitor, as the local protocol advises.'],
        ['r', 'Which marker shows protection after vaccination?', 'Anti-HBs of 10 mIU/mL or more, with negative anti-HBc.']]
    },

    'typhoid-widal': {
      th: [
        ['Choosing the right test', '<p>Blood culture is positive in roughly half of cases in the first week; sensitivity rises with a large blood volume and with a sample taken <b>before</b> antibiotics. Bone-marrow culture is the most sensitive, even after antibiotics. Stool and urine cultures help in later weeks and in carriers. Widal antibodies appear around the end of the first week (O first, H a few days later), so an early test is often negative. Baseline titers in endemic areas are high, which is why each area needs its own cut-off, and many guidelines discourage relying on Widal.</p>'],
        ['Carriers and reporting', '<p>Chronic carriers (often in the gallbladder) shed Salmonella Typhi in stool for months; food handlers are screened by stool culture and Vi antibody. Typhi, Paratyphi and the other Salmonellae are reportable in many countries, so follow local rules.</p>']
      ],
      q: [['s', 'A patient has 5 days of fever; blood culture was drawn after two doses of antibiotics and is negative. What next?', 'Antibiotics reduce culture yield. Consider bone-marrow culture or repeat cultures if possible, interpret Widal cautiously, and keep a clinical diagnosis if the picture fits. Note the prior antibiotics in the report.'],
        ['t', 'Why is a single Widal titer misleading in an endemic area?', 'Many healthy people have raised baseline titers from previous exposure or vaccination, so a single value does not separate infection from background.']]
    },

    'hiv': {
      th: [
        ['The testing algorithm', '<p>CDC/APHL laboratory algorithm: a <b>4th-generation Ag/Ab</b> screen; if reactive, an <b>HIV-1/2 antibody differentiation assay</b>; if that is negative or indeterminate, an <b>HIV-1 NAT</b>. Reactive screen + negative differentiation + positive NAT = acute HIV-1 infection. Reactive screen + negative differentiation + negative NAT = false-positive screen. Window periods after exposure (CDC): NAT 10 to 33 days, lab antigen/antibody 18 to 45 days, antibody-only tests 23 to 90 days. Antiretroviral drugs taken for prevention can lengthen these windows.</p>'],
        ['Monitoring and special groups', '<p>CD4 count shows immune status (ABIM 530 to 1,570 per µL; opportunistic infections rise below 200). Viral load shows treatment response. Infants of HIV-positive mothers need NAT (antibody is maternal). An exposed health worker needs a baseline test, follow-up and, if indicated, prophylaxis started within 72 hours.</p>']
      ],
      q: [['s', 'A patient with fever and sore throat 3 weeks after exposure is HIV Ag/Ab reactive and the antibody differentiation test is negative. What is the next test and what does a positive result mean?', 'HIV-1 NAT (RNA). Positive means acute HIV-1 infection: p24 antigen has appeared before antibodies. The patient should be linked to care and repeat serology confirms seroconversion.'],
        ['t', 'Why can a negative 4th-generation test 10 days after exposure not be accepted?', 'It is inside the window period (18 to 45 days for lab Ag/Ab tests). Repeat after the window, or use NAT if acute infection is suspected.']]
    },

    'syphilis': {
      th: [
        ['Stages and what the tests show', '<p><b>Primary:</b> painless chancre about 3 weeks after exposure (range 10 to 90 days); RPR can still be negative, so use a treponemal test too. <b>Secondary:</b> rash including palms and soles, condylomata lata, 4 to 10 weeks after the chancre; RPR is usually high (and a very high titer can read negative: prozone). <b>Latent:</b> no signs, positive serology. <b>Tertiary:</b> gummas, aortitis. <b>Neurosyphilis</b> can occur at any stage (CSF VDRL is specific but not sensitive).</p>'],
        ['Algorithms and follow-up', T(['Results', 'Meaning / next step'], [['EIA positive, RPR positive', 'Syphilis (current or treated); stage clinically; titer is the baseline'], ['EIA positive, RPR negative', 'Do a second treponemal test (TP-PA): positive = past, treated or very early or late disease; negative = false-positive EIA'], ['EIA negative, RPR positive', 'Probably a biological false positive (pregnancy, SLE, antiphospholipid syndrome, TB, viral infection); repeat if early syphilis is suspected']]) + '<p>A change of two dilutions (fourfold, e.g. 1:8 to 1:32) is significant. After treatment of early syphilis, titers should fall at least fourfold by about 12 months. In pregnancy, screen at the first visit; in the newborn, compare the infant’s titer with the mother’s (maternal IgG crosses the placenta).</p>']
      ],
      q: [['s', 'A man has a painless penile ulcer and a negative RPR. Does that exclude syphilis?', 'No. RPR is often negative in primary syphilis. Send a treponemal test and darkfield or PCR if available, and repeat the RPR in 2 to 4 weeks.'],
        ['s', 'Treponemal EIA positive, RPR negative, TP-PA negative. Interpretation?', 'A false-positive EIA; the patient does not have syphilis. If early infection is suspected, repeat both tests after a few weeks.'],
        ['r', 'What change in RPR titer is significant?', 'A fourfold change (two dilutions), for example 1:8 to 1:32 (worse) or 1:32 to 1:8 (better).']]
    },

    'torch-rapid': {
      th: [
        ['Pregnancy: reading IgM and IgG together', T(['IgM', 'IgG', 'Interpretation'], [['Negative', 'Positive', 'Past infection or immunity (for toxoplasma, timing before pregnancy matters)'], ['Positive', 'Negative', 'Very early infection or false positive: repeat in about 2 weeks'], ['Positive', 'Positive', 'Recent infection possible: do IgG avidity (low = recent)'], ['Negative', 'Negative', 'Susceptible; counsel and vaccinate (rubella) before pregnancy']]) + '<p>Rubella IgG of 10 IU/mL or more is generally accepted as immune. CMV is the commonest congenital infection; in a newborn diagnose it with urine or saliva PCR in the first 3 weeks of life (later results cannot separate congenital from acquired).</p>'],
        ['Malaria and dengue details', '<p>Malaria: one negative film or rapid test does not exclude it; repeat thick and thin films every 12 to 24 hours for three sets. Report species and parasite percentage (thin film). Dengue: warning signs are abdominal pain, persistent vomiting, bleeding, a falling platelet count and a rising hematocrit as the fever settles; this is the critical phase.</p>']
      ],
      q: [['s', 'A febrile traveler from an endemic area has one negative malaria film and a negative rapid test. What do you do?', 'Repeat thick and thin films every 12 to 24 hours for a total of three sets, because parasitemia fluctuates and a rapid test can miss low counts or HRP2-deleted parasites. Treat as an emergency if falciparum is suspected.'],
        ['s', 'A pregnant woman is rubella IgM negative and IgG 4 IU/mL. What is the status and advice?', 'Not immune (below 10 IU/mL). Avoid contact with rubella, and vaccinate after delivery (live vaccine is not given in pregnancy).']]
    },

    'abo-rh': {
      th: [
        ['Rh and pregnancy', '<p>Rh-negative women lack the D antigen and can make anti-D after exposure to Rh-positive cells, which later causes hemolytic disease of the fetus and newborn. Prevention: Rh immune globulin at about 28 weeks, within 72 hours of delivery of an Rh-positive baby, and after bleeding or procedures. A Kleihauer–Betke test or flow cytometry measures fetomaternal bleeding to size the dose.</p>'],
        ['Choosing components in an emergency', T(['Need', 'Choose'], [['Red cells, type unknown', 'Group O (Rh-negative for girls and women of child-bearing age; Rh-positive is usually acceptable for men)'], ['Plasma, type unknown', 'Group AB (or A, as the local policy allows)'], ['Platelets', 'ABO-identical preferred; Rh-negative for Rh-negative women of child-bearing age'], ['Whole blood', 'Group-specific only']]) + '<p>Plasma works the other way: group AB plasma has no anti-A or anti-B, so AB is the universal plasma donor; group O plasma can only go to group O.</p>']
      ],
      q: [['s', 'An Rh-negative woman delivers an Rh-positive baby. What do you give and why?', 'Rh immune globulin within 72 hours, so her immune system does not make anti-D that would attack the next Rh-positive fetus. Test for fetomaternal hemorrhage to confirm the dose.'],
        ['s', 'A trauma patient of unknown type needs blood now. Which red cells and which plasma?', 'Group O red cells (Rh-negative for a woman of child-bearing age) and group AB plasma. Take a pre-transfusion sample first and switch to group-specific blood as soon as the type is known.']]
    },

    'crossmatch': {
      th: [
        ['Transfusion reactions at a glance', T(['Reaction', 'Clues', 'Lab / action'], [['Acute hemolytic (ABO)', 'Fever, back pain, red urine, DIC, minutes in', 'Stop, clerical check, DAT, repeat ABO/crossmatch, hemolysis check'], ['Febrile non-hemolytic', 'Fever alone; the commonest reaction', 'Exclude hemolysis first'], ['Allergic', 'Urticaria', 'Pause, antihistamine; resume if mild'], ['Anaphylactic', 'Shock, bronchospasm, IgA deficiency', 'Stop, adrenaline; washed products later'], ['TRALI', 'Hypoxia, bilateral lung infiltrates within 6 h', 'Donor anti-HLA/HNA; quarantine other donations'], ['TACO', 'Volume overload, high BP, high BNP', 'Diuretic; slow the transfusion'], ['Delayed hemolytic', '3 to 14 days, falling Hb, positive DAT, new antibody', 'Identify antibody; Kidd and Rh are classic'], ['Bacterial (platelets)', 'High fever, shock', 'Culture the bag and the patient']])],
        ['After a positive antibody screen', '<p>Run an antibody panel to identify the specificity. Antibodies that react at 37 °C or in AHG (Rh, Kell, Duffy, Kidd, S/s) are clinically significant: give antigen-negative units and do an AHG crossmatch. Cold-reacting antibodies (anti-I, anti-M, anti-Lea) are usually not significant. If every cell reacts, think of an autoantibody (warm AIHA) and check the DAT; adsorption may be needed to see underlying alloantibodies. Electronic crossmatch is allowed only when the antibody screen is negative, the patient has two ABO types on record and validated software is in place.</p>']
      ],
      q: [['s', 'Seven days after a transfusion a patient’s hemoglobin has fallen, bilirubin is up and the DAT is newly positive. Cause?', 'Delayed hemolytic transfusion reaction: an anamnestic antibody response (often Kidd or Rh) against donor red cells. Identify the antibody and give antigen-negative blood.'],
        ['t', 'Why is an immediate-spin crossmatch enough when the antibody screen is negative?', 'It confirms ABO compatibility; with a negative screen and no history of significant antibodies, there is no unexpected antibody to detect. If the screen is positive or a history of antibodies exists, an AHG crossmatch is needed.']]
    },

    'folate': {
      th: [
        ['Folate versus B12, and pitfalls', '<p>Serum folate falls within days of poor intake, so a single low result may only reflect a recent diet; red-cell folate (ABIM 150 to 450 ng/mL of packed cells) shows stores over months. Samples are light-sensitive, and hemolysis falsely raises serum folate. Homocysteine rises in both folate and B12 deficiency, while methylmalonic acid rises only in B12 deficiency, which is why MMA separates them. Folic acid alone can improve the anemia of B12 deficiency and hide it while neurological damage progresses.</p>']
      ],
      q: [['s', 'Macrocytic anemia, low serum folate and a high MMA. What do you conclude?', 'High MMA points to B12 deficiency (folate deficiency does not raise MMA). Treat the B12 deficiency; folate alone would worsen neurological damage.']]
    },

    'bnp': {
      th: [
        ['Pitfalls in practice', '<p>A normal BNP or NT-proBNP in an acutely dyspneic patient makes heart failure very unlikely; a raised value needs context. Renal failure and age raise NT-proBNP more than BNP, atrial fibrillation raises both, and obesity lowers both. BNP is unstable in glass tubes and is collected in EDTA plastic tubes. ABIM NT-proBNP rule-out is 300 pg/mL or less at any age; rule-in values rise with age (450, 900, 1,800 pg/mL) and are higher again when eGFR is below 60 (1,200 pg/mL).</p>']
      ],
      q: [['s', 'A patient on sacubitril/valsartan has a rising BNP but is better. How do you interpret that?', 'The drug blocks neprilysin and raises BNP without worse failure; NT-proBNP is not affected, so use NT-proBNP for monitoring.']]
    },

    'd-dimer-platelets': {
      th: [
        ['Fibrinogen, DIC and TTP/HIT', '<p>Fibrinogen (ABIM 200 to 400 mg/dL) is an acute-phase protein: it rises in inflammation and pregnancy and falls in DIC, liver failure and after thrombolysis. DIC: low platelets, long PT and aPTT, low fibrinogen, very high D-dimer, schistocytes. TTP: low platelets and microangiopathic hemolysis with normal PT, aPTT and fibrinogen; ADAMTS13 activity is low. HIT: platelets fall by more than half 5 to 10 days after heparin starts; the 4T score guides the PF4 antibody test and heparin is stopped.</p>']
      ],
      q: [['s', 'Low platelets, anemia with schistocytes, normal PT, aPTT and fibrinogen. What diagnosis and which test?', 'TTP rather than DIC (clotting is normal). Send ADAMTS13 activity and treat urgently; platelets are not transfused routinely.']]
    },

    'gram-stain': {
      th: [
        ['Reading a smear', '<p>Report the cell morphology, the arrangement and the host cells. In sputum, many squamous epithelial cells mean saliva (a poor sample); good lower-respiratory samples have many neutrophils and few squamous cells (for example fewer than 10 squamous cells per low-power field). Typical shapes: gram-positive cocci in clusters (Staphylococcus), in chains (Streptococcus, Enterococcus), gram-negative diplococci (Neisseria), gram-negative rods (Enterobacterales, Pseudomonas) and yeast, which stain gram-positive and are larger. In CSF, a positive Gram stain is a critical value that needs a phone call.</p>']
      ],
      q: [['s', 'A CSF Gram stain shows gram-positive diplococci. What do you do?', 'Treat it as a critical result: phone the clinician at once with read-back and document. It suggests pneumococcal meningitis; culture and identification follow.']]
    },

    'pro-errors': {
      th: [
        ['Classify, find the cause, fix the system', '<p>Place the error in the testing cycle: <b>pre-analytical</b> (identification, collection, transport), <b>analytical</b> (calibration, QC, reagent) or <b>post-analytical</b> (reporting, transcription, communication). Then look for the cause with a method such as the 5 whys, and record a <b>corrective action</b> (fixes this event) and a <b>preventive action</b> (stops it recurring). A just culture separates honest mistakes, risky shortcuts and reckless behavior; honest mistakes are managed by fixing the system.</p>']
      ],
      q: [['s', 'You mislabeled two tubes at the bench but caught it before results went out. What do you do?', 'Hold the results, report it as a near miss, tell the supervisor, recollect if identity cannot be proved, and record what allowed it (workload, similar labels, distraction) so the process can be changed.']]
    },

    'pro-communication': {
      th: [
        ['Structuring a hard conversation', '<p>For a clinician call use <b>SBAR</b>: Situation (who and what), Background (the sample and the context), Assessment (what you think the problem is), Recommendation (what you need: recollect, repeat, urgent review). Stay factual, avoid blame and confirm the plan by read-back. For confidentiality, share results only with people authorized to receive them and give only the minimum needed; refer requests by relatives or employers to the supervisor and the policy.</p>']
      ],
      q: [['s', 'A clinician is angry that a result is late. How do you answer?', 'Stay calm, acknowledge the urgency, check where the sample is and give a realistic time. Call back with the result, and report the delay so the cause (transport, staffing, analyzer) is reviewed.']]
    },

    'pro-quality-safety': {
      th: [
        ['Quality system words you should know', '<p><b>Internal QC</b> checks each run; <b>external quality assessment</b> (proficiency testing) compares your results with other laboratories; <b>calibration</b> ties the method to a standard; <b>document control</b> keeps SOPs current; <b>audits</b> and <b>corrective and preventive action</b> close the loop. Accreditation standards such as ISO 15189 (and CLIA/CAP in the US) expect all of this to be recorded. For spills and splashes: use the biohazard kit, protective equipment and the correct disinfectant, report the incident and record it.</p>']
      ],
      q: [['s', 'External quality assessment returns an unacceptable result for one analyte. What do you do?', 'Treat it as an investigation: check for clerical error, then analytical causes (calibration, reagent, instrument), review patient results run since the last good check, record a corrective action and repeat the EQA sample or check as required.']]
    },

    'pro-samples': {
      th: [
        ['Rejection and recollection', '<p>Reject when identification is missing or mismatched, the tube or anticoagulant is wrong, the volume is insufficient, the sample is clotted (EDTA, citrate) or seriously hemolyzed for potassium, or when transport time or temperature is outside limits. Always record the reason, tell the sender and request a recollection. When you cannot reject (irreplaceable sample), follow the policy: sender identifies, a supervisor decides and the report carries a comment.</p>']
      ],
      q: [['s', 'The ED phones that a potassium sample is hemolyzed and says it is urgent. What do you do?', 'Explain that the potassium is falsely high, ask for an urgent recollection (or run a whole-blood potassium on a blood-gas sample if available) and document the call. Do not release the hemolyzed result as accurate.']]
    },

    'pro-workload-motivation': {
      th: [
        ['Answering behavioral questions', '<p>Use a simple frame: Situation, Task, Action, Result, and what you learned. Keep the example real and small enough to describe in 60 to 90 seconds. When asked about weaknesses, name a true one and the step you take to manage it. When asked about pressure, show that you prioritize by patient risk, tell the supervisor early and never skip QC or identification to save time.</p>']
      ],
      q: [['s', 'The interviewer says: tell me about a time you disagreed with a colleague.', 'Use the STAR frame: describe the situation and the disagreement, what you did (listened, checked the SOP or evidence, asked the supervisor if needed), the result, and what you learned. Keep it about the process, not the person.']]
    }
  };

  Object.keys(E).forEach(function (id) {
    var t = Lab.tests[id]; if (!t) { console.log('enrich: missing test ' + id); return; }
    var e = E[id];
    (e.th || []).forEach(function (b) { t.theory.push({ h: b[0], html: b[1] }); });
    (e.q || []).forEach(function (x, i) { t.questions.push({ id: id + '-e' + (i + 1), level: LV[x[0]] || 'recall', q: x[1], a: x[2] }); });
  });
})();
