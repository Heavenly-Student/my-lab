/* Segment G13: inflammation and autoimmunity (crp, procalcitonin, rf-ccp, aso, ana) as full five-block stories (template C: the trigger, the course in time, organ damage, reading the markers, next steps). Rules R1 to R6 in tools/background-plan.js. Standard teaching, not searched online; numbers follow RANGES.md and the existing test text. */
(function () {
  var P = Lab.sp, F = Lab.flow, T = Lab.table, R = Lab.rel;

  /* ================= C-reactive protein ================= */
  Lab.story('crp', [
    ['Story 1 of 5: The trigger and how it spreads',
      P('The structures.', 'The liver (a large organ under the right ribs; its cells are hepatocytes) makes C-reactive protein (CRP). CRP is a ring-shaped protein built from five identical units (a pentraxin, “five berries”). Macrophages (scavenger cells in tissue) and fat cells release interleukin-6 (IL-6, a messenger protein) when tissue is infected, injured or inflamed (inflammation is the body’s response of heat, swelling and extra blood flow).') +
      P('What it is.', 'CRP is an acute-phase protein: its level rises fast in inflammation. It sticks to phosphocholine (a fat part exposed on dead cells and many bacteria), switches on complement (a chain of blood proteins that tag and kill microbes) and helps phagocytes (eating cells) remove the target.') +
      P('Where it begins.', 'The trigger is infection, injury, surgery, a heart attack, cancer or an autoimmune flare. IL-6 travels in blood to the liver, where it tells hepatocytes to switch on the CRP gene. Cytokines (messenger proteins) other than IL-6 add to it.') +
      F([{ t: 'Infection or injury', s: 'trigger', c: 'b' }, { t: 'Macrophages release IL-6', s: 'messenger protein', c: 'h' }, { t: 'Liver makes CRP', s: 'within hours', c: 'h' },
         { t: 'CRP tags target', s: 'complement, eating cells', c: 'h' }, { t: 'Cause controlled', s: 'IL-6 falls', c: 'h' }, { t: 'CRP falls fast', s: 'half-life about 19 hours', c: 'w' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'CRP rises within 6 to 8 hours, peaks at 36 to 50 hours and falls quickly once the cause is controlled; its half-life is about 19 hours. So it follows the illness day by day, which makes it better than the erythrocyte sedimentation rate (ESR) for monitoring. After surgery it peaks on day 2 or 3 and falls if there is no complication.') +
      P('Order of the response.', '<ol><li>Hour 0: trigger and IL-6 release.</li><li>6 to 8 hours: CRP first detectable.</li><li>36 to 50 hours: peak.</li><li>A falling level after treatment shows control; a second rise shows a complication or new infection.</li></ol>') +
      P('Range.', 'Normal about 8 mg/L (0.8 mg/dL) or below; labs print 5 to 10. The test is latex-enhanced immunoturbidimetry (antibody-coated beads that make the sample cloudy). A rapid kit (the ichroma fluorescence cartridge) uses below 5 mg/L; the insert of your own kit always wins. High-sensitivity CRP (hs-CRP) is used when the patient is well: below 1 mg/L low risk, 1 to 3 average, above 3 high cardiovascular risk.')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'The CRP rise itself is a marker more than a poison. Persistent low-grade inflammation (raised hs-CRP) is linked to artery plaque (atherosclerosis: fatty patches in artery walls), to obesity and to diabetes. Above 100 mg/L the underlying cause (bacterial infection, major inflammation, tissue injury) is the real danger: it can lead to sepsis, organ failure or rupture of a plaque.') +
      P('Results that change with it.', 'White blood cells and neutrophils rise, procalcitonin (a bacterial infection marker) may rise, platelets rise (reactive thrombocytosis), albumin falls (a negative acute-phase protein) and the ESR climbs more slowly. Troponin and brain natriuretic peptide (BNP) are checked in chest pain.')],
    ['Story 4 of 5: Reading the markers',
      T(['Question', 'CRP', 'ESR', 'Procalcitonin'], [
        ['Speed', 'Hours (half-life about 19 h)', 'Days; falls slowly', 'Rises in 3 to 6 h'],
        ['Affected by', 'Liver function; not by anemia', 'Anemia, age, sex, fibrinogen, rouleaux', 'Kidney failure, trauma, surgery'],
        ['Best use', 'Follow inflammation and response to treatment', 'Polymyalgia, giant cell arteritis, slow trends', 'Suggests bacterial infection; guides stopping antibiotics']]) +
      P('Levels.', 'Very high (above 100 mg/L): bacterial infection or major inflammation. Low in many viral infections and often in systemic lupus erythematosus (SLE) unless there is serositis (inflamed linings of heart, lung or belly) or infection.') +
      P('False or non-infectious causes.', 'Heart attack, surgery, trauma, cancer, flares of rheumatoid arthritis or inflammatory bowel disease. Low CRP despite infection: severe liver failure (the liver cannot make it) or the first hours.')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Order CRP to follow a known inflammation or infection, to judge treatment response and, with the culture, to decide if infection is bacterial. In a well patient, hs-CRP adds to cholesterol in risk scoring.') +
      P('Limits.', 'CRP does not name the cause or organ. A single value in the first hours can mislead: repeat in 24 hours if the patient is unwell. Rapid cartridges are for screening; a confirmatory test (blood culture, imaging, troponin) is needed.') +
      P('Neighbours.', 'ESR, procalcitonin, white cell count, albumin, troponin, BNP, D-dimer. Relations: ' + R('autoimmune-panel', 'crp', 'autoimmune panel') + ', ' + R('chest-pain-markers', 'crp', 'chest pain markers') + ', ' + R('lipids-and-mi', 'crp', 'lipids, hs-CRP and troponin') + ', ' + R('fever-tropical-timing', 'crp', 'fever in the traveller') + '.') +
      P('Recap.', 'Trigger → IL-6 → liver → CRP in 6 to 8 hours → peak 36 to 50 hours → falls with control.<ol><li>CRP above 100 mg/L: think bacterial infection or major inflammation.</li><li>CRP falling by about half a day: treatment is working.</li><li>Low CRP with active SLE or a very early illness does not exclude disease.</li></ol><b>Trap:</b> using one early value to rule infection out.')],
  ], [
    ['c', 'CRP is 140 mg/L on day 1 of fever and 60 mg/L two days after antibiotics. Is that a good response?', 'Yes. With a half-life of about 19 hours, a fall of more than half in 2 days fits good control. A second rise would suggest a complication.'],
    ['t', 'Why can CRP be low in active SLE but high after surgery?', 'In SLE inflammation is driven mostly by interferons, so IL-6 and CRP stay low unless there is serositis or infection. Surgery releases IL-6 from injured tissue, so CRP rises and peaks at about day 2 or 3.'],
    ['s', 'A well woman has hs-CRP 2.4 mg/L and LDL 130 mg/dL. What does hs-CRP add?', 'It is in the average risk band (1 to 3) and adds to the lipid-based risk score. It is not a diagnostic test; repeat when well, and above 10 mg/L look for an infection or inflammation first.']
  ]);

  /* ================= Procalcitonin ================= */
  Lab.story('procalcitonin', [
    ['Story 1 of 5: The trigger and how it spreads',
      P('The structures.', 'The thyroid (a butterfly-shaped gland in the front of the neck) holds C cells that make calcitonin (a calcium-lowering hormone) from a larger precursor, procalcitonin (PCT, 116 amino acids long). In health almost all PCT is cut to calcitonin inside the C cells, so little PCT reaches blood (below 0.1 ng/mL).') +
      P('What it is.', 'In severe bacterial infection many tissues (liver, lungs, gut and fat) release uncut PCT directly into blood. It is a marker, not a toxin.') +
      P('Where it begins.', 'Bacteria and their toxins trigger interleukins and tumour necrosis factor (TNF, a messenger protein), which switch on PCT release in many tissues. In viral infection interferon-gamma holds PCT release down, so a low value favours a viral cause.') +
      F([{ t: 'Bacteria and toxins', s: 'trigger', c: 'b' }, { t: 'Interleukins and TNF', s: 'messenger proteins', c: 'h' }, { t: 'Many tissues release PCT', s: 'not just thyroid', c: 'h' },
         { t: 'Level rises in 3 to 6 h', s: 'peak 12 to 24 h', c: 'h' }, { t: 'Infection controlled', s: 'half-life about a day', c: 'h' }, { t: 'PCT falls', s: 'supports stopping drugs', c: 'w' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'PCT rises in about 3 to 6 hours, peaks at 12 to 24 hours and falls with a half-life of about a day when infection is controlled. It is faster than C-reactive protein (CRP) to start, and it falls more slowly than a good clinical recovery suggests, so trends over days matter.') +
      P('Order.', '<ol><li>Bacterial infection starts and cytokines rise.</li><li>PCT up within 3 to 6 hours.</li><li>Peak at 12 to 24 hours.</li><li>Fall by 80% or to below 0.5 ng/mL with effective treatment.</li></ol>')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'High PCT marks a systemic response: from a local infection (pneumonia, urinary tract) to bacteremia (bacteria in blood) → sepsis (dysregulated response to infection) → organ failure of kidney, lung, liver and circulation. The kidney clears PCT, so kidney failure raises levels and prolongs them.') +
      P('Results that change.', 'CRP and white cell count rise; lactate (a marker of poor tissue oxygen) rises in severe sepsis; creatinine and platelets show organ damage; blood cultures are drawn to find the organism.')],
    ['Story 4 of 5: Reading the markers',
      T(['PCT (ng/mL)', 'Meaning (typical)'], [
        ['Below 0.1', 'Bacterial infection unlikely'],
        ['0.1 to 0.5', 'Possible local or early infection'],
        ['Above 0.5', 'Systemic bacterial infection likely'],
        ['Above 2', 'High risk of sepsis'],
        ['Falling by 80% or below 0.5 on treatment', 'Supports stopping antibiotics']]) +
      P('False rises.', 'Major surgery, trauma, burns, cardiogenic shock (heart pump failure), kidney failure, newborns in the first 2 days, and medullary thyroid or small-cell lung cancer.') +
      P('False lows.', 'Very early infection (first few hours) and localized infections such as an abscess (a walled-off pocket of pus).')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Order PCT with CRP and cultures when sepsis is suspected, and repeat every 1 to 2 days to decide when antibiotics can be stopped. A low value does not replace clinical judgment.') +
      P('Limits.', 'PCT does not name the organism or the site, and it can be wrong in the first hours, in localized infection and in kidney failure. See also the CRP story for the speed of CRP and the erythrocyte sedimentation rate (ESR) and the blood culture story for finding the organism; there is no relation page for PCT yet.') +
      P('Recap.', 'Bacteria → interleukins and TNF → many tissues release PCT → rises in 3 to 6 hours → falls with control.<ol><li>Below 0.1: bacterial infection unlikely.</li><li>Above 2: high sepsis risk, treat at once.</li><li>Fall by 80% or below 0.5: antibiotics can stop.</li></ol><b>Trap:</b> a very early or localized infection can still have a low PCT, and kidney failure or surgery can raise it without infection.')],
  ], [
    ['s', 'A patient with pneumonia has PCT 3.2 ng/mL on day 1 and 0.5 ng/mL on day 5, and is clinically better. What is the decision?', 'PCT has fallen by about 84% and is at 0.5: this supports stopping antibiotics together with clinical recovery. Check the clinical picture first.'],
    ['t', 'Two hours after the start of a fever PCT is 0.2 ng/mL. Does that exclude sepsis?', 'No. PCT takes 3 to 6 hours to rise; this is too early. Repeat in 6 to 12 hours and take blood cultures.'],
    ['t', 'A dialysis patient with no fever has PCT 1.8 ng/mL. How do you read it?', 'Kidney failure raises PCT because clearance falls. Interpret it with the trend and the clinical picture rather than treating the number alone.']
  ]);

  /* ================= RF and anti-CCP ================= */
  Lab.story('rf-ccp', [
    ['Story 1 of 5: The trigger and how it spreads',
      P('The structures.', 'A synovial joint (a movable joint such as a knuckle) is lined by the synovium (a thin membrane that makes lubricating fluid). Inside, cartilage (smooth cushioning tissue) covers the bone ends. In rheumatoid arthritis (RA) the synovium becomes inflamed and thick (pannus) and eats into cartilage and bone.') +
      P('What they are.', 'Rheumatoid factor (RF) is an autoantibody (an antibody against the body’s own protein), usually immunoglobulin M (IgM), that binds the Fc part (the stem) of immunoglobulin G (IgG). Antibodies to cyclic citrullinated peptide (CCP; called anti-CCP) bind peptides in which the enzyme peptidylarginine deiminase has changed arginine into citrulline (a process called citrullination, which occurs in inflamed joints and, with smoking, in the lung).') +
      P('Where it begins.', 'Genes (certain tissue-type genes called human leukocyte antigen (HLA) types) plus smoking and infection break immune tolerance (the rule that the body ignores itself). B cells then make RF and anti-CCP, sometimes years before joint pain.') +
      F([{ t: 'Gene risk and smoking', s: 'citrullination', c: 'b' }, { t: 'Tolerance lost', s: 'B cells make autoantibody', c: 'h' }, { t: 'RF and anti-CCP appear', s: 'sometimes years early', c: 'h' },
         { t: 'Synovium inflamed', s: 'pannus forms', c: 'h' }, { t: 'Cartilage and bone eroded', s: 'deformed joint', c: 'w' }, { t: 'Other organs involved', s: 'lung, skin, eyes, vessels', c: 'w' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'Anti-CCP and RF can appear years before symptoms (a pre-clinical phase). Then painful, swollen small joints of the hands and feet with morning stiffness of more than an hour arrive over weeks, usually on both sides. Untreated disease erodes bone within the first year or two.') +
      P('Order.', '<ol><li>Pre-clinical: antibodies without symptoms.</li><li>Early arthritis: synovitis in several small joints.</li><li>Established disease: erosions on X-ray, deformity.</li><li>Treatment suppresses activity; antibodies usually stay positive.</li></ol>') +
      P('Method.', 'RF by latex agglutination or nephelometry; anti-CCP by enzyme-linked immunosorbent assay (ELISA, a plate test that uses a colour-producing antibody).')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'Inflamed synovium → cartilage loss → bone erosion → joint damage. Outside the joint: the lung (fibrosis, nodules), skin (rheumatoid nodules), eyes (scleritis, dry eyes), blood vessels (vasculitis) and, in a few patients, the spleen with low neutrophils (Felty syndrome). Anemia of chronic disease and raised C-reactive protein (CRP) follow.') +
      P('Results that change.', 'CRP and erythrocyte sedimentation rate (ESR) rise with activity; hemoglobin falls; platelets rise; joint X-rays show erosions. RF and anti-CCP stay positive and do not track activity.')],
    ['Story 4 of 5: Reading the markers',
      T(['', 'RF', 'Anti-CCP'], [
        ['Sensitivity in RA', 'About 70 to 80%', 'About 60 to 70%'],
        ['Specificity', 'Moderate (many false positives)', 'High (about 95%)'],
        ['Early disease', 'Often absent', 'Can be present before symptoms'],
        ['Other positives', 'Sjögren syndrome, systemic lupus erythematosus (SLE), hepatitis C, endocarditis, tuberculosis, cryoglobulinemia, older healthy adults', 'Rare; some tuberculosis, hepatitis C']]) +
      P('Interpretation.', 'A high-titer result (more than 3 times the upper limit) scores more than a low one in the 2010 American College of Rheumatology (ACR) and European Alliance of Associations for Rheumatology (EULAR) classification, and anti-CCP positivity predicts erosive disease. About one in four patients with RA is seronegative, so a negative result never excludes it.')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'RF and anti-CCP help diagnose RA and give prognosis in a patient with suspicious joints. Order them together: anti-CCP adds specificity.') +
      P('What not to do.', 'Do not use them to track disease activity and do not repeat them for monitoring; use CRP or ESR and a clinical score.') +
      P('Neighbours.', 'CRP, ESR, antinuclear antibody (ANA) test, complement, full blood count. Relation: ' + R('autoimmune-panel', 'rf-ccp', 'autoimmune panel') + '.') +
      P('Recap.', 'Gene and smoking → autoantibody → synovitis → bone erosion.<ol><li>Positive anti-CCP with arthritis: RA is likely, treat early.</li><li>Positive RF alone in an older healthy person: probably a false positive.</li><li>Negative RF and anti-CCP do not exclude RA.</li></ol><b>Trap:</b> repeating RF to follow the disease.')],
  ], [
    ['s', 'A 52-year-old woman has 3 months of symmetric swollen finger joints and 2 hours of morning stiffness. RF is negative, anti-CCP is strongly positive. Does the negative RF exclude RA?', 'No. About one in four with RA is RF-negative; anti-CCP is about 95% specific, so this strongly supports RA. Refer early and monitor activity with CRP or ESR and a clinical score.'],
    ['t', 'A healthy 78-year-old has a positive RF and no joint symptoms. What does it mean?', 'RF has many false positives, including older adults, chronic infection and hepatitis C. It is not a diagnosis; anti-CCP is more specific, and treatment is not started without symptoms.'],
    ['t', 'Why should RF not be repeated every 3 months in a patient with RA?', 'RF does not track disease activity; the titer does not guide treatment. Use CRP or ESR and a clinical score instead.']
  ]);

  /* ================= ASO ================= */
  Lab.story('aso', [
    ['Story 1 of 5: The trigger and how it spreads',
      P('The structures.', 'Group A Streptococcus (also called Streptococcus pyogenes) is a round bacterium that grows in chains. It lives in the throat (pharynx, the passage behind the mouth) and on the skin. It makes streptolysin O (SLO, a toxin that bursts red cells and is destroyed by oxygen).') +
      P('What it is.', 'Antistreptolysin O (ASO) is the antibody that the body makes against streptolysin O. It shows a recent group A streptococcal infection; it does not show that an infection is current.') +
      P('Entry and spread.', 'Spread is by droplets (throat infection, pharyngitis) or by skin contact (impetigo, a crusted skin infection). The bacteria stay local, but the immune response to them can later attack the body.') +
      F([{ t: 'Strep throat or impetigo', s: 'group A Streptococcus', c: 'b' }, { t: 'Immune response', s: 'ASO rises after a week', c: 'h' }, { t: 'ASO peaks', s: '3 to 5 weeks', c: 'h' },
         { t: 'Heart, joints, brain', s: 'rheumatic fever', c: 'w' }, { t: 'Kidney filters', s: 'post-strep nephritis', c: 'w' }, { t: 'ASO falls', s: 'over months', c: 'h' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'ASO rises about 1 week after infection, peaks at 3 to 5 weeks and falls over several months. A single value shows past exposure; a rising titer in two samples (paired sera, taken 2 to 4 weeks apart) shows recent infection. Above about 200 international units (IU)/mL (age-dependent) supports recent infection.') +
      P('Order of events.', '<ol><li>Infection of throat or skin.</li><li>About 1 week: ASO begins to rise.</li><li>Acute rheumatic fever appears about 2 to 4 weeks after a throat infection; post-streptococcal glomerulonephritis (PSGN) about 1 to 3 weeks after a throat infection and 3 to 6 weeks after a skin infection.</li><li>ASO falls over months.</li></ol>') +
      P('Method.', 'Latex agglutination (latex beads that clump) or nephelometry (light scatter).')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', '<b>Acute rheumatic fever:</b> antibodies against streptococcal proteins also bind the body’s own tissue (molecular mimicry, look-alike molecules) → carditis (heart inflammation, with a new murmur), migratory arthritis (pain moving from joint to joint), Sydenham chorea (jerky movements from brain involvement), skin signs (erythema marginatum, nodules). Evidence of a preceding streptococcal infection is part of the Jones criteria (the diagnostic checklist).') +
      P('<b>PSGN:</b> antibody-antigen lumps (immune complexes) lodge in the glomeruli (the kidney’s filter units) → cola-coloured urine, swelling, high blood pressure, low C3 on a complement test.') +
      P('Results that change.', 'Urine blood and protein, creatinine, C3, C-reactive protein (CRP) and the erythrocyte sedimentation rate (ESR); an echocardiogram (heart ultrasound) and electrocardiogram show the heart.')],
    ['Story 4 of 5: Reading the markers',
      T(['Marker', 'Rise and use'], [
        ['ASO', 'Rises at 1 week, peaks at 3 to 5 weeks; raised after sore throat in most patients, often normal after skin infection'],
        ['Anti-DNase B (antibody to another strep enzyme)', 'More reliable after skin infection; use together with ASO to catch most post-streptococcal cases'],
        ['C3', 'Low in PSGN; returns to normal in 6 to 8 weeks'],
        ['Throat culture or rapid antigen test', 'Diagnoses current pharyngitis, which ASO cannot']]) +
      P('False results and groups.', 'Early antibiotics can blunt the response; ASO ranges rise in school-age children; a single high value shows past, not current, infection.')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Order ASO (with anti-DNase B) when rheumatic fever or PSGN is suspected after a sore throat or skin infection, to show the preceding streptococcal infection. Repeat in 2 to 4 weeks if the first value is borderline.') +
      P('What it is not for.', 'ASO does not diagnose acute pharyngitis; that is a throat culture or rapid antigen test.') +
      P('Neighbours.', 'Anti-DNase B, C3, urine tests, CRP and ESR, electrocardiogram (ECG) and echocardiogram. Relation: ' + R('post-strep-sequelae', 'aso', 'after a streptococcal infection') + '.') +
      P('Recap.', 'Strep infection → ASO at 1 week → peak at 3 to 5 weeks → heart, joints, brain or kidney.<ol><li>Migrating joint pain and a murmur after a sore throat: think rheumatic fever; ASO supports prior infection.</li><li>Cola urine after impetigo with normal ASO: send anti-DNase B.</li><li>A raised ASO does not mean current strep throat.</li></ol><b>Trap:</b> using ASO to diagnose a sore throat.')],
  ], [
    ['s', 'An 8-year-old, 3 weeks after a sore throat with fever, has painful moving joints and a new murmur. Which test shows the preceding streptococcal infection and what do you expect?', 'ASO with anti-DNase B; ASO is likely raised near its peak (3 to 5 weeks). This fits acute rheumatic fever (Jones criteria); add an electrocardiogram and an echocardiogram.'],
    ['t', 'A child has cola-coloured urine 3 weeks after impetigo. ASO is normal. Does that exclude post-streptococcal glomerulonephritis?', 'No. ASO is often normal after skin infection. Send anti-DNase B, check C3 (low in PSGN), urine and creatinine.'],
    ['t', 'A child with a raised ASO and a sore throat today: does this prove current strep throat?', 'No. ASO rises about a week after infection and stays raised for months. Acute pharyngitis is diagnosed by throat culture or a rapid antigen test.']
  ]);

  /* ================= ANA ================= */
  Lab.story('ana', [
    ['Story 1 of 5: The trigger and how it spreads',
      P('The structures.', 'Every cell has a nucleus (the control centre holding DNA and proteins). Antinuclear antibodies (ANA) are autoantibodies (antibodies against the body’s own molecules) that bind components of the nucleus: DNA, histones (DNA packaging proteins), and extractable nuclear antigens (ENA, nuclear proteins that can be washed out of cells).') +
      P('What it is.', 'ANA is a screening test. In indirect immunofluorescence (IFA), the patient’s serum is put on HEp-2 cells (human cells grown in a dish, with large nuclei); a glowing antibody labelled with a dye shows where antibody bound. The result is a titer (the highest dilution that is still positive, for example 1:160) and a pattern.') +
      P('Where it begins.', 'Genes, hormones (more common in women), sunlight, viruses and some drugs break immune tolerance (the rule that the body ignores itself). Cells that die are not cleared well; their nuclear fragments are seen by B cells, which make ANA. The antibodies and nuclear fragments form immune complexes (lumps of antibody and antigen).') +
      F([{ t: 'Gene and trigger', s: 'tolerance lost', c: 'b' }, { t: 'B cells make ANA', s: 'against nuclear parts', c: 'h' }, { t: 'Immune complexes form', s: 'lodge in tissues', c: 'h' },
         { t: 'Skin, joints, kidney', s: 'inflammation', c: 'w' }, { t: 'Clinical disease', s: 'lupus and relatives', c: 'w' }, { t: 'Specific antibodies', s: 'name the disease', c: 'h' }], 3)],
    ['Story 2 of 5: The course in time',
      P('Timeline.', 'Autoantibodies can appear years before illness. Connective tissue diseases (disease of the supporting tissue: lupus, scleroderma, Sjögren syndrome, myositis) flare and settle over years. ANA titer does not track activity; specific antibodies (anti-dsDNA) do in some diseases.') +
      P('Order.', '<ol><li>Screening: ANA by IFA.</li><li>If positive: specific antibodies (anti-dsDNA, ENA panel).</li><li>Tests of organ damage: urine, creatinine, blood count, complement.</li><li>Follow with anti-dsDNA and complement when lupus is known.</li></ol>') +
      P('Patterns.', 'Homogeneous (dsDNA, histones), speckled (Smith antigen, ribonucleoprotein (RNP), Sjögren syndrome antigen A (SSA, also called Ro) and antigen B (SSB, also called La)), nucleolar (scleroderma), centromere (CREST syndrome, limited scleroderma: calcium lumps, Raynaud phenomenon, gullet problems, tight finger skin, small red vessels).')],
    ['Story 3 of 5: What it does to the body',
      P('Organ chain.', 'Immune complexes lodge in the skin (butterfly rash, light-sensitive rash), joints (arthritis), kidney (lupus nephritis: filter inflammation with protein and blood in urine), blood (low cells), serous linings (pleurisy, pericarditis) and brain. In Sjögren syndrome, tear and saliva glands are attacked; in scleroderma, skin and lung scar; in myositis, muscle is inflamed.') +
      P('Special risk.', 'Antibodies to SSA/Ro and SSB/La cross the placenta and can cause neonatal lupus and congenital heart block (a slow heartbeat in the baby).') +
      P('Results that change.', 'Complement C3 and C4 fall in active lupus, anti-dsDNA rises, hemoglobin, white cells and platelets fall, urine shows protein and blood, creatinine rises.')],
    ['Story 4 of 5: Reading the markers',
      P('Titer and prevalence.', 'ANA is positive in many healthy people: in the multi-laboratory study by Tan of healthy adults it was about 32% at 1:40, 13% at 1:80, 5% at 1:160 and 3% at 1:320. A titer of 1:160 is a common clinical cut-off (about 95% of healthy people are below it); 1:80 is the entry level in the 2019 European Alliance of Associations for Rheumatology (EULAR) and American College of Rheumatology (ACR) classification of systemic lupus erythematosus (SLE).') +
      T(['Antibody', 'Disease', 'Note'], [
        ['dsDNA', 'SLE', 'Specific; level tracks activity and nephritis'],
        ['Sm', 'SLE', 'Very specific; does not track activity'],
        ['SSA/Ro and SSB/La', 'Sjögren syndrome, neonatal lupus, subacute cutaneous lupus', 'Cross the placenta: congenital heart block risk'],
        ['Centromere', 'Limited scleroderma (CREST)', 'Centromere pattern'],
        ['Scl-70 (topoisomerase I)', 'Diffuse scleroderma', 'Lung fibrosis risk'],
        ['RNP (high titer)', 'Mixed connective tissue disease', 'Speckled'],
        ['Jo-1', 'Antisynthetase syndrome', 'May be ANA-negative'],
        ['Histone', 'Drug-induced lupus', 'Hydralazine, procainamide, isoniazid'],
        ['Mitochondrial (AMA)', 'Primary biliary cholangitis', 'Separate from ANA']]) +
      P('Negatives.', 'A negative ANA makes SLE unlikely (sensitivity above 95%), but some conditions (Sjögren syndrome, myositis with anti-Jo-1) can be ANA-negative by IFA.')],
    ['Story 5 of 5: Next steps',
      P('Use.', 'Order ANA only when a connective tissue disease is suspected (rash, arthritis, serositis, low cells, kidney disease). If positive, send the specific antibodies the pattern and symptoms suggest, plus complement, urine and creatinine.') +
      P('Limits.', 'A positive ANA alone is not a diagnosis. Low titers are common in healthy people, older adults, infection and with some drugs. Do not repeat ANA for monitoring.') +
      P('Neighbours.', 'Anti-dsDNA, ENA, complement C3 and C4, rheumatoid factor, C-reactive protein (CRP), urine. Relation: ' + R('autoimmune-panel', 'ana', 'autoimmune panel') + '.') +
      P('Recap.', 'Tolerance lost → ANA → immune complexes → skin, joint, kidney.<ol><li>High-titer ANA with a typical picture: send specific antibodies and complement.</li><li>Low-titer ANA, no symptoms: probably normal.</li><li>Positive anti-SSA in a pregnant woman: watch the baby’s heart.</li></ol><b>Trap:</b> treating a low-titer ANA as disease.')],
  ], [
    ['s', 'A 30-year-old woman has fatigue, joint pain and a facial rash; ANA is 1:640 homogeneous. Which tests follow?', 'Anti-dsDNA, anti-Sm, ENA panel (SSA, SSB, RNP), complement C3 and C4, blood count, urine protein and blood, and creatinine to look for lupus nephritis.'],
    ['t', 'A healthy 35-year-old with no symptoms has ANA 1:80 speckled. What is its meaning?', 'About 13% of healthy adults are positive at 1:80; at this low titer without clinical features it is non-specific. Do not pursue further tests unless symptoms appear.'],
    ['s', 'A pregnant woman with Sjögren syndrome is anti-SSA positive. What is the fetal risk and what is done?', 'Anti-SSA/Ro crosses the placenta and can cause congenital heart block (neonatal lupus). Monitor fetal heart rhythm with echocardiography in the second trimester.']
  ]);
})();
