/* "The story first": what the hormone is, where it starts, its cascade, target organs, what it does, how it is switched off.
   Prepended to the theory of each test so the numbers and patterns that follow make sense. Standard teaching, not searched online. */
(function () {
  var H = 'The story first: where it starts and what it does';
  function P(l, t) { return '<p><b>' + l + '</b> ' + t + '</p>'; }
  function S(id, html) {
    var t = Lab.tests[id]; if (!t || !t.theory) return;
    if (t.theory.length && t.theory[0].h === H) return;
    t.theory.unshift({ h: H, html: html });
  }
  var F = Lab.flow;

  S('tsh-ft4',
    P('What it is.', 'TSH is a glycoprotein hormone (an alpha chain shared with LH, FSH and hCG, and its own beta chain). T4 and T3 are iodine-containing hormones made from the amino acid tyrosine.') +
    F([{ t: 'Hypothalamus', s: 'makes TRH', c: 'h' }, { t: 'Anterior pituitary', s: 'thyrotrophs release TSH', c: 'h' }, { t: 'Thyroid follicles', s: 'make T4 (most) and T3', c: 'h' },
       { t: 'Liver, kidney, muscle', s: 'T4 → T3 (deiodinase)', c: 'b' }, { t: 'Almost every cell', s: 'T3 acts in the nucleus', c: 'b' }, { t: 'Feedback', s: 'T3 switches off TRH and TSH', c: 'w' }], 3) +
    P('Where it starts.', 'The hypothalamus releases TRH into the portal blood to the pituitary. TRH makes thyrotrophs release TSH. TSH binds its receptor on thyroid follicular cells: they take up iodide, build thyroglobulin, iodinate it with the enzyme TPO, and release T4 and T3.') +
    P('Where it goes.', 'More than 99% of T4 and T3 travels bound to proteins (TBG, transthyretin, albumin); only the free part is active. T4 is mostly a store: about 80% of active T3 is made outside the thyroid by deiodination (liver, kidney, muscle).') +
    P('What it does.', 'T3 enters cells and acts on the nucleus: it raises metabolic rate and heat production, heart rate and contractility, gut motility, and is needed for growth and brain development. Too little: slow, cold, constipated, tired. Too much: fast, hot, tremor, weight loss.') +
    P('How it is switched off.', 'Negative feedback: T3 (made from T4 inside the pituitary) lowers TRH and TSH. This loop is why a small change in free T4 gives a large opposite change in TSH.') +
    P('Where it breaks.', 'Gland fails (Hashimoto, anti-TPO) → T4 low, TSH high. Gland overacts (Graves, TRAb stimulates the TSH receptor) → T4 high, TSH low. Pituitary or hypothalamus fails → TSH not appropriately high.'));

  S('glucose-hba1c',
    P('What it is.', 'Glucose is the body’s main fuel. Blood glucose is held in a narrow range by two pancreatic hormones, insulin (lowers it) and glucagon (raises it).') +
    F([{ t: 'Meal', s: 'glucose rises in blood', c: 'b' }, { t: 'Beta cells (islets)', s: 'sense glucose, release insulin', c: 'h' }, { t: 'Muscle, fat, liver', s: 'insulin receptor opens uptake', c: 'b' },
       { t: 'Glucose falls', s: 'stored as glycogen and fat', c: 'b' }, { t: 'Alpha cells', s: 'glucagon when glucose is low', c: 'h' }, { t: 'Liver', s: 'releases glucose again', c: 'w' }], 3) +
    P('Where it starts.', 'Rising glucose enters the beta cell (GLUT2), is burned to ATP, which closes a potassium channel; the cell depolarises, calcium enters, and stored insulin granules are released.') +
    P('What insulin does.', 'Muscle and fat take up glucose (GLUT4); the liver stores glycogen and stops making new glucose; fat cells stop breaking down fat. Glucagon, cortisol, growth hormone and adrenaline push the other way when glucose is low.') +
    P('Where it breaks.', 'Type 1: autoimmune loss of beta cells, so no insulin. Type 2: tissues resist insulin and the beta cells eventually cannot keep up. Persistently high glucose is what the tests below detect, and what sticks to hemoglobin as HbA1c.'));

  S('c-peptide-hypoglycemia',
    P('What it is.', 'The beta cell makes proinsulin. An enzyme cuts it into insulin and C-peptide, released in equal amounts. That equal release is the whole reason C-peptide is a useful test.') +
    F([{ t: 'Beta cell', s: 'makes proinsulin', c: 'h' }, { t: 'Cut in two', s: 'insulin + C-peptide, 1:1', c: 'h' }, { t: 'Portal blood to liver', s: 'liver clears half the insulin', c: 'b' },
       { t: 'Systemic blood', s: 'C-peptide survives longer', c: 'b' }], 2) +
    P('Why it matters.', 'Injected insulin contains no C-peptide, and the liver removes insulin on first pass. So C-peptide, not insulin, shows what the patient’s own pancreas is making.') +
    P('Low glucose, what the body does.', 'Insulin secretion stops, then glucagon, adrenaline, cortisol and growth hormone raise glucose. Hypoglycemia with high insulin is therefore never normal, and C-peptide tells you whether that insulin came from inside or outside.'));

  S('cortisol-cushing-addison',
    P('What it is.', 'Cortisol is the main steroid hormone of the adrenal cortex, made from cholesterol. It is the body’s long-term stress and glucose hormone.') +
    F([{ t: 'Hypothalamus', s: 'releases CRH', c: 'h' }, { t: 'Anterior pituitary', s: 'corticotrophs release ACTH', c: 'h' }, { t: 'Adrenal cortex', s: 'fasciculata makes cortisol', c: 'h' },
       { t: 'Blood', s: 'bound to CBG; free part acts', c: 'b' }, { t: 'Almost every tissue', s: 'glucocorticoid receptor', c: 'b' }, { t: 'Feedback', s: 'cortisol lowers CRH and ACTH', c: 'w' }], 3) +
    P('Where it starts.', 'Stress, low glucose and the body clock drive CRH from the hypothalamus. CRH makes the pituitary release ACTH (cut from the larger POMC molecule, which is also where the skin-darkening hormone MSH comes from). ACTH acts on the adrenal cortex. Cortisol is highest in the early morning and lowest around midnight.') +
    P('What it does.', 'Raises blood glucose (new glucose from protein in the liver), mobilises fat and protein, suppresses inflammation and the immune system, and keeps blood pressure up by letting vessels respond to adrenaline. The adrenal also makes aldosterone (outer zone) and androgens (inner zone); the medulla makes adrenaline.') +
    P('Where it breaks.', 'Too much (Cushing): central obesity, high glucose and BP, thin skin, cortisol not suppressed by dexamethasone. Too little (Addison, primary failure): low cortisol, high ACTH (so dark skin), low sodium, high potassium, low BP. Feedback tells you where: ACTH high with cortisol low means the gland; both low means pituitary.'));

  S('aldosterone-pheo',
    P('Two separate systems.', 'The adrenal cortex outer zone makes aldosterone under the renin system. The adrenal medulla, in the centre, makes catecholamines under the nervous system.') +
    F([{ t: 'Low BP, low sodium', s: 'kidney senses it', c: 'w' }, { t: 'Kidney (JG cells)', s: 'release renin', c: 'h' }, { t: 'Angiotensinogen (liver)', s: 'renin → angiotensin I', c: 'b' },
       { t: 'Lung ACE', s: 'angiotensin I → II', c: 'b' }, { t: 'Zona glomerulosa', s: 'ang II and K → aldosterone', c: 'h' }, { t: 'Kidney tubule', s: 'keeps Na and water, loses K', c: 'b' }], 3) +
    P('What aldosterone does.', 'In the distal tubule and collecting duct it holds back sodium (and water) and pushes out potassium and acid. Blood volume and BP rise, which switches renin off. That is why an aldosterone-producing adenoma gives high aldosterone with low renin, low potassium and high BP.') +
    P('Medulla.', 'Chromaffin cells convert tyrosine to dopamine, noradrenaline and adrenaline (the last step needs cortisol from the cortex). They are released on nerve signal in fight-or-flight: faster heart, higher BP and glucose. A pheochromocytoma releases them in bursts, so the test is metanephrines (their breakdown products, made continuously inside the tumour) rather than the catecholamines themselves.'));

  S('prolactin-gh-adh',
    P('The pituitary has two halves.', 'The anterior pituitary makes its hormones itself, under releasing and inhibiting hormones that arrive by portal blood. The posterior pituitary makes nothing: it stores and releases hormones (ADH, oxytocin) made in hypothalamic nerve cells that send their axons down to it.') +
    F([{ t: 'Prolactin', s: 'dopamine holds it OFF', c: 'h' }, { t: 'Growth hormone', s: 'GHRH on, somatostatin off', c: 'h' }, { t: 'ADH', s: 'osmoreceptors drive release', c: 'h' },
       { t: 'Breast', s: 'milk; also blocks GnRH', c: 'b' }, { t: 'Liver makes IGF-1', s: 'growth, bone, metabolism', c: 'b' }, { t: 'Kidney collecting duct', s: 'water channels open', c: 'b' }], 3) +
    P('Prolactin.', 'Unusual: its default is ON and dopamine from the hypothalamus keeps it off. So a stalk lesion or a dopamine-blocking drug raises it, and a prolactinoma raises it. Excess blocks GnRH, so periods and fertility stop.') +
    P('Growth hormone.', 'Pulsatile, mostly in sleep. Works mainly through IGF-1 from the liver, which is stable, so IGF-1 is the screening test; GH itself is tested by suppression (glucose load) for excess and by stimulation for deficiency.') +
    P('ADH.', 'Cells in the hypothalamus detect rising plasma osmolality (and low volume) and release ADH. In the collecting duct it inserts water channels (aquaporin-2), so water is kept and urine is concentrated. No ADH or no kidney response = diabetes insipidus (dilute urine, high sodium). Too much ADH = SIADH (concentrated urine, low sodium).'));

  S('fsh-lh-sex',
    P('What they are.', 'FSH and LH are gonadotropins (same alpha chain as TSH and hCG) from the anterior pituitary. They act on the gonads, which make testosterone, estradiol, progesterone and inhibin.') +
    F([{ t: 'Hypothalamus', s: 'GnRH in pulses', c: 'h' }, { t: 'Anterior pituitary', s: 'releases LH and FSH', c: 'h' }, { t: 'Testis or ovary', s: 'makes sex steroids, gametes', c: 'h' },
       { t: 'Target tissues', s: 'bone, muscle, uterus, breast', c: 'b' }, { t: 'Feedback', s: 'steroids lower LH and FSH', c: 'w' }], 3) +
    P('In men.', 'LH acts on Leydig cells to make testosterone. FSH acts on Sertoli cells, which support sperm development and make inhibin B. Testosterone drives male characteristics, muscle and sperm production.') +
    P('In women.', 'FSH grows the follicle; LH makes theca cells produce androgens, which granulosa cells convert to estradiol. Rising estradiol finally triggers a mid-cycle LH surge and ovulation. The empty follicle (corpus luteum) makes progesterone, which prepares the endometrium; if there is no pregnancy it falls and menstruation starts.') +
    P('Where it breaks.', 'Gonad fails (menopause, primary ovarian insufficiency, testicular failure): sex steroids low, so feedback is lost and FSH and LH are HIGH. Pituitary or hypothalamus fails: steroids low and FSH and LH LOW or inappropriately normal.'));

  S('hcg',
    P('What it is.', 'hCG is a glycoprotein: alpha chain identical to LH, FSH and TSH, and a unique beta chain. Pregnancy tests detect the beta chain, which is why they do not cross-react with LH.') +
    F([{ t: 'Fertilised egg implants', s: 'about a week after conception', c: 'b' }, { t: 'Trophoblast (placenta)', s: 'makes hCG', c: 'h' }, { t: 'Corpus luteum', s: 'keeps progesterone going', c: 'h' },
       { t: 'Placenta takes over', s: 'around weeks 7 to 10', c: 'b' }, { t: 'hCG peaks, then falls', s: 'about weeks 8 to 11', c: 'w' }], 3) +
    P('What it does.', 'It rescues the corpus luteum so progesterone stays high and the pregnancy is not shed. In a male fetus it also stimulates testosterone from the fetal testis. At very high levels it can weakly stimulate the thyroid, so TSH may dip in early pregnancy.') +
    P('Why it is a good test.', 'Almost nothing else makes it. It rises quickly early on (roughly doubling every two to three days in a normal early pregnancy); a slow rise suggests ectopic or failing pregnancy. Other sources are molar pregnancy and some germ-cell tumours, so hCG is also a tumour marker.'));

  S('semen-analysis',
    P('Where sperm come from.', 'Sperm are made in the seminiferous tubules of the testis under FSH (via Sertoli cells) and testosterone (from LH-stimulated Leydig cells). The cycle takes about 2.5 months, then sperm mature and are stored in the epididymis.') +
    F([{ t: 'Hypothalamus, pituitary', s: 'GnRH → FSH and LH', c: 'h' }, { t: 'Testis', s: 'makes sperm and testosterone', c: 'h' }, { t: 'Epididymis, vas deferens', s: 'sperm mature, travel', c: 'b' },
       { t: 'Seminal vesicles, prostate', s: 'add most of the fluid', c: 'b' }, { t: 'Ejaculate', s: 'sperm plus fluid', c: 'w' }], 3) +
    P('Why each result means something.', 'Volume and liquefaction mostly reflect the vesicles and prostate; count, motility and shape reflect the testis and its hormone control. A very low volume or no sperm points to blockage or absent vas; a low count with high FSH points to testicular failure.'));
})();
