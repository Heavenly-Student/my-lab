/* Diagram engine. Diagrams are drawn as SVG from data, coloured only through CSS variables (see css/style.css),
   so they follow light and dark mode automatically.  Content: data/diagrams-*.js  via  Lab.addDiagrams([...]).
   A diagram = { id, title, kind, tests:[testIds], note, svg: <string or function returning svg markup> }  */
(function () {
  var L = window.Lab, A = L.api, E = A.esc;
  L.diagrams = {}; L.dgOrder = [];
  L.addDiagrams = function (a) { a.forEach(function (d) { if (!L.diagrams[d.id]) L.dgOrder.push(d.id); L.diagrams[d.id] = d; }); };

  /* ---------- drawing helpers (exposed as Lab.dg) ---------- */
  var D = L.dg = {};
  function n1(x) { return Math.round(x * 10) / 10; }
  D.wrap = function (s, n) { var out = [], cur = ''; String(s).split(' ').forEach(function (w) { if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); if (cur) out.push(cur); return out; };
  D.svg = function (w, h, inner, label) { return '<svg class="dg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + E(label || '') + '"><defs><marker id="dga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--mut)"/></marker></defs>' + inner + '</svg>'; };
  // text: lines separated by \n; opts {c: class, a: anchor, lh: line height}
  D.t = function (x, y, s, o) { o = o || {}; var ls = String(s).split('\n'), lh = o.lh || 14; return '<text x="' + n1(x) + '" y="' + n1(y) + '"' + (o.c ? ' class="' + o.c + '"' : '') + ' text-anchor="' + (o.a || 'middle') + '"' + (o.r ? ' transform="rotate(' + o.r + ' ' + n1(x) + ' ' + n1(y) + ')"' : '') + '>' + ls.map(function (l, i) { return i ? '<tspan x="' + n1(x) + '" dy="' + lh + '">' + E(l) + '</tspan>' : E(l); }).join('') + '</text>'; };
  D.c = function (cx, cy, r, cls) { return '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + n1(r) + '" class="' + cls + '"/>'; };
  D.e = function (cx, cy, rx, ry, cls, rot) { return '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" class="' + cls + '"' + (rot ? ' transform="rotate(' + rot + ' ' + n1(cx) + ' ' + n1(cy) + ')"' : '') + '/>'; };
  D.r = function (x, y, w, h, cls, rx) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="' + (rx || 0) + '" class="' + cls + '"/>'; };
  D.p = function (d, cls) { return '<path d="' + d + '" class="' + cls + '"/>'; };
  D.l = function (x1, y1, x2, y2, cls) { return '<path d="M' + n1(x1) + ' ' + n1(y1) + 'L' + n1(x2) + ' ' + n1(y2) + '" class="' + cls + '"/>'; };
  D.poly = function (pts, cls) { return '<polygon points="' + pts + '" class="' + cls + '"/>'; };
  D.dots = function (x, y, cols, rows, gx, gy, r, cls) { var o = ''; for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) o += D.c(x + i * gx + (j % 2 ? gx / 2 : 0), y + j * gy, r, cls); return o; };

  // node box with title t and optional sub s; returns {svg,h}
  function nodeSize(nd, w) { var tl = D.wrap(nd.t, Math.floor(w / 6.6)), sl = nd.s ? D.wrap(nd.s, Math.floor(w / 5.6)) : []; return { tl: tl, sl: sl, h: 14 + tl.length * 15 + sl.length * 13 + (sl.length ? 2 : 0) }; }
  function nodeSvg(nd, x, y, w, h, sz) {
    var cls = nd.c === 'dash' ? 'nd' : nd.c && nd.c !== 'b' ? 'p-' + nd.c : 'nb', o = '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + w + '" height="' + h + '" rx="9" class="' + cls + '"/>';
    var ty = y + 9 + 12; sz.tl.forEach(function (l) { o += '<text x="' + n1(x + w / 2) + '" y="' + n1(ty) + '" text-anchor="middle">' + E(l) + '</text>'; ty += 15; });
    if (sz.sl.length) { ty -= 1; sz.sl.forEach(function (l) { o += '<text class="sm" x="' + n1(x + w / 2) + '" y="' + n1(ty) + '" text-anchor="middle">' + E(l) + '</text>'; ty += 13; }); }
    return o;
  }
  /* Tree / flow. o = {w, nw, gap, rows:[[{id,t,s,c,at,w}]], edges:[[from,to,label,flags]]}  flags: 'dash', 'h' (side to side), 'back' (loop on the right), 'line' (no arrowhead) */
  D.tree = function (o) {
    var W = o.w || 620, NW = o.nw || 150, gap = o.gap || 54, pos = {}, y = 8, body = '', H;
    var rowsInfo = o.rows.map(function (row) { var info = row.map(function (nd) { var w = nd.w || NW; return { nd: nd, w: w, sz: nodeSize(nd, w) }; }); var h = Math.max.apply(null, info.map(function (i) { return i.sz.h; })); return { info: info, h: h }; });
    rowsInfo.forEach(function (r) { r.y = y; r.info.forEach(function (i, k) { var cx = (i.nd.at != null ? i.nd.at : (k + 0.5) / r.info.length) * W; i.x = cx - i.w / 2; i.y = y; i.h = r.h; pos[i.nd.id] = i; }); y += r.h + gap; });
    H = y - gap + 8;
    var maxBack = 0; (o.edges || []).forEach(function (e) { if ((e[3] || '').indexOf('back') >= 0) maxBack = 34; });
    var labels = '';
    (o.edges || []).forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]], fl = e[3] || '', d, lx, ly; if (!a || !b) return;
      var cls = 'ln' + (fl.indexOf('dash') >= 0 ? ' dsh' : ''), mk = fl.indexOf('line') >= 0 ? '' : ' marker-end="url(#dga)"';
      if (fl.indexOf('back') >= 0) { var rx = Math.max(a.x + a.w, b.x + b.w) + 26, y1 = a.y + a.h / 2, y2 = b.y + b.h / 2; d = 'M' + n1(a.x + a.w) + ' ' + n1(y1) + 'H' + n1(rx) + 'V' + n1(y2) + 'H' + n1(b.x + b.w + 2); lx = rx + 6; ly = (y1 + y2) / 2; if (e[2]) labels += D.t(lx, ly, e[2], { c: 'sm', a: 'start' }); }
      else if (fl.indexOf('h') >= 0) { var right = b.x > a.x, x1 = right ? a.x + a.w : a.x, x2 = right ? b.x - 2 : b.x + b.w + 2, yy = a.y + a.h / 2; d = 'M' + n1(x1) + ' ' + n1(yy) + 'L' + n1(x2) + ' ' + n1(b.y + b.h / 2); lx = (x1 + x2) / 2; ly = yy - 6; if (e[2]) labels += D.t(lx, ly, e[2], { c: 'sm' }); }
      else { var up = a.y > b.y, x1 = a.x + a.w / 2, y1 = up ? a.y : a.y + a.h, x2 = b.x + b.w / 2, y2 = up ? b.y + b.h + 2 : b.y - 2, my = (y1 + y2) / 2; d = 'M' + n1(x1) + ' ' + n1(y1) + 'C' + n1(x1) + ' ' + n1(my) + ' ' + n1(x2) + ' ' + n1(my) + ' ' + n1(x2) + ' ' + n1(y2); lx = (x1 + x2) / 2; ly = my; if (e[2]) { var tw = e[2].length * 5.4 + 10; labels += '<rect x="' + n1(lx - tw / 2) + '" y="' + n1(ly - 8) + '" width="' + n1(tw) + '" height="15" rx="6" class="lbl"/>' + D.t(lx, ly + 3, e[2], { c: 'xs' }); } }
      body += '<path d="' + d + '" class="' + cls + '"' + mk + '/>';
    });
    Object.keys(pos).forEach(function (k) { var i = pos[k]; body += nodeSvg(i.nd, i.x, i.y, i.w, i.h, i.sz); });
    return D.svg(W + maxBack + 40, H, body + labels, o.label);
  };
  /* Number line with coloured zones. o = {min,max,ticks:[..],unit,zones:[{f,t,c,l}],marks:[{v,l}],w} */
  D.zones = function (o) {
    var W = o.w || 640, L0 = 24, R0 = W - 24, top = 54, h = 44, sx = function (v) { return L0 + (v - o.min) / (o.max - o.min) * (R0 - L0); }, s = '';
    (o.zones || []).forEach(function (z) { var x1 = sx(z.f), x2 = sx(z.t); s += '<rect x="' + n1(x1) + '" y="' + top + '" width="' + n1(x2 - x1) + '" height="' + h + '" class="p-' + z.c + '"/>'; if (z.l) s += D.t((x1 + x2) / 2, top + h / 2 + 4, z.l, { c: (x2 - x1) < 44 ? 'xs' : '' }); });
    (o.marks || []).forEach(function (m, i) { var x = sx(m.v), up = i % 2 === 0 ? 0 : 1; s += D.l(x, top - 6, x, top + h + 4, 'ln') + '<path d="M' + n1(x - 4) + ' ' + (top - 12) + 'h8l-4 7z" style="fill:var(--fg)"/>' + D.t(x, top - 17 - (up ? 12 : 0), m.l, { c: 'hd' }); });
    s += '<path d="M' + L0 + ' ' + (top + h + 8) + 'H' + R0 + '" class="ax"/>';
    (o.ticks || []).forEach(function (t) { var x = sx(t); s += D.l(x, top + h + 8, x, top + h + 13, 'ax') + D.t(x, top + h + 26, String(t), { c: 'xs' }); });
    if (o.unit) s += D.t(R0, top + h + 40, o.unit, { c: 'xs', a: 'end' });
    return D.svg(W, top + h + 46, s, o.label);
  };
  /* Quadrant: o = {xl, yl, xs:[low,high], ys:[low,high], cells:[[tl,tr],[bl,br]] each {t,s,c}} */
  D.quad = function (o) {
    var W = o.w || 620, x0 = 56, y0 = 10, cw = (W - x0 - 10) / 2, ch = 84, s = '';
    o.cells.forEach(function (row, r) { row.forEach(function (c, k) { var x = x0 + k * cw, y = y0 + r * ch; s += '<rect x="' + n1(x) + '" y="' + y + '" width="' + n1(cw) + '" height="' + ch + '" class="p-' + c.c + '"/>' + D.t(x + cw / 2, y + 32, c.t, { c: 'hd' }); var sl = D.wrap(c.s || '', Math.floor(cw / 5.8)); sl.forEach(function (l, i) { s += D.t(x + cw / 2, y + 50 + i * 13, l, { c: 'sm' }); }); }); });
    s += D.t(20, y0 + ch, o.yl, { c: 'hd', r: -90 }) + D.t(x0 + cw, y0 + 2 * ch + 30, o.xl, { c: 'hd' });
    s += D.t(x0 + 4, y0 + 2 * ch + 14, o.xs[0], { c: 'xs', a: 'start' }) + D.t(W - 12, y0 + 2 * ch + 14, o.xs[1], { c: 'xs', a: 'end' }) + D.t(x0 - 8, y0 + 8, o.ys[1], { c: 'xs', a: 'end' }) + D.t(x0 - 8, y0 + 2 * ch - 2, o.ys[0], { c: 'xs', a: 'end' });
    return D.svg(W, y0 + 2 * ch + 40, s, o.label);
  };
  /* Matrix / grid table: o = {cols:[..], rows:[{h, cells:[{t,c}|string]}], hw (row header width), w} */
  D.matrix = function (o) {
    var W = o.w || 620, hw = o.hw || 120, n = o.cols.length, cw = (W - hw) / n, y = 4, s = '';
    s += o.cols.map(function (c, i) { var x = hw + i * cw; return '<rect x="' + n1(x) + '" y="' + y + '" width="' + n1(cw) + '" height="30" class="p-teal"/>' + D.t(x + cw / 2, y + 19, c, { c: cw < 70 ? 'sm' : '' }); }).join(''); y += 30;
    o.rows.forEach(function (r) {
      var cells = r.cells.map(function (c) { return typeof c === 'string' ? { t: c } : c; }), lines = Math.max.apply(null, cells.map(function (c) { return D.wrap(c.t, Math.floor(cw / 6)).length; }).concat([D.wrap(r.h, Math.floor(hw / 6.4)).length])), h = 14 + lines * 14;
      s += '<rect x="0" y="' + y + '" width="' + hw + '" height="' + h + '" class="nb" style="stroke:var(--line)"/>'; D.wrap(r.h, Math.floor(hw / 6.4)).forEach(function (l, i) { s += '<text x="8" y="' + (y + 19 + i * 14) + '">' + E(l) + '</text>'; });
      cells.forEach(function (c, i) { var x = hw + i * cw; s += '<rect x="' + n1(x) + '" y="' + y + '" width="' + n1(cw) + '" height="' + h + '" class="' + (c.c ? 'p-' + c.c : 'nb') + '" style="stroke:var(--line)"/>'; var ls = D.wrap(c.t, Math.floor(cw / 6)); ls.forEach(function (l, j) { s += '<text class="' + (cw < 70 ? 'sm' : '') + '" x="' + n1(x + cw / 2) + '" y="' + (y + 19 + j * 14) + '" text-anchor="middle" style="font-weight:' + (c.b ? 700 : 500) + '">' + E(l) + '</text>'; }); });
      y += h;
    });
    return D.svg(W, y + 6, s, o.label);
  };
  /* Line chart: o = {x0,x1,y0,y1,xl,yl,xt:[], yt:[], series:[{n,c,p:[[x,y]..], m:marker}], hl:[{y,t,c}], vl:[{x,t,c}], bands:[{y0,y1,c}], w,h} */
  D.chart = function (o) {
    var W = o.w || 620, H = o.h || 300, L0 = 52, R0 = W - 16, T0 = 14, B0 = H - 62, s = '';
    var sx = function (x) { return L0 + (x - o.x0) / (o.x1 - o.x0) * (R0 - L0); }, sy = function (y) { return B0 - (y - o.y0) / (o.y1 - o.y0) * (B0 - T0); };
    (o.bands || []).forEach(function (b) { s += '<rect x="' + L0 + '" y="' + n1(sy(b.y1)) + '" width="' + (R0 - L0) + '" height="' + n1(sy(b.y0) - sy(b.y1)) + '" class="p-' + b.c + '" style="stroke:none"/>' + (b.t ? D.t(R0 - 6, sy(b.y1) + 13, b.t, { c: 'xs', a: 'end' }) : ''); });
    (o.yt || []).forEach(function (t) { s += D.l(L0, sy(t), R0, sy(t), 'gr') + D.t(L0 - 6, sy(t) + 4, String(t), { c: 'xs', a: 'end' }); });
    (o.xt || []).forEach(function (t) { s += D.l(sx(t), B0, sx(t), B0 + 5, 'ax') + D.t(sx(t), B0 + 18, String(t), { c: 'xs' }); });
    s += '<path d="M' + L0 + ' ' + T0 + 'V' + B0 + 'H' + R0 + '" class="ax"/>';
    (o.hl || []).forEach(function (h) { s += '<path d="M' + L0 + ' ' + n1(sy(h.y)) + 'H' + R0 + '" class="s-' + (h.c || 'red') + ' dsh" style="stroke-width:1.2"/>' + D.t(R0 - 4, sy(h.y) - 4, h.t, { c: 'xs', a: 'end' }); });
    (o.vl || []).forEach(function (v) { s += '<path d="M' + n1(sx(v.x)) + ' ' + T0 + 'V' + B0 + '" class="s-' + (v.c || 'gry') + ' dsh" style="stroke-width:1.2"/>' + D.t(sx(v.x) + 3, T0 + 10, v.t, { c: 'xs', a: 'start' }); });
    o.series.forEach(function (se) { s += '<polyline fill="none" class="s-' + se.c + '" points="' + se.p.map(function (q) { return n1(sx(q[0])) + ',' + n1(sy(q[1])); }).join(' ') + '"/>' + (se.m ? se.p.map(function (q) { return D.c(sx(q[0]), sy(q[1]), 3, 'f-' + se.c); }).join('') : ''); });
    if (o.extra) s += o.extra(sx, sy, L0, R0, T0, B0);
    if (o.xl) s += D.t((L0 + R0) / 2, B0 + 36, o.xl, { c: 'sm' });
    if (o.yl) s += D.t(14, (T0 + B0) / 2, o.yl, { c: 'sm', r: -90 });
    var lx = L0; if (o.series.length > 1 || o.series[0].n) o.series.forEach(function (se) { if (!se.n) return; s += D.l(lx, H - 10, lx + 16, H - 10, 's-' + se.c) + D.t(lx + 21, H - 6, se.n, { c: 'xs', a: 'start' }); lx += 30 + se.n.length * 5.4; });
    return D.svg(W, H, s, o.label);
  };
  D.curve = function (x0, x1, n, f) { var p = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; p.push([x, f(x)]); } return p; };
  D.gauss = function (x, c, w, a) { return a * Math.exp(-Math.pow((x - c) / w, 2)); };
  /* Horizontal bars: o = {rows:[{t,v,c,l}], max, mark:{v,t}, unit, lw} */
  D.hbars = function (o) {
    var W = o.w || 620, lw = o.lw || 170, R0 = W - 110, y = 26, s = '', sx = function (v) { return lw + v / o.max * (R0 - lw); };
    o.rows.forEach(function (r) { s += D.t(lw - 10, y + 15, r.t, { a: 'end', c: 'sm' }) + '<rect x="' + lw + '" y="' + y + '" width="' + n1(sx(r.v) - lw) + '" height="22" rx="5" class="p-' + r.c + '"/>' + D.t(sx(r.v) + 8, y + 15, r.l || String(r.v), { a: 'start', c: 'hd' }); y += 32; });
    if (o.mark) s += '<path d="M' + n1(sx(o.mark.v)) + ' 20V' + (y) + '" class="s-amb dsh"/>' + D.t(sx(o.mark.v), 14, o.mark.t, { c: 'hd' });
    s += '<path d="M' + lw + ' 22V' + y + '" class="ax"/>';
    return D.svg(W, y + 6, s, o.label);
  };
  /* Timeline bars on a shared day axis: o = {max, ticks, rows:[{t, segs:[{to,c,l}]}], unit} */
  D.timeline = function (o) {
    var W = o.w || 620, lw = 100, R0 = W - 20, sx = function (v) { return lw + v / o.max * (R0 - lw); }, y = 18, s = '';
    o.rows.forEach(function (r) { var prev = 0; s += D.t(lw - 10, y + 17, r.t, { a: 'end' }); r.segs.forEach(function (g) { s += '<rect x="' + n1(sx(prev)) + '" y="' + y + '" width="' + n1(sx(g.to) - sx(prev)) + '" height="26" class="p-' + g.c + '"/>' + D.t((sx(prev) + sx(g.to)) / 2, y + 17, g.l || '', { c: sx(g.to) - sx(prev) < 60 ? 'xs' : 'sm' }); prev = g.to; }); y += 40; });
    s += '<path d="M' + lw + ' ' + y + 'H' + R0 + '" class="ax"/>'; (o.ticks || []).forEach(function (t) { s += D.l(sx(t), y, sx(t), y + 5, 'ax') + D.t(sx(t), y + 18, String(t), { c: 'xs' }); });
    if (o.unit) s += D.t(R0, y + 34, o.unit, { c: 'xs', a: 'end' });
    return D.svg(W, y + 42, s, o.label);
  };
  /* Tiles of small drawings: o = {cols, items:[{n, sub, g}]}  g = key in Lab.glyphs (drawn in a 100x64 box) or raw svg string */
  D.tiles = function (o) {
    var cols = o.cols || 4, tw = o.tw || 142, th = o.th || (o.items.some(function (i) { return i.sub; }) ? 118 : 104), gap = 10, W = cols * tw + (cols - 1) * gap, s = '';
    o.items.forEach(function (it, i) {
      var x = (i % cols) * (tw + gap), y = Math.floor(i / cols) * (th + gap), g = (L.glyphs && L.glyphs[it.g]) || it.g || '';
      s += '<rect x="' + x + '" y="' + y + '" width="' + tw + '" height="' + th + '" rx="12" class="tile"/><g transform="translate(' + (x + (tw - 100) / 2) + ' ' + (y + 10) + ')">' + (typeof g === 'function' ? g() : g) + '</g>' + D.t(x + tw / 2, y + 90, it.n, { c: it.n.length > 15 ? 'tt2' : 'tt' });
      if (it.sub) D.wrap(it.sub, Math.floor(tw / 5.2)).slice(0, 2).forEach(function (l, k) { s += D.t(x + tw / 2, y + 104 + k * 12, l, { c: 'sx' }); });
    });
    var rows = Math.ceil(o.items.length / cols); return D.svg(W, rows * (th + gap) - gap, s, o.label);
  };
  /* Specimen tubes: o = {items:[{n,c,s,u,num}]} */
  D.tubes = function (o) {
    var cols = o.cols || 6, tw = o.tw || 100, W = cols * tw, s = '';
    o.items.forEach(function (it, i) { var cx = (i % cols) * tw + tw / 2, y = Math.floor(i / cols) * 205 + 8;
      s += '<circle cx="' + cx + '" cy="' + (y + 8) + '" r="10" class="nb"/>' + D.t(cx, y + 12, String(it.num || i + 1), { c: 'sm' });
      s += '<rect x="' + (cx - 14) + '" y="' + (y + 24) + '" width="28" height="9" rx="3" class="f-' + it.c + '"/><rect x="' + (cx - 13) + '" y="' + (y + 33) + '" width="26" height="70" rx="6" class="glass"/><rect x="' + (cx - 11) + '" y="' + (y + 54) + '" width="22" height="47" rx="4" class="p-' + it.c + '" style="stroke:none"/>';
      if (it.gel) s += '<rect x="' + (cx - 11) + '" y="' + (y + 76) + '" width="22" height="5" class="f-gry" style="opacity:.6"/>';
      s += D.t(cx, y + 122, it.n, { c: 'hd' }); D.wrap(it.s || '', Math.floor(tw / 5.4)).forEach(function (l, k) { s += D.t(cx, y + 136 + k * 12, l, { c: 'sm' }); }); if (it.u) D.wrap(it.u, Math.floor(tw / 5.2)).forEach(function (l, k) { s += D.t(cx, y + 160 + k * 11, l, { c: 'xs' }); }); });
    return D.svg(W, Math.ceil(o.items.length / cols) * 205, s, o.label);
  };
  /* Stack of stacked layers (centrifuged blood, etc): o = {layers:[{t,s,c,h}]} */
  D.layers = function (o) {
    var y = 10, s = '', W = o.w || 520, x = 40, bw = 110; o.layers.forEach(function (l) { s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + l.h + '" class="p-' + l.c + '"/>' + D.t(x + bw + 16, y + l.h / 2 - 2, l.t, { a: 'start', c: 'hd' }) + (l.s ? D.t(x + bw + 16, y + l.h / 2 + 13, l.s, { a: 'start', c: 'sm' }) : ''); y += l.h; });
    s = '<path d="M' + x + ' 10V' + (y) + 'Q' + (x + bw / 2) + ' ' + (y + 22) + ' ' + (x + bw) + ' ' + y + 'V10" class="glass"/>' + s;
    return D.svg(W, y + 28, s, o.label);
  };

  /* ---------- rendering pages ---------- */
  function svgOf(d) { try { return typeof d.svg === 'function' ? d.svg(D) : d.svg; } catch (e) { return '<p class="note">Diagram could not be drawn: ' + E(e.message) + '</p>'; } }
  function ids() { return L.dgOrder.slice(); }
  function forTest(tid) { return ids().filter(function (k) { return (L.diagrams[k].tests || []).indexOf(tid) >= 0; }); }
  function crumb(x) { return '<div class="crumbs"><a href="#/">Home</a> / ' + x + '</div>'; }
  function tchip(k) { var t = L.tests[k]; return t ? '<a class="chip" href="#/test/' + k + '">' + E(t.title) + '</a>' : ''; }
  function card(d, full) { return '<div class="dgcard"><h3>' + E(d.title) + '</h3><div class="scroll">' + svgOf(d) + '</div>' + (d.note ? '<p class="dgnote">' + d.note + '</p>' : '') + '</div>'; }

  function view(app, id) {
    var d = L.diagrams[id]; if (!d) { app.innerHTML = '<h1>Diagram not found</h1><p><a href="#/diagrams">All diagrams</a></p>'; return; }
    var all = ids(), i = all.indexOf(id), tests = (d.tests || []).filter(function (k) { return L.tests[k]; });
    var more = {}; tests.forEach(function (k) { forTest(k).forEach(function (x) { if (x !== id) more[x] = 1; }); });
    var h = crumb('<a href="#/diagrams">Diagrams</a>') + '<h1>' + E(d.title) + '</h1><span class="dgkind">' + E(d.kind || 'Diagram') + '</span>' + card(d);
    if (tests.length) h += '<h2>Tests</h2><div class="chips">' + tests.map(tchip).join('') + '</div>';
    var mk = Object.keys(more); if (mk.length) h += '<h2>More diagrams for these tests</h2><p class="reslinks">' + mk.map(function (x) { return '<a href="#/diagram/' + x + '">' + E(L.diagrams[x].title) + '</a>'; }).join('') + '</p>';
    h += '<div class="actbar">' + (i > 0 ? '<a class="btn" href="#/diagram/' + all[i - 1] + '">&larr; Previous</a>' : '') + '<a class="btn" href="#/diagrams">All diagrams</a>' + (i < all.length - 1 ? '<a class="btn" href="#/diagram/' + all[i + 1] + '">Next &rarr;</a>' : '') + '</div>';
    app.innerHTML = h;
  }
  var CATS = { Chemistry: ['lft', 'rft', 'electrolytes', 'vitamins', 'lipids', 'cardiac-pancreatic', 'iron'], Hormones: ['thyroid', 'glucose', 'adrenal-pituitary', 'reproductive'], Serology: ['infectious-serology', 'inflammatory'], Urinalysis: ['urine-dipstick', 'urine-microscopy'], Hematology: ['cbc', 'hemolysis', 'hemostasis', 'blood-bank'], Immunology: ['immunology'], Microbiology: ['ent-cultures', 'blood-stool'], 'Lab-wide': ['collection', 'professional', 'qc-safety'] };
  function catOf(d) { var t = L.tests[(d.tests || [])[0]], s = t && t.section, r = 'Other'; Object.keys(CATS).forEach(function (c) { if (CATS[c].indexOf(s) >= 0) r = c; }); return r; }
  var filt = 'All';
  function hub(app) {
    var all = ids(), cats = ['All']; Object.keys(CATS).forEach(function (c) { if (all.some(function (k) { return catOf(L.diagrams[k]) === c; })) cats.push(c); });
    function draw() {
      var list = all.filter(function (k) { return filt === 'All' || catOf(L.diagrams[k]) === filt; });
      app.querySelector('#dglist').innerHTML = list.map(function (k) { var d = L.diagrams[k]; return '<a class="dgtile" href="#/diagram/' + k + '"><div class="th">' + svgOf(d) + '</div><b>' + E(d.title) + '</b><small>' + E(d.kind || '') + ' · ' + catOf(d) + '</small></a>'; }).join('');
      Array.prototype.forEach.call(app.querySelectorAll('#dgf button'), function (b) { b.classList.toggle('on', b.getAttribute('data-c') === filt); });
      app.querySelector('#dgn').textContent = list.length + ' diagrams';
    }
    app.innerHTML = crumb('Diagrams') + '<h1>Diagrams</h1><p class="lead">Drawings, decision trees, charts and cut-off zones for every part of the lab. Each one links to the tests it belongs to, and every test page shows its own diagrams. They switch with light and dark mode.</p><div class="dgfilters" id="dgf">' + cats.map(function (c) { return '<button data-c="' + c + '">' + c + '</button>'; }).join('') + '</div><p class="meta" id="dgn"></p><div class="grid" id="dglist"></div>';
    app.querySelector('#dgf').onclick = function (e) { var c = e.target.getAttribute('data-c'); if (c) { filt = c; draw(); } };
    draw();
  }

  /* ---------- hook into the shell: routes, test pages ---------- */
  var sh = L.shell, r0 = sh.route, a0 = sh.after;
  sh.route = function (p, app) {
    if (p[0] === 'diagrams') { app.classList.remove('hide-theory'); hub(app); return true; }
    if (p[0] === 'diagram') { app.classList.remove('hide-theory'); view(app, p[1]); return true; }
    return r0(p, app);
  };
  sh.after = function (p) {
    a0(p);
    if (p[0] === 'diagrams' || p[0] === 'diagram') document.getElementById('sw-tests').classList.add('on');
    if (p[0] === 'test' && L.tests[p[1]]) {
      var app = document.getElementById('app'), ds = forTest(p[1]); if (!ds.length || app.querySelector('.dgbox')) return;
      var box = '<div class="theory dgbox"><h2>Diagrams (' + ds.length + ')</h2>' + ds.map(function (k) { var d = L.diagrams[k]; return card(d) + '<p class="meta" style="margin:-6px 0 10px"><a href="#/diagram/' + k + '">Open full page</a></p>'; }).join('') + '</div>';
      var slot = app.querySelector('.imgslot'), anchor = slot || app.lastElementChild; if (slot) slot.insertAdjacentHTML('beforebegin', box); else app.insertAdjacentHTML('beforeend', box);
    }
  };
})();
