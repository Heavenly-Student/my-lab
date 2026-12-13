/* Segment G14: viral serology and syphilis (immunoassay-principles, hepatitis-b, hepatitis-a-c, hiv, syphilis) as full five-block stories (template C: the agent, the course in time, organ damage, reading the markers, next steps). Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= Immunoassay principles ================= */
  Lab.story('immunoassay-principles', [
    ['Story 1 of 5: The method and how it works',
      P('The structures.', 'An immunoassay is a test built on the way an antibody (a Y-shaped blood protein made by plasma cells) sticks to its antigen (the matching molecule). The test uses a solid surface: the well of a plastic plate, a bead, or a strip of membrane. The antibody or antigen is fixed on it, the patient’s sample is added, and a label (an enzyme that makes colour, a fluorescent dye or a light-making chemical) shows whether binding took place.') +
      P('What it is.', 'The commonest designs:') +
      '<ul><li><b>Sandwich enzyme-linked immunosorbent assay (ELISA):</b> a capture antibody holds the antigen and a labelled second antibody gives signal; signal rises with the amount of analyte (HBsAg, human immunodeficiency virus (HIV) p24).</li><li><b>Indirect ELISA:</b> antigen on the plate captures the patient’s antibody; a labelled anti-human antibody detects it (HIV antibody, hepatitis C antibody).</li><li><b>Competitive ELISA:</b> signal falls as the analyte rises (anti-HBc total, small molecules).</li><li><b>Lateral flow (rapid test):</b> a strip with a test line and a control line; result in 15 to 20 minutes. The control line must appear or the test is invalid.</li><li><b>Agglutination (latex):</b> visible clumping (rheumatoid factor, antistreptolysin O (ASO), C-reactive protein (CRP)).</li></ul>' +
      P('Where the signal begins.', 'The sample meets the fixed partner; unbound material is washed away; the label is added; a reader measures colour, fluorescence or light and compares it with a cut-off (the line between positive and negative).') +
      F([{ t: 'Antibody or antigen fixed', s: 'plate, bead or strip', c: 'b' }, { t: 'Sample added', s: 'binds the partner', c: 'h' }, { t: 'Wash and add label', s: 'enzyme or dye', c: 'h' },
         { t: 'Signal read', s: 'against cut-off', c: 'h' }, { t: 'Positive screen', s: 'confirm another way', c: 'w' }, { t: 'Report with controls', s: 'valid run only', c: 'h' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'After an infection starts, the test is negative for a while: the window period (the time when the infection is present but the test cannot see it). Antigen and nucleic acid show first, immunoglobulin M (IgM) comes next and signals recent infection, and immunoglobulin G (IgG) comes later and usually stays (past infection or immunity). Tests of newer generation catch more in the window.') +
      P('Key terms.', 'Sensitivity is the share of infected people the test finds; screening tests need it high. Specificity is the share of uninfected people the test calls negative; confirmatory tests need it high. A reactive screen needs confirmation with a different method.') +
      P('Worked value.', 'With sensitivity 99% and specificity 99% and a prevalence of 0.1% (100 infected in 100,000 people): 99 true positives, 999 false positives, so the positive predictive value (PPV, the share of positives that are truly infected) is 99 ÷ (99 + 999) = about 9%. That is why a reactive screen is never a diagnosis on its own.')],
    ['Story 3 of 5: What goes wrong',
      P('Result chain.', 'An error in the sample, kit or run → a false result → a wrong decision (a missed infection, a wrongly labelled person, an unneeded treatment) → harm and loss of trust. Because a false result carries such cost, every run needs controls, and results with consequences need confirmation.') +
      P('Organs and tests affected.', 'The method itself harms no organ; its misuse harms the patient. The effects on the person are the infection missed or wrongly assigned: liver (hepatitis B and C), the immune system (HIV), unborn baby (syphilis).')],
    ['Story 4 of 5: Reading the markers',
      T(['Problem', 'Causes', 'What to do'], [
        ['False positive', 'Cross-reactivity, autoimmune disease, pregnancy, recent vaccination, heterophile antibodies (human antibodies that bind the assay’s animal antibodies), hemolysis or lipemia on some methods', 'Repeat; confirm with a different method'],
        ['False negative', 'Window period, immunosuppression, prozone (so much antibody that it blocks the clumping in agglutination tests), expired or badly stored kits', 'Repeat later; use a more sensitive generation; check controls and kit storage'],
        ['Invalid rapid test', 'No control line', 'Repeat with a new device'],
        ['Discordant results', 'Different methods disagree', 'A third, different method']])],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Choose a sensitive test for screening and a specific one for confirmation; run controls with every batch; follow the kit insert for sample, timing and cut-off.') +
      P('Limits.', 'A negative screen in the window period does not exclude infection: repeat. A reactive screen is not a diagnosis.') +
      P('Neighbours.', 'HIV, hepatitis B and C, syphilis, rheumatoid factor, ASO. Relations: ' + R('screen-then-confirm', 'immunoassay-principles', 'screen then confirm') + ', ' + R('igm-igg-timing', 'immunoassay-principles', 'IgM, IgG and timing') + '.') +
      P('Recap.', 'Fixed partner → sample binds → wash → label → signal versus cut-off.<ol><li>Sandwich for antigen, indirect for antibody, competitive for small molecules.</li><li>IgM means recent; IgG means past or immune.</li><li>Reactive screen: confirm with a different method.</li></ol><b>Trap:</b> forgetting that a low-prevalence population gives mostly false positives.')],
  ], [
    ['c', 'A screening test has sensitivity 99% and specificity 99%. In 100,000 people with 0.1% prevalence, what is the positive predictive value?', '100 infected: 99 true positives. 99,900 uninfected: 999 false positives. PPV = 99 ÷ (99 + 999) = about 9%. A reactive screen needs confirmation.'],
    ['t', 'A rapid test shows a line at the test position but no control line. What do you report?', 'The test is invalid. Repeat with a new device; never report a result when the control line is absent.'],
    ['s', 'An agglutination test for antibody is negative in a patient with a very high titer on another method. What explains this?', 'The prozone effect: antibody excess blocks the lattice that makes clumps. Dilute the sample and repeat.']
  ]);

  /* ================= Hepatitis B ================= */
  Lab.story('hepatitis-b', [
    ['Story 1 of 5: The agent and how it spreads',
      P('The structures.', 'The liver (a large organ under the right ribs; its cells are hepatocytes) is where hepatitis B virus (HBV) grows. HBV is a small DNA virus about 42 nm across. Its outer envelope carries the surface antigen (HBsAg); inside is the core (with core antigen, anti-HBc target), the e antigen (HBeAg, a marker of high replication) and the viral DNA.') +
      P('What each marker is.', '<ul><li><b>HBsAg:</b> the envelope; present in active infection, acute or chronic; first to appear.</li><li><b>Anti-HBs:</b> antibody to the envelope; immunity (vaccine or recovery).</li><li><b>Anti-HBc IgM:</b> antibody to the core, recent infection; <b>anti-HBc total or IgG:</b> past or current infection (not from vaccine).</li><li><b>HBeAg:</b> high infectivity and replication.</li><li><b>HBV DNA:</b> the viral load, measured by polymerase chain reaction (PCR, a copying method for DNA).</li></ul>') +
      P('Entry and spread.', 'Through blood, sex and from mother to baby. The virus travels in blood to hepatocytes. The virus itself harms little; the immune response against infected cells causes the damage.') +
      F([{ t: 'Blood, sex, birth', s: 'exposure', c: 'b' }, { t: 'Virus enters liver cells', s: 'hepatocytes', c: 'h' }, { t: 'HBsAg in blood', s: 'about 4 weeks', c: 'h' },
         { t: 'Immune attack', s: 'liver enzymes up, jaundice', c: 'w' }, { t: 'Cleared: anti-HBs', s: 'immunity', c: 'h' }, { t: 'Persists: chronic', s: 'cirrhosis, liver cancer', c: 'w' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'HBsAg appears about 4 weeks after exposure (range roughly 1 to 9 weeks), before symptoms. Anti-HBc IgM appears with illness. In acute infection that is clearing there is a window period: HBsAg has gone, anti-HBs has not yet appeared, and only anti-HBc IgM is positive. Recovery means HBsAg negative with anti-HBs and anti-HBc total positive. HBsAg that persists for over 6 months means chronic infection. Anti-HBs of 10 mIU/mL or more is generally taken as protective after vaccination.') +
      P('Chance of chronic infection.', 'About 90% of infected newborns, about 25 to 50% of young children and under 5% of healthy adults become chronic.')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'Infected liver cells are attacked → hepatitis (liver inflammation) → alanine aminotransferase (ALT) and aspartate aminotransferase (AST) rise, bilirubin rises (jaundice) and in severe cases the international normalized ratio (INR) rises (a failing liver stops making clotting factors). Over decades chronic infection → fibrosis (scarring) → cirrhosis (a hard, nodular liver) → hepatocellular carcinoma (HCC, liver cancer; also possible without cirrhosis) and liver failure.') +
      P('Special risk.', 'Chemotherapy and rituximab (a drug that removes B cells) can reactivate HBV in HBsAg-positive and in anti-HBc-positive patients, so screen with HBsAg, anti-HBc total and anti-HBs before immunosuppression.')],
    ['Story 4 of 5: Reading the markers',
      T(['Pattern', 'Interpretation'], [
        ['HBsAg positive, anti-HBc IgM positive', 'Acute infection'],
        ['HBsAg positive, anti-HBc IgG positive, IgM negative', 'Chronic infection'],
        ['HBsAg negative, anti-HBs positive, anti-HBc positive', 'Recovered, immune'],
        ['HBsAg negative, anti-HBs positive, anti-HBc negative', 'Vaccinated'],
        ['All negative', 'Susceptible'],
        ['Only anti-HBc positive', 'Window period, occult infection (HBsAg negative, DNA positive) or old infection with waning anti-HBs; a false positive; or passive maternal antibody in an infant']]) +
      P('Chronic phases (HBsAg over 6 months).', 'Immune tolerant (HBeAg positive, very high DNA, normal ALT), immune active (high DNA, raised ALT), inactive carrier (HBeAg negative, anti-HBe positive, low DNA, normal ALT) and HBeAg-negative hepatitis (low HBeAg but DNA and ALT up). Methods: sandwich or competitive enzyme-linked immunosorbent assay (ELISA), or chemiluminescent immunoassay (light-based).')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Screen with HBsAg, anti-HBc total and anti-HBs: before immunosuppression, in pregnancy, in blood donors and in contacts. Vaccinate those with all markers negative. In chronic infection follow ALT and HBV DNA, and arrange liver ultrasound for HCC surveillance every 6 months in people at risk.') +
      P('Newborn of a mother with HBsAg.', 'Give vaccine and hepatitis B immune globulin (HBIG) within 12 hours of birth.') +
      P('Neighbours.', 'ALT and AST, bilirubin, INR, hepatitis C and A tests, human immunodeficiency virus (HIV) tests. Relations: ' + R('hepatitis-markers-together', 'hepatitis-b', 'viral hepatitis markers') + ', ' + R('igm-igg-timing', 'hepatitis-b', 'IgM, IgG and timing') + ', ' + R('pregnancy-hcg-and-screening', 'hepatitis-b', 'pregnancy blood tests') + '.') +
      P('Recap.', 'Exposure → HBsAg at about 4 weeks → clearance with anti-HBs or persistence over 6 months.<ol><li>HBsAg positive with anti-HBc IgM: acute infection.</li><li>HBsAg positive over 6 months: chronic; check DNA and ALT.</li><li>Anti-HBs alone: vaccinated.</li></ol><b>Trap:</b> an isolated anti-HBc is not immunity; think of window, occult infection and old infection.')],
  ], [
    ['s', 'A patient has HBsAg negative, anti-HBs positive, anti-HBc total positive. What is the status?', 'Recovered, immune: past infection that cleared. A vaccinated person would have anti-HBs alone, with anti-HBc negative.'],
    ['s', 'Before rituximab, a patient is HBsAg negative but anti-HBc total positive. What is the risk and the step?', 'Reactivation of HBV is possible in anti-HBc-positive patients under immunosuppression. Check HBV DNA and ALT, and start antiviral prophylaxis per local protocol.'],
    ['t', 'HBsAg positive for 8 months, HBeAg negative, DNA low, ALT normal. Which phase?', 'Inactive carrier (chronic HBV infection with low replication). Continue monitoring ALT and DNA, and surveillance for liver cancer as indicated.']
  ]);

  /* ================= Hepatitis A, C and E ================= */
  Lab.story('hepatitis-a-c', [
    ['Story 1 of 5: The agent and how it spreads',
      P('The structures.', 'The liver (a large organ under the right ribs; its cells are hepatocytes) is infected by several unrelated viruses, all with ribonucleic acid (RNA) as the genetic material: hepatitis A virus (HAV), hepatitis C virus (HCV) and hepatitis E virus (HEV).') +
      P('What each is.', '<ul><li><b>HAV:</b> spread by the fecal-oral route (contaminated food and water); acute only, no chronic state.</li><li><b>HCV:</b> spread by blood (shared needles, unscreened transfusion); often becomes chronic.</li><li><b>HEV:</b> spread by the fecal-oral route and from animals; dangerous in pregnancy.</li></ul>') +
      P('Markers.', 'Anti-HAV IgM (acute infection) and IgG (past infection or vaccine). Anti-HCV (antibody screen by enzyme immunoassay (EIA)) and HCV RNA (active infection). Anti-HEV IgM and HEV RNA.') +
      F([{ t: 'Food, water or blood', s: 'exposure', c: 'b' }, { t: 'Virus in liver cells', s: 'hepatocytes', c: 'h' }, { t: 'RNA positive first', s: 'antibody weeks later', c: 'h' },
         { t: 'Jaundice or silent', s: 'liver enzymes up', c: 'w' }, { t: 'Recovered or chronic', s: 'HCV chronic often', c: 'w' }, { t: 'Cirrhosis, liver cancer', s: 'HCV, after years', c: 'w' }], 3)],
    ['Story 2 of 5: The course in time',
      P('HAV.', 'Anti-HAV IgM appears with symptoms and stays positive for several months; vaccine gives IgG only. No chronic state.') +
      P('HCV.', 'RNA is detectable 1 to 2 weeks after exposure, antibody only after about 8 to 12 weeks, so acute infection can be antibody-negative: send RNA. About 15 to 25% of people clear the virus spontaneously (antibody positive, RNA negative); the rest become chronic. Cure after treatment is a sustained virologic response (SVR: RNA undetectable 12 weeks after finishing). Antibody never protects, so reinfection is possible and is found by RNA.') +
      P('HEV.', 'Genotypes 1 and 2 are water-borne with severe disease in pregnancy; genotype 3 is zoonotic (from animals) and can become chronic in transplant recipients (use RNA, since antibody may be absent).')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'Infected liver cells → hepatitis → alanine aminotransferase (ALT) rises, bilirubin rises, jaundice. HAV and HEV usually resolve; HEV in pregnancy can cause liver failure. Chronic HCV over decades → fibrosis → cirrhosis → hepatocellular carcinoma (liver cancer). Outside the liver: cryoglobulinemia (proteins that clump in the cold, with purpura, kidney disease and low complement).') +
      P('Results that change.', 'ALT and aspartate aminotransferase (AST), bilirubin, albumin and the international normalized ratio (INR) in severe disease; platelets fall in cirrhosis.')],
    ['Story 4 of 5: Reading the markers',
      T(['Result', 'Meaning'], [
        ['Anti-HAV IgM positive', 'Acute hepatitis A'],
        ['Anti-HAV IgG positive only', 'Past infection or vaccine'],
        ['Anti-HCV positive, HCV RNA positive', 'Active HCV infection (acute or chronic)'],
        ['Anti-HCV positive, HCV RNA negative', 'Cleared or cured infection (or a false-positive screen)'],
        ['Anti-HCV negative, HCV RNA positive', 'Acute infection before antibody appears, or an immunosuppressed or dialysis patient']]) +
      P('False results.', 'Dialysis and immunosuppressed patients may have false-negative HCV antibody: test RNA. In the laboratory, a reactive HCV screen is confirmed by RNA, and both results are reported.')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Anti-HAV IgM for an acute hepatitis picture; screen with anti-HCV and confirm with RNA; test HCV genotype for treatment choice; send HEV RNA in transplant patients and in pregnancy with hepatitis.') +
      P('Neighbours.', 'Hepatitis B tests, ALT and AST, bilirubin, HIV (shared routes with HCV). Relations: ' + R('hepatitis-markers-together', 'hepatitis-a-c', 'viral hepatitis markers') + ', ' + R('screen-then-confirm', 'hepatitis-a-c', 'screen then confirm') + '.') +
      P('Recap.', 'Route → virus in liver → markers by stage.<ol><li>HAV: IgM for acute; IgG means immunity.</li><li>HCV: antibody screen, then RNA to prove active infection.</li><li>Acute HCV can be antibody-negative: send RNA.</li></ol><b>Trap:</b> calling HCV active on antibody alone; antibody stays after cure.')],
  ], [
    ['s', 'A patient has jaundice 1 week after a needle-stick; anti-HCV is negative. How can acute HCV still be present?', 'Antibody appears only after about 8 to 12 weeks; send HCV RNA, which is detectable within 1 to 2 weeks.'],
    ['t', 'A man treated for HCV 6 months ago has anti-HCV positive. Is he still infected?', 'Not necessarily. Antibody stays positive after cure. Test HCV RNA: undetectable 12 weeks after treatment is an SVR (cure).'],
    ['s', 'A traveller has acute hepatitis with anti-HAV IgM positive and IgG positive. Which matters?', 'IgM positive means acute hepatitis A (IgG appears early and stays for life). There is no chronic state; advise rest, hygiene and notify as required.']
  ]);

  /* ================= HIV ================= */
  Lab.story('hiv', [
    ['Story 1 of 5: The agent and how it spreads',
      P('The structures.', 'Human immunodeficiency virus (HIV) is a retrovirus (an RNA virus that copies itself into DNA with the enzyme reverse transcriptase). It has an envelope, a protein capsid (the shell, with the p24 antigen) and two copies of RNA. It infects cells that carry cluster of differentiation 4 (CD4): T helper cells (immune directors, a lymphocyte type), and also macrophages.') +
      P('What each marker is.', '<ul><li><b>HIV RNA:</b> viral load, first marker in blood.</li><li><b>p24 antigen:</b> capsid protein, appears before antibody.</li><li><b>Antibody (IgM then IgG):</b> appears last.</li><li><b>CD4 count:</b> immune status.</li></ul>') +
      P('Entry and spread.', 'By sex, blood and from mother to child. The virus enters CD4 cells in lymph nodes and gut, and multiplies.') +
      F([{ t: 'Sex, blood, birth', s: 'exposure', c: 'b' }, { t: 'Virus infects CD4 cells', s: 'lymph nodes, gut', c: 'h' }, { t: 'RNA then p24', s: 'then antibody', c: 'h' },
         { t: 'CD4 cells fall', s: 'over years', c: 'w' }, { t: 'Immune failure', s: 'opportunistic infections', c: 'w' }, { t: 'Treatment', s: 'viral load undetectable', c: 'h' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'Window periods after exposure (United States Centers for Disease Control and Prevention (CDC)): nucleic acid test (NAT) 10 to 33 days, laboratory antigen and antibody test 18 to 45 days, antibody-only tests 23 to 90 days. Antiretroviral drugs taken for prevention can lengthen these windows. Acute illness (fever, rash, sore throat, swollen glands) can appear about 2 to 4 weeks after infection.') +
      P('Phases.', '<ol><li>Acute infection: very high viral load, CD4 count dips.</li><li>Chronic phase: years of slow CD4 decline without symptoms.</li><li>Advanced disease: CD4 below 200 per µL, opportunistic infections (infections that harm only when immunity is weak); this stage is acquired immunodeficiency syndrome (AIDS).</li></ol>')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'CD4 loss → weak help for B and killer T cells → infections of lung (pneumocystis pneumonia), brain (toxoplasmosis), gut (cryptosporidiosis), mouth and gullet (candida) and tuberculosis; cancers such as Kaposi sarcoma and lymphoma; kidney, heart and nerve effects.') +
      P('Results that change.', 'CD4 count (ABIM 530 to 1,570 per µL) falls, viral load rises, lymphocytes, hemoglobin and platelets fall, antibodies rise (high globulins).')],
    ['Story 4 of 5: Reading the markers',
      T(['Step', 'Result', 'Meaning'], [
        ['Fourth-generation antigen and antibody screen', 'Reactive', 'Continue; not a diagnosis'],
        ['HIV-1 and HIV-2 antibody differentiation assay', 'Positive', 'Established HIV infection'],
        ['Differentiation negative or indeterminate, HIV-1 NAT positive', 'Acute HIV-1 infection', 'Start care at once'],
        ['Differentiation negative, NAT negative', 'False-positive screen', 'No infection']]) +
      P('Rapid tests.', 'Rapid tests detect antibody and are less sensitive early. Infants of positive mothers need NAT because maternal antibody persists to 18 months.')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Screen with a fourth-generation assay, follow the algorithm to confirm, then start antiretroviral therapy (ART, a combination of drugs). Monitor CD4 and viral load. An exposed health worker needs a baseline test, follow-up and, if indicated, post-exposure prophylaxis (PEP) started within 72 hours.') +
      P('Limits.', 'A single reactive screen is not a diagnosis. Pre- and post-test counselling and confidentiality apply.') +
      P('Neighbours.', 'CD4 count, viral load, hepatitis B and C, syphilis. Relations: ' + R('screen-then-confirm', 'hiv', 'screen then confirm') + ', ' + R('lymphocyte-subsets-and-immunity', 'hiv', 'which arm of immunity is missing') + '.') +
      P('Recap.', 'Exposure → CD4 cells infected → RNA, p24 and antibody in order → CD4 falls.<ol><li>Reactive screen: run the differentiation assay and NAT if needed.</li><li>Infant of an HIV-positive mother: NAT, not antibody.</li><li>CD4 below 200: opportunistic infection risk.</li></ol><b>Trap:</b> diagnosing HIV from one reactive screen.')],
  ], [
    ['s', 'A patient has a reactive fourth-generation screen, a negative differentiation assay and a positive HIV-1 NAT. Interpretation?', 'Acute HIV-1 infection (antigen and RNA present, antibody not yet). Start care and repeat antibody testing.'],
    ['t', 'A 6-month-old of an HIV-positive mother is antibody positive. Does that show infection?', 'Not necessarily; maternal IgG persists up to 18 months. Test with NAT (HIV RNA or DNA).'],
    ['s', 'A nurse has a needle-stick from an HIV-positive patient. What is done and when?', 'Baseline HIV test, then post-exposure prophylaxis started as soon as possible and within 72 hours, with follow-up testing.']
  ]);

  /* ================= Syphilis ================= */
  Lab.story('syphilis', [
    ['Story 1 of 5: The agent and how it spreads',
      P('The structures.', 'Treponema pallidum is a spirochete (a thin, spiral-shaped bacterium about 5 to 20 µm long). It cannot be seen on Gram stain or grown on ordinary culture, so it is seen by dark-field microscopy (a special microscope for living spirals) or found by antibody tests.') +
      P('What each marker is.', 'Non-treponemal tests (rapid plasma reagin (RPR) and Venereal Disease Research Laboratory (VDRL)) detect reagin (antibody to cardiolipin, a fat released from damaged cells and the bacterium). Treponemal tests (enzyme immunoassay (EIA), Treponema pallidum hemagglutination assay (TPHA), particle agglutination) detect antibody to the bacterium itself.') +
      P('Entry and spread.', 'Through sex (skin and mucosa), from mother to baby across the placenta, and rarely by blood. The bacteria spread in blood to many organs.') +
      F([{ t: 'Sex or birth', s: 'exposure', c: 'b' }, { t: 'Painless sore (chancre)', s: 'about 3 weeks', c: 'h' }, { t: 'Spread in blood', s: 'rash, glands', c: 'h' },
         { t: 'Latent', s: 'no signs, serology positive', c: 'h' }, { t: 'Tertiary', s: 'aorta, brain, skin', c: 'w' }, { t: 'Congenital', s: 'baby infected in womb', c: 'w' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Stages.', '<ul><li><b>Primary:</b> painless chancre (ulcer) about 3 weeks after exposure (range 10 to 90 days); RPR can still be negative, so use a treponemal test too.</li><li><b>Secondary:</b> rash including palms and soles, condylomata lata (flat wart-like lesions), 4 to 10 weeks after the chancre; RPR is usually high (a very high titer can read negative: prozone, solved by dilution).</li><li><b>Latent:</b> no signs, positive serology.</li><li><b>Tertiary:</b> gummas (soft tissue lumps), aortitis (aorta inflammation).</li><li><b>Neurosyphilis</b> can occur at any stage (cerebrospinal fluid (CSF) VDRL is specific but not sensitive).</li></ul>')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'Skin and glands in early disease; later aorta (aneurysm), brain and spinal cord (neurosyphilis), bone and skin (gummas). In pregnancy the bacteria cross the placenta → stillbirth, preterm birth, or a baby with rash, bone changes, liver and spleen enlargement and later deafness and tooth changes (congenital syphilis).') +
      P('Results that change.', 'RPR titer, treponemal result; in neurosyphilis CSF cells, protein and VDRL; liver tests in secondary or congenital disease.')],
    ['Story 4 of 5: Reading the markers',
      T(['', 'Non-treponemal (RPR, VDRL)', 'Treponemal (TPHA, EIA)'], [
        ['Detects', 'Reagin antibodies to cardiolipin', 'Antibodies to Treponema pallidum'],
        ['Use', 'Screening; titer for treatment response', 'Confirmation'],
        ['After treatment', 'Titer falls, can become negative', 'Usually stays positive for life'],
        ['False positives', 'Pregnancy, lupus, tuberculosis, viral infections, drug use, aging', 'Rare']]) +
      T(['Results', 'Meaning and next step'], [
        ['EIA positive, RPR positive', 'Syphilis (current or treated); stage clinically; the titer is the baseline'],
        ['EIA positive, RPR negative', 'Do a second treponemal test (a particle agglutination test): positive means past, treated, or very early or late disease; negative means a false-positive EIA'],
        ['EIA negative, RPR positive', 'Probably a biological false positive (pregnancy, lupus, antiphospholipid syndrome, tuberculosis, viral infection); repeat if early syphilis is suspected']])],
    ['Story 5 of 5: Next steps',
      P('Use.', 'A common sequence: treponemal EIA first, then RPR; discordant results go to a second treponemal test. A change of two dilutions (fourfold, for example 1:8 to 1:32) is significant. After treatment of early syphilis, titers should fall at least fourfold by about 12 months. In pregnancy, screen at the first visit; in the newborn, compare the infant’s titer with the mother’s because maternal IgG crosses the placenta.') +
      P('Neighbours.', 'Human immunodeficiency virus (HIV) and hepatitis tests (shared routes), CSF tests. Relations: ' + R('screen-then-confirm', 'syphilis', 'screen then confirm') + ', ' + R('pregnancy-hcg-and-screening', 'syphilis', 'pregnancy blood tests') + '.') +
      P('Recap.', 'Spiral bacterium → chancre → rash → latent → late disease.<ol><li>Primary stage: RPR may be negative; use a treponemal test.</li><li>Treponemal positive and RPR negative: do a second treponemal test.</li><li>Follow treatment by RPR titer (fourfold fall).</li></ol><b>Trap:</b> reading a very high titer negative because of prozone.')],
  ], [
    ['s', 'A patient has a painless genital ulcer; RPR is negative. Does it exclude syphilis?', 'No. RPR can be negative in primary syphilis. Use a treponemal test (EIA or TPHA) and dark-field microscopy if available; repeat RPR in 2 to 4 weeks.'],
    ['t', 'A pregnant woman has a positive treponemal EIA and a negative RPR. What is the next step?', 'Do a second, different treponemal test: positive means past, treated or very early or late disease; negative means a false-positive EIA.'],
    ['t', 'A secondary syphilis patient with a typical rash has a negative RPR. What explains it?', 'The prozone effect: a very high titer reads negative. Dilute the serum and repeat the RPR.']
  ]);
})();
