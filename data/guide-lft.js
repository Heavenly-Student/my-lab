/* data/guide-lft.js - Liver function tests chapter, to be merged into Part 2 of the guide (segments C6-C8 of tools/guide-plan.js).
   Generated from LFT_Chapter.docx. Section ids match tools/coverage-map.json.
   merge: "new" = add as a new section; "check-existing" = Part 2 already covers this topic: keep the existing
   section and add only what this text has that it lacks (plan does not list these chapter sections).
   Merge rules applied: tools/merge-rules.md (G1 ranges from data/ranges.js, G3 boxes, rules 3, 4, 5, 7, 8). */
(function (root) {
  var GUIDE_LFT = {
 "id": "g2-lft",
 "part": 2,
 "title": "Liver function tests",
 "source": "LFT_Chapter.docx",
 "sections": [
  {
   "id": "g2-lft-1",
   "num": "1",
   "title": "Introduction",
   "segment": "C6",
   "merge": "check-existing",
   "level": 1,
   "html": "<p><strong>CLINICAL MEDICINE · GASTROENTEROLOGY &amp; HEPATOLOGY</strong></p><p>Liver Function Tests (Liver Chemistries)</p><p><em>Interpretation, patterns of injury and a stepwise diagnostic approach</em></p><aside class=\"callout\"><p class=\"callout-title\"><strong>Key points</strong></p> <p><strong>Learning objectives</strong></p> <ul> <li><p>Explain why “liver function tests” is an imperfect name, and which tests measure injury, cholestasis and true synthetic function.</p></li> <li><p>Classify an abnormal panel as hepatocellular, cholestatic, mixed or isolated hyperbilirubinemia using the R value.</p></li> <li><p>Build a differential from the degree of AST/ALT elevation and the AST:ALT ratio.</p></li> <li><p>Work through cholestasis (intrahepatic vs extrahepatic) and each type of hyperbilirubinemia.</p></li> <li><p>Recognise synthetic failure (albumin, INR) and the definition of acute liver failure.</p></li> </ul></aside><p>“Liver function tests” (LFTs) is the traditional name for a blood panel that is only partly a test of function. Most of its components reflect <strong>injury to hepatocytes</strong> or <strong>impaired bile flow</strong>, and only a few (albumin, prothrombin time/INR, and to a degree bilirubin) reflect the liver’s ability to synthesise and excrete. Current guidance therefore prefers the terms <strong>liver chemistries</strong> or <strong>liver tests</strong>, and this chapter uses “LFTs” and “liver chemistries” interchangeably.</p>",
   "parent": null
  },
  {
   "id": "g2-lft-1-1",
   "num": "1.1",
   "title": "When to order them",
   "segment": "C6",
   "merge": "check-existing",
   "level": 2,
   "html": "<ul> <li><p>Jaundice, dark urine or pale stools</p></li> <li><p>Right upper quadrant pain, hepatomegaly or suspected biliary disease</p></li> <li><p>Ascites, pitting oedema, encephalopathy, easy bruising or bleeding</p></li> <li><p>Screening and risk assessment (alcohol use, metabolic risk factors, viral hepatitis exposure)</p></li> <li><p>Monitoring of hepatotoxic drugs, for example the anti-tuberculosis agents rifampin, isoniazid and pyrazinamide</p></li> </ul>",
   "parent": "g2-lft-1"
  },
  {
   "id": "g2-lft-1-2",
   "num": "1.2",
   "title": "What the panel is used for",
   "segment": "C6",
   "merge": "check-existing",
   "level": 2,
   "html": "<ul> <li><p><strong>Diagnosis:</strong> is there liver or biliary disease?</p></li> <li><p><strong>Classification:</strong> hepatocellular, cholestatic, mixed, synthetic failure or isolated hyperbilirubinemia.</p></li> <li><p><strong>Severity and prognosis:</strong> acute versus chronic, and how much function is lost.</p></li> <li><p><strong>Monitoring</strong> of treatment and drug toxicity.</p></li> </ul><p>No single result is diagnostic. Interpret the panel together with the history (drugs, alcohol, travel, pregnancy), examination and imaging.</p>",
   "parent": "g2-lft-1"
  },
  {
   "id": "g2-lft-2",
   "num": "2",
   "title": "The liver unit: a short anatomical refresher",
   "segment": "C6",
   "merge": "check-existing",
   "level": 1,
   "html": "<p>Four structures explain almost every abnormal result in this chapter:</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Structure</strong></th> <th><strong>Role</strong></th> <th><strong>Why it matters for LFTs</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Hepatocyte</strong></td> <td>Metabolises, synthesises proteins, conjugates bilirubin, secretes bile</td> <td>Injury releases AST and ALT into blood</td> </tr> <tr> <td><strong>Hepatic artery</strong></td> <td>Delivers oxygenated blood</td> <td>Hypoperfusion causes ischemic (hypoxic) hepatitis</td> </tr> <tr> <td><strong>Portal vein</strong></td> <td>Brings nutrient- and toxin-rich blood from the gut</td> <td>Portal hypertension causes ascites and splenomegaly</td> </tr> <tr> <td><strong>Hepatic veins</strong></td> <td>Drain blood to the inferior vena cava</td> <td>Budd–Chiari syndrome and right heart failure cause congestive injury</td> </tr> <tr> <td><strong>Bile canaliculi / ducts</strong></td> <td>Carry bile, bile salts, bilirubin and cholesterol to the gut</td> <td>Obstruction or impaired secretion raises ALP, GGT and conjugated bilirubin</td> </tr> </tbody> </table></div>",
   "parent": null
  },
  {
   "id": "g2-lft-3",
   "num": "3",
   "title": "The three categories of liver tests",
   "segment": "C6",
   "merge": "check-existing",
   "level": 1,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Category</strong></th> <th><strong>Tests</strong></th> <th><strong>Question answered</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Hepatocellular injury</strong></td> <td>ALT, AST (LDH is non-specific and supportive only)</td> <td>Are hepatocytes damaged?</td> </tr> <tr> <td><strong>Cholestasis / biliary injury</strong></td> <td>ALP, GGT, 5′-nucleotidase, conjugated bilirubin</td> <td>Is bile flow impaired, inside or outside the liver?</td> </tr> <tr> <td><strong>Synthetic and excretory function</strong></td> <td>Albumin, PT/INR, total bilirubin (ammonia and total protein as adjuncts)</td> <td>How well is the liver working?</td> </tr> </tbody> </table></div><p>The first step is always to ask which category dominates. The R value (section 4.3) turns that impression into a number.</p>",
   "parent": null
  },
  {
   "id": "g2-lft-4",
   "num": "4",
   "title": "Hepatocellular injury: AST and ALT",
   "segment": "C6",
   "merge": "new",
   "level": 1,
   "html": "",
   "parent": null
  },
  {
   "id": "g2-lft-4-1",
   "num": "4.1",
   "title": "Physiology and specificity",
   "segment": "C6",
   "merge": "new",
   "level": 2,
   "html": "<p><strong>ALT</strong> (alanine aminotransferase, formerly SGPT) is found mainly in hepatocyte cytosol and is the more liver-specific enzyme. <strong>AST</strong> (aspartate aminotransferase, formerly SGOT) is also present in cardiac muscle, skeletal muscle, kidney, brain and red cells, so it is less specific. Both leak into the blood when hepatocytes are injured or die.</p><ul> <li><p><strong>Raised AST with normal ALT</strong> points away from the liver: myocardial infarction, rhabdomyolysis or muscle disease, strenuous exercise, haemolysis or thyroid disease. Check CK.</p></li> <li><p>AST has a half-life of roughly 18 hours and ALT roughly 48 hours, so the ratio drifts over time after an acute insult.</p></li> </ul>",
   "parent": "g2-lft-4"
  },
  {
   "id": "g2-lft-4-2",
   "num": "4.2",
   "title": "How high is high?",
   "segment": "C6",
   "merge": "new",
   "level": 2,
   "html": "<p><strong>Reference values.</strong> Laboratory upper limits of normal (ULN) are often higher than healthy-population values. The 2017 ACG guideline proposed true normal ALT of about <strong>29–33 IU/L in men and 19–25 IU/L in women</strong>, and the 2023 AASLD guidance advises that ALT above about <strong>30 U/L</strong> should be considered abnormal. Some laboratory groups consider these cut-offs controversial because assays differ, so always read the result against your own laboratory’s range as well.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Degree</strong></th> <th><strong>Approximate level</strong></th> <th><strong>Typical causes</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Mild</strong></td> <td>&lt;5 × ULN (or below about 300 IU/L)</td> <td>MASLD (formerly NAFLD), alcohol-related liver disease, chronic viral hepatitis, medications, haemochromatosis, celiac disease, cirrhosis</td> </tr> <tr> <td><strong>Moderate</strong></td> <td>About 300–1000 IU/L</td> <td>Acute viral hepatitis, autoimmune hepatitis, drug injury, biliary obstruction</td> </tr> <tr> <td><strong>Severe</strong></td> <td>&gt;1000 IU/L</td> <td>Ischemic hepatitis, acetaminophen (paracetamol) toxicity, acute viral hepatitis (A, B, E), acute biliary obstruction (for example choledocholithiasis), acute Budd–Chiari syndrome, autoimmune hepatitis</td> </tr> </tbody> </table></div><aside class=\"callout\"><p class=\"callout-title\"><strong>Which causes are most common above 1000?</strong></p> <p>Series of patients with ALT &gt;1000 IU/L show that <strong>ischemic hepatitis is the single most common cause</strong> (about 44% in one series), followed by drugs and toxins (about 19%), biliary obstruction (about 16%) and viral hepatitis (about 7%). Autoimmune hepatitis is a rare cause.</p> <p>Alcohol and metabolic disease alone rarely push ALT above about 400 IU/L. If ALT is higher than that in a patient with these conditions, look for a second cause.</p></aside><p><strong>Cirrhosis can produce “pseudo-normalisation.”</strong> As functioning hepatocytes are lost and replaced by fibrosis, there are fewer cells to leak enzyme, so AST and ALT may fall into the normal range despite advanced disease. Normal aminotransferases do not exclude cirrhosis.</p>",
   "parent": "g2-lft-4"
  },
  {
   "id": "g2-lft-4-3",
   "num": "4.3",
   "title": "The R value: classifying the pattern",
   "segment": "C6",
   "merge": "new",
   "level": 2,
   "html": "<p><strong>R = (ALT ÷ ALT ULN) ÷ (ALP ÷ ALP ULN)</strong></p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>R value</strong></th> <th><strong>Pattern</strong></th> <th><strong>Interpretation</strong></th> </tr> </thead> <tbody> <tr> <td><strong>&gt;5</strong></td> <td>Hepatocellular</td> <td>ALT rise out of proportion to ALP</td> </tr> <tr> <td><strong>2–5</strong></td> <td>Mixed</td> <td>Both enzymes raised, neither predominant</td> </tr> <tr> <td><strong>&lt;2</strong></td> <td>Cholestatic</td> <td>ALP rise out of proportion to ALT</td> </tr> </tbody> </table></div><p><strong>Isolated hyperbilirubinemia</strong> means raised bilirubin with normal ALT, AST and ALP (section 6). The R value was developed for drug-induced liver injury and should be calculated at presentation using the ULN of your own laboratory.</p>",
   "parent": "g2-lft-4"
  },
  {
   "id": "g2-lft-4-4",
   "num": "4.4",
   "title": "The AST:ALT ratio",
   "segment": "C6",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Ratio</strong></th> <th><strong>Suggests</strong></th> <th><strong>Comment</strong></th> </tr> </thead> <tbody> <tr> <td><strong>&lt;1</strong></td> <td>Most chronic and acute liver diseases: viral hepatitis, MASLD, autoimmune hepatitis, drug injury</td> <td>In MASLD ALT usually exceeds AST until fibrosis advances</td> </tr> <tr> <td><strong>&gt;2</strong></td> <td>Alcohol-related liver disease</td> <td>Explained by pyridoxal-5′-phosphate (vitamin B6) deficiency, which lowers ALT synthesis, together with release of mitochondrial AST. Both enzymes are usually below about 300 IU/L</td> </tr> <tr> <td><strong>&gt;1</strong></td> <td>Cirrhosis of any cause</td> <td>Ratio is less striking than in alcohol-related disease</td> </tr> <tr> <td><strong>Very high values</strong></td> <td>Ratio is unreliable</td> <td>Ischemic hepatitis can show AST above ALT early on; do not rely on the ratio when levels exceed about 500 IU/L</td> </tr> </tbody> </table></div>",
   "parent": "g2-lft-4"
  },
  {
   "id": "g2-lft-4-5",
   "num": "4.5",
   "title": "Causes of hepatocellular injury",
   "segment": "C6",
   "merge": "new",
   "level": 2,
   "html": "<h3 id=\"g2-lft-4-5--a--direct-hepatocyte-injury\">A. Direct hepatocyte injury</h3><ul> <li><p><strong>Drugs and toxins:</strong> acetaminophen (paracetamol; dose-related; doses above 4 g/day are the usual threshold, and chronic alcohol use or pre-existing liver disease increase risk). Check an acetaminophen level; after a staggered or unknown-time overdose a level in the “normal” range does not exclude toxicity. Many other drugs and herbal supplements cause idiosyncratic injury.</p></li> <li><p><strong>Alcohol:</strong> raised GGT, AST:ALT &gt;2, history of heavy drinking.</p></li> <li><p><strong>Viral hepatitis:</strong> A and E (faecal–oral; E can be severe in pregnancy), B ± D, and C (mostly chronic). Hepatitis C does not usually cause acute liver failure. HSV, CMV and EBV matter in immunocompromised patients.</p></li> <li><p><strong>Autoimmune hepatitis:</strong> ANA, anti-smooth muscle antibody, raised IgG; anti-LKM1 in younger patients. Biopsy may be needed to confirm.</p></li> </ul><h3 id=\"g2-lft-4-5--b--metabolic-and-inherited-disease-usually-chronic-mild-elevation\">B. Metabolic and inherited disease (usually chronic, mild elevation)</h3><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Disease</strong></th> <th><strong>Clues</strong></th> <th><strong>Key tests</strong></th> </tr> </thead> <tbody> <tr> <td><strong>MASLD / MASH</strong></td> <td>Obesity, type 2 diabetes, hypertension, dyslipidemia; ALT ≥ AST</td> <td>Ultrasound or elastography, FIB-4; exclude other causes</td> </tr> <tr> <td><strong>Haemochromatosis</strong></td> <td>Diabetes, skin pigmentation, restrictive cardiomyopathy, arthropathy</td> <td>Transferrin saturation &gt;45% and raised ferritin; HFE genotype</td> </tr> <tr> <td><strong>Wilson disease</strong></td> <td>Neuropsychiatric signs, Kayser–Fleischer rings, young patient</td> <td>Low ceruloplasmin, raised 24-hour urinary copper</td> </tr> <tr> <td><strong>Alpha-1 antitrypsin deficiency</strong></td> <td>Emphysema or chronic liver disease</td> <td>Alpha-1 antitrypsin level and phenotype</td> </tr> </tbody> </table></div><aside class=\"callout\"><p class=\"callout-title\"><strong>Updated terminology: NAFLD is now MASLD</strong></p> <p>In June 2023 a multi-society consensus renamed <strong>non-alcoholic fatty liver disease (NAFLD)</strong> to <strong>metabolic dysfunction-associated steatotic liver disease (MASLD)</strong>, and <strong>NASH</strong> to <strong>MASH</strong>. MASLD requires hepatic steatosis plus at least one of five cardiometabolic risk factors; it is a positive diagnosis rather than one of exclusion. A new category, <strong>MetALD</strong>, covers patients with metabolic dysfunction who also drink more alcohol. Older sources use the old names; data on NAFLD apply to MASLD.</p></aside><h3 id=\"g2-lft-4-5--c--vascular-causes\">C. Vascular causes</h3><ul> <li><p><strong>Ischemic (hypoxic) hepatitis:</strong> acute hypoperfusion from cardiac failure, hypotension, respiratory failure or septic shock. AST and ALT often exceed 1000 IU/L, peak in 1–3 days and fall back in 7–10 days once perfusion is restored; LDH is raised (ALT:LDH ratio &lt;1.5), ALP is normal and creatinine often rises. “Shock liver” is discouraged as a name because hypoxic injury can occur without shock.</p></li> <li><p><strong>Hepatic artery thrombosis</strong> is a separate, less common cause (for example after liver transplantation).</p></li> <li><p><strong>Budd–Chiari syndrome:</strong> hepatic venous outflow obstruction, associated with hypercoagulable states, myeloproliferative neoplasms (including polycythemia vera) and malignancy. Diagnose with Doppler ultrasound.</p></li> <li><p><strong>Right heart failure (congestive hepatopathy):</strong> raised central venous pressure; check the echocardiogram.</p></li> </ul><h3 id=\"g2-lft-4-5--d--acute-biliary-obstruction\">D. Acute biliary obstruction</h3><p>A stone in the common bile duct (choledocholithiasis) or ascending cholangitis can transiently raise AST and ALT into the thousands, but ALP, GGT and bilirubin rise as well, which distinguishes it from primary hepatocellular injury.</p><aside class=\"callout\"><p class=\"callout-title\"><strong>Key points</strong></p> <ul> <li><p>Highest-yield causes of ALT &gt;1000: ischemic hepatitis, acetaminophen, acute viral hepatitis, acute biliary obstruction, acute Budd–Chiari syndrome.</p></li> <li><p>AST:ALT &gt;2 with both below about 300 IU/L suggests alcohol; ALT &gt; AST with metabolic risk factors suggests MASLD.</p></li> <li><p>In fulminant Wilson disease, an ALP:total bilirubin ratio below 4 and AST:ALT above 2.2 are characteristic.</p></li> <li><p>Always check ALP and bilirubin before settling on a hepatocellular diagnosis.</p></li> </ul></aside>",
   "parent": "g2-lft-4"
  },
  {
   "id": "g2-lft-5",
   "num": "5",
   "title": "Cholestasis: ALP, GGT and 5′-nucleotidase",
   "segment": "C7",
   "merge": "new",
   "level": 1,
   "html": "",
   "parent": null
  },
  {
   "id": "g2-lft-5-1",
   "num": "5.1",
   "title": "Physiology",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p>When bile secretion or flow is impaired, bile constituents build up in hepatocytes and biliary epithelium. Bile acids are cytotoxic, so ALT and AST may rise modestly. Cholestasis also induces expression of <strong>ALP</strong> and <strong>GGT</strong> in biliary and canalicular membranes, and these enzymes spill into the blood. Conjugated bilirubin that cannot be excreted refluxes into the circulation. The result is a rise in ALP, GGT and conjugated bilirubin, with an R value below 2.</p>",
   "parent": "g2-lft-5"
  },
  {
   "id": "g2-lft-5-2",
   "num": "5.2",
   "title": "The enzymes and their non-hepatic sources",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Enzyme</strong></th> <th><strong>Sources</strong></th> <th><strong>Raised in</strong></th> <th><strong>Pitfalls</strong></th> </tr> </thead> <tbody> <tr> <td><strong>ALP</strong></td> <td>Liver and biliary canaliculi, bone, intestine, placenta, kidney</td> <td>Cholestasis and infiltrative liver disease; bone disease (Paget disease, bone metastases, fractures); growth in children and adolescents; late pregnancy; chronic kidney disease</td> <td>Not specific. A raised ALP with normal GGT or 5′-nucleotidase points to bone or another non-hepatic source</td> </tr> <tr> <td><strong>GGT</strong></td> <td>Liver and biliary epithelium, kidney, pancreas, prostate, intestine</td> <td>Cholestasis (more sensitive than ALP); alcohol use (raised in about 75% of chronic drinkers); enzyme-inducing drugs such as phenytoin and barbiturates</td> <td>Isolated GGT rise is common and usually reflects alcohol or drugs. Not raised by bone disease, childhood or normal pregnancy</td> </tr> <tr> <td><strong>5′-nucleotidase</strong></td> <td>Bile canalicular and sinusoidal membranes</td> <td>Biliary obstruction and infiltrative liver disease</td> <td>Most biliary-specific; used to confirm a hepatic source of raised ALP where available</td> </tr> </tbody> </table></div><p><strong>Pregnancy:</strong> ALP roughly doubles in the third trimester because of placental (and some bone) isoenzyme, so a mildly raised ALP is normal. GGT is not raised by pregnancy, which is why it helps.</p><p><strong>Bilirubin</strong> is usually raised in both hepatocellular and cholestatic patterns, but more in cholestasis. It is less useful than the enzymes for distinguishing the pattern.</p>",
   "parent": "g2-lft-5"
  },
  {
   "id": "g2-lft-5-3",
   "num": "5.3",
   "title": "Intrahepatic cholestasis",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p>Bile is made but not secreted or transported normally inside the liver. Ultrasound shows <strong>no duct dilatation</strong>.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Cause</strong></th> <th><strong>Features and clues</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Primary biliary cholangitis (PBC; formerly primary biliary cirrhosis)</strong></td> <td>Autoimmune destruction of small intrahepatic bile ducts, usually in middle-aged women with fatigue and pruritus. <strong>Antimitochondrial antibody (AMA)</strong> is present in more than 95%. Diagnosis: persistently raised ALP (&gt;6 months) plus AMA ≥1:40; if AMA is negative, check PBC-specific ANA (anti-sp100, anti-gp210). Treatment: ursodeoxycholic acid</td> </tr> <tr> <td><strong>Intrahepatic cholestasis of pregnancy (ICP)</strong></td> <td>Late second or third trimester pruritus (palms and soles, no primary rash). Confirmed by raised total serum bile acids (&gt;10 µmol/L). ALT/AST are often raised, usually less than twice ULN; ALP and bilirubin are variable. Linked to high estrogen levels and genetic transporter variants. Treated with ursodeoxycholic acid; delivery timing depends on the bile acid level because of the risk of stillbirth</td> </tr> <tr> <td><strong>Drugs and hormones</strong></td> <td>Estrogen-containing contraceptives, anabolic steroids, some antibiotics (for example amoxicillin–clavulanate) and anticonvulsants. Cholestasis usually resolves after withdrawal</td> </tr> <tr> <td><strong>Infiltrative disease</strong></td> <td>Sarcoidosis, amyloidosis, lymphoma, metastases. Consider liver biopsy when other causes are excluded</td> </tr> <tr> <td><strong>Viral hepatitis and sepsis</strong></td> <td>Can show a cholestatic or mixed picture</td> </tr> </tbody> </table></div><p>Other liver diseases specific to pregnancy include acute fatty liver of pregnancy and HELLP syndrome; both usually present with markedly raised transaminases and need urgent obstetric assessment.</p>",
   "parent": "g2-lft-5"
  },
  {
   "id": "g2-lft-5-4",
   "num": "5.4",
   "title": "Extrahepatic cholestasis (obstruction)",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p>Something blocks the large bile ducts. The proximal ducts dilate, and <strong>ductal dilatation on ultrasound is the key finding</strong>.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Cause</strong></th> <th><strong>Features and clues</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Choledocholithiasis (bile duct stone)</strong></td> <td>Biliary colic, jaundice; ascending cholangitis if infected (fever, rigors, jaundice, RUQ pain). May cause a transient AST/ALT surge</td> </tr> <tr> <td><strong>Primary sclerosing cholangitis (PSC)</strong></td> <td>Chronic inflammation and strictures of intra- and extrahepatic ducts; associated with inflammatory bowel disease. MRCP shows a <strong>beaded</strong> pattern</td> </tr> <tr> <td><strong>Malignant obstruction</strong></td> <td>Pancreatic head carcinoma, cholangiocarcinoma: painless jaundice, weight loss</td> </tr> </tbody> </table></div>",
   "parent": "g2-lft-5"
  },
  {
   "id": "g2-lft-5-5",
   "num": "5.5",
   "title": "Diagnostic approach to a cholestatic panel",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<ol type=\"1\"> <li><p>Confirm a cholestatic pattern: raised ALP with raised GGT (or 5′-nucleotidase), ± raised bilirubin, R value &lt;2.</p></li> <li><p>Order a <strong>right upper quadrant ultrasound</strong>.</p></li> <li><p><strong>Ductal dilatation present:</strong> extrahepatic obstruction. Proceed to <strong>MRCP</strong> (first-line, non-invasive) to find a stone, a stricture (PSC) or a mass. ERCP is reserved for treatment.</p></li> <li><p><strong>No dilatation:</strong> intrahepatic cholestasis. Send hepatotropic viral serology and <strong>AMA</strong>. Review drugs, hormones and pregnancy.</p></li> <li><p>If all are negative and the picture persists after triggers are removed (or after delivery), consider seronegative PBC, small-duct PSC (MRCP) and infiltrative disease, and then <strong>liver biopsy</strong>.</p></li> </ol><aside class=\"callout\"><p class=\"callout-title\"><strong>Key points</strong></p> <ul> <li><p>Raised ALP: confirm the source with GGT or 5′-nucleotidase before pursuing liver disease.</p></li> <li><p>Ultrasound ductal dilatation → obstruction → MRCP. No dilatation → AMA, viral serology, drug and pregnancy review.</p></li> <li><p>AMA + cholestatic enzymes = PBC; beaded ducts on MRCP = PSC.</p></li> </ul></aside>",
   "parent": "g2-lft-5"
  },
  {
   "id": "g2-lft-6",
   "num": "6",
   "title": "Bilirubin and the hyperbilirubinemias",
   "segment": "C7",
   "merge": "new",
   "level": 1,
   "html": "",
   "parent": null
  },
  {
   "id": "g2-lft-6-1",
   "num": "6.1",
   "title": "Metabolism",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<ol type=\"1\"> <li><p>Macrophages break down senescent red cells; haem becomes <strong>unconjugated (indirect) bilirubin</strong>, which is insoluble in water and travels bound to albumin.</p></li> <li><p>Hepatocytes take it up from the sinusoid (via transporters).</p></li> <li><p><strong>UGT1A1</strong> (UDP-glucuronosyltransferase) attaches glucuronic acid, forming <strong>conjugated (direct) bilirubin</strong>.</p></li> <li><p>Conjugated bilirubin is secreted into bile at the canalicular membrane (MRP2/ABCC2).</p></li> <li><p>In the gut, bacteria convert it to urobilinogen; most becomes <strong>stercobilin</strong>, which colours stool. Some urobilinogen is reabsorbed, and a little is excreted by the kidney.</p></li> </ol><p><strong>Total bilirubin = direct + indirect.</strong> The indirect fraction is calculated by subtraction, so it needs no separate assay. Normal total bilirubin is 0.3–1.0 mg/dL (5.1–17.1 µmol/L; some laboratories go up to about 1.2 mg/dL, or 20 µmol/L) and direct bilirubin is 0.1–0.3 mg/dL (1.7–5.1 µmol/L). If the direct fraction is under about 15% of the total, the bilirubin is effectively all indirect; a direct fraction above 50% indicates conjugated hyperbilirubinemia (cholestasis).</p>",
   "parent": "g2-lft-6"
  },
  {
   "id": "g2-lft-6-2",
   "num": "6.2",
   "title": "Urine and stool clues",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p><strong>Unconjugated bilirubin is not excreted in urine</strong> (it is albumin-bound and water-insoluble), so isolated unconjugated hyperbilirubinemia gives jaundice <strong>without dark urine</strong> (“acholuric jaundice”). Raised conjugated bilirubin spills into urine and gives <strong>dark urine</strong>. When bile cannot reach the gut, stercobilin falls and stools become <strong>pale</strong>. Pale stools therefore point to cholestasis or obstruction; dark urine points to a conjugated component.</p>",
   "parent": "g2-lft-6"
  },
  {
   "id": "g2-lft-6-3",
   "num": "6.3",
   "title": "Unconjugated hyperbilirubinemia",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p>Cause lies at or before conjugation. ALT, AST, ALP and GGT are normal.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Cause</strong></th> <th><strong>Mechanism</strong></th> <th><strong>Clues</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Haemolysis</strong></td> <td>Excess haem load</td> <td>Low haemoglobin, low haptoglobin, raised LDH, raised reticulocytes, schistocytes on smear; raised unconjugated bilirubin</td> </tr> <tr> <td><strong>Rifampin and some other drugs</strong></td> <td>Competitive inhibition of hepatic bilirubin uptake</td> <td>Anti-TB therapy; haemolysis screen negative. Usually resolves within about 48 hours of stopping. (Rifampin can also cause true hepatotoxicity, so monitor ALT.)</td> </tr> <tr> <td><strong>Gilbert syndrome</strong></td> <td>UGT1A1 activity reduced to about 30% of normal</td> <td>Common (3–7%), benign, mild rise (usually &lt;5 mg/dL) that increases with fasting, illness or physiological stress such as sepsis</td> </tr> <tr> <td><strong>Crigler–Najjar syndrome</strong></td> <td>Type 1: UGT1A1 absent. Type 2: &lt;10–20% activity</td> <td>Neonatal jaundice and kernicterus risk (type 1 is life-threatening). Type 2 improves with phenobarbital</td> </tr> <tr> <td><strong>Neonatal jaundice</strong></td> <td>Immature UGT1A1, haemolytic disease of the newborn</td> <td>Monitor total, direct and indirect bilirubin during the transition from fetal to adult haemoglobin</td> </tr> </tbody> </table></div><aside class=\"callout\"><p class=\"callout-title\"><strong>Common error: Gilbert syndrome is not a complete lack of the enzyme</strong></p> <p>Complete absence of glucuronosyltransferase is Crigler–Najjar type 1, not Gilbert syndrome. In Gilbert syndrome, activity is reduced to roughly 10–30% of normal.</p></aside>",
   "parent": "g2-lft-6"
  },
  {
   "id": "g2-lft-6-4",
   "num": "6.4",
   "title": "Mixed hyperbilirubinemia",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p>Both fractions rise because <strong>hepatocellular injury</strong> impairs uptake, conjugation and excretion together. AST and ALT are raised (R &gt;5). Work up the cause of hepatocellular injury (section 4). Because the conjugated fraction is raised, dark urine is common.</p>",
   "parent": "g2-lft-6"
  },
  {
   "id": "g2-lft-6-5",
   "num": "6.5",
   "title": "Conjugated hyperbilirubinemia",
   "segment": "C7",
   "merge": "new",
   "level": 2,
   "html": "<p>Cause lies in excretion or biliary flow. Two groups:</p><ul> <li><p><strong>With raised ALP and GGT:</strong> cholestasis, intrahepatic or extrahepatic (section 5). Dark urine and pale stools are typical, especially in obstruction.</p></li> <li><p><strong>With normal ALP and GGT:</strong> the inherited transport disorders.</p></li> </ul><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Syndrome</strong></th> <th><strong>Defect</strong></th> <th><strong>Notes</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Dubin–Johnson</strong></td> <td>ABCC2/MRP2 mutation: failure of canalicular excretion of conjugated bilirubin</td> <td>Autosomal recessive, benign, no cholestasis</td> </tr> <tr> <td><strong>Rotor</strong></td> <td>Combined OATP1B1 and OATP1B3 deficiency (SLCO1B1 and SLCO1B3): impaired hepatic reuptake and storage of conjugated bilirubin that has leaked back into blood</td> <td>Autosomal recessive, benign, coproporphyrinuria; rarer than Dubin–Johnson</td> </tr> </tbody> </table></div><aside class=\"callout\"><p class=\"callout-title\"><strong>Rotor syndrome is an uptake defect, not an excretion defect</strong></p> <p>Older teaching groups both syndromes as failures to excrete conjugated bilirubin. Current mechanistic work shows that Dubin–Johnson syndrome is a canalicular excretion defect, whereas Rotor syndrome is a defect of sinusoidal reuptake and storage. Both produce isolated conjugated hyperbilirubinemia with otherwise normal liver tests.</p></aside><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Type</strong></th> <th><strong>Pattern</strong></th> <th><strong>Urine / stool</strong></th> <th><strong>Main causes</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Unconjugated</strong></td> <td>Indirect ↑; ALT, AST, ALP, GGT normal</td> <td>Urine normal; stool normal</td> <td>Haemolysis, rifampin, Gilbert, Crigler–Najjar</td> </tr> <tr> <td><strong>Mixed</strong></td> <td>Both ↑; ALT/AST ↑↑</td> <td>Urine often dark</td> <td>Hepatocellular injury of any cause</td> </tr> <tr> <td><strong>Conjugated + enzymes</strong></td> <td>Direct ↑; ALP and GGT ↑</td> <td>Dark urine, pale stools</td> <td>Intra- or extrahepatic cholestasis</td> </tr> <tr> <td><strong>Conjugated, enzymes normal</strong></td> <td>Direct ↑ only</td> <td>Urine may be dark</td> <td>Dubin–Johnson, Rotor</td> </tr> </tbody> </table></div>",
   "parent": "g2-lft-6"
  },
  {
   "id": "g2-lft-7",
   "num": "7",
   "title": "True synthetic function",
   "segment": "C8",
   "merge": "new",
   "level": 1,
   "html": "<p>The liver makes albumin, most clotting factors and thrombopoietin. These tests fall when substantial functioning liver mass is lost, whether acutely (acute liver failure) or after years of cirrhosis.</p>",
   "parent": null
  },
  {
   "id": "g2-lft-7-1",
   "num": "7.1",
   "title": "Albumin and total protein",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<ul> <li><p>Albumin maintains plasma oncotic pressure. Low albumin favours oedema, pleural effusions and ascites.</p></li> <li><p>Albumin is slow to fall (long half-life) and is also a negative acute-phase protein, so it is a nonspecific marker. Other causes of a low albumin: malnutrition, malabsorption, nephrotic syndrome (urinary loss), protein-losing enteropathy, severe burns, chronic inflammation.</p></li> <li><p>Albumin is part of total protein, so a laboratory result with albumin higher than total protein (or direct bilirubin higher than total bilirubin) is an analytical error and must not be released.</p></li> <li><p>Total protein alone can be raised in dehydration, paraproteinemias such as multiple myeloma, and chronic inflammation, usually with a raised globulin fraction.</p></li> </ul><aside class=\"callout\"><p class=\"callout-title\"><strong>Common error: ascites and albumin</strong></p> <p>Low albumin is often taught as the cause of ascites. The accurate picture is more specific. Ascites in cirrhosis is caused mainly by <strong>portal hypertension</strong>, and the <strong>serum–ascites albumin gradient (SAAG) is ≥1.1 g/dL</strong> (high-SAAG ascites; ascitic total protein is usually &lt;2.5 g/dL in cirrhosis). Hypoalbuminemia contributes but is not the main mechanism. Ascites from low albumin alone (nephrotic syndrome, protein-losing states) and from peritoneal disease (tuberculosis, malignancy) gives a <strong>low SAAG (&lt;1.1 g/dL)</strong>. The older “transudate versus exudate” classification has been replaced by the SAAG.</p></aside>",
   "parent": "g2-lft-7"
  },
  {
   "id": "g2-lft-7-2",
   "num": "7.2",
   "title": "Prothrombin time and INR",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<p>Factors II, VII, IX and X are made in the liver (VII has the shortest half-life, so PT/INR reflects synthetic function early). A rising INR therefore indicates loss of synthetic capacity. Points to remember:</p><ul> <li><p><strong>Vitamin K deficiency</strong> (poor absorption in cholestasis, antibiotics, malnutrition) also raises INR. Failure to correct with parenteral vitamin K suggests severe hepatocellular dysfunction.</p></li> <li><p>The liver also makes anticoagulant proteins (antithrombin, protein C and S), so in stable liver disease haemostasis is <strong>rebalanced</strong>. A raised INR does not reliably predict bleeding risk, and bleeding in acute liver failure is uncommon unless DIC is present.</p></li> <li><p><strong>Acute liver failure (ALF):</strong> INR ≥1.5 plus any degree of hepatic encephalopathy in a patient <strong>without pre-existing cirrhosis</strong> and with illness lasting under 26 weeks. Without encephalopathy it is termed acute liver injury. Common causes: acetaminophen, viral hepatitis A and E, ischemia, autoimmune hepatitis, drug-induced injury, Wilson disease.</p></li> </ul>",
   "parent": "g2-lft-7"
  },
  {
   "id": "g2-lft-7-3",
   "num": "7.3",
   "title": "Thrombocytopenia in chronic liver disease",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<p>Platelet counts fall in advanced liver disease for several reasons: <strong>reduced hepatic thrombopoietin (TPO)</strong> production, <strong>splenic sequestration</strong> from portal hypertension, and bone marrow suppression (for example by hepatitis C or alcohol). Low platelets do not affect INR but add to bleeding risk.</p>",
   "parent": "g2-lft-7"
  },
  {
   "id": "g2-lft-7-4",
   "num": "7.4",
   "title": "Ammonia and other adjuncts",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<p>Ammonia may be raised in liver failure and encephalopathy, but levels correlate poorly with severity and are not needed for diagnosis. Historical dynamic tests (rifampin or ammonia challenge) are no longer used.</p>",
   "parent": "g2-lft-7"
  },
  {
   "id": "g2-lft-8",
   "num": "8",
   "title": "Putting it together: diagnostic algorithms",
   "segment": "C8",
   "merge": "new",
   "level": 1,
   "html": "",
   "parent": null
  },
  {
   "id": "g2-lft-8-1",
   "num": "8.1",
   "title": "Master approach",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<ol type=\"1\"> <li><p><strong>Repeat or clarify</strong> a single unexpected result (for example add GGT to a raised ALP).</p></li> <li><p>Calculate the <strong>R value</strong> and identify the pattern.</p></li> <li><p>Grade the <strong>magnitude</strong> of AST/ALT elevation and check the <strong>AST:ALT ratio</strong>.</p></li> <li><p>Assess <strong>synthetic function</strong>: albumin, INR, platelets, bilirubin.</p></li> <li><p>Fractionate bilirubin if raised.</p></li> <li><p>Take a drug, alcohol, pregnancy, metabolic and family history; examine for stigmata of chronic liver disease.</p></li> <li><p>Image: ultrasound with Doppler first.</p></li> </ol><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Pattern</strong></th> <th><strong>First-line work-up</strong></th> </tr> </thead> <tbody> <tr> <td><strong>Hepatocellular (R &gt;5)</strong></td> <td>Acetaminophen level and medication history; HAV IgM, HBsAg/anti-HBc IgM, HCV antibody/RNA (HEV if travel or pregnancy); ANA, anti-smooth muscle antibody, IgG; iron studies (ferritin, transferrin saturation); ceruloplasmin if under 55 years; Doppler ultrasound; echocardiogram if right heart failure suspected; CK if AST predominant</td> </tr> <tr> <td><strong>Cholestatic (R &lt;2)</strong></td> <td>GGT or 5′-nucleotidase; ultrasound; if dilated, MRCP; if not, AMA, viral serology, drug and pregnancy review, then biopsy as needed</td> </tr> <tr> <td><strong>Mixed (R 2–5)</strong></td> <td>Combine both approaches; consider drug-induced liver injury, infiltrative disease, early cholestatic disease</td> </tr> <tr> <td><strong>Isolated hyperbilirubinemia</strong></td> <td>Fractionate; haemolysis screen; drug review; consider Gilbert syndrome; if conjugated with normal enzymes, consider Dubin–Johnson/Rotor</td> </tr> </tbody> </table></div>",
   "parent": "g2-lft-8"
  },
  {
   "id": "g2-lft-8-2",
   "num": "8.2",
   "title": "Algorithm for severely raised AST/ALT (>1000 IU/L)",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Finding</strong></th> <th><strong>Think of</strong></th> </tr> </thead> <tbody> <tr> <td>Recent hypotension, shock, heart or respiratory failure; high LDH; high creatinine</td> <td>Ischemic hepatitis</td> </tr> <tr> <td>Elevated acetaminophen level or overdose history</td> <td>Acetaminophen toxicity</td> </tr> <tr> <td>Clot in hepatic veins on Doppler</td> <td>Budd–Chiari syndrome</td> </tr> <tr> <td>Dilated right ventricle, raised central venous pressure</td> <td>Congestive hepatopathy</td> </tr> <tr> <td>Positive HAV IgM, HBsAg/anti-HBc IgM, HEV IgM</td> <td>Acute viral hepatitis</td> </tr> <tr> <td>Positive ANA / anti-smooth muscle antibody, high IgG</td> <td>Autoimmune hepatitis (biopsy to confirm)</td> </tr> <tr> <td>RUQ pain, fever, jaundice, dilated duct, high ALP/GGT</td> <td>Choledocholithiasis or cholangitis</td> </tr> </tbody> </table></div>",
   "parent": "g2-lft-8"
  },
  {
   "id": "g2-lft-8-3",
   "num": "8.3",
   "title": "Algorithm for hyperbilirubinemia",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<ol type=\"1\"> <li><p>Total bilirubin raised → <strong>fractionate</strong>.</p></li> <li><p><strong>Indirect predominant:</strong> haemolysis screen (haemoglobin, reticulocytes, LDH, haptoglobin, smear). Positive → haemolytic anaemia work-up. Negative → rifampin or other drug effect, Gilbert or Crigler–Najjar syndrome.</p></li> <li><p><strong>Both fractions raised with ↑ ALT/AST:</strong> hepatocellular injury; work up as in section 4.</p></li> <li><p><strong>Direct predominant with ↑ ALP/GGT:</strong> cholestasis; ultrasound ± MRCP (section 5.5).</p></li> <li><p><strong>Direct predominant with normal ALP/GGT:</strong> Dubin–Johnson or Rotor syndrome.</p></li> </ol>",
   "parent": "g2-lft-8"
  },
  {
   "id": "g2-lft-9",
   "num": "9",
   "title": "Reference ranges and laboratory quality checks",
   "segment": "C8",
   "merge": "new",
   "level": 1,
   "html": "<p>Ranges vary by laboratory, assay, age and sex. The first column gives the ABIM 2026 reference ranges used throughout; the second gives figures other laboratories use. Always use the range printed on your own laboratory report.</p><div class=\"table-wrap\"><table>  <thead> <tr> <th><strong>Test</strong></th> <th><strong>Reference range (ABIM 2026)</strong></th> <th><strong>Other labs and notes</strong></th> </tr> </thead> <tbody> <tr> <td><strong>ALT</strong></td> <td>10–40 U/L</td> <td>Many laboratories use a ULN of about 35–45 IU/L. ACG 2017 “healthy normal”: 29–33 IU/L (men), 19–25 IU/L (women); AASLD 2023: &gt;30 U/L abnormal</td> </tr> <tr> <td><strong>AST</strong></td> <td>10–40 U/L</td> <td>Other labs: about 10–35 IU/L. Men slightly higher than women</td> </tr> <tr> <td><strong>ALP</strong></td> <td>30–120 U/L</td> <td>Other labs: about 30–130 IU/L. Higher in children, adolescents and late pregnancy</td> </tr> <tr> <td><strong>GGT</strong></td> <td>Women 8–40 U/L, men 9–50 U/L</td> <td>Other labs: about 0–30 IU/L, some up to about 55. Differs by sex and assay</td> </tr> <tr> <td><strong>Total bilirubin</strong></td> <td>0.3–1.0 mg/dL (5.1–17.1 µmol/L)</td> <td>Other labs: about 0.1–1.2 mg/dL (up to about 20 µmol/L). Isolated mild rise: consider Gilbert syndrome</td> </tr> <tr> <td><strong>Direct bilirubin</strong></td> <td>0.1–0.3 mg/dL (1.7–5.1 µmol/L)</td> <td>Cannot exceed total bilirubin</td> </tr> <tr> <td><strong>Albumin</strong></td> <td>3.5–5.5 g/dL (35–55 g/L)</td> <td>Other labs: about 3.5–5.0 g/dL. Falls slowly in chronic disease</td> </tr> <tr> <td><strong>Total protein</strong></td> <td>5.5–9.0 g/dL (55–90 g/L)</td> <td>Other labs: about 6.3–8.3 g/dL. Cannot be lower than albumin</td> </tr> <tr> <td><strong>PT / INR</strong></td> <td>PT 11–13 s; INR about 1.0 (INR is not in the ABIM table)</td> <td>INR ≥1.5 with encephalopathy defines acute liver failure in the right context</td> </tr> </tbody> </table></div><aside class=\"callout\"><p class=\"callout-title\"><strong>Laboratory sanity checks</strong></p> <ul> <li><p><strong>Direct bilirubin must not exceed total bilirubin.</strong></p></li> <li><p><strong>Albumin must not exceed total protein.</strong></p></li> <li><p>If either occurs, do not release the results: troubleshoot the analyser, repeat the assay and check for interference before reporting.</p></li> </ul></aside>",
   "parent": null
  },
  {
   "id": "g2-lft-9-1",
   "num": "9.1",
   "title": "Exam pearls",
   "segment": "C8",
   "merge": "new",
   "level": 2,
   "html": "<ul> <li><p><strong>“LFT” is a misnomer:</strong> AST/ALT and ALP/GGT measure injury; albumin and INR measure function.</p></li> <li><p>ALT is liver-specific; isolated AST rise suggests muscle, heart, haemolysis or alcohol.</p></li> <li><p>R &gt;5 hepatocellular, 2–5 mixed, &lt;2 cholestatic.</p></li> <li><p>ALT &gt;1000: ischemic hepatitis, acetaminophen, acute viral hepatitis, acute biliary obstruction, Budd–Chiari.</p></li> <li><p>AST:ALT &gt;2, both under about 300: alcohol. ALT &gt; AST: MASLD.</p></li> <li><p>Raised ALP and GGT with a dilated duct on ultrasound: obstruction (stone, stricture, tumour) → MRCP.</p></li> <li><p>Raised ALP and GGT with no duct dilatation: PBC (AMA), drugs, pregnancy, infiltrative disease.</p></li> <li><p>Indirect hyperbilirubinemia with normal enzymes: haemolysis, rifampin, Gilbert.</p></li> <li><p>Direct hyperbilirubinemia with normal enzymes: Dubin–Johnson, Rotor.</p></li> <li><p>INR ≥1.5 plus encephalopathy without cirrhosis: acute liver failure.</p></li> </ul>",
   "parent": "g2-lft-9"
  }
 ]
};
  if (typeof module !== "undefined" && module.exports) module.exports = GUIDE_LFT;
  else root.GUIDE_LFT = GUIDE_LFT;
})(typeof self !== "undefined" ? self : this);
