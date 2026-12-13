/* Chemistry > lipids, cardiac/pancreatic markers, iron studies. */
(function () {
var L = Lab.mk('lipids'), C = Lab.mk('cardiac-pancreatic'), I = Lab.mk('iron');

L('cholesterol-ldl-hdl', 'Total cholesterol, LDL and HDL', 'Atherosclerosis risk markers. Know the methods and the fasting rules.',
 [['What they are', '<p><b>LDL</b> carries cholesterol to tissues and deposits it in artery walls (“bad”). <b>HDL</b> carries it back to the liver (“good”). Total cholesterol is the sum of all lipoprotein cholesterol. All steroids and bile acids are made from cholesterol.</p>'],
  ['Methods and targets', '<p>Total cholesterol: enzymatic <b>CHOD-PAP</b>: cholesterol esterase frees cholesterol, cholesterol oxidase makes H₂O₂, and peroxidase (Trinder) gives a colored product. HDL by direct homogeneous method. LDL is usually calculated: <b>Friedewald: LDL = TC − HDL − TG/5</b> (mg/dL), invalid if TG above 400 mg/dL; then use direct LDL.</p>' + Lab.table(['Test', 'Desirable'], [['Total cholesterol', 'Below 200 mg/dL (5.2 mmol/L)'], ['LDL', 'Below 100 optimal (lower for high risk)'], ['HDL', 'Above 40 men, above 50 women']])],
  ['High, low and secondary causes', '<ul><li><b>High LDL/TC:</b> familial hypercholesterolemia, diet, hypothyroidism, nephrotic syndrome, cholestasis, diabetes, drugs (steroids).</li><li><b>Low TC/LDL:</b> hyperthyroidism, severe liver disease, malnutrition, acute illness or recent MI (falls for weeks).</li><li><b>Low HDL:</b> smoking, obesity, diabetes, high TG.</li></ul><p>Before labeling, exclude secondary causes: TSH, glucose/HbA1c, creatinine, urine protein, ALT.</p>']],
 ['Total cholesterol and HDL can be non-fasting. <b>Fast 9 to 12 hours</b> when triglycerides or calculated LDL are needed.', 'Avoid prolonged tourniquet (hemoconcentration raises levels) and sample in a consistent posture.', 'Do not test during acute illness or within about 6 weeks of MI, surgery or childbirth (cholesterol is temporarily low).', 'Lipemic samples look milky and interfere with other tests; note it on the report.'],
 [['r', 'Write the Friedewald equation and when it fails.', 'LDL = TC − HDL − TG/5 (mg/dL). Invalid when TG exceeds 400 mg/dL.'],
  ['r', 'Describe the enzymatic cholesterol reaction.', 'Cholesterol esterase frees cholesterol, cholesterol oxidase produces H₂O₂, then peroxidase with a chromogen gives a colored product.'],
  ['r', 'Name three secondary causes of high cholesterol.', 'Hypothyroidism, nephrotic syndrome, cholestasis, diabetes, steroids.'],
  ['s', 'Cholesterol is unexpectedly low 3 days after a heart attack. Is that reliable?', 'No. Acute illness and MI lower cholesterol for weeks. Retest after about 6 to 8 weeks.'],
  ['s', 'A patient has very high LDL and Achilles tendon xanthomas. What do you suspect?', 'Familial hypercholesterolemia (LDL receptor defect). Family screening and genetic testing.']],
 ['lipid-transport']);

L('triglycerides', 'Triglycerides and lipemia', 'The most diet-sensitive lipid; very high levels cause pancreatitis.',
 [['What it is', '<p>Triglycerides are fat carried in <b>chylomicrons</b> (from the gut) and <b>VLDL</b> (from the liver). They vary a lot with meals and alcohol.</p>'],
  ['Method and range', '<p>Lipase releases glycerol, which glycerol kinase and glycerol phosphate oxidase convert to H₂O₂ for a Trinder color reaction. Normal below 150 mg/dL (1.7 mmol/L); 150 to 199 borderline; 200 to 499 high; <b>500 or more</b> very high (pancreatitis risk). Free glycerol in the sample can falsely raise results unless blanked.</p>'],
  ['High and low', '<ul><li><b>High:</b> diet and obesity, alcohol, diabetes, hypothyroidism, nephrotic syndrome, kidney disease, estrogen, familial hypertriglyceridemia.</li><li><b>Low:</b> hyperthyroidism, malnutrition, abetalipoproteinemia.</li><li><b>Refrigerator test:</b> leave serum overnight at 4 °C; a creamy top layer means chylomicrons, uniform turbidity means VLDL.</li></ul>']],
 ['<b>Fasting 9 to 12 hours</b> (water allowed); avoid alcohol for 24 hours.', 'Separate serum promptly; stable several days refrigerated.', 'Very lipemic samples interfere with spectrophotometric tests (high absorbance): use ultracentrifugation or dilution per policy.'],
 [['r', 'What is the key risk with triglycerides above 500 mg/dL?', 'Acute pancreatitis.'],
  ['r', 'What does a cream layer on top of an overnight refrigerated serum tell you?', 'Chylomicrons are present.'],
  ['s', 'A sample with milky serum is received for several chemistry tests. What do you do?', 'Note the lipemia, check the lipemic index, and clear it (ultracentrifugation or high-speed spin) or report with a comment, because it interferes with absorbance and indirect ISE (pseudohyponatremia).'],
  ['s', 'A non-fasting patient has TG 380. Interpretation?', 'Unreliable for classification. Repeat fasting.']],
 ['lipid-transport']);

C('troponin', 'Troponin and CK-MB', 'The heart-attack markers. Know timings and non-cardiac causes.',
 [['What they are', '<p><b>Cardiac troponin I or T</b> are regulatory proteins in heart muscle: the most sensitive and specific marker of myocardial injury. <b>CK-MB</b> is a heart isoenzyme of creatine kinase, now used mainly for re-infarction.</p>'],
  ['Method and timing', '<p>Sandwich immunoassay; “high-sensitivity” assays detect tiny amounts. Positive means above the <b>99th percentile</b> of a healthy population. Troponin rises 2 to 3 hours after injury (hs assay), peaks at 12 to 24 hours and stays up 7 to 14 days. CK-MB rises in 3 to 6 hours, peaks at 12 to 24 hours and normalizes in 48 to 72 hours.</p><p>Diagnosis needs a <b>rise or fall</b> (serial 0/1 h or 0/3 h) plus symptoms or ECG changes.</p>'],
  ['Non-MI causes of high troponin', '<ul><li>CKD, heart failure, myocarditis, pulmonary embolism, sepsis, arrhythmia, strenuous exercise, cardiac surgery, stroke.</li><li>Assay interference: heterophile antibodies, macro-troponin, biotin, hemolysis, fibrin clots.</li></ul>']],
 ['Serum or heparin plasma; use the same specimen type as the validated assay; centrifuge fully (fibrin strands cause false positives).', 'Serial samples at the stated intervals; label times carefully.', 'Hemolysis and high-dose biotin can interfere.', 'Positive results are critical: phone the clinician as per policy.'],
 [['r', 'How long does troponin stay raised after an MI?', '7 to 14 days.'],
  ['r', 'Why is CK-MB useful for re-infarction?', 'It returns to normal in 48 to 72 hours, so a new rise suggests a new event, while troponin remains raised.'],
  ['r', 'What does “99th percentile” mean for troponin?', 'The upper reference limit: the value above which the result is considered abnormal.'],
  ['s', 'Chest pain, troponin mildly raised but unchanged on two samples in a dialysis patient. Interpretation?', 'Chronic elevation (CKD). A stable value without rise or fall argues against acute MI; correlate with ECG and symptoms.'],
  ['s', 'A single positive troponin in a patient with a fibrin clot visible in the tube. What do you do?', 'Re-centrifuge or recollect; fibrin can cause false positives.']],
 []);

C('amylase-lipase', 'Amylase and lipase', 'Pancreatitis markers. Lipase is the more specific.',
 [['What they are', '<p><b>Amylase</b> digests starch; it comes from pancreas and salivary glands. <b>Lipase</b> digests fat and is mostly pancreatic.</p>'],
  ['Timing and range', '<p>Amylase (25 to 125 U/L) rises in 2 to 12 hours, peaks at about 24 hours and normalizes in 3 to 5 days. Lipase (10 to 140 U/L) rises in 4 to 8 hours, peaks at 24 hours and stays up 8 to 14 days. <b>Over 3 times the upper limit</b> supports acute pancreatitis. Methods: amylase uses CNPG3 (chromogenic substrate); lipase uses a colorimetric/turbidimetric ester assay.</p>'],
  ['Other causes', '<ul><li>High amylase without pancreatitis: mumps/salivary disease, kidney failure, bowel obstruction or ischemia, ruptured ectopic pregnancy, DKA, <b>macroamylasemia</b> (amylase bound to immunoglobulin: high serum, <b>low</b> urine amylase).</li><li>Lipase can rise in kidney failure and some gut disease.</li></ul>']],
 ['Serum or heparin plasma; avoid EDTA and citrate (they chelate calcium needed by amylase).', 'Saliva or sweat contamination raises amylase (do not touch tube or pipette by mouth).', 'Stable for a week refrigerated.'],
 [['r', 'Which is more specific for pancreatitis, amylase or lipase?', 'Lipase.'],
  ['r', 'Why is EDTA unsuitable for amylase?', 'Amylase needs calcium as a cofactor and EDTA chelates it.'],
  ['s', 'Serum amylase high but urine amylase very low. Explanation?', 'Macroamylasemia: the complex is too big for the kidney to filter, so serum stays high and urine is low. Benign.'],
  ['s', 'Abdominal pain 5 days ago, amylase now normal. Which test is better late?', 'Lipase, which stays raised longer.']],
 []);

I('iron-studies', 'Iron, TIBC, transferrin saturation and ferritin', 'Iron deficiency, inflammation and overload: read the four together.',
 [['What they are', '<p><b>Serum iron</b> is iron bound to transferrin. <b>TIBC</b> is the capacity of transferrin to bind iron (indirectly, transferrin level). <b>Transferrin saturation</b> = iron ÷ TIBC × 100. <b>Ferritin</b> is the storage protein: low ferritin is the most specific sign of iron deficiency, but it is also an <b>acute-phase protein</b>, so it rises in inflammation, liver disease and malignancy.</p>'],
  ['Methods and ranges', '<p>Iron: acid releases iron from transferrin, it is reduced to Fe²⁺ and forms a colored complex (ferrozine). TIBC: iron is added to saturate transferrin then the excess is removed. Ferritin: immunoassay. Typical: iron 50 to 150 µg/dL; TIBC 250 to 310 µg/dL; saturation 20 to 50%; ferritin 24 to 336 ng/mL (men) and 24 to 307 (women).</p>'],
  ['Patterns', Lab.table(['', 'Iron', 'TIBC', 'Saturation', 'Ferritin'], [['Iron deficiency', 'Low', 'High', 'Low', '<b>Low</b>'], ['Anemia of chronic disease', 'Low', 'Low/normal', 'Low/normal', 'Normal or high'], ['Hemochromatosis / overload', 'High', 'Low', 'High (above 45%)', 'High'], ['Thalassemia trait', 'Normal', 'Normal', 'Normal', 'Normal']])]],
 ['<b>Morning fasting sample:</b> iron is highest in the morning (diurnal) and rises after meals or iron tablets; hold supplements for 24 to 48 hours.', '<b>Hemolysis falsely raises iron.</b> Avoid EDTA and citrate (chelate iron); use serum from iron-free tubes.', 'Do not test during acute infection or right after a transfusion if you want a true picture.', 'Ferritin: serum; interpret with CRP in inflammation.'],
 [['r', 'Which test is the most specific for iron deficiency?', 'A low ferritin.'],
  ['r', 'Why can ferritin be falsely normal in iron deficiency?', 'It is an acute-phase protein: inflammation, liver disease or malignancy raise it.'],
  ['r', 'How is transferrin saturation calculated?', 'Serum iron ÷ TIBC × 100.'],
  ['s', 'Microcytic anemia: iron low, TIBC high, saturation 8%, ferritin 6. Diagnosis and next step?', 'Iron deficiency anemia. Look for the cause: blood loss (GI, menstrual), diet, malabsorption.'],
  ['s', 'Iron 240, TIBC low, saturation 70%, ferritin very high, with bronze skin and diabetes. Think?', 'Hemochromatosis. Confirm with HFE genetic testing; screen liver and heart.']],
 ['iron-metabolism']);
})();
