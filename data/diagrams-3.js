/* Diagrams part 3: endocrinology, serology, immunology. */
(function () {
  var D = Lab.dg, T = D.tree, g = D.gauss, tp = function (t, k, m) { return Math.pow(t / m, k) * Math.exp(k * (1 - t / m)); };
  function sig(x, mid, w, a) { return a / (1 + Math.exp(-(x - mid) / w)); }
  function Y(x, y, s, c, bold) { s = s || 1; return D.p('M' + x + ' ' + (y + 14 * s) + 'V' + (y + 32 * s) + 'M' + x + ' ' + (y + 14 * s) + 'L' + (x - 9 * s) + ' ' + y + 'M' + x + ' ' + (y + 14 * s) + 'L' + (x + 9 * s) + ' ' + y, 's-' + c + '" style="stroke-width:' + (bold || 2.4)); }
  /* lateral-flow cassettes: labels = line names; cases = [{n, sub, lines:[bool]}] */
  function cassettes(labels, cases, w) {
    var s = '', cw = 120, n = cases.length;
    cases.forEach(function (cs, i) { var x = i * cw + 24;
      s += '<rect x="' + x + '" y="8" width="72" height="150" rx="12" class="glass"/><circle cx="' + (x + 36) + '" cy="30" r="8" class="nb" style="stroke:var(--mut)"/><rect x="' + (x + 11) + '" y="52" width="50" height="86" rx="6" class="nb" style="stroke:var(--mut)"/>';
      labels.forEach(function (lb, k) { var y = 66 + k * 20; s += D.t(x + 6, y + 6, lb, { c: 'xs', a: 'end' }); if (cs.lines[k]) s += '<rect x="' + (x + 15) + '" y="' + y + '" width="42" height="6" rx="2" class="f-' + (k === 0 ? 'blu' : 'red') + '"/>'; else s += '<rect x="' + (x + 15) + '" y="' + (y + 2) + '" width="42" height="2" class="f-gry" style="opacity:.18"/>'; });
      s += D.t(x + 36, 176, cs.n, { c: 'hd' }); D.wrap(cs.sub || '', 17).forEach(function (l, j) { s += D.t(x + 36, 192 + j * 12, l, { c: 'sm' }); }); });
    return D.svg(n * cw + 28, 232, s, 'Rapid test results');
  }
  function plate(kind) {
    var cols = [[34, 24], [62, 20], [48, 46]], o = D.c(50, 32, 29, 'k-red'), z = '';
    cols.forEach(function (q) { if (kind === 'beta') z += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" style="fill:var(--card);opacity:.92"/>'; else if (kind === 'alpha') z += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" style="fill:color-mix(in srgb,var(--g-grn) 55%,var(--card))"/>'; });
    var cs = ''; cols.forEach(function (q) { cs += D.c(q[0], q[1], 3.2, 'f-gry'); }); return o + z + cs; }
  function ana(kind) {
    var o = D.c(50, 32, 28, 'k-gry') + D.c(50, 32, 18, 'p-blu'), i;
    if (kind === 'hom') o += D.c(50, 32, 18, 'f-grn" style="opacity:.55');
    if (kind === 'spk') for (i = 0; i < 22; i++) o += D.c(50 + Math.cos(i * 2.4) * (4 + (i * 7) % 11), 32 + Math.sin(i * 2.4) * (4 + (i * 5) % 11), 1.6, 'f-grn');
    if (kind === 'nuc') o += D.c(44, 30, 4, 'f-grn') + D.c(56, 36, 4, 'f-grn') + D.c(48, 41, 3.4, 'f-grn');
    if (kind === 'cen') for (i = 0; i < 26; i++) o += D.c(50 + Math.cos(i * 2.2) * (3 + (i * 3) % 12), 32 + Math.sin(i * 2.2) * (3 + (i * 7) % 12), 1.4, 'f-grn');
    if (kind === 'rim') o += '<circle cx="50" cy="32" r="16" class="s-grn" style="stroke-width:4"/>';
    return o; }
  Lab.addDiagrams([
    /* ================= THYROID ================= */
    { id: 'tsh-ft4-quad', title: 'TSH versus free T4', kind: 'Quadrant', tests: ['tsh-ft4'],
      svg: function () { return D.quad({ xl: 'free T4', yl: 'TSH', xs: ['low', 'high'], ys: ['low', 'high'], cells: [
        [{ t: 'High TSH, low FT4', s: 'primary hypothyroidism', c: 'amb' }, { t: 'High TSH, high FT4', s: 'TSH-oma, resistance, assay problem', c: 'red' }],
        [{ t: 'Low TSH, low FT4', s: 'central hypothyroidism, sick euthyroid', c: 'blu' }, { t: 'Low TSH, high FT4', s: 'primary hyperthyroidism', c: 'red' }]] }); } },
    { id: 'hpt-loop', title: 'HPT feedback loop', kind: 'Flow / tree', tests: ['tsh-ft4'],
      svg: function () { return T({ w: 440, nw: 150, gap: 36, rows: [[{ id: 'h', t: 'Hypothalamus', s: 'TRH', c: 'teal', at: 0.4 }], [{ id: 'p', t: 'Pituitary', s: 'TSH', c: 'teal', at: 0.4 }], [{ id: 't', t: 'Thyroid', s: 'T4 and T3', c: 'teal', at: 0.4 }], [{ id: 'x', t: 'Tissues', c: 'b', at: 0.4 }]],
        edges: [['h', 'p', 'TRH'], ['p', 't', 'TSH'], ['t', 'x', 'free T4'], ['t', 'p', 'negative feedback', 'back,dash']] }); } },
    { id: 'tsh-log-linear', title: 'The TSH and free T4 relationship', kind: 'Chart', tests: ['tsh-ft4'],
      note: 'Illustrative. TSH changes about a hundred-fold for a two-fold change in free T4, so TSH is the most sensitive screen for primary thyroid disease. In central disease this relationship breaks down.',
      svg: function () { return D.chart({ x0: 0.3, x1: 3, y0: -1.3, y1: 2.3, xt: [0.5, 1, 1.5, 2, 2.5, 3], yt: [-1, 0, 1, 2], xl: 'free T4 (ng/dL), normal 0.8 to 1.8', yl: 'log10 TSH (0.1, 1, 10, 100 mIU/L)', h: 300, bands: [{ y0: Math.log10(0.5), y1: Math.log10(4), c: 'grn', t: 'TSH 0.5 to 4' }], series: [{ n: 'log-linear', c: 'blu', p: D.curve(0.3, 3, 60, function (f) { return Math.max(-1.3, Math.min(2.3, 0.35 - 3.0 * (f - 1.2))); }) }] }); } },

    /* ================= GLUCOSE ================= */
    { id: 'diabetes-cutoffs', title: 'Diabetes cut-offs', kind: 'Zones', tests: ['glucose-hba1c'],
      note: 'Diagnosis needs a second abnormal test unless there are unequivocal symptoms with a random glucose of 200 or more. HbA1c is unreliable with anemia, recent transfusion and hemoglobin variants.',
      svg: function () { return '<p class="meta"><b>Fasting glucose (mg/dL)</b></p>' + D.zones({ min: 50, max: 180, ticks: [50, 70, 100, 126, 180], zones: [{ f: 50, t: 70, c: 'blu', l: 'low' }, { f: 70, t: 100, c: 'grn', l: 'normal' }, { f: 100, t: 126, c: 'amb', l: 'prediabetes' }, { f: 126, t: 180, c: 'red', l: 'diabetes' }], marks: [{ v: 100, l: '100' }, { v: 126, l: '126' }] }) +
        '<p class="meta"><b>HbA1c (%)</b></p>' + D.zones({ min: 4, max: 10, ticks: [4, 5, 5.7, 6.5, 8, 10], zones: [{ f: 4, t: 5.7, c: 'grn', l: 'normal' }, { f: 5.7, t: 6.5, c: 'amb', l: 'prediabetes' }, { f: 6.5, t: 10, c: 'red', l: 'diabetes' }], marks: [{ v: 5.7, l: '5.7' }, { v: 6.5, l: '6.5' }] }) +
        '<p class="meta"><b>2-hour OGTT glucose (mg/dL), 75 g load</b></p>' + D.zones({ min: 60, max: 300, ticks: [60, 100, 140, 200, 300], zones: [{ f: 60, t: 140, c: 'grn', l: 'normal' }, { f: 140, t: 200, c: 'amb', l: 'impaired tolerance' }, { f: 200, t: 300, c: 'red', l: 'diabetes' }], marks: [{ v: 140, l: '140' }, { v: 200, l: '200' }] }); } },
    { id: 'ogtt-curves', title: 'Oral glucose tolerance curves', kind: 'Chart', tests: ['glucose-hba1c'],
      svg: function () { return D.chart({ x0: 0, x1: 120, y0: 60, y1: 300, xt: [0, 30, 60, 90, 120], yt: [60, 100, 140, 200, 250, 300], xl: 'minutes after 75 g glucose', yl: 'glucose (mg/dL)', h: 310, hl: [{ y: 200, t: '2 h: diabetes 200', c: 'red' }, { y: 140, t: '2 h: normal below 140', c: 'amb' }],
        series: [{ n: 'normal', c: 'grn', m: 1, p: [[0, 90], [30, 140], [60, 150], [90, 130], [120, 110]] }, { n: 'impaired', c: 'amb', m: 1, p: [[0, 108], [30, 180], [60, 200], [90, 175], [120, 160]] }, { n: 'diabetes', c: 'red', m: 1, p: [[0, 140], [30, 220], [60, 270], [90, 270], [120, 240]] }] }); } },
    { id: 'hypoglycemia-matrix', title: 'Low glucose with high insulin: which cause?', kind: 'Chart', tests: ['c-peptide-hypoglycemia'],
      note: 'Whipple\'s triad: symptoms, a measured low glucose at the time, and relief when glucose is restored. Take insulin, C-peptide, proinsulin and a drug screen during the episode.',
      svg: function () { return D.matrix({ cols: ['Insulin', 'C-peptide', 'Sulfonylurea screen'], hw: 150, rows: [
        { h: 'Insulinoma', cells: [{ t: 'high', c: 'red' }, { t: 'high', c: 'red' }, 'negative'] },
        { h: 'Insulin injected', cells: [{ t: 'high', c: 'red' }, { t: 'low', c: 'blu' }, 'negative'] },
        { h: 'Sulfonylurea or meglitinide', cells: [{ t: 'high', c: 'red' }, { t: 'high', c: 'red' }, { t: 'positive', c: 'amb' }] },
        { h: 'Not insulin driven (fasting, liver, adrenal, tumour IGF-II)', cells: [{ t: 'low', c: 'blu' }, { t: 'low', c: 'blu' }, 'negative'] } ] }); } },
    { id: 'dka-hhs', title: 'DKA versus HHS', kind: 'Chart', tests: ['c-peptide-hypoglycemia', 'glucose-hba1c'],
      svg: function () { return D.matrix({ cols: ['DKA', 'HHS'], hw: 130, rows: [
        { h: 'Typical patient', cells: ['type 1, younger', 'type 2, older'] }, { h: 'Glucose', cells: ['above 250 mg/dL', { t: 'above 600 mg/dL', c: 'red' }] },
        { h: 'Arterial pH', cells: [{ t: 'below 7.30', c: 'red' }, 'above 7.30'] }, { h: 'Ketones', cells: [{ t: 'strongly positive', c: 'red' }, 'absent or small'] },
        { h: 'Serum osmolality', cells: ['variable', { t: 'above 320', c: 'red' }] }, { h: 'Anion gap', cells: [{ t: 'high', c: 'red' }, 'normal or mildly high'] } ] }); },
      note: 'Typical textbook thresholds; diagnostic criteria differ slightly between guidelines.' },

    /* ================= ADRENAL, PITUITARY ================= */
    { id: 'hpa-axis', title: 'The cortisol (HPA) axis', kind: 'Flow / tree', tests: ['cortisol-cushing-addison'],
      svg: function () { return T({ w: 440, nw: 160, gap: 36, rows: [[{ id: 'h', t: 'Hypothalamus', s: 'CRH', c: 'teal', at: 0.4 }], [{ id: 'p', t: 'Pituitary', s: 'ACTH', c: 'teal', at: 0.4 }], [{ id: 'a', t: 'Adrenal cortex', s: 'cortisol', c: 'teal', at: 0.4 }]],
        edges: [['h', 'p', 'CRH'], ['p', 'a', 'ACTH'], ['a', 'p', 'negative feedback', 'back,dash']] }); },
      note: 'Cortisol is highest in the morning and lowest near midnight, so time of collection matters.' },
    { id: 'cushing-workup', title: 'Cushing syndrome work-up', kind: 'Flow / tree', tests: ['cortisol-cushing-addison'],
      svg: function () { return T({ w: 640, nw: 170, rows: [[{ id: 'a', t: 'Suspect Cushing', c: 'dash', w: 160 }], [{ id: 's', t: 'Screen: 1 mg dexamethasone, late-night salivary cortisol, 24 h urinary free cortisol', c: 'blu', w: 360 }],
        [{ id: 'k', t: 'Plasma ACTH', c: 'dash', w: 140 }], [{ id: 'lo', t: 'ACTH low', s: 'adrenal adenoma or carcinoma', c: 'amb', at: 0.2 }, { id: 'hi', t: 'ACTH high', s: 'pituitary (Cushing disease) or ectopic source', c: 'red', at: 0.72, w: 220 }]],
        edges: [['a', 's'], ['s', 'k', 'confirmed'], ['k', 'lo'], ['k', 'hi']] }); },
      note: 'High-dose dexamethasone suppression, CRH testing and petrosal sampling separate pituitary from ectopic ACTH.' },
    { id: 'addison-workup', title: 'Adrenal insufficiency work-up', kind: 'Flow / tree', tests: ['cortisol-cushing-addison'],
      svg: function () { return T({ w: 640, nw: 170, rows: [[{ id: 'a', t: 'Low morning cortisol, or suspicion', c: 'dash', w: 230 }], [{ id: 's', t: 'Cosyntropin (ACTH) stimulation test', s: 'cortisol fails to rise', c: 'blu', w: 260 }],
        [{ id: 'k', t: 'Plasma ACTH', c: 'dash', w: 130 }], [{ id: 'p', t: 'ACTH high: primary (Addison)', s: 'renin high, aldosterone low, K high, Na low', c: 'red', at: 0.22, w: 200 }, { id: 'sc', t: 'ACTH low: secondary or tertiary', s: 'pituitary or steroid-induced; K is usually normal', c: 'amb', at: 0.76, w: 200 }]],
        edges: [['a', 's'], ['s', 'k', 'abnormal'], ['k', 'p'], ['k', 'sc']] }); } },
    { id: 'raas', title: 'Renin-angiotensin-aldosterone system', kind: 'Flow / tree', tests: ['aldosterone-pheo', 'sodium', 'potassium'],
      svg: function () { return T({ w: 460, nw: 190, gap: 34, rows: [[{ id: 'a', t: 'Low blood pressure or sodium', c: 'amb', at: 0.4 }], [{ id: 'b', t: 'Kidney releases renin', c: 'teal', at: 0.4 }], [{ id: 'c', t: 'Angiotensin I to II (ACE)', c: 'teal', at: 0.4 }], [{ id: 'd', t: 'Adrenal releases aldosterone', c: 'teal', at: 0.4 }], [{ id: 'e', t: 'Sodium and water kept, potassium lost', c: 'blu', at: 0.4 }]],
        edges: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e'], ['e', 'b', 'shuts renin off', 'back,dash']] }); } },
    { id: 'aldo-renin-quad', title: 'Aldosterone versus renin', kind: 'Quadrant', tests: ['aldosterone-pheo'],
      note: 'Screening uses the aldosterone-to-renin ratio on a seated morning sample. Spironolactone and some other drugs interfere, so they are withheld or accounted for.',
      svg: function () { return D.quad({ xl: 'renin', yl: 'aldosterone', xs: ['low', 'high'], ys: ['low', 'high'], cells: [
        [{ t: 'High aldosterone, low renin', s: 'primary aldosteronism (Conn)', c: 'red' }, { t: 'High aldosterone, high renin', s: 'secondary: renal artery stenosis, heart failure, cirrhosis, diuretics', c: 'amb' }],
        [{ t: 'Low aldosterone, low renin', s: 'Liddle, excess other mineralocorticoid', c: 'blu' }, { t: 'Low aldosterone, high renin', s: 'primary adrenal failure (Addison)', c: 'grn' }]] }); } },
    { id: 'pheo-tree', title: 'Phaeochromocytoma testing', kind: 'Flow / tree', tests: ['aldosterone-pheo'],
      svg: function () { return T({ w: 620, nw: 190, rows: [[{ id: 'a', t: 'Episodic hypertension, headache, sweating, palpitations', c: 'amb', w: 260 }], [{ id: 'b', t: 'Plasma free or 24 h urine fractionated metanephrines', c: 'blu', w: 260 }],
        [{ id: 'n', t: 'Normal', s: 'unlikely', c: 'grn', at: 0.2 }, { id: 'p', t: 'More than 3 times the upper limit', s: 'localize with CT or MRI', c: 'red', at: 0.8, w: 200 }]], edges: [['a', 'b'], ['b', 'n'], ['b', 'p']] }); },
      note: 'Some drugs (tricyclics, SNRIs, some decongestants) and stress raise metanephrines. Draw plasma samples supine if possible.' },
    { id: 'water-balance', title: 'Diabetes insipidus, SIADH and polydipsia', kind: 'Chart', tests: ['prolactin-gh-adh', 'sodium'],
      svg: function () { return D.matrix({ cols: ['Central DI', 'Nephrogenic DI', 'SIADH', 'Polydipsia'], hw: 116, w: 680, rows: [
        { h: 'Serum sodium', cells: [{ t: 'high or high-normal', c: 'amb' }, { t: 'high or high-normal', c: 'amb' }, { t: 'low', c: 'blu' }, { t: 'low or normal', c: 'blu' }] },
        { h: 'Serum osmolality', cells: ['high', 'high', 'low', 'low or normal'] },
        { h: 'Urine osmolality', cells: [{ t: 'low (dilute)', c: 'blu' }, { t: 'low (dilute)', c: 'blu' }, { t: 'inappropriately high', c: 'red' }, { t: 'very low', c: 'blu' }] },
        { h: 'Desmopressin', cells: [{ t: 'urine concentrates', c: 'grn' }, 'no response', 'not used', 'no change'] } ] }); } },
    { id: 'pituitary-axes', title: 'Pituitary hormones and their targets', kind: 'Flow / tree', tests: ['prolactin-gh-adh', 'tsh-ft4', 'fsh-lh-sex', 'cortisol-cushing-addison'],
      svg: function () { return T({ w: 640, nw: 112, gap: 40, rows: [[{ id: 'p', t: 'Anterior pituitary', c: 'teal', w: 190 }], [{ id: 'a', t: 'ACTH', c: 'blu', at: 0.1, w: 96 }, { id: 'b', t: 'TSH', c: 'blu', at: 0.28, w: 96 }, { id: 'c', t: 'FSH, LH', c: 'blu', at: 0.46, w: 96 }, { id: 'd', t: 'GH', c: 'blu', at: 0.64, w: 96 }, { id: 'e', t: 'Prolactin', c: 'blu', at: 0.82, w: 96 }],
        [{ id: 'a2', t: 'Adrenal: cortisol', c: 'amb', at: 0.1, w: 100 }, { id: 'b2', t: 'Thyroid: T4, T3', c: 'amb', at: 0.28, w: 100 }, { id: 'c2', t: 'Gonads: sex steroids', c: 'amb', at: 0.46, w: 100 }, { id: 'd2', t: 'Liver: IGF-1', c: 'amb', at: 0.64, w: 100 }, { id: 'e2', t: 'Breast: milk', c: 'amb', at: 0.82, w: 100 }]],
        edges: [['p', 'a'], ['p', 'b'], ['p', 'c'], ['p', 'd'], ['p', 'e'], ['a', 'a2'], ['b', 'b2'], ['c', 'c2'], ['d', 'd2'], ['e', 'e2']] }); },
      note: 'Prolactin is the exception: the hypothalamus inhibits it through dopamine, so dopamine blockers and pituitary stalk damage raise it.' },

    /* ================= REPRODUCTIVE ================= */
    { id: 'menstrual-cycle', title: 'Hormones across the menstrual cycle', kind: 'Chart', tests: ['fsh-lh-sex'],
      note: 'Illustrative. Estradiol triggers the LH surge; ovulation follows 24 to 36 hours later. Progesterone peaks in the luteal phase (about day 21) and confirms ovulation.',
      svg: function () { return D.chart({ x0: 0, x1: 28, y0: 0, y1: 1.1, xt: [0, 7, 14, 21, 28], yt: [], xl: 'cycle day', yl: 'relative level', h: 310, vl: [{ x: 14, t: 'ovulation', c: 'gry' }],
        series: [{ n: 'FSH', c: 'blu', p: D.curve(0, 28, 112, function (x) { return 0.15 + g(x, 2, 4, 0.5) + g(x, 14, 1.4, 0.3); }) }, { n: 'LH', c: 'pur', p: D.curve(0, 28, 112, function (x) { return 0.08 + g(x, 14, 1.2, 0.9); }) }, { n: 'estradiol', c: 'pnk', p: D.curve(0, 28, 112, function (x) { return 0.1 + g(x, 13, 2.6, 0.8) + g(x, 21, 3.5, 0.4); }) }, { n: 'progesterone', c: 'grn', p: D.curve(0, 28, 112, function (x) { return 0.03 + (x > 13 ? g(x, 21, 4.2, 0.95) : 0); }) }] }); } },
    { id: 'gonadal-quad', title: 'Gonadotropins versus sex steroids', kind: 'Quadrant', tests: ['fsh-lh-sex'],
      svg: function () { return D.quad({ xl: 'FSH and LH', yl: 'sex steroid', xs: ['low', 'high'], ys: ['low', 'high'], cells: [
        [{ t: 'Steroid high, FSH/LH low', s: 'hormone-producing tumour, exogenous steroid', c: 'amb' }, { t: 'Both high', s: 'gonadotropin tumour, androgen resistance', c: 'red' }],
        [{ t: 'Both low: secondary', s: 'pituitary or hypothalamic, high prolactin, Kallmann', c: 'blu' }, { t: 'FSH/LH high, steroid low: primary', s: 'testicular or ovarian failure, menopause, Klinefelter', c: 'grn' }]] }); } },
    { id: 'hcg-pregnancy', title: 'hCG through pregnancy', kind: 'Chart', tests: ['hcg'],
      note: 'Illustrative. In early pregnancy serum hCG roughly doubles every 2 to 3 days; a slower rise raises concern for ectopic pregnancy or miscarriage. Urine tests detect hCG at about 20 to 25 mIU/mL; very high hCG can cause a false-negative "hook effect".',
      svg: function () { var pts = [[0, 0], [3, 0.05], [4, 0.4], [5, 3], [6, 20], [7, 60], [8, 90], [9, 100], [10, 100], [12, 70], [14, 40], [16, 30], [20, 25], [28, 20], [40, 20]]; return D.chart({ x0: 0, x1: 40, y0: 0, y1: 120, xt: [0, 4, 8, 12, 16, 20, 28, 40], yt: [0, 40, 80, 120], xl: 'weeks since last menstrual period', yl: 'thousand mIU/mL', h: 300, vl: [{ x: 9.5, t: 'peak 8 to 11 wk', c: 'gry' }], series: [{ n: 'hCG', c: 'pnk', p: pts }] }); } },
    { id: 'semen-limits', title: 'Semen analysis: WHO lower reference limits', kind: 'Chart', tests: ['semen-analysis'],
      svg: function () { return D.matrix({ cols: ['Lower limit', 'Abnormal term'], hw: 150, rows: [
        { h: 'Volume', cells: ['1.4 mL', 'hypospermia'] }, { h: 'Concentration', cells: ['16 million/mL', 'oligozoospermia'] }, { h: 'Total sperm number', cells: ['39 million', 'oligozoospermia'] },
        { h: 'Total motility', cells: ['42%', 'asthenozoospermia'] }, { h: 'Progressive motility', cells: ['30%', 'asthenozoospermia'] }, { h: 'Vitality (live)', cells: ['54%', 'necrozoospermia'] },
        { h: 'Normal forms (strict)', cells: ['4%', 'teratozoospermia'] }, { h: 'pH', cells: ['7.2 or more', 'low pH with low volume: ejaculatory duct block'] }, { h: 'White cells', cells: ['under 1 million/mL', 'leukocytospermia'] } ] }); },
      note: 'WHO 6th edition (2021). No sperm at all is azoospermia. Abstinence 2 to 7 days, deliver within 1 hour at body temperature.' },

    /* ================= SEROLOGY: METHODS ================= */
    { id: 'elisa-sandwich', title: 'Sandwich ELISA, step by step', kind: 'Drawing', tests: ['immunoassay-principles', 'hiv', 'hepatitis-b'],
      note: 'Colour is proportional to the amount of antigen captured. A sandwich assay detects antigen; for antibody (indirect) assays the antigen is on the plate and the labelled antibody is anti-human IgG or IgM.',
      svg: function () { var s = '', i, k;
        for (i = 0; i < 4; i++) { var x0 = 20 + i * 148, w = 124;
          s += D.p('M' + x0 + ' 12V108Q' + x0 + ' 128 ' + (x0 + 20) + ' 128H' + (x0 + w - 20) + 'Q' + (x0 + w) + ' 128 ' + (x0 + w) + ' 108V12', 'glass');
          if (i === 3) s += D.r(x0 + 2, 52, w - 4, 70, 'p-teal') + D.t(x0 + w / 2, 160, '4 Substrate', { c: 'hd' }) + D.t(x0 + w / 2, 176, 'enzyme makes colour', { c: 'sm' });
          for (k = 0; k < 4; k++) { var cx = x0 + 22 + k * 27; s += Y(cx, 84, 1, 'pur');
            if (i >= 1) s += D.c(cx, 72, 6, 'k-amb');
            if (i >= 2) s += Y(cx, 36, 1, 'blu', 2) + D.r(cx - 4, 28, 8, 7, 'k-red', 2); }
          if (i < 3) { var t = ['1 Coat', '2 Sample', '3 Detect'][i], u = ['capture antibody', 'antigen binds', 'enzyme-labelled antibody'][i]; s += D.t(x0 + w / 2, 160, t, { c: 'hd' }) + D.t(x0 + w / 2, 176, u, { c: 'sm' }); } }
        return D.svg(620, 190, s, 'Sandwich ELISA'); } },
    { id: 'rapid-strip', title: 'Rapid (lateral-flow) test results', kind: 'Drawing', tests: ['immunoassay-principles', 'hiv', 'hepatitis-b'],
      note: 'The control line must always appear. No control line means the test is invalid whatever the test line shows: repeat with a new device.',
      svg: function () { return cassettes(['C', 'T'], [{ n: 'Negative', sub: 'control only', lines: [1, 0] }, { n: 'Positive', sub: 'control and test', lines: [1, 1] }, { n: 'Invalid', sub: 'no control line', lines: [0, 0] }, { n: 'Invalid', sub: 'test line only', lines: [0, 1] }]); } },
    { id: 'malaria-rdt', title: 'Malaria rapid test readings', kind: 'Drawing', tests: ['torch-rapid'],
      note: 'HRP2 (Pf) is specific to P. falciparum; pan-LDH is shared by all species. A positive test needs a thick and thin film for species and parasite count. HRP2 can stay positive for weeks after cure and some parasites lack the HRP2 gene.',
      svg: function () { return cassettes(['C', 'Pf', 'Pan'], [{ n: 'Negative', sub: 'control only', lines: [1, 0, 0] }, { n: 'P. falciparum', sub: 'Pf line (± Pan)', lines: [1, 1, 0] }, { n: 'Non-falciparum', sub: 'Pan line only', lines: [1, 0, 1] }, { n: 'Mixed or Pf', sub: 'Pf and Pan', lines: [1, 1, 1] }]); } },
    { id: 'dengue-rdt', title: 'Dengue rapid test readings', kind: 'Drawing', tests: ['dengue', 'torch-rapid'],
      svg: function () { return cassettes(['C', 'NS1', 'IgM', 'IgG'], [{ n: 'Negative', sub: '', lines: [1, 0, 0, 0] }, { n: 'Early acute', sub: 'NS1 only', lines: [1, 1, 0, 0] }, { n: 'Primary', sub: 'IgM only', lines: [1, 0, 1, 0] }, { n: 'Secondary', sub: 'IgG, ± IgM', lines: [1, 0, 1, 1] }]); },
      note: 'Illustrative pattern only; kits differ. A negative NS1 after day 5 does not exclude dengue.' },
    { id: 'igm-igg-kinetics', title: 'IgM and IgG after an infection', kind: 'Chart', tests: ['immunoassay-principles', 'torch-rapid', 'hepatitis-a-c', 'immunoglobulins'],
      note: 'IgM comes first and fades; IgG rises later and stays. A fourfold rise in IgG between acute and convalescent samples proves recent infection. Avidity testing (low avidity = recent) helps date IgG.',
      svg: function () { return D.chart({ x0: 0, x1: 24, y0: 0, y1: 1.1, xt: [0, 4, 8, 12, 16, 20, 24], yt: [], xl: 'weeks after infection', yl: 'antibody level', h: 290, series: [{ n: 'IgM', c: 'red', p: D.curve(0, 24, 96, function (x) { return g(x, 2.5, 2.2, 0.55) + g(x, 5, 3, 0.35); }) }, { n: 'IgG', c: 'blu', p: D.curve(0, 24, 96, function (x) { return sig(x, 5, 1.6, 1.0) * (0.9 + 0.1 * Math.exp(-(x - 5) / 30)); }) }] }); } },
    { id: 'serology-matrix', title: 'IgM and IgG: reading the pair', kind: 'Chart', tests: ['torch-rapid', 'immunoassay-principles', 'rf-ccp'],
      svg: function () { return D.matrix({ cols: ['IgM', 'IgG', 'Interpretation'], hw: 24, w: 640, rows: [
        { h: '1', cells: [{ t: 'negative', c: 'grn' }, { t: 'negative', c: 'grn' }, 'no exposure (or too early): susceptible'] },
        { h: '2', cells: [{ t: 'positive', c: 'red' }, { t: 'negative', c: 'grn' }, 'recent infection, or a false-positive IgM: repeat in 1 to 2 weeks'] },
        { h: '3', cells: [{ t: 'positive', c: 'red' }, { t: 'positive', c: 'red' }, 'recent infection or reinfection: avidity, paired sera'] },
        { h: '4', cells: [{ t: 'negative', c: 'grn' }, { t: 'positive', c: 'red' }, 'past infection or vaccination: immune'] } ] }); },
      note: 'For TORCH agents (Toxoplasma, rubella, CMV, HSV) in pregnancy, IgM alone is not enough: confirm with a second assay, IgG avidity or PCR.' },
    { id: 'ana-patterns', title: 'ANA staining patterns', kind: 'Drawings', tests: ['ana'],
      note: 'Report titre and pattern. Low titres (1:40 to 1:80) occur in many healthy adults; 1:160 or more is more suggestive. Follow a positive ANA with specific antibodies.',
      svg: function () { return D.tiles({ cols: 5, tw: 112, items: [{ n: 'Homogeneous', sub: 'dsDNA, histone', g: ana('hom') }, { n: 'Speckled', sub: 'Sm, RNP, SSA, SSB', g: ana('spk') }, { n: 'Nucleolar', sub: 'scleroderma', g: ana('nuc') }, { n: 'Centromere', sub: 'limited scleroderma', g: ana('cen') }, { n: 'Rim', sub: 'dsDNA: SLE', g: ana('rim') }] }); } },
    { id: 'ana-targets', title: 'Specific antibodies after a positive ANA', kind: 'Chart', tests: ['ana', 'rf-ccp'],
      svg: function () { return D.matrix({ cols: ['Linked disease'], hw: 170, w: 600, rows: [
        { h: 'Anti-dsDNA', cells: [{ t: 'SLE, specific; tracks activity and nephritis', c: 'red' }] }, { h: 'Anti-Sm', cells: [{ t: 'SLE, very specific', c: 'red' }] }, { h: 'Anti-histone', cells: ['drug-induced lupus'] },
        { h: 'Anti-SSA (Ro), anti-SSB (La)', cells: ['Sjögren, SLE; neonatal lupus and heart block'] }, { h: 'Anti-RNP', cells: ['mixed connective tissue disease'] }, { h: 'Anti-centromere', cells: ['limited scleroderma (CREST)'] },
        { h: 'Anti-Scl-70', cells: ['diffuse scleroderma'] }, { h: 'Anti-Jo-1', cells: ['myositis, interstitial lung disease'] } ] }); } },
    { id: 'rf-ccp', title: 'Rheumatoid factor versus anti-CCP', kind: 'Chart', tests: ['rf-ccp'],
      svg: function () { return D.matrix({ cols: ['Rheumatoid factor', 'Anti-CCP'], hw: 130, rows: [
        { h: 'What it is', cells: ['antibody against IgG (mostly IgM class)', 'antibody against citrullinated proteins'] },
        { h: 'Specificity', cells: [{ t: 'lower', c: 'amb' }, { t: 'higher', c: 'grn' }] },
        { h: 'Also positive in', cells: ['hepatitis C, SLE, infections, the elderly, healthy people', 'few other conditions'] },
        { h: 'Use', cells: ['classification, prognosis', 'early diagnosis, predicts erosions'] } ] }); } },
    { id: 'crp-pct-esr', title: 'CRP, procalcitonin and ESR over time', kind: 'Chart', tests: ['crp', 'procalcitonin', 'esr-retic'],
      note: 'Illustrative shapes. Procalcitonin rises in 3 to 6 hours and peaks at 12 to 24 hours; CRP peaks at about 48 hours and falls with a half-life near 19 hours; ESR is slow in both directions, so it lags behind the illness.',
      svg: function () { return D.chart({ x0: 0, x1: 168, y0: 0, y1: 1.05, xt: [0, 24, 48, 72, 96, 120, 144, 168], yt: [], xl: 'hours after the trigger', yl: 'relative level', h: 290, series: [{ n: 'procalcitonin', c: 'pur', p: D.curve(0, 168, 168, function (t) { return tp(t, 2, 18); }) }, { n: 'CRP', c: 'red', p: D.curve(0, 168, 168, function (t) { return tp(t, 1.6, 44); }) }, { n: 'ESR', c: 'blu', p: D.curve(0, 168, 168, function (t) { return tp(t, 1.3, 100); }) }] }); } },
    { id: 'pct-bands', title: 'Procalcitonin: reading the number', kind: 'Chart', tests: ['procalcitonin'],
      note: 'Typical cut-offs. A fall of 80% or a value below 0.5 on treatment supports stopping antibiotics. False rises: surgery, trauma, burns, kidney failure, newborns, some cancers.',
      svg: function () { return D.matrix({ cols: ['PCT, ng/mL', 'Meaning'], hw: 8, w: 600, rows: [
        { h: '', cells: [{ t: 'below 0.1', c: 'grn' }, 'bacterial infection unlikely'] }, { h: '', cells: [{ t: '0.1 to 0.5', c: 'amb' }, 'possible local or early infection'] },
        { h: '', cells: [{ t: 'above 0.5', c: 'red' }, 'systemic bacterial infection likely'] }, { h: '', cells: [{ t: 'above 2', c: 'red' }, 'high risk of sepsis'] } ] }); } },
    { id: 'aso-curve', title: 'ASO after a streptococcal infection', kind: 'Chart', tests: ['aso'],
      note: 'ASO begins to rise in 1 to 2 weeks, peaks at 3 to 6 weeks and falls over months. A rising titre on paired samples is more useful than one value. Skin infections give a weak ASO response: anti-DNase B is better there.',
      svg: function () { return D.chart({ x0: 0, x1: 24, y0: 0, y1: 1.1, xt: [0, 4, 8, 12, 16, 20, 24], yt: [], xl: 'weeks after strep throat', yl: 'antibody titre', h: 270, hl: [{ y: 0.22, t: 'upper limit', c: 'gry' }], series: [{ n: 'ASO', c: 'blu', p: D.curve(0, 24, 96, function (x) { return 0.08 + (x < 1 ? 0 : tp(x, 2.2, 4.5)) * 0.9 * (x < 4.5 ? 1 : Math.exp(-(x - 4.5) / 9)); }) }] }); } },

    /* ================= HEPATITIS, HIV, SYPHILIS, TYPHOID, DENGUE ================= */
    { id: 'hbv-timeline', title: 'Hepatitis B markers in acute infection that resolves', kind: 'Chart', tests: ['hepatitis-b'],
      note: 'Illustrative. In the "core window" HBsAg has gone and anti-HBs has not yet appeared: only IgM anti-HBc (and total anti-HBc) are positive. HBsAg still present after 6 months defines chronic infection.',
      svg: function () { return D.chart({ x0: 0, x1: 52, y0: 0, y1: 1.1, xt: [0, 8, 16, 24, 32, 40, 52], yt: [], xl: 'weeks after exposure', yl: 'marker level', h: 320, vl: [{ x: 26, t: 'core window', c: 'amb' }],
        series: [{ n: 'HBsAg', c: 'red', p: D.curve(0, 52, 104, function (x) { return g(x, 11, 5, 1); }) }, { n: 'HBeAg', c: 'amb', p: D.curve(0, 52, 104, function (x) { return g(x, 10, 3.5, 0.7); }) }, { n: 'IgM anti-HBc', c: 'pur', p: D.curve(0, 52, 104, function (x) { return g(x, 15, 6, 0.85); }) }, { n: 'total anti-HBc', c: 'teal', p: D.curve(0, 52, 104, function (x) { return sig(x, 10, 2, 0.85); }) }, { n: 'anti-HBs', c: 'grn', p: D.curve(0, 52, 104, function (x) { return sig(x, 30, 3, 0.95); }) }] }); } },
    { id: 'hbv-interpretation', title: 'Hepatitis B: reading the three tests', kind: 'Chart', tests: ['hepatitis-b'],
      svg: function () { var P = { t: '+', c: 'red', b: 1 }, N = { t: '−', c: 'gry', b: 1 }; return D.matrix({ cols: ['HBsAg', 'Total anti-HBc', 'Anti-HBs', 'Meaning'], hw: 8, w: 660, rows: [
        { h: '', cells: [N, N, N, 'susceptible'] }, { h: '', cells: [N, N, P, 'immune by vaccination'] }, { h: '', cells: [N, P, P, 'immune after past infection'] },
        { h: '', cells: [P, { t: '+ (IgM)', c: 'red', b: 1 }, N, 'acute infection'] }, { h: '', cells: [P, { t: '+ (IgG)', c: 'red', b: 1 }, N, 'chronic infection'] },
        { h: '', cells: [N, P, N, 'core window, occult infection, past infection with lost anti-HBs, or false positive'] } ] }); } },
    { id: 'hepatitis-compare', title: 'The hepatitis viruses compared', kind: 'Chart', tests: ['hepatitis-a-c', 'hepatitis-b', 'liver-overview'],
      svg: function () { return D.matrix({ cols: ['Spread', 'Chronic?', 'Key tests'], hw: 60, w: 680, rows: [
        { h: 'A', cells: ['fecal-oral, food, water', { t: 'no', c: 'grn' }, 'IgM anti-HAV acute; IgG immune'] },
        { h: 'B', cells: ['blood, sexual, mother to child', { t: 'yes, mainly if infected young', c: 'amb' }, 'HBsAg, anti-HBc, anti-HBs, HBV DNA'] },
        { h: 'C', cells: ['blood, injection drug use', { t: 'yes, most people', c: 'red' }, 'anti-HCV, then HCV RNA'] },
        { h: 'E', cells: ['fecal-oral, undercooked pork or deer', { t: 'only if immunosuppressed', c: 'amb' }, 'IgM anti-HEV, HEV RNA; severe in pregnancy'] } ] }); } },
    { id: 'hcv-algorithm', title: 'Hepatitis C testing', kind: 'Flow / tree', tests: ['hepatitis-a-c'],
      svg: function () { return T({ w: 620, nw: 170, rows: [[{ id: 'a', t: 'Anti-HCV antibody', c: 'dash', w: 160 }], [{ id: 'n', t: 'Non-reactive', s: 'no infection (repeat if very recent exposure)', c: 'grn', at: 0.18, w: 180 }, { id: 'r', t: 'Reactive', s: 'HCV RNA (NAT)', c: 'amb', at: 0.72 }],
        [{ id: 'pos', t: 'RNA detected', s: 'current infection: treat', c: 'red', at: 0.55 }, { id: 'neg', t: 'RNA not detected', s: 'past infection, cleared', c: 'blu', at: 0.9, w: 130 }]],
        edges: [['a', 'n'], ['a', 'r'], ['r', 'pos'], ['r', 'neg']] }); } },
    { id: 'hiv-windows', title: 'HIV test windows', kind: 'Chart', tests: ['hiv'],
      note: 'Days after exposure. "Window" is the span in which a test first turns positive; by the end of it nearly all infections are detected. Rapid fingerstick tests behave like antibody-only tests.',
      svg: function () { return D.timeline({ max: 90, ticks: [0, 10, 18, 33, 45, 90], unit: 'days after exposure', rows: [
        { t: 'NAT (RNA)', segs: [{ to: 10, c: 'gry', l: 'blind' }, { to: 33, c: 'amb', l: 'window' }, { to: 90, c: 'grn', l: 'detectable' }] },
        { t: 'Lab Ag/Ab', segs: [{ to: 18, c: 'gry', l: 'blind' }, { to: 45, c: 'amb', l: 'window' }, { to: 90, c: 'grn', l: 'detectable' }] },
        { t: 'Antibody only', segs: [{ to: 23, c: 'gry', l: 'blind' }, { to: 90, c: 'amb', l: 'variable up to 90 d' }] } ] }); } },
    { id: 'hiv-algorithm', title: 'HIV laboratory testing algorithm', kind: 'Flow / tree', tests: ['hiv'],
      svg: function () { return T({ w: 640, nw: 160, rows: [[{ id: 'a', t: 'HIV-1/2 Ag/Ab combination immunoassay', c: 'dash', w: 260 }],
        [{ id: 'n', t: 'Non-reactive', s: 'negative (retest if recent exposure)', c: 'grn', at: 0.18, w: 170 }, { id: 'r', t: 'Reactive', s: 'HIV-1/HIV-2 differentiation assay', c: 'amb', at: 0.72 }],
        [{ id: 'p1', t: 'HIV-1 antibodies', s: 'HIV-1 positive', c: 'red', at: 0.4, w: 130 }, { id: 'p2', t: 'HIV-2 antibodies', s: 'HIV-2 positive', c: 'red', at: 0.67, w: 130 }, { id: 'ind', t: 'Negative or indeterminate', s: 'HIV-1 RNA test', c: 'blu', at: 0.92, w: 130 }],
        [{ id: 'ac', t: 'RNA detected: acute HIV-1', c: 'red', at: 0.75, w: 150 }, { id: 'fp', t: 'RNA not detected: negative', s: 'screen was false positive', c: 'grn', at: 0.95, w: 150 }]],
        edges: [['a', 'n'], ['a', 'r'], ['r', 'p1'], ['r', 'p2'], ['r', 'ind'], ['ind', 'ac'], ['ind', 'fp']] }); } },
    { id: 'syphilis-algorithm', title: 'Syphilis: reverse sequence algorithm', kind: 'Flow / tree', tests: ['syphilis'],
      svg: function () { return T({ w: 640, nw: 170, rows: [[{ id: 'a', t: 'Treponemal test (EIA or CIA)', c: 'dash', w: 220 }], [{ id: 'n', t: 'Non-reactive', s: 'no syphilis (unless very early)', c: 'grn', at: 0.15, w: 150 }, { id: 'r', t: 'Reactive: RPR or VDRL', s: 'with titre', c: 'amb', at: 0.7 }],
        [{ id: 'y', t: 'RPR reactive', s: 'syphilis; stage by history, titre guides treatment response', c: 'red', at: 0.5, w: 200 }, { id: 'z', t: 'RPR non-reactive', s: 'second treponemal test (TP-PA)', c: 'blu', at: 0.92, w: 150 }],
        [{ id: 'z1', t: 'TP-PA reactive', s: 'past or very early syphilis', c: 'red', at: 0.82, w: 130 }, { id: 'z2', t: 'TP-PA non-reactive', s: 'false-positive first test', c: 'grn', at: 0.99, w: 130 }]],
        edges: [['a', 'n'], ['a', 'r'], ['r', 'y', 'reactive'], ['r', 'z', 'non-reactive'], ['z', 'z1'], ['z', 'z2']] }); } },
    { id: 'syphilis-tests', title: 'Non-treponemal versus treponemal tests', kind: 'Chart', tests: ['syphilis'],
      svg: function () { return D.matrix({ cols: ['RPR / VDRL', 'TPHA / TP-PA / FTA-ABS / EIA'], hw: 110, rows: [
        { h: 'Detects', cells: ['antibody to cardiolipin-lecithin (damage)', 'antibody to Treponema pallidum itself'] },
        { h: 'Titre', cells: [{ t: 'yes: falls with treatment', c: 'grn' }, 'no: usually stays positive for life'] },
        { h: 'False positives', cells: [{ t: 'pregnancy, SLE, other infections, drug use', c: 'amb' }, 'rare'] },
        { h: 'Prozone', cells: [{ t: 'very high titre can read negative: dilute', c: 'amb' }, 'not an issue'] } ] }); } },
    { id: 'typhoid-timeline', title: 'Typhoid: which test, in which week', kind: 'Chart', tests: ['typhoid-widal'],
      note: 'Blood culture is best early; bone-marrow culture stays positive even after antibiotics; Widal rises from the second week and has many false positives in endemic areas.',
      svg: function () { return D.timeline({ max: 5, ticks: [0, 1, 2, 3, 4, 5], unit: 'weeks of illness', rows: [
        { t: 'Blood culture', segs: [{ to: 1, c: 'grn', l: 'best' }, { to: 3, c: 'amb', l: 'falling' }, { to: 5, c: 'gry', l: 'low' }] },
        { t: 'Bone marrow', segs: [{ to: 5, c: 'grn', l: 'most sensitive, even after antibiotics' }] },
        { t: 'Widal', segs: [{ to: 1, c: 'gry', l: 'negative' }, { to: 2, c: 'amb', l: 'rising' }, { to: 5, c: 'grn', l: 'positive; check titre' }] },
        { t: 'Stool culture', segs: [{ to: 2, c: 'gry', l: 'low' }, { to: 4, c: 'grn', l: 'best' }, { to: 5, c: 'amb', l: 'carriers' }] } ] }); } },
    { id: 'dengue-timeline', title: 'Dengue: which test, on which day', kind: 'Chart', tests: ['dengue', 'torch-rapid'],
      svg: function () { return D.timeline({ max: 14, ticks: [0, 3, 5, 7, 10, 14], unit: 'days after onset of fever', rows: [
        { t: 'Illness', segs: [{ to: 3, c: 'amb', l: 'febrile' }, { to: 7, c: 'red', l: 'critical phase' }, { to: 14, c: 'grn', l: 'recovery' }] },
        { t: 'NS1, RT-PCR', segs: [{ to: 6, c: 'grn', l: 'detectable' }, { to: 14, c: 'gry', l: 'fading' }] },
        { t: 'IgM', segs: [{ to: 4, c: 'gry', l: 'not yet' }, { to: 14, c: 'grn', l: 'rising' }] },
        { t: 'IgG', segs: [{ to: 7, c: 'gry', l: 'not yet (earlier if secondary)' }, { to: 14, c: 'grn', l: 'rising' }] } ] }); },
      note: 'Platelets fall and hematocrit rises (plasma leakage) around the critical phase, days 3 to 7, just as the fever settles.' },

    /* ================= IMMUNOLOGY ================= */
    { id: 'ig-classes', title: 'Immunoglobulin classes', kind: 'Drawings', tests: ['immunoglobulins', 'complement'],
      svg: function () { var igA = Y(34, 14, 0.85, 'pur', 5) + Y(66, 14, 0.85, 'pur', 5) + D.c(50, 44, 5, 'k-teal'), igE = Y(50, 6, 1.1, 'pur', 6) + D.r(44, 46, 12, 8, 'k-amb', 2), igD = Y(50, 6, 1.1, 'pur', 6) + D.l(44, 46, 56, 46, 's-gry');
        return D.tiles({ cols: 5, tw: 112, th: 124, items: [{ n: 'IgG', sub: 'most abundant; crosses placenta', g: 'igg' }, { n: 'IgM', sub: 'pentamer; first response', g: 'igm' }, { n: 'IgA', sub: 'mucosal dimer', g: igA }, { n: 'IgE', sub: 'allergy, parasites', g: igE }, { n: 'IgD', sub: 'B-cell receptor', g: igD }] }); } },
    { id: 'complement-cascade', title: 'The complement cascade', kind: 'Flow / tree', tests: ['complement'],
      svg: function () { return T({ w: 640, nw: 170, rows: [[{ id: 'c', t: 'Classical', s: 'C1q on antibody, C4, C2', c: 'blu', at: 0.17 }, { id: 'l', t: 'Lectin', s: 'MBL, C4, C2', c: 'blu', at: 0.5 }, { id: 'al', t: 'Alternative', s: 'factors B, D, properdin', c: 'blu', at: 0.83 }],
        [{ id: 'cv', t: 'C3 convertase: C3 splits', c: 'teal', w: 220 }], [{ id: 'op', t: 'C3b: opsonization', s: 'C3a, C5a: inflammation', c: 'amb', at: 0.28, w: 190 }, { id: 'c5', t: 'C5 convertase: C5 splits', c: 'teal', at: 0.76, w: 190 }], [{ id: 'mac', t: 'C5b-9: membrane attack complex', s: 'lyses bacteria and cells', c: 'red', w: 230 }]],
        edges: [['c', 'cv'], ['l', 'cv'], ['al', 'cv'], ['cv', 'op'], ['cv', 'c5'], ['c5', 'mac']] }); } },
    { id: 'complement-patterns', title: 'C3 and C4 patterns', kind: 'Chart', tests: ['complement'],
      svg: function () { return D.matrix({ cols: ['C3', 'C4', 'CH50', 'Think of'], hw: 8, w: 660, rows: [
        { h: '', cells: [{ t: 'low', c: 'blu' }, { t: 'low', c: 'blu' }, { t: 'low', c: 'blu' }, 'SLE, immune-complex disease (classical pathway used up)'] },
        { h: '', cells: [{ t: 'low', c: 'blu' }, 'normal', { t: 'low', c: 'blu' }, 'post-strep glomerulonephritis, alternative pathway, MPGN'] },
        { h: '', cells: ['normal', { t: 'low', c: 'blu' }, { t: 'low', c: 'blu' }, 'hereditary angioedema (C1 inhibitor low), early classical component deficiency'] },
        { h: '', cells: [{ t: 'high', c: 'red' }, { t: 'high', c: 'red' }, 'high', 'acute-phase reaction: they are acute-phase proteins'] } ] }); } },
    { id: 'lymphocyte-markers', title: 'Lymphocyte subsets and their markers', kind: 'Chart', tests: ['lymphocytes'],
      svg: function () { return D.matrix({ cols: ['Markers (flow cytometry)', 'Role'], hw: 110, rows: [
        { h: 'T helper', cells: ['CD3, CD4', 'orchestrates immunity; HIV target'] }, { h: 'T cytotoxic', cells: ['CD3, CD8', 'kills infected and tumour cells'] },
        { h: 'B cell', cells: ['CD19, CD20', 'becomes plasma cell, makes antibody'] }, { h: 'NK cell', cells: ['CD16, CD56 (CD3 negative)', 'innate killing'] },
        { h: 'Plasma cell', cells: ['CD138, CD38', 'antibody factory; clonal in myeloma'] } ] }); } },
    { id: 'cd4-zones', title: 'CD4 count categories', kind: 'Zones', tests: ['lymphocytes', 'hiv'],
      svg: function () { return D.zones({ min: 0, max: 1200, ticks: [0, 200, 350, 500, 800, 1200], unit: 'CD4 cells/µL', zones: [{ f: 0, t: 200, c: 'red', l: 'AIDS range' }, { f: 200, t: 500, c: 'amb', l: 'moderate loss' }, { f: 500, t: 1200, c: 'grn', l: 'typical 500 or more' }], marks: [{ v: 200, l: '200' }, { v: 500, l: '500' }] }); },
      note: 'Below 200 cells/µL there is a high risk of opportunistic infection such as Pneumocystis pneumonia; prophylaxis starts around this level. CD4 count is not a diagnostic test for HIV.' }
  ]);
})();
