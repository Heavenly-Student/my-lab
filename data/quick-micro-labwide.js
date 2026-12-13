/* Quick Guide cards: Microbiology and Lab-wide topics.
   Same format as data/quick-chemistry.js. For process topics (collection, QC, professional scenarios) the
   optional fields wT/mT/rT/hiT/loT/cT/cH relabel the sections so the card still fits the topic. */
(function () {
  var Q = window.QUICK = window.QUICK || {};
  function add(id, o) { Q[id] = o; }

  /* ---------- Microbiology ---------- */
  add('ent-specimens', {
    what: 'ENT specimens: throat, nose, ear and sinus swabs for culture. The aim is to find the true pathogen among normal flora.',
    where: 'Throat (tonsils and back of the pharynx), anterior nose, middle ear fluid, sinus aspirate.',
    made: 'Normal flora lives in the mouth and nose. Disease-causing organisms include group A Streptococcus, Corynebacterium diphtheriae, Staphylococcus aureus and Haemophilus.',
    wT: 'Where the sample comes from', mT: 'What lives there',
    rT: 'Collection points',
    rt: [['Throat swab', 'swab tonsils and posterior pharynx; avoid tongue and cheeks'], ['Group A strep', 'incubation about 2 to 5 days; rapid antigen test then culture'], ['Nose', 'S. aureus carried by about 30% of healthy people'], ['Diphtheria', 'incubation 2 to 5 days; needs special medium and a warning to the lab']],
    rN: 'Tell the lab if diphtheria is suspected.',
    hi: ['Beta-hemolytic group A Streptococcus: strep throat (risk of rheumatic fever and post-strep GN)', 'S. aureus in the nose: carrier; check MRSA screen', 'Pure heavy growth of one pathogen with white cells: significant'],
    lo: ['Normal flora only: no pathogen found', 'Swab from the tongue or cheek, or old sample: false negative'],
    cf: [['Rapid antigen test, then culture if negative', 'Group A strep (confirm negative rapid test in children)'], ['Gram stain', 'First look at organisms and white cells'], ['Susceptibility testing', 'Chooses antibiotic for the pathogen'], ['ASO, anti-DNase B', 'Past strep infection behind rheumatic fever or PSGN']],
    tip: 'Do not touch the tongue or cheeks. A throat swab for diphtheria needs a call to the lab.'
  });

  add('gram-stain', {
    what: 'Gram stain: a quick stain that sorts bacteria by cell wall into purple (Gram-positive) and pink (Gram-negative), and shows shape and arrangement.',
    where: 'Smears of pus, sputum, urine, CSF, swabs, or growth from a culture plate or blood-culture bottle.',
    made: 'Crystal violet 1 min, iodine 1 min, decolorizer 5 to 10 s, safranin 30 to 60 s. Thick peptidoglycan keeps the purple dye; thin walls lose it.',
    wT: 'Where it is used', mT: 'How it works',
    rT: 'Quick identification',
    rt: [['Purple cocci in clusters', 'Staphylococcus (catalase positive)'], ['Purple cocci in chains or pairs', 'Streptococcus (catalase negative)'], ['Purple rods', 'Bacillus, Clostridium, Corynebacterium'], ['Pink rods', 'gut bacteria, Pseudomonas'], ['Pink diplococci', 'Neisseria']],
    rN: 'Run a known positive (S. aureus) and negative (E. coli) control with each batch.',
    hi: ['Many white cells with organisms: true infection', 'Over-decolorizing turns Gram-positives pink (false Gram-negative)', 'More than 25 squamous cells per low-power field in sputum: saliva, reject the sample'],
    lo: ['Under-decolorizing leaves Gram-negatives purple', 'Old cultures (over about 24 hours) of Gram-positives can stain pink', 'No organisms seen does not rule out infection (low numbers)'],
    cf: [['Culture', 'Names the organism (1 to 2 days)'], ['Catalase and coagulase', 'Staphylococcus versus Streptococcus; S. aureus'], ['Susceptibility testing', 'Antibiotic choice'], ['Repeat with fresh smear and controls', 'Doubtful or unexpected Gram reaction']],
    tip: 'The decolorizing step is the critical one. A fresh smear and controls prevent false colors.'
  });

  add('susceptibility', {
    what: 'Antimicrobial susceptibility testing: which antibiotics will work against the organism that grew.',
    where: 'A pure isolate on Mueller-Hinton agar (disk diffusion, Kirby-Bauer) or an automated MIC system.',
    made: 'Bacterial suspension matched to 0.5 McFarland, spread as a lawn, antibiotic disks added, incubated at 35 °C for 16 to 18 hours. Zones of no growth are measured.',
    wT: 'Where it is done', mT: 'How it works',
    rT: 'Method details',
    rt: [['Standard suspension', '0.5 McFarland (about 1.5 × 10⁸ CFU/mL)'], ['Agar depth', '4 mm Mueller-Hinton'], ['Timing', 'plate within 15 min of suspension; disks within 15 min of plating'], ['Incubation', '35 °C, 16 to 18 hours']],
    rN: 'Read zones against the current CLSI or EUCAST table.',
    hi: ['Large zone (or low MIC): susceptible', 'Resistance patterns: MRSA, ESBL, VRE, carbapenemase producers: infection-control alert', 'Too heavy an inoculum: smaller zones (false resistance)'],
    lo: ['Small zone (or high MIC): resistant', 'Too light an inoculum: larger zones (false susceptibility)', 'Old disks or wrong agar depth: unreliable zones'],
    cf: [['Quality-control strain (e.g. E. coli ATCC 25922)', 'Shows the plate, disks and method work'], ['MIC (E-test, broth dilution)', 'Exact drug level for the organism'], ['Resistance mechanism tests (ESBL, carbapenemase, D-test)', 'Names the resistance'], ['Infection-control notification', 'MRSA, VRE, carbapenem resistance']],
    tip: 'Inoculum density, agar depth and timing change the zone size. Always run the QC strain.'
  });

  add('blood-culture', {
    what: 'Blood cultures: look for bacteria or yeast in the blood (bacteremia, sepsis, endocarditis).',
    where: 'Two or three sets from separate venipuncture sites, each set one aerobic and one anaerobic bottle.',
    made: 'Bacteria multiply in the bottle medium and are detected by an automated incubator, usually within 1 to 2 days; bottles are kept for up to 5 days.',
    wT: 'Where it is drawn', mT: 'How it works',
    rT: 'Collection rules',
    rt: [['Sets', '2 to 3, each from a separate site, before antibiotics'], ['Adult volume', 'about 8 to 10 mL per bottle (about 20 mL a set)'], ['Transport', 'room temperature, never in the fridge'], ['Incubation', 'up to 5 days; most true pathogens flag in 1 to 2 days']],
    rN: 'Volume matters: more blood gives a higher yield.',
    hi: ['S. aureus, E. coli, Candida, Pseudomonas in even one bottle: real infection', 'Skin flora (coagulase-negative staphylococci) in one set only: probably a contaminant', 'A flagged bottle: Gram stain and phone the clinician at once'],
    lo: ['No growth: negative, but antibiotics before the draw, low volume or slow-growing organisms lower yield', 'Contamination from poor skin cleaning: one bottle grows skin flora'],
    cf: [['Gram stain of the flagged bottle', 'Fast first result'], ['Identification and susceptibility', 'Organism and antibiotic choice'], ['Rapid molecular panels', 'Faster species and resistance genes'], ['Procalcitonin, CRP, lactate', 'Sepsis severity']],
    tip: 'Draw before antibiotics, clean the skin and the bottle top, and fill to volume. One skin-flora bottle among several sets is usually a contaminant.'
  });

  add('stool-analysis', {
    what: 'Stool analysis and occult blood: stool tests for infection, bleeding and malabsorption.',
    where: 'Fresh, unformed stool in a clean container for culture and C. difficile; formed stool for occult blood and parasites.',
    made: 'The gut absorbs about 9 litres of fluid a day and passes only about 100 to 200 mL of water in stool; infection or toxins stop this and cause diarrhea.',
    wT: 'Where it is collected', mT: 'How it forms',
    rT: 'What the stool looks like',
    rt: [['Black, tarry (melena)', 'upper GI bleed (also iron, bismuth)'], ['Bright red blood', 'lower GI bleed, hemorrhoids'], ['Pale, greasy, floating', 'no bile or fat malabsorption'], ['Blood and mucus', 'dysentery (Shigella, amoeba) or IBD'], ['Occult blood', 'gFOBT or FIT; FIT misses upper bleeds']],
    rN: 'Test only unformed stool for C. difficile; send three samples for parasites.',
    hi: ['Positive occult blood: bleeding polyp, cancer, ulcer, hemorrhoids; false positive with red meat or raw vegetables (guaiac)', 'Culture positive: Salmonella, Shigella, Campylobacter, E. coli O157', 'C. difficile toxin positive: antibiotic-associated colitis'],
    lo: ['Negative occult blood does not exclude cancer: bleeding is intermittent', 'Low fecal elastase: pancreatic insufficiency', 'Negative parasite exam: repeat on three samples'],
    cf: [['Colonoscopy', 'Cause of positive occult blood'], ['Stool culture, PCR panel', 'Bacterial and viral cause'], ['C. difficile toxin or PCR', 'Antibiotic-associated diarrhea (unformed stool only)'], ['Fecal elastase, fecal fat', 'Pancreatic insufficiency and malabsorption']],
    tip: 'Do not culture every stool. E. coli O157 can cause kidney injury and hemolysis: watch Hb, platelets and creatinine.'
  });

  add('h-pylori', {
    what: 'Helicobacter pylori tests: finding the bacterium behind most stomach ulcers and a cause of stomach cancer and B12 deficiency.',
    where: 'Breath (urea breath test), stool (antigen), blood (antibody) or stomach biopsy (rapid urease, histology, culture).',
    made: 'The bacterium splits urea with urease to make ammonia and survive stomach acid, which inflames the lining.',
    wT: 'Where it is tested', mT: 'How it works',
    rT: 'Test choices',
    rt: [['Urea breath test (13C or 14C)', 'active infection; best non-invasive'], ['Stool antigen', 'active infection'], ['Antibody (serology)', 'cannot show cure or active infection'], ['Test of cure', 'at least 4 weeks after treatment, 2 weeks off acid suppressants']],
    rN: 'PPI in the last 2 weeks, or antibiotics or bismuth in the last 4 weeks, can give false negatives.',
    hi: ['Breath or stool test positive: active infection, treat', 'Antibody positive: past or current infection; do not use to check cure', 'Associated with peptic ulcer, gastritis, gastric cancer, MALT lymphoma'],
    lo: ['False negative: PPI, antibiotics or bismuth taken recently', 'Negative antibody in an untreated patient: infection unlikely', 'Atrophy of the stomach lining: lowers intrinsic factor and B12 absorption'],
    cf: [['Repeat urea breath or stool antigen after stopping drugs', 'Confirms eradication'], ['Endoscopy and biopsy', 'Ulcer, cancer, culture and resistance'], ['B12 and CBC', 'B12-deficiency anemia from atrophy'], ['Culture and susceptibility', 'Treatment failure']],
    tip: 'Stop acid suppressants 2 weeks and antibiotics or bismuth 4 weeks before a breath or stool test.'
  });

  /* ---------- Lab-wide: collection and handling ---------- */
  add('order-of-draw', {
    what: 'Tubes and order of draw: the sequence that stops additive carry-over from one tube into the next.',
    where: 'Vacuum tubes with colored stoppers filled during one venipuncture.',
    made: 'An additive on the needle or tube holder moves into the next tube. The order limits the damage.',
    wT: 'Where it applies', mT: 'Why it matters',
    rT: 'Order of draw (CLSI)',
    rt: [['1', 'blood-culture bottles (sterile)'], ['2', 'light blue: sodium citrate (coagulation)'], ['3', 'red or gold: serum, clot activator ± gel'], ['4', 'green: heparin'], ['5', 'lavender: EDTA (hematology)'], ['6', 'gray: fluoride/oxalate (glucose)']],
    rN: 'With a butterfly set, draw a discard tube before a citrate tube. Fill citrate to the line.',
    hiT: 'If the order is wrong', loT: 'If a tube is under-filled or not mixed',
    hi: ['EDTA carry-over: potassium falsely high, calcium, magnesium and ALP falsely low in a well patient (recollect)', 'Clot activator in a citrate tube: shortens clotting tests', 'Heparin carry-over: interferes with coagulation and PCR', 'Fluoride/oxalate carry-over: inhibits enzymes, raises Na or K'],
    lo: ['Under-filled citrate tube: too much citrate, PT and aPTT falsely long', 'Hematocrit above about 55%: too little plasma for the citrate; reduce the citrate volume', 'Not mixed: clots in EDTA, fibrin in heparin; invert gently 3 to 4 times (citrate), 5 (SST), 8 to 10 (EDTA, heparin, fluoride)'],
    cT: 'What to do', cH: ['Situation', 'Action'],
    cf: [['High K with low Ca, Mg, ALP in a well patient', 'Suspect EDTA contamination; recollect'], ['Short or long clotting times with an under-filled tube', 'Reject and recollect'], ['Hemolysis or clots in the tube', 'Reject; do not shake the tube'], ['Butterfly before a citrate tube', 'Draw a discard tube first']],
    tip: 'Culture, citrate, serum, green, lavender, gray. Never fill the lavender tube early because it is “just one tube”.'
  });

  add('venipuncture', {
    what: 'Venipuncture, contraindications and complications: the steps of a safe blood draw and what can go wrong.',
    where: 'Median cubital vein in the antecubital fossa (first choice); hand veins second; heel stick for babies.',
    made: 'Identify the patient, tourniquet, clean the skin, needle bevel up at 15 to 30°, fill tubes in order, release the tourniquet before withdrawing.',
    wT: 'Where it is done', mT: 'Steps',
    rT: 'Key rules',
    rt: [['Tourniquet', 'no longer than 1 minute'], ['Needle angle', '15 to 30°, bevel up'], ['Pressure after', '5 minutes or more (longer on anticoagulants)'], ['Babies', 'heel stick, no deeper than about 2 mm'], ['Label', 'at the bedside before leaving the patient']],
    hiT: 'Complications and avoid sites', loT: 'Prevention and action',
    hi: ['Hematoma, nerve injury, arterial puncture, fainting, infection', 'Avoid: arm with an IV line, fistula or lymph edema (after mastectomy on that side), sclerosed veins', 'Prolonged tourniquet: potassium, protein and calcium falsely high'],
    lo: ['Stop at once if there is severe pain, numbness or arterial blood; withdraw and press', 'Patient feeling faint: lie down, loosen clothing', 'Dispose of sharps unrecapped; report any needle-stick'],
    cT: 'What to do', cH: ['Problem', 'Action'],
    cf: [['Hematoma forming', 'Remove needle and tourniquet, apply firm pressure'], ['Fainting', 'Lie the patient flat, raise the legs, observe'], ['Wrong or missing label', 'Do not leave; relabel at the bedside'], ['Needle-stick injury', 'Wash, report at once, follow post-exposure rules']],
    tip: 'Two identifiers, tourniquet under a minute, label at the bedside.'
  });

  add('rejection-criteria', {
    what: 'Specimen rejection criteria and hemolysis: the reasons a sample cannot be run, and what to do instead.',
    where: 'At receipt in the laboratory, before the sample is run.',
    made: 'Each lab keeps written rejection criteria and a policy for irreplaceable samples (CSF, tissue, a pre-treatment blood).',
    wT: 'Where it is checked', mT: 'Policy',
    rT: 'Common reasons to reject',
    rt: [['Unlabeled or mislabeled', 'two identifiers must match the request'], ['Wrong tube or additive', 'wrong anticoagulant or order of draw'], ['Under-filled citrate or insufficient volume', 'wrong blood-to-anticoagulant ratio'], ['Clotted EDTA or citrate', 'cannot be counted or timed'], ['Delay with cells in a plain tube', 'glucose falls about 5 to 7% per hour'], ['Hemolysis, lipemia, icterus', 'interference; check indices']],
    rN: 'Irreplaceable samples are not discarded: the sender signs, a supervisor authorizes, and the report carries a comment.',
    hiT: 'Effect on results', loT: 'What to do',
    hi: ['Hemolysis: K, AST, LDH, Mg and phosphate falsely high; other results diluted', 'Delay: glucose falls, potassium rises (cells leak), pH changes', 'Underfilled citrate: falsely long PT and aPTT'],
    lo: ['Reject and recollect when a result would mislead the clinician', 'Run and comment when the sample is irreplaceable', 'Phone the ward with the reason and the time you need the new sample'],
    cT: 'Situation and action', cH: ['Situation', 'Action'],
    cf: [['Mislabeled sample', 'Do not run; ask for a new sample labeled at the bedside'], ['Hemolyzed sample', 'Report hemolysis index or recollect; do not report K'], ['Irreplaceable but flawed (CSF)', 'Run with a comment, supervisor approval'], ['Old sample', 'Reject or comment according to analyte stability']],
    tip: 'Reject, recollect, comment or escalate: choose by whether the result could harm the patient.'
  });

  /* ---------- Lab-wide: professional scenarios ---------- */
  add('pro-samples', {
    what: 'Sample problems: mislabeled, unlabeled, hemolyzed or insufficient samples, and how to handle them calmly and safely.',
    where: 'At sample receipt, before the sample is run.',
    made: 'Follow Stop, Secure, Tell, Document, Prevent. Patient safety comes before speed.',
    wT: 'When it comes up', mT: 'How to answer',
    rT: 'Framework: Stop, Secure, Tell, Document, Prevent',
    rt: [['Stop', 'do not run a sample you cannot identify'], ['Secure', 'hold the sample safely for a defined time'], ['Tell', 'phone the ward with SBAR'], ['Document', 'record the rejection and the call'], ['Prevent', 'feed back, review the process']],
    rN: 'Always use at least two patient identifiers.',
    hiT: 'Do', loT: 'Avoid',
    hi: ['Stay calm, factual and kind', 'Say what is wrong and what you need', 'Keep irreplaceable samples and involve the supervisor'],
    lo: ['Running an unlabeled or mislabeled sample to save time', 'Blaming the collector in front of others', 'Guessing the patient’s identity'],
    cT: 'SBAR call', cH: ['Part', 'What to say'],
    cf: [['Situation', '“I am calling from the laboratory about patient [two identifiers].”'], ['Background', '“The tube is labeled differently from the request.”'], ['Assessment', '“I cannot be sure it is the same patient, so I cannot run it.”'], ['Recommendation', '“Please send a new sample labeled at the bedside; I will hold this one for 24 hours.”']],
    tip: 'Never run a sample you cannot identify with two identifiers.'
  });

  add('pro-errors', {
    what: 'Errors and incidents: releasing a wrong result, spotting a colleague’s error, or a wrong-patient result.',
    where: 'After a result has been released, or when you notice a mistake in the work.',
    made: 'Quality systems (ISO 15189, CLIA, CAP) expect a way to report and record non-conforming work, corrective and preventive action, and corrected reports.',
    wT: 'When it comes up', mT: 'How to answer',
    rT: 'Steps',
    rt: [['Stop', 'stop further reporting of the affected test'], ['Secure', 'hold the sample and results'], ['Tell', 'phone the clinician with the correction; tell your supervisor'], ['Document', 'issue a corrected report and log it'], ['Prevent', 'find the cause, fix the process']],
    rN: 'The clinician, not laboratory staff, normally talks to the patient.',
    hiT: 'Do', loT: 'Avoid',
    hi: ['Own the error and report it at once', 'Give the facts, the correction and your next step on the phone', 'Record a corrected report and keep the records'],
    lo: ['Hiding or delaying the error', 'Guessing the cause on the phone', 'Blaming a colleague'],
    cT: 'Example call', cH: ['Part', 'What to say'],
    cf: [['Opening', '“I am calling to correct a result.”'], ['Fact', '“The potassium on [patient, two identifiers] at 08:40 was wrong.”'], ['Correction', '“The correct result is 4.1 mmol/L, not 6.8.”'], ['Next step', '“A corrected report follows. Please do not act on the earlier value.”']],
    tip: 'Report your own error early. Honest correction protects the patient and your credibility.'
  });

  add('pro-quality-safety', {
    what: 'Quality, equipment and safety incidents: QC failure, expired reagents, analyzer down, spills and needle-sticks.',
    where: 'In the running of the laboratory; the answer shows you protect patients first.',
    made: 'Quality systems require internal QC, external quality assessment, calibration records, document control, training records and audits.',
    wT: 'When it comes up', mT: 'How to answer',
    rT: 'Immediate actions',
    rt: [['QC failure', 'stop reporting that test; hold the last results; tell the supervisor'], ['Expired reagent', 'do not use; replace and record'], ['Analyzer down', 'backup instrument; tell the wards the delay'], ['Spill', 'PPE, contain, disinfect, report'], ['Needle-stick', 'wash, report, baseline tests, PEP within 72 h if needed']],
    hiT: 'Do', loT: 'Avoid',
    hi: ['Tell the supervisor at once and in facts', 'Tell the wards if results are delayed, and when they will be ready', 'Be honest about a safety incident'],
    lo: ['Releasing results on a failed QC run', 'Repeating the control until it passes with no cause', 'Hiding a needle-stick for fear of blame'],
    cT: 'Example', cH: ['Part', 'What to say'],
    cf: [['Report', '“Glucose controls failed the 2-2s rule at 09:20.”'], ['Action', '“I stopped reporting glucose and held the last two hours of results.”'], ['Tell wards', '“Glucose will be delayed until the backup analyzer is ready.”'], ['Prevent', '“I will check the calibration and reagent lot.”']],
    tip: 'A failed run is never released. Stop, hold, tell, fix, look back, document.'
  });

  add('pro-communication', {
    what: 'Communication and ethics: critical values, angry callers, rejected samples and confidentiality.',
    where: 'On the phone, at the counter and in written reports.',
    made: 'ISO 15189 expects a written critical-result procedure and protection of patient information. Confidentiality is a legal and ethical duty (HIPAA in the US).',
    wT: 'When it comes up', mT: 'How to answer',
    rT: 'Principles',
    rt: [['Critical result', 'phone a responsible clinician with two identifiers, read-back and record'], ['Angry caller', 'acknowledge, give the reason and a time, offer the supervisor'], ['Relatives', 'no results by phone; refer to the doctor or patient'], ['Confidentiality', 'minimum necessary, only to entitled people']],
    hiT: 'Do', loT: 'Avoid',
    hi: ['Keep every sentence short, factual and kind', 'Read back critical values and record name, time and value', 'Offer a next step and a time'],
    lo: ['Giving results to relatives or unidentified callers', 'Arguing or blaming', 'Promising what you cannot deliver'],
    cT: 'Example', cH: ['Situation', 'What to say'],
    cf: [['Rejected sample', '“I could not run this because [reason]. Please send a new sample.”'], ['Angry caller', '“I understand this is urgent. I will phone you by [time].”'], ['Relative', '“I cannot give results by phone. Please ask the doctor or the patient.”'], ['Critical value', '“Critical potassium 6.8 on [patient]. Please read it back.”']],
    tip: 'Short, factual, kind. Never give results to someone who is not entitled to them.'
  });

  add('pro-workload-motivation', {
    what: 'Workload and motivation: prioritizing, short staffing, why laboratory work, and the first-week plan.',
    where: 'In interviews and on busy days.',
    made: 'Use the STAR frame (Situation, Task, Action, Result) plus what you learned, with a real, small example told in 60 to 90 seconds.',
    wT: 'When it comes up', mT: 'How to answer',
    rT: 'Frames and priorities',
    rt: [['Priority', 'by patient risk: urgent and critical first'], ['Never skip', 'QC and identity checks'], ['STAR', 'Situation, Task, Action, Result, lesson'], ['Why laboratory work', 'patient care, accuracy, teamwork']],
    hiT: 'Do', loT: 'Avoid',
    hi: ['Tell the supervisor early and give numbers', 'Pick a true, modest mistake and say what changed', 'Link the work to patient care (most decisions rely on lab results)'],
    lo: ['Skipping QC or identification to save time', 'Perfect-answer clichés', 'Blaming others'],
    cT: 'Example', cH: ['Situation', 'What to say'],
    cf: [['Backlog', '“Forty routine samples are waiting; urgent queue is clear. I keep QC and identity checks and need one more person for two hours.”'], ['Delay to ward', '“Your sample will be reported by 14:00; the analyzer is being recalibrated; urgent ones are running.”'], ['Mistake', 'Name a true, modest mistake, how you reported it and what changed'], ['Weakness', 'Name a true one and the step you take to manage it']],
    tip: 'Prioritize by patient risk; never trade away quality control or identification.'
  });

  add('workflow-sample', {
    what: 'Workflow: from arrival to result. Walk an interviewer through a sample, naming the check at each step.',
    where: 'The whole laboratory path: before the analyzer (pre-analytical), on it (analytical) and after it (post-analytical).',
    made: 'ISO 15189, CLIA and CAP expect controlled procedures for all three phases, traceable samples, QC, records and corrected reports.',
    wT: 'Where it applies', mT: 'Why it matters',
    rT: 'The path',
    rt: [['1 Receive', 'check the request and the label (two identifiers)'], ['2 Inspect', 'tube, volume, hemolysis, clots, delay'], ['3 Register', 'log the sample and time'], ['4 Prepare', 'centrifuge or sort, according to the test'], ['5 Run', 'QC passed, calibrated, reagents in date'], ['6 Verify', 'check against history, delta, interferences'], ['7 Report and store', 'critical values phoned; samples kept for the set time']],
    hiT: 'What goes wrong', loT: 'What to do',
    hi: ['Most errors are pre-analytical (labeling, tube, delay)', 'Releasing results on a failed QC run', 'Missing a critical value call'],
    lo: ['Check at each step and say it aloud in the interview', 'Reject, recollect, comment or escalate', 'Document every deviation'],
    cT: 'Say at each step', cH: ['Step', 'Check'],
    cf: [['Receive', 'Two identifiers match request and tube'], ['Run', 'QC in range, calibration valid'], ['Verify', 'Result fits patient and previous results'], ['Report', 'Critical result phoned with read-back and recorded']],
    tip: 'Interviewers listen for patient safety and quality at every step of the path.'
  });

  /* ---------- Lab-wide: quality, interferences, safety ---------- */
  add('qc-westgard', {
    what: 'Quality control and Westgard rules: daily checks that the method is accurate and precise before patient results are released.',
    where: 'Control materials (normal and abnormal) run with each batch, plotted on a Levey-Jennings chart.',
    made: 'Set mean and SD from at least about 20 days of control values; chart lines at mean ± 1, 2 and 3 SD.',
    wT: 'Where it is used', mT: 'How it works',
    rT: 'Westgard rules',
    rt: [['1-2s', 'one control beyond 2 SD: warning, check other rules'], ['1-3s', 'one control beyond 3 SD: random error, reject'], ['2-2s', 'two controls beyond 2 SD same side: systematic error, reject'], ['R-4s', 'range between two controls over 4 SD: random error, reject'], ['4-1s', 'four in a row beyond 1 SD same side: systematic error'], ['10x', 'ten in a row on the same side of the mean: systematic error']],
    rN: 'CV = SD ÷ mean × 100. Accuracy is closeness to truth (bias); precision is reproducibility (CV).',
    hiT: 'If a rule fails', loT: 'If QC passes',
    hi: ['Do not release patient results; hold the run', 'Look for the cause: calibration, reagent, control, instrument', 'Look back: recheck results released since the last good control'],
    lo: ['A passing control proves the method, not the sample', 'Document the run and keep the chart', 'Never repeat the control until it passes with no cause'],
    cT: 'Rule and error type', cH: ['Rule', 'Error type'],
    cf: [['1-3s and R-4s', 'Random error'], ['2-2s, 4-1s and 10x', 'Systematic error (shift or trend)'], ['1-2s alone', 'Warning only: check the other rules'], ['Failed run', 'Fix, rerun controls, recheck patient samples, document']],
    tip: 'Control, chart, rule, accept or hold, fix, look back, document.'
  });

  add('interferences-delta', {
    what: 'Interferences, delta checks and critical values: what to do when a result looks odd, changes sharply from the last one, or is dangerous.',
    where: 'At result verification, before release.',
    made: 'Interferents act by color, chemistry, release from cells, volume displacement or binding.',
    wT: 'Where it is checked', mT: 'How interference acts',
    rT: 'Common interferences',
    rt: [['Hemolysis', 'raises K, AST, LDH, Mg, phosphate; dilutes others'], ['Lipemia', 'raises absorbance; pseudohyponatremia with indirect ISE'], ['Icterus', 'affects creatinine (Jaffe) and some enzymes'], ['Biotin', 'falsely low sandwich results (TSH, troponin, hCG), falsely high competitive (free T4, cortisol)'], ['Vitamin C', 'lowers peroxidase-based results']],
    hiT: 'Checks', loT: 'Actions',
    hi: ['Look at the serum and the indices (H, L, I)', 'Compare with the last result: a large delta needs identity first, then repeat', 'A result that does not fit the patient is an interference or a mix-up until shown otherwise'],
    lo: ['Repeat, dilute, use another method or recollect', 'Critical value: call, read-back, record, follow up', 'Never report a biotin-affected panel because the numbers look in range'],
    cT: 'Situation and action', cH: ['Situation', 'Action'],
    cf: [['Large delta change', 'Check sample identity, then repeat'], ['Hemolyzed sample with high K', 'Do not report K; recollect'], ['Thyroid panel in a biotin user', 'Hold biotin, repeat or use another method'], ['Critical value', 'Phone a responsible clinician, read back, record name, time and value']],
    tip: 'Look at the serum, read the indices, compare with the last result, repeat or reject, call if critical.'
  });

  add('lab-safety', {
    what: 'Laboratory safety and infection control: protecting staff, patients and the environment from biological, chemical and physical hazards.',
    where: 'Throughout the laboratory: benches, analyzers, specimen transport and waste.',
    made: 'Standard precautions (every specimen is potentially infectious), PPE, sharps handling, SDS for chemicals, biosafety levels, hand hygiene.',
    wT: 'Where it applies', mT: 'Core ideas',
    rT: 'Key points',
    rt: [['SDS', '16-section sheet per chemical (hazards, PPE, first aid, spills)'], ['BSL', 'biosafety level 1 (lowest) to 4 (most dangerous)'], ['Transport', 'triple packaging labeled UN3373 (Category B)'], ['Airborne agents (TB)', 'N95 respirator'], ['Hand rub', 'alcohol 20 to 30 seconds if not visibly soiled'], ['HIV after splash', 'mucous membrane risk about 0.09%']],
    hiT: 'Hazards', loT: 'Controls',
    hi: ['Needle-stick: HIV, hepatitis B and C', 'Aerosols, spills, splashes, broken tubes', 'Chemicals, fire, centrifuge accidents'],
    lo: ['Gloves, coat, eye protection; never recap needles', 'Biosafety cabinet for infectious agents', 'Report every incident; post-exposure prophylaxis as soon as possible, within 72 hours at the latest'],
    cT: 'Situation and action', cH: ['Situation', 'Action'],
    cf: [['Needle-stick', 'Wash, report, baseline tests, PEP if indicated (HBIG preferably within 24 h)'], ['Blood spill', 'PPE, cover with disinfectant, wipe, dispose, report'], ['Suspected TB specimen', 'Biosafety cabinet, N95, no open handling on the bench'], ['Chemical splash', 'Rinse, use the SDS first-aid steps, report']],
    tip: 'Every specimen is treated as infectious. Report every incident without blame.'
  });
})();
