/* Quick Guide cards: Chemistry. One card per test topic (keys are test ids).
   r  = ids from RANGES (the app's own reference ranges, shown as written there)
   rt = extra range text for tests that are not in the RANGES table
   hi / lo = causes, most common first; cf = [follow-up test, what it confirms or rules out]
   Numbers are teaching values; the lab's own printed range always wins. */
(function () {
  var Q = window.QUICK = window.QUICK || {};
  function add(id, o) { Q[id] = o; }

  add('liver-overview', {
    what: 'The liver panel: tests of cell injury (ALT, AST), bile flow (ALP, GGT, bilirubin) and making ability (albumin, PT/INR).',
    where: 'Enzymes sit inside liver cells and bile-duct lining; albumin and clotting factors are liver products in blood.',
    made: 'The liver builds proteins, clears bilirubin and makes bile. Damage lets enzymes leak out; failure lowers what it makes.',
    r: ['alt', 'ast', 'alp', 'ggt', 'bili', 'alb', 'inr'],
    hi: ['ALT and AST far above ALP: liver-cell injury (hepatitis, drugs, ischemia)', 'ALP and GGT far above ALT: blocked bile flow (stones, tumour, PBC)', 'Bilirubin high: the liver cannot clear it, or too much is made'],
    lo: ['Low albumin and long PT/INR: the liver is failing to make proteins (chronic disease)'],
    cf: [['Hepatitis B and C serology', 'Confirms or rules out viral hepatitis'], ['Ultrasound / MRCP', 'Shows duct stones, dilated ducts, fatty liver'], ['ANA, anti-smooth-muscle, AMA', 'Autoimmune hepatitis or primary biliary cholangitis']],
    tip: 'Read the pattern, not one number: which enzyme leads?'
  });

  add('bile-fat', {
    what: 'Bile acids and how fat is digested. Serum total bile acids rise when bile cannot leave the liver.',
    where: 'Made in liver cells, stored in the gallbladder, released into the small intestine, 95% re-absorbed in the ileum.',
    made: 'Liver cells turn cholesterol into bile acids, attach glycine or taurine, and secrete them into bile to emulsify fat.',
    rt: 'Fasting total bile acids about 0.5–10 µmol/L (varies by method)',
    hi: ['Blocked bile flow (cholestasis, gallstones)', 'Cholestasis of pregnancy (itching, third trimester)', 'Hepatitis or cirrhosis'],
    lo: ['Ileal disease or resection, or bile-acid binders: bile acids lost in stool, fat is poorly absorbed (greasy stools)'],
    cf: [['ALP, GGT, bilirubin', 'Confirms cholestasis'], ['Ultrasound / MRCP', 'Finds the blockage'], ['Fecal fat or elastase', 'Fat malabsorption versus pancreatic cause']],
    tip: 'Itching in late pregnancy: check bile acids.'
  });

  add('bilirubin', {
    what: 'Bilirubin: the yellow pigment from broken-down red cells. Split into unconjugated (indirect) and conjugated (direct).',
    where: 'Made in spleen and liver macrophages, carried on albumin to the liver, then excreted in bile and gut.',
    made: 'Heme from old red cells becomes biliverdin, then unconjugated bilirubin. The liver enzyme UGT1A1 conjugates it so it dissolves in bile.',
    r: ['bili', 'dbili'],
    hi: ['Mainly unconjugated: hemolysis, Gilbert syndrome, newborn jaundice, Crigler-Najjar', 'Mainly conjugated: bile duct blockage, hepatitis, cirrhosis, Dubin-Johnson, Rotor'],
    lo: ['Low values have no clinical meaning'],
    cf: [['Hemolysis screen: LDH, haptoglobin, reticulocytes, DAT', 'Confirms hemolysis as the cause of unconjugated rise'], ['ALP, GGT, ultrasound', 'Confirms obstruction as the cause of a conjugated rise'], ['Urine bilirubin', 'Positive only for conjugated; normal in hemolysis and Gilbert']],
    tip: 'Bilirubin in urine means conjugated; unconjugated is bound to albumin and not filtered.'
  });

  add('ast-alt', {
    what: 'ALT and AST: enzymes that leak from damaged liver cells. ALT is liver-specific; AST also comes from muscle, heart and red cells.',
    where: 'Inside hepatocytes (ALT in the cytoplasm; AST in cytoplasm and mitochondria), also muscle and heart for AST.',
    made: 'Cells make them to move amino groups between amino acids and keto-acids. Injury punctures the cell membrane and they enter blood.',
    r: ['alt', 'ast'],
    hi: ['Mild (under 5x): fatty liver, alcohol, chronic hepatitis, drugs', 'Moderate to high: acute viral hepatitis, autoimmune hepatitis', 'Thousands: ischemic hepatitis, paracetamol overdose', 'AST above ALT by 2:1: alcohol; AST up with ALT normal: muscle or heart'],
    lo: ['Low values carry no clinical meaning (very low ALT is seen in vitamin B6 deficiency)'],
    cf: [['HBsAg, anti-HCV, anti-HAV IgM', 'Confirms or rules out viral hepatitis'], ['CK', 'High CK with AST up points to muscle, not liver'], ['ANA, ASMA, IgG', 'Autoimmune hepatitis'], ['Ferritin, transferrin saturation, ceruloplasmin', 'Hemochromatosis and Wilson disease'], ['Ultrasound / FibroScan', 'Fatty liver and fibrosis']],
    tip: 'ALT is the liver’s own marker. If AST is high alone, look at the muscle.'
  });

  add('alp', {
    what: 'Alkaline phosphatase: an enzyme of bile-duct lining and bone. Used mainly to detect blocked bile flow.',
    where: 'Bile ducts and liver, bone (osteoblasts), intestine, placenta, kidney.',
    made: 'Cells make it as a membrane enzyme that removes phosphate groups. Blocked bile makes duct cells produce more.',
    r: ['alp'],
    hi: ['Liver: bile-duct obstruction, PBC, PSC, liver masses', 'Bone: Paget disease, bone metastases, healing fracture, growing children', 'Pregnancy (placental), vitamin D deficiency'],
    lo: ['Hypophosphatasia', 'Zinc or magnesium deficiency', 'Fulminant Wilson disease'],
    cf: [['GGT', 'GGT also high: liver source. GGT normal: bone source'], ['ALP isoenzymes', 'Splits liver, bone and other sources'], ['Antimitochondrial antibody', 'Primary biliary cholangitis'], ['Ultrasound / MRCP', 'Duct blockage or stones']],
    tip: 'High ALP with normal GGT: look at the bone, not the liver.'
  });

  add('ggt', {
    what: 'Gamma-glutamyl transferase: a very sensitive liver-and-bile-duct enzyme, most useful to confirm that a high ALP is from the liver.',
    where: 'Bile-duct cells, liver, kidney and pancreas; not in bone.',
    made: 'A membrane enzyme that moves glutamyl groups (helps recycle glutathione). Alcohol and some drugs induce more of it.',
    r: ['ggt'],
    hi: ['Cholestasis and bile-duct disease', 'Heavy alcohol use', 'Enzyme-inducing drugs (phenytoin, carbamazepine)', 'Fatty liver, pancreatitis'],
    lo: ['Not clinically useful'],
    cf: [['ALP', 'Both high: liver source of ALP'], ['Carbohydrate-deficient transferrin or MCV', 'Supports chronic alcohol use'], ['Ultrasound', 'Fatty liver or blocked ducts']],
    tip: 'GGT is sensitive but not specific. Use it to assign the source of ALP.'
  });

  add('amino-ammonia', {
    what: 'Ammonia: the toxic waste of protein breakdown. Amino acids are tested to find metabolic disease.',
    where: 'Made in the gut (bacteria, protein digestion), muscle and kidney; cleared by the liver.',
    made: 'Amino-acid breakdown releases NH3. The liver urea cycle turns it into urea. If the liver fails, ammonia builds up.',
    r: ['nh3'],
    hi: ['Cirrhosis or portal shunting (hepatic encephalopathy)', 'Acute liver failure', 'Urea cycle defects and valproate toxicity', 'Sample errors: delay, no ice, hemolysis, smoking'],
    lo: ['No clinical meaning'],
    cf: [['ALT, bilirubin, PT/INR', 'Confirms liver failure'], ['Plasma amino acids and urine orotic acid', 'Urea cycle disorders'], ['Ultrasound / Doppler', 'Portosystemic shunt']],
    tip: 'Collect on ice and test within 15 to 30 minutes, or the result is falsely high.'
  });

  add('plasma-proteins', {
    what: 'Plasma proteins: albumin (made by the liver) and globulins (many made by immune cells). Together they make the total protein.',
    where: 'Dissolved in plasma. Albumin is about 60% of the total.',
    made: 'Liver cells make albumin and clotting factors; plasma cells make immunoglobulins.',
    r: ['tp', 'alb'],
    hi: ['Dehydration (everything rises together)', 'Raised globulins: myeloma, chronic infection, autoimmune disease'],
    lo: ['Liver disease, malnutrition', 'Protein lost in urine (nephrotic) or gut', 'Inflammation (albumin falls)'],
    cf: [['Serum protein electrophoresis, immunofixation', 'Confirms a monoclonal band (myeloma) or polyclonal rise'], ['Urine protein / ACR', 'Confirms loss by the kidney'], ['PT/INR', 'Confirms the liver cannot synthesise']],
    tip: 'A gap of total protein minus albumin above 4 g/dL suggests too many globulins.'
  });

  add('albumin', {
    what: 'Albumin: the main blood protein; holds fluid inside vessels and carries bilirubin, calcium and drugs.',
    where: 'Blood plasma (about 60% of plasma protein); made only by the liver.',
    made: 'Liver cells produce about 10 to 15 g a day. Half-life is about 20 days, so it reflects chronic, not acute, liver function.',
    r: ['alb'],
    hi: ['Dehydration only (relative rise)'],
    lo: ['Chronic liver disease, nephrotic syndrome', 'Protein-losing gut disease, malnutrition', 'Inflammation, sepsis, burns, overhydration'],
    cf: [['Urine ACR or 24 h protein', 'Confirms the kidney as the leak'], ['PT/INR', 'Confirms impaired liver production'], ['CRP', 'Shows acute inflammation as the cause'], ['Stool alpha-1-antitrypsin', 'Protein-losing enteropathy']],
    tip: 'Low albumin lowers total calcium. Correct it or use ionised calcium.'
  });

  add('total-protein', {
    what: 'Total protein: albumin plus all globulins in serum. A screening number that points to which fraction has changed.',
    where: 'Blood plasma and serum.',
    made: 'Liver (albumin, fibrinogen, transport proteins) and plasma cells (immunoglobulins).',
    r: ['tp'],
    hi: ['Dehydration', 'Myeloma or other gammopathy', 'Chronic infection or autoimmune disease'],
    lo: ['Nephrotic syndrome, liver failure, malnutrition, gut protein loss, overhydration'],
    cf: [['Albumin and globulin gap', 'Shows which fraction moved'], ['SPEP with immunofixation', 'Monoclonal protein versus broad rise'], ['Urine protein', 'Kidney protein loss']],
    tip: 'High total protein with low albumin: think globulins (myeloma, chronic inflammation).'
  });

  add('pt-inr', {
    what: 'Prothrombin time and INR: how fast plasma clots through the extrinsic and common pathways (factors VII, X, V, II, fibrinogen).',
    where: 'Measured in citrated plasma. The factors are made by the liver and need vitamin K.',
    made: 'Tissue factor and calcium are added to plasma and the time to a fibrin clot is timed. INR standardises PT between labs.',
    r: ['pt', 'inr'],
    hi: ['Warfarin (intended), vitamin K deficiency', 'Liver failure', 'DIC, factor VII deficiency, factor inhibitors'],
    lo: ['Short PT is not clinically meaningful (high factor levels, early blood sampling)'],
    cf: [['Mixing study', 'Corrects: factor deficiency. Does not correct: an inhibitor'], ['Vitamin K challenge', 'Corrects: deficiency. Does not correct: liver failure'], ['aPTT, fibrinogen, D-dimer', 'DIC and common pathway defects'], ['Factor VII, V assays', 'Vitamin K deficiency (VII drops first) versus liver (V low)']],
    tip: 'Factor VII has the shortest half-life, so PT rises first when vitamin K or liver synthesis fails.'
  });

  add('lft-patterns', {
    what: 'Reading the liver panel as a pattern: hepatocellular, cholestatic or mixed. Calculated with the R ratio.',
    where: 'Uses ALT and ALP from serum, each divided by its upper limit of normal.',
    made: 'R = (ALT ÷ its upper limit) ÷ (ALP ÷ its upper limit). R of 5 or more is hepatocellular, 2 or less cholestatic, between is mixed.',
    rt: 'Uses the ALT and ALP ranges. R ≥ 5 hepatocellular, R ≤ 2 cholestatic.',
    hi: ['Hepatocellular: viral, alcohol, fatty liver, autoimmune, drugs, ischemia', 'Cholestatic: stones, tumour, PBC, PSC, drugs', 'Isolated bilirubin: hemolysis or Gilbert'],
    lo: ['A normal panel does not exclude early disease; repeat if suspicion is high'],
    cf: [['Hepatocellular: viral serology, ANA, ferritin, ceruloplasmin', 'Finds the cause of liver-cell injury'], ['Cholestatic: ultrasound, MRCP, AMA', 'Blockage versus intrahepatic cholestasis'], ['Fractionated bilirubin, hemolysis screen', 'Separates Gilbert from hemolysis']],
    tip: 'Say the pattern first, then the likely causes.'
  });

  add('creatinine', {
    what: 'Creatinine: the everyday kidney marker. It reflects how well the kidneys filter blood.',
    where: 'Muscle makes it; it circulates in blood and is cleared by the kidneys into urine.',
    made: 'Muscle stores energy as creatine phosphate. A small, steady fraction turns into creatinine each day, so output follows muscle mass.',
    r: ['creat', 'egfr'],
    hi: ['Falling filtration: acute kidney injury or chronic kidney disease', 'Before the kidney: dehydration, heart failure, shock', 'After the kidney: urinary blockage', 'Large muscle mass, cooked meat meal, some drugs (trimethoprim, cimetidine)'],
    lo: ['Low muscle mass: elderly, malnutrition, amputees, muscle disease', 'Pregnancy (higher filtration)'],
    cf: [['eGFR, cystatin C', 'Estimates filtration; cystatin C is not affected by muscle'], ['Urinalysis, ACR', 'Intrinsic kidney damage and protein loss'], ['Urea and BUN:creatinine ratio', 'Ratio above 20 suggests pre-renal cause'], ['Renal ultrasound', 'Confirms or rules out obstruction; small kidneys mean chronic disease']],
    tip: 'Creatinine rises late: half the nephrons can be lost before it leaves the range.'
  });

  add('urea', {
    what: 'Urea (BUN): the nitrogen waste of protein. Used with creatinine to judge kidney function and hydration.',
    where: 'Made in the liver, filtered by the kidney; some is reabsorbed in the tubules.',
    made: 'Liver urea cycle turns toxic ammonia from amino-acid breakdown into urea.',
    r: ['bun'],
    hi: ['Pre-renal: dehydration, bleeding into the gut, heart failure', 'High protein intake, steroids, catabolism', 'Kidney failure, urinary obstruction'],
    lo: ['Liver failure, low protein diet, overhydration, pregnancy, SIADH'],
    cf: [['BUN:creatinine ratio', 'Above 20 supports pre-renal; about 10 to 15 supports intrinsic kidney disease'], ['Urine sodium, FeNa or FEUrea', 'Pre-renal (low) versus tubular injury (high)'], ['Renal ultrasound', 'Obstruction']],
    tip: 'Raised urea with normal creatinine: look at hydration, gut bleeding, protein intake.'
  });

  add('uric-acid', {
    what: 'Uric acid: the end product of purine breakdown. High levels cause gout and kidney stones.',
    where: 'Blood; about two thirds is excreted by the kidneys, the rest by the gut.',
    made: 'Purines from DNA and RNA are turned into uric acid by xanthine oxidase in the liver and gut.',
    r: ['urate'],
    hi: ['Gout, high-purine diet, alcohol', 'Tumour lysis, high cell turnover', 'Reduced kidney excretion: CKD, diuretics, low-dose aspirin'],
    lo: ['Allopurinol or febuxostat', 'SIADH, Fanconi syndrome, Wilson disease', 'Xanthine oxidase deficiency'],
    cf: [['Joint fluid crystals', 'Needle-shaped, negatively birefringent urate crystals confirm gout'], ['24 h urine uric acid', 'Over-production versus under-excretion'], ['Creatinine, K, phosphate, LDH', 'Tumour lysis syndrome']],
    tip: 'Uric acid can be normal during a gout attack. Crystals make the diagnosis.'
  });

  add('cystatin-egfr', {
    what: 'eGFR and cystatin C: estimated filtration rate. eGFR is calculated; cystatin C is a protein marker not affected by muscle.',
    where: 'Cystatin C is made by every nucleated cell at a steady rate and filtered freely by the glomerulus.',
    made: 'eGFR comes from creatinine (and/or cystatin C), age and sex using the CKD-EPI equation.',
    r: ['egfr'],
    rt: 'Cystatin C about 0.6–1.0 mg/L',
    hi: ['High cystatin C or low eGFR: reduced filtration', 'Cystatin C also rises with thyroid overactivity, steroids, obesity, smoking'],
    lo: ['Low cystatin C is not clinically significant; a high eGFR may be hyperfiltration (early diabetes, pregnancy)'],
    cf: [['Albumin-creatinine ratio', 'Staging of chronic kidney disease together with eGFR'], ['Repeat after 3 months', 'Confirms chronic kidney disease (not a single injury)'], ['Measured GFR (iohexol)', 'Gold standard if the estimate is doubtful']],
    tip: 'Use cystatin C when muscle mass is unusual (athlete, amputee, frail elderly).'
  });

  add('sodium', {
    what: 'Sodium: the main extracellular cation. The result mostly shows water balance, not salt intake.',
    where: 'Blood and the fluid around cells; kidneys control it with ADH and aldosterone.',
    made: 'Not made; taken in diet. Thirst, ADH, aldosterone and kidneys keep blood concentration steady.',
    r: ['na', 'sosm'],
    hi: ['Water loss: dehydration, sweating, diarrhea', 'Diabetes insipidus', 'Too much salt: hypertonic saline'],
    lo: ['Low volume: diuretics, vomiting, diarrhea', 'Normal volume: SIADH, hypothyroidism, adrenal insufficiency, drinking too much water', 'High volume: heart failure, cirrhosis, nephrotic', 'Pseudohyponatremia: high glucose or lipids'],
    cf: [['Serum osmolality', 'Rules pseudohyponatremia in or out'], ['Urine osmolality and urine sodium', 'SIADH: urine osm above 100 and urine sodium above 30'], ['TSH, cortisol', 'Hypothyroidism and adrenal insufficiency as causes'], ['Water deprivation test with desmopressin', 'Diabetes insipidus: central versus nephrogenic']],
    tip: 'Fix low sodium slowly: more than 10–12 mmol/L in 24 hours risks osmotic demyelination.'
  });

  add('potassium', {
    what: 'Potassium: the main intracellular cation. A small change in blood level affects heart rhythm.',
    where: 'About 98% inside cells; blood holds only about 2%. The kidney excretes the excess.',
    made: 'Not made; taken in diet. Insulin, adrenaline and aldosterone move it into cells or out in urine.',
    r: ['k'],
    hi: ['Kidney failure, ACE inhibitors, ARBs, spironolactone', 'Acidosis, insulin lack, tissue breakdown (rhabdomyolysis, burns)', 'Adrenal insufficiency', 'False: hemolysis, delayed sample, high platelets or white cells'],
    lo: ['Diuretics, vomiting, diarrhea', 'Hyperaldosteronism', 'Insulin, beta-agonists, alkalosis (shift into cells)', 'Low magnesium (renal wasting)'],
    cf: [['Repeat, non-hemolysed sample', 'Rules out pseudohyperkalemia'], ['ECG', 'Shows effect on the heart; peaked T waves in high K'], ['Urine potassium', 'Over 20 mmol/day with low K: kidney loss; under 20: gut loss or shift'], ['Aldosterone and renin, cortisol', 'Hyperaldosteronism or Addison disease'], ['Magnesium, blood gas', 'Linked causes']],
    tip: 'Always ask if the sample was hemolysed before treating a high potassium.'
  });

  add('chloride-bicarb', {
    what: 'Chloride and bicarbonate: the main extracellular anion and the main blood buffer. Read with the anion gap.',
    where: 'Blood and extracellular fluid; bicarbonate is made and recovered by the kidney.',
    made: 'Bicarbonate comes from CO2 in cells; the kidney regenerates it. Chloride follows sodium and bicarbonate in the opposite direction.',
    r: ['cl', 'hco3', 'ag'],
    hi: ['High chloride: diarrhea, renal tubular acidosis, saline excess', 'High bicarbonate: vomiting, diuretics (metabolic alkalosis), or compensation for respiratory acidosis'],
    lo: ['Low chloride: vomiting, diuretics', 'Low bicarbonate: metabolic acidosis (DKA, lactic acidosis, kidney failure, diarrhea) or compensation for respiratory alkalosis'],
    cf: [['Anion gap', 'High gap: lactate, ketones, uremia, toxins. Normal gap: diarrhea, renal tubular acidosis'], ['Blood gas', 'Separates metabolic from respiratory cause'], ['Urine chloride', 'Under 20 mmol/L in vomiting; high with diuretics'], ['Lactate, ketones, osmolar gap', 'Find the unmeasured acid']],
    tip: 'Low bicarbonate with a high anion gap means an acid has been added.'
  });

  add('calcium', {
    what: 'Calcium: for bone, nerves, muscle and clotting. Total includes bound and free; the free (ionised) part is the active one.',
    where: '99% in bone; in blood about half is free, the rest is bound to albumin.',
    made: 'Not made; taken in diet. PTH, vitamin D and calcitonin move it between bone, gut and kidney.',
    r: ['ca', 'ica'],
    hi: ['Primary hyperparathyroidism', 'Cancer (bone metastases, PTHrP, myeloma)', 'Vitamin D excess, sarcoidosis, thiazides, immobility'],
    lo: ['Hypoparathyroidism (after neck surgery)', 'Vitamin D deficiency, chronic kidney disease', 'Low albumin (total low, ionised normal)', 'Low magnesium, acute pancreatitis'],
    cf: [['PTH', 'High with high calcium: primary hyperparathyroidism. Low with high calcium: cancer or vitamin D'], ['PTHrP', 'Cancer-related hypercalcemia'], ['25-OH vitamin D, phosphate, magnesium', 'Causes of low calcium'], ['Ionised calcium or albumin-corrected calcium', 'Rules out albumin artefact']],
    tip: 'High calcium plus high PTH: primary hyperparathyroidism. High calcium plus low PTH: cancer.'
  });

  add('phosphate-magnesium', {
    what: 'Phosphate and magnesium: minerals for bone, energy (ATP) and enzyme and muscle function.',
    where: 'Mostly in bone (phosphate) and inside cells; blood levels are small.',
    made: 'Not made; taken in diet. Kidney excretion and PTH, vitamin D and FGF23 set the level.',
    r: ['phos', 'mg'],
    hi: ['High phosphate: kidney disease, hypoparathyroidism, rhabdomyolysis, tumour lysis', 'High magnesium: kidney failure, magnesium antacids, magnesium infusion'],
    lo: ['Low phosphate: refeeding, hyperparathyroidism, vitamin D deficiency, DKA recovery, alcoholism', 'Low magnesium: alcohol, diuretics, PPIs, diarrhea (and causes low K and low Ca)'],
    cf: [['PTH, vitamin D, creatinine', 'Cause of abnormal phosphate'], ['Urine magnesium / FEMg', 'Renal versus gut loss of magnesium'], ['Calcium and potassium', 'Linked abnormalities to correct together']],
    tip: 'Low potassium or calcium that will not correct: check magnesium.'
  });

  add('pth', {
    what: 'Parathyroid hormone: raises blood calcium and lowers phosphate. Made in response to a low calcium level.',
    where: 'Made in four parathyroid glands behind the thyroid; acts on bone, kidney and (via vitamin D) gut.',
    made: 'Chief cells release it when calcium sensors detect a low level. Calcium itself turns release off.',
    r: ['pth'],
    hi: ['With high calcium: primary hyperparathyroidism', 'With low calcium: secondary (CKD, vitamin D deficiency)', 'Long-standing secondary: tertiary'],
    lo: ['Hypoparathyroidism (post-surgery, autoimmune)', 'Hypercalcemia not driven by PTH (cancer, vitamin D excess)'],
    cf: [['Calcium, phosphate', 'High Ca, low phosphate: primary. Low Ca, high phosphate: CKD'], ['25-OH vitamin D', 'Vitamin D deficiency as the cause of secondary rise'], ['Urine calcium to creatinine ratio', 'Rules out familial hypocalciuric hypercalcemia'], ['Neck ultrasound / sestamibi scan', 'Locates the adenoma']],
    tip: 'Always read PTH with the calcium taken at the same time.'
  });

  add('blood-gas', {
    what: 'Arterial blood gas: pH, pCO2, bicarbonate and pO2. Shows acid-base balance and oxygen.',
    where: 'Arterial blood (radial artery), in a heparinised syringe, kept on ice and run within minutes.',
    made: 'Lungs control CO2 (acid), kidneys control bicarbonate (base). The result shows which side has moved and whether the other is compensating.',
    r: ['ph', 'pco2', 'abgh', 'po2'],
    hi: ['High pH (alkalosis): respiratory (low pCO2: panic, hypoxia, PE) or metabolic (vomiting, diuretics)'],
    lo: ['Low pH (acidosis): respiratory (high pCO2: COPD, sedatives) or metabolic (DKA, lactic acidosis, kidney failure, diarrhea)'],
    cf: [['Anion gap', 'Metabolic acidosis: gap high versus normal'], ['Lactate, ketones, osmolar gap', 'Source of an unmeasured acid or toxin'], ['Delta ratio', 'Mixed acid-base disorders'], ['Urine pH and anion gap', 'Renal tubular acidosis']],
    tip: 'Step order: pH, then pCO2 and HCO3 to name the disorder, then compensation.'
  });

  add('vitamin-k', {
    what: 'Vitamin K: a fat-soluble vitamin needed to finish clotting factors II, VII, IX, X and proteins C and S.',
    where: 'Eaten in green leafy vegetables; also made by gut bacteria. Absorbed with fat, stored briefly in the liver.',
    made: 'Not made by the body (bacteria make some). It acts as a coenzyme that adds carboxyl groups to clotting factors.',
    rt: 'Not measured routinely. PT/INR (and PIVKA-II) show the effect.',
    hi: ['No clinical problem from high dietary vitamin K (but it opposes warfarin)'],
    lo: ['Fat malabsorption or bile-duct blockage', 'Antibiotics, poor diet, warfarin', 'Newborns (hemorrhagic disease)'],
    cf: [['PT/INR', 'Long PT supports deficiency'], ['Vitamin K challenge', 'Corrects with vitamin K: deficiency. Does not correct: liver failure'], ['PIVKA-II / factor VII and V', 'Deficiency (VII low, V normal) versus liver disease (both low)']],
    tip: 'PT lengthens first because factor VII has the shortest half-life.'
  });

  add('vitamin-d', {
    what: 'Vitamin D: controls calcium and phosphate absorption and bone mineralisation. 25-OH vitamin D is the storage form that is measured.',
    where: 'Made in skin with sunlight, also from diet and supplements; stored in fat and liver.',
    made: 'Skin makes D3. Liver turns it into 25-OH vitamin D. Kidney makes the active 1,25-OH form, stimulated by PTH.',
    r: ['vitd', 'vitd1'],
    hi: ['Vitamin D toxicity from excess supplements', 'High 1,25 level alone: sarcoidosis, lymphoma (granulomas make it)'],
    lo: ['Little sun, dark skin, covering clothing', 'Fat malabsorption, liver disease', 'Chronic kidney disease (low 1,25)', 'Enzyme-inducing drugs'],
    cf: [['PTH, calcium, phosphate, ALP', 'Bone effects: high PTH and ALP, low phosphate'], ['1,25-OH vitamin D', 'Kidney disease (low) or granulomatous disease (high)'], ['X-ray', 'Rickets or osteomalacia']],
    tip: 'Order 25-OH vitamin D for deficiency; order 1,25 only for kidney or granulomatous disease.'
  });

  add('b12', {
    what: 'Vitamin B12: needed for DNA synthesis and the nervous system. Deficiency causes macrocytic anemia and nerve damage.',
    where: 'Eaten in animal foods; absorbed in the ileum bound to intrinsic factor from the stomach; stored in the liver for years.',
    made: 'Made only by bacteria. Stomach parietal cells make intrinsic factor, which carries B12 into the body.',
    rt: 'Serum B12 about 200–900 pg/mL; 200–300 is borderline, so confirm with MMA.',
    hi: ['Supplements or injections', 'Liver disease, myeloproliferative disease (carrier proteins rise)'],
    lo: ['Pernicious anemia (no intrinsic factor)', 'Vegan diet, metformin, PPIs', 'Ileal disease or resection, fish tapeworm'],
    cf: [['Methylmalonic acid and homocysteine', 'Both high in B12 deficiency; only homocysteine high in folate deficiency'], ['Anti-intrinsic factor, anti-parietal cell antibodies', 'Pernicious anemia'], ['CBC and smear', 'Macrocytosis, hypersegmented neutrophils'], ['Endoscopy', 'Atrophic gastritis']],
    tip: 'Borderline B12 with symptoms: check MMA before dismissing it.'
  });

  add('folate', {
    what: 'Folate (vitamin B9): needed for DNA synthesis; low folate causes megaloblastic anemia and neural tube defects in pregnancy.',
    where: 'Eaten in leafy vegetables, legumes, fortified grains; absorbed in the jejunum; stores last only months.',
    made: 'Not made by the body. It carries one-carbon groups for making DNA bases.',
    rt: 'Serum folate about 3–17 ng/mL; red-cell folate above about 140 ng/mL reflects the last 3 months',
    hi: ['Supplements, recent meal', 'B12 deficiency (folate trapped)', 'Bacterial overgrowth'],
    lo: ['Poor diet, alcohol use', 'Pregnancy and rapid growth', 'Coeliac disease and other malabsorption', 'Methotrexate, phenytoin, trimethoprim'],
    cf: [['Homocysteine and MMA', 'Homocysteine high with MMA normal: folate deficiency. Both high: B12'], ['Red-cell folate', 'Better long-term guide than serum'], ['B12, CBC and smear', 'Exclude B12 and see macrocytosis'], ['Coeliac serology', 'Malabsorption as the cause']],
    tip: 'Do not give folate alone when B12 is also low: it can improve the blood and worsen the nerves.'
  });

  add('cholesterol-ldl-hdl', {
    what: 'Cholesterol, LDL and HDL: lipids carried in blood on lipoproteins. LDL deposits cholesterol in vessel walls; HDL removes it.',
    where: 'Blood; made in the liver and absorbed from the gut. Fasting is not required for most tests.',
    made: 'The liver makes cholesterol (HMG-CoA reductase) and packages it into VLDL, which becomes LDL. HDL is made in the liver and gut.',
    rt: 'Total <200 mg/dL; LDL <100 optimal (<70 for very high risk); HDL ≥40 men, ≥50 women',
    hi: ['High LDL: familial hypercholesterolemia, hypothyroidism, nephrotic syndrome, cholestasis, diet, obesity', 'High HDL: genetics, alcohol, exercise (protective)'],
    lo: ['Low LDL: statins, hyperthyroidism, malnutrition, abetalipoproteinemia', 'Low HDL: smoking, obesity, insulin resistance, Tangier disease'],
    cf: [['TSH, glucose or HbA1c, urine protein, liver tests', 'Find secondary causes of high LDL'], ['ApoB, lipoprotein(a)', 'Extra risk beyond LDL'], ['Family history and genetic test', 'Familial hypercholesterolemia']],
    tip: 'Friedewald LDL fails when triglycerides are above 400 mg/dL; use direct LDL.'
  });

  add('triglycerides', {
    what: 'Triglycerides: fat carried in blood in chylomicrons and VLDL. Very high levels cause pancreatitis.',
    where: 'Blood; made in the liver (VLDL) and absorbed from the gut after meals (chylomicrons).',
    made: 'The liver builds triglycerides from carbohydrate and fatty acids; the gut packs dietary fat into chylomicrons.',
    rt: 'Normal <150 mg/dL; 150–199 borderline; 200–499 high; ≥500 very high',
    hi: ['Diabetes and insulin resistance, obesity', 'Alcohol, high sugar diet', 'Hypothyroidism, nephrotic syndrome, estrogen, steroids', 'Familial hypertriglyceridemia'],
    lo: ['Malnutrition, hyperthyroidism, abetalipoproteinemia'],
    cf: [['Fasting repeat', 'Removes the effect of a recent meal'], ['Glucose or HbA1c, TSH, urine protein', 'Secondary causes'], ['Lipase', 'Pancreatitis when triglycerides are above 500']],
    tip: 'Milky or lipemic serum can interfere with other tests (sodium, bilirubin).'
  });

  add('troponin', {
    what: 'Cardiac troponin (I or T): a protein of heart muscle. It rises when heart muscle cells die.',
    where: 'Inside heart muscle cells; leaks into blood after injury, rising within about 3 hours.',
    made: 'Part of the contractile machinery of heart muscle. Cells do not make more in response; it only leaks when they are damaged.',
    rt: 'Above the 99th percentile of the assay (varies; use the lab’s own cut-off). A rise or fall over hours matters more than one value.',
    hi: ['Myocardial infarction (rise and fall)', 'Myocarditis, heart failure, tachyarrhythmia', 'Pulmonary embolism, sepsis, severe illness', 'Chronic kidney disease (stable mild rise), extreme exercise'],
    lo: ['Normal. Two normal high-sensitivity values several hours apart rule out MI'],
    cf: [['Serial troponin (0 and 1–3 hours)', 'A rising or falling pattern confirms acute injury; flat mild rise is chronic'], ['ECG', 'ST changes support infarction'], ['Echocardiogram', 'Wall motion, heart failure, myocarditis'], ['Coronary angiography or CT', 'Confirms coronary disease']],
    tip: 'A raised troponin tells you the heart is injured, not why.'
  });

  add('amylase-lipase', {
    what: 'Amylase and lipase: digestive enzymes of the pancreas. Lipase is the better test for acute pancreatitis.',
    where: 'Pancreas (both), also salivary glands for amylase. Normal amounts reach the blood.',
    made: 'Pancreatic acinar cells make them to digest starch (amylase) and fat (lipase). Inflammation spills them into blood.',
    r: ['amy', 'lip'],
    hi: ['Acute pancreatitis (lipase above 3 times the upper limit)', 'Kidney failure, bowel obstruction, perforated ulcer', 'Mumps (salivary amylase), macroamylasemia'],
    lo: ['Chronic pancreatitis in late stage, pancreatic insufficiency'],
    cf: [['Lipase', 'More specific and stays high longer than amylase'], ['CT or ultrasound of abdomen', 'Confirms inflammation, gallstones'], ['Triglycerides, calcium, ALT', 'Cause: very high triglycerides, high calcium, or gallstones (ALT above 150)'], ['Fecal elastase', 'Chronic pancreatic insufficiency']],
    tip: 'Persistently high amylase with low urine amylase: macroamylasemia, not pancreatitis.'
  });

  add('bnp', {
    what: 'BNP or NT-proBNP: hormones released when the heart ventricles are stretched. Used to rule in or out heart failure.',
    where: 'Made by heart muscle cells of the ventricles and released into blood.',
    made: 'Stretch makes cells release proBNP, which is cut into active BNP and inactive NT-proBNP. BNP causes salt and water loss.',
    rt: 'BNP <100 pg/mL; NT-proBNP <300 pg/mL (higher cut-offs with age)',
    hi: ['Heart failure', 'Atrial fibrillation, pulmonary embolism, pulmonary hypertension', 'Kidney failure, age, sepsis'],
    lo: ['Obesity lowers values', 'Under the cut-off makes acute heart failure unlikely'],
    cf: [['Echocardiogram', 'Confirms structure and ejection fraction'], ['ECG and chest X-ray', 'Arrhythmia and congestion'], ['Troponin, creatinine, TSH', 'Causes and conditions that confound the result']],
    tip: 'Sacubitril raises BNP but not NT-proBNP; use NT-proBNP in those patients.'
  });

  add('iron-studies', {
    what: 'Iron studies: serum iron, TIBC (transferrin), transferrin saturation and ferritin. Show iron deficiency, overload and chronic disease.',
    where: 'Blood: iron on transferrin, ferritin as the stored form. Stored mainly in liver, spleen and marrow.',
    made: 'Not made; absorbed in the duodenum. Hepcidin from the liver controls absorption and release.',
    rt: 'Iron 60–170 µg/dL; TIBC 240–450 µg/dL; saturation 20–50%; ferritin about 12–150 (women) and 12–300 (men) ng/mL',
    hi: ['Iron overload: hemochromatosis (saturation above 45%), transfusion', 'Ferritin alone: inflammation, liver disease, cancer', 'Hemolysis or recent iron tablets'],
    lo: ['Iron deficiency: ferritin low, TIBC high, saturation low', 'Anemia of chronic disease: iron low, TIBC low, ferritin normal or high'],
    cf: [['CBC and indices', 'Microcytic hypochromic anemia fits iron deficiency'], ['CRP, soluble transferrin receptor', 'Separates iron deficiency from inflammation'], ['HFE gene test', 'Hereditary hemochromatosis'], ['Endoscopy, celiac serology', 'Source of blood loss or malabsorption']],
    tip: 'Ferritin is also an acute-phase protein; a normal value does not rule out iron deficiency in inflammation.'
  });
})();
