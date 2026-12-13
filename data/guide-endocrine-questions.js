/* data/guide-endocrine-questions.js - Endocrine review questions with answer key.
   Generated from Endocrine_System_Chapter_expanded.docx (segments E6 of tools/guide-plan.js).
   Replaces data/guide-endo.js (the old companion guide) at segment E7.
   Section ids match tools/coverage-map.json. Figures live in assets/guide/endocrine/.
   Merge rules applied: tools/merge-rules.md (G1-G4, rule 5 units: conventional first, SI in brackets). */
(function (root) {
  var GUIDE_ENDOCRINE_QUESTIONS = [
 {
  "id": "endo-q1",
  "n": 1,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Which feature best distinguishes a hormone from a paracrine signal?</p>",
  "options": [
   {
    "key": "A",
    "text": "It is made by a gland with ducts"
   },
   {
    "key": "B",
    "text": "It travels through the bloodstream to distant target cells"
   },
   {
    "key": "C",
    "text": "It acts on the cell that secreted it"
   },
   {
    "key": "D",
    "text": "It binds only to intracellular receptors"
   }
  ],
  "answer": "B",
  "explain": "<p>Hormones are released into blood and act on distant targets; paracrine signals act locally and autocrine signals act on the secreting cell.</p>",
  "section": "endo-2"
 },
 {
  "id": "endo-q2",
  "n": 2,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Why can a peptide hormone not simply diffuse into its target cell?</p>",
  "options": [
   {
    "key": "A",
    "text": "It is lipid-soluble"
   },
   {
    "key": "B",
    "text": "It is water-soluble and cannot cross the lipid bilayer"
   },
   {
    "key": "C",
    "text": "It lacks a carrier protein"
   },
   {
    "key": "D",
    "text": "It is too potent"
   }
  ],
  "answer": "B",
  "explain": "<p>Peptides are water-soluble and cannot cross the lipid bilayer, so they bind surface receptors.</p>",
  "section": "endo-3"
 },
 {
  "id": "endo-q3",
  "n": 3,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Glucagon binds a Gs-coupled receptor. Which sequence is correct?</p>",
  "options": [
   {
    "key": "A",
    "text": "Phospholipase C → IP3 → Ca²⁺"
   },
   {
    "key": "B",
    "text": "Adenylyl cyclase → cAMP → PKA"
   },
   {
    "key": "C",
    "text": "Receptor phosphorylates itself → GLUT4 moves"
   },
   {
    "key": "D",
    "text": "Heat-shock protein release → HRE binding"
   }
  ],
  "answer": "B",
  "explain": "<p>Gs activates adenylyl cyclase, which makes cAMP and activates PKA. Option A is Gq, C is the insulin receptor, D is the steroid pathway.</p>",
  "section": "endo-4-1"
 },
 {
  "id": "endo-q4",
  "n": 4,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>In the Gq pathway, what does IP3 do?</p>",
  "options": [
   {
    "key": "A",
    "text": "Activates protein kinase C directly"
   },
   {
    "key": "B",
    "text": "Degrades cAMP"
   },
   {
    "key": "C",
    "text": "Opens calcium channels on the endoplasmic or sarcoplasmic reticulum"
   },
   {
    "key": "D",
    "text": "Binds the hormone response element"
   }
  ],
  "answer": "C",
  "explain": "<p>IP3 binds receptors on the smooth ER or sarcoplasmic reticulum and releases calcium. DAG, not IP3, activates PKC.</p>",
  "section": "endo-4-1"
 },
 {
  "id": "endo-q5",
  "n": 5,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Which receptor type does insulin use?</p>",
  "options": [
   {
    "key": "A",
    "text": "G-protein coupled receptor (Gs)"
   },
   {
    "key": "B",
    "text": "G-protein coupled receptor (Gq)"
   },
   {
    "key": "C",
    "text": "Receptor tyrosine kinase"
   },
   {
    "key": "D",
    "text": "Nuclear receptor"
   }
  ],
  "answer": "C",
  "explain": "<p>Insulin acts through a receptor tyrosine kinase.</p>",
  "section": "endo-4-2"
 },
 {
  "id": "endo-q6",
  "n": 6,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Why does prednisone take longer to act than insulin?</p>",
  "options": [
   {
    "key": "A",
    "text": "It cannot enter cells"
   },
   {
    "key": "B",
    "text": "It must change gene expression and wait for new proteins to be made"
   },
   {
    "key": "C",
    "text": "It is cleared from blood faster"
   },
   {
    "key": "D",
    "text": "It binds a surface receptor with low affinity"
   }
  ],
  "answer": "B",
  "explain": "<p>Intracellular signalling needs transcription and translation, so onset is slow but effects last longer.</p>",
  "section": "endo-4-5"
 },
 {
  "id": "endo-q7",
  "n": 7,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Which statement about the anterior pituitary is correct?</p>",
  "options": [
   {
    "key": "A",
    "text": "It is controlled by neurons that end in the gland"
   },
   {
    "key": "B",
    "text": "It is controlled by releasing and inhibiting hormones delivered through the portal system"
   },
   {
    "key": "C",
    "text": "It stores ADH and oxytocin"
   },
   {
    "key": "D",
    "text": "It is derived from the hypothalamus"
   }
  ],
  "answer": "B",
  "explain": "<p>The portal system delivers hypothalamic releasing and inhibiting hormones. The posterior pituitary is the neural part.</p>",
  "section": "endo-5-1"
 },
 {
  "id": "endo-q8",
  "n": 8,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>A patient has high TSH and low T4. Where is the problem?</p>",
  "options": [
   {
    "key": "A",
    "text": "Hypothalamus"
   },
   {
    "key": "B",
    "text": "Anterior pituitary"
   },
   {
    "key": "C",
    "text": "Thyroid gland"
   },
   {
    "key": "D",
    "text": "Posterior pituitary"
   }
  ],
  "answer": "C",
  "explain": "<p>Low T4 with high TSH means the pituitary is responding appropriately and the thyroid is failing (primary hypothyroidism).</p>",
  "section": "endo-6-1"
 },
 {
  "id": "endo-q9",
  "n": 9,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Aldosterone secretion is controlled primarily by:</p>",
  "options": [
   {
    "key": "A",
    "text": "ACTH"
   },
   {
    "key": "B",
    "text": "RAAS and blood potassium"
   },
   {
    "key": "C",
    "text": "TSH"
   },
   {
    "key": "D",
    "text": "Growth hormone"
   }
  ],
  "answer": "B",
  "explain": "<p>RAAS and potassium control aldosterone; ACTH mainly controls cortisol.</p>",
  "section": "endo-5-4"
 },
 {
  "id": "endo-q10",
  "n": 10,
  "group": "Multiple choice",
  "type": "mcq",
  "stem": "<p>Which is an example of endocrine positive feedback?</p>",
  "options": [
   {
    "key": "A",
    "text": "Thyroid hormone suppressing TSH"
   },
   {
    "key": "B",
    "text": "Oxytocin release during labour"
   },
   {
    "key": "C",
    "text": "PTH falling as calcium rises"
   },
   {
    "key": "D",
    "text": "Dopamine suppressing prolactin"
   }
  ],
  "answer": "B",
  "explain": "<p>Oxytocin and cervical stretch amplify each other until delivery. The others are negative feedback or inhibition.</p>",
  "section": "endo-6-2"
 },
 {
  "id": "endo-q11",
  "n": 11,
  "group": "Short answer",
  "type": "short",
  "stem": "<p>Compare endocrine, paracrine and autocrine signalling, giving one example of each.</p>",
  "explain": "<p><strong>Endocrine:</strong> hormone in blood acts at a distance (insulin on muscle, fat, liver). <strong>Paracrine:</strong> acts on nearby cells (histamine dilating local vessels). <strong>Autocrine:</strong> acts on the secreting cell (seen in immune cells and in growth and development).</p>",
  "section": "endo-2"
 },
 {
  "id": "endo-q12",
  "n": 12,
  "group": "Short answer",
  "type": "short",
  "stem": "<p>Explain why one hormone molecule can produce a large cellular response (amplification), and name two ways a cell ends a cAMP signal.</p>",
  "explain": "<p>Each receptor activates several G proteins, each effector enzyme makes many second messengers, and these activate more enzymes, so the signal multiplies at each step. Termination: phosphodiesterase degrades cAMP; the G protein hydrolyses its GTP to GDP; clearance of the hormone from blood also stops the signal.</p>",
  "section": "endo-4-1"
 },
 {
  "id": "endo-q13",
  "n": 13,
  "group": "Short answer",
  "type": "short",
  "stem": "<p>Describe how thyroid hormones are synthesised, starting from iodide in the blood and ending with release of T3 and T4.</p>",
  "explain": "<p>Follicular cells take up I⁻ via the sodium-iodide symporter; I⁻ enters the colloid where TPO oxidises it; reactive iodine attaches to tyrosines on thyroglobulin giving MIT and DIT; TPO couples MIT + DIT to T3 and DIT + DIT to T4; TSH triggers endocytosis of colloid, digestion of thyroglobulin and release of free T3 and T4.</p>",
  "section": "endo-5-2"
 },
 {
  "id": "endo-q14",
  "n": 14,
  "group": "Short answer",
  "type": "short",
  "stem": "<p>List the three mechanisms by which PTH raises blood calcium.</p>",
  "explain": "<p>Bone resorption by osteoclasts; increased renal calcium reabsorption (with decreased phosphate reabsorption); activation of vitamin D (calcitriol), which increases intestinal calcium absorption.</p>",
  "section": "endo-5-3"
 },
 {
  "id": "endo-q15",
  "n": 15,
  "group": "Short answer",
  "type": "short",
  "stem": "<p>Explain four ways cortisol raises blood glucose.</p>",
  "explain": "<p>Stimulates gluconeogenesis in liver; breaks down liver glycogen; breaks down muscle protein to supply amino acids; reduces insulin sensitivity of muscle and fat.</p>",
  "section": "endo-5-4"
 },
 {
  "id": "endo-q16",
  "n": 16,
  "group": "Short answer",
  "type": "short",
  "stem": "<p>Why does continuous GnRH suppress LH and FSH, and how is this used therapeutically?</p>",
  "explain": "<p>Pulses of GnRH are needed to keep pituitary receptors responsive; continuous exposure desensitises them, so LH and FSH fall. Continuous GnRH analogues therefore suppress sex hormones, for example in prostate cancer.</p>",
  "section": "endo-6-3"
 },
 {
  "id": "endo-q17",
  "n": 17,
  "group": "Clinical cases",
  "type": "case",
  "stem": "<p>A 30-year-old woman has lost weight, feels anxious, sweats constantly and has a fast heart rate. TSH is low and T4 is high, and anti-TSH-receptor antibodies are present. Name the likely condition and explain the mechanism, including why TSH is low.</p>",
  "explain": "<p><strong>Graves' disease</strong> (hyperthyroidism). Autoantibodies bind the TSH receptor and stimulate the thyroid like TSH; the high T4 then suppresses TRH and TSH through negative feedback, so TSH is low.</p>",
  "section": "endo-5-2"
 },
 {
  "id": "endo-q18",
  "n": 18,
  "group": "Clinical cases",
  "type": "case",
  "stem": "<p>A man produces about 15 litres of very dilute urine daily and is constantly thirsty. Which hormone is deficient, where is it made and stored, and what does it normally do at the kidney?</p>",
  "explain": "<p><strong>ADH</strong> (diabetes insipidus). Made in hypothalamic supraoptic and paraventricular neurons and stored in the posterior pituitary. At the collecting duct it inserts aquaporin-2 so water is reabsorbed; without it, large volumes of dilute urine are lost.</p>",
  "section": "endo-5-1"
 },
 {
  "id": "endo-q19",
  "n": 19,
  "group": "Clinical cases",
  "type": "case",
  "stem": "<p>A woman taking a dopamine-blocking medication develops raised prolactin and milk secretion. Explain why this happens.</p>",
  "explain": "<p>Dopamine from the hypothalamus tonically inhibits prolactin release (via Gi-coupled receptors on lactotrophs). Blocking dopamine removes the inhibition, so prolactin rises and stimulates milk production.</p>",
  "section": "endo-5-1"
 },
 {
  "id": "endo-q20",
  "n": 20,
  "group": "Clinical cases",
  "type": "case",
  "stem": "<p>After thyroid surgery a patient reports tingling around the mouth, and tapping the facial nerve causes the face to twitch. What has probably happened, and what is the underlying biochemical problem?</p>",
  "explain": "<p><strong>Hypoparathyroidism</strong> (parathyroid glands damaged or removed), so PTH is low and blood calcium falls. Low calcium causes neuromuscular irritability; this is Chvostek's sign.</p>",
  "section": "endo-5-3"
 },
 {
  "id": "endo-q21",
  "n": 21,
  "group": "Clinical cases",
  "type": "case",
  "stem": "<p>A patient on long-term high-dose prednisone develops central obesity, easy bruising and thinning bones. Explain these effects using what you know about cortisol.</p>",
  "explain": "<p>Chronic high glucocorticoid mimics Cushing's syndrome: lipolysis and redistribution give central obesity; protein breakdown thins skin and muscle; cortisol inhibits bone-building cells and promotes bone breakdown, causing osteoporosis.</p>",
  "section": "endo-5-4"
 },
 {
  "id": "endo-q22",
  "n": 22,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>Why are small hormones such as cortisol and T4 measured with a competitive rather than a sandwich immunoassay?</p>",
  "options": [
   {
    "key": "A",
    "text": "They are too unstable to bind antibodies"
   },
   {
    "key": "B",
    "text": "They have only one binding site, so two antibodies cannot attach at once"
   },
   {
    "key": "C",
    "text": "They are lipid-soluble and cannot be detected"
   },
   {
    "key": "D",
    "text": "They are present at higher concentrations"
   }
  ],
  "answer": "B",
  "explain": "<p>Small hormones have only one epitope, so a sandwich cannot form; a competitive format is used instead.</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q23",
  "n": 23,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>In a competitive immunoassay the signal from the labelled hormone is very weak. What does this indicate?</p>",
  "options": [
   {
    "key": "A",
    "text": "A very low hormone level in the sample"
   },
   {
    "key": "B",
    "text": "A very high hormone level in the sample"
   },
   {
    "key": "C",
    "text": "A failed assay in every case"
   },
   {
    "key": "D",
    "text": "Too much antibody was added"
   }
  ],
  "answer": "B",
  "explain": "<p>More unlabelled hormone competes with the label, so less label binds and the signal falls.</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q24",
  "n": 24,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>A patient who takes high-dose biotin has a low TSH and a high free T4 on a streptavidin-biotin assay but feels well. What is the best explanation?</p>",
  "options": [
   {
    "key": "A",
    "text": "Graves' disease"
   },
   {
    "key": "B",
    "text": "Central hypothyroidism"
   },
   {
    "key": "C",
    "text": "Assay interference: sandwich assays read falsely low and competitive assays falsely high"
   },
   {
    "key": "D",
    "text": "T3 toxicosis"
   }
  ],
  "answer": "C",
  "explain": "<p>Biotin disrupts streptavidin-biotin assays: sandwich assays (TSH) read falsely low and competitive assays (free T4) read falsely high, mimicking Graves' disease.</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q25",
  "n": 25,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>Which reagent gives a purple colour with acetoacetate in urine?</p>",
  "options": [
   {
    "key": "A",
    "text": "Copper(II) sulfate"
   },
   {
    "key": "B",
    "text": "Sodium nitroprusside"
   },
   {
    "key": "C",
    "text": "Glucose oxidase"
   },
   {
    "key": "D",
    "text": "Ammonium molybdate"
   }
  ],
  "answer": "B",
  "explain": "<p>Sodium nitroprusside reacts with acetoacetate to give a purple colour.</p>",
  "section": "endo-7-3"
 },
 {
  "id": "endo-q26",
  "n": 26,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>A Benedict's test on urine goes from blue to brick-red. What does this show?</p>",
  "options": [
   {
    "key": "A",
    "text": "Glucose only"
   },
   {
    "key": "B",
    "text": "Ketones"
   },
   {
    "key": "C",
    "text": "A reducing sugar, not necessarily glucose"
   },
   {
    "key": "D",
    "text": "Protein"
   }
  ],
  "answer": "C",
  "explain": "<p>Benedict's reagent detects reducing sugars in general, including galactose, fructose and lactose, so it is not specific for glucose.</p>",
  "section": "endo-7-3"
 },
 {
  "id": "endo-q27",
  "n": 27,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>In the GOD-POD (Trinder) glucose method, where does the colour come from?</p>",
  "options": [
   {
    "key": "A",
    "text": "NADPH absorbing UV light"
   },
   {
    "key": "B",
    "text": "A dye formed from hydrogen peroxide by peroxidase"
   },
   {
    "key": "C",
    "text": "Copper(I) oxide"
   },
   {
    "key": "D",
    "text": "A phosphomolybdate complex"
   }
  ],
  "answer": "B",
  "explain": "<p>Glucose oxidase makes hydrogen peroxide, and peroxidase uses it to form a pink-red quinoneimine dye.</p>",
  "section": "endo-7-3"
 },
 {
  "id": "endo-q28",
  "n": 28,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>What does fluoride do in a glucose collection tube?</p>",
  "options": [
   {
    "key": "A",
    "text": "Activates glucose oxidase"
   },
   {
    "key": "B",
    "text": "Inhibits glycolysis so glucose does not fall in the tube"
   },
   {
    "key": "C",
    "text": "Prevents hormone binding"
   },
   {
    "key": "D",
    "text": "Keeps insulin stable"
   }
  ],
  "answer": "B",
  "explain": "<p>Fluoride inhibits glycolysis, so blood cells do not consume glucose after collection.</p>",
  "section": "endo-7-4"
 },
 {
  "id": "endo-q29",
  "n": 29,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>A patient has high calcium and a high PTH. Which test best separates primary hyperparathyroidism from familial hypocalciuric hypercalcaemia?</p>",
  "options": [
   {
    "key": "A",
    "text": "TSH"
   },
   {
    "key": "B",
    "text": "24-hour urine calcium"
   },
   {
    "key": "C",
    "text": "Morning cortisol"
   },
   {
    "key": "D",
    "text": "HbA1c"
   }
  ],
  "answer": "B",
  "explain": "<p>A low urinary calcium excretion points to familial hypocalciuric hypercalcaemia; a high one supports primary hyperparathyroidism.</p>",
  "section": "endo-7-5"
 },
 {
  "id": "endo-q30",
  "n": 30,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>Why does a 1 mg dose of dexamethasone at night lower cortisol in a healthy person?</p>",
  "options": [
   {
    "key": "A",
    "text": "It blocks cortisol synthesis in the adrenal"
   },
   {
    "key": "B",
    "text": "It acts on glucocorticoid receptors to suppress ACTH through negative feedback"
   },
   {
    "key": "C",
    "text": "It is converted to cortisol"
   },
   {
    "key": "D",
    "text": "It binds cortisol in the blood"
   }
  ],
  "answer": "B",
  "explain": "<p>Dexamethasone is a potent glucocorticoid that acts on pituitary glucocorticoid receptors to suppress ACTH, so cortisol falls.</p>",
  "section": "endo-7-6"
 },
 {
  "id": "endo-q31",
  "n": 31,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>A short synacthen test shows cortisol failing to rise. What does this indicate?</p>",
  "options": [
   {
    "key": "A",
    "text": "Pituitary over-production of ACTH"
   },
   {
    "key": "B",
    "text": "The adrenal cortex cannot respond to ACTH"
   },
   {
    "key": "C",
    "text": "A normal result"
   },
   {
    "key": "D",
    "text": "Cushing's disease"
   }
  ],
  "answer": "B",
  "explain": "<p>Failure to rise after synthetic ACTH means the adrenal cortex cannot respond, as in adrenal insufficiency.</p>",
  "section": "endo-7-6"
 },
 {
  "id": "endo-q32",
  "n": 32,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>Which receptor superfamily responds fastest, within milliseconds?</p>",
  "options": [
   {
    "key": "A",
    "text": "G protein-coupled receptors"
   },
   {
    "key": "B",
    "text": "Ligand-gated ion channels"
   },
   {
    "key": "C",
    "text": "Kinase-linked receptors"
   },
   {
    "key": "D",
    "text": "Nuclear receptors"
   }
  ],
  "answer": "B",
  "explain": "<p>In ligand-gated ion channels the receptor is also the effector, so there are no intermediate steps.</p>",
  "section": "endo-4-6"
 },
 {
  "id": "endo-q33",
  "n": 33,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>Growth hormone and prolactin signal mainly through which pathway?</p>",
  "options": [
   {
    "key": "A",
    "text": "IP3 and DAG"
   },
   {
    "key": "B",
    "text": "JAK-STAT"
   },
   {
    "key": "C",
    "text": "cAMP and PKA"
   },
   {
    "key": "D",
    "text": "Heat-shock protein release"
   }
  ],
  "answer": "B",
  "explain": "<p>GH and prolactin receptors are JAK-linked cytokine-type receptors; JAK phosphorylates STAT transcription factors.</p>",
  "section": "endo-4-6"
 },
 {
  "id": "endo-q34",
  "n": 34,
  "group": "Laboratory tests and receptors",
  "type": "mcq",
  "stem": "<p>How does spironolactone lower blood pressure?</p>",
  "options": [
   {
    "key": "A",
    "text": "It competitively blocks the mineralocorticoid receptor in the distal nephron"
   },
   {
    "key": "B",
    "text": "It inhibits renin"
   },
   {
    "key": "C",
    "text": "It blocks calcium channels"
   },
   {
    "key": "D",
    "text": "It stimulates ADH release"
   }
  ],
  "answer": "A",
  "explain": "<p>Spironolactone is a competitive mineralocorticoid receptor antagonist; sodium and water are excreted and potassium is retained.</p>",
  "section": "endo-4-6"
 },
 {
  "id": "endo-q35",
  "n": 35,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>Explain why a sandwich immunoassay gives a signal proportional to hormone concentration whereas a competitive immunoassay gives an inverse signal. Name one hormone measured by each.</p>",
  "explain": "<p><strong>Sandwich:</strong> hormone bridges a capture and a labelled antibody, so more hormone gives more labelled sandwiches and a higher signal (TSH, prolactin, PTH). <strong>Competitive:</strong> sample hormone competes with labelled hormone for limited antibody sites, so more hormone gives less bound label and a lower signal (cortisol, T4, testosterone).</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q36",
  "n": 36,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>Describe the high-dose hook effect, one situation where it matters and how the laboratory corrects it.</p>",
  "explain": "<p><strong>Hook effect:</strong> extremely high hormone saturates both antibodies separately so few sandwiches form, and the result looks falsely low. It matters in a very large prolactinoma or with very high hCG. The laboratory dilutes the sample (for example 1 in 100) and repeats the assay.</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q37",
  "n": 37,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>Describe the colour reaction in an HRP-TMB ELISA, including the role of the stop solution, and state what a darker colour means in sandwich and competitive formats.</p>",
  "explain": "<p>HRP converts hydrogen peroxide and TMB into a <strong>blue</strong> product. Adding acid (the stop solution) halts the reaction and changes the colour to <strong>yellow</strong>, read at 450 nm. In a <strong>sandwich</strong> format darker colour means <strong>more</strong> hormone; in a <strong>competitive</strong> format darker colour means <strong>less</strong> hormone.</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q38",
  "n": 38,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>Describe the principle of the glucose oxidase-peroxidase (GOD-POD) method and list its key reagents.</p>",
  "explain": "<p>Glucose oxidase converts glucose and oxygen into gluconic acid and hydrogen peroxide. Peroxidase then uses the hydrogen peroxide to couple 4-aminoantipyrine with phenol into a <strong>pink-red quinoneimine dye</strong> read at about 505 nm. Colour intensity is proportional to glucose.</p>",
  "section": "endo-7-3"
 },
 {
  "id": "endo-q39",
  "n": 39,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>State the rule for choosing a suppression test or a stimulation test. Give two examples of each and the normal response.</p>",
  "explain": "<p>Suspected <strong>excess</strong>: suppress. Examples: overnight dexamethasone (cortisol should fall below about 1.8 µg/dL (50 nmol/L)) and oral glucose (GH should fall to about 1 ng/mL (1 µg/L) or lower). Suspected <strong>deficiency</strong>: stimulate. Examples: short synacthen (cortisol should rise above about 16 to 18 µg/dL (450 to 500 nmol/L)) and insulin tolerance test (cortisol and GH should rise).</p>",
  "section": "endo-7-6"
 },
 {
  "id": "endo-q40",
  "n": 40,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>Compare ligand-gated ion channels with GPCRs in structure, speed and one example each.</p>",
  "explain": "<p><strong>Ligand-gated ion channels:</strong> several subunits around a central pore, the ligand opens the pore directly, response in milliseconds (nicotinic acetylcholine receptor). <strong>GPCRs:</strong> one chain crossing the membrane seven times, signalling through a G protein and second messengers, response in seconds (beta-1 adrenergic receptor).</p>",
  "section": "endo-4-6"
 },
 {
  "id": "endo-q41",
  "n": 41,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>A 45-year-old man has central obesity, purple striae, hypertension and raised blood glucose. A morning cortisol is high. Describe how you would confirm Cushing's syndrome and how ACTH helps locate the cause.</p>",
  "explain": "<p><strong>Confirm</strong> with at least two of: overnight 1 mg dexamethasone suppression (cortisol fails to fall), late-night salivary cortisol (loss of the normal evening fall) and 24-hour urinary free cortisol. Then measure <strong>ACTH</strong>: low or suppressed points to an adrenal cause (CT adrenal); normal or high points to a pituitary or ectopic source (pituitary MRI, high-dose dexamethasone, inferior petrosal sinus sampling).</p>",
  "section": "endo-7-6"
 },
 {
  "id": "endo-q42",
  "n": 42,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>A 30-year-old woman has hypertension and a low potassium. The aldosterone-to-renin ratio is high. What is the likely diagnosis, and how would you confirm and localise it?</p>",
  "explain": "<p><strong>Primary aldosteronism</strong> (Conn's syndrome): high aldosterone with suppressed renin. Confirm with the saline infusion test (aldosterone fails to suppress), then adrenal CT and adrenal vein sampling to decide between a single adenoma and bilateral disease.</p>",
  "section": "endo-7-5"
 },
 {
  "id": "endo-q43",
  "n": 43,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>A 28-year-old man has episodes of pounding headache, sweating, palpitations and blood pressure up to 210/120. Name the first-line test, the sample conditions and the next steps.</p>",
  "explain": "<p><strong>Plasma free or 24-hour urinary fractionated metanephrines</strong> (LC-MS/MS), with the patient rested and supine for plasma sampling and drug interference reviewed. If clearly raised, image the abdomen (CT or MRI), then MIBG or DOTATATE scan if needed, consider genetic testing, and start alpha-blockade before surgery.</p>",
  "section": "endo-7-5"
 },
 {
  "id": "endo-q44",
  "n": 44,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>A 25-year-old woman who takes a hair-and-nail supplement has a TSH of less than 0.01 mIU/L and a high free T4, but no symptoms and a normal examination. What would you suspect, and what would you do?</p>",
  "explain": "<p>Suspect <strong>biotin interference</strong> (low TSH from a falsely low sandwich result, high free T4 from a falsely high competitive result). Ask about supplements, repeat the test after stopping biotin (usually at least 48 hours) or use an assay without biotin, and check TRAb if the picture is still unclear.</p>",
  "section": "endo-7-2"
 },
 {
  "id": "endo-q45",
  "n": 45,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>A man passes large volumes of urine. After water deprivation his urine osmolality stays at 150 mOsm/kg; after desmopressin it rises to 550 mOsm/kg. Interpret the result.</p>",
  "explain": "<p><strong>Cranial diabetes insipidus:</strong> the kidney concentrates urine once desmopressin supplies the missing ADH, so the problem is a lack of ADH from the hypothalamus or posterior pituitary rather than kidney resistance.</p>",
  "section": "endo-7-6"
 },
 {
  "id": "endo-q46",
  "n": 46,
  "group": "Laboratory tests and receptors",
  "type": "short",
  "stem": "<p>A woman has fasting glucose 40 mg/dL (2.2 mmol/L) with high insulin and high C-peptide; the sulfonylurea screen is negative. What is the likely diagnosis and next step?</p>",
  "explain": "<p><strong>Insulinoma</strong> (endogenous hyperinsulinism with a negative sulfonylurea screen). Confirm with a supervised 72-hour fast and then localise with imaging such as CT, MRI or endoscopic ultrasound.</p>",
  "section": "endo-7-5"
 }
];
  if (typeof module !== "undefined" && module.exports) module.exports = GUIDE_ENDOCRINE_QUESTIONS;
  else root.GUIDE_ENDOCRINE_QUESTIONS = GUIDE_ENDOCRINE_QUESTIONS;
})(typeof self !== "undefined" ? self : this);
