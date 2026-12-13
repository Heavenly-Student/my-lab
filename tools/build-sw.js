/* Regenerates the file list and version inside service-worker.js.
   Usage: node tools/build-sw.js   (run from anywhere, after any content change) */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const skip = new Set(['tools', 'node_modules', '.git', '.github', 'book']); // book/ is cached on first open (see service-worker.js)
const skipFiles = new Set(['service-worker.js']);
const skipExt = new Set(['.md', '.zip']);
function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name.charAt(0) === '.') return;
    var p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!skip.has(e.name)) walk(p, out); }
    else if (!skipFiles.has(e.name) && !skipExt.has(path.extname(e.name))) out.push(p);
  });
  return out;
}
const files = walk(root, []).map(function (p) { return path.relative(root, p).split(path.sep).join('/'); }).sort();
const hash = crypto.createHash('sha1');
files.forEach(function (f) { hash.update(f); hash.update(fs.readFileSync(path.join(root, f))); });
const version = hash.digest('hex').slice(0, 10);
const list = ['./'].concat(files.map(function (f) { return './' + f; }));
const sw = path.join(root, 'service-worker.js');
var src = fs.readFileSync(sw, 'utf8');
const block = '/*BEGIN-GENERATED*/\nconst VERSION = "' + version + '";\nconst PRECACHE = ' + JSON.stringify(list, null, 1).replace(/\n\s*/g, '\n  ').replace('[\n  ', '[\n  ').replace(/\n\]$/, '\n]') + ';\n/*END-GENERATED*/';
src = src.replace(/\/\*BEGIN-GENERATED\*\/[\s\S]*?\/\*END-GENERATED\*\//, block);
fs.writeFileSync(sw, src);
console.log('service-worker.js: ' + list.length + ' files precached, version ' + version);
