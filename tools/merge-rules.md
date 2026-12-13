# Merge rules (segment P3)

Every later segment (E1–E7, C1–C9, X1–X6) applies these rules. If a segment finds a new conflict, add a rule here in the same commit.

Sources merged: `Endocrine_System_Chapter_expanded.docx` (the **expanded** chapter, about 13,500 words, 10 figures: replaces the old companion guide in `data/guide-endo.js`), `LFT_Chapter.docx` (Part 2), `RFT_Chapter.docx` (Part 3), `Urinalysis_Chapter.docx` (Part 4).

## General

- **G1. Numbers come from `data/ranges.js`.** Guide text never types a reference range by hand. Use the `RANGES.text(id)` output, or the same values. ABIM January 2026 values come first. The chapter's own figure goes in an "Other labs:" note only when it is different.
- **G2. Chapter text wins over old guide text** for explanation and depth. Old guide text is kept only for points the chapter does not cover (checked in E7 for Endocrine, in each C segment for Parts 2–4).
- **G3. "Source reconciliation" and "Correction" boxes** in the chapters are written for the transcripts the chapters came from. In the guide, state the correct fact plainly. A one-line "Common error:" note is fine when the wrong version is a well-known exam trap. Do not mention "the transcripts".
- **G4. Spelling: keep the guide's existing house style.** The chapters use UK spelling (haematuria, oedema, colour). Do not mix spellings within a section.

## The eight logged decisions

1. **Ascites and albumin (LFT 7.1).** Cirrhotic ascites is caused mainly by portal hypertension. SAAG ≥1.1 g/dL means portal hypertension; SAAG <1.1 g/dL means nephrotic syndrome, other protein-losing states, or peritoneal TB or malignancy. Low albumin contributes but is not the main cause. Use SAAG, not transudate versus exudate. Anywhere the guide says "low albumin causes ascites" is corrected to this.
2. **Gilbert syndrome (LFT 6.3).** UGT1A1 activity is reduced to about 10–30% of normal. It is not absent: absent activity is Crigler–Najjar type 1. Gilbert syndrome is benign, causes mild unconjugated rises with fasting, illness or stress, and LFTs are otherwise normal.
3. **MASLD (LFT 4.4–4.5).** Use MASLD and MASH (2023 multi-society nomenclature), plus MetALD for metabolic dysfunction with higher alcohol intake. Mention "formerly NAFLD/NASH" once per section where the term first appears. Data published as NAFLD apply to MASLD.
4. **Vitamin C (Urinalysis 4.x, RFT 8).** Ascorbic acid is the main dipstick interferent. It gives false negatives on blood, glucose (oxidase), nitrite, leukocyte esterase and bilirubin. Some strips include an ascorbate pad. RFT adds two blood-chemistry effects. In RFT 4, ascorbate makes the Jaffe creatinine over-read. In RFT 6, it lowers uric acid measured by peroxidase-coupled uricase methods. Keep the direction right: on dipsticks and uric acid it gives falsely low results, and on Jaffe creatinine it gives falsely high ones. Each affected pad's false-negative list must include it.
5. **UK µmol/L versus US mg/dL.** Conventional (US) unit first, SI in brackets, every time, for example "creatinine 0.70–1.30 mg/dL (62–115 µmol/L)". Conversion factors live in `ranges.js` (`si.factor`). Urea and BUN: the chapters report urea in mmol/L. Present BUN (mg/dL) as primary and give "urea mmol/L × 2.8 = BUN mg/dL". Never call urea and BUN the same number. Worked examples in the chapters that use mmol/L keep their numbers but gain the mg/dL value in brackets.
6. **Aldosterone table (Endocrine 7.5).** Keep the chapter's interpretation table (high aldosterone with suppressed renin = primary aldosteronism; high with high renin = secondary; low with high renin = Addison's or volume depletion). Do not print a fixed aldosterone:renin ratio cut-off. Cut-offs depend on the assay and on whether renin is measured as activity or concentration, so say "above the laboratory's ARR cut-off". Single values come from ranges.js (`aldo`, `pra`). Collection conditions stay in 7.4: mid-morning, seated 5–15 min, potassium corrected, interfering drugs noted.
7. **Acetaminophen (LFT 4.5).** Use "acetaminophen (paracetamol)" at first mention in each section, then acetaminophen. Hepatotoxicity is dose-related. More than 4 g/day is the usual threshold; chronic alcohol use, fasting and existing liver disease lower it. Always check a level when ALT is very high. In a staggered or unknown-time ingestion a "normal" level does not exclude toxicity.
8. **ALT >1000 figures (LFT 4.2, 8.2).** In series of ALT >1000 U/L, ischaemic hepatitis is the most common cause (about 44%), followed by drugs and toxins (about 19%), biliary obstruction (about 16%) and viral hepatitis (about 7%). Autoimmune hepatitis is rare. Alcohol and MASLD alone rarely push ALT above about 400 U/L, so look for a second cause. Quote the percentages as "in one large series", not as universal rates.

