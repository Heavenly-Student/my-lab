# Lab Interview Prep

Static site: no install, no server needed.

**Run locally:** open `index.html` in a browser. **GitHub Pages:** push this folder to a repo and enable Pages (root).

## Offline use (PWA)
Open the GitHub Pages link once while online; the whole app is then saved in the browser and works in airplane mode. On a phone, use the browser menu > **Add to Home Screen** (or **Install app**) to get an app icon.
- Files: `service-worker.js`, `manifest.json`, `icons/`.
- **After changing any file, run `node tools/build-sw.js` and push.** It rewrites the file list and version inside `service-worker.js`. Phones then pick up the new version the next time they open the app online (it may need one more reopen to show).
- Progress is stored on the device, so it works offline too; Export/Import also work offline.

## Using it
- Pick a section, then a test. Modes: Questions first, Theory first, Questions only.
- Reveal the answer, then mark **Got it** or **Missed**. Use “Only missed” to review.
- Progress is saved in your browser. Use **Export progress** / **Import** to move it between devices.

## Adding content
- Categories and sections: `data/registry.js`. A section with no tests shows as “coming later”.
- Tests: add objects to `Lab.addTests([...])` in a file under `data/`, with `section` set to a section id. Add the new file as a `<script>` in `index.html`.
- Quick way to add a test: use `Lab.mk('section-id')(id, title, summary, theory, collection, questions, resources)` (see any file in `data/`).
- Deep-dive pages: `Lab.addResources([...])` in `data/resources.js` or `data/resources2.js` (use `Lab.flow(steps, cols)` to draw a flow diagram and `Lab.table(headers, rows)` for tables); link them from a test with `resources: ['id']`.
- Images: save `images/<test-id>.png` and it appears on that test page automatically.

Ranges in the content are typical adult values. Always use your own lab’s printed range.

## Theme
Use the sun/moon button in the top bar. Your choice is saved.

## Images
Real microscopy photos (casts, crystals, blood cells) are not included. Save them as `images/<test-id>.png`, e.g. `images/urine-casts.png`, `images/urine-crystals.png`, `images/cbc-indices.png`; they appear on that test page automatically.

## Full-guide reader (generated)
`data/guide-lab.js` is generated from the two PDFs by `tools/gen.js`: every numbered section becomes a test with the guide text split into reading blocks, every Why? box and Q/A pair becomes a question (and a click-to-reveal prompt), and every Part 8 practice answer is attached to its topic.

## Review and quiz
Home has **Review missed** (all missed questions across the site) and **Quiz 10/20/50** (random, missed first). Progress is keyed by question id; old progress is migrated automatically. Note: many ids are generated from position (testId-qN), so do not reorder or insert questions in the middle of an existing test; append new ones at the end.

## Content files added in this version
- `data/extra-q.js`, `data/extra-q2.js`: tricky/scenario questions that bring every curated test to at least 6 questions.
- `data/pro.js`: Professional scenarios (Stop, Secure, Tell, Document, Prevent) and the sample workflow walk-through.
- `data/newtests.js`: hemolysis, hemoglobin, immunoglobulins, complement, lymphocytes, platelets, clotting factors, clotting brakes, thrombophilia, BNP.
- `data/extra-q3.js`: pre-analytical and interference scenarios added to existing tests.
- Calculation drills (`#/calc`): 43 types with new random numbers each time.

Reference ranges follow the ABIM January 2026 table (see RANGES.md); other cut-offs and formulas are typical textbook values.

## Validator
Run `node tools/validate.js` before release. It checks duplicate ids, empty answers, unknown sections, missing resources, tests under 6 questions and unbalanced HTML.

