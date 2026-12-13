/* Quick Guide cards: Hematology (CBC, hemolysis, hemostasis, blood bank) and Immunology.
   Same format as data/quick-chemistry.js. Typical adult values; the lab's own printed range always wins. */
(function () {
  var Q = window.QUICK = window.QUICK || {};
  function add(id, o) { Q[id] = o; }

  /* ---------- CBC and blood film ---------- */
  add('cbc-indices', {
    what: 'CBC and red cell indices: Hb, hematocrit, red cell count, MCV, MCH, MCHC and RDW. Read together they classify an anemia.',
    where: 'EDTA (lavender) whole blood, counted by an automated analyzer, with a film for any flag.',
    made: 'Kidney EPO tells the marrow to make red cells from iron, B12, folate and protein. Reticulocytes mature in 1 to 2 days; red cells live about 120 days.',
    rt: [['Hb', 'men 14 to 18, women 12 to 16 g/dL'], ['Hct', 'men 42 to 50%, women 37 to 47%'], ['RBC', '4.2 to 5.9 ×10¹²/L'], ['MCV', '80 to 98 fL'], ['MCH', '28 to 32 pg'], ['MCHC', '33 to 36 g/dL'], ['RDW', '9.0 to 14.5% (labs print 11.5 to 14.5)']],
    hi: ['High Hb, Hct or RBC: polycythemia (smoking, lung disease, altitude, EPO-making tumour, polycythemia vera) or dehydration', 'High MCV: B12 or folate deficiency, alcohol, liver disease, hypothyroidism, drugs (hydroxyurea, methotrexate), reticulocytosis', 'High RDW: mixed sizes (early iron deficiency, mixed deficiency, transfusion)'],
    lo: ['Low MCV: iron deficiency, thalassemia, anemia of chronic disease (some)', 'Normal MCV with low Hb: acute blood loss, hemolysis, chronic disease, kidney disease, marrow failure', 'Low Hb: anemia; use MCV and reticulocytes to find the type'],
    cf: [['Reticulocyte count', 'Marrow response: hemolysis or loss versus underproduction'], ['Iron studies, ferritin', 'Iron deficiency versus thalassemia and chronic disease'], ['B12 and folate', 'Macrocytic anemia'], ['Hb electrophoresis', 'Thalassemia and hemoglobin variants'], ['Blood film, LDH, haptoglobin', 'Hemolysis and abnormal cells']],
    tip: 'Mentzer index (MCV ÷ RBC): below 13 suggests thalassemia; above 13, iron deficiency. A normal MCV can hide iron plus B12 deficiency.'
  });

  add('wbc-differential', {
    what: 'WBC count, differential and blood film: how many white cells there are, which kinds, and what they look like.',
    where: 'EDTA whole blood: analyzer count plus a stained film for the differential.',
    made: 'The marrow makes neutrophils (circulate 6 to 10 hours), eosinophils, basophils, monocytes and lymphocytes from stem cells.',
    rT: 'Normal adult differential',
    rt: [['Neutrophils', '50 to 70% (absolute 2,000 to 8,250/µL), bands 0 to 5%'], ['Lymphocytes', '30 to 45% (1,200 to 4,950/µL)'], ['Monocytes', '0 to 6% (up to 660/µL)'], ['Eosinophils', '0 to 3% (up to 330/µL)'], ['Basophils', '0 to 1% (up to 110/µL)']],
    rN: 'Always judge absolute counts, not percentages.',
    hi: ['Neutrophilia: bacterial infection, inflammation, steroids, stress; with bands or toxic changes (left shift); leukemia if all stages are seen (CML)', 'Lymphocytosis: viral infection, pertussis, chronic lymphocytic leukemia', 'Eosinophilia (above 0.5 ×10⁹/L): allergy, parasites, drugs', 'Monocytosis (above 1.0): tuberculosis, endocarditis, recovery; basophilia (above 0.1): myeloproliferative disease'],
    lo: ['Neutropenia (below 1.5 ×10⁹/L; severe below 0.5): drugs, viral infection, marrow failure, B12 or folate lack, sepsis', 'Lymphopenia: HIV, steroids, chemotherapy, severe illness', 'Pancytopenia: marrow failure, leukemia, hypersplenism'],
    cf: [['Blood film review', 'Blasts, atypical lymphocytes, parasites, toxic changes'], ['CRP, procalcitonin', 'Bacterial infection'], ['Flow cytometry, bone marrow', 'Leukemia and marrow failure'], ['CD4 count, HIV test', 'Low lymphocytes with infections']],
    tip: 'A 60% lymphocyte share with a very low WBC can still be a low absolute lymphocyte count.'
  });

  add('esr-retic', {
    what: 'ESR and reticulocyte count: ESR is a slow marker of inflammation; reticulocytes show how hard the marrow is making red cells.',
    where: 'EDTA blood (ESR also in citrate); reticulocytes counted after supravital stain or by analyzer.',
    made: 'Fibrinogen and globulins make red cells stack (rouleaux) and fall faster. Reticulocytes are young red cells with leftover RNA, released from the marrow.',
    rt: [['Reticulocytes', '0.5 to 1.5% (absolute 25 to 100 ×10⁹/L)'], ['ESR', 'Westergren; upper limit men about age ÷ 2, women (age + 10) ÷ 2 mm/h'], ['Retic rise after treatment', 'starts in 3 to 5 days']],
    hi: ['High reticulocytes: blood loss, hemolysis, response to iron, B12 or folate', 'High ESR: infection, inflammation, myeloma, anemia, pregnancy, older age', 'ESR above 100 mm/h: infection, cancer, giant cell arteritis'],
    lo: ['Low reticulocytes with anemia: underproduction (iron, B12, folate lack, marrow failure, kidney disease)', 'RPI below 2: inadequate marrow response', 'Low ESR: polycythemia, sickle cells, very high WBC'],
    cf: [['RPI (retic % ÷ maturation factor)', 'Above 2 to 3 = good response; below 2 = underproduction'], ['Iron, B12, folate', 'Cause of low retic response'], ['LDH, haptoglobin', 'Hemolysis behind a high retic count'], ['CRP', 'Faster marker of inflammation than ESR']],
    tip: 'Test ESR within about 4 hours at room temperature (24 hours at 4 °C); a tilted tube or bubbles raises it.'
  });

  add('temp-fluid-regulation', {
    what: 'Blood, temperature and fluid regulation: the body keeps temperature, osmolality and volume in narrow limits, and lab results show when it fails.',
    where: 'The hypothalamus (thermostat and osmoreceptors), kidneys and blood vessels.',
    made: 'Osmoreceptors sense a rise of only 1 to 2% in osmolality and release ADH. The kidney keeps water; sweating and skin blood flow control heat.',
    rt: [['Core temperature', 'about 37 °C'], ['Serum osmolality', '275 to 295 mOsm/kg'], ['Sodium', '136 to 145 mmol/L'], ['Plasma', 'about 90% water']],
    hi: ['Heat stroke (core above about 40 °C with brain dysfunction): rhabdomyolysis, high CK, potassium and creatinine', 'Dehydration: high sodium, high osmolality, high urea and hematocrit', 'High ADH (SIADH): low sodium with concentrated urine'],
    lo: ['Hypothermia: slow enzymes, low heart rate, clotting problems', 'Overhydration or low ADH effect: low sodium, dilute urine', 'Low blood volume: low blood pressure, high renin and aldosterone'],
    cf: [['Serum and urine osmolality, urine sodium', 'Cause of sodium disorders'], ['CK, creatinine, potassium', 'Muscle breakdown after heat injury'], ['Blood gas and lactate', 'Acid-base effect of shock or fever'], ['Water deprivation test', 'Diabetes insipidus']],
    tip: 'Sodium follows water: abnormal sodium is a water-balance problem before it is a salt problem.'
  });

  /* ---------- Red cells, hemoglobin and hemolysis ---------- */
  add('hemolysis-types', {
    what: 'Hemolysis in the patient versus in the tube. True (in vivo) hemolysis is a disease; in-tube (in vitro) hemolysis is a sample fault.',
    where: 'Seen as pink or red serum or plasma; confirmed by markers such as LDH, haptoglobin, bilirubin and a blood film.',
    made: 'Red cells burst and release Hb, LDH, potassium and AST. In the body, haptoglobin binds free Hb and the liver clears the complex.',
    wT: 'Where it is seen', mT: 'What happens',
    rT: 'Telling the two apart',
    rt: [['In the patient', 'low haptoglobin, high LDH and indirect bilirubin, high reticulocytes, abnormal film'], ['In the tube', 'normal haptoglobin, normal bilirubin, other tubes not hemolyzed'], ['Intravascular', 'free Hb in plasma and urine, hemosiderinuria'], ['Extravascular', 'spleen removes cells; spherocytes, high bilirubin']],
    hi: ['True hemolysis: autoimmune, G6PD deficiency, sickle cell, spherocytosis, mechanical valve, transfusion reaction, malaria', 'In-tube hemolysis falsely raises K, AST, LDH, Mg and phosphate', 'Schistocytes: mechanical valve or microangiopathy (TTP, DIC)'],
    lo: ['Haptoglobin low: hemolysis (also liver failure)', 'Hb low with high reticulocytes: hemolysis or blood loss'],
    cf: [['DAT (direct Coombs)', 'Autoimmune versus non-immune hemolysis'], ['Blood film', 'Spherocytes, schistocytes, bite cells, sickle cells, parasites'], ['LDH, haptoglobin, bilirubin, retic', 'Confirm true hemolysis'], ['New sample', 'Excludes in-tube hemolysis']],
    tip: 'If only one tube is pink and the haptoglobin is normal, think collection fault, not disease.'
  });

  add('haptoglobin-ldh', {
    what: 'Hemolysis markers: haptoglobin, LDH, bilirubin and free hemoglobin. A fall in haptoglobin and a rise in LDH point to red-cell destruction.',
    where: 'Serum. Haptoglobin is an alpha-2 globulin from the liver; LDH is in red cells, heart, liver and muscle.',
    made: 'Free Hb from burst red cells is bound by haptoglobin and the complex is cleared in minutes, so haptoglobin falls fast in hemolysis.',
    r: ['ldh'],
    rt: [['Haptoglobin', 'about 83 to 267 mg/dL (varies by lab)']],
    hi: ['LDH high: hemolysis, megaloblastic anemia, heart or muscle injury, liver disease, tumours, in-tube hemolysis', 'Haptoglobin high: inflammation (acute-phase), tumours, steroids, obstructive liver disease', 'Indirect bilirubin high: hemolysis'],
    lo: ['Haptoglobin low: hemolysis (intravascular first), liver failure, congenital absence', 'Haptoglobin used up: severe or repeated hemolysis'],
    cf: [['Reticulocyte count and film', 'Marrow response and cell shape'], ['DAT', 'Immune hemolysis'], ['Urine hemosiderin, free Hb', 'Intravascular hemolysis'], ['G6PD, hemoglobin electrophoresis', 'Inherited causes']],
    tip: 'Haptoglobin is an acute-phase protein: a normal value can hide mild hemolysis during inflammation.'
  });

  add('hemoglobin-structure', {
    what: 'Hemoglobin: structure, methemoglobin and variants. Hb carries oxygen on four globin chains, each with one heme iron.',
    where: 'Inside red cells; measured by CBC, electrophoresis or HPLC, and co-oximetry for abnormal forms.',
    made: 'Marrow builds heme (iron ring) and globin chains. Chromosome 16 makes alpha chains; chromosome 11 makes beta, delta and gamma.',
    rT: 'Normal and variant hemoglobins',
    rt: [['HbA (α2β2)', 'about 96 to 98% of adult Hb'], ['HbA2 (α2δ2)', 'about 1.5 to 3.5%'], ['HbF (α2γ2)', 'under 1% in adults'], ['MCH', 'about 30 pg Hb per cell']],
    hi: ['HbA2 above about 3.5%: beta-thalassemia trait', 'HbF raised: some thalassemias, hereditary persistence, after hydroxyurea', 'Methemoglobin high: nitrites, dapsone, benzocaine, G6PD or NADH-reductase problems', 'HbS (sickle) and HbC: abnormal beta chain'],
    lo: ['Low Hb: anemia', 'Low HbA2: iron deficiency (can hide beta-thalassemia trait)', 'Alpha-thalassemia: fewer alpha genes, small cells with normal HbA2'],
    cf: [['Hb electrophoresis or HPLC', 'Names HbS, HbC, HbA2 and HbF'], ['Co-oximetry', 'Methemoglobin and carboxyhemoglobin'], ['Solubility test (sickle screen)', 'HbS screen'], ['Iron studies', 'Treat iron deficiency first, then repeat HbA2']],
    tip: 'Methemoglobin: chocolate-brown blood, cyanosis that does not improve with oxygen, SpO₂ about 85%. Treat with methylene blue (not in G6PD deficiency).'
  });

  /* ---------- Hemostasis ---------- */
  add('aptt-pt', {
    what: 'PT/INR, aPTT and fibrinogen: the coagulation screen. PT tests the extrinsic and common pathways; aPTT the intrinsic and common pathways.',
    where: 'Light-blue (sodium citrate) tube, plasma, filled to the line (9 parts blood : 1 part citrate).',
    made: 'The liver makes the clotting factors. The analyzer warms plasma to 37 °C, adds reagent and detects the first fibrin strands.',
    r: ['pt', 'inr'],
    rt: [['aPTT', '25 to 35 s'], ['Fibrinogen (Clauss)', '200 to 400 mg/dL'], ['Thrombin time', 'about 14 to 19 s']],
    hi: ['Long PT: warfarin, vitamin K lack, liver disease, factor VII deficiency, DIC', 'Long aPTT: heparin, hemophilia A or B, factor XI or XII deficiency, lupus anticoagulant, von Willebrand disease', 'Both long: common pathway (X, V, II, fibrinogen), DIC, severe liver disease, high-dose heparin', 'Fault in the tube: under-filled tube, Hct above about 55%, heparin from a line, delay, clots'],
    lo: ['Short aPTT: high factor VIII or fibrinogen (inflammation, pregnancy) or a poor sample; not a clotting disease', 'High fibrinogen (above 400 mg/dL): inflammation, pregnancy, estrogen'],
    cf: [['Mixing study', 'Corrects = factor deficiency; does not correct = inhibitor (lupus anticoagulant, factor VIII inhibitor)'], ['Factor assays (VIII, IX, XI, XII)', 'Names the missing factor'], ['Vitamin K trial', 'Vitamin K deficiency versus liver disease'], ['Fibrinogen, D-dimer, platelets', 'DIC']],
    tip: 'Isolated long aPTT with a normal PT: heparin, hemophilia, XI or XII, lupus anticoagulant. Use the mixing study.'
  });

  add('d-dimer-platelets', {
    what: 'D-dimer, fibrinogen and platelet count: the markers of clot breakdown, clot protein and platelet supply.',
    where: 'D-dimer and fibrinogen in citrated plasma; platelet count in EDTA blood.',
    made: 'Plasmin cuts cross-linked fibrin into fragments that include D-dimer. Platelets are made by marrow megakaryocytes and live 7 to 10 days.',
    r: ['plt'],
    rt: [['D-dimer', 'below about 0.5 µg/mL FEU; over 50 years: age × 0.01'], ['Fibrinogen', '200 to 400 mg/dL (ABIM)'], ['Platelet bleeding risk', 'below 50: procedures; below 20: spontaneous; below 10: prophylaxis']],
    hi: ['D-dimer high: DVT, PE, DIC, surgery, trauma, pregnancy, cancer, infection, older age', 'Platelets above 450: reactive (infection, iron deficiency, bleeding, splenectomy) or essential thrombocythemia', 'Fibrinogen high: inflammation, pregnancy'],
    lo: ['Platelets low: first exclude clumping (false count); true causes are less production, more destruction (ITP, TTP, HIT, DIC), spleen or dilution', 'Fibrinogen low: DIC, liver failure, thrombolysis', 'DIC: low platelets, low fibrinogen, high D-dimer, long PT and aPTT'],
    cf: [['Repeat count in citrate and blood film', 'Excludes platelet clumping'], ['4Ts score, PF4 antibody', 'HIT (platelets fall over 50% on days 5 to 10 of heparin)'], ['ADAMTS13 activity (below 10%)', 'TTP'], ['Imaging (CT pulmonary angiogram, leg ultrasound)', 'Confirms DVT or PE after a high D-dimer']],
    tip: 'A negative D-dimer with low clinical probability rules out DVT or PE. A positive one proves nothing by itself.'
  });

  add('platelets-primary', {
    what: 'Platelets and primary hemostasis: the first plug that stops bleeding. Platelets stick (vWF), activate, and clump.',
    where: 'Platelets are 2 to 3 µm cell fragments made by megakaryocytes in marrow; function is tested in citrated blood.',
    made: 'Injury exposes collagen; vWF anchors platelets; they release ADP and make thromboxane A2 (via COX-1), and fibrinogen links them into a plug.',
    r: ['plt'],
    rt: [['Platelet life', '7 to 10 days'], ['Aspirin effect', 'blocks COX-1 for the platelet’s life']],
    hi: ['High count: reactive thrombocytosis or essential thrombocythemia', 'Prolonged closure time (PFA-100): vWD, aspirin, platelet function defect', 'Large platelets: ITP, inherited giant platelet disease'],
    lo: ['Low count: marrow failure, drugs, ITP, TTP, HIT, DIC, hypersplenism', 'Mucosal bleeding (nose, gums, skin) with a normal PT and aPTT: platelet or vWF problem', 'Defective aggregation: aspirin, uremia, Glanzmann, Bernard-Soulier'],
    cf: [['Platelet count and film', 'Count, size, clumping'], ['PFA-100 or aggregation studies', 'Platelet function'], ['vWF antigen and activity', 'von Willebrand disease'], ['Bone marrow', 'Production fault']],
    tip: 'Platelet bleeding is mucosal and skin (petechiae); factor bleeding is deep (joints, muscle).'
  });

  add('clotting-factors', {
    what: 'Clotting factors and the cascade: the proteins that build a fibrin clot after the platelet plug.',
    where: 'Made in the liver (most need vitamin K: II, VII, IX, X); circulate in plasma.',
    made: 'Intrinsic (XII, XI, IX, VIII), extrinsic (VII, tissue factor) and common (X, V, II, I) pathways converge on thrombin, which makes fibrin.',
    rT: 'Half-lives and hemophilia',
    rt: [['Factor VII', 'about 6 h (shortest: PT lengthens first on warfarin)'], ['Factor VIII', 'about 12 h'], ['Factor IX / X / II', 'about 24 / 40 / 60 h'], ['Hemophilia severity', 'below 1% severe; 1 to 5% moderate; 5 to 40% mild']],
    hi: ['Raised factor VIII or fibrinogen: inflammation, pregnancy (short aPTT; clot risk)', 'Prolonged PT or aPTT: factor lack or inhibitor'],
    lo: ['Factor VIII deficiency: hemophilia A (X-linked); factor IX: hemophilia B', 'Vitamin K lack or warfarin: II, VII, IX, X low', 'Liver disease: all factors made by the liver fall, factor VIII often normal', 'Von Willebrand disease: low vWF and factor VIII'],
    cf: [['PT and aPTT, mixing study', 'Which pathway, deficiency or inhibitor'], ['Factor assays', 'Name the factor and the level'], ['vWF antigen and activity', 'von Willebrand disease'], ['Bethesda assay', 'Titer of a factor VIII inhibitor']],
    tip: 'Hemophilia: long aPTT, normal PT, normal platelets, deep-tissue bleeding.'
  });

  add('clotting-brakes', {
    what: 'Clotting brakes and fibrinolysis: antithrombin, protein C and S, and plasmin stop clots from spreading and dissolve them.',
    where: 'Plasma; made by the liver and by vessel-wall cells.',
    made: 'Activated protein C (with protein S) switches off factors Va and VIIIa; antithrombin blocks thrombin and Xa; plasmin digests fibrin into D-dimer.',
    rT: 'Half-lives and key points',
    rt: [['Protein C', 'about 8 h (falls first on warfarin: skin necrosis risk)'], ['Protein S', 'about 2 days'], ['Antithrombin', 'about 2 to 3 days (needed for heparin to work)'], ['D-dimer', 'above about 0.5 µg/mL FEU: clot made and broken down']],
    hi: ['High D-dimer: thrombosis, DIC, surgery, pregnancy, cancer, infection', 'High PAI-1: too little fibrinolysis, clot tendency'],
    lo: ['Low antithrombin, protein C or S: venous clot tendency', 'Factor V Leiden: factor V resists activated protein C (venous clots)', 'Excess fibrinolysis (DIC, liver disease, thrombolytics): bleeding with high D-dimer and low fibrinogen'],
    cf: [['APC resistance and factor V Leiden PCR', 'Factor V Leiden'], ['Antithrombin, protein C and S activity', 'Deficiencies (not while on heparin or warfarin or in acute clot)'], ['D-dimer, fibrinogen', 'Fibrinolysis activity'], ['Thrombophilia panel', 'See the thrombophilia card']],
    tip: 'Do not test protein C, S or antithrombin during an acute clot or on anticoagulants: results mislead.'
  });

  add('thrombophilia', {
    what: 'Thrombophilia and lupus anticoagulant: tests for inherited or acquired tendency to form clots.',
    where: 'Citrated plasma and serum; genetic tests on EDTA blood.',
    made: 'Loss of a natural brake (protein C, S, antithrombin), a resistant factor (factor V Leiden), more prothrombin (G20210A), or antiphospholipid antibodies.',
    rT: 'What is tested',
    rt: [['Factor V Leiden', 'APC resistance or PCR'], ['Prothrombin G20210A', 'PCR'], ['Protein C, S, antithrombin', 'activity assays'], ['Antiphospholipid syndrome', 'lupus anticoagulant, anticardiolipin, anti-β2 glycoprotein I; positive twice 12 weeks apart']],
    hi: ['Antiphospholipid antibodies on two tests at least 12 weeks apart with a clot or pregnancy loss: APS', 'All three antibodies positive: highest clot risk', 'Raised factor VIII, fibrinogen or prothrombin: added risk'],
    lo: ['Low protein C or S or antithrombin: inherited or acquired (liver disease, warfarin, acute clot)', 'Lupus anticoagulant prolongs the aPTT but causes clots, not bleeding'],
    cf: [['Mixing study, dRVVT, silica clotting time', 'Lupus anticoagulant'], ['Anticardiolipin and anti-β2GPI (ELISA)', 'Antiphospholipid syndrome'], ['Repeat at 12 weeks', 'Persistence required for APS'], ['Factor V Leiden PCR, prothrombin PCR', 'Inherited gene changes']],
    tip: 'Testing at the wrong time (acute clot, heparin, warfarin) gives false results: choose the timing first.'
  });

  add('bleeding-time', {
    what: 'Bleeding time: a skin-cut test of primary hemostasis. Mostly replaced by platelet count, PFA-100, aggregation tests and vWF assays.',
    where: 'The forearm (Ivy method) or the earlobe (Duke).',
    made: 'Ivy: cuff at 40 mmHg, a standard cut, blot every 30 seconds until bleeding stops.',
    wT: 'Where it is done', mT: 'How it is done',
    rt: [['Ivy method', 'about 2 to 9 minutes by method'], ['Duke method', 'about 1 to 3 minutes']],
    hi: ['Long time: low platelets, platelet function defects, von Willebrand disease', 'Aspirin: long for about a week (blocks COX-1 for the platelet’s life)', 'Uremia, some drugs (NSAIDs, clopidogrel)'],
    lo: ['Short or normal time does not rule out a bleeding disorder', 'Not a useful screen before surgery'],
    cf: [['Platelet count and film', 'Count and size first'], ['PFA-100 closure time', 'Platelet function and vWD screen'], ['Platelet aggregation', 'Function defects'], ['vWF antigen and activity', 'von Willebrand disease']],
    tip: 'It is rarely done today. A long bleeding time points to platelets or vWF, not clotting factors.'
  });

  /* ---------- Blood bank ---------- */
  add('abo-rh', {
    what: 'ABO and Rh typing: finding a person’s blood group by their red cell antigens (forward type) and plasma antibodies (reverse type).',
    where: 'EDTA (or serum) blood: red cells for forward typing, plasma or serum for reverse typing.',
    made: 'Red cells carry A, B or D antigens. People make anti-A or anti-B against the antigens they lack; anti-D is made only after exposure.',
    wT: 'Where it is done', mT: 'How it works',
    rT: 'Pattern',
    rt: [['Group O', 'no A or B antigen; anti-A and anti-B in plasma'], ['Group AB', 'both antigens; no anti-A or anti-B'], ['Rh D positive / negative', 'D antigen present / absent'], ['Reverse typing', 'not used under about 4 months of age']],
    rN: 'Forward and reverse typing must agree; if they do not, find out why before issuing blood.',
    hi: ['Forward and reverse disagree (ABO discrepancy): weak or missing antibodies (newborn, elderly, immunosuppressed), cold agglutinins, rouleaux, subgroup A2, recent transfusion', 'Rh D positive mother-baby difference: risk to Rh D negative mothers'],
    lo: ['Weak or missing reverse reactions: newborn, hypogammaglobulinemia', 'Missing expected agglutination: weak A or B subgroup'],
    cf: [['Repeat with washed cells', 'Rouleaux and cold-reacting antibodies'], ['Antibody screen and DAT', 'Unexpected antibody or coated cells'], ['Weak D test', 'Rh D weak variants'], ['Rh immune globulin', 'Rh D negative mothers at about 28 weeks and within 72 h of delivery of an Rh D positive baby']],
    tip: 'An ABO discrepancy is resolved before blood is issued; give group O red cells in an emergency.'
  });

  add('crossmatch', {
    what: 'Antibody screen, DAT and crossmatch: tests that make sure donor blood will not be attacked by the patient’s antibodies.',
    where: 'Patient serum or plasma against screening cells and donor red cells; DAT on patient red cells.',
    made: 'Serum is incubated with red cells at 37 °C; IgG antibodies then need antihuman globulin (AHG) to bridge cells so agglutination is seen.',
    wT: 'Where it is done', mT: 'How it works',
    rT: 'Test, question, positive result',
    rt: [['Antibody screen', 'unexpected antibodies in patient serum'], ['DAT (direct Coombs)', 'antibody or complement on the patient’s cells'], ['Crossmatch', 'donor cells + patient serum; incompatible if it agglutinates or hemolyzes']],
    rN: 'Antibodies can fall below detection over months, so a later transfusion may cause a delayed reaction in 3 to 14 days.',
    hi: ['Positive antibody screen: run a panel (about 10 cells) to name the antibody', 'Positive DAT: autoimmune hemolysis, drug, hemolytic disease of the newborn, delayed transfusion reaction', 'Incompatible crossmatch: pick another unit, antigen-negative'],
    lo: ['Negative screen: electronic or immediate-spin crossmatch may be used', 'Antibody below detection: delayed reaction possible, so check history'],
    cf: [['Antibody panel', 'Names the antibody'], ['Antigen typing of donor units', 'Finds compatible units'], ['Eluate', 'Identifies antibody on cells (positive DAT)'], ['Transfusion reaction work-up', 'Clerical check, DAT, hemolysis markers']],
    tip: 'Positive antibody screen: do not issue blood until the antibody is identified and antigen-negative units are found.'
  });

  /* ---------- Immunology ---------- */
  add('immunoglobulins', {
    what: 'Immunoglobulins: IgG, IgA, IgM, IgE and IgD, measured with SPEP and immunofixation to find deficiencies or a monoclonal band.',
    where: 'Serum. Plasma cells in marrow and gut lining make antibodies.',
    made: 'B cell meets antigen with T helper help and becomes a plasma cell. Memory hook: GAMED.',
    rT: 'Adult levels and half-lives',
    rt: [['IgG', '800 to 1,500 mg/dL; half-life about 21 days; crosses the placenta'], ['IgA', '90 to 325 mg/dL; secretions (gut, airways)'], ['IgM', '45 to 150 mg/dL; pentamer; first in infection'], ['SPEP bands', 'gamma 0.7 to 1.7 g/dL (ABIM)']],
    hi: ['Polyclonal rise: chronic infection, liver disease, autoimmune disease', 'Monoclonal spike (M-protein): myeloma, MGUS, Waldenström (IgM)', 'High IgE: allergy, parasites'],
    lo: ['Low IgG, IgA and IgM: CVID, XLA, or secondary (protein loss, chemotherapy)', 'Isolated IgA deficiency: most common; risk of anaphylaxis to IgA in blood products', 'Low gamma band on SPEP: hypogammaglobulinemia'],
    cf: [['Serum protein electrophoresis', 'Finds a spike or low gamma band'], ['Immunofixation', 'Names the monoclonal heavy and light chain'], ['Free light chains, urine protein electrophoresis', 'Myeloma work-up'], ['CD19 B cell count, vaccine titers', 'XLA and CVID']],
    tip: 'A spike on SPEP needs immunofixation to say which immunoglobulin it is.'
  });

  add('complement', {
    what: 'Complement: C3, C4 and CH50. A cascade of plasma proteins that coats microbes, calls inflammation and punches holes (membrane attack complex).',
    where: 'Serum, mostly made in the liver.',
    made: 'Classical (C1q, C1r, C1s, C4, C2), alternative and lectin pathways all converge on C3 and the C5 to C9 membrane attack complex.',
    rt: [['C3', 'about 90 to 180 mg/dL'], ['C4', 'about 10 to 40 mg/dL'], ['CH50', 'total classical pathway activity (lab-specific range)']],
    hi: ['High C3 and C4: acute-phase proteins in inflammation, infection', 'Normal levels in a patient with active disease do not rule it out'],
    lo: ['Low C3 and C4: lupus flare, immune-complex disease, cryoglobulinemia', 'Low C3 with normal C4: post-strep glomerulonephritis, membranoproliferative GN', 'Low C4 with normal C3: hereditary angioedema (C1 inhibitor deficiency)', 'Low CH50: classical pathway deficiency (C1 to C9), recurrent Neisseria infections'],
    cf: [['C1 inhibitor level and function', 'Hereditary angioedema'], ['Anti-dsDNA, ANA', 'Lupus behind low C3 and C4'], ['AH50', 'Alternative pathway'], ['Anti-streptolysin O / anti-DNase B', 'Post-strep glomerulonephritis']],
    tip: 'Low C4 alone with swelling attacks: hereditary angioedema. Low C3 after a sore throat: post-strep nephritis.'
  });

  add('lymphocytes', {
    what: 'B, T and NK cells and plasma cells: the lymphocyte subsets counted by flow cytometry to judge immunity.',
    where: 'EDTA whole blood for flow cytometry; cells live in blood, lymph nodes, spleen and marrow.',
    made: 'Marrow stem cells make B and NK cells; T cells mature in the thymus. Interleukin-7 supports early T and B cells.',
    rT: 'Markers and reference',
    rt: [['Lymphocytes', '30 to 45% of WBC; absolute 1.2 to 4.95 ×10⁹/L'], ['T helper cells', 'CD3, CD4'], ['T cytotoxic cells', 'CD3, CD8'], ['B cells', 'CD19 / CD20'], ['NK cells', 'CD16 / CD56'], ['Plasma cells', 'CD138']],
    hi: ['Lymphocytosis: viral infection, pertussis, CLL, lymphoma', 'High CD8: viral infections (EBV, CMV)', 'High plasma cells: myeloma'],
    lo: ['Low CD4: HIV (below 200 is AIDS-range), steroids, immune deficiency', 'Low B cells with low immunoglobulins: XLA, CVID', 'Low T cells: severe combined immunodeficiency (SCID), DiGeorge syndrome'],
    cf: [['CD4 count, CD4:CD8 ratio, HIV test and viral load', 'HIV and immune status'], ['Immunoglobulins', 'Antibody deficiency'], ['Flow cytometry of blood and marrow', 'Leukemia and lymphoma'], ['Blood film', 'Atypical lymphocytes (EBV), smudge cells (CLL)']],
    tip: 'CD4 below 200 per µL means a high risk of opportunistic infection.'
  });
})();
