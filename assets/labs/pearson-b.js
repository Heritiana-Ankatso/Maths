/* Pearson-track labs, second set (prb-…). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
      readout = L.readout, fmt = L.fmt, line = L.line, labs = L.labs;
  var EN = L.lang === 'en';
  var SEP = EN ? ', ' : ' ; ';
  function _(en, fr) { return L.t({ en: en, fr: fr }); }
  function FT(en, fr) {
    var a = arguments;
    return _(en, fr).replace(/\{(\d+)\}/g, function (m, i) { return a[+i + 2]; });
  }
  function R(x, d) { return fmt(x, d === undefined ? 2 : d); }
  function pair(x, y) { return ('(' + x + SEP + y + ')').replace(/-/g, '−'); }
  function txt(svg, s, x, y, anchor, cls) {
    var e = svgEl('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'middle', style: 'font-size:11px' }, svg);
    e.textContent = s; return e;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function frac(n, d) { var g = gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : n + '/' + d; }
  function minus(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function plane(svg, c) {
    var l = 26, r = 10, t = 10, b = 22;
    var sx = (c.W - l - r) / (c.x1 - c.x0), sy = (c.H - t - b) / (c.y1 - c.y0), v;
    function X(x) { return l + (x - c.x0) * sx; }
    function Y(y) { return c.H - b - (y - c.y0) * sy; }
    for (v = Math.ceil(c.x0); v <= c.x1; v += c.dx) {
      line(svg, X(v), t, X(v), c.H - b, v === 0 ? 'axis' : 'grid');
      if (v !== 0) txt(svg, minus(v), X(v), c.H - b + 13);
    }
    for (v = Math.ceil(c.y0); v <= c.y1; v += c.dy) {
      line(svg, l, Y(v), c.W - r, Y(v), v === 0 ? 'axis' : 'grid');
      if (v !== 0) txt(svg, minus(v), l - 4, Y(v) + 3, 'end');
    }
    return { X: X, Y: Y, l: l, r: c.W - r, t: t, b: c.H - b };
  }
  function clampInt(v, a, b) { return Math.max(a, Math.min(b, Math.round(v))); }
  function setS(s, v) { s.input.value = v; s.out.textContent = fmt(+v); }

  /* ---------- 1. indices, surds, logarithms ---------- */
  labs['prb-indices'] = function (root) {
    var st = { b: 2, u: 3, v: -1, n: 72 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'prb-base' }, wrap, _('base b', 'base b'));
    var sel = html('select', { id: 'prb-base' }, wrap);
    [2, 3, 10].forEach(function (b) { html('option', { value: b }, sel, String(b)); });
    sel.addEventListener('change', function () { st.b = +sel.value; update(); });
    var svg = frame(root, 420, 150, _('Exponent line: marks at u, v and u + v', 'Droite des exposants : repères en u, v et u + v'));
    var out = readout(root);
    function pw(b, e) { return e >= 0 ? String(Math.pow(b, e)) : '1/' + Math.pow(b, -e); }
    function simp(n) { var p = 1, q = n, k; for (k = Math.floor(Math.sqrt(n)); k >= 2; k--) { if (n % (k * k) === 0) { p = k; q = n / (k * k); break; } } return [p, q]; }
    var g = svgEl('g', {}, svg);
    function update() {
      var b = st.b, u = st.u, v = st.v, s = u + v, e0 = -6, e1 = 8, X = function (e) { return 20 + (e - e0) / (e1 - e0) * 380; };
      g.textContent = '';
      line(g, 20, 70, 400, 70, 'axis');
      for (var e = e0; e <= e1; e++) { line(g, X(e), 66, X(e), 74, 'axis'); if (e % 2 === 0) txt(g, minus(e), X(e), 90); }
      [[u, 'u', '#4a90c2', 50], [v, 'v', '#d9822b', 50], [s, 'u + v', '#2d7a4f', 30]].forEach(function (m) {
        var inr = m[0] >= e0 && m[0] <= e1;
        if (!inr) return;
        svgEl('circle', { cx: X(m[0]), cy: 70, r: 6, fill: m[2] }, g);
        txt(g, m[1] + ' = ' + minus(m[0]), X(m[0]), m[3]);
      });
      txt(g, _('exponent line (multiplying adds exponents)', 'droite des exposants (multiplier additionne les exposants)'), 210, 125);
      var q = simp(st.n), o = FT('b = {0}. x = b^u = {1}^{2} = {3} ; y = b^v = {1}^{4} = {5}. xy = b^(u+v) = {1}^{6} = {7}. ', 'b = {0}. x = b^u = {1}^{2} = {3} ; y = b^v = {1}^{4} = {5}. xy = b^(u+v) = {1}^{6} = {7}. ', b, b, minus(u), pw(b, u), minus(v), pw(b, v), minus(s), pw(b, s));
      o += FT('Logarithms: log_{0}(x) = {1}, log_{0}(y) = {2}, log_{0}(xy) = {3} = {1} + {2}, log_{0}(x/y) = {4}. ', 'Logarithmes : log_{0}(x) = {1}, log_{0}(y) = {2}, log_{0}(xy) = {3} = {1} + {2}, log_{0}(x/y) = {4}. ', b, minus(u), minus(v), minus(s), minus(u - v));
      if (q[1] === 1) o += FT('Surd: √{0} = {1} exactly.', 'Radical : √{0} = {1} exactement.', st.n, q[0]);
      else if (q[0] === 1) o += FT('Surd: √{0} cannot be simplified.', 'Radical : √{0} ne se simplifie pas.', st.n);
      else o += FT('Surd: √{0} = {1}√{2} (since {0} = {3} × {2}) ≈ {4}.', 'Radical : √{0} = {1}√{2} (car {0} = {3} × {2}) ≈ {4}.', st.n, q[0], q[1], q[0] * q[0], R(Math.sqrt(st.n), 4));
      out.textContent = o;
    }
    slider(ctl, _('u', 'u'), -3, 4, 1, st.u, function (v) { st.u = v; update(); });
    slider(ctl, _('v', 'v'), -3, 4, 1, st.v, function (v) { st.v = v; update(); });
    slider(ctl, _('n (for √n)', 'n (pour √n)'), 2, 200, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- 2. standard form, direct and inverse proportion ---------- */
  labs['prb-proportion'] = function (root) {
    var st = { inv: false, k: 6, x: 4, e: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var bt = button(ctl, '', function () { st.inv = !st.inv; update(); });
    var svg = frame(root, 400, 280, _('Graph of y against x for direct or inverse proportion', 'Graphe de y en fonction de x pour une proportionnalité directe ou inverse'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 280, x0: 0, x1: 10, y0: 0, y1: 30, dx: 1, dy: 5 });
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), pt = svgEl('circle', { r: 6, 'class': 'pt' }, svg), pt2 = svgEl('circle', { r: 5, fill: 'none', stroke: '#2d7a4f', 'stroke-width': 2 }, svg);
    function sf(v) {
      if (v === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(v)) + 1e-12), m = v / Math.pow(10, e);
      if (Math.abs(R(m, 3).replace(',', '.')) >= 10) { m /= 10; e++; }
      return R(m, 3) + ' × 10^' + minus(e);
    }
    function f(x) { return st.inv ? st.k / x : st.k * x; }
    function update() {
      bt.textContent = st.inv ? _('Inverse proportion: y = k/x (click to switch)', 'Proportion inverse : y = k/x (cliquer pour changer)') : _('Direct proportion: y = kx (click to switch)', 'Proportion directe : y = kx (cliquer pour changer)');
      var d = '', i, x, y, pen = false;
      for (i = 0; i <= 200; i++) {
        x = 0.2 + 9.8 * i / 200; y = f(x);
        if (y > 30) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + P.X(x).toFixed(1) + ' ' + P.Y(y).toFixed(1); pen = true;
      }
      cur.setAttribute('d', d);
      var y0 = f(st.x), y2 = f(2 * st.x);
      pt.setAttribute('cx', P.X(st.x)); pt.setAttribute('cy', P.Y(Math.min(y0, 30)));
      if (2 * st.x <= 10) { pt2.setAttribute('cx', P.X(2 * st.x)); pt2.setAttribute('cy', P.Y(Math.min(y2, 30))); pt2.style.display = ''; } else pt2.style.display = 'none';
      var sc = Math.pow(10, st.e), o = st.inv ? FT('y = k/x with k = {0}: at x = {1}, y = {2}. Doubling x (green ring, x = {3}) gives y = {4}: y is halved, and x × y = {5} stays constant. ', 'y = k/x avec k = {0} : pour x = {1}, y = {2}. Doubler x (anneau vert, x = {3}) donne y = {4} : y est divisé par 2 et x × y = {5} reste constant. ', R(st.k), R(st.x), R(y0), R(2 * st.x), R(y2), R(st.x * y0)) : FT('y = kx with k = {0}: at x = {1}, y = {2}. Doubling x (green ring, x = {3}) gives y = {4}: y is doubled, and y/x = {5} stays constant. ', 'y = kx avec k = {0} : pour x = {1}, y = {2}. Doubler x (anneau vert, x = {3}) donne y = {4} : y est doublé et y/x = {5} reste constant. ', R(st.k), R(st.x), R(y0), R(2 * st.x), R(y2), R(st.k));
      o += FT('Scaled by 10^{0}: y × 10^{0} = {1} (standard form).', 'Multiplié par 10^{0} : y × 10^{0} = {1} (écriture scientifique).', minus(st.e), sf(y0 * sc));
      out.textContent = o;
    }
    slider(ctl, 'k', 1, 20, 1, st.k, function (v) { st.k = v; update(); });
    slider(ctl, 'x', 0.5, 10, 0.5, st.x, function (v) { st.x = v; update(); });
    slider(ctl, _('power of ten', 'puissance de dix'), -3, 6, 1, st.e, function (v) { st.e = v; update(); });
    update();
  };

  /* ---------- 3. sets and Venn diagrams ---------- */
  labs['prb-venn'] = function (root) {
    var st = { N: 40, a: 18, b: 15, ab: 6 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 240, _('Venn diagram of sets A and B inside the universal set', 'Diagramme de Venn des ensembles A et B dans l’univers'));
    var out = readout(root);
    var g = svgEl('g', {}, svg), sN, sA, sB, sAB;
    function update() {
      st.ab = Math.min(st.ab, st.a, st.b);
      if (st.a + st.b - st.ab > st.N) st.ab = Math.max(0, st.a + st.b - st.N);
      if (st.ab > Math.min(st.a, st.b)) { st.a = Math.max(st.a, st.ab); st.b = Math.max(st.b, st.ab); }
      if (st.a + st.b - st.ab > st.N) { st.N = st.a + st.b - st.ab; }
      setS(sN, st.N); setS(sA, st.a); setS(sB, st.b); setS(sAB, st.ab);
      var onlyA = st.a - st.ab, onlyB = st.b - st.ab, uni = st.a + st.b - st.ab, outside = st.N - uni;
      g.textContent = '';
      svgEl('rect', { x: 10, y: 10, width: 380, height: 220, fill: 'none', stroke: '#888', 'stroke-width': 2 }, g);
      txt(g, 'ξ', 22, 28);
      svgEl('circle', { cx: 150, cy: 120, r: 80, fill: '#4a90c2', 'fill-opacity': 0.25, stroke: '#4a90c2', 'stroke-width': 2 }, g);
      svgEl('circle', { cx: 250, cy: 120, r: 80, fill: '#d9822b', 'fill-opacity': 0.25, stroke: '#d9822b', 'stroke-width': 2 }, g);
      txt(g, 'A', 90, 50); txt(g, 'B', 310, 50);
      txt(g, String(onlyA), 110, 125, 'middle', 'lbl strong'); txt(g, String(st.ab), 200, 125); txt(g, String(onlyB), 290, 125); txt(g, String(outside), 365, 215);
      out.textContent = FT('n(ξ) = {0}, n(A) = {1}, n(B) = {2}, n(A ∩ B) = {3}. Only A: {4}; only B: {5}; neither: {6}. n(A ∪ B) = {1} + {2} − {3} = {7}; n(A′) = {8}; n(A′ ∩ B) = {5}. Check: {4} + {3} + {5} + {6} = {0}.', 'n(ξ) = {0}, n(A) = {1}, n(B) = {2}, n(A ∩ B) = {3}. Seulement A : {4} ; seulement B : {5} ; ni l’un ni l’autre : {6}. n(A ∪ B) = {1} + {2} − {3} = {7} ; n(A′) = {8} ; n(A′ ∩ B) = {5}. Vérification : {4} + {3} + {5} + {6} = {0}.', st.N, st.a, st.b, st.ab, onlyA, onlyB, outside, uni, st.N - st.a);
    }
    sN = slider(ctl, 'n(ξ)', 10, 60, 1, st.N, function (v) { st.N = v; update(); });
    sA = slider(ctl, 'n(A)', 0, 40, 1, st.a, function (v) { st.a = v; update(); });
    sB = slider(ctl, 'n(B)', 0, 40, 1, st.b, function (v) { st.b = v; update(); });
    sAB = slider(ctl, 'n(A ∩ B)', 0, 40, 1, st.ab, function (v) { st.ab = v; update(); });
    update();
  };

  /* ---------- 4. tree diagram ---------- */
  labs['prb-tree'] = function (root) {
    var st = { r: 3, b: 5, rep: false };
    var ctl = html('div', { 'class': 'controls' }, root);
    var bt = button(ctl, '', function () { st.rep = !st.rep; update(); });
    var svg = frame(root, 420, 260, _('Tree diagram for two draws from a bag of red and blue counters', 'Arbre de probabilités pour deux tirages dans un sac de jetons rouges et bleus'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      bt.textContent = st.rep ? _('With replacement (click to switch)', 'Avec remise (cliquer pour changer)') : _('Without replacement (click to switch)', 'Sans remise (cliquer pour changer)');
      var T = st.r + st.b, cols = [['R', st.r], ['B', st.b]], paths = [], i, j;
      g.textContent = '';
      var ys1 = [65, 195], ys2 = [[30, 100], [160, 230]];
      svgEl('circle', { cx: 20, cy: 130, r: 4 }, g);
      for (i = 0; i < 2; i++) {
        var n1 = cols[i][1];
        line(g, 20, 130, 160, ys1[i], 'axis'); txt(g, cols[i][0], 160, ys1[i] - 8);
        txt(g, n1 + '/' + T, 80, (130 + ys1[i]) / 2 + (i ? 14 : -6));
        for (j = 0; j < 2; j++) {
          var n2 = (st.rep ? cols[j][1] : cols[j][1] - (i === j ? 1 : 0)), d2 = st.rep ? T : T - 1;
          line(g, 160, ys1[i], 320, ys2[i][j], 'axis'); txt(g, cols[j][0], 328, ys2[i][j] + 4, 'start');
          txt(g, n2 + '/' + d2, 240, (ys1[i] + ys2[i][j]) / 2 + (j ? 12 : -4));
          txt(g, frac(n1 * n2, T * d2), 385, ys2[i][j] + 4);
          paths.push({ n: n1 * n2, s: frac(n1 * n2, T * d2) });
        }
      }
      var D2 = T * (st.rep ? T : T - 1), sn = paths[0].n + paths[3].n, dn = paths[1].n + paths[2].n;
      out.textContent = FT('{0} red, {1} blue. P(RR) = {2}, P(RB) = {3}, P(BR) = {4}, P(BB) = {5}. P(same colour) = {6} ≈ {7}; P(different colours) = {8} ≈ {9}. The four add to {10}.', '{0} rouges, {1} bleus. P(RR) = {2}, P(RB) = {3}, P(BR) = {4}, P(BB) = {5}. P(même couleur) = {6} ≈ {7} ; P(couleurs différentes) = {8} ≈ {9}. Les quatre font {10}.', st.r, st.b, paths[0].s, paths[1].s, paths[2].s, paths[3].s, frac(sn, D2), R(sn / D2, 4), frac(dn, D2), R(dn / D2, 4), frac(sn + dn, D2));
    }
    slider(ctl, _('red counters', 'jetons rouges'), 1, 9, 1, st.r, function (v) { st.r = v; update(); });
    slider(ctl, _('blue counters', 'jetons bleus'), 1, 9, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---------- 5. histogram with unequal widths and cumulative frequency ---------- */
  labs['prb-histo'] = function (root) {
    var B = [0, 10, 20, 40, 80], st = { f: [12, 18, 20, 10] };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg1 = frame(root, 420, 190, _('Histogram with unequal class widths: the height is the frequency density', 'Histogramme à classes de largeurs inégales : la hauteur est la densité de fréquence'));
    var svg2 = frame(root, 420, 220, _('Cumulative frequency polygon with quartiles', 'Polygone des fréquences cumulées avec quartiles'));
    var out = readout(root);
    var g1 = svgEl('g', {}, svg1), g2 = svgEl('g', {}, svg2);
    function quant(p, cum) {
      var target = p * cum[4], i;
      for (i = 1; i <= 4; i++) if (cum[i] >= target) break;
      var lo = cum[i - 1], hi = cum[i];
      return hi === lo ? B[i - 1] : B[i - 1] + (target - lo) / (hi - lo) * (B[i] - B[i - 1]);
    }
    function update() {
      var cum = [0], i, N;
      for (i = 0; i < 4; i++) cum.push(cum[i] + st.f[i]);
      N = cum[4];
      var fd = st.f.map(function (f, k) { return f / (B[k + 1] - B[k]); }), mx = Math.max.apply(null, fd) * 1.15;
      var X1 = function (x) { return 30 + x / 80 * 370; }, Y1 = function (y) { return 160 - y / mx * 135; };
      g1.textContent = '';
      line(g1, 30, 160, 400, 160, 'axis'); line(g1, 30, 20, 30, 160, 'axis');
      fd.forEach(function (d, k) {
        svgEl('rect', { x: X1(B[k]), y: Y1(d), width: X1(B[k + 1]) - X1(B[k]), height: 160 - Y1(d), fill: '#4a90c2', 'fill-opacity': 0.55, stroke: '#2b5d83' }, g1);
        txt(g1, R(d, 2), (X1(B[k]) + X1(B[k + 1])) / 2, Y1(d) - 4);
      });
      B.forEach(function (b) { txt(g1, String(b), X1(b), 174); });
      txt(g1, _('frequency density', 'densité de fréquence'), 70, 14);
      var X2 = function (x) { return 36 + x / 80 * 364; }, Y2 = function (y) { return 190 - y / N * 165; };
      g2.textContent = '';
      line(g2, 36, 190, 400, 190, 'axis'); line(g2, 36, 20, 36, 190, 'axis');
      [0.25, 0.5, 0.75, 1].forEach(function (p) { line(g2, 36, Y2(p * N), 400, Y2(p * N), 'grid'); txt(g2, R(p * N, 1), 32, Y2(p * N) + 3, 'end'); });
      var d = '';
      cum.forEach(function (c, k) { d += (k ? 'L' : 'M') + X2(B[k]).toFixed(1) + ' ' + Y2(c).toFixed(1); });
      svgEl('path', { d: d, 'class': 'curve', fill: 'none' }, g2);
      B.forEach(function (b, k) { svgEl('circle', { cx: X2(b), cy: Y2(cum[k]), r: 3, fill: '#2b5d83' }, g2); txt(g2, String(b), X2(b), 205); });
      var q1 = quant(0.25, cum), m = quant(0.5, cum), q3 = quant(0.75, cum);
      [[q1, 0.25, 'Q1'], [m, 0.5, 'Q2'], [q3, 0.75, 'Q3']].forEach(function (z) {
        line(g2, 36, Y2(z[1] * N), X2(z[0]), Y2(z[1] * N), 'dash'); line(g2, X2(z[0]), Y2(z[1] * N), X2(z[0]), 190, 'dash');
        svgEl('circle', { cx: X2(z[0]), cy: Y2(z[1] * N), r: 5, 'class': 'pt' }, g2); txt(g2, z[2], X2(z[0]) + 12, Y2(z[1] * N) + 14);
      });
      out.textContent = FT('Frequencies {0}; total {1}. Frequency densities {2}. Using linear interpolation: lower quartile Q1 ≈ {3}, median ≈ {4}, upper quartile Q3 ≈ {5}, interquartile range ≈ {6}.', 'Effectifs {0} ; total {1}. Densités de fréquence {2}. Par interpolation linéaire : premier quartile Q1 ≈ {3}, médiane ≈ {4}, troisième quartile Q3 ≈ {5}, écart interquartile ≈ {6}.', st.f.join(SEP), N, fd.map(function (v) { return R(v, 2); }).join(SEP), R(q1, 2), R(m, 2), R(q3, 2), R(q3 - q1, 2));
    }
    [0, 1, 2, 3].forEach(function (k) {
      slider(ctl, _('frequency of ', 'effectif de ') + B[k] + '–' + B[k + 1], 1, 40, 1, st.f[k], function (v) { st.f[k] = v; update(); });
    });
    update();
  };

  /* ---------- 6. sector, cylinder, cone, sphere ---------- */
  labs['prb-solids'] = function (root) {
    var st = { s: 'sector', r: 5, h: 8, th: 120 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'prb-shape' }, wrap, _('shape', 'figure'));
    var sel = html('select', { id: 'prb-shape' }, wrap);
    [['sector', _('sector', 'secteur')], ['cylinder', _('cylinder', 'cylindre')], ['cone', _('cone', 'cône')], ['sphere', _('sphere', 'sphère')]].forEach(function (o) { html('option', { value: o[0] }, sel, o[1]); });
    sel.addEventListener('change', function () { st.s = sel.value; update(); });
    var svg = frame(root, 400, 250, _('Sketch of the chosen shape', 'Schéma de la figure choisie'));
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var PI = Math.PI;
    function update() {
      var r = st.r, h = st.h, th = st.th, k = 16, o;
      g.textContent = '';
      if (st.s === 'sector') {
        var R0 = 100, a = th * PI / 180, cx = 150, cy = 125, x0 = cx + R0 * Math.cos(-a / 2), y0 = cy + R0 * Math.sin(-a / 2), x1 = cx + R0 * Math.cos(a / 2), y1 = cy + R0 * Math.sin(a / 2);
        svgEl('path', { d: 'M' + cx + ' ' + cy + 'L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'A' + R0 + ' ' + R0 + ' 0 ' + (th > 180 ? 1 : 0) + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Z', fill: '#d9822b', 'fill-opacity': 0.35, stroke: '#a85c10', 'stroke-width': 2 }, g);
        txt(g, 'r = ' + R(r, 1), cx + 40, cy - 6); txt(g, 'θ = ' + th + '°', cx - 40, cy + 4);
        var arc = th / 360 * 2 * PI * r, area = th / 360 * PI * r * r;
        o = FT('Sector radius {0}, angle {1}°. Arc length = {1}/360 × 2π × {0} = {2}π ≈ {3}. Area = {1}/360 × π × {0}² = {4}π ≈ {5}. Perimeter = arc + 2r ≈ {6}.', 'Secteur de rayon {0}, angle {1}°. Longueur d’arc = {1}/360 × 2π × {0} = {2}π ≈ {3}. Aire = {1}/360 × π × {0}² = {4}π ≈ {5}. Périmètre = arc + 2r ≈ {6}.', R(r, 1), th, R(th / 360 * 2 * r, 3), R(arc, 2), R(th / 360 * r * r, 3), R(area, 2), R(arc + 2 * r, 2));
      } else if (st.s === 'sphere') {
        svgEl('circle', { cx: 200, cy: 125, r: 90, fill: '#4a90c2', 'fill-opacity': 0.3, stroke: '#2b5d83', 'stroke-width': 2 }, g);
        svgEl('ellipse', { cx: 200, cy: 125, rx: 90, ry: 25, fill: 'none', stroke: '#2b5d83', 'stroke-dasharray': '4 3' }, g);
        line(g, 200, 125, 290, 125, 'axis'); txt(g, 'r = ' + R(r, 1), 245, 118);
        o = FT('Sphere radius {0}. Volume = 4/3 π r³ = {1}π ≈ {2}. Surface area = 4π r² = {3}π ≈ {4}.', 'Sphère de rayon {0}. Volume = 4/3 π r³ = {1}π ≈ {2}. Aire = 4π r² = {3}π ≈ {4}.', R(r, 1), R(4 / 3 * r * r * r, 3), R(4 / 3 * PI * r * r * r, 2), R(4 * r * r, 2), R(4 * PI * r * r, 2));
      } else {
        var w = r * k, hh = h * k * 0.9, top = 125 - hh / 2, bot = 125 + hh / 2, cx2 = 200;
        if (st.s === 'cylinder') {
          svgEl('rect', { x: cx2 - w, y: top, width: 2 * w, height: hh, fill: '#4a90c2', 'fill-opacity': 0.3, stroke: '#2b5d83', 'stroke-width': 2 }, g);
          svgEl('ellipse', { cx: cx2, cy: top, rx: w, ry: 12, fill: '#4a90c2', 'fill-opacity': 0.3, stroke: '#2b5d83', 'stroke-width': 2 }, g);
          svgEl('ellipse', { cx: cx2, cy: bot, rx: w, ry: 12, fill: 'none', stroke: '#2b5d83', 'stroke-dasharray': '4 3' }, g);
          o = FT('Cylinder r = {0}, h = {1}. Volume = πr²h = {2}π ≈ {3}. Curved area = 2πrh = {4}π; total surface area = 2πr(r + h) = {5}π ≈ {6}.', 'Cylindre r = {0}, h = {1}. Volume = πr²h = {2}π ≈ {3}. Aire latérale = 2πrh = {4}π ; aire totale = 2πr(r + h) = {5}π ≈ {6}.', R(r, 1), R(h, 1), R(r * r * h, 2), R(PI * r * r * h, 2), R(2 * r * h, 2), R(2 * r * (r + h), 2), R(2 * PI * r * (r + h), 2));
        } else {
          var l = Math.sqrt(r * r + h * h);
          svgEl('path', { d: 'M' + cx2 + ' ' + top + 'L' + (cx2 - w) + ' ' + bot + 'A' + w + ' 12 0 0 0 ' + (cx2 + w) + ' ' + bot + 'Z', fill: '#4a90c2', 'fill-opacity': 0.3, stroke: '#2b5d83', 'stroke-width': 2 }, g);
          svgEl('ellipse', { cx: cx2, cy: bot, rx: w, ry: 12, fill: 'none', stroke: '#2b5d83', 'stroke-dasharray': '4 3' }, g);
          txt(g, 'l', cx2 + w / 2 + 8, (top + bot) / 2);
          o = FT('Cone r = {0}, h = {1}, slant height l = √(r² + h²) = {2}. Volume = ⅓πr²h = {3}π ≈ {4}. Curved area = πrl ≈ {5}; total surface area = πr(r + l) ≈ {6}.', 'Cône r = {0}, h = {1}, génératrice l = √(r² + h²) = {2}. Volume = ⅓πr²h = {3}π ≈ {4}. Aire latérale = πrl ≈ {5} ; aire totale = πr(r + l) ≈ {6}.', R(r, 1), R(h, 1), R(l, 3), R(r * r * h / 3, 3), R(PI * r * r * h / 3, 2), R(PI * r * l, 2), R(PI * r * (r + l), 2));
        }
      }
      out.textContent = o;
    }
    slider(ctl, 'r', 1, 10, 0.5, st.r, function (v) { st.r = v; update(); });
    slider(ctl, 'h', 1, 10, 0.5, st.h, function (v) { st.h = v; update(); });
    slider(ctl, 'θ (°)', 10, 350, 10, st.th, function (v) { st.th = v; update(); });
    update();
  };

  /* ---------- 7. completing the square ---------- */
  labs['prb-complsq'] = function (root) {
    var st = { b: -6, c: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, _('Graph of y = x² + bx + c with its vertex', 'Graphe de y = x² + bx + c avec son sommet'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 290, x0: -8, x1: 8, y0: -10, y1: 20, dx: 2, dy: 5 });
    var cur = svgEl('path', { 'class': 'curve', fill: 'none' }, svg), ax = svgEl('line', { 'class': 'dash' }, svg), v = svgEl('circle', { r: 6, 'class': 'pt' }, svg), gr = svgEl('g', {}, svg);
    function update() {
      var b = st.b, c = st.c, h = -b / 2, k = c - b * b / 4, d = '', i, x, y, pen = false;
      for (i = 0; i <= 320; i++) { x = -8 + 16 * i / 320; y = x * x + b * x + c; if (y > 20 || y < -10) { pen = false; continue; } d += (pen ? 'L' : 'M') + P.X(x).toFixed(1) + ' ' + P.Y(y).toFixed(1); pen = true; }
      cur.setAttribute('d', d);
      ax.setAttribute('x1', P.X(h)); ax.setAttribute('x2', P.X(h)); ax.setAttribute('y1', P.t); ax.setAttribute('y2', P.b);
      v.setAttribute('cx', P.X(h)); v.setAttribute('cy', P.Y(Math.max(-10, Math.min(20, k))));
      gr.textContent = '';
      var D = b * b - 4 * c, o = FT('x² {0} {1}x {2} {3} = (x {4} {5})² {6} {7}. Vertex {8}, axis of symmetry x = {9}. ', 'x² {0} {1}x {2} {3} = (x {4} {5})² {6} {7}. Sommet {8}, axe de symétrie x = {9}. ', b < 0 ? '−' : '+', Math.abs(b), c < 0 ? '−' : '+', Math.abs(c), b < 0 ? '−' : '+', R(Math.abs(b) / 2, 1), k < 0 ? '−' : '+', R(Math.abs(k), 2), pair(R(h, 1), R(k, 2)), R(h, 1));
      if (D > 0) {
        var s = Math.sqrt(D) / 2;
        [h - s, h + s].forEach(function (rt) { svgEl('circle', { cx: P.X(rt), cy: P.Y(0), r: 5, fill: '#2d7a4f' }, gr); });
        o += FT('Roots x = {0} ± √{1} ≈ {2} and {3}.', 'Racines x = {0} ± √{1} ≈ {2} et {3}.', R(h, 1), R(-k, 2), R(h - s, 3), R(h + s, 3));
      } else if (D === 0) o += _('One repeated root (the vertex touches the x-axis).', 'Une racine double (le sommet touche l’axe des x).');
      else o += _('No real roots: the vertex is above the x-axis.', 'Pas de racine réelle : le sommet est au-dessus de l’axe des x.');
      out.textContent = o;
    }
    slider(ctl, 'b', -10, 10, 1, st.b, function (v2) { st.b = v2; update(); });
    slider(ctl, 'c', -10, 20, 1, st.c, function (v2) { st.c = v2; update(); });
    update();
  };

  /* ---------- 8. coordinate geometry ---------- */
  labs['prb-coord'] = function (root) {
    var st = { x1: -4, y1: -1, x2: 2, y2: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 320, _('Segment AB, its midpoint and its perpendicular bisector', 'Segment AB, son milieu et sa médiatrice'));
    var out = readout(root);
    var P = plane(svg, { W: 400, H: 320, x0: -10, x1: 10, y0: -10, y1: 10, dx: 2, dy: 2 });
    var g = svgEl('g', {}, svg);
    function clipLine(px, py, dx, dy, cls, colour) {
      var ts = [], t;
      [[-10, 0], [10, 0]].forEach(function (s) { if (dx !== 0) { t = (s[0] - px) / dx; ts.push(t); } });
      [[-10, 1], [10, 1]].forEach(function (s) { if (dy !== 0) { t = (s[0] - py) / dy; ts.push(t); } });
      var lo = -1e9, hi = 1e9;
      if (dx !== 0) { var a = (-10 - px) / dx, b = (10 - px) / dx; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b)); }
      if (dy !== 0) { var c = (-10 - py) / dy, d = (10 - py) / dy; lo = Math.max(lo, Math.min(c, d)); hi = Math.min(hi, Math.max(c, d)); }
      var e = line(g, P.X(px + lo * dx), P.Y(py + lo * dy), P.X(px + hi * dx), P.Y(py + hi * dy), cls);
      if (colour) e.setAttribute('stroke', colour);
    }
    function update() {
      var x1 = st.x1, y1 = st.y1, x2 = st.x2, y2 = st.y2, dx = x2 - x1, dy = y2 - y1;
      g.textContent = '';
      if (dx === 0 && dy === 0) { out.textContent = _('A and B are the same point: choose two different points.', 'A et B sont le même point : choisissez deux points différents.'); return; }
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.sqrt(dx * dx + dy * dy);
      clipLine(x1, y1, dx, dy, 'curve');
      clipLine(mx, my, -dy, dx, 'dash', '#2d7a4f');
      [[x1, y1, 'A'], [x2, y2, 'B']].forEach(function (p) { svgEl('circle', { cx: P.X(p[0]), cy: P.Y(p[1]), r: 5, 'class': 'pt' }, g); txt(g, p[2], P.X(p[0]) + 10, P.Y(p[1]) - 8); });
      svgEl('circle', { cx: P.X(mx), cy: P.Y(my), r: 5, fill: '#2d7a4f' }, g); txt(g, 'M', P.X(mx) + 10, P.Y(my) - 8);
      var grad = dx === 0 ? _('undefined (vertical line)', 'non défini (droite verticale)') : frac(dy, dx), perp = dx === 0 ? '0' : (dy === 0 ? _('undefined', 'non défini') : frac(-dx, dy));
      var rhs = (x2 * x2 - x1 * x1 + y2 * y2 - y1 * y1) / 2;
      out.textContent = FT('A{0}, B{1}. Gradient of AB = {2}. Midpoint M = {3}. Length AB = √{4} ≈ {5}. Gradient of a perpendicular = {6}. Perpendicular bisector: {7}x {8} {9}y = {10}.', 'A{0}, B{1}. Pente de (AB) = {2}. Milieu M = {3}. Longueur AB = √{4} ≈ {5}. Pente d’une perpendiculaire = {6}. Médiatrice : {7}x {8} {9}y = {10}.', pair(minus(x1), minus(y1)), pair(minus(x2), minus(y2)), grad, pair(R(mx, 1), R(my, 1)), dx * dx + dy * dy, R(len, 3), perp, minus(dx), dy < 0 ? '−' : '+', Math.abs(dy), R(rhs, 1).replace('-', '−'));
    }
    slider(ctl, 'x(A)', -8, 8, 1, st.x1, function (v) { st.x1 = v; update(); });
    slider(ctl, 'y(A)', -8, 8, 1, st.y1, function (v) { st.y1 = v; update(); });
    slider(ctl, 'x(B)', -8, 8, 1, st.x2, function (v) { st.x2 = v; update(); });
    slider(ctl, 'y(B)', -8, 8, 1, st.y2, function (v) { st.y2 = v; update(); });
    update();
  };

  /* ---------- 9. binomial expansion of (1 + x)^n ---------- */
  labs['prb-binom'] = function (root) {
    var st = { n: 6, x: 0.2, m: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 420, 220, _('Bars showing the terms of the expansion of (1 + x)^n', 'Barres montrant les termes du développement de (1 + x)^n'));
    var out = readout(root), sM;
    var g = svgEl('g', {}, svg);
    function C(n, k) { var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
    function update() {
      var n = st.n, x = st.x, m = Math.min(st.m, n + 1), k, terms = [], sum = 0, cs = [];
      sM.input.max = n + 1; if (st.m > n + 1) { st.m = n + 1; setS(sM, st.m); }
      g.textContent = '';
      for (k = 0; k <= n; k++) { cs.push(C(n, k)); terms.push(C(n, k) * Math.pow(x, k)); if (k < m) sum += terms[k]; }
      var mx = Math.max.apply(null, terms.map(Math.abs).concat([1e-9])), bw = 380 / (n + 1);
      line(g, 20, 110, 400, 110, 'axis');
      terms.forEach(function (t, i) {
        var hgt = t / mx * 80, x0 = 20 + i * bw + 3;
        svgEl('rect', { x: x0, y: hgt >= 0 ? 110 - hgt : 110, width: bw - 6, height: Math.abs(hgt), fill: i < m ? '#4a90c2' : '#bbb', 'fill-opacity': 0.8 }, g);
        txt(g, 'x^' + i, x0 + (bw - 6) / 2, 205);
        txt(g, String(cs[i]), x0 + (bw - 6) / 2, 192);
      });
      var exact = Math.pow(1 + x, n);
      out.textContent = FT('(1 + x)^{0} has coefficients {1}. With x = {2}: exact value {3}. Sum of the first {4} terms = {5}; difference {6}. Grey bars are the terms left out.', '(1 + x)^{0} a pour coefficients {1}. Avec x = {2} : valeur exacte {3}. Somme des {4} premiers termes = {5} ; écart {6}. Les barres grises sont les termes omis.', n, cs.join(SEP), R(x, 2), R(exact, 6), m, R(sum, 6), R(exact - sum, 6));
    }
    slider(ctl, 'n', 1, 12, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, 'x', -0.5, 0.5, 0.05, st.x, function (v) { st.x = Math.round(v * 100) / 100; update(); });
    sM = slider(ctl, _('terms kept', 'termes conservés'), 1, 13, 1, st.m, function (v) { st.m = v; update(); });
    update();
  };
})();
