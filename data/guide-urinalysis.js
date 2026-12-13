/* data/guide-urinalysis.js - Urinalysis chapter, to be merged into Part 4 of the guide (segments C1-C2 of tools/guide-plan.js).
   Generated from Urinalysis_Chapter.docx. Section ids match tools/coverage-map.json.
   merge: "new" = add as a new section; "check-existing" = Part 4 already covers this topic: keep the existing
   section and add only what this text has that it lacks (plan does not list these chapter sections).
   Merge rules applied: tools/merge-rules.md (G1 ranges from data/ranges.js, G3 boxes, rules 3, 4, 5, 7, 8). */
(function (root) {
  var GUIDE_URINALYSIS = {
 "id": "g4-ua",
 "part": 4,
 "title": "Urinalysis",
 "source": "Urinalysis_Chapter.docx",
 "sections": [
  {
   "id": "g4-ua-1",
   "num": "1",
   "title": "Why urinalysis, and why it goes wrong",
   "segment": "C1",
   "merge": "new",
   "level": 1,
   "html": "<p><em>A practical chapter covering the physical, chemical (dipstick) and microscopic examination of urine, the confirmatory tests that sit behind each dipstick pad, and how to put the findings together. Each dipstick test follows the same template so tests can be compared side by side. Pad chemistry, read times and cut-offs differ between manufacturers, so the chemistry below is the generic principle; always follow the strip insert and your own laboratory's procedures and reference ranges.</em></p><p>Urinalysis is cheap, fast and informative: it screens for kidney disease, urinary tract infection, diabetes, liver and biliary disease, haemolysis and stone disease, and it often tells you where in the urinary tract a problem sits. It is a <strong>screening and localising tool, not a diagnosis</strong>. Every abnormal strip result needs the clinical context and, where the result matters, a confirmatory test.</p><p><strong>Sample collection</strong></p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Sample</strong></th> <th><strong>Use and notes</strong></th> </tr> <tr> <th><strong>Midstream clean-catch</strong></th> <th>Standard for dipstick, microscopy and culture. Discard the first stream, collect the middle, which reduces contamination from the urethra and skin.</th> </tr> <tr> <th><strong>Early-morning sample</strong></th> <th>Most concentrated; best for protein, ACR and for finding casts and cells.</th> </tr> <tr> <th><strong>Catheter specimen</strong></th> <th>Taken from the sampling port, never from the bag. Colonisation is common, so interpret with care.</th> </tr> <tr> <th><strong>First-catch urine</strong></th> <th>Used for chlamydia and gonorrhoea nucleic acid tests, not for routine urinalysis.</th> </tr> <tr> <th><strong>Timed (e.g. 24 hour) collection</strong></th> <th>For quantitative protein, creatinine clearance, stone-risk and hormone studies.</th> </tr> </thead>  </table></div><p><strong>Handling.</strong> Examine the sample <strong>within about 2 hours</strong>, or refrigerate it (or use a preservative that suits the planned test). In a sample left standing: bacteria multiply, <strong>nitrite and pH rise</strong> (urea is split to ammonia), <strong>glucose falls</strong>, ketones evaporate, bilirubin and urobilinogen break down in light, and <strong>cells and casts lyse</strong>, especially in dilute, alkaline urine. A contaminated sample (many squamous epithelial cells, mixed bacteria) should be repeated, not interpreted.</p>",
   "parent": null
  },
  {
   "id": "g4-ua-2",
   "num": "2",
   "title": "The three parts of urinalysis",
   "segment": "C1",
   "merge": "new",
   "level": 1,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Part</strong></th> <th><strong>What is assessed</strong></th> <th><strong>Tools</strong></th> </tr> <tr> <th><strong>Physical</strong></th> <th>Colour, clarity, odour, volume, foaming</th> <th>Naked-eye inspection</th> </tr> <tr> <th><strong>Chemical</strong></th> <th>Specific gravity, pH, protein, blood, leukocyte esterase, nitrite, glucose, ketones, bilirubin, urobilinogen</th> <th>Reagent strip (dipstick) read by eye or by a reflectance meter; confirmatory tablets and precipitation tests</th> </tr> <tr> <th><strong>Microscopic</strong></th> <th>Cells, casts, crystals, organisms</th> <th>Light microscopy of centrifuged sediment; phase contrast and polarised light for special features; automated flow cytometry or digital imaging analysers</th> </tr> </thead>  </table></div><p>A positive dipstick should be backed up by microscopy where it matters (for example blood, leucocytes), because the strip and the microscope detect different things.</p>",
   "parent": null
  },
  {
   "id": "g4-ua-3",
   "num": "3",
   "title": "Physical examination",
   "segment": "C1",
   "merge": "new",
   "level": 1,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Colour</strong></th> <th><strong>Common causes</strong></th> </tr> <tr> <th><strong>Pale yellow</strong></th> <th>Normal; water intake and urine concentration change the shade.</th> </tr> <tr> <th><strong>Dark yellow or amber</strong></th> <th>Concentrated urine (dehydration), vitamin supplements (B vitamins).</th> </tr> <tr> <th><strong>Red or pink</strong></th> <th>Blood (haematuria), free haemoglobin or myoglobin, beetroot or food dyes, rifampicin, menstrual contamination.</th> </tr> <tr> <th><strong>Brown or cola-coloured</strong></th> <th>Old blood or glomerular bleeding, myoglobin, <strong>bilirubin</strong> (brown-green with yellow foam), some drugs (metronidazole, nitrofurantoin), melanin.</th> </tr> <tr> <th><strong>Orange</strong></th> <th>Rifampicin, phenazopyridine, concentrated urine, bilirubin.</th> </tr> <tr> <th><strong>Green or blue</strong></th> <th>Propofol, methylene blue, some dyes, Pseudomonas infection.</th> </tr> <tr> <th><strong>Milky or cloudy</strong></th> <th>Pus (pyuria), phosphate crystals in alkaline urine, lipids (chyluria), many cells.</th> </tr> </thead>  </table></div><p><strong>Clarity.</strong> Fresh urine is clear. Cloudiness has many harmless causes (amorphous crystals, mucus, squamous cells), so cloudy urine <strong>does not diagnose infection</strong>; microscopy decides.</p><p><strong>Foam</strong> that persists suggests protein. <strong>Odour</strong> is rarely diagnostic: ammoniacal urine suggests urea-splitting bacteria or a stale sample, a sweet or fruity smell may accompany ketones, and a maple-syrup smell suggests a metabolic disorder in infants.</p>",
   "parent": null
  },
  {
   "id": "g4-ua-4",
   "num": "4",
   "title": "Dipstick tests",
   "segment": "C1",
   "merge": "new",
   "level": 1,
   "html": "<p><strong>How the strip works.</strong> Each pad holds dried reagents. Urine reacts with them and the pad changes colour. The colour is compared with a chart by eye, or read by a reflectance meter, at the <strong>manufacturer's stated times</strong> (roughly 30 seconds to 2 minutes; the leukocyte esterase pad is read last, at about 2 minutes). Dip the strip briefly, remove excess urine against the container edge, hold it horizontally, keep the bottle closed and dry, and never use expired strips. Run positive and negative controls as your laboratory schedule requires.</p><p><strong>Ascorbic acid (vitamin C)</strong> is the most common interferent: as a reducing agent it can cause <strong>false negatives on the blood, glucose, nitrite and leukocyte esterase pads</strong> (and bilirubin). Some strips carry an ascorbic acid pad, and some pads are built to resist it.</p>",
   "parent": null
  },
  {
   "id": "g4-ua-4-1",
   "num": "4.1",
   "title": "Specific gravity (SG)",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th>Polyelectrolyte in the pad releases hydrogen ions in proportion to the <strong>ionic</strong> concentration of the urine. The pH indicator (bromothymol blue) shows the change.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Blue-green through green to yellow as ionic concentration rises.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>1.002–1.030 (random urine; other labs about 1.003–1.030); a fixed value near 1.010 over several samples is isosthenuria.</th> </tr> <tr> <th><strong>If high</strong></th> <th>Dehydration, excess ADH (SIADH, heart failure, cirrhosis), glycosuria, radiological contrast, heavy proteinuria.</th> </tr> <tr> <th><strong>If low</strong></th> <th>Diabetes insipidus (central or nephrogenic), excess water intake, loss of concentrating ability (acute tubular necrosis, advanced CKD), diuretics.</th> </tr> <tr> <th><strong>False results</strong></th> <th>The strip responds to ions, so <strong>glucose, urea and contrast do not move it as they do a refractometer</strong>. Alkaline urine reads low and protein reads slightly high.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th>Refractometer or, better, <strong>urine osmolality</strong>; water deprivation or desmopressin testing for diabetes insipidus.</th> </tr> </thead>  </table></div><p>A high SG points to concentrated urine from volume depletion or ADH excess; a persistently low SG points to ADH deficiency, ADH resistance or damaged tubules.</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-2",
   "num": "4.2",
   "title": "pH",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th>Double indicator (methyl red and bromothymol blue) changes colour across the pH range.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Orange through yellow and green to blue as pH rises (strip range about 5–9).</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>4.5–8.0; typically 5.5–6.5.</th> </tr> <tr> <th><strong>If alkaline</strong></th> <th><strong>Urea-splitting bacteria</strong> (Proteus, Klebsiella, Pseudomonas), vegetarian diet, vomiting, distal (type 1) renal tubular acidosis, alkali therapy, <strong>a stale sample</strong>.</th> </tr> <tr> <th><strong>If acidic</strong></th> <th>High-protein diet, diabetic ketoacidosis, starvation, diarrhoea (metabolic acidosis with appropriate renal response), acidifying drugs.</th> </tr> <tr> <th><strong>Stone link</strong></th> <th>Alkaline urine: <strong>struvite</strong> and <strong>calcium phosphate</strong> stones. Acidic urine: <strong>uric acid</strong> and <strong>cystine</strong> stones. <strong>Calcium oxalate</strong> stones are largely pH independent.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th>pH meter on a fresh sample; the urine pH only has meaning alongside serum bicarbonate and clinical context.</th> </tr> </thead>  </table></div>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-3",
   "num": "4.3",
   "title": "Protein",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th><strong>Protein error of indicators.</strong> A pH indicator (tetrabromophenol blue) held in a buffer changes colour when protein, mainly <strong>albumin</strong>, binds it.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Yellow through green to blue; reported as negative, trace, 1+ to 3+ or 4+. About 30 mg/dL (0.3 g/L) usually reads about 1+.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative to trace.</th> </tr> <tr> <th><strong>If positive</strong></th> <th>See below.</th> </tr> <tr> <th><strong>False positive</strong></th> <th>Very alkaline urine, quaternary ammonium or chlorhexidine contamination, gross haematuria, very concentrated urine.</th> </tr> <tr> <th><strong>False negative</strong></th> <th>Dilute urine, and <strong>proteins that are not albumin</strong>: Bence Jones (light chain) protein, globulins, tubular proteins.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th><strong>ACR</strong> (preferred for albuminuria; see the RFT chapter), urine protein:creatinine ratio, <strong>sulfosalicylic acid (SSA) precipitation</strong> (detects all proteins, including light chains), urine protein electrophoresis and serum or urine free light chains.</th> </tr> </thead>  </table></div><p><strong>Patterns of proteinuria</strong></p><ul> <li><p><em>Transient or functional:</em> fever, exercise, cold exposure, heart failure. Repeat when well.</p></li> <li><p><em>Orthostatic:</em> occurs when upright, absent in an early-morning sample; usually benign in young people.</p></li> <li><p><em>Glomerular:</em> leak of albumin through a damaged filter. Heavy (nephrotic-range, about 3–3.5 g per day or more) in nephrotic syndrome; a ++ or +++ strip should prompt quantification.</p></li> <li><p><em>Tubular:</em> failure to reabsorb small proteins, usually less than 1–2 g per day (acute tubular necrosis, interstitial nephritis, Fanconi syndrome).</p></li> <li><p><em>Overflow:</em> excess small proteins filtered: light chains in myeloma (a <strong>negative or weak strip with strongly positive SSA</strong> is the clue), myoglobin in rhabdomyolysis.</p></li> <li><p><em>Post-renal:</em> infection or inflammation of the lower tract.</p></li> </ul>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-4",
   "num": "4.4",
   "title": "Blood",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th><strong>Pseudoperoxidase activity of haem.</strong> Haem in haemoglobin or myoglobin catalyses oxidation of a chromogen (such as tetramethylbenzidine) by an organic peroxide in the pad.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Yellow to green to blue. A <strong>speckled</strong> pad suggests intact red cells; an <strong>even</strong> colour suggests free haemoglobin or myoglobin.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative (the pad detects roughly 5–10 red cells per µL).</th> </tr> <tr> <th><strong>If positive</strong></th> <th>Haematuria, haemoglobinuria or myoglobinuria. The strip cannot tell these apart.</th> </tr> <tr> <th><strong>False positive</strong></th> <th>Menstrual contamination, oxidising cleaning agents (bleach, peroxide), bacterial peroxidases.</th> </tr> <tr> <th><strong>False negative</strong></th> <th>High ascorbic acid, unmixed sample (cells settle), some preservatives.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th><strong>Microscopy of fresh centrifuged sediment</strong>; spin the sample and look at the supernatant colour: <strong>red or positive supernatant with few or no cells means free haemoglobin or myoglobin</strong>. Check CK (rhabdomyolysis) or haemolysis screen as needed.</th> </tr> </thead>  </table></div><p><strong>Haematuria</strong> by microscopy is conventionally <strong>three or more red cells per high-power field</strong> on a properly collected sample; visible (macroscopic) and non-visible (microscopic) forms are distinguished clinically. A positive strip with no red cells on microscopy is <strong>not haematuria</strong> (call it haemoglobinuria or myoglobinuria, rather than “pseudohaematuria”, and look for rhabdomyolysis or haemolysis).</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-5",
   "num": "4.5",
   "title": "Leukocyte esterase",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th>Esterase released by <strong>granulocytes</strong> (mainly neutrophils) hydrolyses an indoxyl ester to indoxyl, which couples with a diazonium salt.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Beige to <strong>violet (purple)</strong>; read last, at about 2 minutes.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative (detects roughly 10–25 white cells per µL).</th> </tr> <tr> <th><strong>If positive</strong></th> <th>Urinary tract inflammation, most often infection; also stones, tumours, interstitial nephritis, catheters.</th> </tr> <tr> <th><strong>False positive</strong></th> <th>Vaginal or skin contamination, some strong oxidisers.</th> </tr> <tr> <th><strong>False negative</strong></th> <th>Very high glucose or protein, high SG, high ascorbic acid, certain antibiotics (cephalexin, gentamicin, tetracycline); the pad does not detect <strong>lymphocytes</strong>.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th>Microscopy for white cells; <strong>culture</strong> if infection is suspected.</th> </tr> </thead>  </table></div><p><strong>Sterile pyuria</strong> (white cells without growth on routine culture) points away from a simple bacterial UTI: partially treated infection, chlamydia or gonorrhoea, genitourinary tuberculosis, stones, interstitial nephritis, catheter or tumour.</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-6",
   "num": "4.6",
   "title": "Nitrite",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th><strong>Griess reaction.</strong> Nitrite reacts with an aromatic amine to form a diazonium salt, which couples with a second compound to give an azo dye. Bacteria that carry <strong>nitrate reductase</strong> (Enterobacterales such as E. coli, Klebsiella, Proteus) convert dietary nitrate to nitrite.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>White to <strong>pink or red-violet</strong>; any pink is positive.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative.</th> </tr> <tr> <th><strong>If positive</strong></th> <th>Likely bacteriuria with a nitrate-reducing organism. Specific, but not sensitive.</th> </tr> <tr> <th><strong>False negative</strong></th> <th>Organisms that do not reduce nitrate (Enterococcus, Staphylococcus saprophyticus, some Pseudomonas), <strong>urine in the bladder for less than about 4 hours</strong> (frequent voiding), low-nitrate diet, dilute urine, high ascorbic acid, antibiotics.</th> </tr> <tr> <th><strong>False positive</strong></th> <th>A stale sample with overgrowth, contamination, red dyes (for example phenazopyridine).</th> </tr> <tr> <th><strong>Confirm</strong></th> <th><strong>Urine culture and sensitivity</strong>, with clinical symptoms.</th> </tr> </thead>  </table></div><p><strong>Using nitrite and leukocyte esterase for UTI.</strong> In UK guidance for <strong>non-pregnant women under 65 with symptoms</strong>, a dipstick positive for nitrite, or for leukocyte esterase and blood, makes UTI likely; a negative nitrite with a positive leukocyte esterase leaves UTI uncertain; negative for all makes it less likely. <strong>Dipstick is not recommended</strong> for assessing UTI in people aged <strong>65 and over</strong>, in people with an indwelling catheter, and has limited value in men under 65, because asymptomatic bacteriuria and chronic pyuria are common and misleading. Pregnant women need a culture. Always treat the patient, not the strip.</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-7",
   "num": "4.7",
   "title": "Glucose",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th><strong>Glucose oxidase–peroxidase.</strong> Glucose oxidase converts glucose and oxygen to gluconic acid and hydrogen peroxide; peroxidase then oxidises a chromogen using the peroxide.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Blue or green through brown, depending on the chromogen.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative.</th> </tr> <tr> <th><strong>If positive</strong></th> <th>See below.</th> </tr> <tr> <th><strong>False positive</strong></th> <th>Oxidising contaminants (bleach, peroxide).</th> </tr> <tr> <th><strong>False negative</strong></th> <th>High ascorbic acid, high ketones, old sample (glycolysis), low temperature.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th>Plasma glucose and HbA1c; <strong>Clinitest (copper reduction)</strong> for non-glucose reducing sugars (for example galactose in infants), since the strip is specific to glucose.</th> </tr> </thead>  </table></div><p><strong>Causes of glycosuria.</strong> Hyperglycaemia above the <strong>renal threshold</strong> (about 180 mg/dL, or 10 mmol/L), typically diabetes mellitus; <strong>SGLT2 inhibitor treatment</strong> (glycosuria is an expected drug effect, not a fault); pregnancy (lower threshold); and <strong>renal glycosuria</strong> or <strong>Fanconi syndrome</strong>, where glucose appears in urine with a normal blood glucose.</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-8",
   "num": "4.8",
   "title": "Ketones",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th><strong>Nitroprusside reaction.</strong> Sodium nitroprusside (with glycine) reacts with <strong>acetoacetate</strong>, and more weakly with acetone, in alkaline medium.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Pink to purple.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative.</th> </tr> <tr> <th><strong>If positive</strong></th> <th>Diabetic ketoacidosis, starvation, prolonged fasting or low-carbohydrate diets, alcoholic ketoacidosis, vomiting, fever, pregnancy, SGLT2 inhibitor use (euglycaemic ketoacidosis).</th> </tr> <tr> <th><strong>False positive</strong></th> <th>Drugs containing sulfhydryl groups (captopril, mesna), levodopa metabolites, highly pigmented urine.</th> </tr> <tr> <th><strong>False negative</strong></th> <th>Old or evaporated sample.</th> </tr> <tr> <th><strong>Limit</strong></th> <th>The strip <strong>does not detect beta-hydroxybutyrate</strong>, the main ketone in diabetic ketoacidosis. Early or severe ketoacidosis can therefore give a low strip reading.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th><strong>Blood ketones (beta-hydroxybutyrate)</strong>, venous or arterial blood gas, plasma glucose. Acetest tablet is a more sensitive confirmatory test.</th> </tr> </thead>  </table></div><p>Glucose and ketones together suggest diabetic ketoacidosis, but ketones alone do not: starvation and vomiting produce them too. In suspected ketoacidosis, <strong>blood ketones are the preferred test</strong>.</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-9",
   "num": "4.9",
   "title": "Bilirubin",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th><strong>Diazo reaction.</strong> <strong>Conjugated</strong> bilirubin couples with a diazonium salt in acid medium to form an azo dye.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Tan or pink to violet.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Negative.</th> </tr> <tr> <th><strong>If positive</strong></th> <th>Only <strong>conjugated (water-soluble) bilirubin</strong> is filtered, so a positive result points to <strong>hepatocellular disease or biliary obstruction</strong>. Unconjugated bilirubin is protein bound and <strong>does not appear in urine</strong>, so <strong>haemolysis alone does not cause bilirubinuria</strong>.</th> </tr> <tr> <th><strong>False positive</strong></th> <th>Phenazopyridine, chlorpromazine metabolites, some dyes.</th> </tr> <tr> <th><strong>False negative</strong></th> <th><strong>Light exposure</strong> (bilirubin breaks down), high ascorbic acid, a stale sample.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th><strong>Ictotest</strong> (diazo tablet), serum bilirubin with fractionation, liver function tests and imaging.</th> </tr> </thead>  </table></div>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-10",
   "num": "4.10",
   "title": "Urobilinogen",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Element</strong></th> <th><strong>Detail</strong></th> </tr> <tr> <th><strong>Principle and reaction</strong></th> <th>Gut bacteria turn conjugated bilirubin into urobilinogen; part is reabsorbed and a little is excreted in urine. The pad uses a diazonium or Ehrlich-type reaction.</th> </tr> <tr> <th><strong>Colour and read-out</strong></th> <th>Pink to red or brown, depending on the strip.</th> </tr> <tr> <th><strong>Reference range</strong></th> <th>Small amounts are normal (roughly up to 1 mg/dL, or about 16 µmol/L). The strip cannot show a true “zero”.</th> </tr> <tr> <th><strong>If increased</strong></th> <th>Haemolysis, hepatocellular disease (reduced re-uptake), constipation.</th> </tr> <tr> <th><strong>If absent</strong></th> <th>Complete biliary obstruction (no bilirubin reaches the gut), antibiotic-suppressed gut flora.</th> </tr> <tr> <th><strong>Limits</strong></th> <th>Needs a <strong>fresh, light-protected</strong> sample (it oxidises to urobilin). Low specificity, so it has the least diagnostic value of the pads.</th> </tr> <tr> <th><strong>Confirm</strong></th> <th>Liver function tests, fractionated bilirubin, haemolysis screen (reticulocytes, LDH, haptoglobin).</th> </tr> </thead>  </table></div><p><strong>Pattern:</strong> haemolysis gives raised urobilinogen with <strong>no bilirubin</strong>; obstructive jaundice gives <strong>bilirubin positive with absent urobilinogen</strong>; hepatocellular disease can give both.</p>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-4-11",
   "num": "4.11",
   "title": "Dipstick patterns",
   "segment": "C1",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Pattern</strong></th> <th><strong>Think of</strong></th> </tr> <tr> <th>Nitrite and leukocyte esterase positive, with blood, in a symptomatic woman</th> <th>Urinary tract infection (confirm by culture)</th> </tr> <tr> <th>Blood and protein, with an abnormal sediment</th> <th>Glomerular disease</th> </tr> <tr> <th>Heavy protein (3+ or more) with little blood</th> <th>Nephrotic syndrome; quantify with ACR or PCR</th> </tr> <tr> <th>Blood positive on the strip, <strong>no red cells</strong> on microscopy</th> <th>Haemoglobinuria (haemolysis) or myoglobinuria (rhabdomyolysis)</th> </tr> <tr> <th>Glucose and ketones positive</th> <th>Diabetic ketoacidosis (check blood ketones and gas)</th> </tr> <tr> <th>Glucose positive with normal blood glucose</th> <th>Renal glycosuria, SGLT2 inhibitor, Fanconi syndrome</th> </tr> <tr> <th>Bilirubin positive, urobilinogen absent</th> <th>Obstructive jaundice</th> </tr> <tr> <th>Urobilinogen raised, bilirubin negative</th> <th>Haemolysis</th> </tr> <tr> <th>High SG and ketones, concentrated urine</th> <th>Dehydration, fasting</th> </tr> <tr> <th>Persistently low SG</th> <th>Diabetes insipidus, tubular damage</th> </tr> </thead>  </table></div>",
   "parent": "g4-ua-4"
  },
  {
   "id": "g4-ua-5",
   "num": "5",
   "title": "Microscopy of urine sediment",
   "segment": "C2",
   "merge": "new",
   "level": 1,
   "html": "<p><strong>Preparation.</strong> Use a fresh midstream sample. Mix, centrifuge about 10 mL for about 5 minutes (roughly 400 g, or 2000–3000 rpm depending on the rotor), pour off the supernatant leaving about 0.5–1 mL, resuspend gently, place a drop under a coverslip, and examine.</p><ul> <li><p><strong>Low power (×10):</strong> scan the whole coverslip for <strong>casts</strong> (counted per low-power field) and clumps. Lower the light, since hyaline casts are almost transparent.</p></li> <li><p><strong>High power (×40):</strong> identify and count <strong>cells, crystals and organisms</strong> (per high-power field).</p></li> <li><p><strong>Phase contrast</strong> shows red cell shape; <strong>polarised light</strong> shows lipid (Maltese cross) and birefringent crystals; stains such as Sternheimer–Malbin help to classify cells and casts.</p></li> <li><p>Automated analysers count particles by flow cytometry or imaging and flag samples for manual review.</p></li> </ul><p><strong>Typical normal sediment:</strong> red cells 0–2 per high-power field, white cells 0–5 per high-power field, few squamous or transitional cells, occasional hyaline cast, scant crystals or mucus.</p>",
   "parent": null
  },
  {
   "id": "g4-ua-5-1",
   "num": "5.1",
   "title": "Cells",
   "segment": "C2",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Finding</strong></th> <th><strong>Appearance</strong></th> <th><strong>Meaning</strong></th> </tr> <tr> <th><strong>Red blood cells</strong></th> <th>Pale biconcave discs; ghosts in dilute urine, crenated in concentrated urine.</th> <th>Haematuria (3 or more per high-power field). <strong>Dysmorphic red cells</strong>, especially <strong>acanthocytes</strong> (ring-shaped cells with blebs) in a meaningful proportion (commonly 5% or more), suggest <strong>glomerular</strong> origin; uniform round cells suggest <strong>non-glomerular</strong> origin.</th> </tr> <tr> <th><strong>White blood cells</strong></th> <th>Larger than red cells, granular; “glitter cells” in dilute urine.</th> <th><strong>Pyuria</strong>: infection, pyelonephritis, stones, tumour, interstitial nephritis, TB.</th> </tr> <tr> <th><strong>Squamous epithelial cells</strong></th> <th>Large, flat, small central nucleus.</th> <th><strong>Contamination</strong>; many mean a poor sample, so repeat.</th> </tr> <tr> <th><strong>Transitional (urothelial) cells</strong></th> <th>Round to caudate with a central nucleus.</th> <th>Normal in small numbers; increase with catheters, stones, inflammation; atypical forms need cytology.</th> </tr> <tr> <th><strong>Renal tubular epithelial cells</strong></th> <th>Slightly larger than white cells, round with an eccentric nucleus.</th> <th><strong>Tubular injury</strong> (acute tubular necrosis, nephrotoxins, glomerulonephritis, transplant rejection).</th> </tr> <tr> <th><strong>Oval fat bodies</strong></th> <th>Lipid-laden tubular cells; Maltese cross under polarised light.</th> <th><strong>Nephrotic syndrome</strong> (heavy lipiduria).</th> </tr> </thead>  </table></div><p><strong>Urine eosinophils.</strong> A Hansel stain for eosinophils was once used to support acute interstitial nephritis, but it has <strong>poor sensitivity and specificity</strong> and is no longer relied on; diagnosis rests on the clinical picture (drug exposure, fever, rash, rising creatinine) and often a biopsy.</p>",
   "parent": "g4-ua-5"
  },
  {
   "id": "g4-ua-5-2",
   "num": "5.2",
   "title": "Casts",
   "segment": "C2",
   "merge": "new",
   "level": 2,
   "html": "<p><strong>What casts are.</strong> Cylindrical moulds of the distal tubule and collecting duct, built on a matrix of <strong>Tamm–Horsfall protein (uromodulin)</strong>. Anything in the tubule when the matrix gels (cells, fat, granules, crystals) becomes trapped. Low flow, high solute concentration and acid urine favour formation. Because casts form inside tubules, <strong>cellular casts localise disease to the kidney itself</strong>.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Cast</strong></th> <th><strong>Appearance</strong></th> <th><strong>Meaning</strong></th> </tr> <tr> <th><strong>Hyaline</strong></th> <th>Colourless, low refractive index, rounded ends.</th> <th>Normal in small numbers; more with dehydration, exercise, fever, diuretics. <strong>Not diagnostic of pre-renal AKI.</strong></th> </tr> <tr> <th><strong>Red cell</strong></th> <th>Red cells packed in the matrix; orange-red tint.</th> <th><strong>Glomerular bleeding</strong> (glomerulonephritis, vasculitis, lupus nephritis); a very specific finding.</th> </tr> <tr> <th><strong>White cell</strong></th> <th>Neutrophils (sometimes eosinophils) in the matrix.</th> <th>Pyelonephritis, interstitial nephritis, inflamed glomeruli.</th> </tr> <tr> <th><strong>Epithelial cell</strong></th> <th>Tubular cells in the matrix.</th> <th>Tubular injury (acute tubular necrosis), nephrotoxins, glomerulonephritis.</th> </tr> <tr> <th><strong>Granular (coarse or fine)</strong></th> <th>Granules from degenerating cells or protein; <strong>muddy brown</strong> when coarse and pigmented.</th> <th>Non-specific; <strong>muddy-brown granular casts with tubular cells point to acute tubular necrosis.</strong></th> </tr> <tr> <th><strong>Waxy</strong></th> <th>Smooth, dense, high refractive index, cracked edges, blunt ends.</th> <th>Prolonged tubular stasis: advanced or chronic kidney disease.</th> </tr> <tr> <th><strong>Broad</strong></th> <th>Two to three times the width of a usual cast.</th> <th>Formed in dilated tubules of chronic kidney disease.</th> </tr> <tr> <th><strong>Fatty</strong></th> <th>Fat droplets and oval fat bodies; Maltese cross.</th> <th>Nephrotic syndrome.</th> </tr> <tr> <th><strong>Pigment (haem) casts</strong></th> <th>Brown, from haemoglobin or myoglobin.</th> <th>Haemolysis, rhabdomyolysis.</th> </tr> <tr> <th><strong>Crystal casts</strong></th> <th>Crystals trapped in matrix.</th> <th>Tumour lysis (urate), ethylene glycol (oxalate), drug nephropathy (aciclovir, methotrexate, indinavir).</th> </tr> <tr> <th><strong>Pseudocasts</strong></th> <th>Mucus threads, fibres.</th> <th>Contaminants; lack the defined edges of true casts.</th> </tr> </thead>  </table></div>",
   "parent": "g4-ua-5"
  },
  {
   "id": "g4-ua-5-3",
   "num": "5.3",
   "title": "Crystals",
   "segment": "C2",
   "merge": "new",
   "level": 2,
   "html": "<p>Crystal type depends largely on <strong>urine pH</strong>. Crystals can appear in healthy people, and <strong>urinary crystals do not equal stone composition</strong>; stone type is established by <strong>stone analysis</strong> (for example infrared spectroscopy), not by urine microscopy.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Crystal</strong></th> <th><strong>Appearance</strong></th> <th><strong>pH and meaning</strong></th> </tr> <tr> <th><strong>Uric acid</strong></th> <th>Yellow-brown rhomboids, whetstones or rosettes; birefringent.</th> <th>Acid urine. Gout, high cell turnover, tumour lysis.</th> </tr> <tr> <th><strong>Amorphous urates</strong></th> <th>Yellow-brown granules; pink “brick dust” deposit.</th> <th>Acid urine; usually harmless.</th> </tr> <tr> <th><strong>Calcium oxalate</strong></th> <th>Dihydrate: colourless octahedra (“envelopes”); monohydrate: ovals or dumbbells.</th> <th>Any pH. Common; large numbers suggest hyperoxaluria, ethylene glycol poisoning or stone disease.</th> </tr> <tr> <th><strong>Triple phosphate (struvite)</strong></th> <th>Colourless prisms, “coffin-lid”.</th> <th><strong>Alkaline</strong> urine; urea-splitting infection.</th> </tr> <tr> <th><strong>Calcium phosphate</strong></th> <th>Needles, plates, prisms.</th> <th>Alkaline urine.</th> </tr> <tr> <th><strong>Amorphous phosphates</strong></th> <th>White granular deposit.</th> <th>Alkaline urine; harmless.</th> </tr> <tr> <th><strong>Ammonium biurate</strong></th> <th>Yellow-brown “thorn apple” spheres.</th> <th>Alkaline or old urine.</th> </tr> <tr> <th><strong>Cystine</strong></th> <th><strong>Hexagonal</strong> plates.</th> <th>Acid urine; <strong>always abnormal</strong>, diagnostic of cystinuria.</th> </tr> <tr> <th><strong>Cholesterol</strong></th> <th>Flat plates with a notched corner.</th> <th>Heavy proteinuria or lipiduria.</th> </tr> <tr> <th><strong>Drug crystals</strong></th> <th>Needles, sheaves, bundles (sulfonamides, aciclovir, indinavir).</th> <th>Drug-related crystalluria; review medicines and hydration.</th> </tr> </thead>  </table></div>",
   "parent": "g4-ua-5"
  },
  {
   "id": "g4-ua-5-4",
   "num": "5.4",
   "title": "Organisms and other findings",
   "segment": "C2",
   "merge": "new",
   "level": 2,
   "html": "<ul> <li><p><strong>Bacteria:</strong> rods or cocci, with or without white cells. Microscopy suggests the diagnosis, but <strong>colony counts need culture</strong> (CFU/mL); mixed growth often signals contamination.</p></li> <li><p><strong>Yeast (Candida):</strong> small budding cells, sometimes pseudohyphae; common in diabetes, catheterisation and contamination.</p></li> <li><p><strong>Trichomonas vaginalis:</strong> a motile flagellated cell, best seen in a fresh sample.</p></li> <li><p><strong>Schistosoma haematobium eggs:</strong> terminal-spined ova in people exposed in endemic areas, with haematuria.</p></li> <li><p><strong>Sperm, mucus, fibres, starch and talc:</strong> contaminants or incidental findings.</p></li> </ul>",
   "parent": "g4-ua-5"
  },
  {
   "id": "g4-ua-6",
   "num": "6",
   "title": "Putting the picture together",
   "segment": "C2",
   "merge": "new",
   "level": 1,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Feature</strong></th> <th><strong>Glomerular</strong></th> <th><strong>Non-glomerular</strong></th> </tr> <tr> <th><strong>Urine colour</strong></th> <th>Brown or cola-coloured</th> <th>Red or pink, may have clots</th> </tr> <tr> <th><strong>Red cells</strong></th> <th>Dysmorphic, acanthocytes</th> <th>Uniform, normal shape</th> </tr> <tr> <th><strong>Casts</strong></th> <th>Red cell casts, other cellular casts</th> <th>None</th> </tr> <tr> <th><strong>Protein</strong></th> <th>Often significant</th> <th>Little or none</th> </tr> <tr> <th><strong>Other</strong></th> <th>Raised creatinine, hypertension, oedema possible</th> <th>Stones, infection, tumour, trauma, bleeding disorders</th> </tr> </thead>  </table></div><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Picture</strong></th> <th><strong>Urinalysis findings</strong></th> <th><strong>Think of</strong></th> </tr> <tr> <th><strong>Nephritic</strong></th> <th>Haematuria with dysmorphic cells, red cell casts, moderate protein</th> <th>Glomerulonephritis: post-infectious, IgA nephropathy, lupus nephritis, ANCA vasculitis, anti-GBM disease</th> </tr> <tr> <th><strong>Nephrotic</strong></th> <th>Heavy proteinuria, oval fat bodies, fatty casts, little blood</th> <th>Minimal change, membranous nephropathy, focal segmental glomerulosclerosis, diabetic nephropathy</th> </tr> <tr> <th><strong>Acute tubular necrosis</strong></th> <th>Muddy-brown granular casts, tubular cells, low SG</th> <th>Ischaemic or toxic injury</th> </tr> <tr> <th><strong>Pre-renal state</strong></th> <th>Bland sediment or hyaline casts, high SG</th> <th>Volume depletion; improves with fluids</th> </tr> <tr> <th><strong>Acute interstitial nephritis</strong></th> <th>White cells and white cell casts, mild protein, often a drug history</th> <th>Drug-induced or immune interstitial injury</th> </tr> <tr> <th><strong>Obstruction or stones</strong></th> <th>Red cells, crystals, sometimes infection</th> <th>Urolithiasis, outflow obstruction</th> </tr> <tr> <th><strong>Lower tract infection</strong></th> <th>Nitrite and leukocyte esterase positive, bacteria, many white cells</th> <th>Cystitis, pyelonephritis (with white cell casts)</th> </tr> </thead>  </table></div>",
   "parent": null
  },
  {
   "id": "g4-ua-6-1",
   "num": "6.1",
   "title": "Evaluating haematuria",
   "segment": "C2",
   "merge": "new",
   "level": 2,
   "html": "<ol type=\"1\"> <li><p><strong>Confirm it is real.</strong> Positive strip, then microscopy of fresh sediment (3 or more red cells per high-power field). Exclude menstruation, food and drug colouring, haemoglobinuria and myoglobinuria.</p></li> <li><p><strong>Decide visible or non-visible, painful or painless, transient or persistent.</strong></p></li> <li><p><strong>Glomerular or not.</strong> Dysmorphic cells, red cell casts, proteinuria, raised creatinine, hypertension or oedema point to a <strong>glomerular</strong> cause and kidney referral; look for infections (for example haematuria 1–3 days after a throat infection suggests IgA nephropathy; 1–3 weeks after suggests post-streptococcal disease), family history and hearing or eye abnormalities (Alport syndrome).</p></li> <li><p><strong>Non-glomerular work-up.</strong> Treat and repeat after any UTI; image for stones (non-contrast CT) and tumours (ultrasound, CT urogram); <strong>cystoscopy</strong> for bladder lesions; urine cytology has limited sensitivity.</p></li> <li><p><strong>Timing within the stream helps localise:</strong></p></li> </ol><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Timing</strong></th> <th><strong>Likely site</strong></th> </tr> <tr> <th><strong>Initial</strong></th> <th>Urethra (and sometimes prostate)</th> </tr> <tr> <th><strong>Throughout</strong></th> <th>Kidney, ureter or bladder</th> </tr> <tr> <th><strong>Terminal</strong></th> <th>Bladder neck, prostate, bladder (for example haemorrhagic cystitis)</th> </tr> </thead>  </table></div><p><strong>Red flags</strong> for malignancy include age over about 45–60, <strong>visible painless haematuria</strong>, smoking, occupational chemical exposure and recurrent episodes. In UK guidance (NICE suspected-cancer pathways), unexplained visible haematuria in people aged 45 or over, without UTI or persisting after UTI treatment, and unexplained non-visible haematuria in people aged 60 or over with dysuria or a raised white cell count, are triggers for urgent referral.</p><p><strong>Serology for suspected glomerular disease</strong> (guided by the clinical picture): ANCA, anti-GBM antibody, ANA and anti-dsDNA, complement C3 and C4, anti-streptolysin O or anti-DNase B, hepatitis B and C, HIV. A kidney biopsy often settles the diagnosis.</p>",
   "parent": "g4-ua-6"
  },
  {
   "id": "g4-ua-7",
   "num": "7",
   "title": "Other urine tests in the urinalysis family",
   "segment": "C2",
   "merge": "new",
   "level": 1,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Related test</strong></th> <th><strong>Principle or sample</strong></th> <th><strong>Use</strong></th> </tr> <tr> <th><strong>Urine ACR / protein:creatinine ratio</strong></th> <th>Immunoturbidimetry for albumin; creatinine corrects for concentration</th> <th>Screening, staging and monitoring kidney disease (see the RFT chapter)</th> </tr> <tr> <th><strong>Sulfosalicylic acid test</strong></th> <th>Acid precipitates all proteins; turbidity is graded</th> <th>Confirms protein when the strip is negative; light chains</th> </tr> <tr> <th><strong>Urine osmolality</strong></th> <th>Freezing-point depression</th> <th>Concentrating ability, diabetes insipidus, SIADH</th> </tr> <tr> <th><strong>Urine culture and sensitivity</strong></th> <th>Quantitative culture (CFU/mL) with antibiotic susceptibility</th> <th>Confirms UTI and guides antibiotics; essential in pregnancy, men and failed treatment</th> </tr> <tr> <th><strong>Urine electrolytes (sodium, potassium)</strong></th> <th>Ion-selective electrode</th> <th>Hyponatraemia work-up, volume status, hypokalaemia</th> </tr> <tr> <th><strong>24-hour urine</strong></th> <th>Full collection with creatinine to check completeness</th> <th>Protein, creatinine clearance, calcium, oxalate, citrate, uric acid (stone risk), catecholamines, cortisol</th> </tr> <tr> <th><strong>Bence Jones protein / free light chains</strong></th> <th>Electrophoresis, immunofixation, immunoassay</th> <th>Myeloma and paraprotein disorders</th> </tr> <tr> <th><strong>Urine cytology</strong></th> <th>Microscopy of exfoliated cells</th> <th>Urothelial cancer (limited sensitivity)</th> </tr> <tr> <th><strong>Urine hCG</strong></th> <th>Immunochromatography</th> <th>Pregnancy test</th> </tr> <tr> <th><strong>Urine drug screen</strong></th> <th>Immunoassay (screening), mass spectrometry (confirmation)</th> <th>Drug use or poisoning</th> </tr> <tr> <th><strong>First-catch NAAT</strong></th> <th>Nucleic acid amplification</th> <th>Chlamydia and gonorrhoea</th> </tr> <tr> <th><strong>Early-morning AFB / PCR</strong></th> <th>Smear, culture and molecular tests, usually repeated</th> <th>Genitourinary tuberculosis</th> </tr> <tr> <th><strong>Clinitest, Ictotest, Acetest</strong></th> <th>Copper reduction, diazo and nitroprusside tablets</th> <th>Confirm reducing sugars, bilirubin and ketones</th> </tr> </thead>  </table></div>",
   "parent": null
  },
  {
   "id": "g4-ua-8",
   "num": "8",
   "title": "Common traps (interview favourites)",
   "segment": "C2",
   "merge": "new",
   "level": 1,
   "html": "<ul> <li><p><strong>A positive blood pad is not proof of red cells.</strong> Spin the sample and look under the microscope; myoglobin or haemoglobin gives a positive pad and no cells.</p></li> <li><p><strong>Haemolysis does not produce bilirubinuria,</strong> because unconjugated bilirubin is not filtered; urobilinogen rises instead.</p></li> <li><p><strong>Cloudy urine is not infection.</strong> Phosphates, cells and mucus also cloud urine.</p></li> <li><p><strong>Hyaline casts are not a diagnosis of pre-renal injury.</strong> They are common in normal, concentrated urine.</p></li> <li><p><strong>The ketone pad misses beta-hydroxybutyrate.</strong> Use blood ketones when ketoacidosis is suspected.</p></li> <li><p><strong>Dipstick SG is ionic only,</strong> unlike refractometer SG, so glucose and contrast do not raise it.</p></li> <li><p><strong>Dipstick protein misses light chains.</strong> Use SSA and electrophoresis when myeloma is possible.</p></li> <li><p><strong>Crystals do not equal stone type.</strong> Stone type comes from stone analysis.</p></li> <li><p><strong>Nitrite negative does not exclude UTI</strong> (non-reducing organisms, short bladder time, low nitrate).</p></li> <li><p><strong>Dipstick for UTI is not recommended in people aged 65 and over or with a urinary catheter.</strong></p></li> <li><p><strong>A stale sample misleads:</strong> pH rises, glucose falls, cells lyse, bacteria multiply.</p></li> <li><p><strong>Vitamin C produces false negatives</strong> on several pads.</p></li> </ul>",
   "parent": null
  },
  {
   "id": "g4-ua-9",
   "num": "9",
   "title": "Quality and pre-analytical points",
   "segment": "C2",
   "merge": "new",
   "level": 1,
   "html": "<ul> <li><p>Label the container and record the collection time and type; analyse promptly or refrigerate.</p></li> <li><p>Mix the sample before dipping and before centrifuging, and use a fresh, clean container.</p></li> <li><p>Store strips in the original closed container, dry, away from light and heat; discard when expired.</p></li> <li><p>Read each pad at the stated time; delayed reading causes colour drift and false results.</p></li> <li><p>Run quality control (positive and negative) at the frequency set by your laboratory, and take part in external quality assessment for microscopy and chemistry.</p></li> <li><p>Report units and grading scheme clearly (trace, 1+ to 4+, or quantitative values) and make sure staff use the same scheme.</p></li> <li><p>Flag <strong>critical or unexpected findings</strong> (for example casts, atypical cells, a very high glucose with ketones) for review and communication to the requesting clinician.</p></li> </ul>",
   "parent": null
  }
 ]
};
  if (typeof module !== "undefined" && module.exports) module.exports = GUIDE_URINALYSIS;
  else root.GUIDE_URINALYSIS = GUIDE_URINALYSIS;
})(typeof self !== "undefined" ? self : this);
