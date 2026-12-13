/* Segment G8: hemoglobin and hemolysis (hemoglobin-structure, hemolysis-types, haptoglobin-ldh) as full five-block stories. Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= Hemoglobin structure ================= */
  Lab.story('hemoglobin-structure', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'A red blood cell (RBC) is a flexible disc with no nucleus, about 7 µm wide, packed with hemoglobin (Hb, the oxygen-carrying protein); it is made in the bone marrow (the soft tissue inside large bones). Each Hb molecule is a ball of four globin chains (protein chains), and each chain holds one heme (a flat ring with one iron atom in the middle that binds oxygen).') +
      P('What it is.', 'Adult hemoglobin A (HbA) is two alpha and two beta chains (α2β2), about 96 to 98% of adult Hb. HbA2 (α2δ2, delta chains) is about 1.5 to 3.5%. HbF (fetal hemoglobin, α2γ2, gamma chains) is under 1% in adults. MCH (mean corpuscular hemoglobin, Hb per cell) is about 30 pg.') +
      P('Where it begins.', 'Hemoglobin is made in developing red-cell precursors in marrow. Genes on chromosome 16 make alpha chains (four copies) and on chromosome 11 make beta, delta and gamma chains. Fetal life uses gamma chains; a switch to beta chains occurs in the first months after birth.') +
      P('Raw materials and steps.', '<ol><li>Iron, glycine and succinyl-CoA (from metabolism, with vitamin B6) build heme.</li><li>Globin chains are made on ribosomes in balanced amounts (one alpha for each beta).</li><li>Four chains and four hemes assemble into Hb.</li></ol>') +
      P('What blocks it.', 'Iron deficiency (too little heme), thalassemia (too few alpha or beta chains), sickle cell and other variants (changed chain). Each is detected by different tests.') +
      F([{ t: 'Marrow precursor', s: 'builds Hb', c: 'b' }, { t: 'Heme', s: 'iron ring', c: 'h' }, { t: 'Globin chains', s: 'alpha and beta', c: 'h' },
         { t: 'Hb molecule', s: '4 chains, 4 hemes', c: 'h' }, { t: 'Red cell', s: 'about 120 days', c: 'b' }, { t: 'Chain defect', s: 'thalassemia, variants', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and job.', 'Hb picks up oxygen (O₂) in the lungs and releases it in tissues; each iron binds one O₂, so one Hb carries four. The oxygen dissociation curve (a graph of oxygen binding against oxygen pressure) is S-shaped because binding to one heme makes the next easier (cooperativity). Acid, carbon dioxide, heat and 2,3-diphosphoglycerate (2,3-DPG, a molecule inside red cells) shift the curve to release more oxygen.') +
      T(['Form or variant', 'What it is', 'Effect on the body', 'Blood result'], [
        ['HbA', 'α2β2, normal adult Hb', 'Normal oxygen delivery', '96 to 98% on electrophoresis or HPLC (high-performance liquid chromatography)'],
        ['HbA2', 'α2δ2', 'Minor', 'Raised in beta-thalassemia trait'],
        ['HbF', 'α2γ2, binds oxygen tightly', 'Protective in sickle disease; delivers less oxygen', 'Under 1% in adults'],
        ['HbS', 'Valine replaces glutamate on the beta chain', 'Chains polymerize when deoxygenated: sickled cells block vessels and are destroyed', 'Solubility screen positive; electrophoresis separates trait from disease'],
        ['Methemoglobin (MetHb)', 'Iron in Fe³⁺ form cannot bind oxygen', 'Blue-grey skin, cyanosis not corrected by oxygen', 'Chocolate-brown blood; co-oximetry']]) +
      P('Knock-on chain.', 'Chain defect → too little or abnormal Hb → small pale cells or fragile cells → anemia, hemolysis, high reticulocytes, indirect bilirubin up. Results that change: mean corpuscular volume (MCV), MCH, red cell distribution width (RDW), reticulocytes, lactate dehydrogenase (LDH), bilirubin, blood film.') +
      P('Breakdown.', 'When a red cell dies, macrophages in spleen and liver split globin into amino acids and heme into iron (recycled) and bilirubin (made in the liver conjugated and excreted in bile).')],
    ['Story 3 of 5: When it is high',
      P('High Hb.', 'Polycythemia (low oxygen states, smoking, erythropoietin (EPO)-making tumours, polycythemia vera) or dehydration.') +
      P('High variant fractions.', 'HbA2 above about 3.5% suggests beta-thalassemia trait; HbF raised in some thalassemias, hereditary persistence of fetal hemoglobin and after hydroxyurea; carboxyhemoglobin rises in smokers and carbon monoxide exposure.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Abnormal Hb forms.', '<ul><li><b>Methemoglobin:</b> causes include nitrites, dapsone, benzocaine, and G6PD (glucose-6-phosphate dehydrogenase) or NADH (a reduced electron carrier)-reductase problems. Blood is chocolate brown, cyanosis does not improve with oxygen, and the pulse oximeter reads about 85%. Methylene blue treats it (avoid in G6PD deficiency).</li><li><b>Carboxyhemoglobin (COHb):</b> carbon monoxide (CO) binds Hb with very high affinity. Skin may be cherry red; headache, confusion; the pulse oximeter reads falsely normal. Use co-oximetry (a method measuring several Hb forms by wavelength) and give 100% oxygen.</li><li><b>Sickle hemoglobin, thalassemias, unstable variants:</b> detected by electrophoresis or HPLC.</li></ul>') +
      P('Low Hb.', 'Anemia from iron or vitamin deficiency, blood loss, hemolysis or marrow failure; see the complete blood count story for classes.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Hb electrophoresis or HPLC identifies variants; sickle solubility screens for HbS but does not separate trait from disease. Co-oximetry measures oxyhemoglobin, deoxyhemoglobin, COHb and MetHb on a blood gas sample. Pulse oximetry cannot see COHb or MetHb.') +
      P('What it cannot tell you.', 'A pulse oximeter and a blood gas “calculated” saturation hide COHb and MetHb. Iron deficiency lowers HbA2 and can hide beta-thalassemia trait.') +
      P('Neighbours.', 'Complete blood count (CBC) indices, blood gas, reticulocytes, bilirubin, LDH, iron studies. Relations: ' + R('hemoglobin-variants-and-cooximetry', 'hemoglobin-structure', 'hemoglobin variants and co-oximetry') + ', ' + R('iron-deficiency-vs-chronic-vs-thalassemia', 'hemoglobin-structure', 'iron deficiency, chronic disease or thalassemia') + '.') +
      P('Recap.', 'Heme (iron) + globin chains → Hb → carries four O₂ → breaks into iron, bilirubin, amino acids.<ol><li>Cyanosis not fixed by oxygen with brown blood: methemoglobin.</li><li>Cherry-red skin or headache with a normal oximeter: carbon monoxide; use co-oximetry.</li><li>Small cells with high HbA2: beta-thalassemia trait.</li></ol><b>Trap:</b> a normal pulse oximeter does not exclude carbon monoxide poisoning.')],
  ], [
    ['s', 'A patient has cyanosis and chocolate-brown blood, pulse oximeter 86% that does not improve with oxygen. Name the cause and a test.', 'Methemoglobinemia (iron in the Fe³⁺ form). Confirm with co-oximetry; a nitrite, dapsone or benzocaine exposure is the usual trigger.'],
    ['t', 'A man with headache has a pulse oximeter reading of 98% and cherry-red skin. What is missed?', 'Carbon monoxide poisoning: carboxyhemoglobin reads like oxyhemoglobin on a pulse oximeter. Use co-oximetry.'],
    ['s', 'Microcytic anemia, MCV 66, RBC 6.2, ferritin normal, HbA2 5.2%. Diagnosis?', 'Beta-thalassemia trait: raised HbA2 with a high RBC, low MCV and normal iron stores.']
  ]);

  /* ================= Hemolysis types ================= */
  Lab.story('hemolysis-types', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'A red blood cell (RBC) is a flexible disc without a nucleus; its membrane (a double fat layer with a protein skeleton) lets it squeeze through the narrowest capillaries. The spleen (an organ under the left ribs) filters blood through narrow slits and removes old or damaged cells; the liver does the same. Inside blood vessels, free hemoglobin (Hb, the oxygen-carrying protein) escapes when cells burst.') +
      P('What it is.', 'Hemolysis means red cells breaking open. It has two different meanings: in the patient (in vivo, a disease with too-fast destruction) and in the tube (in vitro, a sample problem after the draw).') +
      P('Where it begins.', 'In the patient: an inherited fault (sickle cell, thalassemia, spherocytosis, glucose-6-phosphate dehydrogenase (G6PD) deficiency), an acquired one (autoimmune antibodies, mismatched transfusion, malaria, mechanical heart valve, microangiopathy, paroxysmal nocturnal hemoglobinuria (PNH)). In the tube: rough draw, small needle, forcing blood through a syringe, shaking, delay, heat or freezing.') +
      P('How it proceeds.', '<ol><li>Cell damaged → destroyed in vessels (intravascular) or taken up by macrophages in spleen and liver (extravascular).</li><li>Hb released → binds haptoglobin or breaks into heme and globin.</li><li>Heme → bilirubin (yellow pigment) + iron.</li><li>Marrow responds with more reticulocytes.</li></ol>') +
      F([{ t: 'Cell damaged', s: 'in patient or in tube', c: 'b' }, { t: 'Intravascular', s: 'free Hb in plasma', c: 'h' }, { t: 'Extravascular', s: 'spleen, liver macrophages', c: 'h' },
         { t: 'Hb to bilirubin', s: 'and iron recycled', c: 'h' }, { t: 'Marrow responds', s: 'reticulocytes rise', c: 'b' }, { t: 'Anemia, jaundice', s: 'if marrow cannot keep up', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Two places, two meanings.', T(['', 'In the patient (in vivo)', 'In the tube (in vitro)'], [
        ['What it is', 'Disease: red cells destroyed too fast', 'Sample problem: cells burst after the draw'],
        ['Causes', 'Sickle cell, thalassemia, G6PD deficiency, autoimmune hemolysis, mismatched transfusion, malaria, mechanical valves', 'Rough draw, small needle, shaking, syringe force, delay, freezing, heat'],
        ['Clues', 'Low Hb, high retics, high indirect bilirubin, high lactate dehydrogenase (LDH), low haptoglobin', 'Pink or red serum with a normal clinical picture'],
        ['Result trustworthy?', 'Yes, it reflects the patient', 'No: recollect']])) +
      P('Knock-on chain (patient).', 'Red cells destroyed → Hb falls → hypoxia → EPO (erythropoietin) → reticulocytes rise. Heme → bilirubin → jaundice and gallstones (pigment stones). Free Hb in plasma → binds nitric oxide (a vessel-relaxing gas) → pain, high pressure; filtered by the kidney → hemoglobinuria, iron deposits (hemosiderinuria) and tubular injury (acute kidney injury).') +
      P('Knock-on chain (tube).', 'Red cells are rich in potassium, AST (aspartate aminotransferase), LDH, phosphate and magnesium, so these rise falsely. Free Hb also interferes with colour-based methods. Labs use a hemolysis index (H index) to flag or reject.') +
      P('Breakdown and exit.', 'Heme → bilirubin → liver → bile; iron stored as ferritin and hemosiderin; free Hb binds haptoglobin and is cleared by the liver.')],
    ['Story 3 of 5: When it is high',
      P('Intravascular versus extravascular.', T(['', 'Intravascular', 'Extravascular'], [
        ['Where', 'Inside vessels', 'Spleen and liver macrophages'],
        ['Examples', 'Transfusion reaction, G6PD crisis, PNH, mechanical valve, malaria', 'Hereditary spherocytosis, warm autoimmune hemolysis, sickle cell'],
        ['Lab signs', 'Free Hb in plasma, hemoglobinuria, hemosiderinuria, very low haptoglobin', 'Jaundice, spherocytes, splenomegaly (large spleen), haptoglobin low or normal']])) +
      P('Effect.', 'High destruction raises bilirubin, LDH, reticulocytes; in the tube, hemolysis raises potassium and LDH falsely.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Immune versus non-immune.', 'The direct antiglobulin test (DAT, Coombs test: detects antibody or complement on red cells) is positive in autoimmune hemolysis and in transfusion reactions, negative in spherocytosis, G6PD deficiency and mechanical damage. A blood film shows spherocytes (small round cells: immune or hereditary spherocytosis), schistocytes (fragments: mechanical valve or microangiopathy), bite cells (G6PD), sickle cells or parasites.') +
      P('Abnormal hemolysis picture.', 'Low reticulocytes with hemolysis suggests marrow failure or parvovirus (aplastic crisis). A false “hemolysis” in a tube does not lower Hb or raise retics.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Compare the patient’s Hb, reticulocytes, bilirubin, LDH and haptoglobin; look at the serum colour and hemolysis index; use the film and DAT to find the type. Pink serum with normal Hb and bilirubin is an in-tube problem.') +
      P('What it cannot tell you.', 'A hemolyzed sample may be reported with a comment, but potassium and LDH from it cannot be trusted; a true high potassium needs a clean redraw.') +
      P('Neighbours.', 'Haptoglobin, LDH, bilirubin, reticulocytes, DAT, urine blood, potassium. Relations: ' + R('hemolysis-or-blood-loss-retic', 'hemolysis-types', 'hemolysis or blood loss') + ', ' + R('transfusion-reaction-workup', 'hemolysis-types', 'transfusion reaction workup') + '.') +
      P('Recap.', 'Cell breaks → free Hb → bilirubin and iron → marrow compensates.<ol><li>Anemia, high retics, high indirect bilirubin, high LDH, low haptoglobin: hemolysis in the patient.</li><li>Pink serum, normal patient: in the tube; redraw.</li><li>Free Hb, hemoglobinuria: intravascular.</li></ol><b>Trap:</b> a potassium of 6.8 in a hemolyzed tube may be false.')],
  ], [
    ['s', 'Potassium is 6.8 mmol/L in a pink serum; the patient is well and the ECG is normal. What next?', 'Probably in-tube hemolysis: red cells released potassium. Recollect a clean sample (and compare the hemolysis index) before treating.'],
    ['t', 'Which findings favour intravascular hemolysis?', 'Free Hb in plasma, hemoglobinuria, hemosiderinuria and a very low haptoglobin (the clearing protein is used up). Examples: transfusion reaction, G6PD crisis, PNH, mechanical valve.'],
    ['s', 'Anemia, spherocytes, positive DAT. What type of hemolysis?', 'Autoimmune hemolysis (extravascular: macrophages in the spleen remove antibody-coated cells).']
  ]);

  /* ================= Haptoglobin and LDH ================= */
  Lab.story('haptoglobin-ldh', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'The liver (the large organ under the right ribs) makes haptoglobin, a protein that grabs free hemoglobin. Lactate dehydrogenase (LDH) is an enzyme found inside almost every cell, with the highest amounts in red cells, heart, liver, muscle and kidney. The spleen (under the left ribs) and liver macrophages clear old red cells.') +
      P('What they are.', 'Haptoglobin is an alpha-2 globulin (a protein travelling with the alpha-2 band on electrophoresis) with a typical range of about 83 to 267 mg/dL (varies by lab). LDH converts lactate and NAD⁺ (a helper molecule) to pyruvate and NADH, measured at 340 nm; typical about 80 to 225 U/L (method-dependent). LDH has five forms (isoenzymes); LDH-1 and LDH-2 are in heart and red cells.') +
      P('Where they begin.', 'Haptoglobin is an acute-phase protein, made faster in inflammation. LDH is released whenever cells are damaged.') +
      P('Steps in order.', '<ol><li>Red cell bursts in the bloodstream and releases hemoglobin (Hb) and LDH.</li><li>Haptoglobin binds free Hb tightly, and the complex is taken up by the liver within minutes.</li><li>When haptoglobin is used up, free Hb passes through the kidney or breaks into heme and globin.</li><li>Heme → bilirubin in the liver.</li></ol>') +
      F([{ t: 'Red cell bursts', s: 'Hb and LDH released', c: 'b' }, { t: 'Haptoglobin', s: 'binds free Hb', c: 'h' }, { t: 'Liver clears complex', s: 'haptoglobin used up', c: 'h' },
         { t: 'Free Hb', s: 'to kidney, to heme', c: 'w' }, { t: 'Bilirubin', s: 'indirect form rises', c: 'h' }, { t: 'Marrow', s: 'reticulocytes rise', c: 'b' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life and job.', 'Haptoglobin protects the kidney by trapping free Hb and conserves iron; half-life about 2 to 4 days in the absence of hemolysis, but the complex clears in minutes, so levels fall quickly. LDH has a short life in blood and rises in proportion to cell damage.') +
      T(['Test', 'In hemolysis', 'Why'], [
        ['Haptoglobin', 'Low', 'Used up binding free Hb'],
        ['LDH', 'High', 'Leaks from burst red cells'],
        ['Indirect (unconjugated) bilirubin', 'High', 'More heme broken down'],
        ['Reticulocytes', 'High', 'Marrow replaces lost cells'],
        ['Hb and Hct', 'Low', 'Anemia'],
        ['Blood film', 'Spherocytes, fragments', 'Type of damage'],
        ['DAT (direct antiglobulin test)', 'Positive in immune hemolysis', 'Antibodies on red cells'],
        ['Urine', 'Hemoglobinuria, hemosiderin', 'Free Hb filtered by kidney']]) +
      P('Knock-on chain.', 'Free Hb → kidney tubules → hemoglobinuria, tubular injury and possibly acute kidney injury; also binds nitric oxide in vessels. Results that change: urine dipstick blood positive without red cells, creatinine, potassium (hemolyzed sample), aspartate aminotransferase (AST).') +
      P('Breakdown.', 'The haptoglobin–Hb complex is taken up and destroyed by liver cells; iron is recycled.')],
    ['Story 3 of 5: When it is high',
      P('High haptoglobin.', 'Acute-phase protein: inflammation, infection, tissue injury, steroids, and biliary obstruction raise it and can hide hemolysis.') +
      P('High LDH.', 'Hemolysis, megaloblastic anemia (B12 or folate deficiency, with ineffective marrow making), lymphoma and other tumours, myocardial or muscle injury, liver disease, and in-tube hemolysis. Very high values occur in megaloblastic anemia, lymphoma and severe hemolysis. LDH is not specific.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Low haptoglobin.', 'Hemolysis (especially intravascular), megaloblastic anemia (hemolysis inside marrow), severe liver disease (poor synthesis), and inherited absence (ahaptoglobinemia). It is the sensitive marker for hemolysis, but is falsely normal if inflammation drives haptoglobin up.') +
      P('Extravascular hemolysis.', 'Haptoglobin may be low or normal because most Hb is handled inside macrophages. Look at bilirubin, retics, LDH and the film.') +
      P('Patterns.', T(['Pattern', 'Think of'], [
        ['Low haptoglobin, high LDH, high indirect bilirubin, high retics', 'Hemolysis'],
        ['High LDH, low haptoglobin, low retics, high mean corpuscular volume (MCV)', 'Megaloblastic anemia (B12 or folate)'],
        ['High LDH, normal haptoglobin', 'Tissue injury, tumour, or in-tube hemolysis'],
        ['Normal haptoglobin with hemolysis picture', 'Inflammation hiding it, or extravascular hemolysis']]))],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Together the markers prove hemolysis and suggest the type. Slight in-tube hemolysis falsely raises LDH, so recollect if the serum is pink.') +
      P('What it cannot tell you.', 'Neither names the cause; use the blood film, DAT, glucose-6-phosphate dehydrogenase (G6PD) test and history. LDH alone is nonspecific.') +
      P('Neighbours.', 'Reticulocytes, bilirubin, DAT, urine blood, potassium, creatinine. Relations: ' + R('jaundice-triad', 'haptoglobin-ldh', 'jaundice triad') + ', ' + R('hemolysis-or-blood-loss-retic', 'haptoglobin-ldh', 'hemolysis or blood loss') + ', ' + R('transfusion-reaction-workup', 'haptoglobin-ldh', 'transfusion reaction workup') + ', ' + R('blood-without-rbc', 'haptoglobin-ldh', 'blood without red cells') + ', ' + R('consumption-thrombocytopenia', 'haptoglobin-ldh', 'consumption thrombocytopenia') + '.') +
      P('Recap.', 'Burst cell → Hb binds haptoglobin → liver clears → bilirubin; LDH leaks.<ol><li>Low haptoglobin, high LDH and indirect bilirubin, high retics: hemolysis.</li><li>High haptoglobin does not exclude hemolysis; it is an acute-phase protein.</li><li>Pink tube: recollect before trusting LDH.</li></ol><b>Trap:</b> a normal haptoglobin during inflammation can hide hemolysis.')],
  ], [
    ['s', 'Hb 7.5 g/dL, retics 8%, indirect bilirubin high, LDH 600 U/L, haptoglobin below 10 mg/dL. What does this show, and what test next?', 'Hemolysis with a marrow response. Next: DAT and a blood film to separate immune from non-immune causes.'],
    ['t', 'A patient with pneumonia has a hemolysis picture but a haptoglobin of 250 mg/dL. Does that exclude hemolysis?', 'No. Haptoglobin is an acute-phase protein that rises in inflammation and can mask hemolysis; rely on retics, LDH, bilirubin and the film.'],
    ['s', 'High LDH, low haptoglobin, MCV 112 fL and low reticulocytes. Cause?', 'Megaloblastic anemia (B12 or folate deficiency): cells are destroyed in the marrow (ineffective erythropoiesis), mimicking hemolysis without a retic response.']
  ]);
})();
