/* Hematology: CBC, hemostasis, blood bank. */
(function () {
var H = Lab.mk('cbc'), S = Lab.mk('hemostasis'), B = Lab.mk('blood-bank');

H('cbc-indices', 'CBC and red cell indices', 'Read Hb, MCV, RDW and counts together to classify anemia.',
 [['What it measures', '<p>The analyzer counts cells by <b>impedance</b> (Coulter principle), flow cytometry and light scatter; hemoglobin by a lysing reagent (SLS or cyanmethemoglobin) read photometrically. Indices: MCV, MCH and MCHC are calculated or measured; Hct = RBC × MCV/10.</p>' + Lab.table(['Test', 'Typical adult range'], [['Hb', 'Men 14 to 18 g/dL; women 12 to 16'], ['Hct', 'Men 42 to 50%; women 37 to 47%'], ['RBC', '4.2 to 5.9 ×10¹²/L'], ['MCV', '80 to 98 fL'], ['MCH / MCHC', '28 to 32 pg / 33 to 36 g/dL'], ['RDW', '9.0 to 14.5% (most labs print 11.5 to 14.5)'], ['WBC / Platelets', '4 to 11 ×10⁹/L / 150 to 450 ×10⁹/L']])],
  ['Anemia by MCV', Lab.table(['MCV', 'Causes'], [['Low (microcytic)', 'Iron deficiency (RDW high), thalassemia (RDW normal, RBC count high), anemia of chronic disease, sideroblastic'], ['Normal', 'Acute blood loss, hemolysis, CKD, early iron deficiency, aplastic anemia'], ['High (macrocytic)', 'B12/folate deficiency, alcohol, liver disease, hypothyroidism, myelodysplasia, reticulocytosis']]) + '<p>Mentzer index = MCV ÷ RBC: below 13 suggests thalassemia; above 13 suggests iron deficiency.</p>'],
  ['What to order next', '<ul><li>Microcytic: ferritin, iron studies, Hb electrophoresis.</li><li>Macrocytic: B12, folate, TSH, liver tests, blood film.</li><li>Normocytic: reticulocyte count, LDH, haptoglobin, creatinine.</li></ul>']],
 ['<b>EDTA (lavender) tube</b>, filled to the line, inverted 8 to 10 times. Underfilling gives excess EDTA that shrinks cells (low MCV and Hct). Analyze within 6 hours at room temperature (up to 24 hours refrigerated); make smears within 3 hours.', 'Reject: clotted, hemolyzed (in vitro), mislabeled, too old, insufficient volume.', '<b>Cold agglutinins</b>: RBC clumps give a falsely high MCV and MCHC and low RBC count; warm the sample to 37 °C and rerun.', 'Lipemia, icterus and very high WBC falsely raise Hb and MCHC; spherocytes also raise MCHC.', '<b>Platelet clumping</b> in EDTA (pseudothrombocytopenia): check the film and repeat in a citrate tube.', 'Do not draw above an IV drip (dilution lowers all counts).'],
 [['r', 'What principle do most analyzers use to count cells?', 'Impedance (Coulter principle) with flow cytometry and scatter.'],
  ['r', 'A falsely low platelet count with clumps on the film. Cause and fix?', 'EDTA-dependent clumping; repeat in a sodium citrate tube and correct for dilution.'],
  ['r', 'Which index and RDW pattern fits iron deficiency?', 'Low MCV with high RDW (anisocytosis); thalassemia has a normal RDW.'],
  ['s', 'MCV 66, RBC 6.2 ×10¹²/L, RDW normal, ferritin normal. Think?', 'Thalassemia trait (Mentzer index about 10.6). Confirm with Hb electrophoresis/HbA2.'],
  ['s', 'MCHC 42 g/dL and MCV high in a sample received cold. What is wrong?', 'Cold agglutinin interference; warm to 37 °C and repeat.'],
  ['s', 'Hb is 8.9 on a sample drawn above an IV drip. What do you do?', 'Suspect dilution contamination and recollect from the opposite arm.']],
 ['rbc-lifecycle']);

H('wbc-differential', 'WBC count, differential and blood film', 'Which white cell is up, and what the film adds.',
 [['Normal differential (adult)', '<p>Segmented neutrophils 50 to 70% (plus bands 0 to 5%), lymphocytes 30 to 45%, monocytes 0 to 6%, eosinophils 0 to 3%, basophils 0 to 1%. Absolute counts per µL: neutrophils 2,000 to 8,250, lymphocytes 1,200 to 4,950, monocytes up to 660, eosinophils up to 330, basophils up to 110. Always interpret <b>absolute counts</b>, not only percentages.</p>'],
  ['Meaning', Lab.table(['Increase', 'Common causes'], [['Neutrophils', 'Bacterial infection, inflammation, steroids, stress; left shift (bands) and toxic granulation in sepsis'], ['Lymphocytes', 'Viral infection (reactive atypical lymphocytes in EBV), pertussis, CLL'], ['Eosinophils', 'Allergy, parasites, drug reaction, Addison disease, some lymphomas'], ['Monocytes', 'Chronic infection (TB), recovery, CMML'], ['Basophils', 'Chronic myeloid leukemia, myeloproliferative disease'], ['Blasts', 'Acute leukemia: urgent']]) + '<p>Low neutrophils (neutropenia, below 1.5 ×10⁹/L): infection risk, drugs, marrow failure.</p>'],
  ['Film clues', '<ul><li>Spherocytes (hemolysis, DAT+), schistocytes (TTP, DIC, valves), target cells (thalassemia, liver disease), sickle cells, teardrops (marrow fibrosis), rouleaux (high globulins/myeloma), basophilic stippling (lead, thalassemia), Howell-Jolly bodies (no spleen).</li></ul>']],
 ['Manual differential: 100-cell count on a well-spread, air-dried, Wright-Giemsa stained smear in the feathered edge; make two smears.', 'Review the film when the analyzer flags blasts, atypical cells, nucleated RBCs or abnormal scattergram.', 'Report critical findings (blasts, malaria parasites) immediately.'],
 [['r', 'Why report absolute counts and not percentages only?', 'A normal percentage can hide a low absolute count, and vice versa.'],
  ['r', 'What does a “left shift” mean?', 'More immature neutrophils (bands, metamyelocytes) in blood, typical of bacterial infection.'],
  ['s', 'WBC 85 ×10⁹/L with blasts on the film. What do you do?', 'Report as a critical result and notify the clinician immediately; suspect acute leukemia.'],
  ['s', 'Eosinophilia in a traveler. Next tests?', 'Stool for ova and parasites, serology (strongyloides, schistosoma), allergy history.']],
 ['rbc-lifecycle']);

H('esr-retic', 'ESR and reticulocyte count', 'Inflammation and marrow response.',
 [['ESR', '<p>Rate red cells settle in 1 hour (mm/hr). Raised fibrinogen and immunoglobulins cause rouleaux and fast sedimentation. Westergren upper limits: men about age/2, women (age+10)/2. High in infection, inflammation, myeloma, anemia, pregnancy; very low in polycythemia, sickle cells. Very high (above 100) suggests infection, malignancy, giant cell arteritis.</p>'],
  ['Reticulocytes', '<p>Immature RBCs stained with new methylene blue or measured by flow cytometry. Normal 0.5 to 1.5% (absolute 25 to 100 ×10⁹/L). <b>Corrected retic % = retic % × (patient Hct ÷ normal Hct)</b>. High after blood loss, hemolysis, treatment of deficiency (good marrow response); low in aplastic anemia and untreated B12/iron deficiency.</p>']],
 ['ESR: EDTA or citrate per method; <b>test within 4 hours at room temperature</b> (24 hours at 4 °C); mix well; vertical tube; avoid vibration, temperature changes; fill exactly; exclude clotted samples. Hemolysis, microclots and tilting alter results.', 'Retic: fresh EDTA sample; mix before staining; count at least 1000 RBCs.'],
 [['r', 'How long can an ESR sample wait at room temperature?', '4 hours.'],
  ['r', 'Why is a corrected reticulocyte count needed?', 'In anemia a lower Hct inflates the percentage; correction (and absolute count) shows true marrow response.'],
  ['s', 'Anemia with high retics, high LDH, low haptoglobin. Cause?', 'Hemolysis; check DAT and film.']],
 ['rbc-lifecycle']);

S('aptt-pt', 'aPTT, PT and the coagulation screen', 'Which factors each test covers and the fault-finding steps.',
 [['The tests', Lab.table(['Test', 'Pathway', 'Prolonged in'], [['PT/INR', 'Extrinsic and common (VII, X, V, II, fibrinogen)', 'Warfarin, vitamin K deficiency, liver disease, factor VII deficiency'], ['aPTT (about 25 to 35 s)', 'Intrinsic and common (XII, XI, IX, VIII, X, V, II, fibrinogen)', 'Heparin, hemophilia A/B, von Willebrand disease, lupus anticoagulant'], ['Thrombin time', 'Fibrinogen to fibrin', 'Heparin, low or abnormal fibrinogen'], ['Fibrinogen (Clauss, 200 to 400 mg/dL)', 'Fibrinogen level', 'DIC, liver disease, hypofibrinogenemia']])],
  ['Mixing study', '<p>Mix patient plasma 1:1 with normal plasma. <b>Corrects</b>: factor deficiency. <b>Does not correct</b>: inhibitor (lupus anticoagulant, factor VIII inhibitor, heparin).</p>'],
  ['Patterns', '<ul><li>Isolated prolonged aPTT: hemophilia, vWD, heparin, lupus anticoagulant.</li><li>Isolated prolonged PT: factor VII deficiency, early warfarin or vitamin K deficiency.</li><li>Both prolonged: DIC, liver failure, severe vitamin K deficiency, common pathway deficiency.</li></ul>']],
 ['<b>Light-blue tube, 3.2% citrate, 9:1 fill.</b> Underfilled tubes lengthen results; invert 3 to 4 times; reject clotted samples.', 'Centrifuge to make platelet-poor plasma (platelets below 10 ×10⁹/L, double-spin for lupus testing or frozen samples).', 'Heparin monitoring: separate within 1 hour (platelet factor 4 neutralizes heparin); avoid heparin line contamination.', 'Test within 4 hours at room temperature (aPTT) and 24 hours (PT); do not refrigerate.', 'Hematocrit above 55% needs adjusted citrate volume.'],
 [['r', 'Which test monitors unfractionated heparin?', 'aPTT.'],
  ['r', 'What does failure of correction on a mixing study indicate?', 'An inhibitor, such as lupus anticoagulant or a factor antibody.'],
  ['r', 'Why must heparin-monitoring samples be spun within 1 hour?', 'Platelet factor 4 released from platelets neutralizes heparin and shortens the aPTT.'],
  ['s', 'Isolated prolonged aPTT in a boy with joint bleeds; mixing study corrects. Which factors?', 'Factor VIII (hemophilia A) or IX (hemophilia B); measure factor assays.'],
  ['s', 'Prolonged aPTT in an asymptomatic woman with miscarriages; mixing does not correct. Think?', 'Lupus anticoagulant (antiphospholipid syndrome); confirm with dRVVT and repeat at 12 weeks.']],
 ['coag-cascade']);

S('d-dimer-platelets', 'D-dimer, fibrinogen and platelet count', 'Clot-breakdown marker and bleeding screens.',
 [['D-dimer', '<p>Fibrin degradation product, raised after clot formation and breakdown. Cut-off about 0.5 µg/mL FEU (age-adjusted: age × 0.01 in patients over 50). <b>High sensitivity, low specificity</b>: a negative result with low clinical probability excludes DVT or PE; a positive result is not diagnostic (raised in infection, pregnancy, cancer, surgery, age).</p>'],
  ['Platelets and bleeding', '<p>Normal 150 to 450 ×10⁹/L. Below 50: bleeding risk with procedures; below 10 to 20: spontaneous bleeding. Causes of low: ITP, DIC, TTP, drugs (heparin HIT), marrow failure, hypersplenism, EDTA clumping (spurious). High: reactive (infection, iron deficiency), essential thrombocythemia.</p>']],
 ['D-dimer: citrate plasma as for PT; avoid hemolysis and clots.', 'Platelets: EDTA, analyze within 4 hours, check for clumps and giant platelets on the film.'],
 [['r', 'What is the clinical use of a negative D-dimer?', 'Excludes DVT/PE when pre-test probability is low or moderate.'],
  ['s', 'A positive D-dimer in a pregnant patient. Why not diagnostic?', 'D-dimer rises normally in pregnancy; imaging is needed if suspicion persists.']],
 ['coag-cascade']);

B('abo-rh', 'ABO and Rh typing', 'Forward and reverse grouping, discrepancies and safety.',
 [['Principle', '<p><b>Forward typing</b>: patient red cells + anti-A, anti-B and anti-D reagents. <b>Reverse typing</b>: patient serum + A and B reagent cells. The two must agree. Anti-A and anti-B (naturally occurring, mostly IgM) are in the plasma of people lacking the antigen.</p>' + Lab.table(['Group', 'RBC antigen', 'Plasma antibody', 'Can receive RBCs from'], [['A', 'A', 'Anti-B', 'A, O'], ['B', 'B', 'Anti-A', 'B, O'], ['AB', 'A and B', 'None', 'All (universal recipient)'], ['O', 'None', 'Anti-A and anti-B', 'O only (universal donor RBC)']]) + '<p>Rh D negative patients should receive D negative blood, especially women of childbearing age.</p>'],
  ['Discrepancy causes', '<p>Weak or missing reverse reactions (newborns, elderly, immunodeficiency), cold agglutinins, rouleaux, recent transfusion, A subgroups, Bombay phenotype. Resolve before issuing blood; use group O RBC in emergencies.</p>']],
 ['<b>Zero tolerance for labeling errors:</b> two patient identifiers at the bedside, labeled at the time of collection with date and collector. Any discrepancy means recollection.', 'EDTA (pink or lavender) tube, or plain tube per policy; sample no more than 3 days old if the patient was transfused or pregnant in the last 3 months.', 'Reject hemolyzed, mislabeled or unlabeled samples.', 'A second sample is often required to confirm the ABO group for first-time patients.'],
 [['r', 'Which blood group is the universal red cell donor and why?', 'Group O: no A or B antigens on the red cells.'],
  ['r', 'What does reverse typing test?', 'The patient’s serum for anti-A and anti-B using known A and B reagent cells.'],
  ['s', 'Forward type shows group A but reverse shows no reaction with B cells in a 3-month-old. Why?', 'Infants do not yet make their own ABO antibodies; reverse typing is not valid until about 4 to 6 months.'],
  ['s', 'A sample has a missing identifier on the tube. What do you do?', 'Reject and request a new, properly labeled sample.']],
 ['abo-blood-group']);

B('crossmatch', 'Antibody screen, DAT and crossmatch', 'Compatibility testing and the transfusion reaction work-up.',
 [['Tests', '<ul><li><b>Antibody screen (indirect antiglobulin/Coombs):</b> patient serum + screening cells; AHG added after incubation at 37 °C; agglutination shows an unexpected antibody (Rh, Kell, Duffy, Kidd).</li><li><b>Crossmatch:</b> donor red cells + patient serum. Immediate-spin, AHG or electronic crossmatch, depending on screen results.</li><li><b>DAT (direct Coombs):</b> detects antibody or complement on the patient’s own red cells (hemolytic transfusion reaction, autoimmune hemolytic anemia, hemolytic disease of the newborn).</li></ul>'],
  ['Suspected transfusion reaction', '<p>Stop the transfusion, keep the line open with saline, <b>check the labels and patient identity</b> (clerical check), send the bag and a new post-transfusion sample: visual hemolysis check, DAT, repeat ABO/Rh and crossmatch, urine hemoglobin.</p>']],
 ['Use fresh samples; samples are stored for several days after transfusion for investigation.', 'Immediate-spin crossmatch only if the antibody screen is negative and the ABO group is confirmed.', 'Report positive antibody screens and time-critical reactions to the clinician.'],
 [['r', 'What does the indirect antiglobulin test detect?', 'Unexpected antibodies in patient serum that coat reagent red cells.'],
  ['r', 'What does a positive DAT show?', 'Antibody or complement bound to the patient’s own red cells in vivo.'],
  ['s', 'A patient develops fever and back pain 10 minutes into a transfusion. What are your immediate steps?', 'Stop the transfusion, keep the IV open, verify patient and unit identity, send the unit and a post-transfusion sample for DAT, hemolysis check and ABO re-test, and notify the transfusion lab and clinician.']],
 ['abo-blood-group']);
})();
