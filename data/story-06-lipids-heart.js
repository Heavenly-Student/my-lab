/* Segment G6: lipids, heart and pancreas (cholesterol-ldl-hdl, triglycerides, troponin, bnp, amylase-lipase) as full five-block stories. Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= Cholesterol, LDL and HDL ================= */
  Lab.story('cholesterol-ldl-hdl', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'The liver (a large organ under the right ribs; its cells are hepatocytes) makes most of the body’s cholesterol, a waxy fat-like molecule that is part of every cell membrane. The wall of an artery has three layers; the inner lining is the endothelium (a one-cell layer), and beneath it is where cholesterol-rich plaque (a fatty patch) builds up. Cholesterol cannot dissolve in blood, so it travels inside lipoproteins (particles with a fat core and a protein-and-phospholipid shell).') +
      P('What it is.', 'Total cholesterol is the sum of cholesterol in all lipoproteins. Low-density lipoprotein (LDL) carries cholesterol from the liver to tissues and, in excess, into artery walls (“bad”). High-density lipoprotein (HDL) carries cholesterol back to the liver (“good”). Cholesterol is the raw material for steroid hormones (cortisol, sex hormones), bile acids (digestive fluid made from it) and vitamin D. Targets: total cholesterol below 200 mg/dL (5.2 mmol/L); LDL below 100 mg/dL optimal; HDL above 40 in men and above 50 in women.') +
      P('Where it begins.', 'Two sources: the liver makes about two thirds; the gut absorbs the rest from food and bile. The signal is the cell’s own cholesterol level: when liver cholesterol is low, the liver makes more LDL receptors (docking sites on its surface) and more cholesterol.') +
      P('How it is made.', '<ol><li>Acetyl-CoA (a small metabolic building block) is built up in several steps.</li><li>The enzyme 3-hydroxy-3-methylglutaryl coenzyme A reductase (HMG-CoA reductase) is the slowest step; statin drugs block it.</li><li>Cholesterol is packed with triglycerides into VLDL (very-low-density lipoprotein), which is released into blood; enzymes strip fat from it and leave LDL.</li></ol>') +
      P('What switches it on and off.', 'Falling cell cholesterol switches synthesis on; statins, ezetimibe (blocks gut absorption) and inhibitors of proprotein convertase subtilisin/kexin type 9 (PCSK9, a protein that destroys LDL receptors) lower LDL. Thyroid hormone raises LDL receptors, so hypothyroidism raises LDL.') +
      P('Life in blood.', 'LDL stays in blood for about 2 to 3 days until it docks on an LDL receptor and is taken into the liver. HDL starts as a small particle made by the liver and gut, collects cholesterol from tissues (reverse cholesterol transport) and returns it to the liver.') +
      F([{ t: 'Liver and gut', s: 'make and absorb cholesterol', c: 'b' }, { t: 'VLDL to LDL', s: 'fat stripped in blood', c: 'h' }, { t: 'LDL receptor', s: 'liver takes LDL back', c: 'h' },
         { t: 'Excess LDL', s: 'enters artery wall', c: 'w' }, { t: 'Foam cells, plaque', s: 'narrowed artery', c: 'w' }, { t: 'HDL returns', s: 'cholesterol to liver', c: 'h' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Cells with LDL receptors take cholesterol for membranes and hormones. Adrenal glands, ovaries and testes use it for steroid hormones; liver cells turn it into bile acids; skin uses it for vitamin D. When too much LDL is present it is oxidized (chemically damaged) in the artery wall and engulfed by macrophages (scavenger cells), which become foam cells and build the plaque.') +
      T(['Organ', 'Normal action', 'When LDL is high', 'When LDL is low'], [
        ['Liver', 'Makes, takes up and turns cholesterol into bile', 'Fatty liver risk; fewer LDL receptors in hypothyroidism', 'Severe liver disease or malnutrition lowers cholesterol'],
        ['Arteries', 'Smooth lining', 'Plaque, narrowing, rupture: heart attack, stroke, leg ischemia', 'Not harmful'],
        ['Skin and tendons', 'None', 'Xanthomas (yellow fatty lumps) in familial hypercholesterolemia', 'None'],
        ['Adrenal, gonads', 'Make steroids', 'No effect', 'Rarely limits hormones'],
        ['Brain, membranes', 'Needed for membranes', 'No effect', 'Very low levels: no clear harm']]) +
      P('Knock-on chain.', 'High LDL → plaque → narrowed artery → angina or heart attack (troponin rises) and stroke. Hypothyroidism, nephrotic syndrome (the liver makes more lipoprotein when albumin is lost), cholestasis (blocked bile), diabetes and steroid drugs push LDL up. Results that change: thyroid-stimulating hormone (TSH), glucose and HbA1c, creatinine, urine protein, alanine transaminase (ALT), alkaline phosphatase (ALP).') +
      P('Breakdown and exit.', 'Cholesterol leaves as bile acids and unchanged cholesterol in bile (stool); some is reabsorbed in the gut. Liver or bile duct disease changes this exit.')],
    ['Story 3 of 5: When it is high',
      P('High LDL or total cholesterol.', '<ul><li><b>Primary:</b> familial hypercholesterolemia (FH): LDL receptor, apolipoprotein B or PCSK9 gene changes; LDL 190 mg/dL or more, tendon xanthomas, early heart disease in the family; call for cascade testing (testing relatives).</li><li><b>Secondary:</b> hypothyroidism, nephrotic syndrome, cholestasis, diabetes, steroids, high saturated fat diet, pregnancy.</li></ul>') +
      P('Lipoprotein(a).', 'Lp(a) is a genetically set, LDL-like particle; measure once. About 50 mg/dL (125 nmol/L) or more is a risk enhancer.') +
      P('Lab pattern.', 'LDL, non-HDL cholesterol (total minus HDL, no fasting needed) and apolipoprotein B (counts atherogenic particles) all rise. Look for the secondary cause before labeling a primary one.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low total cholesterol or LDL.', 'Hyperthyroidism, severe liver disease, malnutrition, acute illness, recent heart attack (falls for weeks), inherited low-LDL disorders. Low HDL: smoking, obesity, diabetes, high triglycerides, inactivity.') +
      P('Blocked or resisted.', 'LDL receptor lack (FH) means LDL cannot be cleared; statins block HMG-CoA reductase and make receptors rise; ezetimibe blocks gut uptake; PCSK9 inhibitors keep receptors alive. Low HDL cholesterol is not fixed by drugs that only raise HDL.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Total cholesterol uses an enzyme method (cholesterol oxidase and peroxidase give a coloured product). HDL is measured directly. LDL is usually calculated: Friedewald LDL = total − HDL − triglycerides ÷ 5 (mg/dL), valid only when triglycerides are below 400 mg/dL; above that, use a direct LDL. Worked example: total 240, HDL 40, triglycerides 150 → LDL = 240 − 40 − 30 = 170 mg/dL; non-HDL = 240 − 40 = 200 mg/dL. Non-fasting samples are acceptable for routine screening.') +
      P('What it cannot tell you.', 'It does not show the plaque itself; risk also depends on age, blood pressure, smoking, diabetes and family history. Always use your own lab’s printed range.') +
      P('Neighbours.', 'Triglycerides, TSH, glucose, creatinine, urine protein, ALT, C-reactive protein (CRP, high-sensitivity form), troponin. Relations: ' + R('lipids-and-mi', 'cholesterol-ldl-hdl', 'lipids and heart attack') + ', ' + R('secondary-dyslipidemia', 'cholesterol-ldl-hdl', 'secondary causes of abnormal lipids') + '.') +
      P('Recap.', 'Liver → VLDL → LDL → receptor back to liver; excess LDL → plaque; HDL returns cholesterol.<ol><li>High LDL: exclude thyroid, diabetes, nephrotic and cholestatic causes first.</li><li>LDL 190 mg/dL or more with xanthomas: think familial hypercholesterolemia.</li><li>Triglycerides above 400 mg/dL: use a direct LDL.</li></ol><b>Trap:</b> Friedewald LDL is invalid when triglycerides are above 400 mg/dL.')],
  ], [
    ['s', 'A woman has LDL 220 mg/dL, weight gain and cold intolerance. What do you check before labeling familial hypercholesterolemia?', 'TSH and free T4 (hypothyroidism lowers LDL receptors), plus glucose, creatinine, urine protein and liver tests for the other secondary causes.'],
    ['c', 'Total cholesterol 240, HDL 40, triglycerides 150 mg/dL. Calculate LDL (Friedewald) and non-HDL.', 'LDL = 240 − 40 − (150 ÷ 5) = 170 mg/dL; non-HDL = 240 − 40 = 200 mg/dL.'],
    ['t', 'Triglycerides are 620 mg/dL. Why not use the Friedewald formula, and what do you do?', 'The formula assumes VLDL cholesterol is triglycerides ÷ 5, which fails at high triglycerides (above 400 mg/dL). Order a direct LDL or apolipoprotein B, and use non-HDL cholesterol.']
  ]);

  /* ================= Triglycerides ================= */
  Lab.story('triglycerides', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'Fat is stored in adipose tissue (fat tissue under the skin and around organs) and made in the liver. The small intestine absorbs fat from food; its cells pack it into chylomicrons (large fat particles that enter lymph, then blood). Capillaries in muscle and fat carry an enzyme on their lining called lipoprotein lipase (LPL).') +
      P('What it is.', 'A triglyceride is one glycerol (a three-carbon backbone) with three fatty acids attached. It is the body’s main energy store. In blood it travels in chylomicrons (from the gut) and very-low-density lipoprotein (VLDL, from the liver). Normal below 150 mg/dL (1.7 mmol/L); borderline 150 to 199; high 200 to 499; very high 500 or more.') +
      P('Where it begins.', 'After a meal, gut chylomicrons carry dietary fat; between meals, and when carbohydrates or alcohol are in excess, the liver makes triglycerides and packs them into VLDL.') +
      P('How it is handled.', '<ol><li>Chylomicrons and VLDL meet LPL on capillaries; LPL (helped by apolipoprotein C-II, a co-factor protein) splits triglycerides into fatty acids.</li><li>Muscle burns the fatty acids; fat cells re-store them.</li><li>The remnants return to the liver; VLDL remnants become low-density lipoprotein (LDL).</li></ol>') +
      P('What switches it on and off.', 'Insulin switches LPL on and stops fat release from adipose tissue; when insulin is lacking or the body is resistant to it (type 2 diabetes, obesity), triglycerides rise. Alcohol, estrogen, steroids and some drugs raise VLDL output.') +
      P('Life in blood.', 'Chylomicrons last minutes to hours; VLDL hours. Levels vary with the last meal, so fasting 9 to 12 hours gives a baseline.') +
      F([{ t: 'Gut: chylomicrons', s: 'fat from food', c: 'b' }, { t: 'Liver: VLDL', s: 'fat from sugar, alcohol', c: 'b' }, { t: 'Lipoprotein lipase', s: 'on muscle, fat vessels', c: 'h' },
         { t: 'Fatty acids', s: 'burnt or stored', c: 'h' }, { t: 'Remnants to liver', s: 'LDL formed', c: 'h' }, { t: 'Too much fat', s: 'pancreatitis, plaque', c: 'w' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Muscle (energy), adipose tissue (storage) and, if in excess, the liver (fatty liver) and the pancreas (an organ behind the stomach that makes digestive enzymes and insulin).') +
      T(['Organ', 'Normal action', 'When triglycerides are high', 'When low'], [
        ['Muscle', 'Burns fatty acids for energy', 'Insulin resistance and fat in muscle', 'Not harmful'],
        ['Adipose tissue', 'Stores fat', 'More fat storage, obesity', 'Little storage in malnutrition'],
        ['Liver', 'Makes VLDL', 'Fatty liver', 'Hyperthyroidism, abetalipoproteinemia (lacks VLDL assembly)'],
        ['Pancreas', 'Not involved', 'Above about 1,000 mg/dL (11.3 mmol/L): free fatty acids from lipase injure the gland, acute pancreatitis', 'No effect'],
        ['Arteries', 'None', 'Remnant particles add to plaque', 'None']]) +
      P('Knock-on chain.', 'Insulin resistance → liver makes more VLDL → triglycerides up, high-density lipoprotein (HDL) down, small dense LDL → plaque. Triglycerides above 1,000 mg/dL → pancreatitis, lipemia (milky serum). Results that change: glucose, amylase and lipase, sodium (false drop on indirect methods) and LDL (Friedewald fails).') +
      P('Breakdown and exit.', 'Fatty acids are burnt in muscle or re-stored; glycerol goes to the liver. No direct kidney exit; severe kidney disease and nephrotic syndrome raise triglycerides.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', 'Diet and obesity, alcohol, diabetes, hypothyroidism, nephrotic syndrome, kidney disease, estrogen, corticosteroids, isotretinoin, protease inhibitors, propofol, familial hypertriglyceridemia. Lipoprotein lipase deficiency or apolipoprotein C-II lack gives chylomicronemia; type III (dysbetalipoproteinemia, an inherited apolipoprotein E type) gives raised cholesterol and triglycerides together with palmar xanthomas.') +
      P('Refrigerator test.', 'Leave serum at 4 °C overnight: a creamy top layer means chylomicrons (type I or V); uniform turbidity means VLDL (type IV or IIb). Lipemic samples interfere with other tests; high-speed centrifugation or ultracentrifugation clears them.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low triglycerides.', 'Hyperthyroidism, malnutrition, severe liver disease, abetalipoproteinemia. Rarely a problem on its own.') +
      P('Blocked or resisted.', 'LPL lack or apoC-II lack (chylomicrons cannot be cleared); insulin resistance (VLDL overproduced); fibrates and omega-3 fatty acids lower VLDL; severe cases need diet control and insulin when diabetic.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Method: lipase frees glycerol; glycerol kinase and glycerol phosphate oxidase make hydrogen peroxide, which gives a red colour (glycerol phosphate oxidase method). Use a 12-hour fast for a baseline; free glycerol in the sample can raise the result unless blanked. Above about 500 mg/dL, look for pancreatitis with lipase and check glucose and thyroid-stimulating hormone (TSH).') +
      P('What it cannot tell you.', 'A single non-fasting value may be falsely high. It does not show plaque directly. Always use your own lab’s printed range.') +
      P('Neighbours.', 'Cholesterol and LDL, glucose, TSH, creatinine, lipase and amylase, sodium. Relations: ' + R('lipemia-pancreatitis', 'triglycerides', 'very high triglycerides and pancreatitis') + ', ' + R('secondary-dyslipidemia', 'triglycerides', 'secondary causes of abnormal lipids') + ', ' + R('lipids-and-mi', 'triglycerides', 'lipids and heart attack') + '.') +
      P('Recap.', 'Gut chylomicrons and liver VLDL → LPL → fatty acids; insulin keeps it moving.<ol><li>Triglycerides above 1,000 mg/dL: risk of pancreatitis; check lipase.</li><li>Creamy layer on top after cold storage: chylomicrons.</li><li>Triglycerides above 400 mg/dL: LDL by formula is invalid.</li></ol><b>Trap:</b> a very lipemic serum can hide a high amylase and give a falsely low sodium.')],
  ], [
    ['s', 'A diabetic man has triglycerides 1,450 mg/dL, abdominal pain and lipase 4 times the upper limit. Diagnosis and a key cause to treat?', 'Acute pancreatitis from severe hypertriglyceridemia (above about 1,000 mg/dL). Treat insulin lack (insulin infusion), withdraw alcohol and causes, and lower triglycerides.'],
    ['t', 'Serum is milky after the sample sits overnight at 4 °C and has a cream layer on top. What particle is raised?', 'Chylomicrons (type I or V pattern, lipoprotein lipase deficiency or poorly controlled diabetes). Uniform turbidity instead would mean VLDL.'],
    ['c', 'Triglycerides are 1,000 mg/dL. Convert to mmol/L (divide by 88.5) and say which complication is now likely.', '1,000 ÷ 88.5 = 11.3 mmol/L. Risk of acute pancreatitis is high at this level.']
  ]);

  /* ================= Troponin ================= */
  Lab.story('troponin', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'The heart is a muscular pump about the size of a fist; its wall is cardiac muscle (myocardium) made of cells called cardiomyocytes. Each cell is packed with sarcomeres (units of thin and thick filaments that slide to contract). The thin filament carries the troponin complex: three proteins, troponin C (binds calcium), troponin I (the inhibitor, cTnI) and troponin T (binds tropomyosin, cTnT).') +
      P('What it is.', 'Cardiac troponin I and T are special forms found only in heart muscle, so they are the most sensitive and specific blood markers of myocardial injury. Creatine kinase MB (CK-MB, the heart form of creatine kinase) is an older marker, now used mainly for re-infarction. Positive means above the 99th percentile of a healthy population (kit-specific; the cut-off differs between assays and sometimes by sex).') +
      P('Where it begins.', 'Heart muscle cell injury: usually a blocked coronary artery (the vessel feeding the heart) causing a heart attack (myocardial infarction (MI)). Troponin is made by the cardiomyocyte for its own use; it is not secreted.') +
      P('How it reaches blood.', '<ol><li>Oxygen lack kills cells; the cell membrane breaks.</li><li>A small free pool in the cell fluid (cytosol, about 5 to 8%) leaks first, within 2 to 3 hours with high-sensitivity assays.</li><li>The larger bound pool in the filaments is released as muscle breaks down, keeping levels high for 7 to 14 days.</li></ol>') +
      P('What switches it on and off.', 'Ongoing injury keeps releasing; healing stops it. Time course: rises 2 to 3 hours after injury (hs assay), peaks at 12 to 24 hours, stays up 7 to 14 days. CK-MB rises in 3 to 6 hours, peaks at 12 to 24 hours and normalizes in 48 to 72 hours.') +
      P('Life in blood.', 'Troponin fragments circulate and are cleared slowly (by the reticuloendothelial system, the liver and spleen scavenger cells; kidney failure raises the baseline).') +
      F([{ t: 'Coronary artery blocked', s: 'no oxygen to muscle', c: 'w' }, { t: 'Cardiomyocytes injured', s: 'membrane breaks', c: 'w' }, { t: 'Troponin leaks', s: 'free pool, then bound', c: 'h' },
         { t: 'Blood level rises', s: '2 to 3 h, peak 12 to 24 h', c: 'h' }, { t: 'Rise and fall seen', s: 'serial samples', c: 'b' }, { t: 'Diagnosis', s: 'plus symptoms, tracing', c: 'b' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Troponin itself has no action in blood; it is a marker. The target of the injury is the heart pump.') +
      T(['Organ or test', 'What injury does', 'What changes'], [
        ['Heart (myocardium)', 'Dead muscle, scar, weak pumping, rhythm trouble', 'Troponin up; later B-type natriuretic peptide (BNP) up if the heart fails'],
        ['Lungs', 'Backed-up blood from a failing left ventricle', 'Breathlessness, low oxygen'],
        ['Kidneys', 'Low blood flow; also slow troponin clearance', 'Creatinine up; troponin chronically raised in kidney disease'],
        ['Other tests', 'Muscle and liver leak', 'CK-MB, aspartate transaminase (AST) and lactate dehydrogenase (LDH) rise later']]) +
      P('Knock-on chain.', 'Plaque rupture (see cholesterol) → clot in coronary artery → muscle death → troponin → possible heart failure, arrhythmia, death. Results that change: troponin (rise or fall), BNP, creatinine, CK-MB.') +
      P('Breakdown and exit.', 'Fragments are cleared by scavenger cells, and the kidney removes small pieces, which is why kidney failure keeps the baseline higher.')],
    ['Story 3 of 5: When it is high',
      P('Diagnosis of MI.', 'A rise or fall of troponin with at least one value above the 99th percentile, plus symptoms, electrocardiogram (ECG) changes or imaging. Serial samples (0 and 1 hour, or 0 and 3 hours) show the delta (change).') +
      P('Raised without a heart attack (myocardial injury).', 'Chronic kidney disease, heart failure, myocarditis (heart inflammation), pulmonary embolism, sepsis, arrhythmia, strenuous exercise, cardiac surgery, stroke, cardiotoxic drugs. A flat, stable high level suggests chronic injury; a rise and fall suggests acute injury.') +
      P('Effects of height.', 'The higher and longer the rise, the larger the damage; it is not an exact measure of infarct size.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low or normal.', 'A single normal result within the first 3 hours does not exclude MI; repeat per local protocol. Very low or undetectable is the normal state in healthy people.') +
      P('Interference.', 'Heterophile antibodies (human antibodies that bind assay antibodies), macro-troponin (troponin bound to an immunoglobulin, cleared slowly), biotin supplements (assay-dependent), hemolysis and fibrin clots can give false results. A persistent, flat result that does not fit the picture suggests interference; ask the lab to retest on a different platform.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Whether heart muscle has been injured and, with serial samples, whether the injury is acute. Combined with the electrocardiogram (ECG) and symptoms it diagnoses MI. Sandwich immunoassay (two antibodies bind the protein and give a signal); typical kit rapid test cut-offs: troponin I below the 99th percentile of the kit, CK-MB below 5 ng/mL.') +
      P('What it cannot tell you.', 'The cause of the injury: blocked artery, myocarditis, pulmonary embolism and sepsis all raise it. A single value cannot show whether injury is acute or chronic.') +
      P('Neighbours.', 'BNP, D-dimer, C-reactive protein (CRP), creatinine, ECG, cholesterol. Relations: ' + R('chest-pain-markers', 'troponin', 'chest pain markers together') + ', ' + R('lipids-and-mi', 'troponin', 'lipids and heart attack') + '.') +
      P('Recap.', 'Cardiomyocyte injury → troponin leak → rise and fall on serial samples.<ol><li>Rise or fall with symptoms or ECG change: MI.</li><li>Flat chronic rise with kidney disease or heart failure: chronic injury.</li><li>Normal very early value: repeat at 1 to 3 hours.</li></ol><b>Trap:</b> a single borderline troponin does not make or exclude a heart attack; the trend does.')],
  ], [
    ['s', 'A man with chest pain for 1 hour has a normal hs-troponin at presentation. What do you do?', 'Repeat at 1 or 3 hours (per local protocol): early values can be normal; MI is diagnosed by a rise or fall above the 99th percentile with symptoms or ECG changes.'],
    ['t', 'A dialysis patient has a stable troponin just above the 99th percentile on three days, no chest pain. How do you interpret it?', 'Chronic myocardial injury or reduced clearance in kidney failure; a flat pattern is not an acute MI. Look for a rise or fall for acute injury.'],
    ['s', 'A woman has chest pain and a very high troponin that stays at the same level on three days, with ECG normal and no symptoms. The lab suspects interference. What next?', 'Suspect heterophile antibody, macro-troponin or biotin: repeat on a different platform or after blocking antibodies, and correlate clinically.']
  ]);

  /* ================= BNP ================= */
  Lab.story('bnp', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'The heart has four chambers: two atria (receiving) and two ventricles (pumping); the left ventricle pumps blood to the body. Ventricular wall cells (cardiomyocytes) store and release a hormone when the wall is stretched. The kidney (bean-shaped organ in the back) filters blood and responds to the hormone.') +
      P('What it is.', 'B-type natriuretic peptide (BNP, a 32-amino-acid hormone) is released when the ventricle wall stretches. Its partner N-terminal pro-BNP (NT-proBNP, 76 amino acids) is the inactive fragment made in equal amounts and cleared more slowly. Both help diagnose and track heart failure (the heart cannot pump enough blood).') +
      P('Where it begins.', 'Trigger: pressure or volume overload stretching the ventricle wall. First signal upstream: a failing or overloaded pump raises ventricular filling pressure.') +
      P('How it is made.', '<ol><li>The gene gives pre-proBNP, which is cut to proBNP (108 amino acids).</li><li>The enzymes corin and furin split proBNP into active BNP and inactive NT-proBNP.</li><li>Both enter blood together.</li></ol>') +
      P('What switches it on and off.', 'Wall stretch and low oxygen switch it on. Relief of pressure (treatment, diuretics) lowers it within days. The drug sacubitril/valsartan blocks neprilysin (an enzyme that destroys BNP), so BNP rises but NT-proBNP does not; use NT-proBNP to monitor these patients.') +
      P('Life in blood.', 'BNP half-life is about 20 minutes; NT-proBNP is cleared more slowly (about 1 to 2 hours). NT-proBNP is cleared mainly by the kidney, so it rises more in kidney disease.') +
      F([{ t: 'Ventricle stretched', s: 'pressure or volume', c: 'w' }, { t: 'proBNP split', s: 'corin and furin', c: 'h' }, { t: 'BNP and NT-proBNP', s: 'enter blood', c: 'h' },
         { t: 'Kidney: salt and water', s: 'lost in urine', c: 'h' }, { t: 'Vessels relax', s: 'pressure falls', c: 'h' }, { t: 'Pump relieved', s: 'level falls', c: 'b' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'BNP binds a receptor (natriuretic peptide receptor A) on kidney, blood vessel and adrenal cells and raises cyclic GMP (an internal signal).') +
      T(['Organ', 'Normal action of BNP', 'When BNP is high', 'When low or blocked'], [
        ['Kidney', 'Natriuresis (salt loss in urine) and diuresis (more urine)', 'More urine; helps unload the heart but not enough in failure', 'Salt and water retained'],
        ['Blood vessels', 'Relax, lower pressure', 'Lower afterload (the pressure the heart pumps against)', 'Higher pressure'],
        ['Adrenal gland and kidney hormones', 'Blocks renin and aldosterone', 'Less sodium retention', 'More sodium retention'],
        ['Heart', 'Limits remodeling (scarring and thickening)', 'Protective but overwhelmed in failure', 'Faster remodeling'],
        ['Nervous system', 'Dampens sympathetic drive', 'Less drive', 'More drive']]) +
      P('Knock-on chain.', 'Failing pump → wall stretch → BNP up → kidney tries to remove salt and water → fluid in lungs and legs (edema) if overwhelmed. Results that change: sodium, creatinine, potassium (on drugs), troponin if the cause is ischemia.') +
      P('Breakdown and exit.', 'BNP is cleared by natriuretic peptide clearance receptors, neprilysin and, in part, the kidney; NT-proBNP is cleared mainly by the kidney and liver.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', 'Heart failure (first cause), atrial fibrillation (an irregular rhythm), valve disease, left ventricular hypertrophy (thickened wall), acute coronary syndrome, pulmonary embolism, pulmonary hypertension, kidney failure, age, sepsis, hyperthyroidism, cirrhosis.') +
      P('Interpretation (typical cut-offs).', 'Rule-out in acute breathlessness: BNP about below 100 pg/mL; NT-proBNP below 300 pg/mL. NT-proBNP rule-in rises with age: about 450, 900, 1,800 pg/mL by age band, and about 1,200 pg/mL when eGFR (estimated glomerular filtration rate) is below 60. Use your lab and manufacturer values; kit cut-off about 125 pg/mL for NT-proBNP on a typical rapid kit.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low.', 'A normal BNP or NT-proBNP in an acutely breathless patient makes heart failure very unlikely. Obesity lowers both (adipose tissue clears them); lean people have higher levels.') +
      P('Drug effect.', 'Neprilysin inhibitors (sacubitril/valsartan) raise BNP and not NT-proBNP; angiotensin receptor blockers, angiotensin-converting enzyme (ACE) inhibitors and diuretics lower both with improvement.') +
      P('Specimen.', 'BNP is unstable in glass; collect in a plastic tube with ethylenediaminetetraacetic acid (EDTA).')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'A high value supports heart failure and prognosis; falling values with treatment show response. A negative result with breathlessness points away from the heart (lung disease, anemia, obesity).') +
      P('What it cannot tell you.', 'The cause of the heart failure, or the ejection fraction. A raised value needs context (age, kidney function, atrial fibrillation).') +
      P('Neighbours.', 'Troponin, creatinine, sodium, D-dimer, C-reactive protein (CRP), chest X-ray, echocardiogram. Relation: ' + R('chest-pain-markers', 'bnp', 'chest pain and breathlessness markers') + '.') +
      P('Recap.', 'Stretch → BNP and NT-proBNP → kidney and vessels offload the heart.<ol><li>Normal level in a breathless patient: heart failure unlikely.</li><li>High level in kidney failure or age: interpret with care (NT-proBNP rises more).</li><li>On sacubitril/valsartan: follow NT-proBNP, not BNP.</li></ol><b>Trap:</b> BNP is also raised by atrial fibrillation, kidney failure and age, not only heart failure.')],
  ], [
    ['s', 'A breathless obese patient has NT-proBNP 180 pg/mL. Does this exclude heart failure?', 'It makes it unlikely (below the 300 rule-out), and obesity lowers natriuretic peptides, so a very low suspicion still needs echocardiography if the picture fits.'],
    ['t', 'A patient with heart failure started sacubitril/valsartan and BNP rose while she improved. Why?', 'Sacubitril blocks neprilysin, which breaks down BNP, so BNP rises; NT-proBNP is not a neprilysin substrate, so use it to monitor.'],
    ['s', 'An 80-year-old with eGFR 40 and atrial fibrillation has NT-proBNP 700 pg/mL. How do you read it?', 'Age, kidney impairment and atrial fibrillation all raise NT-proBNP; the age and kidney-adjusted rule-in values are higher, so 700 does not confirm heart failure; use echocardiography and clinical findings.']
  ]);

  /* ================= Amylase and lipase ================= */
  Lab.story('amylase-lipase', [
    ['Story 1 of 5: Origin and cascade',
      P('The structures.', 'The pancreas is a soft, tongue-shaped gland about 15 cm long behind the stomach; its head sits in the curve of the duodenum (first part of the small intestine). Acinar cells (clusters at the end of small ducts) make digestive enzymes; ducts join the main pancreatic duct, which with the bile duct opens at the ampulla of Vater into the duodenum. Salivary glands near the jaw also make amylase.') +
      P('What it is.', 'Amylase digests starch (carbohydrate) into sugars; it comes from both the pancreas and salivary glands. Lipase digests fat and is mostly pancreatic. They are enzymes (proteins that speed up reactions). Reference ranges: amylase 25 to 125 U/L, lipase 10 to 140 U/L; U/L means units per liter.') +
      P('Where it begins.', 'Eating (gut hormones such as cholecystokinin (CCK) and secretin) tells the pancreas to release enzymes.') +
      P('How it is made and activated.', '<ol><li>Acinar cells make enzymes in inactive form (zymogens, such as trypsinogen).</li><li>In the duodenum, enteropeptidase turns trypsinogen into trypsin, which activates the others.</li><li>Lipase works with colipase and bile acids to digest fat.</li></ol>') +
      P('What switches it on and off.', 'Meals and the vagus nerve switch it on; trypsin inhibitors in the pancreas stop early activation. In pancreatitis, trypsin is activated inside the gland and the pancreas digests itself (autodigestion).') +
      P('Life in blood.', 'Small amounts leak into blood normally. Both are cleared by the kidney, so kidney failure raises the baseline. Amylase rises in 2 to 12 hours, peaks at about 24 hours and normalizes in 3 to 5 days; lipase rises in 4 to 8 hours, peaks at 24 hours and stays up 8 to 14 days.') +
      F([{ t: 'Meal: CCK, secretin', s: 'gut hormones', c: 'b' }, { t: 'Acinar cells', s: 'inactive enzymes', c: 'h' }, { t: 'Duodenum activates', s: 'trypsin, lipase, amylase', c: 'h' },
         { t: 'Duct blocked or injured', s: 'stones, alcohol, fat', c: 'w' }, { t: 'Enzymes leak to blood', s: 'pancreatitis', c: 'w' }, { t: 'Kidney clears them', s: 'urine amylase', c: 'h' }], 3)],
    ['Story 2 of 5: Targets and knock-on effects',
      P('Targets.', 'Amylase acts on starch in the gut; lipase on fats in food. In blood they have no job; they are markers.') +
      T(['Organ', 'Normal action', 'When enzymes are high', 'When enzymes are low'], [
        ['Pancreas', 'Makes and releases enzymes', 'Acute pancreatitis (inflamed gland)', 'Chronic destruction: low enzymes, steatorrhea (fatty stool), diabetes'],
        ['Small intestine', 'Digests starch and fat', 'Gut disease can raise lipase slightly', 'Malabsorption, weight loss, low vitamins A, D, E, K'],
        ['Salivary glands', 'Make saliva amylase', 'Mumps and salivary stones raise amylase only', 'Rarely relevant'],
        ['Kidney', 'Clears small amylase and lipase', 'Kidney failure raises both mildly', 'No effect'],
        ['Blood vessels and lungs', 'None', 'Severe pancreatitis: fluid loss, low calcium, lung injury', 'None']]) +
      P('Knock-on chain.', 'Gallstone or alcohol injury → trypsin activated in the gland → inflammation → enzymes leak → fluid shifts, low calcium, high glucose. Results that change: calcium, glucose, alanine transaminase (ALT), bilirubin, triglycerides.') +
      P('Breakdown and exit.', 'Cleared by the kidney (urine). Macroamylasemia: amylase bound to immunoglobulin is too large to be filtered, so serum amylase is high and urine amylase low, with no disease.')],
    ['Story 3 of 5: When it is high',
      P('Acute pancreatitis.', 'Diagnosed when two of three are present: typical upper abdominal pain, lipase or amylase above 3 times the upper limit, and typical imaging. With pain plus lipase above 3 times the limit, imaging is not needed for the diagnosis. The height of the enzyme does not show severity, and daily repeat levels do not guide treatment.') +
      P('Finding the cause.', 'Gallstones (ALT above about 3 times the upper limit), alcohol (raised gamma-glutamyl transferase (GGT), aspartate transaminase (AST) and mean corpuscular volume (MCV)), triglycerides above about 1,000 mg/dL, high calcium, drugs, trauma, after ERCP (endoscopic retrograde cholangiopancreatography).') +
      P('High amylase without pancreatitis.', 'Mumps and salivary disease, kidney failure, bowel obstruction or ischemia, ruptured ectopic pregnancy, diabetic ketoacidosis, macroamylasemia. Lipase is more specific; it can rise in kidney failure and some gut disease.')],
    ['Story 4 of 5: When it is low, blocked or resisted',
      P('Low enzymes.', 'Chronic pancreatitis, advanced pancreatic damage and cystic fibrosis lower serum values; for the gland’s function use faecal elastase (below 200 µg/g suggests exocrine insufficiency).') +
      P('Masking.', 'Very high triglycerides can mask a high amylase in the assay; repeat after dilution or measure lipase. Lipemia and hemolysis can alter colorimetric results.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Lipase (colorimetric ester assay) is the preferred test: more specific and stays high longer. Amylase (CNPG3 chromogenic method, 2-chloro-4-nitrophenyl maltotrioside) adds little. Diagnosis needs two of three: pain, enzyme above 3 times the limit, imaging. Mild rises below 3 times the limit are common in kidney failure and gut disease.') +
      P('What it cannot tell you.', 'Severity or cause. Kit ranges can differ: use your lab’s range.') +
      P('Neighbours.', 'ALT, GGT, calcium, triglycerides, glucose, creatinine, sodium. Relation: ' + R('lipemia-pancreatitis', 'amylase-lipase', 'very high triglycerides and pancreatitis') + '.') +
      P('Recap.', 'Acinar cells → enzymes → duodenum; injury → trypsin activated → enzymes leak → blood.<ol><li>Pain plus lipase above 3 times the limit: acute pancreatitis; no imaging needed to diagnose.</li><li>High amylase, normal lipase: salivary, kidney or macroamylase.</li><li>Check ALT, calcium and triglycerides for the cause.</li></ol><b>Trap:</b> the height of the enzyme does not show severity.')],
  ], [
    ['s', 'A man has epigastric pain, lipase 5 times the upper limit and ALT 5 times the upper limit. Likely cause?', 'Acute gallstone pancreatitis (ALT above about 3 times the limit points to stones). Image the bile ducts and gallbladder.'],
    ['t', 'A woman has a high serum amylase, a normal lipase and a very low urine amylase. What is the likely explanation?', 'Macroamylasemia: amylase bound to an immunoglobulin is too large to filter, so serum is high and urine low. It is benign.'],
    ['s', 'A patient with severe lipemic serum has an unexpectedly normal amylase, but pain and tenderness. What do you do?', 'Very high triglycerides can mask amylase; measure lipase (and repeat amylase after dilution). Triglycerides above 1,000 mg/dL can themselves cause pancreatitis.']
  ]);
})();
