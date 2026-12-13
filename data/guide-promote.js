/* Guide parts 8 to 11 (segments X2, X3, X4 and X5 of tools/guide-plan.js).
   Each part opens with a short reading-guide section and then carries the finished test pages (the five-block stories and their
   extra blocks) as guide sections, so the guide and the tests tell one story. Load after the story files and data/guidemap.js. */
(function () {
  var L = window.Lab; if (!L || !L.tests) return;
  function copy(b) { return { h: String(b.h).replace(/^Story \d of 5: /, ''), html: b.html }; }
  function plain(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function summ(h) { var t = plain(h); return t.length > 170 ? t.slice(0, 170).replace(/\s+\S*$/, '') + '...' : t; }
  function table(head, rows) { return '<div class="table-wrap"><table><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function callout(t, h) { return '<aside class="callout"><p class="callout-title"><strong>' + t + '</strong></p>' + h + '</aside>'; }

  var PARTS = [
    { n: 8, seg: 'X2', title: 'Serology and Infection', blurb: 'How antigen and antibody tests work, then hepatitis, HIV, syphilis and the other infection serologies.',
      intro: { title: 'Reading serology: antigen, antibody and timing', html:
        '<p>Serology tests look for the <strong>footprints of an infection in blood</strong>: either a piece of the germ (an <strong>antigen</strong>) or the body\u2019s answer to it (an <strong>antibody</strong>). Nearly every serology result is a question of <em>what</em> is being detected and <em>when</em> in the infection the sample was taken.</p>' +
        table(['What you detect', 'What it tells you', 'Examples'], [
          ['Antigen (part of the germ)', 'The germ is present now. Appears early, often before antibodies.', 'HBsAg, HIV p24 antigen, dengue NS1'],
          ['IgM antibody', 'Recent or current infection. Rises first and fades in weeks to months.', 'Anti-HBc IgM, hepatitis A IgM, dengue IgM, TORCH IgM'],
          ['IgG antibody', 'Past infection or immunity (or vaccination). Rises later and lasts for years.', 'Anti-HBs, hepatitis A IgG, rubella IgG'],
          ['Nucleic acid (DNA or RNA)', 'The germ is present and replicating; the viral load measures how much.', 'HBV DNA, HCV RNA, HIV RNA']
        ]) +
        '<p><strong>The window period</strong> is the gap between infection and the first time a test can detect it. Newer tests that detect antigen as well as antibody shorten it; a negative result inside the window does not exclude infection, so repeat the test if exposure was recent.</p>' +
        callout('Key points', '<ul><li>A screening test is built to be highly sensitive, so it can have false positives. A positive screen is confirmed with a second, different test before it is reported as a diagnosis.</li><li>Antibody-only tests miss very early infection. Antigen or nucleic acid tests close the window.</li><li>Biological false positives happen (for example in autoimmune disease, pregnancy and acute illness). The history and the pattern of markers decide.</li><li>Always check the sample first: serum or plasma as the kit specifies, no gross hemolysis or lipemia, labelled correctly, and handled as infectious.</li></ul>') +
        '<p>The sections that follow take the principle of the assay first, then each infection in turn: its markers, the usual timeline, and how to read a pattern.</p>' },
      tests: ['immunoassay-principles', 'hepatitis-b', 'hepatitis-a-c', 'hiv', 'syphilis', 'typhoid-widal', 'torch-rapid', 'dengue'] },
    { n: 9, seg: 'X3', title: 'Immune System and Inflammation', blurb: 'White cells, immunoglobulins, complement, and the inflammatory and autoimmune markers: CRP, procalcitonin, RF, ASO, ANA.',
      intro: { title: 'Immune and inflammatory tests: how they fit together', html:
        '<p>The immune system has a fast, general arm (innate: neutrophils, complement, the acute-phase response) and a slower, specific arm (adaptive: B cells making antibodies, and T cells). The tests in this part measure each arm, or what goes wrong when it attacks the body.</p>' +
        table(['The question', 'Tests to think of'], [
          ['Is there inflammation, and how severe?', 'CRP (rises within hours), ESR (slow), procalcitonin, white cell count and differential'],
          ['Is it likely bacterial?', 'Procalcitonin and the neutrophil count, together with the history; CRP supports but does not decide'],
          ['Is the immune system making and using antibodies normally?', 'Immunoglobulins (IgG, IgA, IgM), serum protein electrophoresis'],
          ['Is the complement system working or being used up?', 'C3, C4 and total complement activity (CH50)'],
          ['Is a joint or connective tissue disease autoimmune?', 'ANA first, then specific antibodies; RF and anti-CCP for rheumatoid arthritis'],
          ['Was there a recent streptococcal infection?', 'ASO (and anti-DNase B)']
        ]) +
        callout('Key points', '<ul><li>No inflammatory marker is diagnostic by itself. Each one raises or lowers a probability and must be read with the history and the examination.</li><li>CRP and procalcitonin respond within hours; ESR takes days to rise and days to fall.</li><li>Autoimmune antibodies can be present in healthy people (especially older adults). A positive ANA or RF needs the clinical picture.</li><li>Low complement with signs of disease points to consumption by immune complexes (for example in lupus).</li></ul>') },
      tests: ['wbc-differential', 'lymphocytes', 'immunoglobulins', 'complement', 'crp', 'procalcitonin', 'rf-ccp', 'aso', 'ana'] },
    { n: 10, seg: 'X4', title: 'Blood Bank', blurb: 'ABO and Rh typing, antibody screen, crossmatch, transfusion reactions and emergency issue.',
      intro: { title: 'Blood bank in one page', html:
        '<p>The blood bank has one job: <strong>give the right blood to the right patient, safely</strong>. Almost every step exists to prevent the one catastrophic error, an ABO-incompatible transfusion.</p>' +
        '<ol><li><strong>Identify</strong> the patient and the sample with two independent identifiers. A mislabelled sample is rejected.</li><li><strong>Type</strong> the sample: ABO (forward typing of the patient\u2019s red cells and reverse typing of the serum) and Rh(D).</li><li><strong>Screen</strong> the serum for unexpected antibodies against red cell antigens.</li><li><strong>Match</strong>: select compatible units and test them against the patient (crossmatch).</li><li><strong>Issue and monitor</strong>: check identity again at the bedside and watch the patient during the first minutes of the transfusion.</li></ol>' +
        table(['Recipient group', 'Can receive red cells from', 'Can receive plasma from'], [
          ['O', 'O', 'O, A, B, AB'],
          ['A', 'A, O', 'A, AB'],
          ['B', 'B, O', 'B, AB'],
          ['AB', 'AB, A, B, O', 'AB']
        ]) +
        callout('Key points', '<ul><li>Red cells: group O is the universal donor. Plasma is the opposite: group AB is the universal donor.</li><li>Rh-negative patients, and above all Rh-negative women who could become pregnant, receive Rh-negative red cells whenever possible.</li><li>In an emergency, uncrossmatched group O red cells are issued; type-specific blood follows as soon as the sample is typed.</li><li>If a reaction is suspected, stop the transfusion, keep the line open with saline, re-check the patient and the unit identity, and send the unit and a new sample to the lab.</li></ul>') },
      tests: ['abo-rh', 'crossmatch'] },
    { n: 11, seg: 'X5', title: 'Pre-analytical Phase, Quality, Safety and Professional Practice', blurb: 'From the order to the result: collection and handling, quality control, interferences, safety, and professional scenarios.',
      intro: { title: 'The total testing process', html:
        '<p>A laboratory result is the end of a chain, not a single measurement. The chain has three phases, and an error in any of them reaches the patient as a wrong number.</p>' +
        table(['Phase', 'What happens', 'Typical errors', 'Main protection'], [
          ['Pre-analytical', 'Test ordered, patient prepared, sample collected, labelled, transported, received and processed', 'Wrong patient or label, wrong tube or order of draw, hemolysis, delay, wrong storage, contamination from an IV line', 'Two identifiers, correct tube and order of draw, rejection criteria, transport rules'],
          ['Analytical', 'The sample is measured on a calibrated analyzer', 'Calibration drift, reagent problems, interferences, instrument faults', 'Internal quality control (Westgard rules), external quality assessment, maintenance'],
          ['Post-analytical', 'Result checked, reported and acted on', 'Transcription error, wrong units or range, a critical value not communicated', 'Delta checks, review of results, critical value reporting, clear communication']
        ]) +
        callout('Key points', '<ul><li>Most laboratory errors arise before the sample reaches the analyzer, so collection and handling matter as much as the instrument.</li><li>A result that does not fit the patient should be questioned before it is released: check the sample, look for interference, and compare with previous results (a delta check).</li><li>Patient and staff safety rest on the same habits every time: identify, label at the bedside, treat every sample as infectious, dispose of sharps safely.</li><li>When something goes wrong, the professional response is to stop, secure the situation, tell the right people, document it, and then prevent a repeat.</li></ul>') +
        '<p>The sections that follow take each stage in order: collection and rejection, quality control and interferences, safety, and the professional scenarios that tie them together.</p>' },
      tests: ['order-of-draw', 'venipuncture', 'rejection-criteria', 'qc-westgard', 'interferences-delta', 'lab-safety', 'workflow-sample', 'pro-samples', 'pro-errors', 'pro-quality-safety', 'pro-communication', 'pro-workload-motivation'] }
  ];

  var guideReg = L.registry.filter(function (c) { return c.id === 'guide'; })[0];
  var made = [], i;
  PARTS.forEach(function (P) {
    var pid = 'gpart' + P.n;
    if (guideReg) guideReg.sections.push({ id: pid, title: 'Part ' + P.n + ': ' + P.title, blurb: P.blurb });
    var list = [{ id: 'g' + P.n + '-1', section: pid, title: P.n + '.1 ' + P.intro.title, summary: summ(P.intro.html), theory: [{ h: 'Guide text', html: P.intro.html }], collection: [], questions: [], resources: [], same: true }];
    P.tests.forEach(function (tid, k) {
      var t = L.tests[tid]; if (!t) return;
      var gid = 'g' + P.n + '-' + (k + 2);
      list.push({ id: gid, section: pid, title: P.n + '.' + (k + 2) + ' ' + t.title, summary: t.summary || summ((t.theory[0] || {}).html), theory: (t.theory || []).map(copy), collection: [], questions: [], resources: [], same: true });
      t.guide = [gid].concat((t.guide || []).filter(function (x) { return x !== gid; }));
    });
    L.addTests(list); list.forEach(function (x) { made.push(x.id); });
  });

  /* reading order: parts 1 to 11, then the endocrine part */
  var order = ['gpart1', 'gpart2', 'gpart3', 'gpart4', 'gpart5', 'gpart6', 'gpart7', 'gpart8', 'gpart9', 'gpart10', 'gpart11', 'gendo'];
  var keys = Object.keys(L.tests).filter(function (k) { return /^(gpart|gendo)/.test(L.tests[k].section); });
  var sorted = keys.map(function (k, j) { return [k, j]; }).sort(function (a, b) { return order.indexOf(L.tests[a[0]].section) - order.indexOf(L.tests[b[0]].section) || a[1] - b[1]; }).map(function (x) { return x[0]; });
  var held = {}; sorted.forEach(function (k) { held[k] = L.tests[k]; delete L.tests[k]; });
  sorted.forEach(function (k) { L.tests[k] = held[k]; });
})();