## Relationships
`Lab.addRelations([...])` in `data/relations.js` to `data/relations11.js` (all loaded in `index.html`; the third covers serology/infection and blood bank, the fourth electrolytes and microbiology, the fifth hemostasis and lipids with cardiac and pancreatic markers, the sixth anemia and red cells, the seventh the adrenal axis, liver and reproductive tests, the eighth immunity, pre-analytics, quality, safety and the professional topics; `relations9.js` and `relations10.js` give a second relation to tests that had none or one, and `relations11.js` adds one more test column to seven older relations and the back-links) `node tools/gaps.js` lists curated tests that are in no relation. Each relation links two or more tests (`tests:[{id,focus}]`) and has a flow (`why`), a side-by-side `compare` table (one cell per test), `patterns`, `traps`, `questions` (ids `rel-<id>-qN`) and `related`. Every test page lists its relations; the relation page has a Back button to the test you came from and a clickable chip for every test. Routes: `#/relations` (hub), `#/relation/<id>/<fromTestId>`. The validator checks test ids, cell counts and related ids.

## Study modes (v10)
`js/features.js` (engine) and `data/features.js` (content): `Lab.addCases`, `Lab.addAlgos` (nodes `{q, o:[[label, nodeId]]}` or `{end}`), `Lab.addInterf`. Routes: `#/cases`, `#/flash`, `#/algos`, `#/interf`, `#/relsrs`. See ROADMAP.md. Content lives in `data/features.js` to `data/features8.js`. `data/enrich.js` to `data/enrich4.js` append theory blocks and questions (ids `<test>-eN`, `-fN`, `-gN` and `-hN`) to thin tests; they load after all test files.

Relation questions (`rel-<id>-qN`) are part of the question pool, so they appear in quizzes, Review missed and Due. Missing a question moves its relations' questions, and the linked tests' answered questions, to due today. Pattern-card results are stored separately in `labprep.pat` and travel with Export/Import.


Guide chapters (endocrine, LFT, RFT, urinalysis) live in `data/guide-endocrine.js`, `guide-lft.js`, `guide-rft.js`, `guide-urinalysis.js` plus two question files; `data/guide-merge.js` loads them as guide sections. Reference ranges for guide text come from `data/ranges.js`; the rules for merging chapters are in `tools/merge-rules.md`; progress is tracked with `node tools/guide-plan.js`.


## Book (textbook reader)
A third tab, **Book**, opens the PDF full screen inside the app (`#/book`, or `#/book/<pdf page>`).
- Files: `book/LabPrep_Textbook.pdf`, `book/pdf.min.mjs` + `book/pdf.worker.min.mjs` (PDF.js, Apache-2.0, see `book/PDFJS-LICENSE.txt`), `js/book.js`, `css/book.css`.
- Day and night follow the app theme (night mode recolours the page images in the browser).
- Tap the page to show or hide the controls. Scroll continues from page to page. Keys: Up/Down scroll, Left/Right (or PageUp/PageDown/Space) previous or next page, Home/End, Esc controls, M menu, + and - zoom.
- Menu: Back to Lab Prep, Table of contents page, 8 chapters, quick jumps, go to page, zoom.
- Tap a section title: that chapter's "In This Chapter" list, at the line for that section. Tap a chapter title: its line in the Detailed Contents. The running header goes to the Contents page. Tap any line in a list to jump there.
- Tap areas come from `book/book-map.json`, made from the PDF's own links by `python3 tools/book-map.py`.
- Your last page and zoom are remembered (`labprep.book`).
- The Book menu has **Download PDF**, which saves a copy to the device (works offline once the book has been saved).
- The book is NOT in the install cache. It is saved (about 11 MB) the first time Book is opened online, in a separate cache (`lpbook-1`) that app updates do not clear. Open Book once online before going offline.
- **Replacing the PDF:** copy the new file over `book/LabPrep_Textbook.pdf`, run `python3 tools/book-map.py`, set `TOTAL` (page count), `OFF` (front-matter pages, 13) and the `CH` chapter table at the top of `js/book.js` (the script prints the numbers), and change `BOOK_CACHE` in `service-worker.js`.
- The Book needs the app served over http(s) (GitHub Pages). Opening `index.html` as a local file will not load the PDF.

## Top / bottom buttons
`js/jump.js` adds two floating round buttons (up to the top, down to the bottom) on every long page. They appear only when there is somewhere to go, and are hidden in the Book (which has its own controls).
