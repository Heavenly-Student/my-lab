/* Relationships for anemia and red cells (format: see relations.js).
   Facts are standard teaching consistent with the linked tests and RANGES.md (ABIM Jan 2026). Compare cells are HTML: write "below"/"above", not raw angle brackets. */
Lab.addRelations([
/* ---------- Anemia and red cells ---------- */
{
 id: 'anemia-by-mcv', kind: 'differentiator', title: 'Anemia work-up: MCV first, then iron, B12, folate and reticulocytes',
 summary: 'The MCV and RDW put an anemia in a small group; ferritin, B12, folate and the reticulocyte response then name the cause.',
 tests: [
  { id: 'cbc-indices', focus: 'Hb, MCV, RDW and RBC count: the first sort' },
  { id: 'iron-studies', focus: 'Ferritin, TIBC and saturation for microcytic anemia' },
  { id: 'b12', focus: 'Macrocytic anemia and neuropathy; MMA and homocysteine' },
  { id: 'folate', focus: 'Macrocytic anemia; red-cell folate; pregnancy' },
  { id: 'esr-retic', focus: 'Reticulocyte response (RPI) and inflammation (ESR)' }
 ],
 why: [
  { t: 'Low Hb', s: 'CBC with indices', c: 'w' },
  { t: 'MCV and RDW', s: 'small, normal or large cells', c: 'b' },
  { t: 'Reticulocyte count', s: 'corrected, RPI', c: 'h' },
  { t: 'Small cells', s: 'ferritin, iron studies, Hb electrophoresis', c: 'b' },
  { t: 'Large cells', s: 'B12, folate, TSH, liver, film', c: 'b' },
  { t: 'Normal cells', s: 'RPI, LDH, haptoglobin, creatinine', c: 'h' }
 ],
 whyText: '<p>Red cells are made from iron and globin (small cells when either is short), and divide with the help of B12 and folate (large cells when DNA synthesis is slow). The MCV therefore points to the missing ingredient, and the RDW shows whether cells are of mixed size (iron deficiency, mixed deficiency) or uniform (thalassemia trait, chronic disease). The reticulocyte count then shows whether the marrow is responding (blood loss, hemolysis, treated deficiency) or not (deficiency, marrow failure, inflammation, kidney disease).</p>',
 compare: [
  ['Iron deficiency', 'Low Hb and MCV, high RDW, low RBC; Mentzer index above 13', 'Ferritin low (below about 30), TIBC high, saturation low', 'Normal', 'Normal', 'Retic low or inappropriately normal (RPI below 2); ESR normal'],
  ['Thalassemia trait', 'Mild anemia, very low MCV, normal RDW, high RBC; Mentzer index below 13', 'Normal ferritin and saturation', 'Normal', 'Normal (needs may rise)', 'Retic normal or slightly raised'],
  ['Anemia of chronic disease', 'Normocytic or slightly microcytic, normal RDW', 'Iron low, TIBC low or normal, ferritin normal or high', 'Normal', 'Normal', 'Retic low; ESR and CRP high'],
  ['B12 deficiency', 'High MCV, oval macrocytes, hypersegmented neutrophils; pancytopenia in severe cases', 'Normal (ferritin may be raised)', 'Low; MMA and homocysteine high', 'Normal or high', 'Retic low; LDH very high, mild indirect bilirubin'],
  ['Folate deficiency', 'High MCV, same film as B12', 'Normal', 'Normal; MMA normal', 'Low (red-cell folate shows stores); homocysteine high', 'Retic low'],
  ['Hemolysis or acute blood loss', 'Normocytic; MCV may rise slightly with reticulocytes', 'Normal; ferritin falls after chronic loss', 'Normal', 'May fall (hemolysis uses folate)', 'Retic high, RPI above 2']
 ],
 patterns: [
  ['Low MCV, high RDW, low ferritin', 'Iron deficiency: find the source of loss (gut, menstruation)'],
  ['MCV 65, RBC 5.6, normal ferritin and RDW', 'Thalassemia trait: confirm with Hb electrophoresis (HbA2)'],
  ['Normocytic anemia, ferritin normal or high, CRP raised', 'Anemia of chronic disease (ferritin below about 100 does not exclude iron deficiency with inflammation)'],
  ['High MCV, neuropathy, low retics', 'B12 deficiency: check MMA, homocysteine and intrinsic factor antibodies'],
  ['Normal MCV, high retics, high LDH, low haptoglobin', 'Hemolysis'],
  ['Normal MCV but high RDW', 'Mixed deficiency (iron plus B12 or folate) or early iron deficiency']
 ],
 traps: [
  'Ferritin is an acute-phase protein: a normal value in inflammation does not exclude iron deficiency, and the cutoff rises to about 100 ng/mL.',
  'A normal MCV with a high RDW can be two deficiencies cancelling each other (iron deficiency shrinks cells, B12 or folate deficiency enlarges them).',
  'Folic acid alone can improve the anemia of B12 deficiency and hide it while the nerve damage progresses: measure B12 first.',
  'Reticulocytosis itself raises the MCV, so brisk hemolysis or recovery can look mildly macrocytic.',
  'Do not interpret the reticulocyte percentage without correcting for the hematocrit (RPI).'
 ],
 questions: [
  { level: 'calculation', q: 'A woman has Hb 9.4 g/dL, MCV 68 fL and RBC 5.4 ×10¹²/L, with normal RDW and a normal ferritin. Calculate the Mentzer index and interpret it.', a: 'Mentzer = MCV ÷ RBC = 68 ÷ 5.4 = 12.6, below 13, which suggests thalassemia trait rather than iron deficiency (a high RBC count with very small cells and a normal RDW). Confirm with Hb electrophoresis or HPLC (HbA2 raised in beta-thalassemia trait) and do not start iron without iron deficiency.' },
  { level: 'scenario', q: 'A 70-year-old vegan has MCV 112 fL, Hb 8.0 g/dL, low reticulocytes and numbness in the feet. Folate is normal. What do you measure next, and what do you avoid?', a: 'Measure B12 (and MMA and homocysteine if borderline, plus anti-intrinsic factor antibodies). The picture is megaloblastic anemia with neuropathy. Avoid giving folic acid alone: it can correct the blood count and hide B12 deficiency while the neurological damage continues. Replace B12 first.' },
  { level: 'tricky', q: 'A patient has Hb 9.5 g/dL, MCV 88 fL (normal) and RDW 19%. Does a normal MCV exclude a deficiency anemia?', a: 'No. A high RDW with a normal MCV shows two populations of cells: for example iron deficiency (small cells) together with B12 or folate deficiency (large cells), as in celiac disease or after gastric surgery. Check the blood film, ferritin, B12 and folate.' }
 ],
 related: ['iron-deficiency-vs-chronic-vs-thalassemia', 'b12-folate-macrocytosis', 'hemolysis-or-blood-loss-retic', 'bleeding-workup']
},
{
 id: 'iron-deficiency-vs-chronic-vs-thalassemia', kind: 'differentiator', title: 'Small red cells: iron deficiency, chronic disease or thalassemia trait',
 summary: 'Three causes of microcytosis need three different treatments. Ferritin, transferrin saturation, RBC count and HbA2 separate them.',
 tests: [
  { id: 'cbc-indices', focus: 'MCV, RBC count, RDW and Mentzer index' },
  { id: 'iron-studies', focus: 'Ferritin, TIBC and saturation (and soluble transferrin receptor)' },
  { id: 'esr-retic', focus: 'Inflammation markers and reticulocyte hemoglobin content' },
  { id: 'hemoglobin-structure', focus: 'HbA2 and HbF by electrophoresis or HPLC' }
 ],
 why: [
  { t: 'Low MCV', s: 'confirm on the film', c: 'w' },
  { t: 'RDW and RBC count', s: 'Mentzer index', c: 'b' },
  { t: 'Ferritin and saturation', s: 'with CRP', c: 'h' },
  { t: 'Iron low or inflamed?', s: 'treat the cause', c: 'b' },
  { t: 'Iron normal, RBC high', s: 'Hb electrophoresis', c: 'w' }
 ],
 whyText: '<p>In iron deficiency the marrow lacks iron, so the cells are small, vary in size (high RDW) and are fewer in number. In thalassemia trait the globin chains are made unevenly, but iron is plentiful: the cells are tiny, uniform and numerous. In chronic disease hepcidin locks iron into stores and away from the marrow, so serum iron and saturation fall while ferritin stays normal or high. Giving iron helps only the first.</p>',
 compare: [
  ['Iron deficiency', 'MCV low, RDW high, RBC low; Mentzer above 13', 'Ferritin below about 30, TIBC high, saturation low; sTfR high', 'ESR normal; low reticulocyte hemoglobin content early', 'HbA2 normal or slightly low'],
  ['Anemia of chronic disease', 'Normocytic or mildly low MCV, RDW normal', 'Iron and TIBC low, saturation low, ferritin normal or high', 'ESR and CRP raised; retics low', 'Normal'],
  ['Chronic disease with true iron deficiency', 'Low MCV, RDW high', 'Ferritin up to about 100 (or 100 to 299 with saturation below 20%); sTfR high', 'ESR and CRP raised', 'Normal'],
  ['Beta-thalassemia trait', 'MCV very low (often below 70), RDW normal, RBC high; Mentzer below 13', 'Ferritin and saturation normal', 'Retics normal or slightly raised', 'HbA2 raised (about 3.5 to 7%), HbF may be raised'],
  ['Alpha-thalassemia trait', 'Low MCV, normal RDW, high RBC', 'Normal', 'Normal', 'HbA2 normal; diagnosed by DNA testing or by exclusion']
 ],
 patterns: [
  ['Low MCV, high RDW, low ferritin, high TIBC', 'Iron deficiency'],
  ['Low iron, low TIBC, normal or high ferritin, high CRP', 'Anemia of chronic disease'],
  ['Very low MCV, high RBC, normal ferritin, raised HbA2', 'Beta-thalassemia trait'],
  ['Low MCV, high RBC, normal ferritin, normal HbA2', 'Alpha-thalassemia trait (DNA testing) once iron deficiency is excluded'],
  ['Ferritin 60 ng/mL in chronic kidney disease with saturation 12%', 'Probable functional or true iron deficiency: the threshold is higher in inflammation']
 ],
 traps: [
  'Iron deficiency lowers HbA2, so a normal HbA2 in an iron-deficient patient can hide beta-thalassemia trait: repeat after iron repletion if suspicion remains.',
  'Giving iron to a thalassemia carrier without iron deficiency does not correct the MCV and risks overload.',
  'A high ferritin with low saturation in inflammation is not iron overload; overload is ferritin above about 1,000 ng/mL with saturation above 45%.',
  'Serum iron varies through the day and falls in infection: use saturation and ferritin together, and sample in the morning.'
 ],
 questions: [
  { level: 'scenario', q: 'A 25-year-old man has Hb 12.5 g/dL, MCV 62 fL, RBC 6.3 ×10¹²/L, RDW normal, ferritin 85 ng/mL and saturation 32%. He has been prescribed iron for months without a change in MCV. What is the likely diagnosis?', a: 'Thalassemia trait. Mentzer = 62 ÷ 6.3 = 9.8 (below 13), with a high RBC count, normal RDW and normal iron stores. Iron does not change the MCV in thalassemia. Confirm with Hb electrophoresis or HPLC (raised HbA2 in beta-thalassemia trait) and stop the iron if stores are replete.' },
  { level: 'tricky', q: 'A patient with rheumatoid arthritis and CRP 40 mg/L has Hb 10.5 g/dL, ferritin 70 ng/mL and transferrin saturation 12%. Is this only anemia of chronic disease?', a: 'Not necessarily. In inflammation the ferritin cutoff for iron deficiency is about 100 ng/mL (or 100 to 299 with saturation below 20%), so these values suggest true iron deficiency on top of inflammation. Soluble transferrin receptor, which is not an acute-phase protein, helps separate them. Look for a source of blood loss, such as NSAID gastropathy.' },
  { level: 'recall', q: 'Why is serum ferritin high in anemia of chronic disease while serum iron is low?', a: 'Inflammation raises hepcidin, which blocks iron release from stores and from gut absorption. Iron is trapped in macrophages and ferritin (an acute-phase protein) rises, while little iron reaches transferrin and the marrow.' }
 ],
 related: ['anemia-by-mcv', 'hemoglobin-variants-and-cooximetry', 'autoimmune-panel']
},
{
 id: 'b12-folate-macrocytosis', kind: 'pattern', title: 'Macrocytic anemia: B12, folate, hemolysis-like markers and non-megaloblastic causes',
 summary: 'A high MCV has many causes. B12 and folate deficiency raise LDH and bilirubin as well, so they can mimic hemolysis.',
 tests: [
  { id: 'cbc-indices', focus: 'MCV, neutrophil segmentation, pancytopenia' },
  { id: 'b12', focus: 'Serum B12, MMA and homocysteine' },
  { id: 'folate', focus: 'Serum and red-cell folate' },
  { id: 'esr-retic', focus: 'Reticulocytes: low in deficiency, high in recovery or hemolysis' },
  { id: 'haptoglobin-ldh', focus: 'LDH and haptoglobin: raised LDH from ineffective erythropoiesis' }
 ],
 why: [
  { t: 'High MCV', s: 'above about 100 fL', c: 'w' },
  { t: 'Film and retics', s: 'oval cells, hypersegmentation', c: 'b' },
  { t: 'B12 and folate', s: 'MMA, homocysteine if borderline', c: 'h' },
  { t: 'Both normal', s: 'alcohol, liver, TSH, drugs', c: 'b' },
  { t: 'Still unclear', s: 'marrow for MDS', c: 'w' }
 ],
 whyText: '<p>B12 and folate are needed for DNA synthesis. Without them the nucleus matures slowly while the cytoplasm keeps growing, so the cells are large (megaloblastic), and many die in the marrow (ineffective erythropoiesis). That releases LDH and heme, so LDH is very high, indirect bilirubin mildly high and haptoglobin may be low, a picture that resembles hemolysis but with a low reticulocyte count. Other causes of a high MCV (alcohol, liver disease, hypothyroidism, drugs, reticulocytosis, myelodysplasia) are not megaloblastic and do not respond to B12 or folate.</p>',
 compare: [
  ['B12 deficiency', 'High MCV, hypersegmented neutrophils, may be pancytopenic', 'Low (or borderline with high MMA and homocysteine); anti-intrinsic factor antibodies in pernicious anemia', 'Normal or high', 'Retics low; recover in 3 to 5 days after treatment', 'LDH very high, indirect bilirubin up, haptoglobin low or normal'],
  ['Folate deficiency', 'High MCV, same film', 'Normal; MMA normal', 'Low serum and red-cell folate; homocysteine high', 'Retics low', 'LDH raised, less than in B12'],
  ['Folic acid given for undiagnosed B12 deficiency', 'MCV and Hb improve', 'Still low; neuropathy progresses', 'Normal or high', 'Retics rise', 'LDH falls'],
  ['Alcohol, liver disease or hypothyroidism', 'MCV high (often 100 to 110), round macrocytes, no hypersegmentation', 'Normal', 'May be low with alcohol', 'Normal or mild', 'Normal LDH; check GGT, TSH'],
  ['Reticulocytosis (hemolysis, bleeding)', 'MCV mildly high, polychromasia', 'Normal', 'May be low (increased use)', 'Retics high, RPI above 2', 'LDH high, haptoglobin low if hemolysis'],
  ['Drugs (methotrexate, hydroxyurea) or myelodysplasia', 'MCV high, dysplastic cells, other lines low', 'Normal', 'Normal (methotrexate blocks folate use)', 'Retics low', 'Normal or mildly raised']
 ],
 patterns: [
  ['MCV 118, low reticulocytes, LDH 1,800 U/L, mildly raised bilirubin', 'Megaloblastic anemia (B12 or folate), not hemolysis'],
  ['High MCV, normal B12 and folate, raised GGT', 'Alcohol or liver disease'],
  ['High MCV, high TSH', 'Hypothyroidism'],
  ['High MCV, high homocysteine, normal MMA', 'Folate deficiency'],
  ['High MCV, high MMA and homocysteine', 'B12 deficiency']
 ],
 traps: [
  'Severe megaloblastic anemia can look like hemolysis (high LDH, low haptoglobin, mild jaundice): the low reticulocyte count and macrocytes give it away.',
  'A normal serum B12 can be falsely reassuring in liver disease, myeloproliferative disorders and with some immunoassay interferences: use MMA when suspicion is high.',
  'MMA is also raised in kidney failure, and homocysteine in kidney disease and hypothyroidism.',
  'Potassium can fall sharply when B12 therapy starts, as new cells take it up.',
  'Hemolysis in the tube falsely raises serum folate; red-cell folate reflects stores over months.'
 ],
 questions: [
  { level: 'scenario', q: 'A man has Hb 6.5 g/dL, MCV 120 fL, reticulocytes 0.5%, LDH 2,500 U/L, mild jaundice and haptoglobin at the lower limit. A colleague suggests hemolysis. What argues against it, and what do you test?', a: 'Hemolysis would give a high reticulocyte count and normocytic cells. A very low retic count with macrocytosis points to megaloblastic anemia, where ineffective erythropoiesis releases LDH and bilirubin. Test B12 (with MMA and homocysteine) and folate, add intrinsic factor and parietal cell antibodies, and look at the blood film for hypersegmented neutrophils.' },
  { level: 'tricky', q: 'Homocysteine is high and methylmalonic acid is normal. Which deficiency is this, and why does the pattern separate them?', a: 'Folate deficiency. Folate and B12 are both needed to convert homocysteine to methionine, so homocysteine rises in either. Only B12 is needed to convert methylmalonyl-CoA to succinyl-CoA, so MMA rises only in B12 deficiency (and in kidney failure).' },
  { level: 'recall', q: 'After starting B12 injections, what changes in the blood and when?', a: 'Reticulocytes rise in about 3 to 5 days (peak at about a week), hemoglobin improves over 1 to 2 weeks and the MCV normalizes in about 2 months. Potassium can fall during recovery. Neurological recovery is slower and may be incomplete.' }
 ],
 related: ['anemia-by-mcv', 'hemolysis-or-blood-loss-retic', 'urea-liver-ammonia']
},
{
 id: 'hemolysis-or-blood-loss-retic', kind: 'differentiator', title: 'Normocytic anemia: blood loss, hemolysis or underproduction (reticulocyte index)',
 summary: 'The corrected reticulocyte count says whether the marrow is answering; haptoglobin, LDH and bilirubin then say whether cells are being destroyed.',
 tests: [
  { id: 'cbc-indices', focus: 'Hb, MCV, platelets and the blood film' },
  { id: 'esr-retic', focus: 'Corrected reticulocyte count and RPI' },
  { id: 'haptoglobin-ldh', focus: 'Haptoglobin, LDH and indirect bilirubin' },
  { id: 'hemolysis-types', focus: 'Intravascular versus extravascular; in vivo versus in the tube' }
 ],
 why: [
  { t: 'Normocytic anemia', s: 'MCV about 80 to 98', c: 'w' },
  { t: 'Corrected retic and RPI', s: 'RPI above 2 = response', c: 'h' },
  { t: 'RPI high', s: 'bleeding or hemolysis', c: 'b' },
  { t: 'Haptoglobin, LDH', s: 'bilirubin, film, DAT', c: 'b' },
  { t: 'RPI low', s: 'kidney, chronic disease, marrow', c: 'w' }
 ],
 whyText: '<p>A healthy marrow answers anemia by releasing reticulocytes, up to several times the normal output. A reticulocyte percentage must be corrected for the hematocrit (retic % × patient Hct ÷ normal Hct) and for the longer time reticulocytes stay in the blood when the hematocrit is low (maturation factor), giving the reticulocyte production index (RPI). An RPI above 2 to 3 means loss or destruction with a good marrow; below 2 means underproduction. Haptoglobin (used up binding free hemoglobin), LDH and indirect bilirubin then separate hemolysis from bleeding.</p>',
 compare: [
  ['Acute blood loss', 'Normocytic; Hb falls after fluids, platelets often rise', 'Normal; retic rise starts after 2 to 3 days', 'Haptoglobin and LDH normal', 'Not hemolysis; indirect bilirubin normal'],
  ['Intravascular hemolysis (transfusion reaction, G6PD crisis, PNH)', 'Low Hb, fragments or bite cells on film', 'Retics high, RPI above 2', 'Haptoglobin very low, LDH very high, hemoglobinuria', 'Free Hb in plasma; hemosiderin in urine later'],
  ['Extravascular hemolysis (spherocytosis, warm autoimmune)', 'Spherocytes; splenomegaly; DAT positive in immune cases', 'Retics high', 'Haptoglobin low or normal, LDH raised, indirect bilirubin high', 'Cells removed by spleen and liver'],
  ['Underproduction (CKD, chronic disease, marrow failure, iron deficiency)', 'Normocytic or low MCV; other lines low in marrow failure', 'Retics low, RPI below 2', 'Haptoglobin and LDH normal', 'Check creatinine, iron studies, CRP, marrow'],
  ['Hemolysis in the tube (not in the patient)', 'Hb normal; pink plasma', 'Normal', 'Haptoglobin normal; K, LDH and AST falsely high', 'Redraw; reject per hemolysis index']
 ],
 patterns: [
  ['Anemia, retics 6%, Hct 27%, indirect bilirubin high, haptoglobin low', 'Hemolysis with a good marrow response'],
  ['Anemia, retics 1%, Hct 20%, normal LDH and haptoglobin', 'Underproduction (RPI well below 2)'],
  ['Hb falling after an acute bleed, retics normal on day 1', 'Retics rise from day 2 to 3 and peak at about a week'],
  ['Very low haptoglobin, hemoglobinuria, dark urine, hemolysis after transfusion', 'Intravascular hemolysis: stop the transfusion'],
  ['High K and LDH, normal Hb, pink serum', 'In-tube hemolysis: recollect']
 ],
 traps: [
  'Haptoglobin is an acute-phase protein: inflammation can push a hemolysis value into the normal range.',
  'Low haptoglobin also occurs in megaloblastic anemia and severe liver disease, and is inherited as absent in some people.',
  'A reticulocyte percentage of 3% in a patient with a hematocrit of 20% is not a good response once corrected.',
  'Raised LDH and indirect bilirubin alone do not prove hemolysis: muscle, liver and megaloblastic anemia contribute.'
 ],
 questions: [
  { level: 'calculation', q: 'A patient has reticulocytes 6%, Hct 27% (normal Hct 45%). Calculate the corrected reticulocyte percentage and the RPI, and interpret it.', a: 'Corrected retic = 6 × 27 ÷ 45 = 3.6%. For Hct 26 to 35 the maturation factor is 1.5, so RPI = 3.6 ÷ 1.5 = 2.4. Above 2 means an adequate marrow response, so the anemia comes from loss or destruction (bleeding or hemolysis), not underproduction.' },
  { level: 'calculation', q: 'A patient has reticulocytes 3%, Hct 20%. Is the marrow responding adequately?', a: 'Corrected retic = 3 × 20 ÷ 45 = 1.33%. Hct 16 to 25 has a maturation factor of 2.0, so RPI = 1.33 ÷ 2.0 = 0.67, below 2. The marrow is not responding adequately despite a raised percentage: look for iron, B12 or folate deficiency, chronic disease, kidney disease or marrow failure.' },
  { level: 'scenario', q: 'A patient with a mechanical heart valve has Hb 8 g/dL, reticulocytes high, haptoglobin undetectable, LDH very high and fragments on the film. What type of hemolysis is it?', a: 'Intravascular (mechanical) hemolysis: red cells are sheared by the valve, giving fragmented cells, free hemoglobin that uses up haptoglobin and hemoglobinuria. The cause is mechanical, so the DAT is negative.' }
 ],
 related: ['anemia-by-mcv', 'b12-folate-macrocytosis', 'jaundice-triad', 'transfusion-reaction-workup', 'blood-without-rbc']
},
{
 id: 'hemoglobin-variants-and-cooximetry', kind: 'pattern', title: 'Hemoglobin variants and abnormal forms: sickle, thalassemia, methemoglobin and carboxyhemoglobin',
 summary: 'The same hemoglobin molecule gives different test answers when its chains, its iron or its binding site changes.',
 tests: [
  { id: 'cbc-indices', focus: 'MCV, RBC count and film for thalassemia and sickle cells' },
  { id: 'blood-gas', focus: 'Co-oximetry versus calculated saturation' },
  { id: 'hemoglobin-structure', focus: 'Globin chains, HbA2, HbF, HbS, methemoglobin' },
  { id: 'esr-retic', focus: 'Reticulocytes in hemolytic variants; very low ESR with sickle cells' }
 ],
 why: [
  { t: 'Abnormal Hb suspected', s: 'cyanosis, low MCV, sickling', c: 'w' },
  { t: 'Cyanosis, normal SpO2?', s: 'methemoglobin or CO', c: 'h' },
  { t: 'Co-oximetry', s: 'measures each form', c: 'b' },
  { t: 'Small cells, normal iron', s: 'Hb electrophoresis or HPLC', c: 'b' },
  { t: 'Sickling', s: 'solubility screen then HPLC', c: 'b' }
 ],
 whyText: '<p>Each hemoglobin has four globin chains and four iron atoms. If one globin chain is made less (thalassemia) the cells are small. If a chain carries an abnormal amino acid (HbS) the molecule polymerizes when deoxygenated and the cells sickle. If the iron is oxidized to Fe³⁺ (methemoglobin) or blocked by carbon monoxide (carboxyhemoglobin) the molecule cannot carry oxygen, although the red cell count is normal. Ordinary pulse oximeters cannot tell these forms apart, so a co-oximeter is needed.</p>',
 compare: [
  ['Methemoglobinemia (nitrites, dapsone, benzocaine)', 'Normal count and indices; brown blood', 'Pulse oximeter about 85%; co-oximetry shows high methemoglobin; PaO2 normal', 'Cyanosis does not improve with oxygen; treat with methylene blue (not in G6PD deficiency)', 'Normal'],
  ['Carbon monoxide poisoning', 'Normal count; polycythemia in chronic smokers', 'SpO2 falsely normal; co-oximetry shows high carboxyhemoglobin', 'Headache, cherry-red skin (late); give 100% oxygen', 'Normal'],
  ['Beta-thalassemia trait', 'Very low MCV, high RBC, normal RDW; target cells', 'Not applicable (PaO2 normal)', 'HbA2 raised on electrophoresis or HPLC', 'Retics normal or mild'],
  ['Sickle cell disease', 'Normocytic anemia, sickle cells, Howell-Jolly bodies late', 'Normal PaO2; low SpO2 in crisis from lung disease', 'HbS on electrophoresis or HPLC (solubility test alone cannot separate trait from disease)', 'Retics high; ESR very low (cells do not form rouleaux)'],
  ['Sickle trait', 'Normal count and indices', 'Normal', 'HbS about 35 to 40%, HbA the rest; usually no symptoms', 'Normal']
 ],
 patterns: [
  ['Cyanosis, chocolate-brown blood, normal PaO2, SpO2 about 85%', 'Methemoglobinemia: confirm by co-oximetry'],
  ['Headache and confusion in winter, SpO2 99%', 'Carbon monoxide poisoning: co-oximetry for carboxyhemoglobin'],
  ['MCV 62, RBC 6.0, normal ferritin, HbA2 5%', 'Beta-thalassemia trait'],
  ['Positive sickle solubility test', 'HbS present: HPLC or electrophoresis to separate trait from disease'],
  ['Very low ESR in a patient with sickle disease', 'Sickle cells do not stack into rouleaux']
 ],
 traps: [
  'A pulse oximeter reads carboxyhemoglobin as oxyhemoglobin and shows a falsely normal saturation, so use co-oximetry.',
  'A calculated saturation from a blood gas analyzer assumes normal hemoglobin and can also be misleading; a measured saturation by co-oximetry is the correct test.',
  'The sickle solubility test shows HbS but not whether the patient is a carrier or has disease, and can be negative in infants because of HbF.',
  'Iron deficiency lowers HbA2 and can hide beta-thalassemia trait; recent transfusion makes HbS and HbA2 results unreliable.'
 ],
 questions: [
  { level: 'scenario', q: 'A young man is cyanotic after a night out using a nitrite inhalant. His SpO2 is 85% and does not improve with oxygen, and his blood is chocolate brown. PaO2 is normal. What is the diagnosis and how do you confirm it?', a: 'Methemoglobinemia: nitrites oxidize iron to Fe³⁺, which cannot bind oxygen. The normal PaO2 and the lack of response to oxygen are typical. Confirm with co-oximetry (high methemoglobin). Treat with methylene blue, except in G6PD deficiency.' },
  { level: 'tricky', q: 'A smoker with a headache has SpO2 99% on the pulse oximeter. Why can this still be carbon monoxide poisoning?', a: 'Carbon monoxide binds hemoglobin about 200 times more strongly than oxygen. The pulse oximeter cannot tell carboxyhemoglobin from oxyhemoglobin, so it reads falsely normal. Co-oximetry measures carboxyhemoglobin directly.' },
  { level: 'recall', q: 'Why is the ESR very low in sickle cell disease?', a: 'Sickle cells are rigid and do not stack into rouleaux, so they sediment slowly. Microcytes and polycythemia also lower the ESR.' }
 ],
 related: ['iron-deficiency-vs-chronic-vs-thalassemia', 'hemolysis-or-blood-loss-retic', 'potassium-acid-base']
}
]);
