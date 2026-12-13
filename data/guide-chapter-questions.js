/* data/guide-chapter-questions.js - quick-revision questions from the RFT and Urinalysis chapters (segment C9).
   The chapters give the questions only (RFT 1-10, Urinalysis 6-17; the LFT chapter has none), so the model answers
   were written from each chapter's own text. Each item names the guide section it tests. */
(function (root) {
  var GUIDE_CHAPTER_QUESTIONS = [
 {
  "id": "g3-rft-q1",
  "chapter": "rft",
  "n": 1,
  "type": "short",
  "section": "g3-rft-3",
  "stem": "<p>Why can't you use a fluoride tube for urea?</p>",
  "explain": "<p>Fluoride inhibits <strong>urease</strong>, the first enzyme in both the Berthelot and the urease–GLDH methods. Urea is not broken down to ammonium, so the result reads falsely low.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q2",
  "chapter": "rft",
  "n": 2,
  "type": "short",
  "section": "g3-rft-3",
  "stem": "<p>In the GLDH urea method, what happens to absorbance at 340 nm, and why?</p>",
  "explain": "<p>Absorbance <strong>falls</strong>. Urease releases ammonium, and GLDH combines it with 2-oxoglutarate to make glutamate, <strong>consuming NADH</strong>. NADH absorbs at 340 nm and NAD⁺ does not. The rate of fall is followed kinetically and is proportional to urea. No colour forms.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q3",
  "chapter": "rft",
  "n": 3,
  "type": "short",
  "section": "g3-rft-4",
  "stem": "<p>Name two substances that falsely raise Jaffe creatinine.</p>",
  "explain": "<p>Any two of: <strong>glucose</strong>, <strong>ketoacids such as acetoacetate</strong>, protein, ascorbate and some drugs (for example cephalosporins). Bilirubin can bias Jaffe either way. Enzymatic methods are less affected.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q4",
  "chapter": "rft",
  "n": 4,
  "type": "short",
  "section": "g3-rft-4",
  "stem": "<p>Why might creatinine rise after starting trimethoprim although true GFR is unchanged?</p>",
  "explain": "<p>A small part of creatinine is <strong>secreted by the tubules</strong>. Trimethoprim (and cimetidine) blocks this secretion, so serum creatinine rises and eGFR falls without any change in true filtration. Confirm with cystatin C or by stopping the drug if it matters. Trimethoprim can also raise potassium.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q5",
  "chapter": "rft",
  "n": 5,
  "type": "short",
  "section": "g3-rft-6",
  "stem": "<p>What colour does the Trinder reaction produce, and which molecule triggers it?</p>",
  "explain": "<p>A <strong>pink-red quinoneimine</strong> dye, read at about 500–550 nm. It is triggered by <strong>hydrogen peroxide</strong>: uricase oxidises uric acid to allantoin, CO₂ and H₂O₂, and peroxidase couples the peroxide with 4-aminoantipyrine and a phenol. Reducing agents such as ascorbate consume peroxide and give falsely low results.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q6",
  "chapter": "rft",
  "n": 6,
  "type": "short",
  "section": "g3-rft-8",
  "stem": "<p>Why is a urine dipstick a poor test for early albuminuria?</p>",
  "explain": "<p>The protein pad (protein error of indicators) is <strong>not sensitive enough</strong>. It usually turns positive only at about 30 mg/dL (0.3 g/L), far above the level of early albuminuria. It also depends on how concentrated the urine is. Use the <strong>ACR</strong> for screening and monitoring.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q7",
  "chapter": "rft",
  "n": 7,
  "type": "short",
  "section": "g3-rft-8",
  "stem": "<p>What does ACR add that eGFR alone cannot?</p>",
  "explain": "<p>ACR shows <strong>kidney damage while eGFR is still normal</strong>, when treatment works best. It also adds independent prognostic information: CKD is staged on both G (eGFR) and A (ACR) categories, and together they predict risk better than either alone. Never stage CKD without an ACR.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q8",
  "chapter": "rft",
  "n": 8,
  "type": "short",
  "section": "g3-rft-7",
  "stem": "<p>At what potassium level, or in what circumstance, does hyperkalaemia need urgent treatment?</p>",
  "explain": "<p>At <strong>6.5 mEq/L (mmol/L) or above</strong>, <strong>or at any level with ECG changes or symptoms</strong>. Mild is 5.5–5.9 and moderate 6.0–6.4. First exclude pseudohyperkalaemia from a haemolysed, delayed or EDTA-contaminated sample.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q9",
  "chapter": "rft",
  "n": 9,
  "type": "short",
  "section": "g3-rft-10",
  "stem": "<p>Give the KDIGO creatinine criteria for AKI stage 1.</p>",
  "explain": "<p>Creatinine <strong>1.5–1.9 times baseline</strong>, or a <strong>rise of 0.3 mg/dL (26.5 µmol/L) or more</strong> (within 48 hours). The urine output criterion for stage 1 is below 0.5 mL/kg/h for 6–12 hours.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g3-rft-q10",
  "chapter": "rft",
  "n": 10,
  "type": "short",
  "section": "g3-rft-10",
  "stem": "<p>What is the KFRE threshold for referral under NICE (2021)?</p>",
  "explain": "<p>Refer to nephrology when the <strong>5-year risk of kidney failure is above 5%</strong>. The KFRE uses age, sex, eGFR and ACR, and this replaces relying on an eGFR below 30 alone.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q6",
  "chapter": "urinalysis",
  "n": 6,
  "type": "short",
  "section": "g4-ua-8",
  "stem": "<p>Which dipstick pads can give false negatives with high vitamin C?</p>",
  "explain": "<p><strong>Blood, glucose, nitrite, leukocyte esterase and bilirubin.</strong> Ascorbic acid is a reducing agent and blocks the oxidation steps these pads rely on. Some strips carry an ascorbate pad to warn of it.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q7",
  "chapter": "urinalysis",
  "n": 7,
  "type": "short",
  "section": "g4-ua-4-3",
  "stem": "<p>Explain the protein error of indicators and name the proteins the strip misses.</p>",
  "explain": "<p>A pH indicator (tetrabromophenol blue) is held at a fixed pH by a buffer. When protein, mainly <strong>albumin</strong>, binds the indicator, its colour changes as if the pH had risen, from yellow through green to blue. The strip misses proteins that are not albumin: <strong>Bence Jones (light chain) protein, globulins and tubular proteins</strong>. Use sulfosalicylic acid, protein electrophoresis or free light chains to find them.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q8",
  "chapter": "urinalysis",
  "n": 8,
  "type": "short",
  "section": "g4-ua-4-6",
  "stem": "<p>Write the nitrite reaction and list two reasons a UTI can have a negative nitrite.</p>",
  "explain": "<p>Bacteria with nitrate reductase: nitrate → nitrite. <strong>Griess reaction</strong>: nitrite + aromatic amine → diazonium salt, which couples with a second compound → pink azo dye. A UTI can be nitrite-negative because of any two of: <strong>organisms that do not reduce nitrate</strong> (Enterococcus, Staphylococcus saprophyticus, some Pseudomonas); <strong>urine in the bladder for less than about 4 hours</strong>; low-nitrate diet; dilute urine; high vitamin C; antibiotics.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q9",
  "chapter": "urinalysis",
  "n": 9,
  "type": "short",
  "section": "g4-ua-4-9",
  "stem": "<p>Why does bilirubin in urine imply liver or biliary disease rather than haemolysis?</p>",
  "explain": "<p>Only <strong>conjugated</strong> bilirubin is water-soluble and filtered by the kidney. In haemolysis the excess is <strong>unconjugated</strong>, which is bound to albumin and is not filtered. A positive bilirubin pad therefore points to hepatocellular or cholestatic disease. Haemolysis raises urobilinogen instead.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q10",
  "chapter": "urinalysis",
  "n": 10,
  "type": "short",
  "section": "g4-ua-4-8",
  "stem": "<p>Why does the ketone pad underestimate diabetic ketoacidosis?</p>",
  "explain": "<p>Nitroprusside reacts with <strong>acetoacetate</strong> (and acetone), not with <strong>beta-hydroxybutyrate</strong>, the main ketone in DKA. Early or severe DKA can give a low strip reading. Confirm with blood beta-hydroxybutyrate and a blood gas.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q11",
  "chapter": "urinalysis",
  "n": 11,
  "type": "short",
  "section": "g4-ua-4-4",
  "stem": "<p>A strip shows blood 3+ but microscopy finds no red cells. What two diagnoses should you consider?</p>",
  "explain": "<p><strong>Haemoglobinuria</strong> (intravascular haemolysis) and <strong>myoglobinuria</strong> (rhabdomyolysis). Both catalyse the peroxidase reaction. Check CK, haemolysis markers and the plasma colour. Also rule out red cells lysed in dilute, alkaline or old urine.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q12",
  "chapter": "urinalysis",
  "n": 12,
  "type": "short",
  "section": "g4-ua-6-1",
  "stem": "<p>List features that make haematuria glomerular.</p>",
  "explain": "<p>Brown or cola-coloured urine; <strong>dysmorphic red cells and acanthocytes</strong>; <strong>red cell casts</strong> or other cellular casts; significant proteinuria; and raised creatinine, hypertension or oedema.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q13",
  "chapter": "urinalysis",
  "n": 13,
  "type": "short",
  "section": "g4-ua-5-2",
  "stem": "<p>What does a red cell cast tell you that dysmorphic red cells alone do not?</p>",
  "explain": "<p>A cast forms in the tubule, so a red cell cast proves the red cells entered the nephron <strong>at or above the tubule</strong>: bleeding is from the kidney, almost always glomerular (glomerulonephritis). Dysmorphic cells strongly suggest a glomerular source but do not localise it as definitively.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q14",
  "chapter": "urinalysis",
  "n": 14,
  "type": "short",
  "section": "g4-ua-5-3",
  "stem": "<p>Which crystals are always abnormal?</p>",
  "explain": "<p><strong>Cystine</strong> (hexagonal plates in acid urine) is always abnormal and diagnostic of cystinuria. Cholesterol plates (heavy proteinuria) and drug crystals are also never normal findings. Classic texts add tyrosine and leucine (severe liver disease). Large numbers of calcium oxalate monohydrate crystals raise concern for ethylene glycol poisoning.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q15",
  "chapter": "urinalysis",
  "n": 15,
  "type": "short",
  "section": "g4-ua-1",
  "stem": "<p>Why must a sample be examined within about 2 hours?</p>",
  "explain": "<p>On standing, <strong>bacteria multiply</strong>, so nitrite and pH rise as urea is split to ammonia. <strong>Glucose falls</strong>, ketones evaporate, and bilirubin and urobilinogen break down in light. <strong>Cells and casts lyse</strong>, especially in dilute, alkaline urine. If it can't be examined in time, refrigerate it or use a suitable preservative.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q16",
  "chapter": "urinalysis",
  "n": 16,
  "type": "short",
  "section": "g4-ua-4-6",
  "stem": "<p>Which patients should not have a UTI dipstick under UK guidance?</p>",
  "explain": "<p>People <strong>aged 65 and over</strong> and people with an <strong>indwelling urinary catheter</strong>, because asymptomatic bacteriuria and chronic pyuria are common and misleading. It has limited value in men under 65, and pregnant women need a culture. The dipstick is for non-pregnant women under 65 with symptoms.</p>",
  "answerSource": "model answer written from the chapter"
 },
 {
  "id": "g4-ua-q17",
  "chapter": "urinalysis",
  "n": 17,
  "type": "short",
  "section": "g4-ua-4-7",
  "stem": "<p>A woman has glucose 4+ on dipstick and a normal blood glucose. What are the possibilities?</p>",
  "explain": "<p><strong>SGLT2 inhibitor treatment</strong> (an expected drug effect), <strong>renal glycosuria</strong> (an isolated tubular defect or generalised proximal tubular dysfunction such as Fanconi syndrome), and <strong>pregnancy</strong> (lower renal threshold). Also check the sample for contamination, for example oxidising cleaning agents, which give false positives on the glucose oxidase pad.</p>",
  "answerSource": "model answer written from the chapter"
 }
];
  if (typeof module !== "undefined" && module.exports) module.exports = GUIDE_CHAPTER_QUESTIONS;
  else root.GUIDE_CHAPTER_QUESTIONS = GUIDE_CHAPTER_QUESTIONS;
})(typeof self !== "undefined" ? self : this);
