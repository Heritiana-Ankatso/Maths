/* Figures of the Malagasy track (prefix mg-). Vanilla JS, no network, no storage. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, line = L.line, grid = L.grid, fmt = L.fmt, clamp = L.clamp, t = L.t, labs = L.labs;
  function ar(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  function text(svg, s, x, y, anchor) {
    var e = svgEl('text', { x: x, y: y, 'class': 'lbl', 'text-anchor': anchor || 'middle' }, svg);
    e.textContent = s; return e;
  }
  function sg(b) { return (b < 0 ? ' − ' : ' + ') + Math.abs(b); }
  function setSlider(s, v) { s.input.value = v; s.out.textContent = fmt(+v); }

  /* ---------- fractions: equivalent bars ---------- */
  labs['mg-fraction'] = function (root) {
    var T = t({
      fr: { p: 'Numérateur p', q: 'Dénominateur q', k: 'Multiplicateur k', alt: 'Deux barres égales découpées en parts',
        out: function (p, q, kp, kq, d) { return p + '/' + q + ' = ' + kp + '/' + kq + ' · valeur décimale : ' + d; } },
      mg: { p: 'Isa ambony p', q: 'Isa ambany q', k: 'Mpampitombo k', alt: 'Bara roa mitovy lavany zarazaraina ho ampahany',
        out: function (p, q, kp, kq, d) { return p + '/' + q + ' = ' + kp + '/' + kq + ' · sanda ambiny : ' + d; } },
      en: { p: 'Numerator p', q: 'Denominator q', k: 'Multiplier k', alt: 'Two equal bars cut into parts',
        out: function (p, q, kp, kq, d) { return p + '/' + q + ' = ' + kp + '/' + kq + ' · decimal value: ' + d; } }
    });
    var st = { p: 3, q: 4, k: 2 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 150, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sp, sq;
    function bar(y, n, filled, label) {
      var w = 360 / n;
      for (var i = 0; i < n; i++) {
        svgEl('rect', { x: 20 + i * w, y: y, width: w, height: 36, 'class': i < filled ? 'sq1' : 'tri' }, g);
      }
      text(g, label, 200, y + 58);
    }
    function update() {
      if (st.p > st.q) { st.p = st.q; setSlider(sp, st.p); }
      g.textContent = '';
      bar(8, st.q, st.p, st.p + '/' + st.q);
      bar(80, st.q * st.k, st.p * st.k, (st.p * st.k) + '/' + (st.q * st.k));
      out.textContent = T.out(st.p, st.q, st.p * st.k, st.q * st.k, fmt(st.p / st.q, 3));
    }
    sp = slider(ctl, T.p, 0, 12, 1, st.p, function (v) { st.p = v; update(); });
    sq = slider(ctl, T.q, 1, 12, 1, st.q, function (v) { st.q = v; update(); });
    slider(ctl, T.k, 1, 4, 1, st.k, function (v) { st.k = v; update(); });
    update();
  };

  /* ---------- balance: a·x + b = c ---------- */
  labs['mg-balance'] = function (root) {
    var T = t({
      fr: { a: 'a', b: 'b', c: 'c', x: 'Essai pour x', alt: 'Balance : a·x + b à gauche, c à droite',
        left: 'gauche', right: 'droite',
        heavy: function (s) { return 'Le plateau de ' + s + ' est plus lourd.'; },
        eq: 'Équilibre ! Cette valeur de x est la solution.',
        out: function (a, b, c, x, l, r) { return a + '·' + x + sg(b) + ' = ' + l + ' · c = ' + r; } },
      mg: { a: 'a', b: 'b', c: 'c', x: 'Andrana ho an’ny x', alt: 'Mizana : a·x + b eo ankavia, c eo ankavanana',
        left: 'ankavia', right: 'ankavanana',
        heavy: function (s) { return 'Mavesatra kokoa ny lafiny ' + s + '.'; },
        eq: 'Mitovy ! Ity sanda ity ho an’ny x no vahaolana.',
        out: function (a, b, c, x, l, r) { return a + '·' + x + sg(b) + ' = ' + l + ' · c = ' + r; } },
      en: { a: 'a', b: 'b', c: 'c', x: 'Trial value for x', alt: 'Balance: a·x + b on the left, c on the right',
        left: 'left', right: 'right',
        heavy: function (s) { return 'The ' + s + ' side is heavier.'; },
        eq: 'Balanced! This value of x is the solution.',
        out: function (a, b, c, x, l, r) { return a + '·' + x + sg(b) + ' = ' + l + ' · c = ' + r; } }
    });
    var st = { a: 2, b: 3, c: 11, x: 1 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      var l = st.a * st.x + st.b, r = st.c, diff = l - r;
      var th = clamp(diff * 1.5, -18, 18) * Math.PI / 180;
      var cx = 200, cy = 70, h = 140;
      var lx = cx - h * Math.cos(th), ly = cy + h * Math.sin(th), rx = cx + h * Math.cos(th), ry = cy - h * Math.sin(th);
      g.textContent = '';
      line(g, cx, cy, cx, 230, 'axis'); line(g, 150, 230, 250, 230, 'axis');
      line(g, lx, ly, rx, ry, 'curve');
      svgEl('circle', { cx: cx, cy: cy, r: 5, 'class': 'dot' }, g);
      [[lx, ly, a2(st.a, st.x, st.b), fmt(l, 1), 'sq1'], [rx, ry, 'c', String(r), 'sq2']].forEach(function (p) {
        line(g, p[0], p[1], p[0], p[1] + 40, 'dash');
        svgEl('rect', { x: p[0] - 55, y: p[1] + 40, width: 110, height: 34, rx: 6, 'class': p[4] }, g);
        text(g, p[2], p[0], p[1] + 62);
        text(g, '= ' + p[3], p[0], p[1] + 96);
      });
      var msg = diff === 0 ? T.eq : T.heavy(diff > 0 ? T.left : T.right);
      out.textContent = T.out(st.a, st.b, st.c, fmt(st.x, 1), fmt(l, 1), r) + ' · ' + msg;
    }
    function a2(a, x, b) { return a + '·' + fmt(x, 1) + sg(b); }
    slider(ctl, T.a, 1, 5, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, -9, 9, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.c, 0, 30, 1, st.c, function (v) { st.c = v; update(); });
    slider(ctl, T.x, -10, 15, 0.5, st.x, function (v) { st.x = v; update(); });
    update();
  };

  /* ---------- proportional table and graph: price of rice ---------- */
  labs['mg-proportion'] = function (root) {
    var T = t({
      fr: { p: 'Prix d’un kg (Ar)', q: 'Quantité (kg)', alt: 'Graphique du prix en fonction de la quantité',
        xl: 'kg', yl: 'Ar',
        out: function (q, c, p) { return q + ' kg → ' + c + ' Ar · prix ÷ quantité = ' + p + ' Ar/kg (toujours pareil)'; },
        zero: 'Quantité 0 : le prix est 0 Ar. Le point (0 ; 0) est toujours sur la droite.' },
      mg: { p: 'Vidin’ny kilao iray (Ar)', q: 'Habetsany (kg)', alt: 'Sary mampiseho ny vidiny araka ny habetsany',
        xl: 'kg', yl: 'Ar',
        out: function (q, c, p) { return q + ' kg → ' + c + ' Ar · vidiny ÷ habetsany = ' + p + ' Ar/kg (mitovy foana)'; },
        zero: 'Habetsany 0 : 0 Ar ny vidiny. Ny teboka (0 ; 0) dia eo amin’ny tsipika foana.' },
      en: { p: 'Price of 1 kg (Ar)', q: 'Quantity (kg)', alt: 'Graph of price against quantity',
        xl: 'kg', yl: 'Ar',
        out: function (q, c, p) { return q + ' kg → ' + c + ' Ar · price ÷ quantity = ' + p + ' Ar/kg (always the same)'; },
        zero: 'Quantity 0: the price is 0 Ar. The point (0, 0) is always on the line.' }
    });
    var st = { p: 2500, q: 4 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.alt);
    var out = readout(root);
    var ox = 50, oy = 265, sx = 32, sy = 230 / 50000;
    for (var i = 0; i <= 10; i++) line(svg, ox + i * sx, 20, ox + i * sx, oy, i === 0 ? 'axis' : 'grid');
    for (var j = 0; j <= 5; j++) { line(svg, ox, oy - j * 10000 * sy, ox + 10 * sx, oy - j * 10000 * sy, j === 0 ? 'axis' : 'grid'); text(svg, ar(j * 10000), ox - 4, oy - j * 10000 * sy + 4, 'end'); }
    for (i = 0; i <= 10; i += 2) text(svg, String(i), ox + i * sx, oy + 16);
    text(svg, T.xl, ox + 10 * sx + 4, oy + 16, 'start');
    text(svg, T.yl, ox, 14, 'middle');
    var ln = line(svg, 0, 0, 0, 0, 'curve');
    var drop = line(svg, 0, 0, 0, 0, 'dash');
    var pt = svgEl('circle', { r: 6, 'class': 'pt' }, svg);
    function update() {
      ln.setAttribute('x1', ox); ln.setAttribute('y1', oy);
      ln.setAttribute('x2', ox + 10 * sx); ln.setAttribute('y2', oy - 10 * st.p * sy);
      var X = ox + st.q * sx, Y = oy - st.q * st.p * sy;
      pt.setAttribute('cx', X); pt.setAttribute('cy', Y);
      drop.setAttribute('x1', X); drop.setAttribute('y1', Y); drop.setAttribute('x2', X); drop.setAttribute('y2', oy);
      out.textContent = st.q === 0 ? T.zero : T.out(fmt(st.q, 1), ar(st.q * st.p), ar(st.p));
    }
    slider(ctl, T.p, 500, 5000, 100, st.p, function (v) { st.p = v; update(); });
    slider(ctl, T.q, 0, 10, 0.5, st.q, function (v) { st.q = v; update(); });
    update();
  };

  /* ---------- Thales: two points on two sides ---------- */
  labs['mg-thales'] = function (root) {
    var T = t({
      fr: { t: 'Position de M sur [AB]', s: 'Position de N sur [AC]', alt: 'Triangle ABC avec les points M et N',
        par: 'MN est parallèle à BC : les trois rapports sont égaux.', npar: 'MN n’est pas parallèle à BC : les rapports diffèrent.',
        out: function (a, b, c) { return 'AM/AB = ' + a + ' · AN/AC = ' + b + ' · MN/BC = ' + c; } },
      mg: { t: 'Toerana misy ny M amin’ny [AB]', s: 'Toerana misy ny N amin’ny [AC]', alt: 'Telozoro ABC misy ny teboka M sy N',
        par: 'Mifanitsy ny MN sy BC : mitovy ny tahan’ny telo.', npar: 'Tsy mifanitsy ny MN sy BC : tsy mitovy ny tahana.',
        out: function (a, b, c) { return 'AM/AB = ' + a + ' · AN/AC = ' + b + ' · MN/BC = ' + c; } },
      en: { t: 'Position of M on [AB]', s: 'Position of N on [AC]', alt: 'Triangle ABC with points M and N',
        par: 'MN is parallel to BC: the three ratios are equal.', npar: 'MN is not parallel to BC: the ratios differ.',
        out: function (a, b, c) { return 'AM/AB = ' + a + ' · AN/AC = ' + b + ' · MN/BC = ' + c; } }
    });
    var st = { t: 0.4, s: 0.7 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, T.alt);
    var out = readout(root);
    var A = [200, 30], B = [50, 250], C = [350, 250];
    svgEl('polygon', { points: [A, B, C].join(' '), 'class': 'tri' }, svg);
    var mn = line(svg, 0, 0, 0, 0, 'seg');
    mn.setAttribute('stroke-width', 3);
    var M = svgEl('circle', { r: 6, 'class': 'pt' }, svg), N = svgEl('circle', { r: 6, 'class': 'pt' }, svg);
    text(svg, 'A', A[0], A[1] - 10); text(svg, 'B', B[0] - 14, B[1] + 16); text(svg, 'C', C[0] + 14, C[1] + 16);
    var lm = text(svg, 'M', 0, 0), ln = text(svg, 'N', 0, 0);
    function pos(P, Q, k) { return [P[0] + k * (Q[0] - P[0]), P[1] + k * (Q[1] - P[1])]; }
    function update() {
      var m = pos(A, B, st.t), n = pos(A, C, st.s);
      M.setAttribute('cx', m[0]); M.setAttribute('cy', m[1]); N.setAttribute('cx', n[0]); N.setAttribute('cy', n[1]);
      lm.setAttribute('x', m[0] - 16); lm.setAttribute('y', m[1] + 4); ln.setAttribute('x', n[0] + 16); ln.setAttribute('y', n[1] + 4);
      mn.setAttribute('x1', m[0]); mn.setAttribute('y1', m[1]); mn.setAttribute('x2', n[0]); mn.setAttribute('y2', n[1]);
      var ratio = Math.hypot(n[0] - m[0], n[1] - m[1]) / Math.hypot(C[0] - B[0], C[1] - B[1]);
      out.textContent = T.out(fmt(st.t, 2), fmt(st.s, 2), fmt(ratio, 2)) + ' · ' + (Math.abs(st.t - st.s) < 0.001 ? T.par : T.npar);
    }
    slider(ctl, T.t, 0.1, 1, 0.05, st.t, function (v) { st.t = v; update(); });
    slider(ctl, T.s, 0.1, 1, 0.05, st.s, function (v) { st.s = v; update(); });
    update();
  };

  /* ---------- area and perimeter of a rectangle ---------- */
  labs['mg-area'] = function (root) {
    var T = t({
      fr: { l: 'Longueur (m)', w: 'Largeur (m)', fix: 'Clôture fixe : 24 m de périmètre', alt: 'Rectangle quadrillé en mètres carrés',
        out: function (p, a) { return 'Périmètre = 2 × (L + l) = ' + p + ' m · Aire = L × l = ' + a + ' m²'; } },
      mg: { l: 'Lavany (m)', w: 'Sakany (m)', fix: 'Manodidina raikitra : 24 m', alt: 'Efatra-zoro mahitsizoro zarazaraina ho metatra efamira',
        out: function (p, a) { return 'Manodidina = 2 × (lavany + sakany) = ' + p + ' m · Velarana = lavany × sakany = ' + a + ' m²'; } },
      en: { l: 'Length (m)', w: 'Width (m)', fix: 'Fixed fence: perimeter 24 m', alt: 'Rectangle divided into square metres',
        out: function (p, a) { return 'Perimeter = 2 × (L + W) = ' + p + ' m · Area = L × W = ' + a + ' m²'; } }
    });
    var st = { l: 8, w: 4, fix: false };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var sl, sw;
    var k = 13;
    function update() {
      g.textContent = '';
      var x0 = 20, y0 = 20;
      svgEl('rect', { x: x0, y: y0, width: st.l * k, height: st.w * k, 'class': 'sq1' }, g);
      for (var i = 1; i < st.l; i++) line(g, x0 + i * k, y0, x0 + i * k, y0 + st.w * k, 'grid');
      for (var j = 1; j < st.w; j++) line(g, x0, y0 + j * k, x0 + st.l * k, y0 + j * k, 'grid');
      text(g, st.l + ' m', x0 + st.l * k / 2, y0 + st.w * k + 18);
      text(g, st.w + ' m', x0 + st.l * k + 22, y0 + st.w * k / 2 + 4);
      out.textContent = T.out(2 * (st.l + st.w), st.l * st.w);
    }
    sl = slider(ctl, T.l, 1, 20, 1, st.l, function (v) {
      st.l = v;
      if (st.fix) { st.l = Math.min(v, 11); st.w = 12 - st.l; setSlider(sl, st.l); setSlider(sw, st.w); }
      update();
    });
    sw = slider(ctl, T.w, 1, 20, 1, st.w, function (v) {
      st.w = v;
      if (st.fix) { st.w = Math.min(v, 11); st.l = 12 - st.w; setSlider(sl, st.l); setSlider(sw, st.w); }
      update();
    });
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    var cb = html('input', { type: 'checkbox', id: 'mg-fix' }, wrap);
    html('label', { 'for': 'mg-fix' }, wrap, T.fix);
    cb.addEventListener('change', function () {
      st.fix = cb.checked;
      if (st.fix) { st.l = Math.min(st.l, 11); st.w = 12 - st.l; setSlider(sl, st.l); setSlider(sw, st.w); }
      update();
    });
    update();
  };

  /* ---------- statistics: mean, median, mode, range ---------- */
  labs['mg-stats'] = function (root) {
    var T = t({
      fr: { v: 'Dernière note', alt: 'Diagramme en points des notes sur 20', mean: 'moyenne', med: 'médiane',
        out: function (m, md, mo, r) { return 'Moyenne = ' + m + ' · médiane = ' + md + ' · mode = ' + mo + ' · étendue = ' + r; } },
      mg: { v: 'Naotiny farany', alt: 'Sary misy teboka ny naotiny amin’ny 20', mean: 'salan’isa', med: 'median',
        out: function (m, md, mo, r) { return 'Salan’isa = ' + m + ' · median = ' + md + ' · mode = ' + mo + ' · elanelana = ' + r; } },
      en: { v: 'Last mark', alt: 'Dot plot of marks out of 20', mean: 'mean', med: 'median',
        out: function (m, md, mo, r) { return 'Mean = ' + m + ' · median = ' + md + ' · mode = ' + mo + ' · range = ' + r; } }
    });
    var base = [8, 10, 12, 12, 14, 9], st = { v: 15 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 240, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var ox = 20, sx = 18, oy = 190;
    function X(v) { return ox + v * sx; }
    function update() {
      var d = base.concat([st.v]).sort(function (a, b) { return a - b; }), n = d.length, sum = 0, i;
      for (i = 0; i < n; i++) sum += d[i];
      var mean = sum / n, med = n % 2 ? d[(n - 1) / 2] : (d[n / 2 - 1] + d[n / 2]) / 2;
      var cnt = {}, best = 0;
      d.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; if (cnt[v] > best) best = cnt[v]; });
      var modes = Object.keys(cnt).filter(function (v) { return cnt[v] === best; }).map(Number).sort(function (a, b) { return a - b; });
      g.textContent = '';
      line(g, ox, oy, ox + 20 * sx, oy, 'axis');
      for (i = 0; i <= 20; i += 2) text(g, String(i), X(i), oy + 18);
      var seen = {};
      d.forEach(function (v) { seen[v] = (seen[v] || 0) + 1; svgEl('circle', { cx: X(v), cy: oy - 10 - (seen[v] - 1) * 16, r: 7, 'class': 'pt2' }, g); });
      var a = line(g, X(mean), 20, X(mean), oy, 'tangent'), b = line(g, X(med), 20, X(med), oy, 'seg');
      a.setAttribute('stroke-width', 3); b.setAttribute('stroke-width', 2);
      text(g, T.mean, X(mean), 14); text(g, T.med, X(med), 34);
      out.textContent = T.out(fmt(mean, 2), fmt(med, 1), modes.join(' / '), d[n - 1] - d[0]);
    }
    slider(ctl, T.v, 0, 20, 1, st.v, function (v) { st.v = v; update(); });
    update();
  };

  /* ---------- affine function ---------- */
  labs['mg-affine'] = function (root) {
    var T = t({
      fr: { alt: 'Droite d’équation y = ax + b',
        out: function (a, b, z) { return 'f(x) = ' + a + '·x' + sg(+b) + ' · f(0) = ' + b + ' · ' + z; },
        zero: function (x) { return 'f(x) = 0 pour x = ' + x; }, none: 'a = 0 : la droite est horizontale, f est constante.' },
      mg: { alt: 'Tsipika misy ny y = ax + b',
        out: function (a, b, z) { return 'f(x) = ' + a + '·x' + sg(+b) + ' · f(0) = ' + b + ' · ' + z; },
        zero: function (x) { return 'f(x) = 0 rehefa x = ' + x; }, none: 'a = 0 : tsipika mitsivalana ny sary, tsy miova ny f.' },
      en: { alt: 'Line y = ax + b',
        out: function (a, b, z) { return 'f(x) = ' + a + '·x' + sg(+b) + ' · f(0) = ' + b + ' · ' + z; },
        zero: function (x) { return 'f(x) = 0 when x = ' + x; }, none: 'a = 0: the line is horizontal, f is constant.' }
    });
    var st = { a: 2, b: -3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.alt);
    var out = readout(root);
    var W = 400, H = 300, ox = 200, oy = 150, sx = 33.33, sy = 18.75;
    grid(svg, W, H, ox, oy, sx, sy, [-6, 6], [-8, 8]);
    var ln = line(svg, 0, 0, 0, 0, 'curve');
    ln.setAttribute('stroke-width', 3);
    var p0 = svgEl('circle', { r: 6, 'class': 'pt' }, svg), pz = svgEl('circle', { r: 6, 'class': 'pt2' }, svg);
    function update() {
      var a = st.a, b = st.b;
      ln.setAttribute('x1', ox - 6 * sx); ln.setAttribute('y1', oy - (b - 6 * a) * sy);
      ln.setAttribute('x2', ox + 6 * sx); ln.setAttribute('y2', oy - (b + 6 * a) * sy);
      p0.setAttribute('cx', ox); p0.setAttribute('cy', oy - b * sy);
      var z;
      if (a === 0) { pz.setAttribute('cx', -99); z = T.none; }
      else { var r = -b / a; pz.setAttribute('cx', ox + r * sx); pz.setAttribute('cy', oy); z = T.zero(fmt(r, 2)); }
      out.textContent = T.out(fmt(a, 1), fmt(b, 1), z);
    }
    slider(ctl, 'a', -3, 3, 0.5, st.a, function (v) { st.a = v; update(); });
    slider(ctl, 'b', -5, 5, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---------- probability: a bag of 10 balls ---------- */
  labs['mg-proba'] = function (root) {
    var T = t({
      fr: { r: 'Boules rouges (sur 10)', d1: 'Tirer 1 fois', d10: 'Tirer 10 fois', d100: 'Tirer 100 fois', d1000: 'Tirer 1000 fois', reset: 'Effacer',
        alt: 'Sac de 10 boules et fréquence des boules rouges tirées',
        out: function (n, k, f, p) { return n === 0 ? 'Aucun tirage. On remet la boule après chaque tirage.' : n + ' tirages · rouges : ' + k + ' · fréquence observée : ' + f + ' · probabilité : ' + p; } },
      mg: { r: 'Baolina mena (amin’ny 10)', d1: 'Maka indray mandeha', d10: 'Maka in-10', d100: 'Maka in-100', d1000: 'Maka in-1000', reset: 'Fafao',
        alt: 'Kitapo misy baolina 10 sy ny haavon’ny baolina mena voaray',
        out: function (n, k, f, p) { return n === 0 ? 'Mbola tsy nisy fakana. Averina ao anaty kitapo ny baolina aorian’ny fakana tsirairay.' : 'Fakana ' + n + ' · mena : ' + k + ' · isan’ny mena ÷ isan’ny fakana : ' + f + ' · mety hitranga : ' + p; } },
      en: { r: 'Red balls (out of 10)', d1: 'Draw once', d10: 'Draw 10 times', d100: 'Draw 100 times', d1000: 'Draw 1000 times', reset: 'Clear',
        alt: 'Bag of 10 balls and frequency of red balls drawn',
        out: function (n, k, f, p) { return n === 0 ? 'No draws yet. The ball is put back after each draw.' : n + ' draws · red: ' + k + ' · observed frequency: ' + f + ' · probability: ' + p; } }
    });
    var st = { r: 3, n: 0, k: 0 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      for (var i = 0; i < 10; i++) svgEl('circle', { cx: 40 + i * 35, cy: 30, r: 13, fill: i < st.r ? '#c0392b' : '#9aa3b2', stroke: 'currentColor' }, g);
      var oy = 230, h = 150, f = st.n ? st.k / st.n : 0;
      line(g, 40, oy, 360, oy, 'axis');
      svgEl('rect', { x: 150, y: oy - f * h, width: 100, height: f * h, 'class': 'bar' }, g);
      svgEl('circle', { cx: 200, cy: oy - st.r / 10 * h, r: 7, 'class': 'pt2' }, g);
      text(g, '0', 30, oy + 4, 'end'); text(g, '1', 30, oy - h + 4, 'end');
      out.textContent = T.out(st.n, st.k, fmt(f, 3), fmt(st.r / 10, 2));
    }
    function draw(m) { for (var i = 0; i < m; i++) { st.n++; if (Math.floor(Math.random() * 10) < st.r) st.k++; } update(); }
    slider(ctl, T.r, 0, 10, 1, st.r, function (v) { st.r = v; st.n = 0; st.k = 0; update(); });
    button(ctl, T.d1, function () { draw(1); });
    button(ctl, T.d10, function () { draw(10); });
    button(ctl, T.d100, function () { draw(100); });
    button(ctl, T.d1000, function () { draw(1000); });
    button(ctl, T.reset, function () { st.n = 0; st.k = 0; update(); });
    update();
  };
  /* ================= new figures (lessons 11-18) ================= */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function sn(v) { return v < 0 ? '\u2212' + Math.abs(v) : String(v); }
  function par(v) { return v < 0 ? '(' + sn(v) + ')' : String(v); }
  function psn(v) { return v < 0 ? '(\u2212' + Math.abs(v) + ')' : '(+' + v + ')'; }

  /* ---------- decimals: place value and fractions ---------- */
  labs['mg-decimal'] = function (root) {
    var sep = L.lang === 'en' ? '.' : ',';
    var T = t({
      fr: { n: 'Unités', t: 'Dixièmes', h: 'Centièmes', alt: 'Carré de 100 cases (un entier) et droite graduée entre deux entiers',
        out: function (d, num, den, sf) { return d + ' = ' + num + '/' + den + (sf ? ' = ' + sf : '') + ' · ' + 'valeur = ' + d; } },
      mg: { n: 'Isa manontolo', t: 'Ampahasampolo (1/10)', h: 'Ampahanjato (1/100)', alt: 'Efamira misy efamira kely 100 (iray manontolo) sy tsipika misy fanisana eo anelanelan’ny isa manontolo roa',
        out: function (d, num, den, sf) { return d + ' = ' + num + '/' + den + (sf ? ' = ' + sf : ''); } },
      en: { n: 'Units', t: 'Tenths', h: 'Hundredths', alt: 'Square of 100 cells (one whole) and a number line between two whole numbers',
        out: function (d, num, den, sf) { return d + ' = ' + num + '/' + den + (sf ? ' = ' + sf : ''); } }
    });
    var st = { n: 2, t: 3, h: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var k = 16, x0 = 20, y0 = 10, i, j;
      for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) {
        var on = i < st.t || (i === st.t && j >= 10 - st.h);
        svgEl('rect', { x: x0 + i * k, y: y0 + j * k, width: k, height: k, 'class': on ? 'sq1' : 'tri', 'stroke-width': 1 }, g);
      }
      var lx = 210, lw = 170, ly = 120;
      line(g, lx, ly, lx + lw, ly, 'axis');
      for (i = 0; i <= 10; i++) line(g, lx + i * lw / 10, ly - (i % 5 === 0 ? 8 : 4), lx + i * lw / 10, ly + (i % 5 === 0 ? 8 : 4), 'axis');
      text(g, String(st.n), lx, ly + 24); text(g, String(st.n + 1), lx + lw, ly + 24);
      var v = (st.t * 10 + st.h) / 100;
      svgEl('circle', { cx: lx + v * lw, cy: ly, r: 6, 'class': 'pt' }, g);
      var num = st.n * 100 + st.t * 10 + st.h, den = 100, d = gcd(num, den);
      var ds = st.n + sep + st.t + st.h;
      text(g, ds, lx + lw / 2, 70);
      out.textContent = T.out(ds, num, den, d > 1 ? (num / d) + '/' + (den / d) : '');
    }
    slider(ctl, T.n, 0, 9, 1, st.n, function (v) { st.n = v; update(); });
    slider(ctl, T.t, 0, 9, 1, st.t, function (v) { st.t = v; update(); });
    slider(ctl, T.h, 0, 9, 1, st.h, function (v) { st.h = v; update(); });
    update();
  };

  /* ---------- relative numbers on a number line ---------- */
  labs['mg-signed'] = function (root) {
    var T = t({
      fr: { a: 'Départ a', b: 'Nombre b', alt: 'Droite graduée de −16 à 16 avec deux flèches partant de a',
        out: function (a, b, s, d, dist) { return psn(a).replace('(+', '(') + ' + ' + psn(b) + ' = ' + s + ' · ' + psn(a).replace('(+', '(') + ' − ' + psn(b) + ' = ' + d + ' · distance entre a et b = ' + dist; } },
      mg: { a: 'Fiandohana a', b: 'Isa b', alt: 'Tsipika misy fanisana hatramin’ny −16 ka hatramin’ny 16 misy zana-tsipika roa mivoaka avy amin’ny a',
        out: function (a, b, s, d, dist) { return psn(a).replace('(+', '(') + ' + ' + psn(b) + ' = ' + s + ' · ' + psn(a).replace('(+', '(') + ' − ' + psn(b) + ' = ' + d + ' · elanelana eo amin’ny a sy b = ' + dist; } },
      en: { a: 'Start a', b: 'Number b', alt: 'Number line from −16 to 16 with two arrows starting at a',
        out: function (a, b, s, d, dist) { return psn(a).replace('(+', '(') + ' + ' + psn(b) + ' = ' + s + ' · ' + psn(a).replace('(+', '(') + ' − ' + psn(b) + ' = ' + d + ' · distance between a and b = ' + dist; } }
    });
    var st = { a: -3, b: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 200, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var ox = 200, u = 11.5, oy = 100;
    function X(v) { return ox + v * u; }
    function update() {
      g.textContent = '';
      line(g, X(-16), oy, X(16), oy, 'axis');
      for (var i = -16; i <= 16; i++) {
        line(g, X(i), oy - (i % 4 === 0 ? 6 : 3), X(i), oy + (i % 4 === 0 ? 6 : 3), 'axis');
        if (i % 4 === 0) text(g, sn(i), X(i), oy + 22);
      }
      var s = st.a + st.b, d = st.a - st.b;
      var l1 = line(g, X(st.a), oy - 26, X(s), oy - 26, 'seg'); l1.setAttribute('stroke-width', 3);
      var l2 = line(g, X(st.a), oy + 44, X(d), oy + 44, 'tangent'); l2.setAttribute('stroke-width', 3);
      line(g, X(st.a), oy - 26, X(st.a), oy, 'dash'); line(g, X(s), oy - 26, X(s), oy, 'dash');
      line(g, X(st.a), oy + 44, X(st.a), oy, 'dash'); line(g, X(d), oy + 44, X(d), oy, 'dash');
      svgEl('circle', { cx: X(st.a), cy: oy, r: 6, 'class': 'dot' }, g);
      svgEl('circle', { cx: X(s), cy: oy, r: 6, 'class': 'pt' }, g);
      svgEl('circle', { cx: X(d), cy: oy, r: 6, 'class': 'pt2' }, g);
      out.textContent = T.out(st.a, st.b, sn(s), sn(d), Math.abs(st.a - st.b));
    }
    slider(ctl, T.a, -8, 8, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, -8, 8, 1, st.b, function (v) { st.b = v; update(); });
    update();
  };

  /* ---------- powers and square roots ---------- */
  labs['mg-power'] = function (root) {
    var T = t({
      fr: { b: 'Base b', n: 'Exposant n', alt: 'Carré de côté b découpé en b × b petits carrés',
        out: function (b, n, prod, v, sq) { return b + '^' + n + ' = ' + prod + ' = ' + v + ' · ' + b + '² = ' + sq + ' et √' + sq + ' = ' + b; } },
      mg: { b: 'Fototra b', n: 'Herin’isa n', alt: 'Efamira manana lafiny b zarazaraina ho efamira kely b × b',
        out: function (b, n, prod, v, sq) { return b + '^' + n + ' = ' + prod + ' = ' + v + ' · ' + b + '² = ' + sq + ' ary √' + sq + ' = ' + b; } },
      en: { b: 'Base b', n: 'Exponent n', alt: 'Square of side b cut into b × b small squares',
        out: function (b, n, prod, v, sq) { return b + '^' + n + ' = ' + prod + ' = ' + v + ' · ' + b + '² = ' + sq + ' and √' + sq + ' = ' + b; } }
    });
    var st = { b: 4, n: 3 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 250, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var k = 18, x0 = 20, y0 = 16;
      for (var i = 0; i < st.b; i++) for (var j = 0; j < st.b; j++) svgEl('rect', { x: x0 + i * k, y: y0 + j * k, width: k, height: k, 'class': 'sq1' }, g);
      text(g, st.b + ' × ' + st.b + ' = ' + st.b * st.b, x0 + st.b * k + 90, y0 + 30, 'middle');
      var prod = [], v = 1, i2;
      for (i2 = 0; i2 < st.n; i2++) { prod.push(st.b); v *= st.b; }
      out.textContent = T.out(st.b, st.n, st.n === 0 ? '1' : prod.join(' × '), ar(v), st.b * st.b);
    }
    slider(ctl, T.b, 1, 12, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.n, 0, 5, 1, st.n, function (v) { st.n = v; update(); });
    update();
  };

  /* ---------- system of two equations, graphically ---------- */
  labs['mg-system'] = function (root) {
    var T = t({
      fr: { alt: 'Deux droites et leur point d’intersection',
        one: function (x, y) { return 'Une seule solution : x = ' + x + ' et y = ' + y + ' (point d’intersection).'; },
        far: function (x, y) { return 'Une seule solution : x = ' + x + ' et y = ' + y + ' (hors de la fenêtre).'; },
        par: 'Droites parallèles distinctes : aucune solution.', same: 'Même droite : une infinité de solutions.',
        d1: 'Droite 1 : y = ', d2: 'Droite 2 : y = ' },
      mg: { alt: 'Tsipika roa sy ny teboka misy azy roa',
        one: function (x, y) { return 'Vahaolana iray ihany : x = ' + x + ' ary y = ' + y + ' (teboka iray tapahin’ny tsipika roa).'; },
        far: function (x, y) { return 'Vahaolana iray ihany : x = ' + x + ' ary y = ' + y + ' (ivelan’ny sary).'; },
        par: 'Tsipika mifanitsy, tsy mitovy : tsy misy vahaolana.', same: 'Tsipika iray ihany : vahaolana tsy manam-petra.',
        d1: 'Tsipika 1 : y = ', d2: 'Tsipika 2 : y = ' },
      en: { alt: 'Two lines and their intersection point',
        one: function (x, y) { return 'One solution only: x = ' + x + ' and y = ' + y + ' (intersection point).'; },
        far: function (x, y) { return 'One solution only: x = ' + x + ' and y = ' + y + ' (outside the window).'; },
        par: 'Distinct parallel lines: no solution.', same: 'Same line: infinitely many solutions.',
        d1: 'Line 1: y = ', d2: 'Line 2: y = ' }
    });
    var st = { a1: 2, b1: 1, a2: -1, b2: 4 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 300, T.alt);
    var out = readout(root);
    var W = 400, H = 300, ox = 200, oy = 150, sx = 33.33, sy = 18.75;
    grid(svg, W, H, ox, oy, sx, sy, [-6, 6], [-8, 8]);
    var l1 = line(svg, 0, 0, 0, 0, 'curve'), l2 = line(svg, 0, 0, 0, 0, 'seg');
    l1.setAttribute('stroke-width', 3); l2.setAttribute('stroke-width', 3);
    var P = svgEl('circle', { r: 7, 'class': 'pt2' }, svg);
    function put(l, a, b) {
      l.setAttribute('x1', ox - 6 * sx); l.setAttribute('y1', oy - (b - 6 * a) * sy);
      l.setAttribute('x2', ox + 6 * sx); l.setAttribute('y2', oy - (b + 6 * a) * sy);
    }
    function eq(a, b) { return fmt(a, 1) + '·x' + sg(b); }
    function update() {
      put(l1, st.a1, st.b1); put(l2, st.a2, st.b2);
      var msg;
      P.setAttribute('cx', -99);
      if (st.a1 === st.a2) { msg = st.b1 === st.b2 ? T.same : T.par; }
      else {
        var x = (st.b2 - st.b1) / (st.a1 - st.a2), y = st.a1 * x + st.b1;
        if (Math.abs(x) <= 6 && Math.abs(y) <= 8) { P.setAttribute('cx', ox + x * sx); P.setAttribute('cy', oy - y * sy); msg = T.one(fmt(x, 2), fmt(y, 2)); }
        else msg = T.far(fmt(x, 2), fmt(y, 2));
      }
      out.textContent = T.d1 + eq(st.a1, st.b1) + ' · ' + T.d2 + eq(st.a2, st.b2) + ' · ' + msg;
    }
    slider(ctl, 'a₁', -3, 3, 0.5, st.a1, function (v) { st.a1 = v; update(); });
    slider(ctl, 'b₁', -6, 6, 1, st.b1, function (v) { st.b1 = v; update(); });
    slider(ctl, 'a₂', -3, 3, 0.5, st.a2, function (v) { st.a2 = v; update(); });
    slider(ctl, 'b₂', -6, 6, 1, st.b2, function (v) { st.b2 = v; update(); });
    update();
  };

  /* ---------- right-triangle trigonometry ---------- */
  labs['mg-trigo'] = function (root) {
    var T = t({
      fr: { a: 'Angle α (°)', h: 'Hypoténuse (m)', alt: 'Triangle rectangle d’angle α',
        hyp: 'hypoténuse', opp: 'côté opposé', adj: 'côté adjacent',
        out: function (a, h, o, d, s, c, tn) { return 'α = ' + a + '° · hypoténuse = ' + h + ' · opposé = ' + o + ' · adjacent = ' + d + ' · sin α = opposé/hypoténuse = ' + s + ' · cos α = adjacent/hypoténuse = ' + c + ' · tan α = opposé/adjacent = ' + tn; } },
      mg: { a: 'Zoro α (°)', h: 'Hypoténuse (m)', alt: 'Telozoro mahitsizoro manana zoro α',
        hyp: 'hypoténuse', opp: 'lafiny mifanohitra', adj: 'lafiny mifanila',
        out: function (a, h, o, d, s, c, tn) { return 'α = ' + a + '° · hypoténuse = ' + h + ' · mifanohitra = ' + o + ' · mifanila = ' + d + ' · sin α = mifanohitra/hypoténuse = ' + s + ' · cos α = mifanila/hypoténuse = ' + c + ' · tan α = mifanohitra/mifanila = ' + tn; } },
      en: { a: 'Angle α (°)', h: 'Hypotenuse (m)', alt: 'Right triangle with angle α',
        hyp: 'hypotenuse', opp: 'opposite side', adj: 'adjacent side',
        out: function (a, h, o, d, s, c, tn) { return 'α = ' + a + '° · hypotenuse = ' + h + ' · opposite = ' + o + ' · adjacent = ' + d + ' · sin α = opposite/hypotenuse = ' + s + ' · cos α = adjacent/hypotenuse = ' + c + ' · tan α = opposite/adjacent = ' + tn; } }
    });
    var st = { a: 35, h: 10 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 260, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var al = st.a * Math.PI / 180, k = 12, x0 = 90, y0 = 230;
      var adj = st.h * Math.cos(al), opp = st.h * Math.sin(al);
      var A = [x0, y0], B = [x0 + adj * k, y0], C = [x0 + adj * k, y0 - opp * k];
      svgEl('polygon', { points: [A, B, C].join(' '), 'class': 'tri' }, g);
      svgEl('polyline', { points: [[B[0] - 12, B[1]], [B[0] - 12, B[1] - 12], [B[0], B[1] - 12]].join(' '), fill: 'none', stroke: 'currentColor' }, g);
      svgEl('path', { d: 'M ' + (x0 + 34) + ' ' + y0 + ' A 34 34 0 0 0 ' + (x0 + 34 * Math.cos(al)) + ' ' + (y0 - 34 * Math.sin(al)), fill: 'none', stroke: 'currentColor' }, g);
      text(g, 'α', x0 + 46, y0 - 6, 'start');
      text(g, T.adj, (A[0] + B[0]) / 2, y0 + 18);
      text(g, T.opp, B[0] + 8, (B[1] + C[1]) / 2, 'start');
      text(g, T.hyp, (A[0] + C[0]) / 2 - 10, (A[1] + C[1]) / 2 - 10, 'end');
      out.textContent = T.out(st.a, fmt(st.h, 1), fmt(opp, 2), fmt(adj, 2), fmt(Math.sin(al), 3), fmt(Math.cos(al), 3), fmt(Math.tan(al), 3));
    }
    slider(ctl, T.a, 5, 85, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.h, 5, 15, 1, st.h, function (v) { st.h = v; update(); });
    update();
  };

  /* ---------- circle: circumference and area ---------- */
  labs['mg-circle'] = function (root) {
    var T = t({
      fr: { r: 'Rayon r (m)', alt: 'Cercle de rayon r avec son diamètre',
        out: function (d, c, a, q) { return 'diamètre = ' + d + ' m · circonférence = 2πr = ' + c + ' m · aire = πr² = ' + a + ' m² · circonférence ÷ diamètre = ' + q; } },
      mg: { r: 'Taratra r (m)', alt: 'Boribory manana taratra r sy ny savaivony',
        out: function (d, c, a, q) { return 'savaivony = ' + d + ' m · manodidina = 2πr = ' + c + ' m · velarana = πr² = ' + a + ' m² · manodidina ÷ savaivony = ' + q; } },
      en: { r: 'Radius r (m)', alt: 'Circle of radius r with its diameter',
        out: function (d, c, a, q) { return 'diameter = ' + d + ' m · circumference = 2πr = ' + c + ' m · area = πr² = ' + a + ' m² · circumference ÷ diameter = ' + q; } }
    });
    var st = { r: 5 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 290, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var k = 13, cx = 200, cy = 145, R = st.r * k;
      svgEl('circle', { cx: cx, cy: cy, r: R, 'class': 'tri' }, g);
      line(g, cx - R, cy, cx + R, cy, 'seg');
      svgEl('circle', { cx: cx, cy: cy, r: 4, 'class': 'dot' }, g);
      text(g, 'r', cx + R / 2, cy - 8);
      var d = 2 * st.r, c = 2 * Math.PI * st.r, a = Math.PI * st.r * st.r;
      out.textContent = T.out(fmt(d, 1), fmt(c, 2), fmt(a, 2), fmt(c / d, 4));
    }
    slider(ctl, T.r, 1, 10, 0.5, st.r, function (v) { st.r = v; update(); });
    update();
  };

  /* ---------- volume: cylinder and rectangular prism (barrel, rice store) ---------- */
  labs['mg-volume'] = function (root) {
    var T = t({
      fr: { shape: 'Solide', cyl: 'Cylindre (fût)', box: 'Prisme droit (caisse)', r: 'Rayon (dm)', l: 'Longueur (dm)', w: 'Largeur (dm)', h: 'Hauteur (dm)',
        alt: 'Solide en perspective : cylindre ou prisme droit',
        oc: function (b, v, l) { return 'aire de la base = πr² = ' + b + ' dm² · volume = base × hauteur = ' + v + ' dm³ = ' + l + ' litres'; },
        ob: function (b, v, l) { return 'aire de la base = longueur × largeur = ' + b + ' dm² · volume = base × hauteur = ' + v + ' dm³ = ' + l + ' litres'; } },
      mg: { shape: 'Zavatra', cyl: 'Silindra (barika)', box: 'Prisma mahitsy (boaty)', r: 'Taratra (dm)', l: 'Lavany (dm)', w: 'Sakany (dm)', h: 'Haavo (dm)',
        alt: 'Zavatra telo refy : silindra na prisma mahitsy',
        oc: function (b, v, l) { return 'velaran’ny fototra = πr² = ' + b + ' dm² · volume = velaran’ny fototra × haavo = ' + v + ' dm³ = ' + l + ' litatra'; },
        ob: function (b, v, l) { return 'velaran’ny fototra = lavany × sakany = ' + b + ' dm² · volume = velaran’ny fototra × haavo = ' + v + ' dm³ = ' + l + ' litatra'; } },
      en: { shape: 'Solid', cyl: 'Cylinder (barrel)', box: 'Right prism (box)', r: 'Radius (dm)', l: 'Length (dm)', w: 'Width (dm)', h: 'Height (dm)',
        alt: 'Solid in perspective: cylinder or right prism',
        oc: function (b, v, l) { return 'base area = πr² = ' + b + ' dm² · volume = base × height = ' + v + ' dm³ = ' + l + ' litres'; },
        ob: function (b, v, l) { return 'base area = length × width = ' + b + ' dm² · volume = base × height = ' + v + ' dm³ = ' + l + ' litres'; } }
    });
    var st = { cyl: true, p: 3, q: 4, h: 7 };
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 270, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var wrap = html('div', { 'class': 'ctl' }, ctl);
    var sid = 'mg-vol-shape';
    html('label', { 'for': sid }, wrap, T.shape);
    var sel = html('select', { id: sid }, wrap);
    html('option', { value: 'cyl' }, sel, T.cyl); html('option', { value: 'box' }, sel, T.box);
    var sp = slider(ctl, T.r, 1, 5, 1, st.p, function (v) { st.p = v; update(); });
    var sq = slider(ctl, T.w, 1, 10, 1, st.q, function (v) { st.q = v; update(); });
    slider(ctl, T.h, 1, 10, 1, st.h, function (v) { st.h = v; update(); });
    var lblP = sp.input.parentNode.querySelector('label'), wrapQ = sq.input.parentNode;
    function update() {
      g.textContent = '';
      var k = 16, yb = 245, cx = 200, h = st.h * k;
      var base, vol;
      if (st.cyl) {
        var rx = st.p * k, ry = rx * 0.3;
        svgEl('path', { d: 'M ' + (cx - rx) + ' ' + (yb - h) + ' L ' + (cx - rx) + ' ' + yb + ' A ' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + yb + ' L ' + (cx + rx) + ' ' + (yb - h) + ' Z', 'class': 'sq1' }, g);
        svgEl('ellipse', { cx: cx, cy: yb - h, rx: rx, ry: ry, 'class': 'sq3' }, g);
        base = Math.PI * st.p * st.p; vol = base * st.h;
        out.textContent = T.oc(fmt(base, 2), fmt(vol, 1), fmt(vol, 1));
      } else {
        var lw = st.p * k, dx = st.q * 8, dy = st.q * 5, x0 = cx - (lw + dx) / 2;
        svgEl('rect', { x: x0, y: yb - h, width: lw, height: h, 'class': 'sq1' }, g);
        svgEl('polygon', { points: [[x0, yb - h], [x0 + dx, yb - h - dy], [x0 + lw + dx, yb - h - dy], [x0 + lw, yb - h]].join(' '), 'class': 'sq3' }, g);
        svgEl('polygon', { points: [[x0 + lw, yb - h], [x0 + lw + dx, yb - h - dy], [x0 + lw + dx, yb - dy], [x0 + lw, yb]].join(' '), 'class': 'sq2' }, g);
        base = st.p * st.q; vol = base * st.h;
        out.textContent = T.ob(fmt(base, 0), fmt(vol, 0), fmt(vol, 0));
      }
    }
    function mode() {
      st.cyl = sel.value === 'cyl';
      lblP.textContent = st.cyl ? T.r : T.l;
      sp.input.max = st.cyl ? 5 : 10;
      if (st.cyl && st.p > 5) { st.p = 5; setSlider(sp, 5); }
      wrapQ.style.display = st.cyl ? 'none' : '';
      update();
    }
    sel.addEventListener('change', mode);
    mode();
  };

  /* ---------- inequalities: a·x + b (op) c on a number line ---------- */
  labs['mg-ineq'] = function (root) {
    var T = t({
      fr: { a: 'a', b: 'b', c: 'c', x: 'Essai pour x', op: 'Signe', alt: 'Droite graduée avec l’ensemble des solutions colorié',
        sol: 'Solutions : ', all: 'Toutes les valeurs de x conviennent (a = 0 et l’inégalité est vraie).', none: 'Aucune valeur de x ne convient (a = 0 et l’inégalité est fausse).',
        yes: 'vrai', no: 'faux',
        out: function (x, lhs, op, c, v, s) { return 'Essai x = ' + x + ' : a·x + b = ' + lhs + ' ' + op + ' ' + c + ' est ' + v + ' · ' + s; } },
      mg: { a: 'a', b: 'b', c: 'c', x: 'Andrana ho an’ny x', op: 'Famantarana', alt: 'Tsipika misy fanisana, voaloko ny vahaolana',
        sol: 'Vahaolana : ', all: 'Mety ny x rehetra (a = 0 ary marina ny tsy fitoviana).', none: 'Tsy misy x mety (a = 0 ary diso ny tsy fitoviana).',
        yes: 'marina', no: 'diso',
        out: function (x, lhs, op, c, v, s) { return 'Andrana x = ' + x + ' : a·x + b = ' + lhs + ' ' + op + ' ' + c + ' dia ' + v + ' · ' + s; } },
      en: { a: 'a', b: 'b', c: 'c', x: 'Trial value for x', op: 'Sign', alt: 'Number line with the solution set coloured',
        sol: 'Solutions: ', all: 'Every x works (a = 0 and the inequality is true).', none: 'No x works (a = 0 and the inequality is false).',
        yes: 'true', no: 'false',
        out: function (x, lhs, op, c, v, s) { return 'Trial x = ' + x + ': a·x + b = ' + lhs + ' ' + op + ' ' + c + ' is ' + v + ' · ' + s; } }
    });
    var st = { a: 2, b: 1, c: 9, x: 2, op: '<=' };
    var sym = { '<': '<', '<=': '\u2264', '>': '>', '>=': '\u2265' };
    var flip = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };
    function test(l, op, r) { return op === '<' ? l < r : op === '<=' ? l <= r : op === '>' ? l > r : l >= r; }
    var ctl = html('div', { 'class': 'controls' }, root);
    var svg = frame(root, 400, 150, T.alt);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    var ox = 200, u = 17, oy = 80;
    function X(v) { return ox + v * u; }
    function update() {
      g.textContent = '';
      line(g, X(-11), oy, X(11), oy, 'axis');
      for (var i = -10; i <= 10; i++) { line(g, X(i), oy - 4, X(i), oy + 4, 'axis'); if (i % 5 === 0) text(g, sn(i), X(i), oy + 24); }
      var sol;
      if (st.a === 0) { sol = test(st.b, st.op, st.c) ? T.all : T.none; if (test(st.b, st.op, st.c)) svgEl('rect', { x: X(-11), y: oy - 8, width: 22 * u, height: 16, 'class': 'sq1' }, g); }
      else {
        var r = (st.c - st.b) / st.a, o2 = st.a > 0 ? st.op : flip[st.op];
        var right = o2 === '>' || o2 === '>=';
        svgEl('rect', { x: right ? X(r) : X(-11), y: oy - 8, width: right ? X(11) - X(r) : X(r) - X(-11), height: 16, 'class': 'sq1' }, g);
        var incl = o2 === '<=' || o2 === '>=';
        svgEl('circle', { cx: X(r), cy: oy, r: 6, 'class': incl ? 'pt' : 'tri', 'stroke-width': 2 }, g);
        sol = T.sol + 'x ' + sym[o2] + ' ' + fmt(r, 2);
      }
      var lhs = st.a * st.x + st.b, ok = test(lhs, st.op, st.c);
      svgEl('circle', { cx: X(st.x), cy: oy - 30, r: 6, 'class': ok ? 'pt2' : 'dot' }, g);
      out.textContent = T.out(fmt(st.x, 1), fmt(lhs, 2), sym[st.op], st.c, ok ? T.yes : T.no, sol);
    }
    slider(ctl, T.a, -4, 4, 1, st.a, function (v) { st.a = v; update(); });
    slider(ctl, T.b, -10, 10, 1, st.b, function (v) { st.b = v; update(); });
    slider(ctl, T.c, -10, 10, 1, st.c, function (v) { st.c = v; update(); });
    var w2 = html('div', { 'class': 'ctl' }, ctl);
    html('label', { 'for': 'mg-ineq-op' }, w2, T.op);
    var sel = html('select', { id: 'mg-ineq-op' }, w2);
    ['<', '<=', '>', '>='].forEach(function (o) { var op = html('option', { value: o }, sel, sym[o]); if (o === st.op) op.selected = true; });
    sel.addEventListener('change', function () { st.op = sel.value; update(); });
    slider(ctl, T.x, -10, 10, 0.5, st.x, function (v) { st.x = v; update(); });
    update();
  };
})();
