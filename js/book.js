/* Book reader: the textbook PDF, full screen, inside the app.
   Route: #/book (resume) or #/book/<pdf page>.  Needs book/pdf.min.mjs (PDF.js) and the PDF. */
(function () {
  'use strict';
  var L = window.Lab || (window.Lab = {});
  function abs(p) { return new URL(p, document.baseURI).href; }
  var OFF = 13, TOTAL = 870, GAP = 6, MAXW = 1280, KEY = 'labprep.book', HINT = 'labprep.bookhint';
  var ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii'];
  /* pg = PDF page where the chapter opens (keep in step with book/book-map.json) */
  var CH = [
    { n: 1, t: 'Specimens, Quality and Laboratory Practice', pg: 14 },
    { n: 2, t: 'Hematology', pg: 105 },
    { n: 3, t: 'Immunology', pg: 222 },
    { n: 4, t: 'Serology', pg: 247 },
    { n: 5, t: 'Chemistry', pg: 332 },
    { n: 6, t: 'Endocrinology', pg: 605 },
    { n: 7, t: 'Urinalysis', pg: 758 },
    { n: 8, t: 'Microbiology', pg: 827 }
  ];
  var DOUBLE = 320; /* ms to wait for a second tap on a test title */

  function store(v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(KEY) || '{}'); localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { return {}; } }
  function label(n) { return n <= OFF ? ROMAN[n - 1] : String(n - OFF); }
  function chapterOf(n) { var c = null; CH.forEach(function (x) { if (n >= x.pg) c = x; }); return c; }
  function where(n) {
    if (n === 1) return { k: 'Book', t: 'Lab Interview Prep' };
    if (n === 2) return { k: 'Book', t: 'Contents' };
    if (n === 3) return { k: 'Book', t: 'How to Use This Book' };
    if (n < 14) return { k: 'Book', t: 'Detailed Contents' };
    var c = chapterOf(n); return { k: 'Chapter ' + c.n, t: c.t };
  }
  L.bookInfo = function () { var s = store(); return s.page > 13 ? 'Continue at page ' + label(s.page) + ' · ' + where(s.page).t : 'The full textbook · ' + (TOTAL - OFF) + ' pages · day and night'; };

  var root, scrollEl, pagesEl, topEl, pillEl, backEl, toastEl, msgEl, drawerEl, goInput, zoomLbl, pgLbl, crumbK, crumbT, themeBtn;
  var map = null, tapTimer = 0, tapEl = null, flashAt = null, retTop = 0,
    doc = null, loading = null, pdfjs = null, ratio = 1.4144, W = 0, H = 0, pitch = 0, zoom = 1, cur = 1, io = null;
  var R = {}, queue = [], active = 0, barsTimer = 0, saveTimer = 0, raf = 0, retPage = 0, backTimer = 0, drawerOpen = false, isOpen = false, lastHash = '#/', built = false, wantPage = 0;

  /* ---------- DOM ---------- */
  function build() {
    if (built) return; built = true;
    root = document.createElement('div'); root.id = 'book';
    var ic = function (d) { return '<svg class="ic" viewBox="0 0 24 24">' + d + '</svg>'; };
    root.innerHTML =
      '<div id="bk-scroll" tabindex="-1"><div id="bk-pages"></div></div><div id="bk-msg"></div>' +
      '<div id="bk-top" class="bk-bar"><button class="icon" id="bk-menu" aria-label="Menu: chapters and contents">' + ic('<path d="M4 6h16M4 12h16M4 18h16"/>') + '</button>' +
      '<button id="bk-crumb" title="Back to the table of contents"><small></small><b></b></button><button class="icon" id="bk-theme" aria-label="Switch day or night mode"></button></div>' +
      '<div id="bk-pill" class="bk-bar"><button id="bk-prev" aria-label="Previous page">&lsaquo;</button><span id="bk-pg"></span><button id="bk-next" aria-label="Next page">&rsaquo;</button></div>' +
      '<button id="bk-back" class="btn"></button><div id="bk-toast"></div><div id="bk-scrim"></div>' +
      '<aside id="bk-drawer" aria-label="Book menu"><div class="bk-dh"><b>Contents</b><button class="icon" id="bk-close" aria-label="Close menu">&#10005;</button></div>' +
      '<button class="btn bk-exit" id="bk-exit">' + ic('<path d="M15 18l-6-6 6-6"/>') + 'Back to Lab Prep</button>' +
      '<button class="btn bk-home" id="bk-toc">' + ic('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M6.5 17v4H20"/>') + 'Table of contents page</button>' +
      '<button class="btn bk-exit" id="bk-dl" style="margin-top:8px">' + ic('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>') + '<span>Download PDF (about 10 MB)</span></button>' +
      '<div class="bk-sh">Chapters</div><div id="bk-chs"></div>' +
      '<div class="bk-sh">Quick jump</div><div class="bk-chips"><button data-go="1">Cover</button><button data-go="3">How to use</button><button data-go="4">Detailed contents</button></div>' +
      '<div class="bk-sh">Go to page</div><div class="bk-go"><input id="bk-goin" type="number" inputmode="numeric" min="1" max="' + (TOTAL - OFF) + '" placeholder="1 to ' + (TOTAL - OFF) + '" aria-label="Page number"><button class="btn" id="bk-gob">Go</button></div>' +
      '<div class="bk-sh">Zoom</div><div class="bk-zoom"><button class="btn" id="bk-zo" aria-label="Zoom out">&minus;</button><span id="bk-zl">100%</span><button class="btn" id="bk-zi" aria-label="Zoom in">+</button></div>' +
      '<p class="bk-note">Tap the page to show or hide the controls. Tap a section title to go to its chapter list, and a chapter title to go to the Detailed Contents. Tap a contents line to jump there.  Keys: &uarr; &darr; scroll, &larr; &rarr; previous or next page, Esc controls.</p></aside>';
    document.body.appendChild(root);
    var q = function (id) { return root.querySelector('#' + id); };
    scrollEl = q('bk-scroll'); pagesEl = q('bk-pages'); topEl = q('bk-top'); pillEl = q('bk-pill'); backEl = q('bk-back'); toastEl = q('bk-toast'); msgEl = q('bk-msg');
    drawerEl = q('bk-drawer'); goInput = q('bk-goin'); zoomLbl = q('bk-zl'); pgLbl = q('bk-pg'); themeBtn = q('bk-theme');
    crumbK = root.querySelector('#bk-crumb small'); crumbT = root.querySelector('#bk-crumb b');
    var frag = document.createDocumentFragment();
    for (var i = 1; i <= TOTAL; i++) { var d = document.createElement('div'); d.className = 'bk-pg'; d.dataset.n = i; frag.appendChild(d); }
    pagesEl.appendChild(frag);
    var chs = '';
    CH.forEach(function (c) { chs += '<button class="bk-ch" data-go="' + c.pg + '" data-ch="' + c.n + '"><span class="n">' + c.n + '</span><span class="t">' + c.t + '</span><span class="p">' + label(c.pg) + '</span></button>'; });
    q('bk-chs').innerHTML = chs;
    bind();
    q('bk-dl').addEventListener('click', download);
    syncTheme(); new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  /* fetch first, so the saved copy is used when offline (a plain download link skips the service worker) */
  function download() {
    var b = this, t = b.querySelector('span'), was = t.textContent;
    b.disabled = true; t.textContent = 'Preparing the PDF\u2026';
    var done = function () { b.disabled = false; t.textContent = was; };
    fetch(abs('book/LabPrep_Textbook.pdf')).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (blob) {
      var a = document.createElement('a'), u = URL.createObjectURL(blob);
      a.href = u; a.download = 'LabPrep_Textbook.pdf'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000); done();
    }).catch(function () { done(); toast('Download failed. Connect to the internet and try again.'); });
  }
  function syncTheme() { var b = document.getElementById('btn-theme'); if (b && themeBtn) themeBtn.textContent = b.textContent; }

  /* ---------- events ---------- */
  function bind() {
    scrollEl.addEventListener('click', function (e) {
      var h = e.target.closest && e.target.closest('.bk-hot');
      if (!h) { cancelTap(); toggleBars(); return; }
      e.preventDefault();
      jump(+h.dataset.go, +h.dataset.y);
    });
    scrollEl.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    root.querySelector('#bk-menu').onclick = function (e) { e.stopPropagation(); openDrawer(); };
    root.querySelector('#bk-crumb').onclick = function () { if (cur !== 2) jump(2); };
    themeBtn.onclick = function () { var b = document.getElementById('btn-theme'); if (b) b.click(); resetBarsTimer(); };
    root.querySelector('#bk-prev').onclick = function () { goTo(cur - 1, true); resetBarsTimer(); };
    root.querySelector('#bk-next').onclick = function () { goTo(cur + 1, true); resetBarsTimer(); };
    pgLbl.onclick = function () { openDrawer(true); };
    backEl.onclick = function () { var p = retPage, t = retTop; hideBack(); if (p) scrollEl.scrollTop = t * pitch; };
    root.querySelector('#bk-scrim').onclick = function () { closeDrawer(); };
    root.querySelector('#bk-close').onclick = function () { closeDrawer(); };
    root.querySelector('#bk-exit').onclick = exit;
    root.querySelector('#bk-toc').onclick = function () { closeDrawer(true); jump(2); };
    drawerEl.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) { closeDrawer(true); jump(+b.dataset.go); } });
    var go = function () { var v = parseInt(goInput.value, 10); if (v >= 1 && v <= TOTAL - OFF) { closeDrawer(true); jump(v + OFF); goInput.value = ''; goInput.blur(); } else toast('Enter a page from 1 to ' + (TOTAL - OFF)); };
    root.querySelector('#bk-gob').onclick = go;
    goInput.onkeydown = function (e) { if (e.key === 'Enter') go(); e.stopPropagation(); if (e.key === 'Escape') closeDrawer(); };
    root.querySelector('#bk-zo').onclick = function () { setZoom(zoom - 0.25); };
    root.querySelector('#bk-zi').onclick = function () { setZoom(zoom + 0.25); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', function () { if (isOpen) { clearTimeout(bind.rt); bind.rt = setTimeout(function () { layout(true); }, 150); } });
    window.addEventListener('popstate', function () { if (drawerOpen && !(history.state && history.state.bkd)) closeDrawer(true, true); });
  }
  function cancelTap() { clearTimeout(tapTimer); tapTimer = 0; tapEl = null; }
  function onKey(e) {
    if (!isOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (drawerOpen && k !== 'Escape' && k !== 'm') return;
    var used = true;
    if (k === 'ArrowDown') scrollEl.scrollBy(0, 90);
    else if (k === 'ArrowUp') scrollEl.scrollBy(0, -90);
    else if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) goTo(cur + 1, true);
    else if (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) goTo(cur - 1, true);
    else if (k === 'Home') goTo(1, true);
    else if (k === 'End') goTo(TOTAL, true);
    else if (k === 'Escape') { if (drawerOpen) closeDrawer(); else toggleBars(); }
    else if (k === 'm' || k === 'M') { drawerOpen ? closeDrawer() : openDrawer(); }
    else if (k === '+' || k === '=') setZoom(zoom + 0.25);
    else if (k === '-' || k === '_') setZoom(zoom - 0.25);
    else if (k === '0') setZoom(1);
    else used = false;
    if (used) { e.preventDefault(); if (k !== 'Escape' && k !== 'm' && k !== 'M') resetBarsTimer(true); }
  }

  /* ---------- bars, drawer, toasts ---------- */
  function showBars() { topEl.classList.remove('hide'); pillEl.classList.remove('hide'); resetBarsTimer(); }
  function hideBars() { clearTimeout(barsTimer); if (drawerOpen) return; topEl.classList.add('hide'); pillEl.classList.add('hide'); }
  function toggleBars() { if (drawerOpen) return; if (topEl.classList.contains('hide')) showBars(); else hideBars(); }
  function resetBarsTimer(onlyIfShown) { clearTimeout(barsTimer); if (onlyIfShown && topEl.classList.contains('hide')) return; barsTimer = setTimeout(hideBars, 3200); }
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove('on'); }, 3600); }
  function openDrawer(focus) {
    if (drawerOpen) return; drawerOpen = true; clearTimeout(barsTimer); root.classList.add('dopen');
    try { history.pushState({ bkd: 1 }, ''); } catch (e) { /* ignore */ }
    var c = chapterOf(cur); [].forEach.call(root.querySelectorAll('.bk-ch'), function (b) { b.classList.toggle('cur', !!c && +b.dataset.ch === c.n); });
    if (focus) setTimeout(function () { goInput.focus(); }, 260);
  }
  function closeDrawer(silent, fromPop) {
    if (!drawerOpen) return; drawerOpen = false; root.classList.remove('dopen');
    if (!fromPop && history.state && history.state.bkd) { try { history.back(); } catch (e) { /* ignore */ } }
    if (!silent) resetBarsTimer(); else hideBars();
  }
  function showBack(p) { retPage = p; retTop = pitch ? scrollEl.scrollTop / pitch : p - 1; backEl.innerHTML = '&#8617; Back to page ' + label(p); backEl.classList.add('on'); clearTimeout(backTimer); backTimer = setTimeout(hideBack, 9000); }
  function hideBack() { backEl.classList.remove('on'); retPage = 0; clearTimeout(backTimer); }
  function exit() { drawerOpen = false; root.classList.remove('dopen'); var h = lastHash && lastHash.indexOf('#/book') !== 0 ? lastHash : '#/'; location.hash = h; }

  /* ---------- layout and navigation ---------- */
  function layout(keep) {
    var vw = scrollEl.clientWidth || window.innerWidth;
    var page = keep ? cur : (wantPage || cur), frac = 0;
    if (keep && pitch) frac = (scrollEl.scrollTop - (cur - 1) * pitch) / pitch;
    W = Math.round(Math.min(vw, MAXW) * zoom); H = Math.round(W * ratio); pitch = H + GAP;
    pagesEl.style.setProperty('--w', W + 'px'); pagesEl.style.setProperty('--h', H + 'px');
    zoomLbl.textContent = Math.round(zoom * 100) + '%';
    resetRender();
    scrollEl.scrollTop = (page - 1) * pitch + frac * pitch;
    onScroll();
  }
  function setZoom(z) { z = Math.max(0.75, Math.min(2.5, Math.round(z * 4) / 4)); if (z === zoom) return; zoom = z; layout(true); var s = store(); s.zoom = zoom; store(s); }
  function goTo(n, smooth) {
    n = Math.max(1, Math.min(TOTAL, n)); var y = (n - 1) * pitch;
    if (smooth && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) scrollEl.scrollTo({ top: y, behavior: 'smooth' }); else scrollEl.scrollTop = y;
  }
  /* page n, optionally at height y (0 = top of the page, 1 = bottom) with that line flashed */
  function jump(n, y) {
    var from = cur;
    if (y === undefined || isNaN(y)) { if (n === cur) return; showBack(from); hideBars(); goTo(n, false); return; }
    showBack(from); hideBars();
    n = Math.max(1, Math.min(TOTAL, n));
    var pe = pagesEl.children[n - 1], base = pe ? pe.offsetTop : (n - 1) * pitch, ph = pe ? pe.offsetHeight : H;
    scrollEl.scrollTop = base + (y > 0 ? y * ph - 6 : 0);
    flashAt = y > 0 ? { n: n, y: y, until: Date.now() + 2200 } : null;
    flash();
  }
  function flash() {
    if (!flashAt || Date.now() > flashAt.until) return;
    var el = pagesEl.children[flashAt.n - 1]; if (!el) return;
    var old = el.querySelector('.bk-flash'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'bk-flash'; d.style.top = (flashAt.y * 100 + 0.25) + '%'; el.appendChild(d);
    setTimeout(function () { d.remove(); }, Math.max(300, flashAt.until - Date.now()));
  }
  function onScroll() {
    raf = 0; if (!pitch) return;
    var off = Math.min(scrollEl.clientHeight * 0.4, pitch * 0.45), n = Math.floor((scrollEl.scrollTop + off) / pitch) + 1; n = Math.max(1, Math.min(TOTAL, n));
    if (n !== cur || !pgLbl.innerHTML) { cur = n; paint(); }
    clearTimeout(saveTimer); saveTimer = setTimeout(function () { var s = store(); s.page = cur; s.zoom = zoom; store(s); }, 500);
  }
  function paint() {
    var w = where(cur); crumbK.textContent = w.k; crumbT.textContent = w.t;
    pgLbl.innerHTML = cur <= OFF ? '<b>' + label(cur) + '</b>' : '<b>' + label(cur) + '</b> / ' + (TOTAL - OFF);
    var c = chapterOf(cur);
    [].forEach.call(root.querySelectorAll('.bk-ch'), function (b) { b.classList.toggle('cur', !!c && +b.dataset.ch === c.n); });
  }

  /* ---------- rendering (only pages near the screen are drawn) ---------- */
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var n = +e.target.dataset.n; if (e.isIntersecting) want(n); else drop(n); });
    }, { root: scrollEl, rootMargin: '150% 0px 150% 0px' });
    [].forEach.call(pagesEl.children, function (el) { io.observe(el); });
  }
  function resetRender() { queue = []; Object.keys(R).forEach(function (k) { drop(+k); }); if (doc) observe(); }
  function want(n) { if (R[n] || !doc) return; R[n] = { n: n }; queue.push(n); pump(); }
  function drop(n) {
    var st = R[n]; if (!st) return; st.dropped = true; if (st.task) { try { st.task.cancel(); } catch (e) { /* ignore */ } }
    var el = pagesEl.children[n - 1]; if (el) el.innerHTML = ''; delete R[n];
  }
  function pump() {
    while (active < 2 && queue.length) {
      queue.sort(function (a, b) { return Math.abs(a - cur) - Math.abs(b - cur); });
      var n = queue.shift(); if (!R[n] || R[n].started) continue; draw(n);
    }
  }
  function draw(n) {
    var st = R[n]; st.started = true; active++;
    var scaleW = W;
    doc.getPage(n).then(function (page) {
      if (st.dropped) return;
      var v1 = page.getViewport({ scale: 1 }), s = scaleW / v1.width, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var vp = page.getViewport({ scale: s * dpr }), c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      st.task = page.render({ canvasContext: c.getContext('2d'), viewport: vp });
      return st.task.promise.then(function () {
        if (st.dropped) return;
        var el = pagesEl.children[n - 1]; el.innerHTML = ''; el.appendChild(c);
        hotspots(el, n); if (flashAt && flashAt.n === n) flash();
      });
    }).catch(function (e) { if (!e || e.name !== 'RenderingCancelledException') { if (window.console) console.warn('Book page ' + n, e); delete R[n]; } })
      .then(function () { active--; pump(); });
  }

  /* Invisible tap areas, taken from book/book-map.json (positions are fractions of the page).
     Row: [x0, y0, x1, y1, page, y, test id, kind]. kind: 'c' contents line or link, 't' title, 'h' running header. */
  function hotspots(el, n) {
    var rows = (map && map.pages[n]) || [], html = '';
    rows.forEach(function (r) {
      var test = r[6] || '', kind = r[7] || '';
      var tip = kind === 't' ? 'Back to the contents list' : kind === 'h' ? 'Back to the table of contents' : 'Go to page ' + label(r[4]);
      html += '<a class="bk-hot" role="link" tabindex="-1" data-go="' + r[4] + '"' + (kind === 'h' ? '' : ' data-y="' + r[5] + '"')  +
        ' title="' + tip + '" style="left:' + (r[0] * 100) + '%;top:' + (r[1] * 100) + '%;width:' + ((r[2] - r[0]) * 100) + '%;height:' + ((r[3] - r[1]) * 100) + '%"></a>';
    });
    if (html) el.insertAdjacentHTML('beforeend', html);
  }

  /* ---------- loading the PDF ---------- */
  function msg(h, err) { msgEl.className = err ? 'err' : ''; msgEl.innerHTML = h ? '<div>' + h + '</div>' : ''; msgEl.style.display = h ? '' : 'none'; }
  function load() {
    if (doc) return Promise.resolve(doc);
    if (loading) return loading;
    msg('<b>Opening the book&hellip;</b><br><span id="bk-pct">First time only: loading 9 MB</span>');
    loading = import(abs('book/pdf.min.mjs')).then(function (mod) {
      pdfjs = mod; pdfjs.GlobalWorkerOptions.workerSrc = abs('book/pdf.worker.min.mjs');
      var task = pdfjs.getDocument({ url: abs('book/LabPrep_Textbook.pdf'), disableRange: true, disableStream: true });
      task.onProgress = function (p) { var e = document.getElementById('bk-pct'); if (e && p.total) e.textContent = Math.round(p.loaded / p.total * 100) + '%'; };
      return Promise.all([task.promise, fetch(abs('book/book-map.json')).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })]);
    }).then(function (res) {
      var d = res[0]; map = res[1];
      doc = d; return d.getPage(1);
    }).then(function (p) {
      var v = p.getViewport({ scale: 1 }); ratio = v.height / v.width; msg('');
      return doc;
    }).catch(function (e) {
      loading = null; if (window.console) console.error('Book', e);
      msg('<b>The book could not be opened.</b><br>It needs the app to be opened from its web link (not as a local file). <br><br><a href="book/LabPrep_Textbook.pdf" target="_blank" rel="noopener">Open the PDF directly</a>', true);
      throw e;
    });
    return loading;
  }

  /* ---------- open / close (called from the router) ---------- */
  function open(arg) {
    build(); var s = store();
    var n = parseInt(arg, 10); if (!(n >= 1 && n <= TOTAL)) n = (s.page >= 1 && s.page <= TOTAL) ? s.page : 1;
    if (s.zoom) zoom = s.zoom;
    if (!isOpen) {
      isOpen = true; document.body.classList.add('bk-open'); wantPage = n; cur = n;
      layout(false); paint(); showBars();
      load().then(function () { layout(true); if (!localStorage.getItem(HINT)) { toast('Tap a title to go back to the contents. '); try { localStorage.setItem(HINT, '1'); } catch (e) { /* ignore */ } } }).catch(function () { });
      scrollEl.focus({ preventScroll: true });
    } else if (arg) { goTo(n, false); }
  }
  function close() {
    if (!isOpen) return; isOpen = false; document.body.classList.remove('bk-open');
    clearTimeout(barsTimer); cancelTap(); flashAt = null; queue = []; Object.keys(R).forEach(function (k) { drop(+k); }); if (io) io.disconnect();
    drawerOpen = false; root.classList.remove('dopen'); hideBack();
  }

  /* ---------- router hooks ---------- */
  function hook() {
    var S = L.shell; if (!S) return;
    var r0 = S.route, a0 = S.after;
    S.route = function (p, app) { if (p[0] === 'book') { open(p[1]); return true; } if (isOpen) close(); lastHash = location.hash || '#/'; return r0(p, app); };
    S.after = function (p) {
      var b = p[0] === 'book', t = document.getElementById('sw-tests'), g = document.getElementById('sw-guide'), k = document.getElementById('sw-book');
      if (b) { if (t) t.classList.remove('on'); if (g) g.classList.remove('on'); }
      else { var tt = location.hash || '#/'; lastHash = tt; }
      if (k) k.classList.toggle('on', b);
      if (!b) a0(p);
    };
  }
  hook();
})();
