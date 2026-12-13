/* data/ranges.js — canonical reference ranges (segment P1 of tools/guide-plan.js).

   ONE place for every number. Test pages, the guide text and the key-numbers box (Z2) read from here;
   validate.js (V1) will flag any guide range that contradicts it.

   Policy (guide-plan.js header): ABIM Laboratory Test Reference Ranges, January 2026 edition, are the
   primary values. The guide chapters' own figures are kept as `other` ("other labs") notes.
   Unit rule (merge-rules.md, rule 5): conventional US unit first, SI in brackets, always both.

   Source: https://www.abim.org/Media/bfijryql/laboratory-reference-ranges.pdf (Revised January 2026).
   Fields: id (filled in), name, group, unit, low, high (null = open end), sex (optional {f:[lo,hi], m:[lo,hi]}),
           si {unit, low, high, f, m, factor}, other (old guide value / other labs), src ('ABIM 2026' or other),
           dp (decimals to show), le (upper bound written <=), note. SI values are computed from `factor`; text() rounds them (or uses si.dp); edit the ABIM value, not the SI one.

   NOTE: built from the ABIM table and the four source chapters. RANGES.md was not in the upload; when it is,
   diff it against this file and record any decision in tools/merge-rules.md. */
(function (root) {
  var R = {
    // ---- Liver (Part 2) ----
    alt:   { name: 'ALT', group: 'liver', unit: 'U/L', low: 10, high: 40, src: 'ABIM 2026',
             other: 'Many labs ULN 35-45 U/L; ACG 2017 healthy normal 29-33 (men), 19-25 (women); AASLD 2023: >30 U/L abnormal' },
    ast:   { name: 'AST', group: 'liver', unit: 'U/L', low: 10, high: 40, src: 'ABIM 2026', other: 'Guide: about 10-35 U/L' },
    alp:   { name: 'Alkaline phosphatase', group: 'liver', unit: 'U/L', low: 30, high: 120, src: 'ABIM 2026',
             other: 'Guide: about 30-130 U/L; higher in children, adolescents and late pregnancy' },
    ggt:   { name: 'GGT', group: 'liver', unit: 'U/L', sex: { f: [8, 40], m: [9, 50] }, src: 'ABIM 2026',
             other: 'Guide: about 0-30 U/L (some labs up to about 55)' },
    nt5:   { name: "5'-Nucleotidase", group: 'liver', unit: 'U/L', low: 0, high: 15, src: 'ABIM 2026' },
    bili:  { name: 'Bilirubin, total', group: 'liver', unit: 'mg/dL', low: 0.3, high: 1.0, si: { unit: 'umol/L', factor: 17.1 }, src: 'ABIM 2026',
             other: 'Guide: about 0.1-1.2 mg/dL (up to about 17-20 umol/L)' },
    dbili: { name: 'Bilirubin, direct', group: 'liver', unit: 'mg/dL', low: 0.1, high: 0.3, si: { unit: 'umol/L', factor: 17.1 }, src: 'ABIM 2026',
             other: 'Guide: below about 0.3 mg/dL' },
    alb:   { name: 'Albumin', group: 'liver', unit: 'g/dL', low: 3.5, high: 5.5, si: { unit: 'g/L', factor: 10 }, src: 'ABIM 2026',
             other: 'Guide: about 3.5-5.0 g/dL' },
    tp:    { name: 'Total protein', group: 'liver', unit: 'g/dL', low: 5.5, high: 9.0, si: { unit: 'g/L', factor: 10 }, src: 'ABIM 2026',
             other: 'Guide: about 6.3-8.3 g/dL' },
    pt:    { name: 'Prothrombin time', group: 'liver', unit: 's', low: 11, high: 13, src: 'ABIM 2026' },
    inr:   { name: 'INR', group: 'liver', unit: '', low: null, high: null, src: 'guide',
             note: 'Not in the ABIM table. Guide: about 1.0 off anticoagulation; INR >=1.5 with encephalopathy = acute liver failure' },
    nh3:   { name: 'Ammonia, plasma', group: 'liver', unit: 'ug/dL', low: 40, high: 70, si: { unit: 'umol/L', factor: 0.587 }, src: 'ABIM 2026' },
    ldh:   { name: 'Lactate dehydrogenase', group: 'liver', unit: 'U/L', low: 80, high: 225, src: 'ABIM 2026' },
    plt:   { name: 'Platelet count', group: 'haematology', unit: '/uL', low: 150000, high: 450000, si: { unit: 'x10^9/L', factor: 0.001 }, src: 'ABIM 2026' },

    // ---- Kidney (Part 3) ----
    bun:   { name: 'Blood urea nitrogen (BUN)', group: 'kidney', unit: 'mg/dL', low: 8, high: 20, si: { unit: 'mmol/L urea', factor: 0.357 }, src: 'ABIM 2026',
             other: 'Guide (UK): urea about 2.5-7.8 mmol/L. Urea mmol/L x 2.8 = BUN mg/dL; urea mg/dL = BUN x 2.14' },
    creat: { name: 'Creatinine', group: 'kidney', unit: 'mg/dL', sex: { f: [0.50, 1.10], m: [0.70, 1.30] }, dp: 2, si: { unit: 'umol/L', factor: 88.4 }, src: 'ABIM 2026',
             other: 'Guide (UK): men about 60-110 umol/L, women about 45-90 umol/L' },
    egfr:  { name: 'eGFR', group: 'kidney', unit: 'mL/min/1.73 m2', low: 90, high: null, src: 'KDIGO',
             note: 'Not in the ABIM table (a calculation). G1 >=90, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 <15; CKD needs >3 months' },
    urate: { name: 'Uric acid', group: 'kidney', unit: 'mg/dL', low: 3.0, high: 7.0, dp: 1, si: { unit: 'umol/L', factor: 59.48 }, src: 'ABIM 2026',
             other: 'Guide: men about 200-430 umol/L (3.5-7.2 mg/dL), women about 140-360 umol/L (2.5-6.0 mg/dL)' },
    acr:   { name: 'Urine albumin:creatinine ratio', group: 'kidney', unit: 'mg/g', low: null, high: 30, si: { unit: 'mg/mmol', low: null, high: 3 }, src: 'ABIM 2026',
             note: 'KDIGO A1 <30 mg/g (<3 mg/mmol), A2 30-300 (3-30), A3 >300 (>30). SI shown as KDIGO rounds it (3 mg/mmol)' },

    // ---- Electrolytes and acid-base ----
    na:    { name: 'Sodium', group: 'electrolytes', unit: 'mEq/L', low: 136, high: 145, si: { unit: 'mmol/L', factor: 1 }, src: 'ABIM 2026', other: 'Guide: about 135-145 mmol/L' },
    k:     { name: 'Potassium', group: 'electrolytes', unit: 'mEq/L', low: 3.5, high: 5.0, si: { unit: 'mmol/L', factor: 1 }, src: 'ABIM 2026', other: 'Guide: about 3.5-5.3 mmol/L (UK labs often 5.3-5.5 upper limit)' },
    cl:    { name: 'Chloride', group: 'electrolytes', unit: 'mEq/L', low: 98, high: 106, si: { unit: 'mmol/L', factor: 1 }, src: 'ABIM 2026' },
    hco3:  { name: 'Bicarbonate', group: 'electrolytes', unit: 'mEq/L', low: 23, high: 28, si: { unit: 'mmol/L', factor: 1 }, src: 'ABIM 2026' },
    ca:    { name: 'Calcium, total', group: 'electrolytes', unit: 'mg/dL', low: 8.6, high: 10.2, si: { unit: 'mmol/L', factor: 0.2495, dp: 2 }, src: 'ABIM 2026',
             note: 'Correct for albumin: corrected Ca (mg/dL) = Ca + 0.8 x (4.0 - albumin g/dL)' },
    ica:   { name: 'Calcium, ionized', group: 'electrolytes', unit: 'mmol/L', low: 1.16, high: 1.31, src: 'ABIM 2026' },
    phos:  { name: 'Phosphate', group: 'electrolytes', unit: 'mg/dL', low: 3.0, high: 4.5, si: { unit: 'mmol/L', factor: 0.3229 }, src: 'ABIM 2026' },
    mg:    { name: 'Magnesium', group: 'electrolytes', unit: 'mg/dL', low: 1.6, high: 2.6, si: { unit: 'mmol/L', factor: 0.4114 }, src: 'ABIM 2026' },
    ag:    { name: 'Anion gap', group: 'electrolytes', unit: 'mEq/L', low: 7, high: 13, src: 'ABIM 2026 (derived)', other: 'Older text: about 8-12; varies by analyzer, so use your lab\'s range' },
    ph:    { name: 'Arterial pH', group: 'electrolytes', unit: '', low: 7.38, high: 7.44, src: 'ABIM 2026', other: 'Usual teaching range 7.35-7.45' },
    pco2:  { name: 'Arterial PaCO2', group: 'electrolytes', unit: 'mmHg', low: 38, high: 42, src: 'ABIM 2026', other: 'Usual teaching range 35-45 mmHg' },
    abgh:  { name: 'Arterial bicarbonate', group: 'electrolytes', unit: 'mEq/L', low: 23, high: 26, si: { unit: 'mmol/L', factor: 1 }, src: 'ABIM 2026', other: 'Usual teaching range 22-26' },
    po2:   { name: 'Arterial PaO2', group: 'electrolytes', unit: 'mmHg', low: 75, high: 100, src: 'ABIM 2026', other: 'Usual teaching range 80-100 mmHg' },
    sosm:  { name: 'Osmolality, serum', group: 'electrolytes', unit: 'mOsm/kg H2O', low: 275, high: 295, src: 'ABIM 2026' },

    // ---- Urine (Part 4) ----
    uosm:  { name: 'Osmolality, urine', group: 'urine', unit: 'mOsm/kg H2O', low: 38, high: 1400, src: 'ABIM 2026' },
    usg:   { name: 'Specific gravity, urine', group: 'urine', unit: '', low: 1.002, high: 1.030, src: 'ABIM 2026',
             other: 'Guide: about 1.003-1.030 (random urine); fixed near 1.010 = isosthenuria' },
    uph:   { name: 'Urine pH', group: 'urine', unit: '', low: 4.5, high: 8.0, src: 'guide', note: 'Typically 5.5-6.5' },

    // ---- Glucose ----
    glu:   { name: 'Glucose, fasting plasma', group: 'endocrine', unit: 'mg/dL', low: 70, high: 99, si: { unit: 'mmol/L', factor: 0.0555 }, src: 'ABIM 2026',
             note: 'Diabetes: fasting >=126 mg/dL (7.0 mmol/L), 2-h OGTT or random with symptoms >=200 mg/dL (11.1 mmol/L)' },
    a1c:   { name: 'Haemoglobin A1c', group: 'endocrine', unit: '%', low: 4.0, high: 5.6, src: 'ABIM 2026',
             note: 'IFCC about 20-38 mmol/mol. Diabetes >=6.5% (48 mmol/mol)' },
    ins:   { name: 'Insulin, fasting', group: 'endocrine', unit: 'uU/mL', low: null, high: 20, si: { unit: 'pmol/L', factor: 6.945 }, src: 'ABIM 2026' },
    cpep:  { name: 'C-peptide', group: 'endocrine', unit: 'ng/mL', low: 0.8, high: 3.1, si: { unit: 'nmol/L', factor: 0.331 }, src: 'ABIM 2026' },

    // ---- Thyroid ----
    tsh:   { name: 'TSH', group: 'endocrine', unit: 'mU/L', low: 0.5, high: 4.0, src: 'ABIM 2026' },
    ft4:   { name: 'Free T4', group: 'endocrine', unit: 'ng/dL', low: 0.8, high: 1.8, si: { unit: 'pmol/L', factor: 12.87 }, src: 'ABIM 2026' },
    tt4:   { name: 'Total T4', group: 'endocrine', unit: 'ug/dL', low: 5, high: 12, si: { unit: 'nmol/L', factor: 12.87 }, src: 'ABIM 2026' },
    ft3:   { name: 'Free T3', group: 'endocrine', unit: 'pg/mL', low: 2.3, high: 4.2, si: { unit: 'pmol/L', factor: 1.536 }, src: 'ABIM 2026' },
    tt3:   { name: 'Total T3', group: 'endocrine', unit: 'ng/dL', low: 80, high: 180, si: { unit: 'nmol/L', factor: 0.01536 }, src: 'ABIM 2026' },
    tg:    { name: 'Thyroglobulin', group: 'endocrine', unit: 'ng/mL', low: null, high: 20, src: 'ABIM 2026' },
    tpo:   { name: 'Anti-TPO antibodies', group: 'endocrine', unit: 'U/mL', low: null, high: 2.0, dp: 1, src: 'ABIM 2026', note: 'Assay-specific; cut-offs differ widely between kits' },
    calct: { name: 'Calcitonin', group: 'endocrine', unit: 'pg/mL', sex: { f: [null, 5], m: [null, 10] }, le: true, src: 'ABIM 2026' },

    // ---- Calcium axis ----
    pth:   { name: 'PTH, intact', group: 'endocrine', unit: 'pg/mL', low: 10, high: 65, si: { unit: 'pmol/L', factor: 0.106 }, src: 'ABIM 2026' },
    vitd:  { name: '25-hydroxyvitamin D', group: 'endocrine', unit: 'ng/mL', low: 30, high: 60, si: { unit: 'nmol/L', factor: 2.496 }, src: 'ABIM 2026' },
    vitd1: { name: '1,25-dihydroxyvitamin D', group: 'endocrine', unit: 'pg/mL', low: 15, high: 60, si: { unit: 'pmol/L', factor: 2.4 }, src: 'ABIM 2026' },

    // ---- Adrenal ----
    cort:  { name: 'Cortisol, 8 AM', group: 'endocrine', unit: 'ug/dL', low: 5, high: 25, si: { unit: 'nmol/L', factor: 27.59 }, src: 'ABIM 2026' },
    acth:  { name: 'ACTH', group: 'endocrine', unit: 'pg/mL', low: 10, high: 60, si: { unit: 'pmol/L', factor: 0.2202 }, src: 'ABIM 2026' },
    aldo:  { name: 'Aldosterone, plasma (supine or seated)', group: 'endocrine', unit: 'ng/dL', low: null, high: 10, si: { unit: 'pmol/L', factor: 27.7 }, le: true, src: 'ABIM 2026',
             note: 'See merge-rules.md rule 6: no fixed aldosterone:renin ratio cut-off in guide text' },
    pra:   { name: 'Plasma renin activity (normal diet)', group: 'endocrine', unit: 'ng/mL/h', low: 0.3, high: 2.5, src: 'ABIM 2026', note: 'Supine 0.3-2.5; upright 0.2-3.6 ng/mL/h' },
    dheas: { name: 'DHEA-S', group: 'endocrine', unit: 'ug/dL', sex: { f: [44, 332], m: [89, 457] }, src: 'ABIM 2026' },
    ohp17: { name: '17-Hydroxyprogesterone', group: 'endocrine', unit: 'ng/dL', low: null, high: 220, src: 'ABIM 2026',
             note: 'Adult male <220; female follicular <80, luteal <285, postmenopausal <51' },
    pmet:  { name: 'Metanephrine, plasma free', group: 'endocrine', unit: 'nmol/L', low: null, high: 0.5, src: 'ABIM 2026' },
    pnmet: { name: 'Normetanephrine, plasma free', group: 'endocrine', unit: 'nmol/L', low: null, high: 0.9, src: 'ABIM 2026' },

    // ---- Pituitary and gonads ----
    prl:   { name: 'Prolactin', group: 'endocrine', unit: 'ng/mL', low: null, high: 20, src: 'ABIM 2026', note: 'ng/mL = ug/L; about 21 mIU/L per ng/mL (assay-dependent)' },
    gh:    { name: 'Growth hormone (at rest)', group: 'endocrine', unit: 'ng/mL', low: null, high: 5, src: 'ABIM 2026' },
    igf1:  { name: 'IGF-1', group: 'endocrine', unit: 'ng/mL', low: null, high: null, src: 'ABIM 2026',
             note: 'Age-banded: 16-24 y 182-780; 25-39 y 114-492; 40-54 y 90-360; 55 y and older 71-290 ng/mL' },
    lh:    { name: 'LH', group: 'endocrine', unit: 'U/L', sex: { f: [1, 12], m: [2, 9] }, src: 'ABIM 2026', note: 'Female value is follicular/luteal' },
    fsh:   { name: 'FSH', group: 'endocrine', unit: 'U/L', sex: { f: [2, 9], m: [1, 7] }, src: 'ABIM 2026', note: 'Female value is follicular/luteal' },
    testo: { name: 'Testosterone, total', group: 'endocrine', unit: 'ng/dL', sex: { f: [18, 54], m: [291, 1100] }, si: { unit: 'nmol/L', factor: 0.0347 }, src: 'ABIM 2026' },
    e2:    { name: 'Estradiol (male)', group: 'endocrine', unit: 'pg/mL', low: 20, high: 50, si: { unit: 'pmol/L', factor: 3.671 }, src: 'ABIM 2026', note: 'Female values vary by cycle phase' },

    // ---- Pancreas (exocrine) ----
    lip:   { name: 'Lipase', group: 'other', unit: 'U/L', low: 10, high: 140, src: 'ABIM 2026' },
    amy:   { name: 'Amylase', group: 'other', unit: 'U/L', low: 25, high: 125, src: 'ABIM 2026' }
  };

  function decs(v) { var t = String(v), i = t.indexOf('.'); return i < 0 ? 0 : t.length - i - 1; }
  function fmt(v, dp) { return v === null || v === undefined ? null : (+v).toFixed(dp); }
  // lo/hi formatted with a shared number of decimals; le = upper bound is "<=" (ABIM writes some that way)
  function span(lo, hi, unit, dp, le) {
    var u = unit ? ' ' + unit : '';
    if (lo === null && hi === null) return '';
    if (dp === undefined) dp = Math.max(lo === null ? 0 : decs(lo), hi === null ? 0 : decs(hi));
    if (lo === null) return (le ? '\u2264' : '<') + fmt(hi, dp) + u;
    if (hi === null) return '\u2265' + fmt(lo, dp) + u;
    return fmt(lo, dp) + '\u2013' + fmt(hi, dp) + u;
  }
  function siDp(s, vals) {
    if (s.dp !== undefined) return s.dp;
    var m = Math.min.apply(null, vals.filter(function (v) { return v !== null && v > 0; }).concat([1e9]));
    return m < 1 ? 2 : m < 10 ? 1 : 0;
  }
  // fill SI values from factor
  Object.keys(R).forEach(function (id) {
    var r = R[id], s = r.si; r.id = id;
    if (!s || s.factor === undefined) return;
    function c(v) { return v === null ? null : v * s.factor; }
    if (r.sex) { s.f = r.sex.f.map(c); s.m = r.sex.m.map(c); }
    else { s.low = c(r.low); s.high = c(r.high); }
  });

  // text(id) -> "0.3-1.0 mg/dL (5.1-17 umol/L)"; text(id, {si:false}) drops the bracket
  function text(id, opt) {
    var r = R[id]; if (!r) return '';
    opt = opt || {};
    var main, si = '';
    if (r.sex) main = 'women ' + span(r.sex.f[0], r.sex.f[1], r.unit, r.dp, r.le) + ', men ' + span(r.sex.m[0], r.sex.m[1], r.unit, r.dp, r.le);
    else main = span(r.low, r.high, r.unit, r.dp, r.le);
    if (!main) return r.note || '';
    if (r.si && opt.si !== false) {
      var s = r.si;
      if (r.sex) si = 'women ' + span(s.f[0], s.f[1], s.unit, siDp(s, s.f), r.le) + ', men ' + span(s.m[0], s.m[1], s.unit, siDp(s, s.m), r.le);
      else si = span(s.low, s.high, s.unit, s.factor === undefined ? undefined : siDp(s, [s.low, s.high]), r.le);
    }
    return main + (si ? ' (' + si + ')' : '');
  }
  function byGroup(g) { return Object.keys(R).filter(function (k) { return R[k].group === g; }).map(function (k) { return R[k]; }); }

  var API = { meta: { source: 'ABIM Laboratory Test Reference Ranges, January 2026', url: 'https://www.abim.org/Media/bfijryql/laboratory-reference-ranges.pdf', built: '2026-11-30' },
              items: R, text: text, byGroup: byGroup };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.RANGES = API;
})(typeof self !== 'undefined' ? self : this);
