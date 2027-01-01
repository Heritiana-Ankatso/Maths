/* IB and SAT figures, second batch (ibs-…). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
      readout = L.readout, fmt = L.fmt, line = L.line, labs = L.labs;
  var NOTEN = L.lang === 'en';
  function _(en, fr) { return L.t({ en: en, fr: fr }); }
  function FT(en, fr) {
    var a = arguments;
    return _(en, fr).replace(/\{(\d+)\}/g, function (m, i) { return a[+i + 2]; });
  }
  var SEP = NOTEN ? ', ' : ' ; ';
  function pair(x, y) { return '(' + x + SEP + y + ')'; }
  function R(x, d) { return isFinite(x) ? fmt(x, d === undefined ? 2 : d) : '—'; }
  function sgn(v, d) { var r = Math.round(v * Math.pow(10, d === undefined ? 2 : d)) / Math.pow(10, d === undefined ? 2 : d); return (r < 0 ? '− ' : '+ ') + R(Math.abs(r), d); }
  function par(v) { return v < 0 ? '(' + R(v, 0) + ')' : R(v, 0); }
  function cx(re, im, d) { return R(re, d) + ' ' + sgn(im, d) + 'i'; }
  function txt(svg, s, x, y, anchor) {
    var e = svgEl('text', { x: x, y: y, 'class': 'lbl', 'text-anchor': anchor || 'middle', style: 'font-size:10px' }, svg);
    e.textContent = s; return e;
  }
  function plane(svg, c) {
    var l = c.l === undefined ? 26 : c.l, r = 10, t = 10, b = 22;
    var sx = (c.W - l - r) / (c.x1 - c.x0), sy = (c.H - t - b) / (c.y1 - c.y0);
    function X(x) { return l + (x - c.x0) * sx; }
    function Y(y) { return c.H - b - (y - c.y0) * sy; }
    var v;
    for (v = Math.ceil(c.x0 / c.dx - 1e-9) * c.dx; v <= c.x1 + 1e-9; v += c.dx) {
      line(svg, X(v), t, X(v), c.H - b, Math.abs(v) < 1e-9 ? 'axis' : 'grid');
      if (Math.abs(v) > 1e-9) txt(svg, fmt(v, 2), X(v), c.H - b + 13);
    }
    for (v = Math.ceil(c.y0 / c.dy - 1e-9) * c.dy; v <= c.y1 + 1e-9; v += c.dy) {
      line(svg, l, Y(v), c.W - r, Y(v), Math.abs(v) < 1e-9 ? 'axis' : 'grid');
      if (Math.abs(v) > 1e-9) txt(svg, fmt(v, 2), l - 4, Y(v) + 3, 'end');
    }
    return { X: X, Y: Y, c: c };
  }
  /* path of y = f(x) with y clamped to the window */
  function cpath(P, f, a, b, n) {
    var d = '', i, x, y, lo = P.c.y0 - 1, hi = P.c.y1 + 1;
    for (i = 0; i <= n; i++) {
      x = a + (b - a) * i / n; y = f(x);
      if (!isFinite(y)) continue;
      y = Math.max(lo, Math.min(hi, y));
      d += (d ? 'L' : 'M') + P.X(x).toFixed(1) + ' ' + P.Y(y).toFixed(1);
    }
    return d;
  }
  function inWin(P, x, y) { return x >= P.c.x0 && x <= P.c.x1 && y >= P.c.y0 && y <= P.c.y1; }
  function ctlBox(root) { return html('div', { 'class': 'controls' }, root); }

  /* ---------- IB 1. exponential equation a·b^x = c ---------- */
  labs['ibs-logeq'] = function (root) {
    var st = { a: 2, b: 2, c: 20 };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 280, _('Graphs of y = a·b^x and y = c, and their intersection', 'Graphes de y = a·b^x et de y = c, et leur point d’intersection'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 280, x0: -2, x1: 6, y0: 0, y1: 60, dx: 1, dy: 10 });
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var hl = line(svg, 0, 0, 0, 0, 'dash');
    var pt = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    var vl = line(svg, 0, 0, 0, 0, 'seg');
    function update() {
      var a = st.a, b = st.b, c = st.c, s, x;
      cur.setAttribute('d', cpath(P, function (t) { return a * Math.pow(b, t); }, -2, 6, 200));
      hl.setAttribute('x1', P.X(-2)); hl.setAttribute('x2', P.X(6)); hl.setAttribute('y1', P.Y(c)); hl.setAttribute('y2', P.Y(c));
      s = FT('Equation: {0} × {1}^x = {2}. ', 'Équation : {0} × {1}^x = {2}. ', R(a, 1), R(b, 1), R(c, 0));
      if (b === 1) {
        pt.setAttribute('cx', -99); vl.setAttribute('x1', -99); vl.setAttribute('x2', -99);
        s += _('b = 1 gives a constant function: no useful solution.', 'b = 1 donne une fonction constante : pas de solution utile.');
      } else {
        x = Math.log(c / a) / Math.log(b);
        var y = a * Math.pow(b, x);
        var ok = inWin(P, x, c);
        pt.setAttribute('cx', ok ? P.X(x) : -99); pt.setAttribute('cy', P.Y(c));
        vl.setAttribute('x1', ok ? P.X(x) : -99); vl.setAttribute('x2', ok ? P.X(x) : -99); vl.setAttribute('y1', P.Y(c)); vl.setAttribute('y2', P.Y(0));
        s += FT('Take logarithms: x = ln({0}/{1}) ÷ ln {2} = {3}. Check: {1} × {2}^{3} = {4}. ', 'On prend les logarithmes : x = ln({0}/{1}) ÷ ln {2} = {3}. Vérification : {1} × {2}^{3} = {4}. ', R(c, 0), R(a, 1), R(b, 1), R(x, 4), R(y, 3));
        s += FT('Laws: log_{0}({1}) + log_{0}({2}) = {3} = log_{0}({4}).', 'Lois : log_{0}({1}) + log_{0}({2}) = {3} = log_{0}({4}).', R(b, 1), R(a, 1), R(c / a, 3), R(Math.log(a) / Math.log(b) + Math.log(c / a) / Math.log(b), 4), R(c, 0));
      }
      out.textContent = s;
    }
    slider(ctl, 'a', 0.5, 10, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', 0.5, 5, 0.5, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c', 1, 60, 1, st.c, function (v) { st.c = v; update(); });
    update();
  };

  /* ---------- IB 2. Argand diagram ---------- */
  labs['ibs-argand'] = function (root) {
    var st = { zr: 2, zi: 1, wr: 1, wi: 2 };
    var ctl = ctlBox(root);
    var svg = frame(root, 360, 360, _('Argand diagram with z, w, z + w and zw', 'Diagramme d’Argand avec z, w, z + w et zw'));
    var out = readout(root);
    var P = plane(svg, { W: 360, H: 360, x0: -8, x1: 8, y0: -8, y1: 8, dx: 2, dy: 2 });
    var arrows = {
      z: line(svg, 0, 0, 0, 0, 'curve'), w: line(svg, 0, 0, 0, 0, 'seg'),
      s: line(svg, 0, 0, 0, 0, 'dash'), p: line(svg, 0, 0, 0, 0, 'tangent')
    };
    Object.keys(arrows).forEach(function (k) { arrows[k].setAttribute('stroke-width', 2.5); });
    var dots = {};
    ['z', 'w', 's', 'p'].forEach(function (k) { dots[k] = svgEl('circle', { r: 4.5, 'class': k === 'z' ? 'pt' : 'pt2' }, svg); });
    var labels = {};
    ['z', 'w', 'z + w', 'zw'].forEach(function (k, i) { labels[['z', 'w', 's', 'p'][i]] = txt(svg, k, 0, 0, 'start'); });
    function place(k, re, im) {
      var ok = inWin(P, re, im);
      arrows[k].setAttribute('x1', P.X(0)); arrows[k].setAttribute('y1', P.Y(0));
      arrows[k].setAttribute('x2', ok ? P.X(re) : P.X(0)); arrows[k].setAttribute('y2', ok ? P.Y(im) : P.Y(0));
      dots[k].setAttribute('cx', ok ? P.X(re) : -99); dots[k].setAttribute('cy', P.Y(im));
      labels[k].setAttribute('x', ok ? P.X(re) + 6 : -99); labels[k].setAttribute('y', P.Y(im) - 6);
    }
    function update() {
      var a = st.zr, b = st.zi, c = st.wr, d = st.wi;
      var pr = a * c - b * d, pi = a * d + b * c;
      place('z', a, b); place('w', c, d); place('s', a + c, b + d); place('p', pr, pi);
      var mz = Math.hypot(a, b), mw = Math.hypot(c, d), mp = Math.hypot(pr, pi);
      var s = 'z = ' + cx(a, b, 1) + ', w = ' + cx(c, d, 1) + '. ';
      s += FT('|z| = {0}, |w| = {1}, |zw| = {2} and |z||w| = {3}. ', '|z| = {0}, |w| = {1}, |zw| = {2} et |z||w| = {3}. ', R(mz, 3), R(mw, 3), R(mp, 3), R(mz * mw, 3));
      if (mz > 0 && mw > 0) {
        var az = Math.atan2(b, a) * 180 / Math.PI, aw = Math.atan2(d, c) * 180 / Math.PI, ap = Math.atan2(pi, pr) * 180 / Math.PI;
        s += FT('arg z = {0}°, arg w = {1}°, arg(zw) = {2}° (mod 360°; arg z + arg w = {3}°). ', 'arg z = {0}°, arg w = {1}°, arg(zw) = {2}° (modulo 360° ; arg z + arg w = {3}°). ', R(az, 1), R(aw, 1), R(ap, 1), R(az + aw, 1));
      } else s += _('The argument of 0 is undefined. ', 'L’argument de 0 n’est pas défini. ');
      s += 'z + w = ' + cx(a + c, b + d, 1) + ', zw = ' + cx(pr, pi, 1) + '. ';
      s += FT('Conjugate of z: {0}; z × conjugate = {1} = |z|².', 'Conjugué de z : {0} ; z × conjugué = {1} = |z|².', cx(a, -b, 1), R(a * a + b * b, 2));
      if (!inWin(P, pr, pi)) s += _(' (zw is outside the window.)', ' (zw est hors de la fenêtre.)');
      out.textContent = s;
    }
    slider(ctl, 'Re z', -4, 4, 0.5, st.zr, function (v) { st.zr = v; update(); });
    slider(ctl, 'Im z', -4, 4, 0.5, st.zi, function (v) { st.zi = v; update(); });
    slider(ctl, 'Re w', -4, 4, 0.5, st.wr, function (v) { st.wr = v; update(); });
    slider(ctl, 'Im w', -4, 4, 0.5, st.wi, function (v) { st.wi = v; update(); });
    update();
  };

  /* ---------- IB 3. induction: odd numbers ---------- */
  labs['ibs-induction'] = function (root) {
    var st = { n: 4 };
    var ctl = ctlBox(root);
    var svg = frame(root, 320, 300, _('Square array of dots split into L-shaped layers of 1, 3, 5, … dots', 'Carré de points découpé en couches en L de 1, 3, 5, … points'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var n = st.n, i, j, cell = Math.min(24, 270 / n), k, sum = 0, terms = [];
      while (g.firstChild) g.removeChild(g.firstChild);
      for (i = 1; i <= n; i++) for (j = 1; j <= n; j++) {
        k = Math.max(i, j);
        svgEl('rect', { x: 20 + (j - 1) * cell, y: 10 + (i - 1) * cell, width: cell - 2, height: cell - 2, 'class': 'layer' + (k % 2) }, g);
      }
      for (i = 1; i <= n; i++) { terms.push(2 * i - 1); sum += 2 * i - 1; }
      var s = '1 + 3 + … + ' + (2 * n - 1) + ' = ' + sum + ' = ' + n + '² = ' + (n * n) + '. ';
      s += FT('Inductive step from n = {0} to {1}: add the new L-shaped layer of {2} dots, so {3} + {2} = {4} = {1}².', 'Passage de n = {0} à {1} : on ajoute la nouvelle couche en L de {2} points, donc {3} + {2} = {4} = {1}².', n, n + 1, 2 * n + 1, n * n, (n + 1) * (n + 1));
      out.textContent = s;
    }
    slider(ctl, 'n', 1, 12, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- IB 4. differential equation y' = ky ---------- */
  labs['ibs-ode'] = function (root) {
    var st = { k: 0.4, y0: 1, t: 2 };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 290, _('Slope field of y′ = ky with the solution curve through (0, y₀)', 'Champ de pentes de y′ = ky avec la courbe solution passant par (0, y₀)'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 290, x0: 0, x1: 5, y0: 0, y1: 8, dx: 1, dy: 1 });
    var field = svgEl('g', {}, svg);
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var tan = line(svg, 0, 0, 0, 0, 'tangent');
    var pt = svgEl('circle', { r: 5, 'class': 'pt2' }, svg);
    function update() {
      var k = st.k, y0 = st.y0, t = st.t, i, j, x, y, m, dx, dy, n;
      while (field.firstChild) field.removeChild(field.firstChild);
      for (i = 0; i <= 10; i++) for (j = 1; j <= 8; j++) {
        x = i * 0.5; y = j; m = k * y;
        n = Math.hypot(1, m * (P.Y(0) - P.Y(1)) / (P.X(1) - P.X(0)));
        dx = 0.12 / n; dy = m * dx;
        var e = line(field, P.X(x - dx), P.Y(y - dy), P.X(x + dx), P.Y(y + dy), 'grid');
        e.setAttribute('stroke-width', 1.5);
      }
      cur.setAttribute('d', cpath(P, function (u) { return y0 * Math.exp(k * u); }, 0, 5, 200));
      var yt = y0 * Math.exp(k * t), sl = k * yt;
      pt.setAttribute('cx', P.X(t)); pt.setAttribute('cy', P.Y(Math.min(yt, 8.5)));
      var a = t - 0.6, b = t + 0.6;
      tan.setAttribute('x1', P.X(a)); tan.setAttribute('y1', P.Y(yt + sl * (a - t)));
      tan.setAttribute('x2', P.X(b)); tan.setAttribute('y2', P.Y(yt + sl * (b - t)));
      var s = FT('y′ = {0}y, y(0) = {1}, so y = {1}e^({0}t). ', 'y′ = {0}y, y(0) = {1}, donc y = {1}e^({0}t). ', R(k, 2), R(y0, 1));
      s += FT('At t = {0}: y = {1}, slope y′ = {2} = k × y = {3} × {1}. ', 'En t = {0} : y = {1}, pente y′ = {2} = k × y = {3} × {1}. ', R(t, 1), R(yt, 3), R(sl, 3), R(k, 2));
      if (k > 0) s += FT('Doubling time ln 2 ÷ k = {0}.', 'Temps de doublement ln 2 ÷ k = {0}.', R(Math.LN2 / k, 3));
      else if (k < 0) s += FT('Half-life ln 2 ÷ |k| = {0}.', 'Demi-vie ln 2 ÷ |k| = {0}.', R(Math.LN2 / -k, 3));
      else s += _('k = 0: y is constant.', 'k = 0 : y est constante.');
      out.textContent = s;
    }
    slider(ctl, 'k', -0.6, 0.6, 0.1, st.k, function (v) { st.k = v; update(); });
    slider(ctl, 'y(0)', 0.5, 4, 0.5, st.y0, function (v) { st.y0 = v; update(); });
    slider(ctl, 't', 0, 5, 0.5, st.t, function (v) { st.t = v; update(); });
    update();
  };

  /* ---------- IB 5. binomial distribution, expectation, conditional ---------- */
  labs['ibs-prob'] = function (root) {
    var st = { n: 10, p: 0.3, k: 3 };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 260, _('Bar chart of the binomial distribution B(n, p)', 'Diagramme en barres de la loi binomiale B(n ; p)'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function comb(n, r) { var c = 1, i; for (i = 1; i <= r; i++) c = c * (n - r + i) / i; return c; }
    function update() {
      var n = st.n, p = st.p, k = Math.min(st.k, n), i, pm = [], tail = [], mx = 0;
      for (i = 0; i <= n; i++) { pm[i] = comb(n, i) * Math.pow(p, i) * Math.pow(1 - p, n - i); mx = Math.max(mx, pm[i]); }
      tail[n + 1] = 0;
      for (i = n; i >= 0; i--) tail[i] = tail[i + 1] + pm[i];
      while (g.firstChild) g.removeChild(g.firstChild);
      var w = 360 / (n + 1), base = 225, H = 190;
      line(g, 20, base, 390, base, 'axis');
      for (i = 0; i <= n; i++) {
        var h = H * pm[i] / (mx || 1);
        svgEl('rect', { x: 22 + i * w, y: base - h, width: Math.max(w - 3, 1), height: h, 'class': i >= k ? 'layer0' : 'layer1' }, g);
        if (n <= 12 || i % 2 === 0) txt(g, i, 22 + i * w + w / 2 - 1.5, base + 13);
      }
      var E = n * p, V = n * p * (1 - p);
      var s = FT('X ~ B({0}, {1}): E(X) = np = {2}, Var(X) = np(1 − p) = {3}. ', 'X ~ B({0} ; {1}) : E(X) = np = {2}, Var(X) = np(1 − p) = {3}. ', n, R(p, 2), R(E, 3), R(V, 3));
      s += FT('P(X = {0}) = {1}; P(X ≥ {0}) = {2}. ', 'P(X = {0}) = {1} ; P(X ≥ {0}) = {2}. ', k, R(pm[k], 4), R(tail[k], 4));
      if (k < n && tail[k] > 0) s += FT('Conditional: P(X ≥ {0} | X ≥ {1}) = P(X ≥ {0}) ÷ P(X ≥ {1}) = {2}.', 'Conditionnelle : P(X ≥ {0} | X ≥ {1}) = P(X ≥ {0}) ÷ P(X ≥ {1}) = {2}.', k + 1, k, R(tail[k + 1] / tail[k], 4));
      else s += _('Choose k < n to see a conditional probability.', 'Choisissez k < n pour voir une probabilité conditionnelle.');
      out.textContent = s;
    }
    slider(ctl, 'n', 2, 20, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, 'p', 0.05, 0.95, 0.05, st.p, function (v) { st.p = v; update(); });
    slider(ctl, 'k', 0, 20, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---------- IB 6. volume of revolution ---------- */
  labs['ibs-volume'] = function (root) {
    var FN = {
      'x²': { f: function (x) { return x * x; }, V: function (b) { return Math.PI * Math.pow(b, 5) / 5; } },
      '√x': { f: Math.sqrt, V: function (b) { return Math.PI * b * b / 2; } },
      'sin x': { f: Math.sin, V: function (b) { return Math.PI * (b / 2 - Math.sin(2 * b) / 4); } }
    };
    var st = { fn: 'x²', b: 1.5, N: 6 };
    var ctl = ctlBox(root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'vol-fn' }, wrap, 'y =');
    var sel = html('select', { id: 'vol-fn' }, wrap);
    Object.keys(FN).forEach(function (k) { html('option', { value: k }, sel, k); });
    sel.addEventListener('change', function () { st.fn = sel.value; update(); });
    var svg = frame(root, 400, 280, _('Region under a curve and its discs when rotated about the x-axis', 'Région sous une courbe et ses disques lors de la rotation autour de l’axe des x'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 280, x0: 0, x1: 2.5, y0: -4, y1: 4, dx: 0.5, dy: 1 });
    var g = svgEl('g', {}, svg);
    var top = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var bot = svgEl('path', { 'class': 'dash', fill: 'none' }, svg);
    function update() {
      var F = FN[st.fn], f = F.f, b = st.b, N = st.N, i, sum = 0, dx = b / N, xm, r, A = 0, M = 2000, u;
      while (g.firstChild) g.removeChild(g.firstChild);
      for (i = 0; i < N; i++) {
        xm = (i + 0.5) * dx; r = f(xm); sum += Math.PI * r * r * dx;
        svgEl('rect', { x: P.X(i * dx), y: P.Y(r), width: Math.max(P.X(dx) - P.X(0) - 1, 1), height: P.Y(-r) - P.Y(r), 'class': 'layer' + (i % 2), opacity: 0.6 }, g);
      }
      top.setAttribute('d', cpath(P, f, 0, b, 120));
      bot.setAttribute('d', cpath(P, function (x) { return -f(x); }, 0, b, 120));
      for (i = 0; i < M; i++) { u = (i + 0.5) * b / M; A += f(u) * b / M; }
      var ex = F.V(b);
      var s = FT('Region 0 ≤ x ≤ {0} under y = {1}; area = {2}. ', 'Région 0 ≤ x ≤ {0} sous y = {1} ; aire = {2}. ', R(b, 2), st.fn, R(A, 4));
      s += FT('{0} discs: sum of π r² Δx = {1}. Exact π∫ y² dx = {2} (error {3}).', '{0} disques : somme des π r² Δx = {1}. Valeur exacte π∫ y² dx = {2} (écart {3}).', N, R(sum, 4), R(ex, 4), R(Math.abs(sum - ex), 4));
      out.textContent = s;
    }
    slider(ctl, 'b', 0.25, 2, 0.25, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'N', 1, 40, 1, st.N, function (v) { st.N = v; update(); });
    update();
  };

  /* ---------- SAT 1. linear equation ax + b = cx + d ---------- */
  labs['ibs-lineq'] = function (root) {
    var st = { a: 3, b: -2, c: 1, d: 4 };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 290, _('Graphs of y = ax + b and y = cx + d', 'Graphes de y = ax + b et de y = cx + d'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 290, x0: -10, x1: 10, y0: -20, y1: 20, dx: 2, dy: 5 });
    var c1 = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), c2 = svgEl('path', { 'class': 'seg', fill: 'none' }, svg);
    c1.setAttribute('stroke-width', 3); c2.setAttribute('stroke-width', 3);
    var pt = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function update() {
      var a = st.a, b = st.b, c = st.c, d = st.d, s;
      c1.setAttribute('d', cpath(P, function (x) { return a * x + b; }, -10, 10, 2));
      c2.setAttribute('d', cpath(P, function (x) { return c * x + d; }, -10, 10, 2));
      s = FT('{0}x {1} = {2}x {3}. ', '{0}x {1} = {2}x {3}. ', R(a, 0), sgn(b, 0), R(c, 0), sgn(d, 0));
      if (a === c) {
        pt.setAttribute('cx', -99);
        s += b === d ? _('Same line: every x is a solution (infinitely many).', 'Droites confondues : tout x est solution (une infinité).') : _('Parallel lines: the variable cancels and leaves a false statement, so no solution.', 'Droites parallèles : la variable disparaît et il reste une égalité fausse, donc aucune solution.');
      } else {
        var x = (d - b) / (a - c), y = a * x + b, ok = inWin(P, x, y);
        pt.setAttribute('cx', ok ? P.X(x) : -99); pt.setAttribute('cy', P.Y(y));
        s += FT('Collect terms: ({0} − {1})x = {2} − {3}, so x = {4}. Check: left side {5}, right side {6}.', 'On regroupe : ({0} − {1})x = {2} − {3}, donc x = {4}. Vérification : membre de gauche {5}, membre de droite {6}.', R(a, 0), par(c), R(d, 0), par(b), R(x, 4), R(a * x + b, 4), R(c * x + d, 4));
      }
      out.textContent = s;
    }
    slider(ctl, 'a', -5, 5, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -10, 10, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c', -5, 5, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, 'd', -10, 10, 1, st.d, function (v) { st.d = v; update(); });
    update();
  };

  /* ---------- SAT 2. linear function in context, table and rate ---------- */
  labs['ibs-linfun'] = function (root) {
    var st = { m: 2.5, b: 10, i: 1, j: 4 };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 270, _('Graph of the cost y = mx + b with two chosen points', 'Graphe du coût y = mx + b avec deux points choisis'));
    var tbl = html('table', { 'class': 'tbl', 'aria-label': _('Table of values', 'Tableau de valeurs') }, root);
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 270, x0: 0, x1: 5.5, y0: 0, y1: 40, dx: 1, dy: 10 });
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg);
    var seg = line(svg, 0, 0, 0, 0, 'seg'); seg.setAttribute('stroke-width', 3);
    var p1 = svgEl('circle', { r: 5, 'class': 'pt' }, svg), p2 = svgEl('circle', { r: 5, 'class': 'pt2' }, svg);
    function update() {
      var m = st.m, b = st.b, i = st.i, j = st.j, x, head = '<tr><th>x</th>', row = '<tr><th>y</th>';
      cur.setAttribute('d', cpath(P, function (t) { return m * t + b; }, 0, 5.5, 2));
      for (x = 0; x <= 5; x++) { head += '<td>' + x + '</td>'; row += '<td>' + R(m * x + b, 2) + '</td>'; }
      tbl.innerHTML = head + '</tr>' + row + '</tr>';
      var yi = m * i + b, yj = m * j + b;
      p1.setAttribute('cx', P.X(i)); p1.setAttribute('cy', P.Y(Math.max(-1, Math.min(41, yi))));
      p2.setAttribute('cx', P.X(j)); p2.setAttribute('cy', P.Y(Math.max(-1, Math.min(41, yj))));
      seg.setAttribute('x1', P.X(i)); seg.setAttribute('y1', P.Y(Math.max(-1, Math.min(41, yi))));
      seg.setAttribute('x2', P.X(j)); seg.setAttribute('y2', P.Y(Math.max(-1, Math.min(41, yj))));
      var s = 'y = ' + R(m, 2) + 'x ' + sgn(b, 2) + '. ';
      s += FT('Intercept {0}: the value at x = 0 (a fixed fee or starting amount). Slope {1}: change in y per 1 unit of x. ', 'Ordonnée à l’origine {0} : la valeur en x = 0 (frais fixes ou montant de départ). Pente {1} : variation de y pour 1 unité de x. ', R(b, 2), R(m, 2));
      if (i === j) s += _('Choose two different x-values to compute a rate.', 'Choisissez deux valeurs de x différentes pour calculer un taux.');
      else s += FT('Rate between x = {0} and x = {1}: ({2} − {3}) ÷ ({1} − {0}) = {4}.', 'Taux entre x = {0} et x = {1} : ({2} − {3}) ÷ ({1} − {0}) = {4}.', i, j, R(yj, 2), R(yi, 2), R((yj - yi) / (j - i), 3));
      out.textContent = s;
    }
    slider(ctl, 'm', -5, 10, 0.5, st.m, function (v) { st.m = v; update(); });
    slider(ctl, 'b', 0, 30, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, _('from x', 'de x'), 0, 5, 1, st.i, function (v) { st.i = v; update(); });
    slider(ctl, _('to x', 'à x'), 0, 5, 1, st.j, function (v) { st.j = v; update(); });
    update();
  };

  /* ---------- SAT 3. similar triangles ---------- */
  labs['ibs-geom'] = function (root) {
    var st = { k: 2, w: 3, h: 4 };
    var ctl = ctlBox(root);
    var svg = frame(root, 420, 260, _('A triangle and a similar triangle enlarged by a scale factor k', 'Un triangle et un triangle semblable agrandi d’un facteur k'));
    var out = readout(root);
    var t1 = svgEl('polygon', { 'class': 'tri' }, svg), t2 = svgEl('polygon', { 'class': 'tri', opacity: 0.6 }, svg);
    t2.setAttribute('stroke-dasharray', '5 3');
    function update() {
      var k = st.k, w = st.w, h = st.h, u = Math.min(380 / (w * (1 + k) + 1), 220 / (h * Math.max(k, 1)));
      var bx = 15, by = 245;
      t1.setAttribute('points', bx + ',' + by + ' ' + (bx + w * u) + ',' + by + ' ' + bx + ',' + (by - h * u));
      var x0 = bx + w * u + 15;
      t2.setAttribute('points', x0 + ',' + by + ' ' + (x0 + k * w * u) + ',' + by + ' ' + x0 + ',' + (by - k * h * u));
      var A = w * h / 2, A2 = k * k * A, d = 5;
      var s = FT('Small triangle: legs {0} and {1}, area {2}. Large triangle: legs {3} and {4}, area {5}. ', 'Petit triangle : côtés de l’angle droit {0} et {1}, aire {2}. Grand triangle : {3} et {4}, aire {5}. ', R(w, 2), R(h, 2), R(A, 3), R(k * w, 2), R(k * h, 2), R(A2, 3));
      s += FT('Lengths × {0}; areas × {1} (= {2} ÷ {3}); volumes of similar solids × {4}. Example: prisms of depth {5} and {6}: volumes {7} and {8}.', 'Longueurs × {0} ; aires × {1} (= {2} ÷ {3}) ; volumes de solides semblables × {4}. Exemple : prismes de profondeur {5} et {6} : volumes {7} et {8}.', R(k, 2), R(k * k, 3), R(A2, 3), R(A, 3), R(k * k * k, 3), d, R(k * d, 2), R(A * d, 3), R(A2 * k * d, 3));
      out.textContent = s;
    }
    slider(ctl, 'k', 0.5, 3, 0.25, st.k, function (v) { st.k = v; update(); });
    slider(ctl, _('base', 'base'), 1, 6, 1, st.w, function (v) { st.w = v; update(); });
    slider(ctl, _('height', 'hauteur'), 1, 6, 1, st.h, function (v) { st.h = v; update(); });
    update();
  };

  /* ---------- SAT 4. margin of error ---------- */
  labs['ibs-margin'] = function (root) {
    var st = { ph: 55, n: 400, rows: [] };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 300, _('Confidence interval on a number line from 0 to 1, and simulated samples', 'Intervalle de confiance sur une droite graduée de 0 à 1, et échantillons simulés'));
    var out = readout(root);
    var X = function (v) { return 20 + v * 360; };
    var g = svgEl('g', {}, svg);
    function binom(n, p) { var c = 0, i; for (i = 0; i < n; i++) if (Math.random() < p) c++; return c; }
    function update() {
      var p = st.ph / 100, n = st.n, me = 1.96 * Math.sqrt(p * (1 - p) / n), lo = Math.max(0, p - me), hi = Math.min(1, p + me), i, v;
      while (g.firstChild) g.removeChild(g.firstChild);
      line(g, X(0), 270, X(1), 270, 'axis');
      for (v = 0; v <= 10; v++) { line(g, X(v / 10), 265, X(v / 10), 275, 'axis'); txt(g, R(v / 10, 1), X(v / 10), 290); }
      line(g, X(p), 15, X(p), 265, 'dash');
      var bar = line(g, X(lo), 40, X(hi), 40, 'curve'); bar.setAttribute('stroke-width', 6);
      svgEl('circle', { cx: X(p), cy: 40, r: 6, 'class': 'pt' }, g);
      txt(g, _('estimate ± margin', 'estimation ± marge'), X(p), 25);
      var cover = 0;
      st.rows.forEach(function (r, idx) {
        var y = 70 + idx * 9, ok = r.lo <= p && p <= r.hi;
        if (ok) cover++;
        var e = line(g, X(r.lo), y, X(r.hi), y, ok ? 'seg' : 'tangent'); e.setAttribute('stroke-width', 3);
      });
      var s = FT('Sample proportion {0}, n = {1}: margin of error ≈ 1.96 √(p̂(1 − p̂)/n) = {2}, interval [{3} ; {4}]. ', 'Proportion observée {0}, n = {1} : marge d’erreur ≈ 1,96 √(p̂(1 − p̂)/n) = {2}, intervalle [{3} ; {4}]. ', R(p, 2), n, R(me, 4), R(lo, 3), R(hi, 3));
      s += FT('With 4n = {0} the margin would be {1} (half as large). ', 'Avec 4n = {0} la marge serait {1} (moitié moins). ', 4 * n, R(me / 2, 4));
      if (st.rows.length) s += FT('Simulation: {0} of {1} intervals contain the true proportion {2}.', 'Simulation : {0} intervalles sur {1} contiennent la vraie proportion {2}.', cover, st.rows.length, R(p, 2));
      out.textContent = s;
    }
    slider(ctl, _('p̂ (%)', 'p̂ (%)'), 5, 95, 5, st.ph, function (v) { st.ph = v; st.rows = []; update(); });
    slider(ctl, 'n', 25, 1600, 25, st.n, function (v) { st.n = v; st.rows = []; update(); });
    button(ctl, _('Draw 20 random samples (true p = p̂)', 'Tirer 20 échantillons au hasard (p réel = p̂)'), function () {
      var p = st.ph / 100, i, q, m;
      st.rows = [];
      for (i = 0; i < 20; i++) {
        q = binom(st.n, p) / st.n; m = 1.96 * Math.sqrt(q * (1 - q) / st.n);
        st.rows.push({ lo: q - m, hi: q + m });
      }
      update();
    });
    update();
  };

  /* ---------- SAT 5. line and parabola ---------- */
  labs['ibs-linpar'] = function (root) {
    var st = { a: 1, b: -2, c: -3, m: 1, k: -3 };
    var ctl = ctlBox(root);
    var svg = frame(root, 400, 300, _('Parabola y = ax² + bx + c and line y = mx + k', 'Parabole y = ax² + bx + c et droite y = mx + k'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 300, x0: -6, x1: 6, y0: -10, y1: 10, dx: 2, dy: 5 });
    var par = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), ln = svgEl('path', { 'class': 'seg', fill: 'none' }, svg);
    ln.setAttribute('stroke-width', 3);
    var d1 = svgEl('circle', { r: 6, 'class': 'pt2' }, svg), d2 = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function update() {
      var a = st.a, b = st.b, c = st.c, m = st.m, k = st.k, s;
      par.setAttribute('d', cpath(P, function (x) { return a * x * x + b * x + c; }, -6, 6, 240));
      ln.setAttribute('d', cpath(P, function (x) { return m * x + k; }, -6, 6, 2));
      d1.setAttribute('cx', -99); d2.setAttribute('cx', -99);
      if (a === 0) { out.textContent = _('a = 0: this is a line, not a parabola. Choose a ≠ 0.', 'a = 0 : c’est une droite, pas une parabole. Choisissez a ≠ 0.'); return; }
      var B = b - m, C = c - k, D = B * B - 4 * a * C;
      s = FT('Set equal: {0}x² {1}x {2} = 0, discriminant Δ = {3}. ', 'On égale : {0}x² {1}x {2} = 0, discriminant Δ = {3}. ', R(a, 2), sgn(B, 2), sgn(C, 2), R(D, 2));
      if (D < 0) s += _('Δ < 0: the line and the parabola do not meet (no real solution).', 'Δ < 0 : la droite et la parabole ne se rencontrent pas (aucune solution réelle).');
      else {
        var x1 = (-B + Math.sqrt(D)) / (2 * a), x2 = (-B - Math.sqrt(D)) / (2 * a);
        [[d1, x1], [d2, x2]].forEach(function (e) {
          var y = m * e[1] + k, ok = inWin(P, e[1], y);
          e[0].setAttribute('cx', ok ? P.X(e[1]) : -99); e[0].setAttribute('cy', P.Y(y));
        });
        if (D === 0) s += FT('Δ = 0: the line touches the parabola (tangent) at {0}.', 'Δ = 0 : la droite est tangente à la parabole en {0}.', pair(R(x1, 3), R(m * x1 + k, 3)));
        else s += FT('Δ > 0: two intersection points, {0} and {1}.', 'Δ > 0 : deux points d’intersection, {0} et {1}.', pair(R(x1, 3), R(m * x1 + k, 3)), pair(R(x2, 3), R(m * x2 + k, 3)));
      }
      out.textContent = s;
    }
    slider(ctl, 'a', -3, 3, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -6, 6, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, 'c', -8, 8, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, 'm', -4, 4, 1, st.m, function (v) { st.m = v; update(); });
    slider(ctl, 'k', -8, 8, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };
})();