## Range differences already resolved in ranges.js

| Test | ABIM 2026 (used) | Chapter figure (now an "Other labs" note) |
|---|---|---|
| ALT | 10–40 U/L | lab ULN 35–45; ACG 2017 29–33 M / 19–25 F; AASLD 2023 >30 abnormal |
| AST | 10–40 U/L | 10–35 |
| ALP | 30–120 U/L | 30–130 |
| GGT | F 8–40, M 9–50 U/L | 0–30 (some labs ≤55) |
| Bilirubin total | 0.3–1.0 mg/dL | 0.1–1.2 mg/dL |
| Albumin | 3.5–5.5 g/dL | 3.5–5.0 |
| Total protein | 5.5–9.0 g/dL | 6.3–8.3 |
| BUN / urea | BUN 8–20 mg/dL | urea 2.5–7.8 mmol/L |
| Creatinine | F 0.50–1.10, M 0.70–1.30 mg/dL | F 45–90, M 60–110 µmol/L |
| Uric acid | 3.0–7.0 mg/dL | M 3.5–7.2, F 2.5–6.0 mg/dL |
| Sodium | 136–145 | 135–145 |
| Potassium | 3.5–5.0 | 3.5–5.3 |
| Urine SG | 1.002–1.030 | 1.003–1.030 |

Not in ABIM, so the guide/guideline value is kept: INR, eGFR (KDIGO G stages), urine pH, the ACR A stages (KDIGO).

## Open items

- `RANGES.md` was not available when P1 was built. When it is, diff it against `data/ranges.js` and log any change here.
- The coverage map uses proposed section ids (`endo-*`, `g2-lft-*`, `g3-rft-*`, `g4-ua-*`). E7 must also remap the old `e2`–`e9` references (guidemap.js, relations, stories) to the new `endo-*` ids.
- E1–E6 output: `data/guide-endocrine.js` (30 sections, ids `endo-1` … `endo-8`), `data/guide-endocrine-questions.js` (46 questions, each with a `section`), figures and `guide-endocrine.css` in `assets/guide/endocrine/`. Both data files set `window.GUIDE_ENDOCRINE` / `window.GUIDE_ENDOCRINE_QUESTIONS` (or `module.exports` in node). E7 still has to: load the two files and the CSS where `guide-endo.js` is loaded now, diff `guide-endo.js` for anything unique, remap `e2`–`e9`, add the registry entry, add the 10 figures to the service-worker list (`node tools/build-sw.js`), then delete `guide-endo.js`.
- C1–C9 output: `data/guide-lft.js` (34 sections, Part 2), `data/guide-rft.js` (12, Part 3), `data/guide-urinalysis.js` (25, Part 4) and `data/guide-chapter-questions.js` (22 questions with model answers). Each section has `merge: "new"` or `"check-existing"`. Wiring them into Parts 2–4 (load the files, place the sections, run `build-sw`) needs the app's guide files. Do it together with E7. The `guide-endocrine.css` classes (`callout`, `table-wrap`) are used by these chapters too.
- Range edits made in the chapter text (G1): LFT section 9 table and the 6.1 bilirubin sentence; RFT reference rows for urea/BUN, creatinine, urate, Na/K and ACR; Urinalysis SG. Left as SI-first on purpose: RFT ACR category table (both columns present), bile acids (µmol/L is the usual unit).
- LFT ch. 1–3 and RFT ch. 1–7 are not named in the plan's segments. They are mapped to C6 and C3 as "check against existing Part text, add only what is missing".

## Sources

- ABIM Laboratory Test Reference Ranges, January 2026: https://www.abim.org/Media/bfijryql/laboratory-reference-ranges.pdf
- Chapter reference lists ("Sources and update notes", "Sources to verify against") stay in the chapter source files. They are not guide sections.
