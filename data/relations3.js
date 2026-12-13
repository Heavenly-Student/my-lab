/* Relationships for serology/infection and blood bank (format: see relations.js).
   Facts are standard teaching consistent with the tests they link (CDC HIV algorithm, ISBT/AABB TACO criteria, AABB compatibility practice).
   Compare cells are HTML: write "below"/"above" rather than raw angle brackets. */
Lab.addRelations([
{
 id: 'hepatitis-markers-together', kind: 'differentiator', title: 'Viral hepatitis: which markers answer which question',
 summary: 'A hepatitis panel asks three things: is the virus here now, is the person immune, and how much liver injury is there? Each virus has its own answer markers.',
 tests: [
  { id: 'hepatitis-a-c', focus: 'Anti-HAV IgM, anti-HCV and HCV RNA' },
  { id: 'hepatitis-b', focus: 'HBsAg, anti-HBc IgM, anti-HBs, HBV DNA' },
  { id: 'ast-alt', focus: 'Shows liver cell injury, not which virus' }
 ],
 why: [
  { t: 'Virus enters liver cells', s: 'HAV, HBV, HCV, HEV', c: 'w' },
  { t: 'Immune attack on infected cells', s: 'ALT and AST leak out', c: 'h' },
  { t: 'Antibody and antigen markers', s: 'name the virus and the stage', c: 'b' },
  { t: 'Viral nucleic acid (PCR)', s: 'shows active replication', c: 'b' }
 ],
 whyText: '<p>ALT and AST only say that liver cells are injured. The viral markers say <b>which</b> virus and <b>what stage</b>. Antibody to a virus can mean active infection (IgM), past infection (IgG), or vaccination, so the question each marker answers matters more than its name.</p>',
 compare: [
  ['Acute hepatitis A', 'Anti-HAV IgM positive (stays positive for months)', 'Negative', 'Often very high (hundreds to thousands)'],
  ['Acute hepatitis B', 'Negative', 'HBsAg positive and anti-HBc IgM positive', 'High; peaks around the time of symptoms'],
  ['Hepatitis B window period', 'Negative', 'HBsAg gone, anti-HBs not yet present; only anti-HBc IgM positive', 'Falling'],
  ['Chronic hepatitis B', 'Negative', 'HBsAg positive for over 6 months, anti-HBc IgM negative', 'Normal in the tolerant and inactive phases, raised in active disease'],
  ['Vaccinated against hepatitis B', 'Unrelated to hepatitis B vaccine (anti-HAV IgG only if vaccinated for A)', 'Anti-HBs only (anti-HBc negative)', 'Normal'],
  ['Acute hepatitis C', 'Anti-HCV may still be negative; HCV RNA positive', 'Negative', 'Raised, often fluctuating'],
  ['Hepatitis C cleared (spontaneous or treated)', 'Anti-HCV positive, HCV RNA negative', 'Negative', 'Normal'],
  ['Chronic hepatitis C', 'Anti-HCV positive and HCV RNA positive', 'Negative', 'Normal to mildly raised']
 ],
 patterns: [
  ['Jaundice, ALT in the thousands, anti-HAV IgM positive', 'Acute hepatitis A (self-limited, no chronic state)'],
  ['HBsAg positive, anti-HBc IgM positive', 'Acute hepatitis B'],
  ['Anti-HBc IgM positive alone, HBsAg and anti-HBs negative', 'Hepatitis B window period: repeat in a few weeks'],
  ['Anti-HCV positive, HCV RNA negative', 'Past or cleared hepatitis C: antibody does not protect, so RNA is how reinfection is found'],
  ['Needlestick 3 weeks ago, anti-HCV negative, ALT rising', 'Send HCV RNA: antibody appears only after about 8 to 12 weeks'],
  ['Transplant patient, raised ALT, HAV, HBV and HCV serology negative', 'Think hepatitis E (genotype 3 can become chronic): send HEV RNA, because antibody may be absent']
 ],
 traps: [
  'Anti-HCV is a screen. A reactive result needs HCV RNA before anyone is told they have active hepatitis C.',
  'The ALT level does not tell the virus or the severity. Very high ALT occurs in hepatitis A and also in ischemic, toxic and drug injury.',
  'In dialysis and immunosuppressed patients the HCV antibody can be falsely negative; test the RNA when the suspicion is high.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient has jaundice and ALT 2,400 U/L. Anti-HAV IgM is negative, HBsAg is negative and anti-HBc IgM is positive. What is the diagnosis and what is the catch?', a: 'Acute hepatitis B in the window period: HBsAg has cleared and anti-HBs has not yet risen, so only anti-HBc IgM is positive. Repeat the markers in a few weeks and send HBV DNA if needed.' },
  { level: 'tricky', q: 'Anti-HCV is reactive in a healthy blood donor and HCV RNA is not detected. Is the donor infected?', a: 'Not currently. The antibody stays positive after spontaneous clearance (about 15 to 25% of people) or cure. RNA negative means no active infection. The donor is still deferred according to blood-bank rules, and a second sample is often retested.' },
  { level: 'recall', q: 'Which marker proves acute hepatitis A and which proves acute hepatitis B?', a: 'Anti-HAV IgM for hepatitis A. For hepatitis B: HBsAg together with anti-HBc IgM.' }
 ],
 related: ['jaundice-triad', 'igm-igg-timing', 'r-factor-lft-patterns', 'pregnancy-hcg-and-screening']
},
{
 id: 'screen-then-confirm', kind: 'pattern', title: 'Screen reactive: confirmation algorithms for HIV, syphilis and hepatitis C',
 summary: 'Screening tests are built to be sensitive, so a reactive result is not a diagnosis. Each infection has its own confirmation path, and the path differs from one to the next.',
 tests: [
  { id: 'hiv', focus: 'Ag/Ab screen, differentiation assay, then NAT' },
  { id: 'syphilis', focus: 'Treponemal EIA first (reverse algorithm), then RPR' },
  { id: 'hepatitis-a-c', focus: 'Anti-HCV screen, then HCV RNA' },
  { id: 'immunoassay-principles', focus: 'Why false positives and window periods happen' }
 ],
 why: [
  { t: 'Screen: high sensitivity', s: 'few missed cases', c: 'b' },
  { t: 'More false positives', s: 'cross-reaction, other disease', c: 'w' },
  { t: 'Confirm with a different principle', s: 'high specificity', c: 'h' },
  { t: 'Report both results', s: 'with the stage or window comment', c: 'b' }
 ],
 whyText: '<p>A confirmatory test should use a <b>different principle</b> from the screen, so that the same interference does not fool both. The result of the confirmation, not the screen, goes to the clinician as the answer.</p>',
 compare: [
  ['First test', '4th-generation antigen/antibody screen', 'Treponemal EIA (reverse algorithm) or RPR (traditional)', 'Anti-HCV EIA', 'Sensitive screen: ELISA, chemiluminescence or rapid test'],
  ['If reactive', 'HIV-1/2 antibody differentiation assay', 'RPR with a titer', 'HCV RNA by PCR', 'Confirm with a different method or target'],
  ['Screen reactive but confirmation negative', 'Negative differentiation and negative NAT: false-positive screen. Negative differentiation and positive NAT: acute HIV-1', 'EIA positive, RPR negative: do a second treponemal test (TP-PA)', 'Antibody positive, RNA negative: past or cleared infection', 'Possible false positive: cross-reaction, heterophile antibodies, autoimmune disease'],
  ['Window period', 'NAT about 10 to 33 days, Ag/Ab about 18 to 45 days, antibody-only tests about 23 to 90 days', 'Chancre is up to about 3 weeks old: RPR can be negative', 'RNA from about 1 to 2 weeks, antibody after about 8 to 12 weeks', 'A negative test inside the window does not exclude infection'],
  ['Follow-up marker', 'Viral load and CD4 count', 'RPR titer (fourfold fall after treatment)', 'RNA 12 weeks after treatment (sustained virologic response)', 'Controls and the control line must be valid']
 ],
 patterns: [
  ['HIV Ag/Ab reactive, differentiation assay negative, HIV RNA positive', 'Acute HIV-1 infection (antibodies not yet made)'],
  ['HIV Ag/Ab reactive, differentiation negative, RNA negative', 'False-positive screen'],
  ['Treponemal EIA positive, RPR negative, TP-PA positive', 'Past treated, very early or late syphilis'],
  ['Treponemal EIA positive, RPR negative, TP-PA negative', 'False-positive EIA'],
  ['RPR positive, treponemal tests negative', 'Biological false positive: pregnancy, SLE, antiphospholipid syndrome, TB, viral infection'],
  ['Anti-HCV positive, RNA negative', 'Past or cleared infection, not active']
 ],
 traps: [
  'A single reactive HIV screen or rapid test is never reported as a diagnosis. Follow the algorithm and counsel according to local policy.',
  'The prozone effect makes a very high RPR titer read negative until the sample is diluted. It matters in secondary syphilis and in pregnancy.',
  'Infants of HIV-positive mothers carry maternal antibody up to about 18 months, so use NAT, not antibody tests, in the first months.'
 ],
 questions: [
  { level: 'scenario', q: 'A 4th-generation HIV test is reactive. The antibody differentiation assay is negative and HIV-1 RNA is detected. What do you report and why is the antibody test negative?', a: 'Acute HIV-1 infection. The Ag/Ab screen picked up p24 antigen, but the antibodies have not yet risen high enough for the differentiation assay. NAT confirms the infection.' },
  { level: 'tricky', q: 'A treponemal EIA is positive and the RPR is negative. Is the patient clear of syphilis?', a: 'Not yet known. Do a second treponemal test (TP-PA). If it is positive the patient has past, treated, very early or late syphilis and needs clinical assessment. If it is negative the EIA was a false positive.' },
  { level: 'recall', q: 'Why is a confirmatory test chosen to use a different principle from the screen?', a: 'So that a cross-reaction or interference that fooled the screen does not fool the confirmation as well. Screens are tuned for sensitivity, confirmation for specificity.' }
 ],
 related: ['hepatitis-markers-together', 'igm-igg-timing', 'pregnancy-hcg-and-screening', 'lymphocyte-subsets-and-immunity']
},
{
 id: 'igm-igg-timing', kind: 'cause-effect', title: 'IgM, IgG and timing: reading antibody results across infections',
 summary: 'IgM comes first and fades, IgG comes later and stays. The same two results mean different things depending on the infection, the timing and the patient.',
 tests: [
  { id: 'immunoglobulins', focus: 'IgM is the first antibody; IgG crosses the placenta' },
  { id: 'torch-rapid', focus: 'IgM and IgG with avidity in pregnancy' },
  { id: 'hepatitis-b', focus: 'Anti-HBc IgM versus total or IgG' },
  { id: 'immunoassay-principles', focus: 'Window period, false positives' }
 ],
 why: [
  { t: 'First exposure', s: 'B cells activated', c: 'w' },
  { t: 'IgM first', s: 'days to a few weeks, then falls', c: 'b' },
  { t: 'IgG later', s: 'persists, avidity matures', c: 'h' },
  { t: 'Re-exposure', s: 'fast IgG rise', c: 'b' }
 ],
 whyText: '<p>Two samples 2 to 3 weeks apart showing a <b>fourfold rise in IgG</b> prove recent infection even when IgM is unhelpful. IgG avidity (strength of binding) is low early and rises as the response matures, which is why it dates an infection in pregnancy.</p>',
 compare: [
  ['IgM positive, IgG negative', 'Mother-to-fetus IgM does not cross; raised cord IgM suggests intrauterine infection', 'Very early infection or false-positive IgM: repeat in about 2 weeks', 'Anti-HBc IgM positive: acute or recent infection', 'IgM can also be a false positive (rheumatoid factor, cross-reaction)'],
  ['IgM positive, IgG positive', 'IgG crosses the placenta, so newborn IgG may be the mother’s', 'Recent infection possible: do IgG avidity (low avidity = recent)', 'Acute or recent infection or a flare', 'Prolonged IgM can persist for months'],
  ['IgM negative, IgG positive', 'Past infection or passive maternal antibody', 'Past infection or immunity (for rubella, 10 IU/mL or more is immune)', 'Anti-HBc total with anti-HBs: recovered; with HBsAg: chronic', 'Past exposure or vaccination'],
  ['Both negative', 'Immunodeficiency can also give low IgM and IgG', 'Susceptible: vaccinate before pregnancy if possible (rubella)', 'Susceptible or window period', 'Window period: repeat']
 ],
 patterns: [
  ['Toxoplasma IgM positive, IgG positive, low avidity in pregnancy', 'Recent infection: refer for specialist assessment'],
  ['Toxoplasma IgM positive, IgG positive, high avidity', 'Excludes infection in the last 3 to 4 months if the sample was taken early in pregnancy; the infection is older'],
  ['Newborn IgG positive for HIV or rubella', 'Possibly maternal antibody: use NAT or repeat later (maternal IgG fades by about 18 months)'],
  ['Cord-blood IgM raised', 'Intrauterine infection (IgM does not cross the placenta)'],
  ['Fourfold IgG rise in paired sera', 'Recent infection, confirmed by the rise itself']
 ],
 traps: [
  'IgM can be false positive (rheumatoid factor, polyclonal activation) and can stay positive for months after infection. Confirm before acting, especially in pregnancy.',
  'Immunocompromised patients may not make IgM or IgG normally: a negative result then does not exclude infection.',
  'Rubella IgG 10 IU/mL or more is immune; a value just below needs vaccination advice, not reassurance.'
 ],
 questions: [
  { level: 'scenario', q: 'A pregnant woman has toxoplasma IgM positive and IgG positive. What additional test dates the infection, and what does low avidity mean?', a: 'IgG avidity. Low avidity means recent infection (within about 3 to 4 months). High avidity excludes infection in the last few months. Confirm in a reference laboratory before decisions are made.' },
  { level: 'tricky', q: 'A newborn is HIV antibody positive. Does this prove the baby is infected?', a: 'No. Maternal IgG crosses the placenta and persists up to about 18 months. Use HIV NAT (RNA or DNA) to test infants.' },
  { level: 'recall', q: 'Which immunoglobulin does not cross the placenta and so suggests fetal infection when raised in cord blood?', a: 'IgM.' }
 ],
 related: ['hepatitis-markers-together', 'screen-then-confirm', 'lymphocyte-subsets-and-immunity', 'pregnancy-hcg-and-screening']
},
{
 id: 'autoimmune-panel', kind: 'differentiator', title: 'Autoimmune disease: ANA, rheumatoid factor, complement and CRP together',
 summary: 'No single autoimmune test diagnoses a disease. The pattern across ANA, RF/CCP, complement and CRP points to a condition, and the clinical picture decides.',
 tests: [
  { id: 'ana', focus: 'Screen for connective-tissue disease, then specific antibodies' },
  { id: 'rf-ccp', focus: 'Rheumatoid arthritis; anti-CCP is the more specific' },
  { id: 'complement', focus: 'Low C3 and C4 show consumption in immune-complex disease' },
  { id: 'crp', focus: 'Inflammation marker; often low in lupus despite activity' }
 ],
 why: [
  { t: 'Loss of self-tolerance', s: 'autoantibodies form', c: 'w' },
  { t: 'Immune complexes deposit', s: 'complement is consumed', c: 'h' },
  { t: 'Tissue inflammation', s: 'IL-6 drives the liver to make CRP', c: 'b' },
  { t: 'Specific antibodies', s: 'name the disease', c: 'b' }
 ],
 whyText: '<p>ANA is the broad net; the specific antibody (dsDNA, SSA, Scl-70, centromere) says which disease. Complement falls when it is used up by immune complexes, so low C3 and C4 track active lupus. CRP depends on IL-6, so it can stay low in lupus unless there is infection or serositis.</p>',
 compare: [
  ['Active SLE', 'Positive (over 95%), homogeneous or speckled; anti-dsDNA and anti-Sm', 'RF can be positive; anti-CCP usually negative', 'C3 and C4 both low (anti-dsDNA rising)', 'Often normal or only mildly raised; a high CRP suggests infection or serositis'],
  ['Rheumatoid arthritis', 'Positive in a minority; not specific', 'RF in about 70 to 80%, anti-CCP about 95% specific (about a quarter seronegative)', 'Normal or raised (acute-phase)', 'Raised with activity; tracks treatment response'],
  ['Sjögren syndrome', 'Positive, speckled; anti-SSA and anti-SSB', 'RF often positive', 'Low C4 is a marker of lymphoma risk', 'Usually normal or mild'],
  ['Systemic sclerosis', 'Positive: centromere (limited), Scl-70 (diffuse), nucleolar', 'Not diagnostic', 'Usually normal', 'Normal or mildly raised'],
  ['Drug-induced lupus (hydralazine, procainamide, isoniazid)', 'Positive; antihistone antibodies', 'Not used for diagnosis', 'Normal', 'Variable']
 ],
 patterns: [
  ['ANA 1:640 homogeneous, anti-dsDNA high, C3 and C4 low', 'Active SLE, check for nephritis (urine protein, casts, creatinine)'],
  ['ANA positive with centromere pattern', 'Limited scleroderma (CREST)'],
  ['ANA negative, RF and anti-CCP positive, CRP high', 'Rheumatoid arthritis'],
  ['ANA 1:80 in a well person', 'Common in healthy adults: no further tests without clinical signs'],
  ['Lupus patient: high ESR, normal CRP', 'Typical for lupus activity; a very high CRP should prompt a search for infection'],
  ['New ANA on hydralazine, antihistone positive, dsDNA negative', 'Drug-induced lupus: stop the drug']
 ],
 traps: [
  'A positive ANA is not a diagnosis. About a third of healthy adults are positive at 1:40 and about 5% at 1:160.',
  'RF is positive in many other conditions (hepatitis C, endocarditis, Sjögren, older healthy adults). Anti-CCP is the more specific test.',
  'Complement is low in active lupus nephritis, but also in post-streptococcal glomerulonephritis (low C3 with normal C4). Use C4 to tell them apart.'
 ],
 questions: [
  { level: 'scenario', q: 'A young woman has joint pain, a facial rash and foamy urine. ANA is 1:640, anti-dsDNA is positive, C3 and C4 are low and CRP is 4 mg/L. What is the likely diagnosis and why is the CRP low?', a: 'Active SLE with probable nephritis. Low C3 and C4 show complement consumption, and anti-dsDNA supports lupus. CRP is often normal in lupus because IL-6 signalling is blunted; a high CRP would suggest infection or serositis.' },
  { level: 'tricky', q: 'A healthy volunteer has ANA 1:80 and no symptoms. What do you do?', a: 'Nothing further. Low-titer ANA is common in healthy adults (about 13% at 1:80). Order specific antibodies only when clinical features suggest a connective-tissue disease.' },
  { level: 'recall', q: 'Which antibody is the better specific marker for rheumatoid arthritis, RF or anti-CCP?', a: 'Anti-CCP (about 95% specific). RF is more sensitive but less specific.' }
 ],
 related: ['glomerular-disease', 'post-strep-sequelae', 'lymphocyte-subsets-and-immunity']
},
{
 id: 'blood-bank-chain', kind: 'pattern', title: 'Blood bank: group, screen, DAT and crossmatch in order',
 summary: 'Each blood-bank test answers one question. Together they decide whether a unit is safe: what group is the patient, are there unexpected antibodies, and does the unit match.',
 tests: [
  { id: 'abo-rh', focus: 'Forward and reverse grouping, D type, discrepancies' },
  { id: 'crossmatch', focus: 'Antibody screen, DAT, panel and crossmatch' }
 ],
 why: [
  { t: 'ABO and D group', s: 'forward plus reverse', c: 'b' },
  { t: 'Antibody screen', s: 'indirect antiglobulin test', c: 'w' },
  { t: 'Screen negative?', s: 'immediate-spin or electronic', c: 'h' },
  { t: 'Screen positive?', s: 'panel, antigen-negative units, AHG crossmatch', c: 'w' }
 ],
 whyText: '<p>The ABO antibodies are <b>naturally occurring</b>, so ABO is checked by direct agglutination. Antibodies against Rh, Kell, Duffy and Kidd appear only after exposure, so they need the indirect antiglobulin test at 37 °C. The crossmatch is the final check that this donor unit meets this patient’s serum.</p>',
 compare: [
  ['Routine pre-transfusion, no antibodies', 'Group and D type; forward and reverse agree; a second sample or record confirms', 'Antibody screen negative: immediate-spin or electronic crossmatch is enough'],
  ['Unexpected antibody found', 'Group is still reported; check for a recent transfusion', 'Panel identifies the antibody; antigen-negative units; AHG crossmatch'],
  ['Forward and reverse disagree', 'Resolve before issuing: check age, cold agglutinins, rouleaux, subgroups; use group O red cells if urgent', 'Crossmatch is not a substitute for resolving the group'],
  ['Newborn or hemolytic disease', 'Mother’s group and D type; baby’s group', 'Baby’s DAT positive shows maternal antibody on the baby’s cells'],
  ['Emergency, group unknown', 'Group O red cells (D negative for girls and women of child-bearing age); group AB or A plasma', 'Full group and screen continue in parallel; switch to group-specific blood once known']
 ],
 patterns: [
  ['Forward group A, reverse group A with no reaction to B cells in a 3-month-old', 'Anti-B is not yet made: not a true discrepancy in infants'],
  ['Screen positive, every cell reacting, DAT positive', 'Warm autoantibody (AIHA): adsorption may be needed to find underlying alloantibodies'],
  ['Screen reactive only in the cold', 'Cold antibodies (anti-I, anti-M) usually not clinically significant'],
  ['Screen negative, patient has two ABO results on record', 'Electronic crossmatch is allowed with validated software'],
  ['Rh-negative woman, Rh-positive baby', 'Give Rh immune globulin within 72 hours; size the dose with a Kleihauer-Betke test or flow cytometry']
 ],
 traps: [
  'A mislabelled sample is the most dangerous failure in the whole chain. A tube with a missing identifier is rejected, not corrected.',
  'The crossmatch cannot be relied on to find an antibody the screen missed, and it does not replace the clerical check at the bedside.',
  'A positive DAT does not alone prove a transfusion reaction. It also occurs in autoimmune hemolysis, drug-induced antibodies and hemolytic disease of the newborn.'
 ],
 questions: [
  { level: 'scenario', q: 'A patient’s antibody screen is positive. What are the next steps before blood can be issued?', a: 'Run an antibody panel to identify the specificity, check the DAT and the history (transfusion, pregnancy). For clinically significant antibodies (Rh, Kell, Duffy, Kidd, S/s) give antigen-negative units and do an AHG crossmatch. Cold antibodies usually do not need that.' },
  { level: 'tricky', q: 'Why is ABO grouping done by direct agglutination while the antibody screen needs the antiglobulin phase?', a: 'ABO antibodies are naturally occurring and mostly IgM, which agglutinate cells directly. Rh, Kell, Duffy and Kidd antibodies are mostly IgG made after exposure; they coat cells without clumping them, so antihuman globulin is needed to bridge them.' },
  { level: 'recall', q: 'Which red cells and which plasma are given in an emergency when the patient’s group is unknown?', a: 'Group O red cells (D negative for girls and women of child-bearing age) and group AB plasma (or A according to local policy).' }
 ],
 related: ['transfusion-reaction-workup', 'pregnancy-hcg-and-screening', 'reject-recollect-or-comment']
},
{
 id: 'transfusion-reaction-workup', kind: 'differentiator', title: 'Transfusion reactions: which test points to which reaction',
 summary: 'Fever or breathlessness during a transfusion has several causes. Immediate steps are the same for all, and then the DAT, hemolysis markers and BNP separate them.',
 tests: [
  { id: 'crossmatch', focus: 'Clerical check, DAT, repeat ABO and crossmatch' },
  { id: 'haptoglobin-ldh', focus: 'Haptoglobin, LDH and bilirubin show real hemolysis' },
  { id: 'hemolysis-types', focus: 'Pink plasma after the transfusion versus a rough draw' },
  { id: 'bnp', focus: 'Raised BNP supports volume overload (TACO)' }
 ],
 why: [
  { t: 'Stop the transfusion', s: 'keep the line open with saline', c: 'w' },
  { t: 'Clerical check', s: 'right patient, right unit', c: 'h' },
  { t: 'Post-transfusion sample', s: 'plasma colour, DAT, repeat ABO', c: 'b' },
  { t: 'Match the pattern', s: 'hemolysis, volume, lung, allergy', c: 'b' }
 ],
 whyText: '<p>First rule out the dangerous one: <b>acute hemolytic reaction</b>. Stop, check identities, and compare plasma colour and DAT between the pre- and post-transfusion samples. Only then separate the others by symptom and by BNP, hemolysis markers and chest findings.</p>',
 compare: [
  ['Acute hemolytic (ABO incompatible)', 'DAT usually positive; repeat ABO or crossmatch shows incompatibility; clerical error is the usual cause', 'Haptoglobin low, LDH and bilirubin rising', 'Pink plasma after the transfusion is true intravascular hemolysis', 'Not part of the work-up'],
  ['Delayed hemolytic (3 to 14 days)', 'DAT newly positive; new alloantibody (Kidd and Rh are classic)', 'Haptoglobin low, LDH and bilirubin up, Hb falling', 'Usually not pink: cells are removed in the spleen and liver', 'Not part of the work-up'],
  ['Febrile non-hemolytic', 'DAT negative; ABO checks agree', 'Normal', 'Plasma clear', 'Not needed'],
  ['Allergic or anaphylactic', 'DAT negative; consider IgA deficiency in anaphylaxis', 'Normal', 'Plasma clear', 'Not needed'],
  ['TACO (volume overload)', 'DAT negative', 'Normal', 'Plasma clear', 'Raised, more than 1.5 times the pre-transfusion value supports TACO'],
  ['TRALI (lung injury)', 'DAT negative; the blood supplier tests the donor for anti-HLA or anti-HNA', 'Normal', 'Plasma clear', 'Usually not raised; this helps to tell it from TACO']
 ],
 patterns: [
  ['Fever, back pain and red urine within minutes', 'Acute hemolytic reaction: stop, clerical check, DAT, hemolysis markers'],
  ['Fall in hemoglobin and new positive DAT one week after transfusion', 'Delayed hemolytic reaction: identify the new antibody'],
  ['Breathlessness, high blood pressure and high BNP during transfusion', 'TACO: diuretic and slow the rate'],
  ['Hypoxia, bilateral infiltrates within 6 hours, normal or low BNP and low or normal blood pressure', 'TRALI: support and notify the blood supplier'],
  ['Urticaria only', 'Allergic reaction: pause, antihistamine, resume if mild'],
  ['Fever alone with a negative work-up', 'Febrile non-hemolytic reaction (the commonest)']
 ],
 traps: [
  'A pink post-transfusion sample can be a rough draw. Compare with the pre-transfusion sample, redraw if needed and check the haptoglobin and LDH rather than judging by colour alone.',
  'BNP is useful only as a pair: compare with the value before the transfusion. A single high BNP in a patient with heart failure does not prove TACO.',
  'Do not discard the bag. Send the bag and the administration set with the sample, as the label and culture may be needed.'
 ],
 questions: [
  { level: 'scenario', q: 'Ten minutes into a unit of red cells a patient has fever, back pain and dark urine. What do you do first and which tests do you send?', a: 'Stop the transfusion, keep the line open with saline, check the patient identity against the unit (clerical check) and tell the blood bank. Send the bag and a post-transfusion sample: plasma colour, DAT, repeat ABO and crossmatch, haptoglobin, LDH, bilirubin and urine hemoglobin.' },
  { level: 'tricky', q: 'A patient becomes breathless with high blood pressure two hours into a transfusion. The DAT is negative and BNP is three times the pre-transfusion value. What is the reaction and what is the treatment?', a: 'TACO. The rise in BNP of more than 1.5 times supports it. Treat with a diuretic and a slower transfusion; hemolysis is not the problem.' },
  { level: 'recall', q: 'Which reaction is the commonest and what is the first step in the work-up?', a: 'Febrile non-hemolytic reaction. The first step is to exclude hemolysis (clerical check, DAT, plasma colour) because fever can also signal an acute hemolytic reaction.' }
 ],
 related: ['blood-bank-chain', 'chest-pain-markers', 'hemolysis-or-blood-loss-retic', 'reject-recollect-or-comment']
},
{
 id: 'fever-tropical-timing', kind: 'pattern', title: 'Fever in the traveller: typhoid, dengue and malaria and when to test',
 summary: 'Three common fever illnesses in endemic areas, each with a test that works best at a different time. The right test on the wrong day gives a false negative.',
 tests: [
  { id: 'typhoid-widal', focus: 'Blood culture in week 1; Widal is weak' },
  { id: 'torch-rapid', focus: 'Dengue NS1 and IgM; malaria films and rapid tests' },
  { id: 'd-dimer-platelets', focus: 'Platelet count falls in dengue and malaria' },
  { id: 'crp', focus: 'Raised in most bacterial and parasitic fevers' }
 ],
 why: [
  { t: 'Fever after exposure', s: 'travel, food, mosquito bites', c: 'w' },
  { t: 'Early: culture, NS1 and films', s: 'find the organism or antigen', c: 'h' },
  { t: 'Later: antibodies', s: 'IgM and Widal rise', c: 'b' },
  { t: 'Platelets and hematocrit', s: 'severity and warning signs', c: 'b' }
 ],
 whyText: '<p>Early in illness the organism or its antigen is detectable, and the antibody is not yet made. Late in illness the reverse is true. So the question is always <b>which day of fever</b>, and one negative result does not exclude disease.</p>',
 compare: [
  ['Typhoid', 'Blood culture best in week 1 (positive in about half before antibiotics); bone marrow most sensitive; Widal appears after about the first week and is weak evidence', 'Not detected by dengue or malaria tests (Salmonella Typhi)', 'Platelets normal or mildly low; leukopenia (low white cells) is typical', 'Moderately raised'],
  ['Dengue', 'Not detected by typhoid tests', 'NS1 antigen days 1 to 5; IgM from about day 5; thrombocytopenia and rising hematocrit signal danger', 'Falls; the warning phase is as the fever settles', 'Usually only modestly raised'],
  ['Malaria', 'Not detected by typhoid tests', 'Thick and thin films (Giemsa); rapid test HRP2 or pLDH; repeat films every 12 to 24 hours for three sets if negative', 'Often low, with anemia and hemolysis', 'Raised']
 ],
 patterns: [
  ['Fever day 3 with NS1 positive and IgM negative', 'Early dengue: IgM is not yet made'],
  ['Fever day 4, endemic area, Widal 1:80', 'Does not confirm typhoid; blood culture before antibiotics'],
  ['Fever and rigors after travel, one negative malaria film', 'Repeat films every 12 to 24 hours; a single negative result does not exclude it'],
  ['Falling platelets and rising hematocrit as fever settles', 'Dengue critical phase: monitor closely'],
  ['Positive HRP2 rapid test after treated malaria', 'Can stay positive for weeks; not proof of reinfection']
 ],
 traps: [
  'Taking blood for culture after antibiotics lowers the yield of a typhoid culture. Draw before the first dose when possible.',
  'In an endemic area many healthy people already have raised Widal titers, so a single value is misleading.',
  'HRP2 gene deletions give false-negative rapid tests for falciparum malaria, so a negative rapid test with strong suspicion needs films.'
 ],
 questions: [
  { level: 'scenario', q: 'A traveller returns from an endemic area with 5 days of fever. A rapid malaria test is negative, platelets are 80 and Widal O is 1:80. What do you do?', a: 'Do not accept the negative rapid test: send thick and thin films now and repeat every 12 to 24 hours for three sets. Send blood cultures for typhoid (ideally before antibiotics) and dengue NS1 or IgM according to the day. Widal 1:80 is weak evidence and does not confirm typhoid.' },
  { level: 'tricky', q: 'On day 2 of fever the dengue IgM is negative. Does this exclude dengue?', a: 'No. IgM appears from about day 5. In the first days use NS1 antigen or PCR.' },
  { level: 'recall', q: 'What is the best specimen for typhoid culture in week 1?', a: 'Blood culture (large volume, before antibiotics). Bone marrow is more sensitive and still positive after antibiotics.' }
 ],
 related: ['igm-igg-timing', 'screen-then-confirm', 'consumption-thrombocytopenia']
}
]);
