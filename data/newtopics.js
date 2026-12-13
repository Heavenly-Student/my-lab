/* New tests: stool analysis, blood cultures, H. pylori, dengue, bleeding time, procalcitonin, semen analysis, temperature and fluid regulation; plus small additions to existing tests. Standard teaching; kits and cut-offs vary, use your lab's SOP. */
(function () {
  var M = Lab.registry.filter(function (c) { return c.id === 'micro'; })[0];
  if (M) M.sections.push({ id: 'blood-stool', title: 'Blood cultures, stool and H. pylori', blurb: 'Blood culture collection and contaminants, stool analysis and occult blood, H. pylori tests.' });
  var T = Lab.table, L = ['<ul>', '</ul>'];
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  Lab.mk('blood-stool')('blood-culture', 'Blood cultures', 'Finding bacteria or yeast in the blood: how to collect, how to read a positive, and what is a contaminant.', [
    ['Why and when', '<p>Ordered for suspected bacteremia or sepsis, fever with shock, endocarditis, and fever in the immunocompromised. Draw <b>before antibiotics</b> whenever possible. A culture is a living test: one careless touch can grow skin bacteria and mislead the team.</p>'],
    ['Collection', ul(['<b>Two to three sets</b>, each from a <b>separate venipuncture site</b>. A set is one aerobic and one anaerobic bottle.', 'Adults: about 8 to 10 mL per bottle (about 20 mL a set). Volume matters: more blood gives more yield. Children get less, by weight.', 'Skin: alcohol plus chlorhexidine (or iodine), then <b>let it dry</b>. Wipe each bottle top with alcohol. Do not touch the site again.', 'Draw from a fresh stick, not from an existing line, unless a line infection is suspected (then a paired line and peripheral draw is used).', 'With a butterfly, many labs fill the aerobic bottle first (air in the tubing); follow your SOP. Culture bottles come first in the order of draw.', 'Label with site, time and patient. Send at room temperature, do not refrigerate.'])],
    ['Reading the result', T(['Finding', 'Usually means'], [['Staphylococcus aureus, Candida, Gram-negative rods, Streptococcus pneumoniae', 'True infection, even in one bottle'], ['Coagulase-negative staphylococci, Corynebacterium, Bacillus, Cutibacterium in <b>one</b> set only', 'Probable skin contaminant'], ['Same skin organism in two or more separate sets', 'May be real (line, prosthesis, endocarditis)']]) + '<p>A bottle flagged positive by the analyzer goes straight to Gram stain, subculture, rapid ID and susceptibility. Phone the Gram stain result: it is a critical value. Incubation is usually up to 5 days.</p>']
  ], ['Bottles are collected first in the order of draw, at room temperature, never refrigerated.', 'Check that bottle caps are intact and not expired, and label before leaving the patient.'], [
    ['r', 'How many sets of blood cultures and from where?', 'Two to three sets, each from a separate venipuncture site, each with an aerobic and an anaerobic bottle.'],
    ['t', 'Why must skin antiseptic dry before the needle goes in?', 'Wet antiseptic has not killed the skin bacteria yet. It also can be carried into the bottle and give a false growth.'],
    ['s', 'Coagulase-negative staphylococci grow in one of four bottles. Your comment?', 'Likely a skin contaminant. Report it as probable contamination and suggest correlating with the clinical picture; repeat if the patient looks septic.'],
    ['s', 'Staphylococcus aureus grows in only one bottle. Is it a contaminant?', 'No. S. aureus is treated as a true pathogen even in a single bottle.'],
    ['r', 'Why draw before antibiotics?', 'Antibiotics in the blood suppress growth and cause false-negative cultures. Resin bottles help but do not replace early draws.'],
    ['t', 'A bottle flags positive overnight. What do you do first?', 'Gram stain directly from the bottle, phone the result as a critical value, then subculture and identification with susceptibility.'],
    ['r', 'Why is blood volume important?', 'Bacteria can be few per mL. More blood per bottle raises the chance of catching them.']
  ]);

  Lab.mk('blood-stool')('stool-analysis', 'Stool analysis and occult blood', 'Appearance, occult blood (guaiac versus FIT), ova and parasites, culture, C. difficile and markers.', [
    ['What the stool looks like', T(['Finding', 'Points to'], [['Black, tarry, foul (melena)', 'Upper GI bleeding; also iron or bismuth'], ['Bright red blood on or in stool', 'Lower GI bleeding, hemorrhoids'], ['Pale, clay-coloured, greasy, floating', 'Bile duct obstruction (no bilirubin) or fat malabsorption'], ['Watery, large volume', 'Infection or secretory diarrhea'], ['Blood and mucus', 'Dysentery (Shigella, amoeba) or inflammatory bowel disease']])],
    ['Tests on stool', T(['Test', 'Notes'], [['Occult blood, guaiac (gFOBT)', 'Peroxidase-like heme turns the paper blue. False positive: red meat, raw vegetables, some drugs. False negative: vitamin C in large doses. Diet rules apply.'], ['Occult blood, FIT', 'Antibody to human globin. No diet limits. Mostly lower GI; upper bleeds are digested.'], ['Ova and parasites', 'Three specimens on different days, or in preservative (formalin, PVA). Trophozoites die quickly in warm, unpreserved stool.'], ['Culture', 'Salmonella, Shigella, Campylobacter, E. coli O157. Only for diarrheal stool.'], ['C. difficile', 'Test only unformed stool (toxin, GDH or PCR). Do not test formed stool or give a test of cure.'], ['Calprotectin', 'Raised in inflammatory bowel disease; helps separate it from irritable bowel.'], ['Elastase', 'Low in pancreatic insufficiency.'], ['Fat (Sudan stain or 72-hour)', 'Raised in steatorrhea.']])]
  ], ['Clean, dry, wide-mouth container. No urine, water or toilet-bowl contamination.', 'Do not use barium, mineral oil or antidiarrheals in the days before an ova and parasite test.', 'Unpreserved liquid stool for parasites must reach the lab within about an hour.', 'Label with date and time. Treat every stool as infectious.'], [
    ['r', 'Black tarry stool: what is the likely source?', 'Upper GI bleeding (melena). Iron and bismuth also darken stool.'],
    ['r', 'Why does an obstructed bile duct give pale stool?', 'No bilirubin reaches the gut, so no stercobilin colours the stool.'],
    ['t', 'Difference between guaiac and FIT?', 'Guaiac detects the heme peroxidase activity and is affected by diet and vitamin C. FIT uses antibody against human globin, needs no diet and misses upper GI blood because globin is digested.'],
    ['s', 'A formed stool arrives for C. difficile. What do you do?', 'Reject or query it: testing is for unformed stool only. Formed stool means a positive would often be carriage, not disease.'],
    ['r', 'Why are three ova and parasite samples on different days sent?', 'Parasites shed intermittently, so one sample can miss them.'],
    ['t', 'Why must unpreserved stool for parasites be examined quickly?', 'Motile trophozoites degrade within an hour; preservatives keep cysts and trophozoites recognisable.'],
    ['s', 'Calprotectin is high in a young adult with diarrhea. What does it suggest?', 'Intestinal inflammation, such as inflammatory bowel disease, rather than irritable bowel syndrome. Needs endoscopy to confirm.']
  ]);

  Lab.mk('blood-stool')('h-pylori', 'Helicobacter pylori tests', 'Urea breath test, stool antigen, serology and biopsy tests, with the drug rules that cause false negatives.', [
    ['Why it matters', '<p>H. pylori is a spiral Gram-negative rod that lives under the stomach mucus. It causes chronic gastritis and peptic ulcer, and raises the risk of gastric cancer and MALT lymphoma. Its enzyme <b>urease</b> splits urea into ammonia and CO2, which neutralises acid. Most tests exploit that.</p>'],
    ['Which test', T(['Test', 'Principle', 'Note'], [['Urea breath test (13C or 14C)', 'Patient drinks labelled urea; urease releases labelled CO2 in the breath', 'Active infection and test of cure'], ['Stool antigen', 'Antigen in stool by immunoassay', 'Active infection and test of cure'], ['Serology IgG', 'Antibody in blood', 'Cannot tell active from past; not for test of cure'], ['Rapid urease test, histology, culture', 'On a stomach biopsy at endoscopy', 'Culture allows susceptibility']])]
  ], ['Stop proton pump inhibitors at least 2 weeks before a breath or stool test, and antibiotics and bismuth about 4 weeks, or false negatives occur.', 'Test of cure is done at least 4 weeks after treatment.'], [
    ['r', 'What enzyme do the breath and rapid urease tests detect?', 'Urease, made by H. pylori. It splits urea into ammonia and CO2.'],
    ['s', 'A patient on omeprazole has a negative breath test. Is it reliable?', 'No. Proton pump inhibitors suppress the bacteria and can give false negatives. Stop them about 2 weeks and repeat.'],
    ['t', 'Why is serology not used after treatment?', 'IgG stays positive for months to years after the bacteria are gone, so it cannot show cure.'],
    ['r', 'Two non-invasive tests that show active infection?', 'Urea breath test and stool antigen.'],
    ['r', 'When is the test of cure done?', 'At least 4 weeks after treatment, with acid suppressants stopped for 2 weeks first.'],
    ['t', 'Which test gives antibiotic susceptibility?', 'Culture of a gastric biopsy at endoscopy.']
  ]);

  Lab.mk('infectious-serology')('dengue', 'Dengue tests', 'NS1, PCR, IgM and IgG by day of illness; the blood count clues and secondary infection.', [
    ['The disease', '<p>Dengue is an RNA flavivirus (four serotypes) spread by Aedes mosquitoes. Fever lasts 2 to 7 days. Danger comes at <b>defervescence</b> (about day 3 to 7), when plasma can leak: rising hematocrit, falling platelets, shock. A second infection with a different serotype raises the risk of severe disease.</p>'],
    ['Which test, which day', T(['Day of illness', 'Best test', 'Notes'], [['Days 1 to 5', 'NS1 antigen, or RT-PCR', 'Virus and antigen in blood; negative later'], ['From about day 5', 'IgM', 'Stays for a few months'], ['Later or secondary infection', 'IgG', 'Primary: rises late. Secondary: rises fast and high (within 1 to 2 days)']]) + '<p>Blood count clues: leukopenia, <b>thrombocytopenia</b>, rising hematocrit (plasma leakage), raised AST and ALT. IgM and IgG can cross-react with Zika and other flaviviruses.</p>']
  ], ['Record the day of fever on the request, because the right test depends on it.', 'Serum is used for NS1, PCR and antibodies. Rapid cassettes combine NS1 and IgM/IgG.'], [
    ['r', 'Best test in the first days of fever?', 'NS1 antigen or RT-PCR.'],
    ['r', 'When does IgM become positive?', 'From about day 4 to 5 and stays for weeks to a few months.'],
    ['t', 'IgG rises very quickly with a high titre. What does it suggest?', 'A secondary (repeat) dengue infection.'],
    ['s', 'Day 2 of fever, NS1 negative, IgM negative. Dengue excluded?', 'No. Antibodies are not up yet and a single NS1 can miss it. Run PCR or repeat later.'],
    ['t', 'Which blood count sign warns of plasma leakage?', 'A rising hematocrit with falling platelets.'],
    ['t', 'Why can IgM be falsely positive?', 'Cross-reaction with other flaviviruses such as Zika.']
  ]);

  Lab.mk('hemostasis')('bleeding-time', 'Bleeding time', 'The old test of primary hemostasis: Ivy method, what prolongs it, and why it is rarely used now.', [
    ['What it measures', '<p>Time for a standard small cut to stop bleeding. It reflects <b>primary hemostasis</b>: platelet number and function, von Willebrand factor and the vessel wall. It does not measure clotting factors.</p>'],
    ['Method and meaning', T(['Item', 'Detail'], [['Ivy', 'Cuff at 40 mmHg on the upper arm, standard cut on the forearm, blot every 30 seconds. Normal about 2 to 9 minutes by method.'], ['Duke', 'Earlobe stab. Normal about 1 to 3 minutes. Less standard.'], ['Prolonged in', 'Thrombocytopenia, aspirin or uremic platelet defect, von Willebrand disease, Glanzmann thrombasthenia'], ['Normal in', 'Hemophilia A or B, other clotting factor deficiencies (PT and aPTT are the tests)']]) + '<p>It is poorly reproducible and does not predict surgical bleeding, so most labs now use the platelet count, PFA-100 or platelet aggregation instead.</p>']
  ], ['Operator and cut depth change the result. Follow the device instructions.'], [
    ['r', 'What does bleeding time assess?', 'Primary hemostasis: platelets, von Willebrand factor and vessel wall.'],
    ['t', 'Bleeding time is normal in hemophilia. Why?', 'Platelet plug forms normally. The defect is in the clotting factors, seen by a prolonged aPTT.'],
    ['r', 'Two causes of a prolonged bleeding time with a normal platelet count?', 'Von Willebrand disease and platelet function defects (aspirin, uremia, Glanzmann).'],
    ['s', 'A patient took aspirin yesterday. What happens to bleeding time and platelet count?', 'Bleeding time can be prolonged; the platelet count is normal.'],
    ['t', 'Why is it rarely used now?', 'Poor reproducibility, an invasive cut and no proven prediction of surgical bleeding. PFA-100 and aggregation are preferred.'],
    ['r', 'Cuff pressure for the Ivy method?', '40 mmHg.']
  ]);

  Lab.mk('inflammatory')('procalcitonin', 'Procalcitonin', 'A blood marker that rises in bacterial infection: cut-offs, timing, and what falsely raises it.', [
    ['What it is', '<p>Procalcitonin (PCT) is the precursor of calcitonin. In bacterial infection many tissues release it, driven by interleukins and TNF. In viral infection interferon-gamma holds it down, so a low value favours a viral cause. It rises in about 3 to 6 hours, peaks at 12 to 24 hours and falls with a half-life of about a day.</p>'],
    ['Reading the number (typical)', T(['PCT (ng/mL)', 'Meaning'], [['Below 0.1', 'Bacterial infection unlikely'], ['0.1 to 0.5', 'Possible local or early infection'], ['Above 0.5', 'Systemic bacterial infection likely'], ['Above 2', 'High risk of sepsis'], ['Falling by 80% or below 0.5 on treatment', 'Supports stopping antibiotics']]) + '<p><b>False rises:</b> major surgery, trauma, burns, cardiogenic shock, kidney failure, newborns in the first 2 days, and medullary thyroid or small-cell lung cancer. <b>False lows:</b> very early infection, and localized infections such as an abscess.</p>']
  ], ['Serum or plasma; follow the analyzer insert. Compare serial values over days, not a single value.'], [
    ['r', 'What does a low PCT suggest?', 'A bacterial infection is unlikely; viral or non-infectious causes are more likely.'],
    ['r', 'How fast does PCT rise?', 'Within 3 to 6 hours, peaking at 12 to 24 hours.'],
    ['t', 'Why can PCT be high without infection?', 'Surgery, trauma, burns, shock, kidney failure, newborns, and medullary thyroid or small-cell lung cancer.'],
    ['s', 'PCT 0.3 on day 1 of a fever. Reassuring?', 'Not on its own: it may be too early. Repeat in 6 to 24 hours.'],
    ['t', 'How is PCT used to stop antibiotics?', 'A fall of about 80% from peak, or below 0.5 ng/mL, supports stopping.'],
    ['r', 'Why does a viral infection keep PCT low?', 'Interferon-gamma suppresses its release.']
  ]);

  Lab.mk('reproductive')('semen-analysis', 'Semen analysis', 'Collection rules, the WHO lower reference limits and the terms for abnormal results.', [
    ['Collection', ul(['2 to 7 days of abstinence (be consistent between samples).', 'Masturbation into a sterile, wide-mouth container. No ordinary condoms or lubricants (they kill sperm).', 'Keep at body temperature and bring within 1 hour; record the time collected and any spillage.', 'Normal sample liquefies in about 15 to 60 minutes at 37 C.', 'Repeat after at least 2 to 3 weeks if abnormal; sperm count varies a lot.'])],
    ['WHO lower reference limits (6th edition, 2021)', T(['Parameter', 'Lower limit'], [['Volume', '1.4 mL'], ['Concentration', '16 million per mL'], ['Total sperm number', '39 million per ejaculate'], ['Total motility', '42%'], ['Progressive motility', '30%'], ['Vitality', '54%'], ['Normal forms (strict)', '4%'], ['pH', '7.2 or more'], ['White cells', 'under 1 million per mL']]) + '<p>Terms: <b>azoospermia</b> (no sperm), oligozoospermia (low count), asthenozoospermia (low motility), teratozoospermia (abnormal shape). Low volume with azoospermia and low pH and fructose suggests blocked ejaculatory ducts or absent vas. Post-vasectomy, the sample is checked at about 12 weeks.</p>']
  ], ['Sterile wide-mouth container, labelled with name, time collected and abstinence days.', 'Deliver within 1 hour at body temperature; do not refrigerate.'], [
    ['r', 'Abstinence period before semen collection?', '2 to 7 days.'],
    ['r', 'Lower reference limit for sperm concentration (WHO 2021)?', '16 million per mL.'],
    ['t', 'Why avoid ordinary condoms or lubricants when collecting?', 'They contain spermicidal agents that kill sperm and spoil motility.'],
    ['s', 'The sample arrives 3 hours after collection, cold. Your action?', 'Comment that motility is unreliable (delay and temperature) and ask for a recollection.'],
    ['t', 'Define azoospermia and why you centrifuge before reporting it.', 'No sperm in the ejaculate. Centrifuge the sample and examine the pellet, because a few sperm may be present.'],
    ['t', 'Why repeat an abnormal analysis?', 'Sperm numbers vary between samples and with illness or abstinence; two samples a few weeks apart are needed.']
  ]);

  Lab.mk('cbc')('temp-fluid-regulation', 'Blood, temperature and fluid regulation', 'Blood is the passive carrier; vessels, the hypothalamus, albumin, sodium and hormones do the controlling.', [
    ['Temperature', '<p>Blood only carries heat, like water in a heating pipe. The <b>hypothalamus</b> decides, and it commands the vessels, not the blood.</p>' + T(['Situation', 'Response'], [['Too hot', 'Skin vessels dilate (vasodilation) and sweating starts, so heat escapes'], ['Too cold', 'Skin vessels constrict and shivering starts, so heat stays in the core']]) + '<p>Plasma is about 90% water, which absorbs heat with little change in temperature.</p>'],
    ['Fluid balance', ul(['<b>Albumin</b> makes oncotic pressure and pulls fluid back into vessels. Low albumin leads to edema.', '<b>Sodium</b> holds water in the plasma.', 'Kidneys and hormones (ADH, aldosterone, renin-angiotensin) adjust blood volume.', 'Vessel constriction changes pressure and flow distribution, not blood composition.'])]
  ], ['Physiology topic: no sample is collected. Use it to explain results such as low albumin or sodium changes.'], [
    ['t', 'Who controls body temperature, the blood or the vessels?', 'The hypothalamus controls the vessel walls (and sweating and shivering). Blood is only the fluid being moved.'],
    ['r', 'Skin vessel response when too hot?', 'Vasodilation and sweating.'],
    ['s', 'A patient has leg swelling and albumin 2.0 g/dL. Explain the link.', 'Less oncotic pressure, so fluid leaks out of the vessels into tissue (edema).'],
    ['r', 'Which ion mainly holds water in plasma?', 'Sodium.'],
    ['r', 'Three hormonal systems adjusting blood volume?', 'ADH, aldosterone and the renin-angiotensin system.'],
    ['t', 'Why does plasma resist temperature change?', 'It is about 90% water, which absorbs a lot of heat per degree.']
  ]);

  /* small additions to existing tests */
  function add(id, blocks, qs) { var t = Lab.tests[id]; if (!t) return; blocks.forEach(function (b) { t.theory.push(b); }); var n = 0; qs.forEach(function (q) { q.id = id + '-n' + (++n); t.questions.push(q); }); }
  add('cbc-indices', [
    { h: 'Hb = RBC count x MCH', html: '<p>Hemoglobin is the number of cells times the hemoglobin in each: <b>Hb (g/dL) = RBC (million/uL) x MCH (pg) / 10</b>. Many small cells can still make a near-normal Hb.</p>' + T(['', 'RBC', 'MCH', 'Hb worked out'], [['Normal', '5.0', '30', '15.0'], ['Thalassemia trait', '6.5', '21', '13.7'], ['Iron deficiency', '3.8', '20', '7.6']]) },
    { h: 'Four conditions side by side', html: T(['Condition', 'Hb', 'RBC', 'MCV', 'MCH', 'MCHC', 'RDW'], [['Iron deficiency', 'Low', 'Low', 'Low', 'Low', 'Low', 'High'], ['Thalassemia trait', 'Normal or mildly low', 'Normal or high', 'Markedly low', 'Low', 'Normal or slightly low', 'Normal'], ['B12 deficiency', 'Low', 'Low', 'High', 'High', 'Normal', 'High'], ['Sickle cell (HbSS)', 'Low', 'Low', 'Normal or high', 'Normal', 'Normal or high', 'High']]) + '<p>Patterns are typical, not strict. Iron plus B12 deficiency can give a normal MCV, and iron deficiency with thalassemia can mislead the numbers.</p>' }
  ], [
    { level: 'tricky', q: 'Thalassemia trait has low MCV and MCH but a near-normal Hb. How?', a: 'The marrow makes extra cells (RBC count high), so many small cells carry about as much total Hb. Example: 6.5 x 21 / 10 = 13.7 g/dL.' },
    { level: 'calculation', q: 'RBC 3.8 million/uL and MCH 20 pg. Estimated Hb?', a: 'Hb = 3.8 x 20 / 10 = 7.6 g/dL, clearly anemic (iron deficiency pattern).' },
    { level: 'scenario', q: 'Which of iron deficiency, thalassemia trait, B12 deficiency and sickle cell has a high MCV and MCH, and which has a normal RDW?', a: 'B12 deficiency has high MCV and MCH. Thalassemia trait has a normal RDW because the cells are uniformly small.' }
  ]);
  add('immunoglobulins', [{ h: 'GAMED memory hook', html: '<p>The five classes spell <b>GAMED</b>: IgG (veteran, crosses the placenta), IgA (border guard of mucous surfaces and milk), IgM (first responder, pentamer), IgE (alarm: allergy and parasites), IgD (B-cell receptor, rarely tested).</p>' }], [
    { level: 'recall', q: 'What mnemonic gives the five immunoglobulin classes, and what does each stand for?', a: 'GAMED: IgG, IgA, IgM, IgE, IgD. G veteran and placenta, A mucosa and milk, M first and pentamer, E allergy and parasites, D B-cell receptor.' },
    { level: 'tricky', q: 'IgM is found in a newborn blood sample. Meaning?', a: 'IgM does not cross the placenta, so it suggests infection of the baby before birth.' }
  ]);
  add('aldosterone-pheo', [{ h: 'Angiotensin chain', html: '<p>Angiotensin is a <b>peptide hormone</b>, not an enzyme. The liver makes angiotensinogen; <b>renin</b> (kidney enzyme) makes angiotensin I; <b>ACE</b> (mostly in lungs) makes angiotensin II, which constricts vessels, raises blood pressure and stimulates aldosterone.</p>' }], [
    { level: 'recall', q: 'Give the angiotensin chain and the enzymes involved.', a: 'Liver angiotensinogen, then renin gives angiotensin I, then ACE gives angiotensin II (vasoconstriction, aldosterone release).' },
    { level: 'tricky', q: 'Is angiotensin an enzyme?', a: 'No. It is a peptide hormone. Renin and ACE are the enzymes.' }
  ]);
})();
