/* Segment G11: hemostasis tests (aptt-pt, d-dimer-platelets, thrombophilia, bleeding-time) as full five-block stories. Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= PT, INR and aPTT ================= */
  Lab.story('aptt-pt', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'The liver (a large organ under the right ribs) makes the clotting factors, which circulate in plasma (the liquid part of blood). The tests are done on plasma from a light-blue tube that contains sodium citrate, a chemical that holds calcium and so stops clotting in the tube. The correct ratio is 9 parts blood to 1 part citrate, so the tube must be filled to the line.') +
      P('What it is.', 'The prothrombin time (PT) measures how many seconds plasma takes to clot after tissue factor (a protein from cell surfaces), phospholipid (fat that mimics the platelet surface) and calcium are added. It tests the extrinsic and common pathways (factors VII, X, V, II and fibrinogen). The international normalized ratio (INR) is the PT turned into a standard number so labs agree: INR = (patient PT ÷ normal mean PT) raised to the power ISI (international sensitivity index, a correction for the reagent). The activated partial thromboplastin time (aPTT) uses an activator of the contact system plus phospholipid and calcium; it tests the intrinsic and common pathways (factors XII, XI, IX, VIII, X, V, II and fibrinogen). Thrombin time (TT) adds thrombin and tests fibrinogen to fibrin only.') +
      P('Reference values.', 'PT 11 to 13 s; INR 0.8 to 1.1 (healthy); aPTT 25 to 35 s; fibrinogen (Clauss method, a thrombin-based clotting assay) 200 to 400 mg/dL. Thrombin time is about 14 to 19 s (each lab sets its own). Always use your own lab’s printed range.') +
      P('Where it begins and how it runs.', '<ol><li>Blood drawn into citrate, mixed, spun to remove platelets.</li><li>Plasma warmed to 37 °C, reagent added, the analyzer detects the first fibrin strands by light scatter or movement.</li><li>Time to clot is the result; INR is calculated from PT.</li></ol>') +
      F([{ t: 'Citrate tube, 9:1', s: 'filled to the line', c: 'b' }, { t: 'Spin, plasma', s: 'platelet-poor', c: 'h' }, { t: 'Add reagent and calcium', s: 'clock starts at 37 °C', c: 'h' },
         { t: 'Fibrin strands seen', s: 'clock stops', c: 'h' }, { t: 'PT, INR or aPTT', s: 'seconds or ratio', c: 'h' }, { t: 'Long result', s: 'factor lack, drug, inhibitor', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('What each test sees.', T(['Test', 'Pathway', 'Prolonged in', 'Used to monitor'], [
        ['PT / INR', 'Extrinsic and common (VII, X, V, II, I)', 'Warfarin, vitamin K lack, liver disease, factor VII deficiency, disseminated intravascular coagulation (DIC)', 'Warfarin (target INR usually 2 to 3)'],
        ['aPTT (25 to 35 s)', 'Intrinsic and common (XII, XI, IX, VIII, X, V, II, I)', 'Heparin, hemophilia A and B, von Willebrand disease (vWD), lupus anticoagulant, factor XI or XII lack, DIC', 'Unfractionated heparin (about 1.5 to 2.5 times control)'],
        ['Thrombin time', 'Fibrinogen to fibrin', 'Heparin, low or abnormal fibrinogen, direct thrombin blockers', 'Rarely used'],
        ['Fibrinogen (200 to 400 mg/dL)', 'Substrate level', 'DIC, liver disease, after thrombolysis', 'Bleeding work-up']])) +
      P('Pattern reading.', '<ul><li>PT long, aPTT normal: factor VII deficiency, early warfarin or early vitamin K lack.</li><li>aPTT long, PT normal: hemophilia, factor XI or XII lack, vWD, heparin, lupus anticoagulant.</li><li>Both long: common pathway, liver failure, DIC, severe vitamin K lack, heavy warfarin, direct anticoagulants.</li><li>Both normal in a bleeding patient: platelet disorder, mild vWD, factor XIII lack.</li></ul>') +
      P('The mixing study.', 'Mix patient plasma 1:1 with normal plasma and repeat the test. Corrects (comes close to normal): a factor deficiency. Does not correct: an inhibitor (lupus anticoagulant, factor VIII antibody) or heparin. A factor VIII inhibitor can be time-dependent, so also test after 1 to 2 hours at 37 °C.') +
      P('Worked INR.', 'PT 26 s, normal mean 13 s: ratio 2.0. With ISI 1.0 the INR is 2.0; with ISI 1.2 it is 2.0 raised to 1.2, which is about 2.3. This is why INR, not seconds, is reported for warfarin.') +
      P('Knock-on chain.', 'Long result → ask which pathway → add platelet count, fibrinogen, D-dimer, liver tests, drug list (warfarin, heparin, direct oral anticoagulants (DOACs)) → mixing study → factor assays.')],
    ['Story 3 of 5: When it is high',
      P('Shortened times.', 'A short aPTT is common with high factor VIII or fibrinogen (acute-phase proteins that rise in inflammation, pregnancy or surgery) and with poor samples. It is not a clotting disorder by itself.') +
      P('High fibrinogen.', 'Above about 400 mg/dL means inflammation, pregnancy or estrogen use more than a clotting risk.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Prolonged times: the causes.', '<ul><li><b>Factor made too little:</b> liver disease, vitamin K lack.</li><li><b>Factor used up:</b> disseminated intravascular coagulation (DIC), with low platelets and fibrinogen and a very high D-dimer.</li><li><b>Inherited:</b> hemophilia A and B, vWD, factor VII, XI, X or fibrinogen disorders.</li><li><b>Drugs:</b> warfarin (long PT first, then aPTT), heparin (long aPTT and thrombin time), DOACs (can alter PT, aPTT or both; dabigatran also thrombin time).</li><li><b>Inhibitors:</b> lupus anticoagulant, specific factor antibodies.</li></ul>') +
      P('Tube-related causes of false prolongation.', 'Under-filled tube (too much citrate), very high hematocrit (above about 55%, the plasma has too much citrate), heparin from a line, delay, clots, hemolysis, platelet contamination. Repeat before treating.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'Which pathway is slow; whether a drug is working (INR for warfarin, aPTT or anti-Xa level for heparin); whether the liver is making factors; whether a lupus anticoagulant is present. Specimen: citrate, centrifuged within the lab’s time limit.') +
      P('What it cannot tell you.', 'Normal PT and aPTT do not exclude mild vWD, platelet function disease or factor XIII deficiency. A long aPTT without bleeding is often factor XII or lupus anticoagulant.') +
      P('Neighbours.', 'Platelets, fibrinogen, D-dimer, liver tests, vitamin K. Relations: ' + R('bleeding-workup', 'aptt-pt', 'bleeding work-up') + ', ' + R('prolonged-aptt-mixing', 'aptt-pt', 'prolonged aPTT and mixing study') + ', ' + R('vitamin-k-warfarin', 'aptt-pt', 'vitamin K and warfarin') + '.') +
      P('Recap.', 'Citrate plasma + reagent + calcium → clot time; PT = extrinsic, aPTT = intrinsic, both = common.<ol><li>PT alone long: VII, early warfarin or vitamin K lack.</li><li>aPTT long and corrects on mixing: factor deficiency; does not correct: inhibitor.</li><li>Both long with low platelets and fibrinogen: DIC.</li></ol><b>Trap:</b> an under-filled blue tube gives a false long PT and aPTT.')],
  ], [
    ['s', 'PT 14 s, aPTT 62 s (normal 25 to 35 s), patient bleeds after dental extraction. Mixing study corrects to 33 s. What next?', 'Factor assays for VIII, IX and XI (and vWF tests): a deficiency, because mixing corrects. Hemophilia A or B or vWD are likely.'],
    ['t', 'Both PT and aPTT are long in a blood sample that is only half full. What do you do before reporting?', 'Recollect in a correctly filled citrate tube (the excess citrate binds calcium and prolongs both tests). Do not report as a coagulopathy.'],
    ['c', 'PT 30 s, normal mean PT 12 s, ISI 1.0. What is the INR?', 'INR = (30 ÷ 12) raised to 1.0 = 2.5.']
  ]);

  /* ================= D-dimer and platelet count (DIC, TTP, HIT) ================= */
  Lab.story('d-dimer-platelets', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'A clot is a mesh of fibrin (protein threads) holding platelets and red cells. Fibrin is made from fibrinogen (a soluble protein from the liver) and cross-linked by factor XIII. When a clot is no longer needed, plasmin (an enzyme from plasminogen) cuts the cross-linked fibrin into fragments, and the smallest stable piece is D-dimer. Platelets are cell fragments from marrow megakaryocytes (giant marrow cells).') +
      P('What it is.', 'D-dimer is a fibrin degradation product (FDP, a general name for fragments of fibrin and fibrinogen); it comes only from cross-linked fibrin, so it shows that a clot has been made and broken down somewhere in the body. The platelet count (150 to 450 ×10⁹/L) shows production, use and destruction of platelets. Fibrinogen (200 to 400 mg/dL) is the clot protein itself.') +
      P('Where it begins.', 'Any clot: deep vein thrombosis (DVT, clot in a deep vein), pulmonary embolism (PE, clot in the lung arteries), aortic dissection, surgery, pregnancy, cancer, infection, trauma, DIC (disseminated intravascular coagulation, widespread clotting that uses up platelets and factors).') +
      P('Steps.', '<ol><li>Thrombin turns fibrinogen into fibrin; factor XIII cross-links it.</li><li>Plasmin digests the clot into pieces including D-dimer.</li><li>D-dimer is measured by an immunoassay (antibody-based test) in citrate plasma; results are in µg/mL fibrinogen equivalent units (FEU).</li></ol>') +
      F([{ t: 'Clot forms', s: 'fibrin cross-linked', c: 'b' }, { t: 'Plasmin digests', s: 'fibrinolysis', c: 'h' }, { t: 'D-dimer released', s: 'immunoassay', c: 'h' },
         { t: 'Platelets used up', s: 'if clotting is wide', c: 'h' }, { t: 'Fibrinogen falls', s: 'in DIC', c: 'h' }, { t: 'D-dimer up, count down', s: 'DIC pattern', c: 'w' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      P('Life.', 'D-dimer stays raised for days after a clot (half-life about 8 hours) and is cleared by the liver and kidney. Platelets live 7 to 10 days; fibrinogen about 3 to 4 days.') +
      T(['Condition', 'Platelets', 'Prothrombin time (PT) and aPTT', 'Fibrinogen', 'D-dimer', 'Film and clue'], [
        ['DIC', 'Low', 'Long', 'Low', 'Very high', 'Schistocytes (fragmented red cells); trigger: sepsis, trauma, obstetric'],
        ['TTP (thrombotic thrombocytopenic purpura)', 'Very low', 'Normal', 'Normal', 'Often mild', 'Schistocytes, hemolysis; ADAMTS13 activity below 10%'],
        ['HIT (heparin-induced thrombocytopenia)', 'Falls by over half, 5 to 10 days after heparin starts', 'Normal', 'Normal', 'May be up', 'New clots; antibodies to platelet factor 4 (PF4)'],
        ['ITP (immune thrombocytopenia)', 'Low', 'Normal', 'Normal', 'Normal', 'Large platelets, no other abnormality'],
        ['Venous clot (DVT or PE)', 'Normal', 'Normal', 'Normal or high', 'High', 'Clinical probability matters']]) +
      P('Rule-out use.', 'High sensitivity, low specificity: a negative D-dimer (below about 0.5 µg/mL FEU) with a low clinical probability excludes DVT or PE. Age-adjusted cut-off in people over 50: age × 0.01 µg/mL, so 70 years gives 0.7. A positive result does not prove a clot.') +
      P('Knock-on chain.', 'Clotting everywhere → platelets and factors used up → bleeding and clots together → organs damaged by tiny clots (kidney, lung, brain).')],
    ['Story 3 of 5: When it is high',
      P('High D-dimer.', 'Clots (DVT, PE), DIC, surgery, trauma, pregnancy, cancer, infection, inflammation, older age, kidney disease. A very high D-dimer with low fibrinogen and low platelets fits DIC.') +
      P('High platelets.', 'Above 450 ×10⁹/L: reactive (infection, iron deficiency, bleeding, after splenectomy, inflammation) or essential thrombocythemia (a marrow cancer). High fibrinogen: acute-phase response, pregnancy.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Low platelets: first exclude a false count.', 'Look at the film for clumps (EDTA-dependent clumping or satellitism, platelets sticking to white cells) and repeat in a citrate tube. EDTA means ethylenediaminetetraacetic acid.') +
      P('True thrombocytopenia.', '<ul><li><b>Production down:</b> aplasia, leukemia, B12 or folate lack, drugs, alcohol.</li><li><b>Destruction up:</b> ITP (a diagnosis of exclusion), TTP (microangiopathic hemolysis, normal PT and aPTT; plasma exchange is urgent), HIT (stop heparin, start a non-heparin anticoagulant; the 4Ts score guides the antibody test), DIC.</li><li><b>Pooling:</b> hypersplenism.</li><li><b>Dilution:</b> massive transfusion.</li></ul>') +
      P('Thresholds.', 'Below 50 ×10⁹/L: major procedures are risky; below 20: risk of spontaneous bleeding; below 10: prophylactic platelets are considered. Fibrinogen falls in DIC, liver failure and after thrombolysis. HELLP (hemolysis, elevated liver enzymes, low platelets in pregnancy) and hemolytic uremic syndrome (HUS) also drop the count; see the relation.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'D-dimer plus clinical probability rules out clots; with platelets, PT, aPTT, fibrinogen and film it separates DIC, TTP, HIT and ITP. Specimen: citrate tube for D-dimer, EDTA for the platelet count (check the film).') +
      P('What it cannot tell you.', 'A raised D-dimer has many causes and does not name the clot site. A normal D-dimer in a high-probability patient does not exclude clot; go to imaging.') +
      P('Neighbours.', 'PT, aPTT, fibrinogen, lactate dehydrogenase (LDH), haptoglobin, creatinine, blood film. Relations: ' + R('consumption-thrombocytopenia', 'd-dimer-platelets', 'low platelets with clotting or hemolysis') + ', ' + R('thrombosis-testing', 'd-dimer-platelets', 'thrombosis testing') + ', ' + R('bleeding-workup', 'd-dimer-platelets', 'bleeding work-up') + ', ' + R('chest-pain-markers', 'd-dimer-platelets', 'chest pain markers') + '.') +
      P('Recap.', 'Clot → plasmin → D-dimer; clotting everywhere → platelets and fibrinogen fall.<ol><li>Negative D-dimer with low probability: no DVT or PE.</li><li>Low platelets, long PT and aPTT, low fibrinogen, very high D-dimer: DIC.</li><li>Low platelets and schistocytes with normal PT and aPTT: TTP.</li></ol><b>Trap:</b> do not use D-dimer to exclude clots in high-probability patients, and do not diagnose low platelets from one EDTA count.')],
  ], [
    ['s', 'A septic patient has platelets 40 ×10⁹/L, PT and aPTT long, fibrinogen 90 mg/dL and a D-dimer far above the cut-off. Diagnosis?', 'Disseminated intravascular coagulation (DIC): consumption of platelets and factors with active fibrinolysis. Treat the cause (sepsis) and replace components if bleeding.'],
    ['c', 'A 72-year-old with low clinical probability has D-dimer 0.65 µg/mL FEU. Using the age-adjusted cut-off, is DVT excluded?', 'Cut-off = 72 × 0.01 = 0.72 µg/mL; 0.65 is below it, so with low probability DVT or PE is excluded.'],
    ['s', 'Day 7 of heparin, platelets fall from 280 to 110 ×10⁹/L with a new leg clot. What do you do?', 'Suspect HIT: calculate the 4Ts score, send the PF4 antibody test, stop heparin and start a non-heparin anticoagulant (for example argatroban or fondaparinux).']
  ]);

  /* ================= Thrombophilia ================= */
  Lab.story('thrombophilia', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'Veins carry blood back to the heart; deep veins of the legs and pelvis are the usual site of thrombophilia clots. Their lining (the endothelium) is smooth and carries thrombomodulin, a surface protein that switches on the brakes of clotting. Plasma holds the clotting factors and the brakes: antithrombin, protein C and protein S (all made by the liver).') +
      P('What it is.', 'Thrombophilia means a tendency to form clots. It can be inherited (gene changes) or acquired (antibodies, illness, drugs). Main members: factor V Leiden (a changed factor V that resists being cut by activated protein C (APC), called APC resistance), prothrombin G20210A (a gene change raising prothrombin level), deficiencies of protein C, protein S or antithrombin, and antiphospholipid syndrome (APS, antibodies to phospholipid-binding proteins).') +
      P('Where it begins.', 'Clots start when Virchow’s three factors combine: slow blood flow, vessel injury and a clot-prone blood. Thrombophilia is the third factor; surgery, travel, pregnancy and estrogen add the others.') +
      P('Steps.', '<ol><li>Thrombin is made at an injury.</li><li>Thrombin on thrombomodulin switches on protein C, which with protein S cuts factors Va and VIIIa.</li><li>In factor V Leiden or protein C or S lack this brake fails; antithrombin lack leaves thrombin and Xa unchecked.</li></ol>') +
      F([{ t: 'Clot-prone blood', s: 'gene or antibody', c: 'b' }, { t: 'Thrombin made', s: 'at a vessel injury', c: 'h' }, { t: 'Brakes fail', s: 'C, S, antithrombin', c: 'w' },
         { t: 'Clot grows', s: 'deep leg vein', c: 'h' }, { t: 'Piece breaks off', s: 'to the lung', c: 'h' }, { t: 'Test: select and time', s: 'avoid acute clot', c: 'b' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      T(['Condition', 'What is wrong', 'Key point and test'], [
        ['Factor V Leiden', 'Factor V resists inactivation by APC', 'Commonest inherited thrombophilia in people of European descent; APC resistance assay or genotype (PCR, polymerase chain reaction)'],
        ['Prothrombin G20210A', 'Higher prothrombin level', 'PCR genotype'],
        ['Protein C or S deficiency', 'Less brake on Va and VIIIa', 'Warfarin skin necrosis risk at warfarin start; activity assays'],
        ['Antithrombin deficiency', 'Thrombin and Xa less blocked', 'Heparin resistance; strong clot tendency; activity assay'],
        ['Antiphospholipid syndrome', 'Antibodies make a lupus anticoagulant, anticardiolipin or anti-beta-2 glycoprotein I', 'Clots and pregnancy loss; persistent positivity on two occasions at least 12 weeks apart']]) +
      P('Lupus anticoagulant.', 'An antibody that lengthens phospholipid-dependent tube tests (aPTT, dRVVT (dilute Russell viper venom time)) but causes clots in the patient. It does not correct on mixing and does correct with extra phospholipid (the confirm step). Heparin and direct oral anticoagulants (DOACs) can give false results.') +
      P('Knock-on chain.', 'Clot in the legs → pulmonary embolism, post-thrombotic syndrome (chronic leg swelling); clots in the placenta → miscarriage; clots in unusual sites (brain, gut veins). Results that change: clot imaging, D-dimer, aPTT, platelets.') +
      P('Breakdown and exit.', 'Clots are slowly dissolved by plasmin; D-dimer rises; the liver and kidney clear the fragments.')],
    ['Story 3 of 5: When it is high',
      P('High risk, not a high level.', 'Thrombophilia means raised clotting, not one raised test. A raised prothrombin level in G20210A, or a raised factor VIII or fibrinogen, adds risk. Raised antiphospholipid antibodies (anticardiolipin, anti-beta-2 glycoprotein I) in two tests at least 12 weeks apart with a clinical event define APS.') +
      P('Triple positivity.', 'Positive lupus anticoagulant, anticardiolipin and anti-beta-2 glycoprotein I together carries the highest clot risk.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Low brakes.', 'Antithrombin, protein C and protein S levels can be inherited low or acquired low: liver disease, disseminated intravascular coagulation, nephrotic syndrome (antithrombin lost in urine), warfarin (protein C and S), pregnancy and estrogen (protein S), acute clot, heparin (antithrombin).') +
      P('Warfarin skin necrosis.', 'Protein C has a short half-life, so at warfarin start it falls before factors II, IX and X, giving a brief clot-prone state and painful skin necrosis in people with protein C deficiency. Overlap with heparin lowers the risk.') +
      P('Interference.', 'Test each marker at the right time: antithrombin not during heparin or acute clot; protein C and S not on warfarin or during an acute clot (free protein S antigen can help); lupus anticoagulant not on heparin or DOACs unless the lab removes them; genetic tests (factor V Leiden, prothrombin G20210A) any time, on blood in an EDTA (ethylenediaminetetraacetic acid) tube.')],
    ['Story 5 of 5: Using the test',
      P('Who to test.', 'Unprovoked clot at a young age, clots at unusual sites, strong family history, recurrent pregnancy loss (antiphospholipid antibodies) and warfarin skin necrosis. After a provoked clot (surgery, trauma, immobility) the result rarely changes treatment, so routine testing is not advised.') +
      P('What it cannot tell you.', 'A negative panel does not exclude all thrombophilia (some are unknown). A positive result does not by itself mean lifelong treatment; the clinical history decides.') +
      P('Neighbours.', 'D-dimer, platelets, aPTT, prothrombin time, creatinine and urine protein (nephrotic syndrome). Relations: ' + R('thrombosis-testing', 'thrombophilia', 'thrombosis testing') + ', ' + R('prolonged-aptt-mixing', 'thrombophilia', 'prolonged aPTT and mixing study') + '.') +
      P('Recap.', 'Brake lost or factor changed → thrombin acts longer → venous clots; antibodies (APS) cause tube prolongation but patient clotting.<ol><li>Long aPTT that does not correct, with a clot: lupus anticoagulant.</li><li>Clot in a young person with a family history: brake tests and genetic tests, timed well.</li><li>Black skin patches on day 3 to 5 of warfarin: protein C deficiency.</li></ol><b>Trap:</b> a low protein C or antithrombin result drawn during an acute clot or on treatment is not proof of deficiency.')],
  ], [
    ['s', 'A 29-year-old has two miscarriages and a leg clot; aPTT is long and does not correct on mixing. Next tests?', 'Lupus anticoagulant confirmation (dRVVT with a phospholipid-excess step), anticardiolipin and anti-beta-2 glycoprotein I; repeat at least 12 weeks later to confirm APS.'],
    ['t', 'Why can a genetic test for factor V Leiden be sent at any time but a protein S level cannot?', 'The gene does not change with illness or drugs; protein S falls during acute clot, with warfarin, estrogen and in pregnancy.'],
    ['s', 'A 50-year-old has a calf clot after a long-haul flight and a hip operation. Should a full thrombophilia panel be sent?', 'Usually no: the clot was provoked, and the result would rarely change treatment. Test only if unprovoked, young, unusual site or strong family history.']
  ]);

  /* ================= Bleeding time ================= */
  Lab.story('bleeding-time', [
    ['Story 1 of 5: Origin and building blocks',
      P('The structures.', 'The skin has small blood vessels (capillaries and arterioles) just under the surface, lined by endothelium and wrapped in tissue. When a small vessel is cut, platelets (cell fragments from marrow) stick to the exposed collagen (the fibre in the wall) with the help of von Willebrand factor (vWF, a glue-like blood protein) and pack into a plug.') +
      P('What it is.', 'The bleeding time measures how long a standard small cut keeps bleeding. It reflects primary hemostasis (the first, platelet-plug phase of stopping bleeding): platelet number and function, vWF and the vessel wall. It does not measure clotting factors, which are tested by the prothrombin time (PT) and aPTT.') +
      P('Methods.', '<ul><li><b>Ivy:</b> a blood pressure cuff at 40 mmHg on the upper arm, a standard cut on the forearm, blot every 30 seconds; normal about 2 to 9 minutes by method.</li><li><b>Duke:</b> a stab in the earlobe; normal about 1 to 3 minutes; less standard.</li></ul>') +
      P('Where it begins.', 'A cut makes the vessel contract; platelets stick, activate and aggregate (bind each other); the plug seals the cut and bleeding stops.') +
      F([{ t: 'Standard skin cut', s: 'Ivy or Duke method', c: 'b' }, { t: 'Vessel narrows', s: 'platelets stick via vWF', c: 'h' }, { t: 'Platelets aggregate', s: 'plug forms', c: 'h' },
         { t: 'Bleeding stops', s: 'time recorded', c: 'h' }, { t: 'Long time', s: 'platelet or vWF problem', c: 'w' }, { t: 'Today: count, function tests', s: 'replace it', c: 'b' }], 3)],
    ['Story 2 of 5: Life, job and knock-on effects',
      T(['Finding', 'Meaning', 'What it can be'], [
        ['Prolonged bleeding time', 'The plug is weak or slow', 'Low platelet count; aspirin or clopidogrel; uremic platelets (kidney failure); von Willebrand disease; Glanzmann thrombasthenia (missing GPIIb/IIIa); Bernard-Soulier (missing GPIb)'],
        ['Normal bleeding time', 'Plug works', 'Does not exclude mild vWD; normal in hemophilia A or B and other clotting-factor lack (use PT and aPTT)']]) +
      P('Knock-on chain.', 'Weak plug → bleeding from skin and mucosa (nose, gums, uterus) → anemia from heavy periods or gut loss. Results that change: platelet count, platelet function analyzer (PFA-100) closure times, platelet aggregation, vWF antigen and activity.') +
      P('Why it is obsolete.', 'It is poorly reproducible (depends on cut depth, skin temperature, the operator), leaves a scar and does not predict surgical bleeding. Most labs now use the platelet count, the PFA-100 (a closure-time test), platelet aggregation tests and vWF assays instead.')],
    ['Story 3 of 5: When it is high',
      P('Long bleeding time.', 'A platelet count under about 100 ×10⁹/L can lengthen it; function disorders lengthen it even with a normal count (aspirin, clopidogrel, uremia, vWD, Glanzmann, Bernard-Soulier). Other anti-platelet drugs such as non-steroidal anti-inflammatory drugs also lengthen it.') +
      P('Result in patients on aspirin.', 'Aspirin blocks the enzyme cyclooxygenase-1 (COX-1) in platelets for their whole life (7 to 10 days), so the time stays long for a week.')],
    ['Story 4 of 5: When it is low or abnormal',
      P('Short bleeding time.', 'Not clinically useful; it can mean a good plug or a technique error.') +
      P('Abnormal in disease.', 'Normal in hemophilia and other factor deficiencies because those slow clotting after the platelet plug (secondary hemostasis). Heavy deep bleeding with a normal bleeding time points to clotting factors; mucosal bleeding with a long time points to platelets or vWF.')],
    ['Story 5 of 5: Using the test',
      P('What it tells you.', 'It was a bedside screen for primary hemostasis. In current practice the order is: platelet count and film; PT and aPTT; then PFA-100, aggregation and vWF if mucosal bleeding persists.') +
      P('What it cannot tell you.', 'It cannot name the cause or predict surgical bleeding. It is not recommended before surgery.') +
      P('Neighbours.', 'Platelet count, PT, aPTT, fibrinogen, D-dimer. This test has no relation page of its own, so use the bleeding work-up relation (platelet count, PT, aPTT and fibrinogen together) from the D-dimer and platelets page.') +
      P('Recap.', 'Cut → platelets and vWF plug → bleeding stops (time).<ol><li>Mucosal bleeding with normal PT and aPTT: platelets or vWF.</li><li>Deep, joint bleeding with long aPTT: clotting factors.</li><li>Do not order a bleeding time; order the count, PFA-100 or vWF tests.</li></ol><b>Trap:</b> a normal bleeding time does not exclude mild von Willebrand disease.')],
  ], [
    ['s', 'A woman has heavy periods and nosebleeds; platelets 260 ×10⁹/L, PT and aPTT normal. Which tests replace the bleeding time?', 'PFA-100 closure times, vWF antigen and activity (ristocetin cofactor) and factor VIII, platelet aggregation studies; von Willebrand disease is the commonest cause.'],
    ['t', 'Why is the bleeding time normal in hemophilia A despite severe bleeding?', 'Hemophilia is a clotting-factor problem (secondary hemostasis); the platelet plug forms normally, but the fibrin mesh cannot reinforce it.'],
    ['s', 'A patient took aspirin yesterday and has a long bleeding time with a normal count. What explains it, and how long does it last?', 'Aspirin irreversibly blocks platelet COX-1, so thromboxane A2 is not made and platelets are not activated. It lasts the platelet lifespan, about 7 to 10 days.']
  ]);
})();
