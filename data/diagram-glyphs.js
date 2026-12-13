/* Small drawings (100 x 64 box) used by the tile diagrams. Colours are classes, so they follow light/dark mode. */
(function () {
  var D = Lab.dg, c = D.c, e = D.e, r = D.r, p = D.p, l = D.l, poly = D.poly, dots = D.dots;
  var G = Lab.glyphs = {};
  function fan(x, y, n, len, a0, a1, cls) { var o = ''; for (var i = 0; i < n; i++) { var a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; o += l(x, y, x + len * Math.cos(a), y - len * Math.sin(a), cls); } return o; }
  function ring(cx, cy, rr, n, len, cls) { var o = ''; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n; o += l(cx + rr * Math.cos(a), cy + rr * Math.sin(a), cx + (rr + len) * Math.cos(a), cy + (rr + len) * Math.sin(a), cls); } return o; }
  function rbc(cx, cy, rr, o) { o = o || {}; return c(cx, cy, rr, 'k-' + (o.c || 'red')) + (o.pale === false ? '' : c(cx, cy, rr * (o.pale || 0.38), 'f-' + (o.pc || 'red') + '" style="opacity:.18')); }
  function pale(cx, cy, rr, k) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr * k + '" style="fill:var(--card);opacity:.85"/>'; }
  function rc(cx, cy, rr) { return c(cx, cy, rr, 'k-red') + pale(cx, cy, rr, 0.36); }

  /* ----- urine crystals ----- */
  G.caox = function () { return r(30, 8, 38, 38, 'k-blu') + l(30, 8, 68, 46, 's-blu') + l(68, 8, 30, 46, 's-blu') + r(8, 40, 14, 14, 'k-blu') + l(8, 40, 22, 54, 's-blu') + l(22, 40, 8, 54, 's-blu'); };
  G.caoxmono = function () { return e(40, 38, 20, 10, 'k-blu', -20) + e(76, 50, 12, 6, 'k-blu', 25) + e(24, 14, 8, 4, 'k-blu', 20); };
  G.uric = function () { return poly('52,6 82,32 52,58 22,32', 'k-amb') + poly('52,20 66,32 52,44 38,32', 'k-amb') + poly('20,8 32,16 20,24 8,16', 'k-amb'); };
  G.urate = function () { return dots(18, 8, 8, 6, 10, 9, 1.9, 'f-amb'); };
  G.phosphate = function () { return dots(18, 8, 8, 6, 10, 9, 1.9, 'f-gry'); };
  G.triple = function () { return poly('12,26 28,16 86,16 86,34 70,44 12,44', 'k-blu') + poly('12,26 70,26 70,44 12,44', 'k-blu') + l(70, 26, 86, 16, 's-blu') + poly('36,6 56,6 62,12 36,12', 'k-blu'); };
  G.cystine = function () { return poly('50,6 76,20 76,44 50,58 24,44 24,20', 'k-gry') + poly('50,20 64,28 64,38 50,46 36,38 36,28', 'k-gry'); };
  G.leucine = function () { return c(50, 32, 27, 'k-yel') + c(50, 32, 19, 's-yel') + c(50, 32, 11, 's-yel') + c(50, 32, 4, 's-yel') + ring(50, 32, 4, 12, 23, 's-yel" style="stroke-width:.8'); };
  G.tyrosine = function () { return fan(50, 58, 7, 54, 28, 152, 's-brn'); };
  G.cholesterol = function () { return poly('12,10 80,10 86,18 86,48 18,48 12,42', 'k-blu') + p('M12 42h6v6', 's-blu') + p('M80 10v8h6', 's-blu'); };
  G.bilirubin = function () { return l(18, 12, 24, 52, 's-amb') + l(32, 8, 38, 46, 's-amb') + l(50, 14, 52, 50, 's-amb') + l(66, 10, 62, 44, 's-amb') + l(80, 18, 78, 50, 's-amb') + c(36, 30, 3, 'f-amb'); };
  G.sulfa = function () { return fan(50, 54, 6, 42, 35, 145, 's-brn') + r(38, 52, 24, 6, 'f-brn', 2); };
  G.biurate = function () { return c(50, 32, 15, 'k-yel') + ring(50, 32, 15, 14, 11, 's-yel'); };
  G.caphos = function () { return fan(50, 32, 9, 28, 10, 190, 's-gry') + fan(50, 32, 9, 28, 190, 370, 's-gry'); };
  G.amorph = G.urate;
  /* ----- urine cells and organisms ----- */
  G.squamous = function () { return '<path d="M16 30C16 12 40 6 62 10C82 14 90 28 82 44C74 58 40 56 24 48C18 44 16 38 16 30Z" class="k-pur"/>' + c(52, 30, 5, 'f-pur') + p('M30 46Q50 38 70 46', 's-pur" style="stroke-width:1'); };
  G.rte = function () { return c(50, 32, 24, 'k-pur') + c(44, 28, 9, 'f-pur') + c(66, 20, 1.6, 'f-pur') + c(60, 44, 1.6, 'f-pur') + c(34, 46, 1.6, 'f-pur'); };
  G.ofb = function () { return c(50, 32, 26, 'k-pur') + c(40, 28, 8, 'f-pur') + c(56, 24, 5.5, 'k-yel') + c(62, 38, 5.5, 'k-yel') + c(46, 44, 5, 'k-yel') + c(36, 44, 4, 'k-yel'); };
  G.urbc = function () { return rc(24, 44, 9) + rc(48, 28, 12) + rc(74, 16, 9); };
  G.dysrbc = function () { return c(50, 34, 16, 'k-red') + pale(50, 34, 16, 0.3) + c(34, 20, 5, 'k-red') + c(66, 24, 5, 'k-red') + c(58, 52, 4.5, 'k-red'); };
  G.wbc = function () { return c(50, 32, 25, 'k-gry') + c(40, 26, 8, 'f-pur') + c(56, 22, 7, 'f-pur') + c(58, 38, 8, 'f-pur') + c(42, 42, 7, 'f-pur'); };
  G.yeast = function () { return e(22, 18, 7, 6, 'k-pur') + e(70, 20, 9, 7, 'k-pur') + e(38, 42, 11, 9, 'k-pur') + e(62, 50, 6, 5, 'k-pur') + e(84, 40, 5, 4, 'k-pur'); };
  G.hyphae = function () { return p('M10 48L38 26L56 40L88 18', 's-pur" style="stroke-width:3.5') + e(30, 12, 6, 5, 'k-pur') + e(70, 54, 7, 5, 'k-pur'); };
  G.trich = function () { return '<path d="M50 22C38 22 36 40 42 46C46 50 54 50 58 46C64 40 62 22 50 22Z" class="k-grn"/>' + c(50, 34, 4, 'f-grn') + p('M44 22Q38 10 32 12M56 22Q62 10 68 12M50 20Q50 8 50 4', 's-grn" style="stroke-width:1.1') + p('M50 50Q46 58 52 62', 's-grn" style="stroke-width:1.1'); };
  G.sperm = function () { return e(34, 30, 9, 6, 'k-pur') + p('M42 30Q56 22 66 32T92 30', 's-pur'); };
  G.mucus = function () { return p('M8 14Q28 4 48 14T88 14', 's-gry') + p('M8 32Q28 22 48 32T88 32', 's-gry') + p('M8 50Q28 40 48 50T88 50', 's-gry'); };
  G.epicast = function () { return r(10, 18, 80, 28, 'k-pur', 8) + dots(18, 27, 7, 2, 11, 10, 3.6, 'f-pur'); };
  G.broadcast = function () { return r(8, 12, 84, 40, 'k-brn', 7) + c(24, 28, 1.6, 'f-brn') + c(44, 40, 1.6, 'f-brn') + c(60, 24, 1.6, 'f-brn') + c(76, 38, 1.6, 'f-brn') + c(34, 20, 1.6, 'f-brn'); };
  G.hyaline = function () { return r(8, 20, 84, 24, 'k-gry', 10) + '<rect x="12" y="24" width="76" height="16" rx="7" style="fill:var(--card);opacity:.55"/>'; };
  G.granular = function () { return r(8, 18, 84, 28, 'k-brn', 6) + dots(14, 26, 9, 3, 9, 7, 1.7, 'f-brn'); };
  G.waxy = function () { return poly('8,20 80,20 92,26 80,32 92,38 80,44 8,44', 'k-amb') + l(30, 20, 30, 44, 's-amb" style="stroke-width:.9') + l(56, 20, 56, 44, 's-amb" style="stroke-width:.9'); };
  G.rbccast = function () { return r(8, 18, 84, 28, 'p-gry', 6) + c(22, 32, 7, 'k-red') + c(38, 30, 7, 'k-red') + c(54, 34, 7, 'k-red') + c(70, 31, 7, 'k-red'); };
  G.wbccast = function () { return r(8, 18, 84, 28, 'p-gry', 6) + c(24, 32, 8, 'k-pur') + c(44, 30, 8, 'k-pur') + c(64, 34, 8, 'k-pur') + c(78, 30, 6, 'k-pur'); };
  G.fattycast = function () { return r(8, 18, 84, 28, 'p-gry', 6) + c(20, 30, 5, 'k-yel') + c(36, 38, 5, 'k-yel') + c(50, 28, 5, 'k-yel') + c(66, 38, 5, 'k-yel') + c(80, 30, 5, 'k-yel'); };
  G.tubcast = function () { return r(8, 18, 84, 28, 'p-gry', 6) + dots(14, 26, 9, 2, 9, 11, 3.6, 'k-pur'); };
  G.casts = G.hyaline;
  G.bacteria = function () { return r(10, 12, 14, 6, 'k-gry', 3) + r(48, 8, 14, 6, 'k-gry', 3) + r(70, 30, 14, 6, 'k-gry', 3) + r(22, 36, 14, 6, 'k-gry', 3) + r(56, 50, 14, 6, 'k-gry', 3) + r(14, 54, 12, 5, 'k-gry', 3); };
  G.spermhead = G.sperm;

  /* ----- red cells ----- */
  G.rbc = function () { return rc(50, 32, 22); };
  G.microcyte = function () { return rc(50, 32, 10); };
  G.macrocyte = function () { return rc(50, 32, 30); };
  G.hypochromic = function () { return c(50, 32, 24, 'k-red') + '<circle cx="50" cy="32" r="17" style="fill:var(--card);opacity:.9"/>'; };
  G.spherocyte = function () { return c(50, 32, 16, 'f-red" style="opacity:.8'); };
  G.target = function () { return c(50, 32, 24, 'k-red') + '<circle cx="50" cy="32" r="14" style="fill:var(--card);opacity:.9"/>' + c(50, 32, 7, 'f-red'); };
  G.sickle = function () { return '<path d="M14 40C26 20 54 12 86 22C70 22 50 30 40 44C30 52 18 50 14 40Z" class="k-red"/>'; };
  G.schistocyte = function () { return poly('26,12 52,12 56,36 22,36', 'k-red') + poly('62,14 86,22 64,34', 'k-red') + c(76, 48, 4, 'k-red'); };
  G.teardrop = function () { return '<path d="M12 32C12 16 36 12 50 20L88 32L50 44C36 52 12 48 12 32Z" class="k-red"/>' + e(32, 32, 6, 3.5, 'f-red" style="opacity:.2'); };
  G.elliptocyte = function () { return e(50, 32, 36, 13, 'k-red') + e(50, 32, 16, 4.5, 'f-red" style="opacity:.2'); };
  G.ovalocyte = function () { return e(50, 32, 30, 22, 'k-red') + e(50, 32, 14, 8, 'f-red" style="opacity:.2'); };
  G.rouleaux = function () { var o = ''; for (var i = 0; i < 7; i++) o += e(14 + i * 11, 32, 7, 22, 'k-red'); return o; };
  G.hj = function () { return rc(50, 32, 22) + c(60, 22, 3.6, 'f-pur'); };
  G.stipple = function () { return rc(50, 32, 24) + c(36, 20, 1.8, 'f-pur') + c(60, 18, 1.8, 'f-pur') + c(70, 34, 1.8, 'f-pur') + c(62, 48, 1.8, 'f-pur') + c(40, 48, 1.8, 'f-pur') + c(30, 36, 1.8, 'f-pur') + c(50, 14, 1.8, 'f-pur'); };
  G.nrbc = function () { return c(50, 32, 24, 'k-pur') + c(50, 32, 14, 'f-pur" style="opacity:.9'); };
  G.retic = function () { return c(50, 32, 24, 'k-blu') + p('M36 30Q42 24 48 30T60 30M36 38Q42 32 48 38T60 38', 's-blu" style="stroke-width:1.3'); };
  G.echinocyte = function () { return c(50, 32, 17, 'k-red') + ring(50, 32, 17, 22, 8, 's-red" style="stroke-width:1.3'); };
  G.acanthocyte = function () { return c(50, 32, 16, 'k-red') + ring(50, 32, 16, 6, 11, 's-red'); };
  G.agglutination = function () { return c(36, 22, 12, 'k-red') + c(58, 18, 12, 'k-red') + c(70, 34, 12, 'k-red') + c(50, 36, 12, 'k-red') + c(32, 44, 12, 'k-red') + c(56, 52, 11, 'k-red'); };
  G.bite = function () { return '<path d="M34 8A24 24 0 1 0 70 24L58 30L60 16Z" class="k-red"/>' + c(36, 34, 5, 'f-red" style="opacity:.2'); };
  G.blister = function () { return c(50, 32, 24, 'k-red') + c(66, 26, 7, 'k-gry'); };
  G.heinz = function () { return rc(50, 32, 24) + c(36, 24, 2.6, 'f-pur') + c(60, 40, 2.6, 'f-pur') + c(40, 44, 2.6, 'f-pur'); };
  G.pappen = function () { return rc(50, 32, 24) + c(34, 26, 1.8, 'f-pur') + c(40, 22, 1.8, 'f-pur') + c(46, 20, 1.8, 'f-pur'); };
  G.cabot = function () { return rc(50, 32, 26) + '<path d="M32 40C28 24 44 16 56 22C66 28 62 42 52 44C46 46 40 40 46 34" class="s-pur" style="stroke-width:1.4"/>'; };
  G.ringform = function () { return rc(36, 32, 20) + c(32, 28, 5, 's-pur" style="stroke-width:1.6;fill:none') + c(50, 22, 2, 'f-pur') + rc(74, 42, 14) + c(72, 40, 4, 's-pur" style="stroke-width:1.5;fill:none'); };
  G.platelets = function () { return c(24, 22, 4, 'k-pur') + c(40, 44, 3, 'k-pur') + c(62, 18, 5, 'k-pur') + c(78, 40, 3.5, 'k-pur') + c(52, 32, 3, 'k-pur') + c(86, 16, 3, 'k-pur'); };
  /* ----- white cells ----- */
  G.neutrophil = function () { return c(50, 32, 27, 'k-gry') + c(40, 26, 7, 'f-pur') + c(54, 22, 7, 'f-pur') + c(60, 36, 7, 'f-pur') + c(44, 42, 6, 'f-pur') + l(40, 26, 54, 22, 's-pur" style="stroke-width:1.5') + l(54, 22, 60, 36, 's-pur" style="stroke-width:1.5'); };
  G.band = function () { return c(50, 32, 27, 'k-gry') + '<path d="M30 40C26 22 44 14 60 20C72 26 70 40 62 42" class="s-pur" style="stroke-width:7;stroke-linecap:round"/>'; };
  G.lymph = function () { return c(50, 32, 24, 'k-blu') + c(50, 32, 20, 'f-pur" style="opacity:.92') + '<path d="M62 40a24 24 0 0 1-24 8" class="s-blu" style="stroke-width:3"/>'; };
  G.mono = function () { return c(50, 32, 28, 'k-gry') + '<path d="M34 26C34 14 54 12 62 22C70 30 58 46 44 44C38 42 36 34 40 30" class="f-pur" style="opacity:.85"/>' + dots(30, 44, 3, 1, 9, 0, 1.2, 'f-gry'); };
  G.eos = function () { return c(50, 32, 27, 'k-gry') + c(40, 28, 8, 'f-pur') + c(58, 28, 8, 'f-pur') + dots(28, 40, 6, 2, 8, 8, 3, 'f-red'); };
  G.baso = function () { return c(50, 32, 27, 'k-gry') + c(52, 30, 12, 'f-pur" style="opacity:.55') + dots(30, 24, 5, 3, 9, 9, 3, 'f-pur'); };
  G.plasma = function () { return e(50, 32, 28, 23, 'k-blu', -15) + c(38, 34, 9, 'f-pur') + '<circle cx="50" cy="34" r="22" class="s-pur" style="stroke-width:.8;stroke-dasharray:2 3"/>'; };
  G.blast = function () { return c(50, 32, 26, 'k-blu') + c(50, 32, 20, 'f-pur" style="opacity:.8') + c(44, 28, 3, 'f-gry" style="opacity:.8') + c(56, 38, 3, 'f-gry" style="opacity:.8'); };
  G.smudge = function () { return '<path d="M12 40C16 18 44 10 70 18C90 24 92 44 74 50C54 58 20 56 12 40Z" class="k-pur" style="opacity:.6"/>' + p('M26 34Q48 24 76 36', 's-pur" style="stroke-width:1'); };
  G.reedsternberg = function () { return c(50, 32, 28, 'k-gry') + c(38, 32, 11, 'f-pur') + c(62, 32, 11, 'f-pur') + c(38, 32, 4, 'f-gry') + c(62, 32, 4, 'f-gry'); };
  G.hypersegmented = function () { return c(50, 32, 28, 'k-gry') + c(32, 24, 6, 'f-pur') + c(46, 16, 6, 'f-pur') + c(62, 20, 6, 'f-pur') + c(70, 34, 6, 'f-pur') + c(60, 46, 6, 'f-pur') + c(42, 44, 6, 'f-pur'); };
  /* ----- bacteria (Gram stain) ----- */
  G.gpcc = function () { var o = ''; [[40, 14], [56, 14], [32, 28], [48, 28], [64, 28], [40, 42], [56, 42], [48, 54]].forEach(function (q) { o += c(q[0], q[1], 8, 'k-pur'); }); return o; };
  G.gpcchain = function () { var o = ''; for (var i = 0; i < 8; i++) o += c(10 + i * 11, 34 + Math.sin(i * 0.9) * 8, 6.5, 'k-pur'); return o; };
  G.gpdip = function () { return c(32, 22, 7, 'k-pur') + c(48, 28, 7, 'k-pur') + c(60, 44, 7, 'k-pur') + c(74, 22, 7, 'k-pur') + c(78, 38, 7, 'k-pur'); };
  G.gndip = function () { return e(30, 28, 9, 6, 'k-pnk', 25) + e(48, 36, 9, 6, 'k-pnk', 25) + e(66, 22, 9, 6, 'k-pnk', -25) + e(80, 30, 9, 6, 'k-pnk', -25) + l(30, 28, 30, 28, 's-pnk'); };
  G.gnrod = function () { return r(14, 14, 28, 9, 'k-pnk', 4) + r(54, 24, 28, 9, 'k-pnk', 4) + r(20, 42, 28, 9, 'k-pnk', 4); };
  G.gprod = function () { return r(10, 12, 40, 11, 'k-pur', 2) + r(48, 28, 40, 11, 'k-pur', 2) + r(14, 46, 34, 11, 'k-pur', 2); };
  G.coccobac = function () { return e(24, 22, 7, 5, 'k-pnk') + e(56, 16, 7, 5, 'k-pnk') + e(40, 38, 7, 5, 'k-pnk') + e(72, 36, 7, 5, 'k-pnk') + e(54, 54, 7, 5, 'k-pnk'); };
  G.curved = function () { return p('M14 26Q30 6 46 22', 's-pnk" style="stroke-width:4') + p('M54 22Q70 6 86 26', 's-pnk" style="stroke-width:4') + p('M30 50Q50 62 70 48', 's-pnk" style="stroke-width:4'); };
  G.spiral = function () { return p('M8 32q6-12 12 0t12 0t12 0t12 0t12 0t12 0t12 0', 's-pnk" style="stroke-width:2'); };
  G.gull = function () { return p('M10 36q8-14 18 0t18 0t18 0t18 0', 's-pnk" style="stroke-width:3.5'); };
  G.bacilli = G.gprod; G.cocci = G.gpcc;
  G.pmngn = function () { return c(50, 32, 28, 'k-gry') + c(40, 24, 8, 'f-pur') + c(60, 26, 8, 'f-pur') + c(50, 42, 8, 'f-pur') + e(40, 36, 8, 4.5, 'k-pnk', 30) + e(58, 40, 8, 4.5, 'k-pnk', -30); };
  G.pmn = function () { return c(50, 32, 28, 'k-gry') + c(40, 24, 8, 'f-pur') + c(60, 26, 8, 'f-pur') + c(50, 42, 8, 'f-pur'); };
  G.sqgram = function () { return G.squamous() + e(34, 36, 6, 3.5, 'k-pnk') + e(66, 28, 6, 3.5, 'k-pnk'); };
  /* ----- misc: immunity, parasites ----- */
  G.igg = function () { return r(46, 32, 8, 28, 'f-pur', 3) + p('M50 34L28 14M50 34L72 14', 's-pur" style="stroke-width:7') + p('M50 34L28 14M50 34L72 14', 's-amb" style="stroke-width:2.5'); };
  G.igm = function () { var o = ''; for (var k = 0; k < 5; k++) { var a = (k - 2) * 28, x = 50 + Math.sin(a * Math.PI / 180) * 4; o += '<g transform="rotate(' + a + ' 50 34)"><rect x="48" y="34" width="4" height="22" class="f-pur"/><path d="M50 34L36 18M50 34L64 18" class="s-pur" style="stroke-width:4"/></g>'; } return o + c(50, 40, 5, 'k-teal'); };
  G.antigen = function () { return c(50, 32, 20, 'k-red') + '<path d="M50 12v-8M50 12l-5-6M50 12l5-6M30 24l-8-4M70 24l8-4M32 46l-6 6M68 46l6 6" class="s-blu"/>'; };
  G.malaria = G.ringform; G.pmn2 = G.pmn;
  G.hemoglobin = function () { return c(36, 20, 11, 'k-red') + c(64, 20, 11, 'k-blu') + c(36, 46, 11, 'k-blu') + c(64, 46, 11, 'k-red') + c(50, 33, 4, 'f-red'); };
  G.fat = function () { return c(30, 22, 8, 'k-yel') + c(54, 40, 10, 'k-yel') + c(72, 18, 6, 'k-yel') + c(20, 48, 5, 'k-yel'); };
})();
