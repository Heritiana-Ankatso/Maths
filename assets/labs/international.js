/* International-track labs (IB, Pearson, SAT). Vanilla JS, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
      readout = L.readout, fmt = L.fmt, line = L.line, clamp = L.clamp, labs = L.labs;
  var TWO_PI = 2 * Math.PI;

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
  function signed(v, d) { v = +R(v, d); return (v < 0 ? '− ' : '+ ') + R(Math.abs(v), d); }

  /* ---------- 1. transformations of graphs ---------- */
  labs['intl-transform'] = function (root) {
    var F = {
      'x²': function (x) { return x * x; },
      '|x|': Math.abs,
      'x³': function (x) { return x * x * x; },
      'sin x (x in radians)': Math.sin
    };
    var st = { fn: 'x²', a: 1, b: 1, h: 0, k: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'tr-fn' }, wrap, 'f(x) =');
    var sel = html('select', { id: 'tr-fn' }, wrap);
    Object.keys(F).forEach(function (k) { html('option', { value: k }, sel, k); });
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var svg = frame(root, 400, 300, 'Graph of y = a f(b(x − h)) + k compared with y = f(x)');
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
      s += 'Dashed: y = f(x). The orange point is the image of (0, f(0)) = (0, ' + R(f(0)) + ') → (' + R(mx) + ', ' + R(my) + '). ';
      s += 'Vertical stretch factor ' + R(Math.abs(a)) + (a < 0 ? ' with reflection in the x-axis' : '') + '; ';
      s += b === 0 ? 'b = 0 gives a constant function.' : 'horizontal stretch factor ' + R(1 / Math.abs(b), 3) + (b < 0 ? ' with reflection in the y-axis' : '') + '; translation (' + R(h) + ', ' + R(k) + ').';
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
    var svg = frame(root, 400, 300, 'Two straight lines and their intersection');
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
      var s = 'Blue: ' + eq(st.m1, st.c1) + '. Orange: ' + eq(st.m2, st.c2) + '. ';
      if (st.m1 === st.m2) {
        pt.setAttribute('cx', -99);
        s += st.c1 === st.c2 ? 'Same line: infinitely many solutions.' : 'Parallel lines (same gradient, different intercepts): no solution.';
      } else {
        var x = (st.c2 - st.c1) / (st.m1 - st.m2), y = st.m1 * x + st.c1;
        var inside = Math.abs(x) <= 6 && Math.abs(y) <= 8;
        pt.setAttribute('cx', inside ? P.X(x) : -99); pt.setAttribute('cy', P.Y(y));
        s += 'Exactly one solution: (' + R(x, 3) + ', ' + R(y, 3) + ')' + (inside ? '.' : ' (outside the window).');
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
    var svg = frame(root, 400, 300, 'Exponential graph y = a × b^x');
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
      var s = 'y = ' + R(a) + ' × ' + R(b) + '^x. y-intercept ' + R(a) + '. Each step of +1 in x multiplies y by ' + R(b) + ' (a change of ' + R((b - 1) * 100, 1) + ' %). ';
      if (b > 1) s += 'Growth: y doubles every ln 2 / ln ' + R(b) + ' = ' + R(Math.LN2 / Math.log(b), 3) + ' units of x.';
      else if (b < 1) s += 'Decay: y halves every ' + R(Math.LN2 / -Math.log(b), 3) + ' units of x.';
      else s += 'b = 1: constant function.';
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
    var svg = frame(root, 400, 300, 'Normal distribution with shaded area between two values');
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
      out.textContent = 'X ~ N(' + R(mu, 0) + ', ' + R(s, 0) + '²). P(' + R(lo, 0) + ' < X < ' + R(hi, 0) + ') = Φ(' + R(zh, 2) + ') − Φ(' + R(zl, 2) + ') = ' + R(p, 4) + '. Standardised: z from ' + R(zl, 2) + ' to ' + R(zh, 2) + '.';
    }
    slider(ctl, 'μ', 30, 70, 1, st.mu, function (v) { st.mu = v; update(); });
    slider(ctl, 'σ', 3, 20, 1, st.sigma, function (v) { st.sigma = v; update(); });
    slider(ctl, 'from', 0, 100, 1, st.lo, function (v) { st.lo = v; update(); });
    slider(ctl, 'to', 0, 100, 1, st.hi, function (v) { st.hi = v; update(); });
    update();
  };

  /* ---------- 5. binomial distribution ---------- */
  labs['intl-binomial'] = function (root) {
    var st = { n: 10, p: 0.5, K: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, 'Binomial probabilities P(X = k)');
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
      out.textContent = 'X ~ B(' + n + ', ' + R(p, 2) + '). Mean np = ' + R(n * p, 2) + ', variance np(1 − p) = ' + R(n * p * (1 - p), 3) + ', standard deviation = ' + R(Math.sqrt(n * p * (1 - p)), 3) + '. P(X = ' + K + ') = ' + R(a[K], 4) + ', P(X ≤ ' + K + ') = ' + R(cum, 4) + ' (blue bars).';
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
    html('label', { 'for': 'trg-fn' }, wrap, 'function');
    var sel = html('select', { id: 'trg-fn' }, wrap);
    html('option', { value: 'sin' }, sel, 'sin'); html('option', { value: 'cos' }, sel, 'cos');
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var svg = frame(root, 400, 300, 'Graph of y = a sin(b(x − c)) + d, x in degrees');
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -360, x1: 360, y0: -5, y1: 5, dx: 90, dy: 1 });
    var mid = line(svg, 0, 0, 0, 0, 'tangent');
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    function update() {
      var f = st.fn === 'sin' ? Math.sin : Math.cos, a = st.a, b = st.b, c = st.c, d = st.d;
      cur.setAttribute('d', pathOf(P, function (x) { return a * f(b * (x - c) * Math.PI / 180) + d; }, -360, 360, 720, 50));
      mid.setAttribute('x1', P.X(-360)); mid.setAttribute('x2', P.X(360)); mid.setAttribute('y1', P.Y(d)); mid.setAttribute('y2', P.Y(d));
      out.textContent = 'y = ' + R(a) + ' ' + st.fn + '(' + R(b) + '(x ' + signed(-c, 0) + '°)) ' + signed(d) + '. Amplitude |a| = ' + R(Math.abs(a)) + '; period 360° / b = ' + R(360 / b, 1) + '° (2π / b = ' + R(TWO_PI / b, 3) + ' rad); midline y = ' + R(d) + '; maximum ' + R(d + Math.abs(a)) + ', minimum ' + R(d - Math.abs(a)) + '.';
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
      'x² on [0, 3]': { f: function (x) { return x * x; }, a: 0, b: 3, I: 9, ex: '9' },
      'x³ on [0, 2]': { f: function (x) { return x * x * x; }, a: 0, b: 2, I: 4, ex: '4' },
      'sin x on [0, π]': { f: Math.sin, a: 0, b: Math.PI, I: 2, ex: '2' },
      '√x on [0, 4]': { f: Math.sqrt, a: 0, b: 4, I: 16 / 3, ex: '16/3 ≈ 5.3333' }
    };
    var st = { fn: 'x² on [0, 3]', rule: 'left', n: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var w1 = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'rm-fn' }, w1, 'f on interval');
    var sel = html('select', { id: 'rm-fn' }, w1);
    Object.keys(F).forEach(function (k) { html('option', { value: k }, sel, k); });
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var w2 = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'rm-rule' }, w2, 'rule');
    var sel2 = html('select', { id: 'rm-rule' }, w2);
    [['left', 'left rectangles'], ['right', 'right rectangles'], ['mid', 'midpoint rectangles'], ['trap', 'trapeziums']].forEach(function (o) { html('option', { value: o[0] }, sel2, o[1]); });
    sel2.addEventListener('change', function () { st.rule = sel2.value; update(); });
    var svg = frame(root, 400, 300, 'Area under a curve approximated by rectangles');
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
      out.textContent = n + ' strips of width ' + R(dx, 4) + '. Approximation = ' + R(sum, 4) + '. Exact area = ' + o.ex + '. Error = ' + R(Math.abs(sum - o.I), 4) + '.';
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
    var svg = frame(root, 400, 300, 'Scatter plot of scores against hours of revision with a line');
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
      out.textContent = 'Line: y = ' + R(m, 1) + 'x ' + signed(c, 0) + '. Sum of squared residuals = ' + R(sse, 1) + ' (least possible = ' + R(best, 1) + ', at y = ' + R(bm, 3) + 'x ' + signed(bc, 3) + '). Correlation coefficient r = ' + R(rr, 4) + '.';
    }
    sl1 = slider(ctl, 'gradient', 0, 10, 0.1, st.m, function (v) { st.m = v; update(); });
    sl2 = slider(ctl, 'intercept', 0, 60, 1, st.c, function (v) { st.c = v; update(); });
    button(ctl, 'Best fit', function () { st.m = Math.round(bm * 10) / 10; st.c = Math.round(bc); setSlider(sl1, st.m); setSlider(sl2, st.c); update(); });
    update();
  };

  /* ---------- 9. draggable data: mean, median, standard deviation ---------- */
  labs['intl-dots'] = function (root) {
    var init = [3, 5, 5, 6, 7, 7, 8, 9, 10, 10];
    var data = init.slice();
    L.html('p', { 'class': 'hint' }, root, 'Drag a dot sideways (or focus it and use the left/right arrow keys).');
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, 'Ten data values on a number line with mean and median');
    var out = readout(root);
    var l = 20, W = 400, sx = (W - 2 * l) / 20, top = 24, gap = 20;
    function X(v) { return l + v * sx; }
    var v;
    for (v = 0; v <= 20; v += 2) { line(svg, X(v), top - 8, X(v), 262, 'grid'); txt(svg, v, X(v), 280); }
    line(svg, l, 262, W - l, 262, 'axis');
    var mL = line(svg, 0, 0, 0, 0, 'tangent'), dL = line(svg, 0, 0, 0, 0, 'seg');
    mL.setAttribute('stroke-width', 3); dL.setAttribute('stroke-width', 3);
    var hs = data.map(function (d, i) {
      var h = svgEl('circle', { cy: top + i * gap, r: 8, 'class': 'pt', 'aria-label': 'value ' + (i + 1) }, svg);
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
      out.textContent = 'Values: ' + sorted.join(', ') + '. Mean (green dashed) = ' + R(mean, 2) + '; median (orange dotted) = ' + R(med, 2) + '; range = ' + (sorted[n - 1] - sorted[0]) + '; standard deviation (population) = ' + R(Math.sqrt(ss / n), 3) + '.';
    }
    button(ctl, 'Reset', function () { data = init.slice(); update(); });
    update();
  };

  /* ---------- 10. circle and line ---------- */
  labs['intl-circle'] = function (root) {
    var st = { h: 1, k: 1, r: 3, m: 1, c: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 320, 'Circle and straight line in the coordinate plane');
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
      var s = '(x ' + signed(-h) + ')² + (y ' + signed(-k) + ')² = ' + R(r * r) + ' ; line y = ' + R(m) + 'x ' + signed(c) + '. Distance from centre to line = ' + R(dist, 3) + ', radius = ' + R(r) + '. ';
      if (Math.abs(D) < 1e-9) {
        var x = -B / (2 * A); svgEl('circle', { cx: P.X(x), cy: P.Y(m * x + c), r: 6, 'class': 'pt2' }, pts);
        s += 'Tangent: one point of contact (' + R(x, 3) + ', ' + R(m * x + c, 3) + '); discriminant 0.';
      } else if (D > 0) {
        var x1 = (-B - Math.sqrt(D)) / (2 * A), x2 = (-B + Math.sqrt(D)) / (2 * A);
        [x1, x2].forEach(function (xx) { svgEl('circle', { cx: P.X(xx), cy: P.Y(m * xx + c), r: 6, 'class': 'pt2' }, pts); });
        s += 'Two intersection points: (' + R(x1, 3) + ', ' + R(m * x1 + c, 3) + ') and (' + R(x2, 3) + ', ' + R(m * x2 + c, 3) + ').';
      } else s += 'No intersection (discriminant ' + R(D, 2) + ' < 0).';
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
    var svg = frame(root, 400, 300, 'Triangle ABC with sides a, b and angle C');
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
      out.textContent = 'c² = a² + b² − 2ab cos C gives c = ' + R(c, 3) + '. A = ' + R(deg(A), 2) + '°, B = ' + R(deg(B), 2) + '°, A + B + C = ' + R(deg(A) + deg(B) + st.C, 2) + '°. Area = ½ab sin C = ' + R(area, 3) + '. Ratios a/sin A = ' + R(a / Math.sin(A), 4) + ', b/sin B = ' + R(b / Math.sin(B), 4) + ', c/sin C = ' + R(c / Math.sin(C), 4) + '.';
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
    var svg = frame(root, 400, 300, 'Right triangle with hypotenuse 1 and angle θ');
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
      out.textContent = 'sin ' + st.t + '° = ' + R(s, 4) + ', cos ' + st.t + '° = ' + R(c, 4) + ', tan ' + st.t + '° = ' + R(s / c, 4) + '. The other acute angle is ' + (90 - st.t) + '°: sin ' + (90 - st.t) + '° = ' + R(Math.cos(t), 4) + ' = cos ' + st.t + '°. Check: sin² + cos² = ' + R(s * s + c * c, 4) + '.';
    }
    slider(ctl, 'θ (°)', 5, 85, 1, st.t, function (v) { st.t = v; update(); });
    update();
  };
})();
