/* Advanced labs (olympiad + university). Vanilla JS, no network, no storage, no eval. */
(function () {
  'use strict';
  var L = window.IsaLabs;
  if (!L) return;
  var svgEl = L.svgEl, html = L.html, slider = L.slider, button = L.button, frame = L.frame,
    readout = L.readout, drag = L.drag, line = L.line, clamp = L.clamp, fmt = L.fmt, t = L.t;
  var uid = 0;

  function txt(p, x, y, s, extra) {
    var a = { x: x, y: y, 'class': 'lbl', style: 'font-size:12px' };
    for (var k in extra) a[k] = extra[k];
    var e = svgEl('text', a, p); e.textContent = s; return e;
  }
  function controls(root) { return html('div', { 'class': 'controls' }, root); }
  function select(root, label, opts, cb) {
    var id = 'adv-sel' + (++uid);
    var w = html('div', { 'class': 'ctl' }, root);
    html('label', { 'for': id }, w, label);
    var sel = html('select', { id: id }, w);
    for (var i = 0; i < opts.length; i++) html('option', { value: i }, sel, opts[i]);
    sel.addEventListener('change', function () { cb(+sel.value); });
    return sel;
  }
  function setSlider(s, v) { s.input.value = v; s.out.textContent = fmt(+s.input.value); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function clickable(el, label, cb) {
    el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', label);
    el.style.cursor = 'pointer';
    el.addEventListener('click', cb);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cb(); } });
  }
  var PAL = ['#4a90c2', '#d9822b', '#3f9a64', '#b25fa8', '#c9a227', '#d45b5b', '#3fa3a3', '#8a7fd0'];

  /* ================= Collatz ================= */
  L.labs['adv-collatz'] = function (root) {
    var T = t({
      fr: { n: 'Départ n', r: function (n, s, m, f) { return 'n = ' + n + ' : ' + s + ' étapes pour atteindre 1 · maximum atteint : ' + m + ' · début : ' + f; },
        desc: 'Trajectoire de Collatz (échelle logarithmique)', odd: 'impair : ×3 + 1', even: 'pair : ÷2' },
      en: { n: 'Start n', r: function (n, s, m, f) { return 'n = ' + n + ': ' + s + ' steps to reach 1 · maximum reached: ' + m + ' · start: ' + f; },
        desc: 'Collatz trajectory (logarithmic scale)', odd: 'odd: ×3 + 1', even: 'even: ÷2' },
      mg: { n: 'Fanombohana n', r: function (n, s, m, f) { return 'n = ' + n + ' : dingana ' + s + ' mba hahatratra ny 1 · sanda ambony indrindra tratra : ' + m + ' · fanombohana : ' + f; },
        desc: 'Lalan’ny Collatz (refy logaritmika)', odd: 'impair : ×3 + 1', even: 'pair : ÷2' }
    });
    var ctl = controls(root);
    var svg = frame(root, 400, 260, T.desc);
    var out = readout(root);
    var g = svgEl('g', {}, svg);
    function traj(n) { var a = [n]; while (n !== 1 && a.length < 2000) { n = n % 2 ? 3 * n + 1 : n / 2; a.push(n); } return a; }
    function update(n) {
      n = Math.round(n); g.textContent = '';
      var a = traj(n), m = Math.max.apply(null, a), steps = a.length - 1;
      var ymax = Math.log(Math.max(m, 2)), W0 = 30, W1 = 385, Y0 = 225, Y1 = 20;
      var dx = steps > 0 ? (W1 - W0) / steps : 0;
      line(g, W0, Y0, W1, Y0, 'axis'); line(g, W0, Y0, W0, Y1, 'axis');
      txt(g, W0 - 3, 240, '0'); txt(g, W1 - 6, 240, String(steps));
      txt(g, 2, Y1 + 4, String(m));
      var pts = [];
      for (var i = 0; i < a.length; i++) pts.push((W0 + i * dx).toFixed(1) + ',' + (Y0 - Math.log(a[i]) / ymax * (Y0 - Y1)).toFixed(1));
      svgEl('polyline', { points: pts.join(' '), fill: 'none', 'class': 'curve', style: 'stroke-width:1.5' }, g);
      for (i = 0; i < a.length; i++) {
        var odd = a[i] % 2 === 1 && a[i] !== 1;
        svgEl('circle', { cx: W0 + i * dx, cy: Y0 - Math.log(a[i]) / ymax * (Y0 - Y1), r: a.length > 80 ? 2 : 3.5, style: 'fill:' + (odd ? '#d9822b' : '#4a90c2') }, g);
      }
      txt(g, 80, 248, '● ' + T.odd, { style: 'font-size:12px;fill:#d9822b' });
      txt(g, 200, 248, '● ' + T.even, { style: 'font-size:12px;fill:#4a90c2' });
      out.textContent = T.r(n, steps, m, a.slice(0, 12).join(', ') + (a.length > 12 ? ', …' : ''));
    }
    slider(ctl, T.n, 1, 300, 1, 27, update);
    update(27);
  };

  /* ================= Chessboard and dominoes ================= */
  L.labs['adv-chessboard'] = function (root) {
    var T = t({
      fr: { corners: 'Retirer deux coins opposés', mixed: 'Retirer deux cases de couleurs différentes', reset: 'Remettre toutes les cases',
        hint: 'Cliquez (ou Entrée) sur une case pour la retirer ou la remettre.',
        r: function (b, w, v) { return 'Cases foncées : ' + b + ' · cases claires : ' + w + ' — ' + v; },
        no: 'pavage par dominos impossible (un domino couvre une case de chaque couleur).',
        yes: 'pavage trouvé (dominos colorés).', none: 'les nombres sont égaux, mais aucun pavage n’existe (recherche exhaustive).', stop: 'les nombres sont égaux ; recherche interrompue.' },
      en: { corners: 'Remove two opposite corners', mixed: 'Remove two squares of different colours', reset: 'Restore all squares',
        hint: 'Click (or press Enter on) a square to remove or restore it.',
        r: function (b, w, v) { return 'Dark squares: ' + b + ' · light squares: ' + w + ' — ' + v; },
        no: 'domino tiling impossible (each domino covers one square of each colour).',
        yes: 'tiling found (coloured dominoes).', none: 'the counts are equal, but no tiling exists (exhaustive search).', stop: 'the counts are equal; search stopped.' },
      mg: { corners: 'Esory ny zoro roa mifanohitra', mixed: 'Esory ny efamira roa tsy mitovy loko', reset: 'Averina ny efamira rehetra',
        hint: 'Tsindrio (na Entrée) ny efamira iray mba hanesorana na hampiverenana azy.',
        r: function (b, w, v) { return 'Efamira mainty : ' + b + ' · efamira mazava : ' + w + ' — ' + v; },
        no: 'tsy azo atao ny fandrakofana amin’ny domino (ny domino tsirairay dia mandrakotra efamira iray amin’ny loko tsirairay).',
        yes: 'hita ny fandrakofana (domino misy loko).', none: 'mitovy ny isa, nefa tsy misy fandrakofana (fikarohana feno).', stop: 'mitovy ny isa ; nijanona ny fikarohana.' }
    });
    var ctl = controls(root);
    html('p', { 'class': 'hint' }, root, T.hint);
    var svg = frame(root, 300, 300, t({ fr: 'Damier', mg: 'Damier', en: 'Chessboard' }));
    var out = readout(root);
    var removed = []; for (var i = 0; i < 64; i++) removed.push(false);
    var cells = [], over = svgEl('g', {}, svg), C = 36, X0 = 6, Y0 = 6;
    function tile() {
      var occ = removed.slice(), pairs = [], nodes = 0;
      function rec() {
        if (++nodes > 300000) return null;
        var k = occ.indexOf(false);
        if (k < 0) return true;
        var r = k >> 3, c = k & 7, opts = [];
        if (c < 7 && !occ[k + 1]) opts.push(k + 1);
        if (r < 7 && !occ[k + 8]) opts.push(k + 8);
        for (var q = 0; q < opts.length; q++) {
          var j = opts[q]; occ[k] = occ[j] = true; pairs.push([k, j]);
          var res = rec(); if (res !== false) return res;
          pairs.pop(); occ[k] = occ[j] = false;
        }
        return false;
      }
      var res = rec(); return { res: res, pairs: pairs };
    }
    function update() {
      over.textContent = '';
      var b = 0, w = 0;
      for (var k = 0; k < 64; k++) {
        var dark = ((k >> 3) + (k & 7)) % 2 === 1;
        cells[k].setAttribute('style', 'stroke:var(--line);fill:' + (removed[k] ? 'transparent' : dark ? 'var(--mute)' : 'var(--card)') + ';fill-opacity:' + (removed[k] ? 0 : dark ? 0.6 : 1) + (removed[k] ? ';stroke-dasharray:3 3' : ''));
        if (!removed[k]) { if (dark) b++; else w++; }
      }
      var verdict;
      if (b !== w) verdict = T.no;
      else {
        var s = tile();
        if (s.res === true) {
          verdict = T.yes;
          s.pairs.forEach(function (p, idx) {
            var a = p[0], c = p[1];
            var x = X0 + (a & 7) * C + 4, y = Y0 + (a >> 3) * C + 4;
            var wd = (c === a + 1) ? 2 * C - 8 : C - 8, ht = (c === a + 1) ? C - 8 : 2 * C - 8;
            svgEl('rect', { x: x, y: y, width: wd, height: ht, rx: 8, style: 'pointer-events:none;fill:' + PAL[idx % PAL.length] + ';fill-opacity:.75;stroke:var(--fg)' }, over);
          });
        } else verdict = s.res === false ? T.none : T.stop;
      }
      out.textContent = T.r(b, w, verdict);
    }
    function toggle(k) { removed[k] = !removed[k]; update(); }
    for (var k = 0; k < 64; k++) (function (k) {
      var r = svgEl('rect', { x: X0 + (k & 7) * C, y: Y0 + (k >> 3) * C, width: C, height: C }, svg);
      clickable(r, 'r' + ((k >> 3) + 1) + ' c' + ((k & 7) + 1), function () { toggle(k); });
      cells.push(r);
    })(k);
    svg.appendChild(over);
    button(ctl, T.corners, function () { removed = removed.map(function () { return false; }); removed[0] = removed[63] = true; update(); });
    button(ctl, T.mixed, function () { removed = removed.map(function () { return false; }); removed[0] = removed[1] = true; update(); });
    button(ctl, T.reset, function () { removed = removed.map(function () { return false; }); update(); });
    update();
  };

  /* ================= Modular clock / multiplication table ================= */
  L.labs['adv-modclock'] = function (root) {
    var T = t({
      fr: { n: 'Modulo n', a: 'Multiplicateur a',
        r: function (n, a, g, inv) { return 'n = ' + n + ', a = ' + a + ' · pgcd(a, n) = ' + g + ' · valeurs distinctes de a·k mod n : ' + (n / g) + ' · ' + (g === 1 ? 'a est inversible, a⁻¹ = ' + inv + ' (a·' + inv + ' ≡ 1)' : 'a n’est pas inversible'); } },
      en: { n: 'Modulo n', a: 'Multiplier a',
        r: function (n, a, g, inv) { return 'n = ' + n + ', a = ' + a + ' · gcd(a, n) = ' + g + ' · distinct values of a·k mod n: ' + (n / g) + ' · ' + (g === 1 ? 'a is invertible, a⁻¹ = ' + inv + ' (a·' + inv + ' ≡ 1)' : 'a is not invertible'); } },
      mg: { n: 'Modulo n', a: 'Mpampitombo a',
        r: function (n, a, g, inv) { return 'n = ' + n + ', a = ' + a + ' · pgcd(a, n) = ' + g + ' · sanda samy hafa an’ny a·k mod n : ' + (n / g) + ' · ' + (g === 1 ? 'inversible ny a, a⁻¹ = ' + inv + ' (a·' + inv + ' ≡ 1)' : 'tsy inversible ny a'); } }
    });
    var ctl = controls(root);
    var svg = frame(root, 400, 320, t({ fr: 'Multiplication modulaire', mg: 'Fampitomboana modulaire', en: 'Modular multiplication' }));
    var out = readout(root);
    var g = svgEl('g', {}, svg), n = 12, a = 5;
    var sn = slider(ctl, T.n, 2, 60, 1, n, function (v) { n = v; sa.input.max = n - 1; if (a > n - 1) { a = n - 1; setSlider(sa, a); } update(); });
    var sa = slider(ctl, T.a, 0, 59, 1, a, function (v) { a = Math.min(v, n - 1); update(); });
    sa.input.max = n - 1; void sn;
    function update() {
      g.textContent = '';
      var cx = 200, cy = 160, R = 135;
      function P(k, r) { var th = 2 * Math.PI * k / n - Math.PI / 2; return [cx + r * Math.cos(th), cy + r * Math.sin(th)]; }
      svgEl('circle', { cx: cx, cy: cy, r: R, 'class': 'circ' }, g);
      for (var k = 0; k < n; k++) {
        var p = P(k, R), q = P((a * k) % n, R);
        if (k !== (a * k) % n) svgEl('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], style: 'stroke:#4a90c2;stroke-opacity:.55;stroke-width:1.2' }, g);
      }
      for (k = 0; k < n; k++) {
        p = P(k, R);
        svgEl('circle', { cx: p[0], cy: p[1], r: n > 30 ? 2.5 : 4, 'class': 'dot' }, g);
        if (n <= 30) { var l = P(k, R + 14); txt(g, l[0], l[1] + 4, String(k), { 'text-anchor': 'middle' }); }
      }
      var gg = gcd(a, n), inv = '—';
      if (gg === 1) for (var x = 1; x < n; x++) if ((a * x) % n === 1) { inv = x; break; }
      if (gg === 1 && n === 1) inv = 0;
      out.textContent = T.r(n, a, a === 0 ? n : gg, inv);
    }
    update();
  };

  /* ================= Sequence and epsilon band ================= */
  L.labs['adv-epsilon'] = function (root) {
    var T = t({
      fr: { seq: 'Suite', eps: 'ε',
        r: function (lim, eps, N, none, far) { return 'Limite proposée ℓ = ' + lim + ', ε = ' + eps + ' · ' + (none ? 'aucun rang N ne convient : il y a toujours des termes hors de la bande.' : (far ? 'N > 40 : le rang cherché sort de la fenêtre.' : 'à partir de N = ' + N + ', tous les termes sont dans la bande (vérifié jusqu’à n = 1000).')); } },
      en: { seq: 'Sequence', eps: 'ε',
        r: function (lim, eps, N, none, far) { return 'Proposed limit ℓ = ' + lim + ', ε = ' + eps + ' · ' + (none ? 'no rank N works: some terms always lie outside the band.' : (far ? 'N > 40: the rank is beyond the window.' : 'from N = ' + N + ' on, all terms lie in the band (checked up to n = 1000).')); } },
      mg: { seq: 'Suite', eps: 'ε',
        r: function (lim, eps, N, none, far) { return 'Limite atao ℓ = ' + lim + ', ε = ' + eps + ' · ' + (none ? 'tsy misy laharana N mety : misy foana teny any ivelan’ny bande.' : (far ? 'N > 40 : mihoatra ny faritra aseho ny laharana tadiavina.' : 'manomboka amin’ny N = ' + N + ', ao anaty bande ny teny rehetra (nohamarinina hatramin’ny n = 1000).')); } }
    });
    var seqs = [
      { nm: '1/n', v: function (n) { return 1 / n; }, d: function (n) { return 1 / n; }, l: 0 },
      { nm: '(−1)ⁿ/n', v: function (n) { return (n % 2 ? -1 : 1) / n; }, d: function (n) { return 1 / n; }, l: 0 },
      { nm: '(2n+1)/(n+1)', v: function (n) { return (2 * n + 1) / (n + 1); }, d: function (n) { return 1 / (n + 1); }, l: 2 },
      { nm: '(−1)ⁿ', v: function (n) { return n % 2 ? -1 : 1; }, d: function () { return 1; }, l: 0 }
    ];
    var cur = 0, eps = 0.3;
    var ctl = controls(root);
    select(ctl, T.seq, seqs.map(function (s) { return s.nm; }), function (i) { cur = i; update(); });
    slider(ctl, T.eps, 0.05, 1, 0.01, eps, function (v) { eps = Math.round(v * 100) / 100; update(); });
    var svg = frame(root, 400, 300, t({ fr: 'Suite et bande ε', mg: 'Suite sy bande ε', en: 'Sequence and ε band' }));
    var out = readout(root), g = svgEl('g', {}, svg);
    function Y(v) { return 250 - (v + 1.5) / 4 * 230; }
    function X(n) { return 25 + (n - 1) * 9.2; }
    function update() {
      g.textContent = ''; var s = seqs[cur];
      svgEl('rect', { x: 15, y: Y(s.l + eps), width: 370, height: Y(s.l - eps) - Y(s.l + eps), style: 'fill:#3f9a64;fill-opacity:.2;stroke:#3f9a64;stroke-dasharray:4 3' }, g);
      line(g, 15, Y(s.l), 385, Y(s.l), 'dash');
      line(g, 15, Y(0), 385, Y(0), 'axis');
      txt(g, 388, Y(s.l) - 3, 'ℓ', { 'text-anchor': 'end' });
      var N = 0;
      for (var n = 1; n <= 1000; n++) if (!(s.d(n) < eps)) N = n + 1;
      var none = N > 1000;
      for (n = 1; n <= 40; n++) {
        var inside = s.d(n) < eps;
        svgEl('circle', { cx: X(n), cy: Y(s.v(n)), r: 3.5, style: 'stroke:var(--fg);fill:' + (inside ? '#3f9a64' : '#d9822b') }, g);
      }
      if (!none && N <= 40 && N >= 1) { line(g, X(N) - 4.6, 15, X(N) - 4.6, 265, 'dash'); txt(g, X(N) - 2, 14, 'N = ' + N); }
      out.textContent = T.r(s.l, fmt(eps), N < 1 ? 1 : N, none, !none && N > 40);
    }
    update();
  };

  /* ================= Riemann sums ================= */
  L.labs['adv-riemann'] = function (root) {
    var T = t({
      fr: { f: 'Fonction', n: 'Rectangles n', rule: 'Hauteur', rules: ['gauche', 'droite', 'milieu'],
        r: function (s, I, e, n) { return 'n = ' + n + ' · somme = ' + s + ' · intégrale exacte = ' + I + ' · écart = ' + e; } },
      en: { f: 'Function', n: 'Rectangles n', rule: 'Height', rules: ['left', 'right', 'midpoint'],
        r: function (s, I, e, n) { return 'n = ' + n + ' · sum = ' + s + ' · exact integral = ' + I + ' · gap = ' + e; } },
      mg: { f: 'Fiasa', n: 'Efatra-zoro mahitsizoro n', rule: 'Haavo', rules: ['havia', 'havanana', 'afovoany'],
        r: function (s, I, e, n) { return 'n = ' + n + ' · fitambarana = ' + s + ' · integrale marina = ' + I + ' · elanelana = ' + e; } }
    });
    var fs = [
      { nm: 'x² [0, 2]', f: function (x) { return x * x; }, a: 0, b: 2, I: 8 / 3, ym: 4.4 },
      { nm: 'x³ [0, 2]', f: function (x) { return x * x * x; }, a: 0, b: 2, I: 4, ym: 8.8 },
      { nm: 'sin x [0, π]', f: Math.sin, a: 0, b: Math.PI, I: 2, ym: 1.2 },
      { nm: '√x [0, 1]', f: Math.sqrt, a: 0, b: 1, I: 2 / 3, ym: 1.2 },
      { nm: '1/x [1, 3]', f: function (x) { return 1 / x; }, a: 1, b: 3, I: Math.log(3), ym: 1.2 }
    ];
    var cur = 0, n = 6, rule = 0;
    var ctl = controls(root);
    select(ctl, T.f, fs.map(function (o) { return o.nm; }), function (i) { cur = i; update(); });
    slider(ctl, T.n, 1, 100, 1, n, function (v) { n = Math.round(v); update(); });
    select(ctl, T.rule, T.rules, function (i) { rule = i; update(); });
    var svg = frame(root, 400, 280, t({ fr: 'Somme de Riemann', mg: 'Fitambaran’i Riemann', en: 'Riemann sum' }));
    var out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = ''; var o = fs[cur], w = (o.b - o.a) / n, S = 0;
      function X(x) { return 30 + (x - o.a) / (o.b - o.a) * 350; }
      function Y(y) { return 250 - y / o.ym * 225; }
      for (var i = 0; i < n; i++) {
        var xs = o.a + i * w, xe = xs + w, xh = rule === 0 ? xs : rule === 1 ? xe : (xs + xe) / 2, h = o.f(xh);
        S += h * w;
        svgEl('rect', { x: X(xs), y: Y(h), width: X(xe) - X(xs), height: 250 - Y(h), style: 'fill:#4a90c2;fill-opacity:.4;stroke:var(--fg);stroke-width:' + (n > 40 ? 0.3 : 1) }, g);
      }
      line(g, 30, 250, 385, 250, 'axis'); line(g, 30, 250, 30, 20, 'axis');
      var pts = []; for (i = 0; i <= 200; i++) { var x = o.a + (o.b - o.a) * i / 200; pts.push(X(x).toFixed(1) + ',' + Y(o.f(x)).toFixed(1)); }
      svgEl('polyline', { points: pts.join(' '), fill: 'none', 'class': 'curve' }, g);
      txt(g, 30, 268, fmt(o.a, 2)); txt(g, 385, 268, fmt(o.b, 2), { 'text-anchor': 'end' });
      out.textContent = T.r(fmt(S, 4), fmt(o.I, 4), fmt(Math.abs(S - o.I), 4), n);
    }
    update();
  };

  /* ================= 2x2 matrix acting on the plane ================= */
  L.labs['adv-matrix'] = function (root) {
    var T = t({
      fr: { pre: ['Identité', 'Rotation 30°', 'Cisaillement', 'Étirement', 'Symétrie', 'Projection (non inversible)'],
        r: function (d, ar, o) { return 'det = ' + d + ' · aire de l’image du carré unité = |det| = ' + ar + ' · ' + o; },
        pos: 'orientation conservée', neg: 'orientation inversée (le F est retourné)', zero: 'det = 0 : le plan est écrasé sur une droite (ou un point), non inversible.' },
      en: { pre: ['Identity', 'Rotation 30°', 'Shear', 'Stretch', 'Reflection', 'Projection (not invertible)'],
        r: function (d, ar, o) { return 'det = ' + d + ' · area of the image of the unit square = |det| = ' + ar + ' · ' + o; },
        pos: 'orientation preserved', neg: 'orientation reversed (the F is flipped)', zero: 'det = 0: the plane is flattened onto a line (or a point), not invertible.' },
      mg: { pre: ['Identité', 'Fihodinana 30°', 'Cisaillement', 'Fivelarana (étirement)', 'Symétrie', 'Projection (tsy inversible)'],
        r: function (d, ar, o) { return 'det = ' + d + ' · velaran’ny sarin’ny carré unité = |det| = ' + ar + ' · ' + o; },
        pos: 'voatahiry ny orientation', neg: 'nivadika ny orientation (mivadika ny F)', zero: 'det = 0 : voahenjana ho tsipika (na teboka) ny plan, tsy inversible.' }
    });
    var m = [1, 0, 0, 1]; // a b c d : matrix [[a,b],[c,d]]
    var ctl = controls(root), sl = [];
    ['a', 'b', 'c', 'd'].forEach(function (nm, i) { sl.push(slider(ctl, nm, -2, 2, 0.1, m[i], function (v) { m[i] = Math.round(v * 10) / 10; update(); })); });
    var pc = controls(root);
    var presets = [[1, 0, 0, 1], [0.866, -0.5, 0.5, 0.866], [1, 1, 0, 1], [2, 0, 0, 0.5], [1, 0, 0, -1], [1, 0, 0, 0]];
    T.pre.forEach(function (nm, i) { button(pc, nm, function () { m = presets[i].slice(); for (var k = 0; k < 4; k++) setSlider(sl[k], m[k]); update(); }); });
    var svg = frame(root, 400, 300, t({ fr: 'Matrice 2×2', mg: 'Matrice 2×2', en: '2×2 matrix' }));
    var out = readout(root), g = svgEl('g', {}, svg);
    var Fp = [[.15, .1], [.35, .1], [.35, .4], [.6, .4], [.6, .55], [.35, .55], [.35, .7], [.7, .7], [.7, .85], [.15, .85]];
    var s = 44;
    function M(x, y) { var X = m[0] * x + m[1] * y, Y = m[2] * x + m[3] * y; return [200 + s * X, 150 - s * Y]; }
    function pts(a) { return a.map(function (p) { var q = M(p[0], p[1]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
    function update() {
      g.textContent = '';
      for (var k = -5; k <= 5; k++) {
        var a1 = M(k, -6), a2 = M(k, 6), b1 = M(-6, k), b2 = M(6, k);
        svgEl('line', { x1: a1[0], y1: a1[1], x2: a2[0], y2: a2[1], 'class': k ? 'grid' : 'axis' }, g);
        svgEl('line', { x1: b1[0], y1: b1[1], x2: b2[0], y2: b2[1], 'class': k ? 'grid' : 'axis' }, g);
      }
      svgEl('polygon', { points: pts([[0, 0], [1, 0], [1, 1], [0, 1]]), style: 'fill:#d9822b;fill-opacity:.25;stroke:#d9822b;stroke-width:2' }, g);
      svgEl('polygon', { points: pts(Fp), style: 'fill:#4a90c2;fill-opacity:.7;stroke:var(--fg)' }, g);
      var e1 = M(1, 0), e2 = M(0, 1), o = M(0, 0);
      svgEl('line', { x1: o[0], y1: o[1], x2: e1[0], y2: e1[1], style: 'stroke:#d45b5b;stroke-width:3' }, g);
      svgEl('line', { x1: o[0], y1: o[1], x2: e2[0], y2: e2[1], style: 'stroke:#3f9a64;stroke-width:3' }, g);
      txt(g, e1[0] + 4, e1[1] - 4, 'e₁′'); txt(g, e2[0] + 4, e2[1] - 4, 'e₂′');
      var d = m[0] * m[3] - m[1] * m[2], dr = Math.round(d * 1e6) / 1e6;
      out.textContent = T.r(fmt(dr, 3), fmt(Math.abs(dr), 3), Math.abs(dr) < 1e-9 ? T.zero : dr > 0 ? T.pos : T.neg);
    }
    update();
  };

  /* ================= Pigeonhole ================= */
  L.labs['adv-pigeon'] = function (root) {
    var T = t({
      fr: { k: 'Cases par côté k', rnd: 'Ajouter un point au hasard', fill: 'Mettre k² + 1 points', clear: 'Effacer',
        hint: 'Cliquez dans le carré pour placer un point, ou utilisez les boutons.',
        r: function (p, c, m, gu, dmin, bound) { return p + ' points, ' + c + ' cases · case la plus remplie : ' + m + ' (garanti ≥ ⌈' + p + '/' + c + '⌉ = ' + gu + ') · plus petite distance : ' + dmin + ' · deux points d’une même case sont à distance ≤ √2/' + bound.k + ' ≈ ' + bound.v + '.'; } },
      en: { k: 'Boxes per side k', rnd: 'Add a random point', fill: 'Put k² + 1 points', clear: 'Clear',
        hint: 'Click inside the square to place a point, or use the buttons.',
        r: function (p, c, m, gu, dmin, bound) { return p + ' points, ' + c + ' boxes · fullest box: ' + m + ' (guaranteed ≥ ⌈' + p + '/' + c + '⌉ = ' + gu + ') · smallest distance: ' + dmin + ' · two points in the same box are at distance ≤ √2/' + bound.k + ' ≈ ' + bound.v + '.'; } },
      mg: { k: 'Tiroir isaky ny lafiny k', rnd: 'Ampio teboka kisendrasendra', fill: 'Apetaho ny k² + 1 teboka', clear: 'Fafao',
        hint: 'Tsindrio ao anaty efamira mba hametraka teboka, na ampiasao ny bokotra.',
        r: function (p, c, m, gu, dmin, bound) { return p + ' teboka, ' + c + ' tiroir · tiroir feno indrindra : ' + m + ' (azo antoka ≥ ⌈' + p + '/' + c + '⌉ = ' + gu + ') · elanelana kely indrindra : ' + dmin + ' · ny teboka roa ao anaty tiroir iray dia manana elanelana ≤ √2/' + bound.k + ' ≈ ' + bound.v + '.'; } }
    });
    var k = 2, pts = [];
    var ctl = controls(root);
    slider(ctl, T.k, 1, 6, 1, k, function (v) { k = Math.round(v); update(); });
    html('p', { 'class': 'hint' }, root, T.hint);
    var svg = frame(root, 320, 320, t({ fr: 'Carré unité', mg: 'Efamira lafiny 1', en: 'Unit square' })), out = readout(root), g = svgEl('g', {}, svg);
    var S0 = 10, SZ = 300;
    svg.addEventListener('click', function (e) {
      var p = L.toSvg(svg, e), x = (p.x - S0) / SZ, y = (p.y - S0) / SZ;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1 && pts.length < 60) { pts.push([x, y]); update(); }
    });
    button(ctl, T.rnd, function () { if (pts.length < 60) { pts.push([Math.random(), Math.random()]); update(); } });
    button(ctl, T.fill, function () { while (pts.length < k * k + 1) pts.push([Math.random(), Math.random()]); update(); });
    button(ctl, T.clear, function () { pts = []; update(); });
    function update() {
      g.textContent = '';
      var cnt = {}, m = 0, i, j;
      pts.forEach(function (p) { var ci = Math.min(k - 1, Math.floor(p[0] * k)), cj = Math.min(k - 1, Math.floor(p[1] * k)), key = ci + ',' + cj; cnt[key] = (cnt[key] || 0) + 1; if (cnt[key] > m) m = cnt[key]; });
      for (i = 0; i < k; i++) for (j = 0; j < k; j++)
        svgEl('rect', { x: S0 + i * SZ / k, y: S0 + j * SZ / k, width: SZ / k, height: SZ / k, style: 'fill:' + ((cnt[i + ',' + j] || 0) >= 2 ? '#d9822b' : 'transparent') + ';fill-opacity:.3;stroke:var(--mute)' }, g);
      pts.forEach(function (p) { svgEl('circle', { cx: S0 + p[0] * SZ, cy: S0 + p[1] * SZ, r: 4.5, 'class': 'pt' }, g); });
      var dmin = Infinity;
      for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) dmin = Math.min(dmin, Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]));
      out.textContent = T.r(pts.length, k * k, m, Math.ceil(pts.length / (k * k)), isFinite(dmin) ? fmt(dmin, 3) : '—', { k: k, v: fmt(Math.SQRT2 / k, 3) });
    }
    update();
  };

  /* ================= Euler line ================= */
  L.labs['adv-euler'] = function (root) {
    var T = t({
      fr: { hint: 'Déplacez les sommets A, B, C (souris, doigt, flèches).', deg: 'Triangle aplati : les centres ne sont pas définis.',
        eq: 'Triangle équilatéral : G, O et H sont confondus.',
        r: function (hg, go, ratio) { return 'G centre de gravité · O centre du cercle circonscrit · H orthocentre · HG = ' + hg + ', GO = ' + go + ', HG / GO = ' + ratio; } },
      en: { hint: 'Drag the vertices A, B, C (mouse, finger, arrows).', deg: 'Flat triangle: the centres are undefined.',
        eq: 'Equilateral triangle: G, O and H coincide.',
        r: function (hg, go, ratio) { return 'G centroid · O circumcentre · H orthocentre · HG = ' + hg + ', GO = ' + go + ', HG / GO = ' + ratio; } },
      mg: { hint: 'Afindrao ny tampon’ny telozoro A, B, C (totozy, rantsan-tànana, tsipìka).', deg: 'Telozoro fisaka : tsy voafaritra ny foibe.',
        eq: 'Telozoro mitovy lafiny telo : iray ny G, O ary H.',
        r: function (hg, go, ratio) { return 'G centre de gravité · O foibe ny boribory manodidina · H orthocentre · HG = ' + hg + ', GO = ' + go + ', HG / GO = ' + ratio; } }
    });
    html('p', { 'class': 'hint' }, root, T.hint);
    var svg = frame(root, 400, 300, t({ fr: 'Droite d’Euler', mg: 'Tsipika Euler', en: 'Euler line' })), out = readout(root);
    var P = [[90, 230], [320, 240], [170, 50]], names = ['A', 'B', 'C'];
    var g = svgEl('g', {}, svg), hs = [];
    var lbls = [];
    for (var i = 0; i < 3; i++) (function (i) {
      var h = svgEl('circle', { r: 9, 'class': 'pt', 'aria-label': names[i] }, svg);
      lbls.push(txt(svg, 0, 0, names[i], { style: 'font-size:14px;font-weight:700' }));
      drag(svg, h, function (x, y) { P[i] = [clamp(x, 10, 390), clamp(y, 10, 290)]; update(); },
        function (dx, dy) { P[i] = [clamp(P[i][0] + 6 * dx, 10, 390), clamp(P[i][1] + 6 * dy, 10, 290)]; update(); });
      hs.push(h);
    })(i);
    function update() {
      g.textContent = '';
      var A = P[0], B = P[1], C = P[2];
      for (var i = 0; i < 3; i++) { hs[i].setAttribute('cx', P[i][0]); hs[i].setAttribute('cy', P[i][1]); lbls[i].setAttribute('x', P[i][0] + 12); lbls[i].setAttribute('y', P[i][1] - 10); }
      svgEl('polygon', { points: P.map(function (p) { return p.join(','); }).join(' '), 'class': 'tri' }, g);
      var D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
      if (Math.abs(D) < 200) { out.textContent = T.deg; return; }
      var a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = C[0] * C[0] + C[1] * C[1];
      var ox = (a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / D;
      var oy = (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / D;
      var gx = (A[0] + B[0] + C[0]) / 3, gy = (A[1] + B[1] + C[1]) / 3;
      var hx = A[0] + B[0] + C[0] - 2 * ox, hy = A[1] + B[1] + C[1] - 2 * oy;
      var R = Math.hypot(A[0] - ox, A[1] - oy);
      svgEl('circle', { cx: ox, cy: oy, r: R, fill: 'none', 'class': 'dash', style: 'stroke-width:1.5' }, g);
      var len = Math.hypot(hx - ox, hy - oy);
      if (len > 0.5) {
        var ux = (hx - ox) / len, uy = (hy - oy) / len;
        svgEl('line', { x1: ox - 600 * ux, y1: oy - 600 * uy, x2: ox + 600 * ux, y2: oy + 600 * uy, style: 'stroke:#d45b5b;stroke-width:2' }, g);
      }
      [['O', ox, oy, '#3f9a64'], ['G', gx, gy, '#d9822b'], ['H', hx, hy, '#d45b5b']].forEach(function (c) {
        svgEl('circle', { cx: c[1], cy: c[2], r: 4.5, style: 'fill:' + c[3] + ';stroke:var(--fg)' }, g);
        txt(g, c[1] + 7, c[2] + 15, c[0], { style: 'font-size:13px;font-weight:700;fill:' + c[3] });
      });
      var hg = Math.hypot(hx - gx, hy - gy), go = Math.hypot(gx - ox, gy - oy);
      out.textContent = go < 0.3 ? T.eq : T.r(fmt(hg, 1), fmt(go, 1), fmt(hg / go, 3));
    }
    update();
  };

  /* ================= AM-GM on a semicircle ================= */
  L.labs['adv-amgm'] = function (root) {
    var T = t({
      fr: { r: function (a, b, am, gm, gap) { return 'a = ' + a + ', b = ' + b + ' · moyenne arithmétique (a+b)/2 = ' + am + ' · moyenne géométrique √(ab) = ' + gm + ' · écart = ' + gap; } },
      en: { r: function (a, b, am, gm, gap) { return 'a = ' + a + ', b = ' + b + ' · arithmetic mean (a+b)/2 = ' + am + ' · geometric mean √(ab) = ' + gm + ' · gap = ' + gap; } },
      mg: { r: function (a, b, am, gm, gap) { return 'a = ' + a + ', b = ' + b + ' · salan’isa aritmetika (a+b)/2 = ' + am + ' · salan’isa jeometrika √(ab) = ' + gm + ' · elanelana = ' + gap; } }
    });
    var a = 2, b = 6, ctl = controls(root);
    slider(ctl, 'a', 0.2, 8, 0.1, a, function (v) { a = Math.round(v * 10) / 10; update(); });
    slider(ctl, 'b', 0.2, 8, 0.1, b, function (v) { b = Math.round(v * 10) / 10; update(); });
    var svg = frame(root, 400, 240, t({ fr: 'Inégalité arithmético-géométrique', mg: 'Tsy fitoviana aritmetika-jeometrika', en: 'AM–GM inequality' })), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = '';
      var sc = 360 / (a + b), x0 = 20, y0 = 210, R = (a + b) / 2 * sc, cx = x0 + R, dx = x0 + a * sc;
      var gm = Math.sqrt(a * b), am = (a + b) / 2;
      svgEl('path', { d: 'M' + x0 + ' ' + y0 + ' A' + R + ' ' + R + ' 0 0 1 ' + (x0 + 2 * R) + ' ' + y0, fill: 'none', 'class': 'circ' }, g);
      line(g, x0, y0, x0 + 2 * R, y0, 'axis');
      svgEl('line', { x1: x0, y1: y0 + 10, x2: dx, y2: y0 + 10, style: 'stroke:#4a90c2;stroke-width:4' }, g);
      svgEl('line', { x1: dx, y1: y0 + 10, x2: x0 + 2 * R, y2: y0 + 10, style: 'stroke:#d9822b;stroke-width:4' }, g);
      svgEl('line', { x1: dx, y1: y0, x2: dx, y2: y0 - gm * sc, style: 'stroke:#3f9a64;stroke-width:3' }, g);
      svgEl('line', { x1: cx, y1: y0, x2: cx, y2: y0 - R, style: 'stroke:#d45b5b;stroke-width:2;stroke-dasharray:5 3' }, g);
      txt(g, (x0 + dx) / 2, y0 + 25, 'a', { 'text-anchor': 'middle' }); txt(g, (dx + x0 + 2 * R) / 2, y0 + 25, 'b', { 'text-anchor': 'middle' });
      txt(g, dx + 5, y0 - gm * sc / 2, '√(ab)', { style: 'font-size:12px;fill:#3f9a64' });
      txt(g, cx + 5, y0 - R / 2, '(a+b)/2', { style: 'font-size:12px;fill:#d45b5b' });
      out.textContent = T.r(fmt(a, 1), fmt(b, 1), fmt(am, 3), fmt(gm, 3), fmt(am - gm, 3));
    }
    update();
  };

  /* ================= L-tromino tiling (induction) ================= */
  L.labs['adv-tromino'] = function (root) {
    var T = t({
      fr: { n: 'n (côté 2ⁿ)', hint: 'Cliquez (ou Entrée) sur une case : c’est la case retirée.',
        r: function (s, c, q) { return 'Plateau ' + s + ' × ' + s + ', une case retirée · ' + c + ' cases restantes = 3 × ' + q + ' triominos en L (vérifié par le programme).'; } },
      en: { n: 'n (side 2ⁿ)', hint: 'Click (or press Enter on) a square: it is the removed square.',
        r: function (s, c, q) { return s + ' × ' + s + ' board, one square removed · ' + c + ' remaining squares = 3 × ' + q + ' L-trominoes (checked by the program).'; } },
      mg: { n: 'n (lafiny 2ⁿ)', hint: 'Tsindrio (na Entrée) efamira iray : io no efamira esorina.',
        r: function (s, c, q) { return 'Damier ' + s + ' × ' + s + ', esorina efamira iray · efamira sisa ' + c + ' = 3 × ' + q + ' triomino miendrika L (nohamarinin’ny programa).'; } }
    });
    var n = 3, hole = [2, 5], ctl = controls(root);
    slider(ctl, T.n, 1, 4, 1, n, function (v) { n = Math.round(v); hole = [Math.min(hole[0], (1 << n) - 1), Math.min(hole[1], (1 << n) - 1)]; update(); });
    html('p', { 'class': 'hint' }, root, T.hint);
    var svg = frame(root, 300, 300, t({ fr: 'Pavage par triominos', mg: 'Fandrakofana amin’ny triomino', en: 'Tromino tiling' })), out = readout(root), g = svgEl('g', {}, svg);
    function solve(grid, r0, c0, size, hr, hc, ctr) {
      if (size === 1) return;
      var h = size / 2, id = ++ctr.n;
      var qr = hr < r0 + h ? 0 : 1, qc = hc < c0 + h ? 0 : 1;
      for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) {
        var sr = r0 + a * h, sc = c0 + b * h;
        if (a === qr && b === qc) solve(grid, sr, sc, h, hr, hc, ctr);
        else { var cr = r0 + h - 1 + a, cc = c0 + h - 1 + b; grid[cr][cc] = id; solve(grid, sr, sc, h, cr, cc, ctr); }
      }
    }
    function update() {
      g.textContent = '';
      var N = 1 << n, grid = [], i, j, ctr = { n: 0 };
      for (i = 0; i < N; i++) { grid.push([]); for (j = 0; j < N; j++) grid[i].push(0); }
      grid[hole[0]][hole[1]] = -1;
      solve(grid, 0, 0, N, hole[0], hole[1], ctr);
      var cs = 288 / N, left = 0;
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        var v = grid[i][j]; if (v > 0) left++;
        var r = svgEl('rect', { x: 6 + j * cs, y: 6 + i * cs, width: cs, height: cs, style: 'stroke:var(--bg);stroke-width:1.5;fill:' + (v < 0 ? 'var(--fg)' : v === 0 ? 'red' : PAL[v % PAL.length]) + ';fill-opacity:' + (v < 0 ? 0.85 : 0.8) }, g);
        (function (i, j) { clickable(r, 'r' + (i + 1) + ' c' + (j + 1), function () { hole = [i, j]; update(); }); })(i, j);
      }
      var bs = 'pointer-events:none;stroke:var(--fg);stroke-width:3;stroke-linecap:round';
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        if (j + 1 < N && grid[i][j] !== grid[i][j + 1]) svgEl('line', { x1: 6 + (j + 1) * cs, y1: 6 + i * cs, x2: 6 + (j + 1) * cs, y2: 6 + (i + 1) * cs, style: bs }, g);
        if (i + 1 < N && grid[i][j] !== grid[i + 1][j]) svgEl('line', { x1: 6 + j * cs, y1: 6 + (i + 1) * cs, x2: 6 + (j + 1) * cs, y2: 6 + (i + 1) * cs, style: bs }, g);
      }
      out.textContent = T.r(N, left, ctr.n) + (left === 3 * ctr.n ? '' : ' !!');
    }
    update();
  };

  /* ================= Venn diagram on 1..30 ================= */
  L.labs['adv-venn'] = function (root) {
    var T = t({
      fr: { A: 'Ensemble A', B: 'Ensemble B',
        props: ['multiples de 2', 'multiples de 3', 'multiples de 5', 'nombres premiers', 'carrés parfaits', 'nombres impairs', 'nombres ≤ 10'],
        r: function (a, b, i, u, o) { return '|A| = ' + a + ', |B| = ' + b + ', |A ∩ B| = ' + i + ', |A ∪ B| = ' + a + ' + ' + b + ' − ' + i + ' = ' + u + ' · en dehors : ' + o + ' = 30 − ' + u + ' (= |Ā ∩ B̄|, loi de De Morgan).'; } },
      en: { A: 'Set A', B: 'Set B',
        props: ['multiples of 2', 'multiples of 3', 'multiples of 5', 'prime numbers', 'perfect squares', 'odd numbers', 'numbers ≤ 10'],
        r: function (a, b, i, u, o) { return '|A| = ' + a + ', |B| = ' + b + ', |A ∩ B| = ' + i + ', |A ∪ B| = ' + a + ' + ' + b + ' − ' + i + ' = ' + u + ' · outside: ' + o + ' = 30 − ' + u + ' (= |Ā ∩ B̄|, De Morgan).'; } },
      mg: { A: 'Ensemble A', B: 'Ensemble B',
        props: ['isa azo zaraina amin’ny 2', 'isa azo zaraina amin’ny 3', 'isa azo zaraina amin’ny 5', 'isa voalohany', 'efamira tanteraka', 'isa impair', 'isa ≤ 10'],
        r: function (a, b, i, u, o) { return '|A| = ' + a + ', |B| = ' + b + ', |A ∩ B| = ' + i + ', |A ∪ B| = ' + a + ' + ' + b + ' − ' + i + ' = ' + u + ' · any ivelany : ' + o + ' = 30 − ' + u + ' (= |Ā ∩ B̄|, lalàn’i De Morgan).'; } }
    });
    function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
    var tests = [function (n) { return n % 2 === 0; }, function (n) { return n % 3 === 0; }, function (n) { return n % 5 === 0; }, isPrime,
      function (n) { var r = Math.round(Math.sqrt(n)); return r * r === n; }, function (n) { return n % 2 === 1; }, function (n) { return n <= 10; }];
    var ia = 0, ib = 1, ctl = controls(root);
    select(ctl, T.A, T.props, function (i) { ia = i; update(); }).value = 0;
    select(ctl, T.B, T.props, function (i) { ib = i; update(); }).value = 1;
    var svg = frame(root, 420, 270, t({ fr: 'Diagramme de Venn', mg: 'Diagramme de Venn', en: 'Venn diagram' })), out = readout(root), g = svgEl('g', {}, svg);
    var cA = [160, 135], cB = [260, 135], Rr = 100;
    function inC(c, x, y) { return Math.hypot(x - c[0], y - c[1]) < Rr - 8; }
    function outC(c, x, y) { return Math.hypot(x - c[0], y - c[1]) > Rr + 8; }
    var spots = { a: [], b: [], ab: [], o: [] };
    for (var y = 20; y < 244; y += 19) for (var x = 14; x < 410; x += 24) {
      var ia_ = inC(cA, x, y), ib_ = inC(cB, x, y);
      if (ia_ && ib_) spots.ab.push([x, y]); else if (ia_ && outC(cB, x, y)) spots.a.push([x, y]);
      else if (ib_ && outC(cA, x, y)) spots.b.push([x, y]); else if (outC(cA, x, y) && outC(cB, x, y)) spots.o.push([x, y]);
    }
    function update() {
      g.textContent = '';
      svgEl('rect', { x: 2, y: 2, width: 416, height: 266, fill: 'none', 'class': 'circ' }, g);
      svgEl('circle', { cx: cA[0], cy: cA[1], r: Rr, style: 'fill:#4a90c2;fill-opacity:.18;stroke:#4a90c2;stroke-width:2' }, g);
      svgEl('circle', { cx: cB[0], cy: cB[1], r: Rr, style: 'fill:#d9822b;fill-opacity:.18;stroke:#d9822b;stroke-width:2' }, g);
      txt(g, 8, 262, 'A', { style: 'font-size:16px;font-weight:700;fill:#4a90c2' }); txt(g, 408, 262, 'B', { 'text-anchor': 'end', style: 'font-size:16px;font-weight:700;fill:#d9822b' });
      var buckets = { a: [], b: [], ab: [], o: [] }, ca = 0, cb = 0;
      for (var n = 1; n <= 30; n++) {
        var A = tests[ia](n), B = tests[ib](n);
        if (A) ca++; if (B) cb++;
        buckets[A && B ? 'ab' : A ? 'a' : B ? 'b' : 'o'].push(n);
      }
      ['a', 'b', 'ab', 'o'].forEach(function (k) {
        var list = buckets[k], sp = spots[k];
        list.forEach(function (v, i) { var s = sp[i] || sp[i % Math.max(sp.length, 1)] || [10, 10]; txt(g, s[0], s[1] + 4, String(v), { 'text-anchor': 'middle' }); });
      });
      out.textContent = T.r(ca, cb, buckets.ab.length, buckets.a.length + buckets.b.length + buckets.ab.length, buckets.o.length);
    }
    select; update();
  };

  /* ================= Continuity: epsilon-delta ================= */
  L.labs['adv-delta'] = function (root) {
    var T = t({
      fr: { f: 'Fonction', a: 'Point a', eps: 'ε', step: 'marche : 0 si x<1, 1 si x≥1',
        r: function (fa, eps, d) { return 'f(a) = ' + fa + ', ε = ' + eps + ' · ' + (d === 0 ? 'aucun δ > 0 ne convient : f n’est pas continue en a.' : 'δ maximal ≈ ' + d + ' (le rectangle vert reste dans la bande horizontale).'); } },
      en: { f: 'Function', a: 'Point a', eps: 'ε', step: 'step: 0 if x<1, 1 if x≥1',
        r: function (fa, eps, d) { return 'f(a) = ' + fa + ', ε = ' + eps + ' · ' + (d === 0 ? 'no δ > 0 works: f is not continuous at a.' : 'largest δ ≈ ' + d + ' (the green box stays inside the horizontal band).'); } },
      mg: { f: 'Fiasa', a: 'Teboka a', eps: 'ε', step: 'marika : 0 raha x<1, 1 raha x≥1',
        r: function (fa, eps, d) { return 'f(a) = ' + fa + ', ε = ' + eps + ' · ' + (d === 0 ? 'tsy misy δ > 0 mety : tsy continue ao amin’ny a ny f.' : 'δ lehibe indrindra ≈ ' + d + ' (mijanona ao anaty bande mitsivalana ny efatra-zoro mahitsizoro maitso).'); } }
    });
    var fs = [
      { nm: 'x²', f: function (x) { return x * x; }, y0: -0.5, y1: 9.5, dom: 0 },
      { nm: '√x', f: function (x) { return Math.sqrt(x); }, y0: -0.2, y1: 2, dom: 0 },
      { nm: T.step, f: function (x) { return x < 1 ? 0 : 1; }, y0: -0.5, y1: 1.5, dom: -1e9 }
    ];
    var cur = 0, a = 1.5, eps = 0.5, ctl = controls(root);
    select(ctl, T.f, fs.map(function (o) { return o.nm; }), function (i) { cur = i; update(); });
    slider(ctl, T.a, 0.1, 2.9, 0.05, a, function (v) { a = Math.round(v * 100) / 100; update(); });
    slider(ctl, T.eps, 0.05, 1, 0.05, eps, function (v) { eps = Math.round(v * 100) / 100; update(); });
    var svg = frame(root, 400, 300, t({ fr: 'Continuité', mg: 'Continuité', en: 'Continuity' })), out = readout(root), g = svgEl('g', {}, svg);
    function update() {
      g.textContent = ''; var o = fs[cur], fa = o.f(a);
      function X(x) { return 20 + x / 3 * 360; } function Y(y) { return 275 - (y - o.y0) / (o.y1 - o.y0) * 255; }
      var d = 3, h = 0.001;
      for (var s = h; s <= 3; s += h) {
        var bad = false, l = a - s, r = a + s;
        if (l >= o.dom && Math.abs(o.f(l) - fa) >= eps) bad = true;
        if (Math.abs(o.f(r) - fa) >= eps) bad = true;
        if (bad) { d = Math.max(0, s - h); break; }
      }
      if (d < h * 1.5) d = 0;
      svgEl('rect', { x: 20, y: Y(fa + eps), width: 360, height: Y(fa - eps) - Y(fa + eps), style: 'fill:#d9822b;fill-opacity:.2;stroke:#d9822b;stroke-dasharray:4 3' }, g);
      if (d > 0) svgEl('rect', { x: X(a - d), y: 20, width: X(a + d) - X(a - d), height: 255, style: 'fill:#3f9a64;fill-opacity:.2;stroke:#3f9a64' }, g);
      line(g, 20, Y(0), 380, Y(0), 'axis'); line(g, X(0), 20, X(0), 275, 'axis');
      var segs = [[]], pts = [];
      for (var i = 0; i <= 360; i++) {
        var x = i / 120; if (cur === 2 && Math.abs(x - 1) < 1e-9) { segs.push([]); }
        segs[segs.length - 1].push(X(x).toFixed(1) + ',' + Y(o.f(x)).toFixed(1));
      }
      segs.forEach(function (sg) { if (sg.length > 1) svgEl('polyline', { points: sg.join(' '), fill: 'none', 'class': 'curve' }, g); });
      void pts;
      svgEl('circle', { cx: X(a), cy: Y(fa), r: 5, 'class': 'pt' }, g);
      out.textContent = T.r(fmt(fa, 3), fmt(eps, 2), d === 0 ? 0 : fmt(d, 3));
    }
    update();
  };

  /* ================= Squares modulo m ================= */
  L.labs['adv-residues'] = function (root) {
    var T = t({
      fr: { m: 'Modulo m', r: function (m, list, c) { return 'Carrés modulo ' + m + ' : {' + list + '} — ' + c + ' résidus sur ' + m + '.'; }, cap: 'Les cases colorées sont les restes r tels que x² ≡ r (mod m) a une solution.' },
      en: { m: 'Modulo m', r: function (m, list, c) { return 'Squares modulo ' + m + ': {' + list + '} — ' + c + ' residues out of ' + m + '.'; }, cap: 'Coloured cells are the remainders r for which x² ≡ r (mod m) has a solution.' },
      mg: { m: 'Modulo m', r: function (m, list, c) { return 'Efamira modulo ' + m + ' : {' + list + '} — sisa ' + c + ' amin’ny ' + m + '.'; }, cap: 'Ny efamira misy loko dia ny sisa r izay manana vahaolana ny x² ≡ r (mod m).' }
    });
    var ctl = controls(root);
    slider(ctl, T.m, 2, 40, 1, 8, function (v) { update(Math.round(v)); });
    html('p', { 'class': 'hint' }, root, T.cap);
    var svg = frame(root, 420, 150, t({ fr: 'Carrés modulo m', mg: 'Efamira modulo m', en: 'Squares mod m' })), out = readout(root), g = svgEl('g', {}, svg);
    function update(m) {
      g.textContent = '';
      var sq = {}, list = [], x;
      for (x = 0; x < m; x++) sq[(x * x) % m] = true;
      var cw = Math.min(40, 400 / m);
      for (var r = 0; r < m; r++) {
        svgEl('rect', { x: 10 + r * cw, y: 40, width: cw, height: 40, style: 'stroke:var(--bg);fill:' + (sq[r] ? '#3f9a64' : 'var(--mute)') + ';fill-opacity:' + (sq[r] ? 0.8 : 0.25) }, g);
        if (cw >= 13) txt(g, 10 + r * cw + cw / 2, 65, String(r), { 'text-anchor': 'middle' });
        if (sq[r]) list.push(r);
      }
      txt(g, 10, 30, 'r = 0 … ' + (m - 1));
      out.textContent = T.r(m, list.join(', '), list.length);
    }
    update(8);
  };
})();
