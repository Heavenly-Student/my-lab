/* Relationships, batch 12a: gut, sepsis and cultures, tropical fever, primary haemostasis screening, male fertility, fluid balance, liver enzymes and protein (format: see relations.js).
   Aim: give a second (or first) relation to tests that had none or only one. Facts are standard teaching consistent with the linked tests.
   Compare cells are HTML: write "below"/"above", not raw angle brackets. Column order of every compare row follows the order of the tests list. */
Lab.addRelations([
{
 id: 'gi-blood-loss-iron-pylori', kind: 'cause-effect', title: 'Hidden gut blood loss: stool blood, H. pylori, iron and the red cell indices',
 summary: 'A silent bleed or a damaged stomach lining can show up first as iron deficiency. Stool tests, H. pylori tests, ferritin and the MCV tell you where to look and what the anemia is made of.',
 tests: [
  { id: 'stool-analysis', focus: 'Occult blood (FIT or guaiac) and visible blood' },
  { id: 'h-pylori', focus: 'Urea breath test or stool antigen to find the cause of ulcer or gastritis' },
  { id: 'iron-studies', focus: 'Ferritin, iron, transferrin saturation: is it iron deficiency?' },
  { id: 'cbc-indices', focus: 'Hemoglobin, MCV and RDW: microcytic anemia' }
 ],
 why: [
  { t: 'Slow gut bleed or poor absorption', s: 'ulcer, gastritis, polyp, cancer, coeliac', c: 'w' },
  { t: 'Iron is lost faster than eaten', s: 'stores fall first', c: 'b' },
  { t: 'Ferritin low, MCV falls', s: 'microcytic, high RDW', c: 'h' },
  { t: 'Find the source', s: 'stool blood, H. pylori, endoscopy', c: 'b' }
 ],
 whyText: '<p>Each millilitre of blood carries about half a milligram of iron, so a bleed too small to see can empty the iron stores over months. The first change is a low <b>ferritin</b>, then a low transferrin saturation, and only then a falling MCV and hemoglobin. <b>H. pylori</b> gastritis causes ulcers that bleed, and it can also reduce iron absorption. In an older adult, iron deficiency with no obvious cause needs a look at the gut (endoscopy or colonoscopy) even when the stool test is negative.</p>',
 compare: [
  ['Bleeding peptic ulcer from H. pylori', 'FIT may miss an upper bleed (globin is digested); guaiac may be positive; black tarry stool (melena) is a clue', 'Positive on breath test or stool antigen (after the correct drug-free interval)', 'Ferritin low if chronic; normal if the bleed is acute', 'Normocytic early, microcytic later'],
  ['Colon polyp or cancer', 'FIT positive (the usual screening test); bleeding is intermittent so repeat samples', 'Not related', 'Ferritin low; iron saturation low', 'Microcytic, high RDW'],
  ['Coeliac disease or poor absorption', 'Occult blood usually negative; fat or steatorrhea may be noted', 'Not related', 'Ferritin low despite a normal diet', 'Microcytic, sometimes mixed with macrocytosis (B12, folate)'],
  ['Anemia of chronic disease', 'Negative', 'Not related', 'Ferritin normal or high (acute-phase protein); iron low; transferrin low', 'Normocytic, sometimes mildly microcytic'],
  ['Healthy, normal diet', 'Negative', 'Negative', 'Normal', 'Normal']
 ],
 patterns: [
  ['Man over 50 with ferritin 6 µg/L and microcytic anemia', 'Gut source until proven otherwise: stool test plus endoscopy and colonoscopy'],
  ['Young woman with heavy periods, low ferritin, negative stool', 'Menstrual loss is the likely cause; treat and recheck'],
  ['Dyspepsia, positive stool antigen for H. pylori, low ferritin', 'Eradication therapy; iron stores often recover afterwards'],
  ['Normal ferritin, low iron, raised CRP', 'Chronic inflammation, not iron deficiency (ferritin rises in inflammation)']
 ],
 traps: [
  'A negative FIT does not exclude an upper gut bleed or a bleeding ulcer, because the globin is digested before it reaches the stool.',
  'H. pylori breath and stool tests give false negatives after proton-pump inhibitors (stop about 2 weeks before) or recent antibiotics (about 4 weeks); say this on the request form.',
  'Ferritin is an acute-phase protein: a "normal" value in an inflamed patient does not exclude iron deficiency.'
 ],
 questions: [
  { level: 'scenario', q: 'A 62-year-old man has hemoglobin 9.5 g/dL, MCV 72 fL and ferritin 5 µg/L. A FIT test is negative. What next?', a: 'The anemia is iron deficiency, and in a man this age that needs a gut source excluded even with a negative FIT, because bleeding is intermittent and a FIT can miss upper gut lesions. Refer for endoscopy and colonoscopy; test for H. pylori and coeliac disease; review aspirin and anti-inflammatory drug use.' },
  { level: 'tricky', q: 'Why can FIT be negative in a patient with a bleeding stomach ulcer?', a: 'FIT detects human globin, which is broken down by digestive enzymes as blood passes through the gut. Blood from the stomach or duodenum is therefore often missed, whereas colon bleeding keeps its globin. A guaiac test detects heme and can pick up upper bleeds but is affected by diet.' }
 ],
 related: ['iron-deficiency-vs-chronic-vs-thalassemia', 'anemia-by-mcv', 'b12-folate-macrocytosis', 'bile-obstruction-and-fat-malabsorption']
},
{
 id: 'sepsis-cultures-and-markers', kind: 'pattern', title: 'Suspected sepsis: blood cultures, procalcitonin, CRP and the Gram stain',
 summary: 'Culture proves the organism, Gram stain gives the first hint within an hour, and procalcitonin and CRP show how strong the bacterial response is. Used together, they guide the first antibiotic and the decision to stop it.',
 tests: [
  { id: 'blood-culture', focus: 'Two or more sets before antibiotics; the only test that names the organism' },
  { id: 'gram-stain', focus: 'Gram stain of positive bottles: first call to the clinician' },
  { id: 'procalcitonin', focus: 'Rises in 3 to 6 hours; useful to stop antibiotics' },
  { id: 'crp', focus: 'Slower acute-phase marker; trend over days' }
 ],
 why: [
  { t: 'Fever, low pressure, high heart rate', s: 'think sepsis', c: 'w' },
  { t: 'Blood cultures first', s: 'before the first antibiotic dose', c: 'b' },
  { t: 'Bottle turns positive', s: 'Gram stain, call the ward', c: 'h' },
  { t: 'PCT and CRP trends', s: 'stop or continue antibiotics', c: 'b' }
 ],
 whyText: '<p>Sepsis is a medical emergency and treatment starts before the result is known, but <b>cultures must be drawn first</b>, because antibiotics in the blood cause false negatives. When a bottle flags positive, the lab does a Gram stain at once and phones the result: it tells the clinician whether to cover Gram-positive cocci in clusters, in chains, Gram-negative rods or yeast. <b>Procalcitonin</b> rises earlier than CRP in bacterial infection (about 3 to 6 hours, peak 12 to 24 hours) and falling values support stopping antibiotics. <b>CRP</b> rises more slowly and stays up longer, but it is cheap and widely used.</p>',
 compare: [
  ['Bacterial sepsis', 'Positive in most cases when drawn before antibiotics; two sets increase yield', 'Gram-positive or Gram-negative organisms seen in the bottle', 'Usually high (above 2 ng/mL suggests a high risk of sepsis)', 'High, rising over 1 to 2 days'],
  ['Skin contaminant (single positive bottle)', 'Coagulase-negative staphylococcus in one of several bottles, often a contaminant', 'Gram-positive cocci in clusters', 'Normal or low', 'Normal'],
  ['Viral infection', 'Negative', 'No organisms', 'Usually below 0.5 ng/mL', 'Mild to moderate rise'],
  ['Non-infectious inflammation (trauma, surgery, pancreatitis)', 'Negative', 'No organisms', 'May be raised and falls quickly', 'Raised'],
  ['Kidney failure', 'Not affected', 'Not affected', 'Raised and cleared slowly (kidney clears PCT)', 'May be raised for other reasons']
 ],
 patterns: [
  ['Fever, two of two sets positive with Gram-negative rods', 'True bacteremia: call the result and expect a susceptibility report'],
  ['One set of four bottles grows coagulase-negative staphylococcus', 'Probably a skin contaminant; check the technique and the clinical picture'],
  ['PCT falling below 0.5 ng/mL, or by 80% from the peak, after several days of treatment', 'Supports stopping antibiotics when the clinical picture agrees'],
  ['High CRP, low PCT, clear viral symptoms', 'Antibiotics are less likely to help; confirm with the clinical picture']
 ],
 traps: [
  'Antibiotics before blood cultures reduce the yield sharply. Draw first unless that would cause a long delay in an emergency.',
  'A single positive bottle with skin organisms is not proof of infection, but Staphylococcus aureus or Gram-negative rods in one bottle are always treated as real.',
  'PCT is a guide, not a diagnosis: it can be raised by trauma, surgery and kidney failure, and a low value does not exclude a localized bacterial infection.'
 ],
 questions: [
  { level: 'scenario', q: 'A blood culture bottle turns positive overnight. What does the lab do first, and why?', a: 'A Gram stain from the bottle, then an immediate call to the responsible clinician with the result (for example Gram-negative rods). This is a critical result because it changes the antibiotic choice within the hour; rapid identification and susceptibility tests follow.' },
  { level: 'recall', q: 'Which marker rises first in bacterial infection, PCT or CRP, and which is more useful for stopping antibiotics?', a: 'PCT rises first (3 to 6 hours) and falls faster once infection is controlled, so a falling PCT supports stopping antibiotics. CRP rises later (peak about 36 to 48 hours) and falls more slowly.' }
 ],
 related: ['chest-pain-markers', 'uti-workup', 'organism-to-susceptibility', 'consumption-thrombocytopenia']
},
{
 id: 'fever-low-platelets-dengue-typhoid', kind: 'differentiator', title: 'Fever with a low platelet count: dengue, typhoid, malaria or sepsis',
 summary: 'The count shows the pattern (low white cells and platelets, rising hematocrit in dengue), and the day of illness decides which test to send: NS1 early, IgM later, blood culture in the first week for typhoid.',
 tests: [
  { id: 'dengue', focus: 'NS1 and PCR days 1 to 5; IgM from about day 5; IgG high early in a second infection' },
  { id: 'typhoid-widal', focus: 'Blood culture is best in week 1; Widal needs paired samples and local baselines' },
  { id: 'platelets-primary', focus: 'Platelet count and film: thrombocytopenia and clumping' },
  { id: 'wbc-differential', focus: 'Leukopenia, lymphocytes and the malaria film' }
 ],
 why: [
  { t: 'Fever after travel', s: 'ask the day of illness', c: 'w' },
  { t: 'Blood count and film', s: 'platelets, white cells, parasites', c: 'b' },
  { t: 'Days 1 to 5', s: 'NS1, PCR, culture, malaria film', c: 'h' },
  { t: 'After day 5', s: 'IgM, repeat serology', c: 'b' }
 ],
 whyText: '<p>Dengue, typhoid, malaria and early sepsis can all present with fever and a low platelet count, so <b>the order of tests matters</b>. In dengue the virus markers (NS1, PCR) are positive on days 1 to 5 and then disappear while IgM appears from about day 4 to 5. A rising hematocrit with a falling platelet count signals plasma leakage. In typhoid, blood culture is most useful in the first week; the Widal test has limited specificity and is read against the local baseline. Malaria is excluded by thick and thin films (repeated if the first is negative and suspicion remains).</p>',
 compare: [
  ['Dengue', 'NS1 and RT-PCR positive early; IgM from about day 5; IgG fast and high in a second infection', 'Blood culture negative', 'Platelets low, often falling at defervescence; hematocrit rising with plasma leak', 'Leukopenia is typical'],
  ['Typhoid fever', 'Blood culture positive in week 1 (bone marrow culture is more sensitive); Widal weak', 'Culture grows Salmonella Typhi', 'Platelets may be low, usually less than in dengue', 'Leukopenia or normal count; relative bradycardia is a clue'],
  ['Malaria', 'Thick and thin film or rapid antigen test; repeat if negative', 'Film shows ring forms, gametocytes or schizonts', 'Thrombocytopenia is very common', 'Anemia, normal or low white cells'],
  ['Bacterial sepsis', 'Blood culture positive; Gram stain from the bottle', 'Organism grows', 'May be low (consumption)', 'High white count with left shift, or low in severe sepsis'],
  ['Immune thrombocytopenia (ITP) as a look-alike', 'Viral and bacterial tests negative', 'Isolated low platelets; fever is not part of ITP', 'Very low, large platelets on the film', 'Normal white cells and hemoglobin']
 ],
 patterns: [
  ['Day 3 fever, NS1 positive, platelets 80, hematocrit rising', 'Dengue: monitor for the critical phase at defervescence'],
  ['Day 8 fever, NS1 negative, IgM positive', 'Dengue is still possible: antigen markers disappear after day 5; IgM persists'],
  ['Week 1 fever with relative bradycardia and leukopenia, culture positive', 'Typhoid fever: report the susceptibility carefully (resistance is common)'],
  ['Fever after travel, first malaria film negative', 'Repeat the film every 12 to 24 hours for up to three sets']
 ],
 traps: [
  'Dengue NS1 and PCR become negative after about day 5; a negative NS1 on day 7 does not exclude dengue. Send IgM.',
  'The Widal test cannot be interpreted without paired samples and a local cut-off; blood culture in the first week is more reliable.',
  'Platelets of 20 in a clumped sample may be a pseudothrombocytopenia; look at the film before acting on a very low value.'
 ],
 questions: [
  { level: 'scenario', q: 'A traveller has fever for 7 days, platelets 70 and a negative dengue NS1. Does this exclude dengue?', a: 'No. NS1 and PCR are positive mainly on days 1 to 5. At day 7 the useful test is dengue IgM (appearing from about day 4 to 5), with IgG to separate a first from a second infection. Also exclude malaria and typhoid with a film and blood culture.' },
  { level: 'tricky', q: 'Which blood-count change signals plasma leakage in dengue?', a: 'A rising hematocrit with a falling platelet count around the time the fever settles (defervescence, days 3 to 7). The leaked plasma thickens the blood; the hematocrit and platelets together are a warning of the critical phase.' }
 ],
 related: ['fever-tropical-timing', 'consumption-thrombocytopenia', 'igm-igg-timing', 'bleeding-workup']
},
{
 id: 'primary-haemostasis-screen', kind: 'differentiator', title: 'Screening primary hemostasis: bleeding time, platelet count, PT and aPTT',
 summary: 'A platelet plug problem (mucosal bleeding, bruising) shows a normal PT and aPTT. The count and platelet function tests answer it, and the old bleeding time is now rarely used.',
 tests: [
  { id: 'bleeding-time', focus: 'Ivy method; poor reproducibility; replaced by PFA-100 and platelet function tests' },
  { id: 'platelets-primary', focus: 'Count, film and platelet function disorders' },
  { id: 'aptt-pt', focus: 'Coagulation screen: normal in pure platelet disorders' },
  { id: 'd-dimer-platelets', focus: 'Platelet count and D-dimer in consumption' }
 ],
 why: [
  { t: 'Skin and mucosal bleeding', s: 'bruises, nosebleeds, heavy periods', c: 'w' },
  { t: 'Platelet count and film', s: 'low or normal?', c: 'b' },
  { t: 'PT and aPTT', s: 'normal points to platelets or vWF', c: 'h' },
  { t: 'Function tests', s: 'PFA-100, aggregation, vWF', c: 'b' }
 ],
 whyText: '<p>The platelet plug forms first and is made of platelets stuck to the vessel wall by von Willebrand factor; the clotting factors build the fibrin net afterward. A weak plug causes <b>skin and mucosal bleeding</b> and gives a normal PT and aPTT; a clotting factor problem causes deep bleeding into joints and muscle and prolongs the clotting tests. The <b>bleeding time</b> was the classic test of the plug, but it is invasive, poorly reproducible and does not predict surgical bleeding, so it is not recommended before surgery. Platelet count, PFA-100 or platelet aggregation and von Willebrand tests are used instead.</p>',
 compare: [
  ['Low platelet count (ITP, marrow failure)', 'Prolonged when the count is very low (below about 100 ×10⁹/L)', 'Count low; film shows few, large platelets in ITP', 'PT and aPTT normal', 'D-dimer normal unless consumption'],
  ['Aspirin or clopidogrel effect', 'Prolonged despite normal count', 'Count normal', 'PT and aPTT normal', 'Normal'],
  ['von Willebrand disease', 'May be prolonged; normal in mild disease', 'Count normal', 'aPTT may be prolonged (low factor VIII); PT normal', 'Normal'],
  ['Glanzmann or Bernard-Soulier', 'Markedly prolonged', 'Normal or low (large platelets in Bernard-Soulier)', 'PT and aPTT normal', 'Normal'],
  ['Hemophilia A or B', 'Normal', 'Normal', 'aPTT prolonged; PT normal', 'Normal']
 ],
 patterns: [
  ['Nosebleeds, bruising, normal PT and aPTT, platelets 12', 'Thrombocytopenia: confirm on the film and exclude clumping'],
  ['Mucosal bleeding, normal count, normal PT and aPTT, on aspirin', 'Platelet function defect from the drug: PFA-100 closure time prolonged'],
  ['Heavy periods, prolonged aPTT, low factor VIII and low vWF', 'Von Willebrand disease: test vWF antigen and activity'],
  ['Joint bleed with isolated prolonged aPTT, normal count', 'Hemophilia: factor VIII and IX assays']
 ],
 traps: [
  'A normal bleeding time does not exclude mild von Willebrand disease, and a prolonged one in a patient on aspirin is expected.',
  'Normal PT and aPTT do not exclude a bleeding disorder: platelet function defects, factor XIII deficiency and mild vWD can all be missed.',
  'Before any invasive test, the bleeding history is more useful than routine screening tests.'
 ],
 questions: [
  { level: 'recall', q: 'Why is the bleeding time rarely used now?', a: 'It is invasive (a skin cut), poorly reproducible between operators, leaves a scar and does not predict surgical bleeding. PFA-100 closure time, platelet aggregation and vWF assays are used instead.' },
  { level: 'scenario', q: 'A woman with heavy periods and easy bruising has platelets 280, PT 12 s and aPTT 38 s (slightly prolonged). Which disorder is likely, and which tests follow?', a: 'Von Willebrand disease: the plug is weak (mucosal bleeding) and the low factor VIII that vWF protects can prolong the aPTT slightly. Next: vWF antigen, vWF activity (ristocetin cofactor) and factor VIII, repeated if borderline because vWF rises with stress and estrogen.' }
 ],
 related: ['bleeding-workup', 'prolonged-aptt-mixing', 'consumption-thrombocytopenia', 'vitamin-k-warfarin']
},
{
 id: 'male-fertility-semen-hormones', kind: 'pattern', title: 'Male infertility: semen analysis with FSH, LH and prolactin',
 summary: 'The semen count shows what the testes produce; FSH, LH and prolactin show whether the problem is in the testes or in the pituitary that drives them.',
 tests: [
  { id: 'semen-analysis', focus: 'Count, motility, morphology, volume and pH on a fresh sample' },
  { id: 'fsh-lh-sex', focus: 'High FSH: testicular failure; low or normal: pituitary or hypothalamus' },
  { id: 'prolactin-gh-adh', focus: 'High prolactin lowers LH and testosterone' },
  { id: 'tsh-ft4', focus: 'Thyroid disease as a reversible cause' }
 ],
 why: [
  { t: 'Couple cannot conceive', s: 'one year of trying', c: 'w' },
  { t: 'Semen analysis', s: 'two samples, 2 to 7 days apart', c: 'b' },
  { t: 'FSH, LH, testosterone', s: 'testis or pituitary?', c: 'h' },
  { t: 'Prolactin and TSH', s: 'treatable causes', c: 'b' }
 ],
 whyText: '<p>The pituitary releases LH, which drives testosterone, and FSH, which supports sperm production. When the testis fails, the pituitary shouts louder: <b>FSH and LH rise</b>. When the pituitary or hypothalamus fails, FSH and LH are low or normal and so is testosterone. A single abnormal semen result is repeated after at least 2 to 3 weeks, because counts vary widely. The sample must be collected after 2 to 7 days without ejaculation, kept at body temperature and examined within about one hour.</p>',
 compare: [
  ['Primary testicular failure (e.g. Klinefelter, past mumps or chemotherapy)', 'Very low count or none (azoospermia)', 'FSH and LH high; testosterone low or low-normal', 'Normal', 'Normal'],
  ['Pituitary or hypothalamic failure', 'Low count', 'FSH and LH low or inappropriately normal; testosterone low', 'Check prolactin and other pituitary hormones', 'Normal'],
  ['Hyperprolactinemia (e.g. prolactinoma)', 'Low count, low libido', 'LH and testosterone low', 'Prolactin high', 'May be normal'],
  ['Hypothyroidism or hyperthyroidism', 'Count and motility can fall', 'May alter sex hormone binding', 'Normal unless pituitary disease', 'TSH abnormal; correct and retest'],
  ['Blockage of the sperm ducts (obstructive azoospermia)', 'No sperm in the semen but normal testes; low volume and low pH can point to absent seminal vesicles', 'FSH normal; testosterone normal', 'Normal', 'Normal']
 ],
 patterns: [
  ['No sperm, FSH 25 IU/L, small testes', 'Primary testicular failure: karyotype and genetic tests'],
  ['No sperm, normal FSH and testes, low semen volume', 'Obstruction: ultrasound and genetic testing for duct absence'],
  ['Low testosterone with low LH and FSH', 'Look for a pituitary cause: prolactin, MRI, other hormones'],
  ['Count falls after a feverish illness', 'Counts recover over about 3 months (sperm cycle); repeat later']
 ],
 traps: [
  'One abnormal semen result is not a diagnosis: repeat with correct abstinence time and handling, because the sample is time- and temperature-sensitive.',
  'A cold or delayed sample falsely lowers motility; a sample collected in a standard (spermicidal) condom or lubricant is invalid.',
  'Normal FSH with no sperm does not mean normal testes; obstruction also gives this pattern.'
 ],
 questions: [
  { level: 'scenario', q: 'A man has azoospermia on two samples. FSH is 28 IU/L and testosterone is low. Where is the problem, and what next?', a: 'The testis (primary testicular failure): raised FSH shows the pituitary is trying to drive sperm production without a response. Next: karyotype (Klinefelter syndrome) and Y-chromosome microdeletion testing, and a clinical review for past mumps, cryptorchidism or chemotherapy.' },
  { level: 'recall', q: 'How should a semen sample be collected and handled?', a: 'After 2 to 7 days without ejaculation, in a sterile non-toxic container (no standard condom), kept at body temperature and delivered within about 1 hour, labelled with time of collection and any lost fraction.' }
 ],
 related: ['amenorrhea-infertility-workup', 'pregnancy-hcg-and-screening', 'adrenal-axis-electrolytes', 'water-balance']
},
{
 id: 'fever-fluids-and-concentration', kind: 'cause-effect', title: 'Heat, sweat and dehydration: how the blood concentrates',
 summary: 'When water is lost faster than it is replaced, sodium, urea, creatinine, hematocrit and albumin all rise together. The pattern separates dehydration from a true change in one organ.',
 tests: [
  { id: 'temp-fluid-regulation', focus: 'Hypothalamus, skin, kidney and ADH control of heat and water' },
  { id: 'cbc-indices', focus: 'Hematocrit and hemoglobin rise on concentration' },
  { id: 'sodium', focus: 'High in water loss, low in water excess' },
  { id: 'urea', focus: 'Urea and creatinine rise in dehydration (urea first)' },
  { id: 'urine-physical', focus: 'Concentrated, dark urine with a high specific gravity' }
 ],
 why: [
  { t: 'Fever, sweat, vomiting, diarrhea', s: 'water lost', c: 'w' },
  { t: 'Blood concentrates', s: 'hematocrit, albumin, sodium up', c: 'b' },
  { t: 'Kidney saves water', s: 'dark, concentrated urine', c: 'h' },
  { t: 'Urea above creatinine', s: 'pre-renal pattern', c: 'b' }
 ],
 whyText: '<p>The hypothalamus senses heat and blood concentration. It widens skin vessels and triggers sweating to lose heat, and releases <b>ADH</b> to make the kidney save water. If water loss continues, the plasma becomes more concentrated: <b>hematocrit, sodium, albumin, urea and creatinine all rise</b> together, and the urine becomes dark with a high specific gravity. When the patient is rehydrated these values fall again, which is why a result must be read against the clinical picture and the time of the sample.</p>',
 compare: [
  ['Dehydration (sweat, vomiting, poor intake)', 'Heat, sweat and vomiting lose water; ADH is released', 'Hematocrit and hemoglobin raised; return to normal after fluids', 'Raised or high-normal', 'Urea raised more than creatinine', 'Dark, specific gravity high (above about 1.020)'],
  ['Overhydration or fluid overload', 'Water excess; ADH is suppressed', 'Hematocrit lowered by dilution', 'Low', 'Normal or low', 'Pale and dilute'],
  ['Diabetes insipidus', 'ADH is missing or ineffective: water is lost in the urine', 'Concentrated blood if water is not drunk', 'High', 'Normal to mildly raised', 'Very dilute despite high sodium'],
  ['Heat stroke', 'Cooling fails; core temperature above about 40 °C', 'Concentrated; platelets may fall', 'Raised', 'Raised; check creatinine and CK for injury', 'Dark; myoglobin may turn the dipstick blood-positive'],
  ['Pregnancy (physiological dilution)', 'Plasma volume rises substantially', 'Hemoglobin falls by dilution', 'Slightly low', 'Low-normal', 'Normal or mildly dilute']
 ],
 patterns: [
  ['Sodium 150, urea 18 mmol/L, hematocrit up, urine very dark', 'Dehydration: confirm response to fluids'],
  ['Sodium 128 in a patient who drank large volumes of water', 'Water excess: dilution; check urine osmolality and exclude SIADH'],
  ['Sodium high and urine very dilute', 'Diabetes insipidus: water deprivation or ADH testing'],
  ['Hemoglobin falls 1 g/dL after a liter of IV fluid with no bleeding', 'Dilution: not an indication of blood loss']
 ],
 traps: [
  'A high hematocrit in a dehydrated patient can hide an underlying anemia; recheck after rehydration.',
  'Samples drawn from an arm with an IV drip are diluted: every analyte falls and glucose may rise.',
  'A urea above creatinine is a pre-renal clue, but gut bleeding and high-protein diets also raise urea.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with 3 days of vomiting has sodium 149 mmol/L, urea 16 mmol/L and hematocrit 0.52. What is the unifying explanation, and what test follows treatment?', a: 'Dehydration: water loss concentrates the plasma, raising sodium, urea (more than creatinine), hematocrit and albumin. Repeat the results after rehydration; if urea and creatinine do not normalize, kidney injury has to be considered.' },
  { level: 'recall', q: 'Which hormone makes the kidney save water, and what does it do to the urine?', a: 'ADH (vasopressin) from the posterior pituitary opens water channels in the collecting duct; urine becomes concentrated and low in volume.' }
 ],
 related: ['water-balance', 'prerenal-renal-postrenal', 'urea-liver-ammonia', 'adrenal-axis-electrolytes']
},
{
 id: 'ggt-alp-ast-alt-alcohol-bone', kind: 'differentiator', title: 'GGT with ALP and AST:ALT: liver, alcohol, bile ducts or bone',
 summary: 'ALP comes from liver and bone; GGT tells which. AST:ALT above 2 points to alcohol; vitamin D deficiency raises ALP with low calcium.',
 tests: [
  { id: 'ggt', focus: 'Raised with ALP: liver or bile; normal with raised ALP: bone' },
  { id: 'alp', focus: 'Liver, bone, placenta and intestine isoenzymes' },
  { id: 'ast-alt', focus: 'AST:ALT above 2 in alcoholic liver disease' },
  { id: 'vitamin-d', focus: 'Deficiency causes osteomalacia and raised ALP' }
 ],
 why: [
  { t: 'ALP raised', s: 'liver or bone?', c: 'w' },
  { t: 'Add GGT', s: 'raised: bile or liver source', c: 'b' },
  { t: 'GGT normal', s: 'bone, growth, pregnancy', c: 'h' },
  { t: 'AST:ALT and vitamin D', s: 'alcohol or osteomalacia', c: 'b' }
 ],
 whyText: '<p>ALP is made in bile-duct cells, bone-forming cells (osteoblasts), the placenta and the gut, so a raised ALP alone does not name the organ. <b>GGT</b> is made in the liver and bile ducts but not in bone, so a raised ALP with a raised GGT points to the liver or bile ducts, and a raised ALP with a normal GGT points to bone (growing child, healing fracture, Paget disease, osteomalacia) or, in the third trimester, the placenta. GGT is also sensitive to alcohol and to enzyme-inducing drugs. In alcoholic liver disease AST is usually higher than ALT (ratio above 2) and both are typically below about 300 U/L.</p>',
 compare: [
  ['Biliary obstruction or cholestasis', 'GGT raised, usually in step with ALP', 'ALP raised (often above 3 times normal)', 'AST and ALT mildly to moderately raised', 'Normal'],
  ['Alcoholic liver disease', 'GGT raised, often out of proportion', 'ALP normal or mildly raised', 'AST:ALT above 2; both below about 300 U/L', 'Normal'],
  ['Osteomalacia or rickets (vitamin D deficiency)', 'GGT normal', 'ALP raised (bone isoenzyme)', 'Normal', 'Low (25-hydroxy vitamin D)'],
  ['Paget disease of bone', 'GGT normal', 'ALP markedly raised', 'Normal', 'Normal or low'],
  ['Pregnancy (third trimester) or growing child', 'GGT normal', 'ALP raised physiologically (placenta, bone)', 'Normal', 'Normal']
 ],
 patterns: [
  ['ALP 420, GGT 380, bilirubin raised', 'Cholestasis: imaging of the bile ducts'],
  ['ALP 420, GGT normal, low calcium, low vitamin D', 'Osteomalacia: treat vitamin D deficiency'],
  ['AST 180, ALT 70, GGT markedly raised', 'Alcoholic liver injury: ask about drinking; macrocytosis supports'],
  ['Isolated GGT rise on enzyme-inducing drugs (phenytoin)', 'Drug induction: not necessarily liver disease']
 ],
 traps: [
  'GGT is not specific: alcohol, drugs, obesity, fatty liver and diabetes all raise it, so use it to locate an ALP source, not to diagnose alcohol misuse alone.',
  'In childhood and pregnancy a raised ALP with normal GGT is normal; use age- and pregnancy-specific ranges.',
  'AST also comes from muscle and red cells; check CK and look for hemolysis before attributing a high AST to the liver.'
 ],
 questions: [
  { level: 'tricky', q: 'ALP is 380 U/L with a normal GGT in a 55-year-old woman. Where does the ALP come from, and what is the likely next test?', a: 'Bone: GGT is normal, so the liver is unlikely. Check calcium, phosphate, PTH and 25-hydroxy vitamin D (osteomalacia is common) and consider ALP isoenzymes or imaging if Paget disease or metastases are suspected.' },
  { level: 'recall', q: 'What AST:ALT ratio suggests alcoholic liver disease, and what usually accompanies it?', a: 'AST:ALT above 2 with both enzymes below about 300 U/L, a raised GGT and often a raised MCV and triglycerides.' }
 ],
 related: ['r-factor-lft-patterns', 'jaundice-triad', 'calcium-axis', 'bile-obstruction-and-fat-malabsorption']
},
{
 id: 'liver-injury-timeline', kind: 'cause-effect', title: 'Acute liver injury: which test moves first and which stays normal',
 summary: 'AST and ALT rise within hours, the INR within days, bilirubin later, and albumin barely moves in acute disease. Knowing the half-lives tells you how severe the injury is.',
 tests: [
  { id: 'lft-patterns', focus: 'Hepatocellular, cholestatic and mixed patterns by R factor' },
  { id: 'ast-alt', focus: 'Enzymes leak first; very high values in hepatitis and ischemia' },
  { id: 'pt-inr', focus: 'Factor VII half-life is about 6 hours: INR shows synthetic failure within days' },
  { id: 'albumin', focus: 'Half-life about 20 days: normal in acute injury' },
  { id: 'bilirubin', focus: 'Rises after the enzymes; shows the clearance failing' }
 ],
 why: [
  { t: 'Liver cells injured', s: 'AST and ALT leak in hours', c: 'w' },
  { t: 'Synthesis falls', s: 'INR rises in 1 to 3 days', c: 'b' },
  { t: 'Clearance falls', s: 'bilirubin rises', c: 'h' },
  { t: 'Albumin last', s: 'weeks to fall', c: 'b' }
 ],
 whyText: '<p>Each test has a different <b>time scale</b>. Enzymes sit inside the cell and appear in the blood the moment it is damaged. The INR depends on clotting factors with very short half-lives (factor VII about 6 hours), so it rises within one to three days of failing synthesis and is the best early marker of severity. Albumin has a half-life of about 20 days, so it stays normal in a short illness and falls only in chronic disease. Bilirubin rises when the liver can no longer take it up and excrete it.</p>',
 compare: [
  ['Acute viral hepatitis', 'Hepatocellular: R factor above 5', 'ALT above AST; often 10 to 100 times normal', 'Normal unless severe; a rising INR signals failure', 'Normal', 'Rises after a few days; jaundice follows'],
  ['Acute liver failure (e.g. paracetamol overdose)', 'Hepatocellular; very high enzymes, then falling', 'Very high, then falls as the liver cells die', 'Rapid rise; a rising INR is a poor sign', 'Normal or only slightly low', 'Rises'],
  ['Ischemic hepatitis (shock liver)', 'Hepatocellular; thousands within a day', 'AST and ALT rise to thousands and fall fast', 'Mild rise', 'Normal', 'Mild rise'],
  ['Chronic cirrhosis', 'Mixed pattern or near-normal enzymes', 'Normal or mildly raised', 'Raised and does not correct with vitamin K', 'Low (it takes weeks)', 'Raised in decompensation'],
  ['Cholestasis (obstruction)', 'Cholestatic: R factor below 2', 'Mild to moderate rise', 'Prolonged but corrects with vitamin K', 'Normal', 'Rises with ALP and GGT']
 ],
 patterns: [
  ['AST 3,500, ALT 3,200, INR 1.2, bilirubin 40 µmol/L', 'Acute hepatocellular injury (viral, drug, ischemia): repeat the INR daily'],
  ['AST and ALT falling quickly while INR and bilirubin rise', 'Liver failure, not recovery: urgent clinical review'],
  ['Normal enzymes, low albumin, long-standing ascites', 'Chronic liver disease'],
  ['Prolonged INR that corrects after vitamin K', 'Vitamin K deficiency (cholestasis, malabsorption, antibiotics), not liver failure']
 ],
 traps: [
  'Falling AST and ALT do not always mean recovery: in liver failure there are no cells left to leak enzymes.',
  'Albumin is normal in the first days of acute liver disease. A low albumin points to a longer-standing problem or to loss elsewhere.',
  'An isolated prolonged INR needs a vitamin K challenge before it is blamed on the liver.'
 ],
 questions: [
  { level: 'scenario', q: 'On day 2 after a paracetamol overdose, ALT is falling but INR has risen from 1.4 to 3.5. How do you read it?', a: 'Not recovery. The INR shows the failing synthetic function and the ALT falls because liver cells are dying. This is liver failure and needs urgent escalation (N-acetylcysteine, transplant assessment).' },
  { level: 'recall', q: 'Why is the INR an early marker but albumin a late one?', a: 'Factor VII has a half-life of about 6 hours so the INR changes within days; albumin has a half-life of about 20 days, so it falls only after weeks.' }
 ],
 related: ['liver-synthetic-function', 'r-factor-lft-patterns', 'vitamin-k-warfarin', 'jaundice-triad']
},
{
 id: 'low-albumin-and-protein-loss', kind: 'differentiator', title: 'Low total protein and albumin: five different causes',
 summary: 'A low albumin comes from too little made (liver, malnutrition), too much lost (urine, gut, burns), dilution, or inflammation. The urine dipstick, CRP and the globulin gap separate them.',
 tests: [
  { id: 'total-protein', focus: 'Albumin plus globulins: a normal total can hide a low albumin' },
  { id: 'albumin', focus: 'Half-life of 20 days; negative acute-phase protein' },
  { id: 'urine-dipstick-chem', focus: 'Protein in urine: nephrotic loss' },
  { id: 'crp', focus: 'Inflammation lowers albumin' },
  { id: 'plasma-proteins', focus: 'Globulins and the albumin-to-globulin ratio' }
 ],
 why: [
  { t: 'Albumin low', s: 'five routes', c: 'w' },
  { t: 'Urine protein?', s: 'kidney loss', c: 'b' },
  { t: 'CRP raised?', s: 'inflammation', c: 'h' },
  { t: 'Globulins high or low?', s: 'electrophoresis', c: 'b' }
 ],
 whyText: '<p>Albumin is made only by the liver and has a long half-life, so a low value reflects weeks of change. It falls when <b>synthesis is low</b> (cirrhosis, malnutrition), when it is <b>lost</b> in the urine (nephrotic syndrome), gut (protein-losing enteropathy) or skin (burns), when the blood is <b>diluted</b> (IV fluid, pregnancy, heart failure) and during <b>inflammation</b>, because albumin is a negative acute-phase protein. Total protein can be normal if globulins rise as albumin falls, so the albumin-to-globulin ratio and electrophoresis give more information than the total alone.</p>',
 compare: [
  ['Nephrotic syndrome', 'Total protein low', 'Very low (often below 25 g/L)', 'Protein 3+ or more; urine protein-to-creatinine ratio high', 'Normal or mildly raised', 'Low albumin, raised alpha-2 band, low gamma'],
  ['Cirrhosis or liver failure', 'Low', 'Low; INR raised', 'Negative or trace', 'Normal', 'Gamma globulins raised (polyclonal); low A/G ratio'],
  ['Chronic inflammation or infection', 'Normal or low', 'Low (negative acute-phase protein)', 'Negative', 'Raised', 'Alpha and gamma globulins raised; low A/G ratio'],
  ['Protein-losing enteropathy or malnutrition', 'Low', 'Low; globulins low as well', 'Negative', 'Normal', 'Globulins low as well (gamma globulin lost in the gut)'],
  ['Dilution (IV fluid, pregnancy)', 'Slightly low', 'Slightly low; all proteins and hemoglobin fall together', 'Negative', 'Normal', 'All fractions fall in proportion']
 ],
 patterns: [
  ['Albumin 18 g/L, heavy proteinuria, high cholesterol', 'Nephrotic syndrome'],
  ['Albumin 25 g/L, normal urine protein, INR 1.8', 'Liver synthetic failure'],
  ['Albumin 28 g/L, CRP 150, no urine protein', 'Acute inflammation: albumin will recover with the illness'],
  ['Total protein normal but albumin low, globulins high', 'Look for a monoclonal band or chronic inflammation on electrophoresis']
 ],
 traps: [
  'A normal total protein does not exclude a low albumin if globulins are raised.',
  'A sample taken from the arm of an IV drip lowers albumin and total protein: this is a pre-analytical dilution.',
  'Albumin falls in acute inflammation without any disease of the liver or kidney, so do not label it malnutrition without context.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient has albumin 20 g/L, normal INR and 4+ protein on the dipstick. What is the main cause, and what confirms it?', a: 'Urinary protein loss (nephrotic syndrome): the normal INR argues against liver synthetic failure and the dipstick shows the loss. Confirm with a urine protein-to-creatinine ratio or 24-hour urine protein and check cholesterol and edema.' },
  { level: 'tricky', q: 'Why can the total protein be normal in a patient with a very low albumin?', a: 'Because globulins (immunoglobulins, acute-phase proteins) can rise as albumin falls, for instance in chronic inflammation, liver disease or myeloma, so the sum stays near normal. Check the globulin gap and electrophoresis.' }
 ],
 related: ['nephrotic-syndrome', 'protein-electrophoresis-patterns', 'liver-synthetic-function', 'urea-liver-ammonia']
},
{
 id: 'inborn-errors-ammonia-amino-acids', kind: 'pattern', title: 'A sick newborn: ammonia, blood gas, urea and amino acids',
 summary: 'High ammonia with a low urea suggests a urea-cycle defect; a high anion-gap acidosis suggests an organic acid disorder. Amino acids and urine crystals complete the picture.',
 tests: [
  { id: 'amino-ammonia', focus: 'Ammonia on ice, plasma amino acids and urine organic acids' },
  { id: 'blood-gas', focus: 'Respiratory alkalosis (urea cycle) or metabolic acidosis (organic acid)' },
  { id: 'urea', focus: 'Low urea with high ammonia points to the urea cycle' },
  { id: 'urine-crystals', focus: 'Cystine crystals in cystinuria; other crystals by pH' }
 ],
 why: [
  { t: 'Poor feeding, vomiting, lethargy', s: 'newborn deteriorates', c: 'w' },
  { t: 'Ammonia and blood gas', s: 'on ice, at once', c: 'b' },
  { t: 'Urea, glucose, ketones', s: 'which pathway?', c: 'h' },
  { t: 'Amino and organic acids', s: 'specialist lab', c: 'b' }
 ],
 whyText: '<p>Ammonia is made when amino acids are broken down; the liver turns it into urea through the urea cycle. If the cycle is blocked, ammonia rises and urea stays low, and the high ammonia stimulates breathing, giving an early <b>respiratory alkalosis</b>. In organic acidemias an acid builds up instead: a <b>high anion-gap metabolic acidosis</b> with ketones, often with raised ammonia. Hypoglycemia without ketones suggests a fatty-acid oxidation defect. The sample matters: ammonia must go on ice, reach the lab within minutes and come from a free-flowing vessel without a tourniquet, or it rises spuriously.</p>',
 compare: [
  ['Urea cycle defect', 'Ammonia very high (hundreds to thousands of µmol/L)', 'Respiratory alkalosis early, mixed later', 'Urea low', 'Orotic acid raised in urine (OTC deficiency); no crystals'],
  ['Organic acidemia (e.g. methylmalonic)', 'Ammonia raised', 'High anion-gap metabolic acidosis, ketones high', 'Normal or raised', 'Abnormal organic acids in urine'],
  ['Fatty-acid oxidation defect', 'Ammonia mildly raised', 'Mild acidosis', 'Normal', 'Hypoketotic hypoglycemia; abnormal acylcarnitines'],
  ['Cystinuria (kidney stones, not a newborn emergency)', 'Normal', 'Normal', 'Normal', 'Urine cystine, ornithine, lysine and arginine high; hexagonal cystine crystals in acid urine'],
  ['Sample artifact (hard draw, delayed, no ice)', 'Falsely high', 'Normal or abnormal as drawn', 'Normal', 'Repeat on ice before diagnosing']
 ],
 patterns: [
  ['Day-3 newborn: ammonia 800 µmol/L, respiratory alkalosis, urea low', 'Urea-cycle defect: stop protein, urgent specialist care'],
  ['High anion-gap acidosis, ketones, ammonia mildly raised', 'Organic acidemia: urine organic acids'],
  ['Hypoglycemia with no ketones', 'Fatty-acid oxidation disorder'],
  ['Hexagonal crystals in acid urine of a stone former', 'Cystine: confirm with urine amino acids (cystinuria)']
 ],
 traps: [
  'Ammonia must be collected on ice and analyzed within minutes; a delayed or hemolyzed sample is falsely high.',
  'A low urea in the context of high ammonia is a clue to the urea cycle, but a normal urea does not exclude other metabolic diseases.',
  'Respiratory alkalosis in a sick neonate is not a minor finding: think of ammonia.'
 ],
 questions: [
  { level: 'scenario', q: 'A 3-day-old is lethargic. Blood gas shows pH 7.55 and low pCO2; ammonia is 900 µmol/L and urea is low. What is the likely group of disease, and why is the gas alkalotic?', a: 'A urea-cycle disorder. The very high ammonia stimulates the respiratory center and causes hyperventilation, giving a respiratory alkalosis; the blocked cycle means little urea is made.' },
  { level: 'recall', q: 'How should an ammonia sample be collected?', a: 'Free-flowing venous or arterial sample without prolonged tourniquet, in the correct tube (usually heparin or EDTA, per the lab), placed on ice at once and analyzed within about 15 to 20 minutes; avoid hemolysis and smoking contamination.' }
 ],
 related: ['urea-liver-ammonia', 'glucose-ketones', 'kidney-stones', 'potassium-acid-base']
},
{
 id: 'fat-malabsorption-vitamins-inr', kind: 'cause-effect', title: 'Fat malabsorption: stool fat, fat-soluble vitamins and the INR',
 summary: 'When bile or pancreatic enzymes are missing, fat is not absorbed and neither are vitamins A, D, E and K. The stool shows the fat, and the INR and vitamin D show the consequences.',
 tests: [
  { id: 'bile-fat', focus: 'Bile salts emulsify fat; obstruction removes them from the gut' },
  { id: 'stool-analysis', focus: 'Fat (Sudan stain), pale bulky stool, fecal elastase' },
  { id: 'vitamin-k', focus: 'Deficiency prolongs PT first; corrects with vitamin K' },
  { id: 'pt-inr', focus: 'Factor VII has the shortest half-life, so INR rises first' },
  { id: 'vitamin-d', focus: 'Low 25-hydroxy vitamin D, low calcium, raised ALP in osteomalacia' }
 ],
 why: [
  { t: 'No bile or no lipase', s: 'obstruction, pancreatic disease', c: 'w' },
  { t: 'Fat reaches the stool', s: 'pale, bulky, greasy', c: 'b' },
  { t: 'A, D, E, K lost', s: 'fat-soluble vitamins', c: 'h' },
  { t: 'INR rises', s: 'corrects with vitamin K', c: 'b' }
 ],
 whyText: '<p>Bile salts and pancreatic lipase are needed to absorb fat. Without them, fat leaves in the stool (<b>steatorrhea</b>) and the fat-soluble vitamins are lost with it. <b>Vitamin K</b> is needed to carboxylate factors II, VII, IX and X, so the PT and INR rise, and the prolonged INR corrects after parenteral vitamin K. <b>Vitamin D</b> deficiency lowers calcium and raises ALP and PTH, causing osteomalacia. Fecal elastase (low in pancreatic insufficiency) and a quantitative fecal fat show whether the problem lies in the pancreas or the gut wall.</p>',
 compare: [
  ['Biliary obstruction (stone, tumour)', 'Bile salts do not reach the gut; bilirubin and ALP raised', 'Pale, greasy stool; fat raised', 'Deficient over time', 'Prolonged; corrects with parenteral vitamin K', 'Low over months'],
  ['Chronic pancreatitis or cystic fibrosis', 'Bile normal; lipase is missing', 'Steatorrhea; fecal elastase low', 'Deficient in advanced disease', 'May be prolonged late', 'Low (A, D, E, K malabsorption)'],
  ['Coeliac disease', 'Bile normal; the gut wall fails to absorb', 'Fatty stool; elastase normal', 'May be low', 'May be prolonged', 'Low'],
  ['Antibiotic-induced vitamin K deficiency', 'Normal', 'Normal', 'Gut bacteria that make K2 are reduced and intake is low', 'Prolonged; corrects with vitamin K', 'Normal'],
  ['Liver failure (not malabsorption)', 'Bile production falls', 'Normal', 'Normal stores', 'Prolonged; does not correct with vitamin K', 'Normal or low']
 ],
 patterns: [
  ['Pale stool, dark urine, itching, prolonged INR', 'Cholestasis: give vitamin K and image the bile ducts'],
  ['Greasy loose stool, weight loss, low fecal elastase', 'Pancreatic insufficiency'],
  ['INR prolonged and corrected after vitamin K', 'Deficiency of vitamin K, not synthetic liver failure'],
  ['Low calcium, high ALP, bone pain, low vitamin D', 'Osteomalacia from malabsorption']
 ],
 traps: [
  'A prolonged INR in cholestasis may be vitamin K deficiency, not liver failure; test with a vitamin K dose before judging liver function.',
  'Fecal elastase is falsely low in watery diarrhea because of dilution; use a formed stool.',
  'The stool fat stain gives only a qualitative impression; quantitative collection needs a measured fat diet and a timed sample.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with pale stools and jaundice has an INR of 2.4. After intravenous vitamin K the INR falls to 1.2. What does this show?', a: 'The prolonged INR was due to vitamin K deficiency from fat malabsorption (cholestasis), not from failing liver synthesis. If the liver cells had failed, the INR would not have corrected.' },
  { level: 'recall', q: 'Which vitamins are lost in fat malabsorption?', a: 'The fat-soluble vitamins A, D, E and K. The tests that show it are the INR (vitamin K), 25-hydroxy vitamin D and calcium and ALP (bone effects).' }
 ],
 related: ['bile-obstruction-and-fat-malabsorption', 'liver-synthetic-function', 'vitamin-k-warfarin', 'calcium-axis']
}
]);
