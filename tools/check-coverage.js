/* tools/check-coverage.js — coverage manifest check (segment P2 of tools/guide-plan.js).

   Run alone:   node tools/check-coverage.js
   From validate.js, add near the other checks:
       var cov = require('./check-coverage.js')();
       errors = errors.concat(cov.errors); warnings = warnings.concat(cov.warnings);
   (rename errors/warnings to whatever validate.js uses).

   Rules
   - ERROR: a heading in tools/coverage-map.json with no section id, or a content heading with no segment.
   - ERROR: a heading whose segment is marked done in guide-plan.js but whose section id is not found in data/*.js.
   - WARNING: same, while the segment is still pending or in progress (expected until it lands).
   Section ids are found by scanning data/*.js for id: 'x' / "id": "x" / id: "x". */
var fs = require('fs'), path = require('path');

module.exports = function check(rootDir) {
  var root = rootDir || path.resolve(__dirname, '..');
  var errors = [], warnings = [];
  var map = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'coverage-map.json'), 'utf8'));

  // segment status from the PROGRESS block of guide-plan.js (it is a CLI, so read it, don't require it)
  var progress = {};
  var planFile = path.join(root, 'tools', 'guide-plan.js');
  if (fs.existsSync(planFile)) {
    var m = fs.readFileSync(planFile, 'utf8').match(/\/\*PROGRESS-START\*\/\s*var progress = ([\s\S]*?);\s*\/\*PROGRESS-END\*\//);
    if (m) try { progress = JSON.parse(m[1]); } catch (e) { warnings.push('coverage: could not read progress from guide-plan.js'); }
  } // after `finish` deletes the plan, every segment counts as done
  function done(seg) { return !fs.existsSync(planFile) || (progress[seg] && progress[seg].status === 'done'); }

  // every id that appears in data/*.js
  var ids = {}, dataDir = path.join(root, 'data');
  if (fs.existsSync(dataDir)) fs.readdirSync(dataDir).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) {
    var src = fs.readFileSync(path.join(dataDir, f), 'utf8'), re = /["']?id["']?\s*:\s*["']([^"']+)["']/g, x;
    while ((x = re.exec(src))) ids[x[1]] = f;
  });

  map.headings.forEach(function (h, i) {
    var where = 'coverage: ' + h.doc + ' "' + h.heading + '"';
    if (!h.section) { errors.push(where + ' is unmapped (no section id)'); return; }
    if (h.role === 'sources') return;
    if (!h.segment) { errors.push(where + ' has no segment'); return; }
    if (h.role === 'questions') return; // questions land in the question bank, not as a section id
    if (!ids[h.section]) (done(h.segment) ? errors : warnings).push(where + ' -> ' + h.section + ' not found in data/*.js (segment ' + h.segment + (done(h.segment) ? ' is done)' : ' not done yet)'));
  });
  return { errors: errors, warnings: warnings, headings: map.headings.length };
};

if (require.main === module) {
  var r = module.exports();
  var pending = {};
  r.warnings.forEach(function (w) { var s = (w.match(/segment (\w+)/) || [])[1] || '?'; pending[s] = (pending[s] || 0) + 1; });
  r.errors.forEach(function (e) { console.log('ERROR   ' + e); });
  console.log(r.headings + ' headings mapped. ' + r.errors.length + ' error(s). Waiting on segments: ' +
    (Object.keys(pending).map(function (s) { return s + ' (' + pending[s] + ')'; }).join(', ') || 'none'));
  process.exit(r.errors.length ? 1 : 0);
}
