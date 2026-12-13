/* Serology: infectious disease and inflammatory/autoimmune. */
(function () {
var S = Lab.mk('infectious-serology'), F = Lab.mk('inflammatory');

S('immunoassay-principles', 'Serology principles: ELISA, rapid tests, window period', 'How the tests work and why they give false results.',
 [['Test types', '<ul><li><b>Sandwich ELISA:</b> capture antibody binds the antigen, a labelled second antibody gives signal; signal rises with analyte. Used for antigens (HBsAg, HIV p24).</li><li><b>Indirect ELISA:</b> antigen on the plate captures patient antibody, labelled anti-human antibody detects it (HIV antibody, HCV).</li><li><b>Competitive ELISA:</b> signal falls as the analyte rises (anti-HBc total, small molecules).</li><li><b>Lateral flow (rapid test):</b> membrane strip with a test line and control line; results in 15 to 20 minutes. The control line must appear or the test is invalid.</li><li><b>Agglutination (latex):</b> visible clumping (RF, ASO, CRP).</li></ul>'],
  ['Key terms', '<p><b>Sensitivity</b> = true positives found (screening tests need it high). <b>Specificity</b> = true negatives found (confirmatory tests need it high). The <b>window period</b> is the time after infection when the test is still negative. IgM appears first (recent infection); IgG later and persists (past or immune). Reactive screening results need confirmation with a different method.</p>'],
  ['False results', '<ul><li><b>False positive:</b> cross-reactivity, autoimmune disease, pregnancy, recent vaccination, heterophile antibodies, hemolysis or lipemia on some methods.</li><li><b>False negative:</b> window period, immunosuppression, prozone (antibody excess) in agglutination tests, expired kits, poor storage.</li><li>Confirm clinically important results and always run controls.</li></ul>']],
 ['Serum or plasma per kit; avoid gross hemolysis, lipemia and bacterial contamination; do not re-freeze repeatedly.', 'Store kits at the stated temperature; bring to room temperature before use; check expiry and read at the stated time only.', 'Label carefully: results are medico-legal (HIV, hepatitis, syphilis).', 'Handle all specimens as potentially infectious (standard precautions).'],
 [['r', 'What does the control line on a rapid test show?', 'That the test worked; without it the test is invalid.'],
  ['r', 'Which immunoglobulin shows a recent infection?', 'IgM; IgG appears later and persists.'],
  ['r', 'What is the window period?', 'The time between infection and detectable markers, when the test can be falsely negative.'],
  ['s', 'A rapid test line appears only after 40 minutes. How do you report?', 'Invalid: the result must be read within the stated time. Repeat the test.'],
  ['s', 'A very strong agglutination reaction reads negative until the sample is diluted. Name the phenomenon.', 'Prozone effect (antibody excess).']],
 ['immunoassay']);

S('hepatitis-b', 'Hepatitis B markers', 'The marker pattern table is an interview classic.',
 [['Markers', Lab.table(['Marker', 'Meaning'], [['HBsAg', 'Active infection (acute or chronic); first to appear'], ['Anti-HBs', 'Immunity (vaccine or recovery)'], ['Anti-HBc IgM', 'Acute or recent infection'], ['Anti-HBc total/IgG', 'Past or current infection (not vaccine)'], ['HBeAg', 'High infectivity and replication'], ['HBV DNA', 'Viral load; treatment monitoring']])],
  ['Patterns', Lab.table(['Pattern', 'Interpretation'], [['HBsAg +, anti-HBc IgM +', 'Acute infection'], ['HBsAg +, anti-HBc IgG +, IgM −', 'Chronic infection'], ['HBsAg −, anti-HBs +, anti-HBc +', 'Recovered, immune'], ['HBsAg −, anti-HBs +, anti-HBc −', 'Vaccinated'], ['All negative', 'Susceptible'], ['Only anti-HBc +', 'Window period, occult infection or low-level old infection']])],
  ['Notes', '<p>Methods: sandwich/competitive ELISA or chemiluminescent immunoassay. Persistent HBsAg over 6 months means chronic infection. HBV DNA is measured by PCR.</p>']],
 ['Serum or plasma per kit; avoid hemolysis.', 'Needle-stick exposure: HBsAg and anti-HBs of source and exposed person per protocol.', 'Positive results need confirmatory neutralization or repeat on another method; report confidentially.'],
 [['r', 'Which marker is the first to appear in acute hepatitis B?', 'HBsAg.'],
  ['r', 'Which marker shows vaccination only?', 'Anti-HBs positive with anti-HBc negative.'],
  ['s', 'HBsAg negative, anti-HBs positive, anti-HBc total positive. Interpretation?', 'Past infection, now immune and recovered.'],
  ['s', 'HBsAg and anti-HBc IgM both negative but only anti-HBc total positive. What do you consider?', 'Window period of acute infection, remote infection with waned anti-HBs, or occult HBV. Check HBV DNA and repeat.']],
 ['hbv-markers']);

S('hepatitis-a-c', 'Hepatitis A, C (and E) serology', 'Which test confirms active infection.',
 [['Hepatitis A', '<p>Fecal-oral. <b>Anti-HAV IgM</b> = acute infection; <b>anti-HAV IgG</b> = past infection or vaccine. No chronic state.</p>'],
  ['Hepatitis C', '<p>Screen with <b>anti-HCV</b> (EIA). Antibodies stay positive after cure, so a positive screen is followed by <b>HCV RNA</b> (PCR) to show active infection; genotype for treatment. Window period can be 8 to 12 weeks for antibody; RNA is positive sooner.</p>'],
  ['Hepatitis E', '<p>Fecal-oral (and zoonotic): anti-HEV IgM, HEV RNA; dangerous in pregnancy.</p>']],
 ['Serum per kit; hold at 2 to 8 °C; freeze if over 5 days for RNA testing (EDTA plasma for PCR).', 'Avoid contamination of PCR samples.'],
 [['r', 'Which hepatitis A marker means acute infection?', 'Anti-HAV IgM.'],
  ['r', 'Why is anti-HCV not enough to confirm active hepatitis C?', 'Antibodies persist after clearance or cure; HCV RNA shows current infection.'],
  ['s', 'Anti-HCV positive, HCV RNA negative. Interpretation?', 'Resolved or treated infection, or a false-positive antibody screen. Repeat later if there is risk.']],
 ['hbv-markers']);

S('hiv', 'HIV testing', 'Fourth-generation tests, confirmation and the window period.',
 [['Tests', '<p><b>4th-generation Ag/Ab assay</b> detects antibody and p24 antigen; lab window about 18 to 45 days after exposure (CDC). Reactive results are confirmed by an <b>HIV-1/2 differentiation immunoassay</b>, then by <b>HIV RNA (NAT)</b> if discordant. Rapid tests detect antibody and are less sensitive early. <b>CD4 count</b> measures immune status; <b>viral load</b> monitors treatment.</p>'],
  ['Notes', '<p>A single reactive screen is <b>not</b> a diagnosis. Infants of positive mothers need NAT because maternal antibody persists to 18 months. Pre- and post-test counselling and confidentiality apply.</p>']],
 ['Serum or EDTA plasma per kit; strict identification and consent; handle with standard precautions.', 'Viral load: EDTA or PPT plasma separated within hours (RNA is unstable).', 'Do not report a reactive result as positive before confirmation.'],
 [['r', 'What does a 4th-generation HIV test detect?', 'HIV antibodies and p24 antigen.'],
  ['r', 'Why do infants born to HIV-positive mothers need a different test?', 'Maternal antibodies persist, so antibody tests are unreliable; use HIV RNA/DNA (NAT).'],
  ['s', 'A rapid HIV test is reactive. What do you do before reporting?', 'Confirm with the laboratory algorithm (lab Ag/Ab, differentiation assay, NAT) and counsel; do not give a positive diagnosis from a single reactive test.']],
 ['immunoassay']);

S('syphilis', 'Syphilis serology (RPR, VDRL, TPHA)', 'Non-treponemal vs treponemal tests.',
 [['Two test types', Lab.table(['', 'Non-treponemal (RPR, VDRL)', 'Treponemal (TPHA, FTA-ABS, EIA)'], [['Detects', 'Reagin antibodies to cardiolipin', 'Antibodies to <i>Treponema pallidum</i>'], ['Use', 'Screening, titer for treatment response', 'Confirmation'], ['After treatment', 'Titer falls, can become negative', 'Usually stays positive for life'], ['False positives', 'Pregnancy, SLE, TB, viral infections, drug use, aging', 'Rare']])],
  ['Notes', '<p><b>Prozone effect</b> (very high titer reads negative) is resolved by dilution. A common sequence: treponemal EIA first, then RPR; discordant results go to a second treponemal test (TPPA). CSF VDRL for neurosyphilis.</p>']],
 ['Serum; heat-inactivation is not needed for RPR; bring reagents and sample to room temperature.', 'Check expiry and run positive and negative controls with every batch.'],
 [['r', 'Which syphilis test is used to monitor treatment response?', 'Non-treponemal (RPR/VDRL) titer.'],
  ['r', 'Name two causes of a biological false-positive RPR.', 'Pregnancy, SLE, TB, viral infections.'],
  ['s', 'RPR positive 1:2, TPHA negative in a pregnant woman. Interpretation?', 'Likely biological false positive; confirm with another treponemal test and repeat.'],
  ['s', 'Secondary syphilis rash but RPR negative. Why?', 'Prozone effect: dilute the serum and retest.']],
 ['immunoassay']);

S('typhoid-widal', 'Widal test and typhoid diagnosis', 'Why Widal is weak and blood culture is the gold standard.',
 [['What it is', '<p>Widal measures agglutinating antibodies against <i>Salmonella</i> O (somatic) and H (flagellar) antigens. A <b>four-fold rise</b> between paired sera 1 to 2 weeks apart, or a single high titer for the area, supports typhoid.</p>'],
  ['Limitations', '<ul><li>Positive after earlier infection or vaccination; cross-reacts with other infections; not positive in the first week.</li><li><b>Blood culture</b> (first week) or bone marrow culture is the gold standard; stool or urine culture later. Rapid IgM tests exist but are limited.</li></ul>']],
 ['Blood culture before antibiotics when possible: two sets, adequate volume, skin antisepsis.', 'Widal: serum; paired samples 7 to 10 days apart; follow the tube method for titer.'],
 [['r', 'What is the gold standard for typhoid diagnosis?', 'Blood culture (bone marrow culture is most sensitive).'],
  ['r', 'What result pattern supports typhoid on Widal?', 'A four-fold rise in titer between paired samples.'],
  ['s', 'A patient in a typhoid-endemic area has Widal O 1:80 on day 3 of fever. Does it confirm typhoid?', 'No; too early and not specific. Do a blood culture and repeat Widal later.']],
 []);

S('torch-rapid', 'TORCH, dengue and malaria rapid tests', 'IgM vs IgG, avidity, and when rapid tests mislead.',
 [['TORCH', '<p>Toxoplasma, Rubella, CMV, Herpes (and others). <b>IgM</b> suggests recent infection; <b>IgG</b> past infection or immunity. In pregnancy use <b>IgG avidity</b>: low avidity means recent infection (within about 3 to 4 months); high avidity excludes recent infection. A fourfold IgG rise also shows recent infection. Rubella IgG shows immunity.</p>'],
  ['Dengue', '<p>Days 1 to 5: <b>NS1 antigen</b> (and PCR). From about day 5: IgM then IgG. Thrombocytopenia and rising hematocrit signal severity.</p>'],
  ['Malaria', '<p>Gold standard: thick and thin <b>blood films</b> (Giemsa). Rapid tests detect HRP2 (<i>P. falciparum</i>) or pLDH; HRP2 can stay positive after cure and gene deletions cause false negatives. Collect in EDTA; make films within 1 hour.</p>']],
 ['Malaria: collect before antimalarials, EDTA tube, smear promptly; repeat films every 12 to 24 h if negative but suspicion remains.', 'TORCH: serum; paired samples and avidity assays need the same method and lab.'],
 [['r', 'What does low IgG avidity suggest in pregnancy?', 'Recent infection (within about 3 to 4 months).'],
  ['r', 'Which dengue test is best in the first 5 days?', 'NS1 antigen (or PCR).'],
  ['s', 'Malaria rapid test negative but fever, travel and rigors. What next?', 'Thick and thin blood films, repeat every 12 to 24 hours; rapid tests can miss low parasitemia or HRP2-deletion strains.']],
 ['immunoassay']);

F('crp', 'C-reactive protein (CRP)', 'Acute-phase marker: faster than ESR.',
 [['What it is', '<p>CRP is made by the liver in response to IL-6 in inflammation and infection. It rises within 6 to 8 hours, peaks at 36 to 50 hours and falls quickly once the cause is controlled, so it is better than ESR for monitoring. Bacterial infection and tissue injury give higher levels than viral infection.</p>'],
  ['Method and range', '<p>Latex-enhanced immunoturbidimetry. Normal about 8 mg/L (0.8 mg/dL) or below; labs print 5 to 10. <b>hs-CRP</b> (below 1 low, 1 to 3 average, above 3 high risk) is used for cardiovascular risk when the patient is well.</p>'],
  ['Notes', '<p>Very high (above 100 mg/L) suggests bacterial infection or major inflammation. Low in many viral infections and in SLE.</p>']],
 ['Serum or heparin plasma; stable for days; fasting not required.', 'hs-CRP: do not measure during acute illness (repeat after about 2 weeks).'],
 [['r', 'Why is CRP better than ESR for monitoring?', 'It rises and falls within hours to days, while ESR changes slowly.'],
  ['s', 'CRP 180 mg/L in a febrile patient. Which type of infection is more likely?', 'Bacterial infection (or major tissue injury).']],
 []);

F('rf-ccp', 'Rheumatoid factor and anti-CCP', 'Rheumatoid arthritis serology.',
 [['What they are', '<p><b>RF</b> is an autoantibody (usually IgM) against the Fc part of IgG. Detected by latex agglutination or nephelometry. Positive in about 70 to 80% of rheumatoid arthritis but also in Sjögren, hepatitis C, chronic infection, elderly healthy people. <b>Anti-CCP</b> (citrullinated peptide, ELISA) is <b>more specific</b> and can appear years before disease.</p>']],
 ['Serum; avoid lipemia; heat-inactivation is not required.', 'Latex tests: read at the stated time; weak reactions need titration.'],
 [['r', 'Which is more specific for rheumatoid arthritis, RF or anti-CCP?', 'Anti-CCP.'],
  ['s', 'RF is positive in a healthy 75-year-old with no joint symptoms. Interpretation?', 'Low-specificity positive that can occur in the elderly; do not diagnose RA from RF alone.']],
 []);

F('aso', 'ASO (antistreptolysin O)', 'Post-streptococcal disease.',
 [['What it is', '<p>Antibody to streptolysin O from group A streptococcus. Rises about 1 week after infection and peaks at 3 to 5 weeks. Above about 200 IU/mL (age-dependent) supports recent infection; look for a rising titer in paired sera. Used for rheumatic fever and post-streptococcal glomerulonephritis (also anti-DNase B, which is more reliable after skin infection). Latex agglutination or nephelometry.</p>']],
 ['Serum; paired samples 10 to 14 days apart for a rising titer.', 'Treat the first sample as the baseline.'],
 [['r', 'When does ASO peak after streptococcal infection?', 'About 3 to 5 weeks.'],
  ['s', 'Child with glomerulonephritis after impetigo and normal ASO. What other test?', 'Anti-DNase B, which is better after skin infections.']],
 []);

F('ana', 'ANA and autoantibodies', 'Autoimmune screening with patterns and reflex tests.',
 [['What it is', '<p>Antinuclear antibodies are detected by <b>indirect immunofluorescence on HEp-2 cells</b> (reported as titer and pattern) or by EIA. Patterns: homogeneous (dsDNA, histones), speckled (Sm, RNP, SSA/SSB), nucleolar (scleroderma), centromere (limited scleroderma/CREST). A positive ANA is followed by specific tests.</p>' + Lab.table(['Antibody', 'Disease'], [['dsDNA, Sm', 'SLE (dsDNA tracks activity)'], ['SSA/Ro, SSB/La', 'Sjögren, neonatal lupus'], ['Centromere', 'Limited scleroderma'], ['Scl-70', 'Diffuse scleroderma'], ['Jo-1', 'Myositis']])]],
 ['Serum; avoid hemolysis and bacterial contamination; titer reported as 1:40, 1:80, and so on.', 'A titer of 1:80 or higher is clinically meaningful; low titers occur in healthy people.'],
 [['r', 'What substrate is used for ANA by immunofluorescence?', 'HEp-2 cells.'],
  ['r', 'Which antibody is most specific for SLE?', 'Anti-dsDNA (and anti-Sm).'],
  ['s', 'ANA positive at 1:1280 with a centromere pattern. Likely disease?', 'Limited systemic sclerosis (CREST).']],
 []);
})();
