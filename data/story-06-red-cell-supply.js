/* Segment G7: red-cell supply (iron-studies, b12, folate, cbc-indices, esr-retic) as full five-block stories. Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= Iron studies ================= */
  Lab.story('iron-studies', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'The duodenum (the first part of the small intestine, just after the stomach) is where iron is absorbed. The liver (the large organ under the right ribs) stores iron and makes hepcidin. Bone marrow (the soft tissue inside large bones) is the red-cell factory and uses most iron. The spleen and liver macrophages (large scavenger cells) recycle iron from old red cells.') +
      P('What it is.', 'Iron is a metal that sits in the middle of heme (the ring that binds oxygen in hemoglobin, the red cells’ oxygen carrier). Four measurements are read together: serum iron (iron on its carrier), total iron-binding capacity (TIBC, the carrier’s spare capacity, an indirect measure of transferrin), transferrin saturation (iron ÷ TIBC × 100) and ferritin (the storage protein). Typical: iron 50 to 150 µg/dL; TIBC 250 to 310 µg/dL; saturation 20 to 50%; ferritin 24 to 336 ng/mL in men and 24 to 307 in women.') +
      P('Where it begins.', 'Food iron: heme iron from meat is absorbed well; non-heme iron from plants is absorbed poorly and helped by vitamin C. The body has no way to excrete iron actively; it controls the amount absorbed.') +
      P('Raw materials and steps.', '<ol><li>Gut cell (enterocyte) takes in iron and passes it through ferroportin (an iron exit channel in the cell membrane).</li><li>Transferrin (a blood protein made by the liver) carries iron through blood.</li><li>Developing red cells take it up through the transferrin receptor and build heme.</li><li>Extra iron is stored in ferritin, mainly in liver and macrophages.</li></ol>') +
      P('What blocks it.', 'Hepcidin (a liver hormone) closes ferroportin, so iron stays in gut cells and macrophages. Inflammation raises hepcidin (via interleukin-6 (IL-6), a signalling protein); iron deficiency and more red-cell production lower it.') +
      F([{ t: 'Diet iron', s: 'duodenum absorbs', c: 'b' }, { t: 'Ferroportin', s: 'hepcidin can close it', c: 'h' }, { t: 'Transferrin', s: 'carries iron in blood', c: 'h' },
         { t: 'Marrow', s: 'builds heme and Hb', c: 'h' }, { t: 'Ferritin', s: 'stores iron in liver', c: 'b' }, { t: 'Iron deficiency', s: 'small pale red cells', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and fate.', 'About two thirds of body iron is in hemoglobin (Hb), the rest is stored or in muscle (myoglobin) and enzymes. Red cells live about 120 days; macrophages in spleen and liver take up old cells and return iron to transferrin. Losses are small (gut cell shedding, menstruation, bleeding).') +
      T(['Where', 'Job of iron', 'When low', 'When high (overload)'], [
        ['Red cell precursors in marrow', 'Build heme for oxygen carrying', 'Small (microcytic), pale (hypochromic) red cells; anemia', 'No harm to cells directly; iron-loading anemias show high saturation'],
        ['Muscle', 'Myoglobin stores oxygen', 'Fatigue', 'Little effect'],
        ['Brain and nerve', 'Enzymes and neurotransmitters', 'Poor concentration, restless legs, pica (craving ice or clay)', 'None specific'],
        ['Liver', 'Stores iron in ferritin', 'Stores empty (low ferritin)', 'Cirrhosis, liver cancer'],
        ['Heart, pancreas, joints, skin', 'Normal metabolism', 'Heart strain in severe anemia', 'Heart failure, diabetes, joint pain, bronze skin (hemochromatosis)']]) +
      P('Knock-on chain.', 'Empty stores → low ferritin → low iron and saturation, high TIBC → less heme → small red cells (low mean corpuscular volume (MCV), high red cell distribution width (RDW)) → low Hb. Inflammation → IL-6 → hepcidin up → iron trapped → low serum iron but normal or high ferritin (anemia of chronic disease). Blood results that change: MCV, mean corpuscular hemoglobin (MCH), RDW, reticulocyte hemoglobin, soluble transferrin receptor.') +
      P('Recycling.', 'Iron from dead red cells is re-used. Heme’s ring becomes bilirubin (yellow pigment) and leaves in bile.')],
    ['Story 3 of 5: When it is high',
      P('High iron and saturation.', '<ul><li><b>Hemochromatosis:</b> inherited (HFE gene) low hepcidin, so the gut absorbs too much; saturation above 45%, ferritin high.</li><li><b>Iron-loading anemias:</b> thalassemia major and repeated transfusion.</li><li><b>Acute iron poisoning</b> (child swallows iron pills), liver injury (iron leaks from damaged cells).</li></ul>') +
      P('High ferritin.', 'Ferritin is also an acute-phase protein (rises in inflammation, infection, cancer, liver disease), so a high ferritin without high saturation is usually inflammation, not overload. Ferritin above about 1,000 ng/mL with saturation above 45% suggests iron overload.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Iron deficiency.', 'Causes: blood loss (menstruation, gut bleeding), poor intake, poor absorption (celiac disease, gastric surgery), increased need (pregnancy, growth). Pattern: iron low, TIBC high, saturation low, ferritin low (below about 30 ng/mL; below about 100 in inflammation, kidney disease and heart failure).') +
      P('Comparison.', T(['Test', 'Iron deficiency', 'Anemia of chronic disease', 'Thalassemia trait'], [
        ['Ferritin', 'Low', 'Normal or high', 'Normal'],
        ['TIBC', 'High', 'Low or normal', 'Normal'],
        ['Saturation', 'Low', 'Low or normal', 'Normal or high'],
        ['Soluble transferrin receptor', 'High', 'Normal', 'Normal or mildly high'],
        ['Cell size (MCV) and red blood cell (RBC) count', 'Low MCV, low RBC', 'Normal or low MCV', 'Low MCV, high RBC (Mentzer index below 13)']])) +
      P('Abnormal function.', 'Sideroblastic anemia: iron is present but cannot be put into heme (ring sideroblasts in marrow). Ferritin is normal or high. In deficiency, look for the cause of the loss before only giving iron.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Read the four tests together. Serum iron varies through the day (highest in the morning), so collect fasting in the morning. Iron tablets raise serum iron for hours; stop them 24 hours before testing.') +
      P('What it cannot tell you.', 'Ferritin alone cannot separate deficiency from overload in inflammation. A bone marrow stain or soluble transferrin receptor can help.') +
      P('Neighbours.', 'Complete blood count (CBC) indices, reticulocytes, C-reactive protein (CRP, an inflammation marker), liver tests. Relations: ' + R('anemia-by-mcv', 'iron-studies', 'anemia by MCV') + ', ' + R('iron-deficiency-vs-chronic-vs-thalassemia', 'iron-studies', 'iron deficiency, chronic disease or thalassemia') + '.') +
      P('Recap.', 'Gut → transferrin → marrow → hemoglobin; surplus → ferritin.<ol><li>Low ferritin = iron deficiency; find the loss.</li><li>Low iron with normal or high ferritin and low TIBC = inflammation.</li><li>Saturation above 45% with high ferritin = overload.</li></ol><b>Trap:</b> a normal ferritin does not exclude iron deficiency in inflammation.')],
  ], [
    ['c', 'Iron is 30 µg/dL and TIBC is 400 µg/dL. Calculate transferrin saturation and interpret it.', 'Saturation = 30 ÷ 400 × 100 = 7.5%, which is low; with a high TIBC this fits iron deficiency.'],
    ['s', 'A woman with rheumatoid arthritis has Hb 10, MCV 79, iron low, TIBC low, ferritin 180 ng/mL. What is the likely cause?', 'Anemia of chronic disease: hepcidin traps iron, giving low serum iron and TIBC with normal or high ferritin. Treat the inflammation.'],
    ['t', 'A man has ferritin 1,500 ng/mL and saturation 25%. Is this iron overload?', 'Probably not: saturation is below 45%. Look for inflammation, alcohol, liver disease or cancer that raise ferritin.']
  ]);

  /* ================= Vitamin B12 ================= */
  Lab.story('b12', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'The stomach holds parietal cells (acid-making cells in its lining) that also make intrinsic factor (IF, a protein that binds B12). The terminal ileum (the last stretch of small intestine) has receptors that take up the B12–IF complex. The liver stores B12 for years. Bone marrow (the red-cell factory) and nerves are the main users.') +
      P('What it is.', 'Vitamin B12 (cobalamin) is a cobalt-containing vitamin made only by bacteria. It is needed for DNA synthesis (copying genetic code before a cell divides) and for the myelin sheath (insulation around nerves). Range about 200 to 800 pg/mL (148 to 590 pmol/L).') +
      P('Where it begins.', 'Animal foods: meat, fish, eggs, dairy. Vegans need supplements.') +
      P('Steps in order.', '<ol><li>Stomach acid and enzymes release B12 from food.</li><li>It binds haptocorrin (saliva protein), then pancreatic enzymes release it again.</li><li>It binds intrinsic factor in the small intestine.</li><li>The B12–IF complex is absorbed in the ileum.</li><li>In blood it is carried on transcobalamin; the active part is “holo-transcobalamin”.</li></ol>') +
      P('What blocks it.', 'No stomach acid, no intrinsic factor (autoimmune gastritis: pernicious anemia), ileal disease or surgery, bacterial overgrowth, fish tapeworm, metformin and acid-suppressing drugs, nitrous oxide.') +
      F([{ t: 'Animal food', s: 'B12 released by acid', c: 'b' }, { t: 'Intrinsic factor', s: 'from stomach', c: 'h' }, { t: 'Ileum', s: 'absorbs B12–IF', c: 'h' },
         { t: 'Liver store', s: 'lasts years', c: 'b' }, { t: 'Marrow and nerve', s: 'DNA and myelin', c: 'h' }, { t: 'B12 deficiency', s: 'big cells, nerve damage', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and fate.', 'Stores of 2 to 5 mg last 3 to 5 years, so deficiency is slow. B12 is a cofactor for two reactions: homocysteine to methionine (with folate) and methylmalonyl-CoA to succinyl-CoA. When these stall, homocysteine and methylmalonic acid (MMA) pile up.') +
      T(['Where', 'Job of B12', 'When low'], [
        ['Bone marrow', 'DNA synthesis for dividing cells', 'Cells grow but cannot divide: megaloblasts (large immature cells); big red cells (macrocytic), low counts of all cell types'],
        ['Nerves (spinal cord, brain, peripheral)', 'Myelin building', 'Numbness and tingling, poor balance, memory loss, depression'],
        ['Gut lining', 'Fast cell turnover', 'Sore tongue (glossitis), diarrhea'],
        ['Blood vessels', 'Clears homocysteine', 'Raised homocysteine (clot and vessel risk)'],
        ['Skin', 'Cell turnover', 'Pale-yellow tint (anemia plus mild jaundice)']]) +
      P('Knock-on chain.', 'No B12 → DNA copying slows → large fragile red cells destroyed in marrow (ineffective erythropoiesis, red-cell making that fails inside the marrow) → high lactate dehydrogenase (LDH) and indirect bilirubin, low reticulocytes, mean corpuscular volume (MCV) above 100 fL, hypersegmented neutrophils (white cells with 6 or more lobes). Folic acid alone can mend the anemia while the nerve damage worsens.') +
      P('Exit.', 'B12 is passed in bile and partly reabsorbed (enterohepatic circulation); the rest leaves in stool and urine.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', 'Supplements and injections; liver disease (stored B12 released), myeloproliferative disorders (excess B12-binding proteins), kidney failure. A raised level in a symptomatic patient can be falsely reassuring: intrinsic-factor antibodies or biotin can interfere on some immunoassays.') +
      P('What to do.', 'Raised B12 is not usually harmful by itself; look for the cause if unexplained.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Causes.', '<ul><li><b>Pernicious anemia:</b> antibodies to intrinsic factor and parietal cells.</li><li>Gastrectomy, ileal disease or resection, vegan diet, metformin, PPIs (proton-pump inhibitors, acid-suppressing drugs), fish tapeworm.</li></ul>') +
      P('Confirm.', 'Borderline B12 (200 to 300 pg/mL): measure MMA and homocysteine. B12 deficiency: both high. Folate deficiency: homocysteine high, MMA normal. MMA also rises in kidney failure; homocysteine rises with kidney disease and hypothyroidism. Low B12 without deficiency can occur in folate deficiency, pregnancy and myeloma.') +
      P('Treatment response.', 'Reticulocytes rise in 3 to 5 days (peak about a week), hemoglobin over 1 to 2 weeks, MCV normal in about 2 months; potassium can fall in recovery. If the cause is absorption, B12 is given by injection or high-dose tablets.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Competitive immunoassay. Blood film shows macro-ovalocytes and hypersegmented neutrophils. Test anti-intrinsic factor antibodies when pernicious anemia is suspected.') +
      P('What it cannot tell you.', 'A normal serum B12 does not exclude tissue deficiency; MMA is more sensitive.') +
      P('Neighbours.', 'Folate, complete blood count (CBC), reticulocytes, LDH, bilirubin, MMA, homocysteine. Relations: ' + R('b12-folate-macrocytosis', 'b12', 'B12, folate and macrocytosis') + ', ' + R('anemia-by-mcv', 'b12', 'anemia by MCV') + '.') +
      P('Recap.', 'Food → stomach IF → ileum → liver store → DNA and myelin.<ol><li>Macrocytic anemia with neuropathy: think B12.</li><li>Borderline B12: MMA and homocysteine.</li><li>Never treat B12 deficiency with folic acid alone.</li></ol><b>Trap:</b> folic acid can correct the blood count and hide worsening nerve damage.')],
  ], [
    ['s', 'MCV 112 fL, Hb 8.5 g/dL, tingling feet, B12 190 pg/mL, MMA high. Diagnosis and why is MMA useful?', 'B12 deficiency with megaloblastic anemia and neuropathy. MMA rises only in B12 deficiency (and kidney failure), so it separates B12 from folate deficiency.'],
    ['t', 'A vegan with macrocytic anemia is given folic acid and the count improves, but numbness gets worse. Why?', 'Folic acid bypasses part of the DNA block and mends the blood count, but myelin needs B12, so nerve damage continues. Replace B12.'],
    ['s', 'After B12 injection, when do reticulocytes rise?', 'In about 3 to 5 days, peaking at about a week; hemoglobin improves in 1 to 2 weeks.']
  ]);

  /* ================= Folate ================= */
  Lab.story('folate', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'The proximal small intestine (duodenum and jejunum) absorbs folate. The liver stores it (a few weeks to months). Bone marrow (the red-cell factory) and the developing embryo’s neural tube (the structure that becomes brain and spinal cord) need large amounts because their cells divide fast.') +
      P('What it is.', 'Folate (vitamin B9; folic acid is the supplement form) is a B vitamin needed to make DNA building blocks (thymidine and purines). Serum folate 1.8 to 9.0 ng/mL (4 to 20 nmol/L); red-cell folate 150 to 450 ng/mL of packed cells shows stores over months.') +
      P('Where it begins.', 'Green leafy vegetables, legumes, liver and fortified grains. Cooking destroys much of it.') +
      P('Steps.', '<ol><li>Gut cells convert food folate to the active form (methyl-tetrahydrofolate) and pass it to blood.</li><li>Cells take it up and use it to carry one-carbon groups for DNA synthesis.</li><li>The vitamin B12 reaction (methionine synthase) needs B12 to release folate for use.</li></ol>') +
      P('What blocks it.', 'Alcohol, celiac disease, methotrexate and trimethoprim (block the folate-using enzyme dihydrofolate reductase), phenytoin, increased use in pregnancy and hemolysis.') +
      F([{ t: 'Green food', s: 'gut absorbs folate', c: 'b' }, { t: 'Active folate', s: 'carries 1-carbon units', c: 'h' }, { t: 'DNA synthesis', s: 'cells can divide', c: 'h' },
         { t: 'Marrow and embryo', s: 'highest demand', c: 'h' }, { t: 'Liver store', s: 'weeks to months', c: 'b' }, { t: 'Deficiency', s: 'big cells, neural tube risk', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and fate.', 'Stores last weeks to a few months, so deficiency appears faster than B12. Folate recirculates through bile and is lost in urine.') +
      T(['Where', 'Job of folate', 'When low'], [
        ['Bone marrow', 'DNA synthesis for dividing red-cell precursors', 'Megaloblastic (large immature cell) anemia; high mean corpuscular volume (MCV)'],
        ['Embryo', 'Neural tube closure in the first 4 weeks', 'Neural tube defects (spina bifida)'],
        ['Gut lining', 'Fast cell turnover', 'Sore tongue, diarrhea, malabsorption'],
        ['Blood vessels', 'Clears homocysteine', 'Homocysteine raised'],
        ['Nerves', 'Not the main myelin vitamin', 'Neuropathy is unusual; B12 deficiency does that']]) +
      P('Knock-on chain.', 'Poor intake or loss → serum folate falls in days → red-cell folate falls over months → DNA synthesis slows → megaloblastic anemia, high MCV, low reticulocytes → raised homocysteine (MMA normal). Pregnancy and hemolysis raise demand.') +
      P('Exit.', 'Broken down in the liver; excess in urine.')],
    ['Story 3 of 5: When it is high',
      P('Causes.', 'Folic acid supplements, fortified diet, recent meal, and bacterial overgrowth in the gut (bacteria make folate). Hemolysis falsely raises serum folate because red cells are rich in folate. High folate is not toxic by itself but can hide B12 deficiency.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Causes.', 'Poor diet, alcohol, malabsorption (celiac disease), pregnancy, hemolysis, methotrexate, phenytoin, trimethoprim.') +
      P('Reading it.', 'Serum folate reflects recent intake; red-cell folate reflects stores. Homocysteine high with MMA normal points to folate; both high points to B12. Folate treatment (folic acid, usually 5 mg daily) responds within days; the trap is giving it before excluding B12 deficiency.') +
      P('Pregnancy.', 'Folic acid before conception and in early pregnancy lowers the neural tube defect risk; higher doses are used with previous affected pregnancy or some drugs.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Competitive immunoassay. Samples are light-sensitive: protect from light and separate promptly. Hemolysis falsely raises serum folate. Red-cell folate needs a whole-blood EDTA (ethylenediaminetetraacetic acid, a tube additive) sample and a correct hematocrit.') +
      P('What it cannot tell you.', 'A single serum value can reflect last night’s meal.') +
      P('Neighbours.', 'B12, MCV, homocysteine, MMA, reticulocytes, lactate dehydrogenase (LDH). Relations: ' + R('b12-folate-macrocytosis', 'folate', 'B12, folate and macrocytosis') + ', ' + R('anemia-by-mcv', 'folate', 'anemia by MCV') + '.') +
      P('Recap.', 'Food → active folate → DNA synthesis → marrow and embryo.<ol><li>Macrocytic anemia: check B12 and folate together.</li><li>Homocysteine up, MMA normal: folate.</li><li>Pregnancy: folate protects the neural tube.</li></ol><b>Trap:</b> hemolysis raises serum folate; a recent meal masks deficiency.')],
  ], [
    ['s', 'Homocysteine high, MMA normal, MCV 108 fL. Which vitamin is lacking?', 'Folate. MMA rises only with B12 deficiency, so a normal MMA with high homocysteine fits folate deficiency.'],
    ['t', 'Serum folate is normal but red-cell folate is low. Why?', 'Serum folate changes within days with diet, while red-cell folate reflects stores over months. A recent good meal can hide long-term deficiency.'],
    ['s', 'A woman planning pregnancy asks why folic acid matters.', 'The neural tube closes in the first weeks, often before pregnancy is known; adequate folate lowers the risk of neural tube defects such as spina bifida.']
  ]);

  /* ================= CBC indices ================= */
  Lab.story('cbc-indices', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'Bone marrow (the soft tissue inside large bones such as the pelvis and breastbone) is the factory. The kidneys (two bean-shaped organs) sense oxygen and make erythropoietin (EPO, the hormone that tells marrow to make red cells). The spleen (an organ under the left ribs) filters old cells.') +
      P('What it is.', 'The complete blood count (CBC) counts blood cells and measures hemoglobin (Hb). The red-cell indices describe the average cell: mean corpuscular volume (MCV, average cell size in femtoliters, fL), mean corpuscular hemoglobin (MCH, Hb per cell in picograms, pg), mean corpuscular hemoglobin concentration (MCHC, Hb per volume of cell), red cell distribution width (RDW, how uneven the sizes are) and hematocrit (Hct, the percentage of blood volume that is red cells). Typical: Hb men 14 to 18 and women 12 to 16 g/dL; Hct men 42 to 50% and women 37 to 47%; RBC (red blood cell count) 4.2 to 5.9 ×10¹²/L; MCV 80 to 98 fL; MCH 28 to 32 pg; MCHC 33 to 36 g/dL; RDW 9.0 to 14.5% (labs print 11.5 to 14.5).') +
      P('How it is measured.', 'The analyzer counts cells by impedance (Coulter principle: each cell passing a small opening changes electrical resistance in proportion to its size) and flow cytometry with light scatter; Hb is read photometrically after lysis. Hct = RBC × MCV ÷ 10.') +
      P('Raw materials and steps.', '<ol><li>Low oxygen at the kidney → EPO rises.</li><li>Marrow stem cells → red-cell precursors, which need iron, B12, folate and protein.</li><li>Reticulocyte (young red cell) → mature red cell in 1 to 2 days.</li><li>Red cell lives about 120 days.</li></ol>') +
      F([{ t: 'Kidney senses oxygen', s: 'makes EPO', c: 'b' }, { t: 'Marrow', s: 'needs iron, B12, folate', c: 'h' }, { t: 'Reticulocyte', s: 'young cell, 1 to 2 days', c: 'h' },
         { t: 'Red cell', s: 'lives about 120 days', c: 'b' }, { t: 'Spleen and liver', s: 'remove old cells', c: 'b' }, { t: 'Indices', s: 'size, Hb, spread', c: 'h' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and job.', 'Red cells carry oxygen; their size depends on how many divisions the precursor made. Few divisions with Hb shortage → small cells (iron, thalassemia); slow DNA copying → large cells (B12, folate).') +
      T(['Index', 'What it measures', 'When low', 'When high'], [
        ['MCV', 'Average cell size', 'Microcytic: iron deficiency, thalassemia, chronic disease, sideroblastic', 'Macrocytic: B12 or folate deficiency, alcohol, liver disease, hypothyroidism, myelodysplasia, reticulocytosis'],
        ['MCH', 'Hb per cell', 'Pale cells', 'Large cells carry more'],
        ['MCHC', 'Hb concentration in the cell', 'Hypochromic (pale): iron deficiency', 'Spherocytes, cold agglutinins, lipemia or hemolysis artifact'],
        ['RDW', 'Variation in size (anisocytosis)', 'Rarely low', 'Mixed populations: iron deficiency, B12, mixed deficiency, after transfusion'],
        ['Hb and Hct', 'Oxygen-carrying amount', 'Anemia', 'Polycythemia (too many red cells) or dehydration']]) +
      P('Knock-on chain.', 'Low Hb → tissues short of oxygen → EPO rises → more marrow output (reticulocytes up if raw materials exist). Heart works harder (fast pulse), skin pales, patient is tired and breathless. Hb (g/dL) = RBC (million/µL) × MCH (pg) ÷ 10. Results that change: reticulocytes, lactate dehydrogenase (LDH), bilirubin, ferritin.') +
      P('Breakdown.', 'Old cells are taken up by spleen and liver macrophages; heme becomes bilirubin and iron is recycled.')],
    ['Story 3 of 5: When it is high',
      P('High Hb, Hct or RBC.', 'True polycythemia: chronic low oxygen (smoking, lung disease, altitude), EPO-making tumours, polycythemia vera (a marrow disorder with a mutation in the gene for Janus kinase 2 (JAK2) and low EPO). Relative: dehydration, plasma loss.') +
      P('High MCV.', 'B12 or folate deficiency, alcohol, liver disease, hypothyroidism, drugs (hydroxyurea, methotrexate), myelodysplasia (failing marrow), reticulocytosis (young cells are bigger), cold agglutinin artifact.') +
      P('High RDW.', 'Mixed sizes: iron deficiency (early), mixed B12 and iron deficiency, transfusion, hemoglobinopathies.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Anemia by MCV.', T(['MCV', 'Causes', 'Next test'], [
        ['Low (microcytic)', 'Iron deficiency (RDW high), thalassemia (RDW normal, RBC high), chronic disease, sideroblastic', 'Ferritin, iron studies, hemoglobin electrophoresis'],
        ['Normal', 'Acute blood loss, hemolysis, kidney disease, early iron deficiency, aplastic anemia', 'Reticulocyte count, LDH, haptoglobin, creatinine'],
        ['High (macrocytic)', 'B12 or folate deficiency, alcohol, liver, hypothyroidism, myelodysplasia, reticulocytosis', 'B12, folate, thyroid-stimulating hormone (TSH), liver tests, blood film']])) +
      P('Mentzer index.', 'MCV ÷ RBC: below 13 suggests thalassemia; above 13 suggests iron deficiency. It is a screen with limits (weak in children).') +
      P('Abnormal patterns.', 'Hb = RBC × MCH ÷ 10: thalassemia trait can have near-normal Hb with many small cells (RBC 6.5, MCH 21 → Hb 13.7), iron deficiency makes few small cells (RBC 3.8, MCH 20 → Hb 7.6). Iron plus B12 deficiency can give a normal MCV with a high RDW.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Read Hb, MCV, RDW and counts together to classify anemia; the blood film confirms. EDTA (lavender) tube, mix by inversion, run within hours.') +
      P('What it cannot tell you.', 'It does not give the cause; next tests follow the MCV. Pseudo-macrocytosis (cold agglutinins), clumped platelets and lipemia give false indices.') +
      P('Neighbours.', 'Reticulocytes, iron studies, B12, folate, hemoglobin electrophoresis, LDH, haptoglobin. Relations: ' + R('anemia-by-mcv', 'cbc-indices', 'anemia by MCV') + ', ' + R('iron-deficiency-vs-chronic-vs-thalassemia', 'cbc-indices', 'iron deficiency, chronic disease or thalassemia') + ', ' + R('hemolysis-or-blood-loss-retic', 'cbc-indices', 'hemolysis or blood loss') + ', ' + R('hemoglobin-variants-and-cooximetry', 'cbc-indices', 'hemoglobin variants and co-oximetry') + '.') +
      P('Recap.', 'EPO → marrow → red cell → indices.<ol><li>Classify anemia by MCV, then use RDW and the reticulocyte count.</li><li>Microcytic: ferritin first. Macrocytic: B12, folate, TSH, liver.</li><li>Mentzer below 13 suggests thalassemia.</li></ol><b>Trap:</b> a normal MCV can hide two opposite problems (iron plus B12 deficiency).')],
  ], [
    ['c', 'MCV is 66 fL and RBC is 6.2 ×10¹²/L. Calculate the Mentzer index and interpret it.', '66 ÷ 6.2 = 10.6, below 13: suggests thalassemia trait rather than iron deficiency (confirm with ferritin and electrophoresis).'],
    ['s', 'Hb 9 g/dL, MCV 105 fL, reticulocytes low, TSH normal, alcohol use. What are the next two tests?', 'B12 and folate (also liver tests); alcohol itself can raise MCV. A blood film looks for macro-ovalocytes.'],
    ['t', 'Hb 8 g/dL, MCV 90 fL, RDW high. Does a normal MCV exclude iron deficiency?', 'No. Early iron deficiency or mixed iron and B12 deficiency can give a normal MCV; the high RDW hints at mixed cell sizes. Check ferritin and the film.']
  ]);

  /* ================= ESR and reticulocytes ================= */
  Lab.story('esr-retic', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'Bone marrow (the soft tissue in large bones) releases reticulocytes, young red cells that still hold leftover RNA (genetic messenger material) and mature in 1 to 2 days. The liver makes fibrinogen and other acute-phase proteins (proteins that rise in inflammation) that drive the erythrocyte sedimentation rate (ESR).') +
      P('What they are.', 'The reticulocyte count shows how much new red-cell output the marrow is producing. The ESR is the distance red cells fall in a vertical tube in 1 hour (mm/hr). They answer different questions: reticulocytes ask “is marrow working?” and ESR asks “is there inflammation or excess protein?”.') +
      P('Method and ranges.', 'Reticulocytes: stained with new methylene blue or counted by flow cytometry; normal 0.5 to 1.5% (absolute 25 to 100 ×10⁹/L). ESR: Westergren method, 200 mm tube, upper limit about age ÷ 2 in men and (age + 10) ÷ 2 in women.') +
      P('Steps.', '<ol><li>Low oxygen → EPO (erythropoietin) → marrow output rises.</li><li>Reticulocytes enter blood; count rises in 3 to 5 days after the stimulus.</li><li>Inflammation → liver makes fibrinogen and globulins → red cells stack in rouleaux (coin stacks) → fall faster.</li></ol>') +
      F([{ t: 'Low oxygen', s: 'kidney makes EPO', c: 'b' }, { t: 'Marrow output', s: 'reticulocytes released', c: 'h' }, { t: 'Retic count', s: 'shows marrow response', c: 'h' },
         { t: 'Inflammation', s: 'fibrinogen, globulins up', c: 'b' }, { t: 'Rouleaux', s: 'cells stack, fall fast', c: 'h' }, { t: 'ESR', s: 'mm in 1 hour', c: 'h' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and job.', 'A reticulocyte matures into a red cell in 1 to 2 days (longer in heavy stress, when “shift” reticulocytes leave the marrow early). Red cells then live about 120 days. ESR depends on plasma proteins (fibrinogen, immunoglobulins), red-cell number and shape, not on a single marker.') +
      T(['Factor', 'Effect on retic count', 'Effect on ESR'], [
        ['Blood loss or hemolysis', 'Rises if marrow, iron, B12 and folate are available', 'Rises with anemia (fewer cells, faster fall)'],
        ['Iron, B12 or folate deficiency', 'Low or inappropriately normal until treated', 'Mild rise with anemia'],
        ['Aplastic anemia, marrow failure', 'Very low', 'May rise with anemia'],
        ['Infection or inflammation', 'Usually low-normal (hepcidin locks iron away)', 'Rises (fibrinogen)'],
        ['Polycythemia, sickle cells, spherocytes', 'Depends on disease', 'Very low: cells do not stack']]) +
      P('Knock-on chain.', 'Anemia → EPO → marrow output. If the retic count does not rise, a raw-material or marrow problem exists. After treatment with iron, B12 or folate, reticulocytes rise first (3 to 5 days), then Hb. Raised retics with high indirect bilirubin and lactate dehydrogenase (LDH) point to hemolysis.') +
      P('Breakdown.', 'Reticulocytes mature into red cells; ESR is a physical result, not a substance.')],
    ['Story 3 of 5: When it is high',
      P('High reticulocytes.', 'Blood loss, hemolysis, and the response to treatment of deficiency (good marrow response). Reticulocytosis raises mean corpuscular volume (MCV) slightly because young cells are larger.') +
      P('High ESR.', 'Infection, inflammation, myeloma, anemia, pregnancy, older age. Very high (above 100 mm/hr) suggests infection, cancer or giant cell arteritis (inflammation of scalp arteries causing headache and vision risk). A normal ESR does not exclude disease.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Low or inadequate reticulocytes.', 'Aplastic anemia, untreated iron, B12 or folate deficiency, chronic kidney disease (low EPO), marrow infiltration. A raised percentage can still be inadequate if the anemia is severe.') +
      P('Reticulocyte production index (RPI).', 'Corrected retic % = retic % × (patient Hct ÷ normal Hct). RPI = corrected retic % ÷ maturation factor (Hct 36 to 45 = 1.0, 26 to 35 = 1.5, 16 to 25 = 2.0, 15 or less = 2.5). RPI above 2 to 3 is a good marrow response (blood loss, hemolysis); below 2 is underproduction. Reticulocyte hemoglobin content falls early in iron deficiency.') +
      P('Low ESR.', 'Polycythemia, sickle cells, spherocytes, very high white cells and some drugs.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Reticulocytes separate loss or destruction (high) from underproduction (low). ESR is a non-specific inflammation screen. ESR technique: 200 mm vertical tube, read at 1 hour; test within about 4 hours at room temperature (24 hours at 4 °C); a tilted tube, bubbles and warm samples raise the ESR.') +
      P('What it cannot tell you.', 'Neither names the cause. ESR rises with anemia and age and falls slowly; C-reactive protein (CRP) changes faster.') +
      P('Neighbours.', 'Complete blood count (CBC) indices, iron studies, B12, folate, LDH, haptoglobin, CRP. Relations: ' + R('anemia-by-mcv', 'esr-retic', 'anemia by MCV') + ', ' + R('hemolysis-or-blood-loss-retic', 'esr-retic', 'hemolysis or blood loss') + ', ' + R('b12-folate-macrocytosis', 'esr-retic', 'B12, folate and macrocytosis') + '.') +
      P('Recap.', 'Marrow output → reticulocytes; inflammation proteins → ESR.<ol><li>Anemia with high retics: loss or hemolysis.</li><li>Anemia with low retics: marrow or raw materials.</li><li>Check RPI before calling the response adequate.</li></ol><b>Trap:</b> a high retic percent in severe anemia may still be a poor response; use the RPI.')],
  ], [
    ['c', 'Retic 6%, patient Hct 21%, normal Hct 45%. Calculate the RPI and interpret it.', 'Corrected retic = 6 × (21 ÷ 45) = 2.8%. Maturation factor for Hct 16 to 25 is 2.0, so RPI = 1.4, below 2: the marrow response is inadequate despite the high percentage.'],
    ['s', 'Anemia, retic 7%, high indirect bilirubin, low haptoglobin, high LDH. What is the likely process?', 'Hemolysis: the marrow is responding (high retics) to destroyed red cells. Order a DAT (direct antiglobulin test) and blood film.'],
    ['t', 'A patient with sickle cell disease has a very low ESR. Is this reassuring about inflammation?', 'No. Sickled cells do not stack in rouleaux, so the ESR is falsely low; use CRP.']
  ]);
})();
