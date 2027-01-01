/* International-track labs (IB, Pearson, SAT). Vanilla JS, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
      readout = L.readout, fmt = L.fmt, line = L.line, clamp = L.clamp, labs = L.labs;
  var TWO_PI = 2 * Math.PI;
  var NOTEN = L.lang === 'en';
  /* _(en, fr): string of the current language (mg falls back to English) */
  function _(en, fr) { return L.t({ en: en, fr: fr }); }
  /* FT(en, fr, v0, v1, ...): same, with {0}, {1}… replaced by the values */
  function FT(en, fr) {
    var args = arguments;
    return _(en, fr).replace(/\{(\d+)\}/g, function (m, i) { return args[+i + 2]; });
  }
  /* (x, y) in English, (x ; y) when the decimal separator is a comma */
  function pair(x, y) { return '(' + x + (NOTEN ? ', ' : ' ; ') + y + ')'; }
  var SEP = NOTEN ? ', ' : ' ; ';

  /* ---------- helpers ---------- */
  function txt(svg, s, x, y, anchor) {
    var e = svgEl('text', { x: x, y: y, 'class': 'lbl', 'text-anchor': anchor || 'middle', style: 'font-size:10px' }, svg);
    e.textContent = s; return e;
  }
  /* Coordinate plane: returns mapping functions. c = {W,H,x0,x1,y0,y1,dx,dy,l,r,t,b} */
  function plane(svg, c) {
    var l = c.l === undefined ? 24 : c.l, r = c.r === undefined ? 10 : c.r, t = c.t === undefined ? 10 : c.t, b = c.b === undefined ? 22 : c.b;
    var sx = (c.W - l - r) / (c.x1 - c.x0), sy = (c.H - t - b) / (c.y1 - c.y0);
    function X(x) { return l + (x - c.x0) * sx; }
    function Y(y) { return c.H - b - (y - c.y0) * sy; }
    var v, k;
    for (v = Math.ceil(c.x0 / c.dx - 1e-9) * c.dx; v <= c.x1 + 1e-9; v += c.dx) {
      line(svg, X(v), t, X(v), c.H - b, Math.abs(v) < 1e-9 ? 'axis' : 'grid');
      if (Math.abs(v) > 1e-9 || c.zeroLbl) txt(svg, fmt(v, 2), X(v), c.H - b + 13);
    }
    for (v = Math.ceil(c.y0 / c.dy - 1e-9) * c.dy; v <= c.y1 + 1e-9; v += c.dy) {
      line(svg, l, Y(v), c.W - r, Y(v), Math.abs(v) < 1e-9 ? 'axis' : 'grid');
      if (Math.abs(v) > 1e-9 || c.zeroLbl) txt(svg, fmt(v, 2), l - 4, Y(v) + 3, 'end');
    }
    k = { X: X, Y: Y, sx: sx, sy: sy, inv: function (px, py) { return [c.x0 + (px - l) / sx, c.y0 + (c.H - b - py) / sy]; } };
    return k;
  }
  /* path of y = f(x) on [a,b]; breaks at non-finite or very large values */
  function pathOf(P, f, a, b, n, ylim) {
    var d = '', pen = false, i, x, y;
    ylim = ylim || 1e3;
    for (i = 0; i <= n; i++) {
      x = a + (b - a) * i / n; y = f(x);
      if (!isFinite(y) || Math.abs(y) > ylim) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + P.X(x).toFixed(1) + ' ' + P.Y(y).toFixed(1); pen = true;
    }
    return d;
  }
  function R(x, d) { return fmt(x, d === undefined ? 2 : d); }
  function erf(x) { /* Abramowitz–Stegun 7.1.26, |error| < 1.5e-7 */
    var s = x < 0 ? -1 : 1, t; x = Math.abs(x); t = 1 / (1 + 0.3275911 * x);
    return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x));
  }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
  function setSlider(s, v) { s.input.value = v; s.out.textContent = fmt(+v); }
  function signed(v, d) { var q = Math.pow(10, d === undefined ? 2 : d); v = Math.round(v * q) / q; return (v < 0 ? '− ' : '+ ') + R(Math.abs(v), d); }

  /* ---------- 1. transformations of graphs ---------- */
  labs['intl-transform'] = function (root) {
    var F = {
      'x²': function (x) { return x * x; },
      '|x|': Math.abs,
      'x³': function (x) { return x * x * x; },
      'sin': Math.sin
    };
    var st = { fn: 'x²', a: 1, b: 1, h: 0, k: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'tr-fn' }, wrap, 'f(x) =');
    var sel = html('select', { id: 'tr-fn' }, wrap);
    Object.keys(F).forEach(function (k) { html('option', { value: k }, sel, k === 'sin' ? _('sin x (x in radians)', 'sin x (x en radians)') : k); });
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var svg = frame(root, 400, 300, _('Graph of y = a f(b(x − h)) + k compared with y = f(x)', 'Graphe de y = a f(b(x − h)) + k comparé à celui de y = f(x)'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -6, x1: 6, y0: -6, y1: 6, dx: 1, dy: 1 });
    var ref = svgEl('path', { 'class': 'dash', fill: 'none' }, svg);
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var mark = svgEl('circle', { r: 5, 'class': 'pt' }, svg);
    function update() {
      var f = F[st.fn], a = st.a, b = st.b, h = st.h, k = st.k;
      ref.setAttribute('d', pathOf(P, f, -6, 6, 240, 50));
      cur.setAttribute('d', pathOf(P, function (x) { return a * f(b * (x - h)) + k; }, -6, 6, 480, 50));
      /* image of the point (0, f(0)) of the parent graph: (h, a f(0) + k) */
      var mx = h, my = a * f(0) + k;
      mark.setAttribute('cx', P.X(mx)); mark.setAttribute('cy', P.Y(my));
      var s = 'y = ' + R(a) + ' f(' + R(b) + '(x ' + signed(-h, 2).replace('+ ', '+ ').replace('− ', '− ') + ')) ' + signed(k, 2) + '. ';
      s += FT('Dashed: y = f(x). The orange point is the image of (0, f(0)) = (0, {0}) → ({1}, {2}). ', 'Pointillés : y = f(x). Le point orange est l’image de (0 ; f(0)) = (0 ; {0}) → ({1} ; {2}). ', R(f(0)), R(mx), R(my));
      s += _('Vertical stretch factor ', 'Facteur d’étirement vertical ') + R(Math.abs(a)) + (a < 0 ? _(' with reflection in the x-axis', ' avec symétrie par rapport à l’axe des x') : '') + '; ';
      s += b === 0 ? _('b = 0 gives a constant function.', 'b = 0 donne une fonction constante.') : _('horizontal stretch factor ', 'facteur d’étirement horizontal ') + R(1 / Math.abs(b), 3) + (b < 0 ? _(' with reflection in the y-axis', ' avec symétrie par rapport à l’axe des y') : '') + _('; translation ', '; translation de vecteur ') + pair(R(h), R(k)) + '.';
      out.textContent = s;
    }
    slider(ctl, 'a', -3, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -3, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'h', -4, 4, 0.5, st.h, function (v) { st.h = v; update(); });
    slider(ctl, 'k', -4, 4, 0.5, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---------- 2. two lines: linear system ---------- */
  labs['intl-linsys'] = function (root) {
    var st = { m1: 1, c1: 1, m2: -1, c2: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Two straight lines and their intersection', 'Deux droites et leur point d’intersection'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -6, x1: 6, y0: -8, y1: 8, dx: 1, dy: 2 });
    var l1 = line(svg, 0, 0, 0, 0, 'curve'), l2 = line(svg, 0, 0, 0, 0, 'seg');
    l1.setAttribute('stroke-width', 3); l2.setAttribute('stroke-width', 3);
    var pt = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function seg(e, m, c) {
      e.setAttribute('x1', P.X(-6)); e.setAttribute('y1', P.Y(m * -6 + c));
      e.setAttribute('x2', P.X(6)); e.setAttribute('y2', P.Y(m * 6 + c));
    }
    function eq(m, c) { return 'y = ' + R(m) + 'x ' + signed(c); }
    function update() {
      seg(l1, st.m1, st.c1); seg(l2, st.m2, st.c2);
      var s = _('Blue: ', 'Bleu : ') + eq(st.m1, st.c1) + _('. Orange: ', '. Orange : ') + eq(st.m2, st.c2) + '. ';
      if (st.m1 === st.m2) {
        pt.setAttribute('cx', -99);
        s += st.c1 === st.c2 ? _('Same line: infinitely many solutions.', 'Droites confondues : une infinité de solutions.') : _('Parallel lines (same gradient, different intercepts): no solution.', 'Droites parallèles (même pente, ordonnées à l’origine différentes) : aucune solution.');
      } else {
        var x = (st.c2 - st.c1) / (st.m1 - st.m2), y = st.m1 * x + st.c1;
        var inside = Math.abs(x) <= 6 && Math.abs(y) <= 8;
        pt.setAttribute('cx', inside ? P.X(x) : -99); pt.setAttribute('cy', P.Y(y));
        s += _('Exactly one solution: ', 'Une seule solution : ') + pair(R(x, 3), R(y, 3)) + (inside ? '.' : _(' (outside the window).', ' (hors de la fenêtre).'));
      }
      out.textContent = s;
    }
    slider(ctl, 'm₁', -4, 4, 0.5, st.m1, function (v) { st.m1 = v; update(); });
    slider(ctl, 'c₁', -6, 6, 0.5, st.c1, function (v) { st.c1 = v; update(); });
    slider(ctl, 'm₂', -4, 4, 0.5, st.m2, function (v) { st.m2 = v; update(); });
    slider(ctl, 'c₂', -6, 6, 0.5, st.c2, function (v) { st.c2 = v; update(); });
    update();
  };

  /* ---------- 3. exponential y = a b^x ---------- */
  labs['intl-exp'] = function (root) {
    var st = { a: 1, b: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Exponential graph y = a × b^x', 'Graphe exponentiel y = a × b^x'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -3, x1: 5, y0: 0, y1: 16, dx: 1, dy: 2, zeroLbl: true });
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var dots = svgEl('g', {}, svg);
    function update() {
      var a = st.a, b = st.b;
      cur.setAttribute('d', pathOf(P, function (x) { return a * Math.pow(b, x); }, -3, 5, 320, 1e4));
      dots.textContent = '';
      for (var x = 0; x <= 5; x++) {
        var y = a * Math.pow(b, x);
        if (y <= 16.5) svgEl('circle', { cx: P.X(x), cy: P.Y(y), r: 4, 'class': 'pt2' }, dots);
      }
      var s = FT('y = {0} × {1}^x. y-intercept {0}. Each step of +1 in x multiplies y by {1} (a change of {2} %). ', 'y = {0} × {1}^x. Ordonnée à l’origine {0}. Chaque pas de +1 sur x multiplie y par {1} (variation de {2} %). ', R(a), R(b), R((b - 1) * 100, 1));
      if (b > 1) s += FT('Growth: y doubles every ln 2 / ln {0} = {1} units of x.', 'Croissance : y double tous les ln 2 / ln {0} = {1} unités de x.', R(b), R(Math.LN2 / Math.log(b), 3));
      else if (b < 1) s += FT('Decay: y halves every {0} units of x.', 'Décroissance : y est divisé par 2 tous les {0} unités de x.', R(Math.LN2 / -Math.log(b), 3));
      else s += _('b = 1: constant function.', 'b = 1 : fonction constante.');
      out.textContent = s;
    }
    slider(ctl, 'a', 0.5, 4, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 0.5, 2.5, 0.1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---------- 4. normal distribution ---------- */
  labs['intl-normal'] = function (root) {
    var st = { mu: 50, sigma: 10, lo: 40, hi: 65 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Normal distribution with shaded area between two values', 'Loi normale avec l’aire colorée entre deux valeurs'));
    var out = readout(root);
    var x0 = 0, x1 = 100, l = 16, rr = 10, t = 16, b = 24, W = 400, H = 300;
    function X(x) { return l + (x - x0) / (x1 - x0) * (W - l - rr); }
    var shade = svgEl('path', { fill: 'rgba(74,144,194,.45)', stroke: 'none' }, svg);
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    line(svg, l, H - b, W - rr, H - b, 'axis');
    for (var v = 0; v <= 100; v += 10) txt(svg, v, X(v), H - b + 13);
    var mline = line(svg, 0, 0, 0, 0, 'tangent');
    function update() {
      var mu = st.mu, s = st.sigma, lo = Math.min(st.lo, st.hi), hi = Math.max(st.lo, st.hi);
      var peak = 1 / (s * Math.sqrt(TWO_PI)), sy = (H - b - t) * 0.92 / peak;
      function Yv(x) { return H - b - sy * Math.exp(-0.5 * Math.pow((x - mu) / s, 2)) * peak; }
      var d = '', i, x;
      for (i = 0; i <= 200; i++) { x = x0 + (x1 - x0) * i / 200; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Yv(x).toFixed(1); }
      cur.setAttribute('d', d);
      var sh = 'M' + X(lo).toFixed(1) + ' ' + (H - b);
      for (i = 0; i <= 100; i++) { x = lo + (hi - lo) * i / 100; sh += 'L' + X(x).toFixed(1) + ' ' + Yv(x).toFixed(1); }
      sh += 'L' + X(hi).toFixed(1) + ' ' + (H - b) + 'Z';
      shade.setAttribute('d', sh);
      mline.setAttribute('x1', X(mu)); mline.setAttribute('x2', X(mu)); mline.setAttribute('y1', H - b); mline.setAttribute('y2', Yv(mu));
      var zl = (lo - mu) / s, zh = (hi - mu) / s, p = Phi(zh) - Phi(zl);
      out.textContent = FT('X ~ N({0}, {1}²). P({2} < X < {3}) = Φ({4}) − Φ({5}) = {6}. Standardised: z from {5} to {4}.', 'X ~ N({0} ; {1}²). P({2} < X < {3}) = Φ({4}) − Φ({5}) = {6}. Centrée réduite : z de {5} à {4}.', R(mu, 0), R(s, 0), R(lo, 0), R(hi, 0), R(zh, 2), R(zl, 2), R(p, 4));
    }
    slider(ctl, 'μ', 30, 70, 1, st.mu, function (v) { st.mu = v; update(); });
    slider(ctl, 'σ', 3, 20, 1, st.sigma, function (v) { st.sigma = v; update(); });
    slider(ctl, _('from', 'de'), 0, 100, 1, st.lo, function (v) { st.lo = v; update(); });
    slider(ctl, _('to', 'à'), 0, 100, 1, st.hi, function (v) { st.hi = v; update(); });
    update();
  };

  /* ---------- 5. binomial distribution ---------- */
  labs['intl-binomial'] = function (root) {
    var st = { n: 10, p: 0.5, K: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Binomial probabilities P(X = k)', 'Probabilités binomiales P(X = k)'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function pmf(n, p) {
      var a = [], k;
      a[0] = Math.pow(1 - p, n);
      for (k = 0; k < n; k++) a[k + 1] = a[k] * (n - k) / (k + 1) * p / (1 - p);
      return a;
    }
    function update() {
      var n = st.n, p = st.p, K = Math.min(st.K, n), a = pmf(n, p), k, mx = 0, cum = 0;
      g.textContent = '';
      for (k = 0; k <= n; k++) if (a[k] > mx) mx = a[k];
      var l = 20, bw = 360 / (n + 1), H = 300, b = 26, t = 14, sy = (H - b - t) / (mx * 1.05);
      for (k = 0; k <= n; k++) {
        var h = a[k] * sy;
        svgEl('rect', { x: l + k * bw + 1, y: H - b - h, width: Math.max(bw - 2, 1), height: h, fill: k <= K ? '#4a90c2' : '#d9822b', 'fill-opacity': 0.8 }, g);
        if (n <= 20 || k % 5 === 0) txt(g, k, l + k * bw + bw / 2, H - b + 13);
        if (k <= K) cum += a[k];
      }
      line(g, l, H - b, 380, H - b, 'axis');
      out.textContent = FT('X ~ B({0}, {1}). Mean np = {2}, variance np(1 − p) = {3}, standard deviation = {4}. P(X = {5}) = {6}, P(X ≤ {5}) = {7} (blue bars).', 'X ~ B({0} ; {1}). Espérance np = {2}, variance np(1 − p) = {3}, écart type = {4}. P(X = {5}) = {6}, P(X ≤ {5}) = {7} (barres bleues).', n, R(p, 2), R(n * p, 2), R(n * p * (1 - p), 3), R(Math.sqrt(n * p * (1 - p)), 3), K, R(a[K], 4), R(cum, 4));
    }
    slider(ctl, 'n', 1, 30, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, 'p', 0.05, 0.95, 0.05, st.p, function (v) { st.p = v; update(); });
    slider(ctl, 'k', 0, 30, 1, st.K, function (v) { st.K = v; update(); });
    update();
  };

  /* ---------- 6. trigonometric graph ---------- */
  labs['intl-trig'] = function (root) {
    var st = { fn: 'sin', a: 2, b: 1, c: 0, d: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'trg-fn' }, wrap, _('function', 'fonction'));
    var sel = html('select', { id: 'trg-fn' }, wrap);
    html('option', { value: 'sin' }, sel, 'sin'); html('option', { value: 'cos' }, sel, 'cos');
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var svg = frame(root, 400, 300, _('Graph of y = a sin(b(x − c)) + d, x in degrees', 'Graphe de y = a sin(b(x − c)) + d, x en degrés'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -360, x1: 360, y0: -5, y1: 5, dx: 90, dy: 1 });
    var mid = line(svg, 0, 0, 0, 0, 'tangent');
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    function update() {
      var f = st.fn === 'sin' ? Math.sin : Math.cos, a = st.a, b = st.b, c = st.c, d = st.d;
      cur.setAttribute('d', pathOf(P, function (x) { return a * f(b * (x - c) * Math.PI / 180) + d; }, -360, 360, 720, 50));
      mid.setAttribute('x1', P.X(-360)); mid.setAttribute('x2', P.X(360)); mid.setAttribute('y1', P.Y(d)); mid.setAttribute('y2', P.Y(d));
      out.textContent = 'y = ' + R(a) + ' ' + st.fn + '(' + R(b) + '(x ' + signed(-c, 0) + '°)) ' + signed(d) + FT('. Amplitude |a| = {0}; period 360° / b = {1}° (2π / b = {2} rad); midline y = {3}; maximum {4}, minimum {5}.', '. Amplitude |a| = {0} ; période 360° / b = {1}° (2π / b = {2} rad) ; droite médiane y = {3} ; maximum {4}, minimum {5}.', R(Math.abs(a)), R(360 / b, 1), R(TWO_PI / b, 3), R(d), R(d + Math.abs(a)), R(d - Math.abs(a)));
    }
    slider(ctl, 'a', -3, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 0.5, 3, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c (°)', -180, 180, 15, st.c, function (v) { st.c = v; update(); });
    slider(ctl, 'd', -3, 3, 0.5, st.d, function (v) { st.d = v; update(); });
    update();
  };

  /* ---------- 7. Riemann sums ---------- */
  labs['intl-riemann'] = function (root) {
    var F = {
      sq: { lbl: _('x² on [0, 3]', 'x² sur [0 ; 3]'), f: function (x) { return x * x; }, a: 0, b: 3, I: 9, ex: '9' },
      cu: { lbl: _('x³ on [0, 2]', 'x³ sur [0 ; 2]'), f: function (x) { return x * x * x; }, a: 0, b: 2, I: 4, ex: '4' },
      sin: { lbl: _('sin x on [0, π]', 'sin x sur [0 ; π]'), f: Math.sin, a: 0, b: Math.PI, I: 2, ex: '2' },
      sqrt: { lbl: _('√x on [0, 4]', '√x sur [0 ; 4]'), f: Math.sqrt, a: 0, b: 4, I: 16 / 3, ex: '16/3 ≈ ' + fmt(16 / 3, 4) }
    };
    var st = { fn: 'sq', rule: 'left', n: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var w1 = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'rm-fn' }, w1, _('f on interval', 'f sur l’intervalle'));
    var sel = html('select', { id: 'rm-fn' }, w1);
    Object.keys(F).forEach(function (k) { html('option', { value: k }, sel, F[k].lbl); });
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var w2 = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'rm-rule' }, w2, _('rule', 'méthode'));
    var sel2 = html('select', { id: 'rm-rule' }, w2);
    [['left', _('left rectangles', 'rectangles à gauche')], ['right', _('right rectangles', 'rectangles à droite')], ['mid', _('midpoint rectangles', 'rectangles au milieu')], ['trap', _('trapeziums', 'trapèzes')]].forEach(function (o) { html('option', { value: o[0] }, sel2, o[1]); });
    sel2.addEventListener('change', function () { st.rule = sel2.value; update(); });
    var svg = frame(root, 400, 300, _('Area under a curve approximated by rectangles', 'Aire sous une courbe approchée par des rectangles'));
    var out = readout(root);
    var g = svgEl('g', {}, svg), cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    line(svg, 20, 270, 390, 270, 'axis');
    var ticks = svgEl('g', {}, svg);
    function update() {
      var o = F[st.fn], n = st.n, f = o.f, a = o.a, b = o.b, dx = (b - a) / n, i, sum = 0, ymax = 0;
      for (i = 0; i <= 200; i++) ymax = Math.max(ymax, f(a + (b - a) * i / 200));
      var sx = 360 / (b - a), sy = 240 / ymax;
      function X(x) { return 25 + (x - a) * sx; } function Y(y) { return 270 - y * sy; }
      g.textContent = ''; ticks.textContent = '';
      for (i = 0; i < n; i++) {
        var xl = a + i * dx, xr = xl + dx, hgt;
        if (st.rule === 'trap') {
          hgt = (f(xl) + f(xr)) / 2;
          svgEl('polygon', { points: [[X(xl), Y(0)], [X(xl), Y(f(xl))], [X(xr), Y(f(xr))], [X(xr), Y(0)]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'rgba(217,130,43,.45)', stroke: 'var(--fg)', 'stroke-width': 0.6 }, g);
        } else {
          hgt = st.rule === 'left' ? f(xl) : st.rule === 'right' ? f(xr) : f((xl + xr) / 2);
          svgEl('rect', { x: X(xl), y: Y(hgt), width: dx * sx, height: hgt * sy, fill: 'rgba(217,130,43,.45)', stroke: 'var(--fg)', 'stroke-width': 0.6 }, g);
        }
        sum += hgt * dx;
      }
      var d = '';
      for (i = 0; i <= 200; i++) { var x = a + (b - a) * i / 200; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }
      cur.setAttribute('d', d);
      txt(ticks, R(a, 0), X(a), 286); txt(ticks, R(b, 3), X(b), 286);
      out.textContent = FT('{0} strips of width {1}. Approximation = {2}. Exact area = {3}. Error = {4}.', '{0} {5} de largeur {1}. Approximation = {2}. Aire exacte = {3}. Erreur = {4}.', n, R(dx, 4), R(sum, 4), o.ex, R(Math.abs(sum - o.I), 4), n > 1 ? 'bandes' : 'bande');
    }
    slider(ctl, 'n', 1, 100, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- 8. scatter plot and line of best fit ---------- */
  labs['intl-scatter'] = function (root) {
    var xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ys = [38, 45, 47, 55, 58, 66, 64, 75, 79, 84];
    var n = xs.length, mx = 0, my = 0, i, sxx = 0, sxy = 0, syy = 0;
    for (i = 0; i < n; i++) { mx += xs[i] / n; my += ys[i] / n; }
    for (i = 0; i < n; i++) { sxx += Math.pow(xs[i] - mx, 2); sxy += (xs[i] - mx) * (ys[i] - my); syy += Math.pow(ys[i] - my, 2); }
    var bm = sxy / sxx, bc = my - bm * mx, rr = sxy / Math.sqrt(sxx * syy);
    var st = { m: 3, c: 40 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Scatter plot of scores against hours of revision with a line', 'Nuage de points des notes en fonction des heures de révision, avec une droite'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: 0, x1: 11, y0: 0, y1: 100, dx: 1, dy: 10 });
    var res = svgEl('g', {}, svg), ln = line(svg, 0, 0, 0, 0, 'curve');
    ln.setAttribute('stroke-width', 3);
    xs.forEach(function (x, j) { svgEl('circle', { cx: P.X(x), cy: P.Y(ys[j]), r: 5, 'class': 'pt2' }, svg); });
    var sl1, sl2;
    function update() {
      var m = st.m, c = st.c, sse = 0, j;
      ln.setAttribute('x1', P.X(0)); ln.setAttribute('y1', P.Y(c)); ln.setAttribute('x2', P.X(11)); ln.setAttribute('y2', P.Y(m * 11 + c));
      res.textContent = '';
      for (j = 0; j < n; j++) {
        var e = ys[j] - (m * xs[j] + c); sse += e * e;
        line(res, P.X(xs[j]), P.Y(ys[j]), P.X(xs[j]), P.Y(m * xs[j] + c), 'seg');
      }
      var best = 0; for (j = 0; j < n; j++) best += Math.pow(ys[j] - (bm * xs[j] + bc), 2);
      out.textContent = FT('Line: y = {0}x {1}. Sum of squared residuals = {2} (least possible = {3}, at y = {4}x {5}). Correlation coefficient r = {6}.', 'Droite : y = {0}x {1}. Somme des carrés des résidus = {2} (minimum possible = {3}, pour y = {4}x {5}). Coefficient de corrélation r = {6}.', R(m, 1), signed(c, 0), R(sse, 1), R(best, 1), R(bm, 3), signed(bc, 3), R(rr, 4));
    }
    sl1 = slider(ctl, _('gradient', 'pente'), 0, 10, 0.1, st.m, function (v) { st.m = v; update(); });
    sl2 = slider(ctl, _('intercept', 'ordonnée à l’origine'), 0, 60, 1, st.c, function (v) { st.c = v; update(); });
    button(ctl, _('Best fit', 'Meilleur ajustement'), function () { st.m = Math.round(bm * 10) / 10; st.c = Math.round(bc); setSlider(sl1, st.m); setSlider(sl2, st.c); update(); });
    update();
  };

  /* ---------- 9. draggable data: mean, median, standard deviation ---------- */
  labs['intl-dots'] = function (root) {
    var init = [3, 5, 5, 6, 7, 7, 8, 9, 10, 10];
    var data = init.slice();
    L.html('p', { 'class': 'hint' }, root, _('Drag a dot sideways (or focus it and use the left/right arrow keys).', 'Faites glisser un point latéralement (ou donnez-lui le focus et utilisez les flèches gauche/droite).'));
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Ten data values on a number line with mean and median', 'Dix valeurs sur une droite graduée, avec la moyenne et la médiane'));
    var out = readout(root);
    var l = 20, W = 400, sx = (W - 2 * l) / 20, top = 24, gap = 20;
    function X(v) { return l + v * sx; }
    var v;
    for (v = 0; v <= 20; v += 2) { line(svg, X(v), top - 8, X(v), 262, 'grid'); txt(svg, v, X(v), 280); }
    line(svg, l, 262, W - l, 262, 'axis');
    var mL = line(svg, 0, 0, 0, 0, 'tangent'), dL = line(svg, 0, 0, 0, 0, 'seg');
    mL.setAttribute('stroke-width', 3); dL.setAttribute('stroke-width', 3);
    var hs = data.map(function (d, i) {
      var h = svgEl('circle', { cy: top + i * gap, r: 8, 'class': 'pt', 'aria-label': _('value ', 'valeur ') + (i + 1) }, svg);
      L.drag(svg, h, function (x) { data[i] = clamp(Math.round((x - l) / sx), 0, 20); update(); },
        function (dx) { data[i] = clamp(data[i] + dx, 0, 20); update(); });
      return h;
    });
    function update() {
      var n = data.length, s = 0, i;
      for (i = 0; i < n; i++) s += data[i];
      var mean = s / n, ss = 0;
      for (i = 0; i < n; i++) ss += Math.pow(data[i] - mean, 2);
      var sorted = data.slice().sort(function (a, b) { return a - b; });
      var med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      hs.forEach(function (h, k) { h.setAttribute('cx', X(data[k])); h.setAttribute('aria-valuenow', data[k]); });
      mL.setAttribute('x1', X(mean)); mL.setAttribute('x2', X(mean)); mL.setAttribute('y1', top - 8); mL.setAttribute('y2', 262);
      dL.setAttribute('x1', X(med)); dL.setAttribute('x2', X(med)); dL.setAttribute('y1', top - 8); dL.setAttribute('y2', 262);
      dL.setAttribute('stroke-dasharray', '2 4');
      out.textContent = FT('Values: {0}. Mean (green dashed) = {1}; median (orange dotted) = {2}; range = {3}; standard deviation (population) = {4}.', 'Valeurs : {0}. Moyenne (vert, tirets) = {1} ; médiane (orange, pointillés) = {2} ; étendue = {3} ; écart type (population) = {4}.', sorted.join(SEP), R(mean, 2), R(med, 2), sorted[n - 1] - sorted[0], R(Math.sqrt(ss / n), 3));
    }
    button(ctl, _('Reset', 'Réinitialiser'), function () { data = init.slice(); update(); });
    update();
  };

  /* ---------- 10. circle and line ---------- */
  labs['intl-circle'] = function (root) {
    var st = { h: 1, k: 1, r: 3, m: 1, c: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 320, _('Circle and straight line in the coordinate plane', 'Cercle et droite dans le plan repéré'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 320, x0: -10, x1: 10, y0: -7, y1: 7, dx: 2, dy: 2, l: 20, r: 6, t: 6, b: 20 });
    var circ = svgEl('ellipse', { 'class': 'circ', fill: 'rgba(74,144,194,.12)', 'stroke-width': 3 }, svg);
    var ln = line(svg, 0, 0, 0, 0, 'seg'); ln.setAttribute('stroke-width', 3);
    var cen = svgEl('circle', { r: 4, 'class': 'dot' }, svg);
    var pts = svgEl('g', {}, svg);
    function update() {
      var h = st.h, k = st.k, r = st.r, m = st.m, c = st.c;
      circ.setAttribute('cx', P.X(h)); circ.setAttribute('cy', P.Y(k)); circ.setAttribute('rx', r * P.sx); circ.setAttribute('ry', r * P.sy);
      cen.setAttribute('cx', P.X(h)); cen.setAttribute('cy', P.Y(k));
      ln.setAttribute('x1', P.X(-10)); ln.setAttribute('y1', P.Y(-10 * m + c)); ln.setAttribute('x2', P.X(10)); ln.setAttribute('y2', P.Y(10 * m + c));
      pts.textContent = '';
      /* substitute y = mx + c: A x² + B x + C = 0 */
      var A = 1 + m * m, B = 2 * (m * (c - k) - h), C = h * h + (c - k) * (c - k) - r * r;
      var D = B * B - 4 * A * C, dist = Math.abs(m * h - k + c) / Math.sqrt(1 + m * m);
      var s = '(x ' + signed(-h) + ')² + (y ' + signed(-k) + ')² = ' + R(r * r) + FT(' ; line y = {0}x {1}. Distance from centre to line = {2}, radius = {3}. ', ' ; droite y = {0}x {1}. Distance du centre à la droite = {2}, rayon = {3}. ', R(m), signed(c), R(dist, 3), R(r));
      if (Math.abs(D) < 1e-9) {
        var x = -B / (2 * A); svgEl('circle', { cx: P.X(x), cy: P.Y(m * x + c), r: 6, 'class': 'pt2' }, pts);
        s += FT('Tangent: one point of contact ({0}, {1}); discriminant 0.', 'Tangente : un seul point de contact ({0} ; {1}) ; discriminant nul.', R(x, 3), R(m * x + c, 3));
      } else if (D > 0) {
        var x1 = (-B - Math.sqrt(D)) / (2 * A), x2 = (-B + Math.sqrt(D)) / (2 * A);
        [x1, x2].forEach(function (xx) { svgEl('circle', { cx: P.X(xx), cy: P.Y(m * xx + c), r: 6, 'class': 'pt2' }, pts); });
        s += FT('Two intersection points: ({0}, {1}) and ({2}, {3}).', 'Deux points d’intersection : ({0} ; {1}) et ({2} ; {3}).', R(x1, 3), R(m * x1 + c, 3), R(x2, 3), R(m * x2 + c, 3));
      } else s += FT('No intersection (discriminant {0} < 0).', 'Aucune intersection (discriminant {0} < 0).', R(D, 2));
      out.textContent = s;
    }
    slider(ctl, 'h', -5, 5, 0.5, st.h, function (v) { st.h = v; update(); });
    slider(ctl, 'k', -4, 4, 0.5, st.k, function (v) { st.k = v; update(); });
    slider(ctl, 'r', 1, 5, 0.5, st.r, function (v) { st.r = v; update(); });
    slider(ctl, 'm', -3, 3, 0.5, st.m, function (v) { st.m = v; update(); });
    slider(ctl, 'c', -6, 6, 0.5, st.c, function (v) { st.c = v; update(); });
    update();
  };

  /* ---------- 11. triangle with two sides and the included angle ---------- */
  labs['intl-triangle'] = function (root) {
    var st = { a: 6, b: 5, C: 60 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Triangle ABC with sides a, b and angle C', 'Triangle ABC de côtés a, b et d’angle C'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var a = st.a, b = st.b, C = st.C * Math.PI / 180;
      var c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C));
      var A = Math.acos(clamp((b * b + c * c - a * a) / (2 * b * c), -1, 1)), B = Math.PI - A - C;
      var area = 0.5 * a * b * Math.sin(C);
      /* C at origin, B on the x-axis, A above */
      var pts = { C: [0, 0], B: [a, 0], A: [b * Math.cos(C), b * Math.sin(C)] };
      var minx = Math.min(0, pts.A[0]), maxx = Math.max(a, pts.A[0]), maxy = pts.A[1];
      var k = Math.min(340 / (maxx - minx), 220 / maxy), ox = 30 - minx * k + (340 - (maxx - minx) * k) / 2, oy = 270;
      function Q(p) { return [ox + p[0] * k, oy - p[1] * k]; }
      g.textContent = '';
      var q = { A: Q(pts.A), B: Q(pts.B), C: Q(pts.C) };
      svgEl('polygon', { points: [q.A, q.B, q.C].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), 'class': 'tri' }, g);
      line(g, q.A[0], q.A[1], q.A[0], oy, 'dash');
      ['A', 'B', 'C'].forEach(function (nm) {
        svgEl('circle', { cx: q[nm][0], cy: q[nm][1], r: 4, 'class': 'dot' }, g);
        var off = nm === 'A' ? [0, -10] : nm === 'B' ? [12, 14] : [-12, 14];
        txt(g, nm, q[nm][0] + off[0], q[nm][1] + off[1]).setAttribute('style', 'font-size:14px');
      });
      txt(g, 'a', (q.B[0] + q.C[0]) / 2, oy + 16).setAttribute('style', 'font-size:14px');
      txt(g, 'b', (q.A[0] + q.C[0]) / 2 - 10, (q.A[1] + q.C[1]) / 2).setAttribute('style', 'font-size:14px');
      txt(g, 'c', (q.A[0] + q.B[0]) / 2 + 10, (q.A[1] + q.B[1]) / 2).setAttribute('style', 'font-size:14px');
      var deg = function (r) { return r * 180 / Math.PI; };
      out.textContent = FT('c² = a² + b² − 2ab cos C gives c = {0}. A = {1}°, B = {2}°, A + B + C = {3}°. Area = ½ab sin C = {4}. Ratios a/sin A = {5}, b/sin B = {6}, c/sin C = {7}.', 'c² = a² + b² − 2ab cos C donne c = {0}. A = {1}°, B = {2}°, A + B + C = {3}°. Aire = ½ab sin C = {4}. Rapports a/sin A = {5}, b/sin B = {6}, c/sin C = {7}.', R(c, 3), R(deg(A), 2), R(deg(B), 2), R(deg(A) + deg(B) + st.C, 2), R(area, 3), R(a / Math.sin(A), 4), R(b / Math.sin(B), 4), R(c / Math.sin(C), 4));
    }
    slider(ctl, 'a', 2, 10, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 2, 10, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'C (°)', 20, 160, 1, st.C, function (v) { st.C = v; update(); });
    update();
  };

  /* ---------- 12. right triangle with sin, cos, tan ---------- */
  labs['intl-righttri'] = function (root) {
    var st = { t: 30 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Right triangle with hypotenuse 1 and angle θ', 'Triangle rectangle d’hypoténuse 1 et d’angle θ'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var t = st.t * Math.PI / 180, S = 260, ox = 60, oy = 250;
      var bx = ox + S * Math.cos(t), by = oy - S * Math.sin(t);
      g.textContent = '';
      svgEl('polygon', { points: [[ox, oy], [bx, oy], [bx, by]].map(function (p) { return p.map(function (v) { return v.toFixed(1); }).join(','); }).join(' '), 'class': 'tri' }, g);
      line(g, bx - 10, oy, bx - 10, oy - 10, 'dash'); line(g, bx - 10, oy - 10, bx, oy - 10, 'dash');
      var big = function (s, x, y, a) { var e = txt(g, s, x, y, a); e.setAttribute('style', 'font-size:13px'); };
      big('θ = ' + st.t + '°', ox + 44, oy - 6, 'start');
      big((90 - st.t) + '°', bx - 8, by + 30, 'end');
      big('1', (ox + bx) / 2 - 12, (oy + by) / 2 - 8);
      big('cos θ', (ox + bx) / 2, oy + 16);
      big('sin θ', bx + 8, (oy + by) / 2, 'start');
      var s = Math.sin(t), c = Math.cos(t);
      out.textContent = FT('sin {0}° = {1}, cos {0}° = {2}, tan {0}° = {3}. The other acute angle is {4}°: sin {4}° = {5} = cos {0}°. Check: sin² + cos² = {6}.', 'sin {0}° = {1}, cos {0}° = {2}, tan {0}° = {3}. L’autre angle aigu mesure {4}° : sin {4}° = {5} = cos {0}°. Vérification : sin² + cos² = {6}.', st.t, R(s, 4), R(c, 4), R(s / c, 4), 90 - st.t, R(Math.cos(t), 4), R(s * s + c * c, 4));
    }
    slider(ctl, 'θ (°)', 5, 85, 1, st.t, function (v) { st.t = v; update(); });
    update();
  };

  /* ---------- 13. arithmetic and geometric sequences and series ---------- */
  labs['intl-series'] = function (root) {
    var st = { type: 'arithmetic', u: 3, d: 2, r: 0.5, n: 8 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'se-type' }, wrap, _('type', 'type'));
    var sel = html('select', { id: 'se-type' }, wrap);
    html('option', { value: 'arithmetic' }, sel, _('arithmetic', 'arithmétique'));
    html('option', { value: 'geometric' }, sel, _('geometric', 'géométrique'));
    var svg = frame(root, 400, 300, _('Terms of a sequence as bars and partial sums as points', 'Termes d’une suite en barres et sommes partielles en points'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sd, sr;
    function update() {
      var geo = st.type === 'geometric', n = st.n, k, terms = [], sums = [], acc = 0;
      sd.input.parentNode.style.display = geo ? 'none' : '';
      sr.input.parentNode.style.display = geo ? '' : 'none';
      for (k = 1; k <= n; k++) {
        var t = geo ? st.u * Math.pow(st.r, k - 1) : st.u + (k - 1) * st.d;
        terms.push(t); acc += t; sums.push(acc);
      }
      var lo = 0, hi = 0;
      for (k = 0; k < n; k++) { lo = Math.min(lo, terms[k], sums[k]); hi = Math.max(hi, terms[k], sums[k]); }
      if (hi - lo < 1e-9) hi = lo + 1;
      var l = 34, rr = 10, t0 = 14, b = 24, W = 400, H = 300, bw = (W - l - rr) / n;
      function Y(v) { return H - b - (v - lo) / (hi - lo) * (H - b - t0); }
      g.textContent = '';
      for (k = 0; k < n; k++) {
        var y0 = Y(0), y1 = Y(terms[k]);
        svgEl('rect', { x: l + k * bw + 2, y: Math.min(y0, y1), width: Math.max(bw - 4, 1), height: Math.abs(y0 - y1), fill: '#4a90c2', 'fill-opacity': 0.75 }, g);
        txt(g, k + 1, l + k * bw + bw / 2, H - b + 13);
      }
      line(g, l, Y(0), W - rr, Y(0), 'axis');
      var path = '';
      for (k = 0; k < n; k++) path += (k ? 'L' : 'M') + (l + k * bw + bw / 2).toFixed(1) + ' ' + Y(sums[k]).toFixed(1);
      svgEl('path', { d: path, 'class': 'tangent', fill: 'none' }, g);
      for (k = 0; k < n; k++) svgEl('circle', { cx: l + k * bw + bw / 2, cy: Y(sums[k]), r: 4, 'class': 'pt2' }, g);
      txt(g, R(hi, 1), l - 4, Y(hi) + 3, 'end'); txt(g, R(lo, 1), l - 4, Y(lo) + 3, 'end');
      var s;
      if (!geo) {
        s = FT('Arithmetic: u₁ = {0}, d = {1}. uₙ = u₁ + (n − 1)d gives u{2} = {3}. Sₙ = n(u₁ + uₙ)/2 gives S{2} = {4}.', 'Suite arithmétique : u₁ = {0}, raison d = {1}. uₙ = u₁ + (n − 1)d donne u{2} = {3}. Sₙ = n(u₁ + uₙ)/2 donne S{2} = {4}.', R(st.u), R(st.d), n, R(terms[n - 1]), R(sums[n - 1]));
      } else {
        s = FT('Geometric: u₁ = {0}, r = {1}. uₙ = u₁rⁿ⁻¹ gives u{2} = {3}. ', 'Suite géométrique : u₁ = {0}, raison r = {1}. uₙ = u₁rⁿ⁻¹ donne u{2} = {3}. ', R(st.u), R(st.r), n, R(terms[n - 1], 4));
        if (Math.abs(st.r - 1) < 1e-9) s += FT('r = 1: every term is equal and S{0} = n u₁ = {1}.', 'r = 1 : tous les termes sont égaux et S{0} = n u₁ = {1}.', n, R(sums[n - 1]));
        else s += FT('Sₙ = u₁(1 − rⁿ)/(1 − r) gives S{0} = {1}. ', 'Sₙ = u₁(1 − rⁿ)/(1 − r) donne S{0} = {1}. ', n, R(sums[n - 1], 4));
        if (Math.abs(st.r) < 1) s += FT('Since |r| < 1 the sums approach S∞ = u₁/(1 − r) = {0}.', 'Comme |r| < 1, les sommes se rapprochent de S∞ = u₁/(1 − r) = {0}.', R(st.u / (1 - st.r), 4));
        else if (Math.abs(st.r - 1) >= 1e-9) s += _('Since |r| ≥ 1 the sums do not settle on a value.', 'Comme |r| ≥ 1, les sommes ne se stabilisent pas.');
      }
      out.textContent = s + _(' Blue bars: the terms. Green points: the partial sums.', ' Barres bleues : les termes. Points verts : les sommes partielles.');
    }
    sel.addEventListener('change', function () { st.type = sel.value; update(); });
    slider(ctl, 'u₁', -10, 10, 1, st.u, function (v) { st.u = v; update(); });
    sd = slider(ctl, 'd', -5, 5, 0.5, st.d, function (v) { st.d = v; update(); });
    sr = slider(ctl, 'r', -2, 2, 0.1, st.r, function (v) { st.r = v; update(); });
    slider(ctl, 'n', 2, 15, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- 14. two vectors, sum and scalar product ---------- */
  labs['intl-vectors'] = function (root) {
    var st = { a1: 3, a2: 1, b1: 1, b2: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 360, 360, _('Vectors a and b drawn from the origin, with their sum', 'Vecteurs a et b tracés depuis l’origine, avec leur somme'));
    var out = readout(root);
    var P = plane(svg, { W: 360, H: 360, x0: -9, x1: 9, y0: -9, y1: 9, dx: 3, dy: 3, l: 22, r: 8, t: 8, b: 20 });
    var tr = line(svg, 0, 0, 0, 0, 'dash'), tr2 = line(svg, 0, 0, 0, 0, 'dash');
    var vs = line(svg, 0, 0, 0, 0, 'tangent'), va = line(svg, 0, 0, 0, 0, 'curve'), vb = line(svg, 0, 0, 0, 0, 'seg');
    [va, vb, vs].forEach(function (e) { e.setAttribute('stroke-width', 3); });
    var ta = svgEl('circle', { r: 5, 'class': 'dot' }, svg), tb = svgEl('circle', { r: 5, 'class': 'pt' }, svg), ts = svgEl('circle', { r: 5, 'class': 'pt2' }, svg);
    function seg(e, x1, y1, x2, y2) { e.setAttribute('x1', P.X(x1)); e.setAttribute('y1', P.Y(y1)); e.setAttribute('x2', P.X(x2)); e.setAttribute('y2', P.Y(y2)); }
    function update() {
      var a1 = st.a1, a2 = st.a2, b1 = st.b1, b2 = st.b2;
      seg(va, 0, 0, a1, a2); seg(vb, 0, 0, b1, b2); seg(vs, 0, 0, a1 + b1, a2 + b2);
      seg(tr, a1, a2, a1 + b1, a2 + b2); seg(tr2, b1, b2, a1 + b1, a2 + b2);
      [[ta, a1, a2], [tb, b1, b2], [ts, a1 + b1, a2 + b2]].forEach(function (o) { o[0].setAttribute('cx', P.X(o[1])); o[0].setAttribute('cy', P.Y(o[2])); });
      var na = Math.sqrt(a1 * a1 + a2 * a2), nb = Math.sqrt(b1 * b1 + b2 * b2), dot = a1 * b1 + a2 * b2, cross = a1 * b2 - a2 * b1;
      var s = 'a = ' + pair(a1, a2) + ', b = ' + pair(b1, b2) + '. a + b = ' + pair(a1 + b1, a2 + b2) + ', a − b = ' + pair(a1 - b1, a2 - b2) + '. |a| = ' + R(na, 3) + ', |b| = ' + R(nb, 3) + '. a·b = ' + dot + '. ';
      if (na === 0 || nb === 0) s += _('One vector is zero, so the angle is not defined.', 'Un des vecteurs est nul : l’angle n’est pas défini.');
      else {
        var th = Math.acos(clamp(dot / (na * nb), -1, 1)) * 180 / Math.PI;
        s += FT('Angle between a and b: {0}°.', 'Angle entre a et b : {0}°.', R(th, 2));
        if (dot === 0) s += _(' The vectors are perpendicular.', ' Les vecteurs sont orthogonaux.');
        else if (cross === 0) s += _(' The vectors are parallel.', ' Les vecteurs sont colinéaires.');
      }
      out.textContent = s + _(' Blue: a. Orange: b. Green: a + b.', ' Bleu : a. Orange : b. Vert : a + b.');
    }
    slider(ctl, 'a₁', -4, 4, 1, st.a1, function (v) { st.a1 = v; update(); });
    slider(ctl, 'a₂', -4, 4, 1, st.a2, function (v) { st.a2 = v; update(); });
    slider(ctl, 'b₁', -4, 4, 1, st.b1, function (v) { st.b1 = v; update(); });
    slider(ctl, 'b₂', -4, 4, 1, st.b2, function (v) { st.b2 = v; update(); });
    update();
  };

  /* ---------- 15. geometric transformations of a triangle ---------- */
  labs['intl-gtransform'] = function (root) {
    var T = {
      translation: function (p, s) { return [p[0] + s.p, p[1] + s.q]; },
      refx: function (p) { return [p[0], -p[1]]; },
      refy: function (p) { return [-p[0], p[1]]; },
      refyx: function (p) { return [p[1], p[0]]; },
      refymx: function (p) { return [-p[1], -p[0]]; },
      rot90: function (p) { return [-p[1], p[0]]; },
      rot180: function (p) { return [-p[0], -p[1]]; },
      rotm90: function (p) { return [p[1], -p[0]]; },
      enl: function (p, s) { return [p[0] * s.k, p[1] * s.k]; }
    };
    var LBL = {
      translation: _('translation', 'translation'),
      refx: _('reflection in the x-axis', 'symétrie par rapport à l’axe des x'),
      refy: _('reflection in the y-axis', 'symétrie par rapport à l’axe des y'),
      refyx: _('reflection in the line y = x', 'symétrie par rapport à la droite y = x'),
      refymx: _('reflection in the line y = −x', 'symétrie par rapport à la droite y = −x'),
      rot90: _('rotation 90° anticlockwise about O', 'rotation de 90° dans le sens antihoraire autour de O'),
      rot180: _('rotation 180° about O', 'rotation de 180° autour de O'),
      rotm90: _('rotation 90° clockwise about O', 'rotation de 90° dans le sens horaire autour de O'),
      enl: _('enlargement, centre O', 'homothétie de centre O')
    };
    var V = [[1, 1], [4, 1], [1, 3]], names = ['A', 'B', 'C'];
    var st = { t: 'translation', p: 3, q: 2, k: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'gt-t' }, wrap, _('transformation', 'transformation'));
    var sel = html('select', { id: 'gt-t' }, wrap);
    Object.keys(T).forEach(function (k) { html('option', { value: k }, sel, LBL[k]); });
    var svg = frame(root, 360, 360, _('Triangle ABC and its image A′B′C′ under a transformation', 'Triangle ABC et son image A′B′C′ par une transformation'));
    var out = readout(root);
    var P = plane(svg, { W: 360, H: 360, x0: -10, x1: 10, y0: -10, y1: 10, dx: 2, dy: 2, l: 22, r: 8, t: 8, b: 20 });
    var g = svgEl('g', {}, svg), sp, sq, sk;
    function poly(pts, cls, fill) {
      return svgEl('polygon', { points: pts.map(function (p) { return P.X(p[0]).toFixed(1) + ',' + P.Y(p[1]).toFixed(1); }).join(' '), 'class': cls, fill: fill, 'stroke-width': 2.5 }, g);
    }
    function update() {
      var f = T[st.t], img = V.map(function (p) { return f(p, st); }), i;
      sp.input.parentNode.style.display = sq.input.parentNode.style.display = st.t === 'translation' ? '' : 'none';
      sk.input.parentNode.style.display = st.t === 'enl' ? '' : 'none';
      g.textContent = '';
      poly(V, 'curve', 'rgba(74,144,194,.25)');
      poly(img, 'seg', 'rgba(217,130,43,.25)');
      for (i = 0; i < 3; i++) {
        txt(g, names[i], P.X(V[i][0]) - 8, P.Y(V[i][1]) - 6).setAttribute('style', 'font-size:13px');
        txt(g, names[i] + '′', P.X(img[i][0]) + 10, P.Y(img[i][1]) - 6).setAttribute('style', 'font-size:13px');
      }
      var s = st.t === 'translation' ? _('translation by the column vector ', 'translation de vecteur ') + pair(st.p, st.q) : st.t === 'enl' ? FT('enlargement, centre O, scale factor {0}', 'homothétie de centre O, de rapport {0}', R(st.k)) : LBL[st.t];
      s = FT('Blue: ABC. Orange: its image under {0}. {1}. ', 'Bleu : ABC. Orange : son image par {0}. {1}. ', s, names.map(function (nm, j) { return nm + pair(V[j][0], V[j][1]) + ' → ' + nm + '′' + pair(R(img[j][0]), R(img[j][1])); }).join(SEP === ', ' ? '; ' : ' ; '));
      if (st.t === 'enl') s += FT('Lengths are multiplied by {0} and the area by {1} (original area 3 → {2}).', 'Les longueurs sont multipliées par {0} et l’aire par {1} (aire initiale 3 → {2}).', R(Math.abs(st.k)), R(st.k * st.k), R(3 * st.k * st.k)) + (st.k < 0 ? _(' A negative scale factor puts the image on the opposite side of the centre.', ' Un rapport négatif place l’image de l’autre côté du centre.') : '');
      else s += _('The image is congruent to ABC (same lengths, same area 3).', 'L’image est isométrique à ABC (mêmes longueurs, même aire 3).') + (st.t.indexOf('ref') === 0 ? _(' Orientation is reversed.', ' L’orientation est inversée.') : '');
      out.textContent = s;
    }
    sel.addEventListener('change', function () { st.t = sel.value; update(); });
    sp = slider(ctl, _('vector x', 'vecteur x'), -6, 6, 1, st.p, function (v) { st.p = v; update(); });
    sq = slider(ctl, _('vector y', 'vecteur y'), -6, 6, 1, st.q, function (v) { st.q = v; update(); });
    sk = slider(ctl, _('scale factor k', 'rapport k'), -2.5, 2.5, 0.5, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---------- 16. percent change: one or two successive changes ---------- */
  labs['intl-percent'] = function (root) {
    var st = { v: 200, p1: 20, p2: -20 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, _('Three bars: the original value and the value after each percent change', 'Trois barres : la valeur initiale et la valeur après chaque variation en pourcentage'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var m1 = 1 + st.p1 / 100, m2 = 1 + st.p2 / 100, v0 = st.v, v1 = v0 * m1, v2 = v1 * m2;
      var mx = Math.max(v0, v1, v2) * 1.1, vals = [v0, v1, v2], lab = [_('original', 'initiale'), _('after change 1', 'après variation 1'), _('after change 2', 'après variation 2')], cols = ['#4a90c2', '#d9822b', '#2d7a4f'];
      g.textContent = '';
      vals.forEach(function (v, i) {
        var h = v / mx * 230, x = 40 + i * 110;
        svgEl('rect', { x: x, y: 260 - h, width: 80, height: h, fill: cols[i], 'fill-opacity': 0.8 }, g);
        txt(g, R(v, 2), x + 40, 254 - h);
        txt(g, lab[i], x + 40, 276);
      });
      line(g, 30, 260, 390, 260, 'axis');
      var overall = (m1 * m2 - 1) * 100, s = FT('Multipliers: ×{0} then ×{1}. Values: {2} → {3} → {4}. Overall multiplier {5}, an overall change of {6} %. ', 'Coefficients multiplicateurs : ×{0} puis ×{1}. Valeurs : {2} → {3} → {4}. Coefficient global {5}, soit une variation globale de {6} %. ', R(m1, 3), R(m2, 3), R(v0, 2), R(v1, 2), R(v2, 2), R(m1 * m2, 4), R(overall, 2));
      s += FT('To get from change 1 back to the original you would need a change of {0} %, not {1} %.', 'Pour revenir de la variation 1 à la valeur initiale, il faudrait une variation de {0} %, et non de {1} %.', R((1 / m1 - 1) * 100, 2), R(-st.p1, 2));
      out.textContent = s;
    }
    slider(ctl, _('start value', 'valeur de départ'), 20, 500, 10, st.v, function (v) { st.v = v; update(); });
    slider(ctl, _('change 1 (%)', 'variation 1 (%)'), -50, 100, 5, st.p1, function (v) { st.p1 = v; update(); });
    slider(ctl, _('change 2 (%)', 'variation 2 (%)'), -50, 100, 5, st.p2, function (v) { st.p2 = v; update(); });
    update();
  };

  /* ---------- 17. absolute value inequalities ---------- */
  labs['intl-abs'] = function (root) {
    var st = { a: 2, b: -3, k: 7, op: '≤' };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'ab-op' }, wrap, _('inequality', 'inégalité'));
    var sel = html('select', { id: 'ab-op' }, wrap);
    ['<', '≤', '>', '≥'].forEach(function (o) { html('option', { value: o }, sel, '|ax + b| ' + o + ' k'); });
    sel.value = st.op;
    var svg = frame(root, 400, 300, _('Graph of y = |ax + b| and y = k with the solution set marked on the x-axis', 'Graphe de y = |ax + b| et de y = k, avec l’ensemble des solutions marqué sur l’axe des x'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -8, x1: 8, y0: -2, y1: 10, dx: 2, dy: 2, l: 26 });
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), hk = line(svg, 0, 0, 0, 0, 'seg');
    hk.setAttribute('stroke-width', 2.5);
    var sol = svgEl('g', {}, svg);
    function bar(x1, x2) {
      var e = line(sol, P.X(x1), P.Y(0), P.X(x2), P.Y(0), ''); e.setAttribute('stroke', '#2d7a4f'); e.setAttribute('stroke-width', 7); e.setAttribute('stroke-linecap', 'butt');
    }
    function cap(x, closed) { svgEl('circle', { cx: P.X(x), cy: P.Y(0), r: 5, fill: closed ? '#2d7a4f' : '#fff', stroke: '#2d7a4f', 'stroke-width': 2 }, sol); }
    function update() {
      var a = st.a, b = st.b, k = st.k, op = st.op, closed = op === '≤' || op === '≥', less = op === '<' || op === '≤';
      cur.setAttribute('d', pathOf(P, function (x) { return Math.abs(a * x + b); }, -8, 8, 320, 1e3));
      hk.setAttribute('x1', P.X(-8)); hk.setAttribute('x2', P.X(8)); hk.setAttribute('y1', P.Y(k)); hk.setAttribute('y2', P.Y(k));
      sol.textContent = '';
      var lo = (-k - b) / a, hi = (k - b) / a, c = -b / a, s = '|' + a + 'x ' + signed(b, 0) + '| ' + op + ' ' + k + '. ';
      var eq = function (x) { return x === 0 ? 0 : x; };
      if (k < 0) {
        s += less ? _('Since k < 0 and an absolute value is never negative, there is no solution.', 'Comme k < 0 et qu’une valeur absolue n’est jamais négative, il n’y a aucune solution.') : _('Since k < 0 every real x is a solution.', 'Comme k < 0, tout réel x est solution.');
        if (!less) bar(-8, 8);
      } else if (k === 0) {
        if (op === '<') s += _('No solution (an absolute value is never less than 0).', 'Aucune solution (une valeur absolue n’est jamais inférieure à 0).');
        else if (op === '≤') { s += _('Only x = ', 'Seulement x = ') + R(eq(c), 3) + '.'; cap(c, true); }
        else if (op === '>') { s += _('All real x except x = ', 'Tout réel x sauf x = ') + R(eq(c), 3) + '.'; bar(-8, 8); cap(c, false); }
        else { s += _('Every real x is a solution.', 'Tout réel x est solution.'); bar(-8, 8); }
      } else if (less) {
        s += R(eq(lo), 3) + (closed ? ' ≤ x ≤ ' : ' < x < ') + R(eq(hi), 3) + FT('. (Centre {0}, half-width {1}.)', '. (Centre {0}, demi-largeur {1}.)', R(eq(c), 3), R(k / a, 3));
        bar(lo, hi); cap(lo, closed); cap(hi, closed);
      } else {
        s += 'x ' + (closed ? '≤ ' : '< ') + R(eq(lo), 3) + _(' or x ', ' ou x ') + (closed ? '≥ ' : '> ') + R(eq(hi), 3) + '.';
        bar(-8, lo); bar(hi, 8); cap(lo, closed); cap(hi, closed);
      }
      out.textContent = s + _(' Blue: y = |ax + b|. Orange: y = k. Green: the solutions.', ' Bleu : y = |ax + b|. Orange : y = k. Vert : les solutions.');
    }
    sel.addEventListener('change', function () { st.op = sel.value; update(); });
    slider(ctl, 'a', 1, 3, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -6, 6, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'k', -2, 8, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };
})();
