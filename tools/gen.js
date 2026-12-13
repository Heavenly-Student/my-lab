const fs = require('fs'), W = '/home/claude/w/';
const clean = f => fs.readFileSync(W + f, 'utf8').replace(/\f/g, '\n').split('\n').filter(l => !/^\s*(Lab Study Guide|Endocrinology Companion) \| Page \d+\s*$/.test(l)).map(l => l.replace(/\s+$/, ''));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lvl = q => /calculate/i.test(q) ? 'calculation' : (/\b(patient|man|woman|child|boy|girl|newborn|cirrhotic|has a)\b/i.test(q) && q.length > 60) ? 'scenario' : (/^(why|explain|how (does|can|do)|trace|distinguish|correct|in what way)/i.test(q) || q.length > 120) ? 'tricky' : 'recall';
const ask = (q, a) => '<details class="ask"><summary>' + esc(q) + '</summary><div>' + esc(a) + '</div></details>';

function conv(lines, whyMode) {
  const pairs = [], body = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*Q: /.test(l)) {
      let q = l.replace(/^\s*Q: /, ''), a = '', cur = 'q';
      for (i++; i < lines.length; i++) {
        const m = lines[i];
        if (/^\s*A: /.test(m)) { cur = 'a'; a = m.replace(/^\s*A: /, ''); }
        else if (/^\s*Q: /.test(m) || (m.trim() === '' && cur === 'a')) { i--; break; }
        else if (m.trim()) { if (cur === 'q') q += ' ' + m.trim(); else a += ' ' + m.trim(); }
      }
      pairs.push([q, a]);
    } else body.push(l);
  }
  const paras = []; let cur = [];
  const isB = s => /^\s*(•|\d+\. )/.test(s), tb = s => /\S {3,}\S/.test(s);
  body.forEach(l => {
    if (l.trim() === '') { if (cur.length) { paras.push(cur); cur = []; } return; }
    if (cur.length) {
      const prev = cur[cur.length - 1].trim(); let split;
      if (isB(cur[0])) split = !isB(l) && !/^\s{2,}/.test(l);
      else if (tb(l) && tb(cur[cur.length - 1])) split = false;
      else split = isB(l) || /^\s*(Lab tip|Background|Relation|Why\?)/.test(l) || (prev.length < 80 && /[.:?!)]$/.test(prev)) || (prev.length < 60 && !/[,;]$/.test(prev) && /^[A-Z]/.test(l.trim()));
      if (split) { paras.push(cur); cur = []; }
    }
    cur.push(l);
  });
  if (cur.length) paras.push(cur);
  const blocks = [{ h: 'Guide text', html: '' }];
  paras.forEach((p, pi) => {
    const t = p[0].trim();
    if (p.length === 1 && t.length < 75 && !/[.:;,?]$/.test(t) && /^[A-Z0-9]/.test(t) && paras[pi + 1] && !/^(•|\d+\. )/.test(t) && !/^Part \d/.test(t)) { blocks.push({ h: t, html: '' }); return; }
    let h;
    if (p.filter(l => /\S {3,}\S/.test(l)).length >= 2) h = '<pre class="gtable">' + esc(p.join('\n')) + '</pre>';
    else if (/^\s*(•|\d+\. )/.test(p[0])) {
      h = '<ul>';
      p.forEach(l => { if (/^\s*(•|\d+\. )/.test(l)) h += (h.endsWith('<ul>') ? '' : '</li>') + '<li>' + esc(l.replace(/^\s*•\s*/, '').trim()); else h += ' ' + esc(l.trim()); });
      h += '</li></ul>';
    } else h = '<p' + (/^(Lab tip|Background|Relation|Why\?)/.test(t) ? ' class="gbox"' : '') + '>' + esc(p.map(s => s.trim()).join(' ')) + '</p>';
    if (whyMode && /^Why\? /.test(t)) { const m = p.map(s => s.trim()).join(' ').replace(/^Why\? /, '').match(/^(.*?\?)\s*(.*)$/); if (m) pairs.push([m[1], m[2]]); }
    blocks[blocks.length - 1].html += h;
  });
  if (pairs.length) blocks.push({ h: 'Pause and answer (from the guide)', html: pairs.map(x => ask(x[0], x[1])).join('') });
  return { blocks: blocks.filter(b => b.html), pairs };
}
const sum = b => ((b[0] && b[0].html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()) || '').slice(0, 170);

