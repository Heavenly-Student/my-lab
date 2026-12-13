/* Relationships for hemostasis, and for lipids with cardiac and pancreatic markers (format: see relations.js).
   Facts are standard teaching consistent with the linked tests. Compare cells are HTML: write "below"/"above", not raw angle brackets. */
Lab.addRelations([
/* ---------- Hemostasis ---------- */
{
 id: 'bleeding-workup', kind: 'differentiator', title: 'Bleeding work-up: platelet count, PT, aPTT and fibrinogen together',
 summary: 'Four first-line results sort almost every bleeding problem into platelets, a factor pathway, consumption or the liver before any special test is ordered.',
 tests: [
  { id: 'd-dimer-platelets', focus: 'Platelet count, fibrinogen and D-dimer' },
  { id: 'aptt-pt', focus: 'Which pathway is prolonged' },
  { id: 'clotting-factors', focus: 'Which factor sits where; factor assays' },
  { id: 'platelets-primary', focus: 'Platelet function and von Willebrand factor' }
 ],
 why: [
  { t: 'Bleeding pattern', s: 'mucosal or deep (joints, muscle)', c: 'w' },
  { t: 'Platelet count and film', s: 'number and look', c: 'b' },
  { t: 'PT and aPTT', s: 'which pathway', c: 'h' },
  { t: 'Fibrinogen and D-dimer', s: 'consumption?', c: 'h' },
  { t: 'Targeted test', s: 'factor assay, vWF, mixing study', c: 'b' }
 ],
 whyText: '<p>Start with the bleeding itself: skin and mucosal bleeding (nosebleeds, gums, heavy periods, bruising) points to platelets or von Willebrand factor; deep bleeding into joints and muscles points to a factor deficiency. Then read the count, PT, aPTT and fibrinogen together. If all four are normal and the history is convincing, think of von Willebrand disease, a platelet function disorder or factor XIII deficiency, which the screen misses.</p>',
 compare: [
  ['ITP', 'Platelets low (often very low), large on the film; fibrinogen normal', 'PT and aPTT normal', 'Factors normal', 'Mucosal bleeding, petechiae; diagnosis of exclusion'],
  ['Von Willebrand disease', 'Platelet count normal (low in type 2B)', 'PT normal; aPTT normal or prolonged if factor VIII is low', 'Factor VIII may be low (vWF carries it)', 'vWF antigen and ristocetin cofactor activity low; mucosal bleeding'],
  ['Hemophilia A or B', 'Platelets normal', 'PT normal, aPTT prolonged and corrects on mixing', 'Factor VIII (A) or IX (B) low', 'Platelet function normal; joint and muscle bleeds'],
  ['Warfarin or vitamin K deficiency', 'Platelets normal', 'PT/INR prolonged first; aPTT prolonged later', 'II, VII, IX, X low; V normal', 'Normal'],
  ['Liver disease', 'Platelets low (spleen sequestration); fibrinogen low when severe', 'PT prolonged, aPTT prolonged later', 'Most factors low, factor V low, factor VIII normal or high', 'Function may be reduced'],
  ['DIC', 'Platelets low, fibrinogen low, D-dimer very high', 'PT and aPTT prolonged', 'Factors consumed, including VIII and V', 'Schistocytes may be seen'],
  ['Aspirin or clopidogrel', 'Count normal', 'PT and aPTT normal', 'Normal', 'Function reduced (COX-1 or P2Y12 blocked)'],
  ['Factor XIII deficiency', 'Normal', 'PT and aPTT normal', 'Factor XIII low (clot forms but is not cross-linked)', 'Normal; delayed bleeding, umbilical stump bleeding']
 ],
 patterns: [
  ['Mucosal bleeding with normal count, PT and aPTT', 'Von Willebrand disease or platelet function disorder: test vWF antigen, activity and factor VIII'],
  ['Joint bleeds in a boy, isolated long aPTT that corrects on mixing', 'Hemophilia A or B: measure factors VIII and IX'],
  ['Low platelets alone, normal PT, aPTT and fibrinogen, well patient', 'ITP once the film excludes clumping, TTP and leukemia'],
  ['Low platelets, long PT and aPTT, low fibrinogen, very high D-dimer', 'DIC'],
  ['Long PT, low factor V, normal factor VIII', 'Liver disease rather than vitamin K deficiency or DIC'],
  ['Delayed bleeding after surgery with a completely normal screen', 'Factor XIII deficiency, mild vWD or a platelet function defect']
 ],
 traps: [
  'A low platelet count may be EDTA clumping: look at the film and repeat in a citrate tube before calling thrombocytopenia.',
  'A normal PT and aPTT do not exclude a bleeding disorder: vWD, platelet function defects and factor XIII deficiency all pass the screen.',
  'Von Willebrand factor rises with stress, pregnancy, estrogen and inflammation, so one normal result does not exclude mild vWD; repeat if the history is strong.',
  'An under-filled citrate tube has too much anticoagulant for the plasma and falsely prolongs PT and aPTT; a high hematocrit (above about 55%) does the same.'
 ],
 questions: [
  { level: 'scenario', q: 'A 19-year-old woman has heavy periods and nosebleeds since childhood. Platelets 240 ×10⁹/L, PT normal, aPTT 38 s (slightly long). What is the likely diagnosis and next test?', a: 'Von Willebrand disease: mucosal bleeding with a normal count and a mildly long aPTT from low factor VIII. Test vWF antigen, vWF activity (ristocetin cofactor) and factor VIII, repeating if normal because stress and estrogen raise vWF.' },
  { level: 'tricky', q: 'How do factor V and factor VIII help separate liver disease, vitamin K deficiency and DIC when the PT is long?', a: 'Factor V is not vitamin K dependent, so it stays normal in vitamin K deficiency but falls in liver disease and DIC. Factor VIII is made mainly outside the liver, so it is normal or high in liver disease but consumed (low) in DIC.' },
  { level: 'recall', q: 'Which bleeding disorders can have a completely normal platelet count, PT and aPTT?', a: 'Von Willebrand disease (mild), platelet function disorders (including aspirin and clopidogrel), factor XIII deficiency and vascular causes such as scurvy or Ehlers-Danlos.' }
 ],
 related: ['prolonged-aptt-mixing', 'consumption-thrombocytopenia', 'vitamin-k-warfarin']
},
{
 id: 'prolonged-aptt-mixing', kind: 'pattern', title: 'Isolated prolonged aPTT: mixing study, factor assays and lupus anticoagulant',
 summary: 'An isolated long aPTT can mean bleeding (factor deficiency or inhibitor), no symptoms at all (factor XII) or clotting (lupus anticoagulant). The mixing study is the fork.',
 tests: [
  { id: 'aptt-pt', focus: 'aPTT, thrombin time and the mixing study' },
  { id: 'clotting-factors', focus: 'Intrinsic factors VIII, IX, XI and XII' },
  { id: 'thrombophilia', focus: 'Lupus anticoagulant and antiphospholipid syndrome' }
 ],
 why: [
  { t: 'Isolated long aPTT', s: 'PT normal', c: 'w' },
  { t: 'Exclude heparin', s: 'thrombin time, history, line sample', c: 'b' },
  { t: 'Mix 1:1 with normal plasma', s: 'immediate and after incubation', c: 'h' },
  { t: 'Corrects: factor deficiency', s: 'assay VIII, IX, XI, XII', c: 'b' },
  { t: 'Does not correct: inhibitor', s: 'lupus anticoagulant or factor VIII inhibitor', c: 'w' }
 ],
 whyText: '<p>Normal plasma has about 100% of every factor, so a 1:1 mix gives at least 50%, which is enough to normalize the aPTT if a factor is simply missing. If an inhibitor is present it blocks the normal plasma too, and the aPTT stays long. Lupus anticoagulant acts at once; an acquired factor VIII inhibitor is time and temperature dependent, so the mix may correct at first and prolong again after 1 to 2 hours at 37 °C.</p>',
 compare: [
  ['Hemophilia A or B', 'Long; mix corrects; thrombin time normal', 'Factor VIII (A) or IX (B) low', 'Lupus anticoagulant negative; bleeding, not clotting'],
  ['Factor XI deficiency', 'Long; mix corrects', 'Factor XI low', 'Negative; bleeding variable, often after surgery'],
  ['Factor XII deficiency', 'Long, often very long; mix corrects', 'Factor XII low', 'Negative; no bleeding, so surgery need not be delayed'],
  ['Heparin contamination or therapy', 'Long; mix may not correct; thrombin time long', 'Factors normal (falsely low on clotting assays)', 'Can give a false positive lupus test'],
  ['Lupus anticoagulant', 'Long; mix does not correct (immediate)', 'Several intrinsic factors appear low and rise on dilution', 'dRVVT and lupus-sensitive aPTT positive, corrected by excess phospholipid; thrombosis and pregnancy loss'],
  ['Acquired factor VIII inhibitor', 'Long; mix corrects at first, prolongs after incubation', 'Factor VIII very low; Bethesda assay measures the inhibitor', 'Negative; sudden severe bleeding in an older adult or after childbirth']
 ],
 patterns: [
  ['Long aPTT, mix corrects, no bleeding history', 'Factor XII deficiency (or a mild contact factor defect)'],
  ['Long aPTT, mix does not correct, recurrent miscarriage or thrombosis', 'Lupus anticoagulant: confirm with dRVVT and repeat after 12 weeks'],
  ['Long aPTT, long thrombin time, normal reptilase time', 'Heparin in the sample'],
  ['New large bruises in an older adult, long aPTT that prolongs again after incubation', 'Acquired factor VIII inhibitor (acquired hemophilia)'],
  ['Long aPTT that corrects, boy with a hemarthrosis', 'Hemophilia A or B']
 ],
 traps: [
  'Samples drawn from a heparinized line often show a long aPTT and thrombin time: recollect by venipuncture before investigating.',
  'A weak lupus anticoagulant can correct on mixing, so a correcting mix does not completely exclude it; use two different assays (dRVVT and a lupus-sensitive aPTT).',
  'Lupus anticoagulant prolongs the clotting time in the tube but causes thrombosis in the patient; it is not a bleeding disorder.',
  'Heparin, DOACs and warfarin all interfere with lupus anticoagulant testing; record anticoagulant use on the request.'
 ],
 questions: [
  { level: 'scenario', q: 'A pre-operative patient has aPTT 68 s, normal PT and no bleeding history, even after a tonsillectomy. The 1:1 mix corrects. What is the most likely cause, and should surgery be delayed?', a: 'Factor XII deficiency: a very long aPTT that corrects on mixing with no bleeding. Confirm with a factor XII assay. Factor XII is not needed for hemostasis in the body, so surgery need not be delayed for it.' },
  { level: 'tricky', q: 'An 80-year-old man has new extensive bruising. aPTT is long, the immediate mix corrects, but after 2 hours at 37 °C the mix is long again. What does this show?', a: 'A time-dependent inhibitor, typical of an acquired factor VIII inhibitor (acquired hemophilia). Measure factor VIII (very low) and quantify the inhibitor with a Bethesda assay; it is a bleeding emergency.' },
  { level: 'recall', q: 'Why does a 1:1 mix with normal plasma correct the aPTT in a factor deficiency?', a: 'Normal plasma supplies about 100% of each factor, so the mix has at least 50%, which is enough for a normal aPTT. An inhibitor would block the added factor as well, so the aPTT stays long.' }
 ],
 related: ['bleeding-workup', 'thrombosis-testing']
},
{
 id: 'consumption-thrombocytopenia', kind: 'differentiator', title: 'Low platelets with clotting or hemolysis: DIC, TTP, HUS, HIT and HELLP',
 summary: 'When platelets fall in an ill patient, PT, aPTT, fibrinogen, D-dimer and the hemolysis screen separate consumption by clotting factors from microangiopathy and from immune causes.',
 tests: [
  { id: 'd-dimer-platelets', focus: 'Platelet count, fibrinogen and D-dimer' },
  { id: 'aptt-pt', focus: 'Are clotting factors being used up?' },
  { id: 'haptoglobin-ldh', focus: 'Is there hemolysis?' },
  { id: 'wbc-differential', focus: 'Blood film: schistocytes, clumps, large platelets' }
 ],
 why: [
  { t: 'Low platelets', s: 'confirm on the film', c: 'w' },
  { t: 'PT, aPTT, fibrinogen', s: 'factors consumed?', c: 'h' },
  { t: 'Hemolysis screen', s: 'LDH, haptoglobin, bilirubin', c: 'b' },
  { t: 'Film', s: 'schistocytes?', c: 'b' },
  { t: 'Specific test', s: 'ADAMTS13, PF4 antibody, stool STEC', c: 'h' }
 ],
 whyText: '<p>DIC uses up both platelets and clotting factors, so PT and aPTT lengthen and fibrinogen falls. TTP and HUS form platelet clumps in small vessels, shearing red cells (schistocytes and hemolysis) but leaving the clotting factors alone, so PT and aPTT stay normal. HIT is an antibody against heparin bound to platelet factor 4: platelets fall and the patient clots, without schistocytes. That one fork, normal or abnormal clotting times, splits the group.</p>',
 compare: [
  ['DIC (sepsis, trauma, obstetric, cancer)', 'Platelets low, fibrinogen low, D-dimer very high', 'PT and aPTT prolonged', 'Hemolysis mild or absent', 'Schistocytes may be present'],
  ['TTP', 'Platelets very low; fibrinogen normal; D-dimer normal or mildly raised', 'PT and aPTT normal', 'LDH high, haptoglobin low, indirect bilirubin high', 'Schistocytes; ADAMTS13 activity below 10%'],
  ['HUS (often STEC diarrhea in a child)', 'Platelets low', 'PT and aPTT normal', 'Hemolysis present; creatinine high (kidney injury)', 'Schistocytes; ADAMTS13 not severely low'],
  ['HIT', 'Platelets fall by more than half, usually 5 to 10 days after heparin starts; D-dimer often high (thrombosis)', 'Normal (aPTT long only from the heparin itself)', 'No hemolysis', 'No schistocytes; PF4 antibody and functional test'],
  ['HELLP (pregnancy)', 'Platelets low', 'Usually normal unless DIC develops', 'Hemolysis present; AST and ALT high', 'Schistocytes may be seen'],
  ['ITP', 'Platelets low, often very low; fibrinogen and D-dimer normal', 'Normal', 'No hemolysis', 'Large platelets; no schistocytes'],
  ['Pseudothrombocytopenia (EDTA clumping)', 'Low count only in EDTA', 'Normal', 'No hemolysis', 'Platelet clumps; count normal in citrate']
 ],
 patterns: [
  ['Low platelets, schistocytes, high LDH, normal PT and aPTT', 'TTP or HUS: send ADAMTS13 and start plasma exchange if TTP is likely'],
  ['Low platelets, long PT and aPTT, low fibrinogen, very high D-dimer, septic patient', 'DIC'],
  ['Platelets halve on day 7 of heparin with a new DVT', 'HIT: stop all heparin, use a non-heparin anticoagulant, send PF4 antibody'],
  ['Low platelets, hemolysis and acute kidney injury after bloody diarrhea in a child', 'STEC-associated HUS'],
  ['Pregnant woman with low platelets, hemolysis and high transaminases', 'HELLP syndrome'],
  ['Low platelets with clumps on the film and a well patient', 'EDTA pseudothrombocytopenia: recount in citrate']
 ],
 traps: [
  'In TTP, platelet transfusion is avoided unless there is life-threatening bleeding; plasma exchange is the urgent treatment.',
  'In HIT the danger is clotting, not bleeding: platelets are not usually given, and warfarin is not started until the count recovers (risk of limb gangrene).',
  'Fibrinogen is an acute-phase protein, so a normal fibrinogen in a septic patient can already be a fall; follow the trend.',
  'Do not take the clotting sample from a heparinized line: the long aPTT can look like DIC.'
 ],
 questions: [
  { level: 'scenario', q: 'A 34-year-old woman is confused with platelets 14 ×10⁹/L, Hb 8.1 g/dL, schistocytes, LDH 1,450 U/L, undetectable haptoglobin, and normal PT, aPTT and fibrinogen. What is the likely diagnosis and urgent step?', a: 'TTP: microangiopathic hemolysis and very low platelets with normal clotting times and fibrinogen. Send ADAMTS13 activity (expected below 10%) and start plasma exchange urgently without waiting for the result; avoid platelet transfusion unless bleeding is life-threatening.' },
  { level: 'tricky', q: 'Which single group of results best separates DIC from TTP?', a: 'The clotting tests: PT and aPTT prolonged with low fibrinogen in DIC, all normal in TTP. Both can have low platelets and schistocytes.' },
  { level: 'recall', q: 'When does HIT typically appear, and what does it cause?', a: 'Usually 5 to 10 days after starting heparin (sooner with recent heparin exposure), with a platelet fall of more than 50%. It causes thrombosis, not bleeding.' }
 ],
 related: ['bleeding-workup', 'thrombosis-testing', 'blood-without-rbc']
},
{
 id: 'vitamin-k-warfarin', kind: 'cause-effect', title: 'Vitamin K, warfarin, PT/INR and the protein C and S brakes',
 summary: 'Vitamin K makes four clotting factors and two brakes. Their different half-lives explain why the INR rises first, why warfarin can briefly clot, and why protein C and S cannot be tested on warfarin.',
 tests: [
  { id: 'vitamin-k', focus: 'Carboxylation of II, VII, IX, X and proteins C and S' },
  { id: 'pt-inr', focus: 'Most sensitive to factor VII; INR for warfarin' },
  { id: 'clotting-brakes', focus: 'Proteins C and S fall too' },
  { id: 'thrombophilia', focus: 'Warfarin skin necrosis; testing traps' }
 ],
 why: [
  { t: 'Warfarin blocks vitamin K recycling', s: 'new factors not carboxylated', c: 'w' },
  { t: 'Factor VII falls first', s: 'half-life about 6 h: INR rises', c: 'h' },
  { t: 'Protein C falls early too', s: 'brief clotting tendency', c: 'w' },
  { t: 'Prothrombin falls last', s: 'half-life about 2 to 3 days', c: 'h' },
  { t: 'Full effect after about 5 days', s: 'overlap with heparin', c: 'b' }
 ],
 whyText: '<p>Vitamin K is needed to add carboxyl groups to factors II, VII, IX and X and to proteins C and S, so they can bind calcium and phospholipid. Warfarin blocks vitamin K epoxide reductase. The INR rises within a day or two because factor VII has the shortest half-life, but real anticoagulation needs prothrombin to fall, which takes about 5 days. Protein C also has a short half-life, so in the first days the patient can be briefly more prone to clot; that is why heparin is overlapped.</p>',
 compare: [
  ['First 1 to 2 days of warfarin', 'Recycling blocked', 'INR rising (factor VII low)', 'Protein C falls early: brief clotting tendency', 'Skin necrosis risk if protein C deficient'],
  ['Stable warfarin', 'Recycling blocked', 'INR in target (usually 2 to 3)', 'Proteins C and S low (drug effect)', 'Protein C and S tests not interpretable'],
  ['Dietary or malabsorption vitamin K deficiency', 'Low (antibiotics, poor intake, cholestasis, newborn)', 'PT/INR long, corrects within about 6 to 24 h of IV vitamin K', 'Proteins C and S low', 'Not a thrombophilia'],
  ['Liver disease', 'Vitamin K present but the liver cannot make factors', 'PT/INR long; corrects poorly with vitamin K', 'Proteins C and S and antithrombin low', 'Clotting and bleeding risk are both altered'],
  ['Warfarin over-anticoagulation', 'Blocked', 'INR high (for example above 5)', 'Low', 'Reverse with vitamin K; add prothrombin complex concentrate if bleeding'],
  ['Inherited protein C deficiency starting warfarin', 'Normal', 'INR rising', 'Protein C falls to very low levels quickly', 'Warfarin-induced skin necrosis']
 ],
 patterns: [
  ['Long PT that corrects after IV vitamin K', 'Vitamin K deficiency rather than liver disease'],
  ['Long PT that does not correct with vitamin K, low albumin, low factor V', 'Liver synthetic failure'],
  ['Painful dark skin patches on day 3 of warfarin without heparin cover', 'Warfarin-induced skin necrosis (protein C deficiency)'],
  ['Low protein C and S in a patient on warfarin', 'Expected drug effect: retest at least 2 weeks after stopping, if testing is needed'],
  ['Newborn bleeding on day 2 to 7 with long PT', 'Vitamin K deficiency bleeding: prevented by vitamin K at birth']
 ],
 traps: [
  'The INR is validated for warfarin; in liver disease it is used by convention and does not measure bleeding risk well.',
  'A high INR on day 2 of warfarin does not mean the patient is protected: prothrombin is still near normal, so keep the heparin overlap.',
  'Antibiotics (which kill gut bacteria that make vitamin K) and many drug interactions raise the INR on warfarin.',
  'Factor V Leiden and prothrombin gene tests are DNA tests and are not affected by anticoagulants; protein C, protein S and antithrombin activity are.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient with a new DVT started warfarin alone 3 days ago. The INR is 2.4, and painful purple patches have appeared on the thighs. What happened?', a: 'Warfarin-induced skin necrosis: protein C, with its short half-life, fell before prothrombin, giving a brief clotting tendency in skin vessels, especially with an underlying protein C deficiency. An INR of 2.4 on day 3 does not mean full anticoagulation; heparin should overlap warfarin for at least 5 days.' },
  { level: 'tricky', q: 'Two patients have an INR of 2.8. In one it falls to 1.1 the morning after IV vitamin K; in the other it barely changes. What separates them?', a: 'The first has vitamin K deficiency (or warfarin effect): the liver can make factors once vitamin K is supplied. The second has liver synthetic failure; low factor V and low albumin would support this.' },
  { level: 'recall', q: 'Which clotting factor falls first on warfarin, and why does the INR rise before the patient is fully anticoagulated?', a: 'Factor VII (half-life about 6 hours). The PT is most sensitive to it, so the INR rises early, but prothrombin (half-life about 2 to 3 days) has to fall before full anticoagulation, which takes about 5 days.' }
 ],
 related: ['bleeding-workup', 'thrombosis-testing', 'urea-liver-ammonia', 'liver-synthetic-function', 'bile-obstruction-and-fat-malabsorption']
},
{
 id: 'thrombosis-testing', kind: 'pattern', title: 'Thrombosis: D-dimer, the brakes, thrombophilia tests and timing',
 summary: 'D-dimer helps exclude a clot; brake levels and thrombophilia tests explain why it happened. Testing at the wrong time, or on the wrong drug, gives false answers.',
 tests: [
  { id: 'd-dimer-platelets', focus: 'D-dimer to exclude VTE; platelets for HIT' },
  { id: 'clotting-brakes', focus: 'Antithrombin, protein C and protein S' },
  { id: 'thrombophilia', focus: 'Factor V Leiden, prothrombin gene, antiphospholipid' },
  { id: 'aptt-pt', focus: 'Baseline before anticoagulation; lupus anticoagulant clue' }
 ],
 why: [
  { t: 'Suspected clot', s: 'clinical probability first', c: 'w' },
  { t: 'D-dimer', s: 'low probability: negative excludes', c: 'b' },
  { t: 'Imaging', s: 'if D-dimer positive or high probability', c: 'h' },
  { t: 'Treat', s: 'baseline PT, aPTT, platelets', c: 'b' },
  { t: 'Thrombophilia testing', s: 'selected patients, at the right time', c: 'w' }
 ],
 whyText: '<p>D-dimer is a breakdown product of cross-linked fibrin: very sensitive, poorly specific. It excludes VTE only when the clinical probability is low or intermediate. Thrombophilia testing rarely changes acute treatment. Brake levels fall during an acute clot and on anticoagulants, so functional tests are best done when the patient is stable and off interfering drugs; DNA tests can be done at any time.</p>',
 compare: [
  ['Suspected DVT, low clinical probability', 'Negative D-dimer excludes; positive needs ultrasound', 'Not tested', 'Not tested', 'Not needed for diagnosis'],
  ['Acute VTE starting heparin', 'D-dimer high; platelets baseline for HIT monitoring', 'Antithrombin falls (consumption and heparin): do not test now', 'DNA tests possible; functional tests unreliable', 'Baseline PT and aPTT; aPTT monitors unfractionated heparin'],
  ['Antiphospholipid syndrome', 'D-dimer high with a clot', 'Normal', 'Lupus anticoagulant, anticardiolipin, anti-beta2 glycoprotein I; repeat after 12 weeks', 'aPTT may be long without bleeding'],
  ['Factor V Leiden', 'High with a clot', 'Protein C normal (factor V resists it)', 'APC resistance assay or PCR positive', 'Normal'],
  ['Antithrombin deficiency', 'High with a clot', 'Antithrombin activity low', 'Inherited form confirmed by family testing', 'Heparin works poorly (heparin resistance)'],
  ['HIT', 'Platelets fall by more than half; D-dimer high', 'Normal', 'PF4 antibody positive', 'Normal apart from heparin effect'],
  ['Pregnancy', 'D-dimer rises normally through pregnancy', 'Protein S falls normally', 'Interpret with pregnancy ranges', 'Fibrinogen and factor VIII rise']
 ],
 patterns: [
  ['Low clinical probability and negative D-dimer', 'VTE excluded; no imaging needed'],
  ['Clot with heparin needing ever higher doses to prolong the aPTT', 'Antithrombin deficiency (or high factor VIII and fibrinogen)'],
  ['Recurrent miscarriage, thrombosis and a long aPTT that does not correct', 'Antiphospholipid syndrome'],
  ['Low protein S in a pregnant woman', 'Expected in pregnancy; do not diagnose deficiency'],
  ['Young patient with an unprovoked clot and a parent with VTE', 'Thrombophilia testing may be considered, timed after the acute phase']
 ],
 traps: [
  'Age raises D-dimer: in patients over 50, an age-adjusted cut-off (age × 0.01 µg/mL FEU) reduces false positives.',
  'A positive D-dimer is expected after surgery, in pregnancy, cancer, infection and old age; it is not diagnostic of VTE.',
  'Antiphospholipid antibodies must be positive on two occasions at least 12 weeks apart; a single positive can be transient after infection.',
  'Do not measure protein C or S on warfarin, antithrombin on heparin, or lupus anticoagulant on a DOAC without flagging it.'
 ],
 questions: [
  { level: 'scenario', q: 'A woman of 32 with two miscarriages develops a DVT. Her aPTT is 46 s, does not correct on mixing, and the dRVVT is positive. What is the next step for diagnosis?', a: 'Repeat the lupus anticoagulant (and anticardiolipin and anti-beta2 glycoprotein I antibodies) at least 12 weeks later. Persistent positivity with thrombosis or pregnancy morbidity confirms antiphospholipid syndrome. Note that the anticoagulant she receives can interfere with the repeat test.' },
  { level: 'tricky', q: 'Why is antithrombin activity unreliable on the day a patient starts heparin for a PE?', a: 'Antithrombin is consumed by the acute clot and heparin itself lowers its level, so a low result may be acquired, not inherited. Test when stable and off heparin, or repeat later.' },
  { level: 'recall', q: 'Which thrombophilia tests are not affected by anticoagulants or the acute clot?', a: 'The DNA tests: factor V Leiden and prothrombin G20210A genotyping. Antiphospholipid antibody ELISAs are also largely unaffected, unlike lupus anticoagulant clotting tests.' }
 ],
 related: ['prolonged-aptt-mixing', 'vitamin-k-warfarin', 'consumption-thrombocytopenia']
},
/* ---------- Lipids with cardiac and pancreatic markers ---------- */
{
 id: 'chest-pain-markers', kind: 'differentiator', title: 'Chest pain or breathlessness: troponin, BNP, D-dimer and CRP together',
 summary: 'Myocardial infarction, pulmonary embolism, heart failure, myocarditis and dissection can all raise troponin. Reading it with BNP, D-dimer and CRP narrows the cause.',
 tests: [
  { id: 'troponin', focus: 'Myocardial injury; rise or fall on serial samples' },
  { id: 'bnp', focus: 'Ventricular wall stretch' },
  { id: 'd-dimer-platelets', focus: 'Fibrin breakdown: PE or dissection' },
  { id: 'crp', focus: 'Inflammation: myocarditis or pericarditis' }
 ],
 why: [
  { t: 'Chest pain or dyspnea', s: 'ECG first', c: 'w' },
  { t: 'Troponin at 0 and 1 to 3 h', s: 'injury? rising or flat?', c: 'h' },
  { t: 'BNP or NT-proBNP', s: 'heart failure?', c: 'b' },
  { t: 'D-dimer', s: 'PE if probability low or intermediate', c: 'b' },
  { t: 'Clinical picture decides', s: 'markers support, never alone', c: 'w' }
 ],
 whyText: '<p>Troponin shows that heart muscle is injured, not why. Myocardial infarction needs a rise or fall above the 99th percentile plus symptoms, ECG or imaging evidence of ischemia. A stable, mildly raised troponin suggests chronic injury such as kidney disease or heart failure. BNP points to wall stretch, D-dimer to clot breakdown, and CRP to inflammation, so the four together sort the main causes.</p>',
 compare: [
  ['Acute myocardial infarction', 'Rising then falling, often high', 'Normal or raised (higher if heart failure follows)', 'Normal or mildly raised', 'Normal at first, rises after 1 to 2 days'],
  ['Pulmonary embolism', 'Mildly raised in a large PE (right ventricular strain)', 'Raised with right ventricular strain', 'High (negative excludes at low probability)', 'Mildly raised'],
  ['Acute heart failure', 'Often mildly raised', 'High', 'Normal or mildly raised', 'Normal or mildly raised'],
  ['Myocarditis', 'Raised, may stay up for days', 'Normal or raised', 'Normal', 'High'],
  ['Pericarditis', 'Normal or mildly raised', 'Normal', 'Normal', 'High'],
  ['Aortic dissection', 'Usually normal unless coronary involved', 'Normal', 'High (very sensitive)', 'May rise'],
  ['Chronic kidney disease', 'Stable mildly raised (no rise or fall)', 'Raised (NT-proBNP more than BNP)', 'Often mildly raised', 'Variable'],
  ['Takotsubo cardiomyopathy', 'Modestly raised, out of proportion to small wall-motion changes', 'Markedly high', 'Normal', 'Normal or mildly raised']
 ],
 patterns: [
  ['Troponin rising from 12 to 180 ng/L in 3 h with chest pain', 'Acute myocardial infarction (with ECG and symptoms)'],
  ['Stable troponin 40 ng/L on repeat in a dialysis patient', 'Chronic myocardial injury, not acute MI'],
  ['Pleuritic pain, high D-dimer, mildly raised troponin and BNP', 'Pulmonary embolism with right ventricular strain (worse prognosis)'],
  ['Young adult after a viral illness: high troponin and high CRP', 'Myocarditis'],
  ['Normal NT-proBNP in acute dyspnea', 'Heart failure very unlikely'],
  ['Tearing back pain, high D-dimer, normal troponin', 'Consider aortic dissection (imaging; do not give anticoagulants blindly)']
 ],
 traps: [
  'One troponin result cannot diagnose MI; the change between samples (delta) matters, and a very early sample can still be normal.',
  'Biotin, heterophile antibodies, macro-troponin and fibrin clots can give false troponin results; confirm an unexpected value with another assay or sample.',
  'Sacubitril/valsartan raises BNP but not NT-proBNP; obesity lowers both.',
  'Hemolysis can bias troponin up or down depending on the assay (troponin T assays tend to read low); check the hemolysis index before reporting.'
 ],
 questions: [
  { level: 'scenario', q: 'A 60-year-old with 2 hours of chest pain has hs-troponin 9 ng/L (99th percentile 14) at 0 h and 85 ng/L at 3 h, with ST depression. What is the diagnosis?', a: 'Acute myocardial infarction (NSTEMI): a clear rise above the 99th percentile with ischemic symptoms and ECG changes. The first sample was normal because it was taken early.' },
  { level: 'tricky', q: 'A hemodialysis patient has troponin T 52 ng/L, 54 ng/L at 3 h, and no chest pain. Is this an MI?', a: 'No acute MI is shown: the value is raised but stable, which fits chronic myocardial injury in kidney disease. MI needs a significant rise or fall plus evidence of ischemia.' },
  { level: 'recall', q: 'Which marker pattern suggests myocarditis rather than infarction?', a: 'Raised troponin with a high CRP, often in a younger patient after a viral illness, without coronary occlusion; troponin may stay up for days. Pericarditis gives a high CRP with normal or only slightly raised troponin.' }
 ],
 related: ['lipids-and-mi', 'thrombosis-testing', 'transfusion-reaction-workup']
},
{
 id: 'lipids-and-mi', kind: 'cause-effect', title: 'Lipids, hs-CRP and troponin: risk before, injury during, timing after',
 summary: 'Lipids and hs-CRP estimate risk in a well patient; troponin shows injury. After an MI, cholesterol falls for weeks and CRP rises, so when the sample is taken changes the result.',
 tests: [
  { id: 'cholesterol-ldl-hdl', focus: 'LDL, HDL, non-HDL and Lp(a)' },
  { id: 'triglycerides', focus: 'Triglycerides and Friedewald validity' },
  { id: 'crp', focus: 'hs-CRP for risk; standard CRP for inflammation' },
  { id: 'troponin', focus: 'Myocardial injury' }
 ],
 why: [
  { t: 'Years of high LDL', s: 'plaque builds', c: 'w' },
  { t: 'Inflammation in plaque', s: 'hs-CRP marks risk', c: 'b' },
  { t: 'Plaque ruptures', s: 'troponin rises', c: 'h' },
  { t: 'Acute-phase response', s: 'LDL falls, CRP and TG rise', c: 'w' },
  { t: 'Recheck after 6 to 8 weeks', s: 'or use the first 24 h sample', c: 'b' }
 ],
 whyText: '<p>An acute illness such as MI, surgery or sepsis lowers total and LDL cholesterol and HDL for several weeks, while triglycerides and CRP may rise. A lipid profile drawn in the first 24 hours of admission still reflects the usual levels. Later in the admission it underestimates them, so statin decisions should use the early sample or a repeat about 6 to 8 weeks later. hs-CRP is only meaningful as a risk marker in a well patient with no infection or injury.</p>',
 compare: [
  ['Well adult, routine screening', 'Non-fasting profile acceptable; LDL below 100 mg/dL optimal', 'Below 150 mg/dL', 'hs-CRP below 1 low, 1 to 3 average, above 3 high risk', 'Not indicated'],
  ['Familial hypercholesterolemia', 'LDL 190 mg/dL or more; tendon xanthomas', 'Usually normal', 'Normal', 'Normal until premature coronary disease'],
  ['Metabolic syndrome or type 2 diabetes', 'HDL low, small dense LDL; non-HDL useful', 'High', 'hs-CRP often above 3', 'Normal unless an event'],
  ['High Lp(a) with premature disease in the family', 'Lp(a) 50 mg/dL (125 nmol/L) or more; LDL may be normal', 'Normal', 'Normal', 'Normal unless an event'],
  ['First 24 h after acute MI', 'Close to the usual level: valid for decisions', 'Usual or slightly raised', 'Starting to rise', 'Rising'],
  ['Days 2 to about 6 weeks after MI', 'Falsely low (acute-phase fall)', 'May rise', 'High (acute phase, not risk)', 'Falling, may stay raised 7 to 14 days'],
  ['Sepsis or major surgery', 'Low total, LDL and HDL', 'Often raised', 'Very high', 'May be raised (demand injury)']
 ],
 patterns: [
  ['LDL 210 mg/dL, tendon xanthomas, father had an MI at 45', 'Familial hypercholesterolemia: treat and offer cascade testing of relatives'],
  ['Cholesterol much lower on day 4 of an MI admission than last year', 'Acute-phase fall: use the admission sample or recheck in 6 to 8 weeks'],
  ['hs-CRP 12 mg/L in a patient with a cold', 'Not interpretable for risk: repeat when well (CRP above 10 mg/L suggests acute inflammation)'],
  ['Premature coronary disease with normal LDL', 'Measure Lp(a) once; check family history and ApoB'],
  ['High triglycerides, low HDL, central obesity', 'Metabolic syndrome: non-HDL cholesterol or ApoB reflects risk better than LDL']
 ],
 traps: [
  'Friedewald LDL is invalid with triglycerides above 400 mg/dL and underestimates at low LDL; use direct LDL, Martin-Hopkins or Sampson, or non-HDL.',
  'hs-CRP and standard CRP measure the same protein; hs assays just read lower values. A value above about 10 mg/L reflects acute inflammation, not cardiovascular risk.',
  'Troponin is not a risk-screening test in well patients.',
  'Statins, recent illness and weight loss change lipids; record treatment and the date of any acute event on the request.'
 ],
 questions: [
  { level: 'scenario', q: 'A man admitted with an MI had total cholesterol 252 mg/dL and LDL 168 on the admission sample. On day 5 a repeat shows total 188 and LDL 115. Which result guides treatment, and why?', a: 'The admission sample. Cholesterol falls during the acute-phase response after an MI for several weeks, so the day 5 values underestimate his usual level. Use the first 24 h result or repeat in about 6 to 8 weeks.' },
  { level: 'calculation', q: 'Total cholesterol 230 mg/dL, HDL 40, triglycerides 200 (non-fasting). Give the Friedewald LDL and the non-HDL cholesterol.', a: 'LDL = 230 − 40 − 200/5 = 150 mg/dL. Non-HDL = 230 − 40 = 190 mg/dL. Triglycerides are below 400, so Friedewald is valid, and non-HDL does not need fasting.' },
  { level: 'recall', q: 'When is hs-CRP useful for cardiovascular risk, and when is it not?', a: 'Useful in a well patient as a risk enhancer (above 3 mg/L higher risk, usually averaged over two samples). Not useful during infection, injury or inflammation, or after an MI, when CRP rises as an acute-phase protein.' }
 ],
 related: ['chest-pain-markers', 'secondary-dyslipidemia']
},
{
 id: 'secondary-dyslipidemia', kind: 'differentiator', title: 'Secondary causes of abnormal lipids: thyroid, kidney, liver and alcohol',
 summary: 'Before calling high cholesterol or triglycerides primary, check TSH, urine protein, liver enzymes, glucose and drinking history. The pattern of the abnormal lipids points to the cause.',
 tests: [
  { id: 'cholesterol-ldl-hdl', focus: 'LDL and HDL' },
  { id: 'triglycerides', focus: 'Triglycerides, chylomicrons and VLDL' },
  { id: 'tsh-ft4', focus: 'Hypothyroidism raises LDL' },
  { id: 'ggt', focus: 'Alcohol and cholestasis' }
 ],
 why: [
  { t: 'Abnormal lipid profile', s: 'which lipid is high?', c: 'w' },
  { t: 'Screen secondary causes', s: 'TSH, glucose, creatinine, urine protein, liver enzymes', c: 'b' },
  { t: 'Treat the cause', s: 'lipids often improve', c: 'h' },
  { t: 'Still abnormal', s: 'primary or familial', c: 'b' }
 ],
 whyText: '<p>Hypothyroidism reduces LDL receptor activity, so LDL rises. Nephrotic syndrome makes the liver produce more lipoproteins as albumin falls. Alcohol and poorly controlled diabetes raise VLDL and triglycerides. Cholestasis produces an abnormal particle, lipoprotein X, which raises measured cholesterol without the same risk as LDL. Treating the cause often corrects the lipids without lipid-lowering drugs.</p>',
 compare: [
  ['Hypothyroidism', 'LDL high', 'Normal or high', 'TSH high, free T4 low', 'Normal'],
  ['Nephrotic syndrome', 'LDL and total cholesterol very high', 'High', 'Normal (total T4 may be low from protein loss)', 'Normal'],
  ['Alcohol excess', 'HDL often high', 'High, can be very high', 'Normal', 'High; MCV often high'],
  ['Cholestasis (for example primary biliary cholangitis)', 'Total cholesterol very high (lipoprotein X); HDL may be high', 'Normal or mildly high', 'Normal', 'High with ALP'],
  ['Poorly controlled type 2 diabetes', 'HDL low, small dense LDL', 'High', 'Normal', 'Normal or mildly high (fatty liver)'],
  ['Familial hypercholesterolemia (primary)', 'LDL 190 mg/dL or more', 'Normal', 'Normal', 'Normal'],
  ['Hyperthyroidism', 'LDL and total low', 'Low or normal', 'TSH low, free T4 high', 'Normal']
 ],
 patterns: [
  ['High LDL with tiredness and weight gain', 'Check TSH: hypothyroidism'],
  ['Very high cholesterol, edema, low albumin, frothy urine', 'Nephrotic syndrome'],
  ['High triglycerides, high GGT, high MCV', 'Alcohol'],
  ['Very high cholesterol with high ALP and GGT and itching', 'Cholestasis with lipoprotein X'],
  ['High triglycerides with high glucose and HbA1c', 'Poorly controlled diabetes: improve glucose control first']
 ],
 traps: [
  'Treat hypothyroidism before starting a statin: untreated hypothyroidism raises LDL and increases the risk of statin muscle side effects.',
  'Drugs cause secondary dyslipidemia too: corticosteroids, oral estrogens, thiazides, retinoids, antipsychotics and some HIV drugs.',
  'Lipoprotein X in cholestasis can interfere with direct LDL assays and does not carry the same risk as LDL.',
  'Lipemia from very high triglycerides can interfere with many other tests on the same sample (see the lipemia relation).'
 ],
 questions: [
  { level: 'scenario', q: 'A 58-year-old woman has LDL 205 mg/dL (previously 120), weight gain and constipation. Before starting a statin, what test is essential and why?', a: 'TSH (with free T4). Hypothyroidism lowers LDL receptor activity and raises LDL; treating it often brings LDL down, and untreated hypothyroidism increases the risk of statin-related muscle problems.' },
  { level: 'tricky', q: 'A patient with primary biliary cholangitis has total cholesterol 420 mg/dL. Why might this not carry the usual cardiovascular risk?', a: 'Much of it is lipoprotein X, an abnormal particle formed in cholestasis that does not behave like LDL; HDL is often high too. It can also interfere with direct LDL assays.' },
  { level: 'recall', q: 'Name the routine tests to exclude secondary causes before diagnosing primary dyslipidemia.', a: 'TSH, fasting glucose or HbA1c, creatinine (eGFR), urine protein (albumin-creatinine ratio) and liver enzymes (ALT, ALP, GGT), plus drug and alcohol history.' }
 ],
 related: ['lipids-and-mi', 'nephrotic-syndrome', 'lipemia-pancreatitis']
},
{
 id: 'lipemia-pancreatitis', kind: 'interference', title: 'Very high triglycerides: pancreatitis, masked amylase and false sodium',
 summary: 'Triglycerides above about 1,000 mg/dL can cause pancreatitis, and the milky sample they make can hide the amylase rise and give a falsely low sodium.',
 tests: [
  { id: 'triglycerides', focus: 'Severe hypertriglyceridemia and lipemia' },
  { id: 'amylase-lipase', focus: 'Pancreatitis markers; amylase masked' },
  { id: 'sodium', focus: 'Pseudohyponatremia with indirect ISE' },
  { id: 'interferences-delta', focus: 'Lipemic index and how to clear the sample' }
 ],
 why: [
  { t: 'Chylomicrons in excess', s: 'triglycerides very high', c: 'w' },
  { t: 'Pancreatic lipase releases free fatty acids', s: 'pancreas injured', c: 'h' },
  { t: 'Milky serum', s: 'scatters light, displaces water', c: 'w' },
  { t: 'Falsely low amylase and sodium', s: 'clear or dilute; use direct ISE', c: 'b' }
 ],
 whyText: '<p>Very high triglycerides are a common cause of acute pancreatitis. In the lab the lipemic sample causes trouble: lipid particles scatter light (spectrophotometric errors), and the lipid takes up plasma volume, so methods that dilute the sample first (indirect ISE) report a falsely low sodium. Amylase can read normal despite pancreatitis, so lipase is preferred, and triglycerides should be measured whenever pancreatitis has no clear cause.</p>',
 compare: [
  ['Hypertriglyceridemia-induced pancreatitis', 'Usually above 1,000 mg/dL (11.3 mmol/L)', 'Lipase above 3 × upper limit; amylase may be falsely normal', 'Indirect ISE falsely low; direct ISE normal', 'Lipemic index high; ultracentrifuge or dilute'],
  ['Alcohol or gallstone pancreatitis', 'Normal or modestly raised', 'Amylase and lipase above 3 × upper limit', 'Normal', 'Usually no interference'],
  ['Lipemic sample after a fatty meal (no disease)', 'High, falls on fasting', 'Normal', 'May be falsely low by indirect ISE', 'Recollect fasting, or clear by high-speed centrifugation'],
  ['Propofol infusion in intensive care', 'High', 'Check lipase if pain or rising TG', 'May be falsely low', 'Lipemic samples common'],
  ['Pseudohyponatremia from high protein (myeloma)', 'Normal', 'Normal', 'Indirect ISE falsely low', 'Not lipemic; check total protein'],
  ['True hyponatremia', 'Normal', 'Normal', 'Low by both methods; osmolality low', 'No interference']
 ],
 patterns: [
  ['Milky serum, abdominal pain, normal amylase, very high lipase', 'Hypertriglyceridemia-induced pancreatitis: measure triglycerides'],
  ['Sodium 126 by the main analyzer, 139 on the blood gas analyzer, lipemic sample', 'Pseudohyponatremia (indirect vs direct ISE)'],
  ['Low sodium with normal measured osmolality', 'Pseudohyponatremia from lipid or protein'],
  ['Creamy layer on top after a night at 4 °C', 'Chylomicrons (type I or V pattern)'],
  ['Pancreatitis with no gallstones and no alcohol', 'Check triglycerides and calcium']
 ],
 traps: [
  'Do not treat a falsely low sodium from a lipemic sample: confirm with direct ISE (blood gas analyzer) or measured osmolality.',
  'Triglycerides fall quickly once the patient is fasted and treated, so a level taken several days later can underestimate the one that caused the pancreatitis.',
  'Clearing a lipemic sample by ultracentrifugation removes the lipid, so triglycerides and lipid-soluble analytes must be measured before clearing.',
  'Amylase stays up 3 to 5 days, lipase 8 to 14; a late presenter may already have a normal amylase.'
 ],
 questions: [
  { level: 'scenario', q: 'A man with poorly controlled diabetes has severe epigastric pain. The serum is milky, amylase 98 U/L, lipase 1,250 U/L, sodium 127 mmol/L on the main analyzer and 138 on the blood gas analyzer. Explain the results.', a: 'Acute pancreatitis from very high triglycerides (expected above about 1,000 mg/dL). Lipemia masked the amylase rise, so lipase is the reliable marker. The low sodium is pseudohyponatremia: the indirect ISE on the main analyzer is falsely low because lipid takes up plasma volume; the direct ISE on the blood gas analyzer is correct.' },
  { level: 'tricky', q: 'Why does lipemia lower sodium by indirect ISE but not by direct ISE?', a: 'Indirect ISE dilutes the whole sample first and assumes plasma is about 93% water. Lipid takes up part of the volume, so less water (and sodium) is diluted and the result is low. Direct ISE measures sodium activity in the plasma water without dilution, so it is unaffected.' },
  { level: 'recall', q: 'Above what triglyceride level does the risk of pancreatitis become high?', a: 'About 1,000 mg/dL (11.3 mmol/L); 500 mg/dL or more is already "very high" and a treatment target to reduce pancreatitis risk.' }
 ],
 related: ['secondary-dyslipidemia', 'drug-interference', 'bile-obstruction-and-fat-malabsorption', 'preanalytical-error-chain']
}
]);
