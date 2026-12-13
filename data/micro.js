/* Microbiology: ENT cultures. */
(function () {
var M = Lab.mk('ent-cultures');

M('ent-specimens', 'ENT specimens: throat, nose, ear, sinus', 'What is collected, what grows and when to reject.',
 [['Common specimens and targets', Lab.table(['Site', 'Targets', 'Notes'], [['Throat swab', 'Group A beta-hemolytic <i>Streptococcus</i> (<i>S. pyogenes</i>), <i>Corynebacterium diphtheriae</i> if requested, <i>Candida</i>', 'Rapid antigen test plus culture; bacitracin-sensitive beta-hemolysis on blood agar'], ['Nasal swab', '<i>S. aureus</i>/MRSA screening', 'Both nares'], ['Ear swab', 'Otitis externa: <i>Pseudomonas</i>, <i>S. aureus</i>, fungi', 'Otitis media needs tympanocentesis fluid'], ['Sinus aspirate', '<i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>Moraxella</i>', 'Needle aspiration is the proper specimen']])],
  ['Culture media', '<ul><li><b>Blood agar:</b> general growth; hemolysis pattern (alpha, beta, gamma).</li><li><b>Chocolate agar:</b> fastidious organisms such as <i>Haemophilus</i> and <i>Neisseria</i>.</li><li><b>MacConkey:</b> gram-negative rods; lactose fermenters are pink.</li><li><b>Sabouraud:</b> fungi.</li><li>Loeffler or tellurite for diphtheria: notify the lab if suspected.</li></ul>']],
 ['<b>Collect before antibiotics.</b> Throat swab: depress the tongue, swab both tonsils and the posterior pharynx, avoid touching the tongue, cheeks or teeth (saliva contaminates).', 'Use the correct swab and transport medium (Amies), label, and send promptly; transport within 2 hours at room temperature or refrigerate if longer, per policy. Do not freeze.', 'Reject: unlabeled, leaking, dry swab, saliva instead of a swab, over 24 to 48 hours old, wrong transport medium.', 'Diphtheria suspected: special request and phone the lab; very high infection control priority.'],
 [['r', 'Which organism is the main target of a throat swab culture?', 'Group A beta-hemolytic Streptococcus (<i>S. pyogenes</i>).'],
  ['r', 'What does chocolate agar grow that blood agar often cannot?', 'Fastidious organisms such as <i>Haemophilus influenzae</i>.'],
  ['s', 'A throat swab arrives dry and 3 days old. What do you do?', 'Reject and request a new swab in transport medium, because organisms die and results are unreliable.'],
  ['s', 'Why is the rapid strep test negative but culture still ordered in children?', 'The rapid test is less sensitive; a negative result in children should be confirmed by culture.']],
 ['micro-workflow']);

M('gram-stain', 'Gram stain and identification basics', 'Steps, colors and common errors.',
 [['Steps', Lab.flow([{ t: 'Crystal violet', s: '1 min', c: 'b' }, { t: 'Gram’s iodine', s: '1 min (mordant)', c: 'b' }, { t: 'Decolorize', s: 'alcohol/acetone, 5 to 10 s', c: 'w' }, { t: 'Safranin', s: '30 to 60 s (counterstain)', c: 'h' }], 2) + '<p><b>Gram-positive</b> stay purple (thick peptidoglycan); <b>Gram-negative</b> lose the crystal violet and stain pink. Over-decolorizing makes gram-positives look gram-negative; under-decolorizing does the opposite. Use a fresh smear, heat- or methanol-fix, and use controls (<i>S. aureus</i> positive, <i>E. coli</i> negative).</p>'],
  ['Quick identification', '<ul><li><b>Catalase:</b> positive = <i>Staphylococcus</i>; negative = <i>Streptococcus</i>.</li><li><b>Coagulase:</b> positive = <i>S. aureus</i>.</li><li><b>Bacitracin:</b> Group A strep susceptible. <b>Optochin:</b> <i>S. pneumoniae</i> susceptible (alpha-hemolytic).</li><li><b>Oxidase:</b> <i>Pseudomonas</i>, <i>Neisseria</i> positive.</li></ul>']],
 ['Use thin smears; old cultures (over 24 hours) of gram-positives may stain gram-negative.', 'Keep reagents capped and filtered; run control slides with each new batch.'],
 [['r', 'Which step of the Gram stain is the most critical?', 'Decolorization, because over- or under-decolorizing changes the result.'],
  ['r', 'What color do gram-negative bacteria stain?', 'Pink/red (safranin counterstain).'],
  ['r', 'Which test separates Staphylococcus from Streptococcus?', 'Catalase (positive in Staphylococcus).'],
  ['s', 'A gram-positive coccus in clusters, coagulase positive. Identify.', '<i>Staphylococcus aureus</i>.']],
 ['micro-workflow']);

M('susceptibility', 'Antimicrobial susceptibility testing', 'Kirby-Bauer disk diffusion and why standardization matters.',
 [['Kirby-Bauer', '<p>Prepare a suspension equal to a <b>0.5 McFarland</b> standard, lawn it on <b>Mueller-Hinton agar</b> (4 mm deep), apply antibiotic disks within 15 minutes, incubate at 35 °C for 16 to 18 hours and measure the zone of inhibition. Compare with CLSI or EUCAST tables to report <b>S</b> (susceptible), <b>I</b> (intermediate/susceptible-increased exposure) or <b>R</b> (resistant). MIC testing (broth microdilution, E-test) gives a numeric value.</p>'],
  ['Quality control', '<p>Test reference strains (e.g. <i>E. coli</i> ATCC 25922, <i>S. aureus</i> ATCC 25923) regularly; check disk storage, agar depth and inoculum. Alert for resistance mechanisms: MRSA (cefoxitin disk), ESBL, carbapenemase; report critical resistance promptly.</p>']],
 ['Too heavy inoculum gives smaller zones; too light gives larger zones; delayed disk application also changes zones.', 'Store disks frozen or per manufacturer; let them reach room temperature before opening.'],
 [['r', 'What is the McFarland standard used for?', 'To standardize the inoculum density (0.5 ≈ 1.5 ×10⁸ CFU/mL).'],
  ['r', 'Which agar is used for disk diffusion?', 'Mueller-Hinton agar.'],
  ['s', 'Inhibition zones are all smaller than expected, including for the control strain. Possible cause?', 'Inoculum too heavy, disks too old, or agar too thick; repeat with correct standardization and review QC.']],
 ['micro-workflow']);
})();