/* ---------- Lab guide ---------- */
const L = clean('guide.txt');
const p8 = L.findIndex(l => /^Part 8: Answers/.test(l)), start = L.findIndex(l => /^Part 1: Hematology/.test(l));
const ans = []; let cb = null, it = null;
for (const l of L.slice(p8)) {
  if (/^(Practice questions|Mixed hard questions)/.test(l)) { cb = { name: l.trim(), items: [] }; ans.push(cb); it = null; continue; }
  if (!cb) continue;
  let m = l.match(/^(\d+)\. (.*)/);
  if (m) { it = { q: m[2], a: '', inA: false }; cb.items.push(it); continue; }
  if (!it) continue;
  m = l.match(/^\s*Answer: ?(.*)/);
  if (m) { it.inA = true; it.a = m[1]; continue; }
  if (l.trim() && !/^Part \d/.test(l)) { if (it.inA) it.a += ' ' + l.trim(); else it.q += ' ' + l.trim(); }
}
const parts = {}; let part = 0, last = 0, secs = [], sec = null;
for (let i = start; i < p8; i++) {
  const l = L[i]; let m;
  if ((m = l.match(/^Part (\d): (.*)/)) && +m[1] === part + 1) { part = +m[1]; last = 0; parts[part] = m[2]; sec = null; continue; }
  if ((m = l.match(/^(\d)\.(\d+) (\S.*)/)) && +m[1] === part && +m[2] === last + 1) {
    let title = m[3]; if ((title.match(/\(/g) || []).length > (title.match(/\)/g) || []).length) title += ' ' + L[++i].trim();
    last++; sec = { id: 'g' + part + '-' + last, part, title: part + '.' + last + ' ' + title, lines: [] }; secs.push(sec); continue;
  }
  if (sec) sec.lines.push(l);
}
let bi = 0, tests = [], qcount = 0, bodyBlocks = 0;
secs.forEach(s => {
  const idxs = []; let cut = s.lines.length;
  s.lines.forEach((l, i) => { if (/^(Practice questions|Mixed hard questions)/.test(l.trim())) { idxs.push(bi++); bodyBlocks++; if (cut === s.lines.length) cut = i; } });
  const r = conv(s.lines.slice(0, cut), false);
  const qs = [];
  idxs.forEach(ix => (ans[ix] ? ans[ix].items : []).forEach(x => qs.push({ level: lvl(x.q), q: esc(x.q), a: esc(x.a) })));
  r.pairs.forEach(x => qs.push({ level: /^why/i.test(x[0]) ? 'tricky' : 'recall', q: esc(x[0]), a: esc(x[1]) }));
  qcount += qs.length;
  tests.push({ id: s.id, section: 'gpart' + s.part, title: s.title, summary: sum(r.blocks), theory: r.blocks, collection: [], questions: qs, resources: [] });
});
const regSecs = Object.keys(parts).map(n => ({ id: 'gpart' + n, title: 'Part ' + n + ': ' + parts[n], blurb: 'Full guide text with every Why? box, tip and practice question (with answers).' }));
fs.writeFileSync(W + 'labprep/data/guide-lab.js', '/* Generated from Lab_Study_Guide_Updated.pdf: every section, Why? box and practice question. */\n(function(){\nvar T=' + JSON.stringify(tests) + ';\nLab.addTests(T);\nLab.registry.push({id:"guide",title:"Full Lab Guide: every section, in order",sections:' + JSON.stringify(regSecs) + '});\n})();\n');
console.log('LAB sections', secs.length, 'tests', tests.length, 'questions', qcount, '| body blocks', bodyBlocks, 'answer blocks', ans.length, '| answer items', ans.reduce((a, b) => a + b.items.length, 0));
console.log('parts', JSON.stringify(parts));
console.log('sections with no theory:', tests.filter(t => !t.theory.length).map(t => t.id).join(','), '| sections with no questions:', tests.filter(t => !t.questions.length).length);

/* ---------- Endocrinology companion ---------- */
const E = clean('endo.txt'); const es = []; let ec = null, el = -1, pre = [];
E.forEach(l => {
  const m = l.match(/^(\d+)\. (\S.*)/);
  if (m && +m[1] === el + 1 && el < 9) { el++; ec = { id: 'e' + el, title: m[1] + '. ' + m[2], lines: [] }; if (el === 0) ec.lines = pre.slice(); es.push(ec); } else if (ec) ec.lines.push(l); else pre.push(l);
});
const et = []; let eq = 0;
es.forEach(s => {
  if (s.id === 'e9') {
    const items = []; let cur2 = null;
    s.lines.forEach(l => { const m = l.match(/^(\d+)\. (.*)/); if (m) { cur2 = m[2]; items.push(cur2); } else if (cur2 && l.trim()) items[items.length - 1] += ' ' + l.trim(); });
    const qs = items.map(t => { const m = t.match(/^(.*?\?)\s+(.*)$/) || t.match(/^(.*?\.)\s+(.*)$/) || [0, t, '']; return { level: lvl(m[1]), q: esc(m[1]), a: esc(m[2]) }; });
    eq += qs.length;
    et.push({ id: s.id, section: 'gendo', title: s.title, summary: 'All 15 companion practice questions with answers.', theory: [], collection: [], questions: qs, resources: [] });
    return;
  }
  const r = conv(s.lines, true), qs = r.pairs.map(x => ({ level: 'tricky', q: esc(x[0]), a: esc(x[1]) }));
  eq += qs.length;
  et.push({ id: s.id, section: 'gendo', title: s.title, summary: sum(r.blocks), theory: r.blocks, collection: [], questions: qs, resources: [] });
});
fs.writeFileSync(W + 'labprep/data/guide-endo.js', '/* Generated from Endocrinology_Study_Guide.pdf */\n(function(){\nLab.addTests(' + JSON.stringify(et) + ');\nLab.registry.push({id:"guideendo",title:"Endocrinology Companion (full text)",sections:[{id:"gendo",title:"Endocrinology Companion",blurb:"Every section of the companion guide with its Why? boxes and all practice questions."}]});\n})();\n');
console.log('ENDO sections', es.length, 'questions', eq);
