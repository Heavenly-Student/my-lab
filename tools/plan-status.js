/* node tools/plan-status.js           show progress by segment
   node tools/plan-status.js --write   also update the PROGRESS block inside tools/background-plan.js (done / pending, with dates)
   Status of a test is read from the data files: Lab.story('id' in data/story-*.js = full; S('id' in data/background.js = basic; else todo. */
var fs = require('fs'), path = 'tools/background-plan.js';
function read(f) { try { return fs.readFileSync(f, 'utf8'); } catch (e) { return ''; } }
var P = require('./background-plan.js');
var basic = read('data/background.js'), full = '';
fs.readdirSync('data').filter(function (f) { return /^story-\d.*\.js$/.test(f); }).forEach(function (f) { full += read('data/' + f); });
var status = {}; P.groups.forEach(function (g) { g.tests.forEach(function (t) {
  status[t.id] = full.indexOf("Lab.story('" + t.id + "'") >= 0 ? 'full' : basic.indexOf("S('" + t.id + "'") >= 0 ? 'basic' : 'todo'; }); });
var today = new Date().toISOString().slice(0, 10), segs = {};
P.segments.forEach(function (s) {
  var d = s.tests.filter(function (id) { return status[id] === 'full'; }).length;
  var st = d === s.tests.length ? 'done' : d ? 'in progress' : 'pending';
  var old = P.progress.segments[s.id] || {};
  segs[s.id] = { status: st, done: d + '/' + s.tests.length, date: st === 'done' ? (old.status === 'done' && old.date ? old.date : today) : '' };
});
console.log('Segment  Status        Done   Name');
var order = []; P.order.forEach(function (n) { if (n === 0) ['0a', '0b', '0c'].forEach(function (x) { order.push(x); }); else order.push('G' + n); });
order.forEach(function (id) { var s = P.segments.filter(function (x) { return x.id === id; })[0], r = segs[id];
  console.log((id + '       ').slice(0, 8) + (r.status + '            ').slice(0, 13) + ' ' + (r.done + '     ').slice(0, 6) + ' ' + s.name + (r.date ? '  (done ' + r.date + ')' : '')); });
var ids = Object.keys(status), nf = ids.filter(function (i) { return status[i] === 'full'; }).length, nb = ids.filter(function (i) { return status[i] === 'basic'; }).length;
console.log('\nTests: ' + ids.length + ' | full ' + nf + ' | basic only ' + nb + ' | todo ' + (ids.length - nf - nb));
var nx = order.filter(function (id) { return segs[id].status !== 'done'; })[0];
if (nx) { var s2 = P.segments.filter(function (x) { return x.id === nx; })[0]; var t2 = s2.tests.filter(function (i) { return status[i] !== 'full'; })[0];
  var g = P.groups.filter(function (g) { return g.tests.some(function (t) { return t.id === t2; }); })[0], ft = g.tests.filter(function (t) { return t.id === t2; })[0];
  console.log('Next: segment ' + nx + ', test ' + t2 + ' (' + ft.focus + ')'); }
if (process.argv.indexOf('--write') > 0) {
  var block = '/*PROGRESS-START*/\nvar progress = {\n  updated: \'' + today + '\',\n  segments: ' + JSON.stringify(segs, null, 2).replace(/\n/g, '\n  ') + ',\n  tests: ' + JSON.stringify(status).replace(/","/g, '",\n    "').replace(/^\{/, '{\n    ') + '\n};\n/*PROGRESS-END*/';
  var src = read(path).replace(/\/\*PROGRESS-START\*\/[\s\S]*?\/\*PROGRESS-END\*\//, function () { return block; });
  fs.writeFileSync(path, src); console.log('\nprogress block written to ' + path);
}
