// Run from the labprep folder:  node tools/validate.js
// Loads index.html's scripts in a stub DOM and checks the content. Exit code 1 if errors.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const el = () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false } }, addEventListener() {}, appendChild() {}, querySelector() { return el() }, setAttribute() {}, getAttribute() { return null } });
const ctx = { console, Image: function () {}, URL: {}, Blob: function () {}, FileReader: function () {}, localStorage: { getItem() { return null }, setItem() {} }, matchMedia: () => ({ matches: false }), document: { getElementById: () => el(), documentElement: el(), createElement: el }, location: { hash: '' }, history: { length: 1 }, setInterval() {}, clearInterval() {}, confirm() {}, alert() {}, addEventListener() {}, scrollTo() {} };
ctx.window = ctx; vm.createContext(ctx);
const errors = [], warns = [], seenTests = {};
for (const s of scripts) {
  if (!fs.existsSync(path.join(root, s))) { errors.push('missing script file ' + s); continue; }
  try { vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s }); } catch (e) { errors.push(s + ': ' + e.message); }
  if (ctx.Lab) Object.keys(ctx.Lab.tests).forEach(k => { if (!seenTests[k]) seenTests[k] = s; });
}
const L = ctx.Lab, T = Object.values(L.tests);
const secs = new Set(); L.registry.forEach(c => c.sections.forEach(s => secs.add(s.id)));
const voidT = new Set('br hr img input meta link'.split(' '));
function bal(s) { const st = []; const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)[^>]*?(\/?)>/g; let m; while ((m = re.exec(s))) { const n = m[2].toLowerCase(); if (voidT.has(n) || m[3]) continue; if (m[1]) { if (st.pop() !== n) return false } else st.push(n) } return st.length === 0 }
const qids = {}, byLevel = {}, bySec = {};
T.forEach(t => {
  const guide = /^g/.test(t.section);
  if (!secs.has(t.section)) errors.push(`${t.id}: unknown section ${t.section}`);
  (t.guide || []).forEach(g => { if (!L.tests[g]) errors.push(`${t.id}: unknown guide section ${g}`) });
  (t.resources || []).forEach(r => { if (!L.resources[r]) errors.push(`${t.id}: missing resource ${r}`) });
  (t.theory || []).forEach(b => { if (!bal(b.html)) errors.push(`${t.id}: unbalanced HTML in theory "${b.h}"`) });
  const qs = t.questions || [];
  if (!guide) {
    if (qs.length < 6) errors.push(`${t.id}: only ${qs.length} questions`);
    if (!qs.some(q => q.level === 'scenario')) warns.push(`${t.id}: no scenario question`);
    if (!t.collection || !t.collection.length) warns.push(`${t.id}: no collection notes`);
  }
  qs.forEach(q => {
    if (qids[q.id]) errors.push(`duplicate question id ${q.id}`); qids[q.id] = 1;
    if (!String(q.q || '').trim() || !String(q.a || '').trim()) errors.push(`${q.id}: empty question or answer`);
    if (!bal(q.q) || !bal(q.a)) errors.push(`${q.id}: unbalanced HTML`);
    byLevel[q.level || 'recall'] = (byLevel[q.level || 'recall'] || 0) + 1;
    bySec[t.section] = (bySec[t.section] || 0) + 1;
  });
});
Object.values(L.resources).forEach(r => { if (!bal(r.html)) errors.push(`resource ${r.id}: unbalanced HTML`) });

/* guide coverage manifest (segment P2): every chapter heading maps to a guide section id */
const cov = require('./check-coverage.js')(); cov.errors.forEach(e => errors.push(e)); cov.warnings.forEach(w => warns.push(w));

/* guide range consistency (segment V1): guide text versus data/ranges.js */
const rc = require('./check-ranges.js')(L); rc.warnings.forEach(w => warns.push('range: ' + w)); rc.errors.forEach(e => errors.push(e));

const rels = Object.values(L.relations || {});
rels.forEach(r => {
  const ids = (r.tests || []).map(x => x.id);
  if (ids.length < 2) errors.push(`relation ${r.id}: needs at least 2 tests`);
  ids.forEach(i => { if (!L.tests[i]) errors.push(`relation ${r.id}: unknown test ${i}`) });
  (r.compare || []).forEach(row => { if (row.length !== ids.length + 1) errors.push(`relation ${r.id}: compare row "${row[0]}" has ${row.length - 1} cells for ${ids.length} tests`) });
  (r.related || []).forEach(x => { if (!L.relations[x]) errors.push(`relation ${r.id}: unknown related ${x}`) });
  (r.questions || []).forEach(q => { if (qids[q.id]) errors.push(`duplicate question id ${q.id}`); qids[q.id] = 1; if (!bal(q.q) || !bal(q.a)) errors.push(`${q.id}: unbalanced HTML`) });
  if (!bal(r.whyText || '')) errors.push(`relation ${r.id}: unbalanced HTML in whyText`);
});
console.log(`relations ${rels.length}`);
console.log(`tests ${T.length}, questions ${Object.keys(qids).length}, resources ${Object.keys(L.resources).length}`);
console.log('by level', byLevel); console.log('by section', bySec);
console.log(`\nWARNINGS (${warns.length})`); warns.slice(0, 40).forEach(w => console.log('  ' + w)); if (warns.length > 40) console.log(`  ... ${warns.length - 40} more`);
console.log(`\nERRORS (${errors.length})`); errors.forEach(e => console.log('  ' + e));
process.exit(errors.length ? 1 : 0);
