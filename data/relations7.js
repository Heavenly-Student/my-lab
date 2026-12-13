/* Relationships for the adrenal axis, liver synthesis and patterns, and reproductive tests (format: see relations.js).
   Facts are standard teaching consistent with the linked tests and RANGES.md (ABIM Jan 2026). Compare cells are HTML: write "below"/"above", not raw angle brackets.
   Column order of every compare row follows the order of the tests list. */
Lab.addRelations([
/* ---------- Adrenal axis ---------- */
{
 id: 'adrenal-axis-electrolytes', kind: 'differentiator', title: 'Adrenal axis: cortisol, aldosterone, sodium and potassium together',
 summary: 'Too little or too much cortisol and aldosterone leave a fingerprint in sodium and potassium. The ACTH and renin results say whether the gland or the pituitary and kidney are at fault.',
 tests: [
  { id: 'cortisol-cushing-addison', focus: 'Cortisol, ACTH, dexamethasone suppression and cosyntropin tests' },
  { id: 'aldosterone-pheo', focus: 'Aldosterone, renin, metanephrines and 17-hydroxyprogesterone' },
  { id: 'sodium', focus: 'Low sodium in adrenal failure, normal or high in aldosteronism' },
  { id: 'potassium', focus: 'High potassium in mineralocorticoid lack, low in excess' }
 ],
 why: [
  { t: 'Suspected adrenal disorder', s: 'hypotension or hypertension', c: 'w' },
  { t: 'Sodium and potassium', s: 'fast clue, repeat unhemolysed', c: 'b' },
  { t: 'Cortisol and ACTH', s: '8 am, then suppress or stimulate', c: 'h' },
  { t: 'Aldosterone and renin', s: 'same sample, standard conditions', c: 'h' },
  { t: 'Imaging and sampling', s: 'only after biochemistry', c: 'b' }
 ],
 whyText: '<p>The adrenal cortex makes three families of hormones. Cortisol (zona fasciculata) is driven by ACTH from the pituitary. Aldosterone (zona glomerulosa) is driven mainly by renin and potassium, so it still works when the pituitary fails. Androgens follow ACTH. Therefore pituitary failure lowers cortisol but leaves sodium and potassium nearly normal, while destruction of the adrenal gland (Addison disease) removes both cortisol and aldosterone and gives low sodium with high potassium. Aldosterone excess does the opposite: sodium retention, potassium loss and hypertension.</p>',
 compare: [
  ['Primary adrenal insufficiency (Addison disease)', '8 am cortisol low (below about 3 µg/dL); ACTH high; poor cosyntropin response', 'Aldosterone low, renin high', 'Low', 'High'],
  ['Secondary adrenal insufficiency (pituitary disease, stopping long-term steroids)', 'Cortisol low; ACTH low or normal; cosyntropin may be normal early', 'Aldosterone normal (renin-driven)', 'Low or low-normal (dilutional)', 'Normal'],
  ['Cushing syndrome', 'Cortisol not suppressed by 1 mg dexamethasone; late-night salivary and urinary free cortisol high; ACTH separates adrenal from pituitary or ectopic', 'Normal or low', 'Normal or high-normal', 'Low in severe disease and ectopic ACTH'],
  ['Primary aldosteronism (Conn)', 'Cortisol normal', 'Aldosterone high, renin low, raised aldosterone-to-renin ratio', 'High-normal', 'Low (but many patients have a normal level)'],
  ['Secondary hyperaldosteronism (renal artery stenosis, heart failure, cirrhosis, diuretics)', 'Cortisol normal', 'Aldosterone high and renin high', 'Low or normal', 'Low or normal'],
  ['Congenital adrenal hyperplasia (21-hydroxylase)', 'Cortisol low, ACTH high, 17-hydroxyprogesterone very high', 'Aldosterone low in salt-wasting form', 'Low in salt-wasting form', 'High in salt-wasting form'],
  ['Pheochromocytoma', 'Cortisol normal', 'Plasma or urine metanephrines raised; aldosterone and renin normal', 'Normal', 'Normal']
 ],
 patterns: [
  ['Low sodium, high potassium, low glucose, hyperpigmentation, hypotension', 'Primary adrenal insufficiency: draw cortisol and ACTH, then treat before results if in crisis'],
  ['Low sodium, normal potassium, low cortisol, low ACTH, headaches or recent steroid course', 'Secondary adrenal insufficiency'],
  ['Hypertension, low potassium, alkalosis, high aldosterone with low renin', 'Primary aldosteronism'],
  ['Hypertension with high renin and high aldosterone', 'Secondary hyperaldosteronism: look for renal artery stenosis or diuretics'],
  ['Newborn with salt loss, high potassium and ambiguous genitalia', 'Congenital adrenal hyperplasia: 17-hydroxyprogesterone']
 ],
 traps: [
  'Hyperkalemia from a hemolysed tube or a delayed sample must be excluded before interpreting a high potassium.',
  'In secondary adrenal insufficiency potassium is normal because the renin-aldosterone axis is intact: normal potassium does not exclude adrenal failure.',
  'Low potassium suppresses aldosterone, so correct hypokalemia before the aldosterone-to-renin ratio, and review blood-pressure drugs.',
  'Prednisolone cross-reacts in many cortisol assays, whereas dexamethasone does not.',
  'In an adrenal crisis treat first: do not wait for a cosyntropin test.'
 ],
 questions: [
  { level: 'scenario', q: 'A 35-year-old woman with fatigue and weight loss is hypotensive, with sodium 126 mmol/L, potassium 5.9 mmol/L, glucose 60 mg/dL and darkened palmar creases. What is the likely diagnosis, and which results are needed?', a: 'Primary adrenal insufficiency (Addison disease): low sodium with high potassium shows loss of both cortisol and aldosterone, and pigmentation comes from high ACTH. Take cortisol and ACTH (and renin and aldosterone), then do a cosyntropin test if not in crisis; in crisis treat first. Look for 21-hydroxylase antibodies (autoimmune adrenalitis).' },
  { level: 'tricky', q: 'Why is potassium normal in secondary (pituitary) adrenal insufficiency but high in Addison disease?', a: 'Aldosterone is controlled mainly by renin and potassium, not ACTH, so in pituitary failure the zona glomerulosa still works and potassium stays normal. In Addison disease the whole cortex is destroyed, so aldosterone is lost too and potassium rises, sodium falls and ACTH is high.' },
  { level: 'recall', q: 'In a patient with hypertension and hypokalemia, what must be done before measuring the aldosterone-to-renin ratio?', a: 'Correct the potassium (hypokalemia suppresses aldosterone and causes false negatives), do not restrict dietary salt, and review drugs: spironolactone and eplerenone raise renin, beta blockers lower it, and ACE inhibitors, ARBs and diuretics raise renin. Take the sample mid-morning after the patient has been up for at least 2 hours and seated for 5 to 15 minutes.' }
 ],
 related: ['secondary-hypertension-workup', 'potassium-acid-base', 'water-balance', 'glucose-ketones']
},
{
 id: 'secondary-hypertension-workup', kind: 'pattern', title: 'Hypertension with a hormonal or renal cause: which test for which clue',
 summary: 'A minority of hypertension has a biochemical cause. Low potassium, episodic symptoms, Cushingoid features, high creatinine and abnormal TSH each point to a different test.',
 tests: [
  { id: 'aldosterone-pheo', focus: 'Aldosterone-to-renin ratio and metanephrines' },
  { id: 'cortisol-cushing-addison', focus: 'Dexamethasone suppression, salivary and urinary free cortisol' },
  { id: 'potassium', focus: 'Spontaneous or diuretic-induced hypokalemia as the clue' },
  { id: 'tsh-ft4', focus: 'Thyroid disease raises systolic or diastolic pressure' },
  { id: 'creatinine', focus: 'Renal disease and renal artery stenosis' }
 ],
 why: [
  { t: 'Resistant or early hypertension', s: 'plus a clue', c: 'w' },
  { t: 'Potassium, creatinine, TSH', s: 'first-line chemistry', c: 'b' },
  { t: 'Low K or adrenal mass', s: 'aldosterone and renin', c: 'h' },
  { t: 'Episodes: sweat, headache', s: 'plasma metanephrines', c: 'h' },
  { t: 'Cushingoid features', s: 'dexamethasone suppression', c: 'b' }
 ],
 whyText: '<p>Primary aldosteronism is the most common endocrine cause and is screened with the aldosterone-to-renin ratio, which is validated only under standard conditions. Pheochromocytoma is rare but dangerous, and metanephrines are used because they are produced continuously in the tumor, unlike the short bursts of catecholamines. Cushing syndrome needs two abnormal screening tests. Renal causes (parenchymal disease, renal artery stenosis) show up in creatinine and eGFR and give high renin and aldosterone. Thyroid disease is found with TSH.</p>',
 compare: [
  ['Primary aldosteronism', 'Aldosterone high, renin low, ratio raised; confirm with saline suppression', 'Cortisol normal', 'Often low (normal in many); alkalosis', 'TSH normal', 'Creatinine normal or mildly raised'],
  ['Pheochromocytoma or paraganglioma', 'Plasma free metanephrines or 24-hour urine fractionated metanephrines raised (3 to 4 times upper limit very likely true)', 'Cortisol normal', 'Normal; glucose may be high', 'TSH normal', 'Normal'],
  ['Cushing syndrome', 'Normal or low aldosterone', 'Not suppressed by 1 mg dexamethasone; salivary and urinary free cortisol high', 'Low with ectopic ACTH or severe disease', 'TSH normal', 'Normal; diabetes common'],
  ['Renovascular disease or chronic kidney disease', 'Renin and aldosterone high (renal artery stenosis)', 'Normal', 'Low or normal; high in advanced CKD', 'Normal', 'Raised or rising after ACE inhibitor or ARB'],
  ['Hypothyroidism or hyperthyroidism', 'Normal', 'Normal', 'Normal', 'High TSH (diastolic pressure up) or suppressed TSH with high free T4 (systolic pressure up)', 'Normal; may be mildly raised in hypothyroidism'],
  ['Licorice or mineralocorticoid-like drugs', 'Aldosterone low and renin low', 'Cortisol normal', 'Low', 'TSH normal', 'Normal']
 ],
 patterns: [
  ['Resistant hypertension and potassium 3.0 mmol/L without diuretics', 'Primary aldosteronism until proven otherwise: aldosterone-to-renin ratio'],
  ['Attacks of sweating, headache and palpitations with hypertension', 'Pheochromocytoma: plasma free metanephrines after supine rest'],
  ['Hypertension, central weight gain, bruising, glucose intolerance', 'Cushing syndrome: two screening tests'],
  ['Creatinine rises sharply after starting an ACE inhibitor', 'Bilateral renal artery stenosis'],
  ['Low aldosterone and low renin with hypokalemic hypertension', 'Licorice, or Liddle syndrome, or apparent mineralocorticoid excess']
 ],
 traps: [
  'Tricyclic antidepressants, SNRIs and phenoxybenzamine cause false-positive metanephrines; mildly raised results should be repeated off interfering drugs.',
  'Standing and stress raise metanephrines, so rest supine for 20 to 30 minutes before the sample.',
  'Mineralocorticoid antagonists raise renin and cause false negatives; consider stopping them about 4 weeks before the ratio if safe.',
  'Pseudo-Cushing states (depression, alcoholism, obesity, poorly controlled diabetes) can give a positive screening test.'
 ],
 questions: [
  { level: 'scenario', q: 'A 45-year-old on no medicines has blood pressure 170/105 mmHg, potassium 3.1 mmol/L and creatinine 0.9 mg/dL. Which first-line hormonal test is indicated, and how must it be prepared?', a: 'The aldosterone-to-renin ratio (screening for primary aldosteronism). Correct potassium first, keep normal salt intake, take the sample mid-morning after the patient has been up for at least 2 hours and seated for 5 to 15 minutes, and review drugs (spironolactone raises renin; beta blockers lower it). A positive screen is confirmed by suppression testing, then CT and adrenal vein sampling.' },
  { level: 'tricky', q: 'Plasma free metanephrines are mildly raised (1.3 times the upper limit) in a patient taking venlafaxine. Does this show a pheochromocytoma?', a: 'Not reliably. SNRIs and tricyclic antidepressants cause false-positive metanephrines, and mild rises are often false. Results above about 3 to 4 times the upper limit are very likely true. Repeat after supine rest and, if safe, off the interfering drug.' },
  { level: 'recall', q: 'Why are metanephrines measured instead of adrenaline and noradrenaline?', a: 'Metanephrines are made continuously inside the tumor cells, whereas adrenaline and noradrenaline are released in short bursts and have a half-life of minutes, so random catecholamines can be normal between attacks.' }
 ],
 related: ['adrenal-axis-electrolytes', 'potassium-acid-base', 'glomerular-disease']
},
/* ---------- Liver ---------- */
{
 id: 'r-factor-lft-patterns', kind: 'ratio', title: 'Reading the liver panel: the R factor and the hepatocellular, cholestatic and mixed patterns',
 summary: 'ALT and ALP, each divided by its own upper limit, give a ratio that names the pattern before any imaging is ordered.',
 tests: [
  { id: 'liver-overview', focus: 'Injury, drainage, waste processing and protein making are four questions' },
  { id: 'lft-patterns', focus: 'Five-step reading and the "if this is abnormal, think this" table' },
  { id: 'ast-alt', focus: 'Hepatocellular injury and the AST to ALT ratio' },
  { id: 'alp', focus: 'Cholestasis, bone and other sources' }
 ],
 why: [
  { t: 'ALT and ALP', s: 'each over its upper limit', c: 'w' },
  { t: 'R = ALT/ULN ÷ ALP/ULN', s: 'at presentation', c: 'h' },
  { t: 'R above 5', s: 'hepatocellular', c: 'b' },
  { t: 'R below 2', s: 'cholestatic', c: 'b' },
  { t: 'R 2 to 5', s: 'mixed', c: 'h' }
 ],
 whyText: '<p>Hepatocyte damage releases ALT and AST, so the ALT multiple of normal is far larger than the ALP multiple. Blocked bile flow raises ALP and GGT instead, with only a mild ALT rise. The R factor puts the two on the same scale: R = (ALT ÷ ALT upper limit) ÷ (ALP ÷ ALP upper limit). It is used for drug-induced liver injury and for first-line interpretation, and is calculated from the first abnormal sample because it shifts with time as ALT falls faster than ALP.</p>',
 compare: [
  ['Hepatocellular (R above 5): viral hepatitis, drug injury, ischemia', 'Injury question: ALT and AST markedly raised', 'ALT above 5 times, ALP near normal; check bilirubin, albumin and PT', 'ALT usually higher than AST; AST above ALT (ratio above 2) suggests alcohol', 'ALP normal or mildly raised'],
  ['Cholestatic (R below 2): bile duct stone, tumor, PBC, drugs', 'Drainage question: ALP and GGT raised', 'Direct bilirubin high; urine bilirubin positive, pale stool', 'ALT mild to moderate rise', 'ALP raised; confirm liver origin with GGT'],
  ['Mixed (R 2 to 5): drug injury, infiltration, early obstruction', 'Both injury and drainage abnormal', 'Look at drugs, imaging and time course', 'ALT moderately raised', 'ALP moderately raised'],
  ['Isolated ALP rise with normal GGT', 'Not liver: bone, growth, pregnancy', 'Check calcium, phosphate; ALP isoenzymes if needed', 'Normal', 'Raised'],
  ['Isolated AST rise with normal ALT', 'May not be liver: muscle, heart, red cells', 'Check CK, troponin and hemolysis', 'AST raised, ALT normal', 'Normal']
 ],
 patterns: [
  ['ALT 10 times ULN, ALP 1.25 times ULN', 'R about 8: hepatocellular'],
  ['ALT 2 times ULN, ALP 3 times ULN', 'R about 0.7: cholestatic'],
  ['ALT 5 times ULN, ALP 2 times ULN', 'R 2.5: mixed pattern'],
  ['AST 200, ALT 90, GGT very high, MCV high', 'Alcohol-related injury (AST:ALT above 2)'],
  ['ALP raised, GGT normal, child or pregnant woman', 'Bone or placental ALP, not liver']
 ],
 traps: [
  'Use each test\'s own upper limit, not a fixed number, or the ratio is meaningless.',
  'R is calculated at presentation: later in the illness it drifts toward cholestatic because ALT falls faster than ALP.',
  'AST and ALP come from muscle, bone, intestine, placenta and red cells: a raised value alone does not prove liver disease.',
  'A normal panel does not mean a healthy liver: only albumin and PT show synthetic function, and they fall late.'
 ],
 questions: [
  { level: 'calculation', q: 'ALT 400 U/L (upper limit 40) and ALP 150 U/L (upper limit 120). Calculate the R factor and name the pattern.', a: 'ALT ÷ ULN = 400 ÷ 40 = 10. ALP ÷ ULN = 150 ÷ 120 = 1.25. R = 10 ÷ 1.25 = 8, above 5: hepatocellular pattern (viral, drug or ischemic injury, or autoimmune hepatitis).' },
  { level: 'calculation', q: 'ALT 80 U/L (upper limit 40) and ALP 360 U/L (upper limit 120). Calculate R and interpret it.', a: 'ALT ÷ ULN = 2. ALP ÷ ULN = 3. R = 2 ÷ 3 = 0.67, below 2: cholestatic pattern. Check GGT and direct bilirubin and image the bile ducts.' },
  { level: 'tricky', q: 'A patient has a markedly raised ALP and a normal GGT. Is the liver the likely source?', a: 'No. GGT is raised in liver and bile disease but not in bone disease, so a normal GGT with a raised ALP points to bone (or placental, growing-child or intestinal) ALP. Check calcium, phosphate, vitamin D and, if needed, ALP isoenzymes.' }
 ],
 related: ['jaundice-triad', 'hepatitis-markers-together', 'liver-synthetic-function', 'urea-liver-ammonia', 'drug-interference']
},
{
 id: 'liver-synthetic-function', kind: 'cause-effect', title: 'True liver function: albumin, PT/INR and the other plasma proteins',
 summary: 'Enzymes show injury; only the proteins the liver makes show how much working liver is left. PT falls first in acute failure and albumin in chronic failure.',
 tests: [
  { id: 'liver-overview', focus: 'Which tests are function and which are damage' },
  { id: 'albumin', focus: 'Half-life about 20 days; low in many non-liver conditions' },
  { id: 'pt-inr', focus: 'Factor VII half-life about 6 hours; vitamin K challenge' },
  { id: 'plasma-proteins', focus: 'Globulins rise in cirrhosis; fibrinogen and acute-phase proteins' }
 ],
 why: [
  { t: 'Liver cells lost', s: 'less protein made', c: 'w' },
  { t: 'Short half-life proteins', s: 'factor VII, then others', c: 'h' },
  { t: 'PT/INR prolonged', s: 'hours to days', c: 'b' },
  { t: 'Albumin falls', s: 'weeks, chronic disease', c: 'b' },
  { t: 'Globulins rise', s: 'gut antigens bypass the liver', c: 'h' }
 ],
 whyText: '<p>The liver makes albumin and most clotting factors. Factor VII has a half-life of about 6 hours, so the PT lengthens within a day in acute liver failure, whereas albumin has a half-life of about 20 days and stays normal for weeks. In cirrhosis albumin is low, INR high and the globulins (immunoglobulins made by plasma cells, not the liver) are raised because portal-systemic shunting exposes B cells to gut antigens. Low albumin and a long PT have other causes too: vitamin K deficiency corrects with vitamin K, nephrotic syndrome loses albumin in urine with a normal liver.</p>',
 compare: [
  ['Acute liver failure', 'Four questions all abnormal; INR 1.5 or more with encephalopathy is the definition in a patient without known cirrhosis', 'Normal at first (long half-life)', 'Prolonged early; does not correct with vitamin K', 'Globulins and A/G normal at first; factor V and VII low'],
  ['Cirrhosis (chronic)', 'Enzymes may be only mildly raised or normal; function tests abnormal', 'Low', 'Prolonged', 'Albumin very low, broad gamma rise, beta-gamma bridging (IgA); A/G low'],
  ['Vitamin K deficiency (cholestasis, antibiotics, malabsorption)', 'Liver function otherwise intact', 'Normal', 'Prolonged; corrects within 24 hours of vitamin K', 'Normal'],
  ['Nephrotic syndrome', 'Normal liver tests', 'Very low (lost in urine)', 'Normal', 'Alpha-2 band high, gamma low; urine protein heavy'],
  ['Malnutrition or inflammation', 'Normal liver enzymes', 'Low; prealbumin falls sooner', 'Normal', 'Acute phase: albumin down, alpha-1 and alpha-2 up'],
  ['Dehydration', 'Normal', 'High (relative)', 'Normal', 'Total protein high with normal proportions']
 ],
 patterns: [
  ['INR 2.8 that falls to 1.2 after intravenous vitamin K', 'Vitamin K deficiency (for example biliary obstruction), not liver failure'],
  ['INR high, factor V low, vitamin K does not correct', 'Reduced synthesis: liver failure'],
  ['Albumin 2.4, total protein 7.4, A/G 0.48, high gamma', 'Cirrhosis or chronic liver disease'],
  ['Albumin 1.8, total protein 4.8, normal liver tests, protein in urine', 'Nephrotic syndrome']
 ],
 traps: [
  'Albumin is a slow marker: a normal albumin does not exclude acute liver failure.',
  'The INR was developed for stable warfarin patients; it is used by convention in liver disease and is unreliable there and with DOACs.',
  'Low albumin does not by itself cause ascites in cirrhosis: portal hypertension is the main cause (SAAG 1.1 g/dL or more).',
  'A/G ratio can fall from falling albumin, rising globulin or both: look at each value.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with obstructive jaundice has INR 3.1 and normal albumin. After 10 mg of intravenous vitamin K the INR is 1.2 the next day. What does this show?', a: 'Vitamin K deficiency from lack of bile (fat-soluble vitamin K cannot be absorbed). Because the INR corrected, the liver can still make factors II, VII, IX and X when given vitamin K; a failing liver would not correct. The cause is obstruction, which needs relief.' },
  { level: 'tricky', q: 'Why is the PT prolonged before the albumin falls in acute liver failure?', a: 'Factor VII has a half-life of about 6 hours, whereas albumin has a half-life of about 20 days, so a sudden loss of synthesis shows in the PT within a day but takes weeks to lower the albumin.' },
  { level: 'recall', q: 'Why do gamma globulins rise in cirrhosis, although the liver is failing?', a: 'Immunoglobulins are made by plasma cells, not the liver. With portal-systemic shunting, gut antigens reach B cells without being cleared by the liver, so polyclonal immunoglobulin production (especially IgA) rises.' }
 ],
 related: ['r-factor-lft-patterns', 'vitamin-k-warfarin', 'nephrotic-syndrome', 'protein-electrophoresis-patterns', 'urea-liver-ammonia']
},
{
 id: 'protein-electrophoresis-patterns', kind: 'pattern', title: 'Total protein, albumin, globulin and electrophoresis: from the numbers to the pattern',
 summary: 'Total protein minus albumin gives the globulin; the electrophoresis band that is up or down names the disease, and a sharp spike needs immunofixation.',
 tests: [
  { id: 'total-protein', focus: 'Biuret total protein; globulin = total protein minus albumin' },
  { id: 'albumin', focus: 'Albumin and the A/G ratio' },
  { id: 'plasma-proteins', focus: 'Five bands: albumin, alpha-1, alpha-2, beta and gamma' },
  { id: 'immunoglobulins', focus: 'Quantitative IgG, IgA, IgM; M-protein' }
 ],
 why: [
  { t: 'Total protein', s: 'high or low', c: 'w' },
  { t: 'Albumin', s: 'globulin = TP minus albumin', c: 'b' },
  { t: 'Globulin high?', s: 'SPEP: broad or sharp', c: 'h' },
  { t: 'Sharp spike', s: 'immunofixation, free light chains', c: 'w' },
  { t: 'Broad polyclonal', s: 'infection, autoimmune, liver', c: 'b' }
 ],
 whyText: '<p>The biuret reaction measures every peptide bond, so total protein is albumin plus globulin. Subtracting albumin gives the globulin, and a globulin above about 3.5 g/dL (or a gap above about 4 g/dL) suggests increased immunoglobulins. Electrophoresis then separates a broad (polyclonal) rise, which is a reaction to infection, inflammation or liver disease, from a sharp narrow spike, which means one clone of plasma cells (monoclonal protein) and needs immunofixation and free light chains.</p>',
 compare: [
  ['Dehydration', 'High', 'High (relative)', 'All bands raised in proportion', 'Normal'],
  ['Chronic infection or autoimmune disease', 'Normal or high', 'Low (negative acute-phase protein)', 'Albumin down, broad polyclonal gamma up', 'IgG (and often IgA, IgM) raised'],
  ['Cirrhosis', 'Normal or low', 'Very low', 'Albumin very low, beta-gamma bridging', 'IgA especially raised'],
  ['Nephrotic syndrome', 'Low', 'Very low', 'Albumin very low, alpha-2 high, gamma low', 'IgG low (lost in urine)'],
  ['Myeloma or MGUS', 'High, with a large gap (globulin above about 4 g/dL in myeloma)', 'Normal or low', 'Sharp M-spike in gamma or beta, rest of gamma low', 'One class high, others suppressed (immunoparesis); confirm with immunofixation and free light chains'],
  ['Hypogammaglobulinemia', 'Low or normal', 'Normal', 'Faint or absent gamma band', 'All classes low']
 ],
 patterns: [
  ['Total protein 9.8, albumin 3.2 g/dL, sharp spike in gamma', 'Monoclonal protein: immunofixation, free light chains, calcium, creatinine, CBC'],
  ['Total protein 8.8, albumin 2.6, broad gamma band', 'Chronic infection, autoimmune disease or liver disease (polyclonal)'],
  ['Total protein 4.8, albumin 1.8, high alpha-2', 'Nephrotic syndrome'],
  ['Total protein and albumin both high', 'Dehydration: repeat after hydration'],
  ['Flat alpha-1 band', 'Alpha-1 antitrypsin deficiency']
 ],
 traps: [
  'Total protein alone cannot be interpreted: a falling albumin and a rising globulin can leave it unchanged.',
  'A small M-spike can hide in the beta band (transferrin) or be missed on a faint gamma; ask for immunofixation if suspicion is high.',
  'Lying down lowers total protein by about 0.5 g/dL compared with standing, and a long tourniquet raises it.',
  'Fibrinogen is present in plasma but not in serum, and shows as a band between beta and gamma in plasma samples.'
 ],
 questions: [
  { level: 'calculation', q: 'Total protein 9.8 g/dL and albumin 3.2 g/dL. Calculate the globulin and the A/G ratio, and say what to do.', a: 'Globulin = 9.8 − 3.2 = 6.6 g/dL (above 3.5, a large gap above 4). A/G = 3.2 ÷ 6.6 = 0.48. Do serum protein electrophoresis; a sharp spike means a monoclonal protein, so continue with immunofixation, serum free light chains, calcium, creatinine and a blood count.' },
  { level: 'scenario', q: 'An older man has Hb 9 g/dL, calcium 11.2 mg/dL, creatinine 1.8 mg/dL and total protein 10 g/dL with albumin 3.0. What do you think?', a: 'Multiple myeloma (CRAB features: hypercalcemia, renal failure, anemia, with a high globulin). Order electrophoresis with immunofixation and free light chains, urine studies and imaging, and refer to hematology.' },
  { level: 'tricky', q: 'Why does the electrophoresis of serum show no fibrinogen band while plasma does?', a: 'Fibrinogen is consumed when blood clots, so serum lacks it; plasma contains it and shows a narrow band between beta and gamma, which can be mistaken for an M-spike.' }
 ],
 related: ['liver-synthetic-function', 'igm-igg-timing', 'nephrotic-syndrome', 'autoimmune-panel']
},
{
 id: 'bile-obstruction-and-fat-malabsorption', kind: 'cause-effect', title: 'Bile and fat: obstruction, pancreatic and gut causes of steatorrhea and low vitamin K',
 summary: 'Without bile, fat is not emulsified; without lipase it is not cut; without a healthy lining it is not absorbed. Each gives pale fatty stools and low fat-soluble vitamins, but with different companions.',
 tests: [
  { id: 'bile-fat', focus: 'Bile acids, micelles, lipase and fat absorption' },
  { id: 'bilirubin', focus: 'Direct bilirubin rises when bile cannot flow' },
  { id: 'alp', focus: 'Bile duct disease raises ALP and GGT' },
  { id: 'vitamin-k', focus: 'Fat-soluble vitamin K needs bile to be absorbed' },
  { id: 'pt-inr', focus: 'Prolonged PT that corrects with vitamin K' }
 ],
 why: [
  { t: 'Pale fatty stool', s: 'steatorrhea', c: 'w' },
  { t: 'Bile flow?', s: 'direct bilirubin, ALP, urine bilirubin', c: 'b' },
  { t: 'Lipase or pancreas?', s: 'elastase, imaging', c: 'h' },
  { t: 'Lining?', s: 'celiac, Crohn, short bowel', c: 'b' },
  { t: 'Vitamin K and INR', s: 'low A, D, E, K', c: 'h' }
 ],
 whyText: '<p>Fat digestion has three steps: bile acids emulsify it, pancreatic lipase cuts it, and the gut lining absorbs the micelles. Failure at any step leaves fat in the stool (steatorrhea) and fat-soluble vitamins A, D, E and K unabsorbed. Vitamin K is needed to finish factors II, VII, IX and X, so the PT lengthens. In biliary obstruction, bile cannot reach the gut: bilirubin (conjugated) backs up into blood and urine, the stool loses its color, bile acids deposit in skin (itching) and ALP rises.</p>',
 compare: [
  ['Bile duct obstruction (stone, tumor)', 'No bile reaches the gut: pale stool, steatorrhea, itching', 'Direct bilirubin high; dark urine', 'ALP and GGT markedly raised', 'Deficient (fat-soluble, needs bile)', 'PT long; corrects with vitamin K'],
  ['Pancreatic insufficiency (chronic pancreatitis, cystic fibrosis)', 'Bile normal but fat not cut: steatorrhea, weight loss', 'Normal', 'Normal', 'May be deficient', 'PT may be long; corrects with vitamin K'],
  ['Mucosal disease (celiac, Crohn, short bowel)', 'Micelles are made but not absorbed', 'Normal', 'May rise from bone disease (low vitamin D)', 'Deficient', 'PT long; corrects with vitamin K; look for anemia and low calcium'],
  ['Drugs (orlistat, cholestyramine)', 'Fat not digested or bile acids bound', 'Normal', 'Normal', 'Low with long-term use', 'PT may lengthen'],
  ['Cirrhosis', 'Reduced bile flow and bile acid synthesis', 'Mixed, often raised in advanced disease', 'Mild to moderate rise', 'May be low', 'PT long; does not correct fully with vitamin K']
 ],
 patterns: [
  ['Pale stool, dark urine, itching, direct bilirubin high, ALP very high', 'Obstructive (post-hepatic) jaundice: ultrasound'],
  ['Fatty offensive stool, weight loss, low fecal elastase, normal ALP', 'Pancreatic insufficiency'],
  ['Fatty stool, anemia, positive tissue transglutaminase antibodies', 'Celiac disease'],
  ['INR 3 corrected by vitamin K in a patient with steatorrhea', 'Fat-soluble vitamin malabsorption, not liver failure']
 ],
 traps: [
  'Pale stool with dark urine suggests obstruction; pale stool without jaundice and with fatty stool suggests malabsorption of another cause.',
  'A prolonged PT in cholestasis that corrects with vitamin K is a malabsorption problem, not liver failure: give vitamin K before judging the liver.',
  'Orlistat blocks lipase, so fat is emulsified but not cut, and leaves in the stool together with vitamin K.',
  'Lipoprotein X in cholestasis can raise measured cholesterol without the same cardiovascular risk as LDL.'
 ],
 questions: [
  { level: 'scenario', q: 'A 60-year-old has painless jaundice, pale stool, dark urine and itching. Direct bilirubin is 9 mg/dL, ALP 650 U/L, ALT 90 U/L and INR 2.4. What is the pattern and why is the INR long?', a: 'Obstructive (cholestatic) jaundice, as with a pancreatic head tumor or a stone. Without bile in the gut, vitamin K cannot be absorbed, so factors II, VII, IX and X are incomplete and the PT is long. It should correct with vitamin K, and imaging should find the obstruction.' },
  { level: 'tricky', q: 'Why does a patient on orlistat pass fatty stool and develop low vitamin K?', a: 'Orlistat inhibits pancreatic lipase, so triglycerides are emulsified but not cut into absorbable fatty acids and monoglycerides. The undigested fat leaves in the stool together with the fat-soluble vitamins carried in it.' },
  { level: 'recall', q: 'Where do micelles form, and what do they contain?', a: 'In the gut lumen (not in bile): bile acids meet digested fat and form micelles that carry fatty acids, monoglycerides, cholesterol and the fat-soluble vitamins A, D, E and K to the intestinal lining.' }
 ],
 related: ['jaundice-triad', 'vitamin-k-warfarin', 'liver-synthetic-function', 'lipemia-pancreatitis']
},
/* ---------- Reproductive ---------- */
{
 id: 'amenorrhea-infertility-workup', kind: 'pattern', title: 'Amenorrhea and infertility: hCG, FSH and LH, prolactin and thyroid together',
 summary: 'Always start with hCG. FSH and LH separate ovarian from pituitary and hypothalamic causes; prolactin and TSH look for the two common, treatable reversible causes.',
 tests: [
  { id: 'hcg', focus: 'Exclude pregnancy first' },
  { id: 'fsh-lh-sex', focus: 'FSH, LH, estradiol and testosterone on days 2 to 5' },
  { id: 'prolactin-gh-adh', focus: 'Prolactin suppresses GnRH; macroprolactin and hook-effect traps' },
  { id: 'tsh-ft4', focus: 'Hypothyroidism: irregular cycles and high prolactin' }
 ],
 why: [
  { t: 'Missed periods', s: 'hCG first', c: 'w' },
  { t: 'TSH and prolactin', s: 'common reversible causes', c: 'h' },
  { t: 'FSH and LH, estradiol', s: 'early follicular phase', c: 'b' },
  { t: 'High FSH', s: 'ovarian failure', c: 'b' },
  { t: 'Low or normal FSH', s: 'hypothalamus, pituitary, PCOS', c: 'h' }
 ],
 whyText: '<p>The hypothalamus releases GnRH in pulses, the pituitary answers with FSH and LH, and the ovary makes estradiol, which feeds back. If the ovary fails, estradiol is low and FSH and LH rise (primary). If the hypothalamus or pituitary fails, FSH and LH are low or normal and so is estradiol (secondary). Prolactin blocks GnRH, so high prolactin gives low FSH and LH. Hypothyroidism raises TRH, which raises prolactin, so it can look like a prolactinoma. PCOS is diagnosed by two of three (irregular ovulation, excess androgens, polycystic ovaries) after excluding thyroid disease, high prolactin and 21-hydroxylase CAH.</p>',
 compare: [
  ['Pregnancy', 'Positive; serum hCG rises about every 48 to 72 hours', 'Suppressed cycle hormones; not used', 'Mildly raised', 'TSH low-normal in the first trimester'],
  ['Primary ovarian insufficiency or menopause', 'Negative', 'FSH high (above about 25 IU/L on two occasions 4 weeks apart under age 40), estradiol low', 'Normal', 'Normal (look for autoimmune thyroid disease)'],
  ['Hypothalamic amenorrhea (weight loss, stress, excessive exercise)', 'Negative', 'FSH and LH low or normal, estradiol low', 'Normal', 'Normal or low T3'],
  ['Hyperprolactinemia or prolactinoma', 'Negative', 'FSH and LH low, estradiol low', 'High; above about 200 ng/mL almost always a prolactinoma', 'Check TSH: primary hypothyroidism also raises prolactin'],
  ['PCOS', 'Negative', 'Raised androgens; LH:FSH ratio may be raised but is not diagnostic', 'Normal or mildly raised', 'Normal (must be excluded)'],
  ['Hypothyroidism', 'Negative', 'Cycles irregular, FSH and LH normal', 'May be mildly raised', 'TSH high, free T4 low']
 ],
 patterns: [
  ['Amenorrhea, hCG negative, FSH 70 IU/L, estradiol low, age 32', 'Primary ovarian insufficiency: karyotype, FMR1, autoimmune screen'],
  ['Amenorrhea and galactorrhea, prolactin 150 ng/mL, normal TSH', 'Prolactinoma or dopamine-blocking drug: MRI'],
  ['Amenorrhea, low FSH and LH, low BMI', 'Functional hypothalamic amenorrhea'],
  ['Irregular periods, hirsutism, raised testosterone, normal TSH and prolactin', 'PCOS'],
  ['Amenorrhea, high prolactin and high TSH', 'Primary hypothyroidism: treat the thyroid and recheck prolactin']
 ],
 traps: [
  'Always do hCG first: pregnancy is the commonest cause of missed periods and changes every other result.',
  'A very high prolactin tumor can read falsely low because of the hook effect: dilute the sample and repeat.',
  'Macroprolactin is biologically inactive; polyethylene glycol precipitation removes it before a prolactin result is accepted.',
  'FSH and LH vary through the cycle: sample on days 2 to 5, and measure progesterone in the mid-luteal phase (about day 21) to confirm ovulation.'
 ],
 questions: [
  { level: 'scenario', q: 'A 28-year-old has had no periods for 5 months. hCG is negative, FSH and LH are low, estradiol is low and prolactin is 180 ng/mL. TSH is normal. What is the likely cause?', a: 'Hyperprolactinemia, most likely a prolactinoma (above about 200 ng/mL is almost always a tumor; 180 is highly suggestive, and drugs such as antipsychotics or metoclopramide should be excluded). Prolactin blocks GnRH, causing low FSH, LH and estradiol. Repeat prolactin, review drugs, and do a pituitary MRI.' },
  { level: 'tricky', q: 'Prolactin is only mildly raised but an MRI shows a large pituitary tumor. What laboratory explanation should you consider?', a: 'The hook effect: very high prolactin saturates both antibodies in a sandwich assay and reads falsely low. Dilute the sample 1:100 and repeat. Alternatively, a non-functioning tumor compressing the stalk raises prolactin only mildly (below about 100 ng/mL) because it blocks dopamine.' },
  { level: 'recall', q: 'Why can primary hypothyroidism raise prolactin?', a: 'Low thyroid hormone raises TRH, and TRH stimulates prolactin release as well as TSH. The prolactin falls after thyroid replacement.' }
 ],
 related: ['pregnancy-hcg-and-screening', 'water-balance', 'adrenal-axis-electrolytes']
},
{
 id: 'pregnancy-hcg-and-screening', kind: 'pattern', title: 'Pregnancy: hCG patterns and the booking blood tests (group, hepatitis B, syphilis, rubella)',
 summary: 'hCG proves and dates the pregnancy, while the first-visit screen protects the baby: Rh status, hepatitis B, syphilis and rubella immunity each lead to a specific action.',
 tests: [
  { id: 'hcg', focus: 'Serum and urine hCG: doubling time, hook effect, molar pregnancy' },
  { id: 'abo-rh', focus: 'Rh type and antibody screen; anti-D prophylaxis' },
  { id: 'hepatitis-b', focus: 'HBsAg and the newborn vaccine and immunoglobulin' },
  { id: 'syphilis', focus: 'Screen and confirm; treat with penicillin' },
  { id: 'torch-rapid', focus: 'Rubella IgG immunity, toxoplasma and CMV IgM with avidity' }
 ],
 why: [
  { t: 'Positive hCG', s: 'confirm, then date', c: 'w' },
  { t: 'Group, Rh, antibody screen', s: 'first visit', c: 'b' },
  { t: 'HBsAg, HIV, syphilis', s: 'screen every pregnancy', c: 'h' },
  { t: 'Rubella IgG', s: 'immune or not', c: 'b' },
  { t: 'Act on the result', s: 'anti-D, HBIG, penicillin', c: 'h' }
 ],
 whyText: '<p>hCG is made by the placenta and doubles about every 48 to 72 hours in a normal early pregnancy; a slow rise suggests ectopic pregnancy or miscarriage, a very high level twins or a molar pregnancy. Beyond confirming the pregnancy, a first-visit panel looks for infections and blood-group problems that can harm the baby but can be prevented: an Rh-negative mother who is not sensitized receives anti-D immunoglobulin; the newborn of an HBsAg-positive mother receives hepatitis B vaccine and immunoglobulin within about 12 hours; syphilis is treated with penicillin during pregnancy; a mother who is not rubella-immune is vaccinated after delivery (live vaccine is not given during pregnancy).</p>',
 compare: [
  ['Normal early pregnancy', 'Positive; doubles about every 48 to 72 hours', 'Group and antibody screen recorded', 'HBsAg negative', 'Screen negative', 'Rubella IgG shows immunity'],
  ['Rh-negative mother without antibodies', 'Positive', 'Rh negative, antibody screen negative: anti-D at about 28 weeks, after bleeding and within 72 hours of delivery if the baby is Rh positive', 'Routine', 'Routine', 'Routine'],
  ['Ectopic or failing pregnancy', 'Slow rise or plateau; empty uterus on scan above the discriminatory zone (about 1,500 to 3,500 mIU/mL)', 'Anti-D if Rh negative', 'Not relevant', 'Not relevant', 'Not relevant'],
  ['HBsAg-positive mother', 'Positive', 'Routine', 'HBsAg positive; check HBV DNA and e antigen; the newborn gets vaccine plus immunoglobulin within about 12 hours', 'Offer HIV and syphilis screen too', 'Routine'],
  ['Syphilis positive screen', 'Positive', 'Routine', 'Routine', 'Reverse algorithm (treponemal first, then non-treponemal); treat with penicillin; evaluate the newborn', 'Routine'],
  ['Rubella non-immune or recent TORCH exposure', 'Positive', 'Routine', 'Routine', 'Routine', 'Rubella IgG negative: avoid contact, vaccinate after delivery; IgM with IgG avidity for suspected recent infection'],
  ['Molar pregnancy', 'Very high or rising abnormally; hook effect can give a false low result, so dilute', 'Routine', 'Routine', 'Routine', 'Routine; hCG is followed weekly until normal']
 ],
 patterns: [
  ['hCG rising slowly or plateauing with pain and bleeding', 'Ectopic pregnancy or miscarriage: serial hCG and ultrasound'],
  ['Rh-negative, antibody screen negative at 28 weeks', 'Anti-D immunoglobulin prophylaxis'],
  ['HBsAg-positive mother', 'Newborn: hepatitis B vaccine plus immunoglobulin within about 12 hours'],
  ['Positive treponemal test in pregnancy', 'Confirm and treat with penicillin; evaluate the newborn'],
  ['Rubella IgG negative at booking', 'Non-immune: vaccinate after delivery, not during pregnancy']
 ],
 traps: [
  'A single hCG value cannot separate a normal from an ectopic pregnancy: use the rise over 48 hours and the scan.',
  'A serum hCG that disagrees with the urine test may be phantom hCG (heterophile antibodies); the result does not dilute linearly.',
  'The hook effect gives falsely low hCG at very high concentrations: dilute 1:10 or 1:100.',
  'An Rh-negative woman who is already sensitized (antibody screen positive for anti-D) does not benefit from anti-D prophylaxis: titrate and monitor the antibody.',
  'IgM for toxoplasma or CMV can persist for months: use IgG avidity to date the infection.'
 ],
 questions: [
  { level: 'scenario', q: 'A woman at 8 weeks has pain and spotting. hCG is 1,200 mIU/mL and 48 hours later 1,350 mIU/mL. What does this suggest, and what else is checked?', a: 'A slow rise (about 12%, far below the doubling expected) suggests an ectopic pregnancy or failing pregnancy, although a single value is not diagnostic. Repeat hCG, perform a transvaginal ultrasound (the discriminatory zone is about 1,500 to 3,500 mIU/mL) and check the blood group: if Rh negative, anti-D is given.' },
  { level: 'scenario', q: 'A pregnant woman is HBsAg positive. What happens to the baby after birth?', a: 'The newborn receives hepatitis B vaccine and hepatitis B immunoglobulin within about 12 hours of birth, which prevents most perinatal transmission. The mother may also be treated with antiviral therapy if her HBV DNA is high; check HBV DNA and e antigen.' },
  { level: 'tricky', q: 'Why is the rubella vaccine not given during pregnancy?', a: 'It is a live attenuated vaccine, so there is a theoretical risk to the fetus. A non-immune woman is vaccinated after delivery and should avoid contact with rubella in pregnancy. Congenital rubella causes deafness, cataracts and heart defects.' }
 ],
 related: ['amenorrhea-infertility-workup', 'screen-then-confirm', 'hepatitis-markers-together', 'blood-bank-chain', 'igm-igg-timing']
}
]);
