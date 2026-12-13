/* Quick Guide cards: Hormones and endocrinology. Same format as data/quick-chemistry.js.
   r = ids from RANGES; rt = extra range text (string, list of strings, or [label, value] pairs). */
(function () {
  var Q = window.QUICK = window.QUICK || {};
  function add(id, o) { Q[id] = o; }

  add('tsh-ft4', {
    what: 'TSH, free T4 and free T3: the thyroid panel. TSH is the first test; free T4 confirms; free T3 helps separate causes of an overactive thyroid.',
    where: 'TSH comes from the pituitary; T4 and T3 come from the thyroid gland in the neck. T3 is mostly made from T4 in the tissues.',
    made: 'Hypothalamus (TRH) → pituitary (TSH) → thyroid (T4, T3). T3 and T4 switch TSH off again, so a failing gland pushes TSH up and an overactive gland pushes it down.',
    r: ['tsh', 'ft4', 'ft3', 'tpo'],
    hi: ['TSH high with free T4 low: primary hypothyroidism (Hashimoto, after treatment, iodine lack)', 'TSH low with free T4 or T3 high: hyperthyroidism (Graves, nodule, thyroiditis, too much levothyroxine)', 'TSH and free T4 both high: pituitary tumour, hormone resistance, or assay interference (biotin)'],
    lo: ['TSH low with free T4 low: central (pituitary or hypothalamic) hypothyroidism, or severe illness', 'TSH low with normal free T4 and T3: subclinical hyperthyroidism', 'TSH high with normal free T4: subclinical hypothyroidism'],
    cf: [['Anti-TPO antibodies', 'Hashimoto thyroiditis behind a high TSH'], ['TRAb (TSH-receptor antibody)', 'Graves disease behind a low TSH'], ['Free T3', 'T3 toxicosis: low TSH with normal free T4'], ['Repeat after 6 to 8 weeks', 'TSH needs that long to settle after a dose change or illness']],
    tip: 'TSH and free T4 moving in opposite directions: the thyroid gland is at fault. Moving the same way: look higher up, or at interference.'
  });

  add('glucose-hba1c', {
    what: 'Glucose, OGTT and HbA1c: the tests that diagnose and follow diabetes. Glucose is a snapshot, HbA1c the 3-month average.',
    where: 'Glucose is in plasma; HbA1c is the share of hemoglobin in red cells that has glucose stuck to it.',
    made: 'Meals raise glucose, beta cells in the pancreas release insulin, and liver, muscle and fat take glucose up. Glucose slowly attaches to hemoglobin for the life of the red cell.',
    r: ['glu', 'a1c'],
    rt: [['2 h OGTT (75 g)', 'below 140 mg/dL (7.8 mmol/L)'], ['Diabetes cut-offs', 'fasting ≥126 mg/dL (7.0 mmol/L); 2 h ≥200; HbA1c ≥6.5%'], ['Prediabetes', 'fasting 100–125 mg/dL; HbA1c 5.7–6.4%']],
    hi: ['Diabetes mellitus (type 1, type 2, gestational)', 'Stress, steroids, pancreatitis, Cushing syndrome, acromegaly', 'HbA1c falsely low: hemolysis, recent blood loss or transfusion; falsely high: iron deficiency', 'HbA1c unreliable with some hemoglobin variants and in kidney failure: use fructosamine'],
    lo: ['Hypoglycemia: insulin or sulfonylurea excess, insulinoma, fasting, alcohol, adrenal insufficiency', 'Sample left unspun: red cells use up glucose in the tube (falsely low)'],
    cf: [['Repeat fasting glucose or OGTT', 'Confirms diabetes in a person without clear symptoms'], ['C-peptide and islet antibodies', 'Type 1 versus type 2'], ['Ketones, bicarbonate, anion gap', 'DKA when glucose is very high'], ['Fructosamine', 'Average of the last 2 to 3 weeks when HbA1c is unreliable']],
    tip: 'Glucose left in a red-top tube falls about 5 to 7% an hour: use a gray (fluoride) tube or spin at once.'
  });

  add('c-peptide-hypoglycemia', {
    what: 'C-peptide, DKA and hypoglycemia: whether the patient’s own pancreas is making insulin, and how to read a low glucose.',
    where: 'C-peptide and insulin are released from pancreatic beta cells in equal amounts.',
    made: 'Proinsulin is split into insulin and C-peptide 1 to 1. The liver clears most insulin but not C-peptide, so C-peptide is the steadier measure of own production.',
    r: ['cpep', 'ins', 'glu'],
    hi: ['Low glucose, high insulin, high C-peptide: own pancreas (insulinoma, sulfonylurea)', 'Type 2 diabetes with insulin resistance (normal or high C-peptide)', 'Kidney failure (C-peptide is cleared by the kidney)'],
    lo: ['Low glucose, high insulin, low C-peptide: injected insulin', 'Low glucose, low insulin, low C-peptide: cause outside the pancreas (adrenal, liver, alcohol, sepsis)', 'Type 1 diabetes or advanced pancreatic failure: C-peptide low'],
    cf: [['Glucose taken at the same moment', 'C-peptide means nothing without it; collect at the symptomatic low'], ['Sulfonylurea screen', 'Drug cause of high insulin and high C-peptide'], ['Islet antibodies (GAD, IA-2)', 'Autoimmune type 1 diabetes'], ['Ketones, bicarbonate, anion gap', 'DKA: ketones high, bicarbonate low, gap raised']],
    tip: 'Low glucose + high insulin: high C-peptide means the body made it; low C-peptide means it was injected.'
  });

  add('cortisol-cushing-addison', {
    what: 'Cortisol: the stress hormone. Too much is Cushing syndrome; too little is adrenal insufficiency (Addison disease). Time of day decides the test.',
    where: 'Made in the adrenal cortex (outer layer of the adrenal gland above each kidney); controlled by ACTH from the pituitary.',
    made: 'Stress or the body clock → hypothalamus (CRH) → pituitary (ACTH) → adrenal cortisol, which then switches CRH and ACTH off. Highest around 8 am, lowest at midnight.',
    r: ['cort', 'acth'],
    rt: [['Late-night salivary cortisol', 'low at night; a raised value suggests Cushing'], ['1 mg dexamethasone test', 'cortisol suppresses below about 1.8 µg/dL (50 nmol/L) in health']],
    hi: ['Cushing syndrome: steroid medicines (commonest), pituitary tumour, adrenal tumour, ectopic ACTH', 'Pregnancy, estrogen (raises total cortisol), stress, obesity, depression, alcohol'],
    lo: ['Addison disease (autoimmune; low cortisol, high ACTH, low sodium, high potassium)', 'Pituitary failure or stopping long-term steroids (low cortisol, low ACTH)'],
    cf: [['Late-night salivary cortisol, 1 mg dexamethasone test, 24 h urine free cortisol', 'Screen for Cushing; two abnormal tests needed'], ['ACTH', 'Low: adrenal source. Normal or high: pituitary or ectopic'], ['8 am cortisol and cosyntropin test', 'Confirms or rules out adrenal insufficiency'], ['Sodium, potassium, glucose', 'Addison pattern: Na low, K high, glucose low']],
    tip: 'A cortisol value means nothing without its time of day and the steroid medicines taken.'
  });

  add('aldosterone-pheo', {
    what: 'Aldosterone, renin and metanephrines: the tests for hypertension from an adrenal cause. Aldosterone excess and pheochromocytoma are the two to know.',
    where: 'Aldosterone from the outer adrenal cortex; renin from the kidney; metanephrines come from catecholamines made in the adrenal medulla (inner part).',
    made: 'Low blood volume → renin → angiotensin → aldosterone → kidney keeps sodium, loses potassium. Adrenaline and noradrenaline are broken down to metanephrines.',
    r: ['aldo', 'pra', 'pmet', 'pnmet'],
    hi: ['Aldosterone high with renin low: primary aldosteronism (adrenal adenoma or hyperplasia): high blood pressure, low potassium', 'Aldosterone and renin both high: secondary (heart failure, renal artery stenosis, diuretics)', 'Metanephrines high: pheochromocytoma or paraganglioma (spells, sweating, palpitations)'],
    lo: ['Aldosterone and renin both low: Cushing, licorice, congenital adrenal hyperplasia', 'Aldosterone low with renin high: adrenal insufficiency (Addison) with low sodium and high potassium'],
    cf: [['Aldosterone-to-renin ratio', 'Screen for primary aldosteronism (correct potassium first)'], ['Saline suppression or captopril test', 'Confirms primary aldosteronism'], ['Adrenal CT and venous sampling', 'Finds the side and type'], ['Imaging (CT or MRI)', 'Locates a tumour once metanephrines are clearly high']],
    tip: 'Drugs change the result: spironolactone, ACE inhibitors and diuretics hide aldosteronism; beta-blockers can fake it. Lie down 20 to 30 min before metanephrines.'
  });

  add('prolactin-gh-adh', {
    what: 'Prolactin, growth hormone and ADH: three pituitary hormones. Prolactin tests for milk and menstrual problems; GH for acromegaly or deficiency; ADH for water balance.',
    where: 'Prolactin and GH from the front of the pituitary; ADH made in the hypothalamus and released from the back of the pituitary.',
    made: 'Dopamine holds prolactin off. GH acts through IGF-1 made in the liver. ADH makes the kidney keep water; sodium and osmolality show what it is doing.',
    r: ['prl', 'gh', 'igf1', 'sosm'],
    hi: ['Prolactin high: pregnancy, breast-feeding, prolactinoma, hypothyroidism, dopamine-blocking drugs, kidney failure, macroprolactin', 'GH and IGF-1 high: acromegaly (or gigantism in children)', 'ADH high (SIADH): low sodium, concentrated urine, low serum osmolality'],
    lo: ['Prolactin low: pituitary failure (rare)', 'GH or IGF-1 low: growth hormone deficiency (stimulation test confirms)', 'ADH low (diabetes insipidus): large dilute urine, high sodium; copeptin and water deprivation test'],
    cf: [['MRI pituitary', 'Tumour behind prolactin or GH excess'], ['Glucose-load GH suppression', 'Confirms acromegaly when IGF-1 is high'], ['Macroprolactin (PEG precipitation)', 'Harmless big prolactin complexes behind a raised value'], ['Urine osmolality and water deprivation test', 'Diabetes insipidus versus excess drinking']],
    tip: 'Never use a random GH (it comes in pulses): use IGF-1. A huge prolactin tumour can read falsely low: dilute the sample (hook effect).'
  });

  add('fsh-lh-sex', {
    what: 'FSH, LH, estradiol, progesterone and testosterone: the sex hormone tests. Timing in the cycle decides the test.',
    where: 'FSH and LH from the pituitary; estradiol and progesterone from the ovary; testosterone from the testis (and a little from the ovary and adrenal).',
    made: 'GnRH from the hypothalamus → FSH and LH → ovary or testis → sex hormones, which feed back to lower FSH and LH.',
    r: ['fsh', 'lh', 'testo', 'e2'],
    rt: [['Timing', 'FSH, LH, estradiol: cycle days 2 to 5; progesterone: about 7 days before the next period; testosterone: 7 to 10 am']],
    hi: ['FSH and LH high: gonad failure (menopause, premature ovarian insufficiency, Klinefelter, after chemotherapy)', 'LH high relative to FSH with high testosterone: polycystic ovary syndrome', 'Testosterone high in a woman: PCOS, adrenal or ovarian tumour'],
    lo: ['FSH and LH low with low sex hormones: pituitary or hypothalamic cause (stress, low weight, pituitary tumour)', 'Testosterone low in a man with high LH: testis failure; with low LH: pituitary cause', 'Progesterone low in the second half of the cycle: no ovulation'],
    cf: [['hCG', 'Exclude pregnancy first'], ['Prolactin and TSH', 'Other causes of irregular periods and low libido'], ['SHBG and repeat morning testosterone', 'Free testosterone and confirmation of a low value'], ['AMH', 'Ovarian reserve; can be drawn any day']],
    tip: 'FSH and LH tell you the level of the fault (gonad or pituitary), not the cause. Hormonal contraception makes the result meaningless.'
  });

  add('hcg', {
    what: 'Beta-hCG: the pregnancy hormone. Used to confirm pregnancy, follow early pregnancy, and detect trophoblastic disease.',
    where: 'Made by the placenta (trophoblast cells); measured in urine (yes or no) or serum (a number).',
    made: 'After implantation the trophoblast makes hCG, which keeps the corpus luteum making progesterone until the placenta takes over at about weeks 7 to 10.',
    rt: [['Non-pregnant', 'below 5 mIU/mL'], ['Urine test detects', 'about 20 to 25 mIU/mL, usually positive by the missed period'], ['Early normal pregnancy', 'serum hCG roughly doubles every 48 to 72 h; peaks weeks 8 to 11']],
    hi: ['Pregnancy (twins, or dates further on than thought)', 'Molar pregnancy or choriocarcinoma: very high, can pass 100,000 mIU/mL', 'Injected hCG (fertility trigger): positive for 10 to 14 days', 'Some germ-cell tumours of the testis or ovary'],
    lo: ['Rising too slowly (under about 35% in 48 h): ectopic or failing pregnancy', 'Falling: miscarriage or after treatment', 'False negative urine test: very high hCG (hook effect, dilute 1:10) or the beta-core fragment variant at weeks 5 to 10'],
    cf: [['Repeat serum hCG in 48 hours', 'Rise or fall shows if the pregnancy is viable'], ['Transvaginal ultrasound', 'Sac should be seen above about 1,500 to 3,500 mIU/mL; if not, think ectopic'], ['Diluted sample', 'Rules out a hook-effect false negative'], ['Serial hCG until negative', 'Follow-up after molar pregnancy']],
    tip: 'Negative urine test but a very sick, positive-looking patient: dilute the sample. Hook effect gives falsely low results.'
  });

  add('semen-analysis', {
    what: 'Semen analysis: counts, moves and shapes sperm, and checks the fluid. The first test in male infertility and after vasectomy.',
    where: 'Sperm are made in the testis and matured in the epididymis; seminal vesicles and prostate add about 90% of the volume.',
    made: 'Sperm take about 70 days to make, so a result shows the testis about 3 months earlier. Fever, drugs or heat show up months later.',
    wT: 'Where it comes from', mT: 'How it is collected',
    rT: 'WHO lower reference limits (2021)',
    rt: [['Volume', '1.4 mL or more'], ['Concentration', '16 million/mL or more'], ['Total count', '39 million or more per ejaculate'], ['Alive', '54% or more'], ['Normal shape', '4% or more'], ['Liquefaction', 'within 15 to 60 minutes at 37 °C']],
    rN: 'WHO 2021 limits are the 5th centile of fertile men. Collect after 2 to 7 days of abstinence.',
    hi: ['White cells 1 million/mL or more (leukocytospermia): infection or inflammation', 'High pH (above about 8): infection or a sample left standing', 'Slow liquefaction or high viscosity: prostate problem or sample examined too early', 'High abnormal forms (teratozoospermia): varicocele, heat, drugs, smoking'],
    lo: ['Low volume (under 1.4 mL): incomplete sample, blocked ducts, absent vas (CFTR gene), retrograde ejaculation', 'Low count or movement: varicocele, undescended testis, Klinefelter, mumps, chemotherapy, fever in the last 3 months', 'No sperm: obstruction versus testis failure; after vasectomy it should be none by about 12 weeks'],
    cf: [['Repeat after 2 to 3 weeks (or more)', 'A single sample cannot call a man infertile'], ['FSH, LH, testosterone', 'Testis failure (FSH high) versus pituitary cause (low)'], ['Fructose, pH, post-ejaculation urine', 'Duct blockage and retrograde ejaculation'], ['Karyotype, Y-chromosome deletion, CFTR gene', 'Genetic causes of very low or absent sperm']],
    tip: 'Today’s result reflects the testis about 3 months ago, and one sample is never enough.'
  });
})();
